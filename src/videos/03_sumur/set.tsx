// Set: one shared stage redressed per shot into 16 visual backgrounds — desa
// hujan hijau-abu -> kemarau oker kering, sudut SAMA untuk hook/berhenti/akhir.
// BIRU CYAN HANYA AIR SUMUR (#17c3e6); sungai coklat, langit abu-hijau/krem,
// pemuda kaos oranye. Papan utuh margin>=8%, band bawah terisi prop depan,
// secondary motion tiap shot (hujan+riak, arus sungai, tanah jatuh, debu,
// timba berayun, tetes air). Kit primitives + canvas only, DOF mati di engine.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '03_sumur/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
const CYAN = '#17c3e6', CYAN_D = '#0e7ea8', CYAN_L = '#a8ecfa';
const MUD = '#7a5a38', MUD_D = '#543e24', DIRT = '#8a6a44', WOOD = '#8a6a44', WOOD_D = '#5f4626';
const GREEN = '#3f8f36', GREEN_D = '#2c6426', GREEN_L = '#63b04a', CREAM = '#fdf6e0';
const OCHRE = '#d8a84e', OCHRE_D = '#b07f2e', SAND = '#ecd9a8', STONE = '#8a8578', STONE_D = '#655f52';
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
const px = (keys: [number, number][], t: number) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) {
    const [a, x0] = keys[i - 1], [b, x1] = keys[i], u = (t - a) / (b - a);
    const ux = i === keys.length - 1 ? 1 - (1 - u) * (1 - u) : i === 1 && keys.length > 2 ? u * u : u;
    return x0 + (x1 - x0) * ux; }
  return keys[keys.length - 1][1];
};
const cl01 = (x: number) => Math.min(1, Math.max(0, x));

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = WOOD_D, fg = '#ffffff', r}) => {
  const map = useMemo(() => { const c = document.createElement('canvas'); c.width = 640; c.height = Math.round(640 * h / w); const g = c.getContext('2d')!;
    g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height);
    g.strokeStyle = fg; g.lineWidth = 10; g.strokeRect(8, 8, c.width - 16, c.height - 16);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    const lines = text.split('|'); g.font = `bold ${Math.min(c.height / lines.length * 0.6, 1080 / Math.max(...lines.map((l) => l.length)))}px Georgia, serif`;
    lines.forEach((l, i) => g.fillText(l, 320, c.height * (i + 0.5) / lines.length, 600));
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
const skyWet = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5f7268'); gr.addColorStop(0.6, '#8ba294'); gr.addColorStop(1, '#9db3a0');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(62,80,70,.6)';
  for (let i = 0; i < 9; i++) { const x = R(i + 3) * w, y = h * (0.05 + R(i + 21) * 0.3), s = 70 + R(i + 7) * 100;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.3, 0, 0, 7); g.fill(); } }
  g.strokeStyle = 'rgba(235,245,238,.55)'; g.lineWidth = 3;
  for (let i = 0; i < 110; i++) { const x = R(i + 40) * w, y = R(i + 80) * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 9, y + 44); g.stroke(); }
};
const skyDry = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#e8c87a'); gr.addColorStop(0.55, '#f4e2ac'); gr.addColorStop(1, '#fdf3d0');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff0b0'; g.beginPath(); g.arc(w * 0.78, h * 0.22, h * 0.16, 0, 7); g.fill();
  g.fillStyle = '#ffd23e'; g.beginPath(); g.arc(w * 0.78, h * 0.22, h * 0.115, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,252,240,.9)';
  for (let i = 0; i < 4; i++) { const x = R(i + 3) * w, y = h * (0.08 + R(i + 21) * 0.24), s = 34 + R(i + 7) * 46;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y, s, s * 0.3, 0, 0, 7); g.fill(); } }
};
const skyMid = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#a8b89a'); gr.addColorStop(0.6, '#d4dcb8'); gr.addColorStop(1, '#f0ecca');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#ffeeb0'; g.beginPath(); g.arc(w * 0.78, h * 0.24, h * 0.11, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,250,.85)';
  for (let i = 0; i < 6; i++) { const x = R(i + 3) * w, y = h * (0.07 + R(i + 21) * 0.28), s = 44 + R(i + 7) * 60;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y, s, s * 0.3, 0, 0, 7); g.fill(); } }
};
const mudFloor = (base: string, dark: string, puddle: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 340; i++) { g.fillStyle = i % 3 ? dark : '#a8845a'; g.globalAlpha = 0.15 + R(i) * 0.3;
    g.beginPath(); g.ellipse(R(i + 3) * w, R(i + 7) * h, 10 + R(i) * 54, 6 + R(i + 2) * 18, R(i) * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1; g.fillStyle = puddle;
  for (let i = 0; i < 15; i++) { g.globalAlpha = 0.35 + R(i) * 0.35; g.beginPath(); g.ellipse(R(i + 41) * w, R(i + 51) * h, 30 + R(i) * 80, 8 + R(i) * 15, 0, 0, 7); g.fill(); }
  g.globalAlpha = 1;
};
const sawahFloor = (c1: string, c2: string, line: string) => (g: G, w: number, h: number) => {
  g.fillStyle = c1; g.fillRect(0, 0, w, h);
  const cols = 5, rows = 4, tw = w / cols, th = h / rows;
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { if ((x + y) % 2) { g.fillStyle = c2; g.fillRect(x * tw, y * th, tw, th); }
    g.fillStyle = 'rgba(255,255,255,.28)'; for (let i = 0; i < 4; i++) g.fillRect(x * tw + 12 + R(x * 9 + y * 4 + i) * (tw - 60), y * th + 10 + R(i + x) * (th - 24), 36, 6); }
  g.strokeStyle = line; g.lineWidth = 13;
  for (let i = 0; i <= cols; i++) { g.beginPath(); g.moveTo(i * tw, 0); g.lineTo(i * tw, h); g.stroke(); }
  for (let i = 0; i <= rows; i++) { g.beginPath(); g.moveTo(0, i * th); g.lineTo(w, i * th); g.stroke(); }
  g.strokeStyle = 'rgba(30,80,30,.5)'; g.lineWidth = 3;
  for (let i = 0; i < 260; i++) { const x = R(i + 3) * w, y = R(i + 7) * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 3, y - 13); g.stroke(); }
};
const crackFloor = (base: string, dark: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) { g.fillStyle = i % 2 ? dark : '#c89a58'; g.globalAlpha = 0.25 + R(i) * 0.3;
    g.beginPath(); const cx = R(i + 3) * w, cy = R(i + 7) * h, s = 60 + R(i) * 130;
    for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + R(i + k); const px2 = cx + Math.cos(a) * s, py2 = cy + Math.sin(a) * s * 0.55; k ? g.lineTo(px2, py2) : g.moveTo(px2, py2); }
    g.closePath(); g.fill(); }
  g.globalAlpha = 1; g.strokeStyle = '#4a3418'; g.lineWidth = 7; g.lineCap = 'round';
  for (let i = 0; i < 30; i++) { let x = R(i + 11) * w, y = R(i + 13) * h; g.beginPath(); g.moveTo(x, y);
    for (let k = 0; k < 6; k++) { x += (R(i * 7 + k) - 0.5) * 190; y += (R(i * 3 + k + 40) - 0.35) * 110; g.lineTo(x, y); } g.stroke(); }
  g.strokeStyle = 'rgba(74,52,24,.55)'; g.lineWidth = 3;
  for (let i = 0; i < 40; i++) { let x = R(i + 21) * w, y = R(i + 23) * h; g.beginPath(); g.moveTo(x, y);
    for (let k = 0; k < 4; k++) { x += (R(i * 5 + k) - 0.5) * 130; y += (R(i + k + 60) - 0.4) * 80; g.lineTo(x, y); } g.stroke(); }
};
const wallPaint = (base: string, stripe: string, low: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 86) { g.fillStyle = stripe; g.globalAlpha = 0.3; g.fillRect(x, 0, 34, h * 0.74); g.globalAlpha = 1; }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(60,50,30,${0.04 + R(i) * 0.08})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h * 0.7, 24 + R(i + 9) * 80, 10 + R(i + 3) * 30, 0, 0, 7); g.fill(); }
  g.fillStyle = low; g.fillRect(0, h * 0.74, w, h * 0.26);
};
// ---------- shared props / effects ----------
const Rain: React.FC<{f: number; n?: number}> = ({f, n = 26}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.045 + R(i + 3)) % 1;
    return <B key={i} c="#e8f2e8" p={[-2.3 + R(i + 7) * 4.6 - u * 0.35, 3.1 - u * 3.0, -1.3 + (i % 4) * 0.45]} s={[0.008, 0.22, 0.008]} r={[0, 0, 0.16]} />; })}
