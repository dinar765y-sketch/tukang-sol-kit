// Camera for "Bendungan Ditutup, Tapi Rodanya Berputar Tiap Malam": 19 shots, every join a
// ~6-frame cross-dissolve (DISSOLVES). Subjects 50-85% of frame height (MS/MCU default,
// FS only for gate-of-water / hometown / dawn scale shots), camera always moving push 1.10-1.18, ECU x3 inserts.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  buku: [[0, 1.34, -0.65], 0.78],    // water-level logbook insert
  papan: [[0, 1.32, -0.65], 0.82],   // BENDUNGAN DITUTUP sign insert
  foto: [[0, 1.34, -0.65], 0.78],    // father's photo insert
};
export const TAKES: Take[] = [
  // RESTAGE ronde 2 (motion 11.3 -> target >=12): FS/MS (karakter 50-85%, band bawah menyusut),
  // arc 14-28deg + crane di semua shot, push 1.18-1.22, el rendah agar lantai kosong berkurang.
  {name: 'rodamalam', why: 'HOOK: kakek pushes giant red wheel at midnight in rain; big arc', keys: [
    K(R.rodamalam, 'kakek', 'FS', -16, 3, 42, {push: 0.97, settle: [0.12, 2.5], arc: 24, sx: -0.14, crane: 3}),
    K(mid(R.rodamalam, R.posjaga, 0.55), 'kakek', 'FS', 16, 2, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 0.99, settle: [0.12, 2.5], arc: 12, sx: -0.1})]},
  {name: 'posjaga', why: 'question: empty guard post, lifts empty envelope, writes logbook', keys: [K(R.posjaga, 'kakek', 'FS', 12, 2, 42, {push: 0.98, settle: [0.12, 2.5], arc: -22, sx: 0.1, crane: -3, track: 2})]},
  {name: 'bukucatatan', why: 'INSERT water-level logbook 2019-2026, arc+crane', keys: [K(R.bukucatatan, 'prop:buku', 'ECU', -10, 6, 40, {push: 1.2, arc: 18, crane: -5})]},
  {name: 'insertpapan', why: 'INSERT BENDUNGAN DITUTUP sign with chain, arc+crane', keys: [K(R.insertpapan, 'prop:papan', 'ECU', 10, 6, 40, {push: 1.2, arc: -18, crane: 5})]},
  {name: 'gerbanggembok', why: 'heaves gate chain, climbs side fence', keys: [K(R.gerbanggembok, 'kakek', 'FS', -12, 3, 42, {push: 0.98, settle: [0.12, 2.5], arc: 20, crane: 3, sx: -0.1})]},
  {name: 'laritanggul', why: 'travel: runs the embankment in heavy rain with lantern', keys: [K(R.laritanggul, 'kakek', 'FS', 12, 3, 42, {push: 1.0, arc: -18, crane: -3, track: 2})]},
  {name: 'karungbawa', why: 'lifts sandbag to shoulder, walks it across storehouse', keys: [K(R.karungbawa, 'kakek', 'FS', -12, 3, 42, {push: 0.98, settle: [0.12, 2.5], arc: 20, crane: 3, track: 3})]},
  {name: 'tumpukkarung', why: 'heaves sandbag onto leaking embankment wall', keys: [K(R.tumpukkarung, 'kakek', 'FS', 14, 3, 42, {push: 0.98, settle: [0.12, 2.5], arc: -14, sx: -0.08, crane: -3})]},
  {name: 'lonceng', why: 'hauls warning bell rope hand over hand, bell swings big', keys: [K(R.lonceng, 'kakek', 'FS', -8, 0, 44, {push: 0.86, settle: [0.08, 2.5], arc: 14, crane: 4, sx: 0.02, sy: 0.1})]},
  {name: 'desahilir', why: 'villagers hear bell, run uphill with children; track', keys: [K(R.desahilir, ['woman', 'kid'], 'FS', 12, 2, 42, {push: 1.02, settle: [0.12, 2.5], arc: -14, crane: 4, track: 3})]},
  {name: 'pintuair', why: 'scale: heaves lever, sluice opens, water blasts out', keys: [K(R.pintuair, 'kakek', 'FS', -14, 2, 44, {push: 0.96, settle: [0.12, 2.5], arc: 22, crane: 4, sx: -0.14})]},
  {name: 'rodamacet', why: 'rusted gear in workshop will not budge', keys: [K(R.rodamacet, 'kakek', 'FS', 12, 3, 42, {push: 0.97, settle: [0.12, 2.5], arc: -20, crane: -3, sx: -0.1})]},
  {name: 'fotoayah', why: 'Nah INSERT father photo, hand holds frame, lantern swings', keys: [K(R.fotoayah, 'prop:foto', 'ECU', -10, 6, 40, {push: 1.22, arc: 20, crane: -6})]},
  {name: 'kampunghalaman', why: 'scale: hometown village below the hill, walks down', keys: [K(R.kampunghalaman, 'kakek', 'FS', 12, 2, 44, {push: 0.97, settle: [0.12, 2.5], arc: -16, crane: 4, track: 2})]},
  {name: 'rodatiapmalam', why: 'machine room: wheel turns smooth, oils the axle; big arc', keys: [
    K(R.rodatiapmalam, 'kakek', 'FS', 14, 3, 42, {push: 0.97, settle: [0.12, 2.5], arc: -24, sx: -0.14, crane: 3}),
    K(mid(R.rodatiapmalam, R.banjirbesar, 0.6), 'kakek', 'FS', -14, 2, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 0.99, settle: [0.12, 2.5], arc: -12, sx: -0.1})]},
  {name: 'banjirbesar', why: 'biggest flood night: runs embankment, heaves emergency lever', keys: [K(R.banjirbesar, 'kakek', 'FS', -12, 2, 42, {push: 0.98, settle: [0.12, 2.5], arc: 18, crane: -3, track: 2, sx: -0.08})]},
  {name: 'pintuairbuka', why: 'dawn scale: sluice fully open, village saved', keys: [K(R.pintuairbuka, 'kakek', 'FS', 14, 2, 44, {push: 0.96, settle: [0.12, 2.5], arc: -20, crane: 5, sx: 0.1})]},
  {name: 'warganaik', why: 'travel: villagers climb up with lanterns and food', keys: [K(R.warganaik, ['woman', 'kid', 'kakek'], 'MS', -12, 2, 42, {push: 1.04, settle: [0.12, 2.5], arc: 16, crane: 3, track: 2})]},
  {name: 'putarbersama', why: 'outcome: everyone pushes the red wheel together, morning', keys: [K(R.putarbersama, ['kakek', 'woman'], 'MS', 12, 2, 42, {push: 1.04, settle: [0.12, 2.5], arc: -18, crane: 3})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.posjaga, R.bukucatatan, R.insertpapan, R.gerbanggembok, R.laritanggul, R.karungbawa, R.tumpukkarung, R.lonceng, R.desahilir, R.pintuair, R.rodamacet, R.fotoayah, R.kampunghalaman, R.rodatiapmalam, R.banjirbesar, R.pintuairbuka, R.warganaik, R.putarbersama];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
