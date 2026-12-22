"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { Gallery } from "@/components/world/Gallery";
import { createPieces } from "@/components/world/glass";
import { SCENES, posePiece, poseShard, type Pose, type SceneName, type Shard, type Stage, type View } from "@/components/world/scenes";

/** Sections without a named scene take these in turn, so no page is still. */
const AMBIENT: SceneName[] = ["frame", "helix", "wave", "frame", "streams"];

interface Stop {
  section: HTMLElement;
  slot: HTMLElement | null;
  scene: SceneName;
}

const isScene = (v: string | undefined): v is SceneName => SCENES.includes(v as SceneName);

/** Reads the page: every top-level section is a stop; `data-gl` names its scene. */
function readStops(): Stop[] {
  let ambient = 0;
  const whole = document.querySelector<HTMLElement>("main[data-gl]");
  const sections = whole ? [whole] : [...document.querySelectorAll<HTMLElement>("main section")];
  return sections
    .filter((s) => !s.parentElement?.closest("main section"))
    .map((section) => {
      const own = section.dataset.gl;
      if (isScene(own)) return { section, slot: null, scene: own };
      const slot = [...section.querySelectorAll<HTMLElement>("[data-gl]")].find((e) => e.offsetWidth > 0) ?? null;
      const named = slot?.dataset.gl;
      return isScene(named) ? { section, slot, scene: named } : { section, slot: null, scene: AMBIENT[ambient++ % AMBIENT.length] };
    });
}

const newStage = (): Stage => ({ scene: "frame", x: 0, y: 0, w: 1, h: 1, progress: 0 });
const newPose = (): Pose => ({ position: new THREE.Vector3(), quaternion: new THREE.Quaternion(), scale: 1 });
const newShard = (): Shard => ({ position: new THREE.Vector3(), size: new THREE.Vector3(), color: new THREE.Color() });

