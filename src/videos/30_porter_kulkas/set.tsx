// Set: one shared stage redressed per shot into 9 physically different places.
// Dominant palette PINE GREEN + STONE GREY + FRIDGE RED; dawn blue-purple, bright
// green day, grey-blue rain, dark blue warung night, warm dusk descent. Dense
// layered sets, hero sign in the centre zone (margin >=8% when first shown, max 2
// readable signs/shot), foreground rocks/pines filling the bottom, secondary
// motion every shot (fridge sway, falling leaves, river, rain, bridge sway,
// monkey chase, scarf/flag flutter, steam). Kit primitives + canvas only.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '30_porter_kulkas/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
const PINE = '#1e5c3a', PINE_D = '#14402a', PINE_L = '#2f8a4a', STONE = '#7a828e', STONE_D = '#565e6a',
  RED = '#d8261c', RED_D = '#a81610', CREAM = '#fdf3d8', WOOD = '#7a4a22', WOOD_D = '#5a3616';
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 20);
const sph = new THREE.SphereGeometry(1, 20, 14);
const cone = new THREE.ConeGeometry(1, 1, 20);
const tor = new THREE.TorusGeometry(1, 0.16, 10, 36);
const cache = new Map<string, THREE.MeshToonMaterial>();
const mat = (c: string) => { let m = cache.get(c); if (!m) cache.set(c, m = new THREE.MeshToonMaterial({color: c})); return m; };
const B: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={box} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const C: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={cyl} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const S: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={sph} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Cone: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={cone} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Tor: React.FC<{c: string; p: V; s: number; r?: V}> = ({c, p, s, r}) => <mesh geometry={tor} material={mat(c)} position={p} scale={[s, s, s]} rotation={r} castShadow receiveShadow />;
const Glow: React.FC<{c: string; p: V; s: number}> = ({c, p, s}) => <mesh position={p} scale={[s, s, s]}><sphereGeometry args={[1, 16, 12]} /><meshBasicMaterial color={c} toneMapped={false} /></mesh>;
const R = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const trav = (a: number, b: number, t: number) => a + (b - a) * (1 - (1 - t) * (1 - t));

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = PINE_D, fg = '#ffffff', r}) => {
  const map = useMemo(() => { const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w); const g = c.getContext('2d')!;
    g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    const lines = text.split('|'); g.font = `bold ${Math.min(c.height / lines.length * 0.62, 880 / Math.max(...lines.map((l) => l.length)))}px Georgia, serif`;
    lines.forEach((l, i) => g.fillText(l, 256, c.height * (i + 0.5) / lines.length, 490));
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }, [text, w, h, bg, fg]);
  return <mesh position={p} rotation={r}><planeGeometry args={[w, h]} /><meshBasicMaterial map={map} toneMapped={false} side={THREE.DoubleSide} /></mesh>;
};
const Tex: React.FC<{id: string; p: V; s: [number, number]; r?: V; draw: (g: G, w: number, h: number) => void; basic?: boolean}> = ({id, p, s, r, draw, basic}) => {
  const map = useMemo(() => { const c = document.createElement('canvas'); c.width = 1024; c.height = Math.max(96, Math.round(1024 * s[1] / s[0]));
    draw(c.getContext('2d')!, c.width, c.height);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }, [id]); // eslint-disable-line
  return <mesh position={p} rotation={r} receiveShadow><planeGeometry args={s} />{basic ? <meshBasicMaterial map={map} toneMapped={false} /> : <meshToonMaterial map={map} />}</mesh>;
};
// ---------- canvas painters ----------
const skyPaint = (stops: [number, string][], sun?: [number, number, string]) => (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); stops.forEach(([o, c]) => gr.addColorStop(o, c));
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  if (sun) { g.fillStyle = sun[2]; g.beginPath(); g.arc(w * sun[0], h * sun[1], h * 0.09, 0, 7); g.fill(); }
  g.fillStyle = 'rgba(255,255,255,.9)';
  for (let i = 0; i < 7; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.38, s = 34 + R(i + 7) * 62;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.32, 0, 0, 7); g.fill(); } }
};
const skyDawn = skyPaint([[0, '#2e2a5e'], [0.45, '#7a4a8a'], [0.8, '#e87a4a'], [1, '#ffc61a']], [0.8, 0.8, '#fff3c8']);
const skyDay = skyPaint([[0, '#1a8ad8'], [0.6, '#7ecdf0'], [1, '#e8f8e0']], [0.82, 0.16, '#fff3c8']);
const skyRain = skyPaint([[0, '#3a4452'], [0.6, '#5a6a7a'], [1, '#8a9aa8']]);
const skyDusk = skyPaint([[0, '#3a2a5e'], [0.5, '#c6530d'], [0.85, '#f2761b'], [1, '#ffc61a']], [0.18, 0.82, '#fff3c8']);
const wallPaint = (base: string, stripe: string, low: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 86) { g.fillStyle = stripe; g.globalAlpha = 0.3; g.fillRect(x, 0, 34, h * 0.74); g.globalAlpha = 1; }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(40,30,15,${0.04 + R(i) * 0.08})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h * 0.7, 24 + R(i + 9) * 80, 10 + R(i + 3) * 30, 0, 0, 7); g.fill(); }
  g.fillStyle = low; g.fillRect(0, h * 0.74, w, h * 0.26);
};
const dirtPath = (base: string, speck: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 300; i++) { g.fillStyle = speck; g.globalAlpha = 0.12 + R(i) * 0.28;
    g.beginPath(); g.ellipse(R(i + 3) * w, R(i + 7) * h, 8 + R(i) * 44, 5 + R(i + 2) * 16, R(i) * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1;
};
const planks = (c1: string, c2: string) => (g: G, w: number, h: number) => {
  const rows = 7, th = h / rows;
  for (let y = 0; y < rows; y++) { g.fillStyle = y % 2 ? c1 : c2; g.fillRect(0, y * th, w, th);
    g.strokeStyle = 'rgba(50,32,14,.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
};
const riverTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#1280a8'; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.75)';
  for (let i = 0; i < 60; i++) g.fillRect(R(i + 2) * w, R(i + 6) * h, 26 + R(i) * 80, 6);
  g.fillStyle = 'rgba(10,60,90,.5)';
  for (let i = 0; i < 30; i++) g.fillRect(R(i + 12) * w, R(i + 16) * h, 40 + R(i) * 60, 8);
};
// ---------- shared props ----------
const Birds: React.FC<{f: number}> = ({f}) => (<group>
  {[-1.8, -0.5, 1.1].map((x, i) => <group key={i} position={[x + Math.sin(f * 0.03 + i * 2) * 0.22, 3.55 + i * 0.22, -2.7]}>
    <B c="#2a2a3a" p={[-0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, 0.45 + Math.sin(f * 0.35 + i) * 0.2]} />
    <B c="#2a2a3a" p={[0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, -0.45 - Math.sin(f * 0.35 + i) * 0.2]} />
  </group>)}
</group>);
const Leaves: React.FC<{f: number; n?: number; c?: string}> = ({f, n = 8, c = PINE_L}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.007 + i / n) % 1;
    return <S key={i} c={i % 2 ? c : '#8ac83a'} p={[-2 + ((i * 0.61 + f * 0.009) % 4), 2.7 - u * 2.4, -0.5 + (i % 3) * 0.5]} s={[0.06, 0.032, 0.02]} r={[0, 0, f * 0.09 + i]} />; })}
