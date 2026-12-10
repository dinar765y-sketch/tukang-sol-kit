// "Paket Terakhir ke Alamat yang Tidak Ada di Peta" (fiction): who / what is where per frame.
// One shared stage redressed per shot (see set.tsx) into 15 physically different places:
// warehouse -> city road -> alley -> market -> river bridge -> hill -> warung out/in ->
// rice field -> guard post -> schoolyard -> old house -> porch -> inside -> sunset road.
// Cast: youngwoman = kurir (lime helmet + lime delivery box props in set), teacher = guru,
// woman = pemilik warung, oldman = petani, kakek = penjaga pos, shopper/shopper2/kid = warga.
// Every shot's action = the narration verb at that second; package prop tracks her hands.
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
    case 'gudang': {
      // HOOK: courier lifts the last big parcel off the conveyor, carries it toward camera-right.
      const [cx, cz] = pathAt([[0, -0.85, -0.3], [Math.round(s.len * 0.35), -0.85, -0.3], [s.len, 0.75, -0.1]], lf);
      P.push({who: 'youngwoman', p: [cx, 0, cz], view: lf < s.len * 0.35 ? 'side' : 'front', dir: 1,
        ...seq(lf, [[0, 'angkat', 'proud'], [Math.round(s.len * 0.35), 'walk', 'proud']]), pace: 1.1});
      break; }
    case 'label':
      // Pure insert: the handwritten address label fills the frame.
      break;
    case 'jalan':
      // Question: courier reads her phone map, baffled; points at the empty screen.
      P.push({who: 'youngwoman', p: [-0.25, 0, -0.3],
        ...seq(lf, [[0, 'baca', 'worried'], [Math.round(s.len * 0.55), 'point', 'surprised']]),
        gaze: [0.1, 0.95, -0.1]});
      break;
    case 'gang': {
      // Narrow alley: courier walks in hugging the parcel, resident points the way.
      const [cx] = pathAt([[0, -1.25, -0.25], [s.len, -0.15, -0.25]], lf);
      P.push({who: 'youngwoman', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'walk', expr: 'worried', pace: 1.1},
        {who: 'shopper', p: [0.75, 0, -0.45], act: 'point', expr: 'happy', gaze: [-0.4, 1.0, -0.25]});
      break; }
    case 'pasar': {
      // Crowded market: courier hurries through hugging the parcel, vendor hawks.
      const [cx] = pathAt([[0, -1.3, -0.1], [s.len, 0.9, -0.1]], lf);
      P.push({who: 'youngwoman', p: [cx, 0, -0.1], view: 'side', dir: 1, act: 'lari', expr: 'worried', pace: 0.85},
        {who: 'shopper2', p: [0.15, 0, -1.0], act: 'jaja', expr: 'grin', gaze: 'cam', bg: true},
        {who: 'kid', p: [0.95, 0, -0.85], act: 'bounce', expr: 'happy', bg: true});
      break; }
    case 'jembatan': {
      // Runs across the river bridge, parcel in arms.
      const [cx] = pathAt([[0, -1.5, -0.3], [s.len, 1.35, -0.3]], lf);
      P.push({who: 'youngwoman', p: [cx, 0, -0.3], view: 'side', dir: 1, act: 'lari', expr: 'proud', pace: 1.25});
      break; }
    case 'tanjakan': {
      // Pushes her motorbike up the steep hill, sweating.
      const [cx] = pathAt([[0, -0.95, -0.25], [s.len, 0.35, -0.25]], lf);
      P.push({who: 'youngwoman', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'push', expr: 'tired', sweat: true, pace: 0.8});
      break; }
    case 'warung':
      // Arrives at the roadside warung, asks while holding the parcel out.
      P.push({who: 'youngwoman', p: [-0.55, 0, -0.2], view: 'side', dir: 1,
        ...seq(lf, [[0, 'walk', 'worried'], [Math.round(s.len * 0.4), 'serah', 'worried']]),
        gaze: [0.6, 1.0, -0.5]},
        {who: 'woman', p: [0.6, 0, -0.55], act: 'dengar', expr: 'surprised', gaze: [-0.55, 1.0, -0.2]});
      break;
    case 'warungdalam':
      // Quote ECU: warung owner tells her the street drowned, points at the reservoir window.
      P.push({who: 'woman', p: [-0.15, 0, -0.3], talk: lf < s.len * 0.75,
        ...seq(lf, [[0, 'talk', 'worried'], [Math.round(s.len * 0.62), 'point', 'worried']]),
        gaze: 'cam'});
      break;
    case 'sawah': {
      // Farmer in the terraced field points the same way; courier walks the bund.
      const [cx] = pathAt([[0, -1.15, 0.05], [s.len, 0.15, 0.05]], lf);
      P.push({who: 'youngwoman', p: [cx, 0, 0.05], view: 'side', dir: 1, act: 'walk', expr: 'happy', pace: 1.05},
        {who: 'oldman', p: [0.8, 0, -0.6], act: 'point', expr: 'happy', gaze: [-0.6, 1.0, 0.05]});
      break; }
    case 'posronda':
      // Knocks the kentongan; the guard listens, then nods and presents the way.
      P.push({who: 'youngwoman', p: [-0.6, 0, -0.2], view: 'side', dir: 1, act: 'ketuk', expr: 'worried', gaze: [0.05, 1.15, -0.45]},
        {who: 'kakek', p: [0.72, 0, -0.5],
          ...seq(lf, [[0, 'dengar', 'surprised'], [Math.round(s.len * 0.55), 'present', 'happy']]),
          gaze: [-0.6, 1.0, -0.2]});
      break;
    case 'sekolah':
      // Schoolyard: courier stops, listens to the bell; kids cheer and run.
      P.push({who: 'youngwoman', p: [-0.45, 0, -0.15],
        ...seq(lf, [[0, 'walk', 'surprised'], [Math.round(s.len * 0.35), 'dengar', 'surprised']]),
        gaze: [0.75, 1.7, -0.9]},
        {who: 'kid', p: [0.55, 0, -0.35], act: 'cheer', expr: 'grin'},
        {who: 'paperboy', p: [0.92, 0, -0.85], act: 'bounce', expr: 'happy', bg: true});
      break;
    case 'rumahtua': {
      // Nah: she walks through the gate of the old house under the big tree; teacher waves.
      const [cx] = pathAt([[0, -1.2, 0.0], [s.len, -0.1, -0.15]], lf);
      P.push({who: 'youngwoman', p: [cx, 0, -0.05], view: 'side', dir: 1, act: 'walk', expr: 'surprised', pace: 1.0},
        {who: 'teacher', p: [0.8, 0, -0.75], act: 'wave', expr: 'happy', gaze: [-0.5, 1.0, 0]});
      break; }
    case 'terasketuk':
      // Porch: knocks on the door, teacher opens it surprised.
      P.push({who: 'youngwoman', p: [-0.55, 0, -0.15], view: 'side', dir: 1, act: 'ketuk', expr: 'worried', gaze: [0.35, 1.2, -0.6]},
        {who: 'teacher', p: [0.55, 0, -0.6],
          ...seq(lf, [[0, 'idle', 'neutral'], [Math.round(s.len * 0.45), 'present', 'surprised']]),
          gaze: [-0.55, 1.0, -0.15]});
      break;
    case 'terasbuka':
      // Hands the parcel over; teacher lifts/opens it with trembling hands.
      P.push({who: 'youngwoman', p: [-0.6, 0, -0.2], view: 'side', dir: 1, act: 'serah', expr: 'happy', gaze: [0.55, 1.0, -0.35]},
        {who: 'teacher', p: [0.55, 0, -0.35],
          ...seq(lf, [[0, 'present', 'surprised'], [Math.round(s.len * 0.45), 'angkat', 'surprised']]),
          gaze: [-0.1, 0.85, -0.2]});
      break;
    case 'foto':
      // Pure insert: the old-village photo fills the frame.
      break;
    case 'fotoguru':
      // Porch close (state changed: parcel open): teacher reads the photo/letter.
      P.push({who: 'teacher', p: [-0.3, 0, -0.3], act: 'baca', expr: 'surprised', gaze: [0.15, 0.9, -0.05]},
        {who: 'youngwoman', p: [0.72, 0, -0.45], act: 'present', expr: 'happy', gaze: [-0.3, 1.0, -0.3]});
      break;
    case 'dalamrumah':
      // Inside: teacher reads the letter slowly, then throws her arms wide (the hug beat).
      P.push({who: 'teacher', p: [-0.55, 0, -0.3], view: 'side', dir: 1,
          ...seq(lf, [[0, 'baca', 'sad'], [Math.round(s.len * 0.58), 'cheer', 'happy']]),
          gaze: [0.6, 1.0, -0.3]},
        {who: 'youngwoman', p: [0.6, 0, -0.3],
          ...seq(lf, [[0, 'present', 'happy'], [Math.round(s.len * 0.58), 'cheer', 'grin']]),
          gaze: [-0.55, 1.0, -0.3]});
      break;
    case 'pulang': {
      // Outcome: sunset road home, waving; she will come back every week.
      const [cx] = pathAt([[0, -0.9, -0.2], [Math.round(s.len * 0.55), 0.15, -0.2], [s.len, 0.15, -0.2]], lf);
      P.push({who: 'youngwoman', p: [cx, 0, -0.2], view: lf < s.len * 0.55 ? 'side' : 'front', dir: 1,
        ...seq(lf, [[0, 'walk', 'proud'], [Math.round(s.len * 0.55), 'wave', 'grin']]), pace: 1.05});
      break; }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 8 + f / 30 / 120, nStoryCars: K.length};
}