function Actors({ path, count }: { path: string; count: number }) {
  const { size, viewport } = useThree();
  const { pieces, dispose } = useMemo(createPieces, []);
  useEffect(() => dispose, [dispose]);

  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  const field = useRef<THREE.InstancedMesh>(null);
  const gallery = useRef<Stage | null>(null);
  const stops = useRef<Stop[]>([]);
  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const lastScroll = useRef<number | null>(null);

  const [images, setImages] = useState<string[]>([]);
  const memory = useMemo(
    () => ({
      a: newStage(),
      b: newStage(),
      poseA: newPose(),
      poseB: newPose(),
      shardA: newShard(),
      shardB: newShard(),
      matrix: new THREE.Matrix4(),
      spin: new THREE.Quaternion(),
      // Fixed random numbers, so a shard keeps its character between scenes.
      random: Array.from({ length: count }, (_, i) => [0, 1, 2, 3].map((k) => Math.abs(Math.sin(i * 127.1 + k * 311.7) * 43758.5453) % 1)),
      shards: Array.from({ length: count }, newShard),
      started: false,
    }),
    [count],
  );

  // The pieces outlive the page: on navigation they fly to the next page's places.
  useEffect(() => {
    const read = () => {
      stops.current = readStops();
      const holder = stops.current.find((s) => s.scene === "gallery")?.slot;
      setImages((prev) => {
        const next = holder?.dataset.images?.split(",") ?? [];
        return next.join() === prev.join() ? prev : next;
      });
    };
    read();
    lastScroll.current = null;
    const observer = new ResizeObserver(read);
    observer.observe(document.body);
    return () => observer.disconnect();
  }, [path]);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.current.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useFrame(({ clock }, rawDelta) => {
    const mesh = field.current;
    const list = stops.current;
    if (!mesh || !list.length) return;
    const dt = Math.min(rawDelta, 1 / 20);
    const ease = memory.started ? 1 - Math.exp(-6 * dt) : 1;
    memory.started = true;

    const pt = pointer.current;
    pt.x += (pt.tx - pt.x) * (1 - Math.exp(-4 * dt));
    pt.y += (pt.ty - pt.y) * (1 - Math.exp(-4 * dt));
    const unit = viewport.height / size.height;
    const gutter = size.width < 640 ? 20 : size.width < 1024 ? 32 : 40; // Container
    const column = (Math.min(size.width, 1240) / 2 - gutter) * unit;
    const view: View = { width: viewport.width, height: viewport.height, column, time: clock.elapsedTime, pointer: pt };

    // Which two sections share the screen, and how far from one to the next.
    const rects = list.map((s) => s.section.getBoundingClientRect());
    const focus = size.height * 0.52;
    let k = 0;
    let mix = 0;
    for (let i = 0; i < list.length - 1; i++) {
      const edge = (rects[i].bottom + rects[i + 1].top) / 2;
      const u = (focus - edge) / (size.height * 0.62) + 0.5;
      if (u <= 0) break;
      k = i;
      mix = u >= 1 ? 1 : u * u * (3 - 2 * u);
      if (u < 1) break;
    }
    const next = Math.min(k + 1, list.length - 1);
    const place = (stage: Stage, i: number) => {
      const r = rects[i];
      const box = list[i].slot?.getBoundingClientRect();
      stage.scene = list[i].scene;
      stage.progress = THREE.MathUtils.clamp((size.height - r.top) / (size.height + r.height), 0, 1);
      stage.x = box ? (box.left + box.width / 2 - size.width / 2) * unit : 0;
      stage.y = box ? -(box.top + box.height / 2 - size.height / 2) * unit : 0;
      stage.w = box ? box.width * unit : viewport.width;
      stage.h = box ? box.height * unit : viewport.height;
    };
    const { a, b, poseA, poseB, shardA, shardB, matrix, spin, random, shards } = memory;
    place(a, k);
    place(b, next);
    gallery.current = a.scene === "gallery" ? a : b.scene === "gallery" ? b : null;

    // Things held in a slot scroll with the page exactly; only the rest trails.
    const scroll = window.scrollY;
    const held = (list[k].slot ? 1 - mix : 0) + (list[next].slot ? mix : 0);
    const carry = lastScroll.current === null ? 0 : (scroll - lastScroll.current) * unit * held;
    lastScroll.current = scroll;

    pieces.forEach((piece, i) => {
      const m = meshes.current[i];
      if (!m) return;
      posePiece(a, view, piece, i, poseA);
      posePiece(b, view, piece, i, poseB);
      // Pieces leave one after another, not as a block.
      const u = THREE.MathUtils.clamp(mix * 1.4 - (i / 4) * 0.4, 0, 1);
      poseA.position.lerp(poseB.position, u);
      poseA.position.z += Math.sin(u * Math.PI) * 0.8;
      poseA.quaternion.slerp(poseB.quaternion, u);
      m.position.y += carry;
      m.position.lerp(poseA.position, ease);
      m.quaternion.slerp(poseA.quaternion, ease);
      m.scale.setScalar(THREE.MathUtils.lerp(m.scale.x, THREE.MathUtils.lerp(poseA.scale, poseB.scale, u), ease));
    });

    for (let i = 0; i < count; i++) {
      const r = random[i];
      poseShard(a, view, i, count, r, shardA);
      const u = THREE.MathUtils.clamp(mix * 1.5 - r[0] * 0.5, 0, 1);
      if (u > 0) {
        poseShard(b, view, i, count, r, shardB);
        shardA.position.lerp(shardB.position, u);
        shardA.size.lerp(shardB.size, u);
        shardA.color.lerp(shardB.color, u);
        // In flight between scenes, shards shrink while they cross the text.
        if (u < 1 && Math.abs(shardA.position.x) < column) shardA.size.multiplyScalar(1 - 0.75 * Math.sin(u * Math.PI));
      }
      const s = shards[i];
      s.position.y += carry;
      // A shard that wrapped round to the other side jumps; it never streaks across.
      if (Math.abs(s.position.x - shardA.position.x) > viewport.width * 0.8 || Math.abs(s.position.y - shardA.position.y) > viewport.height * 0.9) {
        s.position.copy(shardA.position);
        s.size.setScalar(0);
      }
      s.position.lerp(shardA.position, ease);
      s.size.lerp(shardA.size, ease);
      s.color.lerp(shardA.color, ease);
      const flat = (SOLID.has(a.scene) ? 1 - u : 0) + (SOLID.has(b.scene) ? u : 0);
      spin.setFromAxisAngle(AXIS, (view.time * 0.3 + r[1] * 6) * (1 - flat) - 0.4 * flat);
      mesh.setMatrixAt(i, matrix.compose(s.position, spin, s.size));
      mesh.setColorAt(i, s.color);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  });

  return (
    <>
      {pieces.map((p, i) => (
        <mesh
          key={i}
          ref={(m) => {
            meshes.current[i] = m;
          }}
          geometry={p.geometry}
          material={p.material}
        />
      ))}
      <instancedMesh ref={field} args={[undefined, undefined, count]} frustumCulled={false}>
        <boxGeometry />
        <meshStandardMaterial metalness={0.15} roughness={0.35} envMapIntensity={0.9} />
      </instancedMesh>
      {images.length ? <Gallery key={images.join()} images={images} stage={gallery} /> : null}
    </>
  );
}

/** Scenes whose shards line up into solid blocks. */
const SOLID = new Set<SceneName>(["page", "chart", "steps"]);
const AXIS = new THREE.Vector3(0.35, 1, 0.1).normalize();

/** The site-wide scene. Fixed behind every page's text, above its backgrounds. */
export default function World({ path, compact, onReady, onLost }: { path: string; compact: boolean; onReady: () => void; onLost: () => void }) {
  const [dpr, setDpr] = useState(compact ? 1.25 : 1.5);
  return (
    <Canvas
      dpr={[1, dpr]}
      camera={{ position: [0, 0, 10], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
      resize={{ scroll: false, debounce: { scroll: 0, resize: 120 } }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener(
          "webglcontextlost",
          (e) => {
            e.preventDefault();
            onLost();
          },
          { once: true },
        );
        onReady();
      }}
    >
      {/* A device that cannot keep up drops to one pixel per pixel. */}
      <PerformanceMonitor onDecline={() => setDpr(1)} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[-5, 3, 4]} intensity={2.2} color="#FFD9B0" />
      <directionalLight position={[-3, -4, 2]} intensity={1.4} color="#FA5A1E" />
      <directionalLight position={[5, 3, 4]} intensity={2.2} color="#CFE2FF" />
      <directionalLight position={[4, -4, 2]} intensity={1.6} color="#0757F2" />
      {/* Studio panels baked once into a small cube map: no HDR download, no post-processing. */}
      <Environment resolution={256} frames={1}>
        <Lightformer intensity={3} color="#ffffff" position={[0, 5, 3]} scale={[9, 0.6, 1]} target={[0, 0, 0]} />
        <Lightformer intensity={5} color="#FF7A2A" position={[-6, 0, 1]} scale={[3, 7, 1]} target={[0, 0, 0]} />
        <Lightformer intensity={5} color="#1C93FF" position={[6, 0, 1]} scale={[3, 7, 1]} target={[0, 0, 0]} />
        <Lightformer intensity={2.6} color="#ffffff" position={[-4.6, -1.2, 5.4]} rotation-z={0.5} scale={[0.35, 7, 1]} />
        <Lightformer intensity={1.4} color="#C9DBFF" position={[-2.6, -1.2, 6.2]} rotation-z={0.5} scale={[0.9, 7, 1]} />
      </Environment>
      <Actors path={path} count={compact ? 160 : 320} />
    </Canvas>
  );
}
