// Camera for "Anak Koran yang Menghafal Semua Berita": 20 shots, every join a ~6-frame
// cross-dissolve (DISSOLVES). Batch-2 motion standard: subject 50-85% of frame height in most
// shots (MS/MCU on the paperboy), camera ALWAYS moving with big amplitude (push 1.12-1.20,
// arc/pullpush second keys, varied azimuth), wide only for lari/panik/penutup.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  koran: [[0.45, 0.95, -0.55], 0.62],    // big newspaper page insert (halaman)
  huruf: [[0.32, 1.1, -0.65], 0.6],     // giant letters board (butahuruf)
};
export const TAKES: Take[] = [
  {name: 'jaja', why: 'HOOK: paperboy shouting all the news, paper overhead', keys: [
    K(R.jaja, 'paperboy', 'MS', -14, 6, 42, {push: 1.16}),
    K(mid(R.jaja, R.tunjuk, 0.55), ['paperboy', 'shopper'], 'MS', 10, 4, 42, {move: 'arc', lead: 0.35, dur: 0.9, push: 1.08})]},
  {name: 'tunjuk', why: 'points at the CLOSED stack, page by page', keys: [K(R.tunjuk, ['paperboy', 'shopper'], 'MS', 10, 5, 42, {push: 1.14})]},
  {name: 'tanya', why: 'teacher shrugs the question, boy proud', keys: [K(R.tanya, ['teacher', 'paperboy'], 'MS', -10, 6, 42, {push: 1.15})]},
  {name: 'lari', why: 'runs around the market, tracked side-on', keys: [K(R.lari, 'paperboy', 'FS', -6, 4, 44, {push: 1.12, track: 3})]},
  {name: 'teriak', why: 'shouting headlines at the board', keys: [K(R.teriak, ['paperboy', 'man'], 'MS', 14, 6, 42, {push: 1.15})]},
  {name: 'uji', why: 'customer tests him, he listens', keys: [K(R.uji, ['man', 'paperboy'], 'MS', -12, 4, 42, {push: 1.2})]},
  {name: 'jawab', why: 'answers without hesitation, grandma cheers', keys: [
    K(R.jawab, ['paperboy', 'grandma'], 'MS', 10, 6, 42, {push: 1.14}),
    K(mid(R.jawab, R.kutip, 0.5), ['paperboy', 'grandma'], 'MS', -14, 5, 42, {move: 'arc', lead: 0.35, dur: 0.9, push: 1.1})]},
  {name: 'kutip', why: 'teacher asks the quoted question', keys: [K(R.kutip, ['teacher', 'paperboy'], 'MS', -14, 5, 42, {push: 1.16})]},
  {name: 'halaman', why: 'points at the exact sports page', keys: [K(R.halaman, 'prop:koran', 'MCU', 10, 6, 42, {push: 1.05, ecu: true})]},
  {name: 'terlambat', why: 'late delivery runs in, boy points at clock', keys: [K(R.terlambat, ['paperboy', 'man'], 'MS', -8, 5, 44, {push: 1.15, track: 4})]},
  {name: 'panik', why: 'whole market panics (wide crowd)', keys: [K(R.panik, ['shopper', 'man', 'grandma', 'teacher'], 'FS', 0, 7, 46, {push: 1.16})]},
  {name: 'rahasia', why: 'Nah: slumped over a paper he cannot read', keys: [K(R.rahasia, 'paperboy', 'MCU', -10, 7, 40, {push: 1.08, ecu: true})]},
  {name: 'butahuruf', why: 'giant letters he cannot read', keys: [K(R.butahuruf, ['paperboy', 'prop:huruf'], 'MS', 14, 6, 42, {push: 1.18})]},
  {name: 'dengar', why: 'listening hard, hand to ear, big', keys: [K(R.dengar, 'paperboy', 'MCU', -12, 4, 40, {push: 1.1, ecu: true})]},
  {name: 'warung', why: 'reading aloud at the coffee stall', keys: [K(R.warung, ['man', 'grandma', 'paperboy'], 'MS', 10, 6, 44, {push: 1.16})]},
  {name: 'menempel', why: 'words stick: eureka, signs fly in', keys: [
    K(R.menempel, 'paperboy', 'MS', -10, 5, 42, {push: 1.14}),
    K(mid(R.menempel, R.ajar, 0.45), 'paperboy', 'MCU', 16, 8, 40, {move: 'arc', lead: 0.4, dur: 1.0, push: 1.1, ecu: true}),
    K(mid(R.menempel, R.ajar, 0.8), 'paperboy', 'MS', -6, 4, 42, {move: 'pullpush', lead: 0.35, dur: 0.9, push: 1.12})]},
  {name: 'ajar', why: 'teacher points at ABC board, he reads', keys: [K(R.ajar, ['teacher', 'paperboy'], 'MS', -12, 6, 42, {push: 1.16})]},
  {name: 'huruf', why: 'letter by letter on the bench, dusk', keys: [K(R.huruf, ['paperboy', 'teacher'], 'MS', 14, 5, 42, {push: 1.18})]},
  {name: 'bacasendiri', why: 'reads his first paper himself', keys: [K(R.bacasendiri, 'paperboy', 'MS', -10, 5, 42, {push: 1.15})]},
  {name: 'penutup', why: 'hawking again at sunset, crowd cheers', keys: [
    K(R.penutup, ['paperboy', 'grandma'], 'MS', 8, 6, 44, {push: 1.14}),
    K(mid(R.penutup, R.penutup + 2.25, 0.55), ['paperboy', 'grandma'], 'MS', -12, 5, 42, {move: 'arc', lead: 0.35, dur: 0.9, push: 1.1})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.tunjuk, R.tanya, R.lari, R.teriak, R.uji, R.jawab, R.kutip, R.halaman, R.terlambat, R.panik, R.rahasia, R.butahuruf, R.dengar, R.warung, R.menempel, R.ajar, R.huruf, R.bacasendiri, R.penutup];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
