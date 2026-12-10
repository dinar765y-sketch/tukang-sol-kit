// Camera for "Roti Sebesar Rumah": 21 shots, every join a ~6-frame cross-dissolve
// (DISSOLVES). RESTAGE RONDE 3 2026-12-10 (motion ronde 2 = 10.4/30% < 12/35%): dapur dari SAMPING
// (az 26->2 arc) biar kedua tangan uleni terbaca; shot papan push diturunkan (margin utuh sampai akhir
// push) diganti arc/track lebih besar; shot diam (adonan/antri/dalamroti/juri/alun) arc+push naik.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  adonan: [[0, 1.17, -0.6], 0.95],   // small dough bowl insert
  uleni: [[-0.3, 0.6, 0], 0.85],   // baker + giant dough together (kneading read)
};
export const TAKES: Take[] = [
  {name: 'tokopenuh', why: 'HOOK: baker shoved back by swelling house-loaf', keys: [K(R.tokopenuh, 'koordinator', 'WS', -18, 5, 42, {push: 1.26, track: 3})]},
  {name: 'jalanroti', why: 'scale: loaf bulges out of shop into street', keys: [K(R.jalanroti, ['koordinator', 'shopper'], 'FS', 18, 6, 42, {push: 1.24, track: 3})]},
  {name: 'adonan', why: 'INSERT small dough + double yeast question; wide arc (labels pulled in)', keys: [K(R.adonan, 'prop:adonan', 'MCU', -20, 8, 40, {push: 1.34}), K(mid(R.adonan, R.dapur, 0.5), 'prop:adonan', 'MCU', 18, 6, 40, {move: 'arc', lead: 0.3, dur: 1.1, push: 1.34})]},
  {name: 'dapur', why: 'SIDE dawn kitchen KNEADING: both hands press-fold dough, body sway sync; frame baker+dough', keys: [K(R.dapur, 'prop:uleni', 'MS', 24, 10, 42, {push: 1.16}), K(mid(R.dapur, R.pasar, 0.5), 'prop:uleni', 'MS', 4, 8, 42, {move: 'arc', lead: 0.3, dur: 1.1, push: 1.16})]},
  {name: 'pasar', why: 'flour market lifts full sack; arc added', keys: [K(R.pasar, ['koordinator', 'shopper2'], 'WS', -18, 5, 42, {push: 1.26}), K(mid(R.pasar, R.gang, 0.55), ['koordinator', 'shopper2'], 'WS', 10, 5, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.26})]},
  {name: 'gang', why: 'carries sack home through alley, kid runs behind', keys: [K(R.gang, 'koordinator', 'WS', 14, 6, 42, {push: 1.22, track: 3})]},
  {name: 'giling', why: 'cranks mill wheel round; push down (sign margin), arc wider', keys: [K(R.giling, 'koordinator', 'WS', -20, 5, 42, {push: 1.22}), K(mid(R.giling, R.ragi, 0.5), 'koordinator', 'WS', 12, 5, 42, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.22})]},
  {name: 'ragi', why: 'pours double yeast then stirs it in; arc wider', keys: [K(R.ragi, 'koordinator', 'WS', 20, 5, 40, {push: 1.26}), K(mid(R.ragi, R.loyang, 0.5), 'koordinator', 'WS', -14, 5, 40, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.26})]},
  {name: 'loyang', why: 'pushes door-sized tray into brick oven; push down (OVEN BATA margin)', keys: [K(R.loyang, 'koordinator', 'WS', -16, 4, 42, {push: 1.2, track: 3})]},
  {name: 'oven', why: 'crouch peeking through oven slit, bounces; push down (sign margin)', keys: [K(R.oven, 'koordinator', 'WS', 18, 4, 40, {push: 1.24, track: 3})]},
  {name: 'sembul', why: 'dough swells filling shop, drives him back', keys: [K(R.sembul, 'koordinator', 'WS', -18, 6, 42, {push: 1.26, track: 3})]},
  {name: 'trotoar', why: 'display case on sidewalk, neighbours run past', keys: [K(R.trotoar, 'woman', 'WS', 14, 6, 42, {push: 1.24, track: 3})]},
  {name: 'warga', why: 'three neighbours RUN out of houses', keys: [K(R.warga, 'shopper', 'WS', -12, 6, 42, {push: 1.24, track: 3})]},
  {name: 'juri', why: 'judge stares at loaf blocking road; arc added (quiet shot)', keys: [K(R.juri, ['banker', 'koordinator'], 'FS', 14, 5, 40, {push: 1.2}), K(mid(R.juri, R.terjepit, 0.5), ['banker', 'koordinator'], 'FS', -8, 5, 40, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.2})]},
  {name: 'terjepit', why: 'Nah: loaf wedged, too big to get out; push down (TOKO ROTI/TIDAK MUAT margin)', keys: [K(R.terjepit, 'koordinator', 'WS', -18, 5, 42, {push: 1.22, track: 3})]},
  {name: 'potong', why: 'SAWS a door into the loaf side, crumbs fall; arc added', keys: [K(R.potong, 'koordinator', 'WS', 16, 5, 40, {push: 1.26}), K(mid(R.potong, R.masuk, 0.55), 'koordinator', 'WS', -8, 5, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.26})]},
  {name: 'masuk', why: 'neighbours file through bread door', keys: [K(R.masuk, 'shopper', 'WS', -14, 6, 42, {push: 1.24, track: 3})]},
  {name: 'dalamroti', why: 'inside-the-loaf feast: eating, lifting slices; wide arc + push (quiet shot)', keys: [
    K(R.dalamroti, ['grandma', 'koordinator'], 'FS', 14, 6, 42, {push: 1.24}),
    K(mid(R.dalamroti, R.alun, 0.5), ['grandma', 'koordinator'], 'FS', -12, 5, 40, {move: 'arc', lead: 0.3, dur: 1.1, push: 1.24})]},
  {name: 'alun', why: 'scale: village square contest, loses; wide arc + push (quiet shot)', keys: [K(R.alun, ['banker', 'koordinator'], 'FS', -16, 7, 42, {push: 1.26}), K(mid(R.alun, R.antri, 0.55), ['banker', 'koordinator'], 'FS', 12, 6, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.26})]},
  {name: 'antri', why: 'queue of new customers shuffling forward; arc added (quiet shot)', keys: [K(R.antri, ['koordinator', 'shopper'], 'FS', 16, 5, 42, {push: 1.22, track: 2}), K(mid(R.antri, R.pesta, 0.55), ['koordinator', 'shopper'], 'FS', -6, 5, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.22, track: 2})]},
  {name: 'pesta', why: 'night bread party: eating+cheering crowd; gentle arc, sign whole', keys: [
    K(R.pesta, ['koordinator', 'grandma'], 'WS', -8, 6, 42, {push: 1.22}),
    K(mid(R.pesta, R.pesta + 5.1, 0.55), ['koordinator', 'grandma'], 'WS', 6, 5, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.22})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.jalanroti, R.adonan, R.dapur, R.pasar, R.gang, R.giling, R.ragi, R.loyang, R.oven, R.sembul, R.trotoar, R.warga, R.juri, R.terjepit, R.potong, R.masuk, R.dalamroti, R.alun, R.antri, R.pesta];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
