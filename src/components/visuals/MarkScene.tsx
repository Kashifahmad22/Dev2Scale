"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { MARK_CENTER, markPolygons, type Side } from "@/lib/mark";

const SCALE = 1 / 48;
const WIDTH = 6.9;

/** The pieces never move further apart than this share of the mark: it always reads as the logo. */
const MAX_SPREAD = 0.08;
/** How far each piece sits forward or back when the mark opens, in world units. */
const LAYER = [0.34, -0.12, 0.2, -0.12, 0.34];
const DUST = 56;

const GLASS: Record<Side, { base: string; edge: string }> = {
  ember: { base: "#0B0908", edge: "#FFA81F" },
  blue: { base: "#070A14", edge: "#1C93FF" },
};

/**
 * Light held inside the glass: logo colour pooling at the foot of each piece,
 * smoke in the middle, a faint lift at the top. Bottom row first.
 */
const GLOW: Record<Side, [number, string][]> = {
  ember: [[0, "#FF6A22"], [0.3, "#D04A10"], [0.62, "#3A1507"], [1, "#6B3A0A"]],
  blue: [[0, "#1668FF"], [0.3, "#0B4AD6"], [0.62, "#071A4A"], [1, "#0F4A8A"]],
};

function glowTexture(side: Side) {
  const rows = 64;
  const data = new Uint8Array(rows * 4);
  const c = new THREE.Color();
  for (let i = 0; i < rows; i++) {
    const v = i / (rows - 1);
    const k = Math.max(1, GLOW[side].findIndex(([stop]) => stop >= v));
    const [a, from] = GLOW[side][k - 1];
    const [b, to] = GLOW[side][k];
    c.set(from).lerp(new THREE.Color(to), (v - a) / (b - a)).convertLinearToSRGB();
    data.set([c.r * 255, c.g * 255, c.b * 255, 255], i * 4);
  }
  const map = new THREE.DataTexture(data, 1, rows);
  map.colorSpace = THREE.SRGBColorSpace;
  map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  return map;
}

/**
 * The five logo polygons, extruded and bevelled. Smoked glass lit from studio
 * panels. They tilt as one solid; the pointer and the scroll only ease them
 * slightly apart in depth.
 */
function Mark() {
  const group = useRef<THREE.Group>(null);
  const spread = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  const parts = useMemo(
    () =>
      markPolygons.map(({ side, points }) => {
        const shape = new THREE.Shape(
          points.map(([x, y]) => new THREE.Vector2((x - MARK_CENTER[0]) * SCALE, (MARK_CENTER[1] - y) * SCALE)),
        );
        const body = new THREE.ExtrudeGeometry(shape, {
          depth: 0.62,
          bevelEnabled: true,
          bevelThickness: 0.09,
          bevelSize: 0.06,
          bevelSegments: 4,
        });
        body.translate(0, 0, -0.31);
        // Map the glow by height within the piece.
        body.computeBoundingBox();
        const { min, max } = body.boundingBox as THREE.Box3;
        const pos = body.attributes.position;
        const uv = body.attributes.uv;
        for (let i = 0; i < pos.count; i++) uv.setXY(i, 0.5, (pos.getY(i) - min.y) / (max.y - min.y));
        const home = min.clone().add(max).multiplyScalar(0.5);
        return { side, body, home };
      }),
    [],
  );
  const glow = useMemo(() => ({ ember: glowTexture("ember"), blue: glowTexture("blue") }), []);
  useEffect(
    () => () => {
      parts.forEach((p) => p.body.dispose());
      glow.ember.dispose();
      glow.blue.dispose();
    },
    [parts, glow],
  );

  // The canvas ignores pointer events so the page stays clickable: listen on the window.
  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useFrame(({ clock }, rawDelta) => {
    const g = group.current;
    if (!g) return;
    const delta = Math.min(rawDelta, 1 / 30);
    const t = clock.elapsedTime;
    const { x, y } = pointer.current;
    const scroll = Math.min(window.scrollY / window.innerHeight, 1);
    const { damp } = THREE.MathUtils;
    g.rotation.y = damp(g.rotation.y, -0.28 + x * 0.24 + scroll * 0.3 + Math.sin(t * 0.45) * 0.11, 2.6, delta);
    g.rotation.x = damp(g.rotation.x, 0.13 + y * 0.14 + Math.sin(t * 0.37) * 0.035, 2.6, delta);
    g.position.y = Math.sin(t * 0.7) * 0.1;
    // Drifts back by about 8% of the camera distance as the hero scrolls away.
    g.position.z = damp(g.position.z, scroll * -0.65, 4, delta);
    spread.current = damp(spread.current, Math.min(MAX_SPREAD, Math.hypot(x, y) * 0.035 + scroll * 0.08 + (1 + Math.sin(t * 0.7)) * 0.008), 4, delta);
    const open = spread.current / MAX_SPREAD;
    g.children.forEach((piece, i) => {
      const { home } = parts[i];
      piece.position.set(home.x * spread.current, home.y * spread.current, LAYER[i] * open);
    });
  });

  return (
    <group ref={group} rotation={[0.13, -0.28, 0]} scale={Math.min(1, (viewport.width * 0.82) / WIDTH)}>
      {parts.map(({ side, body }, i) => (
        <mesh key={i} geometry={body}>
          <meshPhysicalMaterial
            color={GLASS[side].base}
            emissive="#ffffff"
            emissiveMap={glow[side]}
            emissiveIntensity={0.5}
            metalness={0.3}
            roughness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.05}
            ior={1.7}
            specularColor={GLASS[side].edge}
            envMapIntensity={1.05}
          />
        </mesh>
      ))}
    </group>
  );
}

