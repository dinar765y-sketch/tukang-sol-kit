// Camera for "Kendi Kecil yang Tidak Pernah Dijual": 20 shots, dissolve joins.
// RESTAGE ronde 2: subjek TIGHT (CU pasangan rapat / MS single / prop box kecil hanya
// bagian aksi, bukan seluruh rak) supaya karakter 50-85% frame; tiap shot 2-3 key
// kamera (arc/pullpush 0.8 dtk, az berbalik 30-50 derajat, crane mengikuti panjat)
// + push 1.12-1.2 + arc drift besar di dalam key. Wide hanya insert + travel.
// Papan hero diturunkan di set + sy positif supaya utuh sampai akhir push.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth].
 *  Restage: box = hanya zona aksi (kendi di tangan / roda / mulut tungku), bukan set utuh. */
export const PROPS: Props = {
  papan: [[0, 1.12, -0.65], 0.72],
  ukiran: [[0, 1.1, -0.65], 0.74],
  buku: [[-0.1, 1.08, -0.65], 0.76],
  kendiatas: [[0.56, 2.36, -0.1], 0.34],       // jug being placed on the top shelf
  kendibesar: [[0.05, 1.0, -0.65], [0.52, 0.72, 0.3]],
  kainrak: [[-0.48, 1.9, -1.0], [0.52, 0.58, 0.22]], // cloth panel + jug shelf behind
  roda: [[0.32, 0.82, -0.3], [0.48, 0.52, 0.3]],       // spinning wheel + clay jug
  jemur: [[0.45, 1.3, -0.85], [0.55, 0.62, 0.25]],      // top drying shelf + lifted jug
  tungku: [[0.82, 0.98, -0.9], [0.66, 0.78, 0.3]],     // kiln mouth + fire
};
export const TAKES: Take[] = [
  {name: 'bengkelrak', why: 'HOOK climb: MS tight on her rising, then CU jug to top shelf', keys: [
    K(R.bengkelrak, 'grandma', 'MS', -18, 0, 42, {push: 1.18, arc: 22, crane: 9, sy: -0.06}),
    K(R.bengkelrak + 1.45, ['grandma', 'prop:kendiatas'], 'CU', 16, 7, 42, {push: 1.02, arc: -18, move: 'arc', dur: 0.8})]},
  {name: 'insertpapan', why: 'INSERT board whole, arc + push in', keys: [
    K(R.insertpapan, 'prop:papan', 'MCU', -12, 7, 40, {push: 1.16, arc: 18, crane: -5}),
    K(R.insertpapan + 1.35, 'prop:papan', 'CU', 12, 4, 40, {push: 1.02, arc: -14, move: 'arc', dur: 0.8})]},
  {name: 'pasarpembeli', why: 'money refused tight two-shot, PASAR PAGI sign whole above heads', keys: [
    K(R.pasarpembeli, ['shopper', 'grandma'], 'CU', 15, 2, 42, {push: 1.02, arc: -24, sy: 0.1}),
    K(R.pasarpembeli + 1.15, ['shopper', 'grandma'], 'CU', -17, 5, 42, {push: 1.02, arc: 16, sy: 0.1, move: 'pullpush', bump: 0.22, dur: 0.75})]},
  {name: 'teraspembeli', why: 'porch queue refused, tight pair + bg buyer', keys: [
    K(R.teraspembeli, ['grandma', 'shopper2'], 'CU', -15, 3, 42, {push: 1.02, arc: 26}),
    K(R.teraspembeli + 1.45, ['grandma', 'shopper2'], 'CU', 17, 6, 42, {push: 1.02, arc: -18, move: 'pullpush', bump: 0.22, dur: 0.8})]},
  {name: 'lapakbesar', why: 'giant jug heaved, low angle then jug close', keys: [
    K(R.lapakbesar, ['grandma', 'man'], 'CU', 16, -3, 42, {push: 1.02, arc: -26, crane: 9, sy: 0.08}),
    K(R.lapakbesar + 1.05, ['grandma', 'prop:kendibesar'], 'CU', -16, 3, 42, {push: 1.02, arc: 18, sy: 0.06, move: 'arc', dur: 0.75})]},
  {name: 'tutuprak', why: 'cloth panel hauled across shelf, she + jugs subject not blank cloth', keys: [
    K(R.tutuprak, 'grandma', 'MS', -16, 4, 42, {push: 1.16, arc: 28, sy: -0.05}),
    K(R.tutuprak + 1.6, ['grandma', 'prop:kainrak'], 'CU', 16, 6, 42, {push: 1.02, arc: -20, sy: -0.03, move: 'arc', dur: 0.8})]},
  {name: 'sungai', why: 'travel hauling clay, FS follow then MS', keys: [
    K(R.sungai, 'grandma', 'FS', 14, 4, 46, {push: 1.14, arc: 26, track: 3}),
    K(R.sungai + 1.45, 'grandma', 'MS', -18, 6, 42, {push: 1.18, arc: -18, track: 3, move: 'arc', dur: 0.8})]},
  {name: 'injaktanah', why: 'stomping across clay mound FS then MS', keys: [
    K(R.injaktanah, 'grandma', 'FS', -16, 5, 46, {push: 1.16, arc: 28, track: 3}),
    K(R.injaktanah + 1.35, 'grandma', 'MS', 18, 7, 42, {push: 1.18, arc: -20, track: 3, move: 'pullpush', bump: 0.2, dur: 0.8})]},
  {name: 'rodagerabah', why: 'hands on spinning jug, CU wheel + body leaning in', keys: [
    K(R.rodagerabah, ['grandma', 'prop:roda'], 'CU', -18, 7, 42, {push: 1.02, arc: 28, crane: -5}),
    K(R.rodagerabah + 1.3, ['grandma', 'prop:roda'], 'MCU', 20, 4, 42, {push: 1.16, arc: -20, move: 'arc', dur: 0.8})]},
  {name: 'bentukkendi', why: 'shaping jug at window, hands on clay CU', keys: [
    K(R.bentukkendi, ['grandma', 'prop:roda'], 'CU', 18, 7, 42, {push: 1.02, arc: -30, crane: -5}),
    K(R.bentukkendi + 1.25, ['grandma', 'prop:roda'], 'CU', -20, 4, 42, {push: 1.02, arc: 20, move: 'pullpush', bump: 0.2, dur: 0.8})]},
  {name: 'jemurkendi', why: 'jug heaved ground -> top drying shelf, camera cranes with lift', keys: [
    K(R.jemurkendi, 'grandma', 'MS', 14, 3, 42, {push: 1.16, arc: -26, crane: 8, sy: -0.05}),
    K(R.jemurkendi + 1.4, ['grandma', 'prop:jemur'], 'CU', -16, 7, 42, {push: 1.02, arc: 20, sy: 0.04, move: 'arc', dur: 0.8})]},
  {name: 'tungkuapi', why: 'cart shoved into kiln fire, CU then MS follow', keys: [
    K(R.tungkuapi, ['grandma', 'prop:tungku'], 'CU', -18, 4, 42, {push: 1.02, arc: 28, track: 3}),
    K(R.tungkuapi + 1.35, 'grandma', 'MS', 16, 6, 42, {push: 1.18, arc: -20, track: 3, move: 'arc', dur: 0.8})]},
  {name: 'tanggarak', why: 'full ladder climb crane up, jug placed top shelf', keys: [
    K(R.tanggarak, 'grandma', 'MS', 16, -2, 42, {push: 1.16, arc: -22, crane: 11, sy: -0.06, track: 3}),
    K(R.tanggarak + 2.0, ['grandma', 'prop:kendiatas'], 'CU', -18, 7, 42, {push: 1.02, arc: 20, move: 'arc', dur: 0.85}),
    K(R.tanggarak + 3.35, 'grandma', 'MS', 12, 5, 42, {push: 1.18, arc: -16, sy: -0.06, move: 'pullpush', bump: 0.2, dur: 0.8})]},
  {name: 'pelukkendi', why: 'refusing + hugging jug, WARUNG sign whole', keys: [
    K(R.pelukkendi, ['shopper2', 'grandma'], 'CU', -15, 3, 42, {push: 1.02, arc: 26, sy: 0.09}),
    K(R.pelukkendi + 1.7, ['shopper2', 'grandma'], 'CU', 18, 6, 42, {push: 1.02, arc: -20, sy: 0.09, move: 'pullpush', bump: 0.22, dur: 0.85}),
    K(R.pelukkendi + 3.5, ['shopper2', 'grandma'], 'CU', -11, 4, 42, {push: 1.02, arc: 18, sy: 0.09, move: 'arc', dur: 0.8})]},
  {name: 'kebakaran', why: 'Nah past: dousing fire tight, rescued jug', keys: [
    K(R.kebakaran, ['man', 'grandma'], 'CU', 16, 4, 42, {push: 1.02, arc: -28}),
    K(R.kebakaran + 1.8, ['man', 'grandma'], 'CU', -18, 7, 42, {push: 1.0, arc: 22, sx: -0.04, move: 'pullpush', bump: 0.22, dur: 0.85}),
    K(R.kebakaran + 3.6, ['grandma', 'man'], 'CU', 11, 5, 42, {push: 1.02, arc: -18, move: 'arc', dur: 0.8})]},
  {name: 'insertukiran', why: 'INSERT carved names whole, arc in', keys: [
    K(R.insertukiran, 'prop:ukiran', 'MCU', 12, 7, 40, {push: 1.16, arc: -20, crane: -5}),
    K(R.insertukiran + 1.45, 'prop:ukiran', 'CU', -12, 4, 40, {push: 1.02, arc: 16, move: 'arc', dur: 0.8})]},
  {name: 'insertbuku', why: 'INSERT notebook whole, arc in', keys: [
    K(R.insertbuku, 'prop:buku', 'MCU', -12, 7, 40, {push: 1.16, arc: 20, crane: -5}),
    K(R.insertbuku + 1.2, 'prop:buku', 'CU', 12, 4, 40, {push: 1.02, arc: -16, move: 'arc', dur: 0.8})]},
  {name: 'datangsendiri', why: 'first helper walks in, jug handed, sign whole', keys: [
    K(R.datangsendiri, ['oldman', 'grandma'], 'CU', 14, 3, 42, {push: 1.02, arc: -26, sy: 0.09, track: 3}),
    K(R.datangsendiri + 1.2, ['oldman', 'grandma'], 'CU', -17, 6, 42, {push: 1.02, arc: 18, sy: 0.09, track: 3, move: 'pullpush', bump: 0.2, dur: 0.8})]},
  {name: 'bagikampung', why: 'travel jug stack through village, receivers cheer', keys: [
    K(R.bagikampung, ['grandma', 'woman'], 'CU', -14, 4, 42, {push: 1.02, arc: 24, track: 3}),
    K(R.bagikampung + 1.65, ['grandma', 'woman'], 'CU', 17, 6, 42, {push: 1.02, arc: -18, track: 3, move: 'pullpush', bump: 0.22, dur: 0.85})]},
  {name: 'rakkosong', why: 'outcome: first jug for herself at spinning wheel, empty shelf', keys: [
    K(R.rakkosong, ['grandma', 'prop:roda'], 'CU', -18, 6, 42, {push: 1.0, arc: 30, crane: 5, sx: 0.04}),
    K(R.rakkosong + 1.8, ['grandma', 'prop:roda'], 'MCU', 20, 4, 42, {push: 1.16, arc: -22, move: 'arc', dur: 0.85}),
    K(R.rakkosong + 3.4, 'grandma', 'MS', 12, 6, 42, {push: 1.18, arc: -18, sy: -0.06, move: 'pullpush', bump: 0.2, dur: 0.8})]},
];
export const DISSOLVES = [R.insertpapan, R.pasarpembeli, R.teraspembeli, R.lapakbesar, R.tutuprak, R.sungai, R.injaktanah, R.rodagerabah, R.bentukkendi, R.jemurkendi, R.tungkuapi, R.tanggarak, R.pelukkendi, R.kebakaran, R.insertukiran, R.insertbuku, R.datangsendiri, R.bagikampung, R.rakkosong];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
