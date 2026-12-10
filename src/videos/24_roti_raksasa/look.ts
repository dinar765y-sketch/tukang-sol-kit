// "Roti Sebesar Rumah": cream-baked-brown + brick-red day, dawn kitchen blue window,
// warm interiors (shop/oven/inside loaf), golden-night party at the end.
// MOOD k: 0 = bright day, 1 = blue night (never fully night here).
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R, SHOT_START as F} from './timeline';
export const TOD: [number, Tod][] = [[0, 'workshop'], [R.jalanroti, 'day'], [R.adonan, 'indoor'], [R.dapur, 'workshop'], [R.pasar, 'day'], [R.loyang, 'workshop'], [R.sembul, 'indoor'], [R.trotoar, 'day'], [R.dalamroti, 'indoor'], [R.alun, 'day'], [R.pesta, 'golden']];
export const INTERIOR = {
  shots: ['tokopenuh', 'adonan', 'dapur', 'loyang', 'oven', 'sembul', 'dalamroti'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [F.tokopenuh, 0.14], [F.jalanroti, 0.05], [F.adonan, 0.1], [F.dapur, 0.16],
  [F.pasar, 0.04], [F.gang, 0.06], [F.giling, 0.08], [F.ragi, 0.08],
  [F.loyang, 0.14], [F.oven, 0.16], [F.sembul, 0.12], [F.trotoar, 0.05],
  [F.warga, 0.05], [F.juri, 0.05], [F.terjepit, 0.06], [F.potong, 0.06],
  [F.masuk, 0.05], [F.dalamroti, 0.12], [F.alun, 0.04], [F.antri, 0.05],
  [F.pesta, 0.22],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
