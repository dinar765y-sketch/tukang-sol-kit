// "Tukang Kunci yang Menolak Membuka Satu Pintu" (FIKSI): who / what is where per frame.
// One shared stage redressed per shot (see set.tsx): door/lock near z=-1.6, subjects near origin, camera on +z.
// Cast: montir = tukang kunci (hijau+topi oranye), shopper2 = cucu (jas marun), grandma = nenek, cop, woman = klien.
// Anchors: lock plate [0.62,1.02,-0.55] (buka/dengar/pasang), toolbox [0,0,-0.15] (angkat), door centre x=0.55.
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
    case 'buka':
      // HOOK: montir memutar kunci (putar_kunci) di plat kunci besar; klien lega cheer di belakang.
      P.push({who: 'montir', p: [-0.3, 0, -0.55], act: 'putar_kunci', expr: 'proud', gaze: [0.62, 1.02, -0.55]},
        {who: 'woman', p: [-1.05, 0, -1.05], ...seq(lf, [[0, 'present', 'surprised'], [40, 'cheer', 'happy']])});
      break;
    case 'tolak':
      // ...tapi satu pintu ia TOLAK: kedua telapak mendorong, kepala menggeleng; cucu menyodorkan uang.
      P.push({who: 'montir', p: [-0.42, 0, -0.45], act: 'tolak', expr: 'angry'},
        {who: 'shopper2', p: [0.6, 0, -0.65], act: 'present', expr: 'smirk', gaze: [-0.55, 1.2, -0.45]});
      break;
    case 'tanya':
      // Tangannya BERHENTI: mulai memutar lalu membeku think, menatap plat kunci buatannya.
      P.push({who: 'montir', p: [-0.3, 0, -0.5], ...seq(lf, [[0, 'putar_kunci', 'neutral'], [34, 'think', 'worried']]), gaze: [0.62, 1.02, -0.55]});
      break;
    case 'angkat':
      // Pagi: MENGANGKAT kotak perkakas berat (angkat, kotak ikut naik di set.tsx).
      P.push({who: 'montir', p: [-0.35, 0, -0.55], act: 'angkat', expr: 'proud', sweat: true},
        {who: 'youngman', p: [1.15, 0, -1.15], act: 'wave', expr: 'happy', bg: true});
      break;
    case 'keliling': {
      // Berkeliling gang (walk) menuju pintu klien yang melambai; akhir shot mulai memutar kunci.
      const [cx, cz] = pathAt([[0, -1.55, -0.55], [Math.round(s.len * 0.72), 0.05, -0.55], [s.len, 0.05, -0.55]], lf);
      P.push({who: 'montir', p: [cx, 0, cz], ...seq(lf, [[0, 'walk', 'happy'], [Math.round(s.len * 0.74), 'putar_kunci', 'proud']]), pace: 1.35, gaze: [0.85, 1.02, -0.6]},
        {who: 'woman', p: [1.35, 0, -0.95], ...seq(lf, [[0, 'wave', 'worried'], [Math.round(s.len * 0.7), 'cheer', 'happy']])});
      break; }
    case 'panggil': {
      // Malam: pria BERLARI memanggil, lalu menunjuk (point) pintu rumah tua sambil bicara.
      const [cx, cz] = pathAt([[0, 2.1, -0.9], [Math.round(s.len * 0.45), 0.95, -0.65], [s.len, 0.95, -0.65]], lf);
      P.push({who: 'shopper2', p: [cx, 0, cz], talk: lf > s.len * 0.45, ...seq(lf, [[0, 'lari', 'worried'], [Math.round(s.len * 0.48), 'point', 'worried']]), gaze: [-0.75, 1.2, -0.5]},
        {who: 'montir', p: [-0.75, 0, -0.5], ...seq(lf, [[0, 'idle', 'surprised'], [Math.round(s.len * 0.5), 'dengar', 'worried']]), gaze: [0.95, 1.2, -0.65]});
      break; }
    case 'dengar':
      // Berlutut (crouch) -> MENDENGARKAN bunyi kunci (dengar) -> berdiri MENGGELENG (tolak).
      P.push({who: 'montir', p: [-0.3, 0, -0.5], ...seq(lf, [[0, 'crouch', 'neutral'], [36, 'dengar', 'surprised'], [84, 'tolak', 'angry']]), gaze: [0.62, 1.02, -0.55]},
        {who: 'shopper2', p: [1.25, 0, -0.95], ...seq(lf, [[0, 'cross', 'angry'], [84, 'point', 'angry']])});
      break;
    case 'bentak':
      // Dialog: pria membentak (talk+point) sambil uang terangkat, lalu MENGETUK pintu keras (ketuk).
      P.push({who: 'shopper2', p: [0.45, 0, -0.55], talk: lf < Math.round(s.len * 0.45), ...seq(lf, [[0, 'point', 'angry'], [Math.round(s.len * 0.45), 'ketuk', 'angry']]), gaze: [-0.95, 1.2, -0.6]},
        {who: 'montir', p: [-0.75, 0, -0.6], act: 'cross', expr: 'angry', gaze: [0.55, 1.2, -0.55]});
      break;
    case 'hadang':
      // Pria MENDORONG (push); tukang kunci MENGHADANG pintu, tangan terentang (tolak).
      P.push({who: 'montir', p: [0.15, 0, -0.75], act: 'tolak', expr: 'angry'},
        {who: 'shopper2', p: [-0.85, 0, -0.5], ...seq(lf, [[0, 'push', 'angry'], [Math.round(s.len * 0.55), 'point', 'angry']]), gaze: [0.15, 1.2, -0.75]});
      break;
    case 'pasang':
      // FLASHBACK jawaban: ia MEMASANG kunci itu sendiri (putar_kunci) untuk nenek.
      P.push({who: 'montir', p: [-0.3, 0, -0.55], act: 'putar_kunci', expr: 'proud', gaze: [0.62, 1.02, -0.55]},
        {who: 'grandma', p: [-1.0, 0, -1.0], ...seq(lf, [[0, 'present', 'happy'], [60, 'cheer', 'happy']])});
      break;
    case 'pesan':
      // Nenek berpesan (talk+point ke papan JANGAN DIBUKA); tukang kunci mendengarkan (dengar).
      P.push({who: 'grandma', p: [-0.58, 0, -0.55], talk: true, ...seq(lf, [[0, 'talk', 'worried'], [30, 'point', 'worried']]), gaze: [0.8, 1.2, -0.55]},
        {who: 'montir', p: [0.65, 0, -0.55], act: 'dengar', expr: 'neutral', gaze: [-0.7, 1.2, -0.55]});
      break;
    case 'sembunyi':
      // Di dalam: nenek BERSEMBUNYI berjongkok di balik meja, mendengarkan ketukan.
      P.push({who: 'grandma', p: [0.4, 0, -0.65], ...seq(lf, [[0, 'crouch', 'worried'], [40, 'dengar', 'worried']]), gaze: [1.1, 1.1, -1.2]});
      break;
    case 'pensiun':
      // FLASHBACK: cucu MENGANGKAT amplop pensiun (angkat/present); nenek menolak (tolak).
      P.push({who: 'shopper2', p: [0.6, 0, -0.55], ...seq(lf, [[0, 'angkat', 'smirk'], [42, 'present', 'smug']]), gaze: [-0.95, 1.2, -0.6]},
        {who: 'grandma', p: [-0.75, 0, -0.6], act: 'tolak', expr: 'sad', gaze: [0.75, 1.2, -0.55]});
      break;
    case 'kode':
      // MENGETUK tiga kali, kode rahasia (ketuk + gelembung TOK TOK TOK di set).
      P.push({who: 'montir', p: [-0.15, 0, -0.5], act: 'ketuk', expr: 'neutral', gaze: [0.75, 1.3, -1.2]},
        {who: 'shopper2', p: [1.3, 0, -1.05], act: 'cross', expr: 'angry'});
      break;
    case 'polisi': {
      // Memanggil polisi (wave+point); polisi datang berjalan (walk) dari ujung gang.
      const [cx, cz] = pathAt([[0, 2.2, -1.0], [s.len, 1.05, -0.7]], lf);
      P.push({who: 'montir', p: [-0.85, 0, -0.5], ...seq(lf, [[0, 'wave', 'worried'], [Math.round(s.len * 0.5), 'point', 'angry']]), gaze: [1.05, 1.2, -0.7]},
        {who: 'cop', p: [cx, 0, cz], act: 'walk', expr: 'angry', pace: 1.4, gaze: [-0.85, 1.2, -0.5]});
      break; }
    case 'kabur': {
      // Pria KABUR (lari); polisi menunjuk, tukang kunci menghadang sisa jalan.
      const [cx, cz] = pathAt([[0, 0.35, -0.6], [s.len, 2.6, -1.1]], lf);
      P.push({who: 'shopper2', p: [cx, 0, cz], act: 'lari', expr: 'worried', pace: 1.5, sweat: true},
        {who: 'cop', p: [-0.95, 0, -0.55], act: 'point', expr: 'angry', gaze: [1.2, 1.1, -0.8]},
        {who: 'montir', p: [-1.7, 0, -1.35], act: 'tolak', expr: 'angry', bg: true});
      break; }
    case 'serah':
      // Pintu terbuka dari dalam: nenek MENYERAHKAN kunci cadangan (serah); tukang kunci menerima (present).
      P.push({who: 'grandma', p: [-0.62, 0, -0.6], act: 'serah', expr: 'happy', gaze: [0.75, 1.2, -0.55]},
        {who: 'montir', p: [0.62, 0, -0.55], ...seq(lf, [[0, 'present', 'surprised'], [44, 'proud', 'happy']]), gaze: [-0.75, 1.2, -0.6]});
      break;
    case 'papan':
      // Penutup fajar: papan aturan besar; tukang kunci bangga (proud), nenek melambai.
      P.push({who: 'montir', p: [-0.58, 0, -0.5], ...seq(lf, [[0, 'present', 'happy'], [70, 'proud', 'happy']]), gaze: 'cam'},
        {who: 'grandma', p: [0.78, 0, -0.7], act: 'wave', expr: 'happy'});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 19 + f / 30 / 120, nStoryCars: K.length};
}
