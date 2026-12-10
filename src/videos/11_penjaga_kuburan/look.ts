// "Penjaga Kuburan dan Makam Tanpa Nama": saturated green cemetery day, dawn gold hook,
// warm golden-hour outcome. MOOD k: 0 = warm, 1 = blue night (kept low: daytime story).
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';
export const TOD: [number, Tod][] = [[0, 'golden'], [R.gerbang, 'day'], [R.titip, 'golden'], [R.isi, 'day'], [R.tiba, 'golden']];
export const INTERIOR = {
  shots: [] as string[],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
// shot starts (frames, approx from timeline): tanam 0, nisan 105, gerbang 186, tanya 247, rawat 314,
// ramai 448, sepi 528, bisik ~586, tunggu ~660, kutip 719, baca 873, titip 1030, pergi 1110,
// isi 1178, musim 1328, tiba 1468, lari 1568, haru 1635, bersama ~1710
const MOOD_RANGES: [number, number][] = [
  [0, 0.12], [186, 0.22], [448, 0.3], [586, 0.35], [1030, 0.15], [1178, 0.25],
  [1328, 0.4], [1468, 0.1], [1635, 0.05],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.45, -1.6], [-1.6, -1.8]];
