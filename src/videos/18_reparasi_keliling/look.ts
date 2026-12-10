// "Tukang Reparasi yang Menolak Bayaran": brick-red + cream warm afternoon, golden dusk at the old house.
// MOOD k: 0 = warm day, 1 = blue night (only the final pulang shot leans night).
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';
export const TOD: [number, Tod][] = [[0, 'workshop'], [R.gang, 'day'], [R.dapur, 'indoor'], [R.pasar, 'day'],
  [R.sekolah, 'indoor'], [R.warung, 'workshop'], [R.teras, 'day'], [R.nah, 'golden'], [R.radio, 'indoor'], [R.amplop, 'golden']];
export const INTERIOR = {
  shots: ['bengkel', 'dapur', 'api', 'sekolah', 'warung', 'radio', 'teh'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [0, 0.1], [92, 0.05], [172, 0.06], [281, 0.12], [449, 0.06], [612, 0.1], [760, 0.14],
  [923, 0.12], [1016, 0.2], [1085, 0.3], [1238, 0.42], [1391, 0.3], [1556, 0.5], [1708, 0.68],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
