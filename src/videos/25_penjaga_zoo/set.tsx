// Set: one shared stage redressed per shot into 9 physically different zoo places.
// Dominant palette SAVANNA GREEN + SAND YELLOW; golden only at the end. Dense layered
// sets, hero sign centre zone (margin >=8%), foreground props filling the bottom,
// secondary motion every shot (tail wag, water spray, leaves, birds, key swing).
// Animals are kit primitives: lion (orange mane, red collar, gold key), elephant, monkey.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '25_penjaga_zoo/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
const SAV = '#58b03a', SAV_D = '#357a24', SAND = '#f2d06b', SAND_D = '#d9a83e', CREAM = '#fdf6e0', BROWN = '#8a5a2e', MANE = '#e07a1e';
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

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = SAV_D, fg = '#ffffff', r}) => {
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
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2fb7e8'); gr.addColorStop(0.6, '#9fe4f4'); gr.addColorStop(1, '#fff3c0');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.95)';
  for (let i = 0; i < 7; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.4, s = 36 + R(i + 7) * 64;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.34, 0, 0, 7); g.fill(); } }
};
const skySunset = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5a3a8c'); gr.addColorStop(0.45, '#e85a7a'); gr.addColorStop(0.8, '#ffb36b'); gr.addColorStop(1, '#ffe9a0');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff3c8'; g.beginPath(); g.arc(w * 0.7, h * 0.6, h * 0.14, 0, 7); g.fill();
  g.fillStyle = 'rgba(90,58,140,.55)';
  for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(R(i + 5) * w, h * (0.12 + R(i + 9) * 0.3), 90 + R(i) * 90, 16, 0, 0, 7); g.fill(); }
};
const wallPaint = (base: string, stripe: string, low: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 86) { g.fillStyle = stripe; g.globalAlpha = 0.3; g.fillRect(x, 0, 34, h * 0.74); g.globalAlpha = 1; }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(60,50,30,${0.04 + R(i) * 0.08})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h * 0.7, 24 + R(i + 9) * 80, 10 + R(i + 3) * 30, 0, 0, 7); g.fill(); }
  g.fillStyle = low; g.fillRect(0, h * 0.74, w, h * 0.26);
};
const floorPaint = (c1: string, c2: string, line: string, n = 9) => (g: G, w: number, h: number) => {
  const rows = Math.round(n * h / w), tw = w / n, th = h / rows;
  for (let y = 0; y < rows; y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? c1 : c2; g.fillRect(x * tw, y * th, tw, th); }
  g.strokeStyle = line; g.lineWidth = 3;
  for (let x = 0; x <= n; x++) { g.beginPath(); g.moveTo(x * tw, 0); g.lineTo(x * tw, h); g.stroke(); }
  for (let y = 0; y <= rows; y++) { g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
};
const groundTex = (base: string, speck: string, tuft?: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 300; i++) { g.fillStyle = speck; g.globalAlpha = 0.12 + R(i) * 0.25;
    g.beginPath(); g.ellipse(R(i + 3) * w, R(i + 7) * h, 8 + R(i) * 42, 5 + R(i + 2) * 16, R(i) * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1;
  if (tuft) { g.strokeStyle = tuft; g.lineWidth = 5;
    for (let i = 0; i < 90; i++) { const x = R(i + 11) * w, y = R(i + 31) * h;
      for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + k * 9, y - 26 - R(i + k) * 22); g.stroke(); } } }
};
const posterSinga = (g: G, w: number, h: number) => {
  g.fillStyle = CREAM; g.fillRect(0, 0, w, h);
  g.strokeStyle = SAV_D; g.lineWidth = 14; g.strokeRect(12, 12, w - 24, h - 24);
  g.fillStyle = MANE; g.beginPath(); g.arc(w / 2, h * 0.42, h * 0.27, 0, 7); g.fill();
  g.fillStyle = '#f7d98a'; g.beginPath(); g.arc(w / 2, h * 0.42, h * 0.185, 0, 7); g.fill();
  g.fillStyle = '#241726';
  g.beginPath(); g.arc(w * 0.43, h * 0.38, 13, 0, 7); g.fill();
  g.beginPath(); g.arc(w * 0.57, h * 0.38, 13, 0, 7); g.fill();
  g.fillStyle = '#c8432a'; g.beginPath(); g.ellipse(w / 2, h * 0.47, 26, 17, 0, 0, 7); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 8; g.beginPath(); g.arc(w / 2, h * 0.5, h * 0.07, 0.25, Math.PI - 0.25); g.stroke();
  g.fillStyle = SAV_D; g.textAlign = 'center'; g.font = `bold ${h * 0.085}px Georgia,serif`;
  g.fillText('SINGA TUA', w / 2, h * 0.82, w * 0.84);
  g.fillStyle = '#c8432a'; g.font = `bold ${h * 0.07}px Georgia,serif`;
  g.fillText('OMPONG — JINAK', w / 2, h * 0.92, w * 0.84);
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
    return <S key={i} c={i % 2 ? SAV : SAND} p={[-2 + ((i * 0.61 + f * 0.008) % 4), 2.6 - u * 2.3, -0.6 + (i % 3) * 0.5]} s={[0.055, 0.03, 0.02]} r={[0, 0, f * 0.08 + i]} />; })}
