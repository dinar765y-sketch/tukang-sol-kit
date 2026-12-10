// Camera for "Tukang Pos yang Mengantar Surat 30 Tahun Terlambat": 18 shots, every join a ~6-frame
// cross-dissolve (DISSOLVES). Batch-2 motion standard: subjects 50–85% of frame height in most shots
// (MS/FS/MCU, not WS), camera ALWAYS moving with big amplitude — push 1.14–1.24, pull 0.86–0.9,
// arc ±16–24°, crane — varied per shot; second keys (arc/dolly) on the long shots.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  amplop: [[0, 1.15, -0.7], 0.62],      // yellowed envelope insert
  bingkai: [[0.12, 1.85, -1.72], 0.72], // framed letter + husband photo insert
};
export const TAKES: Take[] = [
  {name: 'ketuk', why: 'HOOK: postman knocking big, side view', keys: [K(R.ketuk, 'staf', 'MS', -14, 6, 42, {push: 1.18, arc: 16})]},
  {name: 'amplop', why: 'INSERT envelope TERLAMBAT 30 TAHUN', keys: [K(R.amplop, 'prop:amplop', 'MCU', -16, 10, 40, {push: 1.2, arc: -14})]},
  {name: 'tanya', why: 'question two-shot, shrug vs listen', keys: [K(R.tanya, ['staf', 'grandma'], 'MS', 12, 5, 42, {push: 1.14, arc: -18})]},
  {name: 'bongkar', why: 'storeroom crate shove/pull', keys: [K(R.bongkar, ['staf', 'koordinator'], 'MS', -16, 7, 42, {push: 1.16, crane: 0.35})]},
  {name: 'karung', why: 'lifting the dusty sack out', keys: [K(R.karung, ['staf', 'koordinator'], 'MS', 14, 4, 42, {push: 1.2, arc: 18})]},
  {name: 'baca', why: 'reading the address, then pointing', keys: [K(R.baca, 'staf', 'MCU', -18, 8, 40, {push: 1.16, arc: 20})]},
  {name: 'lari', why: 'running the alley, camera tracks', keys: [K(R.lari, 'staf', 'FS', -10, 6, 44, {push: 1.14, track: 3, arc: -16})]},
  {name: 'pintu', why: 'knock + confused granddaughter', keys: [K(R.pintu, ['staf', 'youngwoman'], 'MS', -18, 9, 42, {push: 1.18, arc: 18})]},
  {name: 'keluar', why: 'grandma shuffles out holding frame', keys: [K(R.keluar, ['grandma', 'staf'], 'MS', 16, 4, 42, {push: 1.14, arc: -16})]},
  {name: 'serah', why: 'the hand-over, envelope between them', keys: [K(R.serah, ['staf', 'grandma'], 'MS', -10, 7, 42, {push: 1.2, arc: 16})]},
  {name: 'bisik', why: 'dialogue whisper MCU then arc wider', keys: [
    K(R.bisik, 'grandma', 'MCU', -14, 6, 40, {push: 1.14}),
    K(mid(R.bisik, R.tunggu, 0.55), ['grandma', 'staf'], 'MS', 12, 5, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.1})]},
  {name: 'tunggu', why: 'flashback porch wait, husband leaves bg', keys: [
    K(R.tunggu, ['youngwoman', 'man'], 'MS', 16, 7, 42, {push: 1.12}),
    K(mid(R.tunggu, R.tulis, 0.55), 'youngwoman', 'MCU', -14, 6, 40, {move: 'dolly', lead: 0.3, dur: 0.8, push: 1.12})]},
  {name: 'tulis', why: 'Nah answer: husband writes the letter', keys: [
    K(R.tulis, 'man', 'MS', -16, 8, 42, {push: 1.16, arc: 18}),
    K(mid(R.tulis, R.jatuh, 0.6), 'man', 'MCU', 14, 6, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.12})]},
  {name: 'jatuh', why: 'sack falls off post cart (wide action)', keys: [K(R.jatuh, ['staf', 'koordinator'], 'WS', 8, 7, 44, {push: 1.14, crane: -0.3, arc: 14})]},
  {name: 'debu', why: 'sweeping decades of dust off sack', keys: [K(R.debu, ['staf', 'koordinator'], 'MS', -14, 7, 42, {push: 1.18, arc: -20})]},
  {name: 'baca2', why: 'reading to the end on porch', keys: [K(R.baca2, ['grandma', 'youngwoman'], 'MS', 12, 6, 42, {push: 1.2, arc: 16})]},
  {name: 'lega', why: 'relieved laughter, both cheer', keys: [K(R.lega, ['grandma', 'youngwoman'], 'MS', -12, 5, 42, {push: 1.12, arc: -18, crane: 0.3})]},
  {name: 'bingkai', why: 'framed letter outcome, then insert', keys: [
    K(R.bingkai, ['grandma', 'youngwoman'], 'MS', 10, 6, 42, {push: 1.12}),
    K(mid(R.bingkai, R.bingkai + 5.2, 0.55), 'prop:bingkai', 'MCU', -12, 8, 40, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.14})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.amplop, R.tanya, R.bongkar, R.karung, R.baca, R.lari, R.pintu, R.keluar, R.serah, R.bisik, R.tunggu, R.tulis, R.jatuh, R.debu, R.baca2, R.lega, R.bingkai];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
