// "Penjaga Jembatan yang Dibayar Cerita": saturated teal river + warm wood bridge by day,
// lantern-warm blue night for the writing shots, golden dusk for nenek + finale. MOOD k: 0 = warm, 1 = blue night.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day'], [R.tulismalam, 'workshop'], [R.nenekseberang, 'golden']];
export const INTERIOR = {
  shots: ['tulismalam', 'buku', 'halaman', 'dirinya'],
  centre: [0, -1] as [number, number], pool: [-0.15, 0, -0.5] as [number, number, number],
  lamp: [0.55, 2.1, -0.9] as [number, number, number], lampPt: [0.2, 1.6, 0.3] as [number, number, number],
  cool: [-2.6, 2.4, 1.6] as [number, number, number], warm: [-0.15, 2.2, -0.3] as [number, number, number],
};
// shot starts (frames): tolak 0, bayarcerita 63, antre 143, palangturun 286, ibucerita 436, ibulewat 506,
// anakcerita 583, tertawa 653, kutip 730, koin 889, tulismalam 1039, buku 1122, halaman 1185,
// nenekseberang 1350, nenekcerita 1407, dirinya 1506, palangangkat 1662, pulangcerita 1739
const MOOD_RANGES: [number, number][] = [
  [0, 0.08], [63, 0.06], [143, 0.1], [286, 0.05], [436, 0.08], [506, 0.06], [583, 0.08], [653, 0.05],
  [730, 0.1], [889, 0.14], [1039, 0.85], [1122, 0.8], [1185, 0.75], [1350, 0.3], [1407, 0.34],
  [1506, 0.45], [1662, 0.12], [1739, 0.08],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[0.55, 2.1, -0.9], [-2.2, 2.3, -1.4], [2.3, 2.2, -1.2]];
export const SHAFTS: [number, number][] = [[0.55, -1.6], [-1.8, -1.9]];
