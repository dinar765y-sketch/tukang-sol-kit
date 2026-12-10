// "Penjaga Kuburan dan Makam Tanpa Nama" (fiction): who / what is where per frame.
// One shared cemetery stage redressed per shot (see set.tsx): main grave mound centre-right
// [0.45,0,-0.9], blank nisan [0.45,0,-1.3], subjects near origin, camera on +z.
// Every shot's action = the narration verb of that second (tanam/siram/sapu/point/baca/serah/lari...).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  const GRAVE: V3 = [0.45, 0.25, -0.95];
  switch (s.name) {
    case 'tanam':
      // HOOK: kakek deep-crouch planting flowers into the mound, both hands pressing soil.
      P.push({who: 'kakek', p: [-0.48, 0, -0.45], view: 'side', dir: 1, act: 'tanam', expr: 'happy', gaze: GRAVE});
      break;
    case 'nisan':
      // "...tanpa nama, seolah makam keluarganya": he pats/presents the blank nisan, proud.
      P.push({who: 'kakek', p: [-0.42, 0, -0.62], ...seq(lf, [[0, 'crouch', 'happy'], [Math.round(s.len * 0.45), 'proud', 'proud']]), gaze: [0.45, 0.75, -1.3]});
      break;
    case 'gerbang': {
      // "tidak ada yang pernah datang": he walks the path, stops, looks down the empty gate.
      const [cx, cz] = pathAt([[0, -1.25, -0.55], [Math.round(s.len * 0.62), 0.05, -0.55], [s.len, 0.05, -0.55]], lf);
      P.push({who: 'kakek', p: [cx, 0, cz], ...seq(lf, [[0, 'walk', 'neutral'], [Math.round(s.len * 0.62), 'lookSide', 'worried']]), gaze: [2.4, 1.0, -1.4]});
      break; }
    case 'tanya':
      // "untuk siapa bunga itu ditanam?": points at the flowers, then thinks.
      P.push({who: 'kakek', p: [-0.35, 0, -0.5], ...seq(lf, [[0, 'point', 'surprised'], [Math.round(s.len * 0.5), 'think', 'worried']]), gaze: GRAVE});
      break;
    case 'rawat':
      // menyiram -> menyapu -> merapikan nisan miring (push), all side-on, big amplitude.
      P.push({who: 'kakek', p: [-0.3, 0, -0.5], view: 'side', dir: 1,
        ...seq(lf, [[0, 'siram', 'happy'], [Math.round(s.len * 0.3), 'sapu', 'neutral'], [Math.round(s.len * 0.62), 'push', 'proud']]), gaze: GRAVE});
      break;
    case 'ramai':
      // Other graves: family crying/praying — woman slumps at a grave, grandma prays, kid offers flowers.
      P.push({who: 'woman', p: [-1.0, 0, -0.62], ...seq(lf, [[0, 'crouch', 'sad'], [Math.round(s.len * 0.5), 'slump', 'sad']]), gaze: [-1.0, 0.3, -1.25]},
        {who: 'grandma', p: [0.02, 0, -0.55], act: 'present', expr: 'closed', gaze: [0.02, 0.35, -1.25]},
        {who: 'kid', p: [1.0, 0, -0.6], act: 'present', expr: 'sad', gaze: [1.0, 0.3, -1.25]});
      break;
    case 'sepi': {
      // "...makam itu selalu sepi": kakek trudges past the flower grave alone.
      const [cx, cz] = pathAt([[0, -1.35, -0.5], [s.len, 1.15, -0.5]], lf);
      P.push({who: 'kakek', p: [cx, 0, cz], act: 'tiredWalk', expr: 'tired', pace: 1.3});
      break; }
    case 'bisik':
      // Villagers whisper + point while kakek passes behind them.
      P.push({who: 'woman', p: [-1.05, 0, -0.55], act: 'talk', expr: 'surprised', talk: true},
        {who: 'youngman', p: [-0.05, 0, -0.5], act: 'point', expr: 'smirk', gaze: [1.3, 0.8, -1.5]},
        {who: 'shopper', p: [0.95, 0, -0.58], ...seq(lf, [[0, 'present', 'surprised'], [Math.round(s.len * 0.55), 'shrug', 'worried']])},
        {who: 'kakek', p: [1.45, 0, -1.55], act: 'tiredWalk', expr: 'tired', bg: true});
      break;
    case 'tunggu':
      // "...menunggu orang yang takkan kembali": listening toward the empty gate.
      P.push({who: 'kakek', p: [-0.25, 0, -0.52], ...seq(lf, [[0, 'lookSide', 'worried'], [Math.round(s.len * 0.4), 'dengar', 'worried']]), gaze: [2.4, 1.0, -1.4]});
      break;
    case 'kutip':
      // Kid asks + points at the blank nisan; kakek crouches to listen, then smiles/presents.
      P.push({who: 'kid', p: [-0.85, 0, -0.5], talk: lf < s.len * 0.45,
        ...seq(lf, [[0, 'point', 'surprised'], [Math.round(s.len * 0.5), 'present', 'happy']]), gaze: [0.45, 0.7, -1.3]},
        {who: 'kakek', p: [0.98, 0, -0.42], ...seq(lf, [[0, 'crouch', 'surprised'], [Math.round(s.len * 0.55), 'present', 'happy']]), gaze: [-0.85, 0.75, -0.5]});
      break;
    case 'baca':
      // He pulls out the worn letter and reads it; kid watches.
      P.push({who: 'kakek', p: [-0.38, 0, -0.5], ...seq(lf, [[0, 'present', 'happy'], [Math.round(s.len * 0.3), 'baca', 'happy']]), gaze: [0.1, 0.85, -0.7]},
        {who: 'kid', p: [0.85, 0, -0.58], ...seq(lf, [[0, 'lookSide', 'surprised'], [Math.round(s.len * 0.5), 'present', 'happy']]), gaze: [-0.38, 0.95, -0.5]});
      break;
    case 'titip':
      // FLASHBACK answer: the family hands him the letter (serah); he receives it; kid waves.
      P.push({who: 'woman', p: [-0.95, 0, -0.55], act: 'serah', expr: 'sad', gaze: [0.45, 0.95, -0.55]},
        {who: 'kakek', p: [0.45, 0, -0.55], ...seq(lf, [[0, 'present', 'surprised'], [Math.round(s.len * 0.5), 'proud', 'proud']]), gaze: [-0.95, 0.95, -0.55]},
        {who: 'kid', p: [1.18, 0, -0.72], act: 'wave', expr: 'sad'});
      break;
    case 'pergi': {
      // Family leaves with suitcases; kakek waves them off.
      const u = Math.min(1, lf / Math.max(1, s.len));
      P.push({who: 'woman', p: [-0.1 + 1.7 * u, 0, -0.6], act: 'walk', expr: 'sad', pace: 1.35},
        {who: 'kid', p: [0.62 + 1.7 * u, 0, -0.68], act: 'walk', expr: 'sad', pace: 1.5},
        {who: 'kakek', p: [-1.15, 0, -0.52], act: 'wave', expr: 'worried', gaze: [0.6, 0.9, -0.6]});
      break; }
    case 'isi':
      // INSERT: the letter fills the frame, whole with margin (no character).
      break;
    case 'musim':
      // Seasons pass: he waters on, tired, leaves falling (set), flowers rebloom.
      P.push({who: 'kakek', p: [-0.3, 0, -0.5], view: 'side', dir: 1,
        ...seq(lf, [[0, 'siram', 'neutral'], [Math.round(s.len * 0.55), 'tired', 'tired'], [Math.round(s.len * 0.8), 'siram', 'happy']]), gaze: GRAVE});
      break;
    case 'tiba':
      // Family stops at the gate with suitcases; kid points excitedly; kakek hears them.
      P.push({who: 'woman', p: [-1.05, 0, -0.55], ...seq(lf, [[0, 'angkat', 'surprised'], [Math.round(s.len * 0.55), 'present', 'happy']]), gaze: [0.9, 0.9, -0.7]},
        {who: 'kid', p: [-0.05, 0, -0.5], ...seq(lf, [[0, 'bounce', 'grin'], [Math.round(s.len * 0.45), 'point', 'grin']]), gaze: [0.9, 0.7, -1.0]},
        {who: 'kakek', p: [1.15, 0, -0.72], ...seq(lf, [[0, 'dengar', 'surprised'], [Math.round(s.len * 0.55), 'present', 'surprised']]), gaze: [-0.6, 0.9, -0.55]});
      break;
    case 'lari': {
      // They run to the flower grave; kakek opens his arms.
      const u = Math.min(1, lf / Math.max(1, s.len * 0.92));
      P.push({who: 'woman', p: [-1.5 + 1.55 * u, 0, -0.5], act: 'lari', expr: 'happy', pace: 1.6},
        {who: 'kid', p: [-0.85 + 1.55 * u, 0, -0.72], act: 'lari', expr: 'grin', pace: 1.7},
        {who: 'kakek', p: [1.2, 0, -0.6], ...seq(lf, [[0, 'present', 'surprised'], [Math.round(s.len * 0.6), 'cheer', 'grin']]), gaze: [-0.4, 0.9, -0.55]});
      break; }
    case 'haru':
      // They cry at the tended grave; kid offers flowers; kakek proud.
      P.push({who: 'woman', p: [-0.85, 0, -0.58], ...seq(lf, [[0, 'crouch', 'sad'], [Math.round(s.len * 0.55), 'present', 'happy']]), gaze: GRAVE},
        {who: 'kid', p: [0.18, 0, -0.5], act: 'present', expr: 'happy', gaze: GRAVE},
        {who: 'kakek', p: [1.15, 0, -0.62], act: 'proud', expr: 'proud', gaze: [-0.4, 0.8, -0.55]});
      break;
    case 'bersama':
      // OUTCOME: planting together — kakek + woman tanam, kid siram, kakek cheers at the end.
      P.push({who: 'kakek', p: [-0.95, 0, -0.5], view: 'side', dir: 1,
        ...seq(lf, [[0, 'tanam', 'happy'], [Math.round(s.len * 0.78), 'cheer', 'grin']]), gaze: GRAVE},
        {who: 'woman', p: [0.15, 0, -0.58], view: 'side', dir: 1, act: 'tanam', expr: 'happy', gaze: GRAVE},
        {who: 'kid', p: [1.15, 0, -0.52], view: 'side', dir: -1, act: 'siram', expr: 'grin', gaze: GRAVE});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 7 + f / 30 / 60, nStoryCars: K.length};
}
