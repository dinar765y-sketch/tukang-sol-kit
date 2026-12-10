// Set: one shared stage redressed per shot into 11 physically different places.
// Dominant palette KEBAYA UNGU-MAGENTA + HIJAU OJOL + KUNING KUNYIT; golden morning,
// bright city day, warm lobby, purple-orange dusk. Dense layered sets (foreground/mid/
// background, empty band <10%), hero sign centre zone margin >=8%, max 2 readable signs/shot,
// secondary motion every shot (bottles swaying, flags, crowd props, exhaust, steam, petals).
// Kit primitives + canvas only. DOF off in engine (sharp HD everywhere).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '39_nenek_jamu_ojek/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
const UNGU = '#8f3a9a', MAGENTA = '#c22a8a', HIJAU = '#00a651', HIJAU_D = '#007a3d', KUNYIT = '#f2a81c',
  KREM = '#fdf3d8', WOOD = '#8a5a2e', WOOD_D = '#5a3616', ASPAL = '#3a3f4a';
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

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = UNGU, fg = '#ffffff', r}) => {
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
const skyGolden = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5a7ad8'); gr.addColorStop(0.5, '#f2a65a'); gr.addColorStop(0.85, '#ffd98a'); gr.addColorStop(1, '#fff3c8');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff3c8'; g.beginPath(); g.arc(w * 0.82, h * 0.7, h * 0.11, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,240,210,.85)';
  for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(R(i + 5) * w, h * (0.12 + R(i + 9) * 0.3), 90 + R(i) * 90, 15, 0, 0, 7); g.fill(); }
};
const skyDay = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1e8ad8'); gr.addColorStop(0.6, '#8fd4f0'); gr.addColorStop(1, '#e8f8d8');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.95)';
  for (let i = 0; i < 7; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.4, s = 36 + R(i + 7) * 64;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.34, 0, 0, 7); g.fill(); } }
};
const skyDusk = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3a2a6e'); gr.addColorStop(0.55, '#a84a7a'); gr.addColorStop(0.85, '#f2761b'); gr.addColorStop(1, '#ffc61a');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#ffe98a'; g.beginPath(); g.arc(w * 0.2, h * 0.78, h * 0.1, 0, 7); g.fill();
  g.fillStyle = '#ffffff';
  for (let i = 0; i < 50; i++) g.fillRect(R(i + 11) * w, R(i + 31) * h * 0.45, 3, 3);
};
const wallPaint = (base: string, stripe: string, low: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 86) { g.fillStyle = stripe; g.globalAlpha = 0.25; g.fillRect(x, 0, 34, h * 0.74); g.globalAlpha = 1; }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(60,40,20,${0.04 + R(i) * 0.08})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h * 0.7, 24 + R(i + 9) * 80, 10 + R(i + 3) * 30, 0, 0, 7); g.fill(); }
  g.fillStyle = low; g.fillRect(0, h * 0.74, w, h * 0.26);
};
const grassPaint = (base: string, speck: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 500; i++) { g.fillStyle = speck; g.globalAlpha = 0.15 + R(i) * 0.3;
    g.beginPath(); g.ellipse(R(i + 3) * w, R(i + 7) * h, 6 + R(i) * 30, 4 + R(i + 2) * 12, R(i) * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1;
  for (let i = 0; i < 60; i++) { g.fillStyle = [KUNYIT, '#ffffff', MAGENTA][i % 3];
    g.beginPath(); g.arc(R(i + 51) * w, R(i + 71) * h, 4, 0, 7); g.fill(); }
};
const dirtPaint = (base: string, speck: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 300; i++) { g.fillStyle = speck; g.globalAlpha = 0.12 + R(i) * 0.25;
    g.beginPath(); g.ellipse(R(i + 3) * w, R(i + 7) * h, 8 + R(i) * 42, 5 + R(i + 2) * 16, R(i) * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1;
};
const roadPaint = (g: G, w: number, h: number) => {
  g.fillStyle = ASPAL; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 400; i++) { g.fillStyle = i % 2 ? '#454b58' : '#31363f'; g.globalAlpha = 0.3;
    g.beginPath(); g.ellipse(R(i + 3) * w, R(i + 7) * h, 8 + R(i) * 36, 4 + R(i + 2) * 12, 0, 0, 7); g.fill(); }
  g.globalAlpha = 1; g.fillStyle = '#ffd94a';
  for (let x = 0; x < w; x += 170) g.fillRect(x, h * 0.48, 95, 14);
  g.fillStyle = '#ffffff'; g.fillRect(0, h * 0.06, w, 10); g.fillRect(0, h * 0.9, w, 10);
};
const tilesPaint = (c1: string, c2: string) => (g: G, w: number, h: number) => {
  const n = 8, tw = w / n, th = h / n;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? c1 : c2; g.fillRect(x * tw, y * th, tw, th); }
  g.strokeStyle = 'rgba(90,70,50,.4)'; g.lineWidth = 3;
  for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * tw, 0); g.lineTo(i * tw, h); g.stroke(); g.beginPath(); g.moveTo(0, i * th); g.lineTo(w, i * th); g.stroke(); }
};
const riverPaint = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1a8ab0'); gr.addColorStop(1, '#2ab8d8');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.75)';
  for (let i = 0; i < 70; i++) g.fillRect(R(i + 2) * w, R(i + 6) * h, 30 + R(i) * 90, 6);
  g.fillStyle = 'rgba(20,90,140,.5)';
  for (let i = 0; i < 40; i++) g.fillRect(R(i + 21) * w, R(i + 26) * h, 40 + R(i) * 70, 8);
};
// phone screen painters (ECU evidence inserts)
const phoneBase = (g: G, w: number, h: number, title: string, col: string) => {
  g.fillStyle = '#f4f8f4'; g.fillRect(0, 0, w, h);
  g.fillStyle = col; g.fillRect(0, 0, w, h * 0.16);
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `bold ${h * 0.085}px Arial, sans-serif`; g.fillText(title, w / 2, h * 0.085, w * 0.92);
};
const screenOrder = (g: G, w: number, h: number) => {
  phoneBase(g, w, h, 'OJOL ANTAR', HIJAU);
  g.fillStyle = UNGU; g.beginPath(); g.arc(w / 2, h * 0.38, h * 0.13, 0, 7); g.fill();
  g.fillStyle = '#ffffff'; g.font = `bold ${h * 0.11}px Arial`; g.fillText('!', w / 2, h * 0.39);
  g.fillStyle = '#22301f'; g.font = `bold ${h * 0.1}px Arial`; g.fillText('ORDER MASUK!', w / 2, h * 0.6, w * 0.94);
  g.fillStyle = '#5a6a58'; g.font = `bold ${h * 0.062}px Arial`;
  g.fillText('JAMU KUNYIT x2', w / 2, h * 0.72, w * 0.9);
  g.fillText('ANTAR: KANTOR', w / 2, h * 0.81, w * 0.9);
  g.fillStyle = HIJAU; g.fillRect(w * 0.14, h * 0.88, w * 0.72, h * 0.09);
  g.fillStyle = '#ffffff'; g.font = `bold ${h * 0.06}px Arial`; g.fillText('TERIMA', w / 2, h * 0.928);
};
const screenMap = (g: G, w: number, h: number) => {
  phoneBase(g, w, h, 'PETA APLIKASI', HIJAU);
  g.fillStyle = '#dcefd2'; g.fillRect(0, h * 0.16, w, h * 0.84);
  g.strokeStyle = '#ffffff'; g.lineWidth = h * 0.035;
  for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(0, h * (0.28 + i * 0.16)); g.lineTo(w, h * (0.22 + i * 0.17)); g.stroke();
    g.beginPath(); g.moveTo(w * (0.15 + i * 0.2), h * 0.16); g.lineTo(w * (0.05 + i * 0.22), h); g.stroke(); }
  g.strokeStyle = '#2a9ad8'; g.lineWidth = h * 0.045; g.beginPath();
  g.moveTo(w * 0.12, h * 0.9); g.lineTo(w * 0.4, h * 0.62); g.lineTo(w * 0.32, h * 0.4); g.lineTo(w * 0.68, h * 0.3); g.stroke();
  g.fillStyle = '#c22a2a'; g.font = `bold ${h * 0.075}px Arial`; g.fillText('JALAN DITUTUP', w / 2, h * 0.95, w * 0.94);
};
const screenRating = (g: G, w: number, h: number) => {
  phoneBase(g, w, h, 'RATING NENEK', UNGU);
  g.fillStyle = UNGU; g.beginPath(); g.arc(w / 2, h * 0.36, h * 0.12, 0, 7); g.fill();
  g.fillStyle = '#ffffff'; g.font = `bold ${h * 0.07}px Arial`; g.fillText('JAMU', w / 2, h * 0.36);
  g.fillStyle = '#22301f'; g.font = `bold ${h * 0.085}px Arial`; g.fillText('NENEK JAMU', w / 2, h * 0.56, w * 0.94);
  g.fillStyle = '#5a6a58'; g.font = `bold ${h * 0.058}px Arial`;
  g.fillText('PALING CEPAT!', w / 2, h * 0.66, w * 0.9);
  g.fillText('1.000 ORDER', w / 2, h * 0.75, w * 0.9);
};
const noteTex = (col: string, val: string) => (g: G, w: number, h: number) => {
  g.fillStyle = col; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 8; g.strokeRect(18, 18, w - 36, h - 36);
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `bold ${h * 0.34}px Arial`; g.fillText(val, w / 2, h * 0.42);
  g.font = `bold ${h * 0.16}px Arial`; g.fillText('RUPIAH', w / 2, h * 0.74);
};
// ---------- shared props ----------
const Birds: React.FC<{f: number}> = ({f}) => (<group>
  {[-1.8, -0.5, 1.1].map((x, i) => <group key={i} position={[x + Math.sin(f * 0.03 + i * 2) * 0.22, 3.55 + i * 0.22, -2.7]}>
    <B c="#3a2a1a" p={[-0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, 0.45 + Math.sin(f * 0.35 + i) * 0.2]} />
    <B c="#3a2a1a" p={[0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, -0.45 - Math.sin(f * 0.35 + i) * 0.2]} />
  </group>)}
</group>);
const Petals: React.FC<{f: number; n?: number; cols?: string[]}> = ({f, n = 8, cols = [MAGENTA, KUNYIT, '#ffffff']}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.006 + i / n) % 1;
    return <S key={i} c={cols[i % cols.length]} p={[-2 + ((i * 0.61 + f * 0.008) % 4), 2.6 - u * 2.3, -0.5 + (i % 3) * 0.5]} s={[0.055, 0.03, 0.02]} r={[0, 0, f * 0.08 + i]} />; })}
