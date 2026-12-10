// "Terkunci Berdua dengan Singa": savanna green + sand yellow bright day,
// warm interiors (clinic/souvenir), golden sunset only for the road home.
// MOOD k: 0 = bright day, 1 = blue night (never fully night here).
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R, SHOT_START as F} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day'], [R.klinik, 'indoor'], [R.singajinak, 'day'], [R.suvenir, 'indoor'], [R.pulang, 'golden']];
export const INTERIOR = {
  shots: ['klinik', 'suvenir', 'singaecu', 'pintuslam', 'kalungecu', 'mulutecu'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [F.terkunci, 0.06], [F.singaecu, 0.08], [F.jeruji, 0.06], [F.gerbang, 0.04],
  [F.gajah, 0.04], [F.monyet, 0.05], [F.kunciluar, 0.05], [F.merangkak, 0.07],
  [F.sentuhkunci, 0.08], [F.pintuslam, 0.1], [F.panjat, 0.07], [F.loket, 0.05],
  [F.klinik, 0.14], [F.singajinak, 0.05], [F.kalungecu, 0.08], [F.berimakan, 0.05],
  [F.mulutecu, 0.08], [F.lepaskunci, 0.05], [F.suvenir, 0.12], [F.pulang, 0.05],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
