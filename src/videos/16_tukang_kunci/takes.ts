// Camera for "Tukang Kunci yang Menolak Membuka Satu Pintu": 18 shots, every join a ~6-frame
// cross-dissolve (DISSOLVES). Batch-2 motion upgrade: subjects big (MS/MCU, 50-85% frame height),
// camera ALWAYS moving with large amplitude — push 1.14-1.22 / pull 0.86, arc +-10-16 deg, crane, fov drift.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  plat_kunci: [[0.62, 1.02, -0.55], 0.55],   // giant brass lock plate + key (tanya insert framing)
  papan_aturan: [[0.1, 1.92, -1.72], [1.15, 0.45, 0.2]], // closing rule sign (insert)
  uang: [[0.7, 0.62, 0.05], 0.42],       // money stack insert (tolak)
  amplop: [[0.5, 0.82, 0], 0.42],        // pension envelope insert (pensiun)
};
export const TAKES: Take[] = [
  {name: 'buka', why: 'HOOK: putar_kunci big at lock plate, client cheers', keys: [K(R.buka, 'montir', 'FS', -14, 6, 42, {push: 1.02, arc: 14, sx: -0.28, sy: -0.08})]},
  {name: 'tolak', why: 'HOOK 2: tolak palms vs money offer, then INSERT uang', keys: [K(R.tolak, ['montir', 'shopper2'], 'MCU', 12, 5, 42, {push: 1.08, arc: -16, sy: -0.18}), K(R.tolak + 1.9, 'prop:uang', 'CU', -10, 8, 40, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.05})]},
  {name: 'tanya', why: 'ECU: hand stops, face + lock plate, slow orbit', keys: [K(R.tanya, 'montir', 'CU', -18, 8, 40, {push: 1.05, arc: 16, crane: -4, sx: -0.1, ecu: true})]},
  {name: 'angkat', why: 'angkat toolbox body+prop, crane down with the heave', keys: [K(R.angkat, 'montir', 'FS', 16, 10, 42, {push: 1.02, arc: -12, crane: -6, sy: -0.08})]},
  {name: 'keliling', why: 'walk the gang to client door, tracking push', keys: [K(R.keliling, ['montir', 'woman'], 'FS', -10, 6, 44, {push: 1.08, arc: 12, track: 4})]},
  {name: 'panggil', why: 'man runs in pointing at old house, pull-back reveal', keys: [K(R.panggil, ['shopper2', 'montir'], 'FS', 14, 7, 44, {push: 0.94, arc: -14})]},
  {name: 'dengar', why: 'crouch-dengar-tolak: FS push into the listening', keys: [K(R.dengar, 'montir', 'FS', -16, 9, 40, {push: 1.0, arc: 10, sx: -0.18, sy: -0.08})]},
  {name: 'bentak', why: 'quote: bentak then ketuk on the door, orbit', keys: [K(R.bentak, ['shopper2', 'montir'], 'MCU', 18, 6, 42, {push: 1.08, arc: -16, sy: -0.18})]},
  {name: 'hadang', why: 'push vs tolak menghadang pintu, low push', keys: [K(R.hadang, ['montir', 'shopper2'], 'FS', -12, 3, 42, {push: 1.08, arc: 15, crane: 5, sy: -0.18})]},
  {name: 'pasang', why: 'FLASHBACK answer: memasang kunci untuk nenek', keys: [K(R.pasang, 'montir', 'FS', 14, 7, 42, {push: 1.02, arc: -14, sx: -0.28, sy: -0.08})]},
  {name: 'pesan', why: 'nenek berpesan, montir dengar, sign JANGAN DIBUKA', keys: [K(R.pesan, ['grandma', 'montir'], 'MCU', -14, 6, 42, {push: 1.08, arc: 16, sy: -0.18})]},
  {name: 'sembunyi', why: 'ECU inside: grandma crouches listening beside table', keys: [K(R.sembunyi, 'grandma', 'CU', 16, 8, 40, {push: 1.05, arc: -15, crane: -4, ecu: true})]},
  {name: 'pensiun', why: 'flashback: cucu angkat amplop, nenek tolak, then INSERT amplop', keys: [K(R.pensiun, ['shopper2', 'grandma'], 'MCU', -16, 6, 42, {push: 1.08, arc: 14, sy: -0.18}), K(R.pensiun + 1.5, 'prop:amplop', 'CU', 10, 8, 40, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.05})]},
  {name: 'kode', why: 'ECU ketuk tiga kali kode rahasia, fist + door', keys: [K(R.kode, 'montir', 'CU', 12, 7, 42, {push: 1.05, arc: -13, sx: -0.08, ecu: true})]},
  {name: 'polisi', why: 'wave memanggil, cop walks in, pull reveal', keys: [K(R.polisi, ['montir', 'cop'], 'FS', -14, 6, 44, {push: 0.95, arc: 15})]},
  {name: 'kabur', why: 'lari kabur, cop points, tracking orbit', keys: [K(R.kabur, ['shopper2', 'cop'], 'MCU', 10, 6, 44, {push: 1.08, arc: -16, track: 4})]},
  {name: 'serah', why: 'serah kunci cadangan, warm two-shot push', keys: [K(R.serah, ['grandma', 'montir'], 'MCU', -12, 6, 42, {push: 1.08, arc: 13, sy: -0.18})]},
  {name: 'papan', why: 'dawn closing: proud montir + nenek, then INSERT papan aturan utuh', keys: [K(R.papan, ['montir', 'grandma'], 'MCU', 8, 7, 44, {push: 0.94, arc: -12, crane: 4, sy: -0.18}), K(R.papan + 2.7, 'prop:papan_aturan', 'FS', -6, 4, 42, {move: 'arc', lead: 0.35, dur: 0.8, push: 1.04})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.tolak, R.tanya, R.angkat, R.keliling, R.panggil, R.dengar, R.bentak, R.hadang, R.pasang, R.pesan, R.sembunyi, R.pensiun, R.kode, R.polisi, R.kabur, R.serah, R.papan];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
