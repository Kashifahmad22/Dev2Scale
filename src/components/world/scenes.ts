import * as THREE from "three";
import { MARK_HEIGHT, MARK_WIDTH, type Piece } from "@/components/world/glass";

/**
 * What the world does behind a section. "mark", "orbit", "hub", "steps", "page", "loop", "chart",
 * "voice" and "gallery" are drawn inside an element that reserves room for them;
 * the rest keep to the edges of the screen.
 */
export const SCENES = ["mark", "orbit", "hub", "steps", "page", "loop", "chart", "voice", "gallery", "scatter", "streams", "wave", "frame", "helix"] as const;
export type SceneName = (typeof SCENES)[number];

export interface Stage {
  scene: SceneName;
  /** Slot (or screen) centre and size, in world units. */
  x: number;
  y: number;
  w: number;
  h: number;
  /** 0 as the section enters at the bottom, 1 as it leaves at the top. */
  progress: number;
}

export interface View {
  /** Visible world size at z = 0. */
  width: number;
  height: number;
  /** Half the width of the text column: loose things keep outside it. */
  column: number;
  time: number;
  pointer: { x: number; y: number };
}

export interface Pose {
  position: THREE.Vector3;
  quaternion: THREE.Quaternion;
  scale: number;
}

const euler = new THREE.Euler();
const TAU = Math.PI * 2;

/** Ring sizes of the hub: Build, Automate, Grow. */
const RINGS = [0.42, 0.7, 1];

/** Resting places beside the page, in half-screens from the centre. */
const EDGE: [number, number][] = [[-0.99, 0.12], [-0.93, -0.7], [0.93, 0.72], [0.97, -0.62], [1, 0.06]];

/** Keeps a piece beside the text column, half off screen where the margin is thin. */
function margin(ex: number, view: View, scale: number) {
  return Math.sign(ex) * Math.max((Math.abs(ex) * view.width) / 2, view.column + scale * 0.95);
}

export function posePiece(stage: Stage, view: View, piece: Piece, i: number, out: Pose) {
  const { time: t, pointer } = view;
  const p = stage.progress;
  const small = view.width < 4;

  if (stage.scene === "mark") {
    const s = Math.min((stage.w * 0.86) / MARK_WIDTH, (stage.h * 0.84) / MARK_HEIGHT);
    euler.set(0.16 + pointer.y * 0.18, -0.34 + pointer.x * 0.34 + Math.sin(t * 0.35) * 0.1 + (p - 0.5) * 1.1, 0);
    out.quaternion.setFromEuler(euler);
    out.position.copy(piece.home).multiplyScalar(s).applyQuaternion(out.quaternion);
    out.position.x += stage.x;
    out.position.y += stage.y + Math.sin(t * 0.6) * 0.05;
    out.scale = s;
    return;
  }

  if (stage.scene === "hub") {
    // One piece per service, each on its own ring.
    const a = (i / 5) * TAU * 2 + t * (0.32 - i * 0.03) + p * 1.5;
    const radius = Math.min(stage.w * 0.48, stage.h * 0.62) * RINGS[i % 3];
    out.position.set(Math.cos(a) * radius, 0, Math.sin(a) * radius);
    turn(out.position, 0.5 + pointer.y * 0.15, pointer.x * 0.2);
    out.position.x += stage.x;
    out.position.y += stage.y;
    euler.set(0.2, Math.sin(t * 0.4 + i) * 0.7, 0);
    out.quaternion.setFromEuler(euler);
    out.scale = stage.h * 0.075;
    return;
  }
  if (stage.scene === "steps") {
    // Five steps, a piece of the mark standing on each.
    const cell = Math.min(stage.w / 16, stage.h / 13);
    out.position.set((i - 2) * cell * 3, (i - 2) * cell * 1.7 + cell * 2.1 + Math.sin(t * 1.1 + i * 0.7) * cell * 0.25, 0);
    turn(out.position, 0.3 + pointer.y * 0.12, -0.5 + pointer.x * 0.25 + (p - 0.5) * 0.7);
    out.position.x += stage.x;
    out.position.y += stage.y;
    euler.set(0.1, -0.5 + Math.sin(t * 0.5 + i) * 0.4, 0);
    out.quaternion.setFromEuler(euler);
    out.scale = cell * 0.95;
    return;
  }

  const spin = t * 0.12 + p * 2.2 + i * 1.3;
  if (stage.scene === "orbit" || stage.scene === "voice" || stage.scene === "loop") {
    const a = (i / 5) * TAU + t * 0.14 + p * 2.4;
    const loop = stage.scene === "loop";
    const x = Math.cos(a);
    const y = loop ? Math.sin(2 * a) * 0.5 : Math.sin(a);
    out.position.set(
      stage.x + x * (stage.w / 2) * (loop ? 0.82 : 1.02),
      stage.y + y * (stage.h / 2) * (loop ? 0.9 : 1.04),
      loop ? Math.sin(a) * 0.7 : -0.5,
    );
    euler.set(Math.sin(spin) * 0.5, spin, Math.cos(spin) * 0.25);
    out.scale = loop ? stage.w * 0.075 : small ? 0.13 : 0.24;
  } else if (stage.scene === "scatter") {
    out.scale = small ? 0.2 : 0.42;
    // Broken apart: every piece drifts and tumbles at its own depth.
    const [ex, ey] = EDGE[i];
    out.position.set(margin(ex * 0.96, view, out.scale), ey * (view.height / 2) + (p - 0.5) * (1.6 + i * 0.5), -0.6 + i * 0.3);
    euler.set(spin * 1.3, spin, spin * 0.6);
  } else {
    const [ex, ey] = EDGE[i];
    out.scale = small ? 0.17 : 0.38;
    out.position.set(margin(ex, view, out.scale), ey * (view.height / 2) + (p - 0.5) * 0.9 + Math.sin(t * 0.5 + i) * 0.06, 0);
    euler.set(0.2 + Math.sin(spin) * 0.25, -0.4 + Math.sin(spin * 0.7) * 0.7, 0);
  }
  out.quaternion.setFromEuler(euler);
}

