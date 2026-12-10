// "Sumur di Musim Hujan" (FIKSI, 03_sumur): dongeng karma Pak Karto menggali
// sumur di musim hujan, ditertawakan Lurah/ibu warung/pemuda, kemarau 100 hari
// membuktikan dia benar, jerigen Lurah diisi, papan GRATIS. BAWA EMBER SENDIRI.
// Cast engine (tanpa edit engine; kostum khas = overlay di set.tsx):
// kakek=Karto (peci hitam+batik coklat, kurus bungkuk), magee=Lurah (safari
// coklat+selempang kuning-hijau, lebar), baker=Bu Sri (daster pink+kerudung),
// teman=pemuda (kaos oranye+cap terbalik — BUKAN biru, air satu-satunya biru),
// paperboy=anak SD merah-putih kecil, rancher/teacher/ratna/oldman=warga.
// GERBANG AKSI: tiap shot badan penuh+prop, ancang-ancang+lanjutan, reaksi
// tokoh lain; gestur tangan bukan aksi utama. Prop bergerak di set.tsx.
import {TOTAL, shotAt, SHOT_REAL as R, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  const L = s.len, q = (u: number) => Math.round(L * u);
  switch (s.name) {
    case 'hook': {
      // Karto menggali besar di lubang (cangkul+tanah beterbangan di set),
      // warga melingkar tertawa: Lurah bounce+cheer, anak menunjuk melompat.
      P.push(
        {who: 'kakek', p: [-0.58, 0, -0.25], view: 'side', dir: 1, act: 'dig', expr: 'closed', pace: 1.2},
        {who: 'magee', p: [0.55, 0, -0.62], pace: 1.15, talk: lf > L * 0.4,
          ...seq(lf, [[0, 'bounce', 'smug'], [q(0.45), 'cheer', 'smirk'], [q(0.75), 'bounce', 'smug']]),
          gaze: [-0.38, 0.9, -0.25]},
        {who: 'paperboy', p: [1.02, 0, 0.02], dir: -1, pace: 1.2,
          ...seq(lf, [[0, 'point', 'happy'], [q(0.4), 'bounce', 'happy'], [q(0.7), 'point', 'happy']]),
          gaze: [-0.58, 0.9, -0.25]},
        {who: 'rancher', p: [-1.18, 0, -0.85], act: 'bounce', expr: 'happy', pace: 1.1, bg: true},
        {who: 'baker', p: [1.28, 0, -1.05], act: 'cheer', expr: 'happy', pace: 1.1, bg: true});
      break; }
    case 'sungai':
      // Tanpa tokoh: sungai coklat meluap mengalir deras, perahu+batang hanyut.
      break;
    case 'lurah': {
      // Lurah mengejek besar di depan: menunjuk lubang, tertawa bounce,
      // tangan berkacak (flex); Karto tetap menggali di latar, warga ikut.
      P.push(
        {who: 'magee', p: [-0.45, 0, -0.25], pace: 1.15, talk: lf < L * 0.62,
          ...seq(lf, [[0, 'point', 'smug'], [q(0.38), 'bounce', 'smirk'], [q(0.68), 'flex', 'smug']]),
          gaze: [0.85, 0.9, -0.9]},
        {who: 'kakek', p: [0.85, 0, -0.9], view: 'side', dir: -1, act: 'dig', expr: 'closed', pace: 1.15, bg: true},
        {who: 'rancher', p: [0.3, 0, -1.08], act: 'cheer', expr: 'happy', pace: 1.1, bg: true});
      break; }
    case 'warung': {
      // Bu Sri angkat nampan gorengan sambil tertawa bounce, anak menunjuk
      // "Pak Sumur" melompat, ibu lain cheer; papan WARUNG BU SRI utuh.
      P.push(
        {who: 'baker', p: [-0.52, 0, -0.3], pace: 1.15,
          ...seq(lf, [[0, 'angkat', 'happy'], [q(0.42), 'bounce', 'happy'], [q(0.72), 'angkat', 'happy']]),
          gaze: [0.3, 0.8, -0.15]},
        {who: 'paperboy', p: [0.28, 0, -0.12], dir: -1, pace: 1.2,
          ...seq(lf, [[0, 'bounce', 'happy'], [q(0.35), 'point', 'happy'], [q(0.68), 'bounce', 'happy']]),
          gaze: [-0.52, 1.0, -0.3]},
        {who: 'ratna', p: [0.74, 0, -0.78], act: 'cheer', expr: 'happy', pace: 1.1, bg: true});
      break; }
    case 'gali': {
      // Menggali penuh: ayun cangkul, jongkok angkat ember tanah, buang,
      // gali lagi. Panel penampang 1M/2M/3M + ember turun di set kanan.
      P.push({who: 'kakek', p: [-0.58, 0, -0.25], view: 'side', dir: 1, pace: 1.25,
        ...seq(lf, [[0, 'dig', 'closed'], [q(0.42), 'crouch', 'tired'], [q(0.58), 'angkat', 'tired'], [q(0.78), 'dig', 'closed']]),
        gaze: [0.1, 0.4, -0.25]});
      break; }
    case 'hari': {
      // ECU tali: Karto menarik tali katrol sekuat badan, tali PUTUS
      // (set), dia terjengkang tired, lalu menarik lagi. Kartu HARI 7→10.
      const [cx] = pathAt([[0, -0.2, -0.3], [q(0.58), -0.2, -0.3], [q(0.68), -0.48, -0.3], [L, -0.38, -0.3]], lf);
      P.push({who: 'kakek', p: [cx, 0, -0.3], view: 'side', dir: 1, pace: 1.2, sweat: true,
        ...seq(lf, [[0, 'pull', 'worried'], [q(0.6), 'slump', 'tired'], [q(0.8), 'pull', 'worried']]),
        gaze: [0.55, 1.3, -0.6]});
      break; }
    case 'koin': {
      // Pemuda ancang-ancang jongkok, angkat koin tinggi, LEMPAR (serah +
      // koin melengkung besar di set ke lubang), tertawa bounce; Karto
      // berhenti menggali, menoleh kaget.
      P.push(
        {who: 'teman', p: [-0.58, 0, -0.3], view: 'side', dir: 1, pace: 1.25, talk: lf > L * 0.62,
          ...seq(lf, [[0, 'crouch', 'smirk'], [q(0.3), 'angkat', 'smirk'], [q(0.48), 'serah', 'smirk'], [q(0.68), 'bounce', 'happy']]),
          gaze: [0.75, 0.5, -0.75]},
        {who: 'kakek', p: [0.78, 0, -0.78], view: 'side', dir: -1, pace: 1.1,
          ...seq(lf, [[0, 'dig', 'closed'], [q(0.55), 'idle', 'surprised'], [q(0.8), 'dig', 'closed']]), bg: true},
        {who: 'paperboy', p: [0.12, 0, -1.05], act: 'bounce', expr: 'happy', pace: 1.15, bg: true});
      break; }
    case 'dalam':
      // Tanpa tokoh: penampang 1M..10M, kamera crane turun (takes arc),
      // tanah jatuh, air cyan pertama berkilau di dasar.
      break;
    case 'berhenti': {
      // Sudut SAMA dengan hook: Karto tetap menggali di titik sama, musim
      // berubah 3 kilas di set (hujan→cerah→kering) + kartu waktu.
      P.push({who: 'kakek', p: [-0.58, 0, -0.25], view: 'side', dir: 1, act: 'dig', expr: 'tired', pace: 1.1, sweat: lf > L * 0.66},
        {who: 'paperboy', p: [1.02, 0, 0.02], dir: -1, act: 'tiredWalk', expr: 'tired', pace: 1.0, bg: true});
      break; }
    case 'retak':
      // Tanpa tokoh: tanah retak top-down, ember kosong terguling melintas,
      // debu tertiup, sungai berbatu kering di latar.
      break;
    case 'antre': {
      // Antrean warga tiredWalk membawa jerigen/ember (prop di set mengikuti
      // path sama) menuju sumur Karto yang menimba di ujung; kartu HARI KE-100.
      const walk = (x0: number, x1: number) => pathAt([[0, x0, 0], [L, x1, 0]], lf)[0];
      P.push(
        {who: 'rancher', p: [walk(-1.15, -0.72), 0, 0.08], view: 'side', dir: 1, act: 'tiredWalk', expr: 'tired', pace: 1.05, sweat: true},
        {who: 'teacher', p: [walk(-0.45, -0.05), 0, -0.38], view: 'side', dir: 1, act: 'tiredWalk', expr: 'sad', pace: 1.05, sweat: true},
        {who: 'ratna', p: [walk(0.25, 0.6), 0, -0.72], view: 'side', dir: 1, act: 'tiredWalk', expr: 'tired', pace: 1.0, bg: true},
        {who: 'oldman', p: [walk(0.8, 1.0), 0, -1.02], view: 'side', dir: 1, act: 'tiredWalk', expr: 'sad', pace: 1.0, bg: true},
        {who: 'kakek', p: [1.48, 0, -1.32], view: 'side', dir: -1, act: 'pull', expr: 'neutral', pace: 1.1, bg: true});
      break; }
    case 'penuh':
      // Tanpa tokoh: timba naik berayun penuh air cyan, tumpah berkilau.
      break;
    case 'lurah2': {
      // Lurah datang tiredWalk memikul jerigen kosong, berhenti di pagar,
      // menunduk slump lama; Karto menimba tenang di latar.
      const [cx] = pathAt([[0, -1.25, -0.3], [q(0.45), -0.38, -0.3], [L, -0.38, -0.3]], lf);
      P.push(
        {who: 'magee', p: [cx, 0, -0.3], view: 'side', dir: 1, pace: 1.05, sweat: true,
          ...seq(lf, [[0, 'tiredWalk', 'worried'], [q(0.45), 'tired', 'worried'], [q(0.72), 'slump', 'sad']]),
          gaze: [0.85, 1.0, -0.85]},
        {who: 'kakek', p: [0.88, 0, -0.88], view: 'side', dir: -1, act: 'pull', expr: 'neutral', pace: 1.1, bg: true});
      break; }
    case 'isi': {
      // Karto memutar katrol (putar_jam), menarik timba naik (pull), menuang
      // air cyan ke jerigen Lurah (siram); Lurah jongkok memegang jerigen,
      // lalu mengangkatnya penuh lega.
      P.push(
        {who: 'kakek', p: [-0.58, 0, -0.3], view: 'side', dir: 1, pace: 1.2,
          ...seq(lf, [[0, 'putar_jam', 'neutral'], [q(0.38), 'pull', 'neutral'], [q(0.62), 'siram', 'smug'], [q(0.88), 'pull', 'neutral']]),
          gaze: [0.45, 0.5, -0.45]},
        {who: 'magee', p: [0.48, 0, -0.48], pace: 1.1,
          ...seq(lf, [[0, 'crouch', 'worried'], [q(0.62), 'crouch', 'surprised'], [q(0.84), 'angkat', 'happy']]),
          gaze: [-0.58, 1.0, -0.3]});
      break; }
    case 'papan': {
      // ECU papan utuh; warga lewat di latar membawa ember (secondary).
      const [ax] = pathAt([[0, -1.7, -1.22], [L, 1.7, -1.22]], lf);
      const [bx] = pathAt([[0, 1.55, -1.78], [L, -1.55, -1.78]], lf);
      P.push(
        {who: 'rancher', p: [ax, 0, -1.22], view: 'side', dir: 1, act: 'walk', expr: 'happy', pace: 1.1, bg: true},
        {who: 'teacher', p: [bx, 0, -1.78], view: 'side', dir: -1, act: 'walk', expr: 'happy', pace: 1.05, bg: true});
      break; }
    case 'akhir': {
      // Bookend sudut hook, kini kering: Karto menimba+angkat timba penuh,
      // anak menunjuk "Pak Sumur" melompat, warga antre rapi cheer/bounce.
      P.push(
        {who: 'kakek', p: [-0.58, 0, -0.25], view: 'side', dir: 1, pace: 1.15,
          ...seq(lf, [[0, 'pull', 'neutral'], [q(0.5), 'angkat', 'smug'], [q(0.8), 'pull', 'neutral']])},
        {who: 'paperboy', p: [1.02, 0, 0.02], dir: -1, pace: 1.2,
          ...seq(lf, [[0, 'point', 'happy'], [q(0.42), 'bounce', 'happy'], [q(0.72), 'cheer', 'happy']]),
          gaze: [-0.58, 1.0, -0.25]},
        {who: 'magee', p: [-1.02, 0, -0.95], act: 'cheer', expr: 'happy', pace: 1.1, gaze: [-0.58, 1.0, -0.25]},
        {who: 'rancher', p: [1.32, 0, -1.05], act: 'bounce', expr: 'happy', pace: 1.1, bg: true},
        {who: 'baker', p: [0.92, 0, -1.12], act: 'bounce', expr: 'happy', pace: 1.1, bg: true});
      break; }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 8 + f / 30 / 120, nStoryCars: K.length};
}
