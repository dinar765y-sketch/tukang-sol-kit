// "Layangan Raksasa yang Tiga Tahun Tidak Pernah Turun" (fiction): who / what is where per frame.
// RESTAGE AKSI 2026-12-09 (motion 9.1 < standar 12, Bos: aksi referensi bagus, punya kita jelek):
// every character shot = full-body action + prop, big amplitude, anticipation/follow-through,
// other character reacts, readable without caption, narration verb = visible verb. No
// present/point/think as a main beat. Bodies travel or rock; props animate in set.tsx with lf.
// Cast: kakek = old kite maker (black kopiah + red scarf props in set), rudi = adult son
// home from merantau (purple vest + big suitcase prop), youngman = climber,
// woman/shopper/shopper2/kid/paperboy = villagers.
import {TOTAL, shotAt, T, SHOT_REAL as R, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const t = cl(x); return t * t * (3 - 2 * t); };

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, u = s.len ? lf / s.len : 0, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  switch (s.name) {
    case 'aerial':
      // HOOK extreme scale: the giant kite swoops/dives across the sunset sky (set.tsx), no character.
      break;
    case 'beringin': {
      // Kakek HAULS the rope with his whole body to prove it is tied fast; it does not budge.
      // Woman recoils, then bounces in amazement. Bodies rock against the taut rope.
      const rock = Math.sin(lf * 0.16) * 0.09;
      P.push({who: 'kakek', p: [-0.5 + rock, 0, -0.2], dir: 1,
          ...seq(lf, [[0, 'pull', 'proud'], [Math.round(s.len * 0.72), 'cheer', 'grin']]),
          gaze: [0.55, 1.6, -0.8]},
        {who: 'woman', p: [0.68, 0, -0.6],
          ...seq(lf, [[0, 'dengar', 'surprised'], [Math.round(s.len * 0.45), 'bounce', 'surprised']]),
          gaze: [-0.4, 2.6, -1.6], seed: 0.4});
      break; }
    case 'larang': {
      // Villager thrusts the scissors forward; kakek ADVANCES with both palms out (tolak),
      // villager retreats step by step, then shrugs. Scissors follow his hand in set.tsx.
      const adv = sm(u * 1.6);
      P.push({who: 'kakek', p: [-0.78 + adv * 0.42, 0, -0.2], view: 'side', dir: 1, act: 'tolak', expr: 'angry', gaze: [0.7, 1.0, -0.4]},
        {who: 'shopper2', p: [0.42 + adv * 0.45, 0, -0.45], view: 'side', dir: -1,
          ...seq(lf, [[0, 'serah', 'surprised'], [Math.round(s.len * 0.62), 'shrug', 'worried']]),
          gaze: [-0.5, 1.0, -0.2]});
      break; }
    case 'bengkel':
      // SPLITTING bamboo for real: dig = both arms lift high then strike down (parang swings
      // in set.tsx, bamboo halves split apart, chips fly), then he heaves the finished frame up.
      P.push({who: 'kakek', p: [-0.42, 0, -0.25], view: 'side', dir: 1,
        ...seq(lf, [[0, 'dig', 'proud'], [Math.round(s.len * 0.62), 'angkat', 'grin']]),
        gaze: [0.35, 0.8, -0.5]});
      break;
    case 'kertas':
      // Pure insert, but alive: paper sheets flutter in, scissors snip, scraps fall (set.tsx).
      break;
    case 'sawah': {
      // Runs the whole bund hauling the string, kite climbing and swooping behind him.
      const [cx] = pathAt([[0, -1.5, -0.15], [s.len, 1.0, -0.15]], lf);
      P.push({who: 'kakek', p: [cx, 0, -0.15], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.15});
      break; }
    case 'bukit': {
      // Launch: he backs down the hill hauling the string (pull + travelling body),
      // the giant kite lifts from low to high (set.tsx), then arms-up cheer as it catches wind.
      const back = sm(u * 1.5);
      P.push({who: 'kakek', p: [-0.15 - back * 0.55, 0, -0.25], dir: 1,
        ...seq(lf, [[0, 'pull', 'proud'], [Math.round(s.len * 0.68), 'cheer', 'grin']]),
        gaze: [1.0, 2.6, -1.6]});
      break; }
    case 'pasar': {
      // Kakek hurries through the market with a small kite bobbing; villagers whisper,
      // recoil and bounce-point at the haunted kite in the sky.
      const [cx] = pathAt([[0, -1.45, -0.05], [s.len, 0.75, -0.05]], lf);
      P.push({who: 'kakek', p: [cx, 0, -0.05], view: 'side', dir: 1, act: 'lari', expr: 'worried', pace: 0.72},
        {who: 'shopper', p: [0.5, 0, -0.9], talk: lf < s.len * 0.55,
          ...seq(lf, [[0, 'talk', 'surprised'], [Math.round(s.len * 0.55), 'bounce', 'surprised']]),
          gaze: [0.5, 2.8, -1.8], bg: true, seed: 0.3},
        {who: 'woman', p: [0.92, 0, -1.1],
          ...seq(lf, [[0, 'dengar', 'worried'], [Math.round(s.len * 0.5), 'talk', 'surprised']]),
          talk: lf >= s.len * 0.5, gaze: [0.95, 1.0, -0.75], bg: true, seed: 0.7});
      break; }
    case 'sekolah': {
      // REBUILT: whole kids in the schoolyard, no floating heads, no giant green box.
      // Kid jumps and waves both arms at the kite (jaja/bounce), paperboy RUNS home across
      // the yard. Backpacks small on the ground at the sides.
      const [px] = pathAt([[0, -0.15, -0.55], [s.len, 1.25, -0.55]], lf);
      P.push({who: 'kid', p: [-0.62, 0, -0.25],
          ...seq(lf, [[0, 'jaja', 'grin'], [Math.round(s.len * 0.5), 'bounce', 'grin']]),
          gaze: [0.9, 2.9, -1.9], seed: 0.2},
        {who: 'paperboy', p: [px, 0, -0.55], view: 'side', dir: 1, act: 'lari', expr: 'happy', pace: 1.15, seed: 0.6});
      break; }
    case 'panjat': {
      // REBUILT: young man CLIMBS the banyan front-on, body travelling up the trunk the whole
      // shot, small scissors swinging at his belt, reaching for the rope knot near the end.
      // No giant scissors stuck to the trunk, no floating red rings.
      const climb = sm(u * 1.08);
      P.push({who: 'youngman', p: [0.28 + Math.sin(lf * 0.14) * 0.05, 0.12 + climb * 0.95, -0.62],
        sit: true, act: 'panjat', expr: 'smirk', gaze: [0.62, 2.3, -0.9]});
      break; }
    case 'henti': {
      // Kakek RUNS in, plants himself and swings the bamboo stick in a big arc (sapu +
      // stick animated in set.tsx); climber drops into a crouch and backs away hands-up.
      const [cx] = pathAt([[0, -1.55, -0.2], [Math.round(s.len * 0.45), -0.4, -0.2], [s.len, -0.4, -0.2]], lf);
      const back = sm((u - 0.45) * 2.2);
      P.push({who: 'kakek', p: [cx, 0, -0.2], view: 'side', dir: 1,
          ...seq(lf, [[0, 'lari', 'worried'], [Math.round(s.len * 0.45), 'sapu', 'angry'], [Math.round(s.len * 0.8), 'tolak', 'angry']]),
          pace: 1.2},
        {who: 'youngman', p: [0.72 + back * 0.35, 0, -0.55], view: 'side', dir: -1,
          ...seq(lf, [[0, 'crouch', 'surprised'], [Math.round(s.len * 0.45), 'tolak', 'surprised']]),
          gaze: [-0.4, 1.0, -0.2]});
      break; }
    case 'atap': {
      // Three DIFFERENT sad beats in one long shot (was 3 identical standing close-ups):
      // (1) seated slump hugging the roof ridge, (2) stands and waves weakly at the kite
      // with the slack string in hand, (3) tiredWalk along the ridge away from camera side.
      const beat = u < 0.38 ? 0 : u < 0.68 ? 1 : 2;
      const rise = sm((u - 0.33) / 0.12), walkU = sm((u - 0.68) / 0.32);
      const px = -0.72 + rise * 0.47 + walkU * 0.95;
      const py = 0.6 + rise * 0.22;
      P.push({who: 'kakek', p: [px, py, -0.45], sit: beat === 0,
        view: beat === 2 ? 'side' : 'front', dir: 1,
        ...seq(lf, [[0, 'slump', 'sad'], [Math.round(s.len * 0.38), 'wave', 'sad'], [Math.round(s.len * 0.68), 'tiredWalk', 'sad']]),
        gaze: [1.1, 2.7, -1.8], pace: 0.8});
      break; }
    case 'ikatflash': {
      // Son ties the knot (putar_kunci), then HAULS it tight leaning back (pull), then
      // throws both arms up; kakek bounces with joy beside him. Kite tugs upward (set).
      P.push({who: 'rudi', p: [0.22 - sm((u - 0.45) * 2.4) * 0.22, 0, -0.45], view: 'side', dir: 1,
          ...seq(lf, [[0, 'putar_kunci', 'happy'], [Math.round(s.len * 0.45), 'pull', 'grin'], [Math.round(s.len * 0.78), 'cheer', 'grin']]),
          gaze: [0.62, 1.3, -0.85]},
        {who: 'kakek', p: [-0.78, 0, -0.3],
          ...seq(lf, [[0, 'bounce', 'happy'], [Math.round(s.len * 0.6), 'cheer', 'grin']]),
          gaze: [0.25, 1.1, -0.45], seed: 0.5});
      break; }
    case 'janji':
      // Pure insert, alive: promise paper sways on the kite tail, heart pulses (set.tsx).
      break;
    case 'terasmalam': {
      // REBUILT (was point-point at the door): son HEAVES the big suitcase up (angkat,
      // suitcase rises with him in set.tsx), hands kakek the string spool (serah),
      // kakek bounces then throws arms wide; door swings, lamps sway.
      const step = Math.sin(cl(u * 1.15) * Math.PI) * 0.22;
      P.push({who: 'rudi', p: [0.62 - step, 0, -0.35], view: 'side', dir: -1,
          ...seq(lf, [[0, 'angkat', 'sad'], [Math.round(s.len * 0.55), 'serah', 'happy']]),
          gaze: [-0.55, 1.0, -0.3]},
        {who: 'kakek', p: [-0.58 + step * 0.5, 0, -0.3], view: 'side', dir: 1,
          ...seq(lf, [[0, 'bounce', 'sad'], [Math.round(s.len * 0.55), 'cheer', 'happy']]),
          gaze: [0.55, 1.0, -0.35], seed: 0.4});
      break; }
    case 'pergikoper': {
      // Son trudges away dragging the suitcase (tiredWalk), turns and waves big at the end;
      // kakek waves back and slumps. Suitcase on the camera-inside side, label stays in frame.
      const [cx] = pathAt([[0, -0.85, -0.3], [s.len, 0.72, -0.45]], lf);
      P.push({who: 'rudi', p: [cx, 0, -0.38], view: 'side', dir: 1,
          ...seq(lf, [[0, 'tiredWalk', 'sad'], [Math.round(s.len * 0.62), 'wave', 'sad']]), pace: 0.95},
        {who: 'kakek', p: [-0.82, 0, -0.9],
          ...seq(lf, [[0, 'wave', 'sad'], [Math.round(s.len * 0.6), 'slump', 'sad']]),
          gaze: [0.4, 1.0, -0.35], bg: true, seed: 0.3});
      break; }
    case 'lapangan': {
      // Homecoming: son RUNS in with the suitcase bouncing, drops it and throws arms wide;
      // kakek bounces, then cheers. Confetti leaves fall (set.tsx).
      const [cx] = pathAt([[0, -1.55, -0.2], [Math.round(s.len * 0.48), -0.18, -0.2], [s.len, -0.18, -0.2]], lf);
      P.push({who: 'rudi', p: [cx, 0, -0.2], view: lf < s.len * 0.48 ? 'side' : 'front', dir: 1,
          ...seq(lf, [[0, 'lari', 'grin'], [Math.round(s.len * 0.48), 'cheer', 'grin'], [Math.round(s.len * 0.75), 'bounce', 'grin']]),
          pace: 1.25},
        {who: 'kakek', p: [0.72, 0, -0.4],
          ...seq(lf, [[0, 'bounce', 'surprised'], [Math.round(s.len * 0.48), 'cheer', 'grin']]),
          gaze: [-0.3, 1.0, -0.2], seed: 0.6});
      break; }
    case 'tarik': {
      // Whole line HAULS in rhythm: bodies rock back together on the rope (positions
      // oscillate), kid bounces between pulls, kite sinks toward them (set.tsx).
      const rock = Math.sin(lf * 0.17) * 0.11, rock2 = Math.sin(lf * 0.17 + 0.5) * 0.11;
      P.push({who: 'kakek', p: [-0.98 + rock, 0, -0.2], dir: 1, act: 'pull', expr: 'proud', gaze: [1.2, 1.9, -0.9]},
        {who: 'rudi', p: [-0.18 + rock2, 0, -0.35], dir: 1, act: 'pull', expr: 'grin', gaze: [1.2, 1.9, -0.9], seed: 0.35},
        {who: 'shopper2', p: [0.22 + rock, 0, -0.95], view: 'side', dir: 1, act: 'pull', expr: 'happy', bg: true, seed: 0.7},
        {who: 'kid', p: [-1.35 + rock2, 0, -0.5], view: 'side', dir: 1,
          ...seq(lf, [[0, 'pull', 'grin'], [Math.round(s.len * 0.6), 'bounce', 'grin']]), bg: true, seed: 0.15});
      break; }
    case 'turun': {
      // Kite swoops down side-to-side onto the field; father+son haul the last metres
      // (pull) then throw arms up, kid bounces the whole time.
      const rock = Math.sin(lf * 0.18) * 0.08;
      P.push({who: 'kakek', p: [-1.02 + rock, 0, -0.3], view: 'side', dir: 1,
          ...seq(lf, [[0, 'pull', 'grin'], [Math.round(s.len * 0.55), 'cheer', 'grin']]), gaze: [0.4, 1.4, -0.9]},
        {who: 'rudi', p: [1.08 - rock, 0, -0.45], view: 'side', dir: -1,
          ...seq(lf, [[0, 'pull', 'grin'], [Math.round(s.len * 0.55), 'bounce', 'grin']]), gaze: [0.2, 1.4, -0.9], seed: 0.4},
        {who: 'kid', p: [0.05, 0, -1.0], act: 'bounce', expr: 'happy', bg: true, seed: 0.8});
      break; }
    case 'gulung': {
      // Two beats (was one static winding pose twice): (1) son HEAVES the giant kite up
      // high one last time, kakek cheers; (2) BOTH wind the string together (putar_jam
      // both, spool spins fast in set.tsx) as the kite lowers onto the wall.
      P.push({who: 'kakek', p: [-0.62, 0, -0.3], view: 'side', dir: 1,
          ...seq(lf, [[0, 'cheer', 'grin'], [Math.round(s.len * 0.42), 'putar_jam', 'happy']]),
          gaze: [0.15, 1.1, -0.45]},
        {who: 'rudi', p: [0.72, 0, -0.45], view: 'side', dir: -1,
          ...seq(lf, [[0, 'angkat', 'grin'], [Math.round(s.len * 0.42), 'putar_jam', 'happy']]),
          gaze: [-0.4, 1.2, -0.5], seed: 0.45});
      break; }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 17.5 + f / 30 / 120, nStoryCars: K.length};
}
