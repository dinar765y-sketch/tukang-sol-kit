// Camera for "Nenek Jamu Ini Balapan Lawan Driver Ojol Tiap Pagi": 26 shots, every join a
// ~6-frame cross-dissolve (DISSOLVES). Motion-25 design (Timbangan recipe): NO static shot —
// push 1.20-1.26 every shot, track=4 on every sprint/ride, arc second key on most shots,
// ECU inserts push+orbit. Subjects 50-85% of frame height (MS/MCU default, no FS/WS).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  hp: [[0, 1.12, -0.55], 1.05],      // phone ORDER MASUK insert
  gelas: [[0, 1.05, -0.55], 0.98],   // jamu glass insert
  peta: [[0, 1.12, -0.55], 1.05],    // app map insert
  botol: [[0, 1.05, -0.55], 0.98],   // cold bottle insert
  rating: [[0, 1.12, -0.55], 1.05],  // 5-star rating insert
  uang: [[0, 1.05, -0.55], 0.98],    // banknotes insert
};
export const TAKES: Take[] = [
  {name: 'balapjalan', why: 'HOOK: grandma sprinting level with ojol motor', keys: [
    K(R.balapjalan, ['grandma', 'youngman'], 'FS', -16, 5, 47, {push: 1.12, track: 4, sy: -0.3})]},
  {name: 'balapmuka', why: 'MCU laughing sprint, driver behind', keys: [K(R.balapmuka, 'grandma', 'MS', -14, 2, 45, {push: 1.16, track: 4, sy: -0.3})]},
  {name: 'aplikasi', why: 'driver on phone, grandma sprints past front', keys: [
    K(R.aplikasi, ['youngman', 'grandma'], 'FS', 14, 5, 47, {push: 1.12, track: 4, sy: -0.3})]},
  {name: 'antre', why: 'queue cheering, grandma hawking glass', keys: [
    K(R.antre, ['grandma', 'woman'], 'MS', -14, 5, 47, {push: 1.12, sy: -0.3}),
    K(mid(R.antre, R.hpmasuk, 0.55), 'grandma', 'MCU', 14, 4, 45, {move: 'arc', lead: 0.3, dur: 0.7, push: 0.94, sy: -0.3})]},
  {name: 'hpmasuk', why: 'INSERT phone ORDER MASUK ECU push+orbit', keys: [
    K(R.hpmasuk, 'prop:hp', 'MCU', -16, 6, 45, {push: 1.14, ecu: true, sy: -0.18}),
    K(mid(R.hpmasuk, R.angkatbakul, 0.55), 'prop:hp', 'MCU', 16, 4, 45, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.18, ecu: true, sy: -0.18})]},
  {name: 'angkatbakul', why: 'heaving bakul onto back then sprinting out', keys: [
    K(R.angkatbakul, 'grandma', 'MS', -6, 4, 47, {push: 1.06, track: 4, sy: -0.3})]},
  {name: 'drivergang', why: 'driver gunning through narrow alley', keys: [K(R.drivergang, 'youngman', 'MS', 16, 10, 47, {push: 1.14, track: 4, sy: -0.3})]},
  {name: 'lompatpasar', why: 'grandma leaping market crates', keys: [
    K(R.lompatpasar, 'grandma', 'WS', -16, 6, 47, {push: 1.12, track: 4, sy: -0.3})]},
  {name: 'macet', why: 'driver stuck in motor jam on bridge', keys: [
    K(R.macet, ['youngman', 'man'], 'FS', -14, 6, 47, {push: 1.12, sy: -0.3}),
    K(mid(R.macet, R.seberang, 0.55), 'youngman', 'MCU', 14, 4, 45, {move: 'arc', lead: 0.3, dur: 0.7, push: 0.94, sy: -0.3})]},
  {name: 'seberang', why: 'grandma sprinting across bridge waving', keys: [K(R.seberang, 'grandma', 'MS', 16, 2, 47, {push: 1.14, track: 4, sy: -0.3})]},
  {name: 'lobi', why: 'office lobby queue, pouring glass', keys: [
    K(R.lobi, ['grandma', 'woman'], 'MS', -14, 5, 47, {push: 1.12, sy: -0.3}),
    K(mid(R.lobi, R.teguk, 0.55), 'grandma', 'MCU', 14, 4, 45, {move: 'arc', lead: 0.3, dur: 0.7, push: 0.94, sy: -0.3})]},
  {name: 'teguk', why: 'INSERT jamu glass drained ECU push+orbit', keys: [
    K(R.teguk, 'prop:gelas', 'MCU', 16, 6, 45, {push: 1.14, ecu: true, sy: -0.18}),
    K(mid(R.teguk, R.putarpeta, 0.55), 'prop:gelas', 'MCU', -16, 4, 45, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.18, ecu: true, sy: -0.18})]},
  {name: 'putarpeta', why: 'driver circling following app map', keys: [
    K(R.putarpeta, 'youngman', 'MS', -18, 7, 47, {push: 1.12, track: 4, sy: -0.3})]},
  {name: 'tuangkedua', why: 'second glass at coffee stall, cheers', keys: [
    K(R.tuangkedua, ['grandma', 'kakek'], 'MS', 14, 5, 47, {push: 1.12, sy: -0.3}),
    K(mid(R.tuangkedua, R.nahpintas, 0.55), 'grandma', 'MCU', -14, 4, 45, {move: 'arc', lead: 0.3, dur: 0.7, push: 0.94, sy: -0.3})]},
  {name: 'nahpintas', why: 'Nah: sprinting into shortcut alley', keys: [K(R.nahpintas, 'grandma', 'MS', -16, 9, 47, {push: 1.16, track: 4, sy: -0.3})]},
  {name: 'petabingung', why: 'INSERT app map spinning ECU push+orbit', keys: [
    K(R.petabingung, 'prop:peta', 'MCU', -16, 6, 45, {push: 1.14, ecu: true, sy: -0.18}),
    K(mid(R.petabingung, R.pegal, 0.55), 'prop:peta', 'MCU', 16, 4, 45, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.18, ecu: true, sy: -0.18})]},
  {name: 'pegal', why: 'shoulder massage, customer swaying', keys: [
    K(R.pegal, ['grandma', 'kakek'], 'MS', -14, 5, 47, {push: 1.12, sy: -0.3}),
    K(mid(R.pegal, R.ngantuk, 0.55), 'kakek', 'MCU', 14, 4, 45, {move: 'arc', lead: 0.3, dur: 0.7, push: 0.94, sy: -0.3})]},
  {name: 'ngantuk', why: 'sleepy guard post, glass wakes him', keys: [
    K(R.ngantuk, ['grandma', 'kakek'], 'MS', 14, 5, 47, {push: 1.12, sy: -0.3}),
    K(mid(R.ngantuk, R.botoldingin, 0.55), 'kakek', 'MCU', -14, 4, 45, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.02, sy: -0.3})]},
  {name: 'botoldingin', why: 'INSERT cold bottle ECU push+orbit', keys: [
    K(R.botoldingin, 'prop:botol', 'MCU', 16, 6, 45, {push: 1.12, ecu: true, sy: -0.18}),
    K(mid(R.botoldingin, R.jamuhangat, 0.55), 'prop:botol', 'MCU', -16, 4, 45, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.16, ecu: true, sy: -0.18})]},
  {name: 'jamuhangat', why: 'warm jamu served in park, tasting', keys: [
    K(R.jamuhangat, ['grandma', 'woman'], 'MS', -14, 5, 47, {push: 1.12, sy: -0.3}),
    K(mid(R.jamuhangat, R.ratingecu, 0.55), 'grandma', 'MCU', 14, 4, 45, {move: 'arc', lead: 0.3, dur: 0.7, push: 0.94, sy: -0.3})]},
  {name: 'ratingecu', why: 'INSERT 5 stars lighting ECU push+orbit', keys: [
    K(R.ratingecu, 'prop:rating', 'MCU', -16, 6, 45, {push: 1.14, ecu: true, sy: -0.18}),
    K(mid(R.ratingecu, R.melongo, 0.55), 'prop:rating', 'MCU', 16, 4, 45, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.18, ecu: true, sy: -0.18})]},
  {name: 'melongo', why: 'driver gaping, grandma sprints past', keys: [
    K(R.melongo, ['youngman', 'grandma'], 'FS', 14, 5, 47, {push: 1.12, track: 4, sy: -0.3})]},
  {name: 'serahdriver', why: 'driver surrenders, orders jamu, cheers', keys: [
    K(R.serahdriver, ['grandma', 'youngman'], 'MS', -14, 5, 47, {push: 1.12, sy: -0.3}),
    K(mid(R.serahdriver, R.bayarecu, 0.55), 'youngman', 'MCU', 14, 4, 45, {move: 'arc', lead: 0.3, dur: 0.7, push: 0.94, sy: -0.3})]},
  {name: 'bayarecu', why: 'INSERT banknotes ECU push+orbit', keys: [
    K(R.bayarecu, 'prop:uang', 'MCU', 16, 6, 45, {push: 1.12, ecu: true, sy: -0.18}),
    K(mid(R.bayarecu, R.balaplagi, 0.55), 'prop:uang', 'MCU', -16, 4, 45, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.16, ecu: true, sy: -0.18})]},
  {name: 'balaplagi', why: 'dusk rematch sprint level with motor', keys: [
    K(R.balaplagi, ['grandma', 'youngman'], 'FS', -16, 5, 47, {push: 1.14, track: 4, sy: -0.3})]},
  {name: 'traktir', why: 'outcome: free jamu for all, glasses up', keys: [
    K(R.traktir, ['grandma', 'youngman'], 'MS', 14, 5, 47, {push: 1.12, sy: -0.3}),
    K(mid(R.traktir, R.traktir + 2, 0.55), 'grandma', 'MCU', -14, 4, 45, {move: 'arc', lead: 0.3, dur: 0.7, push: 0.94, sy: -0.3})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.balapmuka, R.aplikasi, R.antre, R.hpmasuk, R.angkatbakul, R.drivergang, R.lompatpasar, R.macet, R.seberang, R.lobi, R.teguk, R.putarpeta, R.tuangkedua, R.nahpintas, R.petabingung, R.pegal, R.ngantuk, R.botoldingin, R.jamuhangat, R.ratingecu, R.melongo, R.serahdriver, R.bayarecu, R.balaplagi, R.traktir];
export const KICKS: Kick[] = [{t: R.ratingecu + 0.5, a: 8, z: 0.03}, {t: R.melongo + 0.3, a: 8, z: 0.03}]; // punchline hits only
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.nahpintas, a: 0.55}]; // reveal flash on "Nah,"
