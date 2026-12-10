// Camera for "Layangan Raksasa yang Tiga Tahun Tidak Pernah Turun": 20 shots, every join a
// ~6-frame cross-dissolve (DISSOLVES). Subjects 50-85% of frame height (MS/MCU default,
// FS only for aerial/hill/field scale shots), camera always moving push 1.16-1.22 (restage aksi 2026-12-09), ECU x2 inserts.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  layangan: [[0, 2.05, -1.15], 1.05],  // giant kite in the sunset sky (aerial hook)
  kertas: [[0, 1.0, -0.65], 0.6],    // half-finished kite insert
  janji: [[0, 1.0, -0.65], 0.6],     // promise paper insert
  simpul: [[0.55, 1.35, -0.8], 0.62],  // rope knot on the banyan trunk
};
export const TAKES: Take[] = [
  {name: 'aerial', why: 'HOOK extreme: giant kite fills sunset sky, rope diagonal down', keys: [K(R.aerial, 'prop:layangan', 'CU', -12, 10, 42, {push: 1.2})]},
  {name: 'beringin', why: 'kakek points at rope knot tied on banyan trunk', keys: [K(R.beringin, ['kakek', 'woman'], 'MCU', -12, 6, 42, {push: 1.18})]},
  {name: 'larang', why: 'question: scissors offered, kakek refuses both palms', keys: [K(R.larang, ['kakek', 'shopper2'], 'MCU', 12, 5, 42, {push: 1.18})]},
  {name: 'bengkel', why: 'splitting bamboo, building frame in kite workshop', keys: [K(R.bengkel, 'kakek', 'WS', -14, 6, 42, {push: 1.18})]},
  {name: 'kertas', why: 'INSERT half-finished colourful kite frame', keys: [K(R.kertas, 'prop:kertas', 'CU', 8, 8, 40, {push: 1.22})]},
  {name: 'sawah', why: 'running the bund pulling the string, sunset rice field', keys: [K(R.sawah, 'kakek', 'WS', -12, 7, 42, {push: 1.2, track: 3})]},
  {name: 'bukit', why: 'scale: wind hill launch, kite lifts off', keys: [K(R.bukit, 'kakek', 'WS', 14, 9, 44, {push: 1.18})]},
  {name: 'pasar', why: 'sunset market whispering, pointing at haunted kite', keys: [K(R.pasar, 'kakek', 'WS', 12, 6, 42, {push: 1.18, track: 3})]},
  {name: 'sekolah', why: 'REBUILT: kid jumps/waves at kite, paperboy runs home across yard', keys: [K(R.sekolah, ['kid', 'paperboy'], 'MS', -12, 6, 42, {push: 1.18, track: 2})]},
  {name: 'panjat', why: 'REBUILT low angle: young man climbs banyan trunk front-on, body travels up', keys: [K(R.panjat, 'youngman', 'MS', 10, -4, 42, {push: 1.2, track: 2})]},
  {name: 'henti', why: 'kakek runs in, stops him with bamboo stick', keys: [K(R.henti, ['kakek', 'youngman'], 'MCU', -12, 5, 42, {push: 1.2, track: 3})]},
  {name: 'atap', why: 'rooftop sad beats: slump sit -> weak wave -> tiredWalk along ridge; arc follows', keys: [
    K(R.atap, 'kakek', 'MS', 12, 12, 42, {push: 1.18}),
    K(mid(R.atap, R.ikatflash, 0.55), 'kakek', 'MS', -14, 9, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.18})]},
  {name: 'ikatflash', why: 'Nah flashback: son ties the knot, golden morning', keys: [K(R.ikatflash, ['rudi', 'kakek'], 'MCU', -12, 5, 42, {push: 1.2})]},
  {name: 'janji', why: 'INSERT promise paper on kite tail', keys: [K(R.janji, 'prop:janji', 'CU', -8, 8, 40, {push: 1.22})]},
  {name: 'terasmalam', why: 'night porch hug beat, suitcase beside them', keys: [K(R.terasmalam, ['rudi', 'kakek'], 'MCU', 12, 5, 42, {push: 1.18})]},
  {name: 'pergikoper', why: 'son walks away night road with suitcase, waving', keys: [K(R.pergikoper, 'rudi', 'WS', -12, 6, 42, {push: 1.18, track: 3})]},
  {name: 'lapangan', why: 'homecoming run into field, hug; arc reframe', keys: [
    K(R.lapangan, ['rudi', 'kakek'], 'MS', -12, 6, 42, {push: 1.18, track: 3}),
    K(mid(R.lapangan, R.tarik, 0.55), ['rudi', 'kakek'], 'MCU', 14, 5, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.2})]},
  {name: 'tarik', why: 'father son villagers pull rope together', keys: [K(R.tarik, ['kakek', 'rudi'], 'MS', -14, 6, 42, {push: 1.22})]},
  {name: 'turun', why: 'giant kite comes down onto the field, cheering', keys: [K(R.turun, ['kakek', 'rudi'], 'MS', 12, 8, 44, {push: 1.2})]},
  {name: 'gulung', why: 'outcome: heave kite high once more, then both wind string together; arc', keys: [
    K(R.gulung, ['kakek', 'rudi'], 'MCU', -12, 6, 42, {push: 1.18}),
    K(mid(R.gulung, R.gulung + 6, 0.55), ['kakek', 'rudi'], 'MCU', 14, 5, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.2})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.beringin, R.larang, R.bengkel, R.kertas, R.sawah, R.bukit, R.pasar, R.sekolah, R.panjat, R.henti, R.atap, R.ikatflash, R.janji, R.terasmalam, R.pergikoper, R.lapangan, R.tarik, R.turun, R.gulung];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
