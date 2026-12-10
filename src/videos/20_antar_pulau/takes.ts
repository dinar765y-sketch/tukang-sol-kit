// Camera for "Pengantar Ikan ke Pulau yang Tidak Ada di Peta": 20 shots, every join a
// ~6-frame cross-dissolve. Subjects 50-85% of frame height in main shots; extreme scales:
// ECU net/basket (muat), aerial boat (dialog), ECU wave foreground (timba), map insert (nah).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
export const PROPS: Props = {
  keranjang: [[0.28, 0.75, 0.18], 0.62],  // full fish basket (muat ECU)
  peta: [[0.55, 1.32, -0.85], 0.78],      // empty sea-map board (peta)
  petalama: [[0, 1.22, -0.72], 0.85],     // crossed-out village map insert (nah)
  lonceng: [[0.48, 1.1, -1.15], 0.5],
  perahu: [[0, 0.35, -0.85], 1.55],
  keranjangbadai: [[0.3, 0.55, 0.2], 0.55],
  camar: [[0.75, 2.0, -1.3], 0.45],     // boat bell (karang)
  timbangan: [[0.28, 1.25, -0.55], 0.62], // market scale (pilih)
};
export const TAKES: Take[] = [
  {name: 'muat', why: 'HOOK ECU: basket+net foreground, kakek lifts it to the boat', keys: [K(R.muat, 'kakek', 'MS', -16, 6, 40, {push: 1.16})]},
  {name: 'peta', why: 'points at the empty spot on the sea map', keys: [K(R.peta, ['kakek', 'prop:peta'], 'MCU', 14, 6, 42, {push: 1.14})]},
  {name: 'tanya', why: 'market question, kakek refuses passengers', keys: [K(R.tanya, ['man', 'kakek', 'woman'], 'MS', -10, 6, 44, {push: 1.14})]},
  {name: 'pilih', why: 'freshest fish on the scale, pays cash', keys: [K(R.pilih, ['kakek', 'prop:timbangan'], 'MCU', -18, 8, 40, {push: 1.14})]},
  {name: 'tolak', why: 'refuses big ship, pushes small boat', keys: [K(R.tolak, ['kakek', 'man'], 'FS', 16, 7, 46, {push: 1.14})]},
  {name: 'dialog', why: 'AERIAL travel: small boat rowing on turquoise sea, dialogue', keys: [K(R.dialog, ['kakek', 'prop:perahu'], 'FS', -20, 32, 54, {push: 1.1})]},
  {name: 'camar', why: 'points at circling gull, MS in boat', keys: [K(R.camar, ['kakek', 'prop:camar'], 'MS', 18, 10, 44, {push: 1.14})]},
  {name: 'badai', why: 'storm wide: giant waves, hugs basket', keys: [K(R.badai, ['kakek', 'prop:keranjangbadai'], 'FS', -14, 8, 48, {push: 1.16})]},
  {name: 'timba', why: 'ECU wave foreground, bails then rows', keys: [K(R.timba, 'kakek', 'MCU', 16, 8, 40, {push: 1.16})]},
  {name: 'karang', why: 'reef islet, rings boat bell', keys: [
    K(R.karang, ['kakek', 'prop:lonceng'], 'FS', -16, 7, 44, {push: 1.12}),
    K(mid(R.karang, R.sambut, 0.55), 'kakek', 'MCU', 16, 6, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14})]},
  {name: 'sambut', why: 'village welcome: houses, drying fish, kids run', keys: [
    K(R.sambut, ['kakek', 'kid', 'youngman'], 'FS', 10, 9, 48, {push: 1.12}),
    K(mid(R.sambut, R.nah, 0.55), ['kid', 'youngman'], 'MS', -14, 6, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.12})]},
  {name: 'nah', why: 'INSERT old map crossed out DIHAPUS DARI PETA', keys: [K(R.nah, 'prop:petalama', 'MCU', -10, 9, 40, {push: 1.12})]},
  {name: 'asal', why: 'walks past empty houses, slumps', keys: [K(R.asal, 'kakek', 'MS', 14, 6, 42, {push: 1.12, track: 3})]},
  {name: 'bagi', why: 'hands fish free to last family', keys: [K(R.bagi, ['kakek', 'grandma', 'kid'], 'MS', -12, 6, 44, {push: 1.14})]},
  {name: 'makan', why: 'shared meal interior, steam plates', keys: [K(R.makan, ['kakek', 'grandma', 'kid'], 'MS', 12, 6, 42, {push: 1.14})]},
  {name: 'sekolah', why: 'school kids first share, flag+sign', keys: [K(R.sekolah, ['kakek', 'kid', 'teacher'], 'MS', -12, 7, 44, {push: 1.14})]},
  {name: 'sumur', why: 'well bucket pull then garden tend, arc', keys: [
    K(R.sumur, 'kakek', 'MS', 16, 7, 42, {push: 1.12}),
    K(mid(R.sumur, R.pamit, 0.58), 'kakek', 'MCU', -16, 6, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14})]},
  {name: 'pamit', why: 'sunset farewell wave at island pier', keys: [K(R.pamit, ['kakek', 'grandma', 'kid'], 'MS', -10, 6, 44, {push: 1.14})]},
  {name: 'malam', why: 'starry night row home, lamp glow, empty basket', keys: [K(R.malam, ['kakek', 'prop:perahu'], 'MS', 18, 9, 46, {push: 1.16})]},
  {name: 'akhir', why: 'outcome night pier: proud, points to horizon', keys: [
    K(R.akhir, 'kakek', 'MCU', -14, 6, 40, {push: 1.12}),
    K(mid(R.akhir, R.akhir + 4.5, 0.55), 'kakek', 'MS', 16, 7, 44, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.12})]},
];
export const DISSOLVES = [R.peta, R.tanya, R.pilih, R.tolak, R.dialog, R.camar, R.badai, R.timba, R.karang, R.sambut, R.nah, R.asal, R.bagi, R.makan, R.sekolah, R.sumur, R.pamit, R.malam, R.akhir];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
