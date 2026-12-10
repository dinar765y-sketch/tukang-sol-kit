// "Layangan Raksasa yang Tiga Tahun Tidak Pernah Turun": warm orange-purple sunset outdoors,
// warm wood workshop/porch interiors, golden morning only for the flashback, blue-purple
// night only for porch/leaving. MOOD k: 0 = warm sunset, 1 = blue night.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R, SHOT_START as F} from './timeline';
export const TOD: [number, Tod][] = [[0, 'golden'], [R.bengkel, 'workshop'], [R.sawah, 'golden'], [R.ikatflash, 'day'], [R.terasmalam, 'indoor'], [R.lapangan, 'golden'], [R.gulung, 'workshop']];
export const INTERIOR = {
  shots: ['bengkel', 'kertas', 'janji', 'terasmalam', 'gulung'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [F.aerial, 0.16], [F.beringin, 0.14], [F.larang, 0.12], [F.bengkel, 0.1], [F.kertas, 0.1],
  [F.sawah, 0.13], [F.bukit, 0.15], [F.pasar, 0.18], [F.sekolah, 0.12], [F.panjat, 0.16],
  [F.henti, 0.17], [F.atap, 0.24], [F.ikatflash, 0.04], [F.janji, 0.08], [F.terasmalam, 0.42],
  [F.pergikoper, 0.5], [F.lapangan, 0.14], [F.tarik, 0.16], [F.turun, 0.15], [F.gulung, 0.2],
];
export const MOOD = (f: number) => { let k = 0.16; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
