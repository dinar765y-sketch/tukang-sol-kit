// "Peternak Lebah yang Dikejar Lebahnya Sendiri": honey yellow + garden green + sky blue.
// Golden morning, bright green-blue day, warm kitchen, purple garden, purple-orange dusk.
// MOOD k: 0 = bright day, 1 = blue night.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R, SHOT_START as F} from './timeline';
export const TOD: [number, Tod][] = [[0, 'golden'], [R.sarangmarah, 'day'], [R.peras, 'indoor'], [R.nahpindah, 'day'], [R.lebahpulang, 'golden'], [R.tokoantre, 'day']];
export const INTERIOR = {
  shots: ['peras', 'cicipcatat', 'nahrasa', 'botolrasa'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [F.larikejar, 0.22], [F.laritawa, 0.12], [F.sarangmarah, 0.05], [F.pasarlaris, 0.04],
  [F.angkatsarang, 0.06], [F.larikebun, 0.04], [F.sungai, 0.04], [F.atap, 0.05],
  [F.pasarasap, 0.05], [F.pasarteriak, 0.05], [F.tetangga, 0.06], [F.polkabur, 0.06],
  [F.peras, 0.16], [F.cicipcatat, 0.14], [F.nahpindah, 0.05], [F.nahrasa, 0.1],
  [F.botolrasa, 0.08], [F.lebahpulang, 0.42], [F.tokoantre, 0.04], [F.akhirlari, 0.03],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