</group>);
const Steam: React.FC<{p: V; f: number; big?: number}> = ({p, f, big = 1}) => (<group position={p}>
  {Array.from({length: 6}, (_, i) => { const u = ((f * 0.014 + i / 6) % 1);
    return <Glow key={i} c="#ffffff" p={[Math.sin(f * 0.07 + i * 2.1) * 0.1 * big, u * 0.6 * big, 0.03]} s={(0.035 + u * 0.09) * big} />; })}
</group>);
const Flags: React.FC<{f: number; y?: number}> = ({f, y = 3.0}) => (<group>
  {Array.from({length: 11}, (_, i) => <Cone key={i} c={[MAGENTA, KUNYIT, HIJAU, '#f2761b'][i % 4]}
    p={[-2.2 + i * 0.44, y - Math.sin(i / 10 * Math.PI) * 0.3, -1.45]} s={[0.16, 0.3, 0.03]} r={[Math.PI, 0, Math.sin(f * 0.1 + i) * 0.18]} />)}
</group>);
const Tree: React.FC<{p: V; s?: number; c?: string; fruit?: string}> = ({p, s = 1, c = '#1e6a2e', fruit}) => (<group position={p} scale={[s, s, s]}>
  <C c="#6a4526" p={[0, 0.7, 0]} s={[0.14, 1.4, 0.14]} />
  <S c={c} p={[0, 1.75, 0]} s={[0.75, 0.65, 0.6]} />
  <S c="#2f9a3a" p={[-0.5, 1.4, 0.1]} s={[0.45, 0.4, 0.4]} />
  <S c={c} p={[0.52, 1.45, -0.05]} s={[0.48, 0.42, 0.4]} />
  {fruit && Array.from({length: 8}, (_, i) =>
    <Glow key={i} c={fruit} p={[(R(i + 3) - 0.5) * 1.1, 1.35 + R(i + 9) * 0.6, 0.42]} s={0.06} />)}
</group>);
const Flower: React.FC<{p: V; c: string; s?: number}> = ({p, c, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <C c="#1e6a2e" p={[0, 0.22, 0]} s={[0.025, 0.44, 0.025]} />
  <S c="#2f9a3a" p={[0.09, 0.18, 0]} s={[0.1, 0.04, 0.05]} r={[0, 0, -0.5]} />
  {[0, 1, 2, 3, 4].map((i) => { const a = i / 5 * Math.PI * 2;
    return <S key={i} c={c} p={[Math.cos(a) * 0.11, 0.48, Math.sin(a) * 0.06 + 0.03]} s={[0.085, 0.085, 0.04]} />; })}
  <Glow c={KUNYIT} p={[0, 0.48, 0.07]} s={0.06} />
</group>);
const FgBush: React.FC<{cols?: string[]}> = ({cols = [MAGENTA, KUNYIT, '#f2761b']}) => (<group>
  <group position={[-0.98, -0.22, 1.2]}>
    <Flower p={[0, 0, 0]} c={cols[0]} s={1.15} /><Flower p={[0.42, 0, 0.15]} c={cols[1]} s={0.95} />
    <S c="#1e6a2e" p={[0.1, 0.18, -0.1]} s={[0.42, 0.3, 0.3]} />
  </group>
  <group position={[1.0, -0.22, 1.2]}>
    <Flower p={[0, 0, 0]} c={cols[2]} s={1.1} /><Flower p={[-0.4, 0, 0.12]} c={cols[0]} s={0.9} />
    <S c="#2f9a3a" p={[-0.05, 0.16, -0.1]} s={[0.4, 0.28, 0.3]} />
  </group>
</group>);
const Sky: React.FC<{kind: 'golden' | 'day' | 'dusk'}> = ({kind}) => (<group>
  <Tex id={'sky-' + kind} p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={kind === 'golden' ? skyGolden : kind === 'dusk' ? skyDusk : skyDay} basic />
  {kind === 'day' && <><Glow c="#ffd98a" p={[2.7, 3.9, -3.3]} s={0.42} /><Glow c="#fff3c8" p={[2.7, 3.9, -3.25]} s={0.3} /></>}
</group>);
const Floor: React.FC<{id: string; draw: (g: G, w: number, h: number) => void}> = ({id, draw}) =>
  <Tex id={id} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={draw} />;
const Hills: React.FC<{c1?: string; c2?: string}> = ({c1 = '#1e6a2e', c2 = '#2f9a3a'}) => (<group>
  <S c={c1} p={[-2.9, 0.45, -2.8]} s={[2.0, 1.0, 0.7]} />
  <S c={c2} p={[3.0, 0.4, -2.8]} s={[1.9, 0.9, 0.7]} />
  <S c={c2} p={[0.2, 0.3, -3.0]} s={[2.4, 0.75, 0.6]} />
</group>);
const LampHang: React.FC<{p: V; f: number; c?: string}> = ({p, f, c = UNGU}) => (<group position={p}>
  <C c="#2e3138" p={[0, 0.42, 0]} s={[0.025, 0.85, 0.025]} />
  <Cone c={c} p={[0, 0, 0]} s={[0.36, 0.28, 0.36]} />
  <Glow c="#ffd98a" p={[0, -0.14, 0.03]} s={0.13 + 0.012 * Math.sin(f * 0.2)} />
</group>);
/** jamu bottle with coloured liquid + label */
const Bottle: React.FC<{p: V; s?: number; col: string; label?: string; r?: V}> = ({p, s = 1, col, label, r}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <C c={col} p={[0, 0, 0]} s={[0.13, 0.4, 0.13]} />
  <Cone c={col} p={[0, 0.27, 0]} s={[0.12, 0.15, 0.12]} />
  <C c={MAGENTA} p={[0, 0.38, 0]} s={[0.07, 0.08, 0.07]} />
  <Glow c="#ffffff" p={[-0.06, 0.06, 0.11]} s={0.03} />
  {label && <Sign text={label} p={[0, -0.02, 0.135]} w={0.22} h={0.18} bg={KREM} fg="#5a1a6a" />}
</group>);
const BOTTLE_COLS = [KUNYIT, '#e8d8a8', '#e87a1c', '#3a9a4a', '#8a4a1c', '#c22a5a', '#f2c61a', '#5a8a2a'];
/** bakul: woven basket on grandma's back, 8 colourful bottles swaying */
const Bakul: React.FC<{p: V; f: number; s?: number; tilt?: number}> = ({p, f, s = 1, tilt = 0}) => (<group position={p} rotation={[0, 0, tilt + Math.sin(f * 0.22) * 0.05]} scale={[s * 0.82, s * 0.82, s * 0.82]}>
  <C c="#c98d54" p={[0, 0, 0]} s={[0.34, 0.42, 0.3]} />
  <Tor c="#a8703a" p={[0, 0.2, 0]} s={0.33} r={[Math.PI / 2, 0, 0]} />
  <Tor c="#a8703a" p={[0, -0.05, 0]} s={0.335} r={[Math.PI / 2, 0, 0]} />
  <B c={MAGENTA} p={[0, 0.12, 0.3]} s={[0.5, 0.09, 0.03]} />
  {BOTTLE_COLS.map((c, i) => <Bottle key={i} col={c} s={0.6}
    p={[-0.21 + (i % 4) * 0.14, 0.34 + Math.sin(f * 0.3 + i * 1.7) * 0.025, -0.1 + Math.floor(i / 4) * 0.2]}
    r={[0, 0, Math.sin(f * 0.26 + i * 2.1) * 0.09]} />)}
</group>);
/** magenta selendang sash across grandma's torso */
const Sash: React.FC<{p: V}> = ({p}) => <B c={MAGENTA} p={p} s={[0.06, 0.42, 0.04]} r={[0, 0, 0.62]} />;
/** green ojol scooter, side view facing +x (dir flips), delivery box + exhaust puffs */
const Motor: React.FC<{p: V; f: number; dir?: 1 | -1; lean?: number}> = ({p, f, dir = 1, lean = 0}) => (<group position={p} rotation={[0, dir === 1 ? 0 : Math.PI, lean]}>
  <Tor c="#22242a" p={[0.52, 0.3, 0]} s={0.27} />
  <Tor c="#22242a" p={[-0.52, 0.3, 0]} s={0.27} />
  <C c="#c8ced8" p={[0.52, 0.3, 0]} s={[0.09, 0.09, 0.09]} r={[Math.PI / 2, 0, 0]} />
  <C c="#c8ced8" p={[-0.52, 0.3, 0]} s={[0.09, 0.09, 0.09]} r={[Math.PI / 2, 0, 0]} />
  <B c={HIJAU} p={[0.02, 0.48, 0]} s={[0.95, 0.2, 0.3]} r={[0, 0, 0.06]} />
  <B c={HIJAU_D} p={[0.48, 0.72, 0]} s={[0.34, 0.62, 0.34]} r={[0, 0, -0.28]} />
  <Glow c="#fff3c8" p={[0.68, 0.92, 0]} s={0.11} />
  <C c="#2e3138" p={[0.42, 1.02, 0]} s={[0.035, 0.42, 0.035]} r={[0, 0, 0.5]} />
  <B c="#22242a" p={[-0.12, 0.78, 0]} s={[0.72, 0.13, 0.34]} />
  <B c={HIJAU} p={[-0.78, 0.98, 0]} s={[0.52, 0.52, 0.52]} />
  <Sign text="OJOL" p={[-0.78, 0.98, 0.27]} w={0.44} h={0.3} bg={HIJAU_D} />
  <C c="#9aa2ae" p={[-0.62, 0.34, 0.14]} s={[0.07, 0.5, 0.07]} r={[0, 0, Math.PI / 2 - 0.15]} />
  {Array.from({length: 5}, (_, i) => { const u = ((f * 0.03 + i / 5) % 1);
    return <Glow key={i} c="#e8ecef" p={[-0.95 - u * 0.55, 0.32 + u * 0.22, 0.14]} s={0.05 + u * 0.09} />; })}
</group>);
/** green helmet on driver's head (head centre approx seat p + 1.32) */
const Helmet: React.FC<{p: V; tilt?: number}> = ({p, tilt = 0}) => (<group position={p} rotation={[0, 0, tilt]}>
  <S c={HIJAU} p={[0, 0.05, 0]} s={[0.2, 0.17, 0.2]} />
  <B c={HIJAU_D} p={[0.13, -0.02, 0]} s={[0.2, 0.04, 0.25]} />
  <B c="#ffffff" p={[0, 0.13, 0.16]} s={[0.24, 0.07, 0.08]} />
</group>);
/** big phone for ECU inserts */
const Phone: React.FC<{p: V; screen: (g: G, w: number, h: number) => void; id: string; r?: V; s?: number}> = ({p, screen, id, r, s = 1}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <B c="#22242a" p={[0, 0, -0.04]} s={[0.92, 1.72, 0.09]} />
  <Tex id={id} p={[0, 0, 0.02]} s={[0.82, 1.6]} draw={screen} basic />
  <Glow c="#ffffff" p={[0, -0.78, 0.02]} s={0.035} />
</group>);
// ---------- location dressing ----------
const Buildings: React.FC<{cols?: string[]}> = ({cols = ['#fdeec8', '#d8ecfa', '#ffe0ec', '#e0f4d8']}) => (<group>
  {[[-2.5, 2.6], [-1.25, 3.4], [0.05, 2.9], [1.35, 3.7], [2.6, 2.7]].map(([x, hh], i) => <group key={i} position={[x, 0, -2.35]}>
    <B c={cols[i % cols.length]} p={[0, hh / 2, 0]} s={[1.15, hh, 0.5]} />
    <B c={[UNGU, HIJAU_D, MAGENTA, '#c6530d'][i % 4]} p={[0, hh + 0.09, 0]} s={[1.3, 0.18, 0.7]} />
    {Array.from({length: 6}, (_, k) => <B key={k} c={k % 3 ? '#bff0fa' : '#ffe98a'}
      p={[-0.32 + (k % 2) * 0.64, 0.65 + Math.floor(k / 2) * (hh / 3.4), 0.27]} s={[0.34, 0.42, 0.04]} />)}
  </group>)}
</group>);
const Road: React.FC<{sign: string; f: number; dusk?: boolean; signBg?: string}> = ({sign, f, dusk, signBg = UNGU}) => (<group>
  <Sky kind={dusk ? 'dusk' : 'golden'} /><Birds f={f} /><Buildings />
  <Floor id="floor-road" draw={roadPaint} />
  <B c="#c8ccd4" p={[0, 0.05, -1.62]} s={[7.2, 0.1, 0.55]} />
  <group position={[0.1, 0, -1.78]}>
    <C c="#2e3138" p={[-0.62, 1.2, 0]} s={[0.04, 2.4, 0.04]} /><C c="#2e3138" p={[0.62, 1.2, 0]} s={[0.04, 2.4, 0.04]} />
    <Sign text={sign} p={[0, 2.2, 0.03]} w={1.35} h={0.44} bg={signBg} />
  </group>
  <Tree p={[-2.65, 0, -1.15]} s={1.05} fruit={MAGENTA} /><Tree p={[2.8, 0, -1.1]} s={0.95} />
  <Flags f={f} y={3.15} />
  <Petals f={f} n={6} />
</group>);
const Houses: React.FC<{f: number}> = ({f}) => (<group>
  <Sky kind="day" /><Birds f={f} /><Hills />
  <Floor id="floor-dirt" draw={dirtPaint('#c8a878', '#8a6a48')} />
  <B c="#a87f52" p={[0, 0.04, -0.3]} s={[6.8, 0.08, 1.6]} />
  {[[-2.05, '#fdeec8', MAGENTA], [-0.6, '#e8f4d8', HIJAU_D], [0.95, '#ffe9b8', UNGU], [2.35, '#f7d9a8', '#c6530d']].map(([x, wall, roof], i) =>
    <group key={i} position={[x as number, 0, -2.0]}>
      <B c={wall as string} p={[0, 0.85, 0]} s={[1.3, 1.7, 0.5]} />
      <B c={roof as string} p={[0, 1.85, 0]} s={[1.55, 0.18, 0.85]} r={[0, 0, i % 2 ? 0.09 : -0.09]} />
      <B c={WOOD_D} p={[-0.3, 0.6, 0.28]} s={[0.45, 1.2, 0.05]} />
      <B c="#bff0fa" p={[0.34, 1.15, 0.28]} s={[0.45, 0.55, 0.05]} />
    </group>)}
  <Tree p={[-2.7, 0, -1.05]} s={1.05} fruit={KUNYIT} /><Tree p={[2.8, 0, -1.0]} s={0.95} />
  <Petals f={f} n={6} />
</group>);
const Market: React.FC<{sign: string; f: number}> = ({sign, f}) => (<group>
  <Sky kind="day" /><Birds f={f} />
  <Tex id="wall-pasar" p={[0, 1.6, -2.35]} s={[8.4, 3.2]} draw={wallPaint('#ffe9c8', MAGENTA, '#c98d54')} />
  <Floor id="floor-dirt" draw={dirtPaint('#c8a878', '#8a6a48')} />
  <Sign text={sign} p={[0.1, 2.42, -2.0]} w={1.5} h={0.46} bg={MAGENTA} />
  {[-1.8, 0.05, 1.9].map((x, i) => <group key={i} position={[x, 0, -1.45]}>
    <B c={WOOD} p={[0, 0.52, 0]} s={[1.55, 0.1, 0.85]} />
    {[[-0.68, -0.32], [0.68, -0.32], [-0.68, 0.32], [0.68, 0.32]].map(([lx, lz], k) => <B key={k} c={WOOD_D} p={[lx, 0.26, lz]} s={[0.07, 0.52, 0.07]} />)}
    <C c={WOOD_D} p={[0, 1.2, 0]} s={[0.035, 1.35, 0.035]} />
    <Cone c={[MAGENTA, KUNYIT, HIJAU][i]} p={[0, 1.95, 0]} s={[1.1, 0.44, 1.1]} />
    {Array.from({length: 6}, (_, k) => <S key={k} c={['#f2761b', '#7ec83a', '#c22a2a', KUNYIT][k % 4]}
      p={[-0.55 + (k % 3) * 0.5, 0.68, -0.18 + Math.floor(k / 3) * 0.36]} s={[0.17, 0.13, 0.17]} />)}
  </group>)}
  <Flags f={f} y={3.05} /><Petals f={f} n={5} />
</group>);
const Stall: React.FC<{sign: string; f: number; bg?: string}> = ({sign, f, bg = WOOD_D}) => (<group>
  <Sky kind="day" /><Birds f={f} /><Hills />
  <Floor id="floor-dirt" draw={dirtPaint('#c8a878', '#8a6a48')} />
  <group position={[0, 0, -1.7]}>
    <B c="#f7e2b8" p={[0, 1.05, 0]} s={[3.6, 2.1, 0.45]} />
    {Array.from({length: 8}, (_, i) => <B key={i} c={i % 2 ? KREM : MAGENTA} p={[-1.75 + i * 0.5, 2.32, 0.32]} s={[0.5, 0.06, 1.0]} r={[0.42, 0, 0]} />)}
    <Sign text={sign} p={[-0.35, 1.78, 0.26]} w={1.6} h={0.48} bg={bg} />
    <B c={WOOD} p={[0, 0.72, 0.45]} s={[3.2, 0.1, 0.7]} />
    {Array.from({length: 7}, (_, i) => <Bottle key={i} col={BOTTLE_COLS[i]} p={[-1.25 + i * 0.42, 0.98, 0.5]} s={0.8} />)}
    <B c="#bff0fa" p={[1.35, 1.35, 0.24]} s={[0.65, 0.7, 0.04]} />
  </group>
  <Tree p={[-2.6, 0, -1.0]} s={1.05} fruit={KUNYIT} /><Tree p={[2.7, 0, -1.05]} s={0.95} />
  <Flags f={f} y={3.1} /><Petals f={f} n={6} />
</group>);
const Park: React.FC<{sign: string; f: number; dusk?: boolean}> = ({sign, f, dusk}) => (<group>
  <Sky kind={dusk ? 'dusk' : 'day'} /><Birds f={f} /><Hills c1={dusk ? '#3a4a3a' : '#1e6a2e'} c2={dusk ? '#4a5a42' : '#2f9a3a'} />
  <Floor id={dusk ? 'floor-grass-dusk' : 'floor-grass'} draw={grassPaint(dusk ? '#3a6a34' : '#5aa83a', dusk ? '#2a4a26' : '#3a7a2a')} />
  <B c="#c8a878" p={[0, 0.04, -0.25]} s={[6.8, 0.08, 1.35]} />
  <group position={[0.6, 0, -1.8]}>
    <C c={WOOD_D} p={[-0.55, 0.9, 0]} s={[0.04, 1.8, 0.04]} /><C c={WOOD_D} p={[0.55, 0.9, 0]} s={[0.04, 1.8, 0.04]} />
    <Sign text={sign} p={[0, 1.92, 0.03]} w={1.45} h={0.46} bg={HIJAU_D} />
  </group>
  <Tree p={[-2.6, 0, -1.1]} s={1.15} fruit={MAGENTA} /><Tree p={[2.75, 0, -1.05]} s={1.0} fruit={KUNYIT} />
  {Array.from({length: 14}, (_, i) => <Flower key={i} p={[-2.4 + i * 0.37, 0, -1.25 + (i % 2) * 0.35]} c={[MAGENTA, KUNYIT, '#ffffff'][i % 3]} s={0.9} />)}
  <Flags f={f} y={3.1} /><Petals f={f} n={8} />
</group>);
const Interior: React.FC<{sign: string; f: number; wall: string; stripe: string}> = ({sign, f, wall, stripe}) => (<group>
  <Tex id={'wall-' + sign} p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint(wall, stripe, '#a8703a')} />
  <Floor id="floor-tiles" draw={tilesPaint('#f2e2c8', '#d8b888')} />
  <Sign text={sign} p={[-0.2, 2.55, -1.85]} w={1.6} h={0.48} bg={UNGU} />
  <group position={[1.8, 1.7, -1.88]}>
    <B c={WOOD_D} p={[0, 0, -0.02]} s={[1.15, 1.25, 0.07]} />
    <B c="#bff0fa" p={[0, 0, 0.02]} s={[1.0, 1.1, 0.03]} />
    <S c="#2f9a3a" p={[-0.25, -0.35, 0.05]} s={[0.4, 0.3, 0.05]} /><Glow c={KUNYIT} p={[0.28, 0.32, 0.06]} s={0.13} />
    <B c={WOOD_D} p={[0, 0, 0.06]} s={[0.06, 1.1, 0.03]} />
  </group>
  <group position={[-2.0, 0, -1.5]}>
    {[0.85, 1.5, 2.15].map((y, i) => <B key={i} c={WOOD} p={[0, y, 0]} s={[1.3, 0.07, 0.5]} />)}
    {Array.from({length: 9}, (_, i) => <Bottle key={i} col={BOTTLE_COLS[i % 8]} p={[-0.42 + (i % 3) * 0.42, 1.12 + Math.floor(i / 3) * 0.65, 0.05]} s={0.72} />)}
  </group>
  <LampHang p={[-0.9, 3.05, -0.7]} f={f} /><LampHang p={[1.1, 3.05, -0.7]} f={f + 9} c={MAGENTA} />
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t, lf} = shotAt(f);
  const bob = Math.abs(Math.sin(lf * 0.34)) * 0.06;
  const ease = 1 - (1 - t) * (1 - t);
  const runX = (x0: number, x1: number) => x0 + (x1 - x0) * ease;
  const glass = (x: number, y: number, z: number) => (<group position={[x, y + Math.sin(f * 0.12) * 0.04, z]} scale={[0.58, 0.58, 0.58]}>
    <C c={KUNYIT} p={[0, 0, 0]} s={[0.14, 0.3, 0.14]} />
    <C c="#fff3c8" p={[0, 0.16, 0]} s={[0.15, 0.04, 0.15]} />
    <C c={MAGENTA} p={[0.08, 0.3, 0]} s={[0.025, 0.34, 0.025]} r={[0, 0, -0.3]} />
    <Steam p={[0, 0.22, 0.05]} f={f} big={0.8} />
  </group>);
  switch (name) {
    case 'balapjalan': {
      const cx = runX(-1.35, 0.3), dx = runX(-1.05, 0.42);
      return <group>
        <Road sign="JAMU NENEK" f={f} />
        <Motor p={[dx, 0, -0.9]} f={f} /><Helmet p={[dx + 0.02, 1.74, -0.9]} />
        <Bakul p={[cx - 0.34, 0.98 + bob, 0.05]} f={f} tilt={-0.18} /><Sash p={[cx + 0.02, 0.74 + bob, 0.23]} />
        <FgBush />
      </group>; }
    case 'balapmuka': {
      const cx = runX(-1.1, 0.35), dx = runX(-1.75, -0.35);
      return <group>
        <Road sign="BALAPAN PAGI" f={f} signBg={MAGENTA} />
        <Motor p={[dx, 0, -1.0]} f={f} /><Helmet p={[dx + 0.02, 1.74, -1.0]} tilt={0.15} />
        <Bakul p={[cx - 0.34, 0.98 + bob, -0.1]} f={f} tilt={-0.18} /><Sash p={[cx + 0.02, 0.74 + bob, 0.08]} />
        <FgBush cols={[KUNYIT, MAGENTA, HIJAU]} />
      </group>; }
    case 'aplikasi': {
      const cx = runX(-1.6, 0.95);
      const bgx = -2.6 + ((f * 0.045) % 5.6);
      return <group>
        <Road sign="HALTE OJOL" f={f} signBg={HIJAU_D} />
        <Motor p={[-0.62, 0, -0.85]} f={f} /><Helmet p={[-0.52, 1.74, -0.85]} />
        <Phone p={[-0.05, 1.25, -0.55]} screen={screenOrder} id="scr-order-sm" r={[0, -0.2, 0.08]} s={0.52} />
        <group position={[bgx, 0, -1.55]} scale={[0.8, 0.8, 0.8]}><Motor p={[0, 0, 0]} f={f + 7} /></group>
        <Bakul p={[cx - 0.34, 0.98 + bob, 0.18]} f={f} tilt={-0.18} /><Sash p={[cx + 0.02, 0.74 + bob, 0.36]} />
        <FgBush />
      </group>; }
    case 'antre':
      return <group>
        <Houses f={f} />
        <group position={[0.15, 0, -1.7]}>
          <C c={WOOD_D} p={[0, 1.05, 0]} s={[0.04, 2.1, 0.04]} />
          <Sign text="JAMU NENEK" p={[0, 2.2, 0.03]} w={1.35} h={0.42} bg={UNGU} />
        </group>
        <Bakul p={[-0.98, 1.0, -0.25]} f={f} /><Sash p={[-0.62, 0.74, 0.0]} />
        {glass(-0.18, 1.18, 0.05)}
        <FgBush />
      </group>;
    case 'hpmasuk': {
      const vib = Math.sin(f * 0.9) * 0.02;
      return <group>
        <Interior sign="TERAS NENEK" f={f} wall="#f3e2f4" stripe={MAGENTA} />
        <B c={WOOD} p={[0, 0.42, -0.7]} s={[2.4, 0.13, 0.95]} />
        <Phone p={[vib, 1.12, -0.55]} screen={screenOrder} id="scr-order" r={[0, 0, vib * 2]} />
        {Array.from({length: 6}, (_, i) => { const u = ((f * 0.02 + i / 6) % 1); return <Glow key={i} c={MAGENTA} p={[Math.sin(i * 2.4) * (0.55 + u * 0.25), 1.15 + Math.cos(i * 2.4) * (0.75 + u * 0.2), -0.25]} s={0.045} />; })}
        <Bakul p={[-1.11, 0.85, -0.6]} f={f} s={1.1} />
        <FgBush />
      </group>; }
    case 'angkatbakul': {
      const u = Math.max(0, Math.min(1, (t - 0.08) / 0.34));
      const cx = t < 0.45 ? -0.55 : -0.55 + 1.3 * ((t - 0.45) / 0.55);
      const bx = t < 0.45 ? 0.25 - u * 1.2 : cx - 0.4;
      const by = t < 0.45 ? 0.45 + Math.sin(u * Math.PI) * 0.85 + u * 0.55 : 1.02 + bob;
      return <group>
        <Houses f={f} />
        <group position={[-0.9, 0, -1.7]}>
          <C c={WOOD_D} p={[0, 0.85, 0]} s={[0.04, 1.7, 0.04]} />
          <Sign text="RUMAH NENEK" p={[0, 1.78, 0.03]} w={1.45} h={0.44} bg={UNGU} />
        </group>
        <Bakul p={[bx, by, -0.2]} f={f} tilt={t < 0.45 ? -0.1 : -0.18} />
        <Sash p={[cx + 0.02, 0.74 + (t < 0.45 ? 0 : bob), -0.02]} />
        <FgBush cols={[KUNYIT, MAGENTA, '#f2761b']} />
      </group>; }
    case 'drivergang': {
      const dx = runX(-1.45, 0.45);
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <Floor id="floor-dirt" draw={dirtPaint('#b89868', '#7a5c38')} />
        <B c="#9a7a4e" p={[0, 0.04, -0.45]} s={[7.0, 0.08, 1.5]} />
        {[[-2.2, '#fdeec8', MAGENTA], [-0.75, '#e8f4d8', HIJAU_D], [0.75, '#ffe9b8', UNGU], [2.2, '#f7d9a8', '#c6530d']].map(([x, wall, roof], i) =>
          <group key={i} position={[x as number, 0, -1.85]}>
            <B c={wall as string} p={[0, 1.0, 0]} s={[1.35, 2.0, 0.5]} />
            <B c={roof as string} p={[0, 2.12, 0]} s={[1.6, 0.18, 0.85]} r={[0, 0, i % 2 ? 0.09 : -0.09]} />
            <B c="#bff0fa" p={[0.3, 1.35, 0.28]} s={[0.45, 0.55, 0.05]} />
            <B c={WOOD_D} p={[-0.32, 0.65, 0.28]} s={[0.45, 1.3, 0.05]} />
          </group>)}
        <group position={[0.4, 0, -1.55]}>
          <C c={WOOD_D} p={[0, 0.9, 0]} s={[0.04, 1.8, 0.04]} />
          <Sign text="GANG SEMPIT" p={[0, 1.92, 0.03]} w={1.4} h={0.44} bg={HIJAU_D} />
        </group>
        {/* laundry lines swaying over the alley */}
        {[-1.5, 0.2, 1.7].map((x, i) => <group key={i} position={[x, 2.75 - i * 0.18, -1.1]}>
          <B c="#5a4a3a" p={[0, 0.22, 0]} s={[1.5, 0.025, 0.025]} />
          {[-0.5, 0, 0.5].map((lx, k) => <B key={k} c={[MAGENTA, KUNYIT, '#2a9ad8'][(i + k) % 3]}
            p={[lx, -0.05, 0]} s={[0.36, 0.52, 0.03]} r={[0, 0, Math.sin(f * 0.09 + i + k) * 0.14]} />)}
        </group>)}
        <Motor p={[dx, 0, -0.45]} f={f} lean={Math.sin(f * 0.07) * 0.06} /><Helmet p={[dx + 0.02, 1.74, -0.45]} />
        <FgBush />
      </group>; }
    case 'lompatpasar': {
      const cx = runX(-1.4, 0.45);
      const jump = t > 0.38 && t < 0.68 ? Math.sin((t - 0.38) / 0.3 * Math.PI) * 0.42 : 0;
      return <group>
        <Market sign="PASAR PAGI" f={f} />
        {[[-0.15, '#c98d54'], [0.25, WOOD]].map(([x, c], i) => <group key={i} position={[x as number, 0, -0.35]}>
          <B c={c as string} p={[0, 0.24, 0]} s={[0.55, 0.48, 0.55]} />
          {Array.from({length: 4}, (_, k) => <S key={k} c={['#f2761b', '#7ec83a', '#c22a2a', KUNYIT][k]} p={[-0.14 + (k % 2) * 0.28, 0.55, -0.1 + Math.floor(k / 2) * 0.2]} s={[0.13, 0.11, 0.13]} />)}
        </group>)}
        {/* chickens scattering */}
        {[0.75, 1.15].map((x, i) => <group key={i} position={[x + Math.sin(f * 0.16 + i * 2) * 0.16, Math.abs(Math.sin(f * 0.3 + i)) * 0.09, 0.25]}>
          <S c="#ffffff" p={[0, 0.2, 0]} s={[0.17, 0.15, 0.14]} />
          <S c="#ffffff" p={[0.16, 0.34, 0]} s={[0.09, 0.09, 0.09]} />
          <Cone c="#f2761b" p={[0.27, 0.33, 0]} s={[0.05, 0.12, 0.05]} r={[0, 0, -Math.PI / 2]} />
          <Cone c="#c22a2a" p={[0.14, 0.45, 0]} s={[0.05, 0.1, 0.05]} />
        </group>)}
        <Bakul p={[cx - 0.4, 1.02 + bob + jump, -0.05]} f={f} tilt={-0.2} />
        <Sash p={[cx + 0.02, 0.74 + bob + jump, 0.13]} />
        <FgBush cols={[KUNYIT, '#f2761b', MAGENTA]} />
      </group>; }
    case 'macet':
      return <group>
        <Sky kind="day" /><Birds f={f} /><Hills />
        <Floor id="floor-river" draw={riverPaint} />
        <B c={ASPAL} p={[0, 0.1, -0.55]} s={[7.4, 0.2, 1.9]} />
        {Array.from({length: 9}, (_, i) => <B key={i} c="#ffd94a" p={[-2.6 + i * 0.65, 0.21, -0.55]} s={[0.36, 0.02, 0.09]} />)}
        {[-1.9, -0.95, 0, 0.95, 1.9].map((x, i) => <C key={i} c={MAGENTA} p={[x, 0.75, -1.42]} s={[0.045, 1.1, 0.045]} />)}
        <B c={MAGENTA} p={[0, 1.28, -1.42]} s={[4.4, 0.09, 0.09]} />
        <group position={[0.75, 0, -1.72]}>
          <C c={WOOD_D} p={[-0.5, 0.95, 0]} s={[0.04, 1.9, 0.04]} /><C c={WOOD_D} p={[0.5, 0.95, 0]} s={[0.04, 1.9, 0.04]} />
          <Sign text="JEMBATAN" p={[0, 2.0, 0.03]} w={1.35} h={0.44} bg="#1a6a9a" />
        </group>
        <Motor p={[-0.35, 0.2, -0.55]} f={f} /><Helmet p={[-0.25, 1.94, -0.55]} tilt={0.12} />
        <group position={[0.75, 0.2, -1.05]} scale={[0.92, 0.92, 0.92]}><Motor p={[0, 0, 0]} f={f + 11} /></group>
        <group position={[-1.35, 0.2, -1.1]} scale={[0.92, 0.92, 0.92]}><Motor p={[0, 0, 0]} f={f + 23} /></group>
        {/* honk waves */}
        {Array.from({length: 5}, (_, i) => { const u = ((f * 0.025 + i / 5) % 1); return <Glow key={i} c={KUNYIT} p={[-0.35 + Math.sin(i * 2.1) * (0.4 + u * 0.2), 1.8 + Math.cos(i * 2.1) * 0.35, -0.2]} s={0.04} />; })}
        <FgBush cols={['#ffffff', KUNYIT, MAGENTA]} />
      </group>;
    case 'seberang': {
      const cx = runX(-1.4, 0.4);
      return <group>
        <Sky kind="day" /><Birds f={f} /><Hills />
        <Floor id="floor-river" draw={riverPaint} />
        <B c={ASPAL} p={[0, 0.1, -0.3]} s={[7.4, 0.2, 1.7]} />
        {Array.from({length: 9}, (_, i) => <B key={i} c="#ffffff" p={[-2.6 + i * 0.65, 0.21, -0.3]} s={[0.36, 0.02, 0.09]} />)}
        {[-1.9, -0.95, 0, 0.95, 1.9].map((x, i) => <C key={i} c={HIJAU_D} p={[x, 0.75, -1.12]} s={[0.045, 1.1, 0.045]} />)}
        <B c={HIJAU_D} p={[0, 1.28, -1.12]} s={[4.4, 0.09, 0.09]} />
        <group position={[-0.85, 0, -1.55]}>
          <C c={WOOD_D} p={[0, 0.9, 0]} s={[0.04, 1.8, 0.04]} />
          <Sign text="SUNGAI" p={[0, 1.92, 0.03]} w={1.05} h={0.42} bg="#1a6a9a" />
        </group>
        {Array.from({length: 10}, (_, i) => { const u = ((f * 0.02 + i / 10) % 1);
          return <Glow key={i} c="#ffffff" p={[-2.4 + u * 4.8, 0.12, 0.55 + (i % 3) * 0.3]} s={0.05} />; })}
        <Bakul p={[cx - 0.4, 1.22 + bob, -0.15]} f={f} tilt={-0.18} />
        <Sash p={[cx + 0.02, 1.15 + bob, 0.03]} />
        <FgBush />
      </group>; }
    case 'lobi':
      return <group>
        <Interior sign="LOBI KANTOR" f={f} wall="#e8f0fa" stripe="#2a9ad8" />
        <B c={WOOD} p={[0.1, 0.55, -0.85]} s={[2.2, 0.1, 0.8]} />
        {[[-0.9, -1.15], [1.1, -1.15]].map(([x, z], i) => <B key={i} c={WOOD_D} p={[x, 0.27, z]} s={[0.08, 0.55, 0.08]} />)}
        {BOTTLE_COLS.slice(0, 5).map((c, i) => <Bottle key={i} col={c} p={[-0.55 + i * 0.34, 0.82, -0.8]} s={0.85} />)}
        <Bakul p={[-0.99, 1.0, -0.3]} f={f} /><Sash p={[-0.65, 0.74, -0.05]} />
        {glass(-0.22, 1.18, 0.0)}
        <FgBush cols={[MAGENTA, '#ffffff', KUNYIT]} />
      </group>;
    case 'teguk': {
      const tilt = -0.12 - t * 0.3;
      return <group>
        <Interior sign="JAMU KUNYIT" f={f} wall="#fdf3d8" stripe={KUNYIT} />
        <B c={WOOD} p={[0, 0.42, -0.7]} s={[2.6, 0.13, 0.95]} />
        <group position={[0, 1.05, -0.55]} rotation={[0, 0, tilt]}>
          <C c={KUNYIT} p={[0, 0, 0]} s={[0.34, 0.78, 0.34]} />
          <C c="#fff3c8" p={[0, 0.4, 0]} s={[0.36, 0.07, 0.36]} />
          <C c={MAGENTA} p={[0.18, 0.62, 0]} s={[0.045, 0.7, 0.045]} r={[0, 0, -0.3]} />
          <Sign text="KUNYIT|ASAM" p={[0, -0.05, 0.35]} w={0.52} h={0.4} bg={KREM} fg="#5a1a6a" />
          <Glow c="#ffffff" p={[-0.2, 0.15, 0.27]} s={0.06} />
        </group>
        <Steam p={[0.1, 1.55, -0.4]} f={f} big={1.5} />
        {BOTTLE_COLS.map((c, i) => <Bottle key={i} col={c} p={[-1.05 + (i % 4) * 0.7, 0.72, -0.95 + Math.floor(i / 4) * 0.35]} s={0.95} />)}
        <FgBush />
      </group>; }
    case 'putarpeta': {
      const a = lf * 0.105, dx = Math.sin(a) * 0.62, dz = -0.55 + Math.cos(a) * 0.28;
      return <group>
        <Road sign="PEREMPATAN" f={f} signBg={HIJAU_D} />
        <Cone c="#f2761b" p={[1.25, 0.3, -0.6]} s={[0.28, 0.6, 0.28]} />
        <Cone c="#f2761b" p={[-1.35, 0.3, -0.9]} s={[0.28, 0.6, 0.28]} />
        <Motor p={[dx, 0, dz]} f={f} dir={Math.cos(a) >= 0 ? 1 : -1} lean={Math.sin(a) * 0.14} />
        <Helmet p={[dx - 0.05, 1.94, dz]} tilt={Math.sin(f * 0.14) * 0.18} />
        <Phone p={[dx + 0.55, 1.5, dz + 0.35]} screen={screenMap} id="scr-map-sm" r={[0, -0.25, Math.sin(f * 0.12) * 0.12]} s={0.52} />
        <FgBush />
      </group>; }
    case 'tuangkedua':
      return <group>
        <Stall sign="WARUNG KOPI" f={f} />
        <Bakul p={[-0.94, 1.0, -0.25]} f={f} /><Sash p={[-0.6, 0.74, 0.0]} />
        {glass(-0.16, 1.2, 0.05)}
        <group position={[0.45, 0, -0.1]}>{glass(0.35, 1.32, 0.15)}</group>
        <FgBush cols={[KUNYIT, MAGENTA, HIJAU]} />
      </group>;
    case 'nahpintas': {
      const cx = runX(-1.45, 0.35);
      return <group>
        <Sky kind="day" /><Birds f={f} /><Hills />
        <Floor id="floor-dirt" draw={dirtPaint('#b89868', '#7a5c38')} />
        {/* narrow alley walls closing in */}
        <B c="#f3d8ec" p={[-1.95, 1.5, -1.3]} s={[1.7, 3.0, 1.6]} />
        <B c="#d8f0e0" p={[2.05, 1.5, -1.3]} s={[1.7, 3.0, 1.6]} />
        <B c={MAGENTA} p={[-1.95, 3.1, -1.3]} s={[1.9, 0.2, 1.8]} r={[0, 0, 0.07]} />
        <B c={HIJAU_D} p={[2.05, 3.1, -1.3]} s={[1.9, 0.2, 1.8]} r={[0, 0, -0.07]} />
        {[-2.35, -1.6, 1.65, 2.4].map((x, i) => <B key={i} c="#bff0fa" p={[x, 1.9, -0.48]} s={[0.42, 0.55, 0.04]} />)}
        <group position={[0.05, 0, -1.75]}>
          <C c={WOOD_D} p={[-0.55, 1.1, 0]} s={[0.04, 2.2, 0.04]} /><C c={WOOD_D} p={[0.55, 1.1, 0]} s={[0.04, 2.2, 0.04]} />
          <Sign text="GANG PINTAS" p={[0, 2.3, 0.03]} w={1.5} h={0.48} bg={MAGENTA} />
        </group>
        <Flags f={f} y={2.95} />
        <Bakul p={[cx - 0.34, 0.98 + bob, -0.1]} f={f} tilt={-0.18} />
        <Sash p={[cx + 0.02, 0.74 + bob, 0.08]} />
        <FgBush />
      </group>; }
    case 'petabingung': {
      const pinY = 1.55 + Math.abs(Math.sin(f * 0.18)) * 0.3;
      return <group>
        <Interior sign="PETA BINGUNG" f={f} wall="#e0f4e8" stripe={HIJAU} />
        <B c={WOOD} p={[0, 0.42, -0.7]} s={[2.4, 0.13, 0.95]} />
        <Phone p={[0, 1.12, -0.55]} screen={screenMap} id="scr-map" r={[0, 0, Math.sin(f * 0.1) * 0.07]} />
        <group position={[0.18, pinY, -0.25]}>
          <S c="#c22a2a" p={[0, 0.1, 0]} s={[0.13, 0.13, 0.13]} />
          <Cone c="#c22a2a" p={[0, -0.08, 0]} s={[0.1, 0.24, 0.1]} r={[Math.PI, 0, 0]} />
          <Glow c="#ffffff" p={[0, 0.1, 0.1]} s={0.05} />
        </group>
        <Bakul p={[1.3, 0.85, -0.6]} f={f} s={1.05} />
        <FgBush cols={[HIJAU, KUNYIT, MAGENTA]} />
      </group>; }
    case 'pegal':
      return <group>
        <Stall sign="WARUNG KOPI" f={f} bg={MAGENTA} />
        <Bakul p={[-1.11, 0.95, -0.45]} f={f} /><Sash p={[-0.72, 0.74, -0.15]} />
        {/* massage motion arcs over customer's shoulders */}
        {[-0.18, 0.22].map((x, i) => <Glow key={i} c={KUNYIT} p={[x, 1.38 + Math.sin(f * 0.24 + i * 2) * 0.07, -0.05]} s={0.05} />)}
        <FgBush cols={[MAGENTA, '#ffffff', KUNYIT]} />
      </group>;
    case 'botoldingin': {
      const shake = Math.sin(f * 0.5) * 0.03;
      return <group>
        <Interior sign="BOTOL DINGIN" f={f} wall="#d8ecfa" stripe="#2a9ad8" />
        <B c={HIJAU} p={[0, 0.55, -0.85]} s={[1.7, 1.05, 1.1]} />
        <Sign text="OJOL ANTAR" p={[0, 0.6, -0.28]} w={1.3} h={0.42} bg={HIJAU_D} />
        <group position={[shake, 1.35, -0.55]} rotation={[0, 0, shake]}>
          <Bottle col="#7ab8d8" p={[0, 0, 0]} s={2.5} label="DINGIN" />
        </group>
        {Array.from({length: 9}, (_, i) => { const u = ((f * 0.016 + i / 9) % 1);
          return <B key={i} c="#dff4fc" p={[-0.65 + (i % 3) * 0.6 + Math.sin(f * 0.05 + i) * 0.08, 2.1 - u * 1.15, -0.3]} s={[0.13, 0.13, 0.13]} r={[f * 0.04 + i, i, 0]} />; })}
        <FgBush cols={['#ffffff', '#2a9ad8', KUNYIT]} />
      </group>; }
    case 'jamuhangat':
      return <group>
        <Park sign="TAMAN KOTA" f={f} />
        <Bakul p={[-0.98, 1.0, -0.25]} f={f} /><Sash p={[-0.62, 0.74, 0.0]} />
        {glass(-0.18, 1.2, 0.05)}
        <group position={[0.42, 0, -0.2]}>{glass(0.32, 1.25, 0.18)}</group>
        <FgBush />
      </group>;
    case 'ratingecu': {
      const lit = Math.min(5, Math.floor(t * 6.5));
      return <group>
        <Interior sign="RATING LIMA" f={f} wall="#f3e2f4" stripe={UNGU} />
        <B c={WOOD} p={[0, 0.42, -0.7]} s={[2.4, 0.13, 0.95]} />
        <Phone p={[0, 1.12, -0.55]} screen={screenRating} id="scr-rating" />
        {Array.from({length: 5}, (_, i) => {
          const on = i < lit, sc = on ? 1 + Math.sin(f * 0.2 + i) * 0.12 : 0.8;
          return <group key={i} position={[-0.52 + i * 0.26, 0.78, -0.28]} scale={[sc, sc, sc]}>
            <Sign text="★" p={[0, 0, 0]} w={0.26} h={0.26} bg={on ? KUNYIT : '#c8ccd4'} fg="#ffffff" />
          </group>; })}
        {Array.from({length: 12}, (_, i) => { const u = ((f * 0.014 + i / 12) % 1);
          return <B key={i} c={[MAGENTA, KUNYIT, HIJAU, '#2a9ad8'][i % 4]}
            p={[-1.1 + ((i * 0.53 + f * 0.006) % 2.2), 2.5 - u * 1.9, -0.25]} s={[0.09, 0.05, 0.02]} r={[0, 0, f * 0.09 + i]} />; })}
        <Bakul p={[-1.16, 0.85, -0.6]} f={f} s={1.05} />
        <FgBush />
      </group>; }
    case 'melongo': {
      const cx = runX(-1.55, 0.85);
      return <group>
        <Road sign="HALTE OJOL" f={f} signBg={HIJAU_D} />
        <Motor p={[-0.72, 0, -0.8]} f={f} /><Helmet p={[-0.62, 1.74, -0.8]} tilt={0.28} />
        <Phone p={[-0.1, 1.3, -0.5]} screen={screenRating} id="scr-rating-sm" r={[0, -0.2, -0.1]} s={0.52} />
        <Bakul p={[cx - 0.34, 0.98 + bob, 0.12]} f={f} tilt={-0.18} />
        <Sash p={[cx + 0.02, 0.74 + bob, 0.3]} />
        <FgBush />
      </group>; }
    case 'serahdriver':
      return <group>
        <Road sign="JAMU NENEK" f={f} />
        <Motor p={[1.15, 0, -0.95]} f={f} />
        <Helmet p={[0.45, 1.56 + Math.abs(Math.sin(f * 0.16)) * 0.05, -0.45]} tilt={0.1} />
        <Bakul p={[-0.99, 1.0, -0.25]} f={f} /><Sash p={[-0.65, 0.74, 0.0]} />
        {glass(-0.2, 1.2, 0.05)}
        <FgBush cols={[KUNYIT, HIJAU, MAGENTA]} />
      </group>;
    case 'bayarecu': {
      const slide = Math.sin(Math.min(1, t * 1.6) * Math.PI * 0.5) * 0.35;
      return <group>
        <Interior sign="BAYAR TUNAI" f={f} wall="#e0f4e8" stripe={HIJAU} />
        <B c={WOOD} p={[0, 0.42, -0.7]} s={[2.6, 0.13, 0.95]} />
        <group position={[-0.35 + slide, 1.15, -0.5]} rotation={[0, 0, -0.08]}>
          <Tex id="note50" p={[0, 0, 0]} s={[1.15, 0.58]} draw={noteTex('#2a7ab8', '50.000')} basic />
        </group>
        <group position={[0.42 - slide * 0.5, 0.88, -0.42]} rotation={[0, 0, 0.1]}>
          <Tex id="note20" p={[0, 0, 0]} s={[1.05, 0.53]} draw={noteTex('#3a9a4a', '20.000')} basic />
        </group>
        {Array.from({length: 8}, (_, i) => { const u = ((f * 0.02 + i / 8) % 1);
          return <C key={i} c={KUNYIT} p={[-0.85 + i * 0.24, 1.75 + Math.sin(u * Math.PI) * 0.45, -0.3]} s={[0.09, 0.03, 0.09]} r={[Math.PI / 2 + f * 0.15 + i, 0, 0]} />; })}
        <Bakul p={[1.3, 0.85, -0.65]} f={f} s={1.05} />
        <FgBush cols={[HIJAU, KUNYIT, '#ffffff']} />
      </group>; }
    case 'balaplagi': {
      const cx = runX(-1.35, 0.3), dx = runX(-1.05, 0.42);
      return <group>
        <Road sign="BALAP LAGI!" f={f} dusk signBg={MAGENTA} />
        <Motor p={[dx, 0, -0.9]} f={f} /><Helmet p={[dx + 0.02, 1.74, -0.9]} />
        <Bakul p={[cx - 0.34, 0.98 + bob, 0.05]} f={f} tilt={-0.18} /><Sash p={[cx + 0.02, 0.74 + bob, 0.23]} />
        {Array.from({length: 8}, (_, i) => { const u = ((f * 0.01 + i / 8) % 1);
          return <Glow key={i} c="#ffe98a" p={[-2 + ((i * 0.47 + f * 0.005) % 4), 0.5 + u * 1.4, -0.4 + (i % 3) * 0.45]} s={0.035} />; })}
        <FgBush cols={[MAGENTA, KUNYIT, '#f2761b']} />
      </group>; }
    case 'traktir':
      return <group>
        <Park sign="JAMU GRATIS" f={f} dusk />
        <Bakul p={[-1.02, 1.0, -0.3]} f={f} /><Sash p={[-0.68, 0.74, -0.05]} />
        {glass(-0.24, 1.22, 0.0)}
        <group position={[0.32, 0, -0.25]}>{glass(0.34, 1.38, 0.15)}</group>
        <Helmet p={[0.32, 1.56, -0.5]} tilt={0.08} />
        {Array.from({length: 10}, (_, i) => { const u = ((f * 0.012 + i / 10) % 1);
          return <Glow key={i} c="#ffe98a" p={[-2 + ((i * 0.43 + f * 0.005) % 4), 0.5 + u * 1.5, -0.35 + (i % 3) * 0.45]} s={0.035} />; })}
        <FgBush cols={[MAGENTA, KUNYIT, '#ffffff']} />
      </group>;
    default:
      return <group><Sky kind="day" /><Floor id="floor-grass" draw={grassPaint('#5aa83a', '#3a7a2a')} /></group>;
  }
};
export const SetAfter: React.FC<P> = () => null;
