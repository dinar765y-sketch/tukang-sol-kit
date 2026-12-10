// "Sumur di Musim Hujan": hujan hijau-abu mendung -> kemarau oker terik.
// Biru cyan HANYA air sumur (set.tsx); langit kemarau krem pucat, bukan biru.
// MOOD k: 0 = terang, 1 = malam biru (dijaga rendah agar tak ada biru lain).
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R, SHOT_START as F} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day'], [R.dalam, 'workshop'], [R.berhenti, 'day'], [R.penuh, 'workshop'], [R.lurah2, 'day']];
export const INTERIOR = {
  shots: ['dalam', 'penuh'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [F.hook, 0.04], [F.sungai, 0.05], [F.lurah, 0.04], [F.warung, 0.04], [F.gali, 0.04],
  [F.hari, 0.05], [F.koin, 0.04], [F.dalam, 0.14], [F.berhenti, 0.1], [F.retak, 0.05],
  [F.antre, 0.04], [F.penuh, 0.12], [F.lurah2, 0.05], [F.isi, 0.06], [F.papan, 0.06],
  [F.akhir, 0.08],
];
export const MOOD = (f: number) => { let k = 0.3; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
