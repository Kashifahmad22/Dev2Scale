import * as THREE from "three";
import { MARK_CENTER, markPolygons, type Side } from "@/lib/mark";

/** Logo units → world units, before a scene scales the mark. */
const SCALE = 1 / 48;
export const MARK_WIDTH = 6.6;
export const MARK_HEIGHT = 3.6;

/** Light held in the glass, bottom row first: colour pools at the foot, smoke above. */
const GLOW: Record<Side, [number, string][]> = {
  ember: [[0, "#FF6A22"], [0.3, "#A8330C"], [0.62, "#1E0A05"], [1, "#6B3A0A"]],
  blue: [[0, "#1668FF"], [0.3, "#0A3CB0"], [0.62, "#040C24"], [1, "#0F4A8A"]],
};

function glowTexture(side: Side) {
  const rows = 64;
  const data = new Uint8Array(rows * 4);
  const c = new THREE.Color();
  const to = new THREE.Color();
  for (let i = 0; i < rows; i++) {
    const v = i / (rows - 1);
    const k = Math.max(1, GLOW[side].findIndex(([stop]) => stop >= v));
    const [a, from] = GLOW[side][k - 1];
    const [b, end] = GLOW[side][k];
    c.set(from).lerp(to.set(end), (v - a) / (b - a)).convertLinearToSRGB();
    data.set([c.r * 255, c.g * 255, c.b * 255, 255], i * 4);
  }
  const map = new THREE.DataTexture(data, 1, rows);
  map.colorSpace = THREE.SRGBColorSpace;
  map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  return map;
}

function glassMaterial(side: Side) {
  return new THREE.MeshPhysicalMaterial({
    color: side === "ember" ? "#0B0908" : "#070A14",
    emissive: "#ffffff",
    emissiveMap: glowTexture(side),
    emissiveIntensity: 0.62,
    metalness: 0.3,
    roughness: 0.12,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    ior: 1.7,
    specularColor: new THREE.Color(side === "ember" ? "#FFA81F" : "#1C93FF"),
    envMapIntensity: 1.3,
  });
}

export interface Piece {
  geometry: THREE.BufferGeometry;
  material: THREE.MeshPhysicalMaterial;
  /** Where the piece sits in the assembled mark. Its geometry is centred on itself. */
  home: THREE.Vector3;
}

/** The five polygons of the logo, extruded and bevelled, each free to move alone. */
export function createPieces(): { pieces: Piece[]; dispose: () => void } {
  const materials = { ember: glassMaterial("ember"), blue: glassMaterial("blue") };
  const pieces = markPolygons.map(({ side, points }) => {
    const shape = new THREE.Shape(
      points.map(([x, y]) => new THREE.Vector2((x - MARK_CENTER[0]) * SCALE, (MARK_CENTER[1] - y) * SCALE)),
    );
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.62,
      bevelEnabled: true,
      bevelThickness: 0.09,
      bevelSize: 0.06,
      bevelSegments: 4,
    });
    geometry.computeBoundingBox();
    const { min, max } = geometry.boundingBox as THREE.Box3;
    const { position, uv } = geometry.attributes;
    for (let i = 0; i < position.count; i++) uv.setXY(i, 0.5, (position.getY(i) - min.y) / (max.y - min.y));
    const home = min.clone().add(max).multiplyScalar(0.5);
    geometry.translate(-home.x, -home.y, -home.z);
    home.z = 0;
    return { geometry, material: materials[side], home };
  });
  return {
    pieces,
    dispose: () => {
      pieces.forEach((p) => p.geometry.dispose());
      Object.values(materials).forEach((m) => {
        m.emissiveMap?.dispose();
        m.dispose();
      });
    },
  };
}
