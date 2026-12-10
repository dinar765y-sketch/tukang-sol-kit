// "Pemanjat Kelapa Paling Banyak, Padahal Takut Ketinggian" (fiction, comedy): who / what is where per frame.
// One shared stage redressed per shot (see set.tsx) into 13 physically different places:
// dawn grove -> under-tree morning -> wobbling ladder -> grove path -> village yard ->
// village road cart -> market -> frond-hidden crown -> under-trunk sack -> open crown ->
// middle fronds -> house porch -> sore grove yard. The monkey (set prop) is hidden until
// the "Nah," reveal. Cast: youngman = pemanjat (yellow vest, straw boater, red headband +
// climbing rope prop in set), woman/kid/man/shopper/grandma = villagers & buyers.
// Elevated climbing uses sit:true (FLOOR-gate exempt, same pattern as 07/28 panjat).
// Every shot's action = the narration verb at that second, full-body + prop.
import {TOTAL, shotAt, T, SHOT_REAL as R, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const cl01=(x:number)=>Math.max(0,Math.min(1,x));
const sm01=(x:number)=>{const u=cl01(x);return u*u*(3-2*u);};
/** gerobak: heave sack (first 30%) then push; cart centre = cx+0.72, grip handle at cx+0.42 */
export const gerobakCx=(lf:number,len:number)=>-0.95+1.3*sm01((lf-len*0.3)/(len*0.7));
/** sembunyi: peek side-to-side + up/down in the fronds, trembling */
export const sembunyiPos=(lf:number):[number,number]=>[-0.05+0.13*Math.sin(lf*0.105)+0.012*Math.sin(lf*1.35),0.86+0.14*Math.sin(lf*0.085+1.0)];
/** mogok: wave -> heave empty sack -> kneel-beg -> climb trunk a little -> slide down */
export const mogokPos=(lf:number,len:number):[number,number]=>{
  const K:[number,number,number][]=[[0,-0.62,0],[0.2,-0.62,0],[0.42,-0.38,0],[0.6,-0.05,0.1],[0.78,0.13,0.54],[0.9,0.04,0.18],[1,-0.18,0]];
  const u=lf/Math.max(1,len);
  for(let i=1;i<K.length;i++) if(u<=K[i][0]){const [a,x0,y0]=K[i-1],[b,x1,y1]=K[i],e=sm01((u-a)/(b-a));return [x0+(x1-x0)*e,y0+(y1-y0)*e];}
  return [-0.18,0];
};
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  switch (s.name) {
    case 'panjathook':
      // HOOK: climber high on the tallest trunk at dawn, coconuts already falling.
      P.push({who: 'youngman', p: [-0.25, 0.76 + 0.32 * (lf / s.len), -0.55], sit: true, view: 'side', dir: -1, act: 'panjat', expr: 'proud',
          gaze: [0.45, 2.6, -0.8]},
        {who: 'kid', p: [0.16, 0, -0.32], ...seq(lf, [[0, 'cheer', 'grin'], [40, 'bounce', 'happy']]), gaze: [-0.25, 1.9, -0.55]});
      break;
    case 'insertcatatan':
      // Pure insert: harvest note, 120 coconuts, most in the village.
      break;
    case 'tanyatangga':
      // Question: villagers point up asking; he pushes the ladder away, shrugs scared.
      P.push({who: 'woman', p: [-0.85, 0, -0.35], view: 'side', dir: 1,
          ...seq(lf, [[0, 'point', 'surprised'], [48, 'wave', 'happy'], [96, 'point', 'surprised']]),
          pointUp: true, gaze: [0.45, 1.2, -0.2]},
        {who: 'youngman', p: [0.48 - 0.24 * (lf / s.len), 0, -0.2],
          ...seq(lf, [[0, 'tolak', 'worried'], [38, 'shrug', 'sad'], [76, 'tolak', 'shock'], [112, 'crouch', 'sad']]),
          gaze: [-0.7, 1.0, -0.35]},
        {who: 'kid', p: [-0.35, 0, -0.78], ...seq(lf, [[0, 'bounce', 'happy'], [52, 'cheer', 'grin'], [104, 'bounce', 'happy']]), bg: true});
      break;
    case 'tanggagoyang':
      // He tried the village ladder once: halfway up, legs shaking, sweating.
      P.push({who: 'youngman', p: [0.0, 0.8 + 0.3 * (lf / s.len), -0.5], sit: true, view: 'side', dir: 1, act: 'panjat', expr: 'shock',
          sweat: true, gaze: [0.6, 0.4, 0.2]},
        {who: 'kid', p: [0.45, 0, 0.05], ...seq(lf, [[0, 'bounce', 'grin'], [34, 'cheer', 'happy']]), gaze: [0.0, 1.9, -0.5]});
      break;
    case 'turunlari': {
      // He scrambles down and runs off; a coconut rolls after him. Travel shot.
      const [cx] = pathAt([[0, -0.9, 0.0], [s.len, 0.5, 0.0]], lf);
      const [wx] = pathAt([[0, 1.25, -1.1], [s.len, -0.15, -1.1]], lf);
      P.push({who: 'youngman', p: [cx, 0, 0.0], view: 'side', dir: 1, act: 'lari', expr: 'shock', pace: 1.15},
        {who: 'woman', p: [wx, 0, -1.1], view: 'side', dir: -1, act: 'lari', expr: 'surprised', bg: true},
        {who: 'kid', p: [-1.45, 0, -1.0], act: 'cheer', expr: 'grin', bg: true});
      break; }
    case 'hujankelapa': {
      // Coconut rain in the village yard: villagers dodge, he lifts his sack.
      const [wx] = pathAt([[0, 1.0, -0.55], [Math.round(s.len * 0.45), 0.22, -0.55], [s.len, 0.6, -0.55]], lf);
      P.push({who: 'youngman', p: [-0.45 + 0.12 * Math.sin(lf * 0.05), 0, -0.2],
          ...seq(lf, [[0, 'crouch', 'shock'], [42, 'cheer', 'grin'], [80, 'angkat', 'proud'], [122, 'cheer', 'grin']]),
          gaze: [0.3, 2.4, -0.7]},
        {who: 'woman', p: [wx, 0, -0.55], view: 'side', dir: lf < s.len * 0.45 ? -1 : 1, act: 'lari', expr: 'shock'},
        {who: 'kid', p: [0.8, 0, -1.05], ...seq(lf, [[0, 'bounce', 'grin'], [56, 'cheer', 'happy'], [108, 'bounce', 'grin']]), bg: true});
      break; }
    case 'gerobakjalan': {
      // Sack full first: he heaves it onto the cart, then pushes the heaviest cart home.
      const cx = gerobakCx(lf, s.len), pushing = lf >= s.len * 0.3;
      P.push({who: 'youngman', p: [cx, 0, -0.1], view: 'side', dir: 1,
        ...seq(lf, [[0, 'angkat', 'proud'], [Math.round(s.len * 0.3), 'push', 'grin']]),
        pace: 1.15, sweat: pushing,
        hold: {p: [cx + 0.66, 0, -0.18], ry: 0, sc: 1.26, k: cl01((lf - s.len * 0.3) / 9)}},
        {who: 'woman', p: [1.25, 0, -1.05], ...seq(lf, [[0, 'bounce', 'happy'], [60, 'cheer', 'grin']]), bg: true});
      break; }
    case 'pasar':
      // Market: he hawks coconuts, buyers grab and lift them, queue bouncing.
      P.push({who: 'youngman', p: [-0.6, 0, -0.3],
          ...seq(lf, [[0, 'jaja', 'grin'], [34, 'present', 'proud']]), gaze: [0.5, 1.0, -0.25]},
        {who: 'shopper', p: [0.45, 0, -0.25], view: 'side', dir: -1,
          ...seq(lf, [[0, 'serah', 'happy'], [30, 'angkat', 'grin']]),
          gaze: [-0.6, 1.0, -0.3]},
        {who: 'woman', p: [0.7, 0, -0.95], ...seq(lf, [[0, 'bounce', 'happy'], [36, 'cheer', 'grin']]), bg: true},
        {who: 'kid', p: [-1.05, 0, -0.85], act: 'bounce', expr: 'happy', bg: true});
      break;
    case 'insertharga':
      // Pure insert: young-coconut price board, best seller.
      break;
    case 'pucuktertutup':
      // Nobody ever sees his hands pick: fronds always cover the crown.
      P.push({who: 'youngman', p: [-0.2, 0.82 + 0.26 * Math.abs(Math.sin(lf * 0.045)), -0.55], sit: true, view: 'side', dir: -1,
          act: 'panjat', expr: 'shock', sweat: true, gaze: [0.4, 2.7, -0.8]},
        {who: 'kid', p: [0.85, 0, -0.1], ...seq(lf, [[0, 'dengar', 'surprised'], [48, 'bounce', 'grin'], [96, 'cheer', 'happy']]), gaze: [0.1, 2.5, -0.8]});
      break;
    case 'kelapajatuh': {
      // From below: only a swaying trunk and coconuts falling non-stop into the sack.
      const [kx] = pathAt([[0, -0.75, 0.05], [s.len, 0.55, 0.05]], lf);
      P.push({who: 'kid', p: [kx, 0, 0.05], view: 'side', dir: 1,
          ...seq(lf, [[0, 'lari', 'shock'], [Math.round(s.len * 0.65), 'cheer', 'grin']]), pace: 1.1},
        {who: 'woman', p: [-0.92, 0, -0.65], ...seq(lf, [[0, 'cheer', 'happy'], [30, 'bounce', 'grin']]), bg: true,
          gaze: [0.35, 2.4, -0.8]});
      break; }
    case 'insertkarung':
      // Pure insert: sack tally board, full at 120.
      break;
    case 'nahmonyet':
      // Nah: the pet monkey picks in the crown; he signals from halfway up.
      P.push({who: 'youngman', p: [-0.6, 0.62 + 0.28 * (lf / s.len), -0.5], sit: true,
        ...seq(lf, [[0, 'wave', 'grin'], [34, 'cheer', 'happy'], [62, 'wave', 'grin']]),
        pointUp: true, gaze: [0.55, 2.1, -0.7]});
      break;
    case 'sembunyi':
      // He hides crouched in the middle fronds, signalling again and again.
      const [sx2, sy2] = sembunyiPos(lf);
      P.push({who: 'youngman', p: [sx2, sy2, -0.45], sit: true, sweat: true,
        ...seq(lf, [[0, 'crouch', 'smirk'], [24, 'wave', 'grin'], [48, 'crouch', 'shock'],
          [70, 'wave', 'grin'], [88, 'crouch', 'smirk']]),
        pointUp: true, gaze: [0.7, 2.5, -0.8]});
      break;
    case 'monyetjatuhkan':
      // The monkey drops coconuts one by one; he catches and heaves the sack.
      P.push({who: 'youngman', p: [0.4, 0, -0.2],
        ...seq(lf, [[0, 'present', 'surprised'], [24, 'angkat', 'proud'], [46, 'cheer', 'grin']]),
        gaze: [-0.2, 1.8, -0.7]});
      break;
    case 'upahmonyet':
      // The wage: the biggest young coconut, drunk through a straw on the porch.
      P.push({who: 'youngman', p: [-0.45, 0, -0.25],
        ...seq(lf, [[0, 'present', 'proud'], [32, 'cheer', 'grin'], [58, 'present', 'proud']]),
        gaze: [0.55, 0.95, -0.4]});
      break;
    case 'mogok':
      // Strike: monkey arms-crossed in the crown, he pleads below, villagers laugh.
      const [mx, my] = mogokPos(lf, s.len), climbing = lf >= s.len * 0.6 && lf < s.len * 0.9;
      P.push({who: 'youngman', p: [mx, my, climbing ? -0.62 : -0.2], sit: my > 0.02,
          view: climbing ? 'side' : undefined, dir: 1, sweat: lf >= s.len * 0.42,
          ...seq(lf, [[0, 'wave', 'worried'], [Math.round(s.len * 0.2), 'angkat', 'sad'],
            [Math.round(s.len * 0.42), 'crouch', 'sad'], [Math.round(s.len * 0.6), 'panjat', 'shock'],
            [Math.round(s.len * 0.9), 'crouch', 'shock']]),
          pointUp: true, gaze: [0.45, 2.6, -0.8]},
        {who: 'kid', p: [0.5, 0, -0.4], ...seq(lf, [[0, 'bounce', 'grin'], [52, 'cheer', 'happy'], [104, 'bounce', 'grin']]), gaze: [0.45, 2.6, -0.8]},
        {who: 'woman', p: [0.72, 0, -0.95], ...seq(lf, [[0, 'cheer', 'happy'], [60, 'bounce', 'grin']]), bg: true});
      break;
    case 'panjatpucuk':
      // Forced to climb to the very top himself, first time ever, trembling.
      P.push({who: 'youngman', p: [-0.15, 0.88 + 0.38 * (lf / s.len), -0.55], sit: true, view: 'side', dir: -1, act: 'panjat', expr: 'shock',
          sweat: true, gaze: [0.4, 2.8, -0.8]},
        {who: 'kid', p: [0.34, 0, -0.2], ...seq(lf, [[0, 'cheer', 'grin'], [34, 'bounce', 'happy']]), gaze: [-0.15, 2.0, -0.55]},
        {who: 'woman', p: [-0.88, 0, -0.75], ...seq(lf, [[0, 'cheer', 'happy'], [34, 'bounce', 'grin']]), bg: true});
      break;
    case 'sorakakhir':
      // Irony ending: he lifts the victory coconut, villagers cheer, monkey drinks below.
      P.push({who: 'youngman', p: [-0.3, 0, -0.2],
          ...seq(lf, [[0, 'cheer', 'grin'], [34, 'bounce', 'happy']]), gaze: 'cam'},
        {who: 'kid', p: [0.48, 0, 0.12], ...seq(lf, [[0, 'cheer', 'grin'], [30, 'bounce', 'happy']])},
        {who: 'woman', p: [0.95, 0, -0.55], ...seq(lf, [[0, 'bounce', 'happy'], [32, 'cheer', 'grin']]), bg: true});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 6 + f / 30 / 120, nStoryCars: K.length};
}
