// Set: one shared stage redressed per shot into 8 physically different places.
// Dominant palette CANDY PINK + MINT + LEMON + GRAPE on school cream; bright day,
// warm kitchen, golden gate. DENSE layered sets (shelves/jars/posters/bunting fill
// the wall, tables/benches/candy piles fill the floor, fg candy framing the bottom —
// empty band <10%), hero sign centre-zone (margin >=8% first shown, max 2 readable
// signs/shot), secondary motion EVERY shot (candy rain, bunting/flags, fan, steam,
// bicycle/angkot crossing, leaves, scale needle, drawer sliding, stamp pressing).
// MOTION 25 design: no static insert — ECU props move inside the frame too.
// Kit primitives + canvas only.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '36_ibu_kantin/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
const PINK = '#e83e8c', PINK_D = '#b81e63', MINT = '#2ec4a6', TEAL = '#128a7a', LEMON = '#ffd23e',
  GRAPE = '#7a3ab8', ORANGE = '#f2761b', CREAM = '#fff3d8', WOOD = '#8a5a2e', WOOD_D = '#5a3616',
  RED = '#c22a2a', GREEN = '#2f9a3a', GREEN_D = '#1e6a2e', SKY = '#2a9ad8';
const CANDY_COLS = [PINK, MINT, LEMON, GRAPE, ORANGE, '#3a9ad8'];
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 24);
const sph = new THREE.SphereGeometry(1, 20, 14);
const cone = new THREE.ConeGeometry(1, 1, 24);
const tor = new THREE.TorusGeometry(1, 0.16, 10, 36);
const cache = new Map<string, THREE.MeshToonMaterial>();
const mat = (c: string) => { let m = cache.get(c); if (!m) cache.set(c, m = new THREE.MeshToonMaterial({color: c})); return m; };
const B: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={box} material={mat(c)} position={p} scale={s} rotation={r} receiveShadow />;
const C: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={cyl} material={mat(c)} position={p} scale={s} rotation={r} receiveShadow />;
const S: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={sph} material={mat(c)} position={p} scale={s} rotation={r} receiveShadow />;
const Cone: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={cone} material={mat(c)} position={p} scale={s} rotation={r} receiveShadow />;
const Tor: React.FC<{c: string; p: V; s: number; r?: V}> = ({c, p, s, r}) => <mesh geometry={tor} material={mat(c)} position={p} scale={[s, s, s]} rotation={r} receiveShadow />;
const Glow: React.FC<{c: string; p: V; s: number}> = ({c, p, s}) => <mesh position={p} scale={[s, s, s]}><sphereGeometry args={[1, 16, 12]} /><meshBasicMaterial color={c} toneMapped={false} /></mesh>;
const R = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = PINK_D, fg = '#ffffff', r}) => {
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
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1e8ad8'); gr.addColorStop(0.6, '#8fd4f0'); gr.addColorStop(1, '#e8f8d8');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.95)';
  for (let i = 0; i < 7; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.4, s = 36 + R(i + 7) * 64;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.34, 0, 0, 7); g.fill(); } }
};
const skyGolden = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5a7ad8'); gr.addColorStop(0.5, '#f2a65a'); gr.addColorStop(0.85, '#ffd98a'); gr.addColorStop(1, '#fff3c8');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff3c8'; g.beginPath(); g.arc(w * 0.22, h * 0.7, h * 0.11, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,240,210,.85)';
  for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(R(i + 5) * w, h * (0.12 + R(i + 9) * 0.3), 90 + R(i) * 90, 15, 0, 0, 7); g.fill(); }
};
const wallPaint = (base: string, stripe: string, low: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 86) { g.fillStyle = stripe; g.globalAlpha = 0.25; g.fillRect(x, 0, 34, h * 0.74); g.globalAlpha = 1; }
  // poster rectangles so the wall is never bare
  for (let i = 0; i < 10; i++) { g.fillStyle = CANDY_COLS[i % 6]; g.globalAlpha = 0.75;
    g.fillRect(R(i + 13) * w * 0.92, h * (0.08 + R(i + 29) * 0.45), 70 + R(i + 7) * 60, 90 + R(i + 3) * 70); g.globalAlpha = 1; }
  g.fillStyle = low; g.fillRect(0, h * 0.74, w, h * 0.26);
};
const tilesPaint = (base: string, speck: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  g.strokeStyle = speck; g.lineWidth = 5;
  for (let x = 0; x <= w; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let y = 0; y <= h; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  for (let i = 0; i < 120; i++) { g.fillStyle = CANDY_COLS[i % 6]; g.globalAlpha = 0.18;
    g.beginPath(); g.arc(R(i + 3) * w, R(i + 7) * h, 7, 0, 7); g.fill(); g.globalAlpha = 1; }
};
const grassPaint = (g: G, w: number, h: number) => {
  g.fillStyle = '#5aa83a'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 500; i++) { g.fillStyle = '#3a7a2a'; g.globalAlpha = 0.15 + R(i) * 0.3;
    g.beginPath(); g.ellipse(R(i + 3) * w, R(i + 7) * h, 6 + R(i) * 30, 4 + R(i + 2) * 12, R(i) * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1;
  for (let i = 0; i < 70; i++) { g.fillStyle = CANDY_COLS[i % 6];
    g.beginPath(); g.arc(R(i + 51) * w, R(i + 71) * h, 5, 0, 7); g.fill(); }
};
const dirtPaint = (g: G, w: number, h: number) => {
  g.fillStyle = '#c8a878'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 300; i++) { g.fillStyle = '#8a6a48'; g.globalAlpha = 0.12 + R(i) * 0.25;
    g.beginPath(); g.ellipse(R(i + 3) * w, R(i + 7) * h, 8 + R(i) * 42, 5 + R(i + 2) * 16, R(i) * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1;
};
const planks = (c1: string, c2: string) => (g: G, w: number, h: number) => {
  const rows = 7, th = h / rows;
  for (let y = 0; y < rows; y++) { g.fillStyle = y % 2 ? c1 : c2; g.fillRect(0, y * th, w, th);
    g.strokeStyle = 'rgba(60,38,18,.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
};
const board10Tex = (g: G, w: number, h: number) => {
  g.fillStyle = '#1e4a3a'; g.fillRect(0, 0, w, h);
  g.strokeStyle = LEMON; g.lineWidth = 14; g.strokeRect(18, 18, w - 36, h - 36);
  g.textAlign = 'center'; g.fillStyle = '#ffffff';
  g.font = `bold ${h * 0.2}px Georgia,serif`; g.fillText('10 PERMEN', w / 2, h * 0.3, w * 0.88);
  g.fillStyle = LEMON; g.font = `bold ${h * 0.3}px Georgia,serif`; g.fillText('= 1', w / 2, h * 0.62, w * 0.7);
  g.fillStyle = '#ffffff'; g.font = `bold ${h * 0.17}px Georgia,serif`; g.fillText('MAKAN GRATIS', w / 2, h * 0.86, w * 0.9);
};
const ledgerTex = (g: G, w: number, h: number) => {
  g.fillStyle = CREAM; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#c8b898'; g.lineWidth = 3;
  for (let y = h * 0.22; y < h; y += h * 0.13) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.fillStyle = RED; g.fillRect(w * 0.08, 0, 5, h);
  g.textAlign = 'center'; g.fillStyle = PINK_D; g.font = `bold ${h * 0.105}px Georgia,serif`;
  g.fillText('BUKU TABUNGAN PERMEN', w / 2, h * 0.14, w * 0.88);
  g.textAlign = 'left'; g.font = `bold ${h * 0.07}px Georgia,serif`;
  const rows: [string, string][] = [['ANI', '|||| ||||'], ['BUDI', '|||| ||'], ['SARI', '|||| |||| *'], ['DEDI', '|||| |']];
  rows.forEach(([a, b], i) => { g.fillStyle = '#3a2a1a'; g.fillText(a, w * 0.14, h * (0.34 + i * 0.13));
    g.fillStyle = TEAL; g.fillText(b, w * 0.45, h * (0.34 + i * 0.13)); });
};
const billTex = (label: string, col: string) => (g: G, w: number, h: number) => {
  g.fillStyle = col; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#ffffff'; g.lineWidth = 10; g.strokeRect(16, 16, w - 32, h - 32);
  g.fillStyle = '#ffffff'; g.beginPath(); g.arc(w * 0.5, h * 0.5, h * 0.34, 0, 7); g.fill();
  g.textAlign = 'center'; g.fillStyle = col; g.font = `bold ${h * 0.34}px Georgia,serif`;
  g.fillText(label, w / 2, h * 0.62, w * 0.8);
};
const dialTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#2a2018'; g.lineWidth = 8; g.beginPath(); g.arc(w / 2, h / 2, h * 0.44, 0, 7); g.stroke();
  g.textAlign = 'center'; g.fillStyle = '#2a2018'; g.font = `bold ${h * 0.16}px Georgia,serif`;
  for (let i = 0; i <= 10; i += 2) { const a = Math.PI * (0.75 + i / 10 * 1.5);
    g.fillText(String(i), w / 2 + Math.cos(a) * h * 0.33, h / 2 + Math.sin(a) * h * 0.33 + h * 0.05); }
  g.fillStyle = RED; g.font = `bold ${h * 0.13}px Georgia,serif`; g.fillText('KG', w / 2, h * 0.72);
};
// ---------- shared props ----------
/** one big wrapped candy: round body, twisted wrapper ends, white stripe */
const Candy: React.FC<{p: V; s?: number; c?: string; r?: V}> = ({p, s = 1, c = PINK, r}) => (
  <group position={p} scale={[s, s, s]} rotation={r}>
    <S c={c} p={[0, 0, 0]} s={[0.11, 0.1, 0.09]} />
    <Cone c={c} p={[-0.16, 0, 0]} s={[0.07, 0.14, 0.05]} r={[0, 0, Math.PI / 2]} />
    <Cone c={c} p={[0.16, 0, 0]} s={[0.07, 0.14, 0.05]} r={[0, 0, -Math.PI / 2]} />
    <B c="#ffffff" p={[0, 0, 0.085]} s={[0.05, 0.17, 0.02]} r={[0, 0, 0.5]} />
  </group>);
/** candies falling in a looping stream (pour / rain) */
const CandyFall: React.FC<{f: number; x: number; y0: number; y1: number; z?: number; n?: number; spread?: number}> = ({f, x, y0, y1, z = 0.1, n = 14, spread = 0.3}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.022 + i / n) % 1;
    return <Candy key={i} c={CANDY_COLS[i % 6]} s={0.4 + R(i + 4) * 0.25}
      p={[x + (R(i + 8) - 0.5) * spread + Math.sin(f * 0.1 + i * 2) * 0.03, y0 + (y1 - y0) * u, z + (R(i + 2) - 0.5) * 0.15]}
      r={[0, 0, f * 0.12 + i * 1.7]} />; })}
