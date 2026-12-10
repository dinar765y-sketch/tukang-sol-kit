// Camera for "Garam Seputih Salju di Tengah Musim Hujan": 19 shots, every join a
// ~6-frame cross-dissolve (DISSOLVES). Subjects 50-85% of frame height (MS/MCU default,
// WS only for the aerial pans scale shot), camera always moving push 1.16-1.22 (restage aksi v2: kamera mengikuti aksi), ECU x3.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  kristal: [[0, 1.05, -0.6], 0.8],     // giant salt crystal insert
  fotoayah: [[0, 1.12, -0.65], 0.78],  // father's photo insert
  karung: [[0.35, 0.55, -0.3], 0.55],  // white salt sack
  sumur: [[0, 1.35, -0.85], 1.05],     // inside-well cutaway
};
export const TAKES: Take[] = [
  {name: 'tambakhujan', why: 'HOOK: heaving white salt sack in pouring rain', keys: [K(R.tambakhujan, 'man', 'MS', -14, 5, 42, {push: 1.20, track: 3})]},
  {name: 'kristal', why: 'INSERT salt crystal ECU, rain drops', keys: [K(R.kristal, 'prop:kristal', 'MCU', -8, 8, 40, {push: 1.17})]},
  {name: 'aerial', why: 'scale: aerial white pan among brown pans, high angle', keys: [K(R.aerial, ['man', 'oldman'], 'WS', -16, 22, 46, {push: 1.17, track: 3})]},
  {name: 'garuk', why: 'raking salt with big wooden rake, torso twist, advancing along pan', keys: [K(R.garuk, 'man', 'MS', 14, 6, 42, {push: 1.15, track: 3})]},
  {name: 'gudang', why: 'carrying sack into salt warehouse to the scale', keys: [K(R.gudang, 'man', 'MS', -12, 5, 42, {push: 1.20, track: 3})]},
  {name: 'pasar', why: 'RESTAGE: traders physically scramble — run in, sack heaved high, handed over, winner lifts+cheers', keys: [K(R.pasar, ['man', 'woman'], 'MS', 12, 3, 42, {push: 1.15})]},
  {name: 'warung', why: 'RESTAGE: pouring coffee + big stirring while whispering the accusation, keeper stirring behind', keys: [K(R.warung, ['oldman', 'kakek'], 'MCU', -12, 3, 40, {push: 1.15})]},
  {name: 'dermaga', why: 'night dock: three neighbours crouch and spy', keys: [K(R.dermaga, ['oldman', 'shopper2', 'kakek'], 'MS', 14, 6, 42, {push: 1.17})]},
  {name: 'perahu', why: 'behind the boat: empty dock, shrug', keys: [K(R.perahu, ['oldman', 'shopper2'], 'MCU', -14, 5, 40, {push: 1.17})]},
  {name: 'jalanpulang', why: 'journey: walking home along the bund in rain, rake in hand, chicken chasing', keys: [K(R.jalanpulang, 'man', 'MS', 12, 6, 42, {push: 1.15, track: 3})]},
  {name: 'dalamrumah', why: 'inside: dinner then asleep at the table', keys: [K(R.dalamrumah, 'man', 'MS', -12, 5, 40, {push: 1.17})]},
  {name: 'sumurtua', why: 'Nah: pulling open the old well door', keys: [K(R.sumurtua, 'prop:sumur', 'MS', 14, 5, 42, {push: 1.20})]},
  {name: 'fotoayah', why: 'INSERT father photo, the inheritance', keys: [K(R.fotoayah, 'prop:fotoayah', 'MCU', 8, 8, 40, {push: 1.17})]},
  {name: 'pantai', why: 'dry-season beach: scooping saltiest seawater', keys: [K(R.pantai, 'man', 'MS', -14, 6, 42, {push: 1.20})]},
  {name: 'dalamsumur', why: 'cutaway: brine rises inside the well (diagram)', keys: [K(R.dalamsumur, 'prop:sumur', 'MS', -10, 8, 42, {push: 1.17})]},
  {name: 'pintusumur', why: 'rain returns: pulling the well door open', keys: [K(R.pintusumur, 'prop:sumur', 'MS', 12, 5, 40, {push: 1.20})]},
  {name: 'aliran', why: 'journey: walking beside the brine channel', keys: [K(R.aliran, 'man', 'MS', -14, 6, 42, {push: 1.20, track: 3})]},
  {name: 'petak', why: 'RESTAGE: crouch, rake sparkling crystal (mound grows), heave full sack', keys: [K(R.petak, 'man', 'MS', 10, 8, 40, {push: 1.16, track: 3})]},
  {name: 'tambakmalam', why: 'RESTAGE outcome: sack heaved high + cheer, neighbours lift bucket, salt flies; arc', keys: [
    K(R.tambakmalam, ['man', 'oldman'], 'MS', -14, 6, 42, {push: 1.17}),
    K(mid(R.tambakmalam, R.tambakmalam + 4.5, 0.58), ['man', 'oldman'], 'MS', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.kristal, R.aerial, R.garuk, R.gudang, R.pasar, R.warung, R.dermaga, R.perahu, R.jalanpulang, R.dalamrumah, R.sumurtua, R.fotoayah, R.pantai, R.dalamsumur, R.pintusumur, R.aliran, R.petak, R.tambakmalam];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
