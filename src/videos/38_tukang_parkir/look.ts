// "Tukang Parkir yang Tahu Plat Motor Sebelum Datang": night-market neon —
// purple-navy night + pink/cyan neon + orange vest/whistle/cones. MOOD k: 0 day, 1 blue night.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R, SHOT_START as F} from './timeline';
export const TOD: [number, Tod][] = [[0, 'golden'], [R.warung, 'indoor'], [R.polisiantre, 'golden'], [R.hafalECU, 'indoor'], [R.motorbaru, 'golden']];
export const INTERIOR = {
  shots: ['karcisECU', 'warung', 'baksotumpah', 'hafalECU', 'sakti', 'daftarbaru'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [F.hookarah, 0.82], [F.hookpluit, 0.8], [F.karcisECU, 0.55], [F.jalankosong, 0.85],
  [F.motordatang, 0.82], [F.platECU, 0.78], [F.sobek, 0.8], [F.mundur, 0.82],
  [F.teriak, 0.78], [F.ibuberhenti, 0.76], [F.antre, 0.84], [F.dirigen, 0.8],
  [F.warung, 0.5], [F.baksotumpah, 0.48], [F.polisiantre, 0.84], [F.polisicatat, 0.82],
  [F.nahurutan, 0.8], [F.tiapmalam, 0.78], [F.hafalECU, 0.5], [F.sakti, 0.45],
  [F.motorbaru, 0.84], [F.paniklari, 0.82], [F.daftarbaru, 0.5], [F.akhirpluit, 0.76],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
