// "Tukang Tambal Ban yang Menyebar Paku": orange-yellow roadside + dark asphalt.
// Dawn orange, bright yellow day, warm interiors, deep blue night, bright morning end.
// MOOD k: 0 = bright day, 1 = blue night.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R, SHOT_START as F} from './timeline';
export const TOD: [number, Tod][] = [[0, 'golden'], [R.pelanggan, 'day'], [R.taburclose, 'golden'], [R.motorbocor, 'day'], [R.pompacabut, 'workshop'], [R.angkatroda, 'day'], [R.warungkopi, 'indoor'], [R.nahsepeda, 'day'], [R.sapumalam, 'golden'], [R.pelangganlagi, 'day']];
export const INTERIOR = {
  shots: ['pompacabut', 'warungkopi', 'kalengbayar'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [F.taburhook, 0.38], [F.pelanggan, 0.08], [F.antre, 0.05], [F.aspal, 0.06],
  [F.taburclose, 0.4], [F.melirik, 0.42], [F.motorbocor, 0.05], [F.pasar, 0.04],
  [F.jembatan, 0.04], [F.pompacabut, 0.16], [F.angkatroda, 0.05], [F.pospolisi, 0.1],
  [F.warungkopi, 0.22], [F.nahsepeda, 0.06], [F.tambalsendiri, 0.06],
  [F.kalengbayar, 0.12], [F.sapumalam, 0.85], [F.pelangganlagi, 0.05], [F.bengkelramai, 0.04],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
