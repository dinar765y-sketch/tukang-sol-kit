// "Koki Warung yang Resepnya Dicuri" (fiction): who / what is where per frame.
// One shared stage redressed per shot (see set.tsx): warung wall near z=-1.95, subjects near origin, camera on +z.
// Cast: baker = koki (apron), shopper2 = pesaing/pencuri resep, shopper/woman/kid/youngman = pelanggan, grandma = ibu koki.
// Anchors: big pot [0.55,0.62,-0.55] (aduk/intip/akhir), counter y=0.78, drawer [0.55,0.55,-0.8] (selinap/salin),
// fake-recipe paper insert [0,1.15,-0.7] (jebakan). Every shot's action = the narration verb at that second.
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
    case 'bawa': {
      // HOOK: thief runs off clutching the recipe paper (set prop tracks his hand), grinning.
      const [cx, cz] = pathAt([[0, -1.35, -0.25], [s.len, 1.15, -0.25]], lf);
      P.push({who: 'shopper2', p: [cx, 0, cz], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.2});
      break; }
    case 'lambai':
      // ...while the cook just smiles and waves from her kitchen, big in frame.
      P.push({who: 'baker', p: [-0.15, 0, -0.35], act: 'wave', expr: 'smirk', gaze: 'cam'});
      break;
    case 'tanya':
      // The question: cook hands the paper over; rival reads it, baffled.
      P.push({who: 'baker', p: [-0.52, 0, -0.3], view: 'side', dir: 1, act: 'serah', expr: 'smirk', gaze: [0.52, 1.0, -0.3]},
        {who: 'shopper2', p: [0.52, 0, -0.3], act: 'baca', expr: 'surprised', gaze: [-0.52, 1.0, -0.3]});
      break;
    case 'antre': {
      // Morning queue bouncing with impatience; cook stirring behind the counter.
      const bob = (_ph: number) => 0; // bounce/cheer acts carry the hop; y offset trips FLOOR gate
      P.push({who: 'woman', p: [-0.95, bob(0), 0.05], act: 'bounce', expr: 'happy'},
        {who: 'kid', p: [-0.4, bob(2), 0.25], act: 'cheer', expr: 'grin'},
        {who: 'youngman', p: [0.3, bob(4), 0.05], act: 'talk', expr: 'happy'},
        {who: 'shopper', p: [0.85, bob(1), 0.2], act: 'present', expr: 'happy'},
        {who: 'baker', p: [0.1, 0, -1.05], act: 'aduk', expr: 'proud', bg: true});
      break; }
    case 'aduk':
      // Close: cook stirs the sambal pot, no notes anywhere; tastes at the end.
      P.push({who: 'baker', p: [-0.32, 0, -0.3], view: 'side', dir: 1,
        ...seq(lf, [[0, 'aduk', 'proud'], [Math.round(s.len * 0.72), 'cicip', 'happy']]),
        gaze: [0.55, 0.75, -0.55]});
      break;
    case 'intip': {
      // Rival spies through the window, then scribbles notes; cook pours spice in the back.
      const wf = Math.round((T('intip', 'mencatat') - R.intip) * 30);
      P.push({who: 'shopper2', p: [-0.65, 0, -0.15], ...seq(lf, [[0, 'dengar', 'worried'], [wf, 'tulis', 'smirk']]),
          gaze: [0.75, 0.85, -0.8]},
        {who: 'baker', p: [0.55, 0, -0.9], view: 'side', dir: -1, act: 'siram', expr: 'proud', gaze: [0.35, 0.7, -0.7]});
      break; }
    case 'kutip': {
      // Quote: rival talks big, then rubs his hands (flex) in his empty warung.
      const gf = Math.round((T('kutip', 'menggosok') - R.kutip) * 30);
      P.push({who: 'shopper2', p: [-0.2, 0, -0.3], talk: lf < gf,
        ...seq(lf, [[0, 'talk', 'smug'], [gf, 'flex', 'grin']]), gaze: 'cam'});
      break; }
    case 'selinap': {
      // Night: creeps in crouched, pulls the drawer open, lifts the red recipe book.
      const bf = Math.round((T('selinap', 'membuka') - R.selinap) * 30);
      const mf = Math.round((T('selinap', 'menemukan') - R.selinap) * 30);
      const [cx] = pathAt([[0, -1.5, -0.35], [bf, -0.05, -0.35], [s.len, -0.05, -0.35]], lf);
      P.push({who: 'shopper2', p: [cx, 0, -0.35], view: 'side', dir: 1,
        ...seq(lf, [[0, 'crouch', 'worried'], [bf, 'pull', 'worried'], [mf, 'angkat', 'grin']]),
        gaze: [0.55, 0.6, -0.7]});
      break; }
    case 'salin': {
      // Copies every page fast, puts the book back, runs home before dawn.
      const kf = Math.round((T('salin', 'mengembalikan') - R.salin) * 30);
      const lf2 = Math.round((T('salin', 'berlari') - R.salin) * 30);
      const [cx] = pathAt([[0, -0.35, -0.3], [lf2, -0.35, -0.3], [s.len, 1.3, -0.3]], lf);
      P.push({who: 'shopper2', p: [cx, 0, -0.3], view: lf >= lf2 ? 'side' : 'front', dir: 1,
        ...seq(lf, [[0, 'tulis', 'smirk'], [kf, 'serah', 'worried'], [lf2, 'lari', 'grin']]), pace: 1.2});
      break; }
    case 'jebakan':
      // Pure insert: the fake recipe fills the frame (salt x10, chili = palm sugar).
      break;
    case 'garam': {
      // Flashback: cook writes the trap recipe, then pours a mountain of salt.
      const gf = Math.round((T('garam', 'garamnya') - R.garam) * 30);
      P.push({who: 'baker', p: [-0.3, 0, -0.35], view: 'side', dir: 1,
        ...seq(lf, [[0, 'tulis', 'smirk'], [gf, 'siram', 'grin']]), gaze: [0.55, 0.7, -0.6]});
      break; }
    case 'asli': {
      // The real recipe lives in her hands: mother hands over a pinch, cook tastes.
      const hf = Math.round((T('asli', 'menghafalnya') - R.asli) * 30);
      P.push({who: 'grandma', p: [-0.6, 0, -0.35], view: 'side', dir: 1, act: 'serah', expr: 'happy', gaze: [0.5, 1.0, -0.35]},
        {who: 'baker', p: [0.5, 0, -0.35], ...seq(lf, [[0, 'tolak', 'proud'], [hf, 'cicip', 'happy']]),
          gaze: [-0.6, 1.0, -0.35]});
      break; }
    case 'spanduk':
      // Rival hawks his grand opening under a huge banner; a kid bounces, curious.
      P.push({who: 'shopper2', p: [-0.25, 0, -0.3], act: 'jaja', expr: 'grin', gaze: 'cam'},
        {who: 'kid', p: [0.65, 0, 0.1], act: 'bounce', expr: 'surprised'});
      break;
    case 'meringis':
      // Customers taste the sweet-salty sambal and recoil; rival shrugs behind.
      P.push({who: 'woman', p: [-0.6, 0, -0.15], ...seq(lf, [[0, 'cicip', 'happy'], [26, 'tolak', 'shock']])},
        {who: 'kid', p: [0.35, 0, 0.1], ...seq(lf, [[0, 'cicip', 'surprised'], [34, 'tolak', 'shock']])},
        {who: 'shopper2', p: [0.85, 0, -0.8], ...seq(lf, [[0, 'present', 'smug'], [40, 'shrug', 'worried']]), bg: true});
      break;
    case 'antre2': {
      // Customers flood back: queue cheering, cook hands over a plate.
      const bob = (_ph: number) => 0;
      P.push({who: 'baker', p: [-1.05, 0, -0.55], view: 'side', dir: 1, act: 'serah', expr: 'happy', gaze: [-0.25, 0.9, 0.1]},
        {who: 'kid', p: [-0.25, bob(1), 0.15], act: 'cheer', expr: 'grin'},
        {who: 'woman', p: [0.6, bob(3), 0.0], act: 'bounce', expr: 'happy'},
        {who: 'youngman', p: [1.0, bob(5), 0.15], act: 'wave', expr: 'happy'});
      break; }
    case 'kosong':
      // Thief lifts his empty pot, then slumps in his deserted warung.
      P.push({who: 'shopper2', p: [-0.15, 0, -0.3],
        ...seq(lf, [[0, 'angkat', 'worried'], [Math.round(s.len * 0.58), 'slump', 'sad']]),
        gaze: [0.55, 0.6, -0.55]});
      break;
    case 'akhir':
      // Outcome: cook stirs proudly, serves the kid; blank paper stays blank.
      P.push({who: 'baker', p: [-0.2, 0, -0.35], view: 'side', dir: 1,
          ...seq(lf, [[0, 'aduk', 'proud'], [Math.round(s.len * 0.62), 'serah', 'happy']]),
          gaze: [0.55, 0.75, -0.55]},
        {who: 'kid', p: [0.72, 0, 0.05], act: 'cheer', expr: 'grin'});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 8 + f / 30 / 120, nStoryCars: K.length};
}
