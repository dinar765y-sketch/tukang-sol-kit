// "Garam Seputih Salju di Tengah Musim Hujan" (fiction): who / what is where per frame.
// RESTAGE AKSI v2 (2026-12-09, QA frame asli: motion 10.3 < standar 12, bigchange
// 30% < 35%; Bos: aksi referensi bagus, punya kami jelek). Aturan restage: aksi =
// seluruh badan + prop, amplitudo besar, ancang-ancang + lanjutan, reaksi tokoh
// lain, terbaca tanpa caption, sesuai kata kerja narasi di detik itu. Gestur
// tangan lemah (present/point/think/baca/talk) TIDAK lagi jadi aksi utama:
// pasar = berebut fisik (lari masuk, angkat karung tinggi, serah, pemenang
// angkat karung + cheer, yang kalah shrug/bounce); warung = menuang kopi
// (siram) + mengaduk besar (aduk) + bisik sambil badan condong mendekat;
// penutup = angkat karung tinggi + cheer, bukan present. Prop bergerak di
// set.tsx mengikuti lf/t yang sama (karung, garu, ember, teko, air).
// Cast: man = petani garam, oldman/shopper2/kakek = tetangga, woman/shopper =
// pedagang pasar/warung. Timeline/script tidak diubah (timing suara terkunci).
import {TOTAL, shotAt, T, SHOT_REAL as R, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  const L = s.len;
  switch (s.name) {
    case 'tambakhujan': {
      // HOOK: jongkok-angkat karung garam besar ke bahu, lalu pikul jalan
      // melintasi frame menembus hujan (traverse lebar, bukan diam).
      const [cx, cz] = pathAt([[0, -0.7, -0.3], [Math.round(L * 0.5), -0.7, -0.3], [L, 0.6, -0.1]], lf);
      P.push({who: 'man', p: [cx, 0, cz], view: lf < L * 0.5 ? 'side' : 'front', dir: 1,
        ...seq(lf, [[0, 'angkat', 'proud'], [Math.round(L * 0.5), 'walk', 'proud']]), pace: 1.15});
      break; }
    case 'kristal':
      // Pure insert: giant sparkling salt crystal fills the frame, rain drops on it.
      break;
    case 'aerial': {
      // Scale + kerja: petani mungil menggaru petak putih sambil berjalan
      // bolak-balik sepanjang petak (garu menyeret gundukan), tetangga di
      // petak cokelat jongkok menggaruk lumpur lalu slump gagal panen.
      const [cx] = pathAt([[0, -0.8, -0.55], [Math.round(L * 0.5), 0.15, -0.45], [L, -0.8, -0.55]], lf);
      P.push({who: 'man', p: [cx, 0, -0.5], view: 'side', dir: lf < L * 0.5 ? 1 : -1, act: 'sapu', expr: 'proud', pace: 1.25},
        {who: 'oldman', p: [0.85, 0, -0.85], ...seq(lf, [[0, 'dig', 'sad'], [Math.round(L * 0.62), 'slump', 'sad']]), bg: true});
      break; }
    case 'garuk': {
      // Menggaruk: dua tangan di garu kayu besar, badan memutar tiap ayunan,
      // sambil maju menyusuri petak; gundukan garam di depan tumbuh (set).
      const [cx] = pathAt([[0, -0.75, -0.3], [L, 0.25, -0.2]], lf);
      P.push({who: 'man', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'sapu', expr: 'proud', pace: 1.2});
      break; }
    case 'gudang': {
      // Pikul karung masuk gudang, jongkok-angkat ke atas timbangan besar,
      // lalu tepuk karung bangga (bounce) saat jarum timbangan berayun.
      const [cx] = pathAt([[0, -1.2, -0.2], [Math.round(L * 0.45), -0.25, -0.25], [L, -0.25, -0.25]], lf);
      P.push({who: 'man', p: [cx, 0, -0.22], view: 'side', dir: 1,
        ...seq(lf, [[0, 'walk', 'proud'], [Math.round(L * 0.45), 'angkat', 'proud'],
          [Math.round(L * 0.82), 'bounce', 'grin']]), pace: 1.1});
      break; }
    case 'pasar': {
      // BEREBUT fisik: petani masuk memikul karung; pedagang lari menyerbu;
      // petani angkat karung tinggi-tinggi, serahkan ke pedagang perempuan;
      // pemenang angkat karung + cheer, pedagang lain shrug lalu bounce
      // merebut karung kedua dari lapak; petani angkat karung berikutnya.
      const [mx] = pathAt([[0, -1.05, -0.25], [Math.round(L * 0.24), -0.5, -0.25], [L, -0.5, -0.25]], lf);
      const [wx] = pathAt([[0, 0.95, -0.45], [Math.round(L * 0.3), 0.38, -0.4],
        [Math.round(L * 0.58), 0.38, -0.4], [Math.round(L * 0.8), 0.78, -0.45], [L, 0.78, -0.45]], lf);
      const [sx] = pathAt([[0, 1.0, -0.95], [Math.round(L * 0.35), 0.72, -0.85],
        [Math.round(L * 0.7), 0.84, -0.9], [L, 0.84, -0.9]], lf);
      const [kx] = pathAt([[0, -0.9, -0.95], [Math.round(L * 0.45), -0.72, -0.9], [L, -0.82, -0.95]], lf);
      P.push(
        {who: 'man', p: [mx, 0, -0.25], view: 'side', dir: 1, pace: 1.15,
          ...seq(lf, [[0, 'walk', 'grin'], [Math.round(L * 0.24), 'angkat', 'grin'],
            [Math.round(L * 0.46), 'serah', 'grin'], [Math.round(L * 0.66), 'angkat', 'proud'],
            [Math.round(L * 0.88), 'cheer', 'grin']]), gaze: [0.5, 1.0, -0.4]},
        {who: 'woman', p: [wx, 0, -0.42], dir: -1, pace: 1.2,
          ...seq(lf, [[0, 'lari', 'surprised'], [Math.round(L * 0.3), 'jaja', 'grin'],
            [Math.round(L * 0.46), 'serah', 'grin'], [Math.round(L * 0.62), 'angkat', 'grin'],
            [Math.round(L * 0.82), 'cheer', 'happy']]), gaze: [-0.5, 1.0, -0.25]},
        {who: 'shopper', p: [sx, 0, -0.88], pace: 1.15,
          ...seq(lf, [[0, 'lari', 'surprised'], [Math.round(L * 0.35), 'bounce', 'worried'],
            [Math.round(L * 0.55), 'shrug', 'sad'], [Math.round(L * 0.75), 'angkat', 'grin']]), bg: true},
        {who: 'kakek', p: [kx, 0, -0.92], pace: 1.1,
          ...seq(lf, [[0, 'cheer', 'happy'], [Math.round(L * 0.5), 'bounce', 'happy']]), bg: true});
      break; }
    case 'warung': {
      // Bisik tuduhan sambil kerja fisik: tetangga menuang kopi dari teko
      // (siram), mengaduk gelas besar-besar (aduk), lalu badan condong
      // mendekat berbisik; temannya terlonjak (bounce), dengar, shrug besar;
      // penjaga warung di belakang mengaduk panci + menuang.
      const [ax] = pathAt([[0, -0.6, -0.26], [Math.round(L * 0.55), -0.4, -0.24], [L, -0.4, -0.24]], lf);
      const [bx] = pathAt([[0, 0.66, -0.58], [Math.round(L * 0.6), 0.46, -0.55], [L, 0.46, -0.55]], lf);
      P.push(
        {who: 'oldman', p: [ax, 0, -0.25], talk: lf > L * 0.55, pace: 1.1,
          ...seq(lf, [[0, 'siram', 'worried'], [Math.round(L * 0.32), 'aduk', 'worried'],
            [Math.round(L * 0.58), 'dengar', 'worried'], [Math.round(L * 0.8), 'point', 'worried']]),
          gaze: [0.5, 1.0, -0.4]},
        {who: 'kakek', p: [bx, 0, -0.56], pace: 1.1,
          ...seq(lf, [[0, 'aduk', 'happy'], [Math.round(L * 0.34), 'bounce', 'surprised'],
            [Math.round(L * 0.55), 'dengar', 'surprised'], [Math.round(L * 0.8), 'shrug', 'worried']]),
          gaze: [-0.5, 1.0, -0.3]},
        {who: 'woman', p: [0.66, 0, -1.1], pace: 1.05,
          ...seq(lf, [[0, 'aduk', 'happy'], [Math.round(L * 0.5), 'siram', 'happy']]), bg: true});
      break; }
    case 'dermaga': {
      // Tiga tetangga merayap (crawl) di dermaga malam, lalu jongkok
      // mengintip dari balik karung/perahu — badan terus bergerak maju.
      const creep = (x0: number, x1: number) =>
        pathAt([[0, x0, -0.4], [Math.round(L * 0.55), x1, -0.4], [L, x1, -0.4]], lf)[0];
      P.push(
        {who: 'oldman', p: [creep(-1.05, -0.62), 0, -0.35], pace: 1.1,
          ...seq(lf, [[0, 'crawl', 'worried'], [Math.round(L * 0.55), 'crouch', 'worried']]), gaze: [0.7, 0.8, -0.6]},
        {who: 'shopper2', p: [creep(-0.25, 0.12), 0, -0.5], pace: 1.1,
          ...seq(lf, [[0, 'crawl', 'surprised'], [Math.round(L * 0.55), 'crouch', 'surprised']]), gaze: [0.9, 0.8, -0.6]},
        {who: 'kakek', p: [creep(0.45, 0.78), 0, -0.62], pace: 1.1,
          ...seq(lf, [[0, 'crouch', 'worried'], [Math.round(L * 0.4), 'dengar', 'worried'],
            [Math.round(L * 0.72), 'crouch', 'surprised']]), gaze: [1.5, 0.9, -0.6]});
      break; }
    case 'perahu': {
      // Balik perahu: mengintip naik-turun (crouch <-> dengar), menunjuk
      // dermaga kosong, shrug besar, lalu bounce kesal — tidak ada yang datang.
      const [ax] = pathAt([[0, -0.7, -0.3], [Math.round(L * 0.5), -0.4, -0.3], [L, -0.55, -0.3]], lf);
      P.push(
        {who: 'oldman', p: [ax, 0, -0.3], pace: 1.1,
          ...seq(lf, [[0, 'crouch', 'worried'], [Math.round(L * 0.3), 'dengar', 'surprised'],
            [Math.round(L * 0.58), 'point', 'surprised'], [Math.round(L * 0.82), 'shrug', 'sad']]),
          gaze: [0.9, 0.9, -0.7]},
        {who: 'shopper2', p: [0.42, 0, -0.55], pace: 1.1,
          ...seq(lf, [[0, 'dengar', 'worried'], [Math.round(L * 0.42), 'shrug', 'surprised'],
            [Math.round(L * 0.68), 'bounce', 'worried']]), gaze: [-0.45, 1.0, -0.3]},
        {who: 'kakek', p: [0.68, 0, -0.95], pace: 1.05,
          ...seq(lf, [[0, 'crouch', 'worried'], [Math.round(L * 0.55), 'tired', 'sad']]), bg: true});
      break; }
    case 'jalanpulang': {
      // Pulang menyusuri pematang: jalan cepat, garu di tangan dipakai
      // seperti tongkat menyentuh tanah (bukan di punggung), ayam mengejar.
      const [cx] = pathAt([[0, -1.3, -0.2], [L, 0.65, -0.2]], lf);
      P.push({who: 'man', p: [cx, 0, -0.2], view: 'side', dir: 1, act: 'walk', expr: 'happy', pace: 1.25});
      break; }
    case 'dalamrumah':
      // Makan malam: cicip, aduk sup besar-besar, lalu slump tertidur di
      // meja; ayam melompat-lompat di samping (set) — tidur sebelum ayam.
      P.push({who: 'man', p: [-0.25, 0, -0.35], pace: 1.1,
        ...seq(lf, [[0, 'cicip', 'happy'], [Math.round(L * 0.34), 'aduk', 'happy'],
          [Math.round(L * 0.62), 'slump', 'happy']]),
        gaze: [0.25, 0.75, -0.1]});
      break;
    case 'sumurtua': {
      // Nah: menarik pintu sumur berat sambil mundur selangkah demi
      // selangkah (pull + path), lalu memutar kerekan sumur (putar_jam)
      // mengangkat timba air asin naik (timba di set naik mengikuti lf).
      const [cx] = pathAt([[0, -0.3, -0.25], [Math.round(L * 0.45), -0.72, -0.25], [L, -0.72, -0.25]], lf);
      P.push({who: 'man', p: [cx, 0, -0.25], view: 'side', dir: 1, pace: 1.15,
        ...seq(lf, [[0, 'pull', 'proud'], [Math.round(L * 0.5), 'putar_jam', 'proud'],
          [Math.round(L * 0.85), 'angkat', 'grin']]),
        gaze: [0.55, 1.0, -0.6]});
      break; }
    case 'fotoayah':
      // Pure insert: father's framed photo, the well's inheritance.
      break;
    case 'pantai': {
      // Kemarau: menciduk air laut paling asin (siram/jongkok), angkat
      // ember penuh, pikul jalan ke jeriken, tuang sampai penuh.
      const [cx] = pathAt([[0, -0.65, -0.3], [Math.round(L * 0.5), -0.65, -0.3],
        [Math.round(L * 0.78), 0.15, -0.28], [L, 0.15, -0.28]], lf);
      P.push({who: 'man', p: [cx, 0, -0.3], view: 'side', dir: 1, pace: 1.15,
        ...seq(lf, [[0, 'siram', 'proud'], [Math.round(L * 0.34), 'angkat', 'proud'],
          [Math.round(L * 0.52), 'walk', 'proud'], [Math.round(L * 0.8), 'siram', 'grin']]),
        gaze: [0.45, 0.5, -0.2]});
      break; }
    case 'dalamsumur':
      // Cutaway diagram: brine rises inside the stone well until full.
      break;
    case 'pintusumur': {
      // Hujan datang: menarik pintu sumur sambil mundur, lalu jongkok
      // membuka saluran — air asin mengalir deras ke tambak (set).
      const [cx] = pathAt([[0, -0.28, -0.25], [Math.round(L * 0.5), -0.7, -0.25], [L, -0.45, -0.2]], lf);
      P.push({who: 'man', p: [cx, 0, -0.25], view: 'side', dir: 1, pace: 1.15,
        ...seq(lf, [[0, 'pull', 'proud'], [Math.round(L * 0.55), 'crouch', 'proud'],
          [Math.round(L * 0.82), 'sapu', 'grin']]), gaze: [0.55, 0.9, -0.6]});
      break; }
    case 'aliran': {
      // Menyusuri saluran sambil memikul ember, lalu jongkok menciduk/
      // menuang air asin ke petak (bukan point).
      const [cx] = pathAt([[0, -1.2, -0.15], [Math.round(L * 0.68), 0.3, -0.15], [L, 0.3, -0.15]], lf);
      P.push({who: 'man', p: [cx, 0, -0.15], view: 'side', dir: 1, pace: 1.15,
        ...seq(lf, [[0, 'walk', 'proud'], [Math.round(L * 0.68), 'crouch', 'proud'],
          [Math.round(L * 0.86), 'siram', 'grin']])});
      break; }
    case 'petak': {
      // Petak dangkal: jongkok memeriksa kristal, menggaru kristal putih
      // berkilau dengan garu (sapu, gundukan tumbuh), lalu angkat karung
      // penuh — bukan present.
      const [cx] = pathAt([[0, -0.7, -0.35], [Math.round(L * 0.3), -0.45, -0.3],
        [Math.round(L * 0.72), 0.05, -0.28], [L, 0.05, -0.28]], lf);
      P.push({who: 'man', p: [cx, 0, -0.3], view: 'side', dir: 1, pace: 1.15,
        ...seq(lf, [[0, 'crouch', 'proud'], [Math.round(L * 0.3), 'sapu', 'proud'],
          [Math.round(L * 0.74), 'angkat', 'grin']]),
        gaze: [0.35, 0.45, 0.05]});
      break; }
    case 'tambakmalam': {
      // Penutup fisik: petani angkat karung garam tinggi-tinggi, cheer,
      // angkat lagi; tetangga yang dulu menuduh ikut angkat ember +
      // cheer/bounce bersama, garam berkilau beterbangan (set).
      P.push(
        {who: 'man', p: [-0.42, 0, -0.25], pace: 1.15,
          ...seq(lf, [[0, 'angkat', 'grin'], [Math.round(L * 0.42), 'cheer', 'grin'],
            [Math.round(L * 0.66), 'angkat', 'grin']]), gaze: 'cam'},
        {who: 'oldman', p: [0.55, 0, -0.45], pace: 1.15,
          ...seq(lf, [[0, 'cheer', 'happy'], [Math.round(L * 0.45), 'angkat', 'happy'],
            [Math.round(L * 0.78), 'cheer', 'happy']]), gaze: [-0.42, 1.0, -0.25]},
        {who: 'kakek', p: [0.62, 0, -0.95], act: 'bounce', expr: 'happy', pace: 1.15, bg: true},
        {who: 'woman', p: [-0.62, 0, -0.95], act: 'cheer', expr: 'happy', pace: 1.1, bg: true});
      break; }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 8 + f / 30 / 120, nStoryCars: K.length};
}
