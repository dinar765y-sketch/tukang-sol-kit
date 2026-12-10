// "Anak Koran yang Menghafal Semua Berita" (fiction): who / what is where per frame.
// Verb = narration verb every shot: jaja (hawking/shouting news), point (halaman), shrug (question),
// lari (running the market), point+dengar (tested), present (answers), talk (teacher asks),
// point (exact page), lari (late delivery), bounce/shrug (market panic), slump (secret),
// think+point (can't read letters), dengar (listening), baca (others reading aloud),
// eureka (words stick), point/baca (teacher teaches), tulis (letter by letter),
// baca (reads his first paper), jaja+cheer (still memorizes everything).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  switch (s.name) {
    case 'jaja':
      // HOOK: paperboy hawks/shouts all today's news, paper waved overhead (set prop at his hand).
      P.push({who: 'paperboy', p: [-0.35, 0, -0.3], act: 'jaja', expr: 'proud', gaze: 'cam'},
        {who: 'shopper', p: [0.85, 0, -0.55], ...seq(lf, [[0, 'idle', 'surprised'], [20, 'present', 'surprised']])});
      break;
    case 'tunjuk':
      // page by page WITHOUT opening it: he points at the closed stack, shopper stunned.
      P.push({who: 'paperboy', p: [-0.38, 0, -0.3], act: 'point', expr: 'smug', gaze: [0.12, 0.55, -0.4]},
        {who: 'shopper', p: [0.58, 0, -0.55], act: 'shrug', expr: 'surprised'});
      break;
    case 'tanya':
      // the question: teacher shrugs/thinks, paperboy stands proud with his stack.
      P.push({who: 'teacher', p: [-0.8, 0, -0.4], ...seq(lf, [[0, 'shrug', 'surprised'], [40, 'think', 'surprised']])},
        {who: 'paperboy', p: [0.55, 0, -0.3], act: 'proud', expr: 'proud', gaze: 'cam'});
      break;
    case 'lari': {
      // every morning he RUNS around the market (side view, path across frame).
      const [cx, cz] = pathAt([[0, -1.6, -0.35], [s.len, 1.6, -0.35]], lf);
      P.push({who: 'paperboy', p: [cx, 0, cz], view: 'side', dir: 1, act: 'lari', expr: 'happy', pace: 1.6});
      break; }
    case 'teriak':
      // hawking + shouting the big headlines at the headline board.
      P.push({who: 'paperboy', p: [-0.45, 0, -0.25], act: 'jaja', expr: 'proud', gaze: 'cam'},
        {who: 'man', p: [0.85, 0, -0.5], ...seq(lf, [[0, 'idle', 'surprised'], [24, 'point', 'happy']]), gaze: [-0.45, 0.8, -0.25]});
      break;
    case 'uji':
      // customers TEST his memory: man points the question at him, he listens hard.
      P.push({who: 'man', p: [-0.62, 0, -0.4], act: 'point', expr: 'smug', gaze: [0.42, 0.7, -0.3]},
        {who: 'paperboy', p: [0.42, 0, -0.3], act: 'dengar', expr: 'neutral', gaze: [-0.62, 1.0, -0.4]});
      break;
    case 'jawab':
      // he answers without hesitation: big presenting, grandma cheers, man stunned.
      P.push({who: 'paperboy', p: [-0.35, 0, -0.25], ...seq(lf, [[0, 'present', 'proud'], [45, 'talk', 'proud'], [90, 'present', 'happy']]), gaze: 'cam'},
        {who: 'grandma', p: [0.8, 0, -0.55], act: 'cheer', expr: 'happy'},
        {who: 'man', p: [0.2, 0, -1.2], act: 'shrug', expr: 'surprised', bg: true});
      break;
    case 'kutip':
      // "Berita olahraga halaman berapa?" — teacher asks, pointing; he listens.
      P.push({who: 'teacher', p: [-0.8, 0, -0.4], talk: true, ...seq(lf, [[0, 'talk', 'happy'], [30, 'point', 'happy']]), gaze: [0.6, 0.7, -0.3]},
        {who: 'paperboy', p: [0.6, 0, -0.3], act: 'dengar', expr: 'happy', gaze: [-0.8, 1.05, -0.4]});
      break;
    case 'halaman':
      // he points straight at the exact page (big newspaper insert in set).
      P.push({who: 'paperboy', p: [0.1, 0, -0.12], act: 'point', expr: 'proud', gaze: [0.4, 0.9, -0.5]});
      break;
    case 'terlambat': {
      // the papers arrive LATE: delivery man runs in with the stack, boy points at the clock.
      const [cx, cz] = pathAt([[0, 1.7, -0.6], [s.len, 0.75, -0.6]], lf);
      P.push({who: 'man', p: [cx, 0, cz], view: 'side', dir: -1, act: 'lari', expr: 'worried', pace: 1.5, sweat: true},
        {who: 'paperboy', p: [-0.7, 0, -0.3], act: 'point', expr: 'worried', pointUp: true, gaze: [-0.7, 2.0, -1.2]});
      break; }
    case 'panik':
      // the whole market panics: crowd bouncing/shrugging, nobody knows the news.
      P.push({who: 'shopper', p: [-1.15, 0, -0.45], act: 'bounce', expr: 'worried'},
        {who: 'man', p: [-0.35, 0, -0.3], act: 'shrug', expr: 'surprised'},
        {who: 'grandma', p: [0.5, 0, -0.45], act: 'bounce', expr: 'worried', seed: 3},
        {who: 'teacher', p: [1.05, 0, -0.6], act: 'point', expr: 'worried'},
        {who: 'paperboy', p: [0.05, 0, -1.05], act: 'shrug', expr: 'sad', bg: true});
      break;
    case 'rahasia':
      // Nah, the secret: he slumps over an open paper he cannot read.
      P.push({who: 'paperboy', p: [-0.5, 0, -0.3], ...seq(lf, [[0, 'slump', 'sad'], [30, 'crouch', 'sad']]), gaze: [0.45, 0.5, -0.4]});
      break;
    case 'butahuruf':
      // he never could read a single letter: thinks, points at the giant letters, lost.
      P.push({who: 'paperboy', p: [-0.38, 0, -0.25], ...seq(lf, [[0, 'think', 'worried'], [35, 'point', 'sad']]), gaze: [0.32, 1.1, -0.65]});
      break;
    case 'dengar':
      // he memorizes by LISTENING: hand cupped to ear, big in frame; reader behind.
      P.push({who: 'paperboy', p: [-0.3, 0, -0.15], act: 'dengar', expr: 'happy', gaze: [0.95, 1.0, -0.85]},
        {who: 'man', p: [0.95, 0, -0.9], act: 'baca', expr: 'neutral', bg: true});
      break;
    case 'warung':
      // people reading the paper out loud at the coffee stall; he listens at the edge.
      P.push({who: 'man', p: [-0.58, 0, -0.55], sit: true, act: 'baca', expr: 'happy'},
        {who: 'grandma', p: [0.08, 0, -0.6], sit: true, talk: true, act: 'talk', expr: 'happy'},
        {who: 'paperboy', p: [0.72, 0, -0.3], act: 'dengar', expr: 'proud', gaze: [-0.4, 0.95, -0.55]});
      break;
    case 'menempel':
      // every word sticks: eureka, word signs fly into his head (set secondary motion).
      P.push({who: 'paperboy', p: [-0.15, 0, -0.25], ...seq(lf, [[0, 'dengar', 'happy'], [40, 'eureka', 'proud'], [95, 'cheer', 'happy']]), gaze: 'cam'});
      break;
    case 'ajar':
      // the teacher teaches him to read: she points at the ABC board, he reads along.
      P.push({who: 'teacher', p: [-0.85, 0, -0.4], act: 'point', expr: 'happy', gaze: [0.35, 1.35, -0.9]},
        {who: 'paperboy', p: [0.55, 0, -0.3], sit: true, act: 'baca', expr: 'neutral', gaze: [0.35, 1.35, -0.9]});
      break;
    case 'huruf':
      // letter by letter on the market bench at dusk: he writes/traces, she presents.
      P.push({who: 'paperboy', p: [-0.45, 0, -0.3], sit: true, act: 'tulis', expr: 'happy', gaze: [0.05, 0.6, -0.35]},
        {who: 'teacher', p: [0.75, 0, -0.5], act: 'present', expr: 'happy', gaze: [-0.45, 0.7, -0.3]});
      break;
    case 'bacasendiri':
      // now he reads his first newspaper himself, proud.
      P.push({who: 'paperboy', p: [-0.2, 0, -0.2], act: 'baca', expr: 'proud', gaze: [0.1, 0.65, -0.3]},
        {who: 'teacher', p: [0.85, 0, -0.7], act: 'cheer', expr: 'happy', bg: true});
      break;
    case 'penutup':
      // and he still memorizes everything: hawking again, crowd cheering, sunset market.
      P.push({who: 'paperboy', p: [-0.3, 0, -0.2], act: 'jaja', expr: 'proud', gaze: 'cam'},
        {who: 'grandma', p: [0.75, 0, -0.55], act: 'cheer', expr: 'happy'},
        {who: 'kid', p: [0.82, 0, -1.12], act: 'bounce', expr: 'happy', bg: true});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 6.5 + f / 30 / 60, nStoryCars: K.length};
}
