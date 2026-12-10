// "Nenek Jamu Ini Balapan Lawan Driver Ojol Tiap Pagi" (fiction, comedy, 39_nenek_jamu_ojek).
// One shared stage redressed per shot into 11 physically different places: jalan raya pagi ->
// halte -> teras pelanggan -> teras nenek -> gang sempit -> pasar -> jembatan -> lobi kantor ->
// perempatan -> warung kopi -> gang pintas -> pos ronda -> taman kota -> jalan senja.
// Cast: grandma = nenek jamu (dress ungu, bun putih, kacamata, bakul prop in set),
// youngman = driver ojol (jaket+helm hijau prop in set, sit on motor prop), woman/kid/kakek/shopper
// = pelanggan & kerumunan. Every shot action = narration verb, full-body + prop, no idle beats.
import {TOTAL, shotAt, T, SHOT_REAL as R, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  const run = (x0: number, x1: number, z: number) => pathAt([[0, x0, z], [s.len, x1, z]], lf)[0];
  switch (s.name) {
    case 'balapjalan': {
      // HOOK: grandma sprinting with bakul on her back, level with the ojol driver.
      P.push({who: 'grandma', p: [run(-1.35, 0.3, 0.05), 0, 0.05], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.35, sweat: true},
        {who: 'youngman', p: [run(-1.05, 0.42, -0.9), 0.62, -0.9], view: 'side', dir: 1, act: 'push', expr: 'surprised', sit: true},
        {who: 'kid', p: [0.68, 0, -1.2], act: 'cheer', expr: 'grin', bg: true},
        {who: 'woman', p: [1.18, 0, -1.5], act: 'bounce', expr: 'happy', bg: true});
      break; }
    case 'balapmuka': {
      P.push({who: 'grandma', p: [run(-1.1, 0.35, -0.1), 0, -0.1], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.35, sweat: true},
        {who: 'youngman', p: [run(-1.75, -0.35, -1.0), 0.62, -1.0], view: 'side', dir: 1, act: 'push', expr: 'worried', sit: true, bg: true});
      break; }
    case 'aplikasi': {
      // Driver stares at his phone on the motor; grandma sprints past in front.
      P.push({who: 'youngman', p: [-0.62, 0.62, -0.85], view: 'side', dir: 1, act: 'baca', expr: 'proud', sit: true},
        {who: 'grandma', p: [run(-1.6, 0.95, 0.18), 0, 0.18], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.3, sweat: true},
        {who: 'shopper', p: [0.66, 0, -1.2], act: 'bounce', expr: 'happy', bg: true});
      break; }
    case 'antre':
      P.push({who: 'grandma', p: [-0.62, 0, -0.2], act: 'jaja', expr: 'proud', gaze: 'cam'},
        {who: 'woman', p: [0.42, 0, -0.5], act: 'cheer', expr: 'happy', gaze: [-0.62, 1.0, -0.2]},
        {who: 'kid', p: [0.66, 0, -0.95], act: 'bounce', expr: 'grin', bg: true},
        {who: 'kakek', p: [-0.98, 0, -0.9], act: 'wave', expr: 'happy', bg: true});
      break;
    case 'hpmasuk':
      // Pure ECU insert: phone ORDER MASUK vibrating (set prop).
      break;
    case 'angkatbakul': {
      const cx = lf < s.len * 0.45 ? -0.55 : -0.55 + 1.3 * ((lf / s.len - 0.45) / 0.55);
      P.push({who: 'grandma', p: [cx, 0, -0.2], view: 'side', dir: 1, sweat: true,
        ...seq(lf, [[0, 'angkat', 'proud'], [Math.round(s.len * 0.45), 'lari', 'grin']]), pace: 1.3});
      break; }
    case 'drivergang': {
      P.push({who: 'youngman', p: [run(-1.45, 0.45, -0.45), 0.62, -0.45], view: 'side', dir: 1, act: 'push', expr: 'proud', sit: true},
        {who: 'kid', p: [0.74, 0, -1.05], act: 'bounce', expr: 'surprised', bg: true},
        {who: 'woman', p: [-0.90, 0, -1.15], act: 'wave', expr: 'happy', bg: true});
      break; }
    case 'lompatpasar': {
      P.push({who: 'grandma', p: [run(-1.4, 0.45, -0.05), 0, -0.05], view: 'side', dir: 1, sweat: true, pace: 1.3,
        ...seq(lf, [[0, 'lari', 'grin'], [Math.round(s.len * 0.38), 'bounce', 'proud'], [Math.round(s.len * 0.68), 'lari', 'grin']])},
        {who: 'shopper', p: [0.62, 0, -0.95], act: 'cheer', expr: 'happy', bg: true},
        {who: 'woman', p: [-1.00, 0, -1.1], act: 'bounce', expr: 'grin', bg: true});
      break; }
    case 'macet':
      P.push({who: 'youngman', p: [-0.35, 0.62, -0.55], view: 'side', dir: 1, sit: true,
        ...seq(lf, [[0, 'shrug', 'worried'], [Math.round(s.len * 0.5), 'point', 'angry']])},
        {who: 'man', p: [0.58, 0.62, -1.05], view: 'side', dir: 1, act: 'cross', expr: 'worried', sit: true, bg: true},
        {who: 'woman', p: [-1.00, 0.62, -1.1], view: 'side', dir: 1, act: 'shrug', expr: 'tired', sit: true, bg: true});
      break;
    case 'seberang': {
      P.push({who: 'grandma', p: [run(-1.4, 0.4, -0.15), 0, -0.15], view: 'side', dir: 1, pace: 1.3, sweat: true,
        ...seq(lf, [[0, 'lari', 'grin'], [Math.round(s.len * 0.45), 'wave', 'happy'], [Math.round(s.len * 0.75), 'lari', 'grin']])},
        {who: 'kid', p: [0.70, 0, -0.95], act: 'cheer', expr: 'grin', bg: true});
      break; }
    case 'lobi':
      P.push({who: 'grandma', p: [-0.65, 0, -0.25], act: 'jaja', expr: 'proud', gaze: 'cam'},
        {who: 'woman', p: [0.35, 0, -0.55], act: 'cheer', expr: 'happy', gaze: [-0.65, 1.0, -0.25]},
        {who: 'youngman', p: [0.61, 0, -1.0], act: 'bounce', expr: 'happy', bg: true},
        {who: 'shopper', p: [-1.00, 0, -0.95], act: 'wave', expr: 'happy', bg: true});
      break;
    case 'teguk':
      // Pure ECU insert: jamu glass being drained, steam rising (set prop).
      break;
    case 'putarpeta': {
      const a = lf * 0.105, cx = Math.sin(a) * 0.62, cz = -0.55 + Math.cos(a) * 0.28;
      P.push({who: 'youngman', p: [cx, 0.62, cz], view: 'side', dir: Math.cos(a) >= 0 ? 1 : -1, act: 'push', expr: 'worried', sit: true, sweat: true},
        {who: 'kid', p: [0.82, 0, -1.1], act: 'bounce', expr: 'grin', bg: true});
      break; }
    case 'tuangkedua':
      P.push({who: 'grandma', p: [-0.6, 0, -0.2],
        ...seq(lf, [[0, 'jaja', 'proud'], [Math.round(s.len * 0.6), 'cheer', 'grin']]), gaze: 'cam'},
        {who: 'kakek', p: [0.45, 0, -0.55], act: 'cheer', expr: 'happy', gaze: [-0.6, 1.0, -0.2]},
        {who: 'kid', p: [0.70, 0, -0.95], act: 'bounce', expr: 'grin', bg: true});
      break;
    case 'nahpintas': {
      P.push({who: 'grandma', p: [run(-1.45, 0.35, -0.1), 0, -0.1], view: 'side', dir: 1, act: 'lari', expr: 'proud', pace: 1.35, sweat: true},
        {who: 'kid', p: [0.74, 0, -0.9], act: 'wave', expr: 'happy', bg: true});
      break; }
    case 'petabingung':
      // Pure ECU insert: app map spinning, pin jumping (set prop).
      break;
    case 'pegal':
      // Grandma massages the customer's shoulders; his whole body sways.
      P.push({who: 'grandma', p: [-0.72, 0, -0.35], view: 'side', dir: 1, act: 'push', expr: 'proud'},
        {who: 'kakek', p: [0.05, 0, -0.3], act: 'bounce', expr: 'happy'},
        {who: 'woman', p: [0.62, 0, -0.9], act: 'cheer', expr: 'grin', bg: true});
      break;
    case 'ngantuk':
      P.push({who: 'kakek', p: [0.35, 0, -0.4],
        ...seq(lf, [[0, 'slump', 'tired'], [Math.round(s.len * 0.5), 'bounce', 'surprised'], [Math.round(s.len * 0.78), 'cheer', 'happy']])},
        {who: 'grandma', p: [-0.65, 0, -0.2], act: 'serah', expr: 'proud', gaze: [0.35, 1.0, -0.4]},
        {who: 'kid', p: [0.78, 0, -1.0], act: 'bounce', expr: 'grin', bg: true});
      break;
    case 'botoldingin':
      // Pure ECU insert: cold bottle from ojol box, ice falling (set prop).
      break;
    case 'jamuhangat':
      P.push({who: 'grandma', p: [-0.62, 0, -0.2], act: 'jaja', expr: 'grin', gaze: 'cam'},
        {who: 'woman', p: [0.42, 0, -0.5], act: 'cicip', expr: 'happy', gaze: [-0.62, 1.0, -0.2]},
        {who: 'kid', p: [0.69, 0, -0.95], act: 'bounce', expr: 'grin', bg: true});
      break;
    case 'ratingecu':
      // Pure ECU insert: 5 stars lighting up one by one (set prop).
      break;
    case 'melongo': {
      P.push({who: 'youngman', p: [-0.72, 0.62, -0.8], view: 'side', dir: 1, act: 'shrug', expr: 'surprised', sit: true},
        {who: 'grandma', p: [run(-1.55, 0.85, 0.12), 0, 0.12], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.3, sweat: true});
      break; }
    case 'serahdriver':
      P.push({who: 'youngman', p: [0.45, 0, -0.45],
        ...seq(lf, [[0, 'bounce', 'surprised'], [Math.round(s.len * 0.45), 'cheer', 'happy']]), gaze: [-0.65, 1.0, -0.2]},
        {who: 'grandma', p: [-0.65, 0, -0.2], act: 'jaja', expr: 'proud', gaze: 'cam'},
        {who: 'kid', p: [0.78, 0, -1.0], act: 'bounce', expr: 'grin', bg: true});
      break;
    case 'bayarecu':
      // Pure ECU insert: banknotes changing hands, coins flying (set prop).
      break;
    case 'balaplagi': {
      P.push({who: 'grandma', p: [run(-1.35, 0.3, 0.05), 0, 0.05], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.35, sweat: true},
        {who: 'youngman', p: [run(-1.05, 0.42, -0.9), 0.62, -0.9], view: 'side', dir: 1, act: 'push', expr: 'grin', sit: true},
        {who: 'woman', p: [0.82, 0, -1.35], act: 'cheer', expr: 'happy', bg: true},
        {who: 'kid', p: [1.00, 0, -0.8], act: 'bounce', expr: 'grin', bg: true});
      break; }
    case 'traktir':
      P.push({who: 'grandma', p: [-0.68, 0, -0.25], act: 'jaja', expr: 'grin', gaze: 'cam'},
        {who: 'youngman', p: [0.32, 0, -0.5], act: 'cheer', expr: 'happy', gaze: [-0.68, 1.0, -0.25]},
        {who: 'woman', p: [0.61, 0, -0.95], act: 'bounce', expr: 'happy', bg: true},
        {who: 'kakek', p: [-1.00, 0, -0.9], act: 'wave', expr: 'happy', bg: true});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 6.5 + f / 30 / 120, nStoryCars: K.length};
}
