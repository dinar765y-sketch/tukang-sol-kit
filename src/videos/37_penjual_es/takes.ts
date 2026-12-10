// Camera for "Penjual Es Keliling vs Freezer Tetangga": 22 shots, every join a
// ~6-frame cross-dissolve (DISSOLVES). MOTION-25 design (Timbangan 26.2): EVERY shot
// push 1.18-1.24 + arc +-13-20deg (restaged from stills: wider subject groups + smaller cart, signs whole) and/or crane, track on moving shots, ECU inserts
// push+arc too (no static insert). Subjects 50-85% of frame height (MS/MCU default).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  habis: [[0, 1.15, -0.55], 1.18],    // HABIS board + clock ECU on the cart
  label: [[0, 1.05, -0.55], 1.22],     // rainbow ice-lolly row + 2RB label ECU
  isi: [[0, 1.1, -0.6], 1.28],        // freezer shelves full of ice ECU
  stiker: [[0, 1.15, -0.55], 1.18],   // TITIPAN sticker on empty freezer ECU
  freezerIn: [[0.45, 1.05, -0.9], 0.78], // interior freezer beside actor (framing includes it)
};
export const TAKES: Take[] = [
  {name: 'doronghook', why: 'HOOK: sprint-pushing cart, kids chasing; big push+arc+track', keys: [K(R.doronghook, ['rudi', 'kid', 'paperboy'], 'MS', -16, 5, 42, {push: 1.20, arc: -16, track: 3, sy: -0.3})]},
  {name: 'habisjam', why: 'ECU HABIS board + clock 9, moving push+arc', keys: [K(R.habisjam, 'prop:habis', 'MCU', -10, 6, 40, {push: 1.22, arc: 14, ecu: true, sy: -0.18})]},
  {name: 'kotakkosong', why: 'empty box overhead vs freezer behind; push+arc', keys: [K(R.kotakkosong, ['rudi', 'kid'], 'MS', -14, 5, 42, {push: 1.19, arc: 17, sy: -0.3})]},
  {name: 'freezerbesar', why: 'present freezer then PULL-BACK reveal FS (Timbangan grammar); push+arc+crane', keys: [
    K(R.freezerbesar, ['shopper2', 'woman'], 'MS', 14, 5, 42, {push: 1.18, arc: -17, crane: 5, sy: -0.3}),
    K(mid(R.freezerbesar, R.terikkejar, 0.55), ['shopper2', 'woman'], 'FS', -12, 7, 44, {move: 'arc', lead: 0.3, dur: 0.8, push: 0.94, sy: -0.22})]},
  {name: 'terikkejar', why: 'kids sprint after cart at school gate; push+arc+track', keys: [K(R.terikkejar, ['rudi', 'kid', 'paperboy'], 'MS', 14, 6, 42, {push: 1.20, arc: 14, track: 3, sy: -0.3})]},
  {name: 'labelharga', why: 'ECU ice-lolly row 2RB, hand takes one; push+arc', keys: [K(R.labelharga, 'prop:label', 'MCU', 10, 6, 40, {push: 1.24, arc: -13, ecu: true, sy: -0.18})]},
  {name: 'kelilingpasar', why: 'cart sprint through market; push+arc+track', keys: [K(R.kelilingpasar, 'rudi', 'FS', -14, 5, 42, {push: 1.19, arc: -19, track: 3, sy: -0.3})]},
  {name: 'antreular', why: 'handing ice to bouncing queue; push+arc', keys: [K(R.antreular, ['rudi', 'kid'], 'MS', 12, 5, 42, {push: 1.18, arc: 16, sy: -0.3})]},
  {name: 'bukafreezer', why: 'freezer door thrown open in shop; push+arc', keys: [K(R.bukafreezer, ['shopper2', 'prop:freezerIn'], 'FS', -14, 5, 42, {push: 1.19, arc: -16, sy: -0.3})]},
  {name: 'pembelpergi', why: 'buyers sprint out, neighbour slumps; push+arc+crane', keys: [K(R.pembelpergi, 'woman', 'FS', 12, 5, 42, {push: 1.18, arc: 19, crane: -5, track: 3, sy: -0.3})]},
  {name: 'bantingpintu', why: 'slamming freezer door; push+arc', keys: [K(R.bantingpintu, ['shopper2', 'prop:freezerIn'], 'FS', -14, 5, 42, {push: 1.20, arc: -14, sy: -0.3})]},
  {name: 'garukkepala', why: 'MCU confused neighbour, kid runs past fg; push+arc', keys: [K(R.garukkepala, 'shopper2', 'MCU', 12, 5, 40, {push: 1.22, arc: 17, sy: -0.3})]},
  {name: 'nahmalam', why: 'Nah: night cart stacked with ice boxes; push+arc+track', keys: [K(R.nahmalam, 'rudi', 'MS', -14, 5, 42, {push: 1.19, arc: -17, track: 3, sy: -0.3})]},
  {name: 'masukfreezer', why: 'ice box into freezer, PULL-BACK reveal freezer+sofa; push+arc', keys: [
    K(R.masukfreezer, ['rudi', 'prop:freezerIn'], 'FS', 6, 5, 42, {push: 1.14, arc: 8, sy: -0.14}),
    K(mid(R.masukfreezer, R.subuhambil, 0.55), 'rudi', 'FS', -14, 6, 44, {move: 'arc', lead: 0.3, dur: 0.8, push: 0.94, sy: -0.22})]},
  {name: 'subuhambil', why: 'dawn: ice box out of freezer overhead; push+arc+track', keys: [K(R.subuhambil, ['rudi', 'prop:freezerIn'], 'FS', -14, 4, 42, {push: 1.20, arc: 17, track: 3, sy: -0.3})]},
  {name: 'kabursubuh', why: 'sprinting away at dawn; push+arc+track', keys: [K(R.kabursubuh, 'rudi', 'FS', 14, 5, 42, {push: 1.20, arc: -19, track: 3, sy: -0.3})]},
  {name: 'isidia', why: 'ECU freezer full of his ice; push+arc', keys: [K(R.isidia, 'prop:isi', 'MCU', -10, 6, 40, {push: 1.24, arc: 13, ecu: true, sy: -0.18})]},
  {name: 'gratiscicip', why: 'neighbour tastes free ice; push+arc', keys: [K(R.gratiscicip, ['shopper2', 'rudi'], 'MS', 12, 5, 42, {push: 1.19, arc: -16, sy: -0.3})]},
  {name: 'kosongmelompong', why: 'empty freezer shock, PULL-BACK reveal empty shelves; push+arc+crane', keys: [
    K(R.kosongmelompong, ['shopper2', 'prop:freezerIn'], 'FS', -14, 5, 42, {push: 1.2, arc: 17, crane: 5, sy: -0.3}),
    K(mid(R.kosongmelompong, R.stikertinggal, 0.55), 'shopper2', 'FS', 12, 6, 44, {move: 'arc', lead: 0.3, dur: 0.8, push: 0.93, sy: -0.22})]},
  {name: 'stikertinggal', why: 'ECU TITIPAN sticker swinging; push+arc', keys: [K(R.stikertinggal, 'prop:stiker', 'MCU', 10, 6, 40, {push: 1.22, arc: -13, ecu: true, sy: -0.18})]},
  {name: 'antrehabis', why: 'neighbour queues, PULL-BACK reveal whole queue FS; push+arc', keys: [
    K(R.antrehabis, ['rudi', 'kid'], 'MS', -12, 5, 42, {push: 1.19, arc: 19, sy: -0.3}),
    K(mid(R.antrehabis, R.papanhabis, 0.55), ['rudi', 'kid'], 'FS', 14, 6, 44, {move: 'arc', lead: 0.3, dur: 0.8, push: 0.94, sy: -0.22})]},
  {name: 'papanhabis', why: 'final HABIS board irony MCU; push+arc', keys: [K(R.papanhabis, ['rudi', 'shopper2'], 'MS', 12, 5, 42, {push: 1.22, arc: -17, sy: -0.3})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.habisjam, R.kotakkosong, R.freezerbesar, R.terikkejar, R.labelharga, R.kelilingpasar, R.antreular, R.bukafreezer, R.pembelpergi, R.bantingpintu, R.garukkepala, R.nahmalam, R.masukfreezer, R.subuhambil, R.kabursubuh, R.isidia, R.gratiscicip, R.kosongmelompong, R.stikertinggal, R.antrehabis, R.papanhabis];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