</group>);
/** candy pile mound */
const CandyPile: React.FC<{p: V; s?: number; n?: number}> = ({p, s = 1, n = 12}) => (<group position={p} scale={[s, s, s]}>
  {Array.from({length: n}, (_, i) => <Candy key={i} c={CANDY_COLS[i % 6]} s={0.6 + R(i + 6) * 0.3}
    p={[(R(i + 3) - 0.5) * 0.75, 0.05 + Math.floor(i / 5) * 0.13 + R(i) * 0.05, (R(i + 9) - 0.5) * 0.35]} r={[0, 0, R(i + 1) * 3]} />)}
</group>);
/** giant candy jar: glass body, candies visible, pink lid, PERMEN label. fill 0..1 */
const Jar: React.FC<{p: V; s?: number; fill?: number; r?: V; label?: string}> = ({p, s = 1, fill = 0.85, r, label = 'PERMEN'}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <C c="#cdeef5" p={[0, 0, 0]} s={[0.34, 0.72, 0.34]} />
  {Array.from({length: Math.round(18 * fill)}, (_, i) => {
    const row = Math.floor(i / 6), col = i % 6;
    return <S key={i} c={CANDY_COLS[i % 6]} p={[-0.21 + col * 0.085 + (R(i + 5) - 0.5) * 0.03, -0.28 + row * 0.17, 0.3]} s={[0.055, 0.055, 0.04]} />; })}
  <C c={PINK} p={[0, 0.42, 0]} s={[0.3, 0.13, 0.3]} />
  <S c={PINK_D} p={[0, 0.53, 0]} s={[0.09, 0.07, 0.09]} />
  <Sign text={label} p={[0, -0.02, 0.35]} w={0.44} h={0.2} bg={CREAM} fg={PINK_D} />
</group>);
/** small snack jar for shelves */
const SmallJar: React.FC<{p: V; c: string}> = ({p, c}) => (<group position={p}>
  <C c="#cdeef5" p={[0, 0, 0]} s={[0.13, 0.3, 0.13]} />
  <C c={c} p={[0, -0.04, 0.1]} s={[0.1, 0.2, 0.05]} />
  <C c={PINK} p={[0, 0.18, 0]} s={[0.12, 0.06, 0.12]} />
</group>);
/** shelf unit packed with jars + snack packets */
const Shelf: React.FC<{p: V; seed?: number}> = ({p, seed = 0}) => (<group position={p}>
  {[0.55, 1.15, 1.75].map((y, i) => <B key={i} c={WOOD} p={[0, y, 0]} s={[1.5, 0.07, 0.45]} />)}
  {Array.from({length: 12}, (_, i) => <SmallJar key={'j' + i} c={CANDY_COLS[(i + seed) % 6]}
    p={[-0.58 + (i % 4) * 0.38, 0.78 + Math.floor(i / 4) * 0.6, 0.02]} />)}
  {Array.from({length: 8}, (_, i) => <B key={'k' + i} c={CANDY_COLS[(i + seed + 2) % 6]}
    p={[-0.62 + (i % 4) * 0.4, 2.02 + Math.floor(i / 4) * 0.02, -0.02]} s={[0.3, 0.42, 0.08]} r={[0, 0, (R(i + seed) - 0.5) * 0.14]} />)}
</group>);
const Bunting: React.FC<{f: number; y?: number; z?: number}> = ({f, y = 3.0, z = -1.45}) => (<group>
  {Array.from({length: 13}, (_, i) => <Cone key={i} c={CANDY_COLS[i % 6]}
    p={[-2.4 + i * 0.4, y - Math.sin(i / 12 * Math.PI) * 0.3, z]} s={[0.17, 0.32, 0.03]}
    r={[Math.PI, 0, Math.sin(f * 0.09 + i * 1.3) * 0.16]} />)}
</group>);
const Flag: React.FC<{p: V; f: number; c?: string}> = ({p, f, c = RED}) => (<group position={p}>
  <C c="#8a8f9a" p={[0, 1.5, 0]} s={[0.035, 3.0, 0.035]} />
  {Array.from({length: 4}, (_, i) => <B key={i} c={i < 2 ? c : '#ffffff'}
    p={[0.16 + i * 0.17, 2.78 - (i >= 2 ? 0.22 : 0) + Math.sin(f * 0.14 + i * 1.1) * 0.045, 0]}
    s={[0.18, 0.22, 0.03]} r={[0, Math.sin(f * 0.14 + i) * 0.35, 0]} />)}
</group>);
const Steam: React.FC<{p: V; f: number; big?: number}> = ({p, f, big = 1}) => (<group position={p}>
  {Array.from({length: 7}, (_, i) => { const u = ((f * 0.016 + i / 7) % 1);
    return <Glow key={i} c="#ffffff" p={[Math.sin(f * 0.07 + i * 2.1) * 0.12 * big, u * 0.7 * big, 0.03]} s={(0.04 + u * 0.1) * big} />; })}
</group>);
const Leaves: React.FC<{f: number; n?: number}> = ({f, n = 9}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.007 + i / n) % 1;
    return <S key={i} c={i % 3 ? GREEN : LEMON} p={[-2.2 + ((i * 0.57 + f * 0.011) % 4.4), 2.8 - u * 2.5, -0.5 + (i % 3) * 0.5]}
      s={[0.07, 0.035, 0.02]} r={[0, 0, f * 0.09 + i]} />; })}
