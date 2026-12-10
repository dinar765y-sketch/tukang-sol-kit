// Set: one shared bridge stage redressed per shot — wooden deck over a teal river, pos hut back-left,
// striped palang (animated per shot: lowered/raised/slammed), BAYAR: 1 CERITA board, bunting flags,
// swinging lanterns, flowing water, birds, falling leaves. Day / lantern night / golden dusk variants.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '14_penjaga_jembatan/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 24);
const sph = new THREE.SphereGeometry(1, 20, 14);
const cone = new THREE.ConeGeometry(1, 1, 24);
const tor = new THREE.TorusGeometry(1, 0.09, 10, 32);
const rockG = new THREE.DodecahedronGeometry(1, 0);
const cache = new Map<string, THREE.MeshToonMaterial>();
const mat = (c: string) => { let m = cache.get(c); if (!m) cache.set(c, m = new THREE.MeshToonMaterial({color: c})); return m; };
const B: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={box} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const C: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={cyl} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const S: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={sph} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Cone: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={cone} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Tor: React.FC<{c: string; p: V; s: number; r?: V}> = ({c, p, s, r}) => <mesh geometry={tor} material={mat(c)} position={p} scale={[s, s, s]} rotation={r} castShadow receiveShadow />;
const Glow: React.FC<{c: string; p: V; s: number}> = ({c, p, s}) => <mesh position={p} scale={[s, s, s]}><sphereGeometry args={[1, 16, 12]} /><meshBasicMaterial color={c} toneMapped={false} /></mesh>;
const R = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const cl = (x: number) => Math.max(0, Math.min(1, x));
const ease = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = '#b3261e', fg = '#fff4d6', r}) => {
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
const sky = (top: string, mid: string, bot: string, stars = false) => (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(0.55, mid); gr.addColorStop(1, bot);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  if (stars) for (let i = 0; i < 150; i++) { g.fillStyle = `rgba(255,250,220,${0.35 + R(i) * 0.65})`; g.beginPath(); g.arc(R(i + 3) * w, R(i + 21) * h * 0.8, 1 + R(i + 7) * 2.4, 0, 7); g.fill(); }
};
const bookCover = (g: G, w: number, h: number) => {
  g.fillStyle = '#6e3b1e'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#e8bc4a'; g.lineWidth = 16; g.strokeRect(36, 36, w - 72, h - 72);
  g.lineWidth = 5; g.strokeRect(70, 70, w - 140, h - 140);
  g.fillStyle = '#ffe9a0'; g.textAlign = 'center';
  g.font = `bold ${h * 0.085}px Georgia,serif`; g.fillText('BUKU CERITA', w / 2, h * 0.2);
  g.font = `bold ${h * 0.11}px Georgia,serif`; g.fillText('JEMBATAN', w / 2, h * 0.33);
  // little bridge drawing
  g.strokeStyle = '#ffe9a0'; g.lineWidth = 13;
  g.beginPath(); g.arc(w / 2, h * 0.66, w * 0.3, Math.PI, 0); g.stroke();
  g.beginPath(); g.moveTo(w * 0.14, h * 0.66); g.lineTo(w * 0.86, h * 0.66); g.stroke();
  for (const x of [0.26, 0.38, 0.5, 0.62, 0.74]) { g.beginPath(); g.moveTo(w * x, h * 0.66); g.lineTo(w * x, h * (0.66 - 0.3 * Math.sin(Math.acos((x - 0.5) / 0.3)) * 0.72)); g.stroke(); }
  g.strokeStyle = '#7fd4ff'; g.lineWidth = 9;
  for (const y of [0.76, 0.83]) { g.beginPath(); for (let x = 0; x <= 20; x++) g.lineTo(w * (0.16 + x * 0.034), h * y + Math.sin(x * 1.4) * 8); g.stroke(); }
  g.fillStyle = '#ffe9a0'; g.font = `italic ${h * 0.045}px Georgia,serif`;
  g.fillText('dibayar dengan cerita', w / 2, h * 0.93);
};
const pageTex = (title: string, rows: string[]) => (g: G, w: number, h: number) => {
  g.fillStyle = '#fdf6e0'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#c8a86a'; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28);
  g.fillStyle = '#3a2c1c'; g.textAlign = 'center'; g.font = `bold ${h * 0.09}px Georgia,serif`;
  g.fillText(title, w / 2, h * 0.16, w * 0.88);
  g.textAlign = 'left';
  rows.forEach((r, i) => { const y = h * (0.32 + i * 0.15);
    g.font = `${h * 0.062}px Georgia,serif`; g.fillStyle = '#4a3a24'; g.fillText(r, w * 0.12, y, w * 0.76);
    g.strokeStyle = 'rgba(120,90,50,.4)'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(w * 0.1, y + h * 0.045); g.lineTo(w * 0.9, y + h * 0.045); g.stroke(); });
};
// ---------- shared props ----------
const Sparkles: React.FC<{p: V; f: number; n?: number; s?: number}> = ({p, f, n = 6, s = 0.2}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => { const a = i * 2.4 + f * 0.06, rr = s * (0.6 + 0.4 * Math.sin(f * 0.14 + i * 1.7));
    return <Glow key={i} c="#ffe9a0" p={[Math.cos(a) * rr, Math.sin(a * 1.3) * rr * 0.8, 0.05]} s={0.02 + 0.013 * Math.abs(Math.sin(f * 0.2 + i))} />; })}
