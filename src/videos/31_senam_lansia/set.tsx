// Set: one shared stage redressed per shot into 7 physically different places.
// Dominant palette PURPLE-MAGENTA + TEAL morning field; warm hall, green-teal park,
// magenta market, white-teal health centre, purple stage with magenta lights,
// cream-purple grandma house, bright morning end. Dense layered sets, hero sign in
// the centre zone (margin >=8% when first shown, max 2 readable signs/shot),
// foreground mats/bottles filling the bottom, secondary motion every shot (leaves,
// birds, bunting, falling rice, confetti). Kit primitives + canvas only.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '31_senam_lansia/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
const PU = '#7a2ea0', PU_D = '#4a1a6e', MG = '#d81b8c', TE = '#12a5a0', TE_D = '#0b6e6a', CREAM = '#fdf3d8', YE = '#ffc61a';
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 24);
const sph = new THREE.SphereGeometry(1, 20, 14);
const cone = new THREE.ConeGeometry(1, 1, 24);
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

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = PU_D, fg = '#ffffff', r}) => {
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
const skyDay = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1a9ad8'); gr.addColorStop(0.6, '#8fe0e8'); gr.addColorStop(1, '#fff3c8');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.95)';
  for (let i = 0; i < 7; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.4, s = 36 + R(i + 7) * 64;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.34, 0, 0, 7); g.fill(); } }
};
const skyDusk = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#4a1a6e'); gr.addColorStop(0.5, '#d81b8c'); gr.addColorStop(0.85, '#ff9a3a'); gr.addColorStop(1, '#ffc61a');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff3c8'; g.beginPath(); g.arc(w * 0.72, h * 0.8, h * 0.11, 0, 7); g.fill();
  g.fillStyle = 'rgba(74,26,110,.45)';
  for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(R(i + 5) * w, h * (0.1 + R(i + 9) * 0.3), 90 + R(i) * 90, 15, 0, 0, 7); g.fill(); }
};
const wallPaint = (base: string, stripe: string, low: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 86) { g.fillStyle = stripe; g.globalAlpha = 0.28; g.fillRect(x, 0, 34, h * 0.74); g.globalAlpha = 1; }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(60,30,80,${0.04 + R(i) * 0.08})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h * 0.7, 24 + R(i + 9) * 80, 10 + R(i + 3) * 30, 0, 0, 7); g.fill(); }
  g.fillStyle = low; g.fillRect(0, h * 0.74, w, h * 0.26);
};
const floorPaint = (c1: string, c2: string, line: string, n = 9) => (g: G, w: number, h: number) => {
  const rows = Math.round(n * h / w), tw = w / n, th = h / rows;
  for (let y = 0; y < rows; y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? c1 : c2; g.fillRect(x * tw, y * th, tw, th);
    g.fillStyle = `rgba(0,0,0,${R(x * 13 + y * 29) * 0.09})`; g.fillRect(x * tw, y * th, tw, th); }
  g.strokeStyle = line; g.lineWidth = 3;
  for (let x = 0; x <= n; x++) { g.beginPath(); g.moveTo(x * tw, 0); g.lineTo(x * tw, h); g.stroke(); }
  for (let y = 0; y <= rows; y++) { g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
};
const grass = (g: G, w: number, h: number) => {
  g.fillStyle = '#2fae5e'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 500; i++) { g.fillStyle = i % 3 ? 'rgba(18,110,60,.5)' : 'rgba(150,230,140,.5)';
    g.fillRect(R(i + 3) * w, R(i + 7) * h, 5, 16 + R(i) * 20); }
  for (let i = 0; i < 26; i++) { g.fillStyle = [MG, YE, '#ffffff'][i % 3]; g.beginPath();
    g.arc(R(i + 21) * w, R(i + 31) * h, 7, 0, 7); g.fill(); }
};
const dirtPath = (base: string, speck: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { g.fillStyle = speck; g.globalAlpha = 0.12 + R(i) * 0.25;
    g.beginPath(); g.ellipse(R(i + 3) * w, R(i + 7) * h, 8 + R(i) * 42, 5 + R(i + 2) * 16, R(i) * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1;
};
const planks = (c1: string, c2: string) => (g: G, w: number, h: number) => {
  const rows = 7, th = h / rows;
  for (let y = 0; y < rows; y++) { g.fillStyle = y % 2 ? c1 : c2; g.fillRect(0, y * th, w, th);
    g.strokeStyle = 'rgba(60,38,18,.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
};
const docBoard = (title: string, rows: [string, string][], accent: string) => (g: G, w: number, h: number) => {
  g.fillStyle = '#fff8e8'; g.fillRect(0, 0, w, h);
  g.fillStyle = accent; g.fillRect(0, 0, w, h * 0.2);
  g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.font = `bold ${h * 0.1}px Georgia,serif`;
  g.fillText(title, w / 2, h * 0.14, w * 0.9);
  rows.forEach(([a, b], i) => { const y = h * (0.32 + i * 0.16);
    g.fillStyle = i % 2 ? '#f3e2ff' : '#d8f4f2'; g.fillRect(w * 0.07, y - h * 0.055, w * 0.86, h * 0.12);
    g.fillStyle = '#3a1a4e'; g.font = `bold ${h * 0.065}px Georgia,serif`; g.textAlign = 'left';
    g.fillText(a, w * 0.12, y + h * 0.025, w * 0.5);
    g.textAlign = 'right'; g.fillStyle = accent; g.fillText(b, w * 0.88, y + h * 0.025, w * 0.34); });
  g.strokeStyle = '#7a4a22'; g.lineWidth = 18; g.strokeRect(9, 9, w - 18, h - 18);
};
const fotoTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#e8d8b8'; g.fillRect(0, 0, w, h);
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#c8a878'); gr.addColorStop(1, '#8a6a48');
  g.fillStyle = gr; g.fillRect(w * 0.06, h * 0.06, w * 0.88, h * 0.76);
  // young grandma pounding rice, sepia silhouette with alu raised
  g.fillStyle = '#5a3a22'; g.beginPath(); g.arc(w * 0.42, h * 0.3, h * 0.09, 0, 7); g.fill();
  g.beginPath(); g.moveTo(w * 0.34, h * 0.78); g.lineTo(w * 0.4, h * 0.4); g.lineTo(w * 0.5, h * 0.4); g.lineTo(w * 0.56, h * 0.78); g.closePath(); g.fill();
  g.save(); g.translate(w * 0.52, h * 0.34); g.rotate(-0.7); g.fillRect(-h * 0.02, -h * 0.3, h * 0.04, h * 0.34); g.restore();
  g.fillStyle = '#3a2412'; g.fillRect(w * 0.55, h * 0.68, w * 0.3, h * 0.1);
  g.fillStyle = '#f4e2c0'; g.beginPath(); g.ellipse(w * 0.7, h * 0.68, w * 0.13, h * 0.035, 0, 0, 7); g.fill();
  g.textAlign = 'center'; g.fillStyle = '#5a3a22'; g.font = `bold ${h * 0.075}px Georgia,serif`;
  g.fillText('ZAMAN DULU', w / 2, h * 0.93, w * 0.8);
  g.strokeStyle = '#7a4a22'; g.lineWidth = 22; g.strokeRect(11, 11, w - 22, h - 22);
};
// ---------- shared props ----------
const Birds: React.FC<{f: number}> = ({f}) => (<group>
  {[-1.8, -0.5, 1.1].map((x, i) => <group key={i} position={[x + Math.sin(f * 0.03 + i * 2) * 0.22, 3.55 + i * 0.22, -2.7]}>
    <B c="#3a1a4e" p={[-0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, 0.45 + Math.sin(f * 0.35 + i) * 0.2]} />
    <B c="#3a1a4e" p={[0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, -0.45 - Math.sin(f * 0.35 + i) * 0.2]} />
  </group>)}
</group>);
const Leaves: React.FC<{f: number; n?: number}> = ({f, n = 7}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.006 + i / n) % 1;
    return <S key={i} c={[MG, YE, TE][i % 3]} p={[-2 + ((i * 0.61 + f * 0.008) % 4), 2.6 - u * 2.3, -0.6 + (i % 3) * 0.5]} s={[0.055, 0.03, 0.02]} r={[0, 0, f * 0.08 + i]} />; })}
