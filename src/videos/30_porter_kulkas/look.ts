// "Porter yang Menggendong Kulkas ke Puncak Gunung": pine green + stone grey + fridge red.
// Dawn blue-purple, bright green day, grey-blue rain, dark blue warung night, warm dusk descent.
// MOOD k: 0 = bright day, 1 = blue night.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R, SHOT_START as F} from './timeline';
export const TOD: [number, Tod][] = [[0, 'golden'], [R.barangringan, 'day'], [R.naikfajar, 'golden'], [R.hutanpinus, 'day'], [R.hujantebing, 'day'], [R.pospisang, 'day'], [R.curimakanan, 'indoor'], [R.dorongtanjakan, 'day'], [R.warungramai, 'indoor'], [R.turunrusak, 'golden']];
export const INTERIOR = {
  shots: ['curimakanan', 'warungramai', 'kotakterkunci'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [F.hookgendong, 0.34], [F.barangringan, 0.05], [F.ikatbasecamp, 0.08], [F.naikfajar, 0.36],
  [F.hutanpinus, 0.05], [F.miringkulkas, 0.06], [F.jembatan, 0.04], [F.taligoyang, 0.05],
  [F.hujantebing, 0.3], [F.terpeleset, 0.32], [F.monyetkejar, 0.05], [F.pospisang, 0.05],
  [F.nahkosong, 0.04], [F.lemarimonyet, 0.05], [F.curimakanan, 0.55], [F.kotakterkunci, 0.2],
  [F.dorongtanjakan, 0.06], [F.angkatmasuk, 0.1], [F.warungramai, 0.6], [F.turunrusak, 0.38],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
