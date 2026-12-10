// Camera for "Sol Sepatu Lima Juta yang Meninggalkan Jejak Ban Truk": 21 shots, every
// join a ~6-frame cross-dissolve (DISSOLVES). TARGET MOTION 25 (Timbangan 26.2):
// every shot orbits 16-18 degrees (restaged down from 24-30 after still f0045:
// sign clipped + bench occluded hero) + push 1.06 (+15% effective) + crane on 11 shots + track on every travelling shot + a second travelling key
// (arc/dolly) on the three long shots. ECU inserts orbit too — no static insert.
// Subjects 50-85% of frame height (MS/MCU default, ECU evidence inserts x3).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  jejak: [[0, 0.5, -0.45], 0.85],    // stepping shoe + tread prints ECU
  label: [[0, 1.0, -0.55], 0.78],    // luxury shoe box Rp5.000.000 ECU
  tapak: [[0, 0.95, -0.55], 0.8],    // BAN TRUK tread + ANTI SELIP sticker ECU
  palu: [[0.42, 0.9, -0.65], 0.55],  // shoe on bench (hammer shots frame hero+shoe)
  ban: [[0.35, 0.9, -0.55], 0.65],   // truck tire being sawn
  pasang: [[0.4, 0.95, -0.55], 0.55], // shoe under press
};
export const TAKES: Take[] = [
  {name: 'lapakpalu', why: 'HOOK hammering giant shoe, motor passes fg; big orbit', keys: [K(R.lapakpalu, ['goldman', 'prop:palu'], 'MS', -12, 6, 44, {push: 1.06, arc: 17, crane: -5, sy: 0.02})]},
  {name: 'jejakecu', why: 'INSERT stepping shoe + prints appear ECU orbit', keys: [K(R.jejakecu, 'prop:jejak', 'MCU', -14, 12, 42, {push: 1.06, arc: 17, crane: -5, ecu: true, sy: 0.05})]},
  {name: 'labelharga', why: 'INSERT rotating shoe box price label ECU orbit', keys: [K(R.labelharga, 'prop:label', 'MCU', 14, 8, 42, {push: 1.06, arc: -17, crane: 5, ecu: true, sy: 0.05})]},
  {name: 'ujiselip', why: 'slide-stop on wet terrace; track+orbit', keys: [K(R.ujiselip, ['banker', 'woman'], 'MS', -12, 5, 44, {push: 1.06, arc: 17, track: 3, sy: 0.02})]},
  {name: 'gerbanglari', why: 'sprint out of mansion gate, car passes; track+orbit', keys: [K(R.gerbanglari, 'banker', 'WS', 12, 5, 44, {push: 1.06, arc: -17, track: 3, sy: 0.02})]},
  {name: 'serahsepatu', why: 'hand-over + heave box; orbit+crane', keys: [K(R.serahsepatu, ['goldman', 'banker'], 'MS', -14, 4, 44, {push: 1.06, arc: 17, crane: 5, sy: 0.02})]},
  {name: 'palujahit', why: 'hammer+needle MCU workbench; big orbit', keys: [K(R.palujahit, ['goldman', 'prop:palu'], 'MS', 12, 6, 42, {push: 1.06, arc: -17, crane: -5, sy: 0.02})]},
  {name: 'piala', why: 'shoe trophy lift, customers cheer; crane up', keys: [K(R.piala, ['goldman', 'woman'], 'MS', -14, 2, 44, {push: 0.95, arc: 17, crane: 5, sy: 0.02})]},
  {name: 'marmerjalan', why: 'striding marble hall, prints appear; track then arc key', keys: [
    K(R.marmerjalan, 'banker', 'MS', -12, 5, 44, {push: 1.06, arc: 14, track: 3, sy: 0.02}),
    K(mid(R.marmerjalan, R.istrianak, 0.55), 'banker', 'MS', 12, 8, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06, arc: 12, track: 3, sy: 0.02})]},
  {name: 'istrianak', why: 'wife points, kid laughs, shrug; orbit', keys: [K(R.istrianak, ['woman', 'banker'], 'MS', 14, 5, 44, {push: 1.06, arc: -17, crane: 5, sy: 0.02})]},
  {name: 'sopirpanik', why: 'driver panic garage, kid runs through; orbit+crane', keys: [K(R.sopirpanik, 'youngman', 'MS', -12, 7, 44, {push: 1.06, arc: 17, crane: -5, sy: 0.02})]},
  {name: 'marahbalik', why: 'storms back, thrusts shoe at face; track then dolly key', keys: [
    K(R.marahbalik, 'banker', 'MS', 12, 5, 44, {push: 1.06, arc: -14, track: 3, sy: 0.02}),
    K(mid(R.marahbalik, R.nahpotong, 0.58), ['banker', 'goldman'], 'MS', -12, 4, 42, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.06, arc: -14, sy: 0.02})]},
  {name: 'nahpotong', why: 'Nah: sawing used truck tire; low orbit', keys: [K(R.nahpotong, ['goldman', 'prop:ban'], 'MS', -12, 2, 44, {push: 1.06, arc: 17, crane: 5, sy: 0.02})]},
  {name: 'pasangsol', why: 'pressing tread onto shoe MCU night bench; orbit+crane', keys: [K(R.pasangsol, ['goldman', 'prop:pasang'], 'MS', 12, 8, 42, {push: 1.06, arc: -17, crane: -5, sy: 0.02})]},
  {name: 'tapakecu', why: 'INSERT tread stomp ECU orbit', keys: [K(R.tapakecu, 'prop:tapak', 'MCU', -13, 10, 42, {push: 1.06, arc: 17, crane: -5, ecu: true, sy: 0.05})]},
  {name: 'remstomp', why: 'slide then brake dead; track+orbit', keys: [K(R.remstomp, ['banker', 'woman'], 'MS', 12, 5, 44, {push: 1.06, arc: -17, track: 3, sy: 0.02})]},
  {name: 'hujantangga', why: 'rain stairs run-up vs slips; crane up then arc key', keys: [
    K(R.hujantangga, 'banker', 'WS', -12, 4, 44, {push: 1.06, arc: 12, crane: 5, track: 3, sy: 0.02}),
    K(mid(R.hujantangga, R.pesanbanyak, 0.55), 'banker', 'MS', 12, 10, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06, arc: 12, track: 3, sy: 0.02})]},
  {name: 'pesanbanyak', why: 'queue + heave box stack; orbit', keys: [K(R.pesanbanyak, ['goldman', 'woman'], 'MS', 14, 5, 44, {push: 0.95, arc: -17, crane: 5, sy: 0.02})]},
  {name: 'dansa', why: 'ballroom dance bounce; big orbit', keys: [K(R.dansa, ['woman', 'banker'], 'MS', -12, 5, 44, {push: 1.06, arc: 17, crane: -5, sy: 0.02})]},
  {name: 'antreakhir', why: 'final queue hawking shoe; orbit+crane', keys: [K(R.antreakhir, ['goldman', 'shopper'], 'MS', 14, 3, 44, {push: 0.95, arc: -17, crane: 5, sy: 0.02})]},
  {name: 'trukparkir', why: 'outcome stride prints, village cheers; track+orbit', keys: [K(R.trukparkir, 'banker', 'MS', -12, 5, 44, {push: 1.06, arc: 17, track: 3, sy: 0.02})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.jejakecu, R.labelharga, R.ujiselip, R.gerbanglari, R.serahsepatu, R.palujahit, R.piala, R.marmerjalan, R.istrianak, R.sopirpanik, R.marahbalik, R.nahpotong, R.pasangsol, R.tapakecu, R.remstomp, R.hujantangga, R.pesanbanyak, R.dansa, R.antreakhir, R.trukparkir];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
