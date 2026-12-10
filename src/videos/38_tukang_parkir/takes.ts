// Camera for "Tukang Parkir yang Tahu Plat Motor Sebelum Datang": 24 shots, every join a
// ~6-frame cross-dissolve. MOTION TARGET 25 (Bos update): camera NEVER still — every shot
// push 1.16-1.20 PLUS a 28-degree orbit arc (az -14 -> +14) mid-shot; travel shots track.
// Subjects 50-85% of frame height (FS/MCU; MS still f50 hero ~90% + set invisible, restaged), 5 ECU proof inserts also push+orbit.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, END_REAL} from './timeline';
export const PROPS: Props = {
  pluit: [[0.38, 1.05, -0.4], 0.66],     // giant orange whistle + ticket roll
  karcis: [[0, 1.08, -0.55], 0.88],      // giant ticket 4713 insert
  plat: [[0, 0.98, -0.42], 0.92],        // giant plate B 4713 XY insert
  karcis7777: [[0.42, 1.0, -0.45], 0.62],// police ticket 7777
  buku: [[0, 1.05, -0.55], 0.92],        // memorised-plate book insert
};
type Cfg = [string, string | string[], 'FS' | 'MCU' | 'ECU', number, boolean?];
const ORDER: Cfg[] = [
  ['hookarah', 'teman', 'FS', 1.18], ['hookpluit', ['teman', 'prop:pluit'], 'MCU', 1.20],
  ['karcisECU', 'prop:karcis', 'MCU', 1.20], ['jalankosong', 'teman', 'FS', 1.18],
  ['motordatang', ['teman', 'rudi'], 'FS', 1.18, true], ['platECU', 'prop:plat', 'MCU', 1.20],
  ['sobek', ['teman', 'rudi'], 'FS', 1.18], ['mundur', ['teman', 'youngman'], 'FS', 1.18, true],
  ['teriak', 'teman', 'FS', 1.18], ['ibuberhenti', 'shopper', 'FS', 1.18],
  ['antre', ['teman', 'rudi', 'pelanggan'], 'FS', 1.18, true], ['dirigen', 'teman', 'FS', 1.18],
  ['warung', ['teman', 'man'], 'FS', 1.18], ['baksotumpah', 'man', 'FS', 1.18],
  ['polisiantre', ['teman', 'cop'], 'FS', 1.18, true], ['polisicatat', ['cop', 'prop:karcis7777'], 'MCU', 1.20],
  ['nahurutan', ['teman', 'youngman'], 'FS', 1.18], ['tiapmalam', 'teman', 'FS', 1.18],
  ['hafalECU', 'prop:buku', 'MCU', 1.20], ['sakti', 'teman', 'FS', 1.18],
  ['motorbaru', ['teman', 'pelanggan'], 'FS', 1.18, true], ['paniklari', 'teman', 'FS', 1.18, true],
  ['daftarbaru', 'prop:buku', 'MCU', 1.20], ['akhirpluit', 'teman', 'FS', 1.18],
];
const starts = ORDER.map(([n]) => R[n]);
// Camera grammar workflow Timbangan (03_CAMERA_GRAMMAR): push-in 53% / pull-back
// reveal 22% / tilt 13% / pan-arc 12%; move every ~2.2s lasting ~1.3s, ease peak
// ~40% (engine arc move uses ease 'ref', peak 42%), hold creeps (push != 1 always),
// no linear/hard stop, moves land on narration words (key2 at 52% = verb beat).
// 24 shots classified: push 13 (54%), pull 5 (21%), tilt 3 (12%), arc 3 (12%).
const PULL = new Set(['jalankosong', 'antre', 'nahurutan', 'tiapmalam', 'akhirpluit']);
const TILT: Record<string, [number, number]> = {motordatang: [14, 2], baksotumpah: [2, 16], motorbaru: [16, 3]};
const ARC = new Set(['teriak', 'dirigen', 'paniklari']);
export const TAKES: Take[] = ORDER.map(([name, sub, size, push, track], i) => {
  const t0 = starts[i], t1 = i + 1 < starts.length ? starts[i + 1] : END_REAL;
  const ecu = size === 'MCU' && (Array.isArray(sub) ? sub.some((x) => x.startsWith('prop:')) : sub.startsWith('prop:'));
  const kind = PULL.has(name) ? 'pull' : TILT[name] ? 'tilt' : ARC.has(name) ? 'arc' : 'push';
  const p1 = kind === 'pull' ? 0.86 : push;
  const az = kind === 'arc' ? 22 : 14;
  const [el1, el2] = TILT[name] ?? [5, 4];
  const extra = {...(track ? {track: 3} : {}), ...(ecu ? {ecu: true} : {})};
  return {name, why: `motion25 ${kind}: push ${p1} + orbit ${az * 2}deg${track ? ' + track' : ''}`, keys: [
    K(t0, sub, size, -az, el1, 42, {push: p1, sy: -0.12, ease: 'io', ...extra}),
    K(t0 + (t1 - t0) * 0.52, sub, size, az, el2, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: p1, sy: -0.12, ease: 'io', ...extra}),
  ]};
});
export const DISSOLVES = starts.slice(1);
export const KICKS: Kick[] = [{t: R.baksotumpah + 0.4, a: 8, z: 0.03}, {t: R.motorbaru + 0.3, a: 8, z: 0.03}]; // punchline hits only
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.nahurutan, a: 0.55}]; // reveal flash on "Nah,"
