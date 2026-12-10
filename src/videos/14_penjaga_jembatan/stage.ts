// "Penjaga Jembatan yang Dibayar Cerita" (FIKSI, 14_penjaga_jembatan): who / what is where per frame.
// One shared stage: bridge deck y=0 running along x, river below (foreground + background), pos hut back-left,
// palang pivot x=0.35 (arm extends right when closed, set.tsx animates it), penjaga left, teller right.
// AKSI = kata kerja narasi: tolak uang, bercerita (talk), mendengar (dengar), mengangkat palang (angkat),
// menyeberang (walk di dek), tertawa (bounce/cheer), menulis (tulis), membaca (baca), melambai (wave).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const PJ: V3 = [-0.4, 0, -0.28];      // penjaga home, left of the palang
const TL: V3 = [0.66, 0, -0.34];       // teller spot, right of the palang arm
const DESK: V3 = [-0.15, 0, -0.62];    // writing desk in front of the pos (night shots)

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  const at = (u: number) => Math.round(s.len * u);
  switch (s.name) {
    case 'tolak':
      // HOOK: ibu menyodorkan kantong uang (serah), penjaga menolak tegas (tolak).
      P.push({who: 'oldman', p: PJ, act: 'tolak', expr: 'angry', gaze: TL},
        {who: 'shopper', p: TL, ...seq(lf, [[0, 'serah', 'happy'], [at(0.55), 'shrug', 'surprised']]), basket: true, gaze: PJ});
      break;
    case 'bayarcerita':
      // "...bayaran menyeberang adalah satu cerita": ibu bercerita, penjaga mendengarkan; papan BAYAR: 1 CERITA.
      P.push({who: 'oldman', p: PJ, act: 'dengar', expr: 'happy', gaze: TL},
        {who: 'shopper', p: TL, ...seq(lf, [[0, 'talk', 'happy'], [at(0.5), 'present', 'happy']]), talk: true, basket: true, gaze: PJ});
      break;
    case 'antre': {
      // Queue shuffles forward telling stories; sign JALAN MEMUTAR 5 MENIT in bg — they still queue.
      const [qx] = pathAt([[0, 1.28, -0.3], [s.len, 0.92, -0.28]], lf);
      const [wx] = pathAt([[0, 2.05, -0.65], [s.len, 1.72, -0.62]], lf);
      P.push({who: 'oldman', p: PJ, act: 'dengar', expr: 'happy', gaze: [qx, 1.1, -0.3]},
        {who: 'woman', p: [qx, 0, -0.3], act: 'talk', expr: 'happy', talk: true, gaze: PJ},
        {who: 'youngman', p: [wx, 0, -0.63], ...seq(lf, [[0, 'present', 'happy'], [at(0.5), 'talk', 'happy']]), gaze: PJ},
        {who: 'kid', p: [2.02, 0, 0.08], act: 'bounce', expr: 'happy', gaze: PJ});
      break; }
    case 'palangturun':
      // Pagi: penjaga menarik palang turun (pull), lalu duduk di bangku menunggu (dengar/lookSide).
      P.push({who: 'oldman', p: [-1.5, 0, -0.4], ...seq(lf, [[0, 'pull', 'neutral'], [at(0.42), 'dengar', 'neutral'], [at(0.72), 'lookSide', 'happy']]),
        sit: lf >= at(0.42), gaze: [1.6, 1.0, -0.3]});
      break;
    case 'ibucerita':
      // Ibu bercerita ayam hilang (ayam prop mematuk di kakinya), penjaga mendengarkan.
      P.push({who: 'oldman', p: PJ, act: 'dengar', expr: 'worried', gaze: TL},
        {who: 'shopper', p: TL, ...seq(lf, [[0, 'talk', 'worried'], [at(0.5), 'present', 'worried']]), talk: true, basket: true, gaze: PJ});
      break;
    case 'ibulewat': {
      // Palang diangkat (angkat), ibu menyeberang dek ke kiri (walk), penjaga melambai.
      const [cx] = pathAt([[0, 0.66, 0.3], [s.len, -1.95, 0.32]], lf);
      P.push({who: 'oldman', p: [-1.1, 0.45, -0.65], ...seq(lf, [[0, 'angkat', 'happy'], [at(0.45), 'wave', 'happy']]), gaze: [cx, 1.1, 0.15]},
        {who: 'shopper', p: [cx, 0, 0.31], act: 'walk', expr: 'happy', basket: true, pace: 1.35});
      break; }
    case 'anakcerita':
      // Anak bercerita layang-layang putus (layangan tersangkut di pohon), penjaga mendengarkan menunduk.
      P.push({who: 'oldman', p: PJ, act: 'dengar', expr: 'happy', gaze: [0.55, 0.8, 0.42]},
        {who: 'kid', p: [0.55, 0, 0.42], ...seq(lf, [[0, 'talk', 'worried'], [at(0.5), 'point', 'surprised']]), talk: true, gaze: PJ});
      break;
    case 'tertawa':
      // Penjaga tertawa bahu bergoyang (bounce->cheer), anak ikut melompat gembira, palang naik.
      P.push({who: 'oldman', p: PJ, ...seq(lf, [[0, 'bounce', 'happy'], [at(0.5), 'cheer', 'happy']]), gaze: TL},
        {who: 'kid', p: [1.02, 0, -0.3], ...seq(lf, [[0, 'bounce', 'happy'], [at(0.5), 'wave', 'happy']]), gaze: PJ});
      break;
    case 'kutip':
      // Dialog: penjaga menunjuk lalu bicara "Satu cerita lagi...", pemuda berpikir (think).
      P.push({who: 'oldman', p: PJ, ...seq(lf, [[0, 'point', 'neutral'], [at(0.3), 'talk', 'happy'], [at(0.75), 'present', 'happy']]), talk: lf >= at(0.3), gaze: TL},
        {who: 'youngman', p: TL, ...seq(lf, [[0, 'dengar', 'surprised'], [at(0.55), 'think', 'worried']]), gaze: PJ});
      break;
    case 'koin':
      // Pedagang menawarkan kantong koin emas (serah), penjaga menggeleng menolak (tolak), pedagang lunglai.
      P.push({who: 'oldman', p: PJ, ...seq(lf, [[0, 'dengar', 'neutral'], [at(0.35), 'tolak', 'angry']]), gaze: TL},
        {who: 'banker', p: TL, ...seq(lf, [[0, 'serah', 'happy'], [at(0.6), 'slump', 'tired']]), gaze: PJ});
      break;
    case 'tulismalam':
      // Nah: malam, penjaga menulis cerita-cerita itu di meja pos berlentera (tulis, duduk).
      P.push({who: 'oldman', p: DESK, act: 'tulis', expr: 'happy', sit: true, gaze: [-0.15, 0.72, -0.35]});
      break;
    case 'buku':
      // INSERT: buku tebal bersampul kulit "BUKU CERITA JEMBATAN" memenuhi frame.
      break;
    case 'halaman':
      // INSERT halaman tertulis + ikon cerita (ayam/layangan/kantong koin) memenuhi frame.
      break;
    case 'nenekseberang': {
      // Sore: nenek menyeberang dek (walk), palang terangkat, penjaga menyambut (wave).
      const [cx] = pathAt([[0, 1.7, -0.25], [s.len, 0.45, -0.24]], lf);
      P.push({who: 'oldman', p: PJ, act: 'wave', expr: 'happy', gaze: [cx, 1.05, -0.25]},
        {who: 'grandma', p: [cx, 0, -0.24], act: 'walk', expr: 'happy', pace: 1.1});
      break; }
    case 'nenekcerita':
      // Nenek bercerita tentang penjaga kesepian; penjaga mendengar lalu terkejut.
      P.push({who: 'oldman', p: PJ, ...seq(lf, [[0, 'dengar', 'happy'], [at(0.55), 'dengar', 'surprised']]), gaze: [0.72, 1.05, 0.08]},
        {who: 'grandma', p: [0.72, 0, 0.08], ...seq(lf, [[0, 'talk', 'happy'], [at(0.5), 'present', 'happy']]), talk: true, gaze: PJ});
      break;
    case 'dirinya':
      // Terdiam (think) lalu menulis cerita tentang dirinya di halaman terakhir (tulis); nenek berlalu melambai.
      P.push({who: 'oldman', p: DESK, ...seq(lf, [[0, 'think', 'worried'], [at(0.42), 'tulis', 'happy']]), sit: true, gaze: [-0.15, 0.72, -0.35]},
        {who: 'grandma', p: [-1.95, 0, -0.75], act: 'wave', expr: 'happy', bg: true});
      break;
    case 'palangangkat': {
      // Palang selalu terangkat (angkat->wave), orang-orang menyeberang bebas (walk).
      const [ax] = pathAt([[0, 1.65, 0.08], [s.len, 0.28, 0.1]], lf);
      const [bx] = pathAt([[0, 2.35, -0.72], [s.len, 0.95, -0.7]], lf);
      P.push({who: 'oldman', p: PJ, ...seq(lf, [[0, 'angkat', 'happy'], [at(0.4), 'wave', 'happy']]), gaze: [ax, 1.1, -0.28]},
        {who: 'woman', p: [ax, 0, 0.09], act: 'walk', expr: 'happy', pace: 1.3},
        {who: 'youngman', p: [bx, 0, -0.71], act: 'walk', expr: 'happy', pace: 1.25});
      break; }
    case 'pulangcerita': {
      // Pulang membawa cerita baru: ibu + anak berjalan pulang melambai, penjaga membalas lambai.
      const [cx] = pathAt([[0, -0.3, -0.26], [s.len, 1.5, -0.24]], lf);
      const [kx] = pathAt([[0, -0.95, 0.15], [s.len, 0.85, 0.17]], lf);
      P.push({who: 'oldman', p: [-1.3, 0, -0.3], act: 'wave', expr: 'happy', gaze: [cx, 1.1, -0.26]},
        {who: 'shopper', p: [cx, 0, -0.25], act: 'walk', expr: 'happy', basket: true, pace: 1.3},
        {who: 'kid', p: [kx, 0, 0.16], act: 'bounce', expr: 'happy', gaze: [-1.3, 1.1, -0.3]});
      break; }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 8 + f / 30 / 60, nStoryCars: K.length};
}
