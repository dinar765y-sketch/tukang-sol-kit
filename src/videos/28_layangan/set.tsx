// Set: one shared stage redressed per shot into 12 physically different places under an
// orange-purple sunset. Dominant palette SENJA JINGGA-UNGU + the giant multicolour kite as
// the constant accent; golden morning only for the flashback, blue-purple night for porch/leaving.
// Dense layered sets, hero sign in the centre zone (margin >=8% when first shown, max 2
// readable signs/shot), foreground props filling the bottom, sky always filled with clouds,
// birds and small kites (never an empty band), secondary motion every shot (kite tail wave,
// leaves, windmill, flag, lamps, steam). Kit primitives + canvas only.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '28_layangan/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
const JINGGA = '#f2762e', JINGGA_D = '#c84e1e', UNGU = '#6a3a8c', UNGU_D = '#45265e', CREAM = '#fdf0d8', BROWN = '#8a5a32';
const MERAH = '#e83a3a', KUNING = '#f2c230', TEAL = '#1eb8a8';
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

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = UNGU_D, fg = '#ffffff', r}) => {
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
const skySenja = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#45265e'); gr.addColorStop(0.38, '#8c3a7a'); gr.addColorStop(0.68, '#f2762e'); gr.addColorStop(1, '#ffd98a');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff3c8'; g.beginPath(); g.arc(w * 0.7, h * 0.74, h * 0.14, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,214,170,.85)';
  for (let i = 0; i < 8; i++) { const x = R(i + 5) * w, y = h * (0.08 + R(i + 9) * 0.42), s = 60 + R(i) * 110;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 12, s, s * 0.3, 0, 0, 7); g.fill(); } }
  g.fillStyle = 'rgba(69,38,94,.5)';
  for (let i = 0; i < 5; i++) { const x = R(i + 31) * w, y = h * (0.16 + R(i + 4) * 0.3);
    g.beginPath(); g.ellipse(x, y, 100 + R(i) * 90, 15, 0, 0, 7); g.fill(); }
};
const skyPagi = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#7ac8e8'); gr.addColorStop(0.55, '#c8ecf4'); gr.addColorStop(1, '#fff0c8');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff8dc'; g.beginPath(); g.arc(w * 0.24, h * 0.3, h * 0.11, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,.95)';
  for (let i = 0; i < 7; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.42, s = 36 + R(i + 7) * 64;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.34, 0, 0, 7); g.fill(); } }
};
const skyMalam = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1c1440'); gr.addColorStop(0.6, '#3a2a6e'); gr.addColorStop(1, '#6a3a8c');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fdf6e0'; g.beginPath(); g.arc(w * 0.76, h * 0.24, h * 0.09, 0, 7); g.fill();
  g.fillStyle = '#3a2a6e'; g.beginPath(); g.arc(w * 0.79, h * 0.21, h * 0.08, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,.9)';
  for (let i = 0; i < 90; i++) g.fillRect(R(i + 2) * w, R(i + 6) * h * 0.75, 3, 3);
  g.fillStyle = 'rgba(106,58,140,.55)';
  for (let i = 0; i < 5; i++) { const x = R(i + 11) * w, y = h * (0.3 + R(i + 4) * 0.35);
    g.beginPath(); g.ellipse(x, y, 110 + R(i) * 80, 16, 0, 0, 7); g.fill(); }
};
const wallPaint = (base: string, stripe: string, low: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 86) { g.fillStyle = stripe; g.globalAlpha = 0.3; g.fillRect(x, 0, 34, h * 0.74); g.globalAlpha = 1; }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(60,40,30,${0.04 + R(i) * 0.08})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h * 0.7, 24 + R(i + 9) * 80, 10 + R(i + 3) * 30, 0, 0, 7); g.fill(); }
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
const gentengTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#a84a2a'; g.fillRect(0, 0, w, h);
  const rows = 9, th = h / rows;
  for (let y = 0; y < rows; y++) for (let x = 0; x < 14; x++) {
    g.fillStyle = ['#b85a32', '#9a4024', '#c86a3a'][(x + y) % 3];
    g.beginPath(); g.ellipse((x + 0.5) * w / 14, y * th + th * 0.9, w / 28, th * 0.55, 0, Math.PI, 7); g.fill();
    g.strokeStyle = 'rgba(70,30,16,.6)'; g.lineWidth = 3; g.stroke(); }
};
const kertasTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#8a5a32'; g.fillRect(0, 0, w, h);
  g.fillStyle = CREAM; g.fillRect(w * 0.06, h * 0.05, w * 0.88, h * 0.9);
  // half-finished kite: 4 colour quadrants, one corner still bare paper
  const cx = w / 2, cy = h * 0.46, kw = w * 0.34, kh = h * 0.36;
  const tri = (pts: number[][], c: string) => { g.fillStyle = c; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach((p) => g.lineTo(p[0], p[1])); g.closePath(); g.fill(); };
  tri([[cx, cy - kh], [cx - kw, cy], [cx, cy]], MERAH);
  tri([[cx, cy - kh], [cx + kw, cy], [cx, cy]], KUNING);
  tri([[cx - kw, cy], [cx, cy + kh], [cx, cy]], TEAL);
  tri([[cx + kw, cy], [cx, cy + kh], [cx, cy]], '#f4ead6');
  g.strokeStyle = '#5a4028'; g.lineWidth = 9;
  g.beginPath(); g.moveTo(cx, cy - kh); g.lineTo(cx + kw, cy); g.lineTo(cx, cy + kh); g.lineTo(cx - kw, cy); g.closePath(); g.stroke();
  g.beginPath(); g.moveTo(cx, cy - kh); g.lineTo(cx, cy + kh); g.moveTo(cx - kw, cy); g.lineTo(cx + kw, cy); g.stroke();
  g.strokeStyle = '#c8432a'; g.lineWidth = 5; g.setLineDash([16, 12]);
  g.beginPath(); g.moveTo(cx + kw * 0.2, cy + kh * 0.55); g.lineTo(cx + kw * 0.85, cy + kh * 0.1); g.stroke(); g.setLineDash([]);
  g.fillStyle = UNGU_D; g.textAlign = 'center'; g.font = `bold ${h * 0.062}px Georgia,serif`;
  g.fillText('LAYANGAN RAKSASA', w / 2, h * 0.92, w * 0.82);
};
const janjiTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#7a4a22'; g.fillRect(0, 0, w, h);
  g.fillStyle = CREAM; g.fillRect(w * 0.07, h * 0.06, w * 0.86, h * 0.88);
  g.strokeStyle = JINGGA_D; g.lineWidth = 10; g.strokeRect(w * 0.07, h * 0.06, w * 0.86, h * 0.88);
  // small kite drawing top
  const cx = w / 2, cy = h * 0.24, kw = w * 0.13, kh = h * 0.13;
  const tri = (pts: number[][], c: string) => { g.fillStyle = c; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach((p) => g.lineTo(p[0], p[1])); g.closePath(); g.fill(); };
  tri([[cx, cy - kh], [cx - kw, cy], [cx, cy]], MERAH);
  tri([[cx, cy - kh], [cx + kw, cy], [cx, cy]], KUNING);
  tri([[cx - kw, cy], [cx, cy + kh], [cx, cy]], TEAL);
  tri([[cx + kw, cy], [cx, cy + kh], [cx, cy]], UNGU);
  g.textAlign = 'center'; g.fillStyle = '#5a4028';
  g.font = `italic ${h * 0.05}px Georgia,serif`; g.fillText('janji kami:', w / 2, h * 0.47);
  g.fillStyle = UNGU_D; g.font = `bold italic ${h * 0.088}px Georgia,serif`;
  g.fillText('TURUNKAN SAAT', w / 2, h * 0.6, w * 0.8);
  g.fillText('AKU PULANG', w / 2, h * 0.72, w * 0.8);
  g.fillStyle = '#c8432a'; g.font = `${h * 0.09}px Georgia,serif`; g.fillText('♥', w / 2, h * 0.87);
};
const desaTex = (g: G, w: number, h: number) => {
  // tiny village seen from the sky (aerial hook bottom band)
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5a7a4a'); gr.addColorStop(1, '#3a5a34');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#d8c8a8'; g.lineWidth = h * 0.05;
  g.beginPath(); g.moveTo(0, h * 0.7); g.bezierCurveTo(w * 0.35, h * 0.45, w * 0.65, h * 0.85, w, h * 0.55); g.stroke();
  for (let i = 0; i < 26; i++) { const x = R(i + 8) * w, y = h * (0.25 + R(i + 3) * 0.65), s = 14 + R(i) * 22;
    g.fillStyle = ['#a84a2a', '#c86a3a', '#8c3a7a', '#e8d9b0'][i % 4]; g.fillRect(x, y, s, s * 0.7);
    g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x, y + s * 0.55, s, s * 0.15); }
  for (let i = 0; i < 40; i++) { g.fillStyle = ['#2f6a3a', '#3f8a4a', '#57a85a'][i % 3];
    g.beginPath(); g.arc(R(i + 20) * w, R(i + 9) * h, 8 + R(i) * 16, 0, 7); g.fill(); }
  // the banyan, bigger than the houses
  g.fillStyle = '#1e5a2e'; g.beginPath(); g.arc(w * 0.62, h * 0.42, h * 0.3, 0, 7); g.fill();
  g.fillStyle = '#2f7a3e'; g.beginPath(); g.arc(w * 0.58, h * 0.36, h * 0.2, 0, 7); g.fill();
};
// ---------- shared props ----------
const Birds: React.FC<{f: number; c?: string}> = ({f, c = '#2a1838'}) => (<group>
  {[-1.8, -0.5, 1.1].map((x, i) => <group key={i} position={[x + Math.sin(f * 0.045 + i * 2) * 0.45, 3.55 + i * 0.22 + Math.sin(f * 0.08 + i) * 0.08, -2.7]}>
    <B c={c} p={[-0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, 0.45 + Math.sin(f * 0.35 + i) * 0.2]} />
    <B c={c} p={[0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, -0.45 - Math.sin(f * 0.35 + i) * 0.2]} />
  </group>)}
</group>);
const Leaves: React.FC<{f: number; n?: number}> = ({f, n = 7}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.011 + i / n) % 1;
    return <S key={i} c={i % 2 ? JINGGA : '#3f8a4a'} p={[-2 + ((i * 0.61 + f * 0.016) % 4), 2.7 - u * 2.5, -0.6 + (i % 3) * 0.5]} s={[0.075, 0.04, 0.02]} r={[0, 0, f * 0.14 + i]} />; })}
