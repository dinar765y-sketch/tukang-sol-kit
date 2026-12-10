// Camera for "Koki Warung yang Resepnya Dicuri": 17 shots, every join a ~6-frame cross-dissolve (DISSOLVES).
// Batch-2 motion standard: subjects 50-85% of frame height (MS/MCU default, FS only for queue/banner),
// camera always moving with big amplitude (push 1.14-1.22, arc reframes mid-shot on long shots).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  reseppalsu: [[0, 1.15, -0.7], 0.82],   // fake-recipe paper insert
  panci: [[0.5, 0.7, -0.55], 0.58],    // big sambal pot
  buku: [[-0.52, 0.92, -0.62], 0.55],   // red recipe book insert (salin)
  kertas: [[-0.95, 1.12, -0.5], 0.62],  // blank paper insert (akhir)
};
export const TAKES: Take[] = [
  {name: 'bawa', why: 'HOOK: thief runs off with the recipe paper, tracked close', keys: [K(R.bawa, 'shopper2', 'MS', -14, 5, 42, {push: 1.16, track: 3})]},
  {name: 'lambai', why: 'cook smiles and waves big from her kitchen', keys: [K(R.lambai, 'baker', 'MS', 10, 4, 40, {push: 1.16})]},
  {name: 'tanya', why: 'the question: paper handed to the baffled rival', keys: [K(R.tanya, ['baker', 'shopper2'], 'MCU', -12, 5, 42, {push: 1.14})]},
  {name: 'antre', why: 'morning queue bouncing, cook stirring behind', keys: [K(R.antre, ['woman', 'kid', 'youngman', 'shopper'], 'MS', 8, 7, 44, {push: 1.14})]},
  {name: 'aduk', why: 'close stir + taste, steam and flame foreground', keys: [K(R.aduk, ['baker', 'prop:panci'], 'MCU', -18, 8, 40, {push: 1.14})]},
  {name: 'intip', why: 'rival spies then scribbles; cook pours spice behind', keys: [
    K(R.intip, ['shopper2', 'baker'], 'MS', 14, 6, 42, {push: 1.12}),
    K(mid(R.intip, R.kutip, 0.55), 'shopper2', 'MS', -16, 5, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.12})]},
  {name: 'kutip', why: 'quote: rival talks big, rubs hands, empty tables', keys: [
    K(R.kutip, 'shopper2', 'ECU', -12, 4, 40, {push: 1.12, ecu: true}),
    K(mid(R.kutip, R.selinap, 0.58), 'shopper2', 'MS', 16, 7, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.12})]},
  {name: 'selinap', why: 'night creep, drawer pull, red book lifted', keys: [
    K(R.selinap, 'shopper2', 'MS', 16, 6, 42, {push: 1.12, track: 4}),
    K(mid(R.selinap, R.salin, 0.62), 'shopper2', 'MCU', -14, 8, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.16})]},
  {name: 'salin', why: 'copies fast, returns book, runs home', keys: [
    K(R.salin, 'shopper2', 'MS', -10, 7, 40, {push: 1.14}),
    K(mid(R.salin, R.jebakan, 0.42), 'prop:buku', 'MCU', -24, 12, 40, {move: 'arc', lead: 0.25, dur: 0.7, push: 1.12}),
    K(mid(R.salin, R.jebakan, 0.7), 'shopper2', 'MS', 12, 5, 42, {move: 'dolly', lead: 0.25, dur: 0.7, push: 1.1, track: 3})]},
  {name: 'jebakan', why: 'INSERT fake recipe: salt x10, chili = palm sugar', keys: [K(R.jebakan, 'prop:reseppalsu', 'MCU', -10, 9, 40, {push: 1.12})]},
  {name: 'garam', why: 'flashback: cook writes trap, pours salt mountain', keys: [K(R.garam, 'baker', 'MS', 18, 8, 40, {push: 1.18, sx: 0.1})]},
  {name: 'asli', why: 'mother hands a pinch, cook tastes, no paper', keys: [
    K(R.asli, ['grandma', 'baker'], 'MS', -12, 5, 42, {push: 1.12}),
    K(mid(R.asli, R.spanduk, 0.55), 'baker', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14})]},
  {name: 'spanduk', why: 'grand opening banner, rival hawking', keys: [K(R.spanduk, ['shopper2', 'kid'], 'MS', 0, 6, 46, {push: 1.1})]},
  {name: 'meringis', why: 'customers taste and recoil, rival shrugs', keys: [K(R.meringis, ['woman', 'kid'], 'MS', -14, 5, 42, {push: 1.18})]},
  {name: 'antre2', why: 'queue floods back, plate handed over', keys: [K(R.antre2, ['baker', 'kid', 'woman', 'youngman'], 'MS', -8, 7, 44, {push: 1.14})]},
  {name: 'kosong', why: 'empty pot lifted, then slump in deserted warung', keys: [K(R.kosong, ['shopper2', 'prop:panci'], 'MS', 14, 6, 42, {push: 1.14})]},
  {name: 'akhir', why: 'outcome: proud stir, serve kid, blank paper', keys: [
    K(R.akhir, 'prop:kertas', 'MCU', -14, 9, 40, {push: 1.12}),
    K(mid(R.akhir, R.akhir + 4.2, 0.34), 'baker', 'MCU', -16, 6, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.12, sx: 0.1}),
    K(mid(R.akhir, R.akhir + 4.2, 0.68), ['baker', 'kid'], 'MS', 12, 5, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.12})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.lambai, R.tanya, R.antre, R.aduk, R.intip, R.kutip, R.selinap, R.salin, R.jebakan, R.garam, R.asli, R.spanduk, R.meringis, R.antre2, R.kosong, R.akhir];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
