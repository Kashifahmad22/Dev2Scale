"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { Stage } from "@/components/world/scenes";

/** Real project screenshots on a slowly turning drum. Scrolling turns it further. */
export function Gallery({ images, stage }: { images: string[]; stage: React.MutableRefObject<Stage | null> }) {
  const group = useRef<THREE.Group>(null);
  const step = (Math.PI * 2) / images.length;

  const panels = useMemo(() => {
    const arc = step * 0.86;
    const aspect = 4 / 3;
    const geometry = new THREE.CylinderGeometry(1, 1, arc / aspect, 24, 1, true, -arc / 2, arc);
    const loader = new THREE.TextureLoader();
    const materials = images.map((src) => {
      const map = loader.load(`/_next/image?url=${encodeURIComponent(src)}&w=1080&q=75`, (t) => {
        // Crop to the top of the page, like a browser window.
        const image = t.image as HTMLImageElement;
        t.repeat.y = Math.min(1, image.width / image.height / aspect);
        t.offset.y = 1 - t.repeat.y;
      });
      map.colorSpace = THREE.SRGBColorSpace;
      map.anisotropy = 4;
      return new THREE.MeshBasicMaterial({ map, toneMapped: false });
    });
    // Seen from behind, a panel is dark glass rather than a mirrored page.
    const back = new THREE.MeshStandardMaterial({ color: "#0D1B3D", metalness: 0.5, roughness: 0.25, side: THREE.BackSide });
    return { geometry, materials, back };
  }, [images, step]);

  useEffect(
    () => () => {
      panels.geometry.dispose();
      panels.back.dispose();
      panels.materials.forEach((m) => {
        m.map?.dispose();
        m.dispose();
      });
    },
    [panels],
  );

  useFrame(({ clock }) => {
    const g = group.current;
    const s = stage.current;
    if (!g) return;
    g.visible = Boolean(s);
    if (!s) return;
    const radius = Math.min(s.w * 0.54, s.h * 1.15);
    g.scale.setScalar(radius);
    g.position.set(s.x, s.y, -radius * 0.55);
    g.rotation.set(0.12, clock.elapsedTime * 0.16 + s.progress * 3, 0);
  });

  return (
    <group ref={group} visible={false}>
      {panels.materials.map((m, i) => (
        <group key={i} rotation-y={i * step}>
          <mesh geometry={panels.geometry} material={m} />
          <mesh geometry={panels.geometry} material={panels.back} />
        </group>
      ))}
    </group>
  );
}
