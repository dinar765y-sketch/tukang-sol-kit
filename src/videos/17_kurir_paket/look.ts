// "Paket Terakhir ke Alamat yang Tidak Ada di Peta": bright lime+cyan day journey,
// warm interiors (warehouse/warung/house), golden sunset only for the outcome road home.
// MOOD k: 0 = bright day, 1 = blue night (never fully night here).
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R, SHOT_START as F} from './timeline';
export const TOD: [number, Tod][] = [[0, 'workshop'], [R.jalan, 'day'], [R.warungdalam, 'indoor'], [R.sawah, 'day'], [R.dalamrumah, 'indoor'], [R.pulang, 'golden']];
export const INTERIOR = {
  shots: ['gudang', 'label', 'warungdalam', 'foto', 'dalamrumah'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [F.gudang, 0.12], [F.label, 0.08], [F.jalan, 0.04], [F.gang, 0.06], [F.pasar, 0.05],
  [F.jembatan, 0.04], [F.tanjakan, 0.05], [F.warung, 0.06], [F.warungdalam, 0.18],
  [F.sawah, 0.04], [F.posronda, 0.08], [F.sekolah, 0.05], [F.rumahtua, 0.06],
  [F.terasketuk, 0.08], [F.terasbuka, 0.07], [F.foto, 0.1], [F.fotoguru, 0.07],
  [F.dalamrumah, 0.14], [F.pulang, 0.05],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