/** A few motes of light around the mark, ember on the left and blue on the right. */
function Dust() {
  const points = useRef<THREE.Points>(null);
  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(DUST * 3);
    const colors = new Float32Array(DUST * 3);
    const ember = new THREE.Color("#FFA81F");
    const blue = new THREE.Color("#1C93FF");
    // Fixed scatter from irrational steps: the same calm field on every visit.
    for (let i = 0; i < DUST; i++) {
      const x = ((i * 0.618034) % 1) * 2 - 1;
      positions.set([x * 6, (((i * 0.754878) % 1) * 2 - 1) * 2.7, (((i * 0.569841) % 1) * 2 - 1) * 1.8 - 0.6], i * 3);
      (x < 0 ? ember : blue).toArray(colors, i * 3);
    }
    return { positions, colors };
  }, []);
  useFrame(({ clock }) => {
    const p = points.current;
    if (!p) return;
    p.rotation.y = Math.sin(clock.elapsedTime * 0.08) * 0.14;
    p.position.y = Math.sin(clock.elapsedTime * 0.25) * 0.16;
  });
  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} vertexColors transparent opacity={0.55} depthWrite={false} sizeAttenuation />
    </points>
  );
}

/** Steps the resolution down when frames run slow, so the page stays smooth on weak GPUs. */
function SteadyFrames() {
  const setDpr = useThree((s) => s.setDpr);
  const run = useRef({ frames: 0, time: 0, step: 0 });
  useFrame((_, delta) => {
    const r = run.current;
    if (r.step > 1 || delta > 1) return;
    r.frames += 1;
    r.time += delta;
    if (r.frames < 30) return;
    if (r.time / r.frames > 1 / 40) setDpr([1, 0.6][r.step++]);
    r.frames = 0;
    r.time = 0;
  });
  return null;
}

export default function MarkScene({
  active,
  onReady,
  onLost,
}: {
  /** False once the hero is off screen: rendering stops. */
  active: boolean;
  onReady: () => void;
  onLost: () => void;
}) {
  const small = window.innerWidth < 768;
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={small ? 1 : [1, 1.5]}
      camera={{ position: [0, 0, 8.1], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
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
      <directionalLight position={[-5, 3, 4]} intensity={2.4} color="#FFA81F" />
      <directionalLight position={[-3, -4, 2]} intensity={1.6} color="#FA5A1E" />
      <directionalLight position={[5, 3, 4]} intensity={2.4} color="#1C93FF" />
      <directionalLight position={[4, -4, 2]} intensity={1.8} color="#0757F2" />
      {/* Studio panels baked once into a small cube map: no HDR download, no post-processing. */}
      <Environment resolution={small ? 64 : 256} frames={1}>
        <Lightformer intensity={3} color="#ffffff" position={[0, 5, 3]} scale={[9, 0.6, 1]} target={[0, 0, 0]} />
        <Lightformer intensity={5} color="#FF7A2A" position={[-6, 0, 1]} scale={[3, 7, 1]} target={[0, 0, 0]} />
        <Lightformer intensity={5} color="#1C93FF" position={[6, 0, 1]} scale={[3, 7, 1]} target={[0, 0, 0]} />
        {/* Two slim softboxes sweep across the faces as the mark turns. */}
        <Lightformer intensity={2.6} color="#ffffff" position={[-4.6, -1.2, 5.4]} rotation-z={0.5} scale={[0.35, 7, 1]} />
        <Lightformer intensity={1.4} color="#C9DBFF" position={[-2.6, -1.2, 6.2]} rotation-z={0.5} scale={[0.9, 7, 1]} />
      </Environment>
      <Mark />
      <Dust />
      <SteadyFrames />
    </Canvas>
  );
}
