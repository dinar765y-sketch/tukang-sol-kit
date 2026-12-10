// "Bendera Sebesar Lapangan dari Kain Sumbangan Seluruh Desa" (fiction): who / what is where per frame.
// RESTAGE AKSI (2026-12-09, motion 9.2 < standar 12): every shot's main action is now
// full-body + prop, exaggerated, continuous — dig/angkat/sapu measuring & lifting cloth,
// serah+angkat hand-overs with the cloth prop travelling, putar_jam cranking with cloth
// flowing through the machine, pull hauling with the flag really rising, bounce/cheer
// crowds. No present/baca/think/point as a main beat. Background villagers/animals move
// in most shots (secondary motion); camera tracks the action (takes.ts push 1.16-1.22).
import {TOTAL, shotAt, T, SHOT_REAL as R, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  switch (s.name) {
    case 'bengkelukur': {
      // HOOK: he shuffles crouched ALONG the giant red cloth, both hands pressing the
      // stretched tape down (dig stroke), then heaves the cloth edge up (angkat).
      const [cx] = pathAt([[0, -1.0, 0.18], [Math.round(s.len * 0.58), 0.35, 0.18], [s.len, 0.5, 0.18]], lf);
      P.push({who: 'oldman', p: [cx, 0, 0.18], view: 'side', dir: 1,
        ...seq(lf, [[0, 'dig', 'proud'], [Math.round(s.len * 0.6), 'angkat', 'grin']]),
        gaze: [1.2, 0.25, 0.2]});
      break; }
    case 'insertpola':
      break;
    case 'pasarkain': {
      // He strides through the market, stops and refuses the price with both palms
      // (tolak); vendor hawks overhead (jaja), a shopper crosses behind.
      const [cx] = pathAt([[0, -1.35, 0.2], [Math.round(s.len * 0.55), -0.25, 0.2], [s.len, -0.1, 0.2]], lf);
      const [bx] = pathAt([[0, 1.7, -1.45], [s.len, -1.8, -1.45]], lf);
      P.push({who: 'oldman', p: [cx, 0, 0.2], view: 'side', dir: 1,
          ...seq(lf, [[0, 'walk', 'worried'], [Math.round(s.len * 0.58), 'tolak', 'surprised']]),
          pace: 1.35, gaze: [0.95, 1.0, -0.7]},
        {who: 'shopper2', p: [0.95, 0, -0.35], act: 'jaja', expr: 'grin', gaze: [-0.4, 1.0, -0.1]},
        {who: 'youngwoman', p: [bx, 0, -1.45], view: 'side', dir: -1, act: 'walk', expr: 'happy', pace: 1.2, bg: true});
      break; }
    case 'labelharga':
      break;
    case 'jalanpulang': {
      // Refuses, then trudges home fast along the road (tiredWalk, long travel).
      const [cx] = pathAt([[0, -1.45, -0.1], [s.len, 0.95, -0.1]], lf);
      P.push({who: 'oldman', p: [cx, 0, -0.1], view: 'side', dir: 1,
        ...seq(lf, [[0, 'tolak', 'sad'], [Math.round(s.len * 0.22), 'tiredWalk', 'tired']]),
        pace: 1.25});
      break; }
    case 'teraswarga':
      // Warung mother thrusts the red cloth over (serah -> cheer); he heaves it up
      // high with both hands (angkat cycle), cloth prop rises with his hands.
      P.push({who: 'woman', p: [-0.6, 0, 0.1], view: 'side', dir: 1,
          ...seq(lf, [[0, 'serah', 'happy'], [Math.round(s.len * 0.55), 'bounce', 'grin']]),
          gaze: [0.55, 1.0, -0.2]},
        {who: 'oldman', p: [0.5, 0, 0.25], act: 'angkat', expr: 'grin', gaze: [-0.6, 1.0, -0.3]});
      break;
    case 'dapurwarga':
      // Grandmother hands over then helps unfold her tablecloth wide (angkat);
      // he lifts his side too — the white cloth opens between them.
      P.push({who: 'grandma', p: [-0.58, 0, 0.1], view: 'side', dir: 1,
          ...seq(lf, [[0, 'serah', 'happy'], [Math.round(s.len * 0.45), 'angkat', 'grin']]),
          gaze: [0.55, 1.0, -0.2], seed: 3.1},
        {who: 'oldman', p: [0.52, 0, 0.25], act: 'angkat', expr: 'happy', gaze: [-0.68, 1.0, -0.3], seed: 7.7});
      break;
    case 'sekolahsumbang': {
      // Kids bounce and run in with white cloth; he heaves it overhead.
      const [kx] = pathAt([[0, 1.2, -0.4], [Math.round(s.len * 0.5), 0.62, -0.35], [s.len, 0.62, -0.35]], lf);
      P.push({who: 'oldman', p: [-0.55, 0, 0.25], act: 'angkat', expr: 'grin', gaze: [0.55, 0.8, -0.3]},
        {who: 'kid', p: [0.48, 0, 0.15], act: 'bounce', expr: 'grin', gaze: [-0.55, 1.0, -0.2]},
        {who: 'paperboy', p: [kx, 0, -0.35], view: 'side', dir: -1,
          ...seq(lf, [[0, 'lari', 'happy'], [Math.round(s.len * 0.52), 'bounce', 'grin']]),
          pace: 1.1, bg: true});
      break; }
    case 'lumbung':
      // Farmer heaves cloth out of the sack (angkat) and thrusts it over (serah);
      // tailor catches and lifts it (angkat, offset phase). Cloth arcs between them.
      P.push({who: 'man', p: [-0.62, 0, 0.05], view: 'side', dir: 1,
          ...seq(lf, [[0, 'angkat', 'proud'], [Math.round(s.len * 0.5), 'serah', 'happy']]),
          gaze: [0.6, 1.0, -0.2]},
        {who: 'oldman', p: [0.54, 0, 0.25], act: 'angkat', expr: 'grin', gaze: [-0.72, 1.0, -0.35], seed: 5.3});
      break;
    case 'balaidesa': {
      // He crouch-shuffles the whole length of the half-made flag pressing the tape
      // (dig while travelling), then stops and slumps silent at the hole.
      const [cx] = pathAt([[0, -1.25, 0.12], [Math.round(s.len * 0.66), 0.72, 0.12], [s.len, 0.72, 0.12]], lf);
      P.push({who: 'oldman', p: [cx, 0, 0.12], view: lf < s.len * 0.66 ? 'side' : 'front', dir: 1,
        ...seq(lf, [[0, 'dig', 'proud'], [Math.round(s.len * 0.7), 'slump', 'sad']]),
        pace: 1.0, gaze: [0.1, 0.25, 0.4]});
      break; }
    case 'insertlubang':
      break;
    case 'bengkelmalam':
      // Cranking the sewing machine hard all night (putar_jam), body rocking with
      // the crank; cloth streams through the needle (set.tsx), lamp swings.
      P.push({who: 'oldman', p: [-0.5 + Math.sin(lf * 0.175) * 0.045, 0, -0.2], view: 'side', dir: 1, act: 'putar_jam', expr: 'tired', sweat: true, gaze: [0.35, 0.85, -0.3]});
      break;
    case 'fajarluar':
      // Rooster crows: he startles (dengar), then bounces and waves at the dawn.
      P.push({who: 'oldman', p: [-0.5, 0, -0.1],
        ...seq(lf, [[0, 'dengar', 'surprised'], [Math.round(s.len * 0.45), 'bounce', 'grin']]),
        gaze: [0.85, 1.3, -0.9]});
      break;
    case 'kamarlemari': {
      // Wardrobe doors swing open (set.tsx); he steps in, heaves his late wife's
      // floral dress up high (angkat) and holds it toward her photo, stepping closer.
      const [cx] = pathAt([[0, -0.12, -0.15], [Math.round(s.len * 0.4), 0.08, -0.15], [s.len, -0.28, -0.08]], lf);
      P.push({who: 'oldman', p: [cx, 0, -0.12],
        ...seq(lf, [[0, 'angkat', 'sad'], [Math.round(s.len * 0.72), 'angkat', 'happy']]),
        gaze: [-1.32, 2.0, -1.8], seed: 2.2});
      break; }
    case 'jahitbunga':
      // Sewing the floral piece in: cranking (putar_jam) + cloth streaming, flag
      // with the floral centre waving behind him.
      P.push({who: 'oldman', p: [-0.54 + Math.sin(lf * 0.175) * 0.045, 0, -0.15], view: 'side', dir: 1, act: 'putar_jam', expr: 'proud', gaze: [0.3, 0.85, -0.25]});
      break;
    case 'jalanbentang':
      // Whole street: villagers in the FOREGROUND heave the giant flag's edge up
      // and down (angkat/pull/bounce) while it billows behind them — scale from
      // the flag, people big in frame (FS, not WS ants).
      P.push({who: 'oldman', p: [-0.82, 0, 0.35], act: 'angkat', expr: 'grin', seed: 1.4},
        {who: 'woman', p: [-0.18, 0, 0.05], act: 'angkat', expr: 'happy', seed: 4.9},
        {who: 'man', p: [0.48, 0, 0.1], view: 'side', dir: -1, act: 'pull', expr: 'happy'},
        {who: 'kid', p: [1.0, 0, 0.4], act: 'bounce', expr: 'grin'},
        {who: 'grandma', p: [-1.12, 0, -0.35], act: 'cheer', expr: 'happy', bg: true},
        {who: 'youngman', p: [1.22, 0, -0.3], act: 'cheer', expr: 'grin', bg: true});
      break;
    case 'tiangkerek':
      // Hauling the rope hand-over-hand together (pull, travelling lean), kid
      // bouncing; the flag really climbs the pole (set.tsx rise).
      P.push({who: 'oldman', p: [-0.62 + Math.sin(lf * 0.14) * 0.07, 0, 0.05], view: 'side', dir: 1, act: 'pull', expr: 'proud', pace: 1.3, gaze: [0.45, 2.6, -0.7]},
        {who: 'youngman', p: [0.08 + Math.sin(lf * 0.14 + 1.6) * 0.07, 0, -0.3], view: 'side', dir: 1, act: 'pull', expr: 'happy', pace: 1.3, bg: true},
        {who: 'kid', p: [0.82, 0, 0.15], act: 'bounce', expr: 'grin', gaze: [0.45, 2.6, -0.7]});
      break;
    case 'sekolahupacara':
      // Ceremony: teacher hawks the cheer (jaja), kids bounce, tailor cheers.
      P.push({who: 'teacher', p: [-0.78, 0, -0.25], act: 'jaja', expr: 'proud', gaze: 'cam'},
        {who: 'kid', p: [-0.08, 0, 0.05], act: 'bounce', expr: 'grin'},
        {who: 'paperboy', p: [0.34, 0, -0.1], act: 'bounce', expr: 'happy', seed: 6.1},
        {who: 'oldman', p: [1.05, 0, -0.45], act: 'cheer', expr: 'grin', bg: true});
      break;
    case 'aerialbendera':
      // Finale FS (not WS ants): tailor + villagers bounce/cheer big in the
      // foreground under the giant floral-centred flag filling the top of frame.
      P.push({who: 'oldman', p: [0.0, 0, 0.45], act: 'bounce', expr: 'grin', gaze: 'cam'},
        {who: 'kid', p: [-0.66, 0, 0.2], act: 'bounce', expr: 'happy', seed: 3.3},
        {who: 'woman', p: [0.75, 0, 0.15], act: 'cheer', expr: 'happy'},
        {who: 'man', p: [-1.12, 0, -0.25], act: 'cheer', expr: 'grin', bg: true},
        {who: 'grandma', p: [1.14, 0, -0.2], act: 'bounce', expr: 'happy', bg: true, seed: 8.4});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 7 + f / 30 / 120, nStoryCars: K.length};
}
