// "Halte yang Sudah Dibongkar": deep-blue neon night + angkot yellow; golden flashback (dulu/termos),
// warm warung/rumah, dawn pool finale. MOOD k: 0 = warm, 1 = blue night.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';
export const TOD: [number, Tod][] = [[0, 'indoor'], [R.dulu, 'golden'], [R.janji, 'indoor'], [R.garasi, 'golden']];
export const INTERIOR = {
  shots: ['pintu', 'tanya', 'dialog', 'warung', 'duduk'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [R.berhenti, 0.45], [R.pintu, 0.5], [R.tanya, 0.4], [R.berangkat, 0.45], [R.sekolah, 0.42],
  [R.pasar, 0.35], [R.dialog, 0.5], [R.rs, 0.4], [R.gang, 0.42], [R.jembatan, 0.5],
  [R.klakson, 0.55], [R.warung, 0.25], [R.sepi, 0.55], [R.dulu, 0.05], [R.termos, 0.1],
  [R.janji, 0.5], [R.rumah, 0.32], [R.puing, 0.45], [R.duduk, 0.42], [R.garasi, 0.12],
].map(([t, v]) => [Math.round(t * 30), v] as [number, number]);
export const MOOD = (f: number) => { let k = 0.45; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
