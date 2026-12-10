// Camera for "Sumur di Musim Hujan": 16 shots, every join a ~6-frame
// cross-dissolve. Karakter 50-85% frame di shot tokoh, push 1.15-1.28 selalu
// bergerak mengikuti aksi, ECU x3 (hari tali, penuh timba, papan).
// hook/berhenti/akhir = sudut SAMA (az -12, MS) agar musim berubah terbaca.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
export const PROPS: Props = {
  sungai: [[0, 1.1, -1.35], 1.3],        // desa atas: sungai meluap diagonal
  penampang: [[0, 1.32, -0.9], [1.05, 1.45, 0.35]], // penampang 1M..10M
  retak: [[0, 0.72, -0.75], 1.0],        // tanah retak + ember terguling
  timba: [[0, 1.22, -0.72], 0.82],       // timba penuh naik berayun
  papan: [[0, 1.0, -0.85], [0.9, 0.78, 0.3]],    // papan GRATIS utuh
  katrol: [[0.55, 1.35, -0.6], [0.65, 1.05, 0.3]], // rangka katrol + tali ECU
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'HOOK sudut A: Karto menggali, warga melingkar tertawa, hujan+riak', keys: [K(R.hook, ['kakek', 'magee', 'paperboy'], 'FS', -12, 6, 42, {push: 1.18, track: 3, sy: -0.2})]},
  {name: 'sungai', why: 'desa dari atas: sungai coklat meluap mengalir, perahu hanyut', keys: [K(R.sungai, 'prop:sungai', 'WS', -10, 30, 46, {push: 1.18, sy: -0.12})]},
  {name: 'lurah', why: 'Lurah mengejek besar di depan, Karto menggali kecil di latar', keys: [K(R.lurah, 'magee', 'MS', 14, 5, 42, {push: 1.2, sy: -0.24})]},
  {name: 'warung', why: 'Bu Sri angkat nampan tertawa, anak menunjuk, papan WARUNG BU SRI utuh', keys: [K(R.warung, ['baker', 'paperboy'], 'MS', -14, 5, 42, {push: 1.16, sy: -0.22})]},
  {name: 'gali', why: 'menggali penuh + panel penampang 1M-3M, kamera mengikuti ayunan', keys: [K(R.gali, ['kakek', 'prop:penampang'], 'FS', -16, 7, 42, {push: 1.18, track: 3, sy: -0.2})]},
  {name: 'hari', why: 'ECU tali katrol: tarik sekuat badan, tali putus, kartu HARI 7/10', keys: [K(R.hari, ['kakek', 'prop:katrol'], 'MCU', -18, 6, 40, {push: 1.18, ecu: true, sy: -0.14})]},
  {name: 'koin', why: 'pemuda ancang-ancang lempar koin besar ke lubang, Karto kaget', keys: [K(R.koin, 'teman', 'WS', -14, 5, 42, {push: 1.22, track: 3, sy: -0.22})]},
  {name: 'dalam', why: 'penampang 1M..10M crane turun arc ke air cyan di dasar', keys: [
    K(R.dalam, 'prop:penampang', 'FS', -8, 14, 42, {push: 1.12, sy: -0.1}),
    K(mid(R.dalam, R.dalam + 3.2, 0.55), 'prop:penampang', 'FS', 8, 2, 40, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.16, sy: -0.1})]},
  {name: 'berhenti', why: 'sudut SAMA hook: 3 kilas musim mengering + kartu HARI 1/MINGGU 1/BULAN 1', keys: [K(R.berhenti, ['kakek', 'paperboy'], 'FS', -12, 6, 42, {push: 1.14, track: 3, sy: -0.2})]},
  {name: 'retak', why: 'tanah retak top-down, ember kosong terguling, debu tertiup', keys: [K(R.retak, 'prop:retak', 'CU', -10, 34, 42, {push: 1.2, sy: -0.12})]},
  {name: 'antre', why: 'antrean tiredWalk bawa jerigen ke sumur, kartu HARI KE-100', keys: [K(R.antre, ['rancher', 'teacher', 'ratna'], 'FS', -14, 14, 44, {push: 1.16, track: 3, sy: -0.18})]},
  {name: 'penuh', why: 'ECU timba naik berayun, air cyan tumpah berkilau (satu-satunya biru)', keys: [K(R.penuh, 'prop:timba', 'CU', -8, 6, 40, {push: 1.2, ecu: true, sy: -0.14})]},
  {name: 'lurah2', why: 'Lurah tiredWalk bawa jerigen, slump di pagar, Karto menimba latar', keys: [K(R.lurah2, 'magee', 'MS', 14, 6, 42, {push: 1.18, track: 3, sy: -0.22})]},
  {name: 'isi', why: 'putar katrol, timba naik, tuang cyan ke jerigen, Lurah angkat penuh', keys: [K(R.isi, ['kakek', 'magee'], 'MS', -14, 6, 42, {push: 1.16, track: 3, sy: -0.2})]},
  {name: 'papan', why: 'ECU papan GRATIS. BAWA EMBER SENDIRI. utuh margin>=8%, tetes air, warga lewat latar', keys: [K(R.papan, 'prop:papan', 'CU', -6, 5, 40, {push: 1.15, ecu: true, sy: -0.12})]},
  {name: 'akhir', why: 'bookend sudut hook kering: timba penuh, anak Pak Sumur, antre rapi; arc penutup', keys: [
    K(R.akhir, ['kakek', 'magee', 'paperboy'], 'FS', -12, 6, 42, {push: 1.12, track: 3, sy: -0.2}),
    K(mid(R.akhir, R.akhir + 3.6, 0.58), ['kakek', 'magee', 'paperboy'], 'FS', 12, 3, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.14, sy: -0.2})]},
];
export const DISSOLVES = [R.sungai, R.lurah, R.warung, R.gali, R.hari, R.koin, R.dalam, R.berhenti, R.retak, R.antre, R.penuh, R.lurah2, R.isi, R.papan, R.akhir];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
