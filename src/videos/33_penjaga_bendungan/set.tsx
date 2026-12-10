// Set: one shared stage redressed per shot into 16 physically different places around a
// closed dam and the downstream village. Dominant palette STEEL BLUE + CONCRETE GREY +
// RED wheel; yellow raincoat/lantern accents, green village contrast, dawn gold climax.
// Dense layered sets, hero sign centre zone (margin >=8%, max 2 readable/shot), foreground
// filling the bottom, secondary motion every shot (rain, spray, lantern sway, bell swing,
// birds, leaves, turning wheel). Kit primitives + canvas only. DOF off in engine.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '33_penjaga_bendungan/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
const RED = '#c8232a', RED_D = '#8f1218', STEEL = '#2e5a7c', STEEL_D = '#1d3d56', CONC = '#9aa3ab', CONC_D = '#6e777f', YELLOW = '#f2c230', GREEN = '#3f9a3a', GREEN_D = '#2c7030', BROWN = '#8a5a2e', CREAM = '#fdf3d8', WHITE = '#fffaf0', WATER = '#3a9ad8', RUST = '#c25e28';
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 24);
const sph = new THREE.SphereGeometry(1, 20, 14);
const cone = new THREE.ConeGeometry(1, 1, 24);
const tor = new THREE.TorusGeometry(1, 0.09, 10, 40);
const cache = new Map<string, THREE.MeshToonMaterial>();
const mat = (c: string) => { let m = cache.get(c); if (!m) cache.set(c, m = new THREE.MeshToonMaterial({color: c})); return m; };
const B: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={box} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const C: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={cyl} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const S: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={sph} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Cone: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={cone} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Tor: React.FC<{c: string; p: V; s: number; r?: V}> = ({c, p, s, r}) => <mesh geometry={tor} material={mat(c)} position={p} scale={[s, s, s]} rotation={r} castShadow receiveShadow />;
const Glow: React.FC<{c: string; p: V; s: number}> = ({c, p, s}) => <mesh position={p} scale={[s, s, s]}><sphereGeometry args={[1, 16, 12]} /><meshBasicMaterial color={c} toneMapped={false} /></mesh>;
const R = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = STEEL_D, fg = '#ffffff', r}) => {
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
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2e7fc2'); gr.addColorStop(0.6, '#8ecbe8'); gr.addColorStop(1, '#e8f4dc');
  g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.95)';
  for (let i = 0; i < 7; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.4, s = 36 + R(i + 7) * 64;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.34, 0, 0, 7); g.fill(); } }
};
const skyNight = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#101c33'); gr.addColorStop(0.6, '#22355a'); gr.addColorStop(1, '#3a5578');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#f4ecd2'; g.beginPath(); g.arc(w * 0.78, h * 0.2, h * 0.09, 0, 7); g.fill();
  g.fillStyle = '#22355a'; g.beginPath(); g.arc(w * 0.81, h * 0.17, h * 0.08, 0, 7); g.fill();
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,255,255,${0.35 + R(i) * 0.6})`; g.fillRect(R(i + 4) * w, R(i + 9) * h * 0.55, 3, 3); }
  g.fillStyle = 'rgba(16,28,51,.75)';
  for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(R(i + 6) * w, h * (0.1 + R(i + 2) * 0.28), 110 + R(i) * 120, 20, 0, 0, 7); g.fill(); }
};
const skyDawn = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#4a5a9c'); gr.addColorStop(0.45, '#e87a5a'); gr.addColorStop(0.8, '#ffb36b'); gr.addColorStop(1, '#ffe9a0');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff3c8'; g.beginPath(); g.arc(w * 0.68, h * 0.64, h * 0.14, 0, 7); g.fill();
  g.fillStyle = 'rgba(74,90,156,.5)';
  for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(R(i + 5) * w, h * (0.12 + R(i + 9) * 0.3), 90 + R(i) * 90, 16, 0, 0, 7); g.fill(); }
};
const wallPaint = (base: string, stripe: string, low: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 86) { g.fillStyle = stripe; g.globalAlpha = 0.25; g.fillRect(x, 0, 34, h * 0.74); g.globalAlpha = 1; }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(40,50,60,${0.04 + R(i) * 0.08})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h * 0.7, 24 + R(i + 9) * 80, 10 + R(i + 3) * 30, 0, 0, 7); g.fill(); }
  g.fillStyle = low; g.fillRect(0, h * 0.74, w, h * 0.26);
  g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 4;
  for (let x = 0; x <= w; x += 86) { g.beginPath(); g.moveTo(x, h * 0.74); g.lineTo(x, h); g.stroke(); }
};
const concrete = (base: string, dark: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(50,60,70,${0.05 + R(i) * 0.12})`; g.beginPath(); g.ellipse(R(i + 3) * w, R(i + 7) * h, 18 + R(i) * 90, 8 + R(i + 2) * 34, 0, 0, 7); g.fill(); }
  g.strokeStyle = dark; g.lineWidth = 5;
  for (let x = 0; x <= w; x += 170) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let y = 0; y <= h; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  for (let i = 0; i < 14; i++) { g.strokeStyle = `rgba(70,90,60,${0.25 + R(i) * 0.3})`; g.lineWidth = 7;
    const x = R(i + 21) * w; g.beginPath(); g.moveTo(x, h); g.lineTo(x + (R(i) - 0.5) * 40, h * (0.55 + R(i + 4) * 0.3)); g.stroke(); }
};
const floorPaint = (c1: string, c2: string, line: string, n = 9) => (g: G, w: number, h: number) => {
  const rows = Math.round(n * h / w), tw = w / n, th = h / rows;
  for (let y = 0; y < rows; y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? c1 : c2; g.fillRect(x * tw, y * th, tw, th);
    g.fillStyle = `rgba(0,0,0,${R(x * 13 + y * 29) * 0.09})`; g.fillRect(x * tw, y * th, tw, th); }
  g.strokeStyle = line; g.lineWidth = 3;
  for (let x = 0; x <= n; x++) { g.beginPath(); g.moveTo(x * tw, 0); g.lineTo(x * tw, h); g.stroke(); }
  for (let y = 0; y <= rows; y++) { g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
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
const grassField = (g: G, w: number, h: number) => {
  g.fillStyle = '#4aa83e'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.07)' : 'rgba(0,60,0,.10)'; g.fillRect(i * w / 8, 0, w / 8, h); }
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(20,90,25,${0.15 + R(i) * 0.3})`; g.fillRect(R(i + 3) * w, R(i + 7) * h, 4, 10 + R(i) * 14); }
};
const bukuTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#f7ecd2'; g.fillRect(0, 0, w, h);
  g.fillStyle = STEEL_D; g.fillRect(0, 0, w, h * 0.16);
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.font = `bold ${h * 0.075}px Georgia,serif`;
  g.fillText('BUKU KETINGGIAN AIR', w / 2, h * 0.105, w * 0.86);
  g.strokeStyle = '#8a9aa8'; g.lineWidth = 3;
  for (let i = 0; i < 7; i++) { const y = h * (0.26 + i * 0.095); g.beginPath(); g.moveTo(w * 0.1, y); g.lineTo(w * 0.9, y); g.stroke(); }
  g.fillStyle = '#33424f'; g.font = `bold ${h * 0.055}px Georgia,serif`; g.textAlign = 'left';
  ['2019', '2020', '2021', '2022', '2023', '2024', '2025'].forEach((y, i) => g.fillText(y, w * 0.13, h * (0.245 + i * 0.095)));
  g.strokeStyle = RED; g.lineWidth = 9; g.beginPath();
  for (let i = 0; i < 7; i++) { const x = w * (0.34 + i * 0.085), y = h * (0.28 + i * 0.082); i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.stroke();
  g.fillStyle = RED_D; g.textAlign = 'center'; g.font = `bold italic ${h * 0.062}px Georgia,serif`;
  g.fillText('RODA DIPUTAR TIAP MALAM ✓', w / 2, h * 0.93, w * 0.86);
};
const papanTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#e8e2d2'; g.fillRect(0, 0, w, h);
  g.strokeStyle = RED_D; g.lineWidth = 16; g.strokeRect(w * 0.04, h * 0.04, w * 0.92, h * 0.92);
  g.textAlign = 'center'; g.fillStyle = RED_D;
  g.font = `bold ${h * 0.13}px Georgia,serif`; g.fillText('BENDUNGAN', w / 2, h * 0.24, w * 0.84);
  g.font = `bold ${h * 0.16}px Georgia,serif`; g.fillText('DITUTUP', w / 2, h * 0.42, w * 0.84);
  g.fillStyle = '#33424f'; g.font = `bold ${h * 0.075}px Georgia,serif`;
  g.fillText('TIDAK BEROPERASI', w / 2, h * 0.58, w * 0.8);
  g.fillText('DILARANG MASUK', w / 2, h * 0.7, w * 0.8);
  g.font = `italic ${h * 0.055}px Georgia,serif`; g.fillStyle = '#6e777f';
  g.fillText('pintu air dikunci', w / 2, h * 0.83, w * 0.7);
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(120,80,40,${R(i) * 0.22})`; g.beginPath(); g.ellipse(R(i + 3) * w, R(i + 8) * h, 14 + R(i) * 46, 6 + R(i) * 18, 0, 0, 7); g.fill(); }
};
const fotoTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#5a4028'; g.fillRect(0, 0, w, h);
  const x0 = w * 0.07, y0 = h * 0.06, pw = w * 0.86, ph = h * 0.74;
  const gr = g.createLinearGradient(0, y0, 0, y0 + ph); gr.addColorStop(0, '#8ecbe8'); gr.addColorStop(1, '#dcecd2');
  g.fillStyle = gr; g.fillRect(x0, y0, pw, ph);
  // red wheel behind father
  g.strokeStyle = RED; g.lineWidth = ph * 0.045;
  g.beginPath(); g.arc(x0 + pw * 0.68, y0 + ph * 0.42, ph * 0.34, 0, 7); g.stroke();
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4 + 0.4;
    g.beginPath(); g.moveTo(x0 + pw * 0.68 - Math.cos(a) * ph * 0.34, y0 + ph * 0.42 - Math.sin(a) * ph * 0.34);
    g.lineTo(x0 + pw * 0.68 + Math.cos(a) * ph * 0.34, y0 + ph * 0.42 + Math.sin(a) * ph * 0.34); g.stroke(); }
  g.fillStyle = CONC; g.fillRect(x0, y0 + ph * 0.82, pw, ph * 0.18);
  // father: white ball head, cap, steel-blue uniform, arm on wheel
  g.fillStyle = STEEL; g.beginPath();
  g.moveTo(x0 + pw * 0.26, y0 + ph); g.lineTo(x0 + pw * 0.32, y0 + ph * 0.52);
  g.lineTo(x0 + pw * 0.46, y0 + ph * 0.52); g.lineTo(x0 + pw * 0.52, y0 + ph); g.fill();
  g.strokeStyle = STEEL; g.lineWidth = ph * 0.07; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x0 + pw * 0.46, y0 + ph * 0.58); g.lineTo(x0 + pw * 0.64, y0 + ph * 0.4); g.stroke();
  g.fillStyle = '#fdf9f6'; g.beginPath(); g.arc(x0 + pw * 0.39, y0 + ph * 0.38, ph * 0.16, 0, 7); g.fill();
  g.fillStyle = '#22355a'; g.beginPath(); g.arc(x0 + pw * 0.39, y0 + ph * 0.3, ph * 0.16, Math.PI, 7); g.fill();
  g.fillRect(x0 + pw * 0.39, y0 + ph * 0.27, pw * 0.17, ph * 0.035);
  g.fillStyle = '#22355a';
  g.beginPath(); g.arc(x0 + pw * 0.34, y0 + ph * 0.38, ph * 0.022, 0, 7); g.fill();
  g.beginPath(); g.arc(x0 + pw * 0.44, y0 + ph * 0.38, ph * 0.022, 0, 7); g.fill();
  g.strokeStyle = '#d8a83a'; g.lineWidth = 8; g.strokeRect(x0, y0, pw, ph);
  g.fillStyle = '#f7ecd2'; g.textAlign = 'center'; g.font = `bold italic ${h * 0.058}px Georgia,serif`;
  g.fillText('AYAH — PENJAGA BENDUNGAN', w / 2, h * 0.915, w * 0.84);
};
// ---------- shared props ----------
const Birds: React.FC<{f: number}> = ({f}) => (<group>
  {[-1.8, -0.5, 1.1].map((x, i) => <group key={i} position={[x + Math.sin(f * 0.03 + i * 2) * 0.22, 3.55 + i * 0.22, -2.7]}>
    <B c="#24382e" p={[-0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, 0.45 + Math.sin(f * 0.35 + i) * 0.2]} />
    <B c="#24382e" p={[0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, -0.45 - Math.sin(f * 0.35 + i) * 0.2]} />
  </group>)}
</group>);
const Leaves: React.FC<{f: number; n?: number}> = ({f, n = 7}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.006 + i / n) % 1;
    return <S key={i} c={i % 2 ? '#7ec83a' : GREEN} p={[-2 + ((i * 0.61 + f * 0.008) % 4), 2.6 - u * 2.3, -0.6 + (i % 3) * 0.5]} s={[0.034, 0.02, 0.014]} r={[0, 0, f * 0.08 + i]} />; })}
