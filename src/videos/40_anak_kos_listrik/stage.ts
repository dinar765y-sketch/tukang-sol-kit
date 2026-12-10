// "Token Kos Habis Tiap Dua Hari" (fiction, comedy investigation): who / what is where per frame.
// One shared stage redressed per shot (see set.tsx) into 10 physically different places:
// kamar detektif -> lorong meteran -> tangga -> parkiran -> dapur bersama -> atap jemuran
// -> jalan -> warung token -> kamar paling ujung -> kamar mandi -> pos ibu kos.
// Cast: youngwoman = detektif mahasiswi (teal), man = teman boros (overall, kumis),
// youngman = teman rompi kuning, pelanggan = teman biru kacamata, grandma = ibu kos,
// ratna = penjual token. Every shot's action = narration verb, amplitude maximum
// (motion target 25, Timbangan recipe): locomotion across frame / big prop work /
// crowd bounce in every character shot; inserts carry moving props in set.tsx.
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
    case 'kamarPadam': {
      // HOOK: sprint across her dark room with a giant torch, lamp flickering out.
      const [cx] = pathAt([[0, -1.4, -0.25], [s.len, 0.35, -0.25]], lf);
      P.push({who: 'youngwoman', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'lari', expr: 'surprised', pace: 1.35, sweat: true});
      break; }
    case 'ecuNol':
      // Pure insert: meter 0.00, red LED blinking, cable swaying (set.tsx).
      break;
    case 'siapaSedot': {
      // Detective sweeps a giant magnifier over the meter digits, body shifting side to side.
      const [cx] = pathAt([[0, -0.75, -0.2], [Math.round(s.len * 0.5), -0.15, -0.2], [s.len, -0.65, -0.2]], lf);
      P.push({who: 'youngwoman', p: [cx, 0, -0.2], view: 'side', dir: 1, act: 'angkat', expr: 'surprised', sweat: true, gaze: [0.55, 1.45, -0.7]},
        {who: 'youngman', p: [0.82, 0, -1.05], act: 'bounce', expr: 'worried', bg: true, gaze: [0.55, 1.45, -0.7]});
      break; }
    case 'mengakuLampu':
      // All three swear they only use a lamp: bouncing, lamps held high, big head shakes.
      P.push({who: 'youngman', p: [-0.85, 0, -0.35], act: 'jaja', expr: 'grin', gaze: 'cam'},
        {who: 'pelanggan', p: [0, 0, -0.2], act: 'bounce', expr: 'surprised', gaze: 'cam'},
        {who: 'man', p: [0.85, 0, -0.35], act: 'jaja', expr: 'grin', gaze: 'cam'});
      break;
    case 'tanggaSenter': {
      // Charging up the kos stairs, torch beam sweeping the wall.
      const [cx] = pathAt([[0, -1.35, -0.3], [s.len, 0.4, -0.3]], lf);
      P.push({who: 'youngwoman', p: [cx, 0, -0.3], view: 'side', dir: 1, act: 'lari', expr: 'proud', pace: 1.3, sweat: true});
      break; }
    case 'kabelParkir':
      // Crouch-crawling along the cable at the parking pole, motorbike passing behind.
      P.push({who: 'youngwoman', p: [-0.45, 0, -0.2], view: 'side', dir: 1,
        ...seq(lf, [[0, 'crouch', 'surprised'], [Math.round(s.len * 0.5), 'crawl', 'worried']]), sweat: true, gaze: [0.6, 0.5, -0.7]});
      break;
    case 'dapurRice':
      // Heaving the rice-cooker lid up with both hands, steam exploding out.
      P.push({who: 'youngwoman', p: [-0.62, 0, -0.25], view: 'side', dir: 1, act: 'angkat', expr: 'surprised', sweat: true, gaze: [0.35, 0.95, -0.55]});
      break;
    case 'ecuNasi':
      // Pure insert: steaming rice, giant rice paddle stirring (set.tsx).
      break;
    case 'atapLari': {
      // Sprinting across the rooftop between billowing laundry lines.
      const [cx] = pathAt([[0, -1.4, -0.3], [s.len, 0.35, -0.3]], lf);
      P.push({who: 'youngwoman', p: [cx, 0, -0.3], view: 'side', dir: 1, act: 'lari', expr: 'surprised', pace: 1.35, sweat: true});
      break; }
    case 'kabelAtap':
      // Pure insert: long orange cable dangling and swaying off the roof edge.
      break;
    case 'lariJalan': {
      // Sprinting to the token stall, money held high, traffic passing the other way.
      const [cx] = pathAt([[0, -1.45, -0.2], [s.len, 0.3, -0.2]], lf);
      P.push({who: 'youngwoman', p: [cx, 0, -0.2], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.4, sweat: true});
      break; }
    case 'beliToken':
      // Handing over money with a little jump; seller hawks a giant token card.
      P.push({who: 'youngwoman', p: [-0.62, 0, -0.25], act: 'bounce', expr: 'grin', gaze: [0.55, 1.1, -0.6]},
        {who: 'ratna', p: [0.55, 0, -0.6], act: 'jaja', expr: 'happy', gaze: [-0.62, 1.1, -0.25]});
      break;
    case 'ecuStruk':
      // Pure insert: token receipt 20.000 + giant token card waving (set.tsx).
      break;
    case 'lompatKasur': {
      // Morning: leaping off the bed and bolting, blanket flying.
      const [cx] = pathAt([[0, -0.85, -0.3], [Math.round(s.len * 0.4), -0.85, -0.3], [s.len, 0.55, -0.25]], lf);
      P.push({who: 'youngwoman', p: [cx, 0, -0.28], view: 'side', dir: 1,
        ...seq(lf, [[0, 'bounce', 'surprised'], [Math.round(s.len * 0.4), 'lari', 'worried']]), pace: 1.35, sweat: true});
      break; }
    case 'ecuTit':
      // Pure insert: meter 0.85 blinking red faster and faster.
      break;
    case 'bukaKamar': {
      // Nah: bursting into the end room; the culprit heaves a rice cooker, caught red-handed.
      const [cx] = pathAt([[0, -1.25, -0.2], [s.len, -0.35, -0.2]], lf);
      P.push({who: 'youngwoman', p: [cx, 0, -0.2], view: 'side', dir: 1, act: 'lari', expr: 'surprised', pace: 1.3, sweat: true},
        {who: 'man', p: [0.62, 0, -0.55], act: 'angkat', expr: 'surprised', sweat: true, gaze: [-0.6, 1.1, -0.2]});
      break; }
    case 'tigaCooker':
      // Pure insert: THREE rice cookers in a row, steam, branching cables.
      break;
    case 'adukMie':
      // Stirring a giant noodle pot at full amplitude, noodles lifted high.
      P.push({who: 'man', p: [-0.55, 0, -0.3], view: 'side', dir: 1, act: 'aduk', expr: 'grin', sweat: true, gaze: [0.35, 0.9, -0.55]},
        {who: 'youngwoman', p: [0.58, 0, -1.2], act: 'bounce', expr: 'surprised', bg: true, gaze: [-0.2, 0.9, -0.4]});
      break;
    case 'mandiHangat':
      // Scooping steaming water with a giant dipper, splashing everywhere.
      P.push({who: 'man', p: [-0.4, 0, -0.25], view: 'side', dir: 1, act: 'siram', expr: 'grin', sweat: true, gaze: [0.5, 0.7, -0.5]});
      break;
    case 'ibuDatang': {
      // Ibu kos strides in fast with a giant ledger; the kids back off bouncing.
      const [cx] = pathAt([[0, -1.35, -0.3], [s.len, -0.3, -0.3]], lf);
      P.push({who: 'grandma', p: [cx, 0, -0.3], view: 'side', dir: 1, act: 'walk', expr: 'angry', pace: 1.5},
        {who: 'youngwoman', p: [0.72, 0, -0.7], act: 'bounce', expr: 'worried', gaze: [-0.5, 1.1, -0.3]},
        {who: 'man', p: [1.05, 0, -1.05], act: 'bounce', expr: 'worried', bg: true, gaze: [-0.5, 1.1, -0.3]});
      break; }
    case 'ecuBuku':
      // Pure insert: ledger LISTRIK EKSTRA being thumped, pages fluttering.
      break;
    case 'dapurAwet':
      // One cooker left, token lasts a week: whole kos cheering and bouncing.
      P.push({who: 'youngwoman', p: [-0.8, 0, -0.3], act: 'cheer', expr: 'grin', gaze: 'cam'},
        {who: 'youngman', p: [0, 0, -0.55], act: 'bounce', expr: 'happy', gaze: 'cam'},
        {who: 'pelanggan', p: [0.8, 0, -0.3], act: 'cheer', expr: 'happy', gaze: 'cam'});
      break;
    case 'tidurNyenyak':
      // Bouncing onto the bed, blanket floating down, warm lamp.
      P.push({who: 'youngwoman', p: [-0.35, 0, -0.3], act: 'bounce', expr: 'grin', gaze: 'cam'});
      break;
    case 'dengarTit':
      // Eating together, then all three bounce up at the tit-tit sound.
      P.push({who: 'youngman', p: [-0.85, 0, -0.4], ...seq(lf, [[0, 'cicip', 'happy'], [Math.round(s.len * 0.45), 'bounce', 'surprised']]), gaze: 'cam'},
        {who: 'pelanggan', p: [0, 0, -0.25], ...seq(lf, [[0, 'cicip', 'grin'], [Math.round(s.len * 0.45), 'cheer', 'surprised']]), gaze: 'cam'},
        {who: 'youngwoman', p: [0.85, 0, -0.4], ...seq(lf, [[0, 'cicip', 'happy'], [Math.round(s.len * 0.45), 'bounce', 'surprised']]), gaze: 'cam'});
      break;
    case 'akhirLari': {
      // Outcome: the whole kos sprinting together to check the shared meter.
      const [cx] = pathAt([[0, -1.5, -0.2], [s.len, 0.1, -0.2]], lf);
      const [dx] = pathAt([[0, -1.85, -0.75], [s.len, -0.3, -0.75]], lf);
      const [ex] = pathAt([[0, -1.15, -1.1], [s.len, 0.45, -1.1]], lf);
      P.push({who: 'youngwoman', p: [cx, 0, -0.2], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.4, sweat: true},
        {who: 'youngman', p: [dx, 0, -0.75], view: 'side', dir: 1, act: 'lari', expr: 'surprised', pace: 1.35, bg: true},
        {who: 'pelanggan', p: [ex, 0, -1.1], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.3, bg: true});
      break; }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 7 + f / 30 / 120, nStoryCars: K.length};
}