</group>);
const Steam: React.FC<{p: V; f: number; big?: number}> = ({p, f, big = 1}) => (<group position={p}>
  {Array.from({length: 5}, (_, i) => { const u = ((f * 0.014 + i / 5) % 1);
    return <Glow key={i} c="#ffffff" p={[Math.sin(f * 0.07 + i * 2.1) * 0.08 * big, u * 0.55 * big, 0.03]} s={(0.03 + u * 0.07) * big} />; })}
</group>);
/** rope/string segment between two points in the XY plane */
const Rope: React.FC<{a: V; b: V; c?: string; w?: number}> = ({a, b, c = '#fdf0d8', w = 0.022}) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy);
  return <B c={c} p={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} s={[len, w, w]} r={[0, 0, Math.atan2(dy, dx)]} />;
};
/** the giant multicolour kite: rotated square, 4 colour quadrants, waving bow tail */
const Kite: React.FC<{p: V; s?: number; f: number; r?: number; tail?: number}> = ({p, s = 1, f, r = 0, tail = 6}) => {
  const sway = Math.sin(f * 0.07) * 0.16;
  return <group position={[p[0] + Math.sin(f * 0.05) * 0.05, p[1] + Math.sin(f * 0.09) * 0.055, p[2]]} rotation={[0, 0, r + sway]} scale={[s, s, s]}>
    <group rotation={[0, 0, Math.PI / 4]}>
      <B c={MERAH} p={[-0.26, 0.26, 0]} s={[0.52, 0.52, 0.03]} />
      <B c={KUNING} p={[0.26, 0.26, 0]} s={[0.52, 0.52, 0.03]} />
      <B c={TEAL} p={[-0.26, -0.26, 0]} s={[0.52, 0.52, 0.03]} />
      <B c={UNGU} p={[0.26, -0.26, 0]} s={[0.52, 0.52, 0.03]} />
    </group>
    <B c="#5a4028" p={[0, 0, 0.03]} s={[0.045, 1.5, 0.03]} />
    <B c="#5a4028" p={[0, 0, 0.03]} s={[1.06, 0.045, 0.03]} />
    <Glow c="#ffffff" p={[0, 0, 0.06]} s={0.07} />
    {Array.from({length: tail}, (_, i) => <B key={i} c={[MERAH, KUNING, TEAL, UNGU][i % 4]}
      p={[Math.sin(f * 0.13 + i * 0.9) * 0.19 * (1 + i * 0.16), -0.82 - i * 0.21, -0.02]}
      s={[0.19, 0.08, 0.02]} r={[0, 0, Math.sin(f * 0.13 + i * 0.9) * 0.8]} />)}
  </group>;
};
const SmallKite: React.FC<{p: V; s?: number; f: number; c1: string; c2: string}> = ({p, s = 0.32, f, c1, c2}) => (
  <group position={[p[0] + Math.sin(f * 0.05 + p[0]) * 0.12, p[1] + Math.sin(f * 0.07 + p[1]) * 0.07, p[2]]} rotation={[0, 0, Math.sin(f * 0.06) * 0.12]} scale={[s, s, s]}>
    <group rotation={[0, 0, Math.PI / 4]}>
      <B c={c1} p={[-0.26, 0.26, 0]} s={[0.52, 0.52, 0.03]} /><B c={c2} p={[0.26, 0.26, 0]} s={[0.52, 0.52, 0.03]} />
      <B c={c2} p={[-0.26, -0.26, 0]} s={[0.52, 0.52, 0.03]} /><B c={c1} p={[0.26, -0.26, 0]} s={[0.52, 0.52, 0.03]} />
    </group>
    {[0, 1, 2].map((i) => <B key={i} c={i % 2 ? c1 : c2} p={[Math.sin(f * 0.1 + i) * 0.1, -0.85 - i * 0.24, 0]} s={[0.18, 0.07, 0.02]} r={[0, 0, Math.sin(f * 0.1 + i) * 0.5]} />)}
  </group>);
