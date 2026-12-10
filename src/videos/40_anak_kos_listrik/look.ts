// "Token Kos Habis Tiap Dua Hari": interior kos TEAL + kuning lampu + oranye kabel.
// Malam biru-teal (kamar/lorong/tangga/parkiran), dapur hangat, atap pagi cerah,
// warung siang, kamar ujung hangat beruap, pos sore, akhir malam flicker.
// MOOD k: 0 = bright day, 1 = blue night.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R, SHOT_START as F} from './timeline';
export const TOD: [number, Tod][] = [[0, 'indoor'], [R.atapLari, 'day'], [R.lariJalan, 'day'], [R.lompatKasur, 'indoor'], [R.ibuDatang, 'golden'], [R.dapurAwet, 'indoor']];
export const INTERIOR = {
  shots: ['kamarPadam', 'ecuNol', 'siapaSedot', 'mengakuLampu', 'tanggaSenter', 'dapurRice', 'ecuNasi', 'lompatKasur', 'ecuTit', 'bukaKamar', 'tigaCooker', 'adukMie', 'mandiHangat', 'ecuBuku', 'dapurAwet', 'tidurNyenyak', 'dengarTit', 'akhirLari'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [F.kamarPadam, 0.55], [F.ecuNol, 0.5], [F.siapaSedot, 0.48], [F.mengakuLampu, 0.42],
  [F.tanggaSenter, 0.52], [F.kabelParkir, 0.58], [F.dapurRice, 0.3], [F.ecuNasi, 0.26],
  [F.atapLari, 0.05], [F.kabelAtap, 0.06], [F.lariJalan, 0.04], [F.beliToken, 0.05],
  [F.ecuStruk, 0.08], [F.lompatKasur, 0.18], [F.ecuTit, 0.4], [F.bukaKamar, 0.34],
  [F.tigaCooker, 0.3], [F.adukMie, 0.32], [F.mandiHangat, 0.3], [F.ibuDatang, 0.22],
  [F.ecuBuku, 0.2], [F.dapurAwet, 0.16], [F.tidurNyenyak, 0.44], [F.dengarTit, 0.28],
  [F.akhirLari, 0.48],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
