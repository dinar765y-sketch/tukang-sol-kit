// Camera for "Token Kos Habis Tiap Dua Hari": 25 shots, every join a ~6-frame
// cross-dissolve (DISSOLVES). Motion target 25 (Timbangan 26.2): EVERY shot carries
// arc drift +-14..20 deg + crane +-5..7 + push 1.08 (effective +20%, CREEP saturates),
// track on every sprint, and a second orbit key (az swing 28..36 deg, move 'arc'/'dolly')
// on 15/25 shots incl. ECU inserts. Subjects 50-85% of frame height (MS/MCU default,
// no wide shots), ECU evidence inserts x8 with push+orbit, never a static shot.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  meteran: [[0, 1.35, -0.7], 0.78],   // shared meter ECU (0.00 / 0.85)
  nasi: [[0, 1.0, -0.55], 0.8],       // steaming rice cooker insert
  kabel: [[0, 1.5, -0.7], 0.85],      // dangling orange cable insert
  struk: [[0, 1.15, -0.6], 0.8],      // token receipt 20.000 insert
  tiga: [[0, 1.0, -0.6], 0.95],       // three rice cookers insert
  buku: [[0, 1.1, -0.6], 0.82],       // ledger LISTRIK EKSTRA insert
};
export const TAKES: Take[] = [
  {name: 'kamarPadam', why: 'HOOK: sprinting dark room, torch, flickering lamp', keys: [
    K(R.kamarPadam, 'youngwoman', 'FS', -16, 7, 42, {push: 1.04, track: 3, arc: 18, crane: -5, sy: -0.05}),
    K(mid(R.kamarPadam, R.ecuNol, 0.55), 'youngwoman', 'FS', 16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04, arc: 12, sy: -0.05})]},
  {name: 'ecuNol', why: 'INSERT meter 0.00 LED blinking', keys: [
    K(R.ecuNol, 'prop:meteran', 'MCU', -14, 8, 40, {push: 1.08, arc: -16, crane: -5, ecu: true, sy: -0.18}),
    K(mid(R.ecuNol, R.siapaSedot, 0.55), 'prop:meteran', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.08, arc: 10, ecu: true, sy: -0.18})]},
  {name: 'siapaSedot', why: 'magnifier sweeping meter digits 12.40', keys: [
    K(R.siapaSedot, 'youngwoman', 'FS', 16, 6, 42, {push: 1.04, arc: -18, crane: 5, sy: -0.05}),
    K(mid(R.siapaSedot, R.mengakuLampu, 0.55), 'youngwoman', 'FS', -16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04, arc: -12, sy: -0.05})]},
  {name: 'mengakuLampu', why: 'three kids bouncing, lamps held high', keys: [
    K(R.mengakuLampu, ['youngman', 'pelanggan', 'man'], 'MCU', -14, 5, 42, {push: 0.93, arc: 12, crane: 5, sy: -0.3})]},
  {name: 'tanggaSenter', why: 'charging up stairs, torch beam sweeping', keys: [
    K(R.tanggaSenter, 'youngwoman', 'FS', -16, 3, 42, {push: 1.04, track: 3, arc: -18, crane: 7, sy: -0.05}),
    K(mid(R.tanggaSenter, R.kabelParkir, 0.55), 'youngwoman', 'FS', 14, 8, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04, arc: 12, sy: -0.05})]},
  {name: 'kabelParkir', why: 'crouch-crawl along cable, motorbike passing', keys: [
    K(R.kabelParkir, 'youngwoman', 'FS', 16, 8, 42, {push: 1.04, arc: 18, crane: -6, sy: -0.05}),
    K(mid(R.kabelParkir, R.dapurRice, 0.55), 'youngwoman', 'FS', -14, 5, 40, {move: 'dolly', lead: 0.3, dur: 0.8, push: 1.04, arc: -12, sy: -0.05})]},
  {name: 'dapurRice', why: 'heaving cooker lid, steam exploding', keys: [
    K(R.dapurRice, 'youngwoman', 'FS', -16, 7, 42, {push: 1.04, arc: -16, crane: -5, sy: -0.05})]},
  {name: 'ecuNasi', why: 'INSERT steaming rice, paddle stirring', keys: [
    K(R.ecuNasi, 'prop:nasi', 'MCU', 14, 9, 40, {push: 1.08, arc: 16, crane: -6, ecu: true, sy: -0.18}),
    K(mid(R.ecuNasi, R.atapLari, 0.55), 'prop:nasi', 'MCU', -14, 5, 40, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.08, arc: -10, ecu: true, sy: -0.18})]},
  {name: 'atapLari', why: 'sprinting rooftop between billowing laundry', keys: [
    K(R.atapLari, 'youngwoman', 'FS', -16, 6, 42, {push: 1.04, track: 3, arc: 18, crane: 5, sy: -0.05}),
    K(mid(R.atapLari, R.kabelAtap, 0.55), 'youngwoman', 'FS', 16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04, arc: 12, sy: -0.05})]},
  {name: 'kabelAtap', why: 'INSERT orange cable dangling off roof', keys: [
    K(R.kabelAtap, 'prop:kabel', 'MCU', 16, 10, 40, {push: 1.08, arc: -18, crane: -7, ecu: true, sy: -0.18}),
    K(mid(R.kabelAtap, R.lariJalan, 0.55), 'prop:kabel', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.08, arc: -10, ecu: true, sy: -0.18})]},
  {name: 'lariJalan', why: 'sprinting to token stall, traffic passing', keys: [
    K(R.lariJalan, 'youngwoman', 'FS', 16, 6, 42, {push: 1.04, track: 3, arc: -18, crane: 5, sy: -0.05}),
    K(mid(R.lariJalan, R.beliToken, 0.55), 'youngwoman', 'FS', -16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.04, arc: -12, sy: -0.05})]},
  {name: 'beliToken', why: 'buying token, seller hawks giant card', keys: [
    K(R.beliToken, ['youngwoman', 'ratna'], 'MS', -16, 5, 42, {push: 1.08, arc: 16, crane: 5, sy: -0.3})]},
  {name: 'ecuStruk', why: 'INSERT token receipt 20.000', keys: [
    K(R.ecuStruk, 'prop:struk', 'MCU', -14, 8, 40, {push: 1.08, arc: -16, crane: -5, ecu: true, sy: -0.18}),
    K(mid(R.ecuStruk, R.lompatKasur, 0.55), 'prop:struk', 'MCU', 14, 5, 40, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.08, arc: 10, ecu: true, sy: -0.18})]},
  {name: 'lompatKasur', why: 'leaping off bed, blanket flying', keys: [
    K(R.lompatKasur, 'youngwoman', 'FS', -16, 7, 42, {push: 1.04, track: 3, arc: 18, crane: 5, sy: -0.05}),
    K(mid(R.lompatKasur, R.ecuTit, 0.55), 'youngwoman', 'FS', 16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04, arc: 12, sy: -0.05})]},
  {name: 'ecuTit', why: 'INSERT meter 0.85 blinking red', keys: [
    K(R.ecuTit, 'prop:meteran', 'MCU', 14, 8, 40, {push: 1.08, arc: 18, crane: -6, ecu: true, sy: -0.18}),
    K(mid(R.ecuTit, R.bukaKamar, 0.55), 'prop:meteran', 'MCU', -16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.08, arc: -10, ecu: true, sy: -0.18})]},
  {name: 'bukaKamar', why: 'Nah: bursting in, culprit caught with cooker', keys: [
    K(R.bukaKamar, ['youngwoman', 'man'], 'MS', 16, 6, 42, {push: 1.08, track: 3, arc: -18, crane: 5, sy: -0.3}),
    K(mid(R.bukaKamar, R.tigaCooker, 0.55), ['man', 'youngwoman'], 'MS', -16, 4, 40, {move: 'pullpush', lead: 0.3, dur: 0.9, push: 0.94, arc: -12, sy: -0.3})]},
  {name: 'tigaCooker', why: 'INSERT three rice cookers steaming', keys: [
    K(R.tigaCooker, 'prop:tiga', 'MCU', -14, 9, 40, {push: 1.08, arc: 16, crane: -5, ecu: true, sy: -0.18}),
    K(mid(R.tigaCooker, R.adukMie, 0.55), 'prop:tiga', 'MCU', 16, 5, 40, {move: 'pullpush', lead: 0.3, dur: 0.9, push: 0.93, arc: 10, ecu: true, sy: -0.18})]},
  {name: 'adukMie', why: 'stirring giant noodle pot full amplitude', keys: [
    K(R.adukMie, 'man', 'FS', -16, 7, 42, {push: 1.04, arc: -16, crane: -5, sy: -0.05})]},
  {name: 'mandiHangat', why: 'scooping steaming water, splashing', keys: [
    K(R.mandiHangat, 'man', 'FS', 16, 6, 42, {push: 1.04, arc: 18, crane: 5, sy: -0.05})]},
  {name: 'ibuDatang', why: 'ibu kos strides in with giant ledger', keys: [
    K(R.ibuDatang, 'grandma', 'FS', -16, 6, 42, {push: 1.04, track: 3, arc: -18, crane: 5, sy: -0.05}),
    K(mid(R.ibuDatang, R.ecuBuku, 0.55), 'grandma', 'FS', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04, arc: 12, sy: -0.05})]},
  {name: 'ecuBuku', why: 'INSERT ledger LISTRIK EKSTRA thumped', keys: [
    K(R.ecuBuku, 'prop:buku', 'MCU', 14, 9, 40, {push: 1.08, arc: 16, crane: -6, ecu: true, sy: -0.18}),
    K(mid(R.ecuBuku, R.dapurAwet, 0.55), 'prop:buku', 'MCU', -14, 5, 40, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.08, arc: -10, ecu: true, sy: -0.18})]},
  {name: 'dapurAwet', why: 'one cooker left, whole kos cheering', keys: [
    K(R.dapurAwet, ['youngwoman', 'youngman', 'pelanggan'], 'MCU', 14, 5, 42, {push: 0.93, arc: -12, crane: 5, sy: -0.3})]},
  {name: 'tidurNyenyak', why: 'bouncing onto bed, blanket floating', keys: [
    K(R.tidurNyenyak, 'youngwoman', 'FS', -16, 7, 42, {push: 1.04, arc: 16, crane: -5, sy: -0.05})]},
  {name: 'dengarTit', why: 'eating, then all bounce up at tit-tit', keys: [
    K(R.dengarTit, ['youngman', 'pelanggan', 'youngwoman'], 'MS', -16, 6, 42, {push: 1.08, arc: -18, crane: 5, sy: -0.3}),
    K(mid(R.dengarTit, R.akhirLari, 0.55), ['youngman', 'pelanggan', 'youngwoman'], 'MS', 16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.08, arc: 12, sy: -0.3})]},
  {name: 'akhirLari', why: 'outcome: whole kos sprinting to the meter', keys: [
    K(R.akhirLari, 'youngwoman', 'FS', -16, 6, 42, {push: 1.04, track: 3, arc: 18, crane: 5, sy: -0.05}),
    K(mid(R.akhirLari, R.akhirLari + 2.3, 0.55), 'youngwoman', 'FS', 18, 4, 40, {move: 'pullpush', lead: 0.3, dur: 0.9, push: 0.94, arc: 12, sy: -0.05})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.ecuNol, R.siapaSedot, R.mengakuLampu, R.tanggaSenter, R.kabelParkir, R.dapurRice, R.ecuNasi, R.atapLari, R.kabelAtap, R.lariJalan, R.beliToken, R.ecuStruk, R.lompatKasur, R.ecuTit, R.bukaKamar, R.tigaCooker, R.adukMie, R.mandiHangat, R.ibuDatang, R.ecuBuku, R.dapurAwet, R.tidurNyenyak, R.dengarTit, R.akhirLari];
export const KICKS: Kick[] = [{t: R.ecuTit, a: 1.2, z: 0.04}, {t: R.bukaKamar, a: 1.6, z: 0.05}, {t: R.tigaCooker, a: 1.8, z: 0.06}, {t: R.ecuBuku, a: 1.2, z: 0.04}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.tigaCooker, a: 0.5}];
