// "Nenek Jamu Ini Balapan Lawan Driver Ojol Tiap Pagi": kebaya ungu-magenta + hijau ojol + kuning kunyit.
// Golden morning race, bright day city, warm interiors, purple-orange dusk rematch.
// MOOD k: 0 = bright day, 1 = blue night.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R, SHOT_START as F} from './timeline';
export const TOD: [number, Tod][] = [[0, 'golden'], [R.aplikasi, 'day'], [R.lobi, 'indoor'], [R.putarpeta, 'day'], [R.balaplagi, 'golden']];
export const INTERIOR = {
  shots: ['lobi', 'teguk'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [F.balapjalan, 0.2], [F.balapmuka, 0.14], [F.aplikasi, 0.04], [F.antre, 0.05],
  [F.hpmasuk, 0.08], [F.angkatbakul, 0.06], [F.drivergang, 0.04], [F.lompatpasar, 0.04],
  [F.macet, 0.06], [F.seberang, 0.04], [F.lobi, 0.12], [F.teguk, 0.1],
  [F.putarpeta, 0.04], [F.tuangkedua, 0.06], [F.nahpintas, 0.05], [F.petabingung, 0.08],
  [F.pegal, 0.06], [F.ngantuk, 0.08], [F.botoldingin, 0.1], [F.jamuhangat, 0.04],
  [F.ratingecu, 0.08], [F.melongo, 0.04], [F.serahdriver, 0.04], [F.bayarecu, 0.08],
  [F.balaplagi, 0.4], [F.traktir, 0.34],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
