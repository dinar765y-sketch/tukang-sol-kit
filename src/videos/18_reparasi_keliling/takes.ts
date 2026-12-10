// Camera for "Tukang Reparasi yang Menolak Bayaran": 18 shots, every join a ~6-frame cross-dissolve.
// Subjects 50-85% of frame height (MS/MCU default, ECU x4, FS only travel), camera always moving.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
export const PROPS: Props = {
  kompor: [[0.15, 0.72, -0.5], 0.55],     // oil stove ECU (api)
  gigi: [[0, 1.12, -0.65], 0.78],         // found gear insert (gigi)
  radio: [[0.3, 1.02, -0.6], 0.58],       // wooden radio (radio)
  amplop: [[-0.12, 0.95, -0.35], 0.6],    // envelope + toolbox (amplop)
  bengkelset: [[0.15, 1.25, -0.8], [0.85, 0.85, 0.4]],
  sepeda: [[0, 0.75, -0.15], [0.8, 0.6, 0.3]],
  pasarset: [[0.2, 0.9, -0.8], [0.9, 0.7, 0.4]],
  pinturumah: [[0.55, 1.2, -1.4], [0.7, 1.0, 0.3]],
};
export const TAKES: Take[] = [
  {name: 'bengkel', why: 'HOOK: refuses envelope in brick workshop, GRATIS note behind', keys: [K(R.bengkel, ['mechanic', 'prop:bengkelset'], 'MS', -14, 5, 42, {push: 1.16})]},
  {name: 'gang', why: 'travel: pushes bicycle through laundry alley', keys: [K(R.gang, ['mechanic', 'prop:sepeda'], 'MS', 16, 6, 42, {push: 1.12, track: 3})]},
  {name: 'tanya', why: 'ECU question: thinks, points at UJUNG DESA sign', keys: [
    K(R.tanya, 'mechanic', 'ECU', -12, 4, 40, {push: 1.12, ecu: true}),
    K(mid(R.tanya, R.dapur, 0.58), 'mechanic', 'MCU', 16, 6, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.12})]},
  {name: 'dapur', why: 'crouches at oil stove, customer watches', keys: [K(R.dapur, ['mechanic', 'woman'], 'MCU', -16, 7, 42, {push: 1.14})]},
  {name: 'api', why: 'ECU stove: blue flame blooms', keys: [K(R.api, 'prop:kompor', 'MCU', -14, 8, 40, {push: 1.16})]},
  {name: 'pasar', why: 'rummages scrap pile under tarps, seller hawks', keys: [K(R.pasar, ['mechanic', 'prop:pasarset'], 'MS', 14, 7, 42, {push: 1.14})]},
  {name: 'gigi', why: 'INSERT found gear with price label', keys: [K(R.gigi, 'prop:gigi', 'MCU', -10, 9, 40, {push: 1.12})]},
  {name: 'sekolah', why: 'lifts wall clock, class cheers', keys: [
    K(R.sekolah, ['mechanic', 'teacher'], 'MS', -12, 6, 44, {push: 1.1}),
    K(mid(R.sekolah, R.warung, 0.55), ['kid', 'paperboy', 'teacher'], 'MS', 14, 5, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14})]},
  {name: 'warung', why: 'dialogue: owner asks, mechanic sips and smiles', keys: [
    K(R.warung, ['man', 'mechanic'], 'MS', -14, 5, 42, {push: 1.12}),
    K(mid(R.warung, R.teras, 0.58), ['mechanic', 'man'], 'MCU', 16, 5, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14})]},
  {name: 'teras', why: 'pumps child bicycle tyre on terrace', keys: [K(R.teras, ['mechanic', 'kid'], 'MCU', -16, 7, 42, {push: 1.14})]},
  {name: 'jembatan', why: 'travel FS: bicycle across bamboo bridge to sawah', keys: [K(R.jembatan, 'mechanic', 'WS', 12, 8, 44, {push: 1.12, track: 3})]},
  {name: 'nah', why: 'ECU reveal at sawah: family photo, moved smile', keys: [
    K(R.nah, 'mechanic', 'ECU', -12, 4, 40, {push: 1.12, ecu: true}),
    K(mid(R.nah, R.ketuk, 0.58), 'mechanic', 'MCU', 16, 6, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.12})]},
  {name: 'ketuk', why: 'knocks on old house door at dusk', keys: [K(R.ketuk, ['mechanic', 'prop:pinturumah'], 'MS', -16, 6, 42, {push: 1.16})]},
  {name: 'pintu', why: 'mother opens door with oil lamp', keys: [K(R.pintu, ['grandma', 'mechanic'], 'MCU', 14, 5, 42, {push: 1.14})]},
  {name: 'radio', why: 'turns wooden radio knob, song glow', keys: [
    K(R.radio, ['mechanic', 'prop:radio'], 'MCU', -16, 7, 42, {push: 1.12}),
    K(mid(R.radio, R.teh, 0.6), 'prop:radio', 'MCU', 14, 8, 40, {move: 'arc', lead: 0.25, dur: 0.7, push: 1.14})]},
  {name: 'teh', why: 'mother pours tea, he sips', keys: [K(R.teh, ['grandma', 'mechanic'], 'MCU', -12, 6, 42, {push: 1.16})]},
  {name: 'amplop', why: 'envelope pushed back, food parcel taken', keys: [
    K(R.amplop, ['grandma', 'mechanic'], 'MCU', -12, 6, 42, {push: 1.1}),
    K(mid(R.amplop, R.pulang, 0.55), 'mechanic', 'MCU', 16, 5, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14})]},
  {name: 'pulang', why: 'outcome: home at night with parcel, mother waves', keys: [
    K(R.pulang, ['mechanic', 'prop:sepeda'], 'MS', 14, 6, 42, {push: 1.1, track: 3}),
    K(mid(R.pulang, R.pulang + 5.5, 0.55), 'mechanic', 'WS', -10, 8, 44, {move: 'dolly', lead: 0.3, dur: 0.8, push: 1.08, track: 3})]},
];
export const DISSOLVES = [R.gang, R.tanya, R.dapur, R.api, R.pasar, R.gigi, R.sekolah, R.warung, R.teras,
  R.jembatan, R.nah, R.ketuk, R.pintu, R.radio, R.teh, R.amplop, R.pulang];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
