// "Garam Seputih Salju di Tengah Musim Hujan": salt white + rain grey + slate blue;
// warm interiors (warehouse/house), dry-season beach bright, night dock/pan dark blue.
// MOOD k: 0 = bright day, 1 = blue night.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R, SHOT_START as F} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day'], [R.gudang, 'workshop'], [R.pasar, 'day'], [R.dermaga, 'golden'], [R.jalanpulang, 'day'], [R.dalamrumah, 'indoor'], [R.sumurtua, 'day'], [R.pantai, 'day'], [R.dalamsumur, 'workshop'], [R.pintusumur, 'day'], [R.tambakmalam, 'golden']];
export const INTERIOR = {
  shots: ['kristal', 'gudang', 'dalamrumah', 'fotoayah', 'dalamsumur'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [F.tambakhujan, 0.32], [F.kristal, 0.2], [F.aerial, 0.3], [F.garuk, 0.22],
  [F.gudang, 0.18], [F.pasar, 0.3], [F.warung, 0.28], [F.dermaga, 0.72],
  [F.perahu, 0.75], [F.jalanpulang, 0.42], [F.dalamrumah, 0.3], [F.sumurtua, 0.25],
  [F.fotoayah, 0.22], [F.pantai, 0.04], [F.dalamsumur, 0.45], [F.pintusumur, 0.38],
  [F.aliran, 0.3], [F.petak, 0.18], [F.tambakmalam, 0.68],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