</group>);
const Steam: React.FC<{p: V; f: number; big?: number}> = ({p, f, big = 1}) => (<group position={p}>
  {Array.from({length: 5}, (_, i) => { const u = ((f * 0.014 + i / 5) % 1);
    return <Glow key={i} c="#ffffff" p={[Math.sin(f * 0.07 + i * 2.1) * 0.08 * big, u * 0.55 * big, 0.03]} s={(0.03 + u * 0.07) * big} />; })}
</group>);
const Pine: React.FC<{p: V; s?: number; c?: string}> = ({p, s = 1, c = PINE}) => (<group position={p} scale={[s, s, s]}>
  <C c="#5a3a20" p={[0, 0.55, 0]} s={[0.11, 1.1, 0.11]} />
  <Cone c={c} p={[0, 1.45, 0]} s={[0.72, 1.15, 0.72]} />
  <Cone c={PINE_D} p={[0, 2.05, 0]} s={[0.54, 1.0, 0.54]} />
  <Cone c={c} p={[0, 2.6, 0]} s={[0.36, 0.85, 0.36]} />
</group>);
const Rock: React.FC<{p: V; s?: number; c?: string; r?: number}> = ({p, s = 1, c = STONE, r = 0.4}) => (<group position={p} scale={[s, s, s]} rotation={[0, r, 0]}>
  <S c={c} p={[0, 0.28, 0]} s={[0.55, 0.42, 0.45]} />
  <S c={STONE_D} p={[0.3, 0.16, 0.12]} s={[0.34, 0.26, 0.3]} />
  <B c="#9aa2ae" p={[-0.2, 0.48, 0.1]} s={[0.4, 0.18, 0.3]} r={[0.2, 0.3, 0.35]} />
</group>);
const FgRocks: React.FC = () => (<group>
  <Rock p={[-1.7, -0.28, 1.5]} s={0.85} />
  <Pine p={[1.8, -0.3, 1.55]} s={0.62} />
  <Rock p={[1.25, -0.34, 1.7]} s={0.55} c={STONE_D} />
</group>);
const Sky: React.FC<{kind: 'dawn' | 'day' | 'rain' | 'dusk'}> = ({kind}) => (<group>
  <Tex id={'sky-' + kind} p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={kind === 'dawn' ? skyDawn : kind === 'rain' ? skyRain : kind === 'dusk' ? skyDusk : skyDay} basic />
  {/* far mountain ridge */}
  <Cone c="#3a5a6a" p={[-2.9, 1.5, -3.1]} s={[2.2, 3.0, 0.7]} />
  <Cone c="#2e4a5a" p={[3.0, 1.35, -3.1]} s={[2.4, 2.7, 0.7]} />
  <Cone c="#ffffff" p={[-2.9, 2.75, -3.05]} s={[0.55, 0.55, 0.4]} />
  <Cone c="#ffffff" p={[3.0, 2.5, -3.05]} s={[0.5, 0.5, 0.4]} />
</group>);
const Floor: React.FC<{id: string; draw: (g: G, w: number, h: number) => void}> = ({id, draw}) =>
  <Tex id={id} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={draw} />;
const SignPost: React.FC<{text: string; p: V; w?: number; bg?: string; fg?: string}> = ({text, p, w = 1.1, bg = PINE_D, fg = '#ffffff'}) => (<group position={p}>
  <C c={WOOD_D} p={[0, 0.85, 0]} s={[0.045, 1.7, 0.045]} />
  <Sign text={text} p={[0, 1.62, 0.1]} w={w} h={w * 0.36} bg={bg} fg={fg} />
</group>);
const Flag: React.FC<{p: V; f: number; c?: string}> = ({p, f, c = RED}) => (<group position={p}>
  <C c={WOOD_D} p={[0, 1.1, 0]} s={[0.035, 2.2, 0.035]} />
  <B c={c} p={[0.3, 2.05, 0]} s={[0.62, 0.34, 0.03]} r={[0, Math.sin(f * 0.14) * 0.35, Math.sin(f * 0.11) * 0.08]} />
</group>);
/** THE hero prop: red two-door fridge. door 0=closed 1=open (bottom door swings),
 *  chain = padlocked chain across handles, empty = bare shelves inside. */
