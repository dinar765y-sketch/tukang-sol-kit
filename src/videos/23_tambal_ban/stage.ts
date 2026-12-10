// "Tukang Tambal Ban yang Menyebar Paku" (fiction, comedy): who / what is where per frame.
// One shared stage redressed per shot (see set.tsx) into 8 physically different places:
// dawn road -> repair shop -> market -> bridge -> inside shop -> police post -> coffee
// stall -> home yard -> night road -> village road -> bright shop (state changed).
// Cast: man = tukang tambal ban (flat cap, moustache, leather apron prop in set),
// youngman = motor customer, shopper = market mother, shopper2 = car driver,
// cop = police, oldman/kakek = coffee-stall residents, woman/kid = final customers.
// Every shot's action = the narration verb at that second.
// RESTAGE 2026-12-09 malam: lf eksplisit di semua act siklik (tanpa lf rig pakai frame
// global -> fase angkat/sapu/tanam/dig tak sinkron prop di set.tsx). Aksi diperbesar:
// tabur = jongkok->lempar (serah) sambil melangkah, melirik = turn/look +-0.95,
// polisi berjalan mendekat + hero mundur, warung hero menyelinap (crawl) pergi.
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
    case 'taburhook': {
      // HOOK: crouch-scatter, then THROW nails (serah) while stepping along the road.
      const [mx] = pathAt([[0, -0.55, -0.25], [24, -0.55, -0.25], [36, -0.18, -0.25], [50, -0.18, -0.25], [62, 0.16, -0.25], [s.len, 0.16, -0.25]], lf);
      P.push({who: 'man', p: [mx, 0, -0.25], view: 'side', dir: 1,
        ...seq(lf, [[0, 'tanam', 'smirk'], [24, 'serah', 'smirk'], [38, 'tanam', 'smug'], [54, 'serah', 'grin'], [68, 'tanam', 'smirk']])});
      break; }
    case 'pelanggan': {
      // Customers come by themselves: motor customer pushes his flat bike in.
      const [cx] = pathAt([[0, -1.25, -0.2], [s.len, -0.55, -0.2]], lf);
      P.push({who: 'youngman', p: [cx, 0, -0.2], view: 'side', dir: 1, act: 'push', expr: 'tired', pace: 0.9, lf},
        {who: 'man', p: [0.7, 0, -0.5], ...seq(lf, [[0, 'present', 'grin'], [40, 'wave', 'grin']]), gaze: [-0.7, 1.0, -0.2]});
      break; }
    case 'antre':
      // Why is the tiny shop never empty: queue, hero lifts a wheel.
      P.push({who: 'man', p: [-0.5, 0, -0.25], view: 'side', dir: 1, act: 'angkat', expr: 'proud', lf},
        {who: 'woman', p: [0.62, 0, -0.6], ...seq(lf, [[0, 'dengar', 'worried'], [30, 'cheer', 'happy']]), gaze: [-0.5, 1.0, -0.25]},
        {who: 'kid', p: [0.92, 0, -0.95], act: 'bounce', expr: 'happy', bg: true, lf});
      break;
    case 'aspal':
      // Pure insert: fresh asphalt, one nail glinting, ground level.
      break;
    case 'taburclose': {
      // Scattering close: crouch -> big throw -> crouch -> throw, stepping right.
      const [mx] = pathAt([[0, -0.5, -0.15], [20, -0.5, -0.15], [32, -0.12, -0.15], [48, -0.12, -0.15], [60, 0.24, -0.15], [s.len, 0.24, -0.15]], lf);
      P.push({who: 'man', p: [mx, 0, -0.15], view: 'side', dir: 1,
        ...seq(lf, [[0, 'tanam', 'smug'], [20, 'serah', 'smirk'], [34, 'tanam', 'smug'], [52, 'serah', 'grin'], [66, 'tanam', 'smirk']])});
      break; }
    case 'melirik': {
      // BIG left-right glances (head+body turn override), then duck as headlight nears.
      const sw = Math.sin(lf * 0.24), duck = lf >= 40;
      P.push({who: 'man', p: [-0.15 + (duck ? 0 : sw * 0.16), 0, -0.25],
        ...seq(lf, [[0, 'lookSide', 'worried'], [40, 'crouch', 'surprised']]),
        turn: duck ? 0.5 : 0.95 * sw, look: duck ? 0.9 : 1.1 * sw});
      break; }
    case 'motorbocor': {
      // First motor of the morning stops, flat tyre, rider grumbling.
      const [cx] = pathAt([[0, -1.2, -0.2], [Math.round(s.len * 0.6), -0.6, -0.2], [s.len, -0.6, -0.2]], lf);
      P.push({who: 'youngman', p: [cx, 0, -0.2], view: 'side', dir: 1,
        ...seq(lf, [[0, 'push', 'tired'], [Math.round(s.len * 0.62), 'tolak', 'angry']]), pace: 0.9},
        {who: 'man', p: [0.65, 0, -0.45], view: 'side', dir: -1,
          ...seq(lf, [[0, 'present', 'grin'], [Math.round(s.len * 0.5), 'dig', 'proud']]),
          gaze: [-0.6, 0.8, -0.2]});
      break; }
    case 'pasar': {
      // Market: mother pushes her punctured bicycle through the stalls.
      const [cx] = pathAt([[0, -1.25, -0.1], [s.len, 0.15, -0.1]], lf);
      P.push({who: 'shopper', p: [cx, 0, -0.1], view: 'side', dir: 1, act: 'push', expr: 'tired', pace: 0.9, lf},
        {who: 'kid', p: [0.82, 0, -0.9], act: 'bounce', expr: 'happy', bg: true, lf});
      break; }
    case 'jembatan': {
      // Bridge: car stopped, tyre hissing; hero runs in with the pump.
      const [cx] = pathAt([[0, -1.45, -0.25], [s.len, -0.15, -0.25]], lf);
      P.push({who: 'man', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'lari', expr: 'proud', pace: 1.2, lf},
        {who: 'shopper2', p: [0.85, 0, -0.55], ...seq(lf, [[0, 'point', 'worried'], [55, 'cheer', 'happy']]), gaze: [0.4, 0.4, -0.4]});
      break; }
    case 'pompacabut': {
      // Pump (dig stroke on the handle) -> step BACK pulling the nail out -> present.
      const [mx] = pathAt([[0, -0.48, -0.25], [38, -0.48, -0.25], [64, -0.8, -0.25], [s.len, -0.62, -0.25]], lf);
      P.push({who: 'man', p: [mx, 0, -0.25], view: 'side', dir: 1, sweat: true,
        ...seq(lf, [[0, 'dig', 'proud'], [38, 'pull', 'worried'], [66, 'present', 'grin']]),
        gaze: [0.35, 0.75, -0.45]});
      break; }
    case 'angkatroda':
      // Lifting the finished wheel like a late hero; customer cheers.
      P.push({who: 'man', p: [-0.45, 0, -0.25], view: 'side', dir: 1, act: 'angkat', expr: 'grin', lf},
        {who: 'youngman', p: [0.72, 0, -0.55], ...seq(lf, [[0, 'dengar', 'surprised'], [28, 'cheer', 'happy']]), gaze: [-0.4, 1.1, -0.25]});
      break;
    case 'pospolisi': {
      // Officer WALKS IN and points at the flat tyre/hero; hero retreats, palms up.
      const [px] = pathAt([[0, 1.1, -0.45], [34, 0.58, -0.45], [s.len, 0.58, -0.45]], lf);
      const [hx] = pathAt([[0, -0.3, -0.25], [34, -0.3, -0.25], [58, -0.72, -0.25], [s.len, -0.72, -0.25]], lf);
      P.push({who: 'man', p: [hx, 0, -0.25], sweat: true,
          ...seq(lf, [[0, 'shrug', 'worried'], [36, 'tolak', 'surprised'], [70, 'shrug', 'worried']]),
          gaze: [0.58, 1.1, -0.45]},
        {who: 'cop', p: [px, 0, -0.45], view: 'side', dir: -1,
          ...seq(lf, [[0, 'walk', 'angry'], [34, 'point', 'angry'], [62, 'talk', 'angry'], [80, 'point', 'angry']]),
          gaze: [-0.6, 0.8, -0.3]});
      break; }
    case 'warungkopi': {
      // Residents point at the camera on the table; hero ducks and SNEAKS away (crawl).
      const [hx] = pathAt([[0, 0.68, -0.25], [46, 0.68, -0.25], [s.len, 1.12, 0.02]], lf);
      P.push({who: 'oldman', p: [-0.7, 0, -0.55], talk: lf < 46,
          ...seq(lf, [[0, 'talk', 'angry'], [30, 'point', 'angry']]), pointUp: lf >= 30, gaze: [0.1, 1.0, -0.5]},
        {who: 'kakek', p: [0.02, 0, -0.75], ...seq(lf, [[0, 'dengar', 'surprised'], [52, 'bounce', 'happy']]), bg: true},
        {who: 'man', p: [hx, 0, lf < 46 ? -0.25 : -0.25 + (lf - 46) / Math.max(1, s.len - 46) * 0.27],
          view: lf < 46 ? undefined : 'side', dir: 1, sweat: true,
          ...seq(lf, [[0, 'dengar', 'worried'], [46, 'crawl', 'worried']]), gaze: [-0.7, 1.0, -0.55]});
      break; }
    case 'nahsepeda': {
      // Nah: the most-punctured tyre is his own bicycle, pushed home every morning.
      const [cx] = pathAt([[0, -1.0, -0.2], [s.len, 0.1, -0.2]], lf);
      P.push({who: 'man', p: [cx, 0, -0.2], view: 'side', dir: 1,
        ...seq(lf, [[0, 'push', 'surprised'], [Math.round(s.len * 0.62), 'tolak', 'angry'], [Math.round(s.len * 0.8), 'push', 'tired']]), pace: 0.85});
      break; }
    case 'tambalsendiri':
      // Patching his own bicycle in the yard.
      P.push({who: 'man', p: [-0.5, 0, -0.25], view: 'side', dir: 1, sweat: true,
        ...seq(lf, [[0, 'dig', 'tired'], [52, 'present', 'grin']])});
      break;
    case 'kalengbayar':
      // Pure insert: coin drops into his own biscuit tin. Paying himself.
      break;
    case 'sapumalam': {
      // Night: sweeping every nail off the road, sack filling up.
      const [cx] = pathAt([[0, -0.8, -0.2], [118, 0.22, -0.2], [s.len, 0.28, -0.2]], lf);
      P.push({who: 'man', p: [cx, 0, -0.2], view: 'side', dir: 1, sweat: true, pace: 0.8,
        ...seq(lf, [[0, 'sapu', 'tired'], [120, 'tired', 'tired']])});
      break; }
    case 'pelangganlagi': {
      // Customers still come from the market and the next village.
      const [cx] = pathAt([[0, -1.3, -0.15], [s.len, -0.45, -0.15]], lf);
      const [sx] = pathAt([[0, -0.2, -0.8], [s.len, 0.45, -0.8]], lf);
      P.push({who: 'youngman', p: [cx, 0, -0.15], view: 'side', dir: 1, act: 'push', expr: 'happy', pace: 0.95, lf},
        {who: 'shopper', p: [sx, 0, -0.8], view: 'side', dir: 1, act: 'push', expr: 'happy', bg: true, pace: 0.9, lf},
        {who: 'man', p: [1.0, 0, -0.45], ...seq(lf, [[0, 'wave', 'grin'], [70, 'cheer', 'grin']]), gaze: [-0.6, 1.0, -0.15]});
      break; }
    case 'bengkelramai':
      // Outcome: busy shop, no nails, biscuit tin now holds cookies.
      P.push({who: 'man', p: [-0.5, 0, -0.25], ...seq(lf, [[0, 'present', 'grin'], [64, 'cheer', 'grin']]), gaze: 'cam'},
        {who: 'woman', p: [0.18, 0, -0.7], act: 'cheer', expr: 'happy', gaze: [-0.5, 1.0, -0.25], lf},
        {who: 'kid', p: [0.5, 0, -0.95], act: 'bounce', expr: 'grin', bg: true, lf});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 5 + f / 30 / 120, nStoryCars: K.length};
}
