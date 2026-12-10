// Camera for "Peternak Lebah yang Dikejar Lebahnya Sendiri": 20 shots, every join a
// ~6-frame cross-dissolve (DISSOLVES). Subjects 50-85% of frame height (MS/MCU default,
// FS only for the rooftop scale shot), camera always moving push 1.10-1.18, track on
// every sprint, arc reframes on kabur/nah/pulang/akhir, ECU jar inserts x2.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  botol: [[0, 1.02, -0.55], 0.82],   // honey jar RASA BEDA insert
  rak: [[0, 1.05, -0.6], 0.98],      // three flavour jars insert
  catatan: [[0.55, 1.05, -0.6], 0.7], // flavour notebook beside the tasting
};
export const TAKES: Take[] = [
  {name: 'larikejar', why: 'HOOK: sprinting through apiary, bee cloud chasing', keys: [K(R.larikejar, 'rancher', 'MS', -14, 5, 42, {push: 1.14, track: 3, sy: -0.3})]},
  {name: 'laritawa', why: 'MCU laughing sprint, bee at his nose', keys: [K(R.laritawa, 'rancher', 'MCU', -12, 5, 40, {push: 1.16, track: 3, sy: -0.3})]},
  {name: 'sarangmarah', why: 'lifting hive lid, bees explode out', keys: [K(R.sarangmarah, ['rancher'], 'MS', -16, 5, 42, {push: 1.14, sy: -0.3})]},
  {name: 'pasarlaris', why: 'hawking honey jar at market, buyers cheer', keys: [K(R.pasarlaris, ['rancher', 'woman'], 'MS', -12, 5, 42, {push: 1.12, sy: -0.3})]},
  {name: 'angkatsarang', why: 'heaving hive box overhead, low angle', keys: [K(R.angkatsarang, 'rancher', 'MS', -16, 2, 42, {push: 1.16, sy: -0.3})]},
  {name: 'larikebun', why: 'sprinting flower garden, hive on head', keys: [K(R.larikebun, 'rancher', 'MS', 14, 5, 42, {push: 1.14, track: 3, sy: -0.3})]},
  {name: 'sungai', why: 'splashing across the river, hive on head', keys: [K(R.sungai, 'rancher', 'MS', -14, 6, 42, {push: 1.14, track: 3, sy: -0.3})]},
  {name: 'atap', why: 'scale: running rooftop ridge, kid pointing below', keys: [K(R.atap, 'rancher', 'FS', 14, 10, 44, {push: 1.12, track: 3, sy: -0.02})]},
  {name: 'pasarasap', why: 'swinging bee smoker, smoke everywhere', keys: [K(R.pasarasap, 'rancher', 'MS', -12, 5, 42, {push: 1.14, sy: -0.3})]},
  {name: 'pasarteriak', why: 'market chaos: mother fleeing, kid laughing', keys: [K(R.pasarteriak, 'shopper', 'MS', 12, 5, 42, {push: 1.12, track: 3, sy: -0.3})]},
  {name: 'tetangga', why: 'neighbours point, hero shrugs sweating', keys: [K(R.tetangga, ['oldman', 'rancher'], 'MS', -12, 5, 42, {push: 1.12, sy: -0.3})]},
  {name: 'polkabur', why: 'police questions, hero bolts; arc follows', keys: [
    K(R.polkabur, ['rancher', 'cop'], 'MS', 12, 5, 42, {push: 1.12, sy: -0.3}),
    K(mid(R.polkabur, R.peras, 0.58), 'rancher', 'MS', -14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.1, sy: -0.3})]},
  {name: 'peras', why: 'squeezing honey frame in kitchen', keys: [K(R.peras, 'rancher', 'MCU', -12, 5, 40, {push: 1.14, sy: -0.3})]},
  {name: 'cicipcatat', why: 'tasting a drop beside flavour notebook', keys: [K(R.cicipcatat, ['rancher', 'prop:catatan'], 'MS', 12, 5, 42, {push: 1.14, sy: -0.3})]},
  {name: 'nahpindah', why: 'Nah: planting hive in purple garden; arc', keys: [
    K(R.nahpindah, 'rancher', 'MS', -14, 5, 42, {push: 1.12, sy: -0.3}),
    K(mid(R.nahpindah, R.nahrasa, 0.58), 'rancher', 'MS', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14, sy: -0.3})]},
  {name: 'nahrasa', why: 'INSERT honey jar RASA BEDA ECU', keys: [K(R.nahrasa, 'prop:botol', 'MCU', -8, 6, 40, {push: 1.12, ecu: true, sy: -0.18})]},
  {name: 'botolrasa', why: 'INSERT three flavour jars ECU', keys: [K(R.botolrasa, 'prop:rak', 'MCU', 8, 6, 40, {push: 1.12, ecu: true, sy: -0.18})]},
  {name: 'lebahpulang', why: 'dusk: bees stream home into new hive; arc', keys: [
    K(R.lebahpulang, 'rancher', 'MS', 12, 5, 42, {push: 1.12, sy: -0.3}),
    K(mid(R.lebahpulang, R.tokoantre, 0.58), 'rancher', 'MS', -14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.12, sy: -0.3})]},
  {name: 'tokoantre', why: 'honey shop queue, last jar cheer', keys: [K(R.tokoantre, ['rancher', 'woman'], 'MS', -12, 5, 42, {push: 1.14, sy: -0.3})]},
  {name: 'akhirlari', why: 'outcome sprint, village cheering; track+arc', keys: [
    K(R.akhirlari, 'rancher', 'MS', -14, 5, 42, {push: 1.12, track: 3, sy: -0.3}),
    K(mid(R.akhirlari, R.akhirlari + 5, 0.55), 'rancher', 'MS', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14, sy: -0.3})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.laritawa, R.sarangmarah, R.pasarlaris, R.angkatsarang, R.larikebun, R.sungai, R.atap, R.pasarasap, R.pasarteriak, R.tetangga, R.polkabur, R.peras, R.cicipcatat, R.nahpindah, R.nahrasa, R.botolrasa, R.lebahpulang, R.tokoantre, R.akhirlari];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