</group>);
const Birds: React.FC<{f: number}> = ({f}) => (<group>
  {[-1.8, -0.4, 1.2].map((x, i) => <group key={i} position={[x + Math.sin(f * 0.035 + i * 2) * 0.3, 3.5 + i * 0.2, -2.7]}>
    <B c="#3a2a1a" p={[-0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, 0.45 + Math.sin(f * 0.4 + i) * 0.25]} />
    <B c="#3a2a1a" p={[0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, -0.45 - Math.sin(f * 0.4 + i) * 0.25]} />
  </group>)}
</group>);
const Tree: React.FC<{p: V; s?: number}> = ({p, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <C c="#6a4526" p={[0, 0.7, 0]} s={[0.14, 1.4, 0.14]} />
  <S c={GREEN_D} p={[0, 1.8, 0]} s={[0.78, 0.68, 0.62]} />
  <S c={GREEN} p={[-0.52, 1.42, 0.1]} s={[0.46, 0.42, 0.42]} />
  <S c={GREEN_D} p={[0.54, 1.48, -0.05]} s={[0.5, 0.44, 0.42]} />
  {Array.from({length: 8}, (_, i) => <Glow key={i} c={CANDY_COLS[i % 6]}
    p={[(R(i + 3) - 0.5) * 1.15, 1.4 + R(i + 9) * 0.65, 0.45]} s={0.055} />)}
</group>);
const LampHang: React.FC<{p: V; f: number; c?: string}> = ({p, f, c = PINK}) => (<group position={p}>
  <C c="#2e3138" p={[0, 0.42, 0]} s={[0.025, 0.85, 0.025]} />
  <Cone c={c} p={[0, 0, 0]} s={[0.36, 0.28, 0.36]} />
  <Glow c="#ffd98a" p={[0, -0.14, 0.03]} s={0.13 + 0.014 * Math.sin(f * 0.22)} />
</group>);
/** foreground candy piles framing the bottom corners (kills the empty band) */
const FgCandy: React.FC<{seed?: number}> = ({seed = 0}) => (<group>
  <CandyPile p={[-0.92, -0.2, 0.62]} s={0.55} n={7} />
  <CandyPile p={[0.94, -0.2, 0.62]} s={0.52} n={7} />
  <Candy c={CANDY_COLS[seed % 6]} p={[-0.62, -0.22, 0.82]} s={0.58} r={[0, 0, 0.5]} />
  <Candy c={CANDY_COLS[(seed + 3) % 6]} p={[0.64, -0.24, 0.82]} s={0.54} r={[0, 0, -0.6]} />
</group>);
const Sky: React.FC<{kind: 'day' | 'golden'}> = ({kind}) => (<group>
  <Tex id={'sky-' + kind} p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={kind === 'golden' ? skyGolden : skyDay} basic />
  {kind === 'day' && <><Glow c="#ffd98a" p={[2.7, 3.9, -3.3]} s={0.42} /><Glow c="#fff3c8" p={[2.7, 3.9, -3.25]} s={0.3} /></>}
</group>);
const Floor: React.FC<{id: string; draw: (g: G, w: number, h: number) => void}> = ({id, draw}) =>
  <Tex id={id} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={draw} />;
/** canteen counter: striped front, wood top, snack trays + jars on top */
const Counter: React.FC<{p: V; w?: number}> = ({p, w = 3.4}) => (<group position={p}>
  <B c={TEAL} p={[0, 0.42, 0]} s={[w, 0.84, 0.7]} />
  {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? CREAM : PINK}
    p={[-w / 2 + 0.22 + i * (w - 0.44) / 8, 0.42, 0.36]} s={[0.2, 0.8, 0.03]} />)}
  <B c={WOOD} p={[0, 0.88, 0]} s={[w + 0.25, 0.09, 0.95]} />
  {[-1.15, -0.38, 0.42, 1.18].map((x, i) => <group key={'t' + i} position={[x, 0.93, 0.12]}>
    <B c="#c8ced8" p={[0, 0.03, 0]} s={[0.62, 0.06, 0.42]} />
    {Array.from({length: 6}, (_, k) => <S key={k} c={[ORANGE, '#e8a83a', '#c6530d', LEMON][(i + k) % 4]}
      p={[-0.2 + (k % 3) * 0.2, 0.12, -0.1 + Math.floor(k / 3) * 0.2]} s={[0.09, 0.07, 0.09]} />)}
  </group>)}
</group>);
/** money bill plane */
const Bill: React.FC<{p: V; label: string; col?: string; s?: number; r?: V}> = ({p, label, col = '#2f9a5a', s = 1, r}) => (
  <group position={p} rotation={r} scale={[s, s, s]}>
    <Tex id={'bill-' + label} p={[0, 0, 0]} s={[0.72, 0.4]} draw={billTex(label, col)} basic />
  </group>);
const Coin: React.FC<{p: V; s?: number; r?: V}> = ({p, s = 1, r}) =>
  <C c="#f2b63a" p={p} s={[0.11 * s, 0.035 * s, 0.11 * s]} r={r} />;
