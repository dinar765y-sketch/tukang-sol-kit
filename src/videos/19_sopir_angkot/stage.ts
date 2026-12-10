// "Halte yang Sudah Dibongkar" (fiction): who / what is where per frame.
// Cast: youngman = sopir angkot (rompi kuning + topi sopir prop + setir), youngwoman = istri
// (termos teh merah), man/shopper2 = sopir lain, kid/woman/shopper = penumpang, nurse = perawat RS.
// 14 latar berpindah (lihat BANDING-19POIN.md): halte-dibongkar x3, interior x3, sisanya 1x.
// Every shot's action = the narration verb at that second.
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
    case 'berhenti': {
      // HOOK: angkot stops at the demolished halte; driver leans out, presents the empty stop.
      const [cx] = pathAt([[0, -1.2, -0.1], [Math.round(s.len * 0.45), -0.25, -0.1], [s.len, -0.25, -0.1]], lf);
      P.push({who: 'youngman', p: [cx, 0, -0.1], view: lf < s.len * 0.45 ? 'side' : 'front', dir: 1,
        ...seq(lf, [[0, 'walk', 'smirk'], [Math.round(s.len * 0.35), 'present', 'smirk']]), gaze: [0.9, 0.8, -0.6]});
      break; }
    case 'pintu':
      // Interior ECU: driver at the wheel opens the door, looks at the empty front seat.
      P.push({who: 'youngman', p: [-0.42, 0, -0.35], sit: true, inCar: true,
        ...seq(lf, [[0, 'pull', 'smirk'], [Math.round(s.len * 0.55), 'point', 'sad']]), gaze: [0.55, 0.75, -0.35]});
      break;
    case 'tanya':
      // Terminal waiting room: fellow driver points at the big clock, asking; driver shrugs.
      P.push({who: 'man', p: [-0.55, 0, -0.3], view: 'side', dir: 1, act: 'point', expr: 'surprised', gaze: [0.55, 1.0, -0.3]},
        {who: 'youngman', p: [0.55, 0, -0.3], ...seq(lf, [[0, 'shrug', 'smirk'], [Math.round(s.len * 0.6), 'present', 'proud']]),
          gaze: [-0.55, 1.0, -0.3]});
      break;
    case 'berangkat': {
      // Departing through the neon terminal gate, waving at the officer.
      const [cx] = pathAt([[0, -1.35, -0.15], [s.len, 0.3, -0.15]], lf);
      P.push({who: 'youngman', p: [cx, 0, -0.15], view: 'side', dir: 1, act: 'walk', expr: 'proud', pace: 1.15},
        {who: 'cop', p: [0.92, 0, -0.9], act: 'wave', expr: 'happy', bg: true});
      break; }
    case 'sekolah': {
      // School halte: kid runs in with backpack and hops up toward the angkot door.
      const [cx] = pathAt([[0, -1.3, 0.05], [Math.round(s.len * 0.7), 0.15, 0.05], [s.len, 0.15, 0.05]], lf);
      P.push({who: 'kid', p: [cx, 0, 0.05], view: 'side', dir: 1,
        ...seq(lf, [[0, 'lari', 'grin'], [Math.round(s.len * 0.72), 'cheer', 'happy']]), pace: 1.2},
        {who: 'youngman', p: [0.78, 0, -0.35], act: 'wave', expr: 'happy', gaze: [0.15, 0.8, 0.05]});
      break; }
    case 'pasar':
      // Night market: passengers stream past; front seat stays empty (sign on angkot).
      P.push({who: 'woman', p: [-0.95, 0, 0.1], act: 'bounce', expr: 'happy'},
        {who: 'shopper', p: [-0.35, 0, 0.28], act: 'cheer', expr: 'grin'},
        {who: 'kid', p: [0.16, 0, 0.1], act: 'wave', expr: 'happy'},
        {who: 'youngman', p: [0.82, 0, -0.4], act: 'present', expr: 'smirk', gaze: [-0.4, 0.9, 0.1]});
      break;
    case 'dialog': {
      // Interior ECU two-shot: passenger points at the empty front seat; driver shakes head, smiling.
      const gf = Math.round((T('dialog', 'menggeleng') - R.dialog) * 30);
      P.push({who: 'shopper', p: [0.52, 0, -0.3], sit: true, inCar: true, talk: lf < gf,
          ...seq(lf, [[0, 'point', 'surprised'], [gf, 'shrug', 'happy']]), gaze: [-0.52, 1.0, -0.3]},
        {who: 'youngman', p: [-0.52, 0, -0.3], sit: true, inCar: true,
          ...seq(lf, [[0, 'dengar', 'smirk'], [gf, 'tolak', 'happy']]), gaze: [0.52, 1.0, -0.3]});
      break; }
    case 'rs':
      // Hospital front: passenger gets down with a bag, nurse waves from the door.
      P.push({who: 'woman', p: [-0.35, 0, 0.0], view: 'side', dir: -1, act: 'walk', expr: 'happy'},
        {who: 'nurse', p: [0.62, 0, -0.55], act: 'wave', expr: 'happy', gaze: [-0.35, 0.9, 0]});
      break;
    case 'gang': {
      // Kampung alley: driver threads the narrow gang; resident steps aside waving.
      const [cx] = pathAt([[0, -1.25, -0.1], [s.len, 0.05, -0.1]], lf);
      P.push({who: 'youngman', p: [cx, 0, -0.1], view: 'side', dir: 1, act: 'walk', expr: 'proud', pace: 1.1},
        {who: 'grandma', p: [0.78, 0, 0.2], act: 'wave', expr: 'happy'});
      break; }
    case 'jembatan':
      // Flyover wide: tiny driver silhouette crossing above the city lights (scale extreme).
      P.push({who: 'youngman', p: [0, 0, -0.6], act: 'present', expr: 'proud', gaze: 'cam'});
      break;
    case 'klakson': {
      // Midnight at the ruins: honks twice (arm pumps), then waits, watching the empty stop.
      const hf = Math.round((T('klakson', 'membunyikan') - R.klakson) * 30);
      P.push({who: 'youngman', p: [-0.3, 0, -0.2],
        ...seq(lf, [[0, 'walk', 'sad'], [hf, 'push', 'proud'], [Math.round(s.len * 0.78), 'dengar', 'sad']]),
        gaze: [0.85, 0.85, -0.7]});
      break; }
    case 'warung':
      // Drivers' coffee stall: the others laugh and point; our driver sips, unbothered.
      P.push({who: 'man', p: [-0.85, 0, -0.15], act: 'cheer', expr: 'grin', gaze: [0.6, 0.95, -0.3]},
        {who: 'shopper2', p: [-0.2, 0, 0.15], act: 'point', expr: 'grin', gaze: [0.6, 0.95, -0.3]},
        {who: 'youngman', p: [0.62, 0, -0.3], act: 'cicip', expr: 'smirk', gaze: [-0.5, 0.95, 0]});
      break;
    case 'sepi': {
      // Empty edge-of-town road: he keeps driving alone under the moon.
      const [cx] = pathAt([[0, -1.1, -0.2], [s.len, 0.65, -0.2]], lf);
      P.push({who: 'youngman', p: [cx, 0, -0.2], view: 'side', dir: 1, act: 'tiredWalk', expr: 'tired', pace: 0.9});
      break; }
    case 'dulu':
      // Flashback golden halte (intact): wife boards last, thermos in hand, driver reaches out.
      P.push({who: 'youngwoman', p: [-0.45, 0, -0.05], view: 'side', dir: 1, act: 'walk', expr: 'happy', gaze: [0.6, 1.0, -0.35]},
        {who: 'youngman', p: [0.62, 0, -0.35], act: 'serah', expr: 'happy', gaze: [-0.45, 1.0, -0.05]});
      break;
    case 'termos':
      // Pure insert: the red thermos fills the frame.
      break;
    case 'janji':
      // Insert: tilted HALTE DIBONGKAR sign in the ruins; driver's hand touches it.
      P.push({who: 'youngman', p: [-0.85, 0, -0.15], view: 'side', dir: 1, act: 'point', expr: 'sad', gaze: [0.1, 1.0, -0.6]});
      break;
    case 'rumah': {
      // Wife's house porch: she comes out carrying the thermos and walks off.
      const [cx] = pathAt([[0, -0.55, -0.2], [s.len, 0.85, 0.0]], lf);
      P.push({who: 'youngwoman', p: [cx, 0, -0.05], view: 'side', dir: 1, act: 'walk', expr: 'happy', pace: 1.1});
      break; }
    case 'puing':
      // Last night: wife stands in the ruins waving the thermos; driver reacts.
      P.push({who: 'youngwoman', p: [0.45, 0, -0.25], act: 'wave', expr: 'happy', gaze: [-0.6, 1.0, -0.3]},
        {who: 'youngman', p: [-0.62, 0, -0.3], ...seq(lf, [[0, 'eureka', 'surprised'], [Math.round(s.len * 0.45), 'cheer', 'grin']]),
          gaze: [0.45, 1.0, -0.25]});
      break;
    case 'duduk':
      // Interior: wife finally sits in the always-empty front seat; driver proud at the wheel.
      P.push({who: 'youngman', p: [-0.52, 0, -0.3], sit: true, inCar: true, act: 'present', expr: 'proud', gaze: [0.52, 1.0, -0.3]},
        {who: 'youngwoman', p: [0.52, 0, -0.3], sit: true, inCar: true, act: 'cheer', expr: 'happy', gaze: [-0.52, 1.0, -0.3]});
      break;
    case 'garasi':
      // Pool at dawn: the last angkot comes home; they walk off side by side.
      P.push({who: 'youngman', p: [-0.42, 0, -0.1], view: 'side', dir: 1, act: 'walk', expr: 'happy'},
        {who: 'youngwoman', p: [0.35, 0, 0.05], view: 'side', dir: 1, act: 'walk', expr: 'happy'});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 23.5 + f / 30 / 120, nStoryCars: K.length};
}
