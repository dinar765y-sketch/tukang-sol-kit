// "Anak Koran yang Menghafal Semua Berita": bright saturated morning market (warm day),
// cooler dusk for rahasia/butahuruf + ajar/huruf, golden sunset penutup. MOOD k: 0 = warm, 1 = blue.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day'], [R.rahasia, 'workshop'], [R.dengar, 'day'], [R.ajar, 'golden']];
export const INTERIOR = {
  shots: ['rahasia', 'butahuruf'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
// shot starts (frames): jaja 0, tunjuk 106, tanya 176, lari 288, teriak 361, uji 454, jawab 498,
// kutip 635, halaman 711, terlambat 794, panik 843, rahasia 948, butahuruf 1018, dengar 1105,
// warung 1162, menempel 1249, ajar 1408, huruf 1479, bacasendiri 1578, penutup 1657
const MOOD_RANGES: [number, number][] = [
  [0, 0.08], [106, 0.1], [176, 0.12], [288, 0.05], [361, 0.08], [454, 0.12], [498, 0.06],
  [635, 0.1], [711, 0.08], [794, 0.2], [843, 0.3], [948, 0.55], [1018, 0.6], [1105, 0.15],
  [1162, 0.12], [1249, 0.05], [1408, 0.25], [1479, 0.3], [1578, 0.12], [1657, 0.05],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
