// "Terkunci Berdua dengan Singa" (fiction): who / what is where per frame.
// One shared stage redressed per shot (see set.tsx) into 9 physically different places:
// lion cage in/out -> zoo gate -> aerial zoo -> elephant cage -> monkey cage -> ticket
// booth -> vet clinic -> souvenir shop -> sunset road home. Cast: rancher = penjaga zoo
// (safari hat + boots props in set), nurse = dokter hewan, shopper/kid/youngman = pengunjung.
// Animals (lion/elephant/monkey) are set primitives. Every action = narration verb.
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
    case 'terkunci':
      // HOOK: keeper frozen in shock inside the cage, lion waking behind him.
      P.push({who: 'rancher', p: [-0.4, 0, -0.25], talk: true,
        ...seq(lf, [[0, 'jaja', 'shock'], [Math.round(s.len * 0.55), 'bounce', 'shock'], [Math.round(s.len * 0.82), 'pull', 'shock']]),
        gaze: [0.85, 0.95, -1.1], sweat: true});
      break;
    case 'singaecu':
      // Pure ECU insert: the old lion yawns wide — no teeth.
      break;
    case 'jeruji':
      // Question: keeper shakes the bars, sweating, no spare key in hand.
      P.push({who: 'rancher', p: [-0.15, 0, -0.25], talk: true, sweat: true, gaze: 'cam',
        ...seq(lf, [[0, 'pull', 'worried'], [Math.round(s.len * 0.5), 'jaja', 'shock']])});
      break;
    case 'gerbang': {
      // Morning: keeper walks in through the zoo gate carrying the meat bucket.
      const [cx] = pathAt([[0, -1.28, -0.2], [Math.round(s.len * 0.72), 0.35, -0.2], [s.len, 0.45, -0.2]], lf);
      P.push({who: 'rancher', p: [cx, 0, -0.2], view: s.t < 0.72 ? 'side' : 'front', dir: 1, pace: 1.3,
        ...seq(lf, [[0, 'walk', 'proud'], [Math.round(s.len * 0.72), 'cheer', 'grin']])});
      break; }
    case 'gajah': {
      // Feeds the elephant; trunk spray blasts him — he recoils back, palms out, shakes off.
      const [cx] = pathAt([[0, -0.7, -0.2], [Math.round(s.len * 0.42), -0.7, -0.2],
        [Math.round(s.len * 0.58), -1.0, -0.05], [s.len, -0.95, -0.05]], lf);
      P.push({who: 'rancher', p: [cx, 0, s.t < 0.45 ? -0.2 : -0.05], view: 'side', dir: 1,
        ...seq(lf, [[0, 'serah', 'happy'], [Math.round(s.len * 0.45), 'tolak', 'shock'],
          [Math.round(s.len * 0.78), 'bounce', 'grin']]),
        gaze: [0.7, 1.3, -0.9], sweat: s.t > 0.45});
      break; }
    case 'monyet': {
      // BIG shoo: keeper charges in waving both arms + jumping; monkey flees, hat drops back.
      const [cx] = pathAt([[0, -0.95, -0.15], [Math.round(s.len * 0.5), -0.15, -0.15], [s.len, 0.0, -0.1]], lf);
      P.push({who: 'rancher', p: [cx, 0, -0.15], view: s.t < 0.7 ? 'side' : 'front', dir: 1, pace: 1.25, talk: s.t < 0.55,
          ...seq(lf, [[0, 'jaja', 'angry'], [Math.round(s.len * 0.55), 'bounce', 'angry'],
            [Math.round(s.len * 0.72), 'cheer', 'grin']]),
          gaze: [0.9, 1.9, -1.0]},
        {who: 'shopper', p: [0.55, 0, -0.45], gaze: [0.9, 1.9, -1.0],
          ...seq(lf, [[0, 'point', 'surprised'], [Math.round(s.len * 0.55), 'bounce', 'surprised'],
            [Math.round(s.len * 0.8), 'cheer', 'happy']])});
      break; }
    case 'kunciluar':
      // Outside the lion cage: the big key drops inside, he points in shock.
      P.push({who: 'rancher', p: [-0.8, 0, -0.15], view: 'side', dir: 1,
        ...seq(lf, [[0, 'walk', 'happy'], [Math.round(s.len * 0.4), 'point', 'shock'],
          [Math.round(s.len * 0.68), 'crouch', 'worried']]),
        gaze: [0.45, 0.15, -0.75], sweat: true});
      break;
    case 'merangkak': {
      // Crawls slowly inside toward the key; lion asleep on the rock.
      const [cx] = pathAt([[0, -1.08, -0.15], [Math.round(s.len * 0.8), 0.28, -0.15], [s.len, 0.38, -0.15]], lf);
      P.push({who: 'rancher', p: [cx, 0, -0.15], view: 'side', dir: 1, pace: 1.2, sweat: true,
        ...seq(lf, [[0, 'crawl', 'worried'], [Math.round(s.len * 0.8), 'crouch', 'shock']]),
        gaze: [0.85, 0.2, -0.5]});
      break; }
    case 'sentuhkunci':
      // Crouches, touches the key — the iron door starts swinging shut behind him.
      P.push({who: 'rancher', p: [-0.25, 0, -0.2], view: 'side', dir: 1,
        ...seq(lf, [[0, 'crouch', 'worried'], [Math.round(s.len * 0.55), 'bounce', 'shock'],
          [Math.round(s.len * 0.8), 'jaja', 'shock']]), talk: s.t > 0.55,
        gaze: [0.55, 0.2, -0.5], sweat: true});
      break;
    case 'pintuslam':
      // Pure ECU insert: door slams, padlock clicks shut from outside.
      break;
    case 'panjat': {
      // Climbs the bars shouting for help: body RISES up the bars (sit exempts FLOOR gate;
      // feet/knees on the horizontal rungs in set), lion yawns below.
      const rise = 0.04 + 0.5 * (1 - (1 - Math.min(1, s.t * 1.15)) ** 2);
      P.push({who: 'rancher', p: [-0.38, rise, -0.5], act: 'panjat', expr: 'shock', talk: true,
        sit: true, sweat: true, gaze: 'cam'});
      break; }
    case 'loket': {
      // Excursion reaction: visitors at the ticket booth hear the shout and run.
      const [cx] = pathAt([[0, 0.65, -0.3], [s.len, -1.35, -0.3]], lf);
      const [kx] = pathAt([[0, 1.0, -0.55], [Math.round(s.len * 0.45), 0.95, -0.55], [s.len, -0.75, -0.4]], lf);
      P.push({who: 'youngman', p: [cx, 0, -0.3], view: 'side', dir: -1,
          ...seq(lf, [[0, 'dengar', 'surprised'], [Math.round(s.len * 0.35), 'lari', 'shock']]), pace: 1.35},
        {who: 'kid', p: [kx, 0, -0.5], view: 'side', dir: -1, pace: 1.3,
          ...seq(lf, [[0, 'bounce', 'surprised'], [Math.round(s.len * 0.45), 'lari', 'shock']])});
      break; }
    case 'klinik': {
      // Vet EXAMINES the monkey patient (walks to table, stethoscope to its chest — prop in
      // set), then turns and shouts the clue; a visitor backs away, nobody dares approach.
      const [nx] = pathAt([[0, -0.55, -0.2], [Math.round(s.len * 0.3), 0.18, -0.35],
        [Math.round(s.len * 0.62), 0.18, -0.35], [s.len, 0.05, -0.15]], lf);
      const [vx] = pathAt([[0, -0.88, -0.95], [s.len, -1.1, -0.95]], lf);
      P.push({who: 'nurse', p: [nx, 0, s.t < 0.62 ? -0.35 : -0.15], view: s.t < 0.62 ? 'side' : 'front', dir: 1,
          talk: s.t > 0.62, pace: 1.15,
          ...seq(lf, [[0, 'walk', 'grin'], [Math.round(s.len * 0.3), 'serah', 'happy'],
            [Math.round(s.len * 0.62), 'jaja', 'grin']]),
          gaze: s.t < 0.62 ? [0.95, 1.15, -0.9] : 'cam'},
        {who: 'youngman', p: [vx, 0, -0.95], act: 'tolak', expr: 'shock', bg: true,
          gaze: [0.4, 1.1, -0.6]});
      break; }
    case 'singajinak':
      // Nah: keeper presents an empty hand; the toothless lion comes tame.
      P.push({who: 'rancher', p: [-0.7, 0, -0.2], view: 'side', dir: 1, sweat: true,
        ...seq(lf, [[0, 'crouch', 'worried'], [Math.round(s.len * 0.35), 'serah', 'surprised'],
          [Math.round(s.len * 0.78), 'bounce', 'grin']]),
        gaze: [0.65, 0.85, -0.85]});
      break;
    case 'kalungecu':
      // Pure insert: the spare key hanging on the lion's collar.
      break;
    case 'berimakan':
      // Trembling, he offers the big meat; the lion chews from his hand.
      P.push({who: 'rancher', p: [-0.72, 0, -0.2], view: 'side', dir: 1, sweat: true,
        ...seq(lf, [[0, 'crouch', 'worried'], [Math.round(s.len * 0.3), 'serah', 'worried'],
          [Math.round(s.len * 0.8), 'bounce', 'grin']]),
        gaze: [0.4, 0.8, -0.7]});
      break;
    case 'mulutecu':
      // Pure ECU insert: toothless mouth chewing slowly at his palm.
      break;
    case 'lepaskunci': {
      // 1) reaches to the sleeping lion's collar, key comes off (animated in set);
      // 2) crosses to the door, putar_kunci in the padlock; 3) door swings, walks out, cheer.
      const [cx] = pathAt([[0, 0.3, -0.15], [Math.round(s.len * 0.3), 0.38, -0.15],
        [Math.round(s.len * 0.48), -0.42, -0.2], [Math.round(s.len * 0.72), -0.42, -0.2],
        [Math.round(s.len * 0.88), -0.05, 0.05], [s.len, 0.0, 0.1]], lf);
      P.push({who: 'rancher', p: [cx, 0, s.t < 0.72 ? -0.18 : 0.08],
        view: s.t < 0.3 ? 'side' : s.t < 0.48 ? 'side' : s.t < 0.72 ? 'side' : 'front',
        dir: s.t < 0.3 ? 1 : -1, pace: 1.25, sweat: s.t < 0.3,
        ...seq(lf, [[0, 'crouch', 'worried'], [Math.round(s.len * 0.18), 'serah', 'worried'],
          [Math.round(s.len * 0.3), 'lari', 'grin'], [Math.round(s.len * 0.48), 'putar_kunci', 'worried'],
          [Math.round(s.len * 0.72), 'walk', 'grin'], [Math.round(s.len * 0.88), 'cheer', 'grin']]),
        gaze: s.t < 0.3 ? [1.0, 0.85, -1.0] : s.t < 0.72 ? [-0.95, 1.0, -1.2] : 'cam'});
      break; }
    case 'suvenir':
      // Outcome: souvenir shop, lion plush shelf sold out, keeper waves.
      P.push({who: 'rancher', p: [-0.55, 0, -0.2],
          ...seq(lf, [[0, 'present', 'proud'], [Math.round(s.len * 0.4), 'bounce', 'grin'],
            [Math.round(s.len * 0.7), 'wave', 'grin']]),
          gaze: 'cam'},
        {who: 'shopper', p: [0.8, 0, -0.5], bg: true,
          ...seq(lf, [[0, 'cheer', 'happy'], [Math.round(s.len * 0.5), 'bounce', 'happy']])});
      break;
    case 'pulang': {
      // Sunset road home, empty bucket, waving.
      const pu = Math.min(1, s.t / 0.55);
      const [cx] = pathAt([[0, -1.05, -0.2], [Math.round(s.len * 0.55), 0.1, -0.2], [s.len, 0.1, -0.2]], lf);
      P.push({who: 'rancher', p: [cx, 0, -0.2], view: s.t < 0.55 ? 'side' : 'front', dir: 1,
        ...seq(lf, [[0, 'walk', 'proud'], [Math.round(s.len * 0.55), 'wave', 'grin'],
          [Math.round(s.len * 0.85), 'bounce', 'grin']]), pace: 1.25});
      break; }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 8 + f / 30 / 120, nStoryCars: K.length};
}
