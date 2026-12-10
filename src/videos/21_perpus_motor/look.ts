// Ungu+mint desa pegunungan siang; gudang indoor; pulang golden senja.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day'], [R.tanya, 'indoor'], [R.aspal, 'day'], [R.pulang, 'golden']];
export const INTERIOR = {
  shots: ['tanya', 'muat'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [0, 0.08], [R.tanya * 30, 0.3], [R.aspal * 30, 0.06], [R.sungai * 30, 0.12],
  [R.menunggu * 30, 0.04], [R.pulang * 30, 0.02],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
