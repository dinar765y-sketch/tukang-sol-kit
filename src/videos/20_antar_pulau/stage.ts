// "Pengantar Ikan ke Pulau yang Tidak Ada di Peta" (fiction): who/what is where per frame.
// Cast: kakek = pengantar ikan tua (rompi, cap, kacamata, jaring+keranjang), man = pedagang,
// woman = penumpang, grandma = nenek penerima, kid = anak pulau, teacher = guru sekolah,
// youngman = remaja kampung. Every shot's action = the narration verb at that second.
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
    case 'muat':
      // HOOK ECU: kakek lifts the full fish basket toward the boat, net in foreground.
      P.push({who: 'kakek', p: [-0.38, 0, -0.28], view: 'side', dir: 1, act: 'angkat', expr: 'proud', gaze: [0.3, 0.8, 0.1]});
      break;
    case 'peta':
      // Points at the empty spot on the pier sea-map.
      P.push({who: 'kakek', p: [-0.62, 0, -0.3], view: 'side', dir: 1, act: 'point', expr: 'proud', gaze: [0.55, 1.3, -0.85]});
      break;
    case 'tanya': {
      // Market folk ask why; kakek refuses passengers.
      const wf = Math.round((T('tanya', 'menolak') - R.tanya) * 30);
      P.push({who: 'man', p: [-0.88, 0, -0.15], view: 'side', dir: 1, act: 'talk', expr: 'surprised', gaze: [0, 1.0, -0.35]},
        {who: 'kakek', p: [0, 0, -0.38], ...seq(lf, [[0, 'think', 'proud'], [wf, 'tolak', 'proud']]), gaze: [-0.88, 1.0, -0.15]},
        {who: 'woman', p: [0.88, 0, -0.15], view: 'side', dir: -1, act: 'point', expr: 'surprised', gaze: [0, 1.0, -0.38]});
      break; }
    case 'pilih':
      // Picks the freshest fish on the scale, pays cash.
      P.push({who: 'kakek', p: [-0.55, 0, -0.3], view: 'side', dir: 1,
          ...seq(lf, [[0, 'angkat', 'happy'], [Math.round(s.len * 0.62), 'serah', 'happy']]), gaze: [0.28, 1.2, -0.55]},
        {who: 'man', p: [0.68, 0, -0.55], bg: true, act: 'present', expr: 'grin', gaze: [-0.55, 1.0, -0.3]});
      break;
    case 'tolak': {
      // Refuses the big ship, pushes his own small boat off.
      const pf = Math.round((T('tolak', 'kapal') - R.tolak) * 30);
      P.push({who: 'kakek', p: [-0.55, 0, -0.25], view: 'side', dir: 1,
          ...seq(lf, [[0, 'tolak', 'proud'], [pf, 'push', 'proud']]), gaze: [1.2, 1.1, -1.6]},
        {who: 'man', p: [0.75, 0, -0.7], act: 'present', expr: 'surprised', gaze: [-0.55, 1.0, -0.25]});
      break; }
    case 'dialog':
      // Aerial travel shot: rowing, speaking the one dialogue line.
      P.push({who: 'kakek', p: [0, 0, -0.55], view: 'side', dir: 1, act: 'aduk', expr: 'proud', talk: true, gaze: [1.4, 1.2, -0.8]});
      break;
    case 'camar':
      // Follows the circling gull.
      P.push({who: 'kakek', p: [-0.35, 0, -0.6], view: 'side', dir: 1, act: 'point', expr: 'happy', gaze: [0.75, 2.0, -1.3]});
      break;
    case 'badai':
      // Hugs the basket against the storm waves.
      P.push({who: 'kakek', p: [-0.18, 0, -0.55], act: 'cross', expr: 'worried', gaze: [0.42, 0.8, 0.1], sweat: true});
      break;
    case 'timba': {
      // Bails water with the bucket, then rows against the house-sized wave.
      const df = Math.round((T('timba', 'mendayung') - R.timba) * 30);
      P.push({who: 'kakek', p: [-0.3, 0, -0.55], view: 'side', dir: 1,
        ...seq(lf, [[0, 'crouch', 'worried'], [Math.round(s.len * 0.3), 'pull', 'worried'], [df, 'aduk', 'proud']]),
        gaze: [0.5, 0.8, 0.1], sweat: true});
      break; }
    case 'karang':
      // Rings the boat bell three times past the reef islet, relieved smile.
      P.push({who: 'kakek', p: [-0.75, 0, -0.7], view: 'side', dir: 1,
        ...seq(lf, [[0, 'ketuk', 'happy'], [Math.round(s.len * 0.72), 'proud', 'happy']]), gaze: [0.45, 1.15, -0.95]});
      break;
    case 'sambut': {
      // Island kids run to welcome him; kakek waves from the boat.
      const [kx] = pathAt([[0, 1.35, 0.1], [s.len, 0.62, 0.1]], lf);
      P.push({who: 'kakek', p: [-1.45, 0, 0.45], act: 'wave', expr: 'happy', gaze: 'cam'},
        {who: 'kid', p: [kx, 0, 0.1], view: 'side', dir: -1, act: 'lari', expr: 'grin', pace: 1.15},
        {who: 'youngman', p: [1.05, 0, -0.25], act: 'cheer', expr: 'grin'});
      break; }
    case 'nah':
      // Pure insert: the old village map crossed out, stamped DIHAPUS DARI PETA.
      break;
    case 'asal': {
      // Walks past the empty houses of his half-abandoned home village.
      const [cx] = pathAt([[0, -1.25, -0.3], [s.len, 0.85, -0.3]], lf);
      P.push({who: 'kakek', p: [cx, 0, -0.3], view: 'side', dir: 1,
        ...seq(lf, [[0, 'walk', 'sad'], [Math.round(s.len * 0.68), 'slump', 'sad']]), pace: 0.85});
      break; }
    case 'bagi':
      // Hands the fish over for free to the last old family.
      P.push({who: 'kakek', p: [-0.72, 0, -0.3], view: 'side', dir: 1, act: 'serah', expr: 'happy', gaze: [0.5, 1.0, -0.3]},
        {who: 'grandma', p: [0.5, 0, -0.3], act: 'present', expr: 'happy', gaze: [-0.72, 1.0, -0.3]},
        {who: 'kid', p: [1.08, 0, -0.05], act: 'cheer', expr: 'grin'});
      break;
    case 'makan':
      // Shared meal in the woven-wall kitchen.
      P.push({who: 'kakek', p: [-0.85, 0, -0.55], act: 'proud', expr: 'happy', gaze: 'cam'},
        {who: 'grandma', p: [0.15, 0, -0.6], act: 'cicip', expr: 'happy', gaze: [0.1, 0.75, -0.1]},
        {who: 'kid', p: [0.82, 0, -0.2], ...seq(lf, [[0, 'cicip', 'surprised'], [Math.round(s.len * 0.55), 'cheer', 'grin']])});
      break;
    case 'sekolah':
      // School kids get the first share.
      P.push({who: 'kakek', p: [-0.78, 0, -0.3], view: 'side', dir: 1, act: 'serah', expr: 'happy', gaze: [0.35, 0.95, -0.2]},
        {who: 'kid', p: [0.52, 0, -0.1], act: 'cheer', expr: 'grin'},
        {who: 'teacher', p: [1.0, 0, -0.5], act: 'present', expr: 'happy', gaze: [-0.78, 1.0, -0.3]});
      break;
    case 'sumur': {
      // Fixes the well (pulls the bucket up), then tends the garden.
      const gf = Math.round((T('sumur', 'kebun') - R.sumur) * 30);
      const [cx] = pathAt([[0, -0.15, -0.35], [gf, -0.15, -0.35], [s.len, 0.55, -0.35]], lf);
      P.push({who: 'kakek', p: [cx, 0, -0.35], view: 'side', dir: lf < gf ? -1 : 1,
        ...seq(lf, [[0, 'pull', 'proud'], [gf, 'tanam', 'happy']]), gaze: lf < gf ? [-0.85, 1.1, -0.75] : [1.35, 0.6, -0.7]});
      break; }
    case 'pamit':
      // Sunset farewell from the island pier.
      P.push({who: 'kakek', p: [-0.95, 0, -0.5], act: 'wave', expr: 'happy', gaze: [0.85, 1.0, -0.3]},
        {who: 'grandma', p: [0.55, 0, -0.3], act: 'wave', expr: 'happy', gaze: [-0.95, 1.0, -0.5]},
        {who: 'kid', p: [1.15, 0, -0.1], act: 'bounce', expr: 'grin'});
      break;
    case 'malam':
      // Rows home under the stars, empty basket, boat lamp glowing.
      P.push({who: 'kakek', p: [0, 0, -0.6], view: 'side', dir: 1, act: 'aduk', expr: 'proud', gaze: [1.5, 1.6, -1.2]});
      break;
    case 'akhir':
      // Outcome at the night home pier: empty basket, points to the horizon.
      P.push({who: 'kakek', p: [-0.15, 0, -0.3], view: 'side', dir: 1,
        ...seq(lf, [[0, 'proud', 'happy'], [Math.round(s.len * 0.55), 'point', 'proud']]), gaze: [1.6, 1.5, -1.4]});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 5.5 + f / 30 / 120, nStoryCars: K.length};
}
