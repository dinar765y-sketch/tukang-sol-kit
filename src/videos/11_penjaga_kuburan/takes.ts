// Camera for "Penjaga Kuburan dan Makam Tanpa Nama": 19 shots, every join a ~6-frame
// cross-dissolve (DISSOLVES). Batch-2 motion standard: subjects MCU/MS (50-85% frame height),
// camera ALWAYS moving with big amplitude — push 1.10-1.18 + arc 14-24deg + crane, varied per shot.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  surat: [[0, 1.05, -0.65], 0.66],      // worn letter insert (isi)
  nisan: [[0.45, 0.55, -1.3], 0.48],  // blank nisan insert
  makam: [[0.05, 0.5, -0.8], [0.78, 0.72, 0.5]],  // kakek + main grave together
};
export const TAKES: Take[] = [
  {name: 'tanam', why: 'HOOK MCU kakek planting flowers into the mound', keys: [K(R.tanam, 'prop:makam', 'MS', -18, 5, 42, {push: 1.14, arc: 18, crane: -4})]},
  {name: 'nisan', why: 'blank nisan + proud kakek, then INSERT nisan ?', keys: [K(R.nisan, 'prop:makam', 'MS', 16, 7, 42, {push: 1.1, arc: -14, crane: 4}), K(R.nisan + 1.5, 'prop:nisan', 'ECU', -8, 6, 40, {move: 'arc', lead: 0.35, dur: 0.9, push: 1.06, ecu: true})]},
  {name: 'gerbang', why: 'walks path, looks at empty gate', keys: [K(R.gerbang, 'kakek', 'MS', -10, 6, 44, {push: 1.14, arc: 16, track: 3})]},
  {name: 'tanya', why: 'MCU point at flowers then think (the question)', keys: [K(R.tanya, 'kakek', 'MS', 14, 8, 42, {push: 1.15, arc: -18, crane: 4})]},
  {name: 'rawat', why: 'siram->sapu->push nisan, side-on big verbs', keys: [K(R.rawat, 'prop:makam', 'MS', -18, 5, 42, {push: 1.16, arc: 22, crane: -5})]},
  {name: 'ramai', why: 'other family crying/praying at graves', keys: [K(R.ramai, ['woman', 'grandma', 'kid'], 'FS', 8, 7, 44, {push: 1.15, arc: -16, crane: 4})]},
  {name: 'sepi', why: 'kakek trudges past flower grave alone', keys: [K(R.sepi, 'kakek', 'MS', -8, 6, 44, {push: 1.13, arc: 18, track: 3})]},
  {name: 'bisik', why: 'villagers whisper/point, kakek behind', keys: [K(R.bisik, ['woman', 'youngman', 'shopper'], 'MS', 10, 7, 44, {push: 1.15, arc: -20, crane: 5})]},
  {name: 'tunggu', why: 'MCU listening toward empty gate', keys: [K(R.tunggu, 'kakek', 'MS', -16, 8, 42, {push: 1.15, arc: 20, crane: -4})]},
  {name: 'kutip', why: 'kid points + asks, kakek crouches', keys: [K(R.kutip, ['kid', 'kakek'], 'MS', 12, 7, 42, {push: 1.16, arc: -18, crane: 4})]},
  {name: 'baca', why: 'kakek reading worn letter, then ECU face+letter', keys: [K(R.baca, ['kakek', 'kid'], 'MS', -12, 9, 42, {push: 1.1, arc: 14, crane: -4}), K(R.baca + 2.6, 'kakek', 'MCU', 10, 7, 40, {move: 'arc', lead: 0.35, dur: 0.9, push: 1.05, ecu: true})]},
  {name: 'titip', why: 'FLASHBACK serah surat, then ECU woman handing over', keys: [K(R.titip, ['woman', 'kakek', 'kid'], 'MS', 14, 7, 42, {push: 1.1, arc: -14, crane: 4}), K(R.titip + 1.4, 'woman', 'MCU', -10, 7, 40, {move: 'arc', lead: 0.35, dur: 0.9, push: 1.05, ecu: true})]},
  {name: 'pergi', why: 'family walks off with suitcases, kakek waves', keys: [K(R.pergi, ['woman', 'kid', 'kakek'], 'FS', -10, 6, 44, {push: 1.14, arc: 18, track: 4})]},
  {name: 'isi', why: 'INSERT letter text fills frame', keys: [K(R.isi, 'prop:surat', 'MCU', 10, 9, 40, {push: 1.14, arc: -16, crane: 4})]},
  {name: 'musim', why: 'seasons: watering on, leaves fall', keys: [K(R.musim, 'prop:makam', 'MS', -16, 5, 42, {push: 1.16, arc: 22, crane: -6})]},
  {name: 'tiba', why: 'family at gate with suitcases, kid points', keys: [K(R.tiba, ['woman', 'kid', 'kakek'], 'FS', 10, 7, 44, {push: 1.15, arc: -18, crane: 5})]},
  {name: 'lari', why: 'family runs to the grave, kakek cheers', keys: [K(R.lari, ['woman', 'kid', 'kakek'], 'FS', -12, 6, 44, {push: 1.15, arc: 20, track: 3})]},
  {name: 'haru', why: 'crying at tended grave, then ECU woman', keys: [K(R.haru, ['woman', 'kid', 'kakek'], 'MS', 12, 7, 42, {push: 1.1, arc: -14, crane: 4}), K(R.haru + 1.5, 'woman', 'MCU', -10, 7, 40, {move: 'arc', lead: 0.35, dur: 0.9, push: 1.05, ecu: true})]},
  {name: 'bersama', why: 'OUTCOME planting together at golden hour', keys: [K(R.bersama, ['kakek', 'woman', 'kid'], 'FS', -8, 8, 44, {push: 1.16, arc: 20, crane: 6})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.nisan, R.gerbang, R.tanya, R.rawat, R.ramai, R.sepi, R.bisik, R.tunggu, R.kutip, R.baca, R.titip, R.pergi, R.isi, R.musim, R.tiba, R.lari, R.haru, R.bersama];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
