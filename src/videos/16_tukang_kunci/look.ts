// "Tukang Kunci yang Menolak Membuka Satu Pintu": saturated colour family per shot —
// teal/orange key-shop day vs deep-blue gang night + warm porch lamp; grandma's warm interior; dawn gold closing.
// MOOD k: 0 = warm, 1 = blue night.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'workshop'], [10.049, 'day'], [15.398, 'workshop'], [34.883, 'day'], [41.033, 'indoor'], [46.034, 'workshop'], [56.454, 'golden']];
export const INTERIOR = {
  shots: ['buka', 'tolak', 'tanya', 'panggil', 'dengar', 'bentak', 'hadang', 'sembunyi', 'pensiun', 'kode', 'polisi', 'kabur', 'serah'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
// shot starts (frames): buka 0, tolak 98, tanya 195, angkat 301, keliling 367, panggil 462, dengar 615,
// bentak 740, hadang 902, pasang 1046, pesan 1164, sembunyi 1231, pensiun 1308, kode 1381, polisi 1464,
// kabur 1544, serah 1615, papan 1694
const MOOD_RANGES: [number, number][] = [
  [0, 0.75], [98, 0.85], [195, 0.9], [301, 0.1], [367, 0.08], [462, 0.88], [615, 0.9],
  [740, 0.85], [902, 0.88], [1046, 0.12], [1164, 0.15], [1231, 0.35], [1308, 0.3],
  [1381, 0.85], [1464, 0.88], [1544, 0.8], [1615, 0.45], [1694, 0.05],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
