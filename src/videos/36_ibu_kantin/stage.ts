// "Ibu Kantin dan Kembalian Permen" (fiction, comedy): who / what is where per frame.
// One shared stage redressed per shot (see set.tsx) into 8 physically different places:
// canteen counter -> school yard -> corridor -> classroom -> gate -> canteen kitchen
// -> market -> market street. Cast: baker = ibu kantin (pink polkadot dress + apron),
// kid/paperboy = two school kids, teacher, shopper = market seller, youngwoman/woman.
// Every shot's action = narration verb, full-body + big prop, cyclic acts pass shot-local lf
// so rig cycles stay in sync with set.tsx props.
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
    case 'hooktuang':
      // HOOK: ibu pours a candy avalanche from the giant jar into the kid's hands.
      P.push({who: 'baker', p: [-0.45, 0, -0.25], view: 'side', dir: 1, act: 'siram', lf, expr: 'grin', gaze: [0.2, 1.2, 0]},
        {who: 'kid', p: [0.48, 0, -0.2], act: 'bounce', lf, expr: 'surprised', seed: 0.2},
        {who: 'paperboy', p: [0.82, 0, -0.9], act: 'cheer', lf, expr: 'grin', bg: true, seed: 0.6});
      break;
    case 'pulangpermen': {
      // Kids sprint home with overflowing candy bags, ibu waving big at the door.
      const [cx] = pathAt([[0, -1.25, -0.2], [s.len, 0.25, -0.2]], lf);
      const [px] = pathAt([[0, -1.7, -0.85], [s.len, -0.35, -0.85]], lf);
      P.push({who: 'kid', p: [cx, 0, -0.2], view: 'side', dir: 1, act: 'lari', lf, expr: 'grin', pace: 1.3},
        {who: 'paperboy', p: [px, 0, -0.85], view: 'side', dir: 1, act: 'lari', lf, expr: 'grin', pace: 1.25, bg: true},
        {who: 'baker', p: [0.92, 0, -1.0], act: 'wave', lf, expr: 'grin', bg: true});
      break; }
    case 'lacipenuh':
      // Pure ECU insert: cash drawer slides open, money jumping out (set prop).
      break;
    case 'antrepanjang': {
      // The queue bounces in a wave; one more kid sprints in to join.
      const [cx] = pathAt([[0, -1.35, -0.25], [Math.round(s.len * 0.7), -0.58, -0.25], [s.len, -0.58, -0.25]], lf);
      P.push({who: 'kid', p: [cx, 0, -0.25], view: 'side', dir: 1,
          ...seq(lf, [[0, 'lari', 'grin'], [Math.round(s.len * 0.7), 'bounce', 'grin']]), pace: 1.3},
        {who: 'paperboy', p: [-0.2, 0, -0.38], act: 'bounce', lf, expr: 'grin', seed: 0.45, bg: true},
        {who: 'youngwoman', p: [0.16, 0, -0.62], act: 'bounce', lf, expr: 'happy', seed: 0.8, bg: true},
        {who: 'baker', p: [0.62, 0, -0.3], act: 'jaja', lf, expr: 'proud', gaze: 'cam'});
      break; }
    case 'bayarharga':
      // Pure ECU insert: GORENGAN 3RB board + giant 5RB bill waving (set prop).
      break;
    case 'duapermen':
      // Ibu hands over two giant candies, then cheers; kid bounces catching them.
      P.push({who: 'baker', p: [-0.45, 0, -0.25], view: 'side', dir: 1,
          ...seq(lf, [[0, 'serah', 'grin'], [Math.round(s.len * 0.55), 'cheer', 'grin']])},
        {who: 'kid', p: [0.42, 0, -0.2], act: 'bounce', lf, expr: 'grin', seed: 0.3});
      break;
    case 'kotakpensil':
      // In class the kid pours candies into a giant pencil box; teacher points, shocked.
      P.push({who: 'kid', p: [-0.45, 0, -0.25], view: 'side', dir: 1, act: 'siram', lf, expr: 'grin', gaze: [0.3, 0.6, -0.4]},
        {who: 'paperboy', p: [0.66, 0, -0.72], act: 'cheer', lf, expr: 'grin', seed: 0.5},
        {who: 'teacher', p: [-0.85, 0, -1.0], act: 'point', lf, expr: 'angry', bg: true, gaze: [-0.45, 0.8, -0.25]});
      break;
    case 'menararoboh':
      // The candy tower collapses over the books; kid crouches grabbing, friend bounces laughing.
      P.push({who: 'kid', p: [-0.42, 0, -0.25], act: 'crouch', lf, expr: 'surprised'},
        {who: 'paperboy', p: [0.58, 0, -0.6], act: 'bounce', lf, expr: 'grin', seed: 0.7});
      break;
    case 'hitungtimbang':
      // Counting candies on the big scale, needle swinging; friend bounces per count.
      P.push({who: 'kid', p: [-0.62, 0, -0.25], view: 'side', dir: 1,
          ...seq(lf, [[0, 'tulis', 'proud'], [Math.round(s.len * 0.55), 'point', 'grin']]), gaze: [0.35, 0.9, -0.45]},
        {who: 'paperboy', p: [0.78, 0, -0.7], act: 'bounce', lf, expr: 'grin', seed: 0.15, bg: true},
        {who: 'teacher', p: [-0.82, 0, -0.95], act: 'cheer', lf, expr: 'happy', bg: true, seed: 0.4});
      break;
    case 'tukargerbang': {
      // Trading candies hand-to-hand at the gate like real money; a girl sprints past.
      const [cx] = pathAt([[0, -1.6, -0.95], [s.len, 1.15, -0.95]], lf);
      P.push({who: 'kid', p: [-0.42, 0, -0.25], view: 'side', dir: 1, act: 'serah', lf, expr: 'proud'},
        {who: 'paperboy', p: [0.42, 0, -0.3], view: 'side', dir: -1, act: 'serah', lf, expr: 'grin'},
        {who: 'youngwoman', p: [cx, 0, -0.95], view: 'side', dir: 1, act: 'lari', lf, expr: 'happy', pace: 1.25, bg: true});
      break; }
    case 'gorengangkat':
      // Frying a mountain of snacks in the big wok, then heaving the giant candy jar.
      P.push({who: 'baker', p: [-0.55, 0, -0.25], view: 'side', dir: 1, sweat: true,
        ...seq(lf, [[0, 'aduk', 'proud'], [Math.round(s.len * 0.5), 'angkat', 'grin']]),
        gaze: [0.4, 0.7, -0.4]});
      break;
    case 'laribukakantin': {
      // Sprinting to open the canteen, giant jar on her shoulder, kids chasing behind.
      const [cx] = pathAt([[0, -1.3, -0.25], [s.len, 0.3, -0.25]], lf);
      const [kx] = pathAt([[0, -1.75, -0.85], [s.len, -0.45, -0.85]], lf);
      P.push({who: 'baker', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'lari', lf, expr: 'grin', pace: 1.3, sweat: true},
        {who: 'kid', p: [kx, 0, -0.85], view: 'side', dir: 1, act: 'lari', lf, expr: 'grin', pace: 1.3, bg: true},
        {who: 'paperboy', p: [0.95, 0, -1.0], act: 'bounce', lf, expr: 'grin', bg: true, seed: 0.55});
      break; }
    case 'pasarkarung':
      // Heaving a whole sack of candies off the market stall; seller cheering.
      P.push({who: 'baker', p: [-0.5, 0, -0.25], view: 'side', dir: 1, act: 'angkat', lf, expr: 'proud', sweat: true},
        {who: 'shopper', p: [0.72, 0, -0.7], act: 'cheer', lf, expr: 'happy', bg: true, seed: 0.35});
      break;
    case 'pikuljalan': {
      // Racing home with the sack on her back, traffic crossing the other way.
      const [cx] = pathAt([[0, -1.3, -0.25], [s.len, 0.3, -0.25]], lf);
      const [yx] = pathAt([[0, 1.5, -0.95], [s.len, -1.2, -0.95]], lf);
      P.push({who: 'baker', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'lari', lf, expr: 'grin', pace: 1.3, sweat: true},
        {who: 'youngman', p: [yx, 0, -0.95], view: 'side', dir: -1, act: 'lari', lf, expr: 'surprised', pace: 1.2, bg: true});
      break; }
    case 'nahpapan':
      // Nah: ibu hawks the 10 PERMEN = 1 MAKAN GRATIS board; kids explode cheering.
      P.push({who: 'baker', p: [-0.58, 0, -0.25], act: 'jaja', lf, expr: 'proud', gaze: 'cam'},
        {who: 'kid', p: [0.38, 0, -0.3], act: 'cheer', lf, expr: 'grin', seed: 0.25},
        {who: 'paperboy', p: [0.82, 0, -0.75], act: 'bounce', lf, expr: 'grin', bg: true, seed: 0.65},
        {who: 'teacher', p: [-0.82, 0, -0.95], act: 'cheer', lf, expr: 'happy', bg: true, seed: 0.5});
      break;
    case 'bukutabungan':
      // Pure ECU insert: savings book, stamp pressing, tally stickers (set prop).
      break;
    case 'papanecu':
      // Pure ECU insert: the board + price list, hand pointing row by row (set prop).
      break;
    case 'piringnasi': {
      // Carrying a tower tray of rice + lauk at speed, steam pouring, kid bouncing waiting.
      const [cx] = pathAt([[0, -1.05, -0.25], [s.len, 0.05, -0.25]], lf);
      P.push({who: 'baker', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'walk', lf, expr: 'proud', pace: 1.5},
        {who: 'kid', p: [0.78, 0, -0.55], act: 'bounce', lf, expr: 'grin', seed: 0.4});
      break; }
    case 'tukartoples':
      // The shy kid trades a full jar; ibu heaves it up and cheers.
      P.push({who: 'kid', p: [-0.48, 0, -0.25], view: 'side', dir: 1, act: 'serah', lf, expr: 'proud'},
        {who: 'baker', p: [0.44, 0, -0.3], view: 'side', dir: -1,
          ...seq(lf, [[0, 'angkat', 'surprised'], [Math.round(s.len * 0.6), 'cheer', 'grin']])},
        {who: 'paperboy', p: [0.82, 0, -0.9], act: 'bounce', lf, expr: 'grin', bg: true, seed: 0.2});
      break;
    case 'makanbersama':
      // Eating together at the canteen tables, laughing; ibu hawking behind.
      P.push({who: 'kid', p: [-0.45, 0, -0.25], act: 'cicip', lf, expr: 'grin', gaze: 'cam'},
        {who: 'paperboy', p: [0.3, 0, -0.45], act: 'bounce', lf, expr: 'grin', seed: 0.6},
        {who: 'baker', p: [0.82, 0, -0.9], act: 'jaja', lf, expr: 'proud', bg: true},
        {who: 'teacher', p: [-0.82, 0, -0.95], act: 'cheer', lf, expr: 'happy', bg: true, seed: 0.45});
      break;
    case 'uangbesar':
      // Kids compete waving big bills; ibu shrugs, then cheers.
      P.push({who: 'kid', p: [-0.6, 0, -0.25], act: 'jaja', lf, expr: 'grin', seed: 0.1},
        {who: 'paperboy', p: [-0.12, 0, -0.6], act: 'jaja', lf, expr: 'grin', seed: 0.55, bg: true},
        {who: 'baker', p: [0.55, 0, -0.3],
          ...seq(lf, [[0, 'shrug', 'surprised'], [Math.round(s.len * 0.5), 'cheer', 'grin']])});
      break;
    case 'antrelompat':
      // The whole queue bounces in a big wave while ibu pours a candy rain.
      P.push({who: 'baker', p: [-0.65, 0, -0.25], act: 'jaja', lf, expr: 'grin', gaze: 'cam'},
        {who: 'kid', p: [-0.05, 0, -0.3], act: 'bounce', lf, expr: 'grin', seed: 0.0},
        {who: 'paperboy', p: [0.48, 0, -0.65], act: 'bounce', lf, expr: 'grin', seed: 0.4, bg: true},
        {who: 'youngwoman', p: [0.82, 0, -0.95], act: 'bounce', lf, expr: 'happy', seed: 0.75, bg: true});
      break;
    case 'topleskosong':
      // ECU giant jar shaken upside down; ibu heaving it, one last candy rolling out.
      P.push({who: 'baker', p: [-0.85, 0, -0.55], view: 'side', dir: 1, act: 'angkat', lf, expr: 'worried', sweat: true},
        {who: 'kid', p: [0.82, 0, -0.9], act: 'shrug', lf, expr: 'surprised', bg: true});
      break;
    case 'laribelilagi': {
      // Outcome: ibu sprints off with the empty sack to buy more; kids cheering at the gate.
      const [cx] = pathAt([[0, -1.35, -0.25], [s.len, 0.35, -0.25]], lf);
      P.push({who: 'baker', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'lari', lf, expr: 'grin', pace: 1.35, sweat: true},
        {who: 'kid', p: [0.72, 0, -0.85], act: 'cheer', lf, expr: 'grin', bg: true, seed: 0.3},
        {who: 'paperboy', p: [1.05, 0, -1.05], act: 'bounce', lf, expr: 'grin', bg: true, seed: 0.7});
      break; }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}
