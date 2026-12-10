// "Penjual Jamu" (fiction): who / what is where per frame.
// One shared stage redressed per shot into 15 visual backgrounds (see set.tsx + BANDING-19POIN.md):
// dapur subuh -> gang pagi -> pasar pagi -> sekolah -> bengkel -> rumah pelanggan -> sawah ->
// warung kopi -> insert buku -> rumah misterius -> puskesmas -> halaman -> kamar -> halaman rawat ->
// dapur siang -> gang senja -> pasar senja -> fasad puskesmas. Subjects near origin, camera on +z.
// Cast: ratna = penjual jamu (kebaya magenta, sanggul), koordinator = pria misterius/dokter,
// teacher/montir/grandma/kakek/youngman = pelanggan, woman/shopper/kid/youngwoman/pelanggan = kerumunan/perawat.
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
    case 'racik':
      // HOOK: before dawn she stirs the jamu pot, colourful bottles ready.
      P.push({who: 'ratna', p: [-0.38, 0, -0.3], view: 'side', dir: 1, act: 'aduk', expr: 'proud', gaze: [0.45, 0.85, -0.55]});
      break;
    case 'gang': {
      // JOURNEY 1: carries the bakul through the kampung alley at dawn.
      const [cx, cz] = pathAt([[0, -1.25, -0.2], [s.len, 1.05, -0.2]], lf);
      P.push({who: 'ratna', p: [cx, 0, cz], view: 'side', dir: 1, act: 'walk', expr: 'happy', basket: true, pace: 1.05});
      break; }
    case 'tanya': {
      // The question at the morning market: she hands the bitterest glass, he refuses to drink.
      const wf = Math.round((T('tanya', 'tidak') - R.tanya) * 30);
      P.push({who: 'ratna', p: [-0.55, 0, -0.3], view: 'side', dir: 1, act: 'serah', expr: 'smirk', gaze: [0.55, 1.0, -0.3]},
        {who: 'koordinator', p: [0.55, 0, -0.3], ...seq(lf, [[0, 'present', 'surprised'], [wf, 'tolak', 'worried']]), gaze: [-0.55, 1.0, -0.3]},
        {who: 'woman', p: [-1.35, 0, -1.05], act: 'bounce', expr: 'happy', bg: true},
        {who: 'kid', p: [0.05, 0, -1.25], act: 'cheer', expr: 'grin', bg: true},
        {who: 'shopper', p: [1.4, 0, -1.05], act: 'talk', expr: 'happy', bg: true});
      break; }
    case 'sekolah':
      // Pours kunyit asam for the hoarse teacher in front of the school.
      P.push({who: 'ratna', p: [-0.55, 0, -0.3], view: 'side', dir: 1, act: 'siram', expr: 'proud', gaze: [0.1, 0.8, -0.35]},
        {who: 'teacher', p: [0.58, 0, -0.3], act: 'cicip', expr: 'happy', gaze: [-0.55, 1.0, -0.3]},
        {who: 'kid', p: [1.3, 0, -1.0], act: 'bounce', expr: 'grin', bg: true});
      break;
    case 'bengkel': {
      // The mechanic lifts a tyre, gets beras kencur, drinks and smiles.
      const wf = Math.round((T('bengkel', 'menerima') - R.bengkel) * 30);
      P.push({who: 'montir', p: [-0.62, 0, -0.3], ...seq(lf, [[0, 'angkat', 'tired'], [wf, 'cicip', 'grin']]), gaze: [0.6, 1.0, -0.3]},
        {who: 'ratna', p: [0.6, 0, -0.3], view: 'side', dir: -1, act: 'serah', expr: 'happy', gaze: [-0.62, 1.0, -0.3]});
      break; }
    case 'rumahnenek':
      // Grandma on her sofa receives the warm glass.
      P.push({who: 'ratna', p: [-0.58, 0, -0.3], view: 'side', dir: 1, act: 'serah', expr: 'happy', gaze: [0.5, 0.85, -0.35]},
        {who: 'grandma', p: [0.52, 0, -0.16], sit: true, act: 'cicip', expr: 'happy', gaze: [-0.58, 1.0, -0.3]});
      break;
    case 'sawah': {
      // Farmer hoes in the rice field, then drinks the glass to the last drop.
      const wf = Math.round((T('sawah', 'meminum') - R.sawah) * 30);
      P.push({who: 'kakek', p: [-0.62, 0, -0.3], ...seq(lf, [[0, 'dig', 'tired'], [wf, 'cicip', 'grin']]), gaze: [0.58, 1.0, -0.3]},
        {who: 'ratna', p: [0.58, 0, -0.3], view: 'side', dir: -1, ...seq(lf, [[0, 'present', 'proud'], [wf, 'serah', 'happy']]), gaze: [-0.62, 1.0, -0.3]});
      break; }
    case 'warung': {
      // Dialogue: the coffee-stall owner shouts his order, glass already filled.
      const wf = Math.round((T('warung', 'padahal') - R.warung) * 30);
      P.push({who: 'youngman', p: [-0.62, 0, -0.3], talk: lf < wf, ...seq(lf, [[0, 'jaja', 'grin'], [wf, 'cicip', 'surprised']]), gaze: [0.58, 1.0, -0.3]},
        {who: 'ratna', p: [0.58, 0, -0.3], view: 'side', dir: -1, ...seq(lf, [[0, 'siram', 'smirk'], [wf, 'serah', 'happy']]), gaze: [-0.62, 1.0, -0.3]});
      break; }
    case 'buku':
      // Pure insert: her notebook, every illness listed, his page empty.
      break;
    case 'rak':
      // Dusk at the mysterious man's house: he shelves the unopened bottle with dozens more.
      P.push({who: 'koordinator', p: [-0.42, 0, -0.3], view: 'side', dir: 1,
        ...seq(lf, [[0, 'angkat', 'neutral'], [Math.round(s.len * 0.55), 'present', 'proud']]),
        gaze: [0.8, 1.3, -0.9]});
      break;
    case 'dokter': {
      // Reveal at the puskesmas: he is the doctor, everything declared safe.
      const wf = Math.round((T('dokter', 'semuanya') - R.dokter) * 30);
      P.push({who: 'koordinator', p: [-0.58, 0, -0.3], view: 'side', dir: 1, act: 'present', expr: 'proud', gaze: [0.58, 1.0, -0.3]},
        {who: 'ratna', p: [0.58, 0, -0.3], ...seq(lf, [[0, 'baca', 'surprised'], [wf, 'cheer', 'grin']]), gaze: [-0.58, 1.0, -0.3]},
        {who: 'nurse', p: [1.35, 0, -1.05], act: 'wave', expr: 'happy', bg: true});
      break; }
    case 'ketuk':
      // Her bakul never showed at the market: the doctor knocks, worried.
      P.push({who: 'koordinator', p: [-0.35, 0, -0.25], view: 'side', dir: 1, act: 'ketuk', expr: 'worried', gaze: [0.55, 1.15, -0.9]});
      break;
    case 'demam':
      // She herself has a high fever; a customer brings soup.
      P.push({who: 'ratna', p: [-0.35, 0, -0.38], sit: true, act: 'slump', expr: 'sad', sweat: true},
        {who: 'pelanggan', p: [0.62, 0, -0.3], view: 'side', dir: -1, act: 'serah', expr: 'worried', gaze: [-0.35, 0.9, -0.38]});
      break;
    case 'rawat':
      // Customers take turns: sweeping her yard, carrying supplies.
      P.push({who: 'woman', p: [-0.8, 0, -0.25], act: 'sapu', expr: 'happy'},
        {who: 'youngman', p: [0.12, 0, -0.35], act: 'angkat', expr: 'grin'},
        {who: 'kid', p: [0.85, 0, -0.15], act: 'cheer', expr: 'grin'},
        {who: 'ratna', p: [1.35, 0, -0.95], sit: true, act: 'wave', expr: 'happy', bg: true});
      break;
    case 'racik2':
      // In her own kitchen, a customer brews jamu for her.
      P.push({who: 'pelanggan', p: [-0.42, 0, -0.3], view: 'side', dir: 1, act: 'aduk', expr: 'proud', gaze: [0.45, 0.85, -0.55]},
        {who: 'ratna', p: [0.72, 0, -0.3], act: 'cicip', expr: 'happy', gaze: [-0.42, 1.0, -0.3]});
      break;
    case 'kembali': {
      // JOURNEY 2: a week later she walks the alley at dusk, light steps.
      const [cx, cz] = pathAt([[0, -1.15, -0.2], [s.len, 0.95, -0.2]], lf);
      P.push({who: 'ratna', p: [cx, 0, cz], view: 'side', dir: 1, act: 'walk', expr: 'grin', basket: true, pace: 1.1},
        {who: 'kid', p: [1.35, 0, -1.0], act: 'wave', expr: 'grin', bg: true});
      break; }
    case 'senja':
      // Back at the dusk market, bakul full, crowd cheering.
      P.push({who: 'ratna', p: [-0.4, 0, -0.3], act: 'jaja', expr: 'grin', gaze: 'cam'},
        {who: 'woman', p: [0.55, 0, -0.15], act: 'cheer', expr: 'happy'},
        {who: 'kid', p: [1.05, 0, 0.1], act: 'bounce', expr: 'grin'},
        {who: 'youngwoman', p: [-1.25, 0, -0.95], act: 'wave', expr: 'happy', bg: true});
      break;
    case 'gelas':
      // Outcome: the first glass goes to the doctor, who finally drinks it dry.
      P.push({who: 'ratna', p: [-0.52, 0, -0.3], view: 'side', dir: 1, act: 'serah', expr: 'happy', gaze: [0.52, 1.0, -0.3]},
        {who: 'koordinator', p: [0.52, 0, -0.3], act: 'cicip', expr: 'grin', gaze: [-0.52, 1.0, -0.3]});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 5 + f / 30 / 120, nStoryCars: K.length};
}
