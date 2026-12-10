// "Porter yang Menggendong Kulkas ke Puncak Gunung" (fiction, comedy-tense):
// who / what is where per frame. One shared stage redressed per shot (see set.tsx)
// into 9 physically different places: narrow pine trail -> basecamp -> dawn steps ->
// pine forest -> suspension bridge over river -> rainy cliff -> monkey post ->
// summit warung (outside/inside) -> final slope -> descent trail.
// Cast: rancher = porter (brown wide hat, moustache, red scarf prop in set),
// man = light-load porter (contrast), youngman/woman/kid = hikers,
// shopper = warung mother. Monkeys are animated set props (not human rigs).
// Every shot's action = the narration verb at that second; the red fridge is
// carried on his back (set prop tracking his path) in every porter shot.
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
    case 'hookgendong': {
      // HOOK: alone on a narrow trail, giant red fridge swaying on his back.
      const [cx] = pathAt([[0, -1.15, -0.25], [s.len, 0.35, -0.25]], lf);
      P.push({who: 'rancher', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'tiredWalk', expr: 'tired', pace: 0.95, sweat: true});
      break; }
    case 'barangringan': {
      // Why not rice/gas/light stuff: light porter strolls past, hiker shrugs.
      const [cx] = pathAt([[0, -1.3, -0.15], [s.len, -0.1, -0.15]], lf);
      const [mx] = pathAt([[0, 0.05, -0.95], [s.len, 0.78, -0.95]], lf);
      P.push({who: 'rancher', p: [cx, 0, -0.15], view: 'side', dir: 1, act: 'tiredWalk', expr: 'tired', pace: 0.9, sweat: true},
        {who: 'man', p: [mx, 0, -0.95], view: 'side', dir: 1, act: 'walk', expr: 'grin', pace: 1.05, bg: true},
        {who: 'youngman', p: [0.48, 0, -0.35], act: 'shrug', expr: 'surprised', gaze: [-0.6, 1.1, -0.15]});
      break; }
    case 'ikatbasecamp':
      // Tying the fridge on: crouch, then haul the strap with his whole body.
      P.push({who: 'rancher', p: [-0.38, 0, -0.2], view: 'side', dir: 1, sweat: true,
        ...seq(lf, [[0, 'crouch', 'tired'], [Math.round(s.len * 0.45), 'pull', 'worried'], [Math.round(s.len * 0.8), 'tired', 'proud']]),
        gaze: [0.35, 0.9, -0.3]});
      break;
    case 'naikfajar': {
      // Up the dawn stone steps before sunrise, fridge swaying.
      const [cx] = pathAt([[0, -1.2, -0.25], [s.len, 0.25, -0.25]], lf);
      P.push({who: 'rancher', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'panjat', expr: 'tired', pace: 0.95, sweat: true});
      break; }
    case 'hutanpinus': {
      // Ducking deep under pine branches, fridge smashing through.
      const [cx] = pathAt([[0, -1.25, -0.2], [s.len, 0.2, -0.2]], lf);
      P.push({who: 'rancher', p: [cx, 0, -0.2], view: 'side', dir: 1, pace: 0.9, sweat: true,
        ...seq(lf, [[0, 'tiredWalk', 'tired'], [Math.round(s.len * 0.4), 'crouch', 'worried'], [Math.round(s.len * 0.75), 'tiredWalk', 'tired']])});
      break; }
    case 'miringkulkas':
      // ECU insert: fridge tilting left-right between rocks (set prop hero).
      break;
    case 'jembatan': {
      // Suspension bridge: gripping the rope, whole bridge swaying.
      const [cx] = pathAt([[0, -1.25, -0.25], [s.len, 0.3, -0.25]], lf);
      P.push({who: 'rancher', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'push', expr: 'worried', pace: 0.8, sweat: true});
      break; }
    case 'taligoyang': {
      // MCU: body leaning against the sway, hands on the rope.
      const [cx] = pathAt([[0, -0.7, -0.2], [s.len, 0.15, -0.2]], lf);
      P.push({who: 'rancher', p: [cx, 0, -0.2], view: 'side', dir: 1, act: 'push', expr: 'surprised', pace: 0.75, sweat: true});
      break; }
    case 'hujantebing': {
      // Rainy cliff climb, fridge on his back.
      const [cx] = pathAt([[0, -1.1, -0.25], [s.len, 0.2, -0.25]], lf);
      P.push({who: 'rancher', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'panjat', expr: 'worried', pace: 0.9, sweat: true});
      break; }
    case 'terpeleset':
      // Slip! Falls to a crouch, shoulder catches the fridge, pushes it upright.
      P.push({who: 'rancher', p: [-0.3, 0, -0.2], view: 'side', dir: 1, sweat: true,
        ...seq(lf, [[0, 'crouch', 'surprised'], [Math.round(s.len * 0.5), 'push', 'worried'], [Math.round(s.len * 0.82), 'tired', 'tired']]),
        gaze: [0.3, 0.8, -0.2]});
      break;
    case 'monyetkejar': {
      // Running with the fridge, monkeys chasing (set props).
      const [cx] = pathAt([[0, -1.35, -0.2], [s.len, 0.45, -0.2]], lf);
      P.push({who: 'rancher', p: [cx, 0, -0.2], view: 'side', dir: 1, act: 'lari', expr: 'surprised', pace: 1.25, sweat: true});
      break; }
    case 'pospisang':
      // At the post: monkey grabs the banana off the fridge strap; he shoves away.
      P.push({who: 'rancher', p: [-0.62, 0, -0.2], view: 'side', dir: 1, sweat: true,
        ...seq(lf, [[0, 'tolak', 'angry'], [Math.round(s.len * 0.55), 'angkat', 'worried']]),
        gaze: [0.5, 1.0, -0.3]});
      break;
    case 'nahkosong':
      // Nah: warung mother opens the fridge — completely EMPTY. Hiker shocked.
      P.push({who: 'rancher', p: [-0.85, 0, -0.3], act: 'present', expr: 'proud', gaze: [0.25, 1.0, -0.4]},
        {who: 'shopper', p: [0.85, 0, -0.45], view: 'side', dir: -1,
          ...seq(lf, [[0, 'pull', 'surprised'], [Math.round(s.len * 0.55), 'cheer', 'happy']]),
          gaze: [0.2, 1.0, -0.4]},
        {who: 'kid', p: [1.02, 0, -0.85], act: 'bounce', expr: 'surprised', bg: true});
      break;
    case 'lemarimonyet':
      // Monkey hauls on the fridge handle with its whole body; door won't budge.
      P.push({who: 'rancher', p: [-0.8, 0, -0.3], act: 'proud', expr: 'grin', gaze: [0.45, 0.9, -0.35]},
        {who: 'woman', p: [1.05, 0, -0.7], act: 'cheer', expr: 'happy', bg: true, gaze: [0.3, 0.9, -0.35]});
      break;
    case 'curimakanan': {
      // Flashback night: monkey steals food, warung mother chases it.
      const [cx] = pathAt([[0, -1.2, -0.35], [s.len, 0.5, -0.35]], lf);
      P.push({who: 'shopper', p: [cx, 0, -0.35], view: 'side', dir: 1, act: 'lari', expr: 'angry', pace: 1.2});
      break; }
    case 'kotakterkunci':
      // ECU insert: chain + padlock on the fridge handle (set prop hero).
      break;
    case 'dorongtanjakan': {
      // Pushing the fridge up the last steep slope, whole body leaning in.
      const [cx] = pathAt([[0, -1.25, -0.2], [s.len, 0.25, -0.2]], lf);
      P.push({who: 'rancher', p: [cx, 0, -0.2], view: 'side', dir: 1, act: 'push', expr: 'tired', pace: 0.85, sweat: true});
      break; }
    case 'angkatmasuk':
      // Lifting the fridge through the warung door; hikers cheer.
      P.push({who: 'rancher', p: [-0.45, 0, -0.25], view: 'side', dir: 1, act: 'angkat', expr: 'grin', sweat: true},
        {who: 'youngman', p: [0.62, 0, -0.55], act: 'cheer', expr: 'happy', gaze: [-0.3, 1.2, -0.25]},
        {who: 'kid', p: [0.98, 0, -0.9], act: 'bounce', expr: 'happy', bg: true});
      break;
    case 'warungramai':
      // Night: packed warung, mother serving, monkey peering through the window.
      P.push({who: 'shopper', p: [-0.75, 0, -0.4], view: 'side', dir: 1, act: 'serah', expr: 'happy', gaze: [0.1, 0.9, -0.4]},
        {who: 'youngman', p: [0.02, 0, -0.55], act: 'cheer', expr: 'happy', gaze: [-0.6, 1.0, -0.4]},
        {who: 'rancher', p: [0.95, 0, -0.35], act: 'cicip', expr: 'grin', gaze: [0.2, 0.9, -0.4]});
      break;
    case 'turunrusak': {
      // Irony: descending with a broken fridge, door flapping every step.
      const [cx] = pathAt([[0, -1.2, -0.25], [s.len, 0.35, -0.25]], lf);
      P.push({who: 'rancher', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'tiredWalk', expr: 'tired', pace: 0.95, sweat: true});
      break; }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 5 + f / 30 / 120, nStoryCars: K.length};
}