</group>);
const Bunting: React.FC<{f: number; y?: number; z?: number}> = ({f, y = 3.05, z = -1.5}) => (<group>
  {Array.from({length: 11}, (_, i) => <Cone key={i} c={[MG, TE, YE, PU][i % 4]}
    p={[-2.2 + i * 0.44, y - Math.sin(i / 10 * Math.PI) * 0.28, z]} s={[0.16, 0.3, 0.03]} r={[Math.PI, 0, Math.sin(f * 0.08 + i) * 0.12]} />)}
</group>);
const Tree: React.FC<{p: V; s?: number; c?: string}> = ({p, s = 1, c = '#1e8a5e'}) => (<group position={p} scale={[s, s, s]}>
  <C c="#6a4526" p={[0, 0.7, 0]} s={[0.14, 1.4, 0.14]} />
  <S c={c} p={[0, 1.75, 0]} s={[0.75, 0.65, 0.6]} />
  <S c="#2fae5e" p={[-0.5, 1.4, 0.1]} s={[0.45, 0.4, 0.4]} />
  <S c={c} p={[0.52, 1.45, -0.05]} s={[0.48, 0.42, 0.4]} />
  <Glow c={MG} p={[0.3, 1.9, 0.45]} s={0.06} /><Glow c={YE} p={[-0.35, 1.6, 0.45]} s={0.055} />
</group>);
const LampHang: React.FC<{p: V; f: number; c?: string}> = ({p, f, c = PU}) => (<group position={p}>
  <C c="#2e3138" p={[0, 0.42, 0]} s={[0.025, 0.85, 0.025]} />
  <Cone c={c} p={[0, 0, 0]} s={[0.36, 0.28, 0.36]} />
  <Glow c="#ffd98a" p={[0, -0.14, 0.03]} s={0.13 + 0.012 * Math.sin(f * 0.2)} />
</group>);
/** exercise mats in purple/teal/magenta rows */
const Mats: React.FC<{y?: number}> = () => (<group>
  {[[-0.95, -0.25, PU], [0.0, -0.55, TE], [0.95, -0.85, MG], [-0.4, 0.35, MG], [0.7, 0.3, PU]].map(([x, z, c], i) =>
    <B key={i} c={c as string} p={[x as number, 0.03, z as number]} s={[0.85, 0.05, 0.55]} r={[0, (i % 2 ? 0.06 : -0.06), 0]} />)}
</group>);
/** water bottle dumbbell */
const Bottle: React.FC<{p: V; r?: V; s?: number; c?: string}> = ({p, r, s = 1, c = TE}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <C c={c} p={[0, 0, 0]} s={[0.09, 0.34, 0.09]} />
  <C c="#ffffff" p={[0, 0.05, 0.02]} s={[0.095, 0.12, 0.095]} />
  <C c={MG} p={[0, 0.21, 0]} s={[0.045, 0.09, 0.045]} />
</group>);
/** shopping bag dumbbell */
const Bag: React.FC<{p: V; s?: number; c?: string}> = ({p, s = 1, c = MG}) => (<group position={p} scale={[s, s, s]}>
  <B c={c} p={[0, 0, 0]} s={[0.34, 0.42, 0.24]} />
  <Tor c="#5a3616" p={[0, 0.28, 0]} s={0.13} />
  <S c="#7ec83a" p={[-0.08, 0.26, 0.05]} s={[0.11, 0.1, 0.11]} />
  <S c="#e85a24" p={[0.1, 0.28, 0.02]} s={[0.1, 0.09, 0.1]} />
</group>);
/** plastic chair */
const Chair: React.FC<{p: V; c?: string}> = ({p, c = TE}) => (<group position={p}>
  <B c={c} p={[0, 0.46, 0]} s={[0.55, 0.06, 0.5]} />
  <B c={c} p={[0, 0.82, -0.24]} s={[0.55, 0.7, 0.06]} />
  {[[-0.23, -0.2], [0.23, -0.2], [-0.23, 0.2], [0.23, 0.2]].map(([x, z], i) =>
    <B key={i} c={c} p={[x, 0.22, z]} s={[0.06, 0.46, 0.06]} />)}
</group>);
/** lesung mortar + alu pestle */
const Lesung: React.FC<{p: V; s?: number}> = ({p, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <B c="#7a4a22" p={[0, 0.22, 0]} s={[1.15, 0.44, 0.5]} />
  <B c="#5a3616" p={[0, 0.46, 0]} s={[0.95, 0.08, 0.36]} />
  <S c="#f4e2c0" p={[0, 0.5, 0]} s={[0.42, 0.09, 0.16]} />
</group>);
const Alu: React.FC<{p: V; r?: V; s?: number}> = ({p, r, s = 1}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <C c="#8a5a2e" p={[0, 0, 0]} s={[0.055, 1.25, 0.055]} />
  <C c="#6a4526" p={[0, -0.58, 0]} s={[0.09, 0.22, 0.09]} />
  <C c="#a8703a" p={[0, 0.58, 0]} s={[0.075, 0.18, 0.075]} />
</group>);
/** well with bucket on rope */
const Sumur: React.FC<{p: V; f: number; s?: number}> = ({p, f, s = 1}) => {
  const u = 0.5 + 0.5 * Math.sin(f * 0.11);
  return <group position={p} scale={[s, s, s]}>
    <C c="#9aa2ae" p={[0, 0.35, 0]} s={[0.48, 0.7, 0.48]} />
    <C c="#1a5a8a" p={[0, 0.68, 0]} s={[0.4, 0.05, 0.4]} />
    <C c="#6a4526" p={[-0.55, 0.85, 0]} s={[0.05, 1.7, 0.05]} />
    <C c="#6a4526" p={[0.55, 0.85, 0]} s={[0.05, 1.7, 0.05]} />
    <C c="#8a5a2e" p={[0, 1.68, 0]} s={[0.045, 1.2, 0.045]} r={[0, 0, Math.PI / 2]} />
    <C c="#3a3e46" p={[0, 1.35 - u * 0.35, 0.03]} s={[0.016, 0.65, 0.016]} />
    <group position={[0, 0.95 - u * 0.35, 0.03]}>
      <C c={TE} p={[0, 0, 0]} s={[0.17, 0.26, 0.17]} />
      <C c="#8fe0e8" p={[0, 0.12, 0]} s={[0.15, 0.04, 0.15]} />
    </group>
  </group>;
};
/** big gold trophy */
const Piala: React.FC<{p: V; s?: number}> = ({p, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <C c={YE} p={[0, 0.22, 0]} s={[0.3, 0.42, 0.3]} />
  <C c="#e8a02a" p={[0, 0.46, 0]} s={[0.34, 0.08, 0.34]} />
  <Tor c={YE} p={[-0.36, 0.28, 0]} s={0.16} /><Tor c={YE} p={[0.36, 0.28, 0]} s={0.16} />
  <C c="#e8a02a" p={[0, -0.08, 0]} s={[0.09, 0.22, 0.09]} />
  <B c="#7a4a22" p={[0, -0.24, 0]} s={[0.42, 0.12, 0.42]} />
  <Glow c="#ffe98a" p={[0, 0.3, 0.3]} s={0.07} />
</group>);
/** foreground mats + bottles framing the bottom corners */
const FgMats: React.FC = () => (<group>
  <group position={[-1.55, 0, 1.45]}>
    <C c={PU} p={[0, 0.32, 0]} s={[0.24, 0.65, 0.24]} r={[0, 0, 0.12]} />
    <C c={MG} p={[0.28, 0.26, 0.1]} s={[0.2, 0.52, 0.2]} r={[0, 0, -0.1]} />
    <Bottle p={[-0.3, 0.2, 0.25]} s={1.15} />
  </group>
  <group position={[1.6, 0, 1.45]}>
    <C c={TE} p={[0, 0.3, 0]} s={[0.23, 0.6, 0.23]} r={[0, 0, -0.12]} />
    <Bottle p={[0.32, 0.2, 0.2]} s={1.15} c={MG} />
    <Bag p={[-0.3, 0.22, 0.15]} s={0.9} c={PU} />
  </group>
</group>);
const Sky: React.FC<{kind: 'day' | 'dusk'}> = ({kind}) => (<group>
  <Tex id={'sky-' + kind} p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={kind === 'dusk' ? skyDusk : skyDay} basic />
  {kind === 'day' && <><Glow c="#ffd98a" p={[2.7, 3.9, -3.3]} s={0.42} /><Glow c="#fff3c8" p={[2.7, 3.9, -3.25]} s={0.3} /></>}
</group>);
const Floor: React.FC<{id: string; draw: (g: G, w: number, h: number) => void}> = ({id, draw}) =>
  <Tex id={id} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={draw} />;
/** field shell: grass, mats, trees, hero sign on posts, bunting */
const Lapangan: React.FC<{sign: string; signBg?: string; dusk?: boolean; f: number; signX?: number}> = ({sign, signBg = PU_D, dusk, f, signX = 0}) => (<group>
  <Sky kind={dusk ? 'dusk' : 'day'} /><Birds f={f} />
  <S c="#1e8a5e" p={[-2.9, 0.5, -2.7]} s={[1.9, 1.0, 0.7]} />
  <S c="#2fae5e" p={[3.0, 0.45, -2.7]} s={[1.8, 0.9, 0.7]} />
  <Floor id="floor-rumput" draw={grass} />
  <Mats />
  <Tree p={[-2.25, 0, -1.15]} s={1.1} /><Tree p={[2.35, 0, -1.35]} s={0.95} />
  <group position={[signX, 0, -1.7]}>
    <C c="#5a4028" p={[-0.55, 1.0, 0]} s={[0.04, 2.0, 0.04]} />
    <C c="#5a4028" p={[0.55, 1.0, 0]} s={[0.04, 2.0, 0.04]} />
    <Sign text={sign} p={[0, 2.05, 0.03]} w={1.5} h={0.46} bg={signBg} />
  </group>
  <Bunting f={f} y={3.0} z={-1.65} />
  <Leaves f={f} n={6} />
</group>);
/** market stalls row */
const Pasar: React.FC<{sign?: string; f: number; shift?: number}> = ({sign, f, shift = 0}) => (<group>
  <Sky kind="day" /><Birds f={f} />
  <Tex id="wall-pasar" p={[0, 1.6, -2.3]} s={[8.4, 3.2]} draw={wallPaint('#ffe9f4', MG, '#c98d54')} />
  <Floor id="floor-tanah" draw={dirtPath('#d8b888', '#a87a48')} />
  {sign && <Sign text={sign} p={[0.1, 2.3, -1.95]} w={1.3} h={0.44} bg={MG} />}
  {[-1.85, -0.05, 1.75].map((x, i) => <group key={i} position={[x + shift, 0, -1.4]}>
    <B c="#7a4a22" p={[0, 0.5, 0]} s={[1.5, 0.1, 0.8]} />
    {[[-0.65, -0.3], [0.65, -0.3], [-0.65, 0.3], [0.65, 0.3]].map(([lx, lz], k) => <B key={k} c="#5a3616" p={[lx, 0.25, lz]} s={[0.07, 0.5, 0.07]} />)}
    <C c="#5a4028" p={[0, 1.15, 0]} s={[0.035, 1.3, 0.035]} />
    <Cone c={[MG, TE, YE][i]} p={[0, 1.9, 0]} s={[1.05, 0.42, 1.05]} />
    {Array.from({length: 6}, (_, k) => <S key={k} c={['#e85a24', '#7ec83a', MG, YE][k % 4]}
      p={[-0.55 + (k % 3) * 0.5, 0.66, -0.18 + Math.floor(k / 3) * 0.36]} s={[0.17, 0.13, 0.17]} />)}
  </group>)}
  <Leaves f={f} n={5} />
</group>);
/** competition stage: purple curtain, platform, lights, speaker */
const Panggung: React.FC<{sign: string; f: number; night?: boolean}> = ({sign, f, night}) => (<group>
  <Tex id={night ? 'wall-panggung-malam' : 'wall-panggung'} p={[0, 2.05, -2.0]} s={[8.4, 4.1]}
    draw={wallPaint(night ? '#3a145e' : '#6a2a9e', MG, '#2a0e46')} />
  <Floor id="floor-panggung" draw={planks('#8a5a9e', '#6a3a82')} />
  <B c={PU_D} p={[0, 0.09, -0.55]} s={[4.6, 0.18, 1.9]} />
  <B c={MG} p={[0, 0.19, 0.38]} s={[4.6, 0.04, 0.1]} />
  {[-2.05, 2.05].map((x, i) => <group key={i} position={[x, 0, -1.55]}>
    <B c={MG} p={[0, 1.7, 0]} s={[0.65, 3.4, 0.18]} />
    <B c={PU} p={[x < 0 ? 0.3 : -0.3, 1.7, 0.05]} s={[0.3, 3.4, 0.14]} />
  </group>)}
  <Sign text={sign} p={[0, 2.55, -1.85]} w={1.55} h={0.48} bg={MG} />
  <Bunting f={f} y={3.15} z={-1.7} />
  {[-1.35, 0, 1.35].map((x, i) => <group key={i} position={[x, 3.05, -1.2]}>
    <Glow c={[MG, YE, TE][i]} p={[0, 0, 0]} s={0.13 + 0.02 * Math.sin(f * 0.25 + i * 2)} />
    <Glow c="#ffffff" p={[0, 0, 0.05]} s={0.07} />
  </group>)}
  <group position={[-1.85, 0, -0.55]}>
    <B c="#2e3138" p={[0, 0.5, 0]} s={[0.5, 1.0, 0.45]} />
    <C c="#4a4e58" p={[0, 0.72, 0.24]} s={[0.17, 0.05, 0.17]} r={[Math.PI / 2, 0, 0]} />
    <C c="#4a4e58" p={[0, 0.3, 0.24]} s={[0.12, 0.05, 0.12]} r={[Math.PI / 2, 0, 0]} />
  </group>
  <group position={[1.85, 0, -0.55]}>
    <B c="#2e3138" p={[0, 0.5, 0]} s={[0.5, 1.0, 0.45]} />
    <C c="#4a4e58" p={[0, 0.72, 0.24]} s={[0.17, 0.05, 0.17]} r={[Math.PI / 2, 0, 0]} />
  </group>
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t, lf} = shotAt(f);
  const bob = Math.abs(Math.sin(lf * 0.37)) * 0.12;
  const liftU = (lf % 54) / 54;
  const lift = Math.max(0, Math.min(1, (liftU - 0.25) / 0.3)) * (1 - Math.max(0, Math.min(1, (liftU - 0.8) / 0.18)));
  switch (name) {
    case 'lompathook':
      return <group>
        <Lapangan sign="SENAM PAGI" f={f} />
        <Bottle p={[-0.95, 0.2, 0.15]} s={1.1} />
        <Bag p={[1.15, 0.24, -0.1]} s={0.95} />
        <FgMats />
      </group>;
    case 'neneklompat':
      return <group>
        <Lapangan sign="SENAM PAGI" f={f} signX={-0.45} />
        <Bottle p={[-0.55, 0.2, 0.3]} s={1.1} c={MG} />
        <Bottle p={[0.2, 0.2, 0.15]} s={1.1} />
        <Bottle p={[0.85, 0.2, -0.1]} s={1.1} c={PU} />
        <FgMats />
      </group>;
    case 'tanyabotol':
      return <group>
        <Lapangan sign="SIAPA MELATIH?" signBg={MG} f={f} />
        <Chair p={[-0.6, 0, -0.32]} c={MG} />
        {/* bottle held high above grandma's head, bobbing with the lift */}
        <Bottle p={[0.34, 1.58 + lift * 0.08, -0.25]} s={1.1} c={TE} />
        <Bottle p={[-1.15, 0.2, 0.2]} s={1.1} c={PU} />
        <FgMats />
      </group>;
    case 'balaiayun':
      return <group>
        <Tex id="wall-balai" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f3e2ff', PU, '#7a4a9e')} />
        <Floor id="floor-balai" draw={floorPaint('#e8d8f4', '#d8c2ec', '#9a7ab8', 8)} />
        <Sign text="BALAI WARGA" p={[0, 2.45, -1.85]} w={1.5} h={0.46} bg={PU} />
        {[-1.75, 1.75].map((x, i) => <group key={i} position={[x, 1.55, -1.82]}>
          <B c="#ffffff" p={[0, 0, 0]} s={[1.05, 1.35, 0.06]} />
          <B c="#bff0fa" p={[0, 0, 0.04]} s={[0.9, 1.2, 0.03]} />
          <B c={TE} p={[0, 0, 0.07]} s={[0.06, 1.2, 0.03]} />
          <B c={MG} p={[-0.42, 0.45, 0.08]} s={[0.22, 0.5, 0.03]} />
          <B c={MG} p={[0.42, 0.45, 0.08]} s={[0.22, 0.5, 0.03]} />
        </group>)}
        <Mats />
        <LampHang p={[-1.1, 3.05, -0.7]} f={f} /><LampHang p={[1.1, 3.05, -0.7]} f={f + 9} c={MG} />
        <Bunting f={f} y={2.95} z={-1.6} />
        <FgMats />
      </group>;
    case 'jadwalinsert':
      return <group>
        <Tex id="wall-jadwal" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f3e2ff', PU, '#7a4a9e')} />
        <Floor id="floor-balai" draw={floorPaint('#e8d8f4', '#d8c2ec', '#9a7ab8', 8)} />
        <B c="#7a4a22" p={[0, 0.3, -0.85]} s={[3.0, 0.12, 0.9]} />
        <Tex id="jadwal-insert" p={[0, 1.12, -0.62]} s={[1.5, 1.5]} r={[0, 0, -0.015]}
          draw={docBoard('JADWAL SENAM', [['SENIN', 'LOMPAT'], ['RABU', 'AYUN'], ['JUMAT', 'JONGKOK'], ['MINGGU', 'LOMBA']], PU)} basic />
        <Bottle p={[-1.15, 0.55, -0.5]} s={1.2} />
        <Bottle p={[1.15, 0.55, -0.5]} s={1.2} c={MG} />
        <LampHang p={[0, 2.95, -0.6]} f={f} />
        <FgMats />
      </group>;
    case 'tamanjatuh':
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <Floor id="floor-taman" draw={grass} />
        <S c="#1e8a5e" p={[-2.9, 0.5, -2.7]} s={[1.9, 1.0, 0.7]} />
        <S c="#2fae5e" p={[3.0, 0.45, -2.7]} s={[1.8, 0.9, 0.7]} />
        <Tree p={[-1.9, 0, -1.3]} s={1.3} /><Tree p={[2.1, 0, -1.5]} s={1.15} />
        <group position={[0.15, 0, -1.7]}>
          <C c="#5a4028" p={[0, 0.85, 0]} s={[0.04, 1.7, 0.04]} />
          <Sign text="TAMAN" p={[0, 1.75, 0.03]} w={0.95} h={0.42} bg={TE_D} />
        </group>
        {/* park bench + flower beds */}
        <group position={[1.55, 0, -0.85]}>
          <B c="#8a5a2e" p={[0, 0.48, 0]} s={[1.3, 0.08, 0.45]} />
          <B c="#8a5a2e" p={[0, 0.85, -0.22]} s={[1.3, 0.35, 0.06]} />
          {[[-0.55], [0.55]].map(([x], i) => <B key={i} c="#5a3616" p={[x, 0.24, 0]} s={[0.08, 0.48, 0.4]} />)}
        </group>
        {[-1.5, 0.9].map((x, i) => <group key={i} position={[x, 0, 0.45]}>
          <C c="#b85a32" p={[0, 0.18, 0]} s={[0.3, 0.36, 0.3]} />
          <S c="#2f7a4a" p={[0, 0.48, 0]} s={[0.34, 0.28, 0.34]} />
          <Glow c={MG} p={[0.16, 0.62, 0.18]} s={0.06} /><Glow c={YE} p={[-0.15, 0.58, 0.2]} s={0.055} />
        </group>)}
        <Mats />
        <Leaves f={f} n={8} />
        <FgMats />
      </group>;
    case 'pasarangkat':
      return <group>
        <Pasar sign="PASAR PAGI" f={f} />
        {/* shopping bags held high like dumbbells */}
        <Bag p={[-0.78, 1.44 + lift * 0.08, -0.22]} s={0.85} c={MG} />
        <Bag p={[-0.22, 1.44 + lift * 0.08, -0.22]} s={0.85} c={TE} />
        <Bag p={[0.45, 1.42 + lift * 0.06, -0.42]} s={0.8} c={PU} />
        <FgMats />
      </group>;
    case 'pasarjalan': {
      const gx = -1.2 + (1 - (1 - t) * (1 - t)) * 1.3;
      return <group>
        <Pasar f={f} shift={0.55} />
        <Bag p={[gx + 0.42, 0.55 + bob, -0.05]} s={0.95} c={MG} />
        <Bag p={[gx - 0.95, 0.55 + bob, -0.45]} s={0.9} c={YE} />
        <FgMats />
      </group>; }
    case 'puskesmaslari':
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <Tex id="wall-puskesmas" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#eefaf8', TE, TE_D)} />
        <Floor id="floor-paving-pusk" draw={floorPaint('#c8ecea', '#a8dcd8', '#5a9a96', 8)} />
        {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? '#ffffff' : TE} p={[-1.9 + i * 0.475, 2.78, -1.42]} s={[0.475, 0.05, 0.95]} r={[0.42, 0, 0]} />)}
        <Sign text="PUSKESMAS" p={[0.18, 2.38, -1.82]} w={1.28} h={0.44} bg={TE_D} />
        {/* red cross emblem + door + window */}
        <group position={[-1.55, 1.6, -1.82]}>
          <B c="#ffffff" p={[0, 0, 0]} s={[0.62, 0.62, 0.05]} />
          <B c="#e02a2a" p={[0, 0, 0.04]} s={[0.16, 0.48, 0.03]} />
          <B c="#e02a2a" p={[0, 0, 0.04]} s={[0.48, 0.16, 0.03]} />
        </group>
        <group position={[1.55, 0, -1.8]}>
          <B c={TE_D} p={[0, 0.95, 0]} s={[0.95, 1.9, 0.08]} />
          <B c="#bff0fa" p={[0, 1.4, 0.06]} s={[0.65, 0.6, 0.03]} />
          <Glow c={YE} p={[0.32, 0.95, 0.09]} s={0.05} />
        </group>
        <Chair p={[0.75, 0, -0.62]} c={MG} />
        <Mats />
        <Tree p={[-2.3, 0, -1.1]} s={1.0} />
        <Leaves f={f} n={5} />
        <FgMats />
      </group>;
    case 'panggunglatihan':
      return <group>
        <Panggung sign="LOMBA SENAM" f={f} />
        <Mats />
        <Bottle p={[-1.3, 0.38, 0.1]} s={1.1} />
        <Bottle p={[1.35, 0.38, 0.1]} s={1.1} c={MG} />
        <FgMats />
      </group>;
    case 'skorinsert':
      return <group>
        <Tex id="wall-skor" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#6a2a9e', MG, '#2a0e46')} />
        <Floor id="floor-panggung" draw={planks('#8a5a9e', '#6a3a82')} />
        <B c="#7a4a22" p={[0, 0.3, -0.85]} s={[3.0, 0.12, 0.9]} />
        <Tex id="skor-insert" p={[0, 1.12, -0.62]} s={[1.5, 1.5]} r={[0, 0, 0.015]}
          draw={docBoard('SKOR LOMBA', [['KAMPUNG KITA', '98'], ['KAMPUNG SEBELAH', '91'], ['KAMPUNG BARU', '87'], ['KAMPUNG LAMA', '84']], MG)} basic />
        <Piala p={[-1.2, 0.62, -0.5]} s={0.85} />
        <Bottle p={[1.2, 0.55, -0.5]} s={1.2} c={TE} />
        <LampHang p={[0, 2.95, -0.6]} f={f} c={MG} />
        <FgMats />
      </group>;
    case 'nahnenek':
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <Tex id="wall-rumah" p={[0, 2.05, -2.1]} s={[8.4, 4.1]} draw={wallPaint('#fdeec8', PU, '#a8703a')} />
        <Floor id="floor-rumput" draw={grass} />
        <B c="#c98d54" p={[0, 0.04, -0.3]} s={[6.4, 0.08, 1.5]} />
        <group position={[1.4, 0, -1.85]}>
          <B c={PU} p={[0, 2.55, 0]} s={[2.3, 0.16, 0.9]} r={[0, 0, 0.12]} />
          <B c="#6a4526" p={[-0.45, 0.85, 0.05]} s={[0.75, 1.7, 0.08]} />
          <Glow c={YE} p={[-0.2, 0.9, 0.12]} s={0.05} />
          <B c="#bff0fa" p={[0.55, 1.35, 0.05]} s={[0.8, 0.85, 0.05]} />
          <B c="#6a4526" p={[0.55, 1.35, 0.09]} s={[0.06, 0.85, 0.03]} />
        </group>
        <group position={[-0.35, 0, -1.5]}>
          <C c="#5a4028" p={[0, 0.95, 0]} s={[0.04, 1.9, 0.04]} />
          <Sign text="RUMAH NENEK" p={[0, 1.95, 0.03]} w={1.1} h={0.42} bg={PU} />
        </group>
        {Array.from({length: 11}, (_, i) => <B key={i} c={i % 2 ? CREAM : TE} p={[-2.5 + i * 0.5, 0.42, -1.28]} s={[0.11, 0.85, 0.05]} />)}
        <Tree p={[-2.25, 0, -0.95]} s={1.1} />
        <Leaves f={f} n={6} />
        <FgMats />
      </group>;
    case 'tumbuktimba': {
      const digU = 0.5 + 0.5 * Math.sin(((lf % 24) / 24) * Math.PI * 2 - 1.0);
      const second = t > 0.52;
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <Tex id="wall-rumah2" p={[0, 2.05, -2.1]} s={[8.4, 4.1]} draw={wallPaint('#fdeec8', PU, '#a8703a')} />
        <Floor id="floor-rumput" draw={grass} />
        <B c="#c98d54" p={[0, 0.04, -0.35]} s={[6.4, 0.08, 1.6]} />
        <Tree p={[2.25, 0, -1.1]} s={1.15} />
        <Lesung p={[0.05, 0, -0.3]} s={1.1} />
        {/* alu pounding into the lesung, then resting while she draws water */}
        <Alu p={second ? [0.35, 0.75, -0.15] : [-0.05, 1.05 + digU * 0.4, -0.18]}
          r={[0, 0, second ? 0.9 : -0.35 + digU * 0.25]} s={1.05} />
        <Sumur p={[-1.55, 0, -0.85]} f={f} s={0.95} />
        {/* rice grains flying */}
        {Array.from({length: 8}, (_, i) => { const u = ((f * 0.03 + i / 8) % 1);
          return <Glow key={i} c="#fff3c8" p={[-0.15 + R(i + 3) * 0.55, 0.62 + u * 0.4, 0.02]} s={0.028} />; })}
        <Bag p={[1.35, 0.24, -0.15]} s={0.95} c={YE} />
        <Leaves f={f} n={5} />
        <FgMats />
      </group>; }
    case 'fotolama':
      return <group>
        <Tex id="wall-foto" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#fdeec8', PU, '#a8703a')} />
        <Floor id="floor-plank-foto" draw={planks('#a8703a', '#8a5a2e')} />
        <B c="#7a4a22" p={[0, 0.3, -0.85]} s={[3.0, 0.12, 0.9]} />
        <Tex id="foto-insert" p={[0, 1.12, -0.62]} s={[1.45, 1.5]} r={[0, 0, -0.02]} draw={fotoTex} basic />
        <Lesung p={[-1.35, 0.36, -0.6]} s={0.75} />
        <Alu p={[1.3, 0.95, -0.55]} r={[0, 0, 0.5]} s={0.95} />
        <LampHang p={[0, 2.95, -0.6]} f={f} c={YE} />
        <FgMats />
      </group>;
    case 'aluangkat':
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <Tex id="wall-rumah2" p={[0, 2.05, -2.1]} s={[8.4, 4.1]} draw={wallPaint('#fdeec8', PU, '#a8703a')} />
        <Floor id="floor-rumput" draw={grass} />
        <B c="#c98d54" p={[0, 0.04, -0.35]} s={[6.4, 0.08, 1.6]} />
        <Tree p={[-2.2, 0, -1.1]} s={1.15} />
        <Lesung p={[-0.45, 0, 0.25]} s={1.05} />
        {/* alu held high above grandma's head */}
        <Alu p={[-0.38, 1.62 + lift * 0.08, -0.22]} r={[0, 0, Math.PI / 2 - 0.55]} s={0.9} />
        <Glow c="#ffe98a" p={[-0.45, 2.0 + lift * 0.1, 0.05]} s={0.07} />
        <Sumur p={[1.7, 0, -0.95]} f={f} s={0.9} />
        <Leaves f={f} n={6} />
        <FgMats />
      </group>;
    case 'belajargerak': {
      const digU = 0.5 + 0.5 * Math.sin(((lf % 24) / 24) * Math.PI * 2 - 1.0);
      const second = t > 0.52;
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <Floor id="floor-taman" draw={grass} />
        <Tree p={[-2.1, 0, -1.35]} s={1.25} /><Tree p={[2.25, 0, -1.5]} s={1.05} />
        <group position={[-0.85, 0, -1.7]}>
          <C c="#5a4028" p={[0, 0.85, 0]} s={[0.04, 1.7, 0.04]} />
          <Sign text="BELAJAR" p={[0, 1.8, 0.03]} w={1.05} h={0.42} bg={TE_D} />
        </group>
        <Lesung p={[0.05, 0, -0.3]} s={1.1} />
        <Alu p={second ? [0.35, 0.75, -0.15] : [-0.05, 1.0 + digU * 0.35, -0.18]}
          r={[0, 0, second ? 0.9 : -0.3 + digU * 0.22]} s={1.0} />
        <Sumur p={[-1.6, 0, -0.9]} f={f} s={0.95} />
        <Mats />
        <Leaves f={f} n={7} />
        <FgMats />
      </group>; }
    case 'sinkron':
      return <group>
        <Lapangan sign="SINKRON!" signBg={MG} dusk f={f} signX={-0.45} />
        <Bottle p={[-1.25, 0.2, 0.2]} s={1.1} />
        <Bottle p={[1.25, 0.2, 0.05]} s={1.1} c={MG} />
        <FgMats />
      </group>;
    case 'lombasinkron':
      return <group>
        <Panggung sign="LOMBA SENAM" f={f} night />
        <Mats />
        {/* confetti falling over the stage */}
        {Array.from({length: 16}, (_, i) => { const u = ((f * 0.008 + i / 16) % 1);
          return <S key={i} c={[MG, YE, TE, '#ffffff'][i % 4]}
            p={[-2.1 + ((i * 0.53 + f * 0.01) % 4.2), 3.1 - u * 2.7, -0.4 + (i % 3) * 0.45]}
            s={[0.05, 0.028, 0.015]} r={[0, 0, f * 0.1 + i]} />; })}
        <FgMats />
      </group>;
    case 'piala':
      return <group>
        <Lapangan sign="JUARA 1" signBg={MG} f={f} />
        {/* trophy held high above the coach */}
        <Piala p={[0, 1.6 + lift * 0.08, -0.38]} s={0.78} />
        <Bunting f={f} y={3.2} z={-1.55} />
        <Leaves f={f} n={8} />
        <FgMats />
      </group>;
    case 'akhirbelajar':
      return <group>
        <Lapangan sign="SENAM PAGI" f={f} />
        <Chair p={[-0.6, 0, -0.28]} c={TE} />
        <Piala p={[0.05, 0.3, 0.35]} s={0.9} />
        <Bottle p={[1.3, 0.2, 0.15]} s={1.1} c={MG} />
        <FgMats />
      </group>;
    default:
      return <group><Sky kind="day" /><Floor id="floor-rumput" draw={grass} /></group>;
  }
};
export const SetAfter: React.FC<P> = () => null;
