// Camera for "Penjaga Jembatan yang Dibayar Cerita": 18 shots, every join a ~6-frame cross-dissolve.
// Batch-2 motion standard: subjects 50-85% of frame (MS/MCU default, FS only for queue/crowd),
// camera ALWAYS moving with big amplitude: push 1.14-1.22 + arc +-14..20deg + crane on alternate shots.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  buku: [[0, 1.02, -0.62], 0.68],        // thick leather story book insert
  halaman: [[0, 1.05, -0.6], 0.72],      // written page insert with story icons
  koin: [[0.3, 0.7, 0.24], 0.36],        // gold coin sack insert
};
export const TAKES: Take[] = [
  {name: 'tolak', why: 'HOOK MCU: coin pouch offered, keeper refuses', keys: [K(R.tolak, ['oldman', 'shopper'], 'CU', -14, 6, 42, {push: 1.03, arc: 9})]},
  {name: 'bayarcerita', why: 'story told, BAYAR 1 CERITA sign behind', keys: [K(R.bayarcerita, 'shopper', 'MCU', 18, 7, 42, {push: 1.1, arc: -10, crane: 5})]},
  {name: 'antre', why: 'queue of tellers shuffles forward, detour sign ignored', keys: [K(R.antre, ['oldman', 'woman', 'youngman', 'kid'], 'FS', -16, 8, 44, {push: 1.15, arc: 15})]},
  {name: 'palangturun', why: 'morning: barrier lowered, keeper sits waiting', keys: [K(R.palangturun, 'oldman', 'MS', 16, 6, 42, {push: 1.17, arc: -16, crane: -5})]},
  {name: 'ibucerita', why: 'mother tells lost-chicken story, chicken pecks at her feet', keys: [K(R.ibucerita, ['oldman', 'shopper'], 'CU', -16, 5, 42, {push: 1.03, arc: 10})]},
  {name: 'ibulewat', why: 'barrier raised, mother crosses the deck', keys: [K(R.ibulewat, ['oldman', 'shopper'], 'MS', -24, 7, 42, {push: 1.14, arc: -15, crane: 6, track: 4})]},
  {name: 'anakcerita', why: 'kid tells broken-kite story, kite stuck in tree', keys: [K(R.anakcerita, ['oldman', 'kid'], 'CU', -12, 6, 42, {push: 1.03, arc: 9})]},
  {name: 'tertawa', why: 'keeper laughs, shoulders shaking, kid jumps', keys: [K(R.tertawa, 'oldman', 'CU', 14, 5, 42, {push: 1.03, arc: -10, crane: 5, sy: -0.09})]},
  {name: 'kutip', why: 'dialogue: keeper asks for one more story', keys: [K(R.kutip, ['oldman', 'youngman'], 'CU', -18, 7, 40, {push: 1.03, arc: 9})]},
  {name: 'koin', why: 'rich merchant offers gold, refused; then ECU insert coin sack', keys: [
    K(R.koin, ['oldman', 'banker'], 'CU', 12, 6, 42, {push: 1.03, arc: -8, crane: -5}),
    K(R.koin + 2.7, 'prop:koin', 'ECU', -10, 8, 40, {move: 'arc', lead: 0.35, dur: 0.7, push: 1.06})]},
  {name: 'tulismalam', why: 'Nah: night, keeper writes the stories by lantern', keys: [K(R.tulismalam, 'oldman', 'CU', -14, 9, 40, {push: 1.03, arc: 10})]},
  {name: 'buku', why: 'INSERT thick leather book BUKU CERITA JEMBATAN', keys: [K(R.buku, 'prop:buku', 'ECU', 16, 10, 40, {push: 1.06, arc: -8})]},
  {name: 'halaman', why: 'reading pages, story icons float around', keys: [K(R.halaman, 'prop:halaman', 'ECU', -12, 8, 40, {push: 1.06, arc: 9, crane: 5})]},
  {name: 'nenekseberang', why: 'dusk: grandma crosses, keeper waves her in', keys: [K(R.nenekseberang, ['oldman', 'grandma'], 'MS', 14, 6, 42, {push: 1.15, arc: -15, track: 4})]},
  {name: 'nenekcerita', why: 'grandma tells the lonely-keeper story, he is stunned', keys: [K(R.nenekcerita, ['oldman', 'grandma'], 'CU', -14, 6, 42, {push: 1.03, arc: 9, crane: 5})]},
  {name: 'dirinya', why: 'silent, then writes his own story on the last page', keys: [K(R.dirinya, 'oldman', 'CU', 12, 9, 40, {push: 1.03, arc: -10})]},
  {name: 'palangangkat', why: 'barrier always raised, people cross freely', keys: [K(R.palangangkat, ['oldman', 'woman', 'youngman'], 'FS', -8, 8, 44, {push: 1.15, arc: 15, crane: 6, track: 4})]},
  {name: 'pulangcerita', why: 'going home with new stories, waves exchanged', keys: [K(R.pulangcerita, ['oldman', 'shopper', 'kid'], 'MS', 10, 7, 44, {push: 1.16, arc: -16, track: 4})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.bayarcerita, R.antre, R.palangturun, R.ibucerita, R.ibulewat, R.anakcerita, R.tertawa, R.kutip, R.koin, R.tulismalam, R.buku, R.halaman, R.nenekseberang, R.nenekcerita, R.dirinya, R.palangangkat, R.pulangcerita];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
