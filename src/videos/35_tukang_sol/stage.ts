// "Sol Sepatu Lima Juta yang Meninggalkan Jejak Ban Truk" (fiction, comedy): who / what is where per frame.
// One shared stage redressed per shot (see set.tsx) into 13 physically different places:
// street cobbler stall -> marble hall -> luxury shoe shop -> wet terrace -> mansion gate ->
// stall interior -> workbench -> marble living room -> garage -> market street -> tire
// workshop -> rainy office stairs -> ballroom -> village road. Cast: goldman = cobbler
// (fedora, glasses, apron), banker = rich man, woman = wife, kid, youngman = driver,
// shopper/youngwoman/oldman = customers. Every shot's action = narration verb.
// Cyclic rig actions MUST receive the shot-local lf so they stay in sync with the
// hammer/saw/needle props in set.tsx, which are computed from the same lf.
import {TOTAL, shotAt, T, SHOT_REAL as R, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  // background crowd walkers crossing behind (motion layer in street/stall shots)
  const crowd = (z: number, n = 2) => {
    const who = ['shopper', 'youngman', 'youngwoman', 'oldman'] as const;
    for (let i = 0; i < n; i++) {
      const u = ((lf * 0.021 + i * 0.5) % 1);
      const x = -3.0 + u * 6.0;
      P.push({who: who[(i + s.name.length) % 4], p: [x, 0, z - i * 0.45], view: 'side', dir: 1, act: 'lari', expr: 'happy', pace: 1.9, bg: true});
    }
  };
  switch (s.name) {
    case 'lapakpalu':
      // HOOK: cobbler hammering the giant luxury shoe at his packed street stall.
      P.push({who: 'goldman', p: [-0.55, 0, -0.25], view: 'side', dir: 1, act: 'dig', expr: 'grin', lf, sweat: true},
        {who: 'woman', p: [0.72 + Math.sin(lf * 0.09) * 0.3, 0, -1.15], act: 'cheer', expr: 'happy', bg: true, gaze: [-0.62, 1.0, -0.25]},
        {who: 'kid', p: [-2.4 + ((lf * 0.035) % 1) * 4.8, 0, 0.18], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.6, bg: true});
      crowd(-1.7, 3);
      break;
    case 'jejakecu':
      // Pure insert: giant shoe steps across marble, tire-tread prints appear behind it.
      break;
    case 'labelharga':
      // Pure insert: luxury shoe box rotating, Rp5.000.000 price label ECU.
      break;
    case 'ujiselip': {
      // Rich man slides on the wet terrace and stops dead; wife bounces in shock.
      const [cx] = pathAt([[0, -1.25, -0.25], [Math.round(s.len * 0.55), 0.15, -0.25], [s.len, 0.3, -0.25]], lf);
      P.push({who: 'banker', p: [cx, 0, -0.25], view: 'side', dir: 1,
        ...seq(lf, [[0, 'lari', 'surprised'], [Math.round(s.len * 0.55), 'bounce', 'proud']]), pace: 1.6, sweat: true},
        {who: 'woman', p: [1.35 - Math.min(1, lf / Math.max(1, s.len)) * 0.2, 0, -0.45], act: 'cheer', expr: 'surprised', gaze: [0, 0.8, -0.25]});
      break; }
    case 'gerbanglari': {
      // Rich man sprinting out of his mansion gate, shoe box overhead.
      const [cx] = pathAt([[0, -1.4, -0.25], [s.len, 0.45, -0.25]], lf);
      P.push({who: 'banker', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'lari', expr: 'worried', pace: 1.7, sweat: true},
        {who: 'kid', p: [1.5 - ((lf * 0.03) % 1) * 3.0, 0, -1.15], view: 'side', dir: -1, act: 'lari', expr: 'happy', pace: 1.6, bg: true});
      break; }
    case 'serahsepatu':
      // Handing the big shoe box over; cobbler heaves it onto the bench.
      P.push({who: 'banker', p: [1.05 - Math.min(1, lf / Math.max(1, s.len)) * 0.55, 0, -0.3], view: 'side', dir: -1, act: 'serah', expr: 'proud', lf},
        {who: 'goldman', p: [-0.55 + Math.sin(lf * 0.07) * 0.14, 0, -0.25], view: 'side', dir: 1, act: 'angkat', expr: 'grin', lf, sweat: true},
        {who: 'shopper', p: [-1.15 + Math.sin(lf * 0.1) * 0.35, 0, -1.2], act: 'cheer', expr: 'happy', bg: true},
        {who: 'youngwoman', p: [1.25 - ((lf * 0.026) % 1) * 2.5, 0, -1.75], view: 'side', dir: -1, act: 'lari', expr: 'happy', pace: 1.5, bg: true});
      break;
    case 'palujahit':
      // Hammering + giant needle stitching the shoe on the packed workbench.
      P.push({who: 'goldman', p: [-0.42, 0, -0.25], view: 'side', dir: 1, act: 'dig', expr: 'proud', lf, sweat: true},
        {who: 'kid', p: [0.85 + Math.sin(lf * 0.11) * 0.55, 0, -1.2], view: 'side', dir: Math.cos(lf * 0.11) >= 0 ? 1 : -1, act: 'lari', expr: 'grin', pace: 1.7, bg: true});
      break;
    case 'piala':
      // Cobbler lifts the finished shoe like a trophy; customers cheer.
      P.push({who: 'goldman', p: [-0.5, 0, -0.25], act: 'jaja', expr: 'grin', lf},
        {who: 'woman', p: [0.78 - Math.min(1, lf / Math.max(1, s.len)) * 0.28, 0, -0.8], act: 'cheer', expr: 'happy', gaze: [-0.5, 1.3, -0.25]},
        {who: 'kid', p: [-1.6 + ((lf * 0.032) % 1) * 3.2, 0, 0.15], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.7, bg: true},
        {who: 'shopper', p: [1.5 + Math.sin(lf * 0.1 + 2) * 0.2, 0, -1.3], act: 'cheer', expr: 'happy', bg: true});
      break;
    case 'marmerjalan': {
      // Rich man strides across the marble hall leaving black tread prints.
      const [cx] = pathAt([[0, -1.65, -0.25], [s.len, 0.75, -0.25]], lf);
      P.push({who: 'banker', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'lari', expr: 'proud', pace: 1.55},
        {who: 'woman', p: [1.15 - Math.min(1, lf / Math.max(1, s.len)) * 0.55, 0, -1.1], act: 'cheer', expr: 'surprised', bg: true, gaze: [-0.4, 0.6, -0.25]},
        {who: 'kid', p: [1.8 - ((lf * 0.028) % 1) * 3.6, 0, -1.45], view: 'side', dir: -1, act: 'lari', expr: 'grin', pace: 1.6, bg: true});
      break; }
    case 'istrianak':
      // Wife points at the prints, kid bounces laughing, rich man shrugs back.
      { const u = Math.min(1, lf / Math.max(1, s.len));
      P.push({who: 'woman', p: [-1.25 + u * 0.75, 0, -0.35], view: 'side', dir: 1,
        ...seq(lf, [[0, 'point', 'surprised'], [Math.round(s.len * 0.55), 'cheer', 'grin']]), lf, gaze: [0.3, 0.2, -0.25]},
        {who: 'kid', p: [-0.15 + Math.sin(lf * 0.13) * 0.75, 0, -0.95], view: 'side', dir: Math.cos(lf * 0.13) >= 0 ? 1 : -1, act: 'lari', expr: 'grin', pace: 1.8, bg: true},
        {who: 'banker', p: [0.45 + u * 0.55, 0, -0.25], view: 'side', dir: -1,
          ...seq(lf, [[0, 'shrug', 'worried'], [Math.round(s.len * 0.5), 'bounce', 'shock']]), lf, sweat: true, gaze: [-0.8, 1.0, -0.35]},
        {who: 'youngman', p: [1.9 - ((lf * 0.03) % 1) * 3.8, 0, -1.5], view: 'side', dir: -1, act: 'lari', expr: 'surprised', pace: 1.6, bg: true}); }
      break;
    case 'sopirpanik': {
      // Driver panics in the garage: a truck must have entered the living room.
      const [cx] = pathAt([[0, -1.7, -0.7], [s.len, 1.3, -0.7]], lf);
      P.push({who: 'youngman', p: [-0.95 + Math.min(1, lf / Math.max(1, s.len)) * 0.7, 0, -0.25], view: 'side', dir: 1,
        ...seq(lf, [[0, 'point', 'shock'], [Math.round(s.len * 0.5), 'bounce', 'surprised']]), gaze: [0.7, 0.3, -0.4]},
        {who: 'kid', p: [cx, 0, -0.7], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.8, bg: true});
      break; }
    case 'marahbalik': {
      // Rich man storms back through the market, shoe overhead, thrusts it at the cobbler's face.
      const [cx] = pathAt([[0, -1.5, -0.25], [Math.round(s.len * 0.55), -0.15, -0.25], [s.len, 0.05, -0.25]], lf);
      P.push({who: 'banker', p: [cx, 0, -0.25], view: 'side', dir: 1,
        ...seq(lf, [[0, 'lari', 'angry'], [Math.round(s.len * 0.55), 'serah', 'angry']]), pace: 1.35, sweat: true},
        {who: 'goldman', p: [0.78, 0, -0.3], view: 'side', dir: -1, act: 'tolak', expr: 'worried', lf, sweat: true});
      crowd(-1.75, 3);
      break; }
    case 'nahpotong':
      // Nah: the original sole ran out, so he saws a used truck tire apart.
      P.push({who: 'goldman', p: [-0.48, 0, -0.25], view: 'side', dir: 1, act: 'sapu', expr: 'smirk', lf, sweat: true},
        {who: 'youngman', p: [1.55 - ((lf * 0.02) % 1) * 2.6, 0, -1.25], view: 'side', dir: -1, act: 'push', expr: 'happy', pace: 1.6, bg: true},
        {who: 'shopper', p: [-1.35 + Math.sin(lf * 0.1) * 0.3, 0, -1.2], act: 'cheer', expr: 'happy', bg: true});
      break;
    case 'pasangsol':
      // Pressing the tire-tread piece onto the shoe under the hanging lamp.
      P.push({who: 'goldman', p: [-0.42 + Math.sin(lf * 0.09) * 0.16, 0, -0.25], view: 'side', dir: 1, act: 'tanam', expr: 'proud', lf, sweat: true},
        {who: 'woman', p: [1.05 + Math.sin(lf * 0.11 + 1) * 0.32, 0, -1.15], act: 'cheer', expr: 'happy', bg: true},
        {who: 'kid', p: [-1.9 + ((lf * 0.034) % 1) * 3.8, 0, 0.18], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.7, bg: true});
      break;
    case 'tapakecu':
      // Pure insert: shoe flipped and stomped, BAN TRUK tread + ANTI SELIP sticker ECU.
      break;
    case 'remstomp': {
      // Sliding then braking dead on the wet terrace, wife cheering.
      const [cx] = pathAt([[0, -1.35, -0.25], [Math.round(s.len * 0.5), 0.1, -0.25], [s.len, 0.32, -0.25]], lf);
      P.push({who: 'banker', p: [cx, 0, -0.25], view: 'side', dir: 1,
        ...seq(lf, [[0, 'lari', 'surprised'], [Math.round(s.len * 0.5), 'bounce', 'grin'], [Math.round(s.len * 0.8), 'proud', 'proud']]), pace: 1.65},
        {who: 'woman', p: [1.4 - Math.min(1, lf / Math.max(1, s.len)) * 0.2, 0, -0.45], act: 'cheer', expr: 'happy', gaze: [0.2, 0.9, -0.25]});
      break; }
    case 'hujantangga': {
      // Rain: rich man runs UP the slippery stairs while two others slip and fall.
      const u = Math.min(1, lf / Math.max(1, s.len));
      const cx = -1.15 + u * 1.55, cy = u * 1.05;
      P.push({who: 'banker', p: [cx, cy, -0.45], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.65, sweat: true},
        {who: 'shopper', p: [-1.55, 0, -1.0],
          ...seq(lf, [[0, 'walk', 'worried'], [Math.round(s.len * 0.35), 'bounce', 'shock'], [Math.round(s.len * 0.65), 'slump', 'sad']]), pace: 1.2, bg: true},
        {who: 'youngman', p: [1.0, 1.25, -1.0],
          ...seq(lf, [[0, 'walk', 'happy'], [Math.round(s.len * 0.5), 'bounce', 'surprised'], [Math.round(s.len * 0.8), 'slump', 'tired']]), pace: 1.1, bg: true});
      break; }
    case 'pesanbanyak':
      // Queue of customers with shoes; cobbler heaves a stack of shoe boxes.
      P.push({who: 'goldman', p: [-0.72, 0, -0.3], view: 'side', dir: 1, act: 'angkat', expr: 'grin', lf, sweat: true},
        {who: 'woman', p: [0.95 - Math.min(1, lf / Math.max(1, s.len)) * 0.25, 0, -0.5], act: 'cheer', expr: 'happy', gaze: [-0.72, 1.1, -0.3]},
        {who: 'oldman', p: [0.85 + Math.sin(lf * 0.1) * 0.3, 0, -1.2], act: 'cheer', expr: 'happy', bg: true},
        {who: 'youngwoman', p: [-1.5 + ((lf * 0.03) % 1) * 3.0, 0, 0.15], view: 'side', dir: 1, act: 'lari', expr: 'happy', pace: 1.6, bg: true});
      break;
    case 'dansa':
      // Wife dances bouncing in tire-sole shoes, circular prints, husband cheers.
      P.push({who: 'woman', p: [-0.35 + Math.sin(lf * 0.12) * 0.55, 0, -0.3 + Math.cos(lf * 0.12) * 0.22], act: 'bounce', expr: 'grin'},
        {who: 'banker', p: [0.75 + Math.sin(lf * 0.1 + 2) * 0.3, 0, -0.55], act: 'cheer', expr: 'happy', gaze: [-0.35, 1.0, -0.3]},
        {who: 'kid', p: [-0.92 + Math.sin(lf * 0.14) * 0.6, 0, -1.2], view: 'side', dir: Math.cos(lf * 0.14) >= 0 ? 1 : -1, act: 'lari', expr: 'happy', pace: 1.7, bg: true},
        {who: 'youngwoman', p: [1.25 + Math.sin(lf * 0.13 + 4) * 0.35, 0, -1.25], act: 'cheer', expr: 'happy', bg: true},
        {who: 'shopper', p: [-1.55 + Math.sin(lf * 0.11 + 1) * 0.3, 0, -1.3], act: 'cheer', expr: 'happy', bg: true});
      break;
    case 'antreakhir':
      // Final: long queue at the stall, cobbler hawking the tire-sole shoe overhead.
      P.push({who: 'goldman', p: [-0.68, 0, -0.25], act: 'jaja', expr: 'grin', lf},
        {who: 'shopper', p: [0.62 - Math.min(1, lf / Math.max(1, s.len)) * 0.3, 0, -0.72], act: 'cheer', expr: 'happy', gaze: [-0.68, 1.3, -0.25]},
        {who: 'youngwoman', p: [0.85 + Math.sin(lf * 0.11) * 0.3, 0, -1.15], act: 'cheer', expr: 'happy', bg: true},
        {who: 'oldman', p: [-1.1, 0, -1.2], act: 'wave', expr: 'happy', bg: true});
      crowd(-1.8, 3);
      break;
    case 'trukparkir': {
      // Outcome: rich man strides proudly leaving tread prints, village cheering.
      const [cx] = pathAt([[0, -1.4, -0.25], [s.len, 0.35, -0.25]], lf);
      P.push({who: 'banker', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'lari', expr: 'proud', pace: 1.5},
        {who: 'goldman', p: [0.78, 0, -1.05], act: 'bounce', expr: 'grin', gaze: [-0.4, 0.9, -0.25]},
        {who: 'kid', p: [1.4 + Math.sin(lf * 0.12) * 0.3, 0, -1.5], view: 'side', dir: Math.cos(lf * 0.12) >= 0 ? 1 : -1, act: 'lari', expr: 'happy', pace: 1.7, bg: true});
      break; }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 8 + f / 30 / 120, nStoryCars: K.length};
}
