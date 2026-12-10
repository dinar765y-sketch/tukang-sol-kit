// "Penjual Es Keliling vs Freezer Tetangga" (fiction, comedy): who / what is where per frame.
// One shared stage redressed per shot (see set.tsx) into 9 physically different places:
// gang kampung -> depan toko -> jalan sekolah -> pasar -> interior toko -> gang malam
// -> interior malam/subuh -> gang subuh -> gang pagi akhir. Cast: rudi = penjual es
// (cap kuning, rompi ungu), shopper2 = tetangga freezer (jas merah, fedora, kumis),
// kid/paperboy = anak pengejar, shopper/pelanggan/woman/youngman = pembeli/antrean.
// Every shot's action = narration verb, full-body + big prop (gerobak/freezer/kotak es).
// Cyclic rig actions get shot-local lf via seq() so they stay in sync with set.tsx props.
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
    case 'doronghook': {
      // HOOK: sprint-pushing the little cart, two kids chasing behind.
      const [cx] = pathAt([[0, -1.25, -0.25], [s.len, 0.3, -0.25]], lf);
      const [k1] = pathAt([[0, -2.0, -0.75], [s.len, -0.45, -0.75]], lf);
      const [k2] = pathAt([[0, -1.75, 0.15], [s.len, -0.2, 0.15]], lf);
      P.push({who: 'rudi', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.3, sweat: true},
        {who: 'kid', p: [k1, 0, -0.75], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.35, bg: true},
        {who: 'paperboy', p: [k2, 0, 0.15], view: 'side', dir: 1, act: 'lari', expr: 'happy', pace: 1.3});
      break; }
    case 'habisjam':
      // ECU evidence: HABIS board + clock at 9 on the moving cart (no people, prop insert).
      break;
    case 'kotakkosong':
      // Why sold out first: hero lifts the empty ice box overhead, kids bounce,
      // neighbour in the back presents his giant freezer.
      P.push({who: 'rudi', p: [-0.55, 0, -0.2], view: 'side', dir: 1, act: 'angkat', expr: 'proud', sweat: true},
        {who: 'kid', p: [0.25, 0, 0.1], act: 'bounce', expr: 'grin'},
        {who: 'shopper2', p: [0.82, 0, -1.05], act: 'present', expr: 'smug', bg: true, gaze: [-0.55, 1.1, -0.2]});
      break;
    case 'freezerbesar':
      // Neighbour proudly presents the wardrobe-size freezer, door swinging open.
      P.push({who: 'shopper2', p: [-0.75, 0, -0.25],
        ...seq(lf, [[0, 'present', 'proud'], [Math.round(s.len * 0.55), 'cheer', 'grin']]),
        gaze: 'cam'},
        {who: 'woman', p: [0.85, 0, -0.85], act: 'walk', expr: 'happy', bg: true});
      break;
    case 'terikkejar': {
      // Midday heat: kids sprint after the cart in front of the school gate.
      const [cx] = pathAt([[0, -1.3, -0.25], [s.len, 0.3, -0.25]], lf);
      const [k1] = pathAt([[0, -2.05, -0.8], [s.len, -0.5, -0.8]], lf);
      const [k2] = pathAt([[0, -1.8, 0.2], [s.len, -0.25, 0.2]], lf);
      P.push({who: 'rudi', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.35, sweat: true},
        {who: 'kid', p: [k1, 0, -0.8], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.4, bg: true},
        {who: 'paperboy', p: [k2, 0, 0.2], view: 'side', dir: 1, act: 'lari', expr: 'happy', pace: 1.35});
      break; }
    case 'labelharga':
      // ECU evidence: rainbow ice-lolly row, 2RB label, a kid hand takes one out.
      break;
    case 'kelilingpasar': {
      // Pushing the cart through the market, bell swinging, mothers turning + cheering.
      const [cx] = pathAt([[0, -1.3, -0.25], [s.len, 0.3, -0.25]], lf);
      P.push({who: 'rudi', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.3, sweat: true},
        {who: 'shopper', p: [0.62, 0, -0.9], act: 'cheer', expr: 'happy', bg: true, gaze: [-0.4, 1.1, -0.25]},
        {who: 'pelanggan', p: [0.98, 0, -0.5], act: 'bounce', expr: 'happy', bg: true});
      break; }
    case 'antreular':
      // Handing an ice lolly to the queue; the queue shuffles/bounces forward.
      P.push({who: 'rudi', p: [-0.7, 0, -0.25], view: 'side', dir: 1,
        ...seq(lf, [[0, 'serah', 'grin'], [Math.round(s.len * 0.55), 'jaja', 'proud']])},
        {who: 'kid', p: [0.05, 0, -0.15], act: 'bounce', expr: 'grin'},
        {who: 'paperboy', p: [0.42, 0, -0.6], act: 'bounce', expr: 'happy', bg: true},
        {who: 'shopper', p: [0.78, 0, -1.0], act: 'cheer', expr: 'happy', bg: true});
      break;
    case 'bukafreezer': {
      // Inside the neighbour shop: he throws the freezer door open, buyer walks past.
      const [wx] = pathAt([[0, 1.15, -0.7], [s.len, 0.15, -0.7]], lf);
      P.push({who: 'shopper2', p: [-0.65, 0, -0.25], view: 'side', dir: 1,
        ...seq(lf, [[0, 'angkat', 'proud'], [Math.round(s.len * 0.55), 'present', 'smug']])},
        {who: 'woman', p: [wx, 0, -0.7], view: 'side', dir: -1, act: 'walk', expr: 'happy', bg: true});
      break; }
    case 'pembelpergi': {
      // Buyers run out of the shop toward the cart; neighbour slumps then points.
      const [wx] = pathAt([[0, -0.9, -0.2], [s.len, 0.75, -0.2]], lf);
      const [kx] = pathAt([[0, -1.35, -0.75], [s.len, 0.3, -0.75]], lf);
      P.push({who: 'woman', p: [wx, 0, -0.2], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.3},
        {who: 'kid', p: [kx, 0, -0.75], view: 'side', dir: 1, act: 'lari', expr: 'happy', pace: 1.35, bg: true},
        {who: 'shopper2', p: [-1.28, 0, -1.18],
          ...seq(lf, [[0, 'slump', 'worried'], [Math.round(s.len * 0.55), 'point', 'angry']]),
          bg: true, gaze: [0.4, 1.0, -0.2]});
      break; }
    case 'bantingpintu':
      // Slamming the freezer door hard; hero hawking through the shop window behind.
      P.push({who: 'shopper2', p: [-0.5, 0, -0.2], view: 'side', dir: 1,
        ...seq(lf, [[0, 'tolak', 'angry'], [Math.round(s.len * 0.5), 'point', 'angry']]), sweat: true},
        {who: 'rudi', p: [0.82, 0, -1.15], act: 'jaja', expr: 'grin', bg: true, gaze: 'cam'});
      break;
    case 'garukkepala': {
      // MCU confused neighbour scratching his head; a kid runs past in front with an ice.
      const [kx] = pathAt([[0, -1.5, 0.35], [s.len, 1.1, 0.35]], lf);
      P.push({who: 'shopper2', p: [-0.25, 0, -0.3],
        ...seq(lf, [[0, 'think', 'worried'], [Math.round(s.len * 0.55), 'shrug', 'surprised']]),
        sweat: true, gaze: 'cam'},
        {who: 'kid', p: [kx, 0, 0.35], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.4});
      break; }
    case 'nahmalam': {
      // Nah: at night he pushes the cart stacked with ice boxes through the dark alley.
      const [cx] = pathAt([[0, -1.25, -0.25], [s.len, -0.36, -0.25]], lf);
      P.push({who: 'rudi', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'lari', expr: 'smirk', pace: 1.15, sweat: true});
      break; }
    case 'masukfreezer':
      // Lifting the big ice box INTO the neighbour freezer; neighbour asleep behind.
      P.push({who: 'rudi', p: [-0.92, 0, -0.2], view: 'side', dir: 1, act: 'angkat', expr: 'proud', sweat: true},
        {who: 'shopper2', p: [1.05, 0, -1.1], act: 'slump', expr: 'neutral', bg: true});
      break;
    case 'subuhambil':
      // Dawn: lifting the ice box back OUT of the freezer, onto his head.
      P.push({who: 'rudi', p: [-0.55, 0, -0.2], view: 'side', dir: 1,
        ...seq(lf, [[0, 'angkat', 'proud'], [Math.round(s.len * 0.6), 'lari', 'grin']]),
        pace: 1.25, sweat: true});
      break;
    case 'kabursubuh': {
      // Sprinting away with the cart at dawn; neighbour opens his shop behind.
      const [cx] = pathAt([[0, -1.3, -0.25], [s.len, 0.35, -0.25]], lf);
      const [nx] = pathAt([[0, -1.15, -1.0], [s.len, -0.75, -1.0]], lf);
      P.push({who: 'rudi', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.35, sweat: true},
        {who: 'shopper2', p: [nx, 0, -1.0], view: 'side', dir: 1, act: 'walk', expr: 'neutral', bg: true});
      break; }
    case 'isidia':
      // ECU evidence: freezer shelves full of the same labelled ice lollies.
      break;
    case 'gratiscicip':
      // Neighbour tastes his one free ice, eyes closed; hero cheers, kid bounces.
      P.push({who: 'shopper2', p: [-0.55, 0, -0.25], act: 'cicip', expr: 'grin', gaze: 'cam'},
        {who: 'rudi', p: [0.45, 0, -0.55], act: 'cheer', expr: 'grin', gaze: [-0.55, 1.1, -0.25]},
        {who: 'kid', p: [0.82, 0, -0.15], act: 'bounce', expr: 'happy'});
      break;
    case 'kosongmelompong':
      // Morning: neighbour opens the EMPTY freezer and recoils in shock.
      P.push({who: 'shopper2', p: [-0.6, 0, -0.2], view: 'side', dir: 1,
        ...seq(lf, [[0, 'angkat', 'proud'], [Math.round(s.len * 0.5), 'shrug', 'surprised']]),
        sweat: true});
      break;
    case 'stikertinggal':
      // ECU evidence: the TITIPAN sticker left swinging on the empty freezer.
      break;
    case 'antrehabis':
      // Outcome: neighbour queues behind the kids at the little cart.
      P.push({who: 'rudi', p: [-0.75, 0, -0.3], view: 'side', dir: 1, act: 'jaja', expr: 'proud', gaze: 'cam'},
        {who: 'kid', p: [0.0, 0, -0.15], act: 'bounce', expr: 'grin'},
        {who: 'paperboy', p: [0.42, 0, -0.55], act: 'bounce', expr: 'happy', bg: true},
        {who: 'shopper2', p: [0.72, 0, -0.95], act: 'bounce', expr: 'worried', bg: true, gaze: [-0.75, 1.1, -0.3]});
      break;
    case 'papanhabis':
      // Final irony MCU: hero hangs the swinging HABIS board, neighbour slumps then laughs.
      P.push({who: 'rudi', p: [-0.6, 0, -0.25], view: 'side', dir: 1,
        ...seq(lf, [[0, 'angkat', 'proud'], [Math.round(s.len * 0.55), 'cheer', 'grin']])},
        {who: 'shopper2', p: [0.55, 0, -0.45],
          ...seq(lf, [[0, 'slump', 'worried'], [Math.round(s.len * 0.6), 'bounce', 'grin']]),
          gaze: [-0.6, 1.1, -0.25]},
        {who: 'kid', p: [1.0, 0, -0.9], act: 'cheer', expr: 'happy', bg: true});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 8 + f / 30 / 120, nStoryCars: K.length};
}