</group>);
const Boots: React.FC<{p: V}> = ({p}) => (<group position={p}>
  <B c="#5a3a22" p={[-0.12, 0.06, 0.03]} s={[0.13, 0.12, 0.26]} />
  <B c="#5a3a22" p={[0.12, 0.06, 0.03]} s={[0.13, 0.12, 0.26]} />
</group>);
/** big gold key — the story object */
const Key: React.FC<{p: V; r?: V; s?: number}> = ({p, r, s = 1}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <Tor c="#f2c230" p={[0, 0.16, 0]} s={0.13} />
  <B c="#f2c230" p={[0, -0.08, 0]} s={[0.07, 0.34, 0.07]} />
  <B c="#e8a81e" p={[0.09, -0.16, 0]} s={[0.12, 0.06, 0.07]} />
  <B c="#e8a81e" p={[0.09, -0.26, 0]} s={[0.12, 0.06, 0.07]} />
</group>);
/** meat bucket the keeper carries */
const Bucket: React.FC<{p: V; meat?: boolean}> = ({p, meat = true}) => (<group position={p}>
  <C c="#7a8a94" p={[0, 0.26, 0]} s={[0.3, 0.52, 0.3]} />
  <C c="#5a6a74" p={[0, 0.53, 0]} s={[0.32, 0.06, 0.32]} />
  {meat && <><S c="#c83a3a" p={[-0.1, 0.58, 0.05]} s={[0.2, 0.13, 0.18]} />
    <S c="#e05a4a" p={[0.13, 0.6, -0.04]} s={[0.18, 0.12, 0.16]} />
    <C c={CREAM} p={[0.02, 0.68, 0.08]} s={[0.035, 0.3, 0.035]} r={[0, 0, 0.7]} /></>}
  <Tor c="#3a4a54" p={[0, 0.62, 0]} s={0.3} r={[0, 0, 0]} />
</group>);
/** big meat piece with bone */
const Meat: React.FC<{p: V; r?: V; s?: number}> = ({p, r, s = 1}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <S c="#c83a3a" p={[0, 0, 0]} s={[0.34, 0.27, 0.26]} />
  <S c="#e05a4a" p={[-0.16, 0.1, 0.08]} s={[0.2, 0.16, 0.16]} />
  <C c={CREAM} p={[0.34, 0.05, 0]} s={[0.045, 0.34, 0.045]} r={[0, 0, 1.25]} />
  <Glow c={CREAM} p={[0.48, 0.14, 0]} s={0.075} /><Glow c={CREAM} p={[0.48, -0.02, 0]} s={0.07} />
</group>);
const Acacia: React.FC<{p: V; s?: number; dark?: boolean}> = ({p, s = 1, dark}) => (<group position={p} scale={[s, s, s]}>
  <C c="#6a4a2a" p={[0, 0.85, 0]} s={[0.11, 1.7, 0.11]} r={[0, 0, 0.12]} />
  <C c="#6a4a2a" p={[0.42, 1.75, 0]} s={[0.07, 1.0, 0.07]} r={[0, 0, -0.65]} />
  <C c="#6a4a2a" p={[-0.4, 1.7, 0]} s={[0.07, 0.95, 0.07]} r={[0, 0, 0.6]} />
  <S c={dark ? '#2f6a3a' : SAV} p={[0, 2.25, 0]} s={[1.25, 0.34, 0.8]} />
  <S c={dark ? '#26582f' : SAV_D} p={[-0.75, 2.05, 0.1]} s={[0.7, 0.26, 0.55]} />
  <S c={dark ? '#2f6a3a' : '#6fc24a'} p={[0.78, 2.1, -0.05]} s={[0.72, 0.27, 0.55]} />
</group>);
const Rock: React.FC<{p: V; s?: number}> = ({p, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <S c="#b89878" p={[0, 0.32, 0]} s={[0.85, 0.42, 0.6]} />
  <S c="#a8845f" p={[0.55, 0.2, 0.15]} s={[0.5, 0.3, 0.45]} />
  <S c="#c8a888" p={[-0.5, 0.16, 0.1]} s={[0.45, 0.24, 0.4]} />
</group>);
const GrassTufts: React.FC<{f: number}> = ({f}) => (<group>
  {Array.from({length: 10}, (_, i) => <Cone key={i} c={i % 2 ? '#c9b84a' : SAV}
    p={[-2.5 + i * 0.55 + R(i) * 0.25, 0.12, -1.65 + (i % 2) * 0.5]}
    s={[0.12, 0.26, 0.12]} r={[0, 0, Math.sin(f * 0.06 + i * 1.7) * 0.09]} />)}
</group>);
/** vertical cage bars; fg = through-bars framing, bg = cage back fence */
const Bars: React.FC<{z: number; h?: number; gap?: number; c?: string; bottom?: boolean}> = ({z, h = 3.4, gap = 0.53, c = '#3a4a54', bottom = true}) => (<group>
  {Array.from({length: 11}, (_, i) => <C key={i} c={c} p={[-2.65 + i * gap, h / 2, z]} s={[0.045, h, 0.045]} />)}
  <B c={c} p={[0, h - 0.12, z]} s={[5.8, 0.09, 0.09]} />
  {bottom && <B c={c} p={[0, 0.35, z]} s={[5.8, 0.08, 0.08]} />}
</group>);
// ---------- animals ----------
type LionMode = 'side' | 'front' | 'sleep' | 'sit';
const Lion: React.FC<{p: V; s?: number; mode?: LionMode; f: number; mouth?: number; collar?: boolean; flip?: boolean; keyOff?: boolean}> =
({p, s = 1, mode = 'side', f, mouth = 0, collar = true, flip, keyOff}) => {
  const wag = Math.sin(f * 0.14) * 0.35;
  const chew = mouth > 0 ? mouth * (0.75 + Math.abs(Math.sin(f * 0.22)) * 0.45) : 0;
  if (mode === 'front') return (<group position={p} scale={[s, s, s]}>
    <S c={MANE} p={[0, 0, -0.12]} s={[0.78, 0.78, 0.4]} />
    <S c="#c86414" p={[0, 0.12, -0.2]} s={[0.86, 0.7, 0.32]} />
    <S c="#f7d98a" p={[0, 0, 0.08]} s={[0.52, 0.52, 0.36]} />
    <Glow c="#e8b86a" p={[-0.5, 0.52, 0.05]} s={0.14} /><Glow c="#e8b86a" p={[0.5, 0.52, 0.05]} s={0.14} />
    <S c="#241726" p={[-0.2, 0.16, 0.42]} s={[0.06, 0.075, 0.04]} /><S c="#241726" p={[0.2, 0.16, 0.42]} s={[0.06, 0.075, 0.04]} />
    <S c="#fdf0d0" p={[0, -0.2, 0.34]} s={[0.34, 0.24, 0.2]} />
    <S c="#c8432a" p={[0, -0.08, 0.5]} s={[0.13, 0.09, 0.07]} />
    {/* open toothless mouth: dark cavity + pink tongue, NO teeth */}
    <S c="#5a1a1a" p={[0, -0.34 - chew * 0.1, 0.42]} s={[0.24, 0.06 + chew * 0.2, 0.1]} />
    <S c="#e88aa0" p={[0, -0.4 - chew * 0.16, 0.46]} s={[0.15, 0.045 + chew * 0.05, 0.07]} />
    {collar && <><Tor c="#c8432a" p={[0, -0.72, 0.05]} s={0.42} r={[1.25, 0, 0]} />
      {!keyOff && <Key p={[0.18, -1.05, 0.3]} s={1.15} r={[0, 0, Math.sin(f * 0.1) * 0.12]} />}</>}
  </group>);
  const sleep = mode === 'sleep', sit = mode === 'sit';
  const bodyY = sleep ? 0.42 : sit ? 0.58 : 0.66;
  const headY = sleep ? 0.42 : sit ? 1.02 : 0.98;
  return (<group position={p} scale={[s * (flip ? -1 : 1), s, s]}>
    {/* tail */}
    <group position={[0.82, bodyY + 0.18, -0.05]} rotation={[0, 0, -0.7 + wag * 0.4]}>
      <C c="#e8b86a" p={[0.3, 0, 0]} s={[0.05, 0.65, 0.05]} r={[0, 0, 1.35]} />
      <Glow c={MANE} p={[0.62, 0.1, 0]} s={0.11} />
    </group>
    <S c="#eec27a" p={[0, bodyY, 0]} s={[0.88, 0.56, 0.52]} />
    <S c="#f7d98a" p={[-0.15, bodyY - 0.14, 0.18]} s={[0.62, 0.4, 0.36]} />
    {/* legs */}
    {[[-0.55, 0.22], [-0.55, -0.22], [0.58, 0.22], [0.58, -0.22]].map(([x, z], i) =>
      <group key={i}><C c="#e8b86a" p={[x, sleep ? 0.14 : 0.3, z]} s={[0.13, sleep ? 0.28 : 0.62, 0.13]} />
        <S c="#f7d98a" p={[x - 0.08, 0.07, z]} s={[0.17, 0.08, 0.14]} /></group>)}
    {/* mane + head facing -x */}
    <S c={MANE} p={[-0.78, headY, 0]} s={[0.52, 0.58, 0.5]} />
    <S c="#c86414" p={[-0.68, headY + 0.16, -0.08]} s={[0.5, 0.48, 0.42]} />
    <S c="#f7d98a" p={[-0.98, headY - 0.04, 0.06]} s={[0.36, 0.38, 0.36]} />
    <Glow c="#e8b86a" p={[-0.82, headY + 0.42, 0.18]} s={0.11} />
    {sleep
      ? <B c="#241726" p={[-1.08, headY + 0.06, 0.38]} s={[0.14, 0.025, 0.03]} r={[0, 0, -0.15]} />
      : <Glow c="#241726" p={[-1.08, headY + 0.08, 0.38]} s={0.045} />}
    <S c="#fdf0d0" p={[-1.22, headY - 0.2, 0.14]} s={[0.22, 0.16, 0.2]} />
    <S c="#c8432a" p={[-1.38, headY - 0.12, 0.2]} s={[0.09, 0.07, 0.06]} />
    <S c="#5a1a1a" p={[-1.24, headY - 0.32 - chew * 0.08, 0.2]} s={[0.16, 0.04 + chew * 0.13, 0.1]} />
    {chew > 0.15 && <S c="#e88aa0" p={[-1.3, headY - 0.4 - chew * 0.1, 0.22]} s={[0.11, 0.04, 0.06]} />}
    {collar && <><Tor c="#c8432a" p={[-0.66, headY - 0.34, 0.08]} s={0.34} r={[0.35, 0.5, 0]} />
      {!keyOff && <Key p={[-0.78, headY - 0.72, 0.34]} s={0.95} r={[0, 0, Math.sin(f * 0.1) * 0.12]} />}</>}
  </group>);
};
const Elephant: React.FC<{p: V; s?: number; f: number}> = ({p, s = 1, f}) => {
  const spray = (f % 46) / 46;
  const swing = Math.sin(f * 0.16) * 0.22;
  return (<group position={p} scale={[s, s, s]}>
    <S c="#9aa4b4" p={[0, 1.05, 0]} s={[1.05, 0.82, 0.72]} />
    <S c="#aab4c4" p={[-0.95, 1.25, 0.1]} s={[0.55, 0.58, 0.52]} />
    <S c="#8a94a8" p={[-0.72, 1.3, 0.42]} s={[0.34, 0.48, 0.1]} r={[0, 0.3, Math.sin(f * 0.08) * 0.08]} />
    {/* trunk raised, spraying */}
    <group position={[-1.28, 1.02, 0.18]} rotation={[0, 0, swing]}>
      <C c="#9aa4b4" p={[-0.14, 0.13, 0]} s={[0.15, 0.85, 0.15]} r={[0, 0, 0.35]} />
      <C c="#aab4c4" p={[-0.4, 0.6, 0.02]} s={[0.11, 0.7, 0.11]} r={[0, 0, -0.55]} />
    </group>
    {/* fat spray arc: trunk tip -> up -> down onto the keeper, big droplets + mist */}
    {Array.from({length: 30}, (_, i) => { const u = (spray + i / 30) % 1;
      return <Glow key={i} c={i % 3 ? '#4ac8f4' : '#bff0fa'}
        p={[-1.82 - u * 1.15 + (R(i) - 0.5) * 0.34, 1.98 + Math.sin(u * 3.14) * 0.62 - u * u * 1.55 + (R(i + 4) - 0.5) * 0.22, 0.3 + (R(i + 8) - 0.5) * 0.4]}
        s={0.05 + u * 0.075} />; })}
    <Cone c={CREAM} p={[-1.38, 0.92, 0.38]} s={[0.07, 0.5, 0.07]} r={[0, 0, 2.5]} />
    <Glow c="#241726" p={[-1.22, 1.42, 0.55]} s={0.05} />
    {[[-0.62, 0.34], [-0.62, -0.34], [0.66, 0.34], [0.66, -0.34]].map(([x, z], i) =>
      <C key={i} c="#8a94a8" p={[x, 0.42, z]} s={[0.24, 0.85, 0.24]} />)}
    <C c="#8a94a8" p={[1.08, 1.0, 0]} s={[0.05, 0.8, 0.05]} r={[0, 0, -0.25 + Math.sin(f * 0.12) * 0.15]} />
  </group>);
};
const Monkey: React.FC<{p: V; s?: number; f: number; hideHat?: boolean}> = ({p, s = 1, f, hideHat}) => {
  const bounce = Math.abs(Math.sin(f * 0.28)) * 0.14;
  return (<group position={[p[0], p[1] + bounce, p[2]]} scale={[s, s, s]}>
    <S c="#8a5a34" p={[0, 0.32, 0]} s={[0.34, 0.4, 0.3]} />
    <S c="#c89868" p={[0, 0.28, 0.2]} s={[0.24, 0.3, 0.16]} />
    <S c="#8a5a34" p={[0, 0.82, 0]} s={[0.32, 0.32, 0.3]} />
    <S c="#e8c898" p={[0, 0.78, 0.2]} s={[0.24, 0.22, 0.16]} />
    <Glow c="#c89868" p={[-0.34, 0.86, 0.05]} s={0.11} /><Glow c="#c89868" p={[0.34, 0.86, 0.05]} s={0.11} />
    <Glow c="#241726" p={[-0.1, 0.86, 0.36]} s={0.04} /><Glow c="#241726" p={[0.1, 0.86, 0.36]} s={0.04} />
    <S c="#a86a42" p={[0, 0.68, 0.34]} s={[0.13, 0.08, 0.07]} />
    {/* arms up holding the stolen hat */}
    <C c="#8a5a34" p={[-0.36, 0.72, 0.1]} s={[0.07, 0.55, 0.07]} r={[0, 0, 0.75]} />
    <C c="#8a5a34" p={[0.36, 0.72, 0.1]} s={[0.07, 0.55, 0.07]} r={[0, 0, -0.75]} />
    {!hideHat && <group position={[0, 1.32 + Math.sin(f * 0.28) * 0.05, 0.12]} rotation={[0, 0, Math.sin(f * 0.2) * 0.18]}>
      <C c="#e85a7a" p={[0, 0, 0]} s={[0.34, 0.04, 0.34]} />
      <S c="#e85a7a" p={[0, 0.06, 0]} s={[0.2, 0.13, 0.2]} />
      <C c="#f2c230" p={[0, 0.02, 0]} s={[0.21, 0.06, 0.21]} />
    </group>}
    {/* tail curl */}
    <Tor c="#8a5a34" p={[0.42, 0.42, -0.05]} s={0.26} r={[0, 0.4, 0]} />
    <C c="#8a5a34" p={[-0.2, 0.02, 0.15]} s={[0.08, 0.4, 0.08]} r={[0.9, 0, 0.3]} />
    <C c="#8a5a34" p={[0.2, 0.02, 0.15]} s={[0.08, 0.4, 0.08]} r={[0.9, 0, -0.3]} />
  </group>);
};
const LampHang: React.FC<{p: V; f: number; c?: string}> = ({p, f, c = SAV_D}) => (<group position={p}>
  <C c="#24382e" p={[0, 0.42, 0]} s={[0.025, 0.85, 0.025]} />
  <Cone c={c} p={[0, 0, 0]} s={[0.36, 0.28, 0.36]} />
  <Glow c="#ffd98a" p={[0, -0.14, 0.03]} s={0.13 + 0.012 * Math.sin(f * 0.2)} />
</group>);
// ---------- place shells ----------
const Sky: React.FC<{f: number; sunset?: boolean}> = ({f, sunset}) => (<group>
  <Tex id={sunset ? 'sky-sunset-zoo' : 'sky-day-zoo'} p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={sunset ? skySunset : skyDay} basic />
  {!sunset && <><Glow c="#ffd98a" p={[2.7, 3.8, -3.3]} s={0.42} /><Glow c="#fff3c8" p={[2.7, 3.8, -3.25]} s={0.3} /></>}
  <Birds f={f} />
</group>);
const Floor: React.FC<{id: string; draw: (g: G, w: number, h: number) => void}> = ({id, draw}) =>
  <Tex id={id} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={draw} />;
/** lion cage interior shell: sand, rocks, acacia, back bars, dry grass */
const CageIn: React.FC<{f: number; sign?: string; signX?: number}> = ({f, sign, signX = 0}) => (<group>
  <Sky f={f} />
  <S c={SAV} p={[-3.1, 0.7, -2.9]} s={[1.9, 1.0, 0.7]} />
  <S c={SAV_D} p={[3.2, 0.6, -2.9]} s={[1.8, 0.9, 0.7]} />
  <Floor id="floor-pasir" draw={groundTex('#eed27a', '#c9a84a', '#a8a83a')} />
  <Bars z={-2.25} h={3.6} gap={0.62} c="#4a5a64" />
  <Acacia p={[-2.35, 0, -1.55]} s={1.05} />
  <Rock p={[2.15, 0, -1.5]} s={1.15} />
  <GrassTufts f={f} />
  {sign && <Sign text={sign} p={[signX, 1.78, -2.0]} w={1.12} h={0.42} bg={SAV_D} />}
  <Leaves f={f} n={5} />
</group>);
const FgSand: React.FC = () => (<group>
  <Rock p={[-1.7, 0, 0.95]} s={0.6} />
  <Rock p={[1.85, 0, 1.0]} s={0.5} />
  {Array.from({length: 12}, (_, i) => <Cone key={i} c={i % 2 ? '#c9b84a' : SAV}
    p={[-2.4 + i * 0.44 + R(i + 30) * 0.2, 0.045, 0.5 + (i % 3) * 0.18]} s={[0.07, 0.1, 0.07]} />)}
  {Array.from({length: 8}, (_, i) => <Glow key={'fl' + i} c={['#e85a7a', '#f2c230', '#ffffff'][i % 3]}
    p={[-2.1 + i * 0.6 + R(i + 50) * 0.3, 0.09, 0.65 + (i % 2) * 0.2]} s={0.04} />)}
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t, lf} = shotAt(f);
  const bob = Math.abs(Math.sin(lf * 0.32)) * 0.05;
  const ease = 1 - (1 - t) * (1 - t);
  switch (name) {
    case 'terkunci':
      return <group>
        <CageIn f={f} sign="KANDANG SINGA" />
        <Lion p={[0.82, 0, -1.25]} s={0.95} f={f} mouth={0.35 + t * 0.5} />
        <Boots p={[-0.45, 0, -0.25]} />
        <Bucket p={[-1.25, 0, 0.35]} />
        <Bars z={0.95} gap={0.82} bottom={false} />
        <FgSand />
      </group>;
    case 'singaecu': {
      const mouth = t < 0.3 ? t / 0.3 : t > 0.78 ? Math.max(0, (1 - t) / 0.22) : 1;
      return <group>
        <CageIn f={f} />
        <Lion p={[0, 1.22, -0.7]} s={1.12} mode="front" f={f} mouth={mouth} />
        <Rock p={[-1.7, 0, 0.7]} s={0.5} /><Rock p={[1.75, 0, 0.65]} s={0.45} />
      </group>; }
    case 'jeruji':
      return <group>
        <CageIn f={f} sign="TERKUNCI!" />
        <Lion p={[1.25, 0, -1.45]} s={0.9} mode="sit" f={f} mouth={0.25} />
        <Boots p={[-0.15, 0, -0.25]} />
        <Bucket p={[-1.35, 0, 0.3]} />
        <Bars z={0.8} gap={0.82} bottom={false} />
        <FgSand />
      </group>;
    case 'gerbang': {
      const cx = t < 0.72 ? -1.28 + (t / 0.72) * 1.63 : 0.35 + (t - 0.72) * 0.36;
      return <group>
        <Sky f={f} />
        <Floor id="floor-paving-zoo" draw={floorPaint('#e8d9a8', '#d9c48a', '#a88a54', 8)} />
        {/* gate arch */}
        <B c={SAV_D} p={[-1.85, 1.55, -1.7]} s={[0.55, 3.1, 0.55]} />
        <B c={SAV_D} p={[1.85, 1.55, -1.7]} s={[0.55, 3.1, 0.55]} />
        <B c={SAND} p={[0, 2.62, -1.7]} s={[4.3, 0.62, 0.6]} />
        <Sign text="KEBUN BINATANG" p={[0, 2.58, -1.36]} w={2.05} h={0.5} bg={SAV_D} />
        {[-1.85, 1.85].map((x, i) => <group key={i} position={[x, 3.32, -1.6]} rotation={[0, 0, Math.sin(f * 0.18 + i * 2) * 0.22]}>
          <B c={i ? "#e85a24" : SAV} p={[0.22, 0, 0]} s={[0.46, 0.24, 0.03]} /></group>)}
        <Glow c={MANE} p={[-1.85, 3.05, -1.6]} s={0.28} /><Glow c={MANE} p={[1.85, 3.05, -1.6]} s={0.28} />
        <S c="#f7d98a" p={[-1.85, 3.05, -1.42]} s={[0.17, 0.17, 0.12]} />
        <S c="#f7d98a" p={[1.85, 3.05, -1.42]} s={[0.17, 0.17, 0.12]} />
        {/* open iron gates + fence */}
        <group position={[-1.55, 0, -1.55]} rotation={[0, 0.85, 0]}>
          {Array.from({length: 5}, (_, i) => <C key={i} c="#3a4a54" p={[i * 0.3, 1.05, 0]} s={[0.04, 2.1, 0.04]} />)}
          <B c="#3a4a54" p={[0.6, 2.05, 0]} s={[1.35, 0.08, 0.08]} />
        </group>
        <group position={[1.55, 0, -1.55]} rotation={[0, -0.85, 0]}>
          {Array.from({length: 5}, (_, i) => <C key={i} c="#3a4a54" p={[-i * 0.3, 1.05, 0]} s={[0.04, 2.1, 0.04]} />)}
          <B c="#3a4a54" p={[-0.6, 2.05, 0]} s={[1.35, 0.08, 0.08]} />
        </group>
        <Acacia p={[-2.7, 0, -1.1]} s={0.95} /><Acacia p={[2.75, 0, -1.0]} s={0.85} />
        <Bucket p={[cx + 0.52, 0.05 + bob, 0.05]} />
        <Key p={[cx - 0.42, 0.62 + bob, 0.15]} s={0.85} r={[0, 0, Math.sin(f * 0.22) * 0.3]} />
        <Leaves f={f} n={6} />
      </group>; }
    case 'gajah':
      return <group>
        <Sky f={f} />
        <S c={SAV} p={[-3.1, 0.7, -2.9]} s={[1.9, 1.0, 0.7]} />
        <Floor id="floor-rumput-gajah" draw={groundTex('#7ec83a', '#4a8a2a', '#357a24')} />
        <Bars z={-2.3} h={3.2} gap={0.85} c="#6a7a84" />
        <Sign text="GAJAH" p={[-0.15, 1.86, -2.0]} w={0.95} h={0.42} bg={SAV_D} />
        {/* pond */}
        <C c="#2fb7e8" p={[1.35, 0.06, 0.55]} s={[1.25, 0.1, 0.8]} />
        <C c="#9fe4f4" p={[1.1, 0.12, 0.5]} s={[0.7, 0.05, 0.42]} />
        <Elephant p={[0.92, 0, -1.2]} s={0.92} f={f} />
        {/* hay bales */}
        <C c="#e8c85a" p={[-1.95, 0.34, -0.9]} s={[0.36, 0.68, 0.36]} r={[Math.PI / 2, 0, 0]} />
        <C c="#d9b84a" p={[-1.45, 0.3, -1.25]} s={[0.32, 0.6, 0.32]} r={[Math.PI / 2, 0, 0.4]} />
        <Acacia p={[2.65, 0, -1.6]} s={1.0} />
        <Boots p={[t < 0.45 ? -0.7 : -0.97, 0, t < 0.45 ? -0.2 : -0.05]} />
        <Bucket p={[-1.5, 0, 0.35]} />
        {t < 0.5 && <Meat p={[-0.22, 0.82 + Math.sin(f * 0.15) * 0.03, 0.02]} s={0.55} />}
        {t >= 0.45 && <group>{Array.from({length: 14}, (_, i) => { const u = ((f * 0.09 + i / 14) % 1);
          return <Glow key={i} c="#bff0fa" p={[-0.95 + Math.cos(i * 2.4) * (0.16 + u * 0.3), 1.35 - u * 0.85, 0.12 + Math.sin(i * 2.4) * 0.16]} s={0.045 + u * 0.04} />; })}
          <C c="#2fb7e8" p={[-0.95, 0.05, 0.25]} s={[0.55, 0.07, 0.4]} /></group>}
        <Leaves f={f} n={5} />
      </group>;
    case 'monyet':
      return <group>
        <Sky f={f} />
        <Floor id="floor-daun" draw={groundTex('#4a9a34', '#2f6a24', '#6fc24a')} />
        {/* dense canopy backdrop */}
        {Array.from({length: 9}, (_, i) => <S key={i} c={i % 2 ? SAV_D : '#2f6a3a'}
          p={[-3 + i * 0.75, 2.9 + R(i) * 0.7, -2.4]} s={[0.85, 0.7, 0.55]} />)}
        <Bars z={-2.15} h={3.0} gap={0.8} c="#5a6a74" />
        <Sign text="MONYET" p={[-0.58, 1.88, -1.9]} w={1.0} h={0.42} bg="#e07a1e" />
        {/* climbing frame: poles, branch, ropes, tyre swing */}
        <C c="#6a4a2a" p={[0.15, 0.95, -1.25]} s={[0.09, 1.9, 0.09]} />
        <C c="#6a4a2a" p={[1.75, 0.95, -1.25]} s={[0.09, 1.9, 0.09]} />
        <C c="#7a5a34" p={[0.95, 1.72, -1.25]} s={[0.08, 1.9, 0.08]} r={[0, 0, Math.PI / 2]} />
        <C c="#a8845a" p={[0.45, 1.55, -1.1]} s={[0.03, 1.1, 0.03]} r={[0, 0, Math.sin(f * 0.09) * 0.14]} />
        <Tor c="#3a3a44" p={[0.45 + Math.sin(f * 0.09) * 0.16, 0.92, -1.05]} s={0.3} />
        <Monkey hideHat={t > 0.52} s={0.9} f={f}
          p={t < 0.52 ? [1.0, 1.74, -1.1] : t < 0.75 ? [1.0 + (t - 0.52) * 3.4, 1.74 + Math.sin((t - 0.52) / 0.23 * 3.14) * 0.55, -1.25]
            : [1.78 + (t - 0.75) * 2.2, 2.35 + (t - 0.75) * 1.6, -1.5]} />
        {/* stolen hat drops from the fleeing monkey back onto the visitor head */}
        {t > 0.52 && (() => { const u = Math.min(1, (t - 0.52) / 0.3);
          return <group position={[1.0 - u * 0.45, 2.95 - u * u * 1.42, -0.75 + u * 0.35]} rotation={[0, 0, (1 - u) * Math.sin(f * 0.3) * 0.5]}>
            <C c="#e85a7a" p={[0, 0, 0]} s={[0.32, 0.04, 0.32]} />
            <S c="#e85a7a" p={[0, 0.06, 0]} s={[0.19, 0.13, 0.19]} />
            <C c="#f2c230" p={[0, 0.02, 0]} s={[0.2, 0.06, 0.2]} /></group>; })()}
        {/* bananas */}
        <group position={[-1.85, 0.55, -0.7]}>
          <B c="#7a4a22" p={[0, -0.3, 0]} s={[0.7, 0.5, 0.55]} />
          {[-0.18, 0, 0.18].map((x, i) => <Cone key={i} c="#f2d06b" p={[x, 0.12, 0.1]} s={[0.09, 0.42, 0.09]} r={[0.4, 0, x * 1.6]} />)}
        </group>
        <Acacia p={[-2.6, 0, -1.3]} s={0.9} dark />
        <Boots p={[t < 0.5 ? -0.95 + t * 1.6 : -0.12, 0, -0.15]} />
        <Bucket p={[-1.55, 0, 0.4]} />
        <Leaves f={f} n={8} />
      </group>;
    case 'kunciluar': {
      const fall = Math.min(1, t * 1.6);
      return <group>
        <Sky f={f} />
        <Floor id="floor-plaza" draw={floorPaint('#e8d9a8', '#d9c48a', '#a88a54', 8)} />
        <Tex id="floor-pasir-in" p={[0.9, 0.03, -1.35]} s={[4.6, 2.2]} r={[-Math.PI / 2, 0, 0]}
          draw={groundTex('#eed27a', '#c9a84a', '#a8a83a')} />
        <Sign text="SINGA — AWAS!" p={[0, 1.92, -1.55]} w={1.22} h={0.44} bg="#c8432a" />
        <Rock p={[1.9, 0, -1.6]} s={1.0} />
        <Lion p={[1.75, 0.3, -1.75]} s={0.78} mode="sleep" f={f} />
        <Acacia p={[-2.5, 0, -1.4]} s={0.95} />
        {/* cage fence between keeper (outside) and the fallen key (inside) */}
        <Bars z={-0.62} h={3.3} gap={0.58} />
        <Key p={[0.5, 1.5 - fall * 1.22, -0.95]} s={1.05} r={[0, 0, fall * 1.2 + Math.sin(f * 0.3) * (1 - fall) * 0.4]} />
        {fall >= 1 && <Glow c="#fff3c8" p={[0.5, 0.32, -0.85]} s={0.09 + Math.sin(f * 0.35) * 0.03} />}
        <Boots p={[-0.8, 0, -0.15]} />
        <Bucket p={[-1.55, 0, 0.4]} />
        <FgSand />
      </group>; }
    case 'merangkak': {
      const cx = t < 0.8 ? -1.08 + (t / 0.8) * 1.36 : 0.28 + (t - 0.8) * 0.5;
      return <group>
        <CageIn f={f} />
        <Rock p={[1.7, 0, -1.5]} s={1.25} />
        {t < 0.58
          ? <Lion p={[1.6, 0.42, -1.55]} s={0.88} mode="sleep" f={f} />
          : <Lion p={[1.45, 0.25, -1.45]} s={0.9} mode="sit" f={f} mouth={0.25 + (t - 0.58) * 1.6} />}
        <Sign text="ssst..." p={[0.72, 1.82, -1.85]} w={0.78} h={0.38} bg={CREAM} fg={SAV_D} r={[0, 0, -0.05]} />
        <Key p={[0.82, 0.3, -0.42]} s={1.15} r={[0, 0, 1.15]} />
        <Glow c="#fff3c8" p={[0.82, 0.44, -0.34]} s={0.085 + Math.sin(f * 0.35) * 0.025} />
        <Bucket p={[-1.75, 0, 0.45]} />
        <FgSand />
      </group>; }
    case 'sentuhkunci': {
      const doorA = -0.15 - t * 0.95;
      return <group>
        <CageIn f={f} />
        <Lion p={[1.7, 0.35, -1.7]} s={0.82} mode="sleep" f={f} />
        {/* iron door behind him swinging shut */}
        <group position={[1.15, 0, -1.35]}>
          <B c="#3a4a54" p={[0, 1.35, -0.06]} s={[1.25, 2.7, 0.1]} />
          <mesh position={[0, 1.35, 0.01]}><planeGeometry args={[1.05, 2.5]} /><meshBasicMaterial color="#ffe9b8" toneMapped={false} /></mesh>
          <group position={[-0.52, 0, 0.08]} rotation={[0, doorA, 0]}>
            {Array.from({length: 4}, (_, i) => <C key={i} c="#2f3e48" p={[0.16 + i * 0.28, 1.3, 0]} s={[0.045, 2.6, 0.045]} />)}
            <B c="#2f3e48" p={[0.52, 2.45, 0]} s={[1.1, 0.1, 0.08]} />
            <B c="#2f3e48" p={[0.52, 0.35, 0]} s={[1.1, 0.1, 0.08]} />
            <Glow c="#f2c230" p={[0.95, 1.25, 0.08]} s={0.09} />
          </group>
        </group>
        <Key p={[0.42, 0.32, -0.42]} s={1.15} r={[0, 0, 1.1]} />
        <Glow c="#fff3c8" p={[0.42, 0.48, -0.34]} s={0.09 + Math.sin(f * 0.4) * 0.03} />
        <Boots p={[-0.25, 0, -0.2]} />
        <Bucket p={[-1.5, 0, 0.4]} />
        <FgSand />
      </group>; }
    case 'pintuslam': {
      const shake = t < 0.25 ? Math.sin(f * 1.6) * 0.03 * (1 - t * 4) : 0;
      return <group>
        <CageIn f={f} />
        <group position={[shake, 0, 0]}>
          {/* ECU iron door panel filling the frame */}
          <B c="#2f3e48" p={[0, 1.35, -0.95]} s={[2.5, 3.1, 0.14]} />
          {Array.from({length: 7}, (_, i) => <C key={i} c="#54646e" p={[-1.05 + i * 0.35, 1.35, -0.8]} s={[0.06, 2.9, 0.06]} />)}
          <B c="#54646e" p={[0, 2.62, -0.8]} s={[2.4, 0.14, 0.1]} />
          <B c="#54646e" p={[0, 0.35, -0.8]} s={[2.4, 0.14, 0.1]} />
          <B c="#54646e" p={[0, 1.5, -0.8]} s={[2.4, 0.11, 0.1]} />
          {/* big padlock clicked shut */}
          <group position={[0.42, 1.08, -0.55]} rotation={[0, 0, shake * 3]}>
            <Tor c="#8a8f9a" p={[0, 0.34, 0]} s={0.24} />
            <B c="#f2c230" p={[0, 0, 0]} s={[0.62, 0.56, 0.24]} />
            <B c="#e8a81e" p={[0, 0.2, 0.13]} s={[0.63, 0.12, 0.02]} />
            <Glow c="#5a4028" p={[0, 0.02, 0.14]} s={0.085} />
            <B c="#5a4028" p={[0, -0.13, 0.14]} s={[0.07, 0.16, 0.03]} />
          </group>
          <Key p={[-0.62, 0.62, -0.5]} s={1.0} r={[0, 0, 0.5]} />
        </group>
        <Sign text="TERKUNCI DARI LUAR" p={[0, 1.98, -0.72]} w={1.32} h={0.42} bg="#c8432a" />
        <FgSand />
      </group>; }
    case 'panjat':
      return <group>
        <CageIn f={f} />
        <Bars z={-0.78} h={3.7} gap={0.58} />
        {[0.42, 0.92, 1.42, 1.92].map((y, i) => <B key={i} c="#2f3e48" p={[-0.38, y, -0.72]} s={[1.15, 0.07, 0.07]} />)}
        <Lion p={[1.15, 0, -1.45]} s={0.95} f={f} mouth={0.6 + Math.sin(f * 0.1) * 0.35} />
        <Sign text="TOLONG!" p={[0.15, 1.66, -1.7]} w={0.8} h={0.4} bg="#c8432a" r={[0, 0, 0.05]} />
        <Bucket p={[-1.6, 0, 0.45]} />
        <FgSand />
      </group>;
    case 'loket':
      return <group>
        <Sky f={f} />
        <Floor id="floor-plaza2" draw={floorPaint('#e8d9a8', '#d9c48a', '#a88a54', 8)} />
        {/* ticket booth */}
        <group position={[0.55, 0, -1.45]}>
          <B c="#e07a1e" p={[0, 1.05, 0]} s={[2.0, 2.1, 0.7]} />
          <Cone c={SAV_D} p={[0, 2.5, 0]} s={[1.55, 0.85, 0.95]} r={[0, Math.PI / 4, 0]} />
          <mesh position={[0, 1.45, 0.37]}><planeGeometry args={[1.35, 0.85]} /><meshBasicMaterial color="#bff0fa" toneMapped={false} /></mesh>
          <B c="#7a4a22" p={[0, 0.92, 0.42]} s={[1.7, 0.09, 0.35]} />
          <Sign text="LOKET TIKET" p={[0, 1.95, 0.42]} w={1.18} h={0.38} bg={SAV_D} />
          <group position={[0.75, 2.95, 0]} rotation={[0, 0, Math.sin(f * 0.2) * 0.25]}><B c="#e85a24" p={[0.2, 0, 0]} s={[0.42, 0.22, 0.03]} /></group>
          <Sign text="Rp25rb" p={[-0.62, 1.45, 0.4]} w={0.62} h={0.4} bg={CREAM} fg="#c8432a" r={[0, 0, -0.06]} />
        </group>
        <Acacia p={[-2.5, 0, -1.3]} s={0.95} />
        {/* queue rope */}
        {[-1.9, -1.15, -0.4].map((x, i) => <group key={i}>
          <C c="#8a8f9a" p={[x, 0.42, -0.75]} s={[0.04, 0.85, 0.04]} />
          <Glow c="#f2c230" p={[x, 0.88, -0.75]} s={0.06} />
        </group>)}
        <B c="#c8432a" p={[-1.15, 0.78, -0.75]} s={[1.55, 0.05, 0.05]} r={[0, 0, 0.04]} />
        <Leaves f={f} n={6} />
        <FgSand />
      </group>;
    case 'klinik':
      return <group>
        <Tex id="wall-klinik" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#eef7e8', SAV, '#7ab84a')} />
        <Floor id="floor-keramik-klinik" draw={floorPaint('#e8f4e0', '#b8dcb0', '#7ab84a', 9)} />
        <Sign text="KLINIK HEWAN" p={[0, 2.12, -1.82]} w={1.5} h={0.44} bg={SAV_D} />
        <Tex id="poster-singa" p={[1.28, 1.6, -1.84]} s={[0.88, 1.1]} r={[0, 0, 0.03]} draw={posterSinga} basic />
        {/* exam table with a small monkey patient */}
        <group position={[1.32, 0, -0.95]}>
          <B c="#dfe8ee" p={[0, 0.78, 0]} s={[1.5, 0.1, 0.75]} />
          {[[-0.65, -0.3], [0.65, -0.3], [-0.65, 0.3], [0.65, 0.3]].map(([x, z], i) =>
            <B key={i} c="#8a9aa4" p={[x, 0.38, z]} s={[0.07, 0.76, 0.07]} />)}
          <Monkey hideHat p={[-0.12 + Math.sin(f * 0.07) * 0.18, 0.83 + Math.abs(Math.sin(f * 0.3)) * 0.09, 0]} s={0.62} f={f + 20} />
          <C c="#e85a7a" p={[0.45, 0.95, 0.15]} s={[0.09, 0.26, 0.09]} />
        </group>
        {/* medicine shelves */}
        <group position={[-1.95, 1.6, -1.78]}>
          {[0, 0.62].map((y, i) => <B key={i} c="#7a4a22" p={[0, y, 0]} s={[1.5, 0.07, 0.34]} />)}
          {Array.from({length: 10}, (_, i) => <group key={i} position={[-0.62 + (i % 5) * 0.31, 0.2 + Math.floor(i / 5) * 0.62, 0.04]}>
            <C c={[SAV, '#e85a24', '#2fb7e8', '#f2c230', '#e85a7a'][i % 5]} p={[0, 0, 0]} s={[0.1, 0.34, 0.1]} />
            <C c="#5a3616" p={[0, 0.2, 0]} s={[0.11, 0.06, 0.11]} />
          </group>)}
        </group>
        {/* stethoscope: earpiece on nurse -> tube -> chestpiece pressed to monkey, then raised */}
        {(() => { const nx = t < 0.3 ? -0.55 + (t / 0.3) * 0.73 : t < 0.62 ? 0.18 : 0.18 - (t - 0.62) * 0.6;
          const press = t > 0.3 && t < 0.62;
          const cxp = press ? 1.08 + Math.sin(f * 0.07) * 0.16 : nx + 0.42;
          const cyp = press ? 1.08 + Math.abs(Math.sin(f * 0.3)) * 0.08 : 0.98;
          return <group>
            <C c="#c8432a" p={[nx + 0.12, 1.02, -0.12]} s={[0.03, 0.34, 0.03]} r={[0, 0, 0.5]} />
            <C c="#3a3a44" p={[(nx + 0.25 + cxp) / 2, (0.92 + cyp) / 2, -0.3]} s={[0.026, Math.hypot(cxp - nx - 0.25, cyp - 0.92), 0.026]}
              r={[0, 0, Math.atan2(cxp - nx - 0.25, cyp - 0.92)]} />
            <C c="#dfe8ee" p={[cxp, cyp, -0.45]} s={[0.11, 0.05, 0.11]} r={[Math.PI / 2, 0, 0]} />
            <Glow c="#f2c230" p={[cxp, cyp, -0.38]} s={0.05} />
          </group>; })()}
        <LampHang p={[-0.9, 3.15, -0.7]} f={f} />
        <Bucket p={[-1.5, 0, 0.5]} meat={false} />
      </group>;
    case 'singajinak':
      return <group>
        <CageIn f={f} />
        <Lion p={[1.05 - t * 0.45, 0, -1.05]} s={0.98} mode="sit" f={f} mouth={0.12 + t * 0.25} />
        <Sign text="JINAK?" p={[-0.2, 1.88, -1.9]} w={0.88} h={0.42} bg={CREAM} fg={SAV_D} r={[0, 0, -0.04]} />
        <Boots p={[-0.75, 0, -0.2]} />
        <Bucket p={[-1.55, 0, 0.4]} />
        <FgSand />
      </group>;
    case 'kalungecu':
      return <group>
        <CageIn f={f} />
        <Lion p={[0, 1.8, -0.75]} s={1.08} mode="front" f={f} mouth={0.18} />
        <Sign text="KUNCI CADANGAN" p={[0, 2.22, -1.5]} w={1.5} h={0.42} bg="#c8432a" />
        <Glow c="#fff3c8" p={[0.2, 0.82, -0.3]} s={0.09 + Math.sin(f * 0.35) * 0.03} />
        <FgSand />
      </group>;
    case 'berimakan':
      return <group>
        <CageIn f={f} />
        <Lion p={[0.85 - t * 0.3, 0, -0.95]} s={0.95} f={f} mouth={0.85} />
        <Boots p={[-0.8, 0, -0.2]} />
        <Meat p={[-0.22 + Math.sin(f * 0.5) * 0.02, 0.82, -0.3]} s={0.8} />
        <Bucket p={[-1.6, 0, 0.45]} meat={false} />
        <FgSand />
      </group>;
    case 'mulutecu':
      return <group>
        <CageIn f={f} />
        <Lion p={[0, 1.52, -0.72]} s={1.38} mode="front" f={f} mouth={0.9} collar={false} />
        {/* keeper palm + sleeve under the meat */}
        <group position={[0.28, 0.42, -0.18]}>
          <B c="#c9b078" p={[-0.42, -0.12, -0.05]} s={[0.62, 0.2, 0.24]} r={[0, 0, 0.35]} />
          <S c="#f0d2b6" p={[0, 0.02, 0.05]} s={[0.3, 0.11, 0.26]} />
        </group>
        <Meat p={[0.22, 0.66, -0.12]} s={1.15} />
        <Sign text="OMPONG!" p={[-0.68, 2.08, -1.55]} w={0.98} h={0.42} bg={CREAM} fg="#c8432a" r={[0, 0, -0.05]} />
        <FgSand />
      </group>;
    case 'lepaskunci': {
      // Lion asleep right with collar; keeper takes the key off (key visibly travels to his
      // hand), crosses to the door left, unlocks (padlock), door SWINGS wide, he steps out.
      const doorA = -0.08 - Math.min(1, Math.max(0, (t - 0.62) / 0.18)) * 1.5;
      const kx = t < 0.18 ? 0.92 : t < 0.3 ? 0.92 - (t - 0.18) / 0.12 * 0.3
        : t < 0.48 ? 0.62 - (t - 0.3) / 0.18 * 1.05 : t < 0.72 ? -0.72 : -0.35 + (t - 0.72) * 1.2;
      const ky = t < 0.3 ? 0.72 : t < 0.48 ? 0.85 : t < 0.72 ? 1.0 : 0.95;
      return <group>
        <CageIn f={f} sign="BEBAS!" signX={0} />
        <Lion p={[1.5, 0.28, -1.35]} s={0.9} mode="sleep" f={f} keyOff={t >= 0.18} />
        <Rock p={[1.65, 0, -1.5]} s={1.1} />
        {/* door left, opening to the bright plaza */}
        <group position={[-1.0, 0, -1.35]}>
          <B c="#3a4a54" p={[0, 1.35, -0.06]} s={[1.25, 2.7, 0.1]} />
          <mesh position={[0, 1.35, 0.01]}><planeGeometry args={[1.05, 2.5]} /><meshBasicMaterial color="#fff3c0" toneMapped={false} /></mesh>
          <group position={[-0.52, 0, 0.08]} rotation={[0, doorA, 0]}>
            {Array.from({length: 4}, (_, i) => <C key={i} c="#2f3e48" p={[0.16 + i * 0.28, 1.3, 0]} s={[0.045, 2.6, 0.045]} />)}
            <B c="#2f3e48" p={[0.52, 2.45, 0]} s={[1.1, 0.1, 0.08]} />
            <B c="#2f3e48" p={[0.52, 0.35, 0]} s={[1.1, 0.1, 0.08]} />
            {t < 0.62 && <group position={[0.92, 1.02, 0.1]}>
              <Tor c="#8a8f9a" p={[0, 0.17, 0]} s={0.13} />
              <B c="#f2c230" p={[0, 0, 0]} s={[0.34, 0.3, 0.14]} />
              <Glow c="#5a4028" p={[0, 0, 0.08]} s={0.05} />
            </group>}
          </group>
        </group>
        <Key p={[kx, ky, -0.18]} s={1.25} r={[0, 0, Math.sin(f * 0.22) * 0.3]} />
        {t >= 0.18 && t < 0.34 && <Glow c="#fff3c8" p={[kx, ky + 0.18, -0.28]} s={0.09} />}
        <Bucket p={[-1.65, 0, 0.45]} meat={false} />
        <FgSand />
      </group>; }
    case 'suvenir':
      return <group>
        <Tex id="wall-suvenir" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f7ecd2', SAND, '#a8845a')} />
        <Floor id="floor-papan-suvenir" draw={floorPaint('#c89868', '#b8845a', '#7a5a34', 7)} />
        <Sign text="TOKO SUVENIR" p={[0, 2.14, -1.82]} w={1.55} h={0.44} bg="#e07a1e" />
        {/* shelves: lion plush nearly sold out */}
        <group position={[1.12, 0, -1.55]}>
          {[0.45, 1.15, 1.85].map((y, i) => <B key={i} c="#7a4a22" p={[0, y, 0]} s={[1.9, 0.07, 0.5]} />)}
          {[-0.92, 0.92].map((x, i) => <B key={i} c="#5a3616" p={[x, 1.15, 0]} s={[0.08, 2.3, 0.5]} />)}
          {Array.from({length: 5}, (_, i) => <group key={i} position={[-0.68 + (i % 3) * 0.62, 0.68 + Math.floor(i / 3) * 0.7, 0.08]}>
            <S c={MANE} p={[0, 0.1, 0]} s={[0.24, 0.24, 0.18]} />
            <S c="#f7d98a" p={[0, 0.1, 0.12]} s={[0.16, 0.16, 0.1]} />
            <S c="#eec27a" p={[0, -0.18, 0.02]} s={[0.2, 0.16, 0.15]} />
          </group>)}
          <Sign text="HABIS!" p={[0.3, 1.52, 0.3]} w={0.7} h={0.36} bg="#c8432a" r={[0, 0, -0.08]} />
        </group>
        {/* counter + till */}
        <group position={[-1.85, 0, -0.95]}>
          <B c="#8a5a2e" p={[0, 0.5, 0]} s={[1.3, 1.0, 0.65]} />
          <B c="#3a4a54" p={[0.25, 1.18, 0]} s={[0.5, 0.36, 0.45]} />
          <Sign text="Rp" p={[0.25, 1.2, 0.24]} w={0.34} h={0.26} bg="#bff0fa" fg={SAV_D} />
        </group>
        <LampHang p={[0.6, 3.15, -0.7]} f={f} c="#e07a1e" />
        <Boots p={[-0.55, 0, -0.2]} />
        <Bucket p={[-1.35, 0, 0.5]} meat={false} />
      </group>;
    case 'pulang': {
      const pu = Math.min(1, t / 0.55);
      const cx = -1.05 + (1 - (1 - pu) * (1 - pu)) * 1.15;
      return <group>
        <Sky f={f} sunset />
        <S c="#4a3468" p={[-2.8, 0.55, -2.7]} s={[1.9, 1.1, 0.7]} />
        <S c="#5a4078" p={[2.9, 0.5, -2.7]} s={[1.8, 1.0, 0.7]} />
        <Floor id="floor-senja-zoo" draw={groundTex('#8a6a58', '#5a4038', '#4a3468')} />
        <B c="#4a4048" p={[0, 0.05, -0.35]} s={[6.4, 0.1, 1.6]} />
        <B c="#ffe9a0" p={[0, 0.11, -0.35]} s={[6.4, 0.025, 0.1]} />
        <Acacia p={[-2.45, 0, -1.35]} s={1.15} dark />
        <Acacia p={[2.6, 0, -1.5]} s={0.95} dark />
        <group position={[0.78, 0, -1.15]} rotation={[0, 0, -0.04]}>
          <C c="#5a4028" p={[0, 0.75, 0]} s={[0.045, 1.5, 0.045]} />
          <Sign text="SAMPAI|BESOK" p={[0, 1.62, 0.03]} w={1.02} h={0.56} bg={SAND} fg="#5a4028" />
        </group>
        <Bucket p={[cx + 0.48, 0.18 + (t < 0.55 ? bob : 0), 0.12]} meat={false} />
        <Key p={[cx - 0.42, 0.62, 0.15]} s={0.85} r={[0, 0, Math.sin(f * 0.18) * 0.25]} />
        <Leaves f={f} n={6} />
        <FgSand />
      </group>; }
    default:
      return <group><Sky f={f} /><Floor id="floor-pasir" draw={groundTex('#eed27a', '#c9a84a')} /></group>;
  }
};
export const SetAfter: React.FC<P> = () => null;
