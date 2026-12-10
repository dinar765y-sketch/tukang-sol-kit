// Camera for "Penjual Jamu": 18 shots, every join a ~6-frame cross-dissolve (DISSOLVES).
// Subjects 50-85% of frame height (MS/MCU default), WS only for market/rice-field scale,
// 5 ECU moments (tanya, buku insert, rak, hasil uji, gelas), camera always moving.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  buku: [[0, 1.15, -0.7], 0.85],       // notebook insert
  rak: [[0.8, 1.35, -0.95], [0.55, 0.8, 0.3]], // shelf of unopened bottles
  hasil: [[0, 1.02, -0.45], 0.55],     // safety-result paper ECU moment
  gelas: [[0, 0.95, -0.25], 0.5],
  panci: [[0.5, 0.86, -0.4], 0.52],      // first glass ECU moment
};
export const TAKES: Take[] = [
  {name: 'racik', why: 'HOOK: stirring jamu before dawn, bottles foreground', keys: [K(R.racik, ['ratna', 'prop:panci'], 'MS', -16, 7, 40, {push: 1.16})]},
  {name: 'gang', why: 'JOURNEY 1: low tracking walk with bakul through alley', keys: [K(R.gang, 'ratna', 'MS', -12, 2, 42, {push: 1.12, track: 3})]},
  {name: 'tanya', why: 'question: WS aerial market then ECU refusal', keys: [
    K(R.tanya, ['ratna', 'koordinator'], 'WS', 10, 24, 46, {push: 1.1}),
    K(mid(R.tanya, R.sekolah, 0.5), 'koordinator', 'ECU', -14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.12, ecu: true})]},
  {name: 'sekolah', why: 'pouring for hoarse teacher at school gate', keys: [K(R.sekolah, ['ratna', 'teacher'], 'MS', 12, 6, 42, {push: 1.16})]},
  {name: 'bengkel', why: 'mechanic lifts tyre then drinks', keys: [
    K(R.bengkel, ['montir', 'ratna'], 'MS', -14, 6, 42, {push: 1.12}),
    K(mid(R.bengkel, R.rumahnenek, 0.6), 'montir', 'MCU', 16, 5, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14})]},
  {name: 'rumahnenek', why: 'grandma receives warm glass on sofa', keys: [K(R.rumahnenek, ['ratna', 'grandma'], 'MCU', -12, 6, 40, {push: 1.16})]},
  {name: 'sawah', why: 'rice-field scale then dolly to drinking farmer', keys: [
    K(R.sawah, ['kakek', 'ratna'], 'WS', 14, 12, 46, {push: 1.1}),
    K(mid(R.sawah, R.warung, 0.35), ['kakek', 'ratna'], 'MS', -16, 6, 42, {move: 'dolly', lead: 0.3, dur: 0.8, push: 1.12})]},
  {name: 'warung', why: 'dialogue shout at coffee stall, glass already filled', keys: [K(R.warung, ['youngman', 'ratna'], 'MS', 14, 6, 42, {push: 1.16})]},
  {name: 'buku', why: 'INSERT notebook: illnesses listed, his page empty', keys: [K(R.buku, 'prop:buku', 'MCU', -10, 9, 40, {push: 1.14})]},
  {name: 'rak', why: 'shelving unopened bottle, ECU through the bottle shelf', keys: [
    K(R.rak, 'koordinator', 'MS', 16, 6, 42, {push: 1.12}),
    K(mid(R.rak, R.dokter, 0.55), 'prop:rak', 'MCU', -20, 10, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.12})]},
  {name: 'dokter', why: 'reveal at puskesmas, ECU safety paper', keys: [
    K(R.dokter, ['koordinator', 'ratna'], 'MS', -12, 6, 42, {push: 1.12}),
    K(mid(R.dokter, R.ketuk, 0.62), 'prop:hasil', 'MCU', 14, 8, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.12})]},
  {name: 'ketuk', why: 'worried doctor knocks, empty bakul on the ground', keys: [K(R.ketuk, 'koordinator', 'MS', -14, 6, 42, {push: 1.16})]},
  {name: 'demam', why: 'she herself feverish in bed, soup brought in', keys: [K(R.demam, ['ratna', 'pelanggan'], 'MCU', 12, 7, 40, {push: 1.16})]},
  {name: 'rawat', why: 'customers sweeping and carrying in her yard', keys: [
    K(R.rawat, ['woman', 'youngman', 'kid'], 'MS', -10, 7, 44, {push: 1.12}),
    K(mid(R.rawat, R.racik2, 0.6), ['woman', 'kid'], 'MS', 16, 6, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.12})]},
  {name: 'racik2', why: 'customer brews jamu for her in her kitchen', keys: [K(R.racik2, ['pelanggan', 'ratna'], 'MCU', -16, 7, 40, {push: 1.16})]},
  {name: 'kembali', why: 'JOURNEY 2: dusk alley walk, light steps', keys: [K(R.kembali, 'ratna', 'MS', 12, 4, 42, {push: 1.12, track: 3})]},
  {name: 'senja', why: 'dusk market return, hawking to cheering crowd', keys: [K(R.senja, ['ratna', 'woman', 'kid'], 'MS', -8, 7, 44, {push: 1.14})]},
  {name: 'gelas', why: 'outcome ECU first glass, doctor drinks dry', keys: [
    K(R.gelas, 'prop:gelas', 'MCU', -14, 8, 40, {push: 1.12}),
    K(mid(R.gelas, R.gelas + 3.6, 0.45), ['ratna', 'koordinator'], 'MS', 14, 5, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.12})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.gang, R.tanya, R.sekolah, R.bengkel, R.rumahnenek, R.sawah, R.warung, R.buku, R.rak, R.dokter, R.ketuk, R.demam, R.rawat, R.racik2, R.kembali, R.senja, R.gelas];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