</group>);
const Rain: React.FC<{f: number; n?: number}> = ({f, n = 42}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.045 + R(i + 31)) % 1;
    return <B key={i} c="#9fc8e8" p={[-2.6 + R(i + 7) * 5.2 + u * 0.7, 3.4 - u * 3.4, -1.4 + (i % 5) * 0.55]} s={[0.01, 0.26, 0.01]} r={[0, 0, 0.32]} />; })}
</group>);
const Spray: React.FC<{p: V; f: number; n?: number; big?: number}> = ({p, f, n = 16, big = 1}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.03 + i / n) % 1;
    return <Glow key={i} c="#eaf6ff" p={[(R(i + 3) - 0.5) * 1.7 * big, u * 1.15 * big, 0.15 + R(i) * 0.3]} s={(0.05 + u * 0.13) * big} />; })}
</group>);
/** yellow raincoat over kakek (head centre ~y1.02): hood ring + cone body, follows position */
const JasHujan: React.FC<{p: V; lean?: number}> = ({p, lean = 0}) => (<group position={p} rotation={[0, 0, lean]}>
  <Cone c="#c47f06" p={[0, 0.4, -0.16]} s={[0.19, 0.5, 0.17]} />
  <B c="#c88a10" p={[0, 0.44, 0.06]} s={[0.04, 0.48, 0.025]} />
</group>);
const Lantern: React.FC<{p: V; f: number; s?: number}> = ({p, f, s = 1}) => (<group position={p} rotation={[0, 0, Math.sin(f * 0.11) * 0.14]} scale={[s, s, s]}>
  <C c="#33424f" p={[0, 0.16, 0]} s={[0.016, 0.2, 0.016]} />
  <Cone c={RED_D} p={[0, 0.06, 0]} s={[0.13, 0.12, 0.13]} />
  <Glow c="#ffd98a" p={[0, -0.1, 0.02]} s={0.082 + 0.01 * Math.sin(f * 0.3)} />
  <C c="#33424f" p={[0, -0.24, 0]} s={[0.11, 0.04, 0.11]} />
  {[-0.1, 0.1].map((x, i) => <C key={i} c="#33424f" p={[x, -0.1, 0]} s={[0.014, 0.26, 0.014]} />)}
</group>);
/** giant red sluice wheel, rotating; centre p, radius r */
const Wheel: React.FC<{p: V; f: number; r?: number; speed?: number; rusty?: boolean}> = ({p, f, r = 0.88, speed = 0.045, rusty}) => (<group position={p}>
  <group rotation={[0, 0, f * speed]}>
    <Tor c={rusty ? RUST : RED} p={[0, 0, 0]} s={r} />
    <Tor c={rusty ? '#9a4a1e' : RED_D} p={[0, 0, -0.05]} s={r * 0.72} />
    {[0, 0.785, 1.571, 2.356].map((a, i) => <B key={i} c={rusty ? RUST : RED} p={[0, 0, 0]} s={[r * 2, 0.075, 0.075]} r={[0, 0, a]} />)}
    {Array.from({length: 8}, (_, i) => { const a = i * Math.PI / 4;
      return <Glow key={i} c={YELLOW} p={[Math.cos(a) * r, Math.sin(a) * r, 0.07]} s={0.055} />; })}
  </group>
  <C c="#33424f" p={[0, 0, 0.02]} s={[0.17, 0.2, 0.17]} r={[Math.PI / 2, 0, 0]} />
  <Glow c={YELLOW} p={[0, 0, 0.14]} s={0.07} />
  {/* support frame to ground */}
  <B c={STEEL_D} p={[-r * 0.55, -r - 0.28, -0.12]} s={[0.11, r + 0.6, 0.11]} r={[0, 0, 0.32]} />
  <B c={STEEL_D} p={[r * 0.55, -r - 0.28, -0.12]} s={[0.11, r + 0.6, 0.11]} r={[0, 0, -0.32]} />
</group>);
const Sandbag: React.FC<{p: V; r?: V; s?: number}> = ({p, r, s = 1}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <S c="#c8a878" p={[0, 0, 0]} s={[0.34, 0.15, 0.22]} />
  <B c="#a8845a" p={[0, 0.08, 0.13]} s={[0.4, 0.04, 0.05]} r={[0, 0, 0.08]} />
</group>);
const BagWall: React.FC<{p: V; rows?: number}> = ({p, rows = 3}) => (<group position={p}>
  {Array.from({length: rows}, (_, row) => Array.from({length: 4 - (row === rows - 1 ? 1 : 0)}, (_, i) =>
    <Sandbag key={`${row}-${i}`} p={[-0.8 + i * 0.52 + (row % 2) * 0.24, 0.15 + row * 0.26, (row % 2) * 0.08]} r={[0, (i + row) * 0.14, 0]} />))}
</group>);
const Tree: React.FC<{p: V; s?: number; c?: string}> = ({p, s = 1, c = GREEN}) => (<group position={p} scale={[s, s, s]}>
  <C c="#7a4a22" p={[0, 0.7, 0]} s={[0.14, 1.4, 0.14]} />
  <S c={c} p={[0, 1.75, 0]} s={[0.75, 0.65, 0.6]} />
  <S c={GREEN_D} p={[-0.5, 1.4, 0.1]} s={[0.45, 0.4, 0.4]} />
  <S c={c} p={[0.52, 1.45, -0.05]} s={[0.48, 0.42, 0.4]} />
</group>);
const House: React.FC<{p: V; wall?: string; roof?: string; s?: number}> = ({p, wall = '#f7ecd2', roof = RED_D, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <B c={wall} p={[0, 0.55, 0]} s={[1.15, 1.1, 0.85]} />
  <Cone c={roof} p={[0, 1.38, 0]} s={[0.95, 0.6, 0.78]} r={[0, Math.PI / 4, 0]} />
  <B c="#5a4028" p={[-0.25, 0.42, 0.45]} s={[0.34, 0.84, 0.05]} />
  <B c="#bfe8fa" p={[0.32, 0.72, 0.45]} s={[0.36, 0.4, 0.05]} />
  <B c="#5a4028" p={[0.32, 0.72, 0.48]} s={[0.05, 0.4, 0.03]} />
</group>);
const LampHang: React.FC<{p: V; f: number; c?: string}> = ({p, f, c = STEEL_D}) => (<group position={p}>
  <C c="#24382e" p={[0, 0.42, 0]} s={[0.025, 0.85, 0.025]} />
  <Cone c={c} p={[0, 0, 0]} s={[0.36, 0.28, 0.36]} />
  <Glow c="#ffd98a" p={[0, -0.14, 0.03]} s={0.13 + 0.012 * Math.sin(f * 0.2)} />
</group>);
const WindowUnit: React.FC<{p: V; w?: number; h?: number; curtain?: string; night?: boolean}> = ({p, w = 1.15, h = 1.45, curtain = STEEL, night}) => (<group position={p}>
  <B c="#5a4028" p={[0, 0, -0.04]} s={[w + 0.16, h + 0.16, 0.1]} />
  <mesh position={[0, 0, 0.02]}><planeGeometry args={[w, h]} /><meshBasicMaterial color={night ? '#2a3a6e' : '#bfe8fa'} toneMapped={false} /></mesh>
  {night && <Glow c="#fff3c8" p={[w * 0.28, h * 0.3, 0.04]} s={0.09} />}
  <B c="#5a4028" p={[0, 0, 0.05]} s={[0.06, h, 0.05]} />
  {[-1, 1].map((s) => <B key={s} c={curtain} p={[s * (w / 2 - 0.11), 0.08, 0.07]} s={[0.22, h - 0.12, 0.04]} />)}
  <B c="#7a4a22" p={[0, -h / 2 - 0.07, 0.1]} s={[w + 0.34, 0.09, 0.3]} />
</group>);
const FgBags: React.FC = () => (<group>
  <Sandbag p={[-1.55, 0.13, 0.55]} r={[0, 0.3, 0]} s={0.85} />
  <Sandbag p={[-1.48, 0.36, 0.6]} r={[0, -0.15, 0]} s={0.78} />
  <Sandbag p={[1.57, 0.13, 0.55]} r={[0, -0.25, 0]} s={0.85} />
  <Sandbag p={[1.5, 0.36, 0.6]} r={[0, 0.2, 0]} s={0.76} />
</group>);
/** foreground pengisi band bawah: genangan berkilau + rumput bergoyang + batu/rel */
const FgGround: React.FC<{f: number; wet?: boolean}> = ({f, wet}) => (<group>
  {[-1.5, -0.4, 0.75, 1.6].map((x, i) => <S key={i} c={wet ? '#5a8ab0' : '#8a9a6a'} p={[x + Math.sin(f * 0.07 + i * 2) * 0.03, 0.025, 0.62 + (i % 2) * 0.28]} s={[0.3, 0.025, 0.14]} />)}
  {Array.from({length: 9}, (_, i) => <Cone key={'g' + i} c={i % 2 ? GREEN : GREEN_D} p={[-1.9 + i * 0.48, 0.07, 0.45 + (i % 3) * 0.16]} s={[0.05, 0.15, 0.05]} r={[0, 0, Math.sin(f * 0.16 + i * 1.3) * 0.16]} />)}
  {[-1.1, 0.1, 1.25].map((x, i) => <S key={'r' + i} c="#7a828c" p={[x, 0.05, 0.85]} s={[0.14, 0.08, 0.11]} />)}
</group>);
// ---------- place shells ----------
const Sky: React.FC<{f: number; kind?: 'day' | 'night' | 'dawn'}> = ({f, kind = 'day'}) => (<group>
  <Tex id={`sky-${kind}`} p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={kind === 'night' ? skyNight : kind === 'dawn' ? skyDawn : skyDay} basic />
  {kind === 'day' && <><Glow c="#ffd98a" p={[2.7, 3.8, -3.3]} s={0.42} /><Glow c="#fff3c8" p={[2.7, 3.8, -3.25]} s={0.3} /></>}
  {kind !== 'night' && <Birds f={f} />}
</group>);
const Floor: React.FC<{id: string; draw: (g: G, w: number, h: number) => void}> = ({id, draw}) =>
  <Tex id={id} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={draw} />;
const DamTower: React.FC<{p: V; sign?: string}> = ({p, sign}) => (<group position={p}>
  <B c={CONC} p={[0, 1.5, 0]} s={[1.5, 3.0, 0.9]} />
  <B c={CONC_D} p={[0, 3.08, 0]} s={[1.7, 0.18, 1.05]} />
  <Cone c={STEEL_D} p={[0, 3.5, 0]} s={[1.15, 0.7, 0.95]} r={[0, Math.PI / 4, 0]} />
  <B c="#bfe8fa" p={[0, 2.35, 0.47]} s={[0.55, 0.7, 0.05]} />
  <B c={STEEL_D} p={[0, 0.75, 0.47]} s={[0.6, 1.5, 0.06]} />
  {sign && <Sign text={sign} p={[0, 1.72, 0.5]} w={1.3} h={0.42} bg={STEEL_D} />}
</group>);
const Railing: React.FC<{z?: number}> = ({z = -1.55}) => (<group>
  <B c={STEEL} p={[0, 1.02, z]} s={[6.4, 0.06, 0.06]} />
  <B c={STEEL} p={[0, 0.58, z]} s={[6.4, 0.05, 0.05]} />
  {Array.from({length: 11}, (_, i) => <C key={i} c={STEEL_D} p={[-3 + i * 0.6, 0.52, z]} s={[0.035, 1.05, 0.035]} />)}
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t, lf} = shotAt(f);
  const bob = Math.abs(Math.sin(lf * 0.32)) * 0.05;
  switch (name) {
    case 'rodamalam':
      return <group>
        <Sky f={f} kind="night" />
        <Tex id="wall-beton-malam" p={[0, 1.55, -2.35]} s={[8.4, 3.1]} draw={concrete('#7e8894', '#525c66')} />
        <Floor id="floor-beton-basah" draw={floorPaint('#5e6a76', '#4e5a66', '#39434e', 8)} />
        <DamTower p={[1.95, 0, -1.85]} />
        <Sign text="BENDUNGAN" p={[-0.98, 1.58, -1.2]} w={0.62} h={0.34} bg={STEEL_D} />
        {/* dark reservoir water strip behind railing left */}
        <B c="#16324a" p={[-2.2, 0.32, -1.9]} s={[2.6, 0.55, 0.5]} />
        {Array.from({length: 6}, (_, i) => <B key={i} c="#7fb8d8" p={[-3.1 + i * 0.42 + Math.sin(f * 0.09 + i) * 0.05, 0.62, -1.62]} s={[0.3, 0.03, 0.04]} />)}
        <Railing z={-1.5} />
        <Wheel p={[0.45, 1.3, -0.55]} f={f} r={0.9} speed={0.08} />
        <JasHujan p={[-0.55, 0, -0.08]} lean={-0.1} />
        <Lantern p={[-1.05, 0.62, 0.25]} f={f} s={1.1} />
        <C c="#33424f" p={[-1.05, 0.28, 0.25]} s={[0.05, 0.56, 0.05]} />
        <Rain f={f} />
        <Spray p={[0.55, 0.05, 0.05]} f={f} n={10} big={0.42} />
        <FgBags />
      </group>;
    case 'posjaga': {
      const cx = lf < 20 ? -1.25 + (lf / 20) * (lf / 20) * 0.97 : -0.28;
      return <group>
        <Tex id="wall-pos" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#e9e4d2', STEEL, '#7a6a4e')} />
        <Floor id="floor-papan-pos" draw={planks('#a8845a', '#96744a')} />
        <Sign text="POS JAGA" p={[-0.35, 1.72, -1.82]} w={0.85} h={0.38} bg={STEEL_D} />
        <WindowUnit p={[1.8, 2.1, -1.86]} w={0.95} h={1.3} curtain={STEEL} />
        {/* river map on wall */}
        <group position={[-1.85, 2.0, -1.84]}>
          <B c={CREAM} p={[0, 0, 0]} s={[1.05, 1.25, 0.04]} />
          <B c={WATER} p={[0, -0.1, 0.04]} s={[0.16, 1.0, 0.02]} r={[0, 0, 0.35]} />
          <Glow c={RED} p={[0.12, 0.32, 0.06]} s={0.07} />
          <B c={GREEN} p={[-0.28, -0.35, 0.04]} s={[0.4, 0.3, 0.02]} />
        </group>
        {/* desk with empty envelope + spinning empty chair */}
        <group position={[0.3, 0, -0.75]}>
          <B c="#6b4a2e" p={[0, 0.68, 0]} s={[1.55, 0.09, 0.8]} />
          {[[-0.68, -0.3], [0.68, -0.3], [-0.68, 0.3], [0.68, 0.3]].map(([x, z], i) => <B key={i} c="#4a3018" p={[x, 0.33, z]} s={[0.08, 0.66, 0.08]} />)}
          {/* amplop gaji kosong terangkat ke tangannya lalu turun */}
          <group position={[-0.02 - Math.sin(Math.min(1, Math.max(0, (lf - 20) / 18)) * Math.PI) * 0.3, 0.78 + Math.sin(Math.min(1, Math.max(0, (lf - 20) / 18)) * Math.PI) * 0.22, 0.12]} rotation={[0, 0.18, Math.sin(f * 0.2) * 0.08]}>
            <B c={CREAM} p={[0, 0, 0]} s={[0.52, 0.035, 0.36]} />
            <B c={RED} p={[-0.06, 0.02, -0.1]} s={[0.13, 0.04, 0.13]} />
          </group>
          {/* buku catatan besar: sampul membuka, halaman + pensil menulis bergerak */}
          <group position={[-0.58, 0.84, 0.52]} rotation={[-0.22, 0.08, 0]}>
            <B c={STEEL_D} p={[0, 0, -0.03]} s={[0.8, 0.56, 0.035]} />
            <B c={WHITE} p={[0.19, 0, 0]} s={[0.36, 0.5, 0.03]} />
            <B c={CREAM} p={[-0.19, 0, 0]} s={[0.36, 0.5, 0.03]} />
            {[0, 1, 2, 3].map((i) => <B key={i} c={STEEL} p={[0.19, 0.16 - i * 0.1, 0.025]} s={[0.28, 0.035, 0.012]} />)}
            {[0, 1, 2].map((i) => <B key={'l' + i} c={RED} p={[-0.19, 0.12 - i * 0.12, 0.025]} s={[0.28, 0.035, 0.012]} />)}
            <group position={[0, 0, 0.03]} rotation={[0, Math.sin(Math.min(1, Math.max(0, (lf - 40) / 16)) * Math.PI) * -1.7, 0]}>
              <B c={WHITE} p={[0.18, 0, 0]} s={[0.36, 0.48, 0.015]} />
            </group>
          </group>
          <B c={YELLOW} p={[-0.62 + Math.sin(f * 0.85) * 0.07, 0.8 + Math.abs(Math.sin(f * 0.85)) * 0.05, 0.6]} s={[0.04, 0.36, 0.04]} r={[0.3, 0, 0.55]} />
          <C c={STEEL} p={[0.45, 0.86, -0.12]} s={[0.09, 0.26, 0.09]} />
          <SteamlessLamp f={f} />
        </group>
        <group position={[1.15, 0, -0.15]} rotation={[0, f * 0.035, 0]}>
          <C c="#33424f" p={[0, 0.3, 0]} s={[0.05, 0.6, 0.05]} />
          <B c={STEEL} p={[0, 0.64, 0]} s={[0.55, 0.08, 0.52]} />
          <B c={STEEL} p={[0, 1.02, -0.24]} s={[0.55, 0.68, 0.07]} />
        </group>
        {/* wall clock */}
        <group position={[0.95, 2.75, -1.84]}>
          <C c={WHITE} p={[0, 0, 0]} s={[0.3, 0.05, 0.3]} r={[Math.PI / 2, 0, 0]} />
          <B c="#22355a" p={[0.05, 0.08, 0.05]} s={[0.035, 0.2, 0.02]} r={[0, 0, -0.5]} />
          <B c={RED} p={[0, 0, 0.06]} s={[0.025, 0.24, 0.02]} r={[0, 0, f * 0.05]} />
        </group>
        <JasHujan p={[cx, bob * 0.4, -0.13]} />
        <LampHang p={[-0.7, 3.15, -0.7]} f={f} />
        <FgBags />
      </group>; }
    case 'bukucatatan':
      return <group>
        <Tex id="wall-pos" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#e9e4d2', STEEL, '#7a6a4e')} />
        <Floor id="floor-papan-pos" draw={planks('#a8845a', '#96744a')} />
        <B c="#6b4a2e" p={[0, 0.42, -0.75]} s={[3.0, 0.14, 0.85]} />
        <Tex id="buku-besar" p={[0, 1.14, -0.65]} s={[1.08, 1.34]} r={[0, 0, -0.02]} draw={bukuTex} basic />
        <group position={[0.52, 1.14, -0.55]} rotation={[0, -Math.abs(Math.sin(f * 0.045)) * 1.9, 0]}>
          <B c={WHITE} p={[-0.26, 0, 0]} s={[0.52, 1.2, 0.02]} />
        </group>
        <B c={YELLOW} p={[-0.2 + Math.sin(f * 0.5) * 0.16, 0.78 + Math.abs(Math.sin(f * 0.5)) * 0.05, -0.4]} s={[0.04, 0.42, 0.04]} r={[0.3, 0, 0.55]} />
        <group position={[-1.4, 1.35, -0.45]} rotation={[0, 0, Math.sin(f * 0.14) * 0.18]}>
          <Lantern p={[0, -0.5, 0]} f={f} s={1.2} />
        </group>
        <C c={STEEL} p={[1.42, 0.72, -0.5]} s={[0.13, 0.46, 0.13]} />
        <B c={YELLOW} p={[1.42, 1.02, -0.5]} s={[0.04, 0.3, 0.04]} r={[0, 0, 0.35]} />
        <LampHang p={[0, 3.0, -0.6]} f={f} />
        <FgBags />
      </group>;
    case 'insertpapan':
      return <group>
        <Sky f={f} />
        <Tex id="wall-semak" p={[0, 1.5, -2.3]} s={[8.4, 3.0]} draw={wallPaint('#cfe4c2', GREEN, '#6a8a52')} />
        <Floor id="floor-tanah-gerbang" draw={dirtPath('#b09a72', '#7a6440')} />
        <B c="#5a4028" p={[0, 0.42, -0.75]} s={[3.0, 0.14, 0.85]} />
        <Tex id="papan-besar" p={[0, 1.1, -0.65]} s={[1.12, 1.32]} r={[0, 0, 0.015]} draw={papanTex} basic />
        {/* chain across the sign */}
        {Array.from({length: 9}, (_, i) => <Tor key={i} c="#4a545e" p={[-0.85 + i * 0.21, 0.78 - Math.sin(i / 8 * Math.PI) * 0.13, -0.42]} s={0.085} r={[0, i % 2 ? 1.2 : 0.2, 0]} />)}
        <group position={[0.02, 0.66, -0.38]} rotation={[0, 0, Math.sin(f * 0.22) * 0.28]}>
          <group position={[0, -0.14, 0]}>
          <B c="#c8a83a" p={[0, 0, 0]} s={[0.3, 0.34, 0.12]} />
          <Tor c="#8a8f9a" p={[0, 0.24, 0]} s={0.13} />
          <Glow c="#33424f" p={[0, 0.02, 0.08]} s={0.05} />
          </group>
        </group>
        <Tree p={[-2.2, 0, -1.3]} s={1.05} /><Tree p={[2.25, 0, -1.25]} s={0.95} />
        <Leaves f={f} n={11} />
        <FgGround f={f} />
        <FgBags />
      </group>;
    case 'gerbanggembok':
      return <group>
        <Sky f={f} />
        <S c={GREEN} p={[-2.9, 0.7, -2.6]} s={[1.9, 1.2, 0.7]} />
        <S c={GREEN_D} p={[3.0, 0.65, -2.6]} s={[1.8, 1.1, 0.7]} />
        <Floor id="floor-tanah-gerbang" draw={dirtPath('#b09a72', '#7a6440')} />
        {/* iron gate */}
        <group position={[0.45, 0, -1.05]}>
          {[-1.15, 1.15].map((x, i) => <B key={i} c={CONC_D} p={[x, 1.15, 0]} s={[0.34, 2.3, 0.4]} />)}
          {Array.from({length: 9}, (_, i) => <C key={i} c={STEEL_D} p={[-0.95 + i * 0.24, 1.05, 0.05]} s={[0.035, 2.1, 0.035]} />)}
          <B c={STEEL_D} p={[0, 1.95, 0.06]} s={[2.1, 0.09, 0.06]} />
          <B c={STEEL_D} p={[0, 0.35, 0.06]} s={[2.1, 0.09, 0.06]} />
          {Array.from({length: 7}, (_, i) => <Tor key={i} c="#4a545e" p={[-0.6 + i * 0.2, 1.18 - Math.sin(i / 6 * Math.PI) * 0.1 + Math.sin(f * 0.3 + i) * 0.035, 0.16]} s={0.08} r={[0, i % 2 ? 1.2 : 0.2, 0]} />)}
          <group position={[0.05, 0.92, 0.18]} rotation={[0, 0, Math.sin(f * 0.28) * 0.12]}>
            <B c="#c8a83a" p={[0, 0, 0]} s={[0.3, 0.34, 0.12]} />
            <Tor c="#8a8f9a" p={[0, 0.24, 0]} s={0.13} />
          </group>
        </group>
        <Tree p={[-2.1, 0, -1.2]} s={1.1} />
        <S c={GREEN_D} p={[2.05, 0.35, -0.7]} s={[0.55, 0.4, 0.45]} />
        <S c={GREEN} p={[-1.85, 0.3, -0.55]} s={[0.5, 0.36, 0.42]} />
        <JasHujan p={[-0.05, bob * 0.5, -0.08]} lean={0.08} />
        <Leaves f={f} n={7} />
        <FgBags />
      </group>;
    case 'laritanggul': {
      const cx = -1.35 + (1 - (1 - t) * (1 - t)) * 2.2;
      return <group>
        <Sky f={f} kind="night" />
        <Tex id="wall-beton-malam" p={[0, 1.55, -2.35]} s={[8.4, 3.1]} draw={concrete('#7e8894', '#525c66')} />
        <Floor id="floor-beton-basah" draw={floorPaint('#5e6a76', '#4e5a66', '#39434e', 8)} />
        {/* rising river behind railing */}
        <B c="#1d4a6e" p={[0, 0.5, -1.95]} s={[7.5, 0.85, 0.5]} />
        {Array.from({length: 10}, (_, i) => <B key={i} c="#a8d4ec" p={[-3.2 + i * 0.7 + Math.sin(f * 0.12 + i * 1.7) * 0.09, 0.95 + Math.sin(f * 0.2 + i) * 0.03, -1.68]} s={[0.42, 0.045, 0.05]} />)}
        <Railing z={-1.45} />
        {[-2.0, 0.2, 2.2].map((x, i) => <group key={i} position={[x, 0, -1.25]}>
          <C c="#33424f" p={[0, 1.35, 0]} s={[0.045, 2.7, 0.045]} />
          <Glow c="#ffd98a" p={[0, 2.78, 0.05]} s={0.16 + 0.015 * Math.sin(f * 0.25 + i)} />
          <Cone c={STEEL_D} p={[0, 2.95, 0]} s={[0.24, 0.2, 0.24]} />
        </group>)}
        <JasHujan p={[cx, bob, -0.08]} lean={-0.14} />
        <Lantern p={[cx + 0.44, 0.62 + bob, 0.18]} f={f} s={0.8} />
        <Rain f={f} n={60} />
        <FgBags />
      </group>; }
    case 'karungbawa': {
      const kx = t < 0.62 ? -0.45 : -0.45 + (1 - Math.pow(1 - (t - 0.62) / 0.38, 2)) * 0.7;
      return <group>
        <Tex id="wall-gudang" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#e2d4b8', BROWN, '#8a6a48')} />
        <Floor id="floor-beton-gudang" draw={floorPaint('#b8b0a0', '#a89e8c', '#7a7264', 8)} />
        <Sign text="KARUNG PASIR" p={[-0.15, 1.7, -1.82]} w={1.0} h={0.4} bg="#6b4a2e" />
        <BagWall p={[-1.55, 0, -1.15]} rows={4} />
        <BagWall p={[1.75, 0, -1.2]} rows={3} />
        {/* shovel + wheelbarrow */}
        <group position={[1.25, 0, -0.55]} rotation={[0, -0.4, 0]}>
          <B c={STEEL} p={[0, 0.42, 0]} s={[0.95, 0.3, 0.62]} />
          <C c="#33424f" p={[0.42, 0.2, 0]} s={[0.2, 0.09, 0.2]} r={[Math.PI / 2, 0, 0]} />
          <Sandbag p={[-0.05, 0.66, 0]} s={0.95} />
          <B c="#5a4028" p={[-0.62, 0.35, 0.18]} s={[0.5, 0.05, 0.05]} r={[0, 0, 0.25]} />
          <B c="#5a4028" p={[-0.62, 0.35, -0.18]} s={[0.5, 0.05, 0.05]} r={[0, 0, 0.25]} />
        </group>
        <group position={[-1.05, 0, -0.35]} rotation={[0, 0, 0.5]}>
          <C c="#8a5a2e" p={[0, 0.55, 0]} s={[0.035, 1.1, 0.035]} />
          <B c="#8a8f9a" p={[0, -0.08, 0]} s={[0.3, 0.34, 0.04]} />
        </group>
        {/* sandbag on his shoulder (appears as he lifts) */}
        <Sandbag p={[kx - 0.32, 1.02 + bob * 0.5, -0.12]} r={[0, 0.2, 0.12 + Math.sin(f * 0.2) * 0.05]} s={0.9} />
        <JasHujan p={[kx, bob * 0.4, -0.13]} lean={0.06} />
        <LampHang p={[0.9, 3.15, -0.7]} f={f} c="#6b4a2e" />
        <FgBags />
      </group>; }
    case 'tumpukkarung':
      return <group>
        <Sky f={f} />
        <Tex id="wall-beton-siang" p={[0, 1.55, -2.35]} s={[8.4, 3.1]} draw={concrete('#a8b0b8', '#6e777f')} />
        <Floor id="floor-beton-siang" draw={floorPaint('#9aa3ab', '#8a939c', '#646e78', 8)} />
        {/* leak jet through the crack */}
        <group position={[0.95, 0, -1.5]}>
          <B c="#4e5a66" p={[0, 1.1, 0]} s={[0.16, 2.2, 0.1]} r={[0, 0, 0.12]} />
          {Array.from({length: 7}, (_, i) => { const u = (f * 0.05 + i / 7) % 1;
            return <Glow key={i} c="#cfeaf8" p={[-u * 0.55, 0.85 - u * u * 0.8, 0.35 + u * 0.5]} s={0.05 + u * 0.07} />; })}
        </group>
        <BagWall p={[0.75, 0, -1.18]} rows={3} />
        <Sandbag p={[-0.88, 0.8 + Math.sin(Math.min(1, t * 1.6) * Math.PI) * 0.3, -0.16]} r={[0, 0.15, Math.sin(f * 0.1) * 0.06]} s={0.8} />
        <B c="#1d4a6e" p={[-2.3, 0.4, -1.9]} s={[2.4, 0.7, 0.5]} />
        {Array.from({length: 5}, (_, i) => <B key={i} c="#a8d4ec" p={[-3.1 + i * 0.45 + Math.sin(f * 0.1 + i) * 0.05, 0.78, -1.62]} s={[0.32, 0.04, 0.04]} />)}
        <Railing z={-1.5} />
        <JasHujan p={[-0.55, bob * 0.4, -0.08]} lean={-0.08} />
        <Spray p={[0.55, 0.05, 0.3]} f={f} n={12} big={0.8} />
        <Leaves f={f} n={5} />
        <FgBags />
      </group>;
    case 'lonceng':
      return <group>
        <Sky f={f} />
        <S c={GREEN} p={[-3.0, 0.75, -2.6]} s={[1.9, 1.25, 0.7]} />
        <S c={GREEN_D} p={[3.05, 0.7, -2.6]} s={[1.85, 1.15, 0.7]} />
        <Floor id="floor-tanah-lonceng" draw={dirtPath('#a89a78', '#77683f')} />
        {/* menara lonceng di belakang-kanan, kakek di bawah lonceng menarik tali vertikal di depan badan */}
        <group position={[0.42, 0, -1.3]} scale={[0.85, 0.85, 0.85]}>
          {[-0.68, 0.68].map((x, i) => <B key={i} c="#6b4a2e" p={[x, 1.05, 0]} s={[0.17, 2.1, 0.17]} />)}
          <B c="#6b4a2e" p={[0, 2.05, 0]} s={[1.7, 0.16, 0.2]} />
          <Cone c={RED_D} p={[0, 2.42, 0]} s={[1.25, 0.58, 0.9]} r={[0, Math.PI / 4, 0]} />
          <group position={[0, 2.0, 0.08]} rotation={[0, 0, Math.sin(lf * Math.PI / 11 - 0.7) * 0.55]}>
            <C c="#8a6a2e" p={[0, -0.24, 0]} s={[0.32, 0.46, 0.32]} />
            <Cone c="#c8a83a" p={[0, -0.56, 0]} s={[0.5, 0.44, 0.5]} r={[Math.PI, 0, 0]} />
            <Glow c="#8a6a2e" p={[Math.sin(lf * Math.PI / 11 - 0.7) * 0.34, -0.82, 0.05]} s={0.1} />
          </group>
        </group>
        {/* tali vertikal dari lonceng ke tangannya, simpul naik-turun bergantian */}
        <C c="#a8845a" p={[0.4 + Math.sin(lf * Math.PI / 11) * 0.05, 0.95, -0.12]} s={[0.028, 1.55, 0.028]} r={[0, 0, Math.sin(lf * Math.PI / 11) * 0.1]} />
        <Glow c="#6b4a2e" p={[0.42 + Math.sin(lf * Math.PI / 11) * 0.07, 1.28 + Math.sin(lf * Math.PI / 11) * 0.26, -0.08]} s={0.05} />
        <Glow c="#6b4a2e" p={[0.36 - Math.sin(lf * Math.PI / 11) * 0.04, 0.92 - Math.sin(lf * Math.PI / 11) * 0.26, -0.08]} s={0.05} />
        <Sign text="LONCENG|PERINGATAN" p={[-0.58, 1.38, -0.7]} w={0.48} h={0.52} bg={RED_D} />
        <C c="#5a4028" p={[-0.58, 0.58, -0.76]} s={[0.06, 1.3, 0.06]} />
        <Tree p={[2.2, 0, -1.25]} s={1.05} />
        {/* burung beterbangan kabur dari menara */}
        {[-0.4, 0.1, 0.55].map((o, i) => <group key={i} position={[-1.6 + t * 4.2 + o, 2.35 + i * 0.22 + Math.sin(f * 0.3 + i) * 0.06, -1.4]}>
          <B c="#24382e" p={[-0.11, 0, 0]} s={[0.26, 0.04, 0.04]} r={[0, 0, 0.5 + Math.sin(f * 0.55 + i) * 0.35]} />
          <B c="#24382e" p={[0.11, 0, 0]} s={[0.26, 0.04, 0.04]} r={[0, 0, -0.5 - Math.sin(f * 0.55 + i) * 0.35]} />
        </group>)}
        <JasHujan p={[0.3, Math.abs(Math.sin(lf * Math.PI / 11)) * 0.018, -0.22]} lean={0.1 + Math.sin(lf * Math.PI / 11) * 0.13} />
        <Leaves f={f} n={10} />
        <FgBags />
      </group>;
    case 'desahilir': {
      const wx = t < 0.3 ? -0.9 : -0.9 + (1 - Math.pow(1 - (t - 0.3) / 0.7, 2)) * 1.85;
      return <group>
        <Sky f={f} />
        <S c={GREEN} p={[-3.0, 0.8, -2.7]} s={[2.0, 1.3, 0.7]} />
        <S c={GREEN_D} p={[3.1, 0.85, -2.7]} s={[1.9, 1.4, 0.7]} />
        <Floor id="floor-desa" draw={dirtPath('#b8a078', '#85704a')} />
        <B c="#7a7264" p={[0, 0.05, -0.25]} s={[7.2, 0.1, 1.6]} />
        <B c={WHITE} p={[0, 0.11, -0.25]} s={[7.2, 0.025, 0.1]} />
        <House p={[-2.05, 0, -1.55]} wall="#f7ecd2" roof={RED_D} s={1.05} />
        <House p={[-0.55, 0, -1.8]} wall="#dcecd2" roof={STEEL} s={0.95} />
        <House p={[1.15, 0, -1.7]} wall="#fde8d8" roof="#a85a2a" s={1.0} />
        <House p={[2.6, 0, -1.5]} wall="#e2f0f8" roof={GREEN_D} s={0.9} />
        {/* uphill slope right with path */}
        <B c={GREEN} p={[2.75, 0.32, -0.55]} s={[2.3, 0.65, 1.7]} r={[0, 0, 0.3]} />
        <Sign text="DESA HILIR" p={[0.3, 1.74, -1.35]} w={0.9} h={0.38} bg={GREEN_D} />
        <C c="#5a4028" p={[-0.18, 0.95, -1.4]} s={[0.055, 1.9, 0.055]} />
        <C c="#5a4028" p={[0.74, 0.95, -1.4]} s={[0.055, 1.9, 0.055]} />
        {/* bundle on man's shoulder + lantern in woman's hand */}
        <S c="#e85a7a" p={[0.4, 1.14 + bob, -0.66]} s={[0.21, 0.18, 0.18]} />
        <Lantern p={[wx + 0.52, 0.72 + bob, 0.05]} f={f} s={0.9} />
        <Tree p={[-2.5, 0, -0.9]} s={0.95} />
        <Leaves f={f} n={10} />
        <FgGround f={f} wet />
        <FgBags />
      </group>; }
    case 'pintuair':
      return <group>
        <Sky f={f} />
        <Tex id="wall-beton-siang" p={[0, 2.0, -2.5]} s={[9.0, 4.0]} draw={concrete('#a8b0b8', '#6e777f')} />
        <Floor id="floor-beton-siang" draw={floorPaint('#9aa3ab', '#8a939c', '#646e78', 8)} />
        {/* sluice gate raised + water blast */}
        <group position={[0.75, 0, -1.55]}>
          <B c={STEEL_D} p={[0, 2.55, 0]} s={[2.3, 0.85, 0.35]} />
          {Array.from({length: 6}, (_, i) => <B key={i} c={STEEL} p={[-0.95 + i * 0.38, 2.55, 0.2]} s={[0.14, 0.8, 0.06]} />)}
          <B c="#eaf6ff" p={[0, 1.05, 0.28]} s={[2.05, 2.1, 0.3]} />
          <B c={WATER} p={[0, 0.62, 0.42]} s={[2.2, 1.15, 0.34]} />
          {Array.from({length: 9}, (_, i) => <B key={i} c="#ffffff" p={[-0.9 + i * 0.23, 1.5 - (i % 3) * 0.42 + Math.sin(f * 0.35 + i * 2) * 0.07, 0.62]} s={[0.13, 0.62, 0.05]} />)}
          <C c="#33424f" p={[-1.28, 1.7, 0.1]} s={[0.05, 1.7, 0.05]} />
          <C c="#33424f" p={[1.28, 1.7, 0.1]} s={[0.05, 1.7, 0.05]} />
        </group>
        <Spray p={[0.75, 0.1, -0.55]} f={f} n={30} big={1.05} />
        <B c={WATER} p={[0.75, 0.07, 0.75]} s={[3.4, 0.13, 1.7]} />
        {Array.from({length: 8}, (_, i) => <B key={i} c="#ffffff" p={[-0.6 + i * 0.4 + Math.sin(f * 0.16 + i) * 0.06, 0.15, 0.75 + (i % 3) * 0.3]} s={[0.3, 0.04, 0.1]} />)}
        {/* big lever he hauls */}
        <group position={[-0.25, 0, -0.55]}>
          <B c={CONC_D} p={[0, 0.3, 0]} s={[0.55, 0.6, 0.55]} />
          <group rotation={[0, 0, -0.5 + Math.sin(Math.min(1, t * 1.8) * Math.PI) * 0.75]}>
            <C c={STEEL_D} p={[0, 0.62, 0]} s={[0.045, 1.3, 0.045]} />
            <Glow c={RED} p={[0, 1.3, 0.03]} s={0.11} />
          </group>
        </group>
        <JasHujan p={[-0.75, bob * 0.4, -0.03]} lean={0.1} />
        <FgBags />
      </group>;
    case 'rodamacet':
      return <group>
        <Tex id="wall-bengkel" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#d8dee2', STEEL, '#5e6a76')} />
        <Floor id="floor-beton-gudang" draw={floorPaint('#b8b0a0', '#a89e8c', '#7a7264', 8)} />
        <Sign text="BENGKEL" p={[-0.8, 1.84, -1.7]} w={0.62} h={0.32} bg={STEEL_D} />
        <WindowUnit p={[-1.95, 2.15, -1.86]} w={0.95} h={1.3} curtain={STEEL} />
        {/* rusted gear that will not move (speed 0) */}
        <Wheel p={[0.28, 1.18, -0.6]} f={Math.sin(f * 0.55) * 1.6} r={0.72} speed={0.012} rusty />
        <group position={[0.28, 1.18, -0.32]} rotation={[0, 0, Math.sin(f * 0.21) * 0.7]}>
          <B c="#8a8f9a" p={[0.22, 0, 0]} s={[0.46, 0.07, 0.05]} />
          <Tor c="#8a8f9a" p={[0, 0, 0]} s={0.1} />
        </group>
        {/* tool shelf + oil cans */}
        <group position={[1.95, 0, -1.15]}>
          <B c="#6b4a2e" p={[0, 1.65, 0]} s={[1.25, 0.07, 0.4]} />
          <B c="#6b4a2e" p={[0, 1.05, 0]} s={[1.25, 0.07, 0.4]} />
          {[RED, STEEL, YELLOW, GREEN].map((c, i) => <C key={i} c={c} p={[-0.45 + i * 0.3, 1.83, 0.02]} s={[0.1, 0.3, 0.1]} />)}
          {[STEEL_D, RUST, STEEL].map((c, i) => <B key={i} c={c} p={[-0.38 + i * 0.38, 1.2, 0.02]} s={[0.3, 0.24, 0.3]} />)}
        </group>
        <C c={RUST} p={[-1.35, 0.32, -0.55]} s={[0.3, 0.64, 0.3]} />
        <C c={STEEL} p={[-0.85, 0.26, -0.7]} s={[0.24, 0.52, 0.24]} />
        <JasHujan p={[-0.6, bob * 0.4, -0.08]} lean={-0.1} />
        <LampHang p={[0.2, 3.15, -0.7]} f={f} />
        <FgBags />
      </group>;
    case 'fotoayah':
      return <group>
        <Tex id="wall-pos" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#e9e4d2', STEEL, '#7a6a4e')} />
        <Floor id="floor-papan-pos" draw={planks('#a8845a', '#96744a')} />
        <B c="#6b4a2e" p={[0, 0.42, -0.75]} s={[3.0, 0.14, 0.85]} />
        <group position={[0, 1.14 + Math.sin(f * 0.09) * 0.02, -0.65]} rotation={[0, Math.sin(f * 0.07) * 0.06, 0.02 + Math.sin(f * 0.09) * 0.028]}>
          <Tex id="foto-besar" p={[0, 0, 0]} s={[1.1, 1.34]} draw={fotoTex} basic />
        </group>
        {/* tangan kakek memegang sudut bingkai (lengan jas kuning dari bawah-kanan, bergetar halus) */}
        <group position={[0.44, 0.56 + Math.sin(f * 0.16) * 0.025, -0.3]} rotation={[0, 0, -0.65 + Math.sin(f * 0.16) * 0.05]}>
          <C c="#c47f06" p={[0.3, -0.28, 0]} s={[0.11, 0.85, 0.11]} />
          <S c="#f2d8b8" p={[0, 0.05, 0.03]} s={[0.13, 0.15, 0.07]} />
          {[-0.07, 0, 0.07].map((x, i) => <C key={i} c="#f2d8b8" p={[x, 0.2, 0.03]} s={[0.032, 0.17, 0.032]} r={[0, 0, x * 1.6]} />)}
        </group>
        <group position={[1.08, 1.35, -0.45]} rotation={[0, 0, Math.sin(f * 0.13) * 0.2]}>
          <Lantern p={[0, -0.5, 0]} f={f} s={1.25} />
        </group>
        <Glow c="#ffd98a" p={[1.08 + Math.sin(f * 0.13) * 0.18, 0.78, -0.35]} s={0.17 + 0.03 * Math.sin(f * 0.3)} />
        {Array.from({length: 12}, (_, i) => { const u = (f * 0.008 + i / 12) % 1;
          return <Glow key={i} c="#ffe9b8" p={[-1.2 + ((i * 0.37 + f * 0.006) % 2.4), 0.5 + u * 1.9, -0.25 + (i % 3) * 0.18]} s={0.013} />; })}
        <group position={[-1.42, 0.5, -0.5]}>
          <B c={STEEL} p={[0, 0.22, 0]} s={[0.42, 0.44, 0.36]} />
          <Glow c={YELLOW} p={[0, 0.52, 0.1]} s={0.06} />
        </group>
        <LampHang p={[0, 3.0, -0.6]} f={f} />
        <FgBags />
      </group>;
    case 'kampunghalaman': {
      const cx = -1.15 + (1 - (1 - t) * (1 - t)) * 1.7;
      return <group>
        <Sky f={f} kind="dawn" />
        <S c={GREEN_D} p={[-3.1, 0.85, -2.8]} s={[2.1, 1.4, 0.7]} />
        <S c={GREEN} p={[3.15, 0.9, -2.8]} s={[2.0, 1.5, 0.7]} />
        <Floor id="floor-bukit" draw={grassField} />
        {/* winding river + hometown below */}
        <B c={WATER} p={[0.3, 0.06, -1.95]} s={[5.6, 0.1, 0.75]} r={[0, 0.16, 0]} />
        {Array.from({length: 8}, (_, i) => <B key={i} c="#ffffff" p={[-2.2 + i * 0.65 + Math.sin(f * 0.1 + i) * 0.05, 0.13, -1.95 + Math.sin(i) * 0.18]} s={[0.36, 0.04, 0.09]} />)}
        <House p={[-1.95, 0, -1.45]} wall="#f7ecd2" roof={RED_D} s={0.82} />
        <House p={[-0.75, 0, -1.65]} wall="#dcecd2" roof={STEEL} s={0.72} />
        <House p={[0.55, 0, -1.55]} wall="#fde8d8" roof="#a85a2a" s={0.78} />
        <House p={[1.75, 0, -1.4]} wall="#e2f0f8" roof={GREEN_D} s={0.7} />
        {/* rice terraces */}
        {[0, 1, 2].map((i) => <B key={i} c={i % 2 ? '#6ec85a' : '#8ad86e'} p={[-2.45 + i * 0.22, 0.1 + i * 0.13, -0.65 + i * 0.1]} s={[1.9 - i * 0.3, 0.14, 0.55]} />)}
        <Tree p={[2.45, 0, -0.85]} s={1.1} />
        <JasHujan p={[cx, bob * 0.5, -0.03]} />
        <Lantern p={[cx + 0.4, 0.72 + bob * 0.5, 0.16]} f={f} s={1.05} />
        <Leaves f={f} n={10} />
        <FgGround f={f} />
        <FgBags />
      </group>; }
    case 'rodatiapmalam':
      return <group>
        <Tex id="wall-mesin" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={concrete('#8a97a3', '#5a6672')} />
        <Floor id="floor-beton-mesin" draw={floorPaint('#7e8894', '#6e7884', '#4e5864', 8)} />
        <Sign text="RUANG MESIN" p={[-0.82, 0.62, -0.85]} w={0.72} h={0.36} bg={STEEL_D} />
        {/* big pipes along the wall */}
        <C c={STEEL} p={[0, 2.28, -1.72]} s={[0.17, 6.4, 0.17]} r={[0, 0, Math.PI / 2]} />
        <C c={STEEL_D} p={[0, 1.95, -1.78]} s={[0.12, 6.4, 0.12]} r={[0, 0, Math.PI / 2]} />
        {[ -2.2, 0.2, 2.3].map((x, i) => <Tor key={i} c={RED_D} p={[x, 2.28, -1.7]} s={0.2} r={[0, Math.PI / 2, 0]} />)}
        <Wheel p={[0.42, 1.3, -0.55]} f={f} r={0.9} speed={0.09} />
        {/* oil can in his crouch phase + drip */}
        <group position={[-0.02, 0.55 + Math.sin(f * 0.1) * 0.03, -0.32]} rotation={[0, 0, -0.55]} scale={[0.65, 0.65, 0.65]}>
          <C c={YELLOW} p={[0, 0, 0]} s={[0.08, 0.22, 0.08]} />
          <Cone c={STEEL_D} p={[0.1, 0.2, 0]} s={[0.05, 0.24, 0.05]} r={[0, 0, -0.8]} />
        </group>
        {Array.from({length: 4}, (_, i) => { const u = (f * 0.04 + i / 4) % 1;
          return <Glow key={i} c="#3a2c14" p={[0.32, 0.78 - u * 0.55, 0.14]} s={0.028} />; })}
        <JasHujan p={[-0.55, bob * 0.4, -0.08]} lean={-0.08} />
        <Lantern p={[-1.55, 0.95, 0.15]} f={f} s={1.3} />
        <C c="#33424f" p={[-1.55, 0.42, 0.15]} s={[0.05, 0.85, 0.05]} />
        <LampHang p={[1.35, 3.15, -0.7]} f={f} c={RED_D} />
        <FgBags />
      </group>;
    case 'banjirbesar': {
      const cx = t < 0.55 ? -1.3 + (t / 0.55) * (t / 0.55) * 0.95 : -0.35;
      return <group>
        <Sky f={f} kind="night" />
        <Tex id="wall-beton-malam" p={[0, 1.55, -2.35]} s={[8.4, 3.1]} draw={concrete('#7e8894', '#525c66')} />
        <Floor id="floor-beton-basah" draw={floorPaint('#5e6a76', '#4e5a66', '#39434e', 8)} />
        {/* flood water chest-high behind, spilling over */}
        <B c="#274a63" p={[0, 0.85, -1.95]} s={[7.6, 1.6, 0.55]} />
        {Array.from({length: 11}, (_, i) => <B key={i} c="#cfeaf8" p={[-3.3 + i * 0.66 + Math.sin(f * 0.18 + i * 2.1) * 0.1, 1.68 + Math.sin(f * 0.3 + i) * 0.06, -1.64]} s={[0.44, 0.07, 0.06]} />)}
        <B c="#3a6a8c" p={[0, 0.06, 0.55]} s={[7.2, 0.12, 1.3]} />
        {Array.from({length: 9}, (_, i) => <B key={i} c="#cfeaf8" p={[-3 + i * 0.72 + Math.sin(f * 0.2 + i) * 0.08, 0.21, 0.8 + (i % 3) * 0.32]} s={[0.4, 0.045, 0.1]} />)}
        <Railing z={-1.45} />
        <Sign text="AWAS BANJIR" p={[0.4, 1.72, -1.6]} w={0.88} h={0.4} bg={RED_D} />
        <C c="#33424f" p={[0.52, 1.1, -1.65]} s={[0.055, 2.0, 0.055]} />
        {/* emergency lever */}
        <group position={[0.35, 0, -0.6]}>
          <B c={RED_D} p={[0, 0.26, 0]} s={[0.42, 0.52, 0.42]} />
          <group rotation={[0, 0, 0.55 - Math.sin(Math.max(0, Math.min(1, (t - 0.5) * 2.2)) * Math.PI) * 0.95]}>
            <C c={STEEL_D} p={[0, 0.65, 0]} s={[0.045, 1.35, 0.045]} />
            <Glow c={RED} p={[0, 1.36, 0.03]} s={0.12} />
          </group>
        </group>
        <JasHujan p={[cx, bob, -0.08]} lean={-0.16} />
        <Lantern p={[cx + 0.44, 0.62 + bob, 0.2]} f={f} s={0.8} />
        <Rain f={f} n={64} />
        <Spray p={[0.7, 0.08, 0.1]} f={f} n={18} big={0.85} />
        <FgGround f={f} wet />
        <FgBags />
      </group>; }
    case 'pintuairbuka':
      return <group>
        <Sky f={f} kind="dawn" />
        <Tex id="wall-beton-fajar" p={[0, 2.0, -2.5]} s={[9.0, 4.0]} draw={concrete('#a8b0b8', '#6e777f')} />
        <Floor id="floor-beton-siang" draw={floorPaint('#9aa3ab', '#8a939c', '#646e78', 8)} />
        <group position={[0.65, 0, -1.55]}>
          <B c={STEEL_D} p={[0, 2.72, 0]} s={[2.5, 0.7, 0.35]} />
          {Array.from({length: 6}, (_, i) => <B key={i} c={STEEL} p={[-1.05 + i * 0.42, 2.72, 0.2]} s={[0.15, 0.66, 0.06]} />)}
          <B c="#eaf6ff" p={[0, 1.15, 0.28]} s={[2.3, 2.3, 0.3]} />
          <B c={WATER} p={[0, 0.66, 0.44]} s={[2.45, 1.25, 0.36]} />
          {Array.from({length: 10}, (_, i) => <B key={i} c="#ffffff" p={[-1.0 + i * 0.23, 1.65 - (i % 3) * 0.45 + Math.sin(f * 0.35 + i * 2) * 0.07, 0.66]} s={[0.13, 0.7, 0.05]} />)}
          {/* rainbow in the spray */}
          {[RED, '#f28c28', YELLOW, GREEN, WATER].map((c, i) => <Tor key={i} c={c} p={[0.15, 0.55, 0.85]} s={0.85 - i * 0.11} />)}
        </group>
        <Spray p={[0.65, 0.1, -0.5]} f={f} n={32} big={1.05} />
        <B c={WATER} p={[0.65, 0.07, 0.8]} s={[3.8, 0.13, 1.8]} />
        {Array.from({length: 9}, (_, i) => <B key={i} c="#ffffff" p={[-0.9 + i * 0.42 + Math.sin(f * 0.16 + i) * 0.06, 0.15, 0.8 + (i % 3) * 0.32]} s={[0.32, 0.04, 0.1]} />)}
        <Wheel p={[-1.55, 1.05, -0.85]} f={f} r={0.72} speed={0.09} />
        <JasHujan p={[-0.7, bob * 0.4, -0.03]} />
        <Leaves f={f} n={6} />
        <FgBags />
      </group>;
    case 'warganaik': {
      const wx = -1.65 + (1 - (1 - t) * (1 - t)) * 1.5;
      return <group>
        <Sky f={f} />
        <S c={GREEN} p={[-3.0, 0.8, -2.7]} s={[2.0, 1.3, 0.7]} />
        <S c={GREEN_D} p={[3.1, 0.85, -2.7]} s={[1.9, 1.4, 0.7]} />
        <Floor id="floor-jalan-naik" draw={dirtPath('#b09a72', '#7a6440')} />
        {/* uphill concrete path to the dam */}
        <B c={CONC} p={[0.4, 0.16, -0.5]} s={[6.8, 0.3, 1.9]} r={[0, 0, 0.1]} />
        <DamTower p={[2.35, 0.35, -1.95]} />
        <House p={[-2.35, 0, -1.7]} wall="#f7ecd2" roof={RED_D} s={0.9} />
        <Tree p={[-1.35, 0, -1.35]} s={1.0} />
        <Tree p={[1.25, 0.2, -1.5]} s={0.9} />
        {/* lanterns + food baskets carried up */}
        <Lantern p={[wx + 0.3, 0.72 + bob, 0.02]} f={f} s={0.85} />
        <Lantern p={[wx - 0.25, 0.9 + bob, -0.42]} f={f + 9} s={1.05} />
        <group position={[wx - 0.48, 0.92 + bob, -0.38]}>
          <C c="#a8763e" p={[0, 0, 0]} s={[0.24, 0.3, 0.24]} />
          <Cone c={GREEN} p={[0, 0.22, 0]} s={[0.26, 0.2, 0.26]} />
          <Glow c="#e85a24" p={[0.12, 0.14, 0.14]} s={0.06} />
        </group>
        <group position={[wx + 0.66, 0.58 + bob, 0.02]} scale={[0.78, 0.78, 0.78]}>
          <C c="#c25e28" p={[0, 0, 0]} s={[0.2, 0.26, 0.2]} />
          <S c={WHITE} p={[0, 0.16, 0]} s={[0.17, 0.1, 0.17]} />
        </group>
        <JasHujan p={[0.64, bob * 0.4, -0.18]} />
        <Leaves f={f} n={10} />
        <FgGround f={f} />
        <FgBags />
      </group>; }
    case 'putarbersama':
      return <group>
        <Sky f={f} />
        <Tex id="wall-beton-siang" p={[0, 1.55, -2.35]} s={[8.4, 3.1]} draw={concrete('#a8b0b8', '#6e777f')} />
        <Floor id="floor-beton-siang" draw={floorPaint('#9aa3ab', '#8a939c', '#646e78', 8)} />
        <DamTower p={[-2.15, 0, -1.9]} />
        <Sign text="BENDUNGAN" p={[-1.12, 1.72, -1.7]} w={0.72} h={0.36} bg={STEEL_D} />
        {/* green downstream village far right */}
        <House p={[2.45, 0, -1.85]} wall="#f7ecd2" roof={RED_D} s={0.72} />
        <House p={[1.65, 0, -2.05]} wall="#dcecd2" roof={STEEL} s={0.6} />
        <B c={WATER} p={[2.2, 0.3, -1.55]} s={[1.9, 0.4, 0.4]} />
        <Railing z={-1.5} />
        <Wheel p={[0.55, 1.32, -0.6]} f={f} r={0.98} speed={0.095} />
        <JasHujan p={[-0.75, bob * 0.4, -0.03]} lean={-0.08} />
        {/* shared food + lanterns at their feet */}
        <Lantern p={[-1.5, 0.62, 0.3]} f={f} s={1.2} />
        <C c="#33424f" p={[-1.5, 0.28, 0.3]} s={[0.05, 0.56, 0.05]} />
        <group position={[1.55, 0.18, 0.35]}>
          <C c="#a8763e" p={[0, 0, 0]} s={[0.3, 0.36, 0.3]} />
          <Cone c={GREEN} p={[0, 0.27, 0]} s={[0.32, 0.24, 0.32]} />
          <Glow c="#e85a24" p={[0.16, 0.16, 0.18]} s={0.07} />
          <Glow c={YELLOW} p={[-0.14, 0.18, 0.16]} s={0.06} />
        </group>
        <Sandbag p={[0.78, 0.16, 0.12]} s={1.0} />
        <Leaves f={f} n={11} />
        <FgGround f={f} wet />
        <FgBags />
      </group>;
    default:
      return <group><Sky f={f} /><Floor id="floor-beton-siang" draw={floorPaint('#9aa3ab', '#8a939c', '#646e78', 8)} /></group>;
  }
};
const SteamlessLamp: React.FC<{f: number}> = ({f}) => (<group position={[0.45, 1.05, -0.12]}>
  <Glow c="#ffd98a" p={[0, 0.08, 0.05]} s={0.07 + 0.01 * Math.sin(f * 0.3)} />
</group>);
export const SetAfter: React.FC<P> = () => null;