</group>);
const Ripples: React.FC<{f: number; n?: number}> = ({f, n = 9}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.03 + R(i + 5)) % 1;
    return <Tor key={i} c="#dcead8" p={[-1.9 + R(i + 9) * 3.8, 0.03, -0.9 + R(i + 13) * 1.7]} s={0.05 + u * 0.17} r={[Math.PI / 2, 0, 0]} />; })}
</group>);
const Dust: React.FC<{f: number; n?: number}> = ({f, n = 14}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.008 + R(i + 3)) % 1;
    return <Glow key={i} c="#e8cf96" p={[-2.4 + u * 4.8, 0.18 + R(i + 7) * 0.85 + Math.sin(f * 0.06 + i * 2) * 0.06, -1.1 + (i % 4) * 0.42]} s={0.01 + R(i) * 0.018} />; })}
</group>);
const Sparkles: React.FC<{f: number; p: V; n?: number; spread?: number; c?: string}> = ({f, p, n = 10, spread = 1.2, c = CYAN_L}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => { const tw = 0.5 + 0.5 * Math.sin(f * 0.24 + i * 1.7);
    return <Glow key={i} c={c} p={[(R(i + 3) - 0.5) * spread, R(i + 7) * 0.45, (R(i + 11) - 0.5) * 0.6]} s={0.012 + tw * 0.024} />; })}
</group>);
const DirtFall: React.FC<{f: number; p: V; n?: number}> = ({f, p, n = 9}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.035 + R(i + 3)) % 1;
    return <B key={i} c={i % 2 ? MUD_D : DIRT} p={[(R(i + 7) - 0.5) * 0.7, 1.15 - u * 1.25, (R(i + 11) - 0.5) * 0.3]} s={[0.055, 0.055, 0.055]} r={[u * 4, u * 3, 0]} />; })}
</group>);
/** kostum overlay (engine cast dipakai ulang, tanpa edit engine) */
const Peci: React.FC<{p: V}> = ({p}) => (<group position={p}>
  <C c="#16141a" p={[0, 0, 0]} s={[0.215, 0.19, 0.215]} />
  <C c="#2a2830" p={[0, 0.105, 0]} s={[0.2, 0.035, 0.2]} />
</group>);
const Kerudung: React.FC<{p: V; c?: string}> = ({p, c = '#e88aa0'}) => (<group position={p}>
  <Tor c={c} p={[0, 0.02, 0.02]} s={0.275} />
  <B c={c} p={[0, -0.34, -0.1]} s={[0.56, 0.42, 0.1]} />
  <Glow c="#ffffff" p={[0.24, 0.3, 0.1]} s={0.045} />
</group>);
const Selempang: React.FC<{p: V}> = ({p}) => (<group position={p}>
  <B c="#f2c230" p={[0, 0, 0]} s={[0.11, 0.55, 0.05]} r={[0, 0, 0.72]} />
  <B c={GREEN_D} p={[0.05, -0.02, 0.01]} s={[0.045, 0.55, 0.05]} r={[0, 0, 0.72]} />
  <Glow c="#f2c230" p={[-0.2, -0.26, 0.04]} s={0.07} />
</group>);
const CapTerbalik: React.FC<{p: V}> = ({p}) => (<group position={p}>
  <S c="#e8662a" p={[0, 0, 0]} s={[0.24, 0.13, 0.24]} />
  <B c="#f2c230" p={[-0.28, -0.05, 0]} s={[0.24, 0.035, 0.24]} />
</group>);
const Caping: React.FC<{p: V}> = ({p}) => (<group position={p} rotation={[0, 0, 0.04]} scale={[0.82, 0.82, 0.82]}>
  <Cone c="#d8b878" p={[0, 0.28, 0]} s={[0.47, 0.28, 0.47]} />
  <C c="#c8a45e" p={[0, 0.16, 0]} s={[0.46, 0.03, 0.46]} />
  <Glow c="#e8d098" p={[0, 0.43, 0]} s={0.04} />
</group>);
const TasSD: React.FC<{p: V; s?: number}> = ({p, s = 0.72}) => (<group position={p} scale={[s, s, s]}>
  <B c="#c22a2a" p={[0, 0, 0]} s={[0.34, 0.42, 0.16]} />
  <B c="#ffffff" p={[0, 0.1, 0.09]} s={[0.24, 0.12, 0.02]} />
</group>);
const Jerigen: React.FC<{p: V; c?: string; s?: number; fill?: number}> = ({p, c = '#f2c230', s = 1, fill = 0}) => (<group position={p} scale={[s, s, s]}>
  <B c={c} p={[0, 0.26, 0]} s={[0.34, 0.52, 0.28]} />
  <B c={WOOD_D} p={[0, 0.57, 0]} s={[0.24, 0.08, 0.11]} />
  <C c={WOOD_D} p={[0.12, 0.54, 0]} s={[0.05, 0.09, 0.05]} />
  {fill > 0.02 && <B c={CYAN} p={[0, 0.06 + fill * 0.26, 0.17]} s={[0.34, fill * 0.52, 0.02]} />}
</group>);
const Ember: React.FC<{p: V; r?: V; s?: number; water?: boolean; c?: string}> = ({p, r, s = 1, water, c = '#b8573a'}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <C c={c} p={[0, 0.19, 0]} s={[0.21, 0.38, 0.21]} />
  {water && <C c={CYAN} p={[0, 0.39, 0]} s={[0.19, 0.035, 0.19]} />}
  <Tor c={STONE_D} p={[0, 0.44, 0]} s={0.2} />
</group>);
const Cangkul: React.FC<{p: V; r?: V; s?: number}> = ({p, r, s = 1}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <C c={WOOD} p={[0, 0.42, 0]} s={[0.035, 1.15, 0.035]} />
  <B c={STONE_D} p={[0.12, -0.14, 0]} s={[0.34, 0.17, 0.05]} r={[0, 0, -0.5]} />
</group>);
/** sumur batu + rangka bambu + katrol; timbaY = tinggi timba, sway = ayunan */
const Sumur: React.FC<{p: V; s?: number; timbaY?: number; sway?: number; water?: boolean}> = ({p, s = 1, timbaY = 0.95, sway = 0, water = true}) => (<group position={p} scale={[s, s, s]}>
  <C c={STONE} p={[0, 0.42, 0]} s={[0.62, 0.84, 0.62]} />
  {[0.14, 0.42, 0.7].map((y, i) => <Tor key={i} c={STONE_D} p={[0, y, 0]} s={0.63} r={[Math.PI / 2, 0, 0]} />)}
  {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? '#9a958a' : STONE_D}
    p={[Math.cos(i / 9 * Math.PI * 2) * 0.6, 0.28 + (i % 3) * 0.26, Math.sin(i / 9 * Math.PI * 2) * 0.6]} s={[0.26, 0.2, 0.09]} r={[0, -i / 9 * Math.PI * 2, 0]} />)}
  <C c="#2a2118" p={[0, 0.86, 0]} s={[0.5, 0.05, 0.5]} />
  {water && <C c={CYAN} p={[0, 0.84, 0]} s={[0.42, 0.04, 0.42]} />}
  <C c={WOOD_D} p={[-0.72, 1.05, -0.15]} s={[0.055, 2.1, 0.055]} />
  <C c={WOOD_D} p={[0.72, 1.05, -0.15]} s={[0.055, 2.1, 0.055]} />
  <C c={WOOD} p={[0, 2.02, -0.15]} s={[0.07, 1.6, 0.07]} r={[0, 0, Math.PI / 2]} />
  <Cone c="#a8845a" p={[0, 2.42, -0.15]} s={[1.05, 0.5, 0.8]} r={[0, Math.PI / 4, 0]} />
  <C c={MUD_D} p={[sway * 0.4, (2.02 + timbaY + 0.45) / 2, -0.05]} s={[0.016, Math.max(0.1, 2.02 - timbaY - 0.45), 0.016]} r={[0, 0, sway]} />
  <Ember p={[sway * 0.85, timbaY, -0.02]} s={0.85} water={water} c={WOOD} r={[0, 0, sway * 1.4]} />