export interface Shard {
  position: THREE.Vector3;
  size: THREE.Vector3;
  color: THREE.Color;
}

const AMBER = new THREE.Color("#FFA81F");
const EMBER = new THREE.Color("#FA5A1E");
const SKY = new THREE.Color("#1C93FF");
const BLUE = new THREE.Color("#0757F2");
const WHITE = new THREE.Color("#DCE6FA");
const SMOKE = new THREE.Color("#1B2B52");

/** Ember on the left, blue on the right, as in the logo. */
function heat(out: THREE.Color, x: number, r: number) {
  if (x < 0) out.copy(EMBER).lerp(AMBER, r);
  else out.copy(BLUE).lerp(SKY, r);
}

/** A rotation about a slot's own centre, so flat formations read as solid. */
function turn(v: THREE.Vector3, rx: number, ry: number) {
  const x = v.x * Math.cos(ry) + v.z * Math.sin(ry);
  const z = -v.x * Math.sin(ry) + v.z * Math.cos(ry);
  v.set(x, v.y * Math.cos(rx) - z * Math.sin(rx), v.y * Math.sin(rx) + z * Math.cos(rx));
}

/** `r` holds four fixed random numbers for this shard. */
export function poseShard(stage: Stage, view: View, i: number, count: number, r: readonly number[], out: Shard) {
  const { time: t, pointer } = view;
  const W = view.width / 2;
  const H = view.height / 2;
  const p = stage.progress;
  const { position, size, color } = out;
  const dust = 0.022 + r[3] * 0.045;

  switch (stage.scene) {
    case "page": {
      // The shards tile into a web page: header, headline, button, image, cards.
      const cols = 20;
      const rows = Math.floor(count / cols);
      if (i >= cols * rows) return void size.setScalar(0);
      const c = i % cols;
      const row = Math.floor(i / cols);
      const v = row / rows;
      const cell = Math.min(stage.w / cols, stage.h / rows) * 0.98;
      const gap = (v > 0.12 && v < 0.2) || (v > 0.6 && v < 0.68) || (v > 0.68 && c % 7 === 6);
      const header = v <= 0.12;
      const image = c >= 11 && v < 0.62;
      const headline = !header && !image && v < 0.44 && c < 9 - (row % 2) * 2;
      const button = !header && v >= 0.44 && v < 0.56 && c < 5;
      const lift = image ? 0.16 : button ? 0.22 : headline ? 0.1 : 0;
      position.set((c - (cols - 1) / 2) * cell, ((rows - 1) / 2 - row) * cell, lift + Math.sin(t * 0.9 + c * 0.35 + row * 0.3) * 0.045);
      turn(position, 0.18 + pointer.y * 0.12, -0.42 + pointer.x * 0.25 + (p - 0.5) * 0.7);
      position.x += stage.x;
      position.y += stage.y;
      size.setScalar(gap ? 0 : cell * 0.82);
      size.z *= image ? 1.4 : 0.7;
      color.copy(header ? BLUE : button ? EMBER : headline ? WHITE : image ? SKY : SMOKE);
      if (image) color.lerp(BLUE, (row / rows) * 1.4);
      return;
    }
    case "hub": {
      // Three rings (Build, Automate, Grow) around one core.
      const ring = r[0] < 0.2 ? 0 : r[0] < 0.52 ? 1 : 2;
      const a = r[1] * TAU + t * (0.16 - ring * 0.04);
      const core = i % 6 === 0;
      const reach = Math.min(stage.w * 0.48, stage.h * 0.62);
      if (core) {
        const lat = Math.acos(1 - 2 * r[2]);
        const radius = reach * 0.2;
        position.set(Math.sin(lat) * Math.cos(a * 2) * radius, Math.cos(lat) * radius, Math.sin(lat) * Math.sin(a * 2) * radius);
      } else {
        const radius = reach * RINGS[ring] + (r[2] - 0.5) * 0.09;
        position.set(Math.cos(a) * radius, (r[3] - 0.5) * 0.07, Math.sin(a) * radius);
      }
      turn(position, 0.5 + pointer.y * 0.15, pointer.x * 0.2);
      heat(color, position.x, r[2]);
      position.x += stage.x;
      position.y += stage.y;
      size.setScalar(core ? 0.09 : 0.03 + r[3] * 0.045);
      return;
    }
    case "steps": {
      // Five slabs of 4 × 4 blocks, deeper where there are enough shards.
      const cell = Math.min(stage.w / 16, stage.h / 13);
      const step = i % 5;
      const k = Math.floor(i / 5);
      const layer = Math.floor(k / 16);
      if (layer > 2) return void size.setScalar(0);
      const block = cell * 0.68;
      position.set((step - 2) * cell * 3 + ((k % 4) - 1.5) * block, (step - 2) * cell * 1.7 - layer * block, ((Math.floor(k / 4) % 4) - 1.5) * block);
      turn(position, 0.3 + pointer.y * 0.12, -0.5 + pointer.x * 0.25 + (p - 0.5) * 0.7);
      position.x += stage.x;
      position.y += stage.y;
      size.setScalar(block * 0.9);
      if (step < 2) color.copy(EMBER).lerp(AMBER, step * 0.7);
      else color.copy(BLUE).lerp(SKY, (step - 2) / 2);
      return;
    }
    case "loop": {
      // An endless loop: work that keeps itself moving.
      const u = ((i / count + t * 0.03) % 1) * TAU;
      const spread = 0.05 + r[0] * 0.09;
      position.set(
        Math.cos(u) * stage.w * 0.42 + Math.cos(r[1] * TAU) * spread,
        Math.sin(2 * u) * stage.h * 0.25 + Math.sin(r[1] * TAU) * spread,
        Math.sin(u) * 0.8,
      );
      turn(position, 0.35 + pointer.y * 0.15, pointer.x * 0.35 + (p - 0.5) * 1.2);
      heat(color, position.x, r[2]);
      position.x += stage.x;
      position.y += stage.y;
      size.setScalar(0.035 + r[3] * 0.06);
      return;
    }
    case "chart": {
      // Columns that climb as you scroll. A picture of growth, not a result.
      const bars = 8;
      const bar = i % bars;
      const k = Math.floor(i / bars);
      const levels = Math.ceil(count / bars / 4);
      const level = Math.floor(k / 4);
      const cell = Math.min(stage.w / (bars * 3), stage.h / (levels + 2));
      const rise = THREE.MathUtils.smoothstep(p, 0.1, 0.46) * (0.9 + 0.1 * Math.sin(t * 0.8 - bar * 0.6));
      const top = (0.18 + 0.82 * Math.pow((bar + 1) / bars, 1.5)) * levels * rise;
      position.set((bar - (bars - 1) / 2) * cell * 2.9 + ((k % 2) - 0.5) * cell, (level - levels / 2) * cell, ((Math.floor(k / 2) % 2) - 0.5) * cell);
      turn(position, 0.22 + pointer.y * 0.12, -0.45 + pointer.x * 0.3 + (p - 0.5) * 0.8);
      position.x += stage.x;
      position.y += stage.y;
      size.setScalar(level < top ? cell * 0.88 : 0);
      color.copy(AMBER).lerp(EMBER, Math.min(1, bar / 3));
      if (bar > 3) color.copy(BLUE).lerp(SKY, (bar - 4) / 3);
      return;
    }
    case "voice": {
      // A sphere of speech: rings of light that swell like someone talking.
      const lat = Math.acos(1 - (2 * (i + 0.5)) / count);
      const lon = i * 2.39996 + t * 0.12;
      const talk = Math.max(0, Math.sin(t * 1.7)) * 0.6 + 0.4;
      const swell = 1 + talk * 0.16 * Math.sin(lat * 7 - t * 4) + 0.05 * Math.sin(lon * 3 + t * 2);
      const radius = Math.min(stage.w, stage.h) * 0.4 * swell;
      position.set(Math.sin(lat) * Math.cos(lon) * radius, Math.cos(lat) * radius, Math.sin(lat) * Math.sin(lon) * radius);
      turn(position, 0.3 + pointer.y * 0.2, pointer.x * 0.5 + (p - 0.5) * 1.4);
      size.setScalar(0.05 + r[3] * 0.05);
      heat(color, position.x, r[2]);
      position.x += stage.x;
      position.y += stage.y;
      return;
    }
    case "streams": {
      // Scattered on the left, drawn through the middle, ordered on the right.
      const x = ((r[0] + t * (0.05 + r[1] * 0.04)) % 1) * 2 - 1;
      const lane = Math.round(r[2] * 3) / 3 - 0.5;
      const y = x < 0 ? (r[2] - 0.5) * 1.8 * Math.pow(-x, 0.8) : lane * 1.3 * Math.pow(x, 0.6);
      position.set(x * W * 1.05, stage.y + y * Math.min(stage.h, H) * 1.1, x < 0 ? (r[3] - 0.5) * 1.4 : 0);
      size.setScalar(dust * 1.5 * Math.min(1, (1 - Math.abs(x)) * 6));
      heat(color, x, r[1]);
      break;
    }
    case "wave": {
      // A floor of light rolling under the section: speech, drawn as terrain.
      const cols = Math.ceil(Math.sqrt(count * 3));
      const c = i % cols;
      const row = Math.floor(i / cols);
      const u = (c / (cols - 1)) * 2 - 1;
      position.set(u * W * 1.25, -H * 0.72 + Math.sin(u * 7 + t * 1.4 + row * 0.5) * 0.16 * (1.2 - Math.abs(u) * 0.4) + row * 0.07, 1 - row * 0.42);
      size.setScalar(0.05);
      size.y = 0.05 + Math.abs(Math.sin(u * 9 + t * 2 + row)) * 0.12;
      heat(color, u, r[2]);
      return;
    }
    case "helix": {
      // Two strands climbing the margins.
      const side = i % 2 ? 1 : -1;
      const v = (((i / count + t * 0.012 + p * 0.25) % 1) * 2 - 1) * 1.1;
      const a = v * 9 + (i % 4 > 1 ? Math.PI : 0);
      position.set(side * (Math.max(W * 0.95, view.column + 0.2) + Math.cos(a) * 0.17), v * H, Math.sin(a) * 0.3);
      size.setScalar(dust * 1.15);
      heat(color, side, r[2]);
      return;
    }
    case "scatter": {
      // Leads slipping away: ember falling out of the page.
      const v = 1 - ((r[1] + t * (0.03 + r[2] * 0.05) + p * 0.3) % 1) * 2;
      position.set((r[0] * 2 - 1) * W * 1.05, v * H * 1.15, -1.5 + r[2] * 2);
      size.set(dust, dust * 2.4, dust);
      heat(color, position.x - W * 0.45, r[3]);
      break;
    }
    default: {
      position.set(
        (r[0] * 2 - 1) * W * 1.1,
        (r[1] * 2 - 1) * H * 1.1 + (p - 0.5) * (0.4 + r[2] * 1.4) + Math.sin(t * 0.4 + r[3] * 9) * 0.05,
        -2 + r[2] * 2.6,
      );
      size.setScalar(dust);
      heat(color, position.x, r[3]);
    }
  }
  // Loose dust never sits behind the reading column.
  size.multiplyScalar(THREE.MathUtils.smoothstep(Math.abs(position.x), view.column * 0.96, view.column * 1.08));
}
