// "Penjual Es Keliling vs Freezer Tetangga": ice cyan + strawberry magenta + snow white + purple.
// Bright morning, scorching midday, red shop, blue-purple night, pale dawn, bright end.
// MOOD k: 0 = bright day, 1 = blue night.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R, SHOT_START as F} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day'], [R.bukafreezer, 'indoor'], [R.pembelpergi, 'day'], [R.bantingpintu, 'indoor'], [R.garukkepala, 'day'], [R.nahmalam, 'golden'], [R.masukfreezer, 'indoor'], [R.kabursubuh, 'day'], [R.isidia, 'indoor'], [R.gratiscicip, 'day'], [R.kosongmelompong, 'indoor'], [R.antrehabis, 'day']];
export const INTERIOR = {
  shots: ['bukafreezer', 'bantingpintu', 'masukfreezer', 'subuhambil', 'isidia', 'kosongmelompong', 'stikertinggal'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [F.doronghook, 0.04], [F.habisjam, 0.04], [F.kotakkosong, 0.04], [F.freezerbesar, 0.04],
  [F.terikkejar, 0.02], [F.labelharga, 0.04], [F.kelilingpasar, 0.04], [F.antreular, 0.04],
  [F.bukafreezer, 0.12], [F.pembelpergi, 0.04], [F.bantingpintu, 0.12], [F.garukkepala, 0.04],
  [F.nahmalam, 0.55], [F.masukfreezer, 0.3], [F.subuhambil, 0.22], [F.kabursubuh, 0.14],
  [F.isidia, 0.1], [F.gratiscicip, 0.04], [F.kosongmelompong, 0.1], [F.stikertinggal, 0.1],
  [F.antrehabis, 0.03], [F.papanhabis, 0.03],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