</group>);
const Lubang: React.FC<{p: V; s?: number}> = ({p, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <C c="#241a10" p={[0, 0.03, 0]} s={[0.52, 0.07, 0.52]} />
  <Tor c={MUD_D} p={[0, 0.05, 0]} s={0.53} r={[Math.PI / 2, 0, 0]} />
  <Cone c={DIRT} p={[-0.8, 0.16, 0.12]} s={[0.5, 0.34, 0.45]} />
  <Cone c={MUD} p={[0.75, 0.12, -0.18]} s={[0.4, 0.26, 0.36]} />
  <Cone c="#9a7a50" p={[-0.55, 0.13, 0.55]} s={[0.4, 0.28, 0.38]} />
</group>);
const Rumah: React.FC<{p: V; s?: number; wall?: string; roof?: string}> = ({p, s = 1, wall = '#e0d4b8', roof = '#8a5a3a'}) => (<group position={p} scale={[s, s, s]}>
  <B c={wall} p={[0, 0.65, 0]} s={[1.35, 1.3, 0.55]} />
  <Cone c={roof} p={[0, 1.62, 0]} s={[1.15, 0.7, 0.62]} r={[0, Math.PI / 4, 0]} />
  <B c={WOOD_D} p={[-0.3, 0.45, 0.29]} s={[0.34, 0.9, 0.04]} />
  <B c="#ffe9a8" p={[0.32, 0.85, 0.29]} s={[0.3, 0.36, 0.03]} />
  <B c={WOOD_D} p={[0.32, 0.85, 0.31]} s={[0.04, 0.36, 0.02]} />
</group>);
const Pohon: React.FC<{p: V; s?: number; dry?: boolean; f?: number}> = ({p, s = 1, dry, f = 0}) => (<group position={p} scale={[s, s, s]} rotation={[0, 0, Math.sin(f * 0.04 + p[0]) * 0.02]}>
  <C c={WOOD_D} p={[0, 0.8, 0]} s={[0.09, 1.6, 0.09]} r={[0, 0, 0.08]} />
  {dry ? <>
    <C c={WOOD_D} p={[0.35, 1.75, 0]} s={[0.04, 0.9, 0.04]} r={[0, 0, -0.8]} />
    <C c={WOOD_D} p={[-0.3, 1.85, 0]} s={[0.035, 0.8, 0.035]} r={[0, 0, 0.85]} />
    <S c={OCHRE} p={[0.55, 1.95, 0]} s={[0.3, 0.2, 0.26]} />
  </> : <>
    <S c={GREEN_D} p={[0, 1.95, 0]} s={[0.72, 0.62, 0.6]} />
    <S c={GREEN} p={[0.45, 1.65, 0.1]} s={[0.5, 0.44, 0.44]} />
    <S c={GREEN_L} p={[-0.42, 1.72, -0.05]} s={[0.46, 0.4, 0.4]} />
  </>}
</group>);
const Pagar: React.FC<{p: V; n?: number; gap?: number}> = ({p, n = 9, gap = -1}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => i === gap ? null :
    <B key={i} c={i % 2 ? WOOD : WOOD_D} p={[-1.6 + i * 0.4, 0.42, 0]} s={[0.09, 0.84, 0.07]} r={[0, 0, (R(i) - 0.5) * 0.06]} />)}
  <B c={WOOD_D} p={[0, 0.62, -0.03]} s={[3.4, 0.07, 0.05]} />
  <B c={WOOD_D} p={[0, 0.28, -0.03]} s={[3.4, 0.07, 0.05]} />
</group>);
const Rumput: React.FC<{dry?: boolean}> = ({dry}) => (<group>
  {Array.from({length: 14}, (_, i) => <Cone key={i} c={dry ? OCHRE : i % 2 ? GREEN : GREEN_L}
    p={[-2.2 + R(i + 3) * 4.4, 0.13, -1.2 + R(i + 7) * 2.0]} s={[0.11, 0.28 + R(i) * 0.14, 0.11]} r={[0, 0, (R(i + 9) - 0.5) * 0.4]} />)}
</group>);
const Sky: React.FC<{kind: 'wet' | 'mid' | 'dry'}> = ({kind}) =>
  <Tex id={`sky-${kind}`} p={[0, 2.7, -3.45]} s={[13, 6.4]} draw={kind === 'wet' ? skyWet : kind === 'mid' ? skyMid : skyDry} basic />;
const Floor: React.FC<{id: string; draw: (g: G, w: number, h: number) => void}> = ({id, draw}) =>
  <Tex id={id} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={draw} />;
/** desa sudut SAMA (hook/berhenti/akhir): geometri identik, musim = palet.
 *  season 0=hujan, 1=peralihan, 2=kemarau. Lubang jadi sumur saat well=true. */
