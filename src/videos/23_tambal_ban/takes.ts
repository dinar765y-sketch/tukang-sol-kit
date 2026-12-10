// Camera for "Tukang Tambal Ban yang Menyebar Paku": 19 shots, every join a
// ~6-frame cross-dissolve (DISSOLVES). Subjects 50-85% of frame height (MS/MCU default,
// FS only for bridge/village scale shots), camera always moving push 1.18-1.25 (restage 2026-12-09 malam: rapat + push kuat + arc),
// ECU inserts x2 (asphalt, tin) + CU glance.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  aspal: [[0, 0.5, -0.55], 0.85],    // fresh asphalt + glinting nail insert
  kaleng: [[0, 0.95, -0.55], 0.78],   // biscuit tin insert (paying himself)
  ban: [[0.58, 0.5, -0.55], 0.45],     // giant tyre in the shop
  sepeda: [[0.62, 0.45, -0.6], 0.5],   // his own bicycle in the yard
};
export const TAKES: Take[] = [
  {name: 'taburhook', why: 'HOOK: crouch-throw nails stepping along dawn road, SUBUH sign whole', keys: [K(R.taburhook, 'man', 'MS', -14, 5, 42, {push: 1.18, track: 3, sy: -0.28})]},
  {name: 'pelanggan', why: 'customer pushes flat motorbike into the shop by himself', keys: [K(R.pelanggan, ['youngman', 'man'], 'MS', 12, 5, 42, {push: 1.2, track: 3, sy: -0.28})]},
  {name: 'antre', why: 'question: hero lifts wheel (synced), customer cheers', keys: [K(R.antre, ['man', 'woman'], 'MS', -12, 5, 42, {push: 1.22, sy: -0.28})]},
  {name: 'aspal', why: 'INSERT fresh asphalt ECU ground level, nail glinting', keys: [K(R.aspal, 'prop:aspal', 'MCU', -8, 4, 40, {push: 1.2, ecu: true, sy: -0.18})]},
  {name: 'taburclose', why: 'scattering close: crouch-throw arcs, arc reframe', keys: [K(R.taburclose, 'man', 'MS', -18, 3, 42, {push: 1.18, track: 3, sy: -0.28}), K(mid(R.taburclose, R.melirik, 0.55), 'man', 'MS', 14, 3, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.18, sy: -0.28})]},
  {name: 'melirik', why: 'MCU big left-right head/body turns then duck from headlight', keys: [K(R.melirik, 'man', 'MCU', -10, 4, 40, {push: 1.18, track: 3, sy: -0.3})]},
  {name: 'motorbocor', why: 'first flat motorbike of the morning, rider grumbles', keys: [
    K(R.motorbocor, ['youngman', 'man'], 'MS', 12, 5, 42, {push: 1.2, track: 3, sy: -0.28}),
    K(mid(R.motorbocor, R.pasar, 0.58), 'man', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.2, sy: -0.26})]},
  {name: 'pasar', why: 'market mother pushes punctured bicycle, PASAR PAGI whole', keys: [K(R.pasar, 'shopper', 'MS', -12, 6, 42, {push: 1.2, track: 3, sy: -0.2})]},
  {name: 'jembatan', why: 'scale: bridge, car hissing, hero runs with pump, high angle', keys: [K(R.jembatan, ['man', 'shopper2'], 'FS', 14, 13, 44, {push: 1.18, track: 3, sy: -0.12})]},
  {name: 'pompacabut', why: 'inside shop: pump handle synced to dig, step-back nail pull', keys: [K(R.pompacabut, ['man', 'prop:ban'], 'MS', -12, 5, 42, {push: 1.22, track: 3, sy: -0.28})]},
  {name: 'angkatroda', why: 'wheel truly lifts with angkat cycle, customer cheers', keys: [K(R.angkatroda, ['man', 'youngman'], 'MS', 12, 5, 42, {push: 1.24, track: 3, sy: -0.28})]},
  {name: 'pospolisi', why: 'officer walks in pointing, hero retreats palms-up', keys: [K(R.pospolisi, ['man', 'cop'], 'MS', -12, 5, 42, {push: 1.2, track: 3, sy: -0.28})]},
  {name: 'warungkopi', why: 'residents point at table camera, hero sneaks away', keys: [K(R.warungkopi, ['oldman', 'man'], 'MS', 12, 5, 42, {push: 1.2, track: 3, sy: -0.26})]},
  {name: 'nahsepeda', why: 'Nah: pushing his own flat bicycle home; arc reframe', keys: [
    K(R.nahsepeda, 'man', 'MS', -14, 5, 42, {push: 1.2, track: 3, sy: -0.26}),
    K(mid(R.nahsepeda, R.tambalsendiri, 0.58), 'man', 'MS', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.18, sy: -0.28})]},
  {name: 'tambalsendiri', why: 'patching his own bicycle in the yard', keys: [K(R.tambalsendiri, ['man', 'prop:sepeda'], 'MS', 12, 5, 42, {push: 1.22, track: 3, sy: -0.28})]},
  {name: 'kalengbayar', why: 'INSERT biscuit tin: paying himself', keys: [K(R.kalengbayar, 'prop:kaleng', 'MCU', 8, 8, 40, {push: 1.2, ecu: true, sy: -0.18})]},
  {name: 'sapumalam', why: 'night road sweeping nails; arc reframe', keys: [
    K(R.sapumalam, 'man', 'MS', -14, 5, 42, {push: 1.14, track: 3, sy: -0.3}),
    K(mid(R.sapumalam, R.pelangganlagi, 0.58), 'man', 'MS', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14, sy: -0.3})]},
  {name: 'pelangganlagi', why: 'customers still come; MS + arc (was FS small)', keys: [K(R.pelangganlagi, ['youngman', 'man'], 'MS', -12, 6, 44, {push: 1.18, track: 3, sy: -0.24}), K(mid(R.pelangganlagi, R.bengkelramai, 0.55), 'man', 'MS', 14, 5, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.18, sy: -0.26})]},
  {name: 'bengkelramai', why: 'outcome: busy bright shop, cookie tin; arc', keys: [
    K(R.bengkelramai, ['man', 'woman'], 'MS', 12, 5, 42, {push: 1.2, sy: -0.28}),
    K(mid(R.bengkelramai, R.bengkelramai + 5, 0.55), 'man', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.2, sy: -0.26})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.pelanggan, R.antre, R.aspal, R.taburclose, R.melirik, R.motorbocor, R.pasar, R.jembatan, R.pompacabut, R.angkatroda, R.pospolisi, R.warungkopi, R.nahsepeda, R.tambalsendiri, R.kalengbayar, R.sapumalam, R.pelangganlagi, R.bengkelramai];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
