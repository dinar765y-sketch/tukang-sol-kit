// "Pengantar Ikan ke Pulau yang Tidak Ada di Peta": turquoise + dawn-sand family,
// slate-turquoise storm, coral sunset, indigo starry night. MOOD k: 0 = warm, 1 = blue night.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R, SHOT_START as S} from './timeline';
export const TOD: [number, Tod][] = [[0, 'golden'], [R.tanya, 'day'], [R.badai, 'workshop'], [R.karang, 'day'], [R.makan, 'indoor'], [R.sekolah, 'day'], [R.pamit, 'golden'], [R.malam, 'workshop']];
export const INTERIOR = {
  shots: ['makan'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [S.muat, 0.1], [S.peta, 0.08], [S.tanya, 0.04], [S.pilih, 0.04], [S.tolak, 0.1],
  [S.dialog, 0.05], [S.camar, 0.05], [S.badai, 0.62], [S.timba, 0.68], [S.karang, 0.05],
  [S.sambut, 0.04], [S.nah, 0.12], [S.asal, 0.22], [S.bagi, 0.05], [S.makan, 0.14],
  [S.sekolah, 0.04], [S.sumur, 0.06], [S.pamit, 0.28], [S.malam, 0.9], [S.akhir, 0.85],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
