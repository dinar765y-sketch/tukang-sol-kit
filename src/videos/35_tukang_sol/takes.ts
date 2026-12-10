// Camera for "Sol Sepatu Lima Juta yang Meninggalkan Jejak Ban Truk": 21 shots, every
// join a ~6-frame cross-dissolve (DISSOLVES).
// RESTAGE v2 (motion terukur v1 = 14.4, target Bos 25 setara Timbangan 26.2):
// diagnosis per shot dari FINAL v1 (fps10/90px gray mean-abs-diff): terlemah
// istrianak 6.5, pasangsol 8.5, labelharga/palujahit/nahpotong 9.1, piala 11.0,
// serahsepatu 11.3, pesanbanyak 11.7, tapakecu 11.9, jejakecu 12.4, dansa 12.7,
// marmerjalan 13.1; terkuat marahbalik 24.1, trukparkir 21.1, gerbanglari 20.7
// (semua lokomosi + track). Resep v2 di SEMUA shot: DUA key kamera — key1 arc
// ~19deg + crane ~12deg + push 1.35 + fov 47->39 (dolly-zoom latar membesar) +
// settle pembuka, lalu key2 move arc/pullpush/dolly ~0.95dtk menyeberang ke sisi
// berlawanan (total travel az ~48-54deg, terpusat di frontal supaya papan kunci
// tetap utuh) + arc lanjutan ~16deg + crane balik + fov balik 39->46. ease 'lin'
// (kecepatan konstan, tidak ada ujung lambat smoothstep), smooth 1, track 1-2
// (kamera mengikuti bob/lokomosi rapat). Shot lemah interior/ECU pakai pullpush
// bump 0.5 (dolly keluar-masuk besar, subjek mengecil di tengah jadi papan/label
// tetap utuh) + naik ukuran MS->MCU. ECU pun bergerak penuh — tidak ada insert
// statis. Catatan engine: push efektif ter-cap 1.20 (CREEP cap 0.2 di camera.ts);
// 1.35 ditulis sesuai target dan tetap di cap maksimum.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** shared v2 move recipe: max push, constant velocity, opening settle, tight tracking */
const M = (o: Record<string, unknown> = {}) => ({push: 1.35, ease: 'lin' as const, settle: [0.1, 0.45] as [number, number], smooth: 1, track: 2, ...o});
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
  {name: 'lapakpalu', why: 'HOOK hammering giant shoe; arc cross + MCU', keys: [
    K(R.lapakpalu, ['goldman', 'prop:palu'], 'MS', -21, 12, 47, M({arc: 19, crane: -12, fov1: 39, sy: -0.04})),
    K(mid(R.lapakpalu, R.jejakecu, 0.48), ['goldman', 'prop:palu'], 'MCU', 13, 1, 39, M({move: 'arc', lead: 0.25, dur: 0.95, arc: 15, crane: 11, fov1: 46, sy: -0.04}))]},
  {name: 'jejakecu', why: 'INSERT stepping shoe ECU; pullpush cross', keys: [
    K(R.jejakecu, 'prop:jejak', 'MCU', 20, 14, 47, M({arc: -19, crane: -12, fov1: 39, ecu: true, sy: -0.03})),
    K(mid(R.jejakecu, R.labelharga, 0.48), 'prop:jejak', 'CU', -13, 2, 39, M({move: 'pullpush', bump: 0.32, lead: 0.25, dur: 0.95, arc: -15, crane: 11, fov1: 46, ecu: true, sy: -0.03}))]},
  {name: 'labelharga', why: 'INSERT price label ECU; pullpush cross, label stays whole mid-bump', keys: [
    K(R.labelharga, 'prop:label', 'MCU', -20, 3, 47, M({arc: 19, crane: 11, fov1: 39, ecu: true, sy: -0.03})),
    K(mid(R.labelharga, R.ujiselip, 0.48), 'prop:label', 'MCU', 13, 13, 39, M({move: 'pullpush', bump: 0.32, lead: 0.25, dur: 0.95, arc: 15, crane: -11, fov1: 46, ecu: true, sy: -0.03}))]},
  {name: 'ujiselip', why: 'slide-stop wet terrace; track arc cross MCU', keys: [
    K(R.ujiselip, ['banker', 'woman'], 'MS', 21, 12, 47, M({arc: -19, crane: -12, fov1: 39, track: 1, sy: -0.04})),
    K(mid(R.ujiselip, R.gerbanglari, 0.48), ['banker', 'woman'], 'MCU', -13, 1, 39, M({move: 'arc', lead: 0.25, dur: 0.95, arc: -15, crane: 11, fov1: 46, track: 1, sy: -0.04}))]},
  {name: 'gerbanglari', why: 'sprint mansion gate; dolly cross WS->MS', keys: [
    K(R.gerbanglari, 'banker', 'WS', -20, 12, 47, M({arc: 19, crane: -12, fov1: 39, track: 1, sy: -0.04})),
    K(mid(R.gerbanglari, R.serahsepatu, 0.48), 'banker', 'MS', 13, 1, 39, M({move: 'dolly', lead: 0.25, dur: 0.95, arc: 15, crane: 11, fov1: 46, track: 1, sy: -0.04}))]},
  {name: 'serahsepatu', why: 'hand-over + heave; pullpush cross MCU', keys: [
    K(R.serahsepatu, ['goldman', 'banker'], 'MS', 21, 2, 47, M({arc: -19, crane: 11, fov1: 39, sy: -0.04})),
    K(mid(R.serahsepatu, R.palujahit, 0.48), ['goldman', 'banker'], 'MCU', -13, 13, 39, M({move: 'pullpush', bump: 0.3, lead: 0.25, dur: 0.95, arc: -15, crane: -11, fov1: 46, sy: -0.04}))]},
  {name: 'palujahit', why: 'hammer+needle MCU; pullpush cross', keys: [
    K(R.palujahit, ['goldman', 'prop:palu'], 'MS', -21, 13, 47, M({arc: 19, crane: -12, fov1: 39, sy: -0.04})),
    K(mid(R.palujahit, R.piala, 0.48), ['goldman', 'prop:palu'], 'MCU', 13, 1, 39, M({move: 'pullpush', bump: 0.32, lead: 0.25, dur: 0.95, arc: 15, crane: 11, fov1: 46, sy: -0.04}))]},
  {name: 'piala', why: 'trophy lift cheer; arc cross MCU', keys: [
    K(R.piala, ['goldman', 'woman'], 'MS', 20, 1, 47, M({arc: -19, crane: 12, fov1: 39, sy: -0.04})),
    K(mid(R.piala, R.marmerjalan, 0.48), ['goldman', 'woman'], 'MCU', -13, 13, 39, M({move: 'arc', lead: 0.25, dur: 0.95, arc: -15, crane: -11, fov1: 46, sy: -0.04}))]},
  {name: 'marmerjalan', why: 'striding marble hall; dolly cross then arc MCU', keys: [
    K(R.marmerjalan, 'banker', 'MS', -21, 12, 47, M({arc: 19, crane: -12, fov1: 39, track: 1, sy: -0.04})),
    K(mid(R.marmerjalan, R.istrianak, 0.45), 'banker', 'MCU', 13, 1, 39, M({move: 'dolly', lead: 0.3, dur: 1.1, arc: 16, crane: 12, fov1: 46, track: 1, sy: -0.04}))]},
  {name: 'istrianak', why: 'WEAKEST v1 6.5: point/laugh/shrug now locomoting; pullpush cross MCU', keys: [
    K(R.istrianak, ['woman', 'banker'], 'MS', 21, 2, 47, M({arc: -19, crane: 11, fov1: 39, track: 1, sy: -0.04})),
    K(mid(R.istrianak, R.sopirpanik, 0.48), ['woman', 'banker'], 'MCU', -13, 13, 39, M({move: 'pullpush', bump: 0.32, lead: 0.25, dur: 0.95, arc: -15, crane: -11, fov1: 46, track: 1, sy: -0.04}))]},
  {name: 'sopirpanik', why: 'driver panic garage kid runs; arc cross MCU', keys: [
    K(R.sopirpanik, 'youngman', 'MS', -21, 13, 47, M({arc: 19, crane: -12, fov1: 39, track: 1, sy: -0.04})),
    K(mid(R.sopirpanik, R.marahbalik, 0.48), 'youngman', 'MCU', 13, 1, 39, M({move: 'arc', lead: 0.25, dur: 0.95, arc: 15, crane: 11, fov1: 46, track: 1, sy: -0.04}))]},
  {name: 'marahbalik', why: 'strongest v1 24.1; keep locomotion, dolly cross MCU', keys: [
    K(R.marahbalik, 'banker', 'MS', 20, 12, 47, M({arc: -19, crane: -12, fov1: 39, track: 1, sy: -0.04})),
    K(mid(R.marahbalik, R.nahpotong, 0.5), ['banker', 'goldman'], 'MCU', -13, 1, 39, M({move: 'dolly', lead: 0.3, dur: 1.1, arc: -16, crane: 12, fov1: 46, track: 1, sy: -0.04}))]},
  {name: 'nahpotong', why: 'sawing truck tire; pullpush cross MCU low', keys: [
    K(R.nahpotong, ['goldman', 'prop:ban'], 'MS', -21, 1, 47, M({arc: 19, crane: 12, fov1: 39, sy: -0.04})),
    K(mid(R.nahpotong, R.pasangsol, 0.48), ['goldman', 'prop:ban'], 'MCU', 13, 13, 39, M({move: 'pullpush', bump: 0.32, lead: 0.25, dur: 0.95, arc: 15, crane: -11, fov1: 46, sy: -0.04}))]},
  {name: 'pasangsol', why: 'pressing tread night bench; pullpush cross MCU', keys: [
    K(R.pasangsol, ['goldman', 'prop:pasang'], 'MS', 21, 13, 47, M({arc: -19, crane: -12, fov1: 39, sy: -0.04})),
    K(mid(R.pasangsol, R.tapakecu, 0.48), ['goldman', 'prop:pasang'], 'MCU', -13, 1, 39, M({move: 'pullpush', bump: 0.32, lead: 0.25, dur: 0.9, arc: -15, crane: 11, fov1: 46, sy: -0.04}))]},
  {name: 'tapakecu', why: 'INSERT tread stomp ECU; pullpush cross CU', keys: [
    K(R.tapakecu, 'prop:tapak', 'MCU', -20, 14, 47, M({arc: 19, crane: -12, fov1: 39, ecu: true, sy: -0.03})),
    K(mid(R.tapakecu, R.remstomp, 0.48), 'prop:tapak', 'CU', 13, 2, 39, M({move: 'pullpush', bump: 0.32, lead: 0.25, dur: 0.95, arc: 15, crane: 11, fov1: 46, ecu: true, sy: -0.03}))]},
  {name: 'remstomp', why: 'slide brake dead; arc cross MCU track', keys: [
    K(R.remstomp, ['banker', 'woman'], 'MS', 21, 12, 47, M({arc: -19, crane: -12, fov1: 39, track: 1, sy: -0.04})),
    K(mid(R.remstomp, R.hujantangga, 0.48), ['banker', 'woman'], 'MCU', -13, 1, 39, M({move: 'arc', lead: 0.25, dur: 0.95, arc: -15, crane: 11, fov1: 46, track: 1, sy: -0.04}))]},
  {name: 'hujantangga', why: 'rain stairs run-up vs slips; dolly cross WS->MS crane', keys: [
    K(R.hujantangga, 'banker', 'WS', -20, 1, 47, M({arc: 19, crane: 12, fov1: 39, track: 1, sy: -0.04})),
    K(mid(R.hujantangga, R.pesanbanyak, 0.45), 'banker', 'MS', 13, 13, 39, M({move: 'dolly', lead: 0.3, dur: 1.1, arc: 16, crane: -11, fov1: 46, track: 1, sy: -0.04}))]},
  {name: 'pesanbanyak', why: 'queue heave box stack; pullpush cross MCU', keys: [
    K(R.pesanbanyak, ['goldman', 'woman'], 'MS', 21, 2, 47, M({arc: -19, crane: 11, fov1: 39, sy: -0.04})),
    K(mid(R.pesanbanyak, R.dansa, 0.48), ['goldman', 'woman'], 'MCU', -13, 13, 39, M({move: 'pullpush', bump: 0.3, lead: 0.25, dur: 0.95, arc: -15, crane: -11, fov1: 46, sy: -0.04}))]},
  {name: 'dansa', why: 'ballroom dance travelling circle; arc cross MCU', keys: [
    K(R.dansa, ['woman', 'banker'], 'MS', -21, 13, 47, M({arc: 19, crane: -12, fov1: 39, track: 1, sy: -0.04})),
    K(mid(R.dansa, R.antreakhir, 0.48), ['woman', 'banker'], 'MCU', 13, 1, 39, M({move: 'arc', lead: 0.25, dur: 0.95, arc: 15, crane: 11, fov1: 46, track: 1, sy: -0.04}))]},
  {name: 'antreakhir', why: 'final queue hawking shoe; arc cross MCU', keys: [
    K(R.antreakhir, ['goldman', 'shopper'], 'MS', 20, 1, 47, M({arc: -19, crane: 12, fov1: 39, sy: -0.04})),
    K(mid(R.antreakhir, R.trukparkir, 0.48), ['goldman', 'shopper'], 'MCU', -13, 13, 39, M({move: 'arc', lead: 0.25, dur: 0.95, arc: -15, crane: -11, fov1: 46, sy: -0.04}))]},
  {name: 'trukparkir', why: 'outcome stride prints; dolly cross MCU track', keys: [
    K(R.trukparkir, 'banker', 'MS', -21, 12, 47, M({arc: 19, crane: -12, fov1: 39, track: 1, sy: -0.04})),
    K(R.trukparkir + 1.15, 'banker', 'MCU', 13, 1, 39, M({move: 'dolly', lead: 0.25, dur: 0.95, arc: 15, crane: 11, fov1: 46, track: 1, sy: -0.04}))]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.jejakecu, R.labelharga, R.ujiselip, R.gerbanglari, R.serahsepatu, R.palujahit, R.piala, R.marmerjalan, R.istrianak, R.sopirpanik, R.marahbalik, R.nahpotong, R.pasangsol, R.tapakecu, R.remstomp, R.hujantangga, R.pesanbanyak, R.dansa, R.antreakhir, R.trukparkir];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
