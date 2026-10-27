import type { Cam } from "./camera";
import { BAR, BEAT, SECTION, at } from "./lib";

/** Every event of the film, in film frames on the grid (102.86 BPM: a beat is 35 frames, a bar 140). */
export const F = {
  // Scene 1: Grundriss rein
  zoneIn: 6,
  title1: 30,
  grab: at(0, 1.5),
  release: at(1),
  sheetLand: at(1, 1.5),
  title1Out: at(1, 3.4),
  // Scene 2: the AI draws
  see: SECTION.scan!,
  title2: SECTION.scan! + 12,
  outerStart: at(2, 1),
  outerStep: BEAT * 0.4,
  innerStart: at(3, 0.6),
  innerStep: BEAT / 4,
  doorStart: at(3, 2.5),
  doorStep: BEAT / 6,
  roomStart: at(4, 0.5),
  roomStep: BEAT / 5,
  title2Out: SECTION.rise! - 14,
  // Scene 3: storeys
  tilt: SECTION.rise!,
  egRise: at(5, 1),
  egRiseLen: BAR,
  title3: at(6, 2),
  stack: at(6, 2),
  land1: at(6, 3.5),
  land2: at(7, 1.5),
  land3: at(7, 3.5),
  title3Out: SECTION.dip! - 4,
  // Dip and the model
  roofHover: at(8),
  roofLand: SECTION.model!,
  title4: SECTION.model! + 18,
  title4Out: SECTION.edit! - 16,
  // Scene 5: edit
  title5: SECTION.edit! + 10,
  hover: at(11, 2),
  click: at(11, 2.6),
  card: at(11, 2.8),
  field: at(12, 1),
  type: at(12, 1.4),
  title5Out: SECTION.export! - 14,
  // Scene 6: export
  title6: SECTION.export! + 10,
  button: SECTION.export! + 16,
  press: at(14, 0),
  done: at(14, 2.5),
  title6Out: SECTION.end! - 14,
  // Scene 7: end
  morph: SECTION.end!,
  logo: at(15, 3),
  word: at(16, 0),
  tag: at(16, 1),
  url: at(16, 2),
  fade: Math.round(17.5 * BAR) - 12,
} as const;

/**
 * Monotone cubic interpolation (Fritsch and Carlson) through keyframes: the velocity is continuous
 * at every key, so the camera never stops dead at an accent, and it never overshoots a value.
 */
export function smooth(frame: number, xs: number[], ys: number[]) {
  const n = xs.length;
  if (frame <= xs[0]!) return ys[0]!;
  if (frame >= xs[n - 1]!) return ys[n - 1]!;
  const d: number[] = [];
  const m: number[] = [];
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1]! - ys[i]!) / (xs[i + 1]! - xs[i]!));
  m.push(d[0]!);
  for (let i = 1; i < n - 1; i++) m.push(d[i - 1]! * d[i]! <= 0 ? 0 : (d[i - 1]! + d[i]!) / 2);
  m.push(d[n - 2]!);
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
      continue;
    }
    const a = m[i]! / d[i]!;
    const b = m[i + 1]! / d[i]!;
    const s = a * a + b * b;
    if (s > 9) {
      const t = 3 / Math.sqrt(s);
      m[i] = t * a * d[i]!;
      m[i + 1] = t * b * d[i]!;
    }
  }
  let i = 0;
  while (frame > xs[i + 1]!) i++;
  const h = xs[i + 1]! - xs[i]!;
  const t = (frame - xs[i]!) / h;
  const t2 = t * t;
  const t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * ys[i]! + (t3 - 2 * t2 + t) * h * m[i]! + (-2 * t3 + 3 * t2) * ys[i + 1]! + (t3 - t2) * h * m[i + 1]!;
}

const K = [0, 280, 700, 980, 1120, 1190, 1520, 1680, 1800, 1910, 2080, 2260, 2450];
const AZ = [0, 0, 0, 24, 31, 35, 62, 16, 18, 27, 34, 45, 45];
const EL = [89.9, 89.9, 89.9, 40, 36, 34, 23, 9, 10, 26, 30, 35.26, 35.26];
const DIST = [31, 29, 28, 39, 41, 42, 41, 37, 38, 50, 52, 180, 186];
const TX = [-4.4, -4.6, -4.4, -1.2, -0.6, -1.0, -2.4, 2.2, 2.2, 4.2, 4.4, 0, 0];
const TY = [0, 0, 0, 4.2, 5.2, 5.0, 3.6, 7.9, 7.9, 7.0, 7.0, 4.5, 4.5];
const TZ = [0, 0, 0, 0, 0, 0, 0, 4.4, 4.4, 0, 0, 0, 0];
const FOV = [30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 8, 8];

/** The end cube: side and centre in world metres (Scene3D draws it, the end card matches it). */
export const CUBE_S = 9;

export function camAt(frame: number): Cam {
  return {
    az: smooth(frame, K, AZ),
    el: smooth(frame, K, EL),
    dist: smooth(frame, K, DIST),
    target: [smooth(frame, K, TX), smooth(frame, K, TY), smooth(frame, K, TZ)],
    fov: smooth(frame, K, FOV),
  };
}
