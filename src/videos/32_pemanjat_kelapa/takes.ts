// Camera for "Pemanjat Kelapa Paling Banyak, Padahal Takut Ketinggian": 19 shots, every join a
// ~6-frame cross-dissolve (DISSOLVES). RESTAGE ronde 2 (motion 9.3/21% -> target Rule26 12/35%):
// push 1.08 already saturates the engine creep cap (k<=1.2), so motion comes from arc 12-24deg,
// crane, fov dolly-zoom, settle push-in, and a second travelling key (move:'arc', ~1s) inside
// every long/static shot. Signs kept whole: sx shifts subject away from the sign side and
// sign shots use gentler push. Subjects 50-85% frame height, ECU inserts tight on the document.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  catatan: [[0, 1.14, -0.65], [0.58, 0.74, 0.12]],   // harvest note insert, tight
  harga: [[0, 1.12, -0.65], [0.58, 0.72, 0.12]],     // price board insert, tight
  karung: [[0, 1.12, -0.65], [0.58, 0.72, 0.12]],    // sack tally insert, tight
};
const S = {push: 1.08, settle: [0.13, 0.55] as [number, number]};
export const TAKES: Take[] = [
  {name: 'panjathook', why: 'HOOK: climber rises on tallest trunk at dawn, coconuts falling, KEBUN KELAPA sign whole right', keys: [K(R.panjathook, 'youngman', 'FS', -14, -4, 42, {...S, arc: -12, crane: 6, fov1: 37, sx: -0.1, sy: -0.06})]},
  {name: 'insertcatatan', why: 'INSERT harvest note: big arc+crane+fov, second key orbits to other side, coconut rolls foreground', keys: [
    K(R.insertcatatan, 'prop:catatan', 'MCU', -15, 10, 40, {...S, arc: 22, crane: -8, fov1: 34, sy: -0.08}),
    K(R.insertcatatan + 1.55, 'prop:catatan', 'MCU', 16, 3, 36, {push: 1.08, arc: 10, crane: 5, move: 'arc', dur: 1.0, lead: 0.1, sy: -0.08})]},
  {name: 'tanyatangga', why: 'question: villagers point up, he refuses ladder; second key swings wide to ladder', keys: [
    K(R.tanyatangga, ['youngman', 'woman'], 'MS', 14, 3, 42, {...S, arc: -18, crane: 5, fov1: 37}),
    K(R.tanyatangga + 2.4, ['youngman', 'woman'], 'FS', -15, 2, 42, {push: 1.08, arc: 8, crane: 5, move: 'arc', dur: 1.1, lead: 0.1})]},
  {name: 'tanggagoyang', why: 'halfway up wobbling ladder, trembling, camera arcs+crane up with him', keys: [K(R.tanggagoyang, 'youngman', 'FS', -13, -3, 42, {...S, arc: 18, crane: 8, fov1: 37, sy: -0.05})]},
  {name: 'turunlari', why: 'travel: runs from rolling coconut, FS so JALAN KEBUN sign stays whole whole shot', keys: [K(R.turunlari, 'youngman', 'WS', -14, 3, 42, {...S, arc: 13, crane: -5, fov1: 38, track: 3, sx: -0.05, sy: -0.06})]},
  {name: 'hujankelapa', why: 'coconut rain yard, dodge+heave; second key pushes to MS on him', keys: [
    K(R.hujankelapa, 'youngman', 'WS', 12, 3, 42, {...S, arc: -10, crane: 6, fov1: 38, sy: -0.05}),
    K(R.hujankelapa + 3.3, 'youngman', 'FS', -16, 2, 40, {push: 1.08, arc: 8, sx: -0.05, crane: -4, move: 'arc', dur: 1.1, lead: 0.1})]},
  {name: 'gerobakjalan', why: 'travel: heaves sack on, then PUSHES cart (hands on handle), subject left so cart+sack stay in frame', keys: [
    K(R.gerobakjalan, 'youngman', 'WS', -13, 4, 42, {push: 1.06, settle: [0.12, 0.55], arc: 10, crane: 4, fov1: 38, track: 3, sx: -0.27, sy: -0.08}),
    K(R.gerobakjalan + 2.3, 'youngman', 'WS', -19, 7, 40, {push: 1.04, arc: 7, crane: -4, move: 'arc', dur: 1.0, lead: 0.1, track: 3, sx: -0.33, sy: -0.08})]},
  {name: 'pasar', why: 'market hawking, PASAR PAGI sign shrunk+centred, gentler push so it stays whole to the end', keys: [K(R.pasar, ['youngman', 'shopper'], 'MS', 13, 3, 42, {push: 1.05, settle: [0.1, 0.5], arc: -13, crane: 5, fov1: 38, sy: -0.05})]},
  {name: 'insertharga', why: 'INSERT price board: arc+crane+fov, second key orbits opposite', keys: [
    K(R.insertharga, 'prop:harga', 'MCU', 15, 10, 40, {...S, arc: -22, crane: -8, fov1: 34, sy: -0.08}),
    K(R.insertharga + 1.5, 'prop:harga', 'MCU', -16, 3, 36, {push: 1.08, arc: -10, crane: 5, move: 'arc', dur: 1.0, lead: 0.1, sy: -0.08})]},
  {name: 'pucuktertutup', why: 'fronds cover crown shaking hard; second key arcs to other side', keys: [
    K(R.pucuktertutup, 'youngman', 'FS', -16, -5, 42, {...S, arc: 17, crane: 7, fov1: 37, sy: -0.05}),
    K(R.pucuktertutup + 2.4, 'youngman', 'FS', 14, -1, 40, {push: 1.08, arc: -12, crane: -5, move: 'arc', dur: 1.1, lead: 0.1})]},
  {name: 'kelapajatuh', why: 'coconuts falling non-stop, kid runs then cheers, camera tracks+arcs', keys: [K(R.kelapajatuh, 'kid', 'WS', 12, 2, 42, {...S, arc: -16, crane: 5, fov1: 37, track: 3, sy: -0.06})]},
  {name: 'insertkarung', why: 'INSERT sack tally: arc+crane+fov, second key orbits opposite', keys: [
    K(R.insertkarung, 'prop:karung', 'MCU', -15, 10, 40, {...S, arc: 22, crane: -8, fov1: 34, sy: -0.08}),
    K(R.insertkarung + 1.15, 'prop:karung', 'MCU', 16, 3, 36, {push: 1.08, arc: 10, crane: 5, move: 'arc', dur: 0.9, lead: 0.1, sy: -0.08})]},
  {name: 'nahmonyet', why: 'Nah: monkey picks in crown, he signals halfway, camera arcs up', keys: [K(R.nahmonyet, 'youngman', 'FS', -14, -5, 42, {...S, arc: 16, crane: 6, fov1: 37, sx: -0.06, sy: -0.05})]},
  {name: 'sembunyi', why: 'hiding in middle fronds, peeking/trembling side to side; second key arcs across him', keys: [
    K(R.sembunyi, 'youngman', 'MS', 14, -2, 40, {...S, arc: -12, crane: -5, fov1: 36}),
    K(R.sembunyi + 1.6, 'youngman', 'MS', -14, 3, 38, {push: 1.08, arc: 10, crane: 5, move: 'arc', dur: 1.0, lead: 0.1, sy: -0.08})]},
  {name: 'monyetjatuhkan', why: 'monkey drops coconuts, he catches/heaves sack/cheers', keys: [K(R.monyetjatuhkan, 'youngman', 'WS', 14, 2, 42, {...S, arc: -16, crane: 5, fov1: 37, sy: -0.06})]},
  {name: 'upahmonyet', why: 'wage: monkey drinks biggest young coconut on porch, UPAH MONYET whole', keys: [K(R.upahmonyet, 'youngman', 'WS', -14, 3, 40, {...S, arc: 15, crane: 5, fov1: 36, sy: -0.06})]},
  {name: 'mogok', why: 'strike: he waves, heaves empty sack, begs kneeling, climbs trunk a little, slides down; second key arcs to him+monkey', keys: [
    K(R.mogok, ['youngman', 'kid'], 'FS', 14, -4, 42, {...S, arc: -13, crane: 5, fov1: 37, sy: -0.05}),
    K(R.mogok + 2.7, 'youngman', 'WS', -16, -6, 40, {push: 1.08, arc: 12, crane: 6, move: 'arc', dur: 1.1, lead: 0.1, sx: -0.1, sy: -0.05})]},
  {name: 'panjatpucuk', why: 'climbs to very top first time, trembling, camera cranes up', keys: [K(R.panjatpucuk, 'youngman', 'FS', -16, -5, 42, {...S, arc: 16, crane: 8, fov1: 37, sy: -0.05})]},
  {name: 'sorakakhir', why: 'victory coconut tossed+cheer, monkey drinks below, KEBUN KELAPA sign whole left', keys: [K(R.sorakakhir, ['youngman', 'kid'], 'WS', -12, 3, 42, {push: 1.05, settle: [0.11, 0.5], arc: 13, crane: 5, fov1: 38, sx: 0.09, sy: -0.08})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.insertcatatan, R.tanyatangga, R.tanggagoyang, R.turunlari, R.hujankelapa, R.gerobakjalan, R.pasar, R.insertharga, R.pucuktertutup, R.kelapajatuh, R.insertkarung, R.nahmonyet, R.sembunyi, R.monyetjatuhkan, R.upahmonyet, R.mogok, R.panjatpucuk, R.sorakakhir];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
