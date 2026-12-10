// Camera for "Paket Terakhir ke Alamat yang Tidak Ada di Peta": 19 shots, every join a
// ~6-frame cross-dissolve (DISSOLVES). Subjects 50-85% of frame height (MS/MCU default,
// FS only for the bridge scale shot), camera always moving push 1.10-1.18, ECU x3 inserts/dialogue.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  label: [[0, 1.12, -0.65], 0.78],   // address label insert
  foto: [[0, 1.1, -0.65], 0.82],     // old-village photo insert
  paket: [[0, 0.92, -0.25], 0.55],   // parcel on porch table
};
export const TAKES: Take[] = [
  {name: 'gudang', why: 'HOOK: courier lifts last parcel, tracked through warehouse', keys: [K(R.gudang, 'youngwoman', 'MS', -14, 5, 42, {push: 1.14, track: 3})]},
  {name: 'label', why: 'INSERT address label: Jalan Kenanga, not on any map', keys: [K(R.label, 'prop:label', 'MCU', -8, 8, 40, {push: 1.12})]},
  {name: 'jalan', why: 'question: phone map empty on the city road', keys: [K(R.jalan, 'youngwoman', 'MS', 14, 5, 42, {push: 1.14})]},
  {name: 'gang', why: 'narrow alley, resident points the way', keys: [K(R.gang, ['youngwoman', 'shopper'], 'MS', -10, 6, 42, {push: 1.12, track: 3})]},
  {name: 'pasar', why: 'hurrying through crowded market hugging parcel', keys: [K(R.pasar, 'youngwoman', 'WS', 12, 6, 42, {push: 1.14, track: 3})]},
  {name: 'jembatan', why: 'scale: running across river bridge, high angle', keys: [K(R.jembatan, 'youngwoman', 'WS', -16, 14, 44, {push: 1.12, track: 3})]},
  {name: 'tanjakan', why: 'pushing motorbike up steep hill, low angle effort', keys: [K(R.tanjakan, 'youngwoman', 'FS', 16, 3, 42, {push: 1.16, track: 3})]},
  {name: 'warung', why: 'arrives at roadside warung, asks with parcel out', keys: [K(R.warung, ['youngwoman', 'woman'], 'MS', -12, 5, 42, {push: 1.12})]},
  {name: 'warungdalam', why: 'quote ECU: owner says the street drowned', keys: [K(R.warungdalam, 'woman', 'MCU', -10, 4, 40, {push: 1.12})]},
  {name: 'sawah', why: 'terraced field, farmer points same way', keys: [K(R.sawah, ['youngwoman', 'oldman'], 'MS', 10, 7, 42, {push: 1.14, track: 3})]},
  {name: 'posronda', why: 'knocks kentongan, guard nods', keys: [K(R.posronda, ['youngwoman', 'kakek'], 'MCU', -14, 5, 42, {push: 1.14})]},
  {name: 'sekolah', why: 'schoolyard bell, kids cheer; arc reframe on long shot', keys: [
    K(R.sekolah, ['youngwoman', 'kid'], 'MS', 12, 6, 42, {push: 1.12}),
    K(mid(R.sekolah, R.rumahtua, 0.55), 'youngwoman', 'MCU', -14, 5, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.12})]},
  {name: 'rumahtua', why: 'Nah: through the gate of the old house, teacher waves', keys: [K(R.rumahtua, ['youngwoman', 'teacher'], 'FS', -12, 5, 42, {push: 1.14, track: 3})]},
  {name: 'terasketuk', why: 'porch knock, door opens', keys: [K(R.terasketuk, ['youngwoman', 'teacher'], 'MCU', 12, 5, 42, {push: 1.12})]},
  {name: 'terasbuka', why: 'parcel handed over and opened', keys: [K(R.terasbuka, ['youngwoman', 'teacher'], 'MS', -12, 6, 42, {push: 1.14})]},
  {name: 'foto', why: 'INSERT old-village photo', keys: [K(R.foto, 'prop:foto', 'MCU', 8, 8, 40, {push: 1.12})]},
  {name: 'fotoguru', why: 'teacher reads photo close, courier presents', keys: [K(R.fotoguru, ['teacher', 'youngwoman'], 'MCU', -12, 5, 42, {push: 1.14})]},
  {name: 'dalamrumah', why: 'inside: letter read, arms wide hug beat; arc', keys: [
    K(R.dalamrumah, ['teacher', 'youngwoman'], 'MS', 12, 5, 42, {push: 1.12}),
    K(mid(R.dalamrumah, R.pulang, 0.58), ['teacher', 'youngwoman'], 'MCU', -14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.12})]},
  {name: 'pulang', why: 'outcome: sunset road home, wave; arc reframe', keys: [
    K(R.pulang, 'youngwoman', 'FS', -14, 5, 42, {push: 1.12, track: 3}),
    K(mid(R.pulang, R.pulang + 6, 0.55), 'youngwoman', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.label, R.jalan, R.gang, R.pasar, R.jembatan, R.tanjakan, R.warung, R.warungdalam, R.sawah, R.posronda, R.sekolah, R.rumahtua, R.terasketuk, R.terasbuka, R.foto, R.fotoguru, R.dalamrumah, R.pulang];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
