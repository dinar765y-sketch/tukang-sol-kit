// "Peternak Lebah yang Dikejar Lebahnya Sendiri" (fiction, comedy): who / what is where per frame.
// One shared stage redressed per shot (see set.tsx) into 9 physically different places:
// apiary -> village road -> market -> flower garden -> river -> rooftop -> neighbour yard
// -> kitchen -> purple garden -> honey shop. Cast: rancher = beekeeper (fedora, vest,
// moustache + veil prop in set), shopper/kid = market, oldman/kakek = neighbours,
// cop = village police, woman/youngman = buyers. Every shot's action = narration verb.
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
    case 'larikejar': {
      // HOOK: full sprint through the apiary, bee cloud chasing behind.
      const [cx] = pathAt([[0, -1.35, -0.25], [s.len, 0.25, -0.25]], lf);
      P.push({who: 'rancher', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.3, sweat: true});
      break; }
    case 'laritawa': {
      // Still laughing at full sprint, one bee riding near his nose.
      const [cx] = pathAt([[0, -1.15, -0.2], [s.len, 0.35, -0.2]], lf);
      P.push({who: 'rancher', p: [cx, 0, -0.2], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.25});
      break; }
    case 'sarangmarah':
      // Why is his own hive angry: he lifts the lid, bees explode out around his head.
      P.push({who: 'rancher', p: [-0.55, 0, -0.25], view: 'side', dir: 1, act: 'angkat', expr: 'surprised', sweat: true});
      break;
    case 'pasarlaris':
      // Yet his honey sells out at the market: hawking a big jar, buyers cheering.
      P.push({who: 'rancher', p: [-0.55, 0, -0.25], act: 'jaja', expr: 'proud', gaze: 'cam'},
        {who: 'woman', p: [0.55, 0, -0.55], act: 'cheer', expr: 'happy', gaze: [-0.55, 1.1, -0.25]},
        {who: 'kid', p: [0.92, 0, -1.0], act: 'bounce', expr: 'grin', bg: true});
      break;
    case 'angkatsarang':
      // Heaving the big hive box up toward his head (prop follows the lift in set).
      P.push({who: 'rancher', p: [-0.3, 0, -0.25], view: 'side', dir: 1, act: 'angkat', expr: 'proud', sweat: true});
      break;
    case 'larikebun': {
      // Sprinting through the flower garden with the hive on his head.
      const [cx] = pathAt([[0, -1.3, -0.25], [s.len, 0.3, -0.25]], lf);
      P.push({who: 'rancher', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.3, sweat: true});
      break; }
    case 'sungai': {
      // Splashing straight across the river, hive still on his head.
      const [cx] = pathAt([[0, -1.3, -0.25], [s.len, 0.35, -0.25]], lf);
      P.push({who: 'rancher', p: [cx, 0, -0.25], view: 'side', dir: 1,
        ...seq(lf, [[0, 'lari', 'grin'], [Math.round(s.len * 0.35), 'bounce', 'surprised'], [Math.round(s.len * 0.75), 'lari', 'grin']]),
        pace: 1.2, sweat: true});
      break; }
    case 'atap': {
      // Running along the rooftop ridge, bee cloud below the eaves, kid pointing.
      const [cx] = pathAt([[0, -1.25, -0.55], [s.len, 0.45, -0.55]], lf);
      P.push({who: 'rancher', p: [cx, 1.58, -0.55], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.25, sweat: true},
        {who: 'kid', p: [0.66, 0, -0.2], act: 'point', expr: 'surprised', gaze: [-0.4, 2.2, -0.55]});
      break; }
    case 'pasarasap':
      // Swinging the bee smoker in huge arcs, smoke filling the market stall.
      P.push({who: 'rancher', p: [-0.45, 0, -0.25], view: 'side', dir: 1, act: 'sapu', expr: 'proud', sweat: true},
        {who: 'shopper', p: [0.55, 0, -0.95], act: 'dengar', expr: 'worried', bg: true, gaze: [-0.45, 1.0, -0.25]});
      break;
    case 'pasarteriak': {
      // Market chaos: mother fleeing with her basket, kid bouncing laughing, hero behind.
      const [cx] = pathAt([[0, -1.3, -0.2], [s.len, 0.3, -0.2]], lf);
      const [hx] = pathAt([[0, -1.7, -0.85], [s.len, -0.35, -0.85]], lf);
      P.push({who: 'shopper', p: [cx, 0, -0.2], view: 'side', dir: 1, act: 'lari', expr: 'surprised', pace: 1.15},
        {who: 'kid', p: [0.52, 0, -0.65], act: 'bounce', expr: 'grin'},
        {who: 'rancher', p: [hx, 0, -0.85], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.2, bg: true});
      break; }
    case 'tetangga':
      // Neighbours think he is mad: big pointing, hero shrugging and backing off.
      P.push({who: 'oldman', p: [-0.75, 0, -0.45], view: 'side', dir: 1, act: 'point', expr: 'angry', gaze: [0.6, 1.0, -0.25]},
        {who: 'kakek', p: [-0.15, 0, -0.85], act: 'dengar', expr: 'surprised', bg: true},
        {who: 'rancher', p: [0.65, 0, -0.25], act: 'shrug', expr: 'worried', sweat: true, gaze: [-0.75, 1.0, -0.45]});
      break;
    case 'polkabur': {
      // Village police asks questions; hero winks, shrugs, then bolts out of frame.
      const [cx] = pathAt([[0, -0.42, -0.25], [Math.round(s.len * 0.45), -0.42, -0.25], [s.len, 1.02, -0.25]], lf);
      P.push({who: 'rancher', p: [cx, 0, -0.25], view: 'side', dir: 1,
        ...seq(lf, [[0, 'shrug', 'smirk'], [Math.round(s.len * 0.45), 'lari', 'grin']]), pace: 1.35, sweat: true},
        {who: 'cop', p: [0.45, 0, -1.0], view: 'side', dir: -1,
          ...seq(lf, [[0, 'talk', 'angry'], [Math.round(s.len * 0.6), 'point', 'surprised']]),
          gaze: [-0.42, 1.0, -0.25]});
      break; }
    case 'peras':
      // Squeezing the honey frame with both hands, honey streaming into the bowl.
      P.push({who: 'rancher', p: [-0.6, 0, -0.25], view: 'side', dir: 1, sweat: true,
        ...seq(lf, [[0, 'pull', 'proud'], [Math.round(s.len * 0.5), 'dig', 'grin']]),
        gaze: [0.35, 0.8, -0.4]});
      break;
    case 'cicipcatat':
      // Tasting one drop, eyes closed, beside the big flavour notebook.
      P.push({who: 'rancher', p: [-0.32, 0, -0.25], act: 'cicip', expr: 'grin', gaze: 'cam'});
      break;
    case 'nahpindah':
      // Nah: he moves the hive to a different flower garden every single day.
      P.push({who: 'rancher', p: [-0.55, 0, -0.25], view: 'side', dir: 1,
        ...seq(lf, [[0, 'angkat', 'proud'], [Math.round(s.len * 0.55), 'tanam', 'grin']]), sweat: true});
      break;
    case 'nahrasa':
      // Pure insert: honey jar labelled RASA BEDA, bee on the lid.
      break;
    case 'botolrasa':
      // Pure insert: three jars, Monday melati / Tuesday mango / Wednesday coffee.
      break;
    case 'lebahpulang':
      // Dusk: the bee cloud streams home into the new hive by itself.
      P.push({who: 'rancher', p: [-0.7, 0, -0.25],
        ...seq(lf, [[0, 'present', 'proud'], [Math.round(s.len * 0.55), 'wave', 'grin']]),
        gaze: [0.55, 1.1, -0.5]});
      break;
    case 'tokoantre':
      // Buyers queue at the honey shop; he hawks, then cheers with the last jar.
      P.push({who: 'rancher', p: [-0.65, 0, -0.3],
        ...seq(lf, [[0, 'jaja', 'proud'], [Math.round(s.len * 0.65), 'cheer', 'grin']]), gaze: 'cam'},
        {who: 'woman', p: [0.35, 0, -0.55], act: 'cheer', expr: 'happy', gaze: [-0.65, 1.1, -0.3]},
        {who: 'youngman', p: [0.68, 0, -1.0], act: 'bounce', expr: 'happy', bg: true});
      break;
    case 'akhirlari': {
      // Outcome: still sprinting from his bees every morning, village cheering.
      const [cx] = pathAt([[0, -1.35, -0.25], [s.len, 0.15, -0.25]], lf);
      P.push({who: 'rancher', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'lari', expr: 'grin', pace: 1.3, sweat: true},
        {who: 'woman', p: [0.55, 0, -0.95], act: 'cheer', expr: 'happy', gaze: [-0.5, 1.0, -0.25]},
        {who: 'kid', p: [1.02, 0, -1.05], act: 'bounce', expr: 'grin', bg: true});
      break; }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 7 + f / 30 / 120, nStoryCars: K.length};
}
