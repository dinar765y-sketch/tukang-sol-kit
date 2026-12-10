// "Perpustakaan Motor Keliling" (fiction): teacher + motor boks buku, 14 latar berpindah.
// Travel shots: motor centre mx = -1.15 + 2.3*t (set.tsx uses same formula), teacher pushes
// from behind-left (mx-0.92) or rides seated (mx-0.02). Every action = narration verb.
import {TOTAL, shotAt, T, SHOT_REAL as R, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, u = s.len ? lf / s.len : 0, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  const mx = -1.15 + 2.3 * u;
  const push = (expr: PersonP['expr'] = 'worried'): PersonP =>
    ({who: 'teacher', p: [mx - 0.95, 0, 0.35], view: 'side', dir: 1, act: 'push', expr, pace: 1.1});
  const ride = (): PersonP =>
    ({who: 'teacher', p: [mx - 0.02, 0.34, -0.2], view: 'side', dir: 1, act: 'push', expr: 'proud', sit: true, inCar: true});
  switch (s.name) {
    case 'seberang': P.push(push('worried')); break;
    case 'tanpa_jalan': P.push(push('proud')); break;
    case 'tanya':
      P.push({who: 'teacher', p: [-0.58, 0, -0.1], act: 'angkat', expr: 'worried', gaze: 'cam'});
      break;
    case 'muat': {
      const bf = Math.round((T('muat', 'boks') - R.muat) * 30);
      P.push({who: 'teacher', p: [-0.55, 0, -0.2], view: 'side', dir: 1,
        ...seq(lf, [[0, 'angkat', 'proud'], [bf, 'serah', 'happy']]), gaze: [0.45, 0.9, -0.2]});
      break; }
    case 'aspal': P.push(ride(),
      {who: 'shopper', p: [1.15, 0, -1.15], act: 'wave', expr: 'happy', bg: true}); break;
    case 'bungkus': {
      const bf = Math.round((T('bungkus', 'membungkus') - R.bungkus) * 30);
      P.push({who: 'teacher', p: [-0.85, 0, 0.3], view: 'side', dir: 1, talk: lf < bf,
        ...seq(lf, [[0, 'talk', 'worried'], [bf, 'angkat', 'proud']]), gaze: [0.1, 0.95, -0.2]});
      break; }
    case 'tanah': P.push(ride()); break;
    case 'jembatan': P.push(push('worried')); break;
    case 'sawah': {
      const wf = Math.round((T('sawah', 'melambai') - R.sawah) * 30);
      const sf = Math.round((T('sawah', 'menitipkan') - R.sawah) * 30);
      P.push({who: 'man', p: [-0.72, 0, -0.3], view: 'side', dir: 1,
          ...seq(lf, [[0, 'dig', 'proud'], [wf, 'wave', 'grin'], [sf, 'serah', 'happy']]), gaze: [0.55, 1.0, -0.3]},
        {who: 'teacher', p: [0.58, 0, -0.3], act: 'baca', expr: 'happy', gaze: [-0.72, 1.0, -0.3]});
      break; }
    case 'sungai': P.push(push('worried')); break;
    case 'menunggu': {
      const kx = 1.35 - 1.05 * Math.min(1, u * 1.6);
      P.push({who: 'teacher', p: [-0.72, 0, -0.3], act: 'wave', expr: 'happy', gaze: [0.4, 0.8, -0.2]},
        {who: 'kid', p: [kx, 0, -0.15], view: 'side', dir: -1, act: u < 0.62 ? 'lari' : 'cheer', expr: 'grin', pace: 1.2},
        {who: 'woman', p: [1.05, 0, -0.95], act: 'cheer', expr: 'happy', bg: true},
        {who: 'grandma', p: [-1.05, 0, -0.95], act: 'bounce', expr: 'happy', bg: true});
      break; }
    case 'mengajar':
      P.push({who: 'kid', p: [-0.55, 0, -0.25], view: 'side', dir: 1, act: 'point', expr: 'proud', gaze: [0.35, 1.15, -0.7]},
        {who: 'woman', p: [0.68, 0, -0.35], act: 'baca', expr: 'surprised', gaze: [-0.55, 0.85, -0.25]},
        {who: 'grandma', p: [0.95, 0, -0.7], act: 'baca', expr: 'happy', bg: true},
        {who: 'teacher', p: [-1.18, 0, -0.75], act: 'present', expr: 'proud', bg: true});
      break;
    case 'sekolah':
      P.push({who: 'kid', p: [-0.35, 0, -0.2], act: 'baca', expr: 'proud', gaze: 'cam'},
        {who: 'woman', p: [0.55, 0.12, -0.45], sit: true, act: 'baca', expr: 'happy'},
        {who: 'youngman', p: [1.0, 0.12, -0.8], sit: true, act: 'baca', expr: 'surprised', bg: true},
        {who: 'teacher', p: [-1.12, 0, -0.7], act: 'present', expr: 'happy', bg: true});
      break;
    case 'pohon':
      P.push({who: 'teacher', p: [-0.68, 0, -0.25], view: 'side', dir: 1, act: 'serah', expr: 'happy', gaze: [0.25, 0.85, -0.2]},
        {who: 'kid', p: [0.28, 0, -0.2], act: 'baca', expr: 'grin'},
        {who: 'paperboy', p: [0.85, 0, -0.55], act: 'bounce', expr: 'happy'},
        {who: 'woman', p: [-1.1, 0, -0.85], act: 'cheer', expr: 'happy', bg: true});
      break;
    case 'kosong': break; // ECU insert buku kosong
    case 'rumah_anak':
      P.push({who: 'kid', p: [-0.42, 0, -0.2], act: 'tulis', expr: 'proud', gaze: [0.05, 0.75, -0.45]},
        {who: 'teacher', p: [0.58, 0, -0.35], act: 'baca', expr: 'happy', gaze: [-0.42, 0.85, -0.2]});
      break;
    case 'kopi':
      P.push({who: 'woman', p: [-0.68, 0, -0.25], view: 'side', dir: 1, act: 'serah', expr: 'happy', gaze: [0.45, 1.0, -0.25]},
        {who: 'teacher', p: [0.48, 0, -0.25], act: 'angkat', expr: 'proud', gaze: [-0.68, 1.0, -0.25]},
        {who: 'man', p: [1.05, 0, -0.85], act: 'cheer', expr: 'grin', bg: true});
      break;
    case 'pulang': P.push(ride(),
      {who: 'kid', p: [1.05, 0, 0.35], act: 'wave', expr: 'grin'}); break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 8 + f / 30 / 120, nStoryCars: K.length};
}
