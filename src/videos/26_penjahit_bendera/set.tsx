// Set: one shared stage redressed per shot into 14 physically different places on a
// house-to-house village journey. Dominant palette RED-WHITE + GREEN morning field;
// blue night + dawn gold only for the time transition. Dense layered sets, hero sign in
// the centre zone (margin >=8% when first shown, max 2 readable signs/shot), foreground
// props filling the bottom, secondary motion every shot (birds, leaves, steam, lamp,
// rooster, waving flag). Kit primitives + canvas only.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '26_penjahit_bendera/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
const RED = '#d8232a', RED_D = '#a8121c', WHITE = '#fffaf0', CREAM = '#fdf3d8', GREEN = '#3f9a3a', GREEN_D = '#2c7030', BROWN = '#8a5a2e', YELLOW = '#f2c230';
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 24);
const sph = new THREE.SphereGeometry(1, 20, 14);
const cone = new THREE.ConeGeometry(1, 1, 24);
const tor = new THREE.TorusGeometry(1, 0.09, 10, 32);
const cache = new Map<string, THREE.MeshToonMaterial>();
const mat = (c: string) => { let m = cache.get(c); if (!m) cache.set(c, m = new THREE.MeshToonMaterial({color: c})); return m; };
const B: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={box} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const C: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={cyl} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const S: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={sph} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Cone: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={cone} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Tor: React.FC<{c: string; p: V; s: number; r?: V}> = ({c, p, s, r}) => <mesh geometry={tor} material={mat(c)} position={p} scale={[s, s, s]} rotation={r} castShadow receiveShadow />;
const Glow: React.FC<{c: string; p: V; s: number}> = ({c, p, s}) => <mesh position={p} scale={[s, s, s]}><sphereGeometry args={[1, 16, 12]} /><meshBasicMaterial color={c} toneMapped={false} /></mesh>;
const R = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = RED_D, fg = '#ffffff', r}) => {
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
// ---------- canvas painters (each place: different palette / architecture / floor) ----------
const skyMorning = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3aa7e8'); gr.addColorStop(0.6, '#a8e0f4'); gr.addColorStop(1, '#fff3c8');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.95)';
  for (let i = 0; i < 7; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.4, s = 36 + R(i + 7) * 64;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.34, 0, 0, 7); g.fill(); } }
};
const skyDawn = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#4a5a9c'); gr.addColorStop(0.45, '#e87a5a'); gr.addColorStop(0.8, '#ffb36b'); gr.addColorStop(1, '#ffe9a0');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff3c8'; g.beginPath(); g.arc(w * 0.7, h * 0.66, h * 0.13, 0, 7); g.fill();
  g.fillStyle = 'rgba(74,90,156,.5)';
  for (let i = 0; i < 6; i++) { const x = R(i + 5) * w, y = h * (0.12 + R(i + 9) * 0.3);
    g.beginPath(); g.ellipse(x, y, 90 + R(i) * 90, 16, 0, 0, 7); g.fill(); }
};
const wallPaint = (base: string, stripe: string, low: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 86) { g.fillStyle = stripe; g.globalAlpha = 0.28; g.fillRect(x, 0, 34, h * 0.74); g.globalAlpha = 1; }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(60,50,30,${0.04 + R(i) * 0.08})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h * 0.7, 24 + R(i + 9) * 80, 10 + R(i + 3) * 30, 0, 0, 7); g.fill(); }
  g.fillStyle = low; g.fillRect(0, h * 0.74, w, h * 0.26);
  g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 4;
  for (let x = 0; x <= w; x += 86) { g.beginPath(); g.moveTo(x, h * 0.74); g.lineTo(x, h); g.stroke(); }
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
    g.strokeStyle = 'rgba(60,38,18,.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke();
    for (let i = 0; i < 9; i++) { g.strokeStyle = 'rgba(90,58,30,.35)'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(0, y * th + R(y * 9 + i) * th); g.bezierCurveTo(w * 0.3, y * th + R(i + 3) * th, w * 0.7, y * th + R(i + 5) * th, w, y * th + R(i + 7) * th); g.stroke(); } }
};
const grassField = (g: G, w: number, h: number) => {
  g.fillStyle = '#4aa83e'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.07)' : 'rgba(0,60,0,.10)'; g.fillRect(i * w / 8, 0, w / 8, h); }
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(20,90,25,${0.15 + R(i) * 0.3})`; g.fillRect(R(i + 3) * w, R(i + 7) * h, 4, 10 + R(i) * 14); }
  g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 10;
  g.strokeRect(w * 0.08, h * 0.1, w * 0.84, h * 0.8);
  g.beginPath(); g.arc(w / 2, h / 2, h * 0.22, 0, 7); g.stroke();
  g.beginPath(); g.moveTo(w / 2, h * 0.1); g.lineTo(w / 2, h * 0.9); g.stroke();
};
const polaTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#f7ecd2'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#8a6a48'; g.lineWidth = 8; g.setLineDash([22, 14]); g.strokeRect(w * 0.06, h * 0.05, w * 0.88, h * 0.9); g.setLineDash([]);
  g.textAlign = 'center'; g.fillStyle = '#5a4028';
  g.font = `bold ${h * 0.075}px Georgia,serif`; g.fillText('POLA BENDERA DESA', w / 2, h * 0.16, w * 0.82);
  // flag sketch red over white with dashed middle patch
  g.fillStyle = RED; g.fillRect(w * 0.18, h * 0.24, w * 0.64, h * 0.17);
  g.fillStyle = WHITE; g.fillRect(w * 0.18, h * 0.41, w * 0.64, h * 0.17);
  g.strokeStyle = '#5a4028'; g.lineWidth = 6; g.strokeRect(w * 0.18, h * 0.24, w * 0.64, h * 0.34);
  g.strokeStyle = RED_D; g.setLineDash([12, 9]); g.strokeRect(w * 0.42, h * 0.345, w * 0.16, h * 0.13); g.setLineDash([]);
  g.fillStyle = RED_D; g.font = `bold ${h * 0.085}px Georgia,serif`;
  g.fillText('12 × 8 METER', w / 2, h * 0.64, w * 0.8);
  g.fillStyle = GREEN_D; g.font = `bold italic ${h * 0.07}px Georgia,serif`;
  g.fillText('KAIN: SUMBANGAN WARGA', w / 2, h * 0.73, w * 0.84);
  g.fillStyle = '#8a6a48'; g.font = `italic ${h * 0.05}px Georgia,serif`;
  g.fillText('tiap rumah sepotong', w / 2, h * 0.82, w * 0.7);
};
const labelTex = (g: G, w: number, h: number) => {
  g.fillStyle = RED; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${R(i) * 0.08})`; g.fillRect(0, R(i + 2) * h, w, 5); }
  g.fillStyle = CREAM; g.fillRect(w * 0.1, h * 0.16, w * 0.8, h * 0.68);
  g.strokeStyle = RED_D; g.lineWidth = 10; g.strokeRect(w * 0.1, h * 0.16, w * 0.8, h * 0.68);
  g.textAlign = 'center'; g.fillStyle = '#5a4028';
  g.font = `bold ${h * 0.08}px Georgia,serif`; g.fillText('KAIN MERAH', w / 2, h * 0.32, w * 0.72);
  g.font = `${h * 0.055}px Georgia,serif`; g.fillText('satu gulungan', w / 2, h * 0.43);
  g.fillStyle = RED_D; g.font = `bold ${h * 0.105}px Georgia,serif`;
  g.fillText('Rp4.500.000', w / 2, h * 0.62, w * 0.74);
  g.font = `bold ${h * 0.055}px Georgia,serif`; g.fillText('HARGA PAS!', w / 2, h * 0.76);
};
const lubangTex = (g: G, w: number, h: number) => {
  g.fillStyle = RED; g.fillRect(0, 0, w, h * 0.5);
  g.fillStyle = WHITE; g.fillRect(0, h * 0.5, w, h * 0.5);
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(0,0,0,${R(i) * 0.07})`; g.fillRect(R(i + 1) * w, 0, 8, h); }
  // stitched patch seams: vertical divisions of donated pieces
  g.strokeStyle = 'rgba(90,40,30,.55)'; g.lineWidth = 5; g.setLineDash([16, 12]);
  for (const x of [0.22, 0.78]) { g.beginPath(); g.moveTo(w * x, 0); g.lineTo(w * x, h); g.stroke(); }
  g.beginPath(); g.moveTo(0, h * 0.5); g.lineTo(w, h * 0.5); g.stroke(); g.setLineDash([]);
  // the empty shirt-sized hole in the middle
  g.fillStyle = '#3a2c22'; g.fillRect(w * 0.38, h * 0.36, w * 0.24, h * 0.28);
  g.strokeStyle = YELLOW; g.lineWidth = 9; g.setLineDash([18, 12]);
  g.strokeRect(w * 0.38, h * 0.36, w * 0.24, h * 0.28); g.setLineDash([]);
  g.fillStyle = '#fff3c8'; g.textAlign = 'center'; g.font = `bold ${h * 0.07}px Georgia,serif`;
  g.fillText('?', w / 2, h * 0.54);
};
const bungaTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#7a4a8c'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 34; i++) { const x = R(i + 3) * w, y = R(i + 11) * h, s = 16 + R(i + 5) * 26;
    g.fillStyle = ['#e85a7a', '#f2c230', '#ffffff', '#e88ab0'][i % 4];
    for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + Math.cos(k * 1.26) * s * 0.55, y + Math.sin(k * 1.26) * s * 0.55, s * 0.42, s * 0.3, k, 0, 7); g.fill(); }
    g.fillStyle = '#f7e9a0'; g.beginPath(); g.arc(x, y, s * 0.26, 0, 7); g.fill(); }
  for (let i = 0; i < 22; i++) { g.fillStyle = 'rgba(90,180,90,.8)'; g.beginPath();
    g.ellipse(R(i + 21) * w, R(i + 31) * h, 20, 9, R(i) * 3, 0, 7); g.fill(); }
};
const fotoIstriTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#6b4a2e'; g.fillRect(0, 0, w, h);
  const x0 = w * 0.08, y0 = h * 0.07, pw = w * 0.84, ph = h * 0.72;
  const gr = g.createLinearGradient(0, y0, 0, y0 + ph); gr.addColorStop(0, '#f7d9a0'); gr.addColorStop(1, '#e8a878');
  g.fillStyle = gr; g.fillRect(x0, y0, pw, ph);
  // wife portrait: white ball head, bun, floral dress (same motif as the patch)
  g.fillStyle = '#7a4a8c'; g.beginPath();
  g.moveTo(x0 + pw * 0.32, y0 + ph); g.lineTo(x0 + pw * 0.42, y0 + ph * 0.52);
  g.lineTo(x0 + pw * 0.58, y0 + ph * 0.52); g.lineTo(x0 + pw * 0.68, y0 + ph); g.fill();
  for (let i = 0; i < 12; i++) { g.fillStyle = ['#e85a7a', '#f2c230', '#ffffff'][i % 3];
    g.beginPath(); g.arc(x0 + pw * (0.38 + R(i + 2) * 0.24), y0 + ph * (0.6 + R(i + 7) * 0.36), ph * 0.03, 0, 7); g.fill(); }
  g.fillStyle = '#fdf9f6'; g.beginPath(); g.arc(x0 + pw / 2, y0 + ph * 0.36, ph * 0.17, 0, 7); g.fill();
  g.fillStyle = '#3a2a22'; g.beginPath(); g.arc(x0 + pw / 2, y0 + ph * 0.22, ph * 0.1, Math.PI, 7); g.fill();
  g.beginPath(); g.arc(x0 + pw / 2, y0 + ph * 0.15, ph * 0.055, 0, 7); g.fill();
  g.strokeStyle = '#3a2a22'; g.lineWidth = 5;
  g.beginPath(); g.arc(x0 + pw * 0.44, y0 + ph * 0.36, ph * 0.035, 0, 7); g.stroke();
  g.beginPath(); g.arc(x0 + pw * 0.56, y0 + ph * 0.36, ph * 0.035, 0, 7); g.stroke();
  g.beginPath(); g.arc(x0 + pw / 2, y0 + ph * 0.42, ph * 0.05, 0.2, Math.PI - 0.2); g.stroke();
  g.strokeStyle = '#d8a83a'; g.lineWidth = 8; g.strokeRect(x0, y0, pw, ph);
  g.fillStyle = '#f7ecd2'; g.textAlign = 'center'; g.font = `bold italic ${h * 0.065}px Georgia,serif`;
  g.fillText('ISTRIKU', w / 2, h * 0.9, w * 0.7);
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
    return <S key={i} c={i % 2 ? '#7ec83a' : GREEN} p={[-2 + ((i * 0.61 + f * 0.008) % 4), 2.6 - u * 2.3, -0.6 + (i % 3) * 0.5]} s={[0.055, 0.03, 0.02]} r={[0, 0, f * 0.08 + i]} />; })}
</group>);
const Steam: React.FC<{p: V; f: number; big?: number}> = ({p, f, big = 1}) => (<group position={p}>
  {Array.from({length: 5}, (_, i) => { const u = ((f * 0.014 + i / 5) % 1);
    return <Glow key={i} c="#ffffff" p={[Math.sin(f * 0.07 + i * 2.1) * 0.08 * big, u * 0.55 * big, 0.03]} s={(0.03 + u * 0.07) * big} />; })}
</group>);
/** yellow measuring tape: two SHORT thin strips hanging from the neck (restage:
 * the old torus+long strips read as a ladder on the torso in every shot). The
 * stretched tape only appears on the cloth while he is actually measuring. */
const Meteran: React.FC<{p: V}> = ({p}) => (<group position={p}>
  {[-0.04, 0.04].map((x, i) => <group key={i} position={[x, -0.48, 0.045]} rotation={[0.08, 0, x * 1.2]}>
    <B c={YELLOW} p={[0, 0, 0]} s={[0.03, 0.15, 0.012]} />
    {[-0.05, 0, 0.05].map((y, k) => <B key={k} c="#3a2c22" p={[0, y, 0.009]} s={[0.024, 0.007, 0.004]} />)}
  </group>)}
</group>);
/** big tailor scissors, blades snipping (secondary/action prop) */
const Scissors: React.FC<{p: V; f: number; s?: number; r?: V}> = ({p, f, s: sc = 1, r}) => {
  const open = 0.16 + 0.22 * Math.abs(Math.sin(f * 0.3));
  return <group position={p} rotation={r} scale={[sc, sc, sc]}>
    {[open, -open].map((a, i) => <group key={i} rotation={[0, 0, a]}>
      <B c="#c8ccd4" p={[0.3, 0, 0]} s={[0.62, 0.055, 0.02]} />
      <Tor c="#3a3e46" p={[-0.14, i ? 0.07 : -0.07, 0]} s={0.075} />
    </group>)}
    <Glow c={YELLOW} p={[0, 0, 0.03]} s={0.035} />
  </group>;
};
/** folded cloth stack being handed over */
const ClothFold: React.FC<{p: V; c: string; r?: V; s?: number}> = ({p, c, r, s = 1}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <B c={c} p={[0, 0, 0]} s={[0.56, 0.16, 0.42]} />
  <B c={c} p={[0.03, 0.15, 0]} s={[0.5, 0.14, 0.38]} r={[0, 0.12, 0.03]} />
  <B c={WHITE} p={[0, 0.24, 0.1]} s={[0.34, 0.05, 0.2]} r={[0, -0.1, -0.04]} />
</group>);
/** standing cloth roll */
const Roll: React.FC<{p: V; c: string; h?: number; r?: V}> = ({p, c, h = 1.5, r}) => (<group position={p} rotation={r}>
  <C c={c} p={[0, h / 2, 0]} s={[0.17, h, 0.17]} />
  <C c={CREAM} p={[0, h + 0.01, 0]} s={[0.1, 0.03, 0.1]} />
  <Tor c="#8a6a48" p={[0, h * 0.55, 0]} s={0.18} r={[Math.PI / 2, 0, 0]} />
</group>);
/** big sewing machine: table, arm, moving needle, spinning wheel, cloth flowing */
const SewingMachine: React.FC<{p: V; f: number; bunga?: boolean}> = ({p, f, bunga}) => { const flow = ((f * 0.045) % 0.55); return <group position={[p[0], p[1] + Math.abs(Math.sin(f * 0.9)) * 0.012, p[2]]} rotation={[0, 0, Math.sin(f * 0.9) * 0.006]}>
  <B c="#6b4a2e" p={[0, 0.62, 0]} s={[1.7, 0.09, 0.8]} />
  {[[-0.75, -0.3], [0.75, -0.3], [-0.75, 0.3], [0.75, 0.3]].map(([x, z], i) => <B key={i} c="#4a3018" p={[x, 0.3, z]} s={[0.08, 0.6, 0.08]} />)}
  <B c="#2e3a44" p={[0.1, 1.02, -0.05]} s={[1.15, 0.22, 0.34]} />
  <B c="#2e3a44" p={[0.58, 0.82, -0.05]} s={[0.24, 0.42, 0.34]} />
  <B c="#2e3a44" p={[-0.42, 0.86, -0.05]} s={[0.2, 0.34, 0.3]} />
  <C c="#c8ccd4" p={[-0.42, 0.66 + Math.abs(Math.sin(f * 0.95)) * 0.13, 0.02]} s={[0.02, 0.26, 0.02]} />
  <group position={[0.78, 1.02, 0.16]} rotation={[0, 0, f * 0.34]}>
    <Tor c="#8a8f9a" p={[0, 0, 0]} s={0.3} />
    {[0, 1.05, 2.1].map((a, i) => <B key={i} c="#8a8f9a" p={[0, 0, 0]} s={[0.58, 0.04, 0.04]} r={[0, 0, a]} />)}
    <Glow c={YELLOW} p={[0, 0, 0.03]} s={0.05} />
  </group>
  {/* cloth flowing through: red / floral patch / white */}
  <B c={RED} p={[-0.6 + flow * 0.4, 0.7 + Math.sin(f * 0.2) * 0.015, 0.08]} s={[0.52, 0.04, 0.62]} r={[0, 0.15, 0.05]} />
  {bunga
    ? <Tex id="bunga-mesin" p={[-0.35, 0.72, 0.14]} s={[0.55, 0.5]} r={[-Math.PI / 2 + 0.25, 0, 0.1]} draw={bungaTex} basic />
    : <B c={WHITE} p={[-0.3, 0.7, 0.1]} s={[0.6, 0.04, 0.58]} r={[0, -0.1, -0.03]} />}
  <B c={WHITE} p={[0.15 + flow, 0.69, 0.12]} s={[0.8, 0.04, 0.6]} r={[0, 0.2, 0.04]} />
  <C c={YELLOW} p={[0.45, 1.22, -0.05]} s={[0.05, 0.14, 0.05]} r={[0, f * 0.3, 0]} />
</group>; };
/** waving flag banner: segmented red over white, optional floral patch in the middle */
const FlagWave: React.FC<{p: V; f: number; w?: number; h?: number; bunga?: boolean}> = ({p, f, w = 2.6, h = 1.3, bunga}) => {
  const seg = 7, sw = w / seg;
  return <group position={p}>
    {Array.from({length: seg}, (_, i) => { const x = -w / 2 + sw * (i + 0.5);
      const y = Math.sin(f * 0.11 + i * 0.85) * 0.13, rz = Math.cos(f * 0.11 + i * 0.85) * 0.18;
      return <group key={i} position={[x, y, Math.sin(f * 0.07 + i) * 0.05]} rotation={[0, Math.sin(f * 0.1 + i * 0.7) * 0.34, rz]}>
        <B c={RED} p={[0, h / 4, 0]} s={[sw + 0.02, h / 2, 0.035]} />
        <B c={WHITE} p={[0, -h / 4, 0]} s={[sw + 0.02, h / 2, 0.035]} />
      </group>; })}
    {bunga && <Tex id="bunga-bendera" p={[0, Math.sin(f * 0.11 + 3 * 0.85) * 0.13, 0.06]} s={[w * 0.2, h * 0.42]} draw={bungaTex} basic />}
  </group>;
};
const Tree: React.FC<{p: V; s?: number; c?: string}> = ({p, s = 1, c = GREEN}) => (<group position={p} scale={[s, s, s]}>
  <C c="#7a4a22" p={[0, 0.7, 0]} s={[0.14, 1.4, 0.14]} />
  <S c={c} p={[0, 1.75, 0]} s={[0.75, 0.65, 0.6]} />
  <S c={GREEN_D} p={[-0.5, 1.4, 0.1]} s={[0.45, 0.4, 0.4]} />
  <S c={c} p={[0.52, 1.45, -0.05]} s={[0.48, 0.42, 0.4]} />
  {[[0.3, 1.9], [-0.35, 1.65], [0.55, 1.3]].map(([x, y], i) => <Glow key={i} c={RED} p={[x, y, 0.45]} s={0.05} />)}
</group>);
const PotPlant: React.FC<{p: V; flower?: string; s?: number}> = ({p, flower = RED, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <C c="#b85a32" p={[0, 0.2, 0]} s={[0.24, 0.4, 0.18]} />
  <S c={GREEN_D} p={[0, 0.55, 0]} s={[0.3, 0.26, 0.3]} />
  <Glow c={flower} p={[0.16, 0.68, 0.16]} s={0.055} /><Glow c={YELLOW} p={[-0.14, 0.64, 0.18]} s={0.05} />
  <Glow c={flower} p={[0, 0.78, 0.1]} s={0.05} />
</group>);
const LampHang: React.FC<{p: V; f: number; c?: string}> = ({p, f, c = RED_D}) => (<group position={p}>
  <C c="#24382e" p={[0, 0.42, 0]} s={[0.025, 0.85, 0.025]} />
  <Cone c={c} p={[0, 0, 0]} s={[0.36, 0.28, 0.36]} />
  <Glow c="#ffd98a" p={[0, -0.14, 0.03]} s={0.13 + 0.012 * Math.sin(f * 0.2)} />
</group>);
const WindowUnit: React.FC<{p: V; w?: number; h?: number; curtain?: string; night?: boolean}> = ({p, w = 1.15, h = 1.45, curtain = RED, night}) => (<group position={p}>
  <B c="#5a4028" p={[0, 0, -0.04]} s={[w + 0.16, h + 0.16, 0.1]} />
  <mesh position={[0, 0, 0.02]}><planeGeometry args={[w, h]} /><meshBasicMaterial color={night ? '#2a3a6e' : '#bfe8fa'} toneMapped={false} /></mesh>
  {night && <Glow c="#fff3c8" p={[w * 0.28, h * 0.3, 0.04]} s={0.09} />}
  <B c="#5a4028" p={[0, 0, 0.05]} s={[0.06, h, 0.05]} />
  {[-1, 1].map((s) => <B key={s} c={curtain} p={[s * (w / 2 - 0.11), 0.08, 0.07]} s={[0.22, h - 0.12, 0.04]} />)}
  <B c="#7a4a22" p={[0, -h / 2 - 0.07, 0.1]} s={[w + 0.34, 0.09, 0.3]} />
</group>);
const Chicken: React.FC<{p: V; f: number}> = ({p, f}) => (<group position={p} rotation={[0, -0.4, Math.sin(f * 0.3) * 0.05]}>
  <S c={WHITE} p={[0, 0.26, 0]} s={[0.3, 0.26, 0.24]} />
  <S c={WHITE} p={[0.26, 0.48 + Math.sin(f * 0.3) * 0.03, 0]} s={[0.15, 0.15, 0.14]} />
  <Cone c={YELLOW} p={[0.44, 0.46, 0]} s={[0.07, 0.16, 0.07]} r={[0, 0, -Math.PI / 2]} />
  <S c={RED} p={[0.24, 0.64, 0]} s={[0.1, 0.07, 0.05]} />
  <Cone c={GREEN_D} p={[-0.3, 0.48, 0]} s={[0.16, 0.42, 0.08]} r={[0, 0, 0.8]} />
  {[-0.08, 0.1].map((x, i) => <C key={i} c={YELLOW} p={[x, 0.05, 0]} s={[0.02, 0.14, 0.02]} />)}
</group>);
const FgCloth: React.FC = () => (<group>
  <group position={[-1.6, 0, 1.15]} rotation={[0, 0.25, 0]}>
    <Roll p={[0, 0, 0]} c={RED} h={0.95} />
    <Roll p={[0.34, 0, 0.08]} c={WHITE} h={0.8} r={[0, 0, 0.1]} />
  </group>
  <PotPlant p={[1.65, 0, 1.2]} s={1.15} />
</group>);
// ---------- place shells (each: own palette / architecture / floor fingerprint) ----------
const Sky: React.FC<{f: number; dawn?: boolean}> = ({f, dawn}) => (<group>
  <Tex id={dawn ? 'sky-dawn' : 'sky-morning'} p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={dawn ? skyDawn : skyMorning} basic />
  {!dawn && <><Glow c="#ffd98a" p={[2.7, 3.8, -3.3]} s={0.42} /><Glow c="#fff3c8" p={[2.7, 3.8, -3.25]} s={0.3} /></>}
  <Birds f={f} />
</group>);
const Floor: React.FC<{id: string; draw: (g: G, w: number, h: number) => void}> = ({id, draw}) =>
  <Tex id={id} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={draw} />;

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t, lf} = shotAt(f);
  const bob = Math.abs(Math.sin(lf * 0.32)) * 0.05;
  switch (name) {
    case 'bengkelukur':
      return <group>
        <Tex id="wall-bengkel" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f3e2c2', RED, '#8a5a2e')} />
        <Floor id="floor-papan" draw={planks('#b8845a', '#a87448')} />
        <Sign text="BENGKEL JAHIT" p={[0.05, 1.56, -1.8]} w={1.05} h={0.38} bg={RED_D} />
        {/* giant red cloth spread on the floor + measuring tape across it */}
        <B c={RED} p={[0.35, 0.05, 0.25]} s={[3.1, 0.05, 1.5]} r={[0, -0.06, 0]} />
        <B c={WHITE} p={[0.35, 0.04, 1.05]} s={[3.1, 0.04, 0.55]} r={[0, -0.06, 0]} />
        {/* stretched tape on the cloth, its end travelling with his hands */}
        <B c={YELLOW} p={[-0.55 + Math.min(t / 0.58, 1) * 0.68, 0.13, 0.32]} s={[1.15 + Math.min(t / 0.58, 1) * 1.35, 0.03, 0.1]} />
        {Array.from({length: 9}, (_, i) => <B key={i} c="#3a2c22" p={[-1.05 + i * 0.28, 0.155, 0.32]} s={[0.025, 0.02, 0.08]} />)}
        <Glow c={RED_D} p={[-1.15 + Math.min(t / 0.58, 1) * 1.55, 0.17, 0.32]} s={0.055} />
        <Scissors p={[0.82, 0.3 + Math.abs(Math.sin(f * 0.16)) * 0.1, 0.6]} f={f} s={1.15} r={[0, -0.3, -0.5]} />
        {/* rolls + mannequin + machine behind */}
        <Roll p={[-1.5, 0, -1.15]} c={RED} h={1.7} /><Roll p={[-1.16, 0, -1.25]} c={WHITE} h={1.55} />
        <Roll p={[1.62, 0, -1.2]} c={GREEN} h={1.6} /><Roll p={[1.3, 0, -1.3]} c={YELLOW} h={1.45} />
        <group position={[0.98, 0, -0.95]}>
          <C c="#5a4028" p={[0, 0.45, 0]} s={[0.04, 0.9, 0.04]} />
          <S c="#e8d9b0" p={[0, 1.25, 0]} s={[0.3, 0.42, 0.24]} />
          <B c={RED} p={[0, 1.32, 0.1]} s={[0.5, 0.3, 0.3]} r={[0, 0, 0.12]} />
        </group>
        <WindowUnit p={[-1.9, 2.15, -1.86]} w={0.95} h={1.25} curtain={GREEN} />
        <LampHang p={[1.15, 3.15, -0.7]} f={f} />
        <Meteran p={[-1.0 + Math.min(t / 0.58, 1) * 1.35 + Math.max(0, t - 0.58) * 0.35, 0.64, 0.22]} />
        <FgCloth />
      </group>;
    case 'insertpola':
      return <group>
        <Tex id="wall-bengkel" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f3e2c2', RED, '#8a5a2e')} />
        <Floor id="floor-papan" draw={planks('#b8845a', '#a87448')} />
        <B c="#7a4a22" p={[0, 0.42, -0.75]} s={[3.0, 0.14, 0.85]} />
        <Tex id="pola-besar" p={[0, 1.14, -0.65]} s={[1.34, 1.62]} r={[0, 0, Math.sin(f * 0.05) * 0.015]} draw={polaTex} basic />
        <Scissors p={[0.85, 0.55 + Math.abs(Math.sin(f * 0.14)) * 0.12, 0.25]} f={f} s={1.25} r={[0, -0.25, -0.6]} />
        <B c={YELLOW} p={[0, 0.18, 0.45]} s={[2.6, 0.035, 0.12]} r={[0, 0.1, 0]} />
        <Roll p={[-1.35, 0.45, -0.5]} c={RED} h={1.05} /><Roll p={[1.4, 0.45, -0.55]} c={WHITE} h={0.95} />
        <LampHang p={[0, 3.0, -0.6]} f={f} />
        <FgCloth />
      </group>;
    case 'pasarkain': {
      const cx = t < 0.55 ? -1.35 + (1 - (1 - t / 0.55) * (1 - t / 0.55)) * 1.1 : -0.25 + (t - 0.55) * 0.33;
      return <group>
        <Sky f={f} />
        <Tex id="wall-pasar" p={[0, 1.6, -2.3]} s={[8.4, 3.2]} draw={wallPaint('#ffe9c8', '#f2a81e', '#c98d54')} />
        <Floor id="floor-tanah" draw={dirtPath('#c8a878', '#8a6a48')} />
        <Sign text="PASAR KAIN" p={[0, 2.32, -1.85]} w={1.4} h={0.46} bg={RED_D} />
        {[-1.85, 0.95].map((x, i) => <group key={i} position={[x, 0, -1.3]}>
          <B c="#7a4a22" p={[0, 0.5, 0]} s={[1.7, 0.1, 0.85]} />
          {[[-0.75, -0.32], [0.75, -0.32], [-0.75, 0.32], [0.75, 0.32]].map(([lx, lz], k) => <B key={k} c="#5a3616" p={[lx, 0.25, lz]} s={[0.07, 0.5, 0.07]} />)}
          <C c="#5a4028" p={[0, 1.2, 0]} s={[0.035, 1.4, 0.035]} />
          <Cone c={[RED, GREEN][i]} p={[0, 1.95, 0]} s={[1.15, 0.45, 1.15]} />
          {[RED, WHITE, YELLOW, '#e85a7a', GREEN].map((c, k) => <Roll key={k} p={[-0.62 + k * 0.32, 0.55, -0.12 + (k % 2) * 0.3]} c={c} h={0.85} />)}
        </group>)}
        <Meteran p={[cx, 1.08 + bob, 0.26]} />
        <FlagWave p={[0, 2.88, -1.55]} f={f} w={2.2} h={0.62} />
        <FgCloth />
      </group>; }
    case 'labelharga':
      return <group>
        <Tex id="wall-pasar" p={[0, 1.6, -2.3]} s={[8.4, 3.2]} draw={wallPaint('#ffe9c8', '#f2a81e', '#c98d54')} />
        <Floor id="floor-tanah" draw={dirtPath('#c8a878', '#8a6a48')} />
        <B c="#7a4a22" p={[0, 0.42, -0.75]} s={[3.0, 0.14, 0.85]} />
        <Tex id="label-besar" p={[0, 1.12, -0.65]} s={[1.38, 1.58]} r={[0, 0, Math.sin(f * 0.05) * 0.015]} draw={labelTex} basic />
        <B c={RED} p={[0, 0.16, 0.5]} s={[2.9, 0.1, 0.7]} r={[0, -0.06, 0]} />
        <B c={WHITE} p={[0, 0.24, 0.55]} s={[2.9, 0.05, 0.4]} r={[0, 0.05, 0]} />
        <Roll p={[-1.4, 0.45, -0.5]} c={WHITE} h={1.1} /><Roll p={[1.45, 0.45, -0.55]} c={GREEN} h={1.0} />
        <LampHang p={[0, 3.0, -0.6]} f={f} c={GREEN_D} />
        <FgCloth />
      </group>;
    case 'jalanpulang': {
      const cx = -1.45 + (1 - (1 - t) * (1 - t)) * 2.4;
      return <group>
        <Sky f={f} />
        <S c={GREEN} p={[-2.8, 0.55, -2.7]} s={[1.9, 1.1, 0.7]} />
        <S c={GREEN_D} p={[2.9, 0.5, -2.7]} s={[1.8, 1.0, 0.7]} />
        <Floor id="floor-sawahjalan" draw={(g, w, h) => { g.fillStyle = '#5cb84a'; g.fillRect(0, 0, w, h);
          g.fillStyle = 'rgba(255,255,255,.25)';
          for (let i = 0; i < 24; i++) g.fillRect(R(i + 2) * w, R(i + 6) * h, 50 + R(i) * 80, 8); }} />
        <B c="#6e6258" p={[0, 0.05, -0.2]} s={[6.6, 0.1, 1.5]} />
        <B c={WHITE} p={[0, 0.11, -0.2]} s={[6.6, 0.025, 0.1]} />
        {/* village gate sign */}
        <group position={[1.05, 0, -1.5]}>
          {[-0.75, 0.75].map((x, i) => <C key={i} c="#7a4a22" p={[x, 1.0, 0]} s={[0.06, 2.0, 0.06]} />)}
          <Sign text="DESA SUKAMAJU" p={[0, 1.78, 0.03]} w={1.2} h={0.4} bg={GREEN_D} />
        </group>
        <Tree p={[-2.3, 0, -1.3]} s={1.05} />
        {[-1.9, -0.9, 0.9].map((x, i) => <group key={i} position={[x, 0, -1.75]}>
          <C c="#5a4028" p={[0, 1.5, 0]} s={[0.04, 3.0, 0.04]} />
          <B c="#5a4028" p={[0, 2.75, 0]} s={[0.7, 0.05, 0.05]} />
        </group>)}
        <Meteran p={[cx, 1.08 + bob, -0.04]} />
        <Chicken p={[cx - 0.75, Math.abs(Math.sin(f * 0.35)) * 0.06, 0.45]} f={f} />
        <Chicken p={[cx - 1.15, Math.abs(Math.sin(f * 0.35 + 2)) * 0.05, 0.7]} f={f + 9} />
        <Leaves f={f} n={6} />
        <FgCloth />
      </group>; }
    case 'teraswarga':
      return <group>
        <Sky f={f} />
        <Tex id="wall-terasA" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#fde8d8', '#e85a7a', '#b85a32')} />
        <Floor id="floor-ubinA" draw={floorPaint('#f4d8c0', '#e8c4a8', '#b8845a', 8)} />
        <B c="#7a4a22" p={[-0.1, 1.15, -1.82]} s={[0.95, 2.3, 0.1]} />
        <Glow c={YELLOW} p={[0.18, 1.1, -1.74]} s={0.05} />
        <WindowUnit p={[1.75, 2.1, -1.86]} w={0.95} h={1.3} curtain={GREEN} />
        {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? WHITE : RED} p={[-1.9 + i * 0.475, 2.78, -1.5]} s={[0.475, 0.05, 0.95]} r={[0.42, 0, 0]} />)}
        {/* laundry line with red-white cloth */}
        <B c="#5a4028" p={[-1.55, 2.5, -1.1]} s={[1.9, 0.025, 0.025]} />
        {[RED, WHITE, RED].map((c, i) => <B key={i} c={c} p={[-2.15 + i * 0.6, 2.18 + Math.sin(f * 0.07 + i * 1.4) * 0.03, -1.1]} s={[0.5, 0.6, 0.03]} r={[0, 0, Math.sin(f * 0.06 + i) * 0.06]} />)}
        <ClothFold p={[0.1 + Math.min(t * 2, 1) * 0.42, 0.52 + Math.max(0, Math.sin((lf % 54) / 54 * Math.PI * 2 - 0.6)) * 0.34, 0.5]} c={RED} s={1.05} r={[0, 0, Math.sin(f * 0.12) * 0.08]} />
        <PotPlant p={[-1.9, 0, -0.5]} s={1.2} /><PotPlant p={[1.95, 0, -0.45]} flower={YELLOW} s={1.1} />
        <Meteran p={[0.5, 1.02, 0.31]} />
        <FgCloth />
      </group>;
    case 'dapurwarga':
      return <group>
        <Tex id="wall-dapur" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#e2f0dc', GREEN, '#5a7a4a')} />
        <Floor id="floor-keramik" draw={floorPaint('#e8f4e0', '#b8dcb0', '#7ab84a', 9)} />
        <WindowUnit p={[1.85, 2.15, -1.86]} w={0.95} h={1.3} curtain={YELLOW} />
        {/* stove with steaming pot */}
        <group position={[-1.75, 0, -1.15]}>
          <B c="#8a8f9a" p={[0, 0.45, 0]} s={[1.15, 0.9, 0.8]} />
          <C c="#3a3e46" p={[0, 1.02, 0]} s={[0.34, 0.3, 0.34]} />
          <Glow c="#e85a24" p={[0, 0.35, 0.42]} s={0.14 + 0.02 * Math.sin(f * 0.25)} />
          <Steam p={[0, 1.2, 0.05]} f={f} big={1.1} />
        </group>
        {/* plate shelf */}
        <group position={[0.35, 2.15, -1.8]}>
          <B c="#7a4a22" p={[0, 0, 0]} s={[1.7, 0.07, 0.34]} />
          {Array.from({length: 5}, (_, i) => <C key={i} c={[WHITE, '#bfe8fa', WHITE, '#ffe9a0', WHITE][i]}
            p={[-0.62 + i * 0.32, 0.24, 0.04]} s={[0.14, 0.04, 0.14]} r={[Math.PI / 2.4, 0, 0]} />)}
        </group>
        <group position={[1.35, 0, -0.85]}>
          <B c="#8a5a2e" p={[0, 0.62, 0]} s={[1.15, 0.07, 0.75]} />
          {[[-0.5, -0.3], [0.5, -0.3], [-0.5, 0.3], [0.5, 0.3]].map(([x, z], i) => <B key={i} c="#5a3616" p={[x, 0.3, z]} s={[0.07, 0.6, 0.07]} />)}
          <C c={RED} p={[-0.25, 0.78, 0.05]} s={[0.13, 0.24, 0.13]} />
          <Steam p={[-0.25, 0.92, 0.08]} f={f} big={0.8} />
        </group>
        {/* tablecloth unfolding wide between them */}
        <group position={[-0.02, 0.46 + Math.max(0, Math.sin((lf % 54) / 54 * Math.PI * 2 - 0.6)) * 0.22, 0.48]} rotation={[0.15, 0, Math.sin(f * 0.1) * 0.05]}>
          <B c={WHITE} p={[0, 0, 0]} s={[0.5 + Math.min(t * 1.8, 1) * 0.65, 0.05, 0.62]} />
          <B c={RED} p={[0, 0.045, 0]} s={[0.45 + Math.min(t * 1.8, 1) * 0.62, 0.02, 0.1]} />
        </group>
        <LampHang p={[-0.7, 3.15, -0.7]} f={f} c={GREEN_D} />
        <Meteran p={[0.52, 0.92, 0.31]} />
        <FgCloth />
      </group>;
    case 'sekolahsumbang':
      return <group>
        <Sky f={f} />
        <Tex id="wall-sekolah" p={[0, 2.05, -2.15]} s={[8.4, 4.1]} draw={wallPaint('#fdf3d8', YELLOW, RED_D)} />
        <Floor id="floor-lapangan" draw={dirtPath('#c8b088', '#9a7a52')} />
        <Sign text="SEKOLAH DASAR" p={[-0.3, 2.2, -2.0]} w={1.35} h={0.48} bg={RED_D} />
        {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? WHITE : RED} p={[-1.9 + i * 0.475, 2.82, -1.7]} s={[0.475, 0.05, 0.9]} r={[0.42, 0, 0]} />)}
        <WindowUnit p={[-2.3, 1.75, -2.06]} w={0.95} h={1.25} curtain={GREEN} />
        <WindowUnit p={[2.35, 1.75, -2.06]} w={0.95} h={1.25} curtain={RED} />
        <group position={[-1.65, 0, -0.95]}>
          <C c="#8a8f9a" p={[0, 1.55, 0]} s={[0.035, 3.1, 0.035]} />
          <FlagWave p={[0.42, 2.78, 0]} f={f} w={0.85} h={0.52} />
        </group>
        <ClothFold p={[-0.05, 0.5 + Math.max(0, Math.sin((lf % 54) / 54 * Math.PI * 2 - 0.6)) * 0.32, 0.5]} c={WHITE} s={1.05} r={[0, 0, Math.sin(f * 0.14) * 0.1]} />
        <Meteran p={[-0.55, 0.92, 0.31]} />
        <Leaves f={f} n={6} />
        <FgCloth />
      </group>;
    case 'lumbung':
      return <group>
        <Sky f={f} />
        <Tex id="wall-lumbung" p={[0, 2.05, -2.0]} s={[8.4, 4.1]} draw={wallPaint('#e8c878', '#c89838', '#8a6a30')} />
        <Floor id="floor-jerami" draw={dirtPath('#d8b868', '#a8843a')} />
        <Sign text="LUMBUNG" p={[0, 2.45, -1.85]} w={1.25} h={0.46} bg="#8a6a30" />
        <Cone c="#a85a2a" p={[0, 3.6, -1.95]} s={[3.2, 1.1, 1.2]} r={[0, Math.PI / 4, 0]} />
        <B c="#6b4a2e" p={[0.1, 1.05, -1.86]} s={[1.1, 2.1, 0.1]} />
        {/* hay bales + sacks */}
        {[[-2.05, -1.1], [-1.55, -1.3], [2.1, -1.15]].map(([x, z], i) => <C key={i} c="#e8c85a" p={[x, 0.42, z]} s={[0.44, 0.62, 0.44]} r={[Math.PI / 2, 0, 0]} />)}
        {[[-1.35, -0.55], [1.6, -0.6], [2.05, -0.35]].map(([x, z], i) => <group key={i} position={[x, 0, z]}>
          <S c="#c8a878" p={[0, 0.34, 0]} s={[0.36, 0.38, 0.32]} />
          <C c="#8a6a48" p={[0, 0.72, 0]} s={[0.14, 0.12, 0.14]} />
        </group>)}
        <ClothFold p={[-0.55 + Math.min(Math.max((t - 0.35) * 2.2, 0), 1) * 1.05, 0.54 + Math.sin(Math.min(Math.max((t - 0.35) * 2.2, 0), 1) * Math.PI) * 0.3, 0.5]} c="#e8d9b0" s={1.05} r={[0, 0, Math.sin(f * 0.13) * 0.12]} />
        <Chicken p={[1.55, Math.abs(Math.sin(f * 0.3)) * 0.05, 0.55]} f={f} />
        <Tree p={[2.55, 0, -1.5]} s={1.1} />
        <Meteran p={[0.54, 0.92, 0.31]} />
        <FgCloth />
      </group>;
    case 'balaidesa': {
      const cx = t < 0.66 ? -1.25 + (1 - (1 - t / 0.66) * (1 - t / 0.66)) * 1.97 : 0.72;
      return <group>
        <Sky f={f} />
        <Tex id="wall-balai" p={[0, 2.05, -2.15]} s={[8.4, 4.1]} draw={wallPaint('#fdf0d0', GREEN, '#7a4a22')} />
        <Floor id="floor-pendopo" draw={floorPaint('#d8c8a8', '#c4b090', '#8a7a5a', 9)} />
        <Sign text="BALAI DESA" p={[0, 2.5, -2.0]} w={1.4} h={0.48} bg={GREEN_D} />
        <Cone c="#a85a2a" p={[0, 3.75, -2.05]} s={[3.6, 1.15, 1.3]} r={[0, Math.PI / 4, 0]} />
        {[-2.35, -1.2, 1.2, 2.35].map((x, i) => <C key={i} c="#7a4a22" p={[x, 1.45, -1.55]} s={[0.09, 2.9, 0.09]} />)}
        {/* half-made giant flag spread on the floor + cloth piles */}
        <B c={RED} p={[0, 0.05, 0.3]} s={[4.3, 0.05, 1.15]} />
        <B c={WHITE} p={[0, 0.045, 1.25]} s={[4.3, 0.045, 0.75]} />
        <B c="#3a2c22" p={[0.1, 0.09, 0.72]} s={[0.62, 0.04, 0.55]} />
        <B c={YELLOW} p={[(-1.45 + cx) / 2, 0.14, 0.28]} s={[cx + 1.45, 0.03, 0.1]} />
        {Array.from({length: 11}, (_, i) => <B key={i} c="#3a2c22" p={[-1.35 + i * 0.3, 0.165, 0.28]} s={[0.025, 0.02, 0.08]} />)}
        <Glow c={RED_D} p={[cx + 0.28, 0.18, 0.28]} s={0.055} />
        <Scissors p={[-1.55, 0.3 + Math.abs(Math.sin(f * 0.15)) * 0.1, 0.6]} f={f} s={1.2} r={[0, 0.3, -0.5]} />
        <ClothFold p={[-2.05, 0.18, -0.7]} c={RED} /><ClothFold p={[2.05, 0.18, -0.7]} c={WHITE} />
        <ClothFold p={[-1.7, 0.18, -1.15]} c={WHITE} s={0.9} /><ClothFold p={[1.75, 0.18, -1.15]} c={RED} s={0.9} />
        <Meteran p={[cx, (t < 0.66 ? 0.8 + bob : 1.0), 0.24]} />
        <Leaves f={f} n={5} />
      </group>; }
    case 'insertlubang':
      return <group>
        <Tex id="wall-balai" p={[0, 2.05, -2.15]} s={[8.4, 4.1]} draw={wallPaint('#fdf0d0', GREEN, '#7a4a22')} />
        <Floor id="floor-pendopo" draw={floorPaint('#d8c8a8', '#c4b090', '#8a7a5a', 9)} />
        <B c="#7a4a22" p={[0, 0.42, -0.75]} s={[3.2, 0.14, 0.85]} />
        <Tex id="lubang-besar" p={[0, 1.16, -0.65]} s={[1.56, 1.42]} r={[0, 0, Math.sin(f * 0.04) * 0.012]} draw={lubangTex} basic />
        <Sign text="KURANG SEPOTONG" p={[0, 0.86, -0.28]} w={1.18} h={0.34} bg={CREAM} fg={RED_D} r={[-0.18, 0, 0]} />
        <B c={RED} p={[-0.9, 0.14, 0.55]} s={[1.7, 0.09, 0.65]} r={[0, 0.18, 0]} />
        <B c={WHITE} p={[0.95, 0.14, 0.55]} s={[1.7, 0.09, 0.65]} r={[0, -0.15, 0]} />
        <ClothFold p={[-1.55, 0.62, -0.5]} c={RED} /><ClothFold p={[1.6, 0.62, -0.55]} c={WHITE} />
        <LampHang p={[0, 3.0, -0.6]} f={f} c={GREEN_D} />
        <FgCloth />
      </group>;
    case 'bengkelmalam':
      return <group>
        <Tex id="wall-bengkelmalam" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#4a4a68', '#3a3a58', '#2c2c44')} />
        <Floor id="floor-papanmalam" draw={planks('#6e4e34', '#5e4028')} />
        <WindowUnit p={[1.15, 2.0, -1.86]} w={1.0} h={1.35} curtain={RED_D} night />
        <Roll p={[-2.15, 0, -1.15]} c={RED_D} h={1.7} /><Roll p={[-1.78, 0, -1.25]} c="#c8c4b8" h={1.55} />
        <SewingMachine p={[0.18, 0, -0.62]} f={f} />
        <LampHang p={[0.35, 2.5, -0.5]} f={f} />
        <Glow c="#ffd98a" p={[0.35, 2.25, -0.35]} s={0.34 + 0.02 * Math.sin(f * 0.2)} />
        <Meteran p={[-0.5, 0.92, -0.14]} />
        <FgCloth />
      </group>;
    case 'fajarluar':
      return <group>
        <Sky f={f} dawn />
        <S c="#4a5a48" p={[-2.9, 0.5, -2.7]} s={[1.8, 1.0, 0.7]} />
        <Tex id="wall-fasad" p={[1.25, 1.8, -2.3]} s={[5.4, 3.6]} draw={wallPaint('#f3e2c2', RED, '#8a5a2e')} />
        <Cone c="#a85a2a" p={[1.25, 3.85, -2.2]} s={[2.5, 0.95, 1.1]} r={[0, Math.PI / 4, 0]} />
        <Floor id="floor-rumputfajar" draw={dirtPath('#5a9a4a', '#3a7030')} />
        <Sign text="BENGKEL JAHIT" p={[-0.05, 1.8, -2.12]} w={1.05} h={0.38} bg={RED_D} />
        <B c="#7a4a22" p={[0.7, 1.0, -2.18]} s={[0.85, 2.0, 0.1]} />
        <Glow c="#ffd98a" p={[1.85, 1.9, -2.1]} s={0.16} />
        {/* fence + crowing rooster */}
        {Array.from({length: 7}, (_, i) => <B key={i} c={i % 2 ? '#a8845a' : '#97744a'} p={[-2.3 + i * 0.5, 0.48, -1.05]} s={[0.32, 0.96, 0.07]} r={[0, 0, (R(i) - 0.5) * 0.05]} />)}
        <B c="#7a4a22" p={[-0.85, 0.72, -1.08]} s={[3.4, 0.09, 0.05]} />
        <group position={[-1.05, 0.9 + Math.abs(Math.sin(f * 0.28)) * 0.07, -1.05]} scale={[0.9, 0.9, 0.9]}><Chicken p={[0, 0, 0]} f={f} /></group>
        <Chicken p={[1.5, Math.abs(Math.sin(f * 0.32)) * 0.05, 0.35]} f={f + 5} />
        <Tree p={[-2.45, 0, -1.4]} s={1.1} c={GREEN_D} />
        <Meteran p={[-0.5, 1.08, -0.04]} />
        <Leaves f={f} n={5} />
      </group>;
    case 'kamarlemari':
      return <group>
        <Tex id="wall-kamar" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f3e0d0', '#c88a6a', '#8a6a48')} />
        <Floor id="floor-papankamar" draw={planks('#c89868', '#b8845a')} />
        {/* wardrobe with open doors + hanging clothes */}
        <group position={[0.75, 0, -1.55]}>
          <B c="#6b4a2e" p={[0, 1.3, -0.12]} s={[1.7, 2.6, 0.5]} />
          <B c="#3a2c22" p={[0, 1.3, 0.1]} s={[1.45, 2.35, 0.08]} />
          {[RED, GREEN, '#7a4a8c', YELLOW].map((c, i) => <B key={i} c={c} p={[-0.52 + i * 0.35, 1.55, 0.16]} s={[0.28, 1.15, 0.05]} r={[0, 0, Math.sin(f * 0.05 + i) * 0.03]} />)}
          <group position={[-0.85, 0, 0.18]} rotation={[0, -0.15 - Math.min(t * 3, 1) * 0.95, 0]}><B c="#7a4a22" p={[0.42, 1.3, 0]} s={[0.84, 2.55, 0.07]} /></group>
          <group position={[0.85, 0, 0.18]} rotation={[0, 0.12 + Math.min(t * 3, 1) * 0.8, 0]}><B c="#7a4a22" p={[-0.42, 1.3, 0]} s={[0.84, 2.55, 0.07]} /></group>
        </group>
        {/* wife photo on the wall */}
        <Tex id="foto-istri" p={[-1.02, 1.68, -1.84]} s={[0.8, 1.0]} r={[0, 0, -0.02]} draw={fotoIstriTex} basic />
        {/* bed */}
        <group position={[-1.8, 0, -0.75]}>
          <B c="#7a4a22" p={[0, 0.32, 0]} s={[1.5, 0.28, 0.85]} />
          <B c={WHITE} p={[0.05, 0.52, 0]} s={[1.4, 0.14, 0.78]} />
          <B c={RED} p={[0.3, 0.58, 0]} s={[0.85, 0.1, 0.8]} />
          <B c={CREAM} p={[-0.5, 0.6, 0]} s={[0.42, 0.14, 0.55]} />
          <B c="#6b4a2e" p={[-0.78, 0.75, 0]} s={[0.09, 1.1, 0.85]} />
        </group>
        {/* the floral dress he lifts */}
        <group position={[0.34 - Math.max(0, t - 0.55) * 1.2, 0.64 + Math.max(0, Math.sin((lf % 54) / 54 * Math.PI * 2 - 0.6)) * 0.38, -0.38]} rotation={[0, -0.15, Math.sin(f * 0.08) * 0.07]}>
          <Tex id="baju-bunga" p={[0, 0, 0]} s={[0.5, 0.78]} draw={bungaTex} basic />
          <B c="#5a4028" p={[0, 0.55, -0.02]} s={[0.5, 0.035, 0.035]} r={[0, 0, 0.18]} />
          <B c="#5a4028" p={[0, 0.55, -0.02]} s={[0.5, 0.035, 0.035]} r={[0, 0, -0.18]} />
        </group>
        <LampHang p={[-0.7, 3.15, -0.7]} f={f} />
        <Meteran p={[t < 0.4 ? -0.15 + t * 0.83 : 0.18 - (t - 0.4) * 1.0, 1.02, -0.06]} />
        <FgCloth />
      </group>;
    case 'jahitbunga':
      return <group>
        <Tex id="wall-bengkel" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f3e2c2', RED, '#8a5a2e')} />
        <Floor id="floor-papan" draw={planks('#b8845a', '#a87448')} />
        <WindowUnit p={[-1.95, 2.2, -1.86]} w={0.95} h={1.3} curtain={GREEN} />
        <SewingMachine p={[0.18, 0, -0.62]} f={f} bunga />
        {/* flag growing behind: red-white with floral centre */}
        <FlagWave p={[0.55, 2.35, -1.55]} f={f} w={2.7} h={1.25} bunga />
        <Roll p={[2.25, 0, -1.1]} c={WHITE} h={1.5} />
        <LampHang p={[0.4, 3.2, -0.6]} f={f} />
        <Meteran p={[-0.54, 0.92, -0.09]} />
        <FgCloth />
      </group>;
    case 'jalanbentang':
      return <group>
        <Sky f={f} />
        {/* houses both sides */}
        {[[-2.55, '#fde8d8', RED_D], [2.6, '#e2f0dc', GREEN_D]].map(([x, wall, roof], i) => <group key={i} position={[x as number, 0, -1.9]}>
          <B c={wall as string} p={[0, 1.15, 0]} s={[1.7, 2.3, 0.6]} />
          <Cone c={roof as string} p={[0, 2.75, 0]} s={[1.35, 0.85, 0.9]} r={[0, Math.PI / 4, 0]} />
          <B c="#7a4a22" p={[0, 0.75, 0.32]} s={[0.55, 1.5, 0.06]} />
          <B c="#bfe8fa" p={[-0.5, 1.55, 0.32]} s={[0.42, 0.55, 0.05]} />
          <B c="#bfe8fa" p={[0.52, 1.55, 0.32]} s={[0.42, 0.55, 0.05]} />
        </group>)}
        <Floor id="floor-jalanbentang" draw={dirtPath('#9a8a76', '#6e6258')} />
        <B c="#6e6258" p={[0, 0.05, -0.1]} s={[6.8, 0.1, 2.2]} />
        <B c={WHITE} p={[0, 0.11, -0.1]} s={[6.8, 0.025, 0.1]} />
        {/* the giant flag spread across the whole street */}
        <FlagWave p={[0, 1.45 + Math.sin(f * 0.07) * 0.09, -0.55]} f={f} w={4.6} h={1.85} bunga />
        <Tree p={[-2.5, 0, -0.9]} s={1.0} /><Tree p={[2.55, 0, -0.85]} s={0.95} />
        <Meteran p={[-0.82, 1.02, 0.41]} />
        <Leaves f={f} n={7} />
      </group>;
    case 'tiangkerek': {
      const rise = 1.05 + t * 2.15;
      return <group>
        <Sky f={f} />
        <S c={GREEN} p={[-2.9, 0.5, -2.7]} s={[1.8, 1.0, 0.7]} />
        <S c={GREEN_D} p={[3.0, 0.45, -2.7]} s={[1.7, 0.95, 0.7]} />
        <Floor id="floor-lapangan-hijau" draw={grassField} />
        <group position={[-0.55, 0, -1.65]}>
          {[-0.7, 0.7].map((x, i) => <C key={i} c="#7a4a22" p={[x, 0.85, 0]} s={[0.05, 1.7, 0.05]} />)}
          <Sign text="LAPANGAN DESA" p={[0, 1.72, 0.03]} w={1.28} h={0.4} bg={GREEN_D} />
        </group>
        {/* tall flagpole + rising flag + rope to their hands */}
        <group position={[0.45, 0, -0.75]}>
          <C c="#c8ccd4" p={[0, 2.3, 0]} s={[0.04, 4.6, 0.04]} />
          <Glow c={YELLOW} p={[0, 4.65, 0]} s={0.09} />
          <C c="#8a8f9a" p={[0, 0.18, 0]} s={[0.34, 0.36, 0.34]} />
          <FlagWave p={[0.85, rise, 0]} f={f} w={1.7} h={0.95} bunga />
          <B c="#5a4028" p={[-0.28, rise / 2 + 0.45, 0.25]} s={[0.025, rise + 0.6, 0.025]} r={[0, 0, 0.16]} />
        </group>
        <Tree p={[-2.75, 0, -1.35]} s={1.05} /><Tree p={[2.6, 0, -1.2]} s={1.0} />
        <Meteran p={[-0.62, 1.05, 0.11]} />
        <Leaves f={f} n={6} />
      </group>; }
    case 'sekolahupacara':
      return <group>
        <Sky f={f} />
        <Tex id="wall-sekolah" p={[0, 2.05, -2.15]} s={[8.4, 4.1]} draw={wallPaint('#fdf3d8', YELLOW, RED_D)} />
        <Floor id="floor-lapangan-hijau" draw={grassField} />
        <Sign text="UPACARA BENDERA" p={[0, 2.32, -2.0]} w={1.65} h={0.48} bg={RED_D} />
        {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? WHITE : RED} p={[-1.9 + i * 0.475, 3.0, -1.7]} s={[0.475, 0.05, 0.9]} r={[0.42, 0, 0]} />)}
        <group position={[1.7, 0, -1.15]}>
          <C c="#c8ccd4" p={[0, 1.9, 0]} s={[0.035, 3.8, 0.035]} />
          <FlagWave p={[0.62, 3.25, 0]} f={f} w={1.25} h={0.72} bunga />
        </group>
        <WindowUnit p={[-2.35, 1.7, -2.06]} w={0.9} h={1.2} curtain={GREEN} />
        <Meteran p={[1.05, 1.08, -0.39]} />
        <Leaves f={f} n={6} />
        <PotPlant p={[-1.7, 0, 0.9]} s={1.1} /><PotPlant p={[1.75, 0, 0.95]} flower={YELLOW} s={1.05} />
      </group>;
    case 'aerialbendera':
      return <group>
        <Sky f={f} />
        <Floor id="floor-lapangan-hijau" draw={grassField} />
        {/* village rooftops at the field edges (aerial scale) */}
        {[[-2.6, -2.2, RED_D], [-1.2, -2.45, '#a85a2a'], [1.5, -2.45, GREEN_D], [2.75, -2.15, RED_D]].map(([x, z, roof], i) => <group key={i} position={[x as number, 0, z as number]}>
          <B c="#f7ecd2" p={[0, 0.4, 0]} s={[1.05, 0.8, 0.8]} />
          <Cone c={roof as string} p={[0, 1.05, 0]} s={[0.85, 0.55, 0.7]} r={[0, Math.PI / 4, 0]} />
        </group>)}
        <Tree p={[-2.5, 0, -1.2]} s={0.95} /><Tree p={[2.6, 0, -1.15]} s={0.9} />
        {/* giant flag on the tall pole, floral patch in the middle */}
        <group position={[0, 0, -0.85]}>
          <C c="#c8ccd4" p={[0, 1.55, 0]} s={[0.04, 3.1, 0.04]} />
          <Glow c={YELLOW} p={[0, 3.15, 0]} s={0.09} />
          <C c="#8a8f9a" p={[0, 0.16, 0]} s={[0.36, 0.32, 0.36]} />
          <FlagWave p={[0.15, 2.25, 0]} f={f} w={3.6} h={1.75} bunga />
        </group>
        <Meteran p={[0, 1.1, 0.51]} />
        <Leaves f={f} n={7} />
      </group>;
    default:
      return <group><Sky f={f} /><Floor id="floor-lapangan-hijau" draw={grassField} /></group>;
  }
};
export const SetAfter: React.FC<P> = () => null;
