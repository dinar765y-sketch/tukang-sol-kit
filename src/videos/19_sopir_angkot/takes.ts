// Camera for "Halte yang Sudah Dibongkar": 20 shots, every join a ~6-frame cross-dissolve.
// Subjects 50-85% of frame height in >=70% of character shots; wide only jembatan/sepi/garasi;
// ECU interior x2 + inserts x2; camera always moving (push 1.1-1.22, arc reframes, track).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
export const PROPS: Props = {
  termos: [[0, 1.05, -0.65], 0.72],     // red thermos insert
  papan: [[0.1, 1.05, -0.65], 0.85],    // HALTE DIBONGKAR sign insert
  jam: [[0.85, 1.9, -0.9], 0.55],       // midnight clock (klakson)
};
export const TAKES: Take[] = [
  {name: 'berhenti', why: 'HOOK: angkot stops at demolished halte, driver presents empty stop', keys: [K(R.berhenti, 'youngman', 'WS', -14, 6, 44, {push: 1.16, track: 3})]},
  {name: 'pintu', why: 'ECU interior: driver opens door, empty front seat', keys: [K(R.pintu, ['youngman'], 'MCU', 12, 5, 40, {push: 1.14, sx: 0.12})]},
  {name: 'tanya', why: 'question: fellow driver points at clock in terminal waiting room', keys: [K(R.tanya, ['man', 'youngman'], 'MCU', -12, 6, 42, {push: 1.14})]},
  {name: 'berangkat', why: 'travel: departs neon terminal gate, officer waves', keys: [K(R.berangkat, ['youngman','cop'], 'WS', 14, 7, 44, {push: 1.12, track: 4})]},
  {name: 'sekolah', why: 'kid runs to school halte, driver waves', keys: [K(R.sekolah, ['kid', 'youngman'], 'MS', -10, 6, 42, {push: 1.14, track: 2})]},
  {name: 'pasar', why: 'night market passengers stream, front seat empty', keys: [
    K(R.pasar, ['woman', 'shopper', 'kid', 'youngman'], 'MS', 8, 7, 44, {push: 1.12}),
    K(mid(R.pasar, R.dialog, 0.6), 'youngman', 'MCU', -14, 5, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14})]},
  {name: 'dialog', why: 'ECU interior dialogue: point at seat, driver shakes head smiling', keys: [K(R.dialog, ['youngman', 'shopper'], 'ECU', -10, 5, 40, {push: 1.12, ecu: true})]},
  {name: 'rs', why: 'hospital front: passenger alights, nurse waves', keys: [K(R.rs, ['woman', 'nurse'], 'MS', 12, 6, 42, {push: 1.14})]},
  {name: 'gang', why: 'travel: threads kampung alley, grandma waves', keys: [K(R.gang, ['youngman','grandma'], 'WS', -16, 8, 44, {push: 1.12, track: 4})]},
  {name: 'jembatan', why: 'aerial flyover wide above city lights (scale extreme)', keys: [K(R.jembatan, 'youngman', 'WS', 0, 16, 48, {push: 1.18})]},
  {name: 'klakson', why: 'midnight ruins: honks twice then waits, clock 00.00', keys: [
    K(R.klakson, 'youngman', 'WS', 14, 6, 44, {push: 1.14}),
    K(mid(R.klakson, R.warung, 0.62), ['youngman', 'prop:jam'], 'MCU', -12, 8, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.12})]},
  {name: 'warung', why: 'coffee stall: other drivers laugh, he sips unbothered', keys: [K(R.warung, ['man', 'shopper2', 'youngman'], 'MS', -12, 6, 42, {push: 1.16})]},
  {name: 'sepi', why: 'empty edge-of-town road wide, moon', keys: [K(R.sepi, 'youngman', 'WS', 10, 10, 46, {push: 1.16, track: 3})]},
  {name: 'dulu', why: 'flashback golden intact halte: wife boards last with thermos', keys: [K(R.dulu, ['youngwoman', 'youngman'], 'MS', -12, 6, 42, {push: 1.14})]},
  {name: 'termos', why: 'INSERT red thermos TEH UNTUKMU', keys: [K(R.termos, 'prop:termos', 'MCU', -8, 8, 40, {push: 1.12})]},
  {name: 'janji', why: 'INSERT tilted HALTE DIBONGKAR sign, hand touches it', keys: [K(R.janji, ['prop:papan', 'youngman'], 'MCU', 10, 7, 40, {push: 1.12})]},
  {name: 'rumah', why: 'wife leaves her house carrying thermos', keys: [K(R.rumah, 'youngwoman', 'MS', -14, 6, 42, {push: 1.14, track: 3})]},
  {name: 'puing', why: 'wife waves thermos in ruins, driver reacts', keys: [K(R.puing, ['youngwoman', 'youngman'], 'WS', 12, 6, 44, {push: 1.18})]},
  {name: 'duduk', why: 'interior: wife sits in always-empty front seat', keys: [K(R.duduk, ['youngman', 'youngwoman'], 'MCU', -10, 5, 40, {push: 1.14})]},
  {name: 'garasi', why: 'pool at dawn: last angkot home, walk off together', keys: [
    K(R.garasi, ['youngman', 'youngwoman'], 'MS', 8, 8, 44, {push: 1.12}),
    K(mid(R.garasi, R.garasi + 3.4, 0.55), ['youngman', 'youngwoman'], 'MCU', -12, 5, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14})]},
];
export const DISSOLVES = [R.pintu, R.tanya, R.berangkat, R.sekolah, R.pasar, R.dialog, R.rs, R.gang, R.jembatan, R.klakson, R.warung, R.sepi, R.dulu, R.termos, R.janji, R.rumah, R.puing, R.duduk, R.garasi];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
