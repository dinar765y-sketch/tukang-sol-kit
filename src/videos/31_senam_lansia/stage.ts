// "Pelatih Senam yang Kalah Lincah dari Nenek-Nenek" (fiction, touching-comedy):
// who / what is where per frame. One shared stage redressed per shot (see set.tsx)
// into 7 physically different places: morning field -> community hall -> park ->
// market -> health centre yard -> competition stage -> grandma's house/yard.
// Cast: youngwoman = young senam coach (teal), grandma = oldest grandma (purple,
// bun, glasses), teacher/shopper/woman/nurse = colourful grandma troupe,
// man/kid/oldman = stage audience. Synchronised bounce = same seed for the troupe.
// Every shot's action = the narration verb at that second, full-body + prop.
import {TOTAL, shotAt, T, SHOT_REAL as R, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const SYNC = 0.5; // same seed = troupe bounces on one beat

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  switch (s.name) {
    case 'lompathook':
      // HOOK: coach out of breath in front, grandmas still bouncing behind her.
      P.push({who: 'youngwoman', p: [-0.45, 0, -0.2], act: 'slump', expr: 'tired', sweat: true, gaze: 'cam'},
        {who: 'grandma', p: [0.45, 0, -0.65], act: 'bounce', expr: 'grin', seed: SYNC},
        {who: 'teacher', p: [0.88, 0, -1.0], act: 'bounce', expr: 'happy', seed: SYNC, bg: true});
      break;
    case 'neneklompat':
      // The troupe jumps together without stopping; coach slumped at the edge.
      P.push({who: 'grandma', p: [-0.6, 0, -0.3], act: 'bounce', expr: 'grin', seed: SYNC},
        {who: 'teacher', p: [0.05, 0, -0.55], act: 'bounce', expr: 'happy', seed: SYNC},
        {who: 'youngwoman', p: [-0.98, 0, -1.05], act: 'slump', expr: 'tired', sweat: true, bg: true});
      break;
    case 'tanyabotol':
      // Who trains whom: coach seated limp, grandma lifts her bottle high.
      P.push({who: 'youngwoman', p: [-0.6, 0, -0.25], act: 'slump', expr: 'tired', sweat: true, sit: true, gaze: [0.45, 1.2, -0.4]},
        {who: 'grandma', p: [0.45, 0, -0.4], act: 'cheer', expr: 'proud', seed: SYNC},
        {who: 'shopper', p: [0.85, 0, -1.0], act: 'cheer', expr: 'happy', seed: SYNC, bg: true});
      break;
    case 'balaiayun':
      // Community hall: wide arm swings in sync, coach a beat late.
      P.push({who: 'grandma', p: [-0.55, 0, -0.4], ...seq(lf, [[0, 'cheer', 'grin'], [Math.round(s.len * 0.5), 'present', 'happy']]), seed: SYNC},
        {who: 'teacher', p: [0.0, 0, -0.7], ...seq(lf, [[0, 'cheer', 'happy'], [Math.round(s.len * 0.5), 'present', 'grin']]), seed: SYNC},
        {who: 'youngwoman', p: [0.55, 0, -0.3], ...seq(lf, [[0, 'present', 'tired'], [Math.round(s.len * 0.55), 'cheer', 'surprised']]), sweat: true});
      break;
    case 'jadwalinsert':
      // Pure insert: senam schedule board.
      break;
    case 'tamanjatuh':
      // Park: coach squats fast then falls seated; grandmas spin/laugh (bounce+wave).
      P.push({who: 'youngwoman', p: [-0.5, 0, -0.25],
          ...seq(lf, [[0, 'crouch', 'proud'], [Math.round(s.len * 0.62), 'slump', 'surprised']]), sweat: true},
        {who: 'grandma', p: [0.5, 0, -0.5], act: 'bounce', expr: 'grin', seed: SYNC},
        {who: 'shopper', p: [0.8, 0, -1.05], act: 'wave', expr: 'happy', bg: true});
      break;
    case 'pasarangkat':
      // Market: grandma lifts her shopping like dumbbells.
      P.push({who: 'grandma', p: [-0.5, 0, -0.3], act: 'cheer', expr: 'proud', seed: SYNC},
        {who: 'youngwoman', p: [0.45, 0, -0.5], act: 'cheer', expr: 'tired', sweat: true},
        {who: 'teacher', p: [0.75, 0, -1.05], act: 'cheer', expr: 'happy', bg: true});
      break;
    case 'pasarjalan': {
      // Travel: troupe walks fast around the stalls, nobody left behind.
      const [gx] = pathAt([[0, -1.2, -0.25], [s.len, 0.1, -0.25]], lf);
      const [cx] = pathAt([[0, -2.05, -1.05], [s.len, -0.95, -1.05]], lf);
      P.push({who: 'grandma', p: [gx, 0, -0.25], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 0.95},
        {who: 'teacher', p: [gx - 0.42, 0, -0.65], view: 'side', dir: 1, act: 'lari', expr: 'happy', pace: 0.95, bg: true},
        {who: 'youngwoman', p: [cx, 0, -1.05], view: 'side', dir: 1, act: 'lari', expr: 'tired', sweat: true, pace: 1.05});
      break; }
    case 'puskesmaslari': {
      // Health centre yard: coach runs chasing the troupe; oldest grandma leads from a plastic chair.
      const [cx] = pathAt([[0, -1.35, -0.25], [s.len, -0.25, -0.25]], lf);
      P.push({who: 'youngwoman', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'lari', expr: 'tired', sweat: true, pace: 1.15},
        {who: 'grandma', p: [0.75, 0, -0.55], act: 'present', expr: 'proud', sit: true, seed: SYNC},
        {who: 'nurse', p: [0.28, 0, -1.05], act: 'bounce', expr: 'happy', seed: SYNC, bg: true});
      break; }
    case 'panggunglatihan':
      // Competition stage rehearsal: troupe bounces in sync on stage.
      P.push({who: 'grandma', p: [-0.55, 0, -0.5], act: 'bounce', expr: 'grin', seed: SYNC},
        {who: 'teacher', p: [0.0, 0, -0.7], act: 'bounce', expr: 'happy', seed: SYNC},
        {who: 'youngwoman', p: [0.58, 0, -0.32], act: 'bounce', expr: 'tired', sweat: true, seed: 2.2});
      break;
    case 'skorinsert':
      // Pure insert: competition score board.
      break;
    case 'nahnenek':
      // Nah: the moves are the oldest grandma's creation; coach listens, stunned.
      P.push({who: 'grandma', p: [-0.5, 0, -0.3], act: 'cheer', expr: 'proud', gaze: 'cam', seed: SYNC},
        {who: 'youngwoman', p: [0.55, 0, -0.45], act: 'dengar', expr: 'surprised', gaze: [-0.5, 1.1, -0.3]});
      break;
    case 'tumbuktimba':
      // From pounding rice and drawing well water: dig with alu, then pull the bucket.
      P.push({who: 'grandma', p: [-0.55, 0, -0.3], view: 'side', dir: 1,
          ...seq(lf, [[0, 'dig', 'proud'], [Math.round(s.len * 0.52), 'pull', 'grin']])},
        {who: 'youngwoman', p: [0.75, 0, -0.6], act: 'dengar', expr: 'surprised', gaze: [-0.55, 0.9, -0.3]});
      break;
    case 'fotolama':
      // Pure insert: old photo of young grandma pounding rice.
      break;
    case 'aluangkat':
      // Grandma lifts the big alu overhead like a teenager; coach cheers in shock.
      P.push({who: 'grandma', p: [-0.45, 0, -0.3], act: 'cheer', expr: 'grin', seed: SYNC},
        {who: 'youngwoman', p: [0.6, 0, -0.55], act: 'cheer', expr: 'surprised'});
      break;
    case 'belajargerak':
      // Coach learns pound/draw slowly; grandma corrects her.
      P.push({who: 'youngwoman', p: [-0.55, 0, -0.3], view: 'side', dir: 1, sweat: true,
          ...seq(lf, [[0, 'dig', 'tired'], [Math.round(s.len * 0.52), 'pull', 'proud']])},
        {who: 'grandma', p: [0.65, 0, -0.55], ...seq(lf, [[0, 'point', 'proud'], [Math.round(s.len * 0.6), 'cheer', 'grin']]),
          gaze: [-0.55, 0.9, -0.3]});
      break;
    case 'sinkron':
      // Finally in sync: coach and troupe bounce on one beat at dusk.
      P.push({who: 'youngwoman', p: [-0.6, 0, -0.3], act: 'bounce', expr: 'grin', seed: SYNC},
        {who: 'grandma', p: [0.0, 0, -0.55], act: 'bounce', expr: 'grin', seed: SYNC},
        {who: 'teacher', p: [0.48, 0, -1.0], act: 'bounce', expr: 'happy', seed: SYNC, bg: true});
      break;
    case 'lombasinkron':
      // Final: jump, swing, squat together; audience stands cheering.
      P.push({who: 'grandma', p: [-0.7, 0, -0.5],
          ...seq(lf, [[0, 'bounce', 'grin'], [Math.round(s.len * 0.45), 'cheer', 'happy'], [Math.round(s.len * 0.72), 'crouch', 'grin']]), seed: SYNC},
        {who: 'youngwoman', p: [0.0, 0, -0.35],
          ...seq(lf, [[0, 'bounce', 'grin'], [Math.round(s.len * 0.45), 'cheer', 'happy'], [Math.round(s.len * 0.72), 'crouch', 'grin']]), seed: SYNC},
        {who: 'teacher', p: [0.62, 0, -0.8],
          ...seq(lf, [[0, 'bounce', 'happy'], [Math.round(s.len * 0.45), 'cheer', 'grin'], [Math.round(s.len * 0.72), 'crouch', 'happy']]), seed: SYNC, bg: true},
        {who: 'man', p: [-1.25, 0, 0.35], act: 'cheer', expr: 'happy', bg: true},
        {who: 'kid', p: [1.2, 0, 0.3], act: 'bounce', expr: 'grin', seed: SYNC, bg: true});
      break;
    case 'piala':
      // Trophy: coach lifts the big cup, grandmas cheer either side.
      P.push({who: 'youngwoman', p: [0, 0, -0.45], act: 'cheer', expr: 'grin'},
        {who: 'grandma', p: [-0.68, 0, -0.7], act: 'cheer', expr: 'grin', seed: SYNC},
        {who: 'teacher', p: [0.68, 0, -0.7], act: 'cheer', expr: 'happy', seed: SYNC, bg: true});
      break;
    case 'akhirbelajar':
      // Outcome: coach sits in front learning the moves from grandma, closing dance.
      P.push({who: 'youngwoman', p: [-0.6, 0, -0.2], act: 'present', expr: 'happy', sit: true, gaze: [0.45, 1.1, -0.45]},
        {who: 'grandma', p: [0.45, 0, -0.45], act: 'bounce', expr: 'grin', seed: SYNC},
        {who: 'shopper', p: [0.8, 0, -1.0], act: 'bounce', expr: 'happy', seed: SYNC, bg: true});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 6 + f / 30 / 120, nStoryCars: K.length};
}
