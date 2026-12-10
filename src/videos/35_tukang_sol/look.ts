// "Sol Sepatu Lima Juta yang Meninggalkan Jejak Ban Truk": teal + brick red + leather
// cream + brown; marble white-gold mansion, black-yellow tire workshop, blue-grey rain,
// purple-gold ballroom. MOOD k: 0 = bright day, 1 = blue night.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R, SHOT_START as F} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day'], [R.jejakecu, 'indoor'], [R.ujiselip, 'day'], [R.marmerjalan, 'indoor'], [R.marahbalik, 'day'], [R.pasangsol, 'indoor'], [R.remstomp, 'day'], [R.dansa, 'indoor'], [R.antreakhir, 'day']];
export const INTERIOR = {
  shots: ['jejakecu', 'labelharga', 'serahsepatu', 'palujahit', 'piala', 'marmerjalan', 'istrianak', 'sopirpanik', 'pasangsol', 'tapakecu', 'pesanbanyak', 'dansa'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [F.lapakpalu, 0.05], [F.jejakecu, 0.1], [F.labelharga, 0.08], [F.ujiselip, 0.18],
  [F.gerbanglari, 0.04], [F.serahsepatu, 0.1], [F.palujahit, 0.12], [F.piala, 0.08],
  [F.marmerjalan, 0.08], [F.istrianak, 0.1], [F.sopirpanik, 0.14], [F.marahbalik, 0.05],
  [F.nahpotong, 0.08], [F.pasangsol, 0.3], [F.tapakecu, 0.12], [F.remstomp, 0.18],
  [F.hujantangga, 0.3], [F.pesanbanyak, 0.07], [F.dansa, 0.34], [F.antreakhir, 0.04],
  [F.trukparkir, 0.03],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
