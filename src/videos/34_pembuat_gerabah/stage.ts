// "Kendi Kecil yang Tidak Pernah Dijual" (fiction): who / what is where per frame.
// RESTAGE ronde 2 (2026-12-10, motion terukur 8.7/bigchange 22% vs standar 12/35%):
// karakter dipindah nyata di tiap shot (naik tangga bertahap y 0.1->1.25, condong ke roda
// dengan tangan di kendi, angkat kendi jemur dari bawah ke rak atas, dorong gerobak tungku,
// jalan pikul/bagi kendi), pasangan karakter dirapatkan (jarak 0.65-0.85 m) supaya kamera
// CU tight = karakter 50-85% frame, seq aksi ganti tiap ~1-1.5 dtk. Set di set.tsx,
// kamera multi-key arc/pullpush di takes.ts. Tangga: kaki di anak tangga (p[1] > 0),
// waiver FLOOR tertulis di solids.ts.
import {TOTAL, shotAt, T, SHOT_REAL as R, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

/** smooth 0..1 climb profile with two step pauses (feet plant, then next rung) */
const climb = (t: number) => { const u = Math.min(1, Math.max(0, t)); return u * u * (3 - 2 * u) + Math.sin(u * Math.PI * 4) * 0.012; };

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = s.t, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  switch (s.name) {
    case 'bengkelrak': {
      // HOOK: she really climbs the ladder (y 0.12 -> 1.02) carrying today's jug to the top shelf.
      const cy = 0.12 + climb(t) * 0.9, cx = -0.28 + climb(t) * 0.22;
      P.push({who: 'grandma', p: [cx, cy, -0.18],
        ...seq(lf, [[0, 'panjat', 'proud'], [34, 'panjat', 'grin'], [54, 'present', 'grin']]),
        gaze: [0.45, 2.35, -1.1]});
      break; }
    case 'insertpapan':
      break;
    case 'pasarpembeli': {
      // Buyer steps in waving money, she refuses two-handed, shakes head, refuses again.
      const bx = -0.52 + Math.min(1, lf / 26) * 0.16;
      P.push({who: 'shopper', p: [bx, 0, -0.3], view: 'side', dir: 1,
          ...seq(lf, [[0, 'serah', 'surprised'], [24, 'jaja', 'grin'], [44, 'serah', 'surprised']]),
          gaze: [0.38, 1.0, -0.12]},
        {who: 'grandma', p: [0.38, 0, -0.12],
          ...seq(lf, [[0, 'tolak', 'worried'], [22, 'shrug', 'sad'], [42, 'tolak', 'worried']]),
          gaze: [-0.4, 1.0, -0.3]});
      break; }
    case 'teraspembeli':
      P.push({who: 'grandma', p: [0.42, 0, -0.15],
          ...seq(lf, [[0, 'tolak', 'worried'], [28, 'shrug', 'sad'], [56, 'tolak', 'worried']]),
          gaze: [-0.4, 1.0, -0.3]},
        {who: 'shopper2', p: [-0.4, 0, -0.3], view: 'side', dir: 1,
          ...seq(lf, [[0, 'jaja', 'grin'], [30, 'serah', 'surprised'], [58, 'jaja', 'grin']]),
          gaze: [0.42, 1.0, -0.15]},
        {who: 'woman', p: [0.82, 0, -0.92],
          ...seq(lf, [[0, 'bounce', 'happy'], [40, 'cheer', 'grin']]), bg: true});
      break;
    case 'lapakbesar':
      P.push({who: 'grandma', p: [-0.52, 0, -0.12],
          ...seq(lf, [[0, 'crouch', 'worried'], [20, 'angkat', 'proud'], [42, 'present', 'grin']]),
          gaze: [0.05, 1.35, -0.65]},
        {who: 'man', p: [0.6, 0, -0.35],
          ...seq(lf, [[0, 'point', 'surprised'], [28, 'cheer', 'grin']]),
          pointUp: true, gaze: [0.05, 1.55, -0.65]});
      break;
    case 'tutuprak': {
      // She hauls the striped cloth panel across the shelf, walking backwards as it slides.
      const cx = 0.62 - climb(t) * 0.52;
      P.push({who: 'grandma', p: [cx, 0, -0.05], view: 'side', dir: -1,
          ...seq(lf, [[0, 'pull', 'worried'], [30, 'crouch', 'worried'], [46, 'pull', 'proud']]),
          gaze: [-0.55, 1.6, -1.0]});
      break; }
    case 'sungai': {
      const [cx] = pathAt([[0, -1.45, -0.12], [s.len, 0.65, -0.12]], lf);
      P.push({who: 'grandma', p: [cx, 0, -0.12], view: 'side', dir: 1,
        ...seq(lf, [[0, 'walk', 'tired'], [40, 'walk', 'worried']]),
        pace: 1.05, sweat: true});
      break; }
    case 'injaktanah': {
      // Stomping across the wet clay mound, travelling left -> right over it.
      const cx = -0.42 + climb(t) * 0.72;
      P.push({who: 'grandma', p: [cx, 0, -0.05],
        ...seq(lf, [[0, 'bounce', 'grin'], [28, 'crouch', 'proud'], [52, 'bounce', 'grin']]),
        gaze: [0.35, 0.25, 0.25]});
      break; }
    case 'rodagerabah': {
      // Leaning right into the spinning wheel, both hands on the clay jug (set: wheel x 0.32).
      const cx = -0.1 + Math.sin(t * Math.PI * 2) * 0.05;
      P.push({who: 'grandma', p: [cx, 0, 0.34], view: 'side', dir: 1,
        ...seq(lf, [[0, 'present', 'proud'], [36, 'aduk', 'grin']]),
        sweat: true, gaze: [0.32, 0.95, -0.3]});
      break; }
    case 'bentukkendi': {
      const cx = -0.1 + Math.sin(t * Math.PI * 2 + 1) * 0.04;
      P.push({who: 'grandma', p: [cx, 0, 0.32], view: 'side', dir: 1,
        ...seq(lf, [[0, 'present', 'proud'], [30, 'aduk', 'surprised'], [50, 'present', 'grin']]),
        gaze: [0.34, 0.92, -0.32]});
      break; }
    case 'jemurkendi': {
      // Crouch, heave the wet jug up from the ground, step to the rack, place it high.
      const cx = -0.4 + climb(Math.max(0, (t - 0.3) / 0.7)) * 0.38;
      P.push({who: 'grandma', p: [cx, 0, 0.02],
        ...seq(lf, [[0, 'crouch', 'proud'], [18, 'angkat', 'grin'], [46, 'present', 'grin']]),
        gaze: [0.45, 1.55, -0.8]});
      break; }
    case 'tungkuapi': {
      // Shoving the wood cart toward the kiln mouth, body travelling with it.
      const cx = -0.72 + climb(t) * 0.62;
      P.push({who: 'grandma', p: [cx, 0, -0.02], view: 'side', dir: 1,
        ...seq(lf, [[0, 'push', 'tired'], [30, 'wave', 'surprised'], [52, 'push', 'proud']]),
        sweat: true, gaze: [0.85, 1.0, -0.9]});
      break; }
    case 'tanggarak': {
      // Full climb: y 0.08 -> 1.28 up the ladder, jug placed on the top shelf, then admire.
      const cy = 0.08 + climb(Math.min(1, t / 0.72)) * 1.2, cx = -0.3 + climb(Math.min(1, t / 0.72)) * 0.3;
      P.push({who: 'grandma', p: [cx, cy, -0.16],
        ...seq(lf, [[0, 'panjat', 'proud'], [40, 'panjat', 'grin'], [82, 'present', 'grin'], [108, 'proud', 'happy']]),
        gaze: [0.6, 2.5, -1.15]});
      break; }
    case 'pelukkendi':
      P.push({who: 'shopper2', p: [-0.4, 0, -0.32], view: 'side', dir: 1,
          ...seq(lf, [[0, 'jaja', 'surprised'], [48, 'serah', 'grin'], [96, 'jaja', 'surprised']]),
          gaze: [0.4, 1.0, -0.12]},
        {who: 'grandma', p: [0.4, 0, -0.12],
          ...seq(lf, [[0, 'tolak', 'worried'], [40, 'present', 'sad'], [82, 'tolak', 'worried'], [118, 'present', 'sad']]),
          gaze: [-0.4, 1.0, -0.32]});
      break;
    case 'kebakaran':
      P.push({who: 'man', p: [-0.52, 0, -0.25], view: 'side', dir: 1,
          ...seq(lf, [[0, 'siram', 'worried'], [48, 'angkat', 'tired'], [92, 'siram', 'surprised']]),
          gaze: [0.35, 1.5, -1.3]},
        {who: 'youngman', p: [-0.88, 0, -0.95], view: 'side', dir: 1,
          ...seq(lf, [[0, 'siram', 'surprised'], [70, 'siram', 'worried']]), bg: true},
        {who: 'grandma', p: [0.48, 0, -0.1],
          ...seq(lf, [[0, 'slump', 'sad'], [46, 'angkat', 'surprised'], [96, 'present', 'worried']]),
          gaze: [-0.52, 1.0, -0.25]});
      break;
    case 'insertukiran':
      break;
    case 'insertbuku':
      break;
    case 'datangsendiri': {
      const [cx] = pathAt([[0, -1.25, -0.28], [Math.round(s.len * 0.55), -0.4, -0.28], [s.len, -0.4, -0.28]], lf);
      P.push({who: 'oldman', p: [cx, 0, -0.28], view: 'side', dir: 1,
          ...seq(lf, [[0, 'walk', 'happy'], [34, 'present', 'surprised'], [52, 'serah', 'grin']]),
          pace: 1.0, gaze: [0.4, 1.0, -0.12]},
        {who: 'grandma', p: [0.4, 0, -0.12],
          ...seq(lf, [[0, 'present', 'surprised'], [30, 'serah', 'grin'], [52, 'cheer', 'happy']]),
          gaze: [-0.4, 1.0, -0.28]});
      break; }
    case 'bagikampung': {
      const [cx] = pathAt([[0, -1.3, -0.08], [s.len, 0.12, -0.08]], lf);
      P.push({who: 'grandma', p: [cx, 0, -0.08], view: 'side', dir: 1,
          ...seq(lf, [[0, 'walk', 'grin'], [48, 'walk', 'happy']]), pace: 1.05},
        {who: 'woman', p: [0.72, 0, -0.42],
          ...seq(lf, [[0, 'cheer', 'grin'], [46, 'present', 'happy']]),
          gaze: [0.12, 1.0, -0.08]},
        {who: 'kid', p: [0.98, 0, -0.78],
          ...seq(lf, [[0, 'bounce', 'happy'], [50, 'cheer', 'grin']])});
      break; }
    case 'rakkosong': {
      const cx = -0.1 + Math.sin(t * Math.PI * 2) * 0.04;
      P.push({who: 'grandma', p: [cx, 0, 0.32], view: 'side', dir: 1,
        ...seq(lf, [[0, 'present', 'happy'], [46, 'aduk', 'grin'], [92, 'present', 'happy']]),
        gaze: [0.34, 0.92, -0.32]});
      break; }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 7 + f / 30 / 120, nStoryCars: K.length};
}
