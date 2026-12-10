// "Ibu Kantin dan Kembalian Permen": candy pink + mint + lemon + grape on school cream.
// Bright school day, warm kitchen, golden gate morning. MOOD k: 0 = bright day, 1 = blue night.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R, SHOT_START as F} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day'], [R.kotakpensil, 'indoor'], [R.hitungtimbang, 'day'], [R.gorengangkat, 'indoor'], [R.laribukakantin, 'golden'], [R.nahpapan, 'indoor'], [R.piringnasi, 'indoor'], [R.antrelompat, 'day'], [R.laribelilagi, 'golden']];
export const INTERIOR = {
  shots: ['hooktuang', 'lacipenuh', 'antrepanjang', 'bayarharga', 'duapermen', 'kotakpensil', 'menararoboh', 'gorengangkat', 'nahpapan', 'bukutabungan', 'papanecu', 'piringnasi', 'tukartoples', 'makanbersama', 'uangbesar', 'topleskosong'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [F.hooktuang, 0.1], [F.pulangpermen, 0.04], [F.lacipenuh, 0.12], [F.antrepanjang, 0.08],
  [F.bayarharga, 0.1], [F.duapermen, 0.08], [F.kotakpensil, 0.12], [F.menararoboh, 0.1],
  [F.hitungtimbang, 0.04], [F.tukargerbang, 0.04], [F.gorengangkat, 0.16], [F.laribukakantin, 0.18],
  [F.pasarkarung, 0.05], [F.pikuljalan, 0.04], [F.nahpapan, 0.08], [F.bukutabungan, 0.12],
  [F.papanecu, 0.1], [F.piringnasi, 0.14], [F.tukartoples, 0.08], [F.makanbersama, 0.1],
  [F.uangbesar, 0.08], [F.antrelompat, 0.04], [F.topleskosong, 0.1], [F.laribelilagi, 0.16],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
