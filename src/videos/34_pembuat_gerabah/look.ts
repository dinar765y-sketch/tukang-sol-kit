// "Kendi Kecil yang Tidak Pernah Dijual": terracotta + cream + earth brown,
// warm interiors (workshop/shelf room), bright market/river morning, fire orange,
// dawn gold for the first helper, blue night empty-shelf finale.
// MOOD k: 0 = bright day, 1 = blue night (only the finale goes deep).
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R, SHOT_START as F} from './timeline';
export const TOD: [number, Tod][] = [[0, 'workshop'], [R.pasarpembeli, 'day'], [R.tutuprak, 'indoor'], [R.sungai, 'day'], [R.bentukkendi, 'indoor'], [R.jemurkendi, 'day'], [R.tanggarak, 'indoor'], [R.pelukkendi, 'day'], [R.kebakaran, 'golden'], [R.insertukiran, 'indoor'], [R.datangsendiri, 'golden'], [R.bagikampung, 'day'], [R.rakkosong, 'indoor']];
export const INTERIOR = {
  shots: ['bengkelrak', 'insertpapan', 'tutuprak', 'bentukkendi', 'tanggarak', 'insertukiran', 'insertbuku', 'rakkosong'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [F.bengkelrak, 0.12], [F.insertpapan, 0.08], [F.pasarpembeli, 0.04], [F.teraspembeli, 0.05],
  [F.lapakbesar, 0.04], [F.tutuprak, 0.14], [F.sungai, 0.04], [F.injaktanah, 0.05],
  [F.rodagerabah, 0.07], [F.bentukkendi, 0.14], [F.jemurkendi, 0.03], [F.tungkuapi, 0.1],
  [F.tanggarak, 0.12], [F.pelukkendi, 0.05], [F.kebakaran, 0.3], [F.insertukiran, 0.1],
  [F.insertbuku, 0.1], [F.datangsendiri, 0.1], [F.bagikampung, 0.04], [F.rakkosong, 0.5],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
