// "Tukang Pos yang Mengantar Surat 30 Tahun Terlambat": saturated colour family per shot —
// post-office orange/teal day, warm terracotta house, golden flashback sunset, warm interior ending.
// MOOD k: 0 = warm, 1 = blue night (kept low: this is a daytime story).
import type {Tod} from '../../engine/look/look';
import {SHOT_START as S} from './timeline';
export const TOD: [number, Tod][] = [[0, 'workshop'], [S.tunggu, 'golden'], [S.jatuh, 'workshop'], [S.bingkai, 'indoor']];
export const INTERIOR = {
  shots: ['bongkar', 'karung', 'debu', 'bingkai'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [0, 0.18], [S.amplop, 0.22], [S.tanya, 0.18], [S.bongkar, 0.3], [S.karung, 0.26],
  [S.baca, 0.15], [S.lari, 0.12], [S.pintu, 0.16], [S.keluar, 0.14], [S.serah, 0.12],
  [S.bisik, 0.1], [S.tunggu, 0.06], [S.tulis, 0.2], [S.jatuh, 0.22], [S.debu, 0.3],
  [S.baca2, 0.08], [S.lega, 0.05], [S.bingkai, 0.04],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