/** big market scale with swinging beam + dial needle */
const Scale: React.FC<{p: V; f: number}> = ({p, f}) => {
  const sway = Math.sin(f * 0.11) * 0.16;
  return <group position={p}>
    <B c={RED} p={[0, 0.08, 0]} s={[0.85, 0.16, 0.55]} />
    <C c="#8a8f9a" p={[0, 0.62, 0]} s={[0.05, 0.95, 0.05]} />
    <group position={[0, 1.12, 0]} rotation={[0, 0, sway]}>
      <B c="#5a606e" p={[0, 0, 0]} s={[1.35, 0.06, 0.06]} />
      {[-0.58, 0.58].map((x, i) => <group key={i} position={[x, 0, 0]}>
        <C c="#5a606e" p={[-0.14, -0.17, 0]} s={[0.018, 0.36, 0.018]} r={[0, 0, 0.35]} />
        <C c="#5a606e" p={[0.14, -0.17, 0]} s={[0.018, 0.36, 0.018]} r={[0, 0, -0.35]} />
        <C c="#c8ced8" p={[0, -0.36, 0]} s={[0.3, 0.07, 0.3]} />
      </group>)}
      <CandyPile p={[-0.58, -0.34, 0]} s={0.62} n={8} />
      <group position={[0.58, -0.3, 0]}>{[0, 1, 2].map((i) => <Coin key={i} p={[(i - 1) * 0.13, i * 0.045, 0]} s={1.1} />)}</group>
    </group>
    <group position={[0, 0.52, 0.3]}>
      <Tex id="dial" p={[0, 0, 0]} s={[0.52, 0.52]} draw={dialTex} basic />
      <B c={RED} p={[Math.sin(f * 0.11) * 0.09, 0.05, 0.03]} s={[0.035, 0.34, 0.02]} r={[0, 0, -Math.sin(f * 0.11) * 0.85]} />
      <Glow c="#2a2018" p={[0, 0, 0.04]} s={0.04} />
    </group>
  </group>;
};
/** bicycle crossing (wheels spin) */
const Bike: React.FC<{p: V; f: number; c?: string}> = ({p, f, c = PINK}) => (<group position={p}>
  {[-0.42, 0.42].map((x, i) => <group key={i} position={[x, 0.34, 0]} rotation={[0, 0, -f * 0.22]}>
    <Tor c="#2a2018" p={[0, 0, 0]} s={0.33} />
    {[0, 1, 2].map((k) => <B key={k} c="#8a8f9a" p={[0, 0, 0]} s={[0.62, 0.03, 0.03]} r={[0, 0, k * Math.PI / 3]} />)}
  </group>)}
  <B c={c} p={[-0.12, 0.62, 0]} s={[0.62, 0.06, 0.06]} r={[0, 0, 0.32]} />
  <B c={c} p={[0.2, 0.66, 0]} s={[0.55, 0.06, 0.06]} r={[0, 0, -0.5]} />
  <B c="#2a2018" p={[-0.32, 0.88, 0]} s={[0.3, 0.07, 0.16]} />
  <B c="#2a2018" p={[0.46, 0.92, 0]} s={[0.06, 0.3, 0.06]} r={[0, 0, -0.25]} />
  <B c="#c98d54" p={[0.55, 0.68, 0]} s={[0.34, 0.3, 0.3]} />
  <CandyPile p={[0.55, 0.82, 0]} s={0.55} n={6} />
</group>);
/** angkot minibus crossing */
const Angkot: React.FC<{p: V; f: number}> = ({p, f}) => (<group position={p}>
  <B c={LEMON} p={[0, 0.72, 0]} s={[1.9, 0.95, 0.8]} />
  <B c={TEAL} p={[0, 0.32, 0]} s={[1.95, 0.3, 0.85]} />
  {[-0.62, -0.05, 0.52].map((x, i) => <B key={i} c="#bff0fa" p={[x, 0.92, 0.42]} s={[0.44, 0.42, 0.04]} />)}
  <Sign text="ANGKOT" p={[0, 1.32, 0.42]} w={0.85} h={0.24} bg={TEAL} />
  {[-0.62, 0.62].map((x, i) => <group key={'w' + i} position={[x, 0.24, 0.42]} rotation={[0, 0, f * 0.2]}>
    <C c="#2a2018" p={[0, 0, 0]} s={[0.24, 0.08, 0.24]} r={[Math.PI / 2, 0, 0]} />
    <Glow c="#c8ced8" p={[0, 0, 0.05]} s={0.08} />
  </group>)}
</group>);
/** candy sack */
const Sack: React.FC<{p: V; s?: number; r?: V; full?: boolean}> = ({p, s = 1, r, full = true}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <S c="#c98d54" p={[0, 0.32, 0]} s={[0.42, 0.42, 0.36]} />
  <C c="#a8703a" p={[0, 0.72, 0]} s={[0.3, 0.16, 0.28]} />
  {full && <CandyPile p={[0, 0.74, 0]} s={0.8} n={9} />}
  <Sign text="PERMEN" p={[0, 0.34, 0.37]} w={0.52} h={0.24} bg={CREAM} fg={PINK_D} />
</group>);
/** school building facade */
const School: React.FC<{f: number; sign?: string}> = ({f, sign = 'SEKOLAH'}) => (<group>
  <B c="#fdeec8" p={[0, 1.35, -2.15]} s={[6.4, 2.7, 0.5]} />
  <B c={RED} p={[0, 2.85, -2.1]} s={[6.9, 0.32, 0.95]} r={[0, 0, 0.02]} />
  {[-2.2, -1.1, 1.1, 2.2].map((x, i) => <group key={i} position={[x, 1.65, -1.88]}>
    <B c={WOOD_D} p={[0, 0, 0]} s={[0.78, 1.0, 0.06]} />
    <B c="#bff0fa" p={[0, 0, 0.03]} s={[0.64, 0.86, 0.03]} />
    <B c={WOOD_D} p={[0, 0, 0.06]} s={[0.05, 0.86, 0.02]} />
  </group>)}
  <B c={TEAL} p={[0, 0.75, -1.88]} s={[0.95, 1.5, 0.08]} />
  <Sign text={sign} p={[0, 2.42, -1.86]} w={1.45} h={0.42} bg={TEAL} />
  <Flag p={[-2.75, 0, -1.3]} f={f} />
  <Tree p={[2.8, 0, -1.15]} s={1.05} />
</group>);
/** packed canteen interior: poster wall, shelves both sides, counter, bunting, lamps */
const Kantin: React.FC<{sign: string; f: number; wall?: string; stripe?: string}> = ({sign, f, wall = '#ffe9c8', stripe = PINK}) => (<group>
  <Tex id={'wall-kantin-' + stripe} p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint(wall, stripe, TEAL)} />
  <Floor id="floor-tile-kantin" draw={tilesPaint('#f7e2b8', '#d8b878')} />
  <Sign text={sign} p={[0, 2.48, -1.84]} w={1.32} h={0.42} bg={PINK_D} />
  <Shelf p={[-2.05, 0, -1.55]} seed={1} />
  <Shelf p={[2.05, 0, -1.55]} seed={3} />
  <Counter p={[0, 0, -1.12]} />
  <Bunting f={f} y={3.05} z={-1.5} />
  <LampHang p={[-1.15, 3.05, -0.7]} f={f} /><LampHang p={[1.15, 3.05, -0.7]} f={f + 9} c={MINT} />
  <Steam p={[-0.8, 1.05, -0.95]} f={f} big={0.9} />
  <Steam p={[0.85, 1.05, -0.95]} f={f + 13} big={0.8} />
