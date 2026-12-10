// "Tukang Pos yang Mengantar Surat 30 Tahun Terlambat" (fiction): who / what is where per frame.
// One shared stage redressed per shot (see set.tsx): facade/wall near z=-1.9, subjects near origin, camera on +z.
// Cast: staf = tukang pos (green uniform + cap, mail satchel prop), grandma = penerima,
// youngwoman = cucu (and nenek muda in flashback), man = suami (flashback), koordinator = kepala kantor pos.
// Every shot's action IS the narration verb of that second (ketuk/serah/baca/lari/angkat/tulis/sapu...).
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
    case 'ketuk':
      // HOOK: postman big in frame, knocking hard on the door (side view, fist to door panel).
      P.push({who: 'staf', p: [-0.3, 0, -0.55], view: 'side', dir: 1, act: 'ketuk', expr: 'proud', gaze: [0.45, 1.35, -1.1]});
      break;
    case 'amplop':
      // pure insert: yellowed envelope fills frame (TERLAMBAT 30 TAHUN stamp) — no people.
      break;
    case 'tanya':
      // The question: postman shrugs/thinks at the envelope, grandma listens at the door, surprised.
      P.push({who: 'staf', p: [-0.55, 0, -0.35], ...seq(lf, [[0, 'shrug', 'worried'], [Math.round(s.len * 0.5), 'think', 'worried']]), gaze: [0.85, 1.2, -0.7]},
        {who: 'grandma', p: [0.55, 0, -0.6], act: 'dengar', expr: 'surprised', gaze: [-0.85, 1.2, -0.35]});
      break;
    case 'bongkar':
      // Post office storeroom: postman shoves/pulls crates aside, boss points at the back shelf.
      P.push({who: 'staf', p: [-0.55, 0, -0.4], act: 'push', expr: 'tired', sweat: true, gaze: [0.55, 0.8, -1.1]},
        {who: 'koordinator', p: [0.72, 0, -0.8], act: 'point', expr: 'angry', gaze: [0.4, 0.7, -1.2]});
      break;
    case 'karung':
      // He lifts the dusty mail sack out from behind the shelf; boss reacts, amazed.
      P.push({who: 'staf', p: [-0.35, 0, -0.45], ...seq(lf, [[0, 'crouch', 'tired'], [14, 'angkat', 'proud']]), sweat: true, gaze: [0.35, 0.9, -0.9]},
        {who: 'koordinator', p: [0.68, 0, -0.65], ...seq(lf, [[0, 'present', 'surprised'], [Math.round(s.len * 0.6), 'cheer', 'happy']]), gaze: [-0.1, 0.9, -0.6]});
      break;
    case 'baca':
      // Close: postman reads the address on the envelope, then points down the alley (house No. 7).
      P.push({who: 'staf', p: [-0.3, 0, -0.4], ...seq(lf, [[0, 'baca', 'neutral'], [Math.round(s.len * 0.62), 'point', 'proud']]), gaze: [0.9, 1.1, -0.9]});
      break;
    case 'lari': {
      // He runs the narrow alley with the letter; neighbours react (wave / point) as he passes.
      const [cx, cz] = pathAt([[0, -1.85, -0.55], [s.len, 1.55, -0.35]], lf);
      P.push({who: 'staf', p: [cx, 0, cz], act: 'lari', expr: 'proud', pace: 1.6, sweat: true},
        {who: 'man', p: [1.15, 0, -1.3], act: 'point', expr: 'surprised', bg: true});
      break; }
    case 'pintu':
      // Knocks three times at the old house; the granddaughter opens, confused (shrug).
      P.push({who: 'staf', p: [-0.62, 0, -0.45], view: 'side', dir: 1, ...seq(lf, [[0, 'ketuk', 'proud'], [Math.round(s.len * 0.55), 'serah', 'happy']]), gaze: [0.35, 1.3, -1.0]},
        {who: 'youngwoman', p: [0.62, 0, -0.75], ...seq(lf, [[0, 'dengar', 'surprised'], [Math.round(s.len * 0.5), 'shrug', 'worried']]), gaze: [-0.95, 1.2, -0.45]});
      break;
    case 'keluar': {
      // Grandma shuffles out holding the door frame; granddaughter steadies her, postman waits.
      const [gx, gz] = pathAt([[0, 0.55, -1.0], [s.len, 0.4, -0.6]], lf);
      P.push({who: 'grandma', p: [gx, 0, gz], act: 'tiredWalk', expr: 'tired', pace: 0.7, gaze: [-0.8, 1.15, -0.4]},
        {who: 'staf', p: [-0.65, 0, -0.4], act: 'dengar', expr: 'neutral', gaze: [0.7, 1.05, -0.7]});
      break; }
    case 'serah':
      // The hand-over: postman extends the yellow envelope, grandma reaches for it, granddaughter points.
      P.push({who: 'staf', p: [-0.58, 0, -0.4], act: 'serah', expr: 'happy', gaze: [0.75, 1.05, -0.65]},
        {who: 'grandma', p: [0.52, 0, -0.55], ...seq(lf, [[0, 'present', 'surprised'], [Math.round(s.len * 0.55), 'dengar', 'surprised']]), gaze: [-0.85, 1.15, -0.4]});
      break;
    case 'bisik': {
      // Dialogue: grandma whispers "Ini tulisan suamiku," clutching the letter to her chest.
      const qf = Math.round((T('bisik', 'ini') - R.bisik) * 30);
      P.push({who: 'grandma', p: [0.15, 0, -0.55], talk: lf >= qf && lf < qf + 42,
        ...seq(lf, [[0, 'present', 'surprised'], [qf, 'talk', 'sad'], [qf + 46, 'dengar', 'sad']]), gaze: [-0.95, 1.2, -0.45]},
        {who: 'staf', p: [-0.75, 0, -0.45], act: 'dengar', expr: 'sad', gaze: [0.25, 1.1, -0.55]});
      break; }
    case 'tunggu': {
      // Flashback sunset: husband walks away with his bag (bg), young wife waits on the porch, watching.
      const [mx, mz] = pathAt([[0, 0.2, -1.5], [s.len, 1.7, -1.7]], lf);
      P.push({who: 'youngwoman', p: [-0.6, 0, -0.75], sit: true, ...seq(lf, [[0, 'lookSide', 'sad'], [Math.round(s.len * 0.45), 'wave', 'sad'], [Math.round(s.len * 0.75), 'slump', 'sad']]), gaze: [1.6, 1.1, -1.6]},
        {who: 'man', p: [mx, 0, mz], act: 'tiredWalk', expr: 'sad', pace: 0.9, bg: true});
      break; }
    case 'tulis':
      // Nah, the answer: husband writes the letter at a desk, big; then seals/presents it.
      P.push({who: 'man', p: [-0.35, 0, -0.55], sit: true, ...seq(lf, [[0, 'tulis', 'sad'], [Math.round(s.len * 0.68), 'present', 'proud']]), gaze: [0.35, 0.85, -0.7]});
      break;
    case 'jatuh':
      // The mail sack falls off the post cart; postman points, then runs after it.
      P.push({who: 'staf', p: [-0.55, 0, -0.45], ...seq(lf, [[0, 'point', 'shock'], [Math.round(s.len * 0.45), 'lari', 'worried']]), sweat: true, gaze: [0.9, 0.6, -1.0]},
        {who: 'koordinator', p: [1.25, 0, -1.15], act: 'present', expr: 'shock', bg: true});
      break;
    case 'debu':
      // Buried in storeroom dust for decades: postman sweeps the dust off the sack, boss presents it.
      P.push({who: 'staf', p: [-0.6, 0, -0.45], act: 'sapu', expr: 'tired', sweat: true, gaze: [0.45, 0.55, -0.9]},
        {who: 'koordinator', p: [0.72, 0, -0.75], act: 'present', expr: 'surprised', gaze: [0.3, 0.6, -0.9]});
      break;
    case 'baca2':
      // On the porch she reads it to the end; granddaughter listens beside her.
      P.push({who: 'grandma', p: [-0.45, 0, -0.7], sit: true, act: 'baca', expr: 'sad', gaze: [0.15, 0.95, -0.75]},
        {who: 'youngwoman', p: [0.65, 0, -0.75], sit: true, act: 'dengar', expr: 'worried', gaze: [-0.45, 1.1, -0.7]});
      break;
    case 'lega':
      // Tears, then relieved laughter: grandma cheers/bounces, granddaughter cheers, postman waves.
      P.push({who: 'grandma', p: [-0.45, 0, -0.55], ...seq(lf, [[0, 'dengar', 'sad'], [Math.round(s.len * 0.4), 'cheer', 'happy'], [Math.round(s.len * 0.72), 'bounce', 'happy']]), gaze: [0.75, 1.15, -0.6]},
        {who: 'youngwoman', p: [0.6, 0, -0.6], ...seq(lf, [[0, 'present', 'surprised'], [Math.round(s.len * 0.45), 'cheer', 'happy']]), gaze: [-0.55, 1.1, -0.55]},
        {who: 'staf', p: [-1.15, 0, -0.85], act: 'wave', expr: 'happy', bg: true});
      break;
    case 'bingkai': {
      // Outcome: framed letter beside husband's photo; grandma proud, granddaughter points, postman leaves waving.
      const [px, pz] = pathAt([[0, -1.1, -0.7], [s.len, -1.75, 0.15]], lf);
      P.push({who: 'grandma', p: [0.45, 0, -0.65], act: 'proud', expr: 'happy', gaze: [-0.15, 1.85, -1.7]},
        {who: 'youngwoman', p: [0.95, 0, -0.8], act: 'point', expr: 'happy', gaze: [-0.15, 1.85, -1.7]},
        {who: 'staf', p: [px, 0, pz], ...seq(lf, [[0, 'wave', 'happy'], [Math.round(s.len * 0.5), 'walk', 'happy']])});
      break; }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 8 + f / 30 / 120, nStoryCars: K.length};
}