/** kakek identity props: black kopiah + red scarf (head centre ~y1.16 at p) */
const KakekProps: React.FC<{p: V; side?: boolean}> = ({p, side}) => (<group position={p}>
  {/* kakek identity already wears a black cap (kopiah read); a second cylinder floated as a box */}
  <B c={MERAH} p={[side ? 0.14 : 0.12, -0.52, side ? 0 : 0.14]} s={[0.085, 0.24, 0.04]} r={[0, 0, 0.12]} />
  <B c={KUNING} p={[side ? 0.14 : 0.12, -0.63, side ? 0 : 0.15]} s={[0.09, 0.045, 0.04]} r={[0, 0, 0.12]} />
</group>);
/** big suitcase the son carries home */
const Koper: React.FC<{p: V; r?: V; s?: number}> = ({p, r, s = 1}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <B c="#2a5f9a" p={[0, 0, 0]} s={[0.62, 0.78, 0.26]} />
  <B c="#1e4470" p={[0, 0, 0.14]} s={[0.5, 0.66, 0.02]} />
  <B c={KUNING} p={[0, 0.18, 0.15]} s={[0.62, 0.07, 0.02]} />
  <B c={MERAH} p={[0, -0.18, 0.15]} s={[0.62, 0.07, 0.02]} />
  <Tor c="#3a2a1a" p={[0, 0.48, 0]} s={0.13} r={[0, 0, 0]} />
  <Sign text="PULANG" p={[0, 0, 0.16]} w={0.42} h={0.2} bg={CREAM} fg={UNGU_D} r={[0, 0, -0.06]} />
  {[[-0.22], [0.22]].map(([x], i) => <Glow key={i} c="#2a2430" p={[x, -0.44, 0]} s={0.06} />)}
</group>);
/** big scissors offered to cut the rope */
const Gunting: React.FC<{p: V; r?: V; s?: number}> = ({p, r, s = 1}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <B c="#c8ccd4" p={[-0.06, 0.2, 0]} s={[0.07, 0.52, 0.03]} r={[0, 0, 0.24]} />
  <B c="#a8adb8" p={[0.06, 0.2, 0.01]} s={[0.07, 0.52, 0.03]} r={[0, 0, -0.24]} />
  <Tor c={MERAH} p={[-0.13, -0.17, 0]} s={0.1} />
  <Tor c={MERAH} p={[0.13, -0.17, 0]} s={0.1} />
  <Glow c="#5a5e6a" p={[0, 0.02, 0.04]} s={0.045} />
</group>);
/** string spool / gulungan tali */
const Gulungan: React.FC<{p: V; s?: number; r?: V}> = ({p, s = 1, r}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <C c="#a8703a" p={[0, 0, 0]} s={[0.17, 0.3, 0.17]} r={[Math.PI / 2, 0, 0]} />
  <C c={CREAM} p={[0, 0, 0.02]} s={[0.2, 0.2, 0.2]} r={[Math.PI / 2, 0, 0]} />
  <C c="#7a4a22" p={[0, 0, 0.16]} s={[0.23, 0.04, 0.23]} r={[Math.PI / 2, 0, 0]} />
  <C c="#7a4a22" p={[0, 0, -0.14]} s={[0.23, 0.04, 0.23]} r={[Math.PI / 2, 0, 0]} />
</group>);
const Tree: React.FC<{p: V; s?: number; c?: string}> = ({p, s = 1, c = '#2f6a3a'}) => (<group position={p} scale={[s, s, s]}>
  <C c="#6a4022" p={[0, 0.7, 0]} s={[0.15, 1.4, 0.15]} />
  <S c={c} p={[0, 1.8, 0]} s={[0.78, 0.66, 0.6]} />
  <S c="#3f8a4a" p={[-0.52, 1.45, 0.1]} s={[0.46, 0.4, 0.4]} />
  <S c={c} p={[0.54, 1.5, -0.05]} s={[0.5, 0.44, 0.4]} />
  {[[0.3, 1.95], [-0.35, 1.7], [0.55, 1.35]].map(([x, y], i) => <Glow key={i} c={JINGGA} p={[x, y, 0.45]} s={0.05} />)}
</group>);
/** the banyan: massive trunk, branches, hanging roots, dense canopy */
const Beringin: React.FC<{p: V; s?: number; f: number; pagi?: boolean}> = ({p, s = 1, f, pagi}) => (<group position={p} scale={[s, s, s]}>
  <C c="#5a3a22" p={[0, 1.15, 0]} s={[0.52, 2.3, 0.46]} />
  <C c="#6a482a" p={[-0.3, 0.5, 0.18]} s={[0.24, 1.1, 0.2]} r={[0, 0, 0.35]} />
  <C c="#6a482a" p={[0.34, 0.45, 0.14]} s={[0.22, 1.0, 0.2]} r={[0, 0, -0.4]} />
  <C c="#5a3a22" p={[-0.85, 2.45, -0.1]} s={[0.16, 1.7, 0.14]} r={[0, 0, 1.05]} />
  <C c="#5a3a22" p={[0.9, 2.55, -0.1]} s={[0.15, 1.8, 0.14]} r={[0, 0, -1.1]} />
  <C c="#5a3a22" p={[0.1, 2.7, -0.15]} s={[0.14, 1.3, 0.12]} r={[0, 0, -0.25]} />
  <S c={pagi ? '#2f8a3e' : '#245a34'} p={[0, 3.25, -0.2]} s={[1.65, 0.95, 0.8]} />
  <S c={pagi ? '#3fa84e' : '#2f6a3e'} p={[-1.35, 2.85, -0.1]} s={[0.95, 0.7, 0.65]} />
  <S c={pagi ? '#2f8a3e' : '#245a34'} p={[1.4, 2.95, -0.15]} s={[1.0, 0.72, 0.65]} />
  <S c={pagi ? '#57c05e' : '#3f8a4a'} p={[-0.55, 3.55, 0.05]} s={[0.8, 0.55, 0.55]} />
  <S c={pagi ? '#3fa84e' : '#2f6a3e'} p={[0.75, 3.6, 0]} s={[0.75, 0.52, 0.55]} />
  {[-1.7, -1.15, -0.62, 0.68, 1.2, 1.75].map((x, i) => <C key={i} c="#7a5a36"
    p={[x + Math.sin(f * 0.05 + i * 1.7) * 0.03, 1.85, 0.12]} s={[0.028, 1.5, 0.028]} r={[0, 0, Math.sin(f * 0.05 + i) * 0.04]} />)}
  {[[0.5, 3.1], [-0.9, 3.3], [1.15, 3.35], [-0.2, 3.75]].map(([x, y], i) => <Glow key={i} c={JINGGA} p={[x, y, 0.45]} s={0.055} />)}
</group>);
const PotPlant: React.FC<{p: V; flower?: string; s?: number}> = ({p, flower = '#e85a7a', s = 1}) => (<group position={p} scale={[s, s, s]}>
  <C c="#b85a32" p={[0, 0.2, 0]} s={[0.24, 0.4, 0.24]} />
  <S c="#2f7a4a" p={[0, 0.55, 0]} s={[0.3, 0.26, 0.3]} />
  <Glow c={flower} p={[0.16, 0.68, 0.16]} s={0.055} /><Glow c={KUNING} p={[-0.14, 0.64, 0.18]} s={0.05} />
  <Glow c={flower} p={[0, 0.78, 0.1]} s={0.05} />
</group>);
const LampHang: React.FC<{p: V; f: number; c?: string}> = ({p, f, c = UNGU_D}) => (<group position={p}>
  <C c="#2a1838" p={[0, 0.42, 0]} s={[0.025, 0.85, 0.025]} />
  <Cone c={c} p={[0, 0, 0]} s={[0.36, 0.28, 0.36]} />
  <Glow c="#ffd98a" p={[0, -0.14, 0.03]} s={0.13 + 0.012 * Math.sin(f * 0.2)} />
</group>);
const WindowUnit: React.FC<{p: V; w?: number; h?: number; curtain?: string; senja?: boolean}> = ({p, w = 1.15, h = 1.45, curtain = JINGGA, senja}) => (<group position={p}>
  <B c="#5a4028" p={[0, 0, -0.04]} s={[w + 0.16, h + 0.16, 0.1]} />
  {senja ? <Tex id="win-senja" p={[0, 0, 0.02]} s={[w, h]} draw={skySenja} basic />
    : <mesh position={[0, 0, 0.02]}><planeGeometry args={[w, h]} /><meshBasicMaterial color="#ffd98a" toneMapped={false} /></mesh>}
  <B c="#5a4028" p={[0, 0, 0.05]} s={[0.06, h, 0.05]} />
  {[-1, 1].map((s) => <B key={s} c={curtain} p={[s * (w / 2 - 0.11), 0.08, 0.07]} s={[0.22, h - 0.12, 0.04]} />)}
  <B c="#7a4a22" p={[0, -h / 2 - 0.07, 0.1]} s={[w + 0.34, 0.09, 0.3]} />
</group>);
const FgProps: React.FC = () => (<group>
  <group position={[-1.6, 0, 1.15]} rotation={[0, 0.25, 0]}>
    <Gulungan p={[0, 0.24, 0]} s={1.15} />
    <B c="#a8703a" p={[0.42, 0.14, 0.1]} s={[0.55, 0.28, 0.42]} r={[0, -0.2, 0.05]} />
  </group>
  <PotPlant p={[1.65, 0, 1.2]} s={1.15} />
</group>);
// ---------- place shells ----------
const Sky: React.FC<{f: number; kind?: 'senja' | 'pagi' | 'malam'}> = ({f, kind = 'senja'}) => (<group>
  <Tex id={`sky-${kind}`} p={[0, 3.05, -3.45]} s={[11, 5.5]} draw={kind === 'pagi' ? skyPagi : kind === 'malam' ? skyMalam : skySenja} basic />
  <Birds f={f} c={kind === 'pagi' ? '#3a4a5a' : '#2a1838'} />
  {kind !== 'malam' && <><SmallKite p={[-2.15, 3.35, -2.6]} s={0.3} f={f} c1={TEAL} c2={KUNING} />
    <SmallKite p={[2.3, 3.7, -2.7]} s={0.24} f={f + 40} c1={MERAH} c2={CREAM} /></>}
</group>);
const Floor: React.FC<{id: string; draw: (g: G, w: number, h: number) => void}> = ({id, draw}) =>
  <Tex id={id} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={draw} />;

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t, lf} = shotAt(f);
  const bob = Math.abs(Math.sin(lf * 0.32)) * 0.05;
  switch (name) {
    case 'aerial':
      return <group>
        <Sky f={f} />
        <Floor id="desa-floor" draw={desaTex} />
        <Tex id="desa-bawah" p={[0, 0.28, -2.5]} s={[8.6, 1.15]} draw={desaTex} basic />
        <Kite p={[Math.sin(lf * 0.045) * 0.55, 2.1 + Math.sin(lf * 0.09) * 0.28, -1.15]} s={1.12} f={f} r={Math.sin(lf * 0.045 + 1.2) * 0.22} tail={7} />
        <Rope a={[Math.sin(lf * 0.045) * 0.55 - 0.1, 1.4 + Math.sin(lf * 0.09) * 0.28, -1.1]} b={[1.15, 0.35, -2.2]} w={0.028} />
        <SmallKite p={[-1.85, 2.7, -1.9]} s={0.42} f={f + 20} c1={KUNING} c2={TEAL} />
        <SmallKite p={[1.95, 3.15, -2.1]} s={0.34} f={f + 70} c1={MERAH} c2={CREAM} />
        <Leaves f={f} n={5} />
      </group>;
    case 'beringin':
      return <group>
        <Sky f={f} />
        <Floor id="floor-akar" draw={dirtPath('#8a6a48', '#5a4028')} />
        <Beringin p={[0.85, 0, -1.35]} s={1.02} f={f} />
        {/* rope knot tied on the trunk + rope rising to the kite */}
        <Tor c={CREAM} p={[0.38, 1.58, -0.85]} s={0.26} r={[0.3, 0.2, 0]} />
        <Tor c="#e8d9b0" p={[0.38, 1.42, -0.83]} s={0.23} r={[-0.2, -0.15, 0]} />
        <Rope a={[-0.15 + Math.sin(lf * 0.16) * 0.09, 0.72, -0.12]} b={[0.38, 1.5, -0.84]} w={0.03} />
        <Rope a={[0.38, 1.66, -0.86]} b={[-0.65 + Math.sin(lf * 0.06) * 0.3, 3.35, -2.3]} w={0.03} />
        <Kite p={[-0.85 + Math.sin(lf * 0.06) * 0.35, 3.62 + Math.sin(lf * 0.1) * 0.12, -2.45]} s={0.52} f={f} tail={5} />
        <Sign text="3 TAHUN|TERBANG" p={[-0.32, 1.88, -1.7]} w={0.66} h={0.5} bg={JINGGA_D} r={[0, 0, -0.03]} />
        <C c="#5a4028" p={[-0.32, 0.85, -1.73]} s={[0.045, 1.6, 0.045]} />
        <Tree p={[-2.5, 0, -1.5]} s={0.95} />
        <Gulungan p={[-1.25, 0.24, 0.35]} s={1.1} />
        <KakekProps p={[-0.5 + Math.sin(lf * 0.16) * 0.09, 1.13, -0.18]} />
        <Leaves f={f} n={10} />
        <FgProps />
      </group>;
    case 'larang':
      return <group>
        <Sky f={f} />
        <Tex id="wall-balai" p={[0, 2.05, -2.0]} s={[8.4, 4.1]} draw={wallPaint('#f7e3c8', JINGGA, '#a8703a')} />
        <Floor id="floor-paving-balai" draw={floorPaint('#d8b898', '#c09a72', '#8a6a48', 8)} />
        {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? CREAM : JINGGA} p={[-1.9 + i * 0.475, 2.72, -1.5]} s={[0.475, 0.05, 0.95]} r={[0.42, 0, 0]} />)}
        <Sign text="JANGAN DIPOTONG" p={[0.05, 2.05, -1.82]} w={1.35} h={0.48} bg={MERAH} />
        <WindowUnit p={[-2.15, 1.8, -1.92]} w={0.9} h={1.2} curtain={UNGU} senja />
        <WindowUnit p={[2.2, 1.8, -1.92]} w={0.9} h={1.2} curtain={TEAL} senja />
        {/* notice board + bench */}
        <group position={[1.28, 0, -1.25]}>
          <B c="#7a4a22" p={[0, 1.05, 0]} s={[1.05, 1.25, 0.08]} />
          <Sign text="BALAI|DESA" p={[0, 1.32, 0.06]} w={0.85} h={0.55} bg={CREAM} fg={UNGU_D} />
          <Sign text="LAYANGAN|BERHANTU?" p={[0, 0.72, 0.06]} w={0.85} h={0.5} bg="#f4ead6" fg={MERAH} r={[0, 0, 0.05]} />
        </group>
        <group position={[-1.7, 0, -0.8]}>
          <B c="#8a5a2e" p={[0, 0.45, 0]} s={[1.2, 0.08, 0.42]} />
          {[[-0.5, -0.14], [0.5, -0.14], [-0.5, 0.14], [0.5, 0.14]].map(([x, z], i) => <B key={i} c="#5a3616" p={[x, 0.22, z]} s={[0.07, 0.44, 0.07]} />)}
        </group>
        <Gunting p={[0.12 + Math.min(1, t * 1.6) * 0.45, 0.84 + Math.sin(lf * 0.2) * 0.04, -0.15]} r={[0, 0, 1.35 + Math.sin(lf * 0.24) * 0.16]} s={0.68} />
        <KakekProps p={[-0.78 + Math.min(1, t * 1.6) * 0.42, 1.13, -0.18]} side />
        <PotPlant p={[-2.25, 0, -0.5]} /><PotPlant p={[2.35, 0, -0.45]} flower={KUNING} s={0.9} />
        <FgProps />
      </group>;
    case 'bengkel':
      return <group>
        <Tex id="wall-bengkel" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f3e0c0', '#c88a4a', '#8a5a32')} />
        <Floor id="floor-papan-bengkel" draw={planks('#b8845a', '#9a6a42')} />
        <Sign text="BENGKEL LAYANGAN" p={[0.1, 2.08, -1.8]} w={1.45} h={0.48} bg={UNGU_D} />
        <WindowUnit p={[2.05, 2.0, -1.86]} w={1.05} h={1.35} curtain={MERAH} senja />
        {/* shelves of kite frames + bamboo bundles */}
        <group position={[-2.05, 0, -1.55]}>
          {[0.5, 1.2, 1.9].map((y, i) => <B key={i} c="#7a4a22" p={[0, y, 0]} s={[1.5, 0.07, 0.5]} />)}
          {[-0.7, 0.7].map((x, i) => <B key={i} c="#5a3616" p={[x, 1.2, 0]} s={[0.08, 2.4, 0.5]} />)}
          {Array.from({length: 6}, (_, i) => <SmallKite key={i} p={[-0.45 + (i % 3) * 0.45, 0.85 + Math.floor(i / 3) * 0.72, 0.12]} s={0.3} f={f + i * 30} c1={[MERAH, TEAL, KUNING][i % 3]} c2={CREAM} />)}
        </group>
        {[-1.15, -1.02, -0.89].map((x, i) => <C key={i} c={i % 2 ? '#c8a86a' : '#b89858'} p={[x, 1.05, -1.25]} s={[0.045, 2.2, 0.045]} r={[0, 0, 0.16]} />)}
        {/* workbench with frame being built */}
        <group position={[0.28, 0, -0.75]}>
          <B c="#8a5a2e" p={[0, 0.68, 0]} s={[1.9, 0.09, 0.85]} />
          {[[-0.85, -0.32], [0.85, -0.32], [-0.85, 0.32], [0.85, 0.32]].map(([x, z], i) => <B key={i} c="#5a3616" p={[x, 0.33, z]} s={[0.08, 0.66, 0.08]} />)}
          <Kite p={[0.62, 1.5, -0.28]} s={0.5} f={f} tail={3} />
          <Gunting p={[0.85, 0.82, 0.3]} r={[0.4, 0, 1.2]} s={0.55} />
          <Gulungan p={[-0.78, 0.9, -0.2]} s={0.75} />
        </group>
        {/* bamboo log being SPLIT on the bench front: halves fly apart on each strike,
            parang swings in a big arc synced to the dig cycle, chips burst out */}
        {(() => { const ph = (lf % 24) / 24, strike = Math.pow(Math.max(0, Math.sin(ph * Math.PI * 2 - 1.0)), 3);
          const split = t < 0.62 ? strike : 1;
          return <group>
            <C c="#c8a86a" p={[-0.08 - split * 0.16, 0.8 + split * 0.1, -0.3]} s={[0.085, 1.15, 0.085]} r={[0, 0, Math.PI / 2 + split * 0.5]} />
            <C c="#e0c088" p={[-0.08 + split * 0.16, 0.8 + split * 0.1, -0.28]} s={[0.085, 1.15, 0.085]} r={[0, 0, Math.PI / 2 - split * 0.5]} />
            <C c="#a8845a" p={[-0.08, 0.8, -0.32]} s={[0.1, 0.34, 0.1]} />
            <group position={[-0.2, 0.98, -0.2]} rotation={[0, 0, t < 0.62 ? -0.4 - Math.sin(ph * Math.PI * 2 - 1.0) * 1.05 : -1.5]}>
              <B c="#7a4a22" p={[0, 0.16, 0]} s={[0.055, 0.34, 0.055]} />
              <B c="#d8dde6" p={[0.05, 0.52, 0]} s={[0.16, 0.42, 0.03]} r={[0, 0, -0.22]} />
            </group>
            {Array.from({length: 8}, (_, i) => <B key={i} c={i % 2 ? '#e0c088' : '#c8a86a'}
              p={[-0.08 + Math.cos(i * 2.4) * (0.12 + strike * 0.42), 0.88 + strike * (0.25 + (i % 3) * 0.16), -0.22]}
              s={[0.11, 0.035, 0.03]} r={[0, 0, i * 1.3 + lf * 0.3]} />)}
          </group>; })()}
        <LampHang p={[-0.9, 3.12, -0.7]} f={f} c={JINGGA_D} />
        <LampHang p={[1.35, 3.12, -0.7]} f={f + 9} />
        <KakekProps p={[-0.42, 1.1, -0.23]} side />
        <FgProps />
      </group>;
    case 'kertas':
      return <group>
        <Tex id="wall-bengkel" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f3e0c0', '#c88a4a', '#8a5a32')} />
        <Floor id="floor-papan-bengkel" draw={planks('#b8845a', '#9a6a42')} />
        <B c="#7a4a22" p={[0, 0.42, -0.75]} s={[3.0, 0.14, 0.85]} />
        <Tex id="kertas-layangan" p={[0, 1.02 + Math.sin(lf * 0.07) * 0.03, -0.65]} s={[1.12, 1.38]} r={[0, 0, -0.03 + Math.sin(lf * 0.05) * 0.025]} draw={kertasTex} basic />
        <Gunting p={[-0.95 + Math.sin(lf * 0.11) * 0.22, 0.72 + Math.abs(Math.sin(lf * 0.22)) * 0.16, -0.35]} r={[0, 0, 0.7 + Math.sin(lf * 0.3) * 0.3]} s={0.85} />
        <Gulungan p={[1.25, 0.72, -0.5]} s={1.0} r={[0, 0, lf * 0.06]} />
        {[MERAH, KUNING, TEAL, UNGU].map((c, i) => { const u = (lf * 0.012 + i / 4) % 1;
          return <B key={i} c={c} p={[-1.35 + u * 2.7, 2.15 - u * 1.05 + Math.sin(lf * 0.16 + i * 2) * 0.1, -0.42]} s={[0.27, 0.02, 0.35]} r={[Math.sin(lf * 0.12 + i) * 0.7, 0.3 - i * 0.25, Math.cos(lf * 0.1 + i) * 0.5]} />; })}
        <Leaves f={f} n={8} />
        <LampHang p={[0, 3.0, -0.6]} f={f} c={JINGGA_D} />
        <FgProps />
      </group>;
    case 'sawah': {
      const cx = -1.35 + (1 - (1 - t) * (1 - t)) * 2.3;
      return <group>
        <Sky f={f} />
        {[0, 1, 2, 3].map((i) => <B key={i} c={['#c88a2a', '#e8a83a', '#b87a24', '#f2bc4a'][i]}
          p={[0, 0.32 + i * 0.5, -2.55 + i * 0.27]} s={[8.6, 0.5, 0.55]} />)}
        <Floor id="floor-sawah-senja" draw={(g, w, h) => { g.fillStyle = '#d89a34'; g.fillRect(0, 0, w, h);
          g.strokeStyle = 'rgba(140,90,20,.7)'; g.lineWidth = 7;
          for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(0, i * h / 11); g.bezierCurveTo(w * 0.3, i * h / 11 - 26, w * 0.7, i * h / 11 + 26, w, i * h / 11); g.stroke(); }
          g.fillStyle = 'rgba(242,118,46,.45)';
          for (let i = 0; i < 20; i++) g.fillRect(R(i + 4) * w, R(i + 8) * h, 60 + R(i) * 90, 9); }} />
        <B c="#8a5a32" p={[0, 0.05, -0.05]} s={[6.4, 0.1, 0.9]} />
        {/* scarecrow */}
        <group position={[1.95, 0, -1.2]}>
          <C c="#7a4a22" p={[0, 0.85, 0]} s={[0.05, 1.7, 0.05]} />
          <B c="#7a4a22" p={[0, 1.35, 0]} s={[1.05, 0.06, 0.06]} r={[0, 0, Math.sin(f * 0.04) * 0.05]} />
          <B c={UNGU} p={[0, 1.12, 0]} s={[0.52, 0.62, 0.3]} />
          <S c="#e8d9b0" p={[0, 1.68, 0]} s={[0.24, 0.24, 0.22]} />
          <Cone c="#e8c878" p={[0, 1.92, 0]} s={[0.42, 0.24, 0.42]} />
        </group>
        <Tree p={[-2.55, 0, -1.45]} s={1.0} />
        <Rope a={[cx + 0.35, 0.72 + bob, 0.05]} b={[cx + 1.28, 2.62, -1.9]} w={0.026} />
        <Kite p={[cx + 1.38 + Math.sin(lf * 0.08) * 0.3, 2.92 + Math.sin(lf * 0.11) * 0.2, -2.05]} s={0.58} f={f} tail={6} />
        <Gulungan p={[cx + 0.4, 0.56 + bob, 0.08]} s={0.25} />
        <KakekProps p={[cx, 1.15 + bob, -0.13]} side />
        <Leaves f={f} n={5} />
      </group>; }
    case 'bukit':
      return <group>
        <Sky f={f} />
        <S c="#4a6a3a" p={[2.5, 0.75, -2.7]} s={[2.4, 1.55, 0.7]} />
        <S c="#5a7a44" p={[-2.85, 0.4, -2.7]} s={[1.8, 0.9, 0.7]} />
        <Floor id="floor-bukit" draw={dirtPath('#7a9a4a', '#4a6a34')} />
        <B c="#6a8a42" p={[0.1, 0.3, -0.5]} s={[6.2, 0.55, 2.0]} r={[0, 0, 0.1]} />
        {/* windmill spinning */}
        <group position={[1.7, 0, -1.35]}>
          <C c="#8a5a32" p={[0, 1.05, 0]} s={[0.07, 2.1, 0.07]} />
          <group position={[0, 2.15, 0.12]} rotation={[0, 0, f * 0.2]}>
            {[0, 1, 2, 3].map((i) => <B key={i} c={i % 2 ? CREAM : JINGGA} p={[Math.cos(i * Math.PI / 2) * 0.42, Math.sin(i * Math.PI / 2) * 0.42, 0]}
              s={[0.62, 0.2, 0.03]} r={[0, 0, i * Math.PI / 2]} />)}
          </group>
          <Glow c={MERAH} p={[0, 2.15, 0.16]} s={0.08} />
        </group>
        {[-2.35, -1.6, 2.65].map((x, i) => <group key={i} position={[x, 0, -1.55 - (i % 2) * 0.45]}>
          <C c="#5a4028" p={[0, 0.5, 0]} s={[0.09, 1.0, 0.09]} />
          <Cone c="#2a5a3e" p={[0, 1.45, 0]} s={[0.55, 1.5, 0.55]} />
          <Cone c="#35704a" p={[0, 2.05, 0]} s={[0.4, 1.1, 0.4]} />
        </group>)}
        <group position={[-1.18, 0, -1.3]} rotation={[0, 0, -0.05]}>
          <C c="#5a4028" p={[0, 0.65, 0]} s={[0.045, 1.3, 0.045]} />
          <Sign text="BUKIT|ANGIN" p={[0, 1.5, 0.03]} w={0.72} h={0.56} bg={UNGU_D} />
        </group>
        {(() => { const up = Math.min(1, t * 1.45), ky = 1.3 + up * 1.0, kx = 0.5 + up * 0.28 + Math.sin(lf * 0.08) * 0.2;
          const back = Math.min(1, t * 1.5);
          return <group>
            <Rope a={[-0.15 - back * 0.55 + 0.38, 1.0, -0.12]} b={[kx - 0.1, ky - 0.5, -1.95]} w={0.028} />
            <Kite p={[kx, ky, -2.1]} s={0.72} f={f} r={-0.18 * (1 - up)} tail={6} />
            <Gulungan p={[-0.15 - back * 0.55 + 0.45, 0.72, 0.02]} s={0.42} />
            <KakekProps p={[-0.15 - back * 0.55, 1.13, -0.23]} />
          </group>; })()}
        <Leaves f={f} n={8} />
        <FgProps />
      </group>;
    case 'pasar': {
      const cx = -1.25 + (1 - (1 - t) * (1 - t)) * 1.8;
      return <group>
        <Sky f={f} />
        <Tex id="wall-pasar-senja" p={[0, 1.55, -2.35]} s={[8.4, 3.1]} draw={wallPaint('#f7d9b8', '#e87a3a', '#a8703a')} />
        <Floor id="floor-tanah-pasar" draw={dirtPath('#b88a5e', '#7a5a36')} />
        <Sign text="PASAR|SENJA" p={[-0.55, 2.42, -1.95]} w={0.82} h={0.6} bg={JINGGA_D} />
        {[-1.75, 0.05, 1.85].map((x, i) => <group key={i} position={[x, 0, -1.4]}>
          <B c="#7a4a22" p={[0, 0.5, 0]} s={[1.5, 0.1, 0.8]} />
          {[[-0.65, -0.3], [0.65, -0.3], [-0.65, 0.3], [0.65, 0.3]].map(([lx, lz], k) => <B key={k} c="#5a3616" p={[lx, 0.25, lz]} s={[0.07, 0.5, 0.07]} />)}
          <C c="#5a4028" p={[0, 1.15, 0]} s={[0.035, 1.3, 0.035]} />
          <Cone c={[UNGU, JINGGA, TEAL][i]} p={[0, 1.88, 0]} s={[1.05, 0.42, 1.05]} />
          {Array.from({length: 6}, (_, k) => <S key={k} c={[JINGGA, KUNING, MERAH, TEAL][k % 4]}
            p={[-0.55 + (k % 3) * 0.5, 0.66, -0.18 + Math.floor(k / 3) * 0.36]} s={[0.17, 0.13, 0.17]} />)}
          <LampHang p={[0.55, 1.72, 0.35]} f={f + i * 7} c={MERAH} />
        </group>)}
        <Kite p={[0.75 + Math.sin(lf * 0.07) * 0.4, 3.5 + Math.sin(lf * 0.1) * 0.16, -2.5]} s={0.5} f={f} tail={6} />
        <SmallKite p={[cx + 0.58, 1.62 + bob * 2.0, 0.1]} s={0.34} f={f} c1={MERAH} c2={KUNING} />
        <KakekProps p={[cx, 1.13 + bob, -0.08]} side />
        <FgProps />
      </group>; }
    case 'sekolah':
      return <group>
        <Sky f={f} />
        <Tex id="wall-sekolah-senja" p={[0, 2.05, -2.15]} s={[8.4, 4.1]} draw={wallPaint('#fdf0d8', KUNING, '#b85a32')} />
        <Floor id="floor-lapangan-sekolah" draw={dirtPath('#c8a878', '#9a7a52')} />
        <Sign text="SEKOLAH|DASAR" p={[0.05, 2.2, -2.0]} w={0.9} h={0.66} bg={MERAH} />
        {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? CREAM : MERAH} p={[-1.9 + i * 0.475, 2.66, -1.65]} s={[0.475, 0.05, 0.9]} r={[0.42, 0, 0]} />)}
        <WindowUnit p={[-2.3, 1.75, -2.06]} w={0.95} h={1.25} curtain={TEAL} senja />
        <WindowUnit p={[2.35, 1.75, -2.06]} w={0.95} h={1.25} curtain={UNGU} senja />
        <group position={[-1.55, 0, -0.95]}>
          <C c="#8a8f9a" p={[0, 1.7, 0]} s={[0.035, 3.4, 0.035]} />
          <B c={MERAH} p={[0.34, 3.18 + Math.sin(f * 0.09) * 0.03, 0]} s={[0.68, 0.24, 0.03]} r={[0, Math.sin(f * 0.07) * 0.18, 0]} />
          <B c="#ffffff" p={[0.34, 2.94 + Math.sin(f * 0.09 + 0.5) * 0.03, 0]} s={[0.68, 0.24, 0.03]} r={[0, Math.sin(f * 0.07 + 0.4) * 0.18, 0]} />
        </group>
        <Kite p={[1.0 + Math.sin(lf * 0.07) * 0.42, 3.55 + Math.sin(lf * 0.1) * 0.18, -2.55]} s={0.54} f={f} tail={6} />
        <Rope a={[1.0 + Math.sin(lf * 0.07) * 0.42, 3.1, -2.5]} b={[2.3, 0.4, -2.0]} w={0.024} />
        <group position={[-1.35, 0, 0.25]} rotation={[0, 0.3, 0]}>
          <B c={TEAL} p={[0, 0.19, 0]} s={[0.3, 0.38, 0.18]} /><B c={KUNING} p={[0, 0.3, 0.1]} s={[0.2, 0.16, 0.03]} />
        </group>
        <group position={[1.5, 0, 0.3]} rotation={[0, -0.25, 0]}>
          <B c={MERAH} p={[0, 0.18, 0]} s={[0.28, 0.36, 0.17]} /><B c={CREAM} p={[0, 0.28, 0.09]} s={[0.18, 0.15, 0.03]} />
        </group>
        <S c="#e83a3a" p={[0.25 + Math.abs(Math.sin(lf * 0.18)) * 0.45, 0.13 + Math.abs(Math.sin(lf * 0.18)) * 0.3, 0.2]} s={[0.13, 0.13, 0.13]} />
        <Leaves f={f} n={9} />
        <FgProps />
      </group>;
    case 'panjat': {
      // climber travels up the trunk front; small scissors swing at his belt, rope knot
      // waits above his reaching hands, leaves shake loose as he climbs
      const climb = Math.min(1, t * 1.08), cy = 0.12 + climb * climb * (3 - 2 * climb) * 0.95;
      return <group>
        <Sky f={f} />
        <Floor id="floor-akar" draw={dirtPath('#8a6a48', '#5a4028')} />
        <Beringin p={[0.42, 0, -1.3]} s={1.12} f={f} />
        <Tor c={CREAM} p={[0.88, 2.52, -0.82]} s={0.22} r={[0.3, 0.2, 0]} />
        <Tor c="#e8d9b0" p={[0.88, 2.37, -0.8]} s={0.19} r={[-0.2, -0.15, 0]} />
        <Rope a={[0.88, 2.6, -0.84]} b={[-0.85 + Math.sin(lf * 0.07) * 0.3, 3.6, -2.3]} w={0.028} />
        <Kite p={[-1.05 + Math.sin(lf * 0.07) * 0.35, 3.85 + Math.sin(lf * 0.1) * 0.14, -2.5]} s={0.5} f={f} tail={6} />
        <Gunting p={[0.62 + Math.sin(lf * 0.16) * 0.07, cy + 0.52, -0.38]} r={[0, 0, 2.6 + Math.sin(lf * 0.16) * 0.35]} s={0.42} />
        <Tree p={[-2.6, 0, -1.6]} s={0.9} />
        <Leaves f={f} n={13} />
        <FgProps />
      </group>; }
    case 'henti': {
      const hu = t < 0.55 ? t / 0.55 : 1; const cx = -1.45 + (1 - (1 - hu) * (1 - hu)) * 1.1;
      return <group>
        <Sky f={f} />
        <Floor id="floor-jalan-desa" draw={dirtPath('#b89868', '#7a5a36')} />
        <B c="#6a5a52" p={[0, 0.05, -0.3]} s={[6.6, 0.1, 1.7]} />
        <B c="#fdf0d8" p={[0, 0.11, -0.3]} s={[6.6, 0.025, 0.1]} />
        {/* houses + fence along the road */}
        {[[-2.3, '#f7e3c8', JINGGA_D], [2.35, '#e8d9f4', UNGU_D]].map(([x, wall, roof], i) => <group key={i} position={[x as number, 0, -1.95]}>
          <B c={wall as string} p={[0, 1.05, 0]} s={[1.7, 2.1, 0.5]} />
          <Cone c={roof as string} p={[0, 2.45, 0]} s={[1.35, 0.8, 0.75]} r={[0, Math.PI / 4, 0]} />
          <B c="#ffd98a" p={[-0.4, 1.25, 0.27]} s={[0.42, 0.55, 0.03]} />
          <B c="#7a4a22" p={[0.42, 0.75, 0.27]} s={[0.5, 1.5, 0.04]} />
        </group>)}
        {Array.from({length: 11}, (_, i) => <B key={i} c={i % 2 ? '#a8845a' : '#97744a'}
          p={[-2.6 + i * 0.52, 0.42, -1.28]} s={[0.3, 0.85, 0.06]} r={[0, 0, (R(i) - 0.5) * 0.05]} />)}
        <group position={[1.15, 0, -1.15]} rotation={[0, 0, 0.04]}>
          <C c="#5a4028" p={[0, 0.7, 0]} s={[0.045, 1.4, 0.045]} />
          <Sign text="BERINGIN|DESA" p={[0, 1.72, 0.03]} w={0.84} h={0.62} bg={UNGU_D} />
        </group>
        <LampHang p={[-1.85, 2.5, -0.9]} f={f} c={JINGGA_D} />
        <C c="#5a4028" p={[-1.85, 1.15, -0.9]} s={[0.04, 2.3, 0.04]} />
        <Kite p={[0.4, 3.6, -2.6]} s={0.44} f={f} tail={5} />
        {/* bamboo stick in kakek's hands once he stops */}
        <group position={[cx + 0.3, 0.78, 0.02]} rotation={[0, 0, t < 0.45 ? 0.55 : 0.15 + Math.sin(lf * 0.16) * 0.85]}>
          <C c="#c8a86a" p={[0, 0.62, 0]} s={[0.042, 1.65, 0.042]} />
          <C c="#a8845a" p={[0, 1.28, 0]} s={[0.055, 0.16, 0.055]} />
        </group>
        <Gunting p={[0.95, 0.16, 0.3]} r={[1.2, 0, 1.9]} s={0.55} />
        <KakekProps p={[cx, 1.14 + (t < 0.55 ? bob : 0), -0.18]} side={t < 0.55} />
        <Leaves f={f} n={6} />
        <FgProps />
      </group>; }
    case 'atap':
      return <group>
        <Sky f={f} />
        {/* roof tiles fill the lower frame (foreground band = genteng) */}
        <Tex id="genteng" p={[0, 0.32, 0.55]} s={[7.5, 3.4]} r={[-Math.PI / 2.6, 0, 0]} draw={gentengTex} />
        <B c="#8a4024" p={[0, 0.78, -0.72]} s={[6.8, 0.16, 0.34]} />
        <group position={[1.85, 0.55, -1.15]}>
          <B c="#a85a3a" p={[0, 0.55, 0]} s={[0.55, 1.1, 0.55]} />
          <B c="#7a4028" p={[0, 1.14, 0]} s={[0.68, 0.1, 0.68]} />
          <Steam p={[0, 1.25, 0]} f={f} big={1.1} />
        </group>
        <group position={[-2.0, 0.6, -1.25]}>
          <C c="#5a5e6a" p={[0, 0.85, 0]} s={[0.03, 1.7, 0.03]} />
          <B c="#5a5e6a" p={[0, 1.55, 0]} s={[0.85, 0.04, 0.04]} />
          <B c="#5a5e6a" p={[0, 1.25, 0]} s={[0.65, 0.04, 0.04]} />
          <SmallKite p={[0.3, 1.35, 0.1]} s={0.26} f={f} c1={TEAL} c2={CREAM} />
        </group>
        <S c="#45265e" p={[-2.75, 0.75, -2.75]} s={[1.8, 1.05, 0.65]} />
        <S c="#5a3468" p={[2.8, 0.7, -2.75]} s={[1.7, 0.95, 0.65]} />
        {(() => { const kx = 1.15 + Math.sin(lf * 0.05) * 0.45, ky = 3.05 + Math.sin(lf * 0.08) * 0.2;
          const rise = Math.min(1, Math.max(0, (t - 0.33) / 0.12)), hx = -0.45 + rise * rise * (3 - 2 * rise) * 0.5 + Math.min(1, Math.max(0, (t - 0.68) / 0.32)) * 0.95;
          return <group>
            <Rope a={[hx, 1.05 + rise * 0.5, -0.35]} b={[kx - 0.15, ky - 0.55, -2.2]} w={0.024} />
            <Kite p={[kx, ky, -2.35]} s={0.68} f={f} tail={7} />
          </group>; })()}
        <C c={TEAL} p={[1.15, 0.9, -0.65]} s={[0.09, 0.18, 0.09]} />
        <Steam p={[1.15, 1.02, -0.62]} f={f} big={0.5} />
        {(() => { const r2 = Math.min(1, Math.max(0, (t - 0.33) / 0.12)), rs = r2 * r2 * (3 - 2 * r2);
          return <KakekProps p={[-0.72 + rs * 0.47 + Math.min(1, Math.max(0, (t - 0.68) / 0.32)) * 0.95, 1.68 + rs * 0.27, -0.43]} side={t >= 0.68} />; })()}
        <Leaves f={f} n={5} />
      </group>;
    case 'ikatflash':
      return <group>
        <Sky f={f} kind="pagi" />
        <Floor id="floor-akar-pagi" draw={dirtPath('#a8845a', '#7a5a36')} />
        <Beringin p={[1.05, 0, -1.45]} s={0.98} f={f} pagi />
        <Tor c={CREAM} p={[0.68, 1.3, -0.88]} s={0.26 + Math.max(0, Math.sin(lf * 0.2)) * 0.035} r={[0.3, 0.2, lf * 0.02]} />
        <Rope a={[0.68, 1.42, -0.9]} b={[-0.55, 3.2, -2.3]} w={0.028} />
        <Kite p={[-0.75 + Math.sin(lf * 0.07) * 0.35, 3.35 + Math.min(1, t * 1.6) * 0.35 + Math.sin(lf * 0.1) * 0.12, -2.45]} s={0.58} f={f} tail={6} />
        <Koper p={[-1.12, 0.44, -0.35]} s={0.88} />
        <Tree p={[-2.55, 0, -1.55]} s={0.95} c="#2f8a3e" />
        <PotPlant p={[2.15, 0, -0.55]} s={1.0} />
        <KakekProps p={[-0.75, 1.13, -0.28]} />
        <Leaves f={f} n={6} />
        <FgProps />
      </group>;
    case 'janji':
      return <group>
        <Tex id="wall-bengkel" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f3e0c0', '#c88a4a', '#8a5a32')} />
        <Floor id="floor-papan-bengkel" draw={planks('#b8845a', '#9a6a42')} />
        <B c="#7a4a22" p={[0, 0.42, -0.75]} s={[3.0, 0.14, 0.85]} />
        <Tex id="kertas-janji" p={[Math.sin(lf * 0.06) * 0.05, 1.02 + Math.sin(lf * 0.09) * 0.04, -0.65]} s={[1.1, 1.38]} r={[0, 0, 0.03 + Math.sin(lf * 0.06) * 0.045]} draw={janjiTex} basic />
        <Glow c="#ff8a9a" p={[0, 0.52, -0.55]} s={0.07 + Math.max(0, Math.sin(lf * 0.18)) * 0.045} />
        <Leaves f={f} n={7} />
        <Kite p={[-1.42, 1.05 + Math.sin(lf * 0.1) * 0.1, -0.85]} s={0.52} f={f} tail={5} />
        <Gulungan p={[1.32, 0.74, -0.5]} s={1.05} />
        <Rope a={[0.35, 1.75, -0.6]} b={[1.25, 0.95, -0.5]} w={0.024} />
        <LampHang p={[0, 3.0, -0.6]} f={f} />
        <FgProps />
      </group>;
    case 'terasmalam':
      return <group>
        <Sky f={f} kind="malam" />
        <Tex id="wall-teras-malam" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#e8d5b8', '#b87a4a', '#7a5230')} />
        <Floor id="floor-papan-teras" draw={planks('#a87448', '#8a5c36')} />
        <group position={[0.1, 0, -1.82]}>
          <B c="#5a4028" p={[0, 1.15, -0.04]} s={[1.05, 2.3, 0.1]} />
          <mesh position={[0, 1.15, 0.02]}><planeGeometry args={[0.9, 2.15]} /><meshBasicMaterial color="#ffe9b8" toneMapped={false} /></mesh>
          <group position={[-0.45, 0, 0.06]} rotation={[0, -0.35 - Math.abs(Math.sin(lf * 0.045)) * 0.75, 0]}>
            <B c="#7a4a22" p={[0.45, 1.12, 0]} s={[0.9, 2.24, 0.07]} />
            <Glow c={KUNING} p={[0.78, 1.05, 0.08]} s={0.05} />
          </group>
        </group>
        <WindowUnit p={[-2.0, 2.05, -1.86]} w={0.95} h={1.3} curtain={UNGU} />
        <WindowUnit p={[2.15, 2.05, -1.86]} w={0.95} h={1.3} curtain={MERAH} />
        <group position={[-1.55, 0, -0.7]}>
          <B c="#8a5a2e" p={[0, 0.62, 0]} s={[1.05, 0.07, 0.7]} />
          {[[-0.45, -0.28], [0.45, -0.28], [-0.45, 0.28], [0.45, 0.28]].map(([x, z], i) => <B key={i} c="#5a3616" p={[x, 0.3, z]} s={[0.07, 0.6, 0.07]} />)}
          <C c={TEAL} p={[-0.25, 0.76, 0.05]} s={[0.1, 0.2, 0.1]} />
          <Steam p={[-0.25, 0.9, 0.08]} f={f} big={0.65} />
        </group>
        {(() => { const lift = t < 0.55 ? Math.sin(Math.min(1, t / 0.55) * Math.PI) : 0;
          const hand = Math.min(1, Math.max(0, (t - 0.55) / 0.3));
          return <group>
            <Koper p={[0.98, 0.44 + lift * 0.4, -0.05]} s={0.85} r={[0, 0, lift * 0.14]} />
            <Gulungan p={[0.42 - hand * 0.66, 0.66 + Math.sin(hand * Math.PI) * 0.2, -0.02]} s={0.5} r={[0, 0, lf * 0.05]} />
          </group>; })()}
        <LampHang p={[0.95, 3.05, -0.75]} f={f} c={JINGGA_D} />
        <LampHang p={[-1.15, 3.05, -0.75]} f={f + 8} />
        <PotPlant p={[-2.2, 0, -0.5]} s={1.1} /><PotPlant p={[2.3, 0, -0.45]} flower={KUNING} s={1.0} />
        <KakekProps p={[-0.58 + Math.sin(Math.min(1, t * 1.15) * Math.PI) * 0.11, 1.13, -0.28]} side />
        <FgProps />
      </group>;
    case 'pergikoper': {
      const cx = -0.85 + (1 - (1 - t) * (1 - t)) * 1.57;
      return <group>
        <Sky f={f} kind="malam" />
        <Floor id="floor-jalan-malam" draw={dirtPath('#5a4a52', '#3a2e38')} />
        <B c="#3e3644" p={[0, 0.05, -0.35]} s={[6.6, 0.1, 1.7]} />
        <B c="#e8d9a8" p={[0, 0.11, -0.35]} s={[6.6, 0.025, 0.1]} />
        {[[-2.45, '#4a3468'], [0.2, '#3a2a58'], [2.55, '#45265e']].map(([x, wall], i) => <group key={i} position={[x as number, 0, -2.05]}>
          <B c={wall as string} p={[0, 1.1, 0]} s={[1.8, 2.2, 0.5]} />
          <Cone c="#2a1838" p={[0, 2.55, 0]} s={[1.4, 0.85, 0.75]} r={[0, Math.PI / 4, 0]} />
          <B c="#ffd98a" p={[-0.42, 1.35, 0.27]} s={[0.4, 0.52, 0.03]} />
          <B c="#ffe9b8" p={[0.42, 1.0, 0.27]} s={[0.4, 0.52, 0.03]} />
        </group>)}
        {[-1.7, 1.85].map((x, i) => <group key={i} position={[x, 0, -1.0]}>
          <C c="#2a2430" p={[0, 1.15, 0]} s={[0.04, 2.3, 0.04]} />
          <LampHang p={[0, 2.55, 0]} f={f + i * 11} c={JINGGA_D} />
        </group>)}
        <group position={[1.05, 0, -1.3]} rotation={[0, 0, -0.04]}>
          <C c="#3a2a1a" p={[0, 0.65, 0]} s={[0.045, 1.3, 0.045]} />
          <Sign text="SAMPAI|JUMPA" p={[0, 1.52, 0.03]} w={0.74} h={0.55} bg={UNGU_D} />
        </group>
        <Koper p={[cx - 0.4, 0.4 + bob, 0.02]} s={0.74} r={[0, 0, Math.sin(lf * 0.14) * 0.07]} />
        <KakekProps p={[-0.82, 1.13, -0.88]} />
        <Leaves f={f} n={4} />
        <FgProps />
      </group>; }
    case 'lapangan': {
      const lu = t < 0.48 ? t / 0.48 : 1; const cx = -1.55 + (1 - (1 - lu) * (1 - lu)) * 1.37;
      return <group>
        <Sky f={f} />
        <Floor id="floor-lapangan-desa" draw={dirtPath('#6a9a44', '#48702e')} />
        <B c="#fdf0d8" p={[0, 0.04, -0.25]} s={[6.4, 0.03, 0.12]} />
        <Tor c="#fdf0d8" p={[0.4, 0.05, -0.9]} s={0.85} r={[Math.PI / 2, 0, 0]} />
        {/* goal post + banner */}
        <group position={[1.95, 0, -1.5]}>
          {[-0.75, 0.75].map((x, i) => <C key={i} c="#e8e4da" p={[x, 0.95, 0]} s={[0.045, 1.9, 0.045]} />)}
          <B c="#e8e4da" p={[0, 1.92, 0]} s={[1.6, 0.07, 0.07]} />
        </group>
        <group position={[-1.7, 0, -1.35]}>
          <C c="#8a8f9a" p={[0, 1.6, 0]} s={[0.035, 3.2, 0.035]} />
          <B c={MERAH} p={[0.32, 2.98 + Math.sin(f * 0.09) * 0.03, 0]} s={[0.64, 0.22, 0.03]} r={[0, Math.sin(f * 0.07) * 0.18, 0]} />
          <B c="#ffffff" p={[0.32, 2.76 + Math.sin(f * 0.09 + 0.5) * 0.03, 0]} s={[0.64, 0.22, 0.03]} r={[0, Math.sin(f * 0.07 + 0.4) * 0.18, 0]} />
        </group>
        <Sign text="LAPANGAN|DESA" p={[0.45, 2.25, -1.95]} w={0.82} h={0.62} bg={JINGGA_D} />
        <C c="#5a4028" p={[0.02, 1.2, -2.0]} s={[0.04, 2.4, 0.04]} />
        <C c="#5a4028" p={[0.88, 1.2, -2.0]} s={[0.04, 2.4, 0.04]} />
        <Tree p={[-2.65, 0, -1.6]} s={1.05} /><Tree p={[2.85, 0, -1.7]} s={0.95} />
        <Kite p={[1.0 + Math.sin(lf * 0.07) * 0.4, 3.55 + Math.sin(lf * 0.1) * 0.16, -2.55]} s={0.52} f={f} tail={6} />
        <Koper p={[cx + 0.46, t < 0.48 ? 0.46 + bob * 1.6 : 0.42 + Math.abs(Math.sin((lf - 61) * 0.22)) * 0.14 * Math.max(0, 1 - (t - 0.48) * 2.2), 0.05]} s={0.88} r={[0, 0, t < 0.48 ? Math.sin(lf * 0.16) * 0.09 : 0.06]} />
        <KakekProps p={[0.75, 1.13, -0.38]} />
        <Leaves f={f} n={6} />
        <FgProps />
      </group>; }
    case 'tarik':
      return <group>
        <Sky f={f} />
        <Floor id="floor-akar" draw={dirtPath('#8a6a48', '#5a4028')} />
        <Beringin p={[1.65, 0, -1.55]} s={1.05} f={f} />
        <Rope a={[-1.35 + Math.sin(lf * 0.17) * 0.11, 0.95, -0.3]} b={[1.35, 1.75 + Math.sin(lf * 0.3) * 0.035, -1.15]} w={0.04} />
        <Rope a={[1.35, 1.75, -1.15]} b={[0.55 + Math.sin(lf * 0.07) * 0.3, 3.45 - t * 0.55, -2.4]} w={0.028} />
        <Kite p={[0.4 + Math.sin(lf * 0.07) * 0.35, 3.72 - t * 0.6, -2.55]} s={0.56} f={f} tail={6} />
        <Tor c={CREAM} p={[1.35, 1.75, -1.1]} s={0.24} r={[0.3, 0.2, 0]} />
        <Tree p={[-2.65, 0, -1.6]} s={0.95} />
        <Gulungan p={[-1.75, 0.24, 0.3]} s={1.1} />
        <KakekProps p={[-0.98 + Math.sin(lf * 0.17) * 0.11, 1.13, -0.18]} />
        <Leaves f={f} n={8} />
        <FgProps />
      </group>;
    case 'turun': {
      const ky = 2.5 - (1 - (1 - t) * (1 - t)) * 1.45; const kx = 0.15 + Math.sin(lf * 0.09) * 0.42 * (1 - t * 0.55);
      return <group>
        <Sky f={f} />
        <Floor id="floor-lapangan-desa" draw={dirtPath('#6a9a44', '#48702e')} />
        <B c="#fdf0d8" p={[0, 0.04, -0.25]} s={[6.4, 0.03, 0.12]} />
        <group position={[-2.15, 0, -1.5]}>
          {[-0.75, 0.75].map((x, i) => <C key={i} c="#e8e4da" p={[x, 0.95, 0]} s={[0.045, 1.9, 0.045]} />)}
          <B c="#e8e4da" p={[0, 1.92, 0]} s={[1.6, 0.07, 0.07]} />
        </group>
        <Tree p={[2.7, 0, -1.65]} s={1.0} /><Tree p={[-2.9, 0, -1.75]} s={0.9} />
        <Kite p={[kx, ky, -0.95]} s={1.05} f={f} r={Math.sin(lf * 0.09 + 1.1) * 0.2} tail={7} />
        <Rope a={[-0.65 + Math.sin(lf * 0.18) * 0.08, 1.05, -0.2]} b={[kx - 0.1, ky - 0.55, -0.9]} w={0.03} />
        <Rope a={[0.75 - Math.sin(lf * 0.18) * 0.08, 1.05, -0.3]} b={[kx + 0.1, ky - 0.55, -0.9]} w={0.03} />
        <KakekProps p={[-1.02 + Math.sin(lf * 0.18) * 0.08, 1.13, -0.28]} side />
        <Leaves f={f} n={7} />
        <FgProps />
      </group>; }
    case 'gulung':
      return <group>
        <Tex id="wall-bengkel-senja" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#e8cfae', '#b87a4a', '#7a5230')} />
        <Floor id="floor-papan-bengkel" draw={planks('#b8845a', '#9a6a42')} />
        <Sign text="PULANG" p={[0.42, 2.12, -1.8]} w={0.88} h={0.44} bg={JINGGA_D} r={[0, 0, -0.03]} />
        <WindowUnit p={[-2.05, 2.0, -1.86]} w={1.1} h={1.4} curtain={UNGU} senja />
        <group position={[2.1, 0, -1.5]}>
          {[0.5, 1.2, 1.9].map((y, i) => <B key={i} c="#7a4a22" p={[0, y, 0]} s={[1.4, 0.07, 0.5]} />)}
          {[-0.65, 0.65].map((x, i) => <B key={i} c="#5a3616" p={[x, 1.2, 0]} s={[0.08, 2.4, 0.5]} />)}
          {Array.from({length: 6}, (_, i) => <SmallKite key={i} p={[-0.42 + (i % 3) * 0.42, 0.85 + Math.floor(i / 3) * 0.72, 0.12]} s={0.29} f={f + i * 30} c1={[TEAL, MERAH, KUNING][i % 3]} c2={CREAM} />)}
        </group>
        {/* giant kite leaning on the wall, big spool between father and son */}
        {(() => { const up = t < 0.42 ? Math.sin(Math.min(1, t / 0.42) * Math.PI * 0.72) : Math.max(0, 0.82 - (t - 0.42) * 1.5);
          return <group>
            <Kite p={[-1.05 + up * 0.42, 1.28 + up * 0.62, -1.05]} s={0.68} f={f} r={0.1 - up * 0.16} tail={5} />
            <Rope a={[-0.72 + up * 0.4, 0.95 + up * 0.55, -0.95]} b={[0.0, 0.98, -0.45]} w={0.026} />
          </group>; })()}
        <group position={[0.05, 0, -0.55]}>
          <B c="#8a5a2e" p={[0, 0.6, 0]} s={[1.5, 0.09, 0.8]} />
          {[[-0.65, -0.3], [0.65, -0.3], [-0.65, 0.3], [0.65, 0.3]].map(([x, z], i) => <B key={i} c="#5a3616" p={[x, 0.29, z]} s={[0.08, 0.58, 0.08]} />)}
          <Gulungan p={[0, 0.82, 0.05]} s={0.92} r={[0, 0, t < 0.42 ? lf * 0.02 : lf * 0.16]} />
          <group position={[0, 0.82, 0.24]} rotation={[0, 0, t < 0.42 ? lf * 0.02 : lf * 0.16]}>
            <B c="#5a3616" p={[0, 0, 0]} s={[0.52, 0.055, 0.04]} />
            <B c="#5a3616" p={[0, 0, 0]} s={[0.055, 0.52, 0.04]} />
            <Glow c={MERAH} p={[0.26, 0, 0.03]} s={0.055} /><Glow c={KUNING} p={[-0.26, 0, 0.03]} s={0.055} />
          </group>
          <C c={TEAL} p={[0.58, 0.75, 0.22]} s={[0.09, 0.18, 0.09]} />
          <Steam p={[0.58, 0.9, 0.25]} f={f} big={0.5} />
        </group>
                <LampHang p={[0.9, 3.08, -0.7]} f={f} c={JINGGA_D} />
        <Koper p={[1.55, 0.44, 0.05]} s={0.9} />
        <KakekProps p={[-0.62, 1.13, -0.28]} side />
        <FgProps />
      </group>;
    default:
      return <group><Sky f={f} /><Floor id="floor-akar" draw={dirtPath('#8a6a48', '#5a4028')} /></group>;
  }
};
export const SetAfter: React.FC<P> = () => null;