</group>);
const Lantern: React.FC<{p: V; f: number; s?: number; lit?: boolean}> = ({p, f, s = 1, lit = true}) => (
  <group position={p} rotation={[0, 0, Math.sin(f * 0.07 + p[0] * 3) * 0.14]} scale={[s, s, s]}>
    <C c="#3a2c1c" p={[0, 0.22, 0]} s={[0.015, 0.3, 0.015]} />
    <Cone c="#b3261e" p={[0, 0.1, 0]} s={[0.16, 0.14, 0.16]} />
    <C c="#3a2c1c" p={[0, -0.02, 0]} s={[0.11, 0.2, 0.11]} />
    {lit && <><Glow c="#ffd98a" p={[0, -0.02, 0.03]} s={0.1} /><Glow c="#fff3c8" p={[0, -0.02, 0.08]} s={0.05} /></>}
    <C c="#3a2c1c" p={[0, -0.15, 0]} s={[0.12, 0.04, 0.12]} />
  </group>);
const Tree: React.FC<{p: V; s?: number; c1?: string; c2?: string}> = ({p, s = 1, c1 = '#2f8a4a', c2 = '#3fa85a'}) => (<group position={p} scale={[s, s, s]}>
  <C c="#6a4a2a" p={[0, 0.65, 0]} s={[0.13, 1.3, 0.13]} />
  <S c={c1} p={[0, 1.65, 0]} s={[0.72, 0.8, 0.72]} />
  <S c={c2} p={[0.45, 1.3, 0.15]} s={[0.48, 0.5, 0.48]} />
  <S c={c2} p={[-0.45, 1.38, -0.1]} s={[0.44, 0.46, 0.44]} />
  <Glow c="#e85a7a" p={[0.3, 1.85, 0.5]} s={0.06} /><Glow c="#f2c230" p={[-0.35, 1.6, 0.5]} s={0.055} /><Glow c="#ff8a3a" p={[0.05, 1.35, 0.62]} s={0.05} />
</group>);
const Chicken: React.FC<{p: V; f: number; s?: number}> = ({p, f, s = 1}) => {
  const peck = Math.max(0, Math.sin(f * 0.22)) * 0.5;
  return (<group position={p} scale={[s, s, s]}>
    <S c="#fdf6e0" p={[0, 0.16, 0]} s={[0.2, 0.17, 0.16]} />
    <group position={[-0.16, 0.3, 0]} rotation={[0, 0, peck]}>
      <S c="#fdf6e0" p={[0, 0, 0]} s={[0.11, 0.11, 0.1]} />
      <S c="#c8432a" p={[0, 0.12, 0]} s={[0.07, 0.06, 0.04]} />
      <Cone c="#f2a03a" p={[-0.14, -0.02, 0]} s={[0.045, 0.13, 0.045]} r={[0, 0, 1.57]} />
      <Glow c="#241726" p={[-0.05, 0.03, 0.09]} s={0.02} />
    </group>
    <Cone c="#e8d9b0" p={[0.2, 0.3, 0]} s={[0.09, 0.24, 0.05]} r={[0, 0, -0.7]} />
    {[-0.07, 0.07].map((x, i) => <C key={i} c="#f2a03a" p={[x, 0.03, 0.04]} s={[0.018, 0.09, 0.018]} />)}
  </group>); };
const Kite: React.FC<{p: V; f: number; s?: number}> = ({p, f, s = 1}) => (
  <group position={p} rotation={[0, 0, 0.5 + Math.sin(f * 0.09) * 0.16]} scale={[s, s, s]}>
    <B c="#c8432a" p={[0, 0.14, 0]} s={[0.34, 0.34, 0.03]} r={[0, 0, Math.PI / 4]} />
    <B c="#f2c230" p={[0, -0.1, 0.01]} s={[0.24, 0.24, 0.03]} r={[0, 0, Math.PI / 4]} />
    <B c="#3a2c1c" p={[0, 0, 0.03]} s={[0.035, 0.62, 0.02]} />
    {Array.from({length: 4}, (_, i) => <B key={i} c={['#3f9a8c', '#e85a7a', '#f2c230', '#5b7fb5'][i]}
      p={[Math.sin(f * 0.12 + i * 1.4) * 0.08, -0.42 - i * 0.17, 0]} s={[0.13, 0.06, 0.02]} r={[0, 0, Math.sin(f * 0.12 + i) * 0.5]} />)}
  </group>);
