// Camera for "Porter yang Menggendong Kulkas ke Puncak Gunung": 20 shots, every
// join a ~6-frame cross-dissolve (DISSOLVES). Subjects 50-85% of frame height
// (MS/MCU default, no FS), camera always moving push 1.12-1.16 + track/arc,
// ECU inserts x3 (tilting fridge, rope sway MCU, chained fridge door).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  kulkas: [[0, 1.05, -0.45], 0.95],
  kulkaswarung: [[0.38, 0.9, -0.45], 0.8],
  gendong: [[-0.3, 0.95, -0.4], [0.8, 0.9, 0.4]],
  gendongpos: [[-0.7, 1.0, -0.4], [0.75, 0.95, 0.4]],
  dorongprop: [[0.35, 0.95, -0.4], [0.85, 0.9, 0.4]],
  ikatprop: [[0.0, 0.9, -0.4], [0.8, 0.9, 0.4]],
  curiprop: [[0.6, 0.7, -0.3], [0.9, 0.8, 0.4]],   // tilting fridge ECU between rocks
  pintu: [[0, 1.1, -0.5], 0.85],      // chained fridge door ECU
};
export const TAKES: Take[] = [
  {name: 'hookgendong', why: 'HOOK: giant red fridge swaying on his back, narrow trail; arc reframe', keys: [
    K(R.hookgendong, ['rancher', 'prop:gendong'], 'FS', -14, 5, 42, {push: 1.14, track: 3, sy: -0.1}),
    K(mid(R.hookgendong, R.barangringan, 0.58), ['rancher', 'prop:gendong'], 'FS', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.16, sy: -0.1})]},
  {name: 'barangringan', why: 'question: light loads stroll past the fridge porter; arc', keys: [
    K(R.barangringan, ['rancher', 'youngman', 'prop:gendong'], 'FS', 12, 5, 42, {push: 1.12, track: 3, sy: -0.1}),
    K(mid(R.barangringan, R.ikatbasecamp, 0.58), ['rancher', 'prop:gendong'], 'FS', -14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14, sy: -0.1})]},
  {name: 'ikatbasecamp', why: 'hauling the fridge strap tight at basecamp', keys: [K(R.ikatbasecamp, ['rancher', 'prop:ikatprop'], 'FS', -12, 5, 42, {push: 1.14, sy: -0.1})]},
  {name: 'naikfajar', why: 'climbing dawn stone steps, fridge swaying', keys: [K(R.naikfajar, ['rancher', 'prop:gendong'], 'FS', 12, 6, 42, {push: 1.14, track: 3, sy: -0.1})]},
  {name: 'hutanpinus', why: 'ducking under pine branches, fridge smashing through', keys: [K(R.hutanpinus, ['rancher', 'prop:gendong'], 'FS', -12, 5, 42, {push: 1.14, track: 3, sy: -0.1})]},
  {name: 'miringkulkas', why: 'ECU fridge tilting left-right between rocks', keys: [K(R.miringkulkas, 'prop:kulkas', 'MCU', -8, 5, 40, {push: 1.14, ecu: true, sy: -0.2})]},
  {name: 'jembatan', why: 'suspension bridge swaying under the fridge, river below', keys: [K(R.jembatan, ['rancher', 'prop:gendong'], 'FS', -14, 7, 42, {push: 1.14, track: 3, sy: -0.1})]},
  {name: 'taligoyang', why: 'MCU leaning against the sway, hands on rope', keys: [K(R.taligoyang, 'rancher', 'MCU', 12, 5, 40, {push: 1.16, ecu: true, sy: -0.1})]},
  {name: 'hujantebing', why: 'rainy cliff climb, low angle', keys: [K(R.hujantebing, ['rancher', 'prop:gendong'], 'FS', -12, 3, 42, {push: 1.14, track: 3, sy: -0.1})]},
  {name: 'terpeleset', why: 'slip: shoulder catches the fridge', keys: [K(R.terpeleset, 'rancher', 'MCU', 12, 4, 40, {push: 1.16, sy: -0.1})]},
  {name: 'monyetkejar', why: 'running with fridge, monkeys chasing', keys: [K(R.monyetkejar, ['rancher', 'prop:gendong'], 'FS', -12, 5, 42, {push: 1.14, track: 3, sy: -0.1})]},
  {name: 'pospisang', why: 'monkey grabs banana off the strap at the post', keys: [K(R.pospisang, ['rancher', 'prop:gendongpos'], 'FS', 8, 5, 42, {push: 1.10, sy: -0.1})]},
  {name: 'nahkosong', why: 'Nah: fridge opened EMPTY at the summit warung; arc', keys: [
    K(R.nahkosong, ['rancher', 'shopper'], 'FS', -12, 5, 42, {push: 1.12, sy: -0.1}),
    K(mid(R.nahkosong, R.lemarimonyet, 0.6), 'shopper', 'FS', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14, sy: -0.1})]},
  {name: 'lemarimonyet', why: 'monkey hauls fridge handle, door will not budge', keys: [K(R.lemarimonyet, ['rancher', 'prop:kulkaswarung'], 'FS', -12, 5, 42, {push: 1.14, sy: -0.1})]},
  {name: 'curimakanan', why: 'flashback: monkey steals food, mother chases', keys: [K(R.curimakanan, ['shopper', 'prop:curiprop'], 'FS', -12, 5, 42, {push: 1.14, track: 3, sy: -0.1})]},
  {name: 'kotakterkunci', why: 'ECU chained padlocked fridge door', keys: [K(R.kotakterkunci, 'prop:pintu', 'MCU', 8, 6, 40, {push: 1.12, ecu: true, sy: -0.2})]},
  {name: 'dorongtanjakan', why: 'pushing fridge up last steep slope, low angle', keys: [K(R.dorongtanjakan, ['rancher', 'prop:dorongprop'], 'FS', -14, 3, 42, {push: 1.16, track: 3, sy: -0.1})]},
  {name: 'angkatmasuk', why: 'lifting fridge into warung, hikers cheer; arc', keys: [
    K(R.angkatmasuk, ['rancher', 'youngman'], 'FS', 12, 5, 42, {push: 1.12, sy: -0.1}),
    K(mid(R.angkatmasuk, R.warungramai, 0.6), 'rancher', 'FS', -14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14, sy: -0.1})]},
  {name: 'warungramai', why: 'packed night warung, monkey at the window; arc', keys: [
    K(R.warungramai, ['shopper', 'rancher'], 'FS', 12, 5, 42, {push: 1.12, sy: -0.1}),
    K(mid(R.warungramai, R.turunrusak, 0.58), 'rancher', 'FS', -14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14, sy: -0.1})]},
  {name: 'turunrusak', why: 'irony: descending with broken flapping fridge; arc', keys: [
    K(R.turunrusak, ['rancher', 'prop:gendong'], 'FS', -14, 5, 42, {push: 1.12, track: 3, sy: -0.1}),
    K(mid(R.turunrusak, R.turunrusak + 5, 0.55), ['rancher', 'prop:gendong'], 'FS', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14, sy: -0.1})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.barangringan, R.ikatbasecamp, R.naikfajar, R.hutanpinus, R.miringkulkas, R.jembatan, R.taligoyang, R.hujantebing, R.terpeleset, R.monyetkejar, R.pospisang, R.nahkosong, R.lemarimonyet, R.curimakanan, R.kotakterkunci, R.dorongtanjakan, R.angkatmasuk, R.warungramai, R.turunrusak];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
