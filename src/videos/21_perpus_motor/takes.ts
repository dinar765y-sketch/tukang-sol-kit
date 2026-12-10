// Camera: 18 shots, dissolve every join. Travel FS (teacher+motor utuh, karakter ~50%),
// MS/MCU default, skala ekstrem: aerial sawah, ECU buku kosong, lewat rak gudang (muat).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
export const PROPS: Props = {
  bukukosong: [[0, 1.12, -0.7], 0.8],
  daftar: [[0, 1.0, -0.45], 0.5],
  boks: [[0.28, 0.78, -0.2], 0.5],
};
export const TAKES: Take[] = [
  {name: 'seberang', why: 'HOOK push motor menyeberangi sungai', keys: [K(R.seberang, 'teacher', 'WS', -12, 6, 42, {push: 1.12, track: 3, sx: -0.32, sy: 0.22})]},
  {name: 'tanpa_jalan', why: 'masuk gerbang desa lereng', keys: [K(R.tanpa_jalan, 'teacher', 'WS', 12, 7, 42, {push: 1.12, track: 3, sx: -0.32, sy: 0.22})]},
  {name: 'tanya', why: 'angkat boks 300 buku, KENAPA?', keys: [K(R.tanya, ['teacher', 'prop:boks'], 'MCU', -12, 5, 40, {push: 1.16})]},
  {name: 'muat', why: 'muat boks ke motor di gudang', keys: [K(R.muat, 'teacher', 'MS', -14, 6, 42, {push: 1.12, sx: -0.22})]},
  {name: 'aspal', why: 'motor jalan aspal tepi pasar', keys: [K(R.aspal, 'teacher', 'WS', -14, 5, 42, {push: 1.12, track: 3, sx: -0.25, sy: 0.22})]},
  {name: 'bungkus', why: 'dialog + bungkus plastik mint ECU', keys: [K(R.bungkus, ['teacher', 'prop:boks'], 'MCU', 14, 6, 40, {push: 1.16, ecu: true})]},
  {name: 'tanah', why: 'motor jalan tanah tebing sempit', keys: [K(R.tanah, 'teacher', 'WS', 14, 8, 42, {push: 1.12, track: 3, sx: -0.25, sy: 0.22})]},
  {name: 'jembatan', why: 'push motor di jembatan bambu', keys: [K(R.jembatan, 'teacher', 'WS', -12, 7, 42, {push: 1.12, track: 3, sx: -0.32, sy: 0.22})]},
  {name: 'sawah', why: 'aerial terasering lalu petani melambai+daftar', keys: [
    K(R.sawah, ['man', 'teacher'], 'FS', 10, 26, 46, {push: 1.1}),
    K(mid(R.sawah, R.sungai, 0.45), ['man', 'teacher'], 'MS', -14, 6, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14}),
    K(mid(R.sawah, R.sungai, 0.78), 'prop:daftar', 'MCU', -18, 10, 40, {move: 'arc', lead: 0.25, dur: 0.7, push: 1.12})]},
  {name: 'sungai', why: 'push melawan arus, plastik mint payoff', keys: [K(R.sungai, 'teacher', 'WS', 12, 6, 42, {push: 1.12, track: 3, sx: -0.32, sy: 0.22})]},
  {name: 'menunggu', why: 'anak lari menyambut di balai', keys: [K(R.menunggu, ['teacher', 'kid'], 'MS', -10, 6, 44, {push: 1.14})]},
  {name: 'mengajar', why: 'anak mengajar warga membaca', keys: [
    K(R.mengajar, ['kid', 'woman'], 'MS', 12, 6, 42, {push: 1.12}),
    K(mid(R.mengajar, R.sekolah, 0.55), 'kid', 'MCU', -14, 5, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14})]},
  {name: 'sekolah', why: 'baca buku bergambar halaman sekolah', keys: [K(R.sekolah, ['kid', 'woman'], 'MS', -12, 6, 42, {push: 1.14})]},
  {name: 'pohon', why: 'baca bersama bawah pohon besar', keys: [
    K(R.pohon, ['teacher', 'kid', 'paperboy'], 'MS', 10, 7, 44, {push: 1.1}),
    K(mid(R.pohon, R.kosong, 0.55), ['teacher', 'kid'], 'MS', -14, 6, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.12})]},
  {name: 'kosong', why: 'ECU insert buku kosong', keys: [K(R.kosong, 'prop:bukukosong', 'MCU', -8, 8, 40, {push: 1.14, ecu: true})]},
  {name: 'rumah_anak', why: 'anak menulis di buku kosong', keys: [K(R.rumah_anak, ['kid', 'teacher'], 'MCU', 12, 6, 40, {push: 1.14})]},
  {name: 'kopi', why: 'serah cerita warga di kebun kopi', keys: [K(R.kopi, ['woman', 'teacher'], 'MS', -12, 6, 42, {push: 1.14})]},
  {name: 'pulang', why: 'motor pulang senja, anak melambai', keys: [K(R.pulang, 'teacher', 'WS', -12, 6, 42, {push: 1.12, track: 3, sx: -0.25, sy: 0.22})]},
];
export const DISSOLVES = [R.tanpa_jalan, R.tanya, R.muat, R.aspal, R.bungkus, R.tanah, R.jembatan, R.sawah, R.sungai, R.menunggu, R.mengajar, R.sekolah, R.pohon, R.kosong, R.rumah_anak, R.kopi, R.pulang];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