const Fridge: React.FC<{p: V; r?: V; s?: number; door?: number; chain?: boolean; empty?: boolean; label?: string}> =
({p, r, s = 1, door = 0, chain, empty, label}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <B c={RED} p={[0, 0, 0]} s={[0.8, 1.58, 0.62]} />
  <B c={RED_D} p={[0, 0.82, 0]} s={[0.84, 0.07, 0.66]} />
  <B c={RED_D} p={[0, -0.82, 0]} s={[0.84, 0.07, 0.66]} />
  {/* freezer door (top, always closed) */}
  <B c="#e8382a" p={[0, 0.5, 0.33]} s={[0.7, 0.52, 0.05]} />
  <C c="#9aa2ae" p={[0.28, 0.42, 0.39]} s={[0.02, 0.34, 0.02]} />
  {/* interior (visible when door opens) */}
  {empty && <group>
    <B c="#f4f8f8" p={[0, -0.3, 0.3]} s={[0.66, 0.92, 0.04]} />
    {[-0.05, -0.32, -0.58].map((y, i) => <B key={i} c="#b8c8d0" p={[0, y, 0.34]} s={[0.6, 0.035, 0.05]} />)}
    <Glow c="#fff8c8" p={[0.22, 0.08, 0.36]} s={0.05} />
  </group>}
  {/* main door on hinge */}
  <group position={[-0.35, -0.3, 0.33]} rotation={[0, -door * 1.85, 0]}>
    <B c="#e8382a" p={[0.35, 0, 0]} s={[0.7, 0.95, 0.05]} />
    <C c="#9aa2ae" p={[0.62, 0.28, 0.06]} s={[0.02, 0.44, 0.02]} />
    {label && <Sign text={label} p={[0.35, -0.22, 0.04]} w={0.44} h={0.2} bg={CREAM} fg={RED_D} />}
  </group>
  {chain && <group>
    {[0.62, 0.3, -0.02, -0.34].map((y, i) => <Tor key={i} c="#8a8f9a" p={[0.3 - i * 0.02, y, 0.42]} s={0.052} r={[0.3, 0, i * 0.7]} />)}
    <B c="#3a3e46" p={[0.24, -0.52, 0.44]} s={[0.16, 0.19, 0.07]} />
    <Tor c="#d8b040" p={[0.24, -0.36, 0.44]} s={0.07} />
    <Glow c="#ffe98a" p={[0.24, -0.52, 0.5]} s={0.035} />
  </group>}
  {/* carry straps across the body */}
  <B c="#5a4028" p={[0, 0.28, 0.35]} s={[0.86, 0.06, 0.03]} r={[0, 0, 0.5]} />
  <B c="#5a4028" p={[0, -0.28, 0.35]} s={[0.86, 0.06, 0.03]} r={[0, 0, -0.5]} />
</group>);
/** fridge on the porter's back + red scarf, tracking his path cx (side view, dir +1) */
const Carried: React.FC<{cx: number; f: number; lf: number; z?: number; tilt?: number; door?: number; chain?: boolean; bob?: number}> =
({cx, f, lf, z = -0.25, tilt = 0, door = 0, chain, bob = 1}) => {
  const sway = Math.sin(lf * 0.19) * 0.085 + tilt;
  const by = Math.abs(Math.sin(lf * 0.19)) * 0.055 * bob;
  return <group>
    <Fridge p={[cx - 0.5, 0.99 + by, z - 0.14]} r={[0, 0.16, sway]} s={0.9} door={door} chain={chain} />
    {/* straps from fridge to his chest */}
    <B c="#5a4028" p={[cx - 0.2, 1.02 + by * 0.5, z + 0.22]} s={[0.62, 0.07, 0.04]} r={[0, 0, -0.42]} />
    <B c="#5a4028" p={[cx - 0.2, 0.7 + by * 0.5, z + 0.22]} s={[0.62, 0.07, 0.04]} r={[0, 0, 0.42]} />
    {/* red scarf fluttering */}
    <B c={RED} p={[cx - 0.34, 0.84 + Math.sin(f * 0.22) * 0.05, z + 0.1]} s={[0.52, 0.13, 0.03]} r={[0, 0, 0.3 + Math.sin(f * 0.18) * 0.22]} />
  </group>;
};
/** monkey: brown body, tan face, long tail, animated arms; hop = bounce phase */
const Monkey: React.FC<{p: V; f: number; s?: number; flip?: boolean; reach?: number}> = ({p, f, s = 1, flip, reach = 0}) => {
  const hop = Math.abs(Math.sin(f * 0.21 + p[0] * 3)) * 0.14;
  const arm = Math.sin(f * 0.3 + p[0] * 5) * 0.7;
  return <group position={[p[0], p[1] + hop, p[2]]} scale={[(flip ? -1 : 1) * s, s, s]}>
    <S c="#7a5230" p={[0, 0.34, 0]} s={[0.26, 0.32, 0.24]} />
    <S c="#e8c8a0" p={[0.05, 0.3, 0.16]} s={[0.17, 0.22, 0.1]} />
    <S c="#7a5230" p={[0.08, 0.74, 0]} s={[0.24, 0.24, 0.22]} />
    <S c="#f0d0a8" p={[0.16, 0.7, 0.13]} s={[0.16, 0.15, 0.1]} />
    <S c="#7a5230" p={[-0.14, 0.82, 0.1]} s={[0.09, 0.09, 0.05]} />
    <S c="#7a5230" p={[0.28, 0.84, 0.08]} s={[0.09, 0.09, 0.05]} />
    <Glow c="#2a1a10" p={[0.22, 0.76, 0.24]} s={0.032} /><Glow c="#2a1a10" p={[0.08, 0.76, 0.25]} s={0.032} />
    <C c="#7a5230" p={[0.34, 0.52, 0.1]} s={[0.055, 0.52, 0.055]} r={[0, 0, -0.9 - reach * 0.9 + arm * (1 - reach)]} />
    <C c="#7a5230" p={[-0.3, 0.5, 0.05]} s={[0.055, 0.5, 0.055]} r={[0, 0, 0.8 - arm * 0.7]} />
    <C c="#6a4526" p={[0.16, 0.08, 0.08]} s={[0.06, 0.3, 0.06]} r={[0, 0, -0.5 + arm * 0.4]} />
    <C c="#6a4526" p={[-0.16, 0.08, 0.02]} s={[0.06, 0.3, 0.06]} r={[0, 0, 0.5 - arm * 0.4]} />
    <Tor c="#7a5230" p={[-0.34, 0.42, -0.05]} s={0.3} r={[0, 0.5, 1.9 + Math.sin(f * 0.16) * 0.25]} />
  </group>;
};
const Banana: React.FC<{p: V; r?: number}> = ({p, r = 0.6}) => (<group position={p} rotation={[0, 0, r]}>
  <Tor c="#ffd23e" p={[0, 0, 0]} s={0.16} r={[0, 0, 2.4]} />
  <C c="#5a7a2a" p={[0.1, 0.14, 0]} s={[0.025, 0.12, 0.025]} r={[0, 0, -0.5]} />
</group>);
const Tent: React.FC<{p: V; c?: string; s?: number}> = ({p, c = '#e87a2a', s = 1}) => (<group position={p} scale={[s, s, s]}>
  <Cone c={c} p={[0, 0.75, 0]} s={[1.0, 1.5, 1.0]} r={[0, Math.PI / 4, 0]} />
  <B c="#3a2a1a" p={[0, 0.42, 0.62]} s={[0.5, 0.84, 0.06]} />
  <C c={WOOD_D} p={[0, 1.62, 0]} s={[0.03, 0.3, 0.03]} />
</group>);
const Sack: React.FC<{p: V; c?: string; s?: number}> = ({p, c = '#e8dcc0', s = 1}) => (<group position={p} scale={[s, s, s]}>
  <S c={c} p={[0, 0.32, 0]} s={[0.36, 0.38, 0.32]} />
  <C c="#a8906a" p={[0, 0.68, 0]} s={[0.15, 0.16, 0.15]} />
</group>);
const GasTank: React.FC<{p: V}> = ({p}) => (<group position={p}>
  <C c="#2a9a8c" p={[0, 0.34, 0]} s={[0.24, 0.68, 0.24]} />
  <C c="#1a6a5e" p={[0, 0.74, 0]} s={[0.1, 0.14, 0.1]} />
  <Tor c="#d8b040" p={[0, 0.86, 0]} s={0.08} />
</group>);
const LampHang: React.FC<{p: V; f: number; c?: string}> = ({p, f, c = PINE_D}) => (<group position={p}>
  <C c="#2e3138" p={[0, 0.42, 0]} s={[0.025, 0.85, 0.025]} />
  <Cone c={c} p={[0, 0, 0]} s={[0.36, 0.28, 0.36]} />
  <Glow c="#ffd98a" p={[0, -0.14, 0.03]} s={0.13 + 0.012 * Math.sin(f * 0.2)} />
</group>);
/** summit warung facade: wood wall, tin roof, awning, door, window, menu board */
const WarungFront: React.FC<{sign: string; f: number; doorOpen?: boolean}> = ({sign, f, doorOpen}) => (<group>
  <Tex id="wall-warung-luar" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#a8703a', WOOD_D, '#4a3220')} />
  <Floor id="floor-tanah-puncak" draw={dirtPath('#8a9a6a', '#5a6a42')} />
  <B c={STONE_D} p={[0, 3.06, -1.7]} s={[5.6, 0.14, 1.3]} r={[0.18, 0, 0]} />
  {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? CREAM : RED} p={[-1.9 + i * 0.475, 2.62, -1.35]} s={[0.475, 0.05, 0.95]} r={[0.42, 0, 0]} />)}
  <Sign text={sign} p={[0, 2.28, -1.82]} w={1.7} h={0.48} bg={RED_D} />
  <group position={[-1.5, 0, -1.8]}>
    <B c={doorOpen ? '#2a1a10' : WOOD_D} p={[0, 0.95, 0]} s={[1.05, 1.9, 0.08]} />
    {!doorOpen && <Glow c="#ffd23e" p={[0.35, 0.95, 0.08]} s={0.05} />}
  </group>
  <group position={[1.55, 1.4, -1.82]}>
    <B c={WOOD_D} p={[0, 0, -0.03]} s={[1.15, 1.15, 0.08]} />
    <B c="#ffe9a0" p={[0, 0, 0.02]} s={[1.0, 1.0, 0.03]} />
    <B c={WOOD_D} p={[0, 0, 0.05]} s={[0.06, 1.0, 0.04]} />
    <B c={WOOD_D} p={[0, 0, 0.05]} s={[1.0, 0.06, 0.04]} />
  </group>
  {Array.from({length: 11}, (_, i) => <Cone key={i} c={[RED, '#ffd23e', PINE_L, '#2a9ad8'][i % 4]}
    p={[-2.2 + i * 0.44, 3.32 - Math.sin(i / 10 * Math.PI) * 0.26, -1.45]} s={[0.16, 0.3, 0.03]} r={[Math.PI, 0, Math.sin(f * 0.08 + i) * 0.12]} />)}
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t, lf} = shotAt(f);
  switch (name) {
    case 'hookgendong': {
      const cx = trav(-1.15, 0.35, t);
      return <group>
        <Sky kind="dawn" /><Birds f={f} />
        <Floor id="floor-jalur" draw={dirtPath('#6a7a52', '#42502e')} />
        <B c="#9a8a6a" p={[0, 0.04, -0.3]} s={[6.6, 0.08, 1.35]} />
        {Array.from({length: 6}, (_, i) => <B key={i} c={i % 2 ? STONE : '#8a929e'} p={[-2.2 + i * 0.9, 0.07, -0.45]} s={[0.78, 0.09, 0.95]} r={[0, R(i) * 0.14 - 0.07, 0]} />)}
        <Pine p={[-2.35, 0, -1.3]} s={1.25} /><Pine p={[2.45, 0, -1.5]} s={1.4} c={PINE_D} /><Pine p={[1.7, 0, -2.2]} s={1.0} />
        <SignPost text="JALUR|PENDAKIAN" p={[0.68, 0, -1.35]} w={0.78} />
        <Rock p={[-1.9, 0, -0.7]} s={0.9} />
        <Carried cx={cx} f={f} lf={lf} chain />
        <Leaves f={f} n={7} />
        <FgRocks />
      </group>; }
    case 'barangringan': {
      const cx = trav(-1.3, -0.1, t), mx = trav(0.05, 0.78, t);
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <Floor id="floor-basecamp" draw={dirtPath('#a89878', '#7a6a4a')} />
        <Tent p={[-2.1, 0, -1.7]} s={1.05} /><Tent p={[2.25, 0, -1.8]} c="#2a9ad8" s={0.95} />
        <group position={[0.1, 0, -2.0]}>
          <B c="#f0e0c0" p={[0, 0.8, 0]} s={[1.7, 1.6, 0.5]} />
          <B c={RED_D} p={[0, 1.78, 0]} s={[2.0, 0.16, 0.85]} r={[0, 0, 0.1]} />
          <B c={WOOD_D} p={[-0.35, 0.6, 0.28]} s={[0.5, 1.2, 0.05]} />
          <B c="#bff0fa" p={[0.42, 1.05, 0.28]} s={[0.5, 0.55, 0.05]} />
        </group>
        <Sign text="BASECAMP" p={[-0.1, 2.32, -1.85]} w={1.15} h={0.4} bg={PINE_D} />
        <SignPost text="WARUNG PUNCAK ↑" p={[0.46, 0, -1.3]} w={0.9} bg={RED_D} />
        {/* light loads: rice sacks + gas tanks he is NOT carrying */}
        <Sack p={[-1.85, 0, -0.55]} /><Sack p={[-1.35, 0, -0.75]} c="#d8e8c8" s={0.9} /><Sack p={[-1.62, 0.52, -0.65]} s={0.85} />
        <GasTank p={[1.95, 0, -0.6]} /><GasTank p={[2.35, 0, -0.85]} />
        {/* light porter strolling with one small sack */}
        <Sack p={[mx - 0.42, 0.78 + Math.abs(Math.sin(lf * 0.2)) * 0.05, -1.05]} s={0.8} />
        <Carried cx={cx} f={f} lf={lf} z={-0.15} chain />
        <Flag p={[-2.6, 0, -1.2]} f={f} />
        <Leaves f={f} n={5} />
        <FgRocks />
      </group>; }
    case 'ikatbasecamp': {
      const lift = Math.max(0, Math.min(1, (t - 0.45) / 0.35));
      return <group>
        <Sky kind="day" />
        <Floor id="floor-basecamp" draw={dirtPath('#a89878', '#7a6a4a')} />
        <Tent p={[2.2, 0, -1.75]} c="#2a9ad8" s={1.1} /><Tent p={[-2.35, 0, -1.85]} s={0.95} />
        <Pine p={[-1.7, 0, -2.2]} s={1.2} /><Pine p={[1.55, 0, -2.3]} s={1.05} c={PINE_D} />
        {/* cargo list board = document insert 1 */}
        <group position={[-0.62, 0, -1.25]} rotation={[0, 0.12, 0]}>
          <B c={WOOD_D} p={[0, 1.05, -0.04]} s={[1.15, 1.5, 0.07]} />
          <Sign text="DAFTAR MUATAN|BERAS ✓ GAS ✓|KULKAS ?!" p={[0, 1.12, 0.02]} w={1.02} h={1.25} bg={CREAM} fg="#3a2a1a" />
          <C c={WOOD_D} p={[-0.45, 0.3, 0]} s={[0.04, 0.7, 0.04]} /><C c={WOOD_D} p={[0.45, 0.3, 0]} s={[0.04, 0.7, 0.04]} />
        </group>
        <Sack p={[1.75, 0, -0.7]} /><GasTank p={[2.2, 0, -0.55]} />
        {/* fridge being hauled upright by the strap */}
        <Fridge p={[0.3, 0.84 + lift * 0.3, -0.42]} r={[0, 0.14, -0.22 + lift * 0.16]} chain label="KULKAS" />
        <B c="#5a4028" p={[-0.12, 0.92 + lift * 0.18, -0.05]} s={[0.95, 0.07, 0.04]} r={[0, 0, 0.38 - lift * 0.15]} />
        <B c="#5a4028" p={[-0.12, 0.72 + lift * 0.14, -0.05]} s={[0.95, 0.07, 0.04]} r={[0, 0, -0.3 + lift * 0.1]} />
        <Leaves f={f} n={5} />
        <FgRocks />
      </group>; }
    case 'naikfajar': {
      const cx = trav(-1.2, 0.25, t);
      return <group>
        <Sky kind="dawn" /><Birds f={f} />
        <Floor id="floor-jalur" draw={dirtPath('#6a7a52', '#42502e')} />
        {/* ascending stone steps */}
        {Array.from({length: 7}, (_, i) => <B key={i} c={i % 2 ? STONE : '#8a929e'} p={[-2.4 + i * 0.82, 0.04 + i * 0.025, -0.78]} s={[0.8, 0.09 + i * 0.05, 0.85]} />)}
        <Pine p={[-2.4, 0, -1.5]} s={1.3} /><Pine p={[2.5, 0, -1.6]} s={1.15} c={PINE_D} />
        <SignPost text="POS 1" p={[0.42, 0.25, -1.3]} w={0.72} />
        <Rock p={[2.0, 0, -0.75]} s={0.85} />
        <Carried cx={cx} f={f} lf={lf} chain bob={1.3} />
        <Leaves f={f} n={6} />
        <FgRocks />
      </group>; }
    case 'hutanpinus': {
      const cx = trav(-1.25, 0.2, t);
      const hit = Math.sin(Math.max(0, Math.min(1, (t - 0.35) / 0.3)) * Math.PI);
      return <group>
        <Sky kind="day" />
        <Floor id="floor-hutan" draw={dirtPath('#4a6a3e', '#2e4a26')} />
        {[-2.6, -1.7, -0.75, 0.35, 1.35, 2.35].map((x, i) => <Pine key={i} p={[x, 0, -1.9 - (i % 2) * 0.55]} s={1.25 + (i % 3) * 0.22} c={i % 2 ? PINE_D : PINE} />)}
        {/* low branch he ducks under; fridge smashes it, leaves burst */}
        <group position={[0.1, 2.02, -0.55]} rotation={[0, 0, -0.06 + hit * 0.1 * Math.sin(lf * 0.5)]}>
          <C c="#5a3a20" p={[0, 0, 0]} s={[0.07, 4.6, 0.07]} r={[0, 0, Math.PI / 2]} />
          {[-1.7, -0.9, -0.1, 0.7, 1.5].map((x, i) => <S key={i} c={i % 2 ? PINE_L : PINE} p={[x, 0.16, 0.05]} s={[0.42, 0.3, 0.34]} />)}
        </group>
        <Rock p={[-2.0, 0, -0.65]} s={0.8} /><Rock p={[2.1, 0, -0.8]} s={0.95} c={STONE_D} />
        <Carried cx={cx} f={f} lf={lf} z={-0.2} chain tilt={hit * 0.1} />
        <Leaves f={f} n={hit > 0.3 ? 14 : 7} />
        <FgRocks />
      </group>; }
    case 'miringkulkas': {
      const tilt = Math.sin(lf * 0.16) * 0.17;
      return <group>
        <Tex id="wall-batu" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#6a7a72', PINE_D, '#3e4a44')} />
        <Floor id="floor-hutan" draw={dirtPath('#4a6a3e', '#2e4a26')} />
        <Pine p={[-1.9, 0, -1.2]} s={1.2} /><Pine p={[1.95, 0, -1.3]} s={1.3} c={PINE_D} />
        <Rock p={[-1.25, 0, -0.55]} s={1.05} /><Rock p={[1.3, 0, -0.6]} s={1.15} c={STONE_D} />
        {/* ECU hero: fridge tilting hard left-right, straps taut */}
        <Fridge p={[0, 1.08 + Math.abs(Math.sin(lf * 0.16)) * 0.07, -0.45]} r={[0, 0.12, tilt]} s={1.18} chain label="KULKAS" />
        <B c="#5a4028" p={[0.62, 1.32, -0.05]} s={[0.85, 0.08, 0.04]} r={[0, 0, -0.45 + tilt]} />
        <B c="#5a4028" p={[0.62, 0.88, -0.05]} s={[0.85, 0.08, 0.04]} r={[0, 0, 0.45 + tilt]} />
        <Banana p={[-0.52, 1.72 + Math.sin(lf * 0.16) * 0.06, -0.05]} r={0.9 + tilt} />
        <Leaves f={f} n={10} />
        <FgRocks />
      </group>; }
    case 'jembatan': {
      const cx = trav(-1.25, 0.3, t);
      const sway = Math.sin(lf * 0.13) * 0.045;
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <Tex id="sungai" p={[0, -0.62, 1.2]} s={[11, 7]} r={[-Math.PI / 2, 0, 0]} draw={riverTex} />
        <Rock p={[-2.7, -0.3, -0.9]} s={1.7} /><Rock p={[2.8, -0.35, -0.9]} s={1.8} c={STONE_D} />
        <Pine p={[-2.5, 0.4, -1.9]} s={1.2} /><Pine p={[2.55, 0.4, -2.0]} s={1.3} c={PINE_D} />
        <group rotation={[0, 0, sway]}>
          {Array.from({length: 11}, (_, i) => <B key={i} c={i % 2 ? WOOD : '#8a5a2e'} p={[-2.5 + i * 0.5, -0.05, -0.35]} s={[0.46, 0.09, 1.15]} r={[0, 0, Math.sin(lf * 0.13 + i * 0.5) * 0.03]} />)}
          <C c="#a8906a" p={[0, 1.02, 0.18]} s={[0.035, 5.6, 0.035]} r={[0, 0, Math.PI / 2]} />
          <C c="#a8906a" p={[0, 1.02, -0.88]} s={[0.035, 5.6, 0.035]} r={[0, 0, Math.PI / 2]} />
          <C c="#8a7a58" p={[0, 0.55, 0.18]} s={[0.025, 5.6, 0.025]} r={[0, 0, Math.PI / 2]} />
          {Array.from({length: 9}, (_, i) => <C key={i} c="#a8906a" p={[-2.4 + i * 0.6, 0.5, 0.18]} s={[0.02, 1.05, 0.02]} />)}
        </group>
        {[-2.65, 2.65].map((x, i) => <group key={i} position={[x, 0, -0.35]}>
          <C c={WOOD_D} p={[0, 0.85, 0.5]} s={[0.07, 1.9, 0.07]} /><C c={WOOD_D} p={[0, 0.85, -0.55]} s={[0.07, 1.9, 0.07]} />
        </group>)}
        <SignPost text="JEMBATAN|GANTUNG" p={[0.72, 0.1, -1.25]} w={0.85} />
        <Carried cx={cx} f={f} lf={lf} chain tilt={sway * 1.6} bob={1.4} />
        <Steam p={[-1.6 + Math.sin(f * 0.02) * 0.5, -0.45, 0.7]} f={f} big={1.4} />
        <FgRocks />
      </group>; }
    case 'taligoyang': {
      const cx = trav(-0.7, 0.15, t);
      const sway = Math.sin(lf * 0.15) * 0.06;
      return <group>
        <Sky kind="day" />
        <Tex id="sungai" p={[0, -0.7, 1.2]} s={[11, 7]} r={[-Math.PI / 2, 0, 0]} draw={riverTex} />
        <Rock p={[2.6, -0.3, -1.1]} s={1.6} c={STONE_D} />
        <Pine p={[-2.45, 0.3, -1.9]} s={1.25} />
        <group rotation={[0, 0, sway]}>
          {Array.from({length: 11}, (_, i) => <B key={i} c={i % 2 ? WOOD : '#8a5a2e'} p={[-2.5 + i * 0.5, -0.05, -0.3]} s={[0.46, 0.09, 1.2]} />)}
          {/* big foreground rope he grips */}
          <C c="#a8906a" p={[0, 0.72, 0.32]} s={[0.045, 5.8, 0.045]} r={[0, 0, Math.PI / 2]} />
          <C c="#a8906a" p={[0, 1.06, -0.85]} s={[0.035, 5.8, 0.035]} r={[0, 0, Math.PI / 2]} />
          {Array.from({length: 9}, (_, i) => <C key={i} c="#a8906a" p={[-2.4 + i * 0.6, 0.44, 0.32]} s={[0.025, 0.92, 0.025]} />)}
        </group>
        <Carried cx={cx} f={f} lf={lf} z={-0.2} chain tilt={sway * 1.8} bob={1.5} />
        <Steam p={[1.4, -0.5, 0.8]} f={f} big={1.3} />
        <FgRocks />
      </group>; }
    case 'hujantebing': {
      const cx = trav(-1.1, 0.2, t);
      return <group>
        <Sky kind="rain" />
        <Floor id="floor-batu-basah" draw={dirtPath('#5a646e', '#3e464e')} />
        {/* cliff wall */}
        {Array.from({length: 8}, (_, i) => <B key={i} c={i % 2 ? STONE : STONE_D} p={[-2.8 + i * 0.82, 1.5 + (i % 3) * 0.35, -1.85]} s={[0.9, 3.4, 0.7]} r={[0, 0, (R(i) - 0.5) * 0.16]} />)}
        <B c="#9aa2ae" p={[0.4, 3.15, -1.7]} s={[5.8, 0.5, 0.8]} r={[0, 0, 0.05]} />
        <SignPost text="TEBING" p={[0.45, 0, -1.15]} w={0.78} bg={STONE_D} />
        <Rock p={[-2.0, 0, -0.7]} s={1.0} /><Rock p={[2.15, 0, -0.75]} s={0.9} c={STONE_D} />
        {/* safety rope along the cliff */}
        <C c="#d8b040" p={[0, 1.25, -0.95]} s={[0.028, 5.6, 0.028]} r={[0, 0, Math.PI / 2 - 0.06]} />
        <Carried cx={cx} f={f} lf={lf} chain bob={1.25} />
        {/* rain streaks */}
        {Array.from({length: 42}, (_, i) => { const u = (f * 0.045 + R(i + 9)) % 1;
          return <B key={i} c="#cfe8f8" p={[-2.6 + R(i + 3) * 5.2, 3.3 - u * 3.3, -0.9 + R(i + 5) * 1.6]} s={[0.016, 0.3, 0.016]} r={[0, 0, 0.16]} />; })}
        <FgRocks />
      </group>; }
    case 'terpeleset': {
      const rec = Math.max(0, Math.min(1, (t - 0.35) / 0.45));
      return <group>
        <Sky kind="rain" />
        <Floor id="floor-batu-basah" draw={dirtPath('#5a646e', '#3e464e')} />
        {Array.from({length: 8}, (_, i) => <B key={i} c={i % 2 ? STONE_D : STONE} p={[-2.8 + i * 0.82, 1.6 + (i % 2) * 0.4, -1.9]} s={[0.92, 3.6, 0.7]} r={[0, 0, (R(i + 4) - 0.5) * 0.18]} />)}
        <C c="#d8b040" p={[0, 1.3, -0.95]} s={[0.028, 5.6, 0.028]} r={[0, 0, Math.PI / 2 + 0.05]} />
        <Rock p={[1.55, 0, -0.65]} s={1.1} /><Rock p={[-1.95, 0, -0.7]} s={0.9} c={STONE_D} />
        {/* fridge nearly falls, shoulder catches it, pushed upright */}
        <Carried cx={-0.3} f={f} lf={lf} z={-0.2} chain tilt={-0.3 * (1 - rec) + Math.sin(lf * 0.3) * 0.03 * rec} bob={0.4} />
        {/* loose gravel tumbling */}
        {Array.from({length: 10}, (_, i) => { const u = (f * 0.02 + i / 10) % 1;
          return <S key={i} c="#9aa2ae" p={[0.7 + u * 1.3, 0.65 - u * 0.6, -0.15 + R(i) * 0.4]} s={[0.055, 0.05, 0.05]} />; })}
        {Array.from({length: 36}, (_, i) => { const u = (f * 0.045 + R(i + 9)) % 1;
          return <B key={'r' + i} c="#cfe8f8" p={[-2.6 + R(i + 3) * 5.2, 3.3 - u * 3.3, -0.9 + R(i + 5) * 1.6]} s={[0.016, 0.3, 0.016]} r={[0, 0, 0.16]} />; })}
        <FgRocks />
      </group>; }
    case 'monyetkejar': {
      const cx = trav(-1.35, 0.45, t);
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <Floor id="floor-jalur" draw={dirtPath('#7a8a5a', '#4e5e36')} />
        <B c="#a89878" p={[0, 0.04, -0.3]} s={[6.6, 0.08, 1.3]} />
        <Pine p={[-2.45, 0, -1.5]} s={1.3} /><Pine p={[2.5, 0, -1.6]} s={1.2} c={PINE_D} /><Pine p={[0.4, 0, -2.4]} s={1.05} />
        <SignPost text="POS 2 →" p={[0.62, 0, -1.25]} w={0.8} />
        <Carried cx={cx} f={f} lf={lf} z={-0.2} chain bob={1.7} />
        <Banana p={[cx - 0.95, 1.78 + Math.abs(Math.sin(lf * 0.24)) * 0.08, 0.02]} r={1.0} />
        <Monkey p={[cx - 1.32, 0, 0.18]} f={f} s={0.95} reach={0.7} />
        <Monkey p={[cx - 1.85, 0, -0.45]} f={f + 9} s={0.8} reach={0.5} />
        <Monkey p={[cx - 1.05, 0, -0.85]} f={f + 17} s={0.7} reach={0.6} />
        <Leaves f={f} n={9} />
        <FgRocks />
      </group>; }
    case 'pospisang': {
      const grab = Math.max(0, Math.min(1, (t - 0.3) / 0.35));
      return <group>
        <Sky kind="day" />
        <Floor id="floor-pos" draw={dirtPath('#8a9a6a', '#5a6a42')} />
        {/* post hut */}
        <group position={[1.75, 0, -1.85]}>
          <B c="#c8a878" p={[0, 0.85, 0]} s={[1.6, 1.7, 0.5]} />
          <B c={PINE_D} p={[0, 1.85, 0]} s={[1.95, 0.15, 0.9]} r={[0, 0, -0.09]} />
          <B c={WOOD_D} p={[-0.3, 0.62, 0.28]} s={[0.55, 1.24, 0.05]} />
          <B c="#bff0fa" p={[0.42, 1.1, 0.28]} s={[0.5, 0.55, 0.05]} />
        </group>
        <Pine p={[-2.4, 0, -1.5]} s={1.25} />
        {/* altitude board = document insert 2 */}
        <group position={[0.42, 0, -1.2]}>
          <C c={WOOD_D} p={[0, 0.8, 0]} s={[0.05, 1.6, 0.05]} />
          <Sign text="POS 2|2.500 MDPL" p={[0, 1.72, 0.04]} w={1.15} h={0.72} bg={PINE_D} />
        </group>
        <Flag p={[2.55, 0, -1.15]} f={f} c="#ffd23e" />
        <Carried cx={-0.45} f={f} lf={lf} z={-0.2} chain tilt={grab * 0.08} bob={0.6} />
        {/* monkey on top of the fridge stealing the banana */}
        <Monkey p={[-1.18 + grab * 0.25, 1.42, -0.15]} f={f} s={0.72} reach={1} />
        <Banana p={[-0.78 + grab * 0.42, 1.92 + grab * 0.12, 0.02]} r={0.7 + grab * 0.8} />
        <Monkey p={[0.75, 0, -0.75]} f={f + 6} s={0.75} flip reach={0.4} />
        <Leaves f={f} n={6} />
        <FgRocks />
      </group>; }
    case 'nahkosong': {
      const open = Math.max(0, Math.min(1, (t - 0.25) / 0.4));
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <WarungFront sign="WARUNG PUNCAK" f={f} />
        <Pine p={[-2.55, 0, -1.2]} s={1.1} />
        {/* Nah: door swings open — completely empty shelves */}
        <Fridge p={[0.12, 0.86, -0.45]} r={[0, 0.1, 0]} door={open} empty label="KOSONG!" />
        <Steam p={[1.55, 1.9, -1.5]} f={f} big={0.8} />
        <Rock p={[-2.0, 0, -0.6]} s={0.75} />
        <Leaves f={f} n={5} />
        <FgRocks />
      </group>; }
    case 'lemarimonyet': {
      const pull = Math.sin(Math.min(1, t * 1.15) * Math.PI);
      return <group>
        <Sky kind="day" />
        <WarungFront sign="WARUNG PUNCAK" f={f} />
        <Fridge p={[0.38, 0.86, -0.45]} r={[0, 0.08, pull * 0.035]} chain label="KULKAS" />
        {/* monkey hauling the handle with its whole body, door won't budge */}
        <group position={[1.02 + pull * 0.22, 0.32 + pull * 0.1, -0.1]} rotation={[0, 0, -pull * 0.5]}>
          <Monkey p={[0, 0, 0]} f={f} s={0.95} flip reach={1} />
        </group>
        <Monkey p={[1.75, 0, -0.85]} f={f + 11} s={0.7} flip />
        <Rock p={[-2.05, 0, -0.65]} s={0.8} c={STONE_D} />
        <Leaves f={f} n={6} />
        <FgRocks />
      </group>; }
    case 'curimakanan': {
      const cx = trav(-1.2, 0.5, t);
      return <group>
        <Tex id="wall-warung-dalam" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#8a5f36', WOOD_D, '#4a3220')} />
        <Floor id="floor-plank-warung" draw={planks('#a8703a', '#8a5a2e')} />
        {/* menu board = document insert 3 */}
        <Sign text="MENU|NASI + KOPI" p={[-1.15, 2.3, -1.85]} w={1.15} h={0.72} bg={WOOD_D} fg="#ffe9a0" />
        <group position={[1.85, 0, -1.55]}>
          {[0.7, 1.35, 2.0].map((y, i) => <B key={i} c={WOOD} p={[0, y, 0]} s={[1.4, 0.07, 0.5]} />)}
          {Array.from({length: 9}, (_, i) => <C key={i} c={[RED, '#ffd23e', PINE_L, '#2a9ad8'][i % 4]}
            p={[-0.45 + (i % 3) * 0.45, 0.92 + Math.floor(i / 3) * 0.65, 0.05]} s={[0.13, 0.36, 0.13]} />)}
        </group>
        {/* long table, plates knocked over */}
        <group position={[-0.3, 0, -1.0]}>
          <B c={WOOD} p={[0, 0.62, 0]} s={[2.7, 0.08, 0.75]} />
          {[[-1.2, -0.28], [1.2, -0.28], [-1.2, 0.28], [1.2, 0.28]].map(([x, z], i) => <B key={i} c={WOOD_D} p={[x, 0.3, z]} s={[0.08, 0.6, 0.08]} />)}
          {[-0.9, -0.15, 0.6].map((x, i) => <group key={i} position={[x, 0.66, 0.05]}>
            <C c={CREAM} p={[0, 0.04, 0]} s={[0.19, 0.05, 0.19]} r={[i === 1 ? 0.7 : 0, 0, i === 1 ? 0.5 : 0]} />
            <S c="#e8a02a" p={[0, 0.1, 0]} s={[0.13, 0.07, 0.13]} />
          </group>)}
        </group>
        <LampHang p={[-0.9, 3.05, -0.7]} f={f} /><LampHang p={[1.0, 3.05, -0.7]} f={f + 9} c={RED_D} />
        {/* monkey fleeing with the bread, mother chasing */}
        <Monkey p={[cx + 1.05, 0.15, -0.3]} f={f} s={0.9} reach={0.8} />
        <B c="#e8a860" p={[cx + 1.42, 0.95 + Math.abs(Math.sin(f * 0.21)) * 0.14, -0.05]} s={[0.42, 0.18, 0.2]} r={[0, 0, 0.4]} />
        <Steam p={[-0.45, 0.85, -0.9]} f={f} big={0.7} />
        <FgRocks />
      </group>; }
    case 'kotakterkunci': {
      const tug = Math.sin(lf * 0.22) * 0.5 + 0.5;
      return <group>
        <Tex id="wall-warung-dalam" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#8a5f36', WOOD_D, '#4a3220')} />
        <Floor id="floor-plank-warung" draw={planks('#a8703a', '#8a5a2e')} />
        {/* ECU hero: chained padlocked fridge door */}
        <Fridge p={[0, 1.12, -0.5]} r={[0, 0.06, Math.sin(lf * 0.22) * 0.02]} s={1.22} chain label="TERKUNCI!" />
        {/* monkey arm tugging the chain, failing */}
        <group position={[0.82 + tug * 0.14, 0.75, -0.05]} rotation={[0, 0, -0.3 - tug * 0.25]}>
          <Monkey p={[0, 0, 0]} f={f} s={0.9} flip reach={1} />
        </group>
        <LampHang p={[0, 3.05, -0.6]} f={f} />
        <Sack p={[-1.7, 0, -0.7]} s={0.95} />
        <FgRocks />
      </group>; }
    case 'dorongtanjakan': {
      const cx = trav(-1.25, 0.25, t);
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <Floor id="floor-tanjakan" draw={dirtPath('#7a828e', '#565e6a')} />
        {/* steep rocky slope rising to the right */}
        {Array.from({length: 7}, (_, i) => <B key={i} c={i % 2 ? STONE : '#8a929e'} p={[-2.4 + i * 0.82, 0.03 + i * 0.06, -0.95]} s={[0.84, 0.1 + i * 0.12, 0.9]} />)}
        <Pine p={[-2.5, 0, -1.6]} s={1.15} /><Pine p={[2.55, 0.5, -1.7]} s={0.95} c={PINE_D} />
        <SignPost text="PUNCAK 100 M" p={[0.55, 0.55, -1.25]} w={1.0} bg={RED_D} />
        <C c="#d8b040" p={[0.6, 1.55, -1.0]} s={[0.028, 4.6, 0.028]} r={[0, 0, Math.PI / 2 - 0.24]} />
        {/* fridge pushed uphill in front of him, whole body leaning in */}
        <Fridge p={[cx + 0.82, 1.0 + t * 0.22, -0.38]} r={[0, 0.14, -0.16 + Math.sin(lf * 0.2) * 0.045]} chain />
        <B c="#5a4028" p={[cx + 0.38, 1.15 + t * 0.15, -0.02]} s={[0.7, 0.07, 0.04]} r={[0, 0, 0.3]} />
        <B c={RED} p={[cx - 0.34, 0.84 + Math.sin(f * 0.22) * 0.05, -0.08]} s={[0.5, 0.13, 0.03]} r={[0, 0, 0.35 + Math.sin(f * 0.18) * 0.22]} />
        {/* pebbles rolling down */}
        {Array.from({length: 8}, (_, i) => { const u = (f * 0.018 + i / 8) % 1;
          return <S key={i} c="#9aa2ae" p={[1.9 - u * 2.6, 0.75 - u * 0.65, 0.15 + R(i) * 0.35]} s={[0.05, 0.045, 0.045]} />; })}
        <Leaves f={f} n={5} />
        <FgRocks />
      </group>; }
    case 'angkatmasuk': {
      const lift = Math.sin(Math.min(1, t * 1.2) * Math.PI * 0.62);
      return <group>
        <Sky kind="dusk" />
        <WarungFront sign="WARUNG PUNCAK" f={f} doorOpen />
        <Pine p={[2.55, 0, -1.25]} s={1.05} c={PINE_D} />
        {/* fridge lifted over his shoulder through the door */}
        <Fridge p={[-0.62, 1.32 + lift * 0.42, -0.5]} r={[0, 0.12, -0.14 + lift * 0.1]} chain />
        <Steam p={[1.55, 1.95, -1.5]} f={f} big={0.9} />
        <Rock p={[2.05, 0, -0.6]} s={0.75} />
        <Leaves f={f} n={6} c="#e8a02a" />
        <FgRocks />
      </group>; }
    case 'warungramai': {
      const knock = Math.max(0, Math.sin(lf * 0.32)) * 0.05;
      return <group>
        <Tex id="wall-warung-malam" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#7a5230', WOOD_D, '#3e2a18')} />
        <Floor id="floor-plank-warung" draw={planks('#a8703a', '#8a5a2e')} />
        <Sign text="MENU|NASI + KOPI" p={[0, 2.42, -1.85]} w={1.25} h={0.66} bg={WOOD_D} fg="#ffe9a0" />
        {/* the chained red fridge in the corner, food safe inside */}
        <Fridge p={[-1.85, 0.86, -1.05]} r={[0, 0.22, 0]} s={0.92} chain />
        {/* window with monkey peering + knocking from outside */}
        <group position={[1.85, 1.55, -1.85]}>
          <B c={WOOD_D} p={[0, 0, -0.03]} s={[1.15, 1.25, 0.08]} />
          <B c="#1c2a4a" p={[0, 0, 0.02]} s={[1.0, 1.1, 0.03]} />
          <S c="#7a5230" p={[0.08 + knock, -0.08, 0.06]} s={[0.3, 0.3, 0.1]} />
          <S c="#f0d0a8" p={[0.14 + knock, -0.14, 0.12]} s={[0.2, 0.18, 0.06]} />
          <Glow c="#ffffff" p={[0.2 + knock, -0.05, 0.18]} s={0.035} /><Glow c="#ffffff" p={[0.02 + knock, -0.05, 0.18]} s={0.035} />
          <S c="#7a5230" p={[-0.28, 0.14, 0.06]} s={[0.11, 0.11, 0.05]} />
          <B c={WOOD_D} p={[0, 0, 0.09]} s={[0.06, 1.1, 0.03]} />
          <B c={WOOD_D} p={[0, 0, 0.09]} s={[1.0, 0.06, 0.03]} />
        </group>
        {/* packed tables with steaming food */}
        <group position={[0.05, 0, -0.95]}>
          <B c={WOOD} p={[0, 0.62, 0]} s={[2.5, 0.08, 0.75]} />
          {[[-1.1, -0.28], [1.1, -0.28], [-1.1, 0.28], [1.1, 0.28]].map(([x, z], i) => <B key={i} c={WOOD_D} p={[x, 0.3, z]} s={[0.08, 0.6, 0.08]} />)}
          {[-0.8, -0.05, 0.7].map((x, i) => <group key={i} position={[x, 0.66, 0.05]}>
            <C c={CREAM} p={[0, 0.04, 0]} s={[0.2, 0.05, 0.2]} />
            <S c="#f4ead6" p={[0, 0.1, 0]} s={[0.14, 0.08, 0.14]} />
            <C c={RED} p={[0.3, 0.09, 0.08]} s={[0.09, 0.18, 0.09]} />
            <Steam p={[0, 0.16, 0.03]} f={f + i * 13} big={0.65} />
          </group>)}
        </group>
        <LampHang p={[-0.9, 3.05, -0.7]} f={f} /><LampHang p={[1.0, 3.05, -0.7]} f={f + 9} c={RED_D} />
        <FgRocks />
      </group>; }
    case 'turunrusak': {
      const cx = trav(-1.2, 0.35, t);
      const flap = 0.25 + Math.abs(Math.sin(lf * 0.21)) * 0.85;
      return <group>
        <Sky kind="dusk" /><Birds f={f} />
        <Floor id="floor-jalur" draw={dirtPath('#6a7a52', '#42502e')} />
        {Array.from({length: 7}, (_, i) => <B key={i} c={i % 2 ? STONE : '#8a929e'} p={[-2.4 + i * 0.82, 0.1 - i * 0.012, -0.78]} s={[0.8, 0.22 - i * 0.025, 0.85]} />)}
        <Pine p={[-2.45, 0, -1.5]} s={1.2} /><Pine p={[2.5, 0, -1.6]} s={1.3} c={PINE_D} />
        <SignPost text="TURUN ↓" p={[0.58, 0, -1.25]} w={0.85} bg={STONE_D} />
        <Monkey p={[2.05, 0.55, -1.0]} f={f} s={0.75} flip />
        {/* broken fridge: door flapping open-shut every step */}
        <Carried cx={cx} f={f} lf={lf} chain={false} door={flap} bob={1.2} />
        <Leaves f={f} n={8} c="#e8a02a" />
        <FgRocks />
      </group>; }
    default:
      return <group><Sky kind="day" /><Floor id="floor-jalur" draw={dirtPath('#6a7a52', '#42502e')} /></group>;
  }
};
export const SetAfter: React.FC<P> = () => null;
