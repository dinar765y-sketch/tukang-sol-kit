// Camera for "Terkunci Berdua dengan Singa": 20 shots, every join a ~6-frame
// cross-dissolve (DISSOLVES). Subjects 50-85% of frame height (MS/MCU default,
// WS only for the aerial scale shot), camera always moving push 1.10-1.18,
// ECU x4 (lion yawn, padlock, collar key, toothless mouth).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  singa: [[0, 1.0, -0.7], 0.72],
  gembok: [[0, 1.0, -0.65], 0.68],
  kalung: [[0, 0.98, -0.65], 0.7],
  mulut: [[0, 0.95, -0.65], 0.72],
  terkunci: [[0.05, 0.85, -0.42], 1.04],
  gerbang: [[0, 1.05, -0.72], 1.16],
  gajah: [[-0.22, 0.9, -0.57], 1.01],
  monyet: [[0.1, 1.0, -0.57], 1.12],
  kunciluar: [[-0.05, 0.85, -0.47], 1.00],
  merangkak: [[0.1, 0.62, -0.37], 0.94],
  sentuh: [[0.1, 0.75, -0.42], 1.03],
  panjat: [[-0.05, 0.95, -0.52], 1.00],
  loket: [[0.05, 0.9, -0.62], 1.04],
  jinak: [[0.0, 0.82, -0.47], 0.97],
  makan: [[-0.05, 0.8, -0.42], 1.04],
  bebas: [[0.05, 0.85, -0.52], 1.06],
  suvenir: [[0.05, 0.9, -0.57], 1.04],
  jeruji: [[0.0, 0.85, -0.42], 0.94],
  klinik: [[0.1, 0.95, -0.62], 1.04],
  pulang: [[0, 0.85, -0.52], 1.06],
};
export const TAKES: Take[] = [
  {name: 'terkunci', why: 'HOOK: keeper locked in with the waking lion, through bars', keys: [K(R.terkunci, 'prop:terkunci', 'MS', -12, 5, 42, {push: 1.22})]},
  {name: 'singaecu', why: 'ECU lion yawns wide, toothless', keys: [K(R.singaecu, 'prop:singa', 'MCU', -8, 6, 40, {push: 1.2})]},
  {name: 'jeruji', why: 'question: shaking the bars, no spare key; arc reframe', keys: [
    K(R.jeruji, 'prop:jeruji', 'MS', 12, 5, 42, {push: 1.2}),
    K(mid(R.jeruji, R.gerbang, 0.55), 'rancher', 'MS', -14, 6, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.22})]},
  {name: 'gerbang', why: 'morning: through the zoo gate with meat bucket; arc reframe', keys: [
    K(R.gerbang, 'prop:gerbang', 'MS', -12, 5, 42, {push: 1.2, track: 3}),
    K(mid(R.gerbang, R.gajah, 0.55), 'rancher', 'MS', 14, 5, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.22})]},
  {name: 'gajah', why: 'feeding the elephant, trunk spray', keys: [K(R.gajah, 'prop:gajah', 'MS', -12, 6, 42, {push: 1.22}),
    K(R.gajah + 1.4, 'rancher', 'MS', 6, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.22})]},
  {name: 'monyet', why: 'shooing the hat-stealing monkey', keys: [K(R.monyet, 'prop:monyet', 'MS', 12, 6, 42, {push: 1.2}),
    K(R.monyet + 1.4, 'rancher', 'MS', -4, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.22})]},
  {name: 'kunciluar', why: 'key drops inside the cage, shock point', keys: [K(R.kunciluar, 'prop:kunciluar', 'MS', -12, 5, 42, {push: 1.22}),
    K(R.kunciluar + 1.4, 'rancher', 'MS', 6, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.22})]},
  {name: 'merangkak', why: 'crawling in low toward the key, lion asleep', keys: [K(R.merangkak, 'prop:merangkak', 'MS', 14, 3, 42, {push: 1.25, track: 3}),
    K(R.merangkak + 1.4, 'rancher', 'MS', 6, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.22})]},
  {name: 'sentuhkunci', why: 'touches the key, door swings shut behind', keys: [K(R.sentuhkunci, 'prop:sentuh', 'MS', -12, 5, 42, {push: 1.22})]},
  {name: 'pintuslam', why: 'ECU door slams, padlock clicks from outside', keys: [K(R.pintuslam, 'prop:gembok', 'MCU', 8, 6, 40, {push: 1.2})]},
  {name: 'panjat', why: 'climbing the bars shouting for help', keys: [K(R.panjat, 'prop:panjat', 'MS', -14, 8, 42, {push: 1.25}),
    K(R.panjat + 1.4, 'rancher', 'MS', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.22})]},
  {name: 'loket', why: 'excursion: visitors flee the ticket booth', keys: [K(R.loket, 'prop:loket', 'MS', 12, 5, 42, {push: 1.2, track: 3})]},
  {name: 'klinik', why: 'vet dialogue clue: dia ompong; arc reframe', keys: [
    K(R.klinik, 'prop:klinik', 'MS', -12, 5, 42, {push: 1.2}),
    K(mid(R.klinik, R.singajinak, 0.55), 'nurse', 'MCU', 14, 6, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.22})]},
  {name: 'singajinak', why: 'Nah: empty hand presented, lion comes tame', keys: [K(R.singajinak, 'prop:jinak', 'MS', -12, 5, 42, {push: 1.22}),
    K(R.singajinak + 1.4, 'rancher', 'MS', 6, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.22})]},
  {name: 'kalungecu', why: 'INSERT spare key on the lion collar', keys: [K(R.kalungecu, 'prop:kalung', 'MCU', 8, 6, 40, {push: 1.2})]},
  {name: 'berimakan', why: 'trembling hand offers the big meat', keys: [K(R.berimakan, 'prop:makan', 'MS', 12, 5, 42, {push: 1.22}),
    K(R.berimakan + 1.4, 'rancher', 'MS', -6, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.22})]},
  {name: 'mulutecu', why: 'ECU toothless mouth chewing at his palm', keys: [K(R.mulutecu, 'prop:mulut', 'MCU', -8, 6, 40, {push: 1.2})]},
  {name: 'lepaskunci', why: 'key off the collar, door opens, walks out; arc', keys: [
    K(R.lepaskunci, 'prop:bebas', 'MS', -12, 5, 42, {push: 1.2, track: 3}),
    K(mid(R.lepaskunci, R.suvenir, 0.6), 'rancher', 'MS', 14, 5, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.22})]},
  {name: 'suvenir', why: 'outcome: lion plush sold out in souvenir shop', keys: [K(R.suvenir, 'prop:suvenir', 'MS', -12, 5, 42, {push: 1.2}),
    K(R.suvenir + 1.4, 'rancher', 'MS', 6, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.22})]},
  {name: 'pulang', why: 'sunset road home, wave; arc reframe', keys: [
    K(R.pulang, 'prop:pulang', 'MS', -14, 5, 42, {push: 1.2, track: 3}),
    K(mid(R.pulang, R.pulang + 6, 0.55), 'rancher', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.22})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.singaecu, R.jeruji, R.gerbang, R.gajah, R.monyet, R.kunciluar, R.merangkak, R.sentuhkunci, R.pintuslam, R.panjat, R.loket, R.klinik, R.singajinak, R.kalungecu, R.berimakan, R.mulutecu, R.lepaskunci, R.suvenir, R.pulang];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
