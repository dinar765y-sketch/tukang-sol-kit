// "Penjual Jamu": magenta + leaf-green morning kampung-market palette; pre-dawn magenta kitchen,
// dusk magenta-orange return, white-green puskesmas. MOOD k: 0 = warm morning, 1 = deep dusk/night.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';
export const TOD: [number, Tod][] = [[0, 'indoor'], [R.gang, 'golden'], [R.tanya, 'day'], [R.buku, 'indoor'], [R.rak, 'indoor'], [R.dokter, 'indoor'], [R.ketuk, 'day'], [R.kembali, 'golden'], [R.gelas, 'day']];
export const INTERIOR = {
  shots: ['racik', 'rumahnenek', 'buku', 'rak', 'dokter', 'demam', 'racik2'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
// mood per shot start (frame = SHOT_REAL*30): subuh gelap -> pagi cerah -> dusk rak -> senja
const MOOD_RANGES: [number, number][] = [
  [R.racik, 0.55], [R.gang, 0.3], [R.tanya, 0.05], [R.sekolah, 0.05], [R.bengkel, 0.1],
  [R.rumahnenek, 0.25], [R.sawah, 0.04], [R.warung, 0.08], [R.buku, 0.35], [R.rak, 0.6],
  [R.dokter, 0.12], [R.ketuk, 0.1], [R.demam, 0.4], [R.rawat, 0.06], [R.racik2, 0.15],
  [R.kembali, 0.45], [R.senja, 0.35], [R.gelas, 0.05],
].map(([t, v]) => [Math.round(t * 30), v] as [number, number]);
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
