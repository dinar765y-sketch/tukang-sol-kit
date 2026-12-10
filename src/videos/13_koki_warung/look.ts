// "Koki Warung yang Resepnya Dicuri": warm saturated warung day (orange/teal/red),
// deep-blue night for the theft (selinap/salin/jebakan), golden outcome. MOOD k: 0 = warm, 1 = blue night.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';
export const TOD: [number, Tod][] = [[0, 'workshop'], [R.selinap, 'workshop'], [R.garam, 'indoor'], [R.spanduk, 'workshop'], [R.akhir, 'golden']];
export const INTERIOR = {
  shots: ['lambai', 'tanya', 'aduk', 'intip', 'kutip', 'selinap', 'salin', 'jebakan', 'garam', 'asli', 'meringis', 'kosong', 'akhir'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
// shot starts (frames): bawa 0, lambai 91, tanya 156, antre 282, aduk 356, intip 438, kutip 596,
// selinap 760, salin 914, jebakan 1063, garam 1132, asli 1217, spanduk 1370, meringis 1455,
// antre2 1524, kosong 1599, akhir 1671
const MOOD_RANGES: [number, number][] = [
  [0, 0.18], [91, 0.1], [156, 0.14], [282, 0.06], [356, 0.08], [438, 0.2], [596, 0.3],
  [760, 0.88], [914, 0.85], [1063, 0.7], [1132, 0.25], [1217, 0.12], [1370, 0.08],
  [1455, 0.18], [1524, 0.06], [1599, 0.35], [1671, 0.05],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