const CoinSack: React.FC<{p: V; s?: number}> = ({p, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <S c="#a8783a" p={[0, 0, 0]} s={[0.24, 0.27, 0.21]} />
  <S c="#8a6228" p={[0.07, -0.1, 0.09]} s={[0.16, 0.17, 0.14]} />
  <C c="#6e4c1c" p={[0, 0.28, 0]} s={[0.08, 0.13, 0.08]} />
  <Tor c="#c8432a" p={[0, 0.23, 0]} s={0.09} r={[Math.PI / 2, 0, 0]} />
  <Glow c="#ffd23e" p={[0.13, 0.12, 0.17]} s={0.045} /><Glow c="#ffe9a0" p={[-0.1, 0.02, 0.19]} s={0.04} />
  <Sign text="Rp" p={[0, -0.02, 0.22]} w={0.2} h={0.16} bg="#8a6228" fg="#ffe9a0" />
</group>);
const Desk: React.FC<{f: number; pageTitle: string; pageRows: string[]}> = ({f, pageTitle, pageRows}) => (<group position={[-0.38, -0.14, -0.12]}>
  <B c="#7a4a22" p={[0, 0.66, 0]} s={[1.3, 0.08, 0.62]} />
  {[[-0.56, -0.24], [0.56, -0.24], [-0.56, 0.24], [0.56, 0.24]].map(([x, z], i) => <B key={i} c="#5a3616" p={[x, 0.32, z]} s={[0.08, 0.64, 0.08]} />)}
  {/* open book with written page */}
  <group position={[-0.05, 0.72, 0.02]} rotation={[-0.5, 0, 0.04]}>
    <B c="#6e3b1e" p={[0, -0.02, -0.02]} s={[0.78, 0.56, 0.05]} />
    <Tex id={`page-${pageTitle}`} p={[0, 0, 0.02]} s={[0.7, 0.5]} draw={pageTex(pageTitle, pageRows)} basic />
  </group>
  <C c="#241726" p={[0.42, 0.75, 0.12]} s={[0.055, 0.1, 0.055]} />
  <Cone c="#fdf6e0" p={[0.3, 0.86, 0.1]} s={[0.04, 0.3, 0.015]} r={[0, 0, 0.8]} />
  {/* stacked books + mug with steam */}
  {[['#2f6f73', 0], ['#b3261e', 0.09], ['#2c4a7a', 0.18]].map(([c, y], i) =>
    <B key={i} c={c as string} p={[-0.48, 0.75 + (y as number), -0.12]} s={[0.34, 0.085, 0.26]} r={[0, i * 0.22 - 0.2, 0]} />)}
  <group position={[0.52, 0.74, -0.14]}>
    <C c="#c8432a" p={[0, 0, 0]} s={[0.07, 0.11, 0.07]} />
    {Array.from({length: 3}, (_, i) => { const u = ((f * 0.012 + i * 0.33) % 1);
      return <Glow key={i} c="#ffffff" p={[Math.sin(f * 0.1 + i * 2) * 0.03, 0.1 + u * 0.3, 0.02]} s={0.02 + u * 0.032} />; })}
  </group>
  <Lantern p={[0.68, 1.28, -0.1]} f={f} s={1.15} />
  <C c="#5a4028" p={[0.68, 0.85, -0.1]} s={[0.035, 0.75, 0.035]} />
</group>);
const ChairBench: React.FC<{p: V}> = ({p}) => (<group position={p}>
  <B c="#8a5a2e" p={[0, 0.45, 0]} s={[0.95, 0.08, 0.44]} />
  <B c="#7a4a22" p={[0, 0.82, -0.2]} s={[0.95, 0.62, 0.07]} />
  <B c="#c8432a" p={[0, 0.51, 0.02]} s={[0.85, 0.05, 0.38]} />
  {[[-0.4, -0.16], [0.4, -0.16], [-0.4, 0.16], [0.4, 0.16]].map(([x, z], i) => <B key={i} c="#5a3616" p={[x, 0.22, z]} s={[0.07, 0.44, 0.07]} />)}
</group>);
// ---------- palang angle per shot ----------
function palangAngle(name: string, lf: number, len: number): number {
  const u = len > 0 ? lf / len : 0, CLOSED = 0.03, OPEN = 1.24;
  switch (name) {
    case 'palangturun': return OPEN + (CLOSED - OPEN) * ease(u / 0.42);
    case 'ibulewat': return CLOSED + (OPEN - CLOSED) * ease(u / 0.38);
    case 'tertawa': return CLOSED + (OPEN - CLOSED) * ease((u - 0.2) / 0.45);
    case 'koin': return 0.55 + (CLOSED - 0.55) * ease((u - 0.35) / 0.18);
    case 'nenekseberang': case 'nenekcerita': case 'dirinya': case 'pulangcerita': return OPEN;
    case 'palangangkat': return 0.85 + (OPEN - 0.85) * ease(u / 0.4);
    default: return CLOSED;
  }
}
// ---------- main bridge set ----------
type Mode = 'day' | 'dusk' | 'night';
type Variant = 'gerbang' | 'pasar' | 'pos' | 'kandang' | 'pohon' | 'pintu' | 'interior' | 'desa';
const Bridge: React.FC<{f: number; mode: Mode; variant?: Variant; children?: React.ReactNode}> = ({f, mode, variant = 'gerbang', children}) => {
  const {name, lf, len} = shotAt(f);
  const ang = palangAngle(name, lf, len);
  const night = mode === 'night', dusk = mode === 'dusk';
  const skyDraw = night ? sky('#101a3e', '#1d2c5e', '#2c4076', true)
    : dusk ? sky('#5a4a8a', '#e88a5a', '#f7c98a') : sky('#3a9ad8', '#7fd0e8', '#d8f4e0');
  const hill = night ? '#1e3a3a' : dusk ? '#4a6a4a' : '#3fa85a';
  const hill2 = night ? '#162c30' : dusk ? '#3a5a42' : '#2f8a4a';
  const water = night ? '#14405e' : dusk ? '#2a6a8a' : '#1a9ab5';
  return (<group>
    <Tex id={`sky-${mode}`} p={[0, 3.2, -3.45]} s={[11, 4.8]} draw={skyDraw} basic />
    {night
      ? <><Glow c="#fdf6d8" p={[1.95, 3.9, -3.3]} s={0.32} /><Glow c="#fffbe8" p={[1.88, 3.97, -3.25]} s={0.25} /></>
      : <><Glow c={dusk ? '#ff9a4a' : '#ffd23e'} p={[1.95, dusk ? 2.5 : 3.7, -3.3]} s={0.42} />
          <Glow c="#fff3c8" p={[1.95, dusk ? 2.5 : 3.7, -3.25]} s={0.3} /></>}
    {!night && [-2.6, 0.4, 2.9].map((x0, i) => { const x = x0 + ((f * 0.006 * (i + 1)) % 1.6) - 0.8;
      return <group key={i} position={[x, 3.35 + i * 0.28, -3.25]}>
        <S c="#ffffff" p={[0, 0, 0]} s={[0.55, 0.2, 0.12]} /><S c="#ffffff" p={[0.42, 0.08, 0]} s={[0.4, 0.17, 0.12]} />
        <S c="#ffffff" p={[-0.42, 0.05, 0]} s={[0.36, 0.15, 0.12]} /></group>; })}
    {!night && [-1.5, -0.6, 1.3].map((x0, i) => (
      <group key={i} position={[x0 + Math.sin(f * 0.02 + i * 2) * 0.5, 3.0 + i * 0.3 + Math.sin(f * 0.05 + i) * 0.08, -2.9]}>
        <B c="#2c3a4a" p={[-0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, 0.45 + Math.sin(f * 0.35 + i) * 0.25]} />
        <B c="#2c3a4a" p={[0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, -0.45 - Math.sin(f * 0.35 + i) * 0.25]} />
      </group>))}
    <S c={hill2} p={[-3.2, -0.5, -3.0]} s={[2.6, 1.7, 0.7]} />
    <S c={hill} p={[0.2, -0.75, -3.1]} s={[3.2, 1.8, 0.7]} />
    <S c={hill2} p={[3.4, -0.45, -3.0]} s={[2.4, 1.6, 0.7]} />
    <B c={hill} p={[0, -0.32, -1.85]} s={[9, 0.55, 1.3]} />
    <B c={water} p={[0, -0.82, -2.2]} s={[9.5, 0.08, 1.9]} />
    {Array.from({length: 14}, (_, i) => { const x = -4.2 + ((i * 1.37 + f * 0.03 * (1 + (i % 3) * 0.4)) % 8.4);
      return <B key={i} c="#bfeaff" p={[x, -0.76, -1.55 - (i % 4) * 0.38]} s={[0.42, 0.02, 0.05]} />; })}
    <Tree p={[-3.15, -0.1, -1.9]} s={1.15} c1={night ? '#1e4a3a' : '#2f8a4a'} c2={night ? '#265a44' : '#3fa85a'} />
    <Tree p={[3.25, -0.1, -1.85]} s={1.25} c1={night ? '#1e4a3a' : '#2f8a4a'} c2={night ? '#265a44' : '#3fa85a'} />
    <Tree p={[2.45, -0.05, -1.55]} s={0.85} c1={night ? '#1e4a3a' : '#359a52'} c2={night ? '#265a44' : '#45b562'} />
    <group position={variant === 'pos' ? [-2.05, 0, -1.55] : [-2.8, 0, -1.6]} scale={variant === 'pos' ? [1.18, 1.18, 1.18] : [1, 1, 1]}>
      <B c={night ? '#8a7a5e' : '#f2e3c0'} p={[0, 0.95, 0]} s={[1.55, 1.9, 0.95]} />
      <B c="#b3261e" p={[0, 2.12, 0]} s={[1.85, 0.16, 1.25]} r={[0, 0, 0.1]} />
      <B c="#8a1e18" p={[0, 2.3, 0]} s={[1.2, 0.14, 0.9]} r={[0, 0, -0.08]} />
      <group position={[-0.38, 1.25, 0.5]}>
        <B c="#5a4028" p={[0, 0, 0]} s={[0.62, 0.78, 0.06]} />
        <mesh position={[0, 0, 0.04]}><planeGeometry args={[0.5, 0.66]} />
          <meshBasicMaterial color={night || dusk ? '#ffca7a' : '#9fc4e8'} toneMapped={false} /></mesh>
        <B c="#5a4028" p={[0, 0, 0.07]} s={[0.05, 0.66, 0.03]} /><B c="#5a4028" p={[0, 0, 0.07]} s={[0.5, 0.05, 0.03]} />
      </group>
      <B c="#6a4a2a" p={[0.42, 0.72, 0.5]} s={[0.55, 1.44, 0.07]} />
      <Glow c="#f2c230" p={[0.22, 0.72, 0.56]} s={0.04} />
      <Lantern p={[0.85, 1.95, 0.55]} f={f} lit={night || dusk} />
    </group>
    {Array.from({length: 17}, (_, i) =>
      <B key={i} c={i % 2 ? '#a8703a' : '#96622e'} p={[-3.4 + i * 0.425, -0.07, -0.28]} s={[0.4, 0.14, 1.8]} />)}
    <B c="#7a4a22" p={[0, -0.22, 0.6]} s={[7.4, 0.22, 0.14]} />
    <B c="#7a4a22" p={[0, -0.22, -1.14]} s={[7.4, 0.22, 0.14]} />
    {[-2.9, -1.45, 0, 1.45, 2.9].map((x, i) => <C key={i} c="#5a4028" p={[x, -0.62, 0.45]} s={[0.11, 0.85, 0.11]} />)}
    {Array.from({length: 9}, (_, i) => <B key={i} c="#6a4a2a" p={[-3.4 + i * 0.85, 0.42, -1.08]} s={[0.09, 0.85, 0.09]} />)}
    <B c="#8a5a2e" p={[0, 0.88, -1.08]} s={[7.0, 0.09, 0.09]} />
    <B c="#8a5a2e" p={[0, 0.5, -1.08]} s={[7.0, 0.07, 0.07]} />
    {Array.from({length: 9}, (_, i) => <B key={i} c="#6a4a2a" p={[-3.4 + i * 0.85, 0.26, 0.52]} s={[0.08, 0.52, 0.08]} />)}
    <B c="#96622e" p={[0, 0.54, 0.52]} s={[7.0, 0.08, 0.08]} />
    {/* hero board: standing, facing camera, mid-zone; full + margin in first shots */}
    {(variant === 'gerbang' || variant === 'pasar' || variant === 'desa') && <group position={[0.12, 0, -1.05]}>
      <B c="#5a4028" p={[-0.55, 0.85, 0]} s={[0.09, 1.7, 0.09]} />
      <B c="#5a4028" p={[0.55, 0.85, 0]} s={[0.09, 1.7, 0.09]} />
      <B c="#7a4a22" p={[0, 1.98, -0.03]} s={[1.62, 0.86, 0.07]} />
      <Sign text="BAYAR: 1 CERITA|UANG DITOLAK" p={[0, 1.98, 0.02]} w={1.5} h={0.76} bg="#fdf6e0" fg="#b3261e" />
    </group>}
    {[-1.9, 1.9].map((x, i) => <C key={i} c="#5a4028" p={[x, 1.55, -0.95]} s={[0.045, 3.1, 0.045]} />)}
    {Array.from({length: 11}, (_, i) => { const x = -1.68 + i * 0.336, y = 3.0 - Math.sin((i / 10) * Math.PI) * 0.3;
      return <B key={i} c={['#c8432a', '#f2c230', '#3f9a8c', '#e85a7a', '#5b7fb5'][i % 5]}
        p={[x, y - 0.13, -0.95]} s={[0.26, 0.3, 0.025]} r={[0, 0, Math.sin(f * 0.11 + i * 1.3) * 0.22]} />; })}
    {variant !== 'interior' && <group position={[0.1, 0, 0.32]}>
      <B c="#3a3a44" p={[0, 0.14, 0]} s={[0.42, 0.28, 0.42]} />
      <C c="#c8432a" p={[0, 0.62, 0]} s={[0.09, 0.95, 0.09]} />
      <Glow c="#f2c230" p={[0, 1.14, 0.06]} s={0.07} />
      <group position={[0, 0.72, 0]} rotation={[0, 0, ang]}>
        {Array.from({length: 5}, (_, i) =>
          <B key={i} c={i % 2 ? '#fdf6e0' : '#c8432a'} p={[0.22 + i * 0.27, 0, 0]} s={[0.27, 0.15, 0.07]} />)}
        <B c="#3a3a44" p={[-0.2, 0, 0]} s={[0.22, 0.22, 0.14]} />
        <group position={[1.35, 0.3, 0.02]} rotation={[0, 0, -ang + Math.sin(f * 0.09) * 0.1]}>
          <Sign text="STOP" p={[0, 0, 0]} w={0.44} h={0.3} bg="#b3261e" fg="#fff4d6" />
        </group>
      </group>
      <Lantern p={[-1.65, 1.7, -0.64]} f={f} lit={night || dusk} />
      <C c="#5a4028" p={[-1.65, 1.1, -0.64]} s={[0.035, 0.95, 0.035]} />
    </group>}
    <ChairBench p={[-1.5, 0, -0.62]} />
    {[[-1.75, 0.28], [2.65, 0.3], [-2.7, -0.75]].map(([x, z], i) => <group key={i} position={[x, 0, z]}>
      <C c="#b85a32" p={[0, 0.16, 0]} s={[0.19, 0.32, 0.19]} />
      <S c="#2f8a4a" p={[0, 0.45, 0]} s={[0.26, 0.24, 0.26]} />
      <Glow c="#e85a7a" p={[0.15, 0.58, 0.14]} s={0.05} /><Glow c="#f2c230" p={[-0.14, 0.52, 0.15]} s={0.045} />
    </group>)}
    <group position={[2.75, 0, -0.7]}>
      <B c="#8a6a48" p={[0, 0.28, 0]} s={[0.58, 0.56, 0.5]} r={[0, 0.18, 0]} />
      <B c="#75582e" p={[0.08, 0.78, -0.04]} s={[0.46, 0.44, 0.42]} r={[0, -0.22, 0]} />
    </group>
    <B c={water} p={[0, -0.88, 2.6]} s={[10, 0.08, 4.2]} />
    {Array.from({length: 12}, (_, i) => { const x = -4.4 + ((i * 1.73 + f * 0.04 * (1 + (i % 3) * 0.35)) % 8.8);
      return <B key={i} c="#bfeaff" p={[x, -0.82, 1.05 + (i % 4) * 0.55]} s={[0.5, 0.02, 0.06]} />; })}
    {[[-2.3, 1.15], [2.5, 1.3], [-0.9, 1.7], [1.2, 1.9]].map(([x, z], i) =>
      <mesh key={i} geometry={rockG} material={mat('#7a8288')} position={[x, -0.82, z]} scale={[0.34, 0.22, 0.3]} castShadow />)}
    {Array.from({length: 6}, (_, i) => { const x = -3.4 + ((i * 1.55 + f * 0.022) % 6.8);
      return <group key={i} position={[x, -0.8, 1.25 + (i % 3) * 0.5]}>
        <C c="#2f8a4a" p={[0, 0, 0]} s={[0.2, 0.03, 0.2]} />
        {i % 2 === 0 && <Glow c="#e85a7a" p={[0.06, 0.07, 0.05]} s={0.05} />}</group>; })}
    {[-3.3, 3.35].map((x, i) => <group key={i} position={[x, -0.85, 0.95]}>
      {Array.from({length: 5}, (_, k) =>
        <C key={k} c="#2f7a4a" p={[(k - 2) * 0.13, 0.42, (k % 2) * 0.1]} s={[0.028, 0.85 + (k % 3) * 0.16, 0.028]}
          r={[0, 0, Math.sin(f * 0.06 + k + i * 3) * 0.07]} />)}
    </group>)}
    {(() => { const u = (f % 110) / 110; if (u > 0.32) return null; const uu = u / 0.32;
      return <group position={[-1.7 + uu * 1.1, -0.8 + Math.sin(uu * Math.PI) * 0.55, 1.45]} rotation={[0, 0, 0.7 - uu * 1.4]}>
        <S c="#f2a03a" p={[0, 0, 0]} s={[0.2, 0.09, 0.06]} />
        <Cone c="#e85a3a" p={[-0.22, 0, 0]} s={[0.09, 0.18, 0.03]} r={[0, 0, 1.57]} />
        <Glow c="#241726" p={[0.12, 0.03, 0.05]} s={0.022} /></group>; })()}
    {Array.from({length: 7}, (_, i) => { const u = ((f * 0.008 + i * 0.17) % 1);
      return <B key={i} c={['#3fa85a', '#f2c230', '#e88a3a'][i % 3]}
        p={[-2.6 + i * 0.85 + Math.sin(f * 0.07 + i * 2.1) * 0.22, 2.7 - u * 2.5, -0.55 + (i % 3) * 0.4]}
        s={[0.11, 0.07, 0.02]} r={[f * 0.05 + i, i, f * 0.04]} />; })}
    {variant === 'pasar' && <group>
      {[[-1.9, '#c8432a'], [2.5, '#2f6f73']].map(([x0, c], i) => <group key={i} position={[x0 as number, 0, -1.75]}>
        <Cone c={c as string} p={[0, 2.05, 0]} s={[1.05, 0.55, 1.05]} />
        <C c="#5a4028" p={[0, 1.15, 0]} s={[0.05, 1.5, 0.05]} />
        <B c="#8a6a48" p={[0, 0.78, 0.1]} s={[1.5, 0.12, 0.8]} />
        {[-0.5, -0.17, 0.17, 0.5].map((gx, k) => <S key={k} c={['#f2a03a', '#c8432a', '#3fa85a', '#f2c230'][k]} p={[gx, 0.95, 0.15]} s={[0.15, 0.13, 0.13]} />)}
        <B c="#75582e" p={[-0.45, 0.3, 0.35]} s={[0.55, 0.6, 0.5]} /><B c="#8a6a48" p={[0.45, 0.3, 0.35]} s={[0.55, 0.6, 0.5]} />
      </group>)}
    </group>}
    {variant === 'kandang' && <group position={[1.55, 0, -1.45]}>
      <B c="#a8703a" p={[0, 0.55, 0]} s={[1.5, 1.1, 0.8]} />
      <B c="#b3261e" p={[0, 1.28, 0]} s={[1.75, 0.16, 1.0]} r={[0, 0, 0.12]} />
      <B c="#3a2c1c" p={[-0.35, 0.5, 0.42]} s={[0.55, 0.8, 0.05]} />
      {[-0.55, -0.3, -0.05, 0.2, 0.45].map((gx, k) => <B key={k} c="#cfd6ee" p={[0.42 + gx * 0.4, 0.62, 0.43]} s={[0.025, 0.95, 0.02]} />)}
      <Chicken p={[0.35, 0.12, 0.55]} f={f + 12} s={0.9} />
      <Chicken p={[-0.15, 1.38, 0.1]} f={f + 40} s={0.8} />
      <S c="#e8c86a" p={[-0.7, 0.12, 0.55]} s={[0.34, 0.16, 0.28]} />
    </group>}
    {variant === 'pohon' && <group>
      <Tree p={[1.95, -0.05, -1.5]} s={1.55} c1={night ? '#1e4a3a' : '#2f8a4a'} c2={night ? '#265a44' : '#45b562'} />
      <B c="#8a5a2e" p={[1.55, 0.32, -0.85]} s={[0.85, 0.09, 0.4]} r={[0, 0.3, Math.sin(f * 0.06) * 0.05]} />
      <B c="#cfd6ee" p={[1.28, 0.85, -0.95]} s={[0.025, 1.05, 0.025]} r={[0, 0, 0.18]} />
      <B c="#cfd6ee" p={[1.85, 0.85, -0.78]} s={[0.025, 1.05, 0.025]} r={[0, 0, -0.18]} />
    </group>}
    {variant === 'pintu' && <group position={[-1.45, 0, -1.5]}>
      <B c="#f2e3c0" p={[0, 1.25, 0]} s={[1.7, 2.5, 0.35]} />
      <B c="#b3261e" p={[0, 2.68, 0.05]} s={[2.0, 0.18, 0.7]} r={[0, 0, 0.06]} />
      <B c="#6a4a2a" p={[0.15, 0.95, 0.22]} s={[0.85, 1.9, 0.1]} />
      <B c="#5f3a24" p={[0.15, 0.95, 0.29]} s={[0.68, 1.72, 0.04]} />
      <Glow c="#f2c230" p={[-0.12, 0.95, 0.35]} s={0.055} />
      <group position={[-0.58, 1.65, 0.24]}>
        <B c="#5a4028" p={[0, 0, 0]} s={[0.5, 0.62, 0.06]} />
        <mesh position={[0, 0, 0.04]}><planeGeometry args={[0.4, 0.52]} /><meshBasicMaterial color="#9fc4e8" toneMapped={false} /></mesh>
      </group>
      <Lantern p={[0.85, 2.1, 0.45]} f={f} lit />
    </group>}
    {variant === 'interior' && <group>
      <B c="#7a4a3a" p={[0, 1.6, -1.65]} s={[5.2, 3.4, 0.18]} />
      <B c="#8a5a42" p={[0, 0.35, -1.55]} s={[5.2, 0.7, 0.1]} />
      <group position={[1.55, 2.0, -1.5]}>
        <B c="#3a2c1c" p={[0, 0, 0]} s={[0.95, 1.2, 0.08]} />
        <mesh position={[0, 0, 0.05]}><planeGeometry args={[0.82, 1.07]} /><meshBasicMaterial color="#1d2c5e" toneMapped={false} /></mesh>
        <Glow c="#fdf6d8" p={[0.18, 0.3, 0.09]} s={0.16} />
        <B c="#3a2c1c" p={[0, 0, 0.1]} s={[0.05, 1.07, 0.03]} /><B c="#3a2c1c" p={[0, 0, 0.1]} s={[0.82, 0.05, 0.03]} />
      </group>
      <group position={[-1.7, 1.75, -1.5]}>
        <B c="#5a3616" p={[0, 0, 0]} s={[1.35, 0.08, 0.32]} /><B c="#5a3616" p={[0, 0.55, 0]} s={[1.35, 0.08, 0.32]} />
        {[-0.5, -0.32, -0.14, 0.06, 0.26, 0.46].map((gx, k) =>
          <B key={k} c={['#b3261e', '#2f6f73', '#f2c230', '#2c4a7a', '#3fa85a', '#8a4a6e'][k]} p={[gx, 0.28, 0.02]} s={[0.15, 0.48, 0.22]} />)}
        {[-0.42, -0.2, 0.02, 0.24].map((gx, k) =>
          <B key={k} c={['#2c4a7a', '#c8432a', '#3f9a8c', '#e8a34c'][k]} p={[gx, 0.82, 0.02]} s={[0.16, 0.46, 0.22]} />)}
      </group>
    </group>}
    {variant === 'desa' && <group>
      {[[-2.7, '#f2e3c0', '#b3261e'], [-0.95, '#f7d9b0', '#2f6f73'], [0.95, '#f2e3c0', '#8a4a6e'], [2.7, '#e8f0d8', '#c86a2a']].map(([x0, wall, roof], i) =>
        <group key={i} position={[x0 as number, 0, -2.25]}>
          <B c={wall as string} p={[0, 0.75, 0]} s={[1.35, 1.5, 0.7]} />
          <Cone c={roof as string} p={[0, 1.85, 0]} s={[1.15, 0.75, 0.85]} r={[0, Math.PI / 4, 0]} />
          <mesh position={[-0.32, 0.9, 0.37]}><planeGeometry args={[0.34, 0.44]} /><meshBasicMaterial color="#ffca7a" toneMapped={false} /></mesh>
          <B c="#6a4a2a" p={[0.32, 0.55, 0.37]} s={[0.42, 1.1, 0.06]} />
        </group>)}
    </group>}
    {children}
  </group>);
};
const BookInsert: React.FC<{f: number}> = ({f}) => (<group>
  <B c="#5a4028" p={[0, 0.24, -0.62]} s={[2.6, 0.12, 1.1]} />
  <group position={[0, 1.02, -0.62]} rotation={[0, -0.1, 0.03 + Math.sin(f * 0.05) * 0.012]}>
    <B c="#fdf6e0" p={[0.05, 0, -0.05]} s={[1.12, 1.42, 0.16]} />
    <B c="#6e3b1e" p={[0, 0, 0.02]} s={[1.18, 1.48, 0.1]} />
    <Tex id="book-cover" p={[0, 0, 0.08]} s={[1.1, 1.4]} draw={bookCover} basic />
    {[[-0.52, 0.68], [0.52, 0.68], [-0.52, -0.68], [0.52, -0.68]].map(([x, y], i) =>
      <B key={i} c="#e8bc4a" p={[x, y, 0.09]} s={[0.13, 0.13, 0.03]} />)}
  </group>
  <Sparkles p={[0, 1.05, -0.35]} f={f} n={8} s={0.85} />
  <Lantern p={[-1.05, 1.35, -0.45]} f={f} s={1.25} />
  <Lantern p={[1.1, 1.2, -0.5]} f={f + 20} s={1.1} />
  <Sign text="SEMUA CERITA|TERTULIS DI SINI" p={[0, 2.55, -0.95]} w={1.7} h={0.62} bg="#232946" fg="#ffe9a0" />
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name} = shotAt(f);
  switch (name) {
    case 'tolak': return <Bridge f={f} mode="day">
      <CoinSack p={[0.3, 0.7, 0.24]} s={0.75} />
    </Bridge>;
    case 'bayarcerita': return <Bridge f={f} mode="day" />;
    case 'antre': return <Bridge f={f} mode="day" variant="pasar">
      <group position={[1.58, 0, -0.82]}>
        <B c="#5a4028" p={[0, 0.7, 0]} s={[0.09, 1.4, 0.09]} />
        <Sign text="JALAN MEMUTAR|5 MENIT →" p={[0, 1.62, 0.03]} w={1.3} h={0.62} bg="#2f6f73" fg="#fff4d6" r={[0, -0.18, 0]} />
      </group>
      <Chicken p={[2.35, 0.02, 0.12]} f={f} s={0.9} />
    </Bridge>;
    case 'palangturun': return <Bridge f={f} mode="day" variant="pos">
      <Chicken p={[1.7, 0.02, 0.15]} f={f} />
    </Bridge>;
    case 'ibucerita': return <Bridge f={f} mode="day" variant="kandang">
      <Chicken p={[0.98, 0.02, 0.38]} f={f} s={1.35} />
    </Bridge>;
    case 'ibulewat': return <Bridge f={f} mode="day" variant="pos">
      <B c="#8a6a48" p={[-1.1, 0.22, -0.65]} s={[0.62, 0.45, 0.55]} />
      <B c="#75582e" p={[-1.1, 0.46, -0.65]} s={[0.66, 0.05, 0.59]} />
      <Chicken p={[0.4, 0.02, 0.22]} f={f + 30} />
    </Bridge>;
    case 'anakcerita': return <Bridge f={f} mode="day" variant="pohon">
      <Kite p={[1.55, 2.05, -1.3]} f={f} s={1.15} />
      <B c="#fdf6e0" p={[1.25, 1.3, -0.9]} s={[0.02, 1.5, 0.02]} r={[0, 0, 0.62]} />
    </Bridge>;
    case 'tertawa': return <Bridge f={f} mode="day" variant="pohon">
      <Kite p={[1.55, 2.05, -1.3]} f={f} s={1.15} />
      <Sparkles p={[-0.4, 1.55, 0.1]} f={f} n={6} s={0.55} />
    </Bridge>;
    case 'kutip': return <Bridge f={f} mode="day" variant="pintu" />;
    case 'koin': return <Bridge f={f} mode="day">
      <CoinSack p={[0.3, 0.7, 0.24]} s={0.9} />
      {[0.45, 0.62, 0.9].map((x, i) => <C key={i} c="#ffd23e" p={[x, 0.04, 0.28 + i * 0.07]} s={[0.09, 0.03, 0.09]} />)}
    </Bridge>;
    case 'tulismalam': return <Bridge f={f} mode="night" variant="interior">
      <Desk f={f} pageTitle="CERITA HARI INI" pageRows={['Ayam ibu penjual…', 'Layang-layang anak…', 'Rahasia pedagang…']} />
      <Sign text="MALAM: MENULIS" p={[-0.15, 2.6, -1.0]} w={1.6} h={0.48} bg="#232946" fg="#ffe9a0" />
    </Bridge>;
    case 'buku': return <Bridge f={f} mode="night" variant="interior"><BookInsert f={f} /></Bridge>;
    case 'halaman': return <Bridge f={f} mode="night" variant="interior">
      <B c="#5a4028" p={[0, 0.22, -0.6]} s={[2.7, 0.12, 1.1]} />
      <group position={[0, 1.05, -0.6]} rotation={[0, 0.08, -0.02]}>
        <B c="#6e3b1e" p={[0, 0, -0.04]} s={[1.32, 1.58, 0.09]} />
        <Tex id="page-insert" p={[0, 0, 0.02]} s={[1.22, 1.48]} draw={pageTex('HALAMAN CERITA', ['Ayam yang hilang…', 'Layang-layang putus…', 'Koin yang ditolak…', 'Semua tertulis rapi.'])} basic />
      </group>
      <Chicken p={[-0.95, 1.62 + Math.sin(f * 0.08) * 0.08, -0.35]} f={f} s={0.95} />
      <Kite p={[1.02, 1.95 + Math.sin(f * 0.07 + 2) * 0.08, -0.45]} f={f} s={0.85} />
      <CoinSack p={[1.0, 0.62 + Math.sin(f * 0.09 + 4) * 0.06, -0.3]} s={0.8} />
      <Sparkles p={[0, 1.1, -0.25]} f={f} n={8} s={0.95} />
    </Bridge>;
    case 'nenekseberang': return <Bridge f={f} mode="dusk" variant="desa">
      <Chicken p={[-1.8, 0.02, 0.15]} f={f} s={0.9} />
    </Bridge>;
    case 'nenekcerita': return <Bridge f={f} mode="dusk" variant="desa">
      <Sparkles p={[0.2, 1.5, 0.05]} f={f} n={5} s={0.5} />
    </Bridge>;
    case 'dirinya': return <Bridge f={f} mode="dusk" variant="interior">
      <Desk f={f} pageTitle="CERITA PENJAGA" pageRows={['Penjaga jembatan itu…', 'menunggu cerita…', 'dan kini bercerita.']} />
      <Sign text="HALAMAN TERAKHIR" p={[-0.15, 2.6, -1.0]} w={1.7} h={0.48} bg="#8a4a6e" fg="#ffe9d6" />
    </Bridge>;
    case 'palangangkat': return <Bridge f={f} mode="dusk" variant="desa">
      <Chicken p={[2.2, 0.02, 0.18]} f={f} />
    </Bridge>;
    case 'pulangcerita': return <Bridge f={f} mode="dusk" variant="desa">
      <Kite p={[2.42, 2.15, -1.35]} f={f} s={1.0} />
      <Sparkles p={[0.3, 1.6, 0]} f={f} n={7} s={0.8} />
    </Bridge>;
    default: return <Bridge f={f} mode="day" />;
  }
};
export const SetAfter: React.FC<P> = () => null;