const DesaSudutSama: React.FC<{season: 0 | 1 | 2; f: number; well?: boolean; timbaY?: number; sway?: number}> = ({season, f, well, timbaY = 0.95, sway = 0}) => {
  const dry = season === 2, mid = season === 1;
  return <group>
    <Sky kind={dry ? 'dry' : mid ? 'mid' : 'wet'} />
    <Floor id={dry ? 'floor-desa-kering' : mid ? 'floor-desa-mid' : 'floor-desa-basah'}
      draw={dry ? crackFloor('#d8b878', '#b8934e') : mid ? mudFloor('#9a8a58', '#7a6a3e', 'rgba(200,190,140,.5)') : mudFloor('#6a7a48', '#4a5c34', 'rgba(210,230,205,.55)')} />
    {/* sawah bands latar */}
    {[0, 1, 2].map((i) => <B key={i} c={dry ? ['#c8a058', '#b8934e', '#d8b878'][i] : mid ? ['#8aa858', '#7a9a4c', '#9ab868'][i] : [GREEN_D, GREEN, GREEN_L][i]}
      p={[0, 0.2 + i * 0.3, -2.6 + i * 0.28]} s={[9, 0.3, 0.5]} />)}
    <Rumah p={[-2.75, 0.55, -2.3]} s={1.0} wall={dry ? '#e8dcc0' : '#d8ccb0'} roof={dry ? '#a86a42' : '#7a4e30'} />
    <Rumah p={[2.8, 0.55, -2.35]} s={0.9} wall="#e6d8bc" roof={dry ? '#96603a' : '#6e462a'} />
    <Pohon p={[-1.95, 0.35, -1.95]} s={0.9} dry={dry} f={f} />
    <Pohon p={[2.1, 0.35, -2.05]} s={0.82} dry={dry} f={f + 9} />
    <Pagar p={[0, 0, -1.55]} n={10} gap={5} />
    {well ? <Sumur p={[0.42, 0, -0.72]} s={0.92} timbaY={timbaY} sway={sway} />
      : <Lubang p={[0.42, 0, -0.55]} s={1.05} />}
    <Rumput dry={dry || mid} />
    {season === 0 && <><Rain f={f} n={30} /><Ripples f={f} /></>}
    {season === 2 && <Dust f={f} />}
    {season === 1 && <Dust f={f} n={7} />}
  </group>;
};

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t, lf} = shotAt(f);
  const bob = Math.abs(Math.sin(lf * 0.32)) * 0.05;
  const digSw = Math.sin(lf * 0.34);
  const kartoDig = (x: number, z: number) => (<>
    <Cangkul p={[x + 0.34 + digSw * 0.12, 0.62 + Math.max(0, digSw) * 0.18, z + 0.16]} r={[0, 0, -0.55 + digSw * 0.55]} s={0.66} />
    {Array.from({length: 6}, (_, i) => { const u = (lf * 0.04 + i / 6) % 1;
      return <Glow key={i} c={MUD_D} p={[x + 0.55 + u * 0.55, 0.12 + Math.sin(u * Math.PI) * 0.5, z + 0.18 + (i % 3) * 0.07]} s={0.035} />; })}
  </>);
  switch (name) {
    case 'hook':
      return <group>
        <DesaSudutSama season={0} f={f} />
        {kartoDig(-0.58, -0.25)}
        <Selempang p={[0.55, 0.8 + bob, -0.45]} />
        <TasSD p={[1.02, 0.62 + bob, -0.14]} />
        <Caping p={[-1.18, 1.18 + bob, -0.85]} />
        <Kerudung p={[1.28, 1.14 + bob, -1.05]} />
        <Ember p={[-1.15, 0, 0.55]} s={0.8} water />
        <Jerigen p={[1.25, 0, 0.5]} s={0.85} />
        <Cone c={DIRT} p={[0.05, 0.1, 0.78]} s={[0.45, 0.22, 0.42]} />
      </group>;
    case 'sungai': {
      // Sungai coklat meluap diagonal mengalir deras, sawah hijau, rumah,
      // perahu+batang hanyut melintas — elemen bergerak besar tanpa tokoh.
      const boatX = -2.6 + t * 5.2;
      return <group>
        <Sky kind="wet" />
        <Floor id="floor-sawah-basah" draw={sawahFloor('#3f8f36', '#4da040', '#2c6426')} />
        <Rumah p={[-2.2, 0.4, -2.3]} s={1.0} /><Rumah p={[0.4, 0.45, -2.5]} s={0.85} wall="#d8ccb0" />
        <Rumah p={[2.55, 0.4, -2.3]} s={0.95} />
        <Pohon p={[-1.5, 0.3, -2.0]} f={f} /><Pohon p={[1.75, 0.3, -2.05]} s={0.9} f={f + 7} />
        {/* sungai meluap: band coklat diagonal + garis arus bergerak */}
        <group position={[0, 0.09, -0.55]} rotation={[0, -0.32, 0]}>
          <B c="#7a5230" p={[0, 0, 0]} s={[8.6, 0.1, 1.65]} />
          <B c="#96683c" p={[0, 0.06, 0]} s={[8.6, 0.06, 1.35]} />
          {Array.from({length: 12}, (_, i) => { const u = (f * 0.016 + i / 12) % 1;
            return <B key={i} c="#e8dcc0" p={[-4 + u * 8, 0.11, -0.55 + (i % 4) * 0.36]} s={[0.7, 0.035, 0.14]} />; })}
          {Array.from({length: 8}, (_, i) => { const u = (f * 0.022 + i / 8) % 1;
            return <Glow key={i} c="#f4ead0" p={[-4 + u * 8, 0.14, -0.35 + (i % 3) * 0.35]} s={0.05} />; })}
        </group>
        {/* perahu hanyut + batang kayu berputar */}
        <group position={[boatX, 0.22 + Math.sin(f * 0.14) * 0.05, -0.75]} rotation={[0, -0.3, Math.sin(f * 0.11) * 0.09]} scale={[1.4, 1.4, 1.4]}>
          <B c={WOOD_D} p={[0, 0.14, 0]} s={[1.35, 0.3, 0.52]} />
          <Cone c={WOOD} p={[0.8, 0.24, 0]} s={[0.26, 0.44, 0.24]} r={[0, 0, -1.15]} />
          <Jerigen p={[-0.3, 0.28, 0]} s={0.62} />
          <Ember p={[0.32, 0.28, 0.05]} s={0.6} water />
        </group>
        <C c={MUD_D} p={[2.3 - t * 4.4, 0.2, -0.1]} s={[0.11, 1.15, 0.11]} r={[Math.PI / 2, 0, lf * 0.05]} />
        <Rain f={f} n={32} /><Ripples f={f} n={11} />
        <Rumput />
        <Jerigen p={[-1.3, 0, 0.72]} s={0.9} /><Ember p={[1.35, 0, 0.68]} s={0.85} water />
      </group>; }
    case 'lurah':
      return <group>
        <Sky kind="wet" />
        <Floor id="floor-desa-basah" draw={mudFloor('#6a7a48', '#4a5c34', 'rgba(210,230,205,.55)')} />
        {[0, 1].map((i) => <B key={i} c={[GREEN_D, GREEN][i]} p={[0, 0.2 + i * 0.3, -2.55 + i * 0.28]} s={[9, 0.3, 0.5]} />)}
        <Rumah p={[2.45, 0.5, -2.2]} s={0.95} /><Pohon p={[-2.1, 0.35, -1.9]} f={f} />
        <Pagar p={[0.4, 0, -1.5]} n={9} gap={6} />
        <Lubang p={[1.05, 0, -0.72]} s={0.95} />
        {kartoDig(0.85, -0.9)}
        <Selempang p={[-0.45, 0.82 + bob, -0.08]} />
        <Caping p={[0.3, 1.18 + bob, -1.08]} />
        {/* payung lurah + jerigen depan */}
        <group position={[-1.02, 1.88 + bob, -0.4]} rotation={[0, 0, 0.14]}>
          <Cone c="#c8432a" p={[0, 0, 0]} s={[0.56, 0.26, 0.56]} />
          <C c={WOOD_D} p={[0.28, -0.55, 0]} s={[0.025, 1.05, 0.025]} r={[0, 0, 0.14]} />
        </group>
        <Jerigen p={[1.3, 0, 0.55]} s={0.9} /><Ember p={[-1.25, 0, 0.6]} s={0.85} water />
        <Rain f={f} n={26} /><Ripples f={f} />
        <Rumput />
      </group>;
    case 'warung': {
      const trayY = t < 0.42 ? 0.95 + Math.sin(cl01(t / 0.42) * Math.PI) * 0.35 : 1.05 + bob;
      return <group>
        <Sky kind="wet" />
        <Tex id="wall-warung" p={[0, 2.05, -2.1]} s={[8.6, 4.1]} draw={wallPaint('#e2d2ae', '#b89a6a', '#7a6a4e')} />
        <Floor id="floor-warung" draw={mudFloor('#8a7a52', '#6a5c3a', 'rgba(215,230,205,.5)')} />
        {/* atap seng + tetes hujan dari tepi */}
        {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? '#9a958a' : '#7d786c'} p={[-2.0 + i * 0.5, 2.92, -1.55]} s={[0.5, 0.05, 1.0]} r={[0.4, 0, 0]} />)}
        {Array.from({length: 10}, (_, i) => { const u = (f * 0.05 + R(i + 3)) % 1;
          return <Glow key={i} c="#e8f2e8" p={[-2.1 + i * 0.46, 2.62 - u * 1.9, -1.12]} s={0.03} />; })}
        <Sign text="WARUNG BU SRI" p={[0, 2.34, -1.92]} w={1.55} h={0.5} bg="#2f7028" />
        {/* etalase gorengan kaca + toples */}
        <group position={[1.18, 0, -1.2]}>
          <B c={WOOD_D} p={[0, 0.42, 0]} s={[1.35, 0.84, 0.62]} />
          <B c="#dcead8" p={[0, 1.08, 0.05]} s={[1.25, 0.52, 0.52]} />
          {Array.from({length: 8}, (_, i) => <S key={i} c={i % 2 ? '#e8a02a' : '#c87a2a'}
            p={[-0.48 + (i % 4) * 0.32, 0.95 + Math.floor(i / 4) * 0.24, 0.22]} s={[0.13, 0.1, 0.1]} />)}
          {[-0.45, 0, 0.45].map((x, i) => <group key={i} position={[x, 1.52, 0]}>
            <C c={['#e0507a', '#f2c230', '#4a9a3a'][i]} p={[0, 0, 0]} s={[0.14, 0.34, 0.14]} />
            <C c={WOOD_D} p={[0, 0.2, 0]} s={[0.15, 0.06, 0.15]} />
          </group>)}
        </group>
        {/* meja depan: gelas teh, piring gorengan — band bawah penuh */}
        <group position={[0, 0, 0.78]}>
          <B c={WOOD} p={[0, 0.44, 0]} s={[2.7, 0.09, 0.6]} />
          {[[-1.2, -0.2], [1.2, -0.2], [-1.2, 0.2], [1.2, 0.2]].map(([lx, lz], k) => <B key={k} c={WOOD_D} p={[lx, 0.24, lz]} s={[0.08, 0.48, 0.08]} />)}
          <C c="#ffffff" p={[-0.85, 0.62, 0.05]} s={[0.3, 0.05, 0.3]} />
          {Array.from({length: 5}, (_, i) => <S key={i} c="#e8a02a" p={[-0.95 + (i % 3) * 0.17, 0.7, 0.02 + Math.floor(i / 3) * 0.14]} s={[0.1, 0.08, 0.09]} />)}
          <C c="#c87a2a" p={[0.15, 0.56, 0.08]} s={[0.09, 0.16, 0.09]} />
          <C c="#c87a2a" p={[0.55, 0.56, 0.02]} s={[0.09, 0.16, 0.09]} />
          <Jerigen p={[1.05, 0.48, -0.05]} s={0.62} />
        </group>
        {/* nampan gorengan diangkat Bu Sri */}
        <group position={[-0.52 + 0.42, trayY, 0.02]} rotation={[0, 0, Math.sin(lf * 0.2) * 0.08]}>
          <C c={STONE} p={[0, 0, 0]} s={[0.34, 0.04, 0.34]} />
          {Array.from({length: 6}, (_, i) => <S key={i} c={i % 2 ? '#e8a02a' : '#c87a2a'}
            p={[-0.18 + (i % 3) * 0.18, 0.08, -0.08 + Math.floor(i / 3) * 0.16]} s={[0.1, 0.08, 0.09]} />)}
        </group>
        <Kerudung p={[-0.52, 1.16 + bob, -0.3]} />
        <Kerudung p={[0.74, 1.16 + bob, -0.78]} c="#3f8f36" />
        <TasSD p={[0.28, 0.58 + bob, -0.3]} />
        <Rain f={f} n={18} /><Ripples f={f} n={6} />
      </group>; }
    case 'gali': {
      // Kiri: Karto menggali; kanan: panel penampang 1M/2M/3M ember tanah
      // turun-naik mengikuti kedalaman — angka terbaca, tanah jatuh.
      const depth = 0.35 + t * 1.55;
      return <group>
        <Sky kind="wet" />
        <Floor id="floor-desa-basah" draw={mudFloor('#6a7a48', '#4a5c34', 'rgba(210,230,205,.55)')} />
        <Pohon p={[-2.15, 0.35, -1.9]} f={f} /><Rumah p={[2.55, 0.5, -2.25]} s={0.9} />
        <Lubang p={[0.02, 0, -0.42]} s={1.15} />
        {kartoDig(-0.58, -0.25)}
        {/* panel penampang */}
        <group position={[0.68, 0, -0.95]}>
          <B c="#6a5138" p={[0, 1.3, 0]} s={[1.15, 2.6, 0.42]} />
          {[0.45, 1.05, 1.65, 2.25].map((y, i) => <B key={i} c={['#543e24', '#7a5a38', '#8a6a44', '#5c7a3e'][i]} p={[0, y, 0.22]} s={[1.15, 0.56, 0.03]} />)}
          <B c="#241a10" p={[-0.12, 1.3, 0.24]} s={[0.42, 2.6, 0.04]} />
          <C c={MUD_D} p={[-0.12, 2.6 - depth / 2, 0.28]} s={[0.014, depth, 0.014]} />
          <Ember p={[-0.12, 2.42 - depth, 0.3]} s={0.55} c={WOOD} />
          <DirtFall f={f} p={[-0.12, 0.55, 0.35]} n={7} />
          {['1 M', '2 M', '3 M'].map((m, i) => <Sign key={m} text={m} p={[0.3, 2.18 - i * 0.72, 0.3]} w={0.38} h={0.3} bg={CREAM} fg="#543e24" />)}
          <B c={GREEN} p={[0, 2.66, 0.1]} s={[1.25, 0.12, 0.5]} />
        </group>
        <Ember p={[-1.3, 0, 0.55]} s={0.85} c={DIRT} />
        <Cone c={DIRT} p={[0.7, 0.1, 0.72]} s={[0.45, 0.22, 0.42]} />
        <Rain f={f} n={26} /><Ripples f={f} />
        <Rumput />
      </group>; }
    case 'hari': {
      // ECU tali: katrol besar, tali tegang lalu PUTUS (ujung beterbangan,
      // ember jatuh), kartu HARI 7 -> HARI 10, keringat+hujan.
      const snap = cl01((t - 0.6) / 0.08);
      const bucketY = snap > 0 ? 1.15 - snap * snap * 1.0 : 0.75 + t * 0.65;
      return <group>
        <Sky kind="wet" />
        <Tex id="wall-tanah-hari" p={[0, 2.05, -2.05]} s={[8.6, 4.1]} draw={wallPaint('#7a6a4e', '#5c4e36', '#4a3c28')} />
        <Floor id="floor-desa-basah" draw={mudFloor('#6a7a48', '#4a5c34', 'rgba(210,230,205,.55)')} />
        <Sign text={t < 0.5 ? 'HARI 7' : 'HARI 10'} p={[0.18, 2.38, -1.7]} w={0.9} h={0.46} bg={CREAM} fg="#543e24" r={[0, 0, -0.03]} />
        {/* rangka katrol besar kanan */}
        <C c={WOOD_D} p={[0.28, 1.15, -0.62]} s={[0.06, 2.3, 0.06]} />
        <C c={WOOD_D} p={[1.28, 1.15, -0.62]} s={[0.06, 2.3, 0.06]} />
        <C c={WOOD} p={[0.78, 2.22, -0.62]} s={[0.09, 1.25, 0.09]} r={[0, 0, Math.PI / 2]} />
        <Tor c={WOOD_D} p={[0.78, 2.22, -0.5]} s={0.24} r={[0, 0, lf * 0.14]} />
        <B c={WOOD_D} p={[0.78, 2.22, -0.48]} s={[0.44, 0.05, 0.04]} r={[0, 0, lf * 0.14]} />
        <Lubang p={[0.78, 0, -0.5]} s={0.95} />
        {snap < 1 && <C c={MUD_D} p={[0.42, (2.15 + bucketY + 0.4) / 2, -0.35]} s={[0.02, Math.max(0.12, 2.15 - bucketY - 0.4), 0.02]} r={[0, 0, 0.32 + Math.sin(lf * 0.3) * 0.03]} />}
        {snap > 0 && <>
          <C c={MUD_D} p={[0.62 + snap * 0.25, 1.95 - snap * 0.35, -0.35]} s={[0.02, 0.55, 0.02]} r={[0, 0, 0.7 + snap * 0.9]} />
          {Array.from({length: 7}, (_, i) => { const u = snap;
            return <Glow key={i} c="#e8dcc0" p={[0.45 + (i - 3) * 0.09 * u, 1.7 - u * 0.5 + Math.sin(u * Math.PI) * 0.22, -0.25]} s={0.032} />; })}
        </>}
        <Ember p={[0.78, bucketY, -0.42]} s={0.9} c={WOOD} r={[0, 0, snap * 0.8 + Math.sin(lf * 0.22) * 0.06]} />
        {/* tangan lecet: perban merah di tali depan */}
        <B c="#e8dcc0" p={[0.18, 1.02 + Math.sin(lf * 0.3) * 0.05, -0.08]} s={[0.16, 0.11, 0.1]} r={[0, 0, 0.4]} />
        <B c="#c22a2a" p={[0.18, 1.02 + Math.sin(lf * 0.3) * 0.05, -0.02]} s={[0.17, 0.045, 0.03]} r={[0, 0, 0.4]} />
        <Ember p={[-1.25, 0, 0.6]} s={0.85} water />
        <Jerigen p={[1.3, 0, 0.55]} s={0.85} />
        <Rain f={f} n={28} /><Ripples f={f} />
      </group>; }
    case 'koin': {
      // Koin emas besar melengkung dari tangan pemuda ke lubang, berputar
      // berkilau, jatuh + cipratan tanah; Karto kaget di latar.
      const u = cl01((t - 0.48) / 0.3);
      const coinX = -0.1 + u * 0.9, coinY = 1.3 + Math.sin(u * Math.PI) * 0.55 - u * u * 1.1;
      return <group>
        <Sky kind="wet" />
        <Floor id="floor-desa-basah" draw={mudFloor('#6a7a48', '#4a5c34', 'rgba(210,230,205,.55)')} />
        <Rumah p={[-2.4, 0.5, -2.2]} s={0.95} /><Pohon p={[2.15, 0.35, -1.95]} f={f} />
        <Pagar p={[0.2, 0, -1.55]} n={9} gap={6} />
        <Lubang p={[0.95, 0, -0.62]} s={1.1} />
        {t >= 0.55 && kartoDig(0.78, -0.78)}
        <CapTerbalik p={[-0.58, 1.34 + bob, -0.3]} />
        <TasSD p={[0.12, 0.58 + bob, -1.2]} />
        {t >= 0.3 && <group position={[coinX, coinY, -0.18]} rotation={[lf * 0.32, 0.4, 0]}>
          <C c="#ffd23e" p={[0, 0, 0]} s={[0.21, 0.045, 0.21]} r={[Math.PI / 2, 0, 0]} />
          <Tor c="#e8a02a" p={[0, 0, 0.03]} s={0.15} />
          <Glow c="#fff3c8" p={[0.1, 0.12, 0.06]} s={0.05} />
        </group>}
        {u >= 1 && Array.from({length: 8}, (_, i) => { const uu = (lf * 0.05 + i / 8) % 1;
          return <Glow key={i} c={MUD_D} p={[0.95 + (i - 3.5) * 0.09, 0.1 + Math.sin(uu * Math.PI) * 0.34, -0.4]} s={0.034} />; })}
        <Sparkles f={f} p={[coinX, coinY, 0]} n={7} spread={0.55} c="#ffd23e" />
        <Ember p={[-1.3, 0, 0.58]} s={0.85} water />
        <Jerigen p={[1.35, 0, 0.52]} s={0.85} c="#e0507a" />
        <Rain f={f} n={22} /><Ripples f={f} />
        <Rumput />
      </group>; }
    case 'dalam': {
      // Penampang penuh 1M..10M: lapisan tanah, tali+ember turun, tanah
      // jatuh, air cyan berkilau naik sedikit di dasar (satu-satunya biru).
      const bucketY = 2.35 - t * 1.55;
      const waterH = 0.22 + t * 0.3;
      return <group>
        <Tex id="wall-tanah-dalam" p={[0, 2.05, -2.05]} s={[8.6, 4.1]} draw={wallPaint('#5c4630', '#46341f', '#33261a')} />
        <Floor id="floor-tanah-dalam" draw={mudFloor('#5c4630', '#46341f', 'rgba(23,195,230,.35)')} />
        <B c={GREEN} p={[0, 2.78, -0.9]} s={[5.4, 0.16, 0.8]} />
        <B c="#7a5a38" p={[0, 2.62, -0.9]} s={[5.4, 0.18, 0.8]} />
        {[-1.55, 1.55].map((x, si) => <group key={si} position={[x, 0, -0.9]}>
          {[0.3, 0.85, 1.4, 1.95, 2.45].map((y, i) =>
            <B key={i} c={['#46341f', '#5c4630', '#7a5a38', '#8a6a44', '#6a7a48'][i]} p={[0, y, 0]} s={[1.9, 0.52, 0.75]} />)}
          {Array.from({length: 7}, (_, i) => <S key={i} c={STONE}
            p={[(R(i + si * 9) - 0.5) * 1.5, 0.35 + R(i + 4) * 2.1, 0.4]} s={[0.13, 0.1, 0.08]} />)}
        </group>)}
        {/* poros sumur */}
        <B c="#241a10" p={[0, 1.32, -0.92]} s={[1.15, 2.85, 0.7]} />
        {[-0.62, 0.62].map((x, si) => <group key={si} position={[x, 0, -0.9]}>
          {[0.25, 0.7, 1.15, 1.6, 2.05, 2.5].map((y, i) =>
            <B key={i} c={i % 2 ? '#7d7668' : '#544e42'} p={[0, y, 0.12]} s={[0.3, 0.4, 0.78]} />)}
        </group>)}
        <B c={CYAN_D} p={[0, waterH / 2 + 0.04, -0.88]} s={[0.95, waterH, 0.66]} />
        <B c={CYAN} p={[0, waterH + 0.07, -0.84]} s={[0.95, 0.06, 0.7]} />
        <C c={MUD_D} p={[0, (2.85 + bucketY + 0.42) / 2, -0.6]} s={[0.016, Math.max(0.12, 2.85 - bucketY - 0.42), 0.016]} />
        <Ember p={[Math.sin(lf * 0.16) * 0.07, bucketY, -0.58]} s={0.8} c={WOOD} r={[0, 0, Math.sin(lf * 0.16) * 0.1]} />
        <DirtFall f={f} p={[0.32, 1.15, -0.45]} n={10} />
        <Sparkles f={f} p={[0, waterH + 0.12, -0.45]} n={13} spread={0.95} />
        {Array.from({length: 10}, (_, i) => <Sign key={i} text={`${i + 1} M`}
          p={[0.72, 2.52 - i * 0.26, -0.28]} w={0.36} h={0.21} bg={i === 9 ? CYAN : CREAM} fg={i === 9 ? '#ffffff' : '#543e24'} />)}
        <Cone c={DIRT} p={[-1.25, 0.16, 0.55]} s={[0.65, 0.34, 0.58]} />
        <Ember p={[1.3, 0, 0.5]} s={0.85} c={DIRT} />
      </group>; }
    case 'berhenti': {
      const season = (t < 0.34 ? 0 : t < 0.67 ? 1 : 2) as 0 | 1 | 2;
      const card = t < 0.34 ? 'HARI 1' : t < 0.67 ? 'MINGGU 1' : 'BULAN 1';
      const pop = 1 + Math.max(0, 0.16 - Math.abs((t % 0.34)) * 1.4);
      return <group>
        <DesaSudutSama season={season} f={f} />
        {kartoDig(-0.58, -0.25)}
        <group position={[0.62, 2.5, -1.55]} scale={[pop, pop, 1]}>
          <Sign text={card} p={[0, 0, 0]} w={1.05} h={0.48} bg={season === 2 ? '#c87a2a' : CREAM} fg={season === 2 ? '#ffffff' : '#543e24'} r={[0, 0, -0.03]} />
        </group>
        <Ember p={[-1.15, 0, 0.55]} s={0.8} water={season === 0} />
        <Jerigen p={[1.25, 0, 0.5]} s={0.85} />
      </group>; }
    case 'retak': {
      // Tanah retak mengisi frame, ember kosong terguling melintas,
      // sungai berbatu kering + pohon mati latar, debu tertiup.
      const rollX = -1.9 + t * 3.9;
      return <group>
        <Sky kind="dry" />
        <Floor id="floor-retak" draw={crackFloor('#dcbc7e', '#b8934e')} />
        {/* sungai kering berbatu */}
        <group position={[0, 0.07, -1.65]} rotation={[0, 0.18, 0]}>
          <B c="#c8b088" p={[0, 0, 0]} s={[8.4, 0.09, 1.05]} />
          {Array.from({length: 16}, (_, i) => <S key={i} c={i % 2 ? STONE : STONE_D}
            p={[-3.6 + R(i + 3) * 7.2, 0.1, -0.4 + R(i + 7) * 0.8]} s={[0.17 + R(i) * 0.16, 0.12, 0.15]} />)}
        </group>
        <Pohon p={[-2.15, 0.3, -2.05]} dry s={1.15} f={f} />
        <Pohon p={[2.3, 0.3, -2.15]} dry s={0.95} f={f + 6} />
        <Rumah p={[0.9, 0.28, -2.45]} s={0.85} wall="#e8dcc0" roof="#a86a42" />
        {/* lempeng retak terangkat foreground */}
        {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? '#e0c088' : '#c8a058'}
          p={[-1.9 + (i % 3) * 1.55 + R(i) * 0.3, 0.06, 0.75 - Math.floor(i / 3) * 0.62]}
          s={[0.98, 0.08, 0.68]} r={[(R(i + 2) - 0.5) * 0.16, R(i + 4) * 0.5, (R(i + 6) - 0.5) * 0.16]} />)}
        <Ember p={[rollX, 0.24, -0.35]} s={0.95} r={[0, 0, -lf * 0.09]} c="#b8573a" />
        <Jerigen p={[1.45, 0, 0.55]} s={0.9} c="#c8432a" />
        <Cone c={SAND} p={[-1.35, 0.13, 0.62]} s={[0.6, 0.28, 0.55]} />
        <Dust f={f} n={20} />
        <Rumput dry />
      </group>; }
    case 'antre': {
      const walk = (x0: number, x1: number) => px([[0, x0], [1, x1]], t);
      return <group>
        <Sky kind="dry" />
        <Floor id="floor-antre" draw={crackFloor('#dcbc7e', '#b8934e')} />
        {[0, 1].map((i) => <B key={i} c={['#c8a058', '#d8b878'][i]} p={[0, 0.2 + i * 0.3, -2.6 + i * 0.28]} s={[9, 0.3, 0.5]} />)}
        <Pohon p={[-2.2, 0.35, -1.95]} dry f={f} />
        <Sign text="HARI KE-100" p={[-0.28, 2.22, -1.8]} w={1.18} h={0.46} bg="#c87a2a" r={[0, 0, -0.02]} />
        <Sumur p={[1.62, 0, -1.15]} s={0.85} timbaY={0.85 + Math.sin(lf * 0.14) * 0.28} sway={Math.sin(lf * 0.14) * 0.08} />
        {/* jerigen/ember di tangan antrean mengikuti path stage */}
        <Jerigen p={[walk(-1.15, -0.72) + 0.34, 0.18 + bob, 0.28]} s={0.82} />
        <Ember p={[walk(-0.45, -0.05) + 0.34, 0.16 + bob, -0.16]} s={0.8} c="#4a9a3a" />
        <Jerigen p={[walk(0.25, 0.6) + 0.32, 0.16 + bob, -0.5]} s={0.78} c="#e0507a" />
        <Ember p={[walk(0.8, 1.0) + 0.3, 0.15 + bob, -0.82]} s={0.75} c="#c8432a" />
        <Caping p={[walk(-1.15, -0.72), 1.2 + bob, 0.08]} />
        <Kerudung p={[walk(-0.45, -0.05), 1.16 + bob, -0.38]} c="#f2c230" />
        <Kerudung p={[walk(0.25, 0.6), 1.16 + bob, -0.72]} c="#e0507a" />
        <Jerigen p={[-1.35, 0, 0.68]} s={0.9} c="#4a9a3a" />
        <Ember p={[1.35, 0, 0.62]} s={0.85} />
        <Dust f={f} n={16} />
        <Rumput dry />
      </group>; }
    case 'penuh': {
      // ECU timba naik berayun dari poros gelap, air cyan tumpah berkilau,
      // dinding batu basah — satu-satunya biru di frame.
      const timbaY = 0.55 + t * 1.05;
      const sway = Math.sin(lf * 0.18) * 0.13;
      return <group>
        <Tex id="wall-tanah-dalam" p={[0, 2.05, -2.05]} s={[8.6, 4.1]} draw={wallPaint('#5c4630', '#46341f', '#33261a')} />
        <Floor id="floor-tanah-dalam" draw={mudFloor('#5c4630', '#46341f', 'rgba(23,195,230,.35)')} />
        <B c="#241a10" p={[0, 1.35, -1.15]} s={[1.7, 2.9, 0.7]} />
        {[-0.95, 0.95].map((x, si) => <group key={si} position={[x, 0, -1.1]}>
          {[0.25, 0.72, 1.19, 1.66, 2.13, 2.58].map((y, i) =>
            <B key={i} c={i % 2 ? '#7d7668' : '#544e42'} p={[0, y, 0.15]} s={[0.42, 0.42, 0.8]} />)}
        </group>)}
        <B c={CYAN_D} p={[0, 0.24, -1.05]} s={[1.45, 0.48, 0.7]} />
        <B c={CYAN} p={[0, 0.5, -1.0]} s={[1.45, 0.07, 0.74]} />
        <C c={WOOD} p={[0, 2.78, -0.85]} s={[0.08, 1.9, 0.08]} r={[0, 0, Math.PI / 2]} />
        <C c={MUD_D} p={[sway * 0.45, (2.78 + timbaY + 0.55) / 2, -0.72]} s={[0.018, Math.max(0.12, 2.78 - timbaY - 0.55), 0.018]} r={[0, 0, sway]} />
        <group position={[sway * 0.95, timbaY, -0.68]} rotation={[0, 0, sway * 1.5]} scale={[1.25, 1.25, 1.25]}>
          <C c={WOOD} p={[0, 0.22, 0]} s={[0.3, 0.46, 0.3]} />
          <Tor c={WOOD_D} p={[0, 0.34, 0]} s={0.31} r={[Math.PI / 2, 0, 0]} />
          <Tor c={WOOD_D} p={[0, 0.1, 0]} s={0.31} r={[Math.PI / 2, 0, 0]} />
          <C c={CYAN} p={[0, 0.47, 0]} s={[0.28, 0.05, 0.28]} />
          <Tor c={STONE_D} p={[0, 0.56, 0]} s={0.28} />
        </group>
        {/* air tumpah dari bibir timba */}
        {Array.from({length: 10}, (_, i) => { const u = (lf * 0.045 + i / 10) % 1;
          return <Glow key={i} c={i % 2 ? CYAN : CYAN_L}
            p={[sway * 0.95 + (i % 2 ? 0.34 : -0.34), timbaY + 0.55 - u * (timbaY + 0.35), -0.5]} s={0.04} />; })}
        <Sparkles f={f} p={[0, timbaY + 0.62, -0.4]} n={14} spread={0.95} />
        <Jerigen p={[-1.35, 0, 0.45]} s={0.95} />
        <Ember p={[1.38, 0, 0.42]} s={0.9} water />
      </group>; }
    case 'lurah2': {
      const cx = px([[0, -1.25], [0.45, -0.38], [1, -0.38]], t);
      const slump = cl01((t - 0.72) / 0.2);
      return <group>
        <Sky kind="dry" />
        <Floor id="floor-antre" draw={crackFloor('#dcbc7e', '#b8934e')} />
        <Rumah p={[-2.45, 0.5, -2.25]} s={0.92} wall="#e8dcc0" roof="#a86a42" />
        <Pohon p={[2.25, 0.35, -2.0]} dry f={f} />
        <Pagar p={[0.35, 0, -0.95]} n={10} gap={4} />
        <Sumur p={[1.28, 0, -1.25]} s={0.88} timbaY={0.9 + Math.sin(lf * 0.14) * 0.3} sway={Math.sin(lf * 0.14) * 0.08} />
        <Selempang p={[cx, 0.82 - slump * 0.14 + (t < 0.45 ? bob : 0), -0.13]} />
        <Jerigen p={[cx + 0.4, t < 0.45 ? 0.2 + bob : 0.02, -0.08]} s={0.92} c="#c8432a" />
        <Ember p={[-1.3, 0, 0.6]} s={0.85} c="#9a958a" />
        <Jerigen p={[1.35, 0, 0.55]} s={0.88} />
        <Dust f={f} n={16} />
        <Rumput dry />
      </group>; }
    case 'isi': {
      // Katrol berputar, timba naik, lalu miring menuang aliran cyan ke
      // jerigen Lurah yang terisi (level cyan naik), Lurah angkat penuh.
      const pour = cl01((t - 0.62) / 0.14);
      const lift = cl01((t - 0.84) / 0.14);
      const timbaY = t < 0.62 ? 0.75 + cl01(t / 0.62) * 0.85 : 1.6 - pour * 0.25;
      const timbaX = t < 0.62 ? 0.02 : 0.02 + pour * 0.3;
      return <group>
        <Sky kind="dry" />
        <Floor id="floor-antre" draw={crackFloor('#dcbc7e', '#b8934e')} />
        <Pohon p={[-2.2, 0.35, -1.95]} dry f={f} /><Rumah p={[2.5, 0.5, -2.25]} s={0.9} wall="#e8dcc0" roof="#a86a42" />
        <Pagar p={[0, 0, -1.6]} n={10} gap={5} />
        <Sumur p={[0.02, 0, -0.98]} s={0.9} timbaY={-2} water />
        {/* timba hero terpisah (Sumur timba disembunyikan di bawah) */}
        <C c={MUD_D} p={[timbaX, (2.0 + timbaY + 0.45) / 2, -0.55]} s={[0.016, Math.max(0.12, 2.0 - timbaY - 0.45), 0.016]} r={[0, 0, pour * 0.25]} />
        <Ember p={[timbaX, timbaY, -0.5]} s={0.95} water={pour < 0.9} c={WOOD} r={[0, 0, -pour * 1.05 + Math.sin(lf * 0.18) * 0.05]} />
        {pour > 0.15 && lift < 0.5 && <>
          <B c={CYAN} p={[0.52, 1.05, -0.32]} s={[0.075, 0.85, 0.075]} r={[0, 0, 0.18]} />
          {Array.from({length: 8}, (_, i) => { const u = (lf * 0.05 + i / 8) % 1;
            return <Glow key={i} c={CYAN_L} p={[0.44 + u * 0.16, 1.42 - u * 0.78, -0.26]} s={0.038} />; })}
        </>}
        <Selempang p={[0.48, 0.72 + lift * 0.18, -0.3]} />
        <Jerigen p={[0.62, lift * 0.62, -0.22]} s={1.0} c="#c8432a" fill={pour} />
        <Sparkles f={f} p={[0.35, 1.35, -0.25]} n={10} spread={0.8} />
        <Ember p={[-1.3, 0, 0.58]} s={0.85} water />
        <Jerigen p={[1.38, 0, 0.52]} s={0.88} fill={0.7} />
        <Dust f={f} n={10} />
        <Rumput dry />
      </group>; }
    case 'papan': {
      const ax = px([[0, -1.7], [1, 1.7]], t), bx = px([[0, 1.55], [1, -1.55]], t);
      return <group>
        <Sky kind="dry" />
        <Floor id="floor-antre" draw={crackFloor('#dcbc7e', '#b8934e')} />
        <Pohon p={[-2.25, 0.35, -2.0]} dry f={f} /><Pohon p={[2.3, 0.35, -2.05]} dry s={0.9} f={f + 5} />
        <Pagar p={[0, 0, -1.85]} n={10} gap={5} />
        <Sumur p={[1.18, 0, -1.15]} s={0.82} timbaY={0.95 + Math.sin(lf * 0.15) * 0.22} sway={Math.sin(lf * 0.15) * 0.09} />
        {/* papan hero utuh di tengah */}
        <C c={WOOD_D} p={[-0.42, 0.55, -0.98]} s={[0.05, 1.1, 0.05]} />
        <C c={WOOD_D} p={[0.42, 0.55, -0.98]} s={[0.05, 1.1, 0.05]} />
        <B c={WOOD} p={[0, 1.02, -0.9]} s={[1.42, 1.24, 0.07]} r={[0, 0, -0.015]} />
        <Sign text="GRATIS.|BAWA EMBER|SENDIRI." p={[0, 1.02, -0.84]} w={1.3} h={1.12} bg="#fdf6e0" fg="#543e24" r={[0, 0, -0.015]} />
        {/* tetes air dari timba + genangan cyan kecil */}
        {Array.from({length: 7}, (_, i) => { const u = (lf * 0.04 + i / 7) % 1;
          return <Glow key={i} c={CYAN} p={[1.05 + Math.sin(lf * 0.15) * 0.08, 1.55 - u * 1.35, -0.85]} s={0.04} />; })}
        <C c={CYAN} p={[1.05, 0.03, -0.55]} s={[0.34, 0.035, 0.3]} />
        <Sparkles f={f} p={[1.05, 0.18, -0.45]} n={8} spread={0.7} />
        <Caping p={[ax, 1.2 + bob, -1.22]} />
        <Kerudung p={[bx, 1.16 + bob, -1.78]} c="#f2c230" />
        <Ember p={[ax + 0.36, 0.18 + bob, -1.02]} s={0.8} water />
        <Jerigen p={[bx - 0.36, 0.16 + bob, -1.58]} s={0.8} />
        <Ember p={[-1.25, 0, 0.5]} s={0.9} water />
        <Jerigen p={[1.3, 0, 0.48]} s={0.9} fill={0.8} />
        <Dust f={f} n={9} />
      </group>; }
    case 'akhir': {
      const timbaY = 0.7 + cl01(t / 0.55) * 0.75;
      return <group>
        <DesaSudutSama season={2} f={f} well timbaY={timbaY} sway={Math.sin(lf * 0.16) * 0.09} />
        <Selempang p={[-1.02, 0.82 + bob, -0.78]} />
        <TasSD p={[1.02, 0.62 + bob, -0.14]} />
        <Caping p={[1.32, 1.18 + bob, -1.05]} />
        <Kerudung p={[0.92, 1.14 + bob, -1.12]} />
        {/* papan kecil di samping sumur (callback) */}
        <B c={WOOD} p={[1.28, 0.62, -0.35]} s={[0.72, 0.62, 0.06]} r={[0, -0.15, -0.02]} />
        <Sign text="GRATIS." p={[1.28, 0.62, -0.3]} w={0.64} h={0.5} bg="#fdf6e0" fg="#543e24" r={[0, -0.15, -0.02]} />
        <Ember p={[-1.15, 0, 0.55]} s={0.8} water />
        <Jerigen p={[0.95, 0, 0.52]} s={0.88} fill={0.9} />
        <Sparkles f={f} p={[0.42, timbaY + 0.55, -0.45]} n={10} spread={0.8} />
      </group>; }
    default:
      return <group><DesaSudutSama season={0} f={f} /></group>;
  }
};
export const SetAfter: React.FC<P> = () => null;
