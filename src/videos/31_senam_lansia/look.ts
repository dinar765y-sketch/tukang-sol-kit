// "Pelatih Senam yang Kalah Lincah dari Nenek-Nenek": purple-magenta + teal morning field.
// Bright morning, warm hall interior, magenta dusk, stage lights, bright morning end.
// MOOD k: 0 = bright day, 1 = blue night.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R, SHOT_START as F} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day'], [R.balaiayun, 'indoor'], [R.tamanjatuh, 'day'], [R.sinkron, 'golden'], [R.lombasinkron, 'indoor'], [R.piala, 'day']];
export const INTERIOR = {
  shots: ['balaiayun', 'jadwalinsert', 'skorinsert', 'fotolama', 'lombasinkron'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [F.lompathook, 0.05], [F.neneklompat, 0.05], [F.tanyabotol, 0.05], [F.balaiayun, 0.18],
  [F.jadwalinsert, 0.12], [F.tamanjatuh, 0.04], [F.pasarangkat, 0.04], [F.pasarjalan, 0.04],
  [F.puskesmaslari, 0.04], [F.panggunglatihan, 0.08], [F.skorinsert, 0.12], [F.nahnenek, 0.06],
  [F.tumbuktimba, 0.05], [F.fotolama, 0.14], [F.aluangkat, 0.05], [F.belajargerak, 0.05],
  [F.sinkron, 0.32], [F.lombasinkron, 0.28], [F.piala, 0.05], [F.akhirbelajar, 0.04],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
