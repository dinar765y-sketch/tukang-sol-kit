// "Pemanjat Kelapa Paling Banyak, Padahal Takut Ketinggian": coconut green + tropical yellow
// + trunk brown; orange dawn hook, bright morning grove/market, warm porch, golden sore finale.
// MOOD k: 0 = bright day, 1 = blue night (never deep here; dawn/sore only warm).
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R, SHOT_START as F} from './timeline';
export const TOD: [number, Tod][] = [[0, 'golden'], [R.tanyatangga, 'day'], [R.upahmonyet, 'indoor'], [R.mogok, 'day'], [R.sorakakhir, 'golden']];
export const INTERIOR = {
  shots: ['insertcatatan', 'insertharga', 'insertkarung', 'upahmonyet'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [F.panjathook, 0.14], [F.insertcatatan, 0.08], [F.tanyatangga, 0.04], [F.tanggagoyang, 0.05],
  [F.turunlari, 0.04], [F.hujankelapa, 0.04], [F.gerobakjalan, 0.04], [F.pasar, 0.04],
  [F.insertharga, 0.08], [F.pucuktertutup, 0.05], [F.kelapajatuh, 0.04], [F.insertkarung, 0.08],
  [F.nahmonyet, 0.04], [F.sembunyi, 0.06], [F.monyetjatuhkan, 0.04], [F.upahmonyet, 0.14],
  [F.mogok, 0.04], [F.panjatpucuk, 0.05], [F.sorakakhir, 0.12],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
