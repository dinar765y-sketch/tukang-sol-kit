// "Bendungan Ditutup, Tapi Rodanya Berputar Tiap Malam": steel blue + concrete grey + red wheel,
// yellow raincoat/lantern accents, green downstream village, dawn gold only for the climax.
// MOOD k: 0 = bright day, 1 = blue night (rain-night shots go deep, most shots stay bright).
// TOD presets are engine-limited (day/golden/workshop/indoor) — night rain uses 'indoor' + MOOD.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R, SHOT_START as F} from './timeline';
export const TOD: [number, Tod][] = [[0, 'indoor'], [R.posjaga, 'indoor'], [R.gerbanggembok, 'day'], [R.laritanggul, 'indoor'], [R.karungbawa, 'workshop'], [R.tumpukkarung, 'day'], [R.rodamacet, 'workshop'], [R.kampunghalaman, 'golden'], [R.rodatiapmalam, 'indoor'], [R.pintuairbuka, 'golden'], [R.warganaik, 'day']];
export const INTERIOR = {
  shots: ['rodamalam', 'posjaga', 'bukucatatan', 'insertpapan', 'laritanggul', 'karungbawa', 'rodamacet', 'fotoayah', 'rodatiapmalam', 'banjirbesar'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [F.rodamalam, 0.5], [F.posjaga, 0.14], [F.bukucatatan, 0.1], [F.insertpapan, 0.08],
  [F.gerbanggembok, 0.04], [F.laritanggul, 0.45], [F.karungbawa, 0.12], [F.tumpukkarung, 0.1],
  [F.lonceng, 0.08], [F.desahilir, 0.06], [F.pintuair, 0.05], [F.rodamacet, 0.14],
  [F.fotoayah, 0.12], [F.kampunghalaman, 0.1], [F.rodatiapmalam, 0.34], [F.banjirbesar, 0.5],
  [F.pintuairbuka, 0.1], [F.warganaik, 0.04], [F.putarbersama, 0.03],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