</group>);
/** classroom: board, posters, spinning fan, desks */
const Kelas: React.FC<{f: number}> = ({f}) => (<group>
  <Tex id="wall-kelas" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#dceef7', SKY, '#2a6a9a')} />
  <Floor id="floor-plank-kelas" draw={planks('#b8844e', '#9a6a38')} />
  <group position={[-0.3, 1.95, -1.86]}>
    <B c={WOOD_D} p={[0, 0, -0.03]} s={[2.3, 1.25, 0.07]} />
    <B c="#1e4a3a" p={[0, 0, 0.02]} s={[2.14, 1.1, 0.03]} />
    <Sign text="KELAS 4|1 + 1 = PERMEN" p={[0, 0.05, 0.06]} w={1.5} h={0.72} bg="#1e4a3a" fg="#ffffff" />
  </group>
  <group position={[1.85, 2.5, -1.8]}>
    <Tor c="#8a8f9a" p={[0, 0, 0]} s={0.42} />
    <group rotation={[0, 0, f * 0.55]}>
      {[0, 1, 2].map((i) => <S key={i} c="#c8ced8" p={[Math.cos(i * 2.1) * 0.22, Math.sin(i * 2.1) * 0.22, 0.02]} s={[0.2, 0.11, 0.03]} r={[0, 0, i * 2.1]} />)}
    </group>
    <Glow c={PINK} p={[0, 0, 0.05]} s={0.09} />
  </group>
  {[[-1.9, '#e85a7a'], [1.35, LEMON], [2.35, MINT]].map(([x, c], i) =>
    <B key={i} c={c as string} p={[x as number, 1.35 + (i % 2) * 0.5, -1.88]} s={[0.62, 0.8, 0.04]} r={[0, 0, (i - 1) * 0.05]} />)}
  {[-1.55, 0.15, 1.7].map((x, i) => <group key={'d' + i} position={[x, 0, -1.05]}>
    <B c={WOOD} p={[0, 0.55, 0]} s={[1.15, 0.08, 0.65]} />
    {[[-0.48, -0.24], [0.48, -0.24], [-0.48, 0.24], [0.48, 0.24]].map(([lx, lz], k) =>
      <B key={k} c={WOOD_D} p={[lx, 0.27, lz]} s={[0.07, 0.54, 0.07]} />)}
    <B c={CANDY_COLS[i % 6]} p={[-0.28, 0.68, 0]} s={[0.42, 0.16, 0.3]} r={[0, 0.2, 0]} />
    <B c={CANDY_COLS[(i + 2) % 6]} p={[0.3, 0.66, 0.05]} s={[0.36, 0.13, 0.28]} r={[0, -0.15, 0]} />
  </group>)}
  <Bunting f={f} y={3.1} z={-1.55} />
</group>);
/** market stall row packed with candy */
const Pasar: React.FC<{sign: string; f: number}> = ({sign, f}) => (<group>
  <Sky kind="day" /><Birds f={f} />
  <Tex id="wall-pasar" p={[0, 1.6, -2.4]} s={[8.4, 3.2]} draw={wallPaint('#ffe9c8', ORANGE, '#c98d54')} />
  <Floor id="floor-dirt" draw={dirtPaint} />
  <Sign text={sign} p={[0, 2.32, -2.0]} w={1.4} h={0.44} bg={GRAPE} />
  {[-1.85, 0, 1.85].map((x, i) => <group key={i} position={[x, 0, -1.5]}>
    <B c={WOOD} p={[0, 0.52, 0]} s={[1.6, 0.1, 0.9]} />
    {[[-0.7, -0.35], [0.7, -0.35], [-0.7, 0.35], [0.7, 0.35]].map(([lx, lz], k) =>
      <B key={k} c={WOOD_D} p={[lx, 0.26, lz]} s={[0.07, 0.52, 0.07]} />)}
    <C c={WOOD_D} p={[0, 1.25, 0]} s={[0.035, 1.4, 0.035]} />
    <Cone c={[PINK, LEMON, MINT][i]} p={[0, 2.18, 0]} s={[0.92, 0.4, 0.92]} />
    <CandyPile p={[-0.4, 0.6, 0.1]} s={0.95} n={10} />
    <CandyPile p={[0.42, 0.6, -0.05]} s={0.9} n={10} />
    <Sack p={[0.05, 0.55, 0.32]} s={0.62} />
  </group>)}
  <Bunting f={f} y={3.05} z={-1.6} />
  <Leaves f={f} n={7} />
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t, lf} = shotAt(f);
  const ease = 1 - (1 - t) * (1 - t);
  const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
  const liftOf = (l: number) => { const u = (l % 54) / 54; return sm((u - 0.25) / 0.3) * (1 - sm((u - 0.8) / 0.18)); };
  const lift = liftOf(lf);
  switch (name) {
    case 'hooktuang': {
      const tilt = -0.85 + Math.sin(lf * 0.11) * 0.12;
      return <group>
        <Kantin sign="KANTIN SEKOLAH" f={f} />
        <Jar p={[0.02, 1.52, 0.02]} s={0.78} fill={0.9} r={[0, 0, tilt]} />
        <CandyFall f={f} x={0.14} y0={1.3} y1={0.68} z={0.08} n={13} spread={0.26} />
        <CandyPile p={[0.12, 0.02, 0.15]} s={0.75} n={8} />
        <FgCandy seed={1} />
      </group>; }
    case 'pulangpermen': {
      const cx = -1.25 + ease * 1.5, px = -1.7 + ease * 1.35;
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <Floor id="floor-grass" draw={grassPaint} />
        <B c="#e8d8a8" p={[0, 0.04, -0.3]} s={[7.0, 0.08, 1.7]} />
        <School f={f} sign="KANTIN" />
        <group position={[cx + 0.34, 0.62 + Math.abs(Math.sin(lf * 0.34)) * 0.07, 0.05]}>
          <B c={PINK} p={[0, 0, 0]} s={[0.23, 0.29, 0.19]} />
          <CandyPile p={[0, 0.14, 0]} s={0.34} n={7} />
        </group>
        <group position={[px + 0.32, 0.6 + Math.abs(Math.sin(lf * 0.34 + 2)) * 0.07, -0.55]}>
          <B c={MINT} p={[0, 0, 0]} s={[0.22, 0.28, 0.18]} />
          <CandyPile p={[0, 0.13, 0]} s={0.32} n={7} />
        </group>
        <CandyFall f={f} x={cx - 0.3} y0={1.25} y1={0.35} z={-0.55} n={7} spread={0.4} />
        <Bunting f={f} y={2.95} z={-1.3} />
        <Leaves f={f} />
        <CandyPile p={[-0.8, -0.02, 0.45]} s={0.75} n={9} />
        <CandyPile p={[0.85, -0.02, 0.45]} s={0.7} n={9} />
        <FgCandy seed={2} />
      </group>; }
    case 'lacipenuh': {
      const slide = sm(t / 0.45);
      return <group>
        <Kantin sign="LACI PENUH" f={f} stripe={MINT} />
        <group position={[0, 0.35, -0.55]}>
          <B c={WOOD_D} p={[0, 0.35, -0.25]} s={[2.3, 1.15, 0.7]} />
          <group position={[0, 0.52, -0.1 + slide * 0.55]}>
            <B c={WOOD} p={[0, 0, 0]} s={[1.75, 0.42, 0.85]} />
            <B c={PINK_D} p={[0, -0.02, 0.45]} s={[1.75, 0.38, 0.07]} />
            <Sign text="UANG KEMBALIAN" p={[0, -0.04, 0.5]} w={1.15} h={0.24} bg={CREAM} fg={PINK_D} />
            <Glow c={LEMON} p={[0.66, 0.02, 0.52]} s={0.07} />
            {Array.from({length: 9}, (_, i) => <Bill key={'b' + i} label={i % 3 ? '5RB' : '10RB'}
              col={i % 3 ? '#2f9a5a' : GRAPE} s={0.95}
              p={[-0.8 + (i % 3) * 0.75, 0.3 + Math.floor(i / 3) * 0.1 + Math.abs(Math.sin(f * 0.16 + i * 1.8)) * 0.09, 0.05]}
              r={[0, 0, (R(i + 2) - 0.5) * 0.5]} />)}
            {Array.from({length: 12}, (_, i) => <Coin key={'c' + i} s={1.25}
              p={[-0.9 + (i % 6) * 0.36, 0.34 + Math.abs(Math.sin(f * 0.2 + i * 2.2)) * 0.16, 0.32]}
              r={[f * 0.1 + i, 0, 0]} />)}
          </group>
        </group>
        <CandyFall f={f} x={-0.95} y0={2.1} y1={0.9} z={0.15} n={7} spread={0.25} />
        <CandyPile p={[0, -0.05, 0.55]} s={0.85} n={10} />
        <FgCandy seed={3} />
      </group>; }
    case 'antrepanjang':
      return <group>
        <Tex id="wall-koridor" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#fdeec8', MINT, TEAL)} />
        <Floor id="floor-tile-koridor" draw={tilesPaint('#bfe0cc', '#7fae8c')} />
        <Sign text="ANTRE DULU" p={[0, 2.42, -1.84]} w={1.6} h={0.46} bg={TEAL} />
        {[-2.15, -1.55, 1.6, 2.2].map((x, i) => <group key={i} position={[x, 0, -1.6]}>
          <B c={[PINK, MINT, LEMON, GRAPE][i]} p={[0, 0.95, 0]} s={[0.52, 1.9, 0.4]} />
          {[0.45, 0.95, 1.45].map((y, k) => <B key={k} c="#2a2018" p={[0.14, y, 0.22]} s={[0.16, 0.04, 0.03]} />)}
        </group>)}
        <Shelf p={[1.95, 0, -1.55]} seed={5} />
        <Counter p={[1.25, 0, -1.35]} w={1.9} />
        <Jar p={[1.05, 1.3, -0.95]} s={0.9} fill={0.9} />
        <Bunting f={f} y={3.05} z={-1.5} />
        <LampHang p={[0, 3.05, -0.7]} f={f} c={LEMON} />
        <CandyFall f={f} x={1.05} y0={1.9} y1={1.25} z={-0.6} n={6} spread={0.3} />
        <CandyPile p={[-0.75, -0.02, 0.5]} s={0.8} n={9} />
        <CandyPile p={[0.8, -0.02, 0.5]} s={0.75} n={9} />
        <FgCandy seed={4} />
      </group>;
    case 'bayarharga':
      return <group>
        <Kantin sign="GORENGAN" f={f} stripe={LEMON} />
        <group position={[-0.4, 1.12, -0.55]} rotation={[0, 0.06, Math.sin(f * 0.08) * 0.03]}>
          <B c={WOOD_D} p={[0, 0, -0.05]} s={[1.02, 1.35, 0.08]} />
          <Sign text="GORENGAN|3RB" p={[0, 0.18, 0.02]} w={0.9} h={0.78} bg="#2e3138" fg="#ffe98a" />
          <Sign text="ES TEH 2RB" p={[0, -0.46, 0.02]} w={0.84} h={0.3} bg={TEAL} />
        </group>
        <group position={[0.52, 1.3 + Math.sin(f * 0.14) * 0.09, -0.35]} rotation={[0, -0.12, -0.18 + Math.sin(f * 0.14) * 0.16]}>
          <Bill label="5RB" s={1.45} p={[0, 0, 0]} />
        </group>
        <group position={[0.35, 0.42, -0.1]}>
          <B c="#c8ced8" p={[0, 0, 0]} s={[1.5, 0.08, 0.7]} />
          {Array.from({length: 9}, (_, i) => <S key={i} c={[ORANGE, '#e8a83a', '#c6530d'][i % 3]}
            p={[-0.55 + (i % 3) * 0.5, 0.14 + Math.abs(Math.sin(f * 0.15 + i * 2)) * 0.05, -0.18 + Math.floor(i / 3) * 0.2]}
            s={[0.17, 0.12, 0.15]} />)}
        </group>
        <Steam p={[0.05, 0.6, -0.05]} f={f} big={0.65} />
        <CandyFall f={f} x={0.95} y0={2.0} y1={0.75} z={0.1} n={8} spread={0.3} />
        <FgCandy seed={5} />
      </group>;
    case 'duapermen': {
      const give = sm(t / 0.5);
      return <group>
        <Kantin sign="KEMBALIAN PERMEN" f={f} stripe={GRAPE} />
        <Jar p={[-1.25, 1.3, -0.7]} s={1.05} fill={0.85} />
        <Candy c={PINK} p={[-0.18 + give * 0.26, 1.18 + Math.sin(f * 0.13) * 0.05, 0.02]} s={1.35} r={[0, 0, f * 0.05]} />
        <Candy c={MINT} p={[-0.02 + give * 0.24, 0.88 + Math.cos(f * 0.13) * 0.05, 0.08]} s={1.2} r={[0, 0, -f * 0.05]} />
        <Candy c={GRAPE} p={[0.42, 1.62 + Math.abs(Math.sin(f * 0.18)) * 0.18, -0.25]} s={1.0} r={[0, 0, f * 0.1]} />
        <CandyFall f={f} x={-1.25} y0={2.05} y1={1.35} z={-0.35} n={6} spread={0.3} />
        <FgCandy seed={0} />
      </group>; }
    case 'kotakpensil':
      return <group>
        <Kelas f={f} />
        <group position={[0.15, 0.52, -0.5]} rotation={[0, -0.1, 0]}>
          <B c={PINK} p={[0, 0, 0]} s={[0.82, 0.36, 0.45]} />
          <B c={PINK_D} p={[0, 0.2, -0.25]} s={[0.82, 0.07, 0.42]} r={[-0.7, 0, 0]} />
          <Sign text="KOTAK PENSIL" p={[0, 0, 0.24]} w={0.66} h={0.22} bg={CREAM} fg={PINK_D} />
          <CandyPile p={[0, 0.17, 0]} s={0.68} n={11} />
        </group>
        <CandyFall f={f} x={-0.08} y0={1.3} y1={0.78} z={-0.3} n={12} spread={0.35} />
        <FgCandy seed={1} />
      </group>;
    case 'menararoboh': {
      const fall = sm((t - 0.25) / 0.55);
      return <group>
        <Kelas f={f} />
        <group position={[0.42, 0.5, -0.68]}>
          <B c={WOOD} p={[0, 0, 0]} s={[1.35, 0.09, 0.8]} />
          {[[-0.75, -0.38], [0.75, -0.38], [-0.75, 0.38], [0.75, 0.38]].map(([x, z], i) =>
            <B key={i} c={WOOD_D} p={[x, -0.3, z]} s={[0.08, 0.6, 0.08]} />)}
          <B c={SKY} p={[-0.38, 0.14, 0.05]} s={[0.48, 0.15, 0.36]} r={[0, 0.15, fall * 0.22]} />
          <B c={RED} p={[0.42, 0.12, -0.05]} s={[0.44, 0.13, 0.34]} r={[0, -0.2, -fall * 0.3]} />
          {Array.from({length: 14}, (_, i) => {
            const row = Math.floor(i / 4), col = i % 4;
            const x0 = -0.18 + col * 0.17 - row * 0.04, y0 = 0.22 + row * 0.2;
            const x1 = x0 + (R(i + 4) - 0.35) * 1.15, y1 = 0.16 + R(i + 8) * 0.12;
            return <Candy key={i} c={CANDY_COLS[i % 6]} s={0.8}
              p={[x0 + (x1 - x0) * fall, y0 + (y1 - y0) * fall + Math.sin(fall * Math.PI) * 0.14, 0.08 + (R(i + 2) - 0.5) * 0.3 * fall]}
              r={[0, 0, fall * (2 + i)]} />; })}
        </group>
        <CandyFall f={f} x={-0.95} y0={1.9} y1={0.8} z={0.0} n={6} spread={0.3} />
        <FgCandy seed={2} />
      </group>; }
    case 'hitungtimbang':
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <Floor id="floor-grass" draw={grassPaint} />
        <B c="#e8d8a8" p={[0, 0.04, -0.35]} s={[7.0, 0.08, 1.8]} />
        <School f={f} sign="HALAMAN" />
        <group position={[0.35, 0, -0.62]}>
          <B c={WOOD} p={[0, 0.42, 0]} s={[1.65, 0.09, 0.75]} />
          {[[-0.82, -0.3], [0.82, -0.3], [-0.82, 0.3], [0.82, 0.3]].map(([x, z], i) =>
            <B key={i} c={WOOD_D} p={[x, 0.2, z]} s={[0.08, 0.42, 0.08]} />)}
          <Scale p={[0.05, 0.46, -0.05]} f={f} />
          <CandyPile p={[-0.68, 0.48, 0.12]} s={0.8} n={9} />
        </group>
        <Sign text="TIMBANG DULU" p={[-0.3, 2.32, -1.6]} w={1.1} h={0.4} bg={RED} />
        <Bunting f={f} y={2.95} z={-1.3} />
        <Leaves f={f} />
        <CandyPile p={[-0.8, -0.02, 0.45]} s={0.75} n={9} />
        <CandyPile p={[0.85, -0.02, 0.45]} s={0.7} n={9} />
        <FgCandy seed={3} />
      </group>;
    case 'tukargerbang': {
      const bx = 2.6 - ease * 5.2;
      const swap = 0.5 + 0.5 * Math.sin(lf * 0.16);
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <Floor id="floor-dirt" draw={dirtPaint} />
        <B c="#a87f52" p={[0, 0.04, -0.3]} s={[7.0, 0.08, 1.7]} />
        <School f={f} sign="GERBANG" />
        {Array.from({length: 13}, (_, i) => <B key={i} c={TEAL}
          p={[-2.7 + i * 0.45, 0.62, -1.35]} s={[0.09, 1.25, 0.06]} />)}
        <B c={TEAL} p={[0, 1.18, -1.37]} s={[5.8, 0.09, 0.05]} />
        <B c={TEAL} p={[0, 0.35, -1.37]} s={[5.8, 0.09, 0.05]} />
        <Candy c={PINK} p={[-0.16 + swap * 0.32, 1.22 + Math.sin(lf * 0.16) * 0.08, 0.0]} s={1.12} r={[0, 0, f * 0.08]} />
        <Candy c={LEMON} p={[0.16 - swap * 0.32, 0.98 + Math.cos(lf * 0.16) * 0.08, 0.06]} s={1.0} r={[0, 0, -f * 0.08]} />
        <Bike p={[bx, 0, -1.05]} f={f} c={MINT} />
        <Leaves f={f} n={8} />
        <FgCandy seed={4} />
      </group>; }
    case 'gorengangkat': {
      const angkatStart = Math.round((shotAt(f).len) * 0.5);
      const lift2 = lf >= angkatStart ? liftOf(lf - angkatStart) : 0;
      return <group>
        <Tex id="wall-dapur" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f7e2b8', ORANGE, '#a8703a')} />
        <Floor id="floor-tile-dapur" draw={tilesPaint('#f2d8a8', '#c8a868')} />
        <Sign text="DAPUR KANTIN" p={[0, 2.28, -1.84]} w={1.7} h={0.48} bg="#c6530d" />
        <Shelf p={[-2.05, 0, -1.55]} seed={2} />
        <Shelf p={[2.05, 0, -1.55]} seed={4} />
        <group position={[0.3, 0, -0.42]}>
          <B c="#5a606e" p={[0, 0.32, 0]} s={[1.15, 0.64, 0.85]} />
          {Array.from({length: 5}, (_, i) => <Cone key={i} c={i % 2 ? ORANGE : LEMON}
            p={[-0.36 + i * 0.18, 0.72 + Math.sin(f * 0.3 + i * 1.9) * 0.06, 0.3]} s={[0.11, 0.34, 0.11]} />)}
          <S c="#2a2018" p={[0, 0.88, 0]} s={[0.62, 0.24, 0.55]} />
          {Array.from({length: 10}, (_, i) => <S key={'g' + i} c={[ORANGE, '#e8a83a', '#c6530d'][i % 3]}
            p={[-0.42 + (i % 5) * 0.21, 1.02 + Math.abs(Math.sin(f * 0.17 + i * 2.1)) * 0.17, -0.18 + Math.floor(i / 5) * 0.34]}
            s={[0.11, 0.09, 0.11]} />)}
          <Steam p={[0, 1.15, 0]} f={f} big={1.35} />
        </group>
        <Jar p={[0.28, 0.48 + lift2 * 0.58, -0.18]} s={0.88} fill={0.92} r={[0, 0, (1 - lift2) * 0.05]} />
        <Bunting f={f} y={3.05} z={-1.5} />
        <LampHang p={[0, 3.05, -0.7]} f={f} c={ORANGE} />
        <FgCandy seed={5} />
      </group>; }
    case 'laribukakantin': {
      const cx = -1.3 + ease * 1.6;
      return <group>
        <Sky kind="golden" /><Birds f={f} />
        <Floor id="floor-grass" draw={grassPaint} />
        <B c="#e8d8a8" p={[0, 0.04, -0.3]} s={[7.0, 0.08, 1.7]} />
        <School f={f} sign="BUKA!" />
        <Jar p={[cx + 0.32, 1.32 + Math.abs(Math.sin(lf * 0.34)) * 0.07, -0.35]} s={0.76} fill={0.92} r={[0, 0, Math.sin(lf * 0.17) * 0.1]} />
        <CandyFall f={f} x={cx - 0.4} y0={1.6} y1={0.5} z={-0.55} n={8} spread={0.45} />
        <Leaves f={f} />
        <FgCandy seed={0} />
      </group>; }
    case 'pasarkarung':
      return <group>
        <Pasar sign="PERMEN KILOAN" f={f} />
        <Sack p={[0.22, 0.08 + lift * 0.55, -0.5]} s={0.8} r={[0, 0, (1 - lift) * 0.07]} />
        <CandyFall f={f} x={0.55} y0={1.6} y1={0.55} z={0.05} n={8} spread={0.4} />
        <FgCandy seed={1} />
      </group>;
    case 'pikuljalan': {
      const cx = -1.3 + ease * 1.6;
      const ax = 3.1 - ease * 6.2;
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <Floor id="floor-dirt" draw={dirtPaint} />
        <B c="#8a8f9a" p={[0, 0.04, -0.75]} s={[7.2, 0.08, 1.5]} />
        {Array.from({length: 8}, (_, i) => <B key={i} c="#ffffff" p={[-2.8 + i * 0.8, 0.09, -0.75]} s={[0.42, 0.02, 0.09]} />)}
        {[[-2.15, '#fdeec8', PINK], [-0.7, '#e8f4d8', TEAL], [0.85, '#ffe9b8', RED], [2.3, '#f7d9a8', GRAPE]].map(([x, wall, roof], i) =>
          <group key={i} position={[x as number, 0, -2.05]}>
            <B c={wall as string} p={[0, 0.9, 0]} s={[1.35, 1.8, 0.5]} />
            <B c={roof as string} p={[0, 1.95, 0]} s={[1.6, 0.2, 0.9]} r={[0, 0, i % 2 ? 0.08 : -0.08]} />
            <B c="#bff0fa" p={[0.3, 1.2, 0.28]} s={[0.48, 0.58, 0.05]} />
            <B c={WOOD_D} p={[-0.32, 0.62, 0.28]} s={[0.46, 1.24, 0.05]} />
          </group>)}
        <Angkot p={[ax, 0, -1.18]} f={f} />
        <Sack p={[cx - 0.22, 0.66 + Math.abs(Math.sin(lf * 0.34)) * 0.07, -0.38]} s={0.85} r={[0, 0, 0.32 + Math.sin(lf * 0.17) * 0.08]} />
        <Bike p={[2.4 - ease * 4.6, 0, -0.82]} f={f} c={LEMON} />
        <Leaves f={f} />
        <FgCandy seed={2} />
      </group>; }
    case 'nahpapan':
      return <group>
        <Kantin sign="KANTIN SEKOLAH" f={f} stripe={MINT} />
        <group position={[0.12, 1.8, -1.15]} rotation={[0, 0, Math.sin(f * 0.07) * 0.02]}>
          <B c={WOOD_D} p={[0, 0, -0.05]} s={[1.55, 1.2, 0.09]} />
          <Tex id="board10" p={[0, 0, 0.02]} s={[1.42, 1.08]} draw={board10Tex} basic />
        </group>
        <Jar p={[-1.35, 1.28, -0.7]} s={1.0} fill={0.9} />
        <CandyFall f={f} x={0.35} y0={2.5} y1={0.9} z={0.15} n={13} spread={1.1} />
        <FgCandy seed={3} />
      </group>;
    case 'bukutabungan': {
      const press = Math.pow(Math.abs(Math.sin(lf * 0.14)), 1.5);
      return <group>
        <Kantin sign="TABUNGAN" f={f} stripe={TEAL} />
        <group position={[-0.18, 1.05, -0.55]} rotation={[0, 0.05, -0.02]}>
          <B c={PINK_D} p={[0, 0, -0.05]} s={[1.42, 1.62, 0.09]} />
          <Tex id="ledger" p={[0, 0, 0.02]} s={[1.3, 1.5]} draw={ledgerTex} basic />
        </group>
        <group position={[0.62, 1.62 - press * 0.42, -0.3]}>
          <C c={RED} p={[0, 0.22, 0]} s={[0.09, 0.34, 0.09]} />
          <S c={RED} p={[0, 0.44, 0]} s={[0.13, 0.1, 0.13]} />
          <B c={WOOD_D} p={[0, 0, 0]} s={[0.52, 0.14, 0.4]} />
          <Sign text="LUNAS" p={[0, -0.02, 0.21]} w={0.46} h={0.16} bg={CREAM} fg={RED} />
        </group>
        <Jar p={[0.85, 0.62, -0.45]} s={0.9} fill={0.55 + t * 0.35} label="TABUNGAN" />
        <CandyFall f={f} x={0.85} y0={1.75} y1={1.05} z={-0.25} n={9} spread={0.3} />
        <FgCandy seed={4} />
      </group>; }
    case 'papanecu': {
      const pointY = 1.45 - (0.5 + 0.5 * Math.sin(lf * 0.1)) * 0.75;
      return <group>
        <Kantin sign="PAPAN KANTIN" f={f} stripe={PINK} />
        <group position={[-0.28, 1.1, -0.6]}>
          <B c={WOOD_D} p={[0, 0, -0.05]} s={[1.62, 1.5, 0.09]} />
          <Tex id="board10" p={[0, 0, 0.02]} s={[1.48, 1.36]} draw={board10Tex} basic />
        </group>
        <group position={[0.95, 1.12, -0.65]} rotation={[0, -0.08, 0]}>
          <B c={WOOD_D} p={[0, 0, -0.04]} s={[0.82, 1.3, 0.07]} />
          <Sign text="HARGA|3RB|2RB|5RB" p={[0, 0, 0.02]} w={0.72} h={1.18} bg="#2e3138" fg="#ffe98a" />
        </group>
        <group position={[0.52, pointY, -0.25]}>
          <B c="#f2b63a" p={[0.22, -0.1, 0]} s={[0.55, 0.09, 0.09]} r={[0, 0, -0.45]} />
          <S c="#f8e6d6" p={[0, 0, 0]} s={[0.13, 0.13, 0.11]} />
          <Glow c={LEMON} p={[-0.16, 0.05, 0.05]} s={0.06 + 0.02 * Math.sin(f * 0.3)} />
        </group>
        {Array.from({length: 7}, (_, i) => <Glow key={i} c={LEMON}
          p={[-0.95 + (i % 4) * 0.55, 0.55 + Math.floor(i / 4) * 1.15 + Math.sin(f * 0.2 + i * 2) * 0.05, -0.25]}
          s={0.045 + 0.02 * Math.abs(Math.sin(f * 0.25 + i))} />)}
        <CandyFall f={f} x={1.05} y0={2.1} y1={0.8} z={0.05} n={7} spread={0.3} />
        <FgCandy seed={5} />
      </group>; }
    case 'piringnasi': {
      const cx = -1.05 + ease * 1.1;
      return <group>
        <Tex id="wall-saji" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f7e2b8', MINT, TEAL)} />
        <Floor id="floor-tile-saji" draw={tilesPaint('#f7e2b8', '#d8b878')} />
        <Sign text="NASI + LAUK" p={[0, 2.42, -1.84]} w={1.6} h={0.48} bg={TEAL} />
        <Shelf p={[-2.05, 0, -1.55]} seed={0} />
        <group position={[2.0, 0, -1.5]}>
          {[0.6, 1.2, 1.8].map((y, i) => <B key={i} c={WOOD} p={[0, y, 0]} s={[1.4, 0.07, 0.45]} />)}
          {Array.from({length: 12}, (_, i) => <C key={i} c="#ffffff"
            p={[-0.5 + (i % 4) * 0.34, 0.72 + Math.floor(i / 4) * 0.6, 0.02]} s={[0.15, 0.07, 0.15]} />)}
        </group>
        <Counter p={[0.4, 0, -1.12]} w={2.6} />
        <group position={[cx + 0.42, 1.12 + Math.abs(Math.sin(lf * 0.3)) * 0.05, 0.02]} rotation={[0, 0, Math.sin(lf * 0.15) * 0.05]}>
          <B c="#c8ced8" p={[0, 0, 0]} s={[0.95, 0.07, 0.65]} />
          {[0, 1, 2].map((i) => <group key={i} position={[-0.28 + i * 0.28, 0.1 + (i === 1 ? 0.16 : 0), 0]}>
            <C c="#ffffff" p={[0, 0, 0]} s={[0.2, 0.07, 0.2]} />
            <S c="#ffffff" p={[0, 0.1, 0]} s={[0.16, 0.11, 0.16]} />
            <S c={[ORANGE, RED, GREEN][i]} p={[0.1, 0.08, 0.08]} s={[0.09, 0.07, 0.09]} />
          </group>)}
          <Steam p={[0, 0.3, 0]} f={f} big={1.0} />
        </group>
        <Bunting f={f} y={3.05} z={-1.5} />
        <LampHang p={[0, 3.05, -0.7]} f={f} c={MINT} />
        <FgCandy seed={0} />
      </group>; }
    case 'tukartoples': {
      const give = sm(t / 0.55);
      return <group>
        <Kantin sign="MAKAN GRATIS!" f={f} stripe={LEMON} />
        <Jar p={[-0.05 + give * 0.36, 0.72 + give * 0.36 + Math.sin(f * 0.12) * 0.03, -0.12]} s={0.85} fill={0.98} label="PENUH" />
        <CandyFall f={f} x={0.55} y0={2.2} y1={1.15} z={0.1} n={10} spread={0.7} />
        <FgCandy seed={1} />
      </group>; }
    case 'makanbersama':
      return <group>
        <Kantin sign="MAKAN BERSAMA" f={f} stripe={MINT} />
        {[-0.55, 0.42].map((x, i) => <group key={i} position={[x, 0, 0.18]}>
          <B c={WOOD} p={[0, 0.52, 0]} s={[1.05, 0.08, 0.7]} />
          {[[-0.44, -0.26], [0.44, -0.26], [-0.44, 0.26], [0.44, 0.26]].map(([lx, lz], k) =>
            <B key={k} c={WOOD_D} p={[lx, 0.26, lz]} s={[0.07, 0.52, 0.07]} />)}
          <C c="#ffffff" p={[-0.2, 0.62, 0.05]} s={[0.2, 0.07, 0.2]} />
          <S c="#ffffff" p={[-0.2, 0.72, 0.05]} s={[0.16, 0.11, 0.16]} />
          <S c={ORANGE} p={[-0.08, 0.68, 0.14]} s={[0.09, 0.07, 0.09]} />
          <C c={PINK} p={[0.28, 0.68, -0.05]} s={[0.09, 0.24, 0.09]} />
          <Steam p={[-0.2, 0.82, 0.08]} f={f + i * 11} big={0.75} />
        </group>)}
        <CandyPile p={[0.0, 0.58, 0.3]} s={0.8} n={9} />
        <CandyFall f={f} x={-0.9} y0={2.2} y1={1.0} z={0.1} n={7} spread={0.35} />
        <FgCandy seed={2} />
      </group>;
    case 'uangbesar':
      return <group>
        <Kantin sign="UANG BESAR!" f={f} stripe={GRAPE} />
        <group position={[-0.72, 1.62 + Math.sin(f * 0.16) * 0.09, 0.05]} rotation={[0, 0, -0.25 + Math.sin(f * 0.16) * 0.2]}>
          <Bill label="50RB" col="#3a7fd0" s={1.22} p={[0, 0, 0]} />
        </group>
        <group position={[-0.08, 1.78 + Math.cos(f * 0.15) * 0.09, -0.25]} rotation={[0, 0, 0.2 + Math.cos(f * 0.15) * 0.2]}>
          <Bill label="100RB" col={RED} s={1.18} p={[0, 0, 0]} />
        </group>
        {Array.from({length: 8}, (_, i) => { const u = (f * 0.014 + i / 8) % 1;
          return <Bill key={i} label={i % 2 ? '20RB' : '50RB'} col={i % 2 ? '#2f9a5a' : '#3a7fd0'} s={0.85}
            p={[-1.4 + ((i * 0.47 + f * 0.012) % 2.9), 2.5 - u * 1.7, -0.35 + (i % 3) * 0.25]}
            r={[Math.sin(f * 0.1 + i) * 0.5, 0, f * 0.06 + i]} />; })}
        <Jar p={[0.95, 1.25, -0.7]} s={0.95} fill={0.75} />
        <FgCandy seed={3} />
      </group>;
    case 'antrelompat':
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <Floor id="floor-grass" draw={grassPaint} />
        <B c="#e8d8a8" p={[0, 0.04, -0.35]} s={[7.0, 0.08, 1.9]} />
        <School f={f} sign="KANTIN" />
        <Jar p={[-0.38, 1.45, -0.2]} s={0.88} fill={0.8} r={[0, 0, -0.8 + Math.sin(lf * 0.11) * 0.12]} />
        <CandyFall f={f} x={0.35} y0={1.85} y1={0.55} z={0.12} n={18} spread={1.15} />
        <Bunting f={f} y={2.95} z={-1.25} />
        <Leaves f={f} n={7} />
        <FgCandy seed={4} />
      </group>;
    case 'topleskosong': {
      const shake = Math.sin(lf * 0.35) * 0.14;
      const roll = sm((t - 0.35) / 0.55);
      return <group>
        <Kantin sign="KOSONG!" f={f} stripe={RED} />
        <Jar p={[0.15, 1.12 + lift * 0.22, -0.5]} s={1.55} fill={0.04} r={[0, 0, Math.PI + shake]} label="KOSONG" />
        <Candy c={PINK} p={[0.15 + roll * 0.85, 0.42 - roll * 0.3 + Math.abs(Math.sin(roll * 9)) * 0.08, 0.05]} s={1.6} r={[0, 0, roll * 7]} />
        <CandyFall f={f} x={-1.05} y0={2.1} y1={0.9} z={0.1} n={6} spread={0.3} />
        <FgCandy seed={5} />
      </group>; }
    case 'laribelilagi': {
      const cx = -1.35 + ease * 1.7;
      const bx = 2.7 - ease * 5.4;
      return <group>
        <Sky kind="golden" /><Birds f={f} />
        <Floor id="floor-dirt" draw={dirtPaint} />
        <B c="#a87f52" p={[0, 0.04, -0.3]} s={[7.0, 0.08, 1.7]} />
        <School f={f} sign="BELI LAGI!" />
        <Sack p={[cx - 0.32, 0.7 + Math.abs(Math.sin(lf * 0.36)) * 0.08, -0.38]} s={0.85} full={false}
          r={[0, 0, 0.4 + Math.sin(lf * 0.2) * 0.18]} />
        <group position={[-1.65, 0, -1.15]}>
          <C c={WOOD_D} p={[0, 1.25, 0]} s={[0.05, 2.5, 0.05]} />
          <group position={[0, 2.55, 0]} rotation={[0, 0, Math.sin(f * 0.22) * 0.4]}>
            <Cone c="#f2b63a" p={[0, -0.14, 0]} s={[0.24, 0.36, 0.24]} />
            <Glow c={RED} p={[0, -0.34, 0.05]} s={0.07} />
          </group>
        </group>
        <Bike p={[bx, 0, -1.05]} f={f} c={PINK} />
        <Leaves f={f} />
        <FgCandy seed={0} />
      </group>; }
    default:
      return <group><Sky kind="day" /><Floor id="floor-grass" draw={grassPaint} /><FgCandy /></group>;
  }
};
export const SetAfter: React.FC<P> = () => null;
