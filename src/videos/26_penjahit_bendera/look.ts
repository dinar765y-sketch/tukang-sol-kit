// "Bendera Sebesar Lapangan dari Kain Sumbangan Seluruh Desa": red-white + green morning field,
// warm interiors (workshop/kitchen/bedroom), blue night sewing, dawn gold, bright ceremony morning.
// MOOD k: 0 = bright day, 1 = blue night (only the night-sewing shot goes deep).
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R, SHOT_START as F} from './timeline';
export const TOD: [number, Tod][] = [[0, 'workshop'], [R.pasarkain, 'day'], [R.dapurwarga, 'indoor'], [R.sekolahsumbang, 'day'], [R.bengkelmalam, 'indoor'], [R.fajarluar, 'golden'], [R.kamarlemari, 'indoor'], [R.jalanbentang, 'day']];
export const INTERIOR = {
  shots: ['bengkelukur', 'insertpola', 'labelharga', 'dapurwarga', 'insertlubang', 'bengkelmalam', 'kamarlemari', 'jahitbunga'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [F.bengkelukur, 0.12], [F.insertpola, 0.08], [F.pasarkain, 0.04], [F.labelharga, 0.08],
  [F.jalanpulang, 0.05], [F.teraswarga, 0.05], [F.dapurwarga, 0.16], [F.sekolahsumbang, 0.04],
  [F.lumbung, 0.08], [F.balaidesa, 0.07], [F.insertlubang, 0.1], [F.bengkelmalam, 0.55],
  [F.fajarluar, 0.12], [F.kamarlemari, 0.16], [F.jahitbunga, 0.12], [F.jalanbentang, 0.04],
  [F.tiangkerek, 0.04], [F.sekolahupacara, 0.04], [F.aerialbendera, 0.03],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
