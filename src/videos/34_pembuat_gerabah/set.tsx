// Set: one shared stage redressed per shot into 15+ physically different places on a
// pottery-making journey. Dominant palette TERRACOTTA + CREAM + EARTH BROWN; green river/
// leaves, orange kiln/fire, blue night finale only as accents. Dense layered sets, hero sign
// in the centre zone (margin >=8% when first shown, max 2 readable signs/shot), foreground
// jugs filling the bottom, secondary motion every shot (birds, leaves, river, fire, steam,
// clay splashes, water arcs). Kit primitives + canvas only.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '34_pembuat_gerabah/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
const TERRA = '#c65a32', TERRA_D = '#9a3f20', TERRA_L = '#e07a4a', CREAM = '#fdf3d8', CLAY = '#a8763e', BROWN = '#6b4a2e', BROWN_D = '#4a3018', GREEN = '#4a9a3a', GREEN_D = '#2c7030', YELLOW = '#f2c230', WHITE = '#fffaf0';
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

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = TERRA_D, fg = '#ffffff', r}) => {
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
const skyMorning = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3aa7e8'); gr.addColorStop(0.6, '#a8e0f4'); gr.addColorStop(1, '#fff3c8');
  g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.95)';
  for (let i = 0; i < 7; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.4, s = 36 + R(i + 7) * 64;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.34, 0, 0, 7); g.fill(); } }
};
const skyDawn = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#4a5a9c'); gr.addColorStop(0.45, '#e87a5a'); gr.addColorStop(0.8, '#ffb36b'); gr.addColorStop(1, '#ffe9a0');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff3c8'; g.beginPath(); g.arc(w * 0.7, h * 0.66, h * 0.13, 0, 7); g.fill();
};
const wallPaint = (base: string, stripe: string, low: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 86) { g.fillStyle = stripe; g.globalAlpha = 0.25; g.fillRect(x, 0, 34, h * 0.74); g.globalAlpha = 1; }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(80,50,25,${0.04 + R(i) * 0.08})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h * 0.7, 24 + R(i + 9) * 80, 10 + R(i + 3) * 30, 0, 0, 7); g.fill(); }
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
const papanTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#8a5a34'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 30; i++) { g.strokeStyle = `rgba(60,38,18,${0.15 + R(i) * 0.2})`; g.lineWidth = 3;
    g.beginPath(); g.moveTo(0, R(i + 2) * h); g.lineTo(w, R(i + 5) * h); g.stroke(); }
  g.fillStyle = CREAM; g.fillRect(w * 0.08, h * 0.1, w * 0.84, h * 0.8);
  g.strokeStyle = TERRA_D; g.lineWidth = 12; g.strokeRect(w * 0.08, h * 0.1, w * 0.84, h * 0.8);
  g.textAlign = 'center'; g.fillStyle = BROWN_D;
  g.font = `bold ${h * 0.11}px Georgia,serif`; g.fillText('KENDI KECIL', w / 2, h * 0.34, w * 0.76);
  g.fillStyle = TERRA_D; g.font = `bold ${h * 0.13}px Georgia,serif`;
  g.fillText('TIDAK DIJUAL', w / 2, h * 0.56, w * 0.78);
  g.fillStyle = BROWN; g.font = `italic ${h * 0.065}px Georgia,serif`;
  g.fillText('satu hari, satu kendi', w / 2, h * 0.76, w * 0.7);
};
const ukiranTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#7a4a2a'; g.fillRect(0, 0, w, h);
  // underside of a terracotta jug: big circle with carved names
  g.fillStyle = TERRA; g.beginPath(); g.arc(w / 2, h * 0.46, h * 0.4, 0, 7); g.fill();
  g.strokeStyle = TERRA_D; g.lineWidth = 10; g.beginPath(); g.arc(w / 2, h * 0.46, h * 0.36, 0, 7); g.stroke();
  g.strokeStyle = 'rgba(90,40,20,.6)'; g.lineWidth = 5; g.beginPath(); g.arc(w / 2, h * 0.46, h * 0.29, 0, 7); g.stroke();
  g.textAlign = 'center'; g.fillStyle = '#5a2c14';
  g.font = `bold ${h * 0.075}px Georgia,serif`; g.fillText('UNTUK:', w / 2, h * 0.3, w * 0.6);
  g.font = `bold ${h * 0.095}px Georgia,serif`;
  g.fillText('BU RT', w / 2, h * 0.44, w * 0.62);
  g.fillText('PAK GURU', w / 2, h * 0.56, w * 0.62);
  g.font = `italic ${h * 0.06}px Georgia,serif`; g.fillText('terima kasih', w / 2, h * 0.68, w * 0.55);
  g.fillStyle = CREAM; g.font = `bold ${h * 0.06}px Georgia,serif`;
  g.fillText('NAMA DIUKIR DI DASAR KENDI', w / 2, h * 0.94, w * 0.85);
};
const bukuTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#5a4028'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fdf6e0'; g.fillRect(w * 0.1, h * 0.07, w * 0.8, h * 0.86);
  g.strokeStyle = '#c8a878'; g.lineWidth = 4;
  for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(w * 0.16, h * (0.24 + i * 0.075)); g.lineTo(w * 0.84, h * (0.24 + i * 0.075)); g.stroke(); }
  g.textAlign = 'center'; g.fillStyle = BROWN_D;
  g.font = `bold ${h * 0.085}px Georgia,serif`; g.fillText('DAFTAR NAMA', w / 2, h * 0.17, w * 0.7);
  const names = ['BU RT ✓', 'PAK GURU ✓', 'IBU WARUNG ✓', 'PAK PETANI ✓', 'ANAK SEKOLAH ✓'];
  g.font = `${h * 0.062}px Georgia,serif`; g.fillStyle = '#5a4028';
  names.forEach((n, i) => g.fillText(n, w / 2, h * (0.32 + i * 0.085), w * 0.66));
  g.fillStyle = TERRA_D; g.font = `bold ${h * 0.07}px Georgia,serif`;
  g.fillText('TERAKHIR: PENOLONG PERTAMA', w / 2, h * 0.82, w * 0.76);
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
/** terracotta clay apron following grandmother's torso (head centre ~y1.05, scale 0.95) */
const Celemek: React.FC<{p: V}> = () => null;
/** a kendi (earthen jug): round body, neck, lip, base. s = overall height scale (1 ≈ 0.62 m) */
const Kendi: React.FC<{p: V; s?: number; c?: string; r?: V}> = ({p, s = 1, c = TERRA, r}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <S c={c} p={[0, 0.3, 0]} s={[0.3, 0.32, 0.3]} />
  <C c={c} p={[0, 0.6, 0]} s={[0.13, 0.18, 0.13]} />
  <Tor c={TERRA_D} p={[0, 0.7, 0]} s={0.14} r={[Math.PI / 2, 0, 0]} />
  <C c={TERRA_D} p={[0, 0.03, 0]} s={[0.19, 0.07, 0.19]} />
  <Tor c={CREAM} p={[0, 0.34, 0]} s={0.3} r={[Math.PI / 2, 0, 0]} />
</group>);
/** tall shelf of small jugs; fill 0..1 of shelves filled, up to the ceiling */
const RakKendi: React.FC<{p: V; fill?: number; w?: number}> = ({p, fill = 1, w = 2.6}) => (<group position={p}>
  {[-w / 2, w / 2].map((x, i) => <B key={i} c={BROWN_D} p={[x, 1.7, 0]} s={[0.09, 3.4, 0.42]} />)}
  {Array.from({length: 6}, (_, sh) => { const y = 0.25 + sh * 0.58; return <group key={sh}>
    <B c={BROWN} p={[0, y, 0]} s={[w + 0.15, 0.07, 0.46]} />
    {sh / 6 < fill && Array.from({length: 5}, (_, i) =>
      <Kendi key={i} p={[-w / 2 + 0.32 + i * (w - 0.55) / 4, y + 0.04, 0.02]} s={0.62} c={[TERRA, TERRA_L, CLAY, TERRA, '#b85a32'][i % 5]} />)}
  </group>; })}
  <B c={BROWN_D} p={[0, 3.42, 0]} s={[w + 0.2, 0.09, 0.48]} />
</group>);
const Ladder: React.FC<{p: V; r?: V}> = ({p, r}) => (<group position={p} rotation={r}>
  {[-0.24, 0.24].map((x, i) => <B key={i} c={BROWN} p={[x, 1.35, 0]} s={[0.07, 2.7, 0.07]} />)}
  {Array.from({length: 7}, (_, i) => <B key={i} c={CLAY} p={[0, 0.3 + i * 0.36, 0]} s={[0.52, 0.06, 0.09]} />)}
</group>);
/** pottery wheel: big spinning disc + jug growing on top */
const Roda: React.FC<{p: V; f: number; big?: number; jug?: number}> = ({p, f, big = 1, jug = 1}) => (<group position={p} scale={[big, big, big]}>
  <C c={BROWN_D} p={[0, 0.3, 0]} s={[0.16, 0.6, 0.16]} />
  <C c={BROWN} p={[0, 0.08, 0]} s={[0.52, 0.14, 0.52]} />
  {/* rocking foot pedal she drives with her whole body */}
  <B c={BROWN} p={[-0.42, 0.1 + Math.sin(f * 0.42) * 0.045, 0.34]} s={[0.62, 0.06, 0.3]} r={[0, 0.25, Math.sin(f * 0.42) * 0.16]} />
  <group position={[0, 0.66, 0]} rotation={[0, f * 0.46, 0]}>
    <C c="#8a6a48" p={[0, 0, 0]} s={[0.62, 0.09, 0.62]} />
    {/* asymmetric spokes + one big cream marker: the spin MUST read frame to frame */}
    {[0, 2.1, 4.2].map((a, i) => <B key={i} c={i === 0 ? CREAM : TERRA_D} p={[Math.cos(a) * 0.4, 0.065, Math.sin(a) * 0.4]} s={[i === 0 ? 0.34 : 0.2, 0.045, 0.14]} r={[0, -a, 0]} />)}
    <S c={TERRA} p={[0.56, 0.07, 0]} s={[0.09, 0.06, 0.09]} />
    <Kendi p={[0, 0.05, 0]} s={0.88 * jug} c={CLAY} />
    {/* clay lump + cream dot on the jug wall orbiting with the wheel */}
    <S c={CREAM} p={[0.25 * jug, 0.34 * jug, 0.08]} s={[0.05, 0.07, 0.05]} />
    <S c={TERRA_D} p={[-0.21 * jug, 0.5 * jug, -0.1]} s={[0.045, 0.045, 0.045]} />
  </group>
  {/* clay splatters flung off the spinning jug */}
  {Array.from({length: 6}, (_, i) => { const a = f * 0.46 + i * 1.05;
    return <S key={i} c={CLAY} p={[Math.cos(a) * 0.52, 0.86 + Math.sin(f * 0.3 + i * 2) * 0.1, Math.sin(a) * 0.52]} s={[0.026, 0.026, 0.026]} />; })}
  <C c={TERRA} p={[0.72, 0.22, 0.25]} s={[0.2, 0.44, 0.2]} />
  <C c="#3a9ad8" p={[0.72, 0.45, 0.25]} s={[0.17, 0.04, 0.17]} />
</group>);
const Fire: React.FC<{p: V; f: number; big?: number}> = ({p, f, big = 1}) => (<group position={p} scale={[big, big, big]}>
  {[-0.32, 0, 0.32].map((x, i) => { const fl = 1 + Math.sin(f * 0.32 + i * 2.2) * 0.22;
    return <group key={i} position={[x, 0, (i % 2) * 0.12]}>
      <Cone c="#e85a24" p={[0, 0.42 * fl, 0]} s={[0.34, 0.85 * fl, 0.34]} />
      <Cone c="#f28c28" p={[0, 0.3 * fl, 0.05]} s={[0.22, 0.58 * fl, 0.22]} />
      <Cone c="#ffd98a" p={[0, 0.18 * fl, 0.08]} s={[0.12, 0.34 * fl, 0.12]} />
    </group>; })}
  <Glow c="#ffb36b" p={[0, 0.35, 0.25]} s={0.3 + 0.04 * Math.sin(f * 0.25)} />
  {Array.from({length: 6}, (_, i) => { const u = (f * 0.012 + i / 6) % 1;
    return <Glow key={i} c="#5a4a42" p={[Math.sin(f * 0.05 + i * 2) * 0.2, 0.9 + u * 1.1, -0.05]} s={0.1 + u * 0.16} />; })}
</group>);
const Tree: React.FC<{p: V; s?: number; c?: string}> = ({p, s = 1, c = GREEN}) => (<group position={p} scale={[s, s, s]}>
  <C c="#7a4a22" p={[0, 0.7, 0]} s={[0.14, 1.4, 0.14]} />
  <S c={c} p={[0, 1.75, 0]} s={[0.75, 0.65, 0.6]} />
  <S c={GREEN_D} p={[-0.5, 1.4, 0.1]} s={[0.45, 0.4, 0.4]} />
  <S c={c} p={[0.52, 1.45, -0.05]} s={[0.48, 0.42, 0.4]} />
</group>);
const PotPlant: React.FC<{p: V; flower?: string; s?: number}> = ({p, flower = TERRA_L, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <Kendi p={[0, 0, 0]} s={0.85} />
  <S c={GREEN_D} p={[0, 0.72, 0]} s={[0.3, 0.26, 0.3]} />
  <Glow c={flower} p={[0.16, 0.86, 0.16]} s={0.055} /><Glow c={YELLOW} p={[-0.14, 0.82, 0.18]} s={0.05} />
</group>);
const LampHang: React.FC<{p: V; f: number; c?: string}> = ({p, f, c = TERRA_D}) => (<group position={p}>
  <C c="#24382e" p={[0, 0.42, 0]} s={[0.025, 0.85, 0.025]} />
  <Cone c={c} p={[0, 0, 0]} s={[0.36, 0.28, 0.36]} />
  <Glow c="#ffd98a" p={[0, -0.14, 0.03]} s={0.13 + 0.012 * Math.sin(f * 0.2)} />
</group>);
const WindowUnit: React.FC<{p: V; w?: number; h?: number; curtain?: string; night?: boolean}> = ({p, w = 1.15, h = 1.45, curtain = TERRA, night}) => (<group position={p}>
  <B c={BROWN} p={[0, 0, -0.04]} s={[w + 0.16, h + 0.16, 0.1]} />
  <mesh position={[0, 0, 0.02]}><planeGeometry args={[w, h]} /><meshBasicMaterial color={night ? '#2a3a6e' : '#bfe8fa'} toneMapped={false} /></mesh>
  {night && <Glow c="#fff3c8" p={[w * 0.28, h * 0.3, 0.04]} s={0.09} />}
  <B c={BROWN} p={[0, 0, 0.05]} s={[0.06, h, 0.05]} />
  {[-1, 1].map((s) => <B key={s} c={curtain} p={[s * (w / 2 - 0.11), 0.08, 0.07]} s={[0.22, h - 0.12, 0.04]} />)}
  <B c="#7a4a22" p={[0, -h / 2 - 0.07, 0.1]} s={[w + 0.34, 0.09, 0.3]} />
</group>);
const Money: React.FC<{p: V; r?: V}> = ({p, r}) => (<group position={p} rotation={r}>
  {[0, 1, 2].map((i) => <B key={i} c={i % 2 ? '#7ec83a' : '#a8dc7a'} p={[i * 0.03, i * 0.035, 0]} s={[0.34, 0.025, 0.2]} r={[0, i * 0.18, 0]} />)}
  <B c={YELLOW} p={[0.03, 0.05, 0]} s={[0.08, 0.1, 0.21]} />
</group>);
const FgKendi: React.FC = () => (<group>
  <Kendi p={[-1.58, 0, 1.12]} s={0.82} />
  <Kendi p={[-1.28, 0, 1.28]} s={0.66} c={TERRA_L} />
  <Kendi p={[1.62, 0, 1.15]} s={0.75} c={CLAY} />
</group>);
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
    case 'bengkelrak':
      return <group>
        <Tex id="wall-bengkel" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f7e3c2', TERRA, BROWN)} />
        <Floor id="floor-tanahkrem" draw={dirtPath('#d8b088', '#a8763e')} />
        <RakKendi p={[0.8, 0, -1.3]} fill={1} w={2.4} />
        <Ladder p={[-0.12, 0, -0.48]} r={[0.12, 0, 0.06]} />
        <Kendi p={[0.4 + t * 0.3, 1.52 + t * 0.86, -0.38]} s={0.56} />
        <Roda p={[-1.85, 0, -1.0]} f={f} big={0.9} />
        <WindowUnit p={[-2.2, 2.3, -1.86]} w={0.9} h={1.2} curtain={GREEN} />
        <LampHang p={[1.6, 3.2, -0.7]} f={f} />
        <Celemek p={[-0.55, bob, -0.1]} />
        <FgKendi />
      </group>;
    case 'insertpapan':
      return <group>
        <Tex id="wall-bengkel" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f7e3c2', TERRA, BROWN)} />
        <Floor id="floor-tanahkrem" draw={dirtPath('#d8b088', '#a8763e')} />
        <RakKendi p={[0, 0, -1.55]} fill={1} w={3.4} />
        <B c={BROWN} p={[0, 0.42, -0.75]} s={[3.0, 0.14, 0.85]} />
        <Tex id="papan-besar" p={[0, 1.14, -0.65]} s={[1.12, 1.34]} r={[0, 0, -0.02]} draw={papanTex} basic />
        <Kendi p={[-1.35, 0.5, -0.5]} s={1.0} /><Kendi p={[1.4, 0.5, -0.55]} s={0.9} c={TERRA_L} />
        <LampHang p={[0, 3.0, -0.6]} f={f} />
        <FgKendi />
      </group>;
    case 'pasarpembeli':
      return <group>
        <Sky f={f} />
        <Tex id="wall-pasar" p={[0, 1.6, -2.3]} s={[8.4, 3.2]} draw={wallPaint('#ffe9c8', '#f2a81e', '#c98d54')} />
        <Floor id="floor-tanahpasar" draw={dirtPath('#c8a878', '#8a6a48')} />
        <Sign text="PASAR PAGI" p={[0, 1.88, -1.92]} w={0.96} h={0.38} bg={TERRA_D} />
        {[-1.78, 1.68].map((x, i) => <group key={i} position={[x, 0, -1.35]}>
          <B c={BROWN} p={[0, 0.5, 0]} s={[1.6, 0.1, 0.85]} />
          {[[-0.7, -0.32], [0.7, -0.32], [-0.7, 0.32], [0.7, 0.32]].map(([lx, lz], k) => <B key={k} c={BROWN_D} p={[lx, 0.25, lz]} s={[0.07, 0.5, 0.07]} />)}
          <C c={BROWN} p={[0, 1.2, 0]} s={[0.035, 1.4, 0.035]} />
          <Cone c={[TERRA, GREEN][i]} p={[0, 1.95, 0]} s={[1.1, 0.45, 1.1]} />
          {[-0.5, -0.15, 0.2, 0.55].map((kx, k) => <Kendi key={k} p={[kx, 0.55, -0.1 + (k % 2) * 0.28]} s={0.72} c={[TERRA, CLAY, TERRA_L, TERRA][k]} />)}
        </group>)}
        <group position={[-0.04 + Math.sin(t * Math.PI) * 0.14, 0.68 + Math.sin(f * 0.16) * 0.04, -0.02]} scale={[0.8, 0.8, 0.8]}><Money p={[0, 0, 0]} r={[0, 0.2, 0.1]} /></group>
        <Kendi p={[0.82, 0, 0.18]} s={0.68} />
        <Celemek p={[0.55, 0, -0.15]} />
        <Leaves f={f} n={5} />
        <FgKendi />
      </group>;
    case 'teraspembeli':
      return <group>
        <Sky f={f} />
        <Tex id="wall-teras" p={[0.7, 2.05, -1.95]} s={[6.6, 4.1]} draw={wallPaint('#fde8d8', TERRA_L, TERRA_D)} />
        <Floor id="floor-ubinteras" draw={floorPaint('#f0d0b0', '#e0b890', '#b8845a', 8)} />
        <B c={BROWN_D} p={[1.15, 1.15, -1.82]} s={[0.95, 2.3, 0.1]} />
        <Glow c={YELLOW} p={[0.82, 1.1, -1.74]} s={0.05} />
        <WindowUnit p={[2.35, 2.1, -1.86]} w={0.9} h={1.25} curtain={GREEN} />
        {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? CREAM : TERRA} p={[-0.4 + i * 0.475, 2.52, -1.5]} s={[0.475, 0.05, 0.95]} r={[0.42, 0, 0]} />)}
        <RakKendi p={[-2.15, 0, -1.3]} fill={0.85} w={1.5} />
        <group position={[-0.08 + Math.sin(f * 0.14) * 0.05, 0.82 + Math.sin(f * 0.18) * 0.05, -0.02]} scale={[0.95, 0.95, 0.95]}><Money p={[0, 0, 0]} r={[0, -0.15, -0.08]} /></group>
        <group position={[-0.82, 0.88 + Math.sin(f * 0.2 + 2) * 0.05, -0.4]} scale={[1.15, 1.15, 1.15]}><Money p={[0, 0, 0]} /></group>
        <PotPlant p={[2.15, 0, -0.5]} s={1.15} />
        <Celemek p={[0.62, 0, -0.2]} />
        <Leaves f={f} n={6} />
        <FgKendi />
      </group>;
    case 'lapakbesar':
      return <group>
        <Sky f={f} />
        <Tex id="wall-lapak" p={[0, 1.6, -2.3]} s={[8.4, 3.2]} draw={wallPaint('#f7dfba', TERRA, '#a8763e')} />
        <Floor id="floor-tanahlapak" draw={dirtPath('#d0aa78', '#96703e')} />
        <Sign text="KENDI BESAR" p={[0, 2.06, -1.92]} w={0.98} h={0.38} bg={TERRA_D} />
        <Kendi p={[0.08, 0.06 + t * 0.34, -0.72]} s={2.3} r={[0, 0, Math.sin(f * 0.07) * 0.045]} />
        <Kendi p={[-1.55, 0, -0.85]} s={1.45} c={CLAY} />
        <Kendi p={[1.65, 0, -0.9]} s={1.3} c={TERRA_L} />
        <Kendi p={[1.55, 0, -0.35]} s={0.95} />
        <Cone c={GREEN} p={[-1.9, 2.35, -1.35]} s={[1.15, 0.45, 1.15]} />
        <C c={BROWN} p={[-1.9, 1.55, -1.35]} s={[0.035, 1.6, 0.035]} />
        <Celemek p={[-0.78, bob, -0.15]} />
        <Leaves f={f} n={5} />
        <FgKendi />
      </group>;
    case 'tutuprak': {
      // Striped cloth panel (not a blank wall) hauled across the left half of the shelf;
      // jug rows stay visible right + above + below, she walks backwards pulling it.
      const slide = t * t * (3 - 2 * t), clothX = 0.02 - slide * 0.64;
      return <group>
        <Tex id="wall-ruangrak" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f3ddba', CLAY, BROWN)} />
        <Floor id="floor-papanrak" draw={planks('#b8845a', '#a87448')} />
        <RakKendi p={[-0.3, 0, -1.28]} fill={1} w={2.7} />
        <B c={BROWN_D} p={[-0.3, 2.78, -0.98]} s={[2.9, 0.07, 0.07]} />
        <group position={[clothX, 0, -0.95]} rotation={[0, 0, Math.sin(f * 0.09) * 0.025]}>
          <B c="#e8d8b0" p={[0, 2.02, 0]} s={[0.98, 1.28, 0.05]} />
          {[-0.36, -0.12, 0.12, 0.36].map((x, i) => <B key={i} c={i % 2 ? TERRA_D : '#b8845a'} p={[x, 2.02, 0.035]} s={[0.15, 1.28, 0.03]} />)}
          <B c={TERRA_D} p={[0, 2.64, 0.04]} s={[1.02, 0.12, 0.05]} />
          <B c={TERRA_D} p={[0, 1.42, 0.04]} s={[1.02, 0.1, 0.05]} />
          {Array.from({length: 5}, (_, i) => <B key={i} c={YELLOW} p={[-0.4 + i * 0.2, 1.28 + Math.sin(f * 0.22 + i) * 0.03, 0.04]} s={[0.07, 0.14, 0.03]} />)}
        </group>
        {/* pull rope from cloth edge toward her hands */}
        <B c={BROWN_D} p={[clothX + 0.78, 1.28, -0.55]} s={[0.55, 0.035, 0.035]} r={[0, -0.5, -0.3]} />
        <Kendi p={[1.55, 0, -0.75]} s={1.2} />
        <Kendi p={[1.95, 0, -0.4]} s={0.9} c={CLAY} />
        <LampHang p={[1.05, 3.05, -0.65]} f={f} />
        <Steam p={[1.5, 1.05, -0.6]} f={f} big={0.8} />
        <Leaves f={f} n={4} />
        <FgKendi />
      </group>; }
    case 'sungai': {
      const cx = -1.45 + (1 - (1 - t) * (1 - t)) * 2.1;
      return <group>
        <Sky f={f} />
        <S c={GREEN} p={[-2.9, 0.55, -2.7]} s={[1.9, 1.1, 0.7]} />
        <S c={GREEN_D} p={[2.9, 0.5, -2.7]} s={[1.8, 1.0, 0.7]} />
        <Floor id="floor-tepisungai" draw={dirtPath('#b89868', '#7a5c34')} />
        {/* river band behind with moving sparkle */}
        <B c="#3a9ad8" p={[0, 0.16, -1.85]} s={[7.2, 0.3, 1.15]} />
        {Array.from({length: 9}, (_, i) => <B key={i} c="#bfe8fa" p={[-3 + ((i * 0.83 + f * 0.038) % 6.4), 0.33, -1.95 + (i % 3) * 0.28]} s={[0.42, 0.03, 0.07]} />)}
        {[[-2.2, -1.15, 0.42], [-1.55, -0.95, 0.3], [1.8, -1.1, 0.48], [2.45, -0.85, 0.32], [0.9, -1.25, 0.26]].map(([x, z, s], i) =>
          <S key={i} c="#9a8a76" p={[x, s * 0.5, z]} s={[s, s * 0.72, s * 0.8]} />)}
        <Tree p={[-2.45, 0, -1.5]} s={1.15} /><Tree p={[2.6, 0, -1.45]} s={1.0} />
        {/* clay sack on her back */}
        <group position={[cx - 0.34, 0.78 + bob, -0.28]} rotation={[0, 0, 0.28]}>
          <S c="#c8a878" p={[0, 0, 0]} s={[0.34, 0.4, 0.3]} />
          <S c={CLAY} p={[0.05, 0.36, 0.05]} s={[0.22, 0.14, 0.2]} />
          <Tor c={BROWN_D} p={[0, 0.3, 0]} s={0.3} r={[Math.PI / 2, 0, 0]} />
        </group>
        {[[-1.15, 0.85], [0.4, 1.05], [1.35, 0.8]].map(([x, z], i) => <group key={i} position={[x, 0, z]}>
          <S c="#9a8a76" p={[0, 0.1, 0]} s={[0.34, 0.2, 0.28]} />
          <Cone c={GREEN} p={[0.22, 0.22, 0.05]} s={[0.16, 0.42, 0.16]} r={[0, 0, Math.sin(f * 0.12 + i) * 0.12]} />
        </group>)}
        <Leaves f={f} n={8} />
        <FgKendi />
      </group>; }
    case 'injaktanah':
      return <group>
        <Sky f={f} />
        <Tex id="wall-halaman" p={[1.6, 1.9, -2.2]} s={[5.2, 3.8]} draw={wallPaint('#f7e3c2', TERRA, BROWN)} />
        <Floor id="floor-halamantanah" draw={dirtPath('#c49a68', '#8a6238')} />
        {/* big wet clay mound under her feet */}
        <S c={CLAY} p={[0, 0.02, -0.02]} s={[1.2, 0.42 + Math.abs(Math.sin(f * 0.32)) * 0.07, 0.9]} />
        <S c="#96703e" p={[0.55, 0.0, 0.35]} s={[0.55, 0.26, 0.45]} />
        <S c="#b8845a" p={[-0.85, 0.0, 0.3]} s={[0.48, 0.22, 0.4]} />
        {Array.from({length: 11}, (_, i) => { const u = (f * 0.045 + i / 11) % 1;
          return <S key={i} c={i % 3 ? CLAY : TERRA_D} p={[Math.cos(i * 2.4) * (0.25 + u * 0.85), 0.28 + Math.sin(u * Math.PI) * 0.68, 0.18 + Math.sin(i * 2.4) * 0.34]} s={[0.07, 0.07, 0.07]} />; })}
        <C c={TERRA_D} p={[1.12, 0.3, -0.25]} s={[0.3, 0.6, 0.3]} />
        <C c="#3a9ad8" p={[1.12, 0.62, -0.25]} s={[0.27, 0.04, 0.27]} />
        <Kendi p={[-1.5, 0, -0.8]} s={1.3} /><Kendi p={[1.75, 0, -0.9]} s={1.1} c={CLAY} />
        <Tree p={[-2.5, 0, -1.5]} s={1.1} />
        <Celemek p={[-0.15, bob, -0.1]} />
        <Leaves f={f} n={5} />
        <FgKendi />
      </group>;
    case 'rodagerabah':
      return <group>
        <Sky f={f} />
        <Floor id="floor-pendopo" draw={floorPaint('#e8cfa4', '#d8ba8a', '#a8763e', 8)} />
        {/* open pavilion roof + posts, garden behind */}
        {[-2.0, 2.0].map((x, i) => <C key={i} c={BROWN} p={[x, 1.45, -1.6]} s={[0.09, 2.9, 0.09]} />)}
        {Array.from({length: 11}, (_, i) => <B key={i} c={i % 2 ? TERRA_D : TERRA} p={[-2.5 + i * 0.5, 3.0, -1.4]} s={[0.5, 0.07, 1.5]} r={[0.38, 0, 0]} />)}
        <S c={GREEN} p={[-3.2, 0.35, -2.7]} s={[1.5, 0.8, 0.7]} />
        <S c={GREEN_D} p={[3.2, 0.32, -2.7]} s={[1.4, 0.75, 0.7]} />
        <Tree p={[2.55, 0, -1.6]} s={1.05} />
        <Roda p={[0.32, 0, -0.3]} f={f} big={0.98} jug={0.9 + t * 0.45} />
        <Kendi p={[-1.55, 0, -0.85]} s={1.2} /><Kendi p={[1.6, 0, -0.7]} s={1.0} c={CLAY} />
        <Celemek p={[-0.68, bob, -0.2]} />
        <Leaves f={f} n={7} />
        <FgKendi />
      </group>;
    case 'bentukkendi':
      return <group>
        <Tex id="wall-jendela" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f9e8cc', TERRA_L, CLAY)} />
        <Floor id="floor-papanjendela" draw={planks('#c49a68', '#b08854')} />
        <WindowUnit p={[1.35, 2.12, -1.86]} w={1.25} h={1.6} curtain={GREEN} />
        <Glow c="#fff3c8" p={[1.35, 2.18, -1.7]} s={0.34} />
        <Roda p={[0.34, 0, -0.32]} f={f} big={0.96} jug={1.12 + t * 0.26} />
        <RakKendi p={[-1.85, 0, -1.3]} fill={0.7} w={1.5} />
        
        <LampHang p={[-0.9, 3.15, -0.7]} f={f} />
        <Celemek p={[-0.58, bob, -0.15]} />
        <FgKendi />
      </group>;
    case 'jemurkendi': {
      // Wet jug heaved from the ground (y 0.18) up onto the top drying shelf (y 1.86).
      const lift = Math.min(1, Math.max(0, (t - 0.18) / 0.62)), le = lift * lift * (3 - 2 * lift);
      const jx = -0.02 + le * 0.38, jy = 0.16 + le * 1.28 + Math.sin(le * Math.PI) * 0.08;
      const chx = 0.88 + Math.sin(f * 0.045) * 0.28;
      return <group>
        <Sky f={f} />
        <Floor id="floor-jemuran" draw={dirtPath('#d8b888', '#a87c48')} />
        <Glow c="#ffd98a" p={[-2.1, 3.3, -2.9]} s={0.5} />
        <group position={[0.62, 0, -0.88]}>
          {[-0.92, 0.92].map((x, i) => <B key={i} c={BROWN} p={[x, 1.0, 0]} s={[0.08, 2.0, 0.08]} />)}
          {[0.42, 1.12, 1.82].map((y, sh) => <group key={sh}>
            <B c={BROWN} p={[0, y, 0]} s={[2.0, 0.07, 0.5]} />
            {[-0.72, -0.36, 0, 0.36, 0.72].map((x, i) =>
              <Kendi key={i} p={[x, y + 0.04, 0.02]} s={0.64} c={[CLAY, TERRA_L, TERRA, CLAY, TERRA][i]} />)}
          </group>)}
        </group>
        <Kendi p={[jx, jy, -0.22]} s={0.72} c={CLAY} r={[0, 0, Math.sin(f * 0.1) * 0.05 * (1 - le)]} />
        <Tree p={[-2.2, 0, -1.45]} s={1.1} />
        
        {/* chicken pecking across the foreground */}
        <group position={[chx, Math.abs(Math.sin(f * 0.3)) * 0.03, 0.55]}>
          <S c={WHITE} p={[0, 0.2, 0]} s={[0.17, 0.15, 0.14]} />
          <S c={WHITE} p={[0.16, 0.34 + Math.sin(f * 0.45) * 0.04, 0]} s={[0.085, 0.085, 0.08]} />
          <Cone c={YELLOW} p={[0.27, 0.33, 0]} s={[0.05, 0.11, 0.05]} r={[0, 0, -1.35]} />
          <Cone c={TERRA} p={[-0.18, 0.32, 0]} s={[0.09, 0.24, 0.06]} r={[0, 0, 0.7]} />
          <Glow c={TERRA_D} p={[0.16, 0.44, 0]} s={0.045} />
        </group>
        <Leaves f={f} n={8} />
        <FgKendi />
      </group>; }
    case 'tungkuapi': {
      const cartX = -0.72 + (t * t * (3 - 2 * t)) * 0.62 + 0.62;
      return <group>
        <Sky f={f} />
        <Floor id="floor-tungku" draw={dirtPath('#b08a5c', '#7a5c34')} />
        {/* big brick kiln with fire mouth */}
        <group position={[0.88, 0, -0.92]}>
          <S c="#a85a3a" p={[0, 0.85, 0]} s={[1.15, 1.05, 0.95]} />
          <C c="#8a4a2e" p={[0.35, 2.05, -0.2]} s={[0.24, 0.75, 0.24]} />
          <S c="#3a2015" p={[-0.62, 0.62, 0.45]} s={[0.5, 0.58, 0.3]} />
          <Fire p={[-0.68, 0.14, 0.62]} f={f} big={1.55} />
          {[-0.7, -0.2, 0.35].map((x, i) => <B key={i} c={TERRA_D} p={[x, 1.55 - Math.abs(x) * 0.35, 0.72]} s={[0.42, 0.09, 0.08]} />)}
        </group>
        {/* wood cart being shoved in */}
        <group position={[cartX, 0, -0.25]}>
          <B c={BROWN} p={[0, 0.42, 0]} s={[0.95, 0.09, 0.65]} />
          {[-0.32, 0.32].map((x, i) => <group key={i} position={[x, 0.2, 0.32]} rotation={[0, 0, -f * 0.14]}>
            <C c={BROWN_D} p={[0, 0, 0]} s={[0.2, 0.07, 0.2]} r={[Math.PI / 2, 0, 0]} />
            <B c={CREAM} p={[0, 0, 0.045]} s={[0.34, 0.05, 0.03]} /><B c={CREAM} p={[0, 0, 0.045]} s={[0.05, 0.34, 0.03]} />
          </group>)}
          {[-0.28, 0, 0.28].map((x, i) => <C key={i} c="#8a5a34" p={[x, 0.62 + (i % 2) * 0.16, 0]} s={[0.11, 0.85, 0.11]} r={[Math.PI / 2, 0, 0.15]} />)}
        </group>
        {Array.from({length: 8}, (_, i) => { const u = (f * 0.02 + i / 8) % 1;
          return <Glow key={i} c="#ffb36b" p={[0.25 + Math.sin(f * 0.09 + i * 2.4) * 0.22, 0.7 + u * 1.5, -0.25]} s={0.035 + u * 0.03} />; })}
        <Kendi p={[-1.7, 0, -0.85]} s={1.25} /><Kendi p={[-1.3, 0, -0.5]} s={0.9} c={TERRA_L} />
        <Steam p={[1.45, 2.65, -1.1]} f={f} big={1.45} />
        <Celemek p={[-0.85, bob, -0.1]} />
        <Leaves f={f} n={4} />
        <FgKendi />
      </group>; }
    case 'tanggarak':
      return <group>
        <Tex id="wall-gudangrak" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f3ddba', TERRA, BROWN_D)} />
        <Floor id="floor-papangudang" draw={planks('#a87c4e', '#96703e')} />
        <RakKendi p={[0.72, 0, -1.3]} fill={1} w={2.65} />
        <Ladder p={[-0.1, 0, -0.48]} r={[0.13, 0, 0.05]} />
        <Kendi p={[0.42 + Math.min(1, t / 0.8) * 0.36, 1.4 + Math.min(1, t / 0.72) * 1.0, -0.38]} s={0.58} />
        <Glow c="#ffd98a" p={[0.78, 2.62, -0.95]} s={0.2 + 0.03 * Math.sin(f * 0.18)} />
        <Kendi p={[-1.6, 0, -0.8]} s={1.3} /><Kendi p={[-1.2, 0, -0.45]} s={0.92} c={CLAY} />
        <LampHang p={[1.7, 3.2, -0.7]} f={f} />
        <Celemek p={[-0.4, bob, -0.1]} />
        <FgKendi />
      </group>;
    case 'pelukkendi':
      return <group>
        <Sky f={f} />
        <Tex id="wall-warung" p={[0, 2.05, -2.1]} s={[8.4, 4.1]} draw={wallPaint('#fde3c8', GREEN, TERRA_D)} />
        <Floor id="floor-ubinwarung" draw={floorPaint('#ecd8b8', '#dcC098', '#b8845a', 8)} />
        <Sign text="WARUNG" p={[-0.3, 2.02, -1.95]} w={0.92} h={0.38} bg={GREEN_D} />
        {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? CREAM : GREEN} p={[-1.9 + i * 0.475, 2.52, -1.65]} s={[0.475, 0.05, 0.9]} r={[0.42, 0, 0]} />)}
        <group position={[1.45, 0, -1.05]}>
          <B c={BROWN} p={[0, 0.55, 0]} s={[1.5, 0.1, 0.8]} />
          {[[-0.65, -0.3], [0.65, -0.3], [-0.65, 0.3], [0.65, 0.3]].map(([lx, lz], k) => <B key={k} c={BROWN_D} p={[lx, 0.27, lz]} s={[0.07, 0.55, 0.07]} />)}
          {[-0.45, -0.1, 0.25].map((x, i) => <Kendi key={i} p={[x, 0.6, 0]} s={0.66} c={[TERRA, CLAY, TERRA_L][i]} />)}
          <C c="#3a9ad8" p={[0.55, 0.78, 0.1]} s={[0.13, 0.36, 0.13]} />
        </group>
        <group position={[-0.06 + Math.sin(f * 0.13) * 0.06, 0.82 + Math.sin(f * 0.17) * 0.05, -0.02]} scale={[0.95, 0.95, 0.95]}><Money p={[0, 0, 0]} r={[0, 0.15, 0.08]} /></group>
        {/* the last small jug hugged to her chest */}
        <Kendi p={[0.4, 0.6 + Math.sin(f * 0.1) * 0.03, 0.16]} s={0.8} />
        <Celemek p={[0.5, 0, -0.15]} />
        <Leaves f={f} n={5} />
        <FgKendi />
      </group>;
    case 'kebakaran':
      return <group>
        <Sky f={f} dawn />
        <Floor id="floor-kebakaran" draw={dirtPath('#8a6a4c', '#4a3420')} />
        {/* burning workshop behind */}
        <group position={[0.45, 0, -1.6]}>
          <B c="#7a5a40" p={[0, 1.1, 0]} s={[3.4, 2.2, 0.5]} />
          <Cone c="#5a3420" p={[0, 2.75, 0]} s={[2.5, 1.0, 1.0]} r={[0, Math.PI / 4, 0]} />
          <B c="#2c1c10" p={[-0.7, 0.85, 0.28]} s={[0.8, 1.7, 0.08]} />
          <Fire p={[-0.95, 0.12, 0.48]} f={f} big={1.95} />
          <Fire p={[0.8, 0.85, 0.42]} f={f + 9} big={1.55} />
          <Fire p={[0.05, 1.95, 0.38]} f={f + 4} big={1.3} />
        </group>
        {/* water arcs from neighbours' buckets */}
        {[[-0.38, 1.1], [-1.02, 1.05]].map(([x, y], a) => <group key={a}>
          {Array.from({length: 9}, (_, i) => { const u = ((f * 0.042 + i / 9 + a * 0.4) % 1);
            return <S key={i} c="#5ab8e8" p={[x + u * 1.3, y + Math.sin(u * Math.PI) * 0.85, -0.12]} s={[0.075, 0.075, 0.075]} />; })}
          <C c="#8a8f9a" p={[x - 0.18, 0.72, 0.05]} s={[0.2, 0.36, 0.2]} r={[0, 0, 0.7]} />
        </group>)}
        <Kendi p={[0.5, 0.78 + t * 0.6, 0.14]} s={0.92} />
        {Array.from({length: 9}, (_, i) => { const u = (f * 0.018 + i / 9) % 1;
          return <Glow key={i} c="#ffb36b" p={[-0.6 + i * 0.22 + Math.sin(f * 0.1 + i) * 0.12, 1.2 + u * 1.7, -0.9]} s={0.04 + u * 0.035} />; })}
        <Kendi p={[1.55, 0, -0.65]} s={1.1} /><Kendi p={[1.95, 0, -0.35]} s={0.8} c={CLAY} />
        <Celemek p={[0.72, bob, -0.15]} />
        <FgKendi />
      </group>;
    case 'insertukiran':
      return <group>
        <Tex id="wall-bengkel" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f7e3c2', TERRA, BROWN)} />
        <Floor id="floor-tanahkrem" draw={dirtPath('#d8b088', '#a8763e')} />
        <B c={BROWN} p={[0, 0.42, -0.75]} s={[3.0, 0.14, 0.85]} />
        <Tex id="ukiran-besar" p={[0, 1.12, -0.65]} s={[1.18, 1.3]} r={[0, 0, 0.015]} draw={ukiranTex} basic />
        <Kendi p={[-1.25, 0.5, -0.5]} s={1.0} r={[0, 0, 2.6]} />
        <group position={[1.28, 0.5, -0.5]} rotation={[0, f * 0.06, 0]}><Kendi p={[0, 0, 0]} s={0.95} c={TERRA_L} /><S c={CREAM} p={[0.26, 0.3, 0.08]} s={[0.07, 0.09, 0.07]} /></group>
        <Steam p={[0.7, 1.9, -0.5]} f={f} big={0.8} />
        <LampHang p={[0, 3.0, -0.6]} f={f} />
        <FgKendi />
      </group>;
    case 'insertbuku':
      return <group>
        <Tex id="wall-ruangrak" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f3ddba', CLAY, BROWN)} />
        <Floor id="floor-papanrak" draw={planks('#b8845a', '#a87448')} />
        <RakKendi p={[1.9, 0, -1.45]} fill={0.9} w={1.7} />
        <B c={BROWN} p={[0, 0.42, -0.75]} s={[3.0, 0.14, 0.85]} />
        <Tex id="buku-besar" p={[-0.18, 1.1, -0.65]} s={[1.1, 1.32]} r={[0, 0, -0.015]} draw={bukuTex} basic />
        <group position={[0.78, 0.5, -0.45]} rotation={[0, -f * 0.055, 0]}><Kendi p={[0, 0, 0]} s={1.05} /><S c={CREAM} p={[0.28, 0.32, 0.08]} s={[0.07, 0.09, 0.07]} /></group>
        <Steam p={[0.78, 1.35, -0.35]} f={f} big={0.75} />
        <LampHang p={[-0.4, 3.0, -0.6]} f={f} />
        <FgKendi />
      </group>;
    case 'datangsendiri': {
      const cx = t < 0.55 ? -1.35 + (1 - (1 - t / 0.55) * (1 - t / 0.55)) * 0.75 : -0.6;
      return <group>
        <Sky f={f} dawn />
        <Tex id="wall-fasad" p={[1.35, 1.9, -2.25]} s={[5.6, 3.8]} draw={wallPaint('#f7e3c2', TERRA, BROWN)} />
        <Cone c={TERRA_D} p={[1.35, 4.05, -2.15]} s={[2.6, 0.95, 1.1]} r={[0, Math.PI / 4, 0]} />
        <Floor id="floor-rumputfajar" draw={dirtPath('#7aa85a', '#4a7038')} />
        <Sign text="BENGKEL GERABAH" p={[0.05, 2.04, -2.05]} w={1.14} h={0.4} bg={TERRA_D} />
        <B c={BROWN_D} p={[1.55, 1.05, -2.12]} s={[0.9, 2.1, 0.1]} />
        <Glow c="#ffd98a" p={[2.35, 1.85, -2.05]} s={0.17} />
        <RakKendi p={[-1.95, 0, -1.3]} fill={0.9} w={1.5} />
        <Tree p={[-2.3, 0, -1.55]} s={1.05} c={GREEN_D} />
        <Kendi p={[0.16 - t * 0.34, 0.84 + Math.sin(t * Math.PI) * 0.16, 0.1]} s={0.95} />
        <Celemek p={[0.55, 0, -0.15]} />
        <Leaves f={f} n={5} />
        <FgKendi />
      </group>; }
    case 'bagikampung': {
      const cx = -1.3 + (1 - (1 - t) * (1 - t)) * 1.42;
      return <group>
        <Sky f={f} />
        {[[-2.25, '#fde8d8', TERRA_D], [2.3, '#e8f0dc', GREEN_D]].map(([x, wall, roof], i) => <group key={i} position={[x as number, 0, -1.9]}>
          <B c={wall as string} p={[0, 1.15, 0]} s={[1.7, 2.3, 0.6]} />
          <Cone c={roof as string} p={[0, 2.75, 0]} s={[1.35, 0.85, 0.9]} r={[0, Math.PI / 4, 0]} />
          <B c={BROWN} p={[0, 0.75, 0.32]} s={[0.55, 1.5, 0.06]} />
          <B c="#bfe8fa" p={[-0.5, 1.55, 0.32]} s={[0.42, 0.55, 0.05]} />
          <B c="#bfe8fa" p={[0.52, 1.55, 0.32]} s={[0.42, 0.55, 0.05]} />
          <Kendi p={[0.62, 0, 0.55]} s={0.8} />
        </group>)}
        <Floor id="floor-jalankampung" draw={dirtPath('#c8a878', '#8a6a48')} />
        <B c="#9a8468" p={[0, 0.05, -0.15]} s={[6.8, 0.1, 1.9]} />
        {/* stack of jugs carried on her back + one in front */}
        <group position={[cx - 0.36, 0.72 + bob, -0.3]}>
          <Kendi p={[0, 0, 0]} s={0.85} />
          <Kendi p={[0.05, 0.52, 0]} s={0.75} c={TERRA_L} />
          <Kendi p={[-0.02, 1.0, 0]} s={0.62} c={CLAY} />
        </group>
        <Kendi p={[cx + 0.42, 0.55 + bob, 0.12]} s={0.8} />
        <Kendi p={[0.82, 0.66 + Math.sin(f * 0.15) * 0.05, 0.05]} s={0.78} c={TERRA_L} />
        <Tree p={[-2.15, 0, -0.9]} s={1.0} /><Tree p={[2.2, 0, -0.85]} s={0.95} />
        {[-1.5, -0.9, 1.55].map((x, i) => <group key={i} position={[x, 0, 0.95]}>
          <B c={BROWN} p={[0, 0.32, 0]} s={[0.09, 0.64, 0.09]} />
          <PotPlant p={[0.18, 0, 0.05]} s={0.85} />
        </group>)}
        <Leaves f={f} n={8} />
      </group>; }
    case 'rakkosong':
      return <group>
        <Tex id="wall-bengkelmalam" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#5a4a5e', '#4a3a4e', '#33283a')} />
        <Floor id="floor-papanmalam" draw={planks('#7a5a3c', '#684a30')} />
        <WindowUnit p={[2.05, 2.3, -1.86]} w={1.0} h={1.35} curtain={TERRA_D} night />
        <RakKendi p={[0.45, 0, -1.35]} fill={0.04} w={2.65} />
        <Roda p={[0.34, 0, -0.32]} f={f} big={0.96} jug={0.72 + t * 0.55} />
        <group position={[Math.sin(f * 0.07) * 0.14, 0, 0]}><LampHang p={[0.3, 3.05, -0.55]} f={f} /></group>
        <Glow c="#ffd98a" p={[0.3 + Math.sin(f * 0.07) * 0.14, 2.72, -0.4]} s={0.36 + 0.025 * Math.sin(f * 0.2)} />
        <Celemek p={[-0.62, bob, -0.15]} />
        <FgKendi />
      </group>;
    default:
      return <group><Sky f={f} /><Floor id="floor-tanahkrem" draw={dirtPath('#d8b088', '#a8763e')} /></group>;
  }
};
export const SetAfter: React.FC<P> = () => null;
