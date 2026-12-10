// Set: one shared stage redressed per shot into 17 visual backgrounds on a
// rainy salt-farm mystery. Dominant palette SALT WHITE + RAIN GREY + SLATE BLUE;
// accents brown mud (neighbours' failed pans) + warm yellow night lamps.
// Dense layered sets, hero sign in the centre zone (margin >=8% when first shown,
// max 2 readable signs/shot), foreground props filling the bottom (white pans get
// plot lines + mounds + sacks so no empty white band), secondary motion every
// shot (rain streaks, drips, steam, flowing brine, sparkles, chicken, boat bob).
// Kit primitives + canvas only.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '27_petani_garam/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
const SALT = '#f7f5ee', SALT_D = '#ddd8c8', GREY = '#8a97a5', GREY_D = '#5a6a7a', SLATE = '#3d5a73', SLATE_D = '#2a4258';
const MUD = '#8a6a48', MUD_D = '#6a4e30', CREAM = '#fdf6e0', WOOD = '#8a6a44', WOOD_D = '#5f4626';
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
/** x position along a stage pathAt path, keys as [tFraction, x] — props track the character exactly */
const px = (keys: [number, number][], t: number) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) {
    const [a, x0] = keys[i - 1], [b, x1] = keys[i], u = (t - a) / (b - a);
    const ux = i === keys.length - 1 ? 1 - (1 - u) * (1 - u) : i === 1 && keys.length > 2 ? u * u : u;
    return x0 + (x1 - x0) * ux; }
  return keys[keys.length - 1][1];
};
const cl01 = (x: number) => Math.min(1, Math.max(0, x));

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = SLATE, fg = '#ffffff', r}) => {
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
const skyRain = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#6a7d8f'); gr.addColorStop(0.6, '#9fb0bf'); gr.addColorStop(1, '#c8d2da');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(70,85,100,.55)';
  for (let i = 0; i < 8; i++) { const x = R(i + 3) * w, y = h * (0.06 + R(i + 21) * 0.3), s = 60 + R(i + 7) * 90;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.3, 0, 0, 7); g.fill(); } }
  g.strokeStyle = 'rgba(230,240,250,.5)'; g.lineWidth = 3;
  for (let i = 0; i < 90; i++) { const x = R(i + 40) * w, y = R(i + 80) * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 9, y + 42); g.stroke(); }
};
const skyDry = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a7ab8'); gr.addColorStop(0.55, '#7ac2e8'); gr.addColorStop(1, '#e8f4f8');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff3c8'; g.beginPath(); g.arc(w * 0.78, h * 0.24, h * 0.13, 0, 7); g.fill();
  g.fillStyle = '#ffd98a'; g.beginPath(); g.arc(w * 0.78, h * 0.24, h * 0.1, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,.95)';
  for (let i = 0; i < 5; i++) { const x = R(i + 3) * w, y = h * (0.08 + R(i + 21) * 0.3), s = 36 + R(i + 7) * 54;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y, s, s * 0.32, 0, 0, 7); g.fill(); } }
};
const skyNight = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#16283e'); gr.addColorStop(0.6, '#2a4258'); gr.addColorStop(1, '#3d5a73');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fdf6e0'; g.beginPath(); g.arc(w * 0.8, h * 0.2, h * 0.09, 0, 7); g.fill();
  g.fillStyle = '#2a4258'; g.beginPath(); g.arc(w * 0.835, h * 0.17, h * 0.075, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,.9)';
  for (let i = 0; i < 70; i++) g.fillRect(R(i + 5) * w, R(i + 9) * h * 0.7, 4, 4);
};
const wallPaint = (base: string, stripe: string, low: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 86) { g.fillStyle = stripe; g.globalAlpha = 0.28; g.fillRect(x, 0, 34, h * 0.74); g.globalAlpha = 1; }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(50,60,70,${0.04 + R(i) * 0.08})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h * 0.7, 24 + R(i + 9) * 80, 10 + R(i + 3) * 30, 0, 0, 7); g.fill(); }
  g.fillStyle = low; g.fillRect(0, h * 0.74, w, h * 0.26);
  g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 4;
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
/** salt pan floor: white plots with bund lines, rake grooves, puddles — never a blank white band */
const saltFloor = (base: string, line: string, puddle: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(120,130,140,${0.05 + R(i) * 0.16})`; g.fillRect(R(i + 3) * w, R(i + 7) * h, 5, 5); }
  g.strokeStyle = line; g.lineWidth = 14;
  for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(0, i * h / 4); g.lineTo(w, i * h / 4); g.stroke(); }
  for (let i = 0; i <= 5; i++) { g.beginPath(); g.moveTo(i * w / 5, 0); g.lineTo(i * w / 5, h); g.stroke(); }
  g.strokeStyle = 'rgba(140,150,160,.55)'; g.lineWidth = 4;
  for (let i = 0; i < 26; i++) { const y = R(i + 11) * h; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y - 18, w * 0.7, y + 18, w, y); g.stroke(); }
  g.fillStyle = puddle;
  for (let i = 0; i < 16; i++) { g.globalAlpha = 0.35 + R(i) * 0.3; g.beginPath(); g.ellipse(R(i + 21) * w, R(i + 31) * h, 30 + R(i) * 80, 8 + R(i + 2) * 16, 0, 0, 7); g.fill(); }
  g.globalAlpha = 1;
};
const mudFloor = (g: G, w: number, h: number) => {
  g.fillStyle = MUD; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 320; i++) { g.fillStyle = i % 3 ? MUD_D : '#a8845a'; g.globalAlpha = 0.15 + R(i) * 0.3;
    g.beginPath(); g.ellipse(R(i + 3) * w, R(i + 7) * h, 10 + R(i) * 50, 6 + R(i + 2) * 18, R(i) * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1; g.fillStyle = 'rgba(90,120,150,.5)';
  for (let i = 0; i < 14; i++) { g.beginPath(); g.ellipse(R(i + 41) * w, R(i + 51) * h, 26 + R(i) * 70, 7 + R(i) * 14, 0, 0, 7); g.fill(); }
};
const planks = (c1: string, c2: string) => (g: G, w: number, h: number) => {
  const rows = 7, th = h / rows;
  for (let y = 0; y < rows; y++) { g.fillStyle = y % 2 ? c1 : c2; g.fillRect(0, y * th, w, th);
    g.strokeStyle = 'rgba(50,38,22,.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke();
    for (let i = 0; i < 9; i++) { g.strokeStyle = 'rgba(70,52,30,.35)'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(0, y * th + R(y * 9 + i) * th); g.bezierCurveTo(w * 0.3, y * th + R(i + 3) * th, w * 0.7, y * th + R(i + 5) * th, w, y * th + R(i + 7) * th); g.stroke(); } }
};
const crystalTex = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5a6a7a'); gr.addColorStop(1, '#2a4258');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const cx = w / 2, cy = h * 0.52;
  const facet = (pts: [number, number][], col: string) => { g.fillStyle = col; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach((p) => g.lineTo(p[0], p[1])); g.closePath(); g.fill();
    g.strokeStyle = '#3d5a73'; g.lineWidth = 6; g.stroke(); };
  facet([[cx, cy - h * 0.42], [cx + w * 0.3, cy - h * 0.05], [cx, cy + h * 0.08]], '#ffffff');
  facet([[cx, cy - h * 0.42], [cx - w * 0.3, cy - h * 0.05], [cx, cy + h * 0.08]], '#dfe9f2');
  facet([[cx - w * 0.3, cy - h * 0.05], [cx, cy + h * 0.08], [cx - w * 0.16, cy + h * 0.36]], '#b9cddd');
  facet([[cx + w * 0.3, cy - h * 0.05], [cx, cy + h * 0.08], [cx + w * 0.16, cy + h * 0.36]], '#eef4fa');
  facet([[cx, cy + h * 0.08], [cx - w * 0.16, cy + h * 0.36], [cx + w * 0.16, cy + h * 0.36]], '#cddfec');
  facet([[cx - w * 0.42, cy + h * 0.18], [cx - w * 0.3, cy - h * 0.05], [cx - w * 0.16, cy + h * 0.36]], '#a9c2d8');
  facet([[cx + w * 0.42, cy + h * 0.18], [cx + w * 0.3, cy - h * 0.05], [cx + w * 0.16, cy + h * 0.36]], '#d4e4f0');
  g.fillStyle = '#ffffff';
  for (let i = 0; i < 26; i++) { const x = cx + (R(i + 3) - 0.5) * w * 0.7, y = cy + (R(i + 7) - 0.5) * h * 0.7, s = 5 + R(i) * 12;
    g.beginPath(); g.moveTo(x, y - s); g.lineTo(x + s * 0.35, y); g.lineTo(x, y + s); g.lineTo(x - s * 0.35, y); g.fill(); }
  g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.font = `bold ${h * 0.062}px Georgia,serif`;
  g.fillText('SEPUTIH SALJU', cx, h * 0.94, w * 0.8);
};
const fotoAyahTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#5f4626'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#e8dcc0'; g.fillRect(w * 0.06, h * 0.05, w * 0.88, h * 0.9);
  const x0 = w * 0.12, y0 = h * 0.1, pw = w * 0.76, ph = h * 0.62;
  const gr = g.createLinearGradient(0, y0, 0, y0 + ph); gr.addColorStop(0, '#9fb0bf'); gr.addColorStop(0.55, '#d8dee2'); gr.addColorStop(1, '#f7f5ee');
  g.fillStyle = gr; g.fillRect(x0, y0, pw, ph);
  g.strokeStyle = '#8a97a5'; g.lineWidth = 6;
  for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(x0, y0 + ph * i / 4); g.lineTo(x0 + pw, y0 + ph * i / 4); g.stroke(); }
  // father figure with wide caping beside the stone well
  const fx = x0 + pw * 0.38, fy = y0 + ph * 0.78;
  g.fillStyle = '#fdf9f6'; g.beginPath(); g.arc(fx, fy - ph * 0.36, pw * 0.13, 0, 7); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 5; g.stroke();
  g.fillStyle = '#d8b878'; g.beginPath(); g.ellipse(fx, fy - ph * 0.5, pw * 0.26, ph * 0.07, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#241726'; g.beginPath(); g.arc(fx - pw * 0.045, fy - ph * 0.37, 5, 0, 7); g.arc(fx + pw * 0.045, fy - ph * 0.37, 5, 0, 7); g.fill();
  g.fillRect(fx - pw * 0.055, fy - ph * 0.315, pw * 0.11, ph * 0.025);
  g.fillStyle = '#3d5a73'; g.beginPath(); g.ellipse(fx, fy - ph * 0.12, pw * 0.15, ph * 0.24, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#7a7d82'; g.fillRect(x0 + pw * 0.62, fy - ph * 0.34, pw * 0.28, ph * 0.34);
  g.strokeStyle = '#4a4d52'; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(x0 + pw * 0.62, fy - ph * 0.34 + i * ph * 0.09); g.lineTo(x0 + pw * 0.9, fy - ph * 0.34 + i * ph * 0.09); g.stroke(); }
  g.fillStyle = '#5f4626'; g.fillRect(x0 + pw * 0.6, fy - ph * 0.42, pw * 0.32, ph * 0.09);
  g.strokeStyle = '#8a7a5a'; g.lineWidth = 6; g.strokeRect(x0, y0, pw, ph);
  g.fillStyle = '#3d5a73'; g.textAlign = 'center'; g.font = `bold italic ${h * 0.07}px Georgia,serif`;
  g.fillText('WARISAN AYAH', w / 2, h * 0.86, w * 0.8);
};
const aerialTex = (g: G, w: number, h: number) => {
  g.fillStyle = MUD_D; g.fillRect(0, 0, w, h);
  const cols = 5, rows = 4, tw = w / cols, th = h / rows;
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const white = (x === 2 && y === 1) || (x === 2 && y === 2);
    g.fillStyle = white ? '#f7f5ee' : ['#8a6a48', '#7a5c3c', '#97744a', '#6a4e30'][(x + y * 2) % 4];
    g.fillRect(x * tw + 7, y * th + 7, tw - 14, th - 14);
    g.fillStyle = white ? 'rgba(120,140,160,.35)' : 'rgba(90,120,150,.4)';
    for (let i = 0; i < 5; i++) g.fillRect(x * tw + 14 + R(x * 9 + y * 4 + i) * (tw - 60), y * th + 14 + R(i + x) * (th - 30), 34, 6);
  }
  // no painted labels here: PUTIH/COKELAT are 3D signs kept inside the frame
};
// ---------- shared props ----------
const Rain: React.FC<{f: number; n?: number}> = ({f, n = 26}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.045 + R(i + 3)) % 1;
    return <B key={i} c="#cfe0ee" p={[-2.3 + R(i + 7) * 4.6 - u * 0.35, 3.1 - u * 3.0, -1.3 + (i % 4) * 0.45]} s={[0.008, 0.22, 0.008]} r={[0, 0, 0.16]} />; })}
</group>);
const Sparkles: React.FC<{f: number; p: V; n?: number; spread?: number}> = ({f, p, n = 10, spread = 1.6}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => { const tw = 0.5 + 0.5 * Math.sin(f * 0.22 + i * 1.7);
    return <Glow key={i} c="#ffffff" p={[(R(i + 3) - 0.5) * spread, R(i + 7) * 0.5, (R(i + 11) - 0.5) * 0.7]} s={0.011 + tw * 0.02} />; })}
</group>);
const Steam: React.FC<{p: V; f: number; big?: number}> = ({p, f, big = 1}) => (<group position={p}>
  {Array.from({length: 5}, (_, i) => { const u = ((f * 0.014 + i / 5) % 1);
    return <Glow key={i} c="#ffffff" p={[Math.sin(f * 0.07 + i * 2.1) * 0.08 * big, u * 0.55 * big, 0.03]} s={(0.03 + u * 0.07) * big} />; })}
</group>);
/** wide woven caping (farmer's conical hat) worn over the head, slate band — not a sanggul */
const Caping: React.FC<{p: V; side?: boolean}> = ({p, side}) => (<group position={p} rotation={[0, 0, side ? -0.08 : 0.03]}>
  <Cone c="#d8b878" p={[0, 0.3, 0]} s={[0.46, 0.28, 0.46]} />
  <C c="#c8a45e" p={[0, 0.17, 0]} s={[0.45, 0.03, 0.45]} />
  <Tor c={SLATE} p={[0, 0.23, 0]} s={0.27} r={[Math.PI / 2, 0, 0]} />
  <Glow c="#e8d098" p={[0, 0.45, 0]} s={0.04} />
</group>);
/** rolled trouser cuffs at the ankles */
const Cuffs: React.FC<{p: V}> = ({p}) => (<group position={p}>
  <C c="#2a5a7c" p={[-0.05, 0.2, 0.0]} s={[0.038, 0.045, 0.038]} />
  <C c="#2a5a7c" p={[0.05, 0.2, 0.0]} s={[0.038, 0.045, 0.038]} />
</group>);
/** the white salt sack — the story object */
const Sack: React.FC<{p: V; r?: V; s?: number}> = ({p, r = [0, 0, 0.05], s = 1}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <S c={SALT} p={[0, 0, 0]} s={[0.29, 0.35, 0.26]} />
  <C c={SALT_D} p={[0, 0.4, 0]} s={[0.16, 0.16, 0.15]} />
  <Tor c={SLATE} p={[0, 0.33, 0]} s={0.17} r={[Math.PI / 2, 0, 0]} />
  <Sign text="GARAM" p={[0, -0.02, 0.27]} w={0.38} h={0.18} bg={CREAM} fg={SLATE_D} />
  <S c="#ffffff" p={[0, 0.5, 0]} s={[0.13, 0.07, 0.12]} />
</group>);
/** big wooden salt rake (garu) */
const Rake: React.FC<{p: V; r?: V; s?: number}> = ({p, r = [0, 0, -0.5], s = 1}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <C c={WOOD} p={[0, 0.45, 0]} s={[0.035, 1.25, 0.035]} />
  <B c={WOOD_D} p={[0, -0.2, 0]} s={[0.85, 0.09, 0.07]} />
  {Array.from({length: 7}, (_, i) => <B key={i} c={WOOD_D} p={[-0.36 + i * 0.12, -0.33, 0]} s={[0.045, 0.2, 0.045]} />)}
</group>);
const SaltMound: React.FC<{p: V; s?: number}> = ({p, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <Cone c={SALT} p={[0, 0.22, 0]} s={[0.55, 0.46, 0.5]} />
  <Cone c="#ffffff" p={[0.18, 0.13, 0.12]} s={[0.3, 0.28, 0.28]} />
</group>);
const Bucket: React.FC<{p: V; r?: V; s?: number}> = ({p, r, s = 1}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <C c={SLATE} p={[0, 0.18, 0]} s={[0.2, 0.36, 0.2]} />
  <C c="#7ac2e8" p={[0, 0.37, 0]} s={[0.18, 0.03, 0.18]} />
  <Tor c={GREY_D} p={[0, 0.42, 0]} s={0.19} r={[0, 0, 0]} />
</group>);
const Chicken: React.FC<{p: V; f: number}> = ({p, f}) => (<group position={[p[0], p[1] + Math.abs(Math.sin(f * 0.34)) * 0.07, p[2]]}>
  <S c="#ffffff" p={[0, 0.18, 0]} s={[0.16, 0.14, 0.13]} />
  <S c="#ffffff" p={[0.15, 0.3, 0]} s={[0.09, 0.09, 0.08]} />
  <Cone c="#e8a02a" p={[0.26, 0.29, 0]} s={[0.05, 0.1, 0.05]} r={[0, 0, -Math.PI / 2]} />
  <Glow c="#c8432a" p={[0.14, 0.4, 0]} s={0.045} />
  <B c="#e8dcc0" p={[-0.16, 0.28, 0]} s={[0.14, 0.2, 0.04]} r={[0, 0, 0.7]} />
</group>);
const LampHang: React.FC<{p: V; f: number; c?: string}> = ({p, f, c = SLATE}) => (<group position={p}>
  <C c="#24382e" p={[0, 0.42, 0]} s={[0.025, 0.85, 0.025]} />
  <Cone c={c} p={[0, 0, 0]} s={[0.36, 0.28, 0.36]} />
  <Glow c="#ffd98a" p={[0, -0.14, 0.03]} s={0.13 + 0.012 * Math.sin(f * 0.2)} />
</group>);
const FgSacks: React.FC = () => (<group>
  <Sack p={[-1.02, 0.2, 0.42]} s={0.6} />
  <SaltMound p={[1.05, 0, 0.45]} s={0.68} />
  <Bucket p={[0.72, 0, 0.5]} s={0.55} />
</group>);
// ---------- place shells (each: own palette / architecture / floor fingerprint) ----------
const Sky: React.FC<{kind: 'rain' | 'dry' | 'night'}> = ({kind}) => (<group>
  <Tex id={`sky-${kind}`} p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={kind === 'rain' ? skyRain : kind === 'dry' ? skyDry : skyNight} basic />
</group>);
const Floor: React.FC<{id: string; draw: (g: G, w: number, h: number) => void}> = ({id, draw}) =>
  <Tex id={id} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={draw} />;
/** backdrop salt pans: stepped white/brown plot bands */
const PanBands: React.FC<{brown?: boolean}> = ({brown}) => (<group>
  {[0, 1, 2].map((i) => <B key={i} c={brown ? ['#8a6a48', '#7a5c3c', '#97744a'][i] : [SALT_D, SALT, '#e6e1d2'][i]}
    p={[0, 0.22 + i * 0.34, -2.55 + i * 0.3]} s={[8.8, 0.34, 0.5]} />)}
  {[-2.6, -0.9, 0.9, 2.6].map((x, i) => <B key={i} c={MUD_D} p={[x, 0.75, -2.2]} s={[0.14, 1.5, 0.14]} />)}
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t, lf} = shotAt(f);
  const bob = Math.abs(Math.sin(lf * 0.32)) * 0.05;
  switch (name) {
    case 'tambakhujan': {
      const cx = px([[0, -0.7], [0.5, -0.7], [1, 0.6]], t);
      const lift = t < 0.5 ? 0.5 - 0.5 * Math.cos(lf * 0.116) : 1;
      return <group>
        <Sky kind="rain" /><PanBands brown />
        <Floor id="floor-garam-hujan" draw={saltFloor('#efece2', '#8a97a5', '#7a9ab8')} />
        <SaltMound p={[-1.75, 0, -0.95]} s={1.25} /><SaltMound p={[1.85, 0, -1.05]} s={1.05} />
        <SaltMound p={[1.25, 0, 0.35]} s={0.8} />
        <Rake p={[-1.25, 0.55, -0.35]} r={[0, 0, 0.55]} s={0.95} />
        <Sack p={[cx + 0.38, 0.3 + lift * 0.58 + (t >= 0.5 ? bob : 0), -0.2]} s={0.78} r={[0, 0, -0.12 - lift * 0.1]} />
        <Caping p={[cx, 1.16 + (t >= 0.5 ? bob : 0), -0.28]} side={t < 0.5} />
        
        <Rain f={f} n={30} /><Sparkles f={f} p={[0, 0.25, 0.2]} n={8} />
        <FgSacks />
      </group>; }
    case 'kristal':
      return <group>
        <Tex id="wall-kristal" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#7a8a9a', SLATE, '#3d5a73')} />
        <Floor id="floor-garam-hujan" draw={saltFloor('#efece2', '#8a97a5', '#7a9ab8')} />
        <B c={WOOD_D} p={[0, 0.34, -0.75]} s={[3.0, 0.14, 0.85]} />
        <Tex id="kristal-besar" p={[0, 1.08, -0.6]} s={[1.15, 1.42]} r={[0, 0, -0.02]} draw={crystalTex} basic />
        <SaltMound p={[-1.35, 0.4, -0.5]} s={0.85} /><SaltMound p={[1.4, 0.4, -0.55]} s={0.75} />
        <Rain f={f} n={14} /><Sparkles f={f} p={[0, 1.05, -0.25]} n={14} spread={1.3} />
        <FgSacks />
      </group>;
    case 'aerial':
      return <group>
        <Sky kind="rain" />
        <Tex id="aerial-petak" p={[0, 1.55, -2.6]} s={[7.6, 3.1]} r={[-0.32, 0, 0]} draw={aerialTex} basic />
        <Floor id="floor-aerial" draw={saltFloor('#e6e1d2', '#6a4e30', '#7a9ab8')} />
        {/* white plot strip he stands on, brown plots either side */}
        <B c={SALT} p={[-0.2, 0.045, -0.45]} s={[2.2, 0.09, 1.7]} />
        <B c={MUD} p={[-2.15, 0.04, -0.45]} s={[1.7, 0.08, 1.7]} />
        <B c="#7a5c3c" p={[1.85, 0.04, -0.45]} s={[1.9, 0.08, 1.7]} />
        <Sign text="PUTIH" p={[-0.5, 1.62, -1.95]} w={0.62} h={0.34} bg={CREAM} fg={SLATE_D} />
        <Sign text="COKELAT" p={[0.52, 1.62, -1.95]} w={0.78} h={0.34} bg={MUD_D} />
        <SaltMound p={[-0.95, 0.08, -0.85]} s={0.55 + t * 0.45} />
        {(() => { const cx = px([[0, -0.8], [0.5, 0.15], [1, -0.8]], t), sw = Math.sin(lf * 0.2);
          return <><Rake p={[cx + 0.42 + sw * 0.16, 0.52, -0.32]} r={[0, 0, -0.55 + sw * 0.24]} s={0.9} />
            <Caping p={[cx, 1.13, -0.48]} side /></>; })()}
        <Rain f={f} n={22} />
      </group>;
    case 'garuk': {
      const sw = Math.sin(lf * 0.2);
      const cx = px([[0, -0.75], [1, 0.25]], t);
      return <group>
        <Sky kind="rain" /><PanBands />
        <Floor id="floor-garam-pagi" draw={saltFloor('#f4f1e8', '#9aa5b2', '#8ab0cc')} />
        <SaltMound p={[1.45, 0, -0.75]} s={0.85 + t * 0.75} /><SaltMound p={[-1.85, 0, -1.0]} s={1.0} />
        <SaltMound p={[0.95, 0, 0.45]} s={0.75} />
        {/* rake grooves pile: white ridges in front */}
        {[0, 1, 2].map((i) => <B key={i} c="#ffffff" p={[0.45 + i * 0.12, 0.07 + i * 0.015, 0.28 - i * 0.3]} s={[1.5, 0.13, 0.2]} r={[0, 0.12, 0]} />)}
        <Rake p={[cx + 0.45 + sw * 0.2, 0.58, -0.08]} r={[0, 0, -0.52 + sw * 0.26]} s={0.95} />
        {Array.from({length: 8}, (_, i) => { const u = (lf * 0.03 + i / 8) % 1;
          return <Glow key={i} c="#ffffff" p={[cx + 0.55 + u * 0.75, 0.14 + Math.sin(u * Math.PI) * 0.42, 0.02 + (i % 3) * 0.09]} s={0.03} />; })}
        <Sack p={[-1.15, 0.3, 0.22]} s={0.85} />
        <Caping p={[cx, 1.14, -0.23]} side />
        <Cuffs p={[cx, 0, -0.23]} />
        <Rain f={f} n={16} /><Sparkles f={f} p={[0.5, 0.2, 0.1]} n={9} />
        <FgSacks />
      </group>; }
    case 'gudang': {
      const cx = px([[0, -1.2], [0.45, -0.25], [1, -0.25]], t);
      return <group>
        <Tex id="wall-gudang" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#d8cfb8', WOOD, '#7a6a4e')} />
        <Floor id="floor-gudang" draw={planks('#a8845a', '#97744a')} />
        <Sign text="GUDANG GARAM" p={[0, 2.22, -1.82]} w={1.05} h={0.44} bg={WOOD_D} />
        {/* stacked salt sacks both sides */}
        {[-1.6, 1.65].map((x, si) => <group key={si} position={[x, 0, -1.15]}>
          {[0, 1, 2].map((row) => [0, 1].map((col) =>
            <Sack key={`${row}-${col}`} p={[-0.36 + col * 0.72, 0.34 + row * 0.62, (row % 2) * 0.08]} s={0.92} r={[0, (col ? -0.14 : 0.12), 0.04]} />))}
        </group>)}
        {/* big scale he heaves the sack onto */}
        <group position={[0.72, 0, -0.55]}>
          <B c={SLATE_D} p={[0, 0.1, 0]} s={[1.05, 0.2, 0.8]} />
          <C c={GREY_D} p={[0.42, 0.85, -0.2]} s={[0.045, 1.5, 0.045]} />
          <C c={CREAM} p={[0.42, 1.72, -0.14]} s={[0.3, 0.06, 0.3]} r={[Math.PI / 2, 0, 0]} />
          <B c="#c8432a" p={[0.42, 1.78, -0.1]} s={[0.035, 0.26, 0.02]} r={[0, 0, -0.7 + cl01((t - 0.45) / 0.37) * 1.15 + Math.sin(f * 0.3) * 0.22 * cl01((t - 0.45) / 0.37)]} />
        </group>
        {(() => { const u = cl01((t - 0.45) / 0.37);
          const sx2 = (cx + 0.28) * (1 - u) + 0.6 * u, sy = 0.88 * (1 - u) + 0.58 * u + Math.sin(u * Math.PI) * 0.38;
          return <Sack p={[sx2, t < 0.45 ? 0.88 + bob : sy, -0.18]} s={0.76} r={[0, 0, -0.1 - u * 0.15]} />; })()}
        <Caping p={[cx, 1.16 + (t < 0.45 ? bob : 0), -0.2]} side />
        
        <LampHang p={[-1.2, 3.15, -0.7]} f={f} /><LampHang p={[1.3, 3.15, -0.7]} f={f + 9} c={WOOD_D} />
        <FgSacks />
      </group>; }
    case 'pasar': {
      // Berebut fisik: karung berpindah tangan — pikul masuk, angkat tinggi,
      // serah ke pedagang, pemenang angkat+cheer; karung kedua direbut
      // shopper dari lapak; petani angkat karung berikutnya dari tumpukan.
      const mx = px([[0, -1.05], [0.24, -0.5], [1, -0.5]], t);
      const wx = px([[0, 0.95], [0.3, 0.38], [0.58, 0.38], [0.8, 0.78], [1, 0.78]], t);
      const u1 = cl01((t - 0.46) / 0.16);            // serah: petani -> pedagang
      const lift1 = t < 0.24 ? 0.88 + bob : t < 0.46 ? 0.62 + (0.5 - 0.5 * Math.cos(lf * 0.116)) * 0.62
        : 0.95 + (0.5 - 0.5 * Math.cos(lf * 0.116 + 1.2)) * 0.45;
      const sack1x = (mx + 0.36) * (1 - u1) + (wx - 0.3) * u1;
      const u2 = cl01((t - 0.66) / 0.2);             // petani angkat karung berikutnya
      const u3 = cl01((t - 0.75) / 0.18);            // shopper rebut karung lapak
      return <group>
        <Sky kind="rain" />
        <Tex id="wall-pasar" p={[0, 1.6, -2.3]} s={[8.4, 3.2]} draw={wallPaint('#e2d8c2', '#b89a6a', '#8a6a48')} />
        <Floor id="floor-pasar" draw={mudFloor} />
        <Sign text="PASAR" p={[0, 2.38, -1.85]} w={0.95} h={0.42} bg={SLATE} />
        {[-1.6, 0.1, 1.75].map((x, i) => <group key={i} position={[x, 0, -1.4]}>
          <B c={WOOD_D} p={[0, 0.5, 0]} s={[1.45, 0.1, 0.8]} />
          {[[-0.62, -0.3], [0.62, -0.3], [-0.62, 0.3], [0.62, 0.3]].map(([lx, lz], k) => <B key={k} c="#4a3618" p={[lx, 0.25, lz]} s={[0.07, 0.5, 0.07]} />)}
          <C c={WOOD_D} p={[0, 1.12, 0]} s={[0.035, 1.25, 0.035]} />
          <Cone c={[SLATE, '#b8573a', GREY][i]} p={[0, 1.82, 0]} s={[1.0, 0.4, 1.0]} />
          {Array.from({length: 6}, (_, k) => <S key={k} c={k % 2 ? SALT : '#d8c8a8'}
            p={[-0.52 + (k % 3) * 0.48, 0.68, -0.18 + Math.floor(k / 3) * 0.36]} s={[0.19, 0.14, 0.18]} />)}
        </group>)}
        {/* foreground lapak meja + tumpukan garam/karung: band bawah terisi */}
        <group position={[0, 0, 0.78]}>
          <B c={WOOD} p={[0, 0.34, 0]} s={[2.5, 0.09, 0.55]} />
          {[[-1.1, -0.18], [1.1, -0.18], [-1.1, 0.18], [1.1, 0.18]].map(([lx, lz], k) => <B key={k} c={WOOD_D} p={[lx, 0.19, lz]} s={[0.08, 0.38, 0.08]} />)}
          <SaltMound p={[-0.85, 0.38, 0]} s={0.5} /><SaltMound p={[0.2, 0.38, 0.05]} s={0.42} />
          <Bucket p={[0.88, 0.38, 0]} s={0.55} />
          <Sack p={[0.62, 0.54, -0.08]} s={0.45} />
        </group>
        <Sack p={[sack1x, lift1, -0.12]} s={0.8} r={[0, 0, -0.1]} />
        <Sack p={[-0.88, 0.26 + u2 * (0.5 + Math.sin(lf * 0.116) * 0.16), -0.02]} s={0.62} r={[0, 0, 0.08]} />
        <SaltMound p={[-1.0, 0, 0.95]} s={0.9} /><SaltMound p={[1.02, 0, 0.98]} s={0.85} />
        <Sack p={[0.95, 0.68 + u3 * 0.5, -0.72]} s={0.66} r={[0, 0, -0.14]} />
        {Array.from({length: 7}, (_, i) => { const u = (lf * 0.035 + i / 7) % 1;
          return <Glow key={i} c="#ffffff" p={[sack1x - 0.25 + u * 0.5, lift1 + 0.42 - u * u * 0.5, 0.05]} s={0.026} />; })}
        <Caping p={[mx, 1.16 + (t < 0.24 ? bob : 0), -0.23]} side />
        <Rain f={f} n={24} />
      </group>; }
    case 'warung': {
      // Menuang + mengaduk + bisik: teko di tangan tetangga miring menuang
      // ke gelas di meja depan (aliran kopi terlihat), uap besar, meja
      // foreground mengisi band bawah; penjaga mengaduk panci di belakang.
      const ax = px([[0, -0.6], [0.55, -0.4], [1, -0.4]], t);
      const pour = t < 0.32 ? Math.sin(cl01(t / 0.32) * Math.PI) : 0;
      const stir = t >= 0.32 && t < 0.58 ? Math.sin(lf * 0.42) * 0.09 : 0;
      return <group>
        <Sky kind="rain" /><PanBands brown />
        <Floor id="floor-warung" draw={mudFloor} />
        <Tex id="wall-warung" p={[0, 2.05, -2.05]} s={[7.6, 4.1]} draw={wallPaint('#cdbfa4', WOOD, '#7a6a4e')} />
        {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? CREAM : SLATE} p={[-1.9 + i * 0.475, 2.85, -1.5]} s={[0.475, 0.05, 0.95]} r={[0.42, 0, 0]} />)}
        <Sign text="WARUNG KOPI" p={[0.05, 2.28, -1.9]} w={1.12} h={0.42} bg={WOOD_D} />
        {/* rak botol + panci penjaga warung */}
        <group position={[1.3, 0, -1.1]}>
          <B c={WOOD_D} p={[0, 0.45, 0]} s={[1.25, 0.9, 0.6]} />
          {[-0.42, -0.14, 0.14, 0.42].map((x, i) => <group key={i} position={[x, 1.1, 0.12]}>
            <C c={[SLATE, '#b8573a', GREY, '#d8b878'][i]} p={[0, 0, 0]} s={[0.11, 0.34, 0.11]} />
            <C c={WOOD_D} p={[0, 0.2, 0]} s={[0.12, 0.06, 0.12]} />
          </group>)}
          <C c={GREY_D} p={[-0.25, 1.02, 0.32]} s={[0.26, 0.3, 0.26]} />
          <Steam p={[-0.25, 1.22, 0.36]} f={f + 3} big={0.6} />
        </group>
        {/* meja depan besar: gelas, teko, karung, ember — band bawah penuh */}
        <group position={[0, 0, 0.72]}>
          <B c={WOOD} p={[0, 0.46, 0]} s={[2.6, 0.09, 0.6]} />
          {[[-1.15, -0.2], [1.15, -0.2], [-1.15, 0.2], [1.15, 0.2]].map(([lx, lz], k) => <B key={k} c={WOOD_D} p={[lx, 0.25, lz]} s={[0.08, 0.5, 0.08]} />)}
          <B c={WOOD_D} p={[0, 0.16, 0.24]} s={[2.4, 0.3, 0.05]} />
          <C c={CREAM} p={[-0.05, 0.57, 0.05]} s={[0.13, 0.14, 0.13]} />
          <Steam p={[-0.05, 0.7, 0.08]} f={f} big={0.55} />
          <C c={CREAM} p={[0.62, 0.57, 0.1]} s={[0.12, 0.13, 0.12]} />
          <Steam p={[0.62, 0.69, 0.12]} f={f + 6} big={0.5} />
          <Sack p={[-0.95, 0.66, -0.02]} s={0.52} />
          <Bucket p={[1.02, 0.5, 0.02]} s={0.58} />
          {/* sendok aduk berputar di gelas */}
          <B c={GREY_D} p={[-0.05 + stir, 0.76, 0.08]} s={[0.025, 0.3, 0.025]} r={[0, 0, stir * 3.2]} />
        </group>
        {/* teko di tangan: miring menuang, aliran kopi ke gelas */}
        <group position={[ax + 0.42, t < 0.4 ? 0.98 + pour * 0.1 : 0.72, 0.42]} rotation={[0, 0, -pour * 0.85]}>
          <S c={SLATE} p={[0, 0, 0]} s={[0.17, 0.15, 0.15]} />
          <Cone c={SLATE_D} p={[0.2, 0.05, 0]} s={[0.06, 0.22, 0.06]} r={[0, 0, -1.9]} />
          <Tor c={GREY_D} p={[-0.16, 0.06, 0]} s={0.1} />
          <C c={WOOD_D} p={[0, 0.16, 0]} s={[0.07, 0.06, 0.07]} />
        </group>
        {pour > 0.25 && <B c="#4a2e18" p={[ax + 0.62, 0.82, 0.46]} s={[0.03, 0.34, 0.03]} r={[0, 0, 0.22]} />}
        <Rain f={f} n={16} />
      </group>; }
    case 'dermaga': case 'perahu': {
      const behind = name === 'perahu';
      return <group>
        <Sky kind="night" />
        <Floor id="floor-dermaga" draw={(g, w, h) => { g.fillStyle = '#1e3448'; g.fillRect(0, 0, w, h);
          g.fillStyle = 'rgba(190,220,245,.55)';
          for (let i = 0; i < 44; i++) g.fillRect(R(i + 2) * w, R(i + 6) * h, 30 + R(i) * 80, 6); }} />
        {/* dock planks */}
        <B c={WOOD_D} p={[0, 0.07, -0.5]} s={[6.6, 0.14, 1.9]} />
        {Array.from({length: 11}, (_, i) => <B key={i} c={i % 2 ? WOOD : '#7a5c38'} p={[-2.9 + i * 0.58, 0.15, -0.5]} s={[0.5, 0.03, 1.85]} />)}
        {Array.from({length: 7}, (_, i) => <C key={i} c={WOOD_D} p={[-2.7 + i * 0.9, 0.35, 0.42]} s={[0.07, 0.75, 0.07]} />)}
        {!behind && <><Sign text="DERMAGA" p={[0.3, 1.82, -1.8]} w={1.0} h={0.42} bg={SLATE_D} />
          <C c={WOOD_D} p={[0.48, 0.95, -1.83]} s={[0.045, 1.9, 0.045]} />
          <C c={WOOD_D} p={[1.62, 0.95, -1.83]} s={[0.045, 1.9, 0.045]} /></>}
        {/* salt boats */}
        {[[-1.45, -1.35, 0.9], [1.55, -1.45, 1.0]].map(([x, z, sc], i) => <group key={i}
          position={[x, 0.12 + Math.sin(f * 0.05 + i * 2) * 0.035, z]} scale={[sc, sc, sc]}>
          <B c={i ? SLATE : '#6a4e30'} p={[0, 0.22, 0]} s={[1.7, 0.42, 0.62]} r={[0, i ? -0.18 : 0.15, 0.02]} />
          <Cone c={i ? SLATE_D : WOOD_D} p={[0.95, 0.3, 0]} s={[0.34, 0.5, 0.3]} r={[0, 0, -1.15]} />
          <C c={WOOD_D} p={[-0.1, 0.85, 0]} s={[0.035, 1.15, 0.035]} />
          <B c={CREAM} p={[0.14, 0.92, 0]} s={[0.5, 0.66, 0.03]} r={[0, 0, Math.sin(f * 0.045 + i) * 0.06]} />
          <Sack p={[-0.45, 0.55, 0.05]} s={0.62} />
        </group>)}
        {behind && <group position={[0.92, 0.1, 0.42]} rotation={[0, -0.35, 0]}>
          <B c={SLATE_D} p={[0, 0.3, 0]} s={[2.1, 0.6, 0.75]} />
          <C c={WOOD_D} p={[-0.2, 1.15, 0]} s={[0.04, 1.5, 0.04]} />
          <B c="#e6ddc4" p={[0.12, 1.25, 0]} s={[0.62, 0.85, 0.03]} r={[0, 0, Math.sin(f * 0.05) * 0.05]} />
        </group>}
        {/* dock lamp */}
        <group position={[-2.15, 0, -0.95]}>
          <C c={WOOD_D} p={[0, 1.15, 0]} s={[0.05, 2.3, 0.05]} />
          <Glow c="#ffd98a" p={[0, 2.42, 0.05]} s={0.17 + 0.015 * Math.sin(f * 0.2)} />
          <Cone c={SLATE_D} p={[0, 2.62, 0]} s={[0.34, 0.26, 0.34]} />
        </group>
        <Sack p={[1.02, 0.44, -0.3]} s={0.8} />
        <B c={WOOD} p={[-1.05, 0.22, 0.42]} s={[0.62, 0.44, 0.5]} r={[0, 0.2, 0]} />
        <Sack p={[-1.02, 0.62, 0.42]} s={0.55} />
        <Bucket p={[0.68, 0, 0.48]} s={0.6} />
        <Sparkles f={f} p={[0, 0.3, 0.75]} n={8} spread={3.2} />
      </group>; }
    case 'jalanpulang': {
      const cx = px([[0, -1.3], [1, 0.65]], t);
      return <group>
        <Sky kind="rain" /><PanBands brown />
        <Floor id="floor-pematang" draw={mudFloor} />
        {/* bund road diagonal */}
        <B c="#97744a" p={[0, 0.06, -0.25]} s={[6.6, 0.12, 1.25]} r={[0, 0.1, 0]} />
        <B c={SALT_D} p={[-1.9, 0.05, 0.75]} s={[2.6, 0.1, 1.1]} />
        <B c={MUD} p={[2.0, 0.05, 0.8]} s={[2.6, 0.1, 1.15]} />
        <group position={[0.68, 0, -1.25]} rotation={[0, 0, -0.04]}>
          <C c={WOOD_D} p={[0, 0.7, 0]} s={[0.045, 1.4, 0.045]} />
          <Sign text="PULANG" p={[0, 1.58, 0.03]} w={1.0} h={0.42} bg={SLATE} />
        </group>
        {/* house silhouette far right */}
        <group position={[2.55, 0, -1.9]}>
          <B c="#cdbfa4" p={[0, 0.75, 0]} s={[1.5, 1.5, 0.5]} />
          <Cone c="#8a5a3a" p={[0, 1.85, 0]} s={[1.25, 0.75, 0.6]} r={[0, Math.PI / 4, 0]} />
          <Glow c="#ffd98a" p={[-0.3, 0.85, 0.28]} s={0.13} />
        </group>
        <Rake p={[cx + 0.4, 0.66 + bob * 0.6, -0.02]} r={[0, 0, -0.3 + Math.sin(lf * 0.32) * 0.14]} s={0.82} />
        <Chicken p={[cx - 0.42, 0.1, 0.26]} f={f} />
        {Array.from({length: 6}, (_, i) => { const u = (lf * 0.05 + i / 6) % 1;
          return <Glow key={i} c="#bfe2f5" p={[cx - 0.15 + (i % 3) * 0.16, 0.06 + Math.sin(u * Math.PI) * 0.16, 0.18]} s={0.028} />; })}
        <Caping p={[cx, 1.16 + bob, -0.18]} side />
        
        <Rain f={f} n={24} />
        <FgSacks />
      </group>; }
    case 'dalamrumah':
      return <group>
        <Tex id="wall-rumah" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#e0d4b8', '#b89a6a', '#7a6a4e')} />
        <Floor id="floor-rumah" draw={planks('#b08a5a', '#9a7648')} />
        <group position={[1.85, 2.0, -1.86]}>
          <C c={CREAM} p={[0, 0, 0]} s={[0.34, 0.06, 0.34]} r={[Math.PI / 2, 0, 0]} />
          <Tor c={WOOD_D} p={[0, 0, 0.04]} s={0.34} />
          <B c="#241726" p={[Math.sin(lf * 0.09) * 0.09, Math.cos(lf * 0.09) * 0.09, 0.06]} s={[0.035, 0.24, 0.02]} r={[0, 0, -lf * 0.09]} />
          <B c="#241726" p={[0.08, 0, 0.06]} s={[0.2, 0.035, 0.02]} />
        </group>
        <Tex id="foto-dinding-kecil" p={[-1.85, 2.15, -1.86]} s={[0.72, 0.9]} r={[0, 0, -0.03]} draw={fotoAyahTex} basic />
        {/* dinner table */}
        <group position={[0.3, 0, -0.55]}>
          <B c={WOOD} p={[0, 0.62, 0]} s={[1.45, 0.08, 0.85]} />
          {[[-0.62, -0.32], [0.62, -0.32], [-0.62, 0.32], [0.62, 0.32]].map(([x, z], i) => <B key={i} c={WOOD_D} p={[x, 0.3, z]} s={[0.07, 0.6, 0.07]} />)}
          <C c="#ffffff" p={[-0.35, 0.7, 0.08]} s={[0.24, 0.05, 0.24]} />
          <S c="#e8c878" p={[-0.35, 0.75, 0.08]} s={[0.17, 0.07, 0.17]} />
          <Steam p={[-0.35, 0.82, 0.1]} f={f} big={0.7} />
          <C c={SLATE} p={[0.3, 0.74, -0.08]} s={[0.1, 0.2, 0.1]} />
          <Chicken p={[0.95, 0.02, 0.55]} f={f + 4} />
        </group>
        <LampHang p={[0.55, 3.1, -0.7]} f={f} c={WOOD_D} />
        <Caping p={[-1.55, 1.55, -1.7]} />
        <FgSacks />
      </group>;
    case 'sumurtua': case 'pintusumur': {
      const rain = name === 'pintusumur';
      const open = Math.min(1, Math.max(0, (t - 0.15) / 0.55));
      const cx = rain ? px([[0, -0.28], [0.5, -0.7], [1, -0.45]], t)
        : px([[0, -0.3], [0.45, -0.72], [1, -0.72]], t);
      const winch = cl01((t - 0.5) / 0.35);   // timba naik saat putar_jam
      return <group>
        <Sky kind="rain" />
        <Tex id="wall-rumah-luar" p={[-2.15, 1.8, -2.25]} s={[4.4, 3.6]} draw={wallPaint('#e0d4b8', '#b89a6a', '#7a6a4e')} />
        <Cone c="#8a5a3a" p={[-2.15, 3.85, -2.15]} s={[2.2, 0.9, 0.9]} r={[0, Math.PI / 4, 0]} />
        <Floor id="floor-sumur" draw={mudFloor} />
        <B c={SALT_D} p={[1.9, 0.05, 0.7]} s={[2.8, 0.1, 1.4]} />
        {!rain && <Sign text="SUMUR TUA" p={[0.42, 2.52, -1.6]} w={0.92} h={0.42} bg={SLATE_D} r={[0, 0, -0.03]} />}
        {/* old stone well with heavy wooden door */}
        <group position={[0.55, 0, -1.2]} scale={0.82}>
          <C c="#7a7d82" p={[0, 0.55, 0]} s={[0.78, 1.1, 0.78]} />
          {[0.18, 0.52, 0.86].map((y, i) => <Tor key={i} c="#5a5d62" p={[0, y, 0]} s={0.79} r={[Math.PI / 2, 0, 0]} />)}
          {Array.from({length: 10}, (_, i) => <B key={i} c={i % 2 ? '#8a8d92' : '#6a6d72'}
            p={[Math.cos(i / 10 * Math.PI * 2) * 0.76, 0.35 + (i % 3) * 0.3, Math.sin(i / 10 * Math.PI * 2) * 0.76]} s={[0.3, 0.24, 0.1]} r={[0, -i / 10 * Math.PI * 2, 0]} />)}
          <C c="#16283e" p={[0, 1.12, 0]} s={[0.64, 0.05, 0.64]} />
          <C c="#2a6a9a" p={[0, 1.1, 0]} s={[0.56, 0.04, 0.56]} />
          {/* door hinged open */}
          <group position={[-0.62, 0.55, 0.55]} rotation={[0, -open * 1.9, 0]}>
            <B c={WOOD_D} p={[0.62, 0, 0]} s={[1.24, 1.15, 0.08]} />
            <B c={WOOD} p={[0.62, 0.32, 0.06]} s={[1.1, 0.16, 0.03]} />
            <B c={WOOD} p={[0.62, -0.32, 0.06]} s={[1.1, 0.16, 0.03]} />
            <Tor c="#3a3d42" p={[1.08, 0, 0.09]} s={0.11} />
          </group>
          <C c={WOOD_D} p={[-0.85, 1.15, -0.3]} s={[0.06, 2.3, 0.06]} />
          <C c={WOOD_D} p={[0.85, 1.15, -0.3]} s={[0.06, 2.3, 0.06]} />
          <Cone c="#8a5a3a" p={[0, 2.62, -0.3]} s={[1.35, 0.62, 0.95]} r={[0, Math.PI / 4, 0]} />
        </group>
        <Bucket p={[-0.12, 0, 0.38]} s={0.6} />
        {!rain && <group>
          <C c={WOOD_D} p={[0.55, 1.95 - winch * 0.42, -0.72]} s={[0.018, 0.95 - winch * 0.85, 0.018]} />
          <Bucket p={[0.55, 0.42 + winch * 0.95, -0.72]} s={0.72} r={[0, 0, Math.sin(lf * 0.24) * 0.09]} />
          {winch > 0.7 && Array.from({length: 6}, (_, i) => { const u = (lf * 0.04 + i / 6) % 1;
            return <Glow key={i} c="#7ac2e8" p={[0.42 + (i % 3) * 0.13, 1.62 - u * 0.55, -0.55]} s={0.03} />; })}
        </group>}
        {rain && open > 0.3 && <group>
          <B c="#2a7ab8" p={[0.55 + open * 0.45, 0.15, 0.18]} s={[0.5 + open * 1.5, 0.1, 0.38]} r={[0, -0.3, 0]} />
          {Array.from({length: 7}, (_, i) => { const u = (lf * 0.016 + i / 7) % 1;
            return <B key={i} c="#bfe2f5" p={[0.25 + u * 1.65 * open, 0.21, 0.3 - u * 0.42]} s={[0.3, 0.035, 0.13]} r={[0, -0.3, 0]} />; })}
          <SaltMound p={[1.35, 0, 0.32]} s={0.62} />
        </group>}
        <Caping p={[cx, 1.14, -0.23]} side />
        <Cuffs p={[cx, 0, -0.23]} />
        <Rain f={f} n={rain ? 30 : 16} />
        <FgSacks />
      </group>; }
    case 'fotoayah':
      return <group>
        <Tex id="wall-rumah" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#e0d4b8', '#b89a6a', '#7a6a4e')} />
        <Floor id="floor-rumah" draw={planks('#b08a5a', '#9a7648')} />
        <B c={WOOD_D} p={[0, 0.36, -0.75]} s={[3.0, 0.14, 0.85]} />
        <Tex id="foto-ayah-besar" p={[0, 1.14, -0.65]} s={[1.08, 1.36]} r={[0, 0, 0.025]} draw={fotoAyahTex} basic />
        <Caping p={[-1.4, 0.72, -0.45]} />
        <Bucket p={[1.18, 0.42, -0.5]} s={0.85} />
        <LampHang p={[0, 3.05, -0.6]} f={f} c={WOOD_D} />
        <FgSacks />
      </group>;
    case 'pantai': {
      const cx = px([[0, -0.65], [0.5, -0.65], [0.78, 0.15], [1, 0.15]], t);
      const pourU = cl01((t - 0.8) / 0.14);
      return <group>
        <Sky kind="dry" />
        {/* sea band + waves */}
        <Tex id="laut" p={[0, 1.05, -2.7]} s={[9.5, 2.1]} draw={(g, w, h) => {
          const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a7ab8'); gr.addColorStop(1, '#5ab0dc');
          g.fillStyle = gr; g.fillRect(0, 0, w, h);
          g.fillStyle = 'rgba(255,255,255,.8)';
          for (let i = 0; i < 36; i++) g.fillRect(R(i + 2) * w, R(i + 6) * h, 36 + R(i) * 90, 7);
        }} basic />
        <Floor id="floor-pasir" draw={(g, w, h) => { g.fillStyle = '#ecd9a8'; g.fillRect(0, 0, w, h);
          for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(160,130,80,${0.1 + R(i) * 0.25})`; g.fillRect(R(i + 3) * w, R(i + 7) * h, 5, 5); }
          g.fillStyle = 'rgba(90,176,220,.55)'; g.fillRect(0, 0, w, h * 0.3);
          g.fillStyle = 'rgba(255,255,255,.85)';
          for (let i = 0; i < 24; i++) g.fillRect(R(i + 12) * w, h * (0.26 + R(i) * 0.08), 40 + R(i) * 80, 7); }} />
        <Sign text="MUSIM KEMARAU" p={[0.32, 2.2, -1.95]} w={1.28} h={0.44} bg="#b8573a" />
        <C c={WOOD_D} p={[-0.24, 1.15, -1.98]} s={[0.045, 2.3, 0.045]} />
        <C c={WOOD_D} p={[0.88, 1.15, -1.98]} s={[0.045, 2.3, 0.045]} />
        {Array.from({length: 3}, (_, i) => { const gx = -2.4 + ((lf * 0.011 + i * 0.37) % 1) * 4.8;
          return <group key={i} position={[gx, 2.75 - i * 0.28 + Math.sin(lf * 0.2 + i * 2) * 0.07, -2.2]}>
            <B c="#ffffff" p={[-0.14, 0, 0]} s={[0.3, 0.035, 0.05]} r={[0, 0, 0.5 + Math.sin(lf * 0.42 + i) * 0.35]} />
            <B c="#ffffff" p={[0.14, 0, 0]} s={[0.3, 0.035, 0.05]} r={[0, 0, -0.5 - Math.sin(lf * 0.42 + i) * 0.35]} />
          </group>; })}
        {/* boat on the sea */}
        <group position={[-2.0, 0.55 + Math.sin(f * 0.05) * 0.04, -2.0]}>
          <B c={SLATE} p={[0, 0.15, 0]} s={[1.5, 0.36, 0.55]} r={[0, 0.2, 0.02]} />
          <C c={WOOD_D} p={[0, 0.75, 0]} s={[0.035, 1.05, 0.035]} />
          <B c="#ffffff" p={[0.2, 0.85, 0]} s={[0.55, 0.7, 0.03]} r={[0, 0, Math.sin(f * 0.05) * 0.05]} />
        </group>
        {/* jerry cans he fills */}
        {[0.78, 1.22].map((x, i) => <group key={i} position={[x, 0, -0.35]}>
          <B c={i ? SLATE : '#b8573a'} p={[0, 0.32, 0]} s={[0.42, 0.64, 0.34]} />
          <B c={WOOD_D} p={[0, 0.7, 0]} s={[0.3, 0.09, 0.12]} />
        </group>)}
        <Bucket p={[cx + 0.44, t < 0.34 ? 0.26 + Math.abs(Math.sin(lf * 0.17)) * 0.34
            : t < 0.8 ? 0.72 + bob : 0.92, 0.02]}
          r={[0, 0, t < 0.34 ? 0.55 * Math.sin(lf * 0.17) : -pourU * 1.15]} s={0.78} />
        {t < 0.34 && Array.from({length: 6}, (_, i) => { const u = (lf * 0.045 + i / 6) % 1;
          return <Glow key={i} c="#bfe2f5" p={[cx + 0.3 + (i % 3) * 0.18, 0.1 + Math.sin(u * Math.PI) * 0.4, 0.16]} s={0.032} />; })}
        {pourU > 0.2 && <B c="#5ab0dc" p={[0.68, 0.72, 0.0]} s={[0.08, 0.62, 0.08]} r={[0, 0, 0.3]} />}
        <Caping p={[cx, 1.14 + (t >= 0.5 && t < 0.8 ? bob : 0), -0.28]} side />
        <Cuffs p={[cx, 0, -0.28]} />
        <Sparkles f={f} p={[-0.8, 0.5, -1.4]} n={9} spread={3.4} />
        <FgSacks />
      </group>; }
    case 'dalamsumur': {
      const level = 0.35 + t * 1.15;
      return <group>
        <Tex id="wall-tanah" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#6a5138', '#543e28', '#3e2e1c')} />
        <Floor id="floor-tanah-dalam" draw={mudFloor} />
        {/* cutaway: earth sides, stone well shaft, brine rising */}
        <B c="#543e28" p={[-1.75, 1.25, -0.85]} s={[1.7, 2.5, 0.7]} />
        <B c="#543e28" p={[1.75, 1.25, -0.85]} s={[1.7, 2.5, 0.7]} />
        <B c="#6a5138" p={[0, 2.62, -0.85]} s={[5.2, 0.28, 0.7]} />
        <B c={SALT_D} p={[0, 2.82, -0.85]} s={[5.2, 0.14, 0.75]} />
        {[-0.82, 0.82].map((x, si) => <group key={si} position={[x, 0, -0.85]}>
          {[0.25, 0.65, 1.05, 1.45, 1.85, 2.25].map((y, i) =>
            <B key={i} c={i % 2 ? '#8a8d92' : '#6a6d72'} p={[0, y, 0]} s={[0.42, 0.36, 0.72]} />)}
        </group>)}
        <B c="#1e4a6e" p={[0, level / 2 + 0.12, -0.85]} s={[1.22, level, 0.66]} />
        <B c="#5ab0dc" p={[0, level + 0.14, -0.82]} s={[1.22, 0.07, 0.7]} />
        {Array.from({length: 15}, (_, i) => { const u = (f * 0.028 + R(i + 3)) % 1;
          return <Glow key={i} c="#bfe2f5" p={[(R(i + 7) - 0.5) * 0.95, 0.25 + u * Math.max(0.2, level - 0.15), -0.45]} s={0.028 + R(i) * 0.03} />; })}
        <Sign text="ILUSTRASI" p={[-0.72, 3.08, -1.55]} w={0.84} h={0.38} bg={CREAM} fg={SLATE_D} />
        <Sign text="AIR LAUT" p={[0.78, 3.08, -1.55]} w={0.86} h={0.38} bg={SLATE} />
        <Bucket p={[-0.42, 3.02, -0.8]} s={0.8} r={[0, 0, -0.95]} />
        {Array.from({length: 7}, (_, i) => { const u = (lf * 0.05 + i / 7) % 1;
          return <Glow key={i} c="#5ab0dc" p={[-0.08 + Math.sin(u * 5) * 0.03, 3.12 - u * (3.0 - level), -0.55]} s={0.04} />; })}
        <Sparkles f={f} p={[0, 0.6, -0.3]} n={8} spread={1.1} />
      </group>; }
    case 'aliran': {
      const cx = px([[0, -1.2], [0.68, 0.3], [1, 0.3]], t);
      return <group>
        <Sky kind="rain" /><PanBands />
        <Floor id="floor-aliran" draw={saltFloor('#efece2', '#8a97a5', '#7a9ab8')} />
        {/* brine channel running diagonally to the small white pan */}
        <B c={MUD_D} p={[0, 0.07, 0.32]} s={[6.8, 0.14, 0.72]} r={[0, -0.16, 0]} />
        <B c="#2a7ab8" p={[0, 0.15, 0.32]} s={[6.8, 0.07, 0.46]} r={[0, -0.16, 0]} />
        {Array.from({length: 9}, (_, i) => { const u = ((f * 0.012 + i / 9) % 1);
          return <B key={i} c="#bfe2f5" p={[-2.9 + u * 5.8, 0.2, 0.32 + (u - 0.5) * -0.95]} s={[0.34, 0.035, 0.13]} r={[0, -0.16, 0]} />; })}
        <Sign text="AIR ASIN" p={[0.48, 1.85, -1.7]} w={0.92} h={0.42} bg={SLATE} />
        <C c={WOOD_D} p={[0.08, 0.92, -1.73]} s={[0.045, 1.85, 0.045]} />
        <C c={WOOD_D} p={[0.88, 0.92, -1.73]} s={[0.045, 1.85, 0.045]} />
        <SaltMound p={[2.05, 0, -0.75]} s={1.15} /><SaltMound p={[-2.05, 0, -0.9]} s={0.95} />
        <Bucket p={[cx + 0.4, t < 0.68 ? 0.68 + bob : t < 0.86 ? 0.3 : 0.55 + Math.sin(lf * 0.2) * 0.1, 0.08]}
          r={[0, 0, t >= 0.86 ? -0.85 : Math.sin(lf * 0.32) * 0.12]} s={0.72} />
        {t >= 0.86 && <B c="#5ab0dc" p={[cx + 0.72, 0.36, 0.12]} s={[0.07, 0.5, 0.07]} r={[0, 0, 0.32]} />}
        <Caping p={[cx, 1.16 + (t < 0.68 ? bob : 0), -0.13]} side />
        
        <Rain f={f} n={22} /><Sparkles f={f} p={[1.2, 0.25, -0.2]} n={8} />
        <FgSacks />
      </group>; }
    case 'petak': {
      const cx = px([[0, -0.7], [0.3, -0.45], [0.72, 0.05], [1, 0.05]], t);
      const sw = Math.sin(lf * 0.2);
      const heave = cl01((t - 0.74) / 0.2);
      return <group>
        <Sky kind="rain" />
        <Floor id="floor-petak" draw={saltFloor('#f7f5ee', '#8a97a5', '#a8c8e0')} />
        {/* shallow pan ridges + crystal clusters foreground */}
        {[0, 1, 2, 3].map((i) => <B key={i} c="#ffffff" p={[0.15, 0.06 + i * 0.012, 0.75 - i * 0.42]} s={[3.6, 0.11, 0.24]} r={[0, 0.08, 0]} />)}
        {[[-1.05, 0.55], [0.75, 0.35], [1.3, -0.25], [-0.55, -0.75]].map(([x, z], i) => <group key={i} position={[x, 0.12, z]} scale={[0.75 + t * 0.55, 0.75 + t * 0.55, 0.75 + t * 0.55]}>
          <Cone c="#ffffff" p={[0, 0.16, 0]} s={[0.2, 0.36, 0.2]} r={[0, 0, 0.14]} />
          <Cone c="#dfe9f2" p={[0.17, 0.11, 0.06]} s={[0.14, 0.26, 0.14]} r={[0, 0, -0.2]} />
          <Steam p={[0, 0.34, 0.05]} f={f + i * 7} big={0.5} />
        </group>)}
        <SaltMound p={[1.55, 0, -1.0]} s={0.7 + t * 0.65} />
        <Rake p={[cx + 0.46 + (t >= 0.3 && t < 0.74 ? sw * 0.2 : 0), 0.56, -0.05]}
          r={[0, 0, -0.52 + (t >= 0.3 && t < 0.74 ? sw * 0.26 : 0)]} s={0.92} />
        {t >= 0.3 && t < 0.74 && Array.from({length: 8}, (_, i) => { const u = (lf * 0.032 + i / 8) % 1;
          return <Glow key={i} c="#ffffff" p={[cx + 0.6 + u * 0.7, 0.14 + Math.sin(u * Math.PI) * 0.44, 0.1 + (i % 3) * 0.09]} s={0.032} />; })}
        <Sack p={[0.36, 0.32 + heave * (0.62 + Math.sin(lf * 0.116) * 0.14), 0.3]} s={0.8} r={[0, 0, -0.08]} />
        <Caping p={[cx, t < 0.3 ? 0.98 : 1.12, -0.28]} side={t >= 0.3} />
        <Cuffs p={[cx, 0, -0.28]} />
        <Sparkles f={f} p={[0.3, 0.35, 0.15]} n={18} spread={2.6} />
        <Rain f={f} n={10} />
      </group>; }
    case 'tambakmalam': {
      const heave = 0.5 - 0.5 * Math.cos(lf * 0.116);
      const heave2 = 0.5 - 0.5 * Math.cos(lf * 0.116 + 2.1);
      return <group>
        <Sky kind="night" /><PanBands />
        <Floor id="floor-garam-malam" draw={saltFloor('#d8dee6', '#5a6a7a', '#3d5a73')} />
        <Sign text="GARAM PUTIH" p={[0, 2.14, -1.85]} w={0.98} h={0.4} bg={CREAM} fg={SLATE_D} />
        <C c={WOOD_D} p={[-0.52, 1.1, -1.88]} s={[0.045, 2.2, 0.045]} />
        <C c={WOOD_D} p={[0.52, 1.1, -1.88]} s={[0.045, 2.2, 0.045]} />
        <SaltMound p={[-1.8, 0, -0.9]} s={1.3} /><SaltMound p={[1.95, 0, -1.0]} s={1.1} />
        <Sack p={[0.02, 0.34 + heave * 0.78, 0.05]} s={0.82} r={[0, 0, -0.08 + heave * 0.1]} />
        <Bucket p={[0.92, 0.25 + heave2 * 0.8, -0.15]} s={0.72} r={[0, 0, Math.sin(lf * 0.2) * 0.1]} />
        {Array.from({length: 14}, (_, i) => { const u = (lf * 0.022 + i / 14) % 1;
          return <Glow key={i} c="#ffffff" p={[-0.7 + (i % 7) * 0.24 + Math.sin(lf * 0.1 + i) * 0.08,
            0.5 + u * 1.7, 0.25 - (i % 3) * 0.14]} s={0.016 + Math.sin(u * Math.PI) * 0.014} />; })}
        <Rake p={[-1.18, 0.52, -0.25]} r={[0, 0, 0.55]} s={0.9} />
        {/* string of night lamps */}
        <B c="#241726" p={[0, 3.05, -1.6]} s={[4.6, 0.025, 0.025]} />
        {[-1.9, -0.95, 0, 0.95, 1.9].map((x, i) =>
          <Glow key={i} c="#ffd98a" p={[x, 2.9 - Math.abs(x) * -0.04 + Math.sin(f * 0.15 + i * 1.6) * 0.02, -1.55]} s={0.09} />)}
        <Caping p={[-0.45, 1.18, -0.23]} />
        <Cuffs p={[-0.45, 0, -0.23]} />
        <Sparkles f={f} p={[0.2, 0.3, 0.25]} n={18} spread={3.4} />
        <FgSacks />
      </group>; }
    default:
      return <group><Sky kind="rain" /><Floor id="floor-garam-hujan" draw={saltFloor('#efece2', '#8a97a5', '#7a9ab8')} /></group>;
  }
};
export const SetAfter: React.FC<P> = () => null;
