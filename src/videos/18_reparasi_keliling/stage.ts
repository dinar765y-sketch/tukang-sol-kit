// "Tukang Reparasi yang Menolak Bayaran" (fiction): who / what is where per frame.
// Journey across 12 distinct locations (see BANDING-19POIN.md): bengkel -> gang -> dapur -> pasar loak ->
// sekolah -> warung kopi -> teras -> jembatan -> sawah (nah) -> rumah tua -> dalam rumah -> halaman.
// Cast: mechanic = tukang reparasi (overall biru + topi), grandma = ibu, woman = pelanggan dapur,
// oldman = pedagang loak, teacher+kid+paperboy = sekolah, man = pemilik warung kopi, kid = anak teras.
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
    case 'bengkel': {
      // HOOK: mechanic refuses the envelope on his workbench, points at the GRATIS note.
      const pf = Math.round((T('bengkel', 'menolak') - R.bengkel) * 30);
      P.push({who: 'mechanic', p: [-0.55, 0, -0.05], view: 'side', dir: 1,
        ...seq(lf, [[0, 'present', 'proud'], [pf, 'tolak', 'smirk']]), gaze: [0.85, 0.98, -0.78]});
      break; }
    case 'gang': {
      // Pushes his bicycle (toolbox on the rack) through the narrow kampung alley.
      const [cx, cz] = pathAt([[0, -1.25, -0.25], [s.len, 1.05, -0.25]], lf);
      P.push({who: 'mechanic', p: [cx, 0, cz], view: 'side', dir: 1, act: 'push', expr: 'proud', pace: 1.1});
      break; }
    case 'tanya':
      // ECU: the question — he thinks, then points at the UJUNG DESA sign.
      P.push({who: 'mechanic', p: [-0.35, 0, -0.3],
        ...seq(lf, [[0, 'think', 'worried'], [Math.round(s.len * 0.55), 'point', 'surprised']]),
        gaze: [0.75, 1.6, -1.2]});
      break;
    case 'dapur':
      // Crouches at the oil stove, turns its screw; the customer watches.
      P.push({who: 'mechanic', p: [-0.55, 0, -0.2], view: 'side', dir: 1, act: 'putar_kunci', expr: 'proud',
          gaze: [0.2, 0.65, -0.45]},
        {who: 'woman', p: [0.9, 0, -0.75], act: 'present', expr: 'worried', gaze: [-0.55, 0.9, -0.2]});
      break;
    case 'api':
      // ECU stove: blue flame blooms; mechanic throws a hand up, satisfied.
      P.push({who: 'mechanic', p: [-0.85, 0, -0.15], view: 'side', dir: 1,
        ...seq(lf, [[0, 'putar_kunci', 'proud'], [Math.round(s.len * 0.5), 'angkat', 'grin']]),
        gaze: [0.15, 0.75, -0.5]});
      break;
    case 'pasar':
      // Rummages crouched through the scrap pile; the seller hawks behind.
      P.push({who: 'mechanic', p: [-0.45, 0, -0.15], view: 'side', dir: 1,
          ...seq(lf, [[0, 'crouch', 'worried'], [Math.round(s.len * 0.5), 'pull', 'proud']]),
          gaze: [0.25, 0.45, -0.5]},
        {who: 'oldman', p: [1.0, 0, -0.9], act: 'jaja', expr: 'grin', bg: true});
      break;
    case 'gigi':
      // Pure insert: the found gear fills the frame, price label readable.
      break;
    case 'sekolah': {
      // Lifts the wall clock back up; teacher + kids cheer when the hands move.
      const cf = Math.round((T('sekolah', 'bersorak') - R.sekolah) * 30);
      P.push({who: 'mechanic', p: [-0.65, 0, -0.35], view: 'side', dir: 1,
          ...seq(lf, [[0, 'angkat', 'proud'], [cf, 'present', 'grin']]), gaze: [-0.65, 2.0, -1.8]},
        {who: 'teacher', p: [0.8, 0, -0.65], ...seq(lf, [[0, 'present', 'worried'], [cf, 'cheer', 'happy']])},
        {who: 'kid', p: [0.2, 0, 0.2], ...seq(lf, [[0, 'bounce', 'surprised'], [cf, 'cheer', 'grin']])},
        {who: 'paperboy', p: [0.88, 0, 0.15], ...seq(lf, [[0, 'bounce', 'happy'], [cf + 6, 'cheer', 'grin']])});
      break; }
    case 'warung': {
      // The one dialogue: coffee-shop owner asks; mechanic just smiles and sips.
      const sf = Math.round((T('warung', 'tersenyum') - R.warung) * 30);
      P.push({who: 'man', p: [-0.7, 0, -0.35], view: 'side', dir: 1, talk: lf < sf,
          ...seq(lf, [[0, 'talk', 'smug'], [sf, 'shrug', 'surprised']]), gaze: [0.55, 1.0, -0.3]},
        {who: 'mechanic', p: [0.55, 0, -0.3],
          ...seq(lf, [[0, 'dengar', 'smirk'], [sf, 'cicip', 'happy']]), gaze: [-0.7, 1.0, -0.35]});
      break; }
    case 'teras':
      // Pumps the child's bicycle tyre on the terrace; the kid bounces.
      P.push({who: 'mechanic', p: [-0.55, 0, -0.15], view: 'side', dir: 1, act: 'ketuk', expr: 'proud',
          gaze: [0.15, 0.5, -0.45]},
        {who: 'kid', p: [0.85, 0, -0.1], act: 'bounce', expr: 'grin'});
      break;
    case 'jembatan': {
      // Travel: pushes the bicycle across the bamboo bridge toward the sawah.
      const [cx, cz] = pathAt([[0, -1.35, -0.3], [s.len, 1.15, -0.3]], lf);
      P.push({who: 'mechanic', p: [cx, 0, cz], view: 'side', dir: 1, act: 'push', expr: 'proud', pace: 1.1});
      break; }
    case 'nah':
      // REVEAL at the sawah edge, ECU: reads the family photo from his pocket, moved.
      P.push({who: 'mechanic', p: [-0.2, 0, -0.3],
        ...seq(lf, [[0, 'baca', 'happy'], [Math.round(s.len * 0.6), 'present', 'proud']]),
        gaze: [0.15, 0.85, -0.1]});
      break;
    case 'ketuk':
      // Dusk: knocks on the old house's big wooden door, bicycle leaning nearby.
      P.push({who: 'mechanic', p: [-0.35, 0, -0.25], view: 'side', dir: 1, act: 'ketuk', expr: 'happy',
        gaze: [0.55, 1.2, -1.1]});
      break;
    case 'pintu':
      // Mother opens the door with a lit oil lamp; he lifts his toolbox.
      P.push({who: 'grandma', p: [0.5, 0, -0.75], act: 'wave', expr: 'happy', gaze: [-0.65, 1.0, -0.25]},
        {who: 'mechanic', p: [-0.65, 0, -0.25], view: 'side', dir: 1, act: 'angkat', expr: 'grin',
          gaze: [0.5, 1.0, -0.75]});
      break;
    case 'radio':
      // Inside: turns the wooden radio's knob until the old song plays; mother watches.
      P.push({who: 'mechanic', p: [-0.6, 0, -0.3], view: 'side', dir: 1, act: 'putar_kunci', expr: 'proud',
          gaze: [0.3, 1.0, -0.6]},
        {who: 'grandma', p: [0.82, 0, -0.9], act: 'present', expr: 'happy', bg: true});
      break;
    case 'teh':
      // Mother pours hot tea; he sips.
      P.push({who: 'grandma', p: [-0.65, 0, -0.35], view: 'side', dir: 1, act: 'siram', expr: 'happy',
          gaze: [0.1, 0.8, -0.5]},
        {who: 'mechanic', p: [0.6, 0, -0.3], act: 'cicip', expr: 'happy', gaze: [-0.65, 1.0, -0.35]});
      break;
    case 'amplop': {
      // Mother slips the envelope toward the toolbox; he pushes it back, takes the food parcel.
      const tf = Math.round((T('amplop', 'mendorongnya') - R.amplop) * 30);
      const af = Math.round((T('amplop', 'mengambil') - R.amplop) * 30);
      P.push({who: 'grandma', p: [-0.75, 0, -0.35], view: 'side', dir: 1, act: 'serah', expr: 'happy',
          gaze: [0.45, 1.0, -0.3]},
        {who: 'mechanic', p: [0.45, 0, -0.3],
          ...seq(lf, [[0, 'dengar', 'smirk'], [tf, 'tolak', 'smirk'], [af, 'angkat', 'grin']]),
          gaze: [-0.75, 1.0, -0.35]});
      break; }
    case 'pulang': {
      // Outcome: rides/pushes home at night with the parcel, mother waves from the lit door.
      const [cx, cz] = pathAt([[0, -0.95, -0.25], [s.len, 1.25, -0.25]], lf);
      P.push({who: 'mechanic', p: [cx, 0, cz], view: 'side', dir: 1,
          ...seq(lf, [[0, 'wave', 'grin'], [Math.round(s.len * 0.35), 'push', 'happy']]), pace: 1.05},
        {who: 'grandma', p: [-1.15, 0, -0.95], act: 'wave', expr: 'happy', bg: true});
      break; }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 7 + f / 30 / 90, nStoryCars: K.length};
}
