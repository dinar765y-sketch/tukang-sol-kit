// Camera for "Pelatih Senam yang Kalah Lincah dari Nenek-Nenek": 20 shots, every
// join a ~6-frame cross-dissolve (DISSOLVES). Subjects 50-85% of frame height
// (MS/MCU default, FS only for the two stage scale shots), camera always moving
// push 1.10-1.18, ECU document inserts x3 (schedule, score, old photo) + trophy.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  jadwal: [[0, 1.05, -0.6], 0.82],   // senam schedule board insert
  skor: [[0, 1.05, -0.6], 0.82],     // competition score board insert
  foto: [[0, 1.05, -0.6], 0.8],      // old photo insert
  piala: [[0, 1.55, -0.45], 0.62],   // trophy above coach's head
};
export const TAKES: Take[] = [
  {name: 'lompathook', why: 'HOOK: coach out of breath, grandmas bouncing behind', keys: [K(R.lompathook, ['youngwoman', 'grandma'], 'MS', -12, 5, 42, {push: 1.14, sy: -0.3})]},
  {name: 'neneklompat', why: 'troupe jumps in sync without stopping', keys: [K(R.neneklompat, ['grandma', 'teacher'], 'MS', 12, 5, 42, {push: 1.16, sy: -0.3})]},
  {name: 'tanyabotol', why: 'question: coach limp seated, grandma lifts bottle high; arc', keys: [
    K(R.tanyabotol, ['youngwoman', 'grandma'], 'MS', -12, 5, 42, {push: 1.12, sy: -0.3}),
    K(mid(R.tanyabotol, R.balaiayun, 0.58), 'grandma', 'MS', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14, sy: -0.3})]},
  {name: 'balaiayun', why: 'hall: wide synchronised arm swings', keys: [K(R.balaiayun, ['grandma', 'youngwoman'], 'MS', 12, 5, 42, {push: 1.14, sy: -0.3})]},
  {name: 'jadwalinsert', why: 'INSERT senam schedule document ECU', keys: [K(R.jadwalinsert, 'prop:jadwal', 'MCU', -8, 5, 40, {push: 1.12, ecu: true, sy: -0.18})]},
  {name: 'tamanjatuh', why: 'park: coach squats then falls seated, grandmas laugh; arc', keys: [
    K(R.tamanjatuh, ['youngwoman', 'grandma'], 'MS', -12, 5, 42, {push: 1.12, sy: -0.3}),
    K(mid(R.tamanjatuh, R.pasarangkat, 0.6), 'youngwoman', 'MS', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14, sy: -0.3})]},
  {name: 'pasarangkat', why: 'market: shopping lifted like dumbbells', keys: [K(R.pasarangkat, ['grandma', 'youngwoman'], 'MS', 12, 5, 42, {push: 1.14, sy: -0.3})]},
  {name: 'pasarjalan', why: 'travel: fast walk around the market stalls', keys: [K(R.pasarjalan, 'grandma', 'MS', -12, 6, 42, {push: 1.14, track: 3, sy: -0.3})]},
  {name: 'puskesmaslari', why: 'travel: coach runs chasing, grandma leads from chair; arc', keys: [
    K(R.puskesmaslari, ['youngwoman', 'grandma'], 'MS', -12, 5, 42, {push: 1.12, track: 3, sy: -0.3}),
    K(mid(R.puskesmaslari, R.panggunglatihan, 0.6), 'grandma', 'MS', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14, sy: -0.3})]},
  {name: 'panggunglatihan', why: 'stage rehearsal scale shot, troupe in sync', keys: [K(R.panggunglatihan, ['grandma', 'youngwoman'], 'MS', 12, 5, 42, {push: 1.12, sy: -0.3})]},
  {name: 'skorinsert', why: 'INSERT competition score document ECU', keys: [K(R.skorinsert, 'prop:skor', 'MCU', 8, 5, 40, {push: 1.12, ecu: true, sy: -0.18})]},
  {name: 'nahnenek', why: 'Nah: moves are grandma creation; arc reframe', keys: [
    K(R.nahnenek, ['grandma', 'youngwoman'], 'MS', -12, 5, 42, {push: 1.12, sy: -0.3}),
    K(mid(R.nahnenek, R.tumbuktimba, 0.58), 'grandma', 'MS', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14, sy: -0.3})]},
  {name: 'tumbuktimba', why: 'pounding rice then drawing well water', keys: [K(R.tumbuktimba, 'grandma', 'MS', -14, 5, 42, {push: 1.14, sy: -0.3})]},
  {name: 'fotolama', why: 'INSERT old photo document ECU', keys: [K(R.fotolama, 'prop:foto', 'MCU', -8, 5, 40, {push: 1.12, ecu: true, sy: -0.18})]},
  {name: 'aluangkat', why: 'grandma lifts big alu overhead', keys: [K(R.aluangkat, ['grandma', 'youngwoman'], 'MS', 12, 5, 42, {push: 1.16, sy: -0.3})]},
  {name: 'belajargerak', why: 'coach learns pound/draw, grandma corrects', keys: [K(R.belajargerak, ['youngwoman', 'grandma'], 'MS', -12, 5, 42, {push: 1.14, sy: -0.3})]},
  {name: 'sinkron', why: 'finally synchronised bounce at dusk; arc', keys: [
    K(R.sinkron, ['youngwoman', 'grandma'], 'MS', 12, 5, 42, {push: 1.12, sy: -0.3}),
    K(mid(R.sinkron, R.lombasinkron, 0.58), 'youngwoman', 'MS', -14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14, sy: -0.3})]},
  {name: 'lombasinkron', why: 'final: jump swing squat together, audience cheers; arc', keys: [
    K(R.lombasinkron, ['grandma', 'youngwoman'], 'MS', -12, 6, 42, {push: 1.12, sy: -0.28}),
    K(mid(R.lombasinkron, R.piala, 0.58), ['grandma', 'youngwoman'], 'MS', 14, 5, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14, sy: -0.3})]},
  {name: 'piala', why: 'trophy lifted, grandmas cheer', keys: [K(R.piala, ['youngwoman', 'prop:piala'], 'MS', -10, 6, 42, {push: 1.12, sy: -0.24})]},
  {name: 'akhirbelajar', why: 'outcome: coach seated in front learning from grandma; arc', keys: [
    K(R.akhirbelajar, ['youngwoman', 'grandma'], 'MS', 12, 5, 42, {push: 1.12, sy: -0.3}),
    K(mid(R.akhirbelajar, R.akhirbelajar + 2.52, 0.55), 'grandma', 'MS', -14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14, sy: -0.3})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.neneklompat, R.tanyabotol, R.balaiayun, R.jadwalinsert, R.tamanjatuh, R.pasarangkat, R.pasarjalan, R.puskesmaslari, R.panggunglatihan, R.skorinsert, R.nahnenek, R.tumbuktimba, R.fotolama, R.aluangkat, R.belajargerak, R.sinkron, R.lombasinkron, R.piala, R.akhirbelajar];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
