// Camera for "Ibu Kantin dan Kembalian Permen": 24 shots, every join a ~6-frame
// cross-dissolve (DISSOLVES). MOTION 25 design (Timbangan standard): push 1.20-1.30
// on EVERY shot (batch lama 1.10-1.16), arc/orbit second key on 17/24 shots, track on
// every sprint, ECU evidence inserts x5 all push+orbit (no static insert). Subjects
// 50-85% of frame height (MS/MCU default), signs centre-zone whole at first appearance.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  laci: [[0, 0.95, -0.55], 1.22],     // cash drawer ECU
  harga: [[0, 1.0, -0.55], 1.18],   // price board + 5RB bill ECU
  buku: [[0, 0.98, -0.55], 1.18],    // savings book + stamp ECU
  papan: [[0, 1.02, -0.6], 1.22],     // 10=1 board ECU
  toples: [[0.15, 1.0, -0.5], 1.18],// empty giant jar ECU
};
export const TAKES: Take[] = [
  {name: 'hooktuang', why: 'HOOK: candy avalanche pour at counter; arc', keys: [
    K(R.hooktuang, ['baker', 'kid'], 'MCU', -18, 5, 42, {push: 1.2, sy: -0.42}),
    K(mid(R.hooktuang, R.pulangpermen, 0.55), ['baker', 'kid'], 'MCU', 16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.24, sy: -0.42})]},
  {name: 'pulangpermen', why: 'kids sprint home with candy bags; track+arc', keys: [
    K(R.pulangpermen, ['kid', 'paperboy'], 'MS', -16, 5, 42, {push: 1.14, track: 3, sy: -0.5}),
    K(mid(R.pulangpermen, R.lacipenuh, 0.6), ['kid', 'paperboy'], 'MS', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.2, track: 3, sy: -0.5})]},
  {name: 'lacipenuh', why: 'ECU cash drawer sliding open; push+orbit', keys: [
    K(R.lacipenuh, 'prop:laci', 'MCU', -20, 8, 40, {push: 1.18, ecu: true, sy: -0.3}),
    K(mid(R.lacipenuh, R.antrepanjang, 0.55), 'prop:laci', 'MCU', 18, 5, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.26, ecu: true, sy: -0.3})]},
  {name: 'antrepanjang', why: 'bouncing queue in corridor; arc', keys: [
    K(R.antrepanjang, ['kid', 'baker'], 'MCU', 16, 5, 42, {push: 1.2, sy: -0.42}),
    K(mid(R.antrepanjang, R.bayarharga, 0.55), ['kid', 'baker'], 'MCU', -16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.24, sy: -0.42})]},
  {name: 'bayarharga', why: 'ECU price board 3RB + 5RB bill; push+orbit', keys: [
    K(R.bayarharga, 'prop:harga', 'MCU', 18, 7, 40, {push: 1.18, ecu: true, sy: -0.3}),
    K(mid(R.bayarharga, R.duapermen, 0.55), 'prop:harga', 'MCU', -18, 5, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.24, ecu: true, sy: -0.3})]},
  {name: 'duapermen', why: 'two giant candies handed over; arc', keys: [
    K(R.duapermen, ['baker', 'kid'], 'MCU', -16, 5, 42, {push: 1.22, sy: -0.42}),
    K(mid(R.duapermen, R.kotakpensil, 0.55), ['baker', 'kid'], 'MCU', 16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.26, sy: -0.42})]},
  {name: 'kotakpensil', why: 'pouring candies into pencil box in class; arc', keys: [
    K(R.kotakpensil, ['kid', 'paperboy'], 'MCU', 16, 5, 42, {push: 1.2, sy: -0.42}),
    K(mid(R.kotakpensil, R.menararoboh, 0.55), 'kid', 'MCU', -16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.24, sy: -0.42})]},
  {name: 'menararoboh', why: 'candy tower collapsing on books; arc', keys: [
    K(R.menararoboh, ['kid', 'paperboy'], 'MS', -18, 6, 42, {push: 1.14, sy: -0.5}),
    K(mid(R.menararoboh, R.hitungtimbang, 0.55), ['kid', 'paperboy'], 'MS', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.2, sy: -0.5})]},
  {name: 'hitungtimbang', why: 'counting on big scale, needle swinging; arc', keys: [
    K(R.hitungtimbang, ['kid', 'paperboy'], 'MS', -16, 5, 42, {push: 1.1, sy: -0.5}),
    K(mid(R.hitungtimbang, R.tukargerbang, 0.55), ['kid', 'paperboy'], 'MS', 16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.16, sy: -0.5})]},
  {name: 'tukargerbang', why: 'trading candies at gate; arc', keys: [
    K(R.tukargerbang, ['kid', 'paperboy'], 'MCU', 16, 5, 42, {push: 1.12, sy: -0.5}),
    K(mid(R.tukargerbang, R.gorengangkat, 0.55), ['kid', 'paperboy'], 'MCU', -16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.18, sy: -0.5})]},
  {name: 'gorengangkat', why: 'frying wok then heaving giant jar; arc', keys: [
    K(R.gorengangkat, 'baker', 'MS', -16, 5, 42, {push: 1.1, sy: -0.5}),
    K(mid(R.gorengangkat, R.laribukakantin, 0.55), 'baker', 'MS', 16, 3, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.16, sy: -0.5})]},
  {name: 'laribukakantin', why: 'sprint with jar on shoulder; track+arc', keys: [
    K(R.laribukakantin, 'baker', 'MS', -16, 4, 42, {push: 1.2, track: 3, sy: -0.42}),
    K(mid(R.laribukakantin, R.pasarkarung, 0.6), 'baker', 'MS', 14, 3, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.26, track: 3, sy: -0.42})]},
  {name: 'pasarkarung', why: 'heaving candy sack at market; arc', keys: [
    K(R.pasarkarung, ['baker', 'shopper'], 'MS', 16, 4, 42, {push: 1.08, sy: -0.5}),
    K(mid(R.pasarkarung, R.pikuljalan, 0.55), ['baker', 'shopper'], 'MS', -16, 3, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14, sy: -0.5})]},
  {name: 'pikuljalan', why: 'racing home sack on back, traffic crossing; track+arc', keys: [
    K(R.pikuljalan, 'baker', 'MS', -16, 5, 42, {push: 1.12, track: 3, sy: -0.5}),
    K(mid(R.pikuljalan, R.nahpapan, 0.6), 'baker', 'MS', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.18, track: 3, sy: -0.5})]},
  {name: 'nahpapan', why: 'Nah: 10=1 board reveal, kids cheering; arc', keys: [
    K(R.nahpapan, ['baker', 'kid'], 'MCU', -14, 5, 42, {push: 1.18, sy: -0.42}),
    K(mid(R.nahpapan, R.bukutabungan, 0.55), ['baker', 'kid'], 'MCU', 16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 0.94, sy: -0.42})]},
  {name: 'bukutabungan', why: 'ECU savings book + stamp; push+orbit', keys: [
    K(R.bukutabungan, 'prop:buku', 'MCU', -18, 8, 40, {push: 1.18, ecu: true, sy: -0.3}),
    K(mid(R.bukutabungan, R.papanecu, 0.55), 'prop:buku', 'MCU', 18, 5, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.26, ecu: true, sy: -0.3})]},
  {name: 'papanecu', why: 'ECU 10=1 board + prices, hand pointing; push+orbit', keys: [
    K(R.papanecu, 'prop:papan', 'MCU', 16, 6, 40, {push: 1.16, ecu: true, sy: -0.3}),
    K(mid(R.papanecu, R.piringnasi, 0.55), 'prop:papan', 'MCU', -16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.22, ecu: true, sy: -0.3})]},
  {name: 'piringnasi', why: 'tower tray of rice carried fast; track+arc', keys: [
    K(R.piringnasi, 'baker', 'MS', -16, 5, 42, {push: 1.2, track: 3, sy: -0.42}),
    K(mid(R.piringnasi, R.tukartoples, 0.6), ['baker', 'kid'], 'MS', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.24, track: 3, sy: -0.42})]},
  {name: 'tukartoples', why: 'full jar traded, ibu heaves and cheers; arc', keys: [
    K(R.tukartoples, ['kid', 'baker'], 'MCU', 16, 5, 42, {push: 1.2, sy: -0.42}),
    K(mid(R.tukartoples, R.makanbersama, 0.55), ['kid', 'baker'], 'MCU', -16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.24, sy: -0.42})]},
  {name: 'makanbersama', why: 'eating together laughing; arc', keys: [
    K(R.makanbersama, ['kid', 'paperboy'], 'MCU', -16, 5, 42, {push: 1.2, sy: -0.42}),
    K(mid(R.makanbersama, R.uangbesar, 0.55), ['kid', 'paperboy'], 'MCU', 16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.24, sy: -0.42})]},
  {name: 'uangbesar', why: 'kids waving big bills, ibu shrug-cheer; arc', keys: [
    K(R.uangbesar, ['kid', 'baker'], 'MCU', 16, 5, 42, {push: 1.22, sy: -0.42}),
    K(mid(R.uangbesar, R.antrelompat, 0.55), ['kid', 'baker'], 'MCU', -16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.26, sy: -0.42})]},
  {name: 'antrelompat', why: 'queue bounce wave + candy rain; arc', keys: [
    K(R.antrelompat, ['baker', 'kid'], 'MCU', -16, 5, 42, {push: 1.2, sy: -0.42}),
    K(mid(R.antrelompat, R.topleskosong, 0.55), ['baker', 'kid'], 'MCU', 16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.24, sy: -0.42})]},
  {name: 'topleskosong', why: 'ECU empty jar shaken upside down; push+orbit', keys: [
    K(R.topleskosong, 'prop:toples', 'MCU', -18, 7, 40, {push: 1.18, ecu: true, sy: -0.3}),
    K(mid(R.topleskosong, R.laribelilagi, 0.55), 'prop:toples', 'MCU', 18, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.28, ecu: true, sy: -0.3})]},
  {name: 'laribelilagi', why: 'outcome sprint to buy more; track+arc', keys: [
    K(R.laribelilagi, 'baker', 'FS', -16, 6, 44, {push: 1.18, track: 3, sy: -0.15}),
    K(mid(R.laribelilagi, R.laribelilagi + 2.3, 0.55), 'baker', 'MS', 16, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 0.96, track: 3, sy: -0.42})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.pulangpermen, R.lacipenuh, R.antrepanjang, R.bayarharga, R.duapermen, R.kotakpensil, R.menararoboh, R.hitungtimbang, R.tukargerbang, R.gorengangkat, R.laribukakantin, R.pasarkarung, R.pikuljalan, R.nahpapan, R.bukutabungan, R.papanecu, R.piringnasi, R.tukartoples, R.makanbersama, R.uangbesar, R.antrelompat, R.topleskosong, R.laribelilagi];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
