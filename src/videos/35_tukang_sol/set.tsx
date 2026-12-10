// Set: one shared stage redressed per shot into 13 physically different places.
// Dominant palette TEAL + BRICK RED + LEATHER CREAM + BROWN; marble white-gold mansion,
// black-yellow tire workshop, blue-grey rain, purple-gold ballroom. DENSE layered sets
// (shoe racks >=18 pairs, tire stacks, box stacks fill the frame, empty band <10%),
// hero sign centre zone whole with >=8% margin (fixing Timbangan's clipped sign),
// max 2 readable signs/shot. TARGET MOTION 25: moving background in EVERY shot
// (passing motor/car, crowd, bunting, rain, rotating fan, swaying chandelier,
// appearing tread prints, confetti, leaves). Cyclic props (hammer/saw/needle/press)
// are computed from the same shot-local lf the rig actions receive in stage.ts.
// Kit primitives + canvas only. DOF off in engine — everything sharp.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '35_tukang_sol/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
const TEAL = '#0f5a5e', TEAL_D = '#083f44', BRICK = '#b2391f', CREAM = '#f7ead2',
  LEATHER = '#4a2410', LEATHER_D = '#331806', GOLD = '#d8a040', NAVY = '#24365e',
  TIRE = '#22242a', WOOD = '#8a5a2e', WOOD_D = '#5a3616', YE = '#ffc61a';
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 24);
const sph = new THREE.SphereGeometry(1, 20, 14);
const cone = new THREE.ConeGeometry(1, 1, 24);
const tor = new THREE.TorusGeometry(1, 0.34, 12, 36);
const cache = new Map<string, THREE.MeshToonMaterial>();
const mat = (c: string) => { let m = cache.get(c); if (!m) cache.set(c, m = new THREE.MeshToonMaterial({color: c})); return m; };
const B: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={box} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const C: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={cyl} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const S: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={sph} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Cone: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={cone} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Tor: React.FC<{c: string; p: V; s: number; r?: V}> = ({c, p, s, r}) => <mesh geometry={tor} material={mat(c)} position={p} scale={[s, s, s]} rotation={r} castShadow receiveShadow />;
const Glow: React.FC<{c: string; p: V; s: number}> = ({c, p, s}) => <mesh position={p} scale={[s, s, s]}><sphereGeometry args={[1, 16, 12]} /><meshBasicMaterial color={c} toneMapped={false} /></mesh>;
const R = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const sm = (t: number) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = TEAL_D, fg = '#ffffff', r}) => {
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
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1e8ad8'); gr.addColorStop(0.6, '#8fd4f0'); gr.addColorStop(1, '#fdf3d8');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.95)';
  for (let i = 0; i < 7; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.4, s = 36 + R(i + 7) * 64;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.34, 0, 0, 7); g.fill(); } }
};
const skyRain = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3a4a66'); gr.addColorStop(0.6, '#6a7f9e'); gr.addColorStop(1, '#a8b8cc');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(40,52,74,.85)';
  for (let i = 0; i < 6; i++) { const x = R(i + 8) * w, y = h * (0.08 + R(i + 4) * 0.22), s = 70 + R(i) * 90;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 12, s, s * 0.36, 0, 0, 7); g.fill(); } }
};
const wallPaint = (base: string, stripe: string, low: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 86) { g.fillStyle = stripe; g.globalAlpha = 0.3; g.fillRect(x, 0, 34, h * 0.74); g.globalAlpha = 1; }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(60,40,20,${0.04 + R(i) * 0.08})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h * 0.7, 24 + R(i + 9) * 80, 10 + R(i + 3) * 30, 0, 0, 7); g.fill(); }
  g.fillStyle = low; g.fillRect(0, h * 0.74, w, h * 0.26);
};
const marblePaint = (g: G, w: number, h: number) => {
  g.fillStyle = '#f4f0e8'; g.fillRect(0, 0, w, h);
  const tw = w / 6, th = h / 6;
  for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) {
    g.fillStyle = (x + y) % 2 ? '#ece5d8' : '#f8f4ec'; g.fillRect(x * tw, y * th, tw, th);
    g.strokeStyle = 'rgba(160,140,110,.5)'; g.lineWidth = 3;
    for (let v = 0; v < 3; v++) { g.beginPath(); let px = x * tw + R(x * 9 + y * 3 + v) * tw, py = y * th;
      g.moveTo(px, py); for (let k = 0; k < 4; k++) { px += (R(v * 7 + k + x) - 0.5) * tw * 0.5; py += th / 4; g.lineTo(px, py); } g.stroke(); }
  }
  g.strokeStyle = '#b8a888'; g.lineWidth = 5;
  for (let i = 0; i <= 6; i++) { g.beginPath(); g.moveTo(i * tw, 0); g.lineTo(i * tw, h); g.stroke(); g.beginPath(); g.moveTo(0, i * th); g.lineTo(w, i * th); g.stroke(); }
};
const asphaltPaint = (g: G, w: number, h: number) => {
  g.fillStyle = '#4a4e58'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 500; i++) { g.fillStyle = R(i) > 0.5 ? 'rgba(255,255,255,.10)' : 'rgba(0,0,0,.18)';
    g.beginPath(); g.ellipse(R(i + 3) * w, R(i + 7) * h, 5 + R(i) * 26, 3 + R(i + 2) * 10, R(i) * 3, 0, 7); g.fill(); }
  g.fillStyle = '#f2d24a';
  for (let x = 0; x < w; x += 170) g.fillRect(x, h * 0.47, 95, 14);
};
const planks = (c1: string, c2: string) => (g: G, w: number, h: number) => {
  const rows = 7, th = h / rows;
  for (let y = 0; y < rows; y++) { g.fillStyle = y % 2 ? c1 : c2; g.fillRect(0, y * th, w, th);
    g.strokeStyle = 'rgba(60,38,18,.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
};
const treadTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#1c1e24'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#343842';
  for (let row = 0; row < 7; row++) for (let col = 0; col < 4; col++) {
    const x = w * (0.14 + col * 0.24), y = h * (0.1 + row * 0.13);
    g.save(); g.translate(x, y); g.rotate(col % 2 ? 0.55 : -0.55); g.fillRect(-w * 0.075, -h * 0.028, w * 0.15, h * 0.056); g.restore();
  }
  g.strokeStyle = '#ffc61a'; g.lineWidth = 10; g.strokeRect(14, 14, w - 28, h - 28);
  g.fillStyle = '#ffc61a'; g.textAlign = 'center'; g.font = `bold ${h * 0.13}px Georgia,serif`;
  g.fillText('BAN TRUK', w / 2, h * 0.54, w * 0.9);
};
const notaTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#fdf6e0'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#c8b898'; g.lineWidth = 3;
  for (let y = h * 0.3; y < h; y += h * 0.16) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.textAlign = 'center'; g.fillStyle = '#7a2f12'; g.font = `bold ${h * 0.15}px Georgia,serif`;
  g.fillText('NOTA SOL', w / 2, h * 0.2, w * 0.85);
  g.fillStyle = '#2a2a2a'; g.font = `bold ${h * 0.13}px Georgia,serif`;
  g.fillText('SOL BAN 25RB', w / 2, h * 0.48, w * 0.9);
  g.fillStyle = '#b2391f'; g.fillText('LUNAS!', w / 2, h * 0.74, w * 0.8);
};
const priceTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#fff8e8'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#d8a040'; g.lineWidth = 12; g.strokeRect(16, 16, w - 32, h - 32);
  g.textAlign = 'center'; g.fillStyle = '#5a2e12'; g.font = `bold ${h * 0.16}px Georgia,serif`;
  g.fillText('SEPATU KULIT', w / 2, h * 0.3, w * 0.9);
  g.fillStyle = '#b2391f'; g.font = `bold ${h * 0.24}px Georgia,serif`;
  g.fillText('Rp5.000.000', w / 2, h * 0.62, w * 0.92);
  g.fillStyle = '#0f5a5e'; g.font = `bold ${h * 0.13}px Georgia,serif`;
  g.fillText('ASLI IMPOR', w / 2, h * 0.84, w * 0.85);
};
// ---------- shared props ----------
const Birds: React.FC<{f: number}> = ({f}) => (<group>
  {[-1.8, -0.5, 1.1].map((x, i) => <group key={i} position={[x + Math.sin(f * 0.055 + i * 2) * 0.4, 3.55 + i * 0.22, -2.7]}>
    <B c="#3a2a1a" p={[-0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, 0.45 + Math.sin(f * 0.55 + i) * 0.35]} />
    <B c="#3a2a1a" p={[0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, -0.45 - Math.sin(f * 0.55 + i) * 0.35]} />
  </group>)}
</group>);
const Leaves: React.FC<{f: number; n?: number; cols?: string[]}> = ({f, n = 9, cols = ['#7ec83a', YE, '#e87a3a']}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.013 + i / n) % 1;
    return <S key={i} c={cols[i % cols.length]} p={[-2.2 + ((i * 0.67 + f * 0.02) % 4.4), 2.7 - u * 2.5, -0.4 + (i % 3) * 0.55]} s={[0.1, 0.05, 0.02]} r={[0, 0, f * 0.16 + i]} />; })}
</group>);
const Rain: React.FC<{f: number; n?: number}> = ({f, n = 42}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.045 + R(i + 5)) % 1;
    return <B key={i} c="#bfe0f4" p={[-2.6 + R(i + 11) * 5.2, 3.2 - u * 3.2, -1.4 + (i % 4) * 0.6]} s={[0.022, 0.42, 0.022]} r={[0, 0, 0.18]} />; })}
</group>);
const Splash: React.FC<{p: V; f: number; n?: number; big?: number}> = ({p, f, n = 10, big = 1}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => { const u = ((f * 0.05 + i / n) % 1);
    return <Glow key={i} c="#dff2fc" p={[(R(i + 5) - 0.5) * 0.9 * big, 0.08 + u * 0.5 * big, (R(i + 9) - 0.5) * 0.35]} s={(0.03 + u * 0.04) * big} />; })}
</group>);
const Sparks: React.FC<{p: V; f: number; n?: number; c?: string}> = ({p, f, n = 9, c = YE}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => { const u = ((f * 0.055 + i / n) % 1), a = R(i + 3) * 6.28;
    return <Glow key={i} c={c} p={[Math.cos(a) * u * 0.85, u * 0.7 - u * u * 0.55, Math.sin(a) * u * 0.35]} s={0.032 * (1 - u * 0.5)} />; })}
</group>);
const Bunting: React.FC<{f: number; y?: number; z?: number}> = ({f, y = 3.05, z = -1.5}) => (<group>
  {Array.from({length: 11}, (_, i) => <Cone key={i} c={[BRICK, YE, TEAL, '#e85a7a'][i % 4]}
    p={[-2.2 + i * 0.44, y - Math.sin(i / 10 * Math.PI) * 0.28 + Math.sin(f * 0.18 + i) * 0.05, z]} s={[0.2, 0.38, 0.03]}
    r={[Math.PI, 0, Math.sin(f * 0.22 + i * 1.3) * 0.48]} />)}
</group>);
const Fan: React.FC<{p: V; f: number}> = ({p, f}) => (<group position={p}>
  <C c="#3a3f48" p={[0, 0, -0.05]} s={[0.34, 0.07, 0.34]} r={[Math.PI / 2, 0, 0]} />
  <group rotation={[0, 0, f * 0.95]}>
    {[0, 1, 2].map((i) => <S key={i} c="#c8d4dc" p={[Math.cos(i * 2.09) * 0.17, Math.sin(i * 2.09) * 0.17, 0.02]} s={[0.19, 0.1, 0.02]} r={[0, 0, i * 2.09 + 0.5]} />)}
  </group>
  <Glow c={GOLD} p={[0, 0, 0.05]} s={0.06} />
</group>);
const LampHang: React.FC<{p: V; f: number; c?: string}> = ({p, f, c = TEAL_D}) => (
  <group position={p} rotation={[0, 0, Math.sin(f * 0.1) * 0.17]}>
    <C c="#2e3138" p={[0, 0.42, 0]} s={[0.025, 0.85, 0.025]} />
    <Cone c={c} p={[0, 0, 0]} s={[0.38, 0.3, 0.38]} />
    <Glow c="#ffd98a" p={[0, -0.15, 0.03]} s={0.15 + 0.03 * Math.sin(f * 0.3)} />
  </group>);
const Chandelier: React.FC<{p: V; f: number}> = ({p, f}) => (
  <group position={p} rotation={[0, 0, Math.sin(f * 0.085) * 0.19]}>
    <C c={GOLD} p={[0, 0.5, 0]} s={[0.03, 1.0, 0.03]} />
    <Tor c={GOLD} p={[0, 0, 0]} s={0.42} r={[Math.PI / 2, 0, 0]} />
    {Array.from({length: 8}, (_, i) => { const a = i / 8 * 6.283;
      return <Glow key={i} c="#ffe9a8" p={[Math.cos(a) * 0.42, 0.1 + 0.02 * Math.sin(f * 0.3 + i), Math.sin(a) * 0.42]} s={0.075} />; })}
    <Glow c="#fff3c8" p={[0, -0.12, 0]} s={0.13} />
  </group>);
/** hero leather shoe, toe +x; tread=true gives black tire-tread sole with blocks */
const Shoe: React.FC<{p: V; s?: number; r?: V; col?: string; tread?: boolean}> = ({p, s = 1, r, col = LEATHER, tread}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <B c={tread ? TIRE : LEATHER_D} p={[0, 0.05, 0]} s={[0.82, 0.1, 0.3]} />
  {tread && Array.from({length: 6}, (_, i) => <B key={i} c="#343842" p={[-0.33 + i * 0.13, -0.015, 0]} s={[0.09, 0.05, 0.32]} r={[0, i % 2 ? 0.35 : -0.35, 0]} />)}
  <B c={col} p={[-0.32, 0.16, 0]} s={[0.18, 0.24, 0.28]} />
  <B c={col} p={[-0.14, 0.24, 0]} s={[0.34, 0.28, 0.28]} />
  <B c={col} p={[0.17, 0.17, 0]} s={[0.46, 0.17, 0.27]} r={[0, 0, -0.2]} />
  <S c={col} p={[0.39, 0.12, 0]} s={[0.2, 0.12, 0.145]} />
  <S c="#1c1008" p={[-0.17, 0.39, 0]} s={[0.16, 0.05, 0.11]} />
  {[0, 1, 2].map((i) => <B key={'l' + i} c={CREAM} p={[0.02 + i * 0.11, 0.3 - i * 0.04, 0]} s={[0.05, 0.03, 0.22]} r={[0, 0, -0.35]} />)}
  <Glow c="#ffe9c8" p={[0.32, 0.2, 0.13]} s={0.03} />
</group>);
const MiniShoe: React.FC<{p: V; col: string; r?: V}> = ({p, col, r}) => (<group position={p} rotation={r}>
  <B c={LEATHER_D} p={[0, 0.025, 0]} s={[0.34, 0.05, 0.14]} />
  <S c={col} p={[0.02, 0.1, 0]} s={[0.19, 0.1, 0.08]} />
  <B c={col} p={[-0.13, 0.09, 0]} s={[0.1, 0.13, 0.13]} />
</group>);
const SHOE_COLS = [LEATHER, BRICK, TEAL, NAVY, '#e85a7a', GOLD, '#5a3a7a', '#2f9a3a'];
/** packed shoe rack: 3 shelves x 6 pairs = 18 shoes */
const ShoeRack: React.FC<{p: V; w?: number; seed?: number}> = ({p, w = 2.2, seed = 0}) => (<group position={p}>
  <B c={WOOD_D} p={[-w / 2, 1.05, -0.05]} s={[0.09, 2.1, 0.4]} /><B c={WOOD_D} p={[w / 2, 1.05, -0.05]} s={[0.09, 2.1, 0.4]} />
  {[0.32, 0.98, 1.64].map((y, row) => <group key={row}>
    <B c={WOOD} p={[0, y, 0]} s={[w + 0.15, 0.08, 0.48]} />
    {Array.from({length: 6}, (_, i) => <MiniShoe key={i}
      p={[-w / 2 + 0.28 + i * (w - 0.5) / 5, y + 0.04, 0.05]} col={SHOE_COLS[(i + row * 3 + seed) % 8]} />)}
  </group>)}
  <B c={TEAL_D} p={[0, 2.16, -0.02]} s={[w + 0.25, 0.12, 0.55]} />
</group>);
const ShoeBox: React.FC<{p: V; s?: number; r?: V; col?: string}> = ({p, s = 1, r, col = NAVY}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <B c={col} p={[0, 0, 0]} s={[0.85, 0.42, 0.55]} />
  <B c={GOLD} p={[0, 0.24, 0]} s={[0.9, 0.08, 0.6]} />
  <B c={CREAM} p={[0, 0.02, 0.285]} s={[0.5, 0.24, 0.02]} />
</group>);
const BoxStack: React.FC<{p: V; n?: number; seed?: number}> = ({p, n = 4, seed = 0}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => <ShoeBox key={i} p={[(R(i + seed) - 0.5) * 0.14, 0.22 + i * 0.46, 0]}
    r={[0, (R(i + seed + 4) - 0.5) * 0.35, 0]} col={[NAVY, BRICK, TEAL, LEATHER][(i + seed) % 4]} />)}
</group>);
/** truck tire facing camera, tread blocks around, optional spin */
const Tire: React.FC<{p: V; s?: number; spin?: number; r?: V}> = ({p, s = 1, spin = 0, r}) => (
  <group position={p} rotation={r} scale={[s, s, s]}>
    <group rotation={[0, 0, spin]}>
      <Tor c={TIRE} p={[0, 0, 0]} s={0.52} />
      {Array.from({length: 12}, (_, i) => { const a = i / 12 * 6.283;
        return <B key={i} c="#343842" p={[Math.cos(a) * 0.68, Math.sin(a) * 0.68, 0]} s={[0.17, 0.11, 0.3]} r={[0, 0, a + (i % 2 ? 0.3 : -0.3)]} />; })}
      <C c="#9aa2ae" p={[0, 0, 0]} s={[0.3, 0.34, 0.3]} r={[Math.PI / 2, 0, 0]} />
      <C c={GOLD} p={[0, 0, 0.1]} s={[0.11, 0.16, 0.11]} r={[Math.PI / 2, 0, 0]} />
    </group>
  </group>);
const TireStack: React.FC<{p: V; n?: number}> = ({p, n = 3}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => <Tire key={i} p={[(i % 2) * 0.16 - 0.08, 0.72 + i * 0.42, -i * 0.1]} s={0.95} r={[Math.PI / 2.4, 0, i * 0.4]} />)}
</group>);
/** one tread footprint print on the floor (chevron blocks) */
const Print: React.FC<{p: V; s?: number; r?: number}> = ({p, s = 1, r = 0}) => (<group position={p} rotation={[0, r, 0]} scale={[s, 1, s]}>
  <B c="#1c1e24" p={[0, 0.02, 0]} s={[0.58, 0.04, 0.34]} />
  {Array.from({length: 5}, (_, i) => <B key={i} c="#3c4048" p={[-0.22 + i * 0.11, 0.026, 0]} s={[0.075, 0.02, 0.3]} r={[0, i % 2 ? 0.4 : -0.4, 0]} />)}
</group>);
/** prints appearing one by one along +x as lf advances */
const PrintTrail: React.FC<{x0: number; z: number; lf: number; n?: number; step?: number; s?: number}> = ({x0, z, lf, n = 6, step = 13, s = 1}) => (<group>
  {Array.from({length: n}, (_, i) => lf > i * step
    ? <Print key={i} p={[x0 + i * 0.52 * s, 0.02, z + (i % 2 ? 0.17 : -0.17) * s]} s={s} />
    : null)}
</group>);
const Motor: React.FC<{f: number; z?: number; speed?: number; col?: string}> = ({f, z = 0.95, speed = 0.016, col = BRICK}) => {
  const x = -3.4 + ((f * speed) % 1) * 6.8;
  return <group position={[x, 0, z]} scale={[0.62, 0.62, 0.62]}>
    <Tor c={TIRE} p={[-0.42, 0.3, 0]} s={0.24} /><Tor c={TIRE} p={[0.45, 0.3, 0]} s={0.24} />
    <B c={col} p={[0, 0.55, 0]} s={[0.95, 0.3, 0.3]} r={[0, 0, 0.08]} />
    <B c="#2e3138" p={[-0.18, 0.78, 0]} s={[0.55, 0.12, 0.34]} />
    <B c={TEAL} p={[-0.05, 1.12, 0]} s={[0.34, 0.55, 0.3]} r={[0, 0, -0.25]} />
    <S c="#f2d6bd" p={[0.08, 1.52, 0]} s={[0.19, 0.19, 0.19]} />
    <S c={YE} p={[0.08, 1.6, 0]} s={[0.21, 0.15, 0.21]} />
    <B c={NAVY} p={[0.22, 0.72, 0.1]} s={[0.5, 0.14, 0.14]} r={[0, 0, -0.5]} />
    <Glow c="#fff3c8" p={[0.55, 0.72, 0.12]} s={0.07} />
  </group>;
};
const Car: React.FC<{f: number; z?: number; speed?: number; col?: string; dir?: number}> = ({f, z = -1.9, speed = 0.008, col = NAVY, dir = 1}) => {
  const u = (f * speed) % 1, x = dir > 0 ? -3.8 + u * 7.6 : 3.8 - u * 7.6;
  return <group position={[x, 0, z]} scale={[dir, 1, 1]}>
    <B c={col} p={[0, 0.5, 0]} s={[1.9, 0.55, 0.8]} />
    <B c={col} p={[-0.1, 0.95, 0]} s={[1.05, 0.5, 0.72]} />
    <B c="#bff0fa" p={[-0.1, 0.97, 0.38]} s={[0.95, 0.4, 0.04]} />
    <Tor c={TIRE} p={[-0.62, 0.3, 0.42]} s={0.24} /><Tor c={TIRE} p={[0.62, 0.3, 0.42]} s={0.24} />
    <Glow c="#fff3c8" p={[0.98, 0.55, 0.3]} s={0.08} />
  </group>;
};
const Bench: React.FC<{p: V; w?: number}> = ({p, w = 1.9}) => (<group position={p}>
  <B c={WOOD} p={[0, 0.66, 0]} s={[w, 0.1, 0.95]} />
  {[[-w / 2 + 0.1, -0.38], [w / 2 - 0.1, -0.38], [-w / 2 + 0.1, 0.38], [w / 2 - 0.1, 0.38]].map(([x, z], i) =>
    <B key={i} c={WOOD_D} p={[x, 0.31, z]} s={[0.09, 0.62, 0.09]} />)}
  <B c={WOOD_D} p={[0, 0.18, 0]} s={[w - 0.2, 0.07, 0.7]} />
</group>);
const Sky: React.FC<{kind: 'day' | 'rain'}> = ({kind}) => (<group>
  <Tex id={'sky-' + kind} p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={kind === 'rain' ? skyRain : skyDay} basic />
  {kind === 'day' && <><Glow c="#ffd98a" p={[2.7, 3.9, -3.3]} s={0.42} /><Glow c="#fff3c8" p={[2.7, 3.9, -3.25]} s={0.3} /></>}
</group>);
const Floor: React.FC<{id: string; draw: (g: G, w: number, h: number) => void}> = ({id, draw}) =>
  <Tex id={id} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={draw} />;
const FgShoe: React.FC<{col?: string}> = ({col = LEATHER}) => (<group>
  <Shoe p={[-1.22, -0.34, 1.05]} s={0.78} r={[0, 0.5, 0]} col={col} tread />
  <Shoe p={[1.24, -0.36, 1.1]} s={0.72} r={[0, -0.6, 0]} col={BRICK} />
</group>);
/** street stall exterior, dense: awning, racks, sign centre, bunting */
const Stall: React.FC<{sign: string; f: number; signBg?: string}> = ({sign, f, signBg = TEAL_D}) => (<group>
  <Sky kind="day" /><Birds f={f} />
  <Floor id="floor-asphalt" draw={asphaltPaint} />
  <Tex id="wall-stall" p={[0, 1.7, -2.4]} s={[8.6, 3.4]} draw={wallPaint('#f2e2c4', TEAL, '#8a6a48')} />
  {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? CREAM : BRICK} p={[-1.9 + i * 0.475, 2.95, -1.5]} s={[0.475, 0.05, 1.0]} r={[0.45, 0, 0]} />)}
  <Sign text={sign} p={[0, 1.98, -2.05]} w={1.16} h={0.42} bg={signBg} />
  <ShoeRack p={[-1.95, 0, -1.7]} w={1.55} seed={1} />
  <ShoeRack p={[2.0, 0, -1.7]} w={1.55} seed={4} />
  <BoxStack p={[-1.45, 0, -1.35]} n={3} seed={2} />
  <Bunting f={f} y={3.25} z={-1.2} />
  <Leaves f={f} n={7} />
</group>);
/** marble mansion interior: columns, chandelier, curtains, sofa */
const Mansion: React.FC<{f: number; sign?: string}> = ({f, sign}) => (<group>
  <Tex id="wall-mansion" p={[0, 2.05, -2.1]} s={[8.8, 4.1]} draw={wallPaint('#f7ead2', GOLD, '#c8a878')} />
  <Floor id="floor-marble" draw={marblePaint} />
  {[-2.3, 2.3].map((x, i) => <group key={i} position={[x, 0, -1.7]}>
    <C c={CREAM} p={[0, 1.6, 0]} s={[0.24, 3.2, 0.24]} />
    <B c={GOLD} p={[0, 3.15, 0]} s={[0.62, 0.16, 0.62]} /><B c={GOLD} p={[0, 0.1, 0]} s={[0.62, 0.2, 0.62]} />
  </group>)}
  <group position={[1.75, 0, -1.75]}>
    <B c={BRICK} p={[0, 0.45, 0]} s={[1.5, 0.55, 0.6]} /><B c={BRICK} p={[0, 0.85, -0.22]} s={[1.5, 0.6, 0.22]} />
    <B c={GOLD} p={[-0.45, 0.62, 0.32]} s={[0.4, 0.32, 0.08]} /><B c={TEAL} p={[0.4, 0.62, 0.32]} s={[0.4, 0.32, 0.08]} />
  </group>
  <group position={[-1.85, 1.75, -1.95]}>
    <B c={WOOD_D} p={[0, 0, -0.03]} s={[1.15, 1.5, 0.07]} /><B c="#bff0fa" p={[0, 0, 0.02]} s={[1.0, 1.35, 0.03]} />
    <B c={BRICK} p={[-0.62, 0, 0.06]} s={[0.3, 1.55, 0.05]} r={[0, 0, Math.sin(f * 0.13) * 0.16]} />
    <B c={BRICK} p={[0.62, 0, 0.06]} s={[0.3, 1.55, 0.05]} r={[0, 0, -Math.sin(f * 0.13 + 1) * 0.16]} />
  </group>
  <Chandelier p={[0.3, 2.95, -1.1]} f={f} />
  {sign && <Sign text={sign} p={[0, 2.5, -1.95]} w={1.2} h={0.44} bg={NAVY} fg="#ffe9a8" />}
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t, lf} = shotAt(f);
  const ease = 1 - (1 - t) * (1 - t);
  // dig cycle (24f) — same formula as rig 'dig', hammer/needle sync via shot-local lf
  const digUp = 0.5 + 0.5 * Math.sin((lf % 24) / 24 * Math.PI * 2 - 1.0);
  // angkat cycle (54f) — same lift as rig 'angkat'
  const au = (lf % 54) / 54;
  const lift = sm((au - 0.25) / 0.3) * (1 - sm((au - 0.8) / 0.18));
  // sapu stroke — same as rig 'sapu'
  const sawSw = Math.sin(lf * 0.16);
  // tanam press cycle (28f)
  const press = Math.abs(Math.sin(lf / 20 * Math.PI * 2));
  const Hammer: React.FC<{p: V}> = ({p}) => (
    <group position={p} rotation={[0, 0, -0.1 - digUp * 1.45]}>
      <C c={WOOD} p={[0, 0.3, 0]} s={[0.045, 0.62, 0.045]} />
      <B c="#3a3f48" p={[0, 0.66, 0]} s={[0.34, 0.17, 0.17]} />
    </group>);
  switch (name) {
    case 'lapakpalu':
      return <group>
        <Stall sign="SOL SEPATU" f={f} />
        <Bench p={[0.55, 0, -0.7]} w={1.5} />
        <Shoe p={[0.42, 0.72, -0.62]} s={1.05} r={[0, -0.25, 0]} tread />
        <Hammer p={[-0.08, 1.0, -0.25]} />
        <Sparks p={[0.42, 1.0, -0.35]} f={f} n={8} />
        <Motor f={f} z={0.5} speed={0.034} />
        <FgShoe />
      </group>;
    case 'jejakecu': {
      const step = Math.sin(lf * 0.34);
      return <group>
        <Mansion f={f} sign="JEJAK BAN" />
        <PrintTrail x0={-1.55} z={-0.4} lf={lf} n={6} step={7} s={1.65} />
        <Shoe p={[-0.55 + ease * 1.4, 0.18 + Math.abs(step) * 0.48, -0.28]} s={1.25} r={[0, -0.3, step * 0.28]} tread />
        <Shoe p={[-1.25 + ease * 1.4, 0.08 + Math.abs(Math.cos(lf * 0.34)) * 0.42, -0.75]} s={1.1} r={[0, -0.2, -step * 0.24]} col={LEATHER_D} tread />
        <Print p={[0.1, 0.02, 0.75]} s={2.1} />
        <Sparks p={[0.2, 0.25, 0]} f={f} n={6} c="#ffffff" />
      </group>; }
    case 'labelharga':
      return <group>
        <Tex id="wall-toko" p={[0, 2.05, -2.0]} s={[8.6, 4.1]} draw={wallPaint('#24365e', GOLD, '#16223e')} />
        <Floor id="floor-marble" draw={marblePaint} />
        <ShoeRack p={[-2.0, 0, -1.5]} w={1.6} seed={2} />
        <group position={[Math.sin(lf * 0.08) * 0.22, Math.abs(Math.sin(lf * 0.16)) * 0.1, 0]}><BoxStack p={[1.95, 0, -1.45]} n={4} seed={1} /></group>
        <Leaves f={f} n={12} cols={[GOLD, YE, '#fff3c8']} />
        <B c={WOOD_D} p={[0, 0.42, -0.6]} s={[2.3, 0.14, 1.0]} />
        <C c={GOLD} p={[0, 0.55, -0.55]} s={[0.62, 0.09, 0.62]} />
        <group position={[Math.sin(lf * 0.07) * 0.2, 1.05 + Math.abs(Math.sin(lf * 0.14)) * 0.16, -0.55]} rotation={[Math.sin(lf * 0.1) * 0.07, Math.sin(lf * 0.09) * 0.36, Math.sin(lf * 0.11) * 0.09]}>
          <ShoeBox p={[0, 0, 0]} s={1.9} col={NAVY} />
          <Sign text="SEPATU KULIT|Rp5.000.000|ASLI IMPOR" p={[0, 0.02, 0.68]} w={1.3} h={0.74} bg="#b2391f" fg="#fff8e8" />
          <Shoe p={[0.05, 0.5 + Math.abs(Math.sin(lf * 0.2)) * 0.14, 0]} s={0.95} r={[0, -0.85 + Math.sin(lf * 0.12) * 0.3, 0.08 + Math.sin(lf * 0.2) * 0.12]} />
        </group>
        <LampHang p={[-1.2, 3.05, -0.8]} f={f} c={NAVY} /><LampHang p={[1.2, 3.05, -0.8]} f={f + 9} c={BRICK} />
        <Sparks p={[0.7, 1.7, -0.2]} f={f} n={12} />
        <FgShoe />
      </group>;
    case 'ujiselip': {
      const cx = -1.25 + Math.min(1, t / 0.55) * 1.4;
      return <group>
        <Sky kind="rain" /><Floor id="floor-marble" draw={marblePaint} />
        <Tex id="wall-teras" p={[0, 1.9, -2.3]} s={[8.6, 3.8]} draw={wallPaint('#f7ead2', TEAL, '#7a8a96')} />
        <Sign text="LANTAI LICIN" p={[0, 2.5, -2.05]} w={1.22} h={0.44} bg={BRICK} />
        {[-2.1, 2.1].map((x, i) => <C key={i} c={CREAM} p={[x, 1.6, -1.7]} s={[0.22, 3.2, 0.22]} />)}
        <PrintTrail x0={-1.5} z={-0.25} lf={lf} n={5} step={12} />
        <Rain f={f} n={46} />
        <Splash p={[cx + 0.3, 0.05, 0]} f={f} n={12} big={1.2} />
        <group position={[-1.8, 0, -1.2]}>{[0, 1, 2].map((i) => <S key={i} c="#2f7a3a" p={[i * 0.3 - 0.3, 0.45 + (i % 2) * 0.25, 0]} s={[0.34, 0.4, 0.3]} />)}
          <C c={BRICK} p={[0, 0.22, 0]} s={[0.42, 0.45, 0.42]} /></group>
        <FgShoe />
      </group>; }
    case 'gerbanglari': {
      const cx = -1.4 + ease * 1.85;
      return <group>
        <Sky kind="day" /><Birds f={f} /><Floor id="floor-asphalt" draw={asphaltPaint} />
        <group position={[-0.6, 0, -2.1]}>
          <B c="#f7ead2" p={[0, 1.15, 0]} s={[3.4, 2.3, 0.5]} />
          <B c={NAVY} p={[0, 2.45, 0]} s={[3.8, 0.28, 0.9]} r={[0, 0, 0.04]} />
          <B c="#bff0fa" p={[-0.9, 1.45, 0.28]} s={[0.8, 0.85, 0.05]} /><B c="#bff0fa" p={[0.9, 1.45, 0.28]} s={[0.8, 0.85, 0.05]} />
          <B c={WOOD_D} p={[0, 0.75, 0.28]} s={[0.75, 1.5, 0.06]} />
        </group>
        <Sign text="RUMAH MEWAH" p={[0, 1.92, -1.8]} w={1.05} h={0.4} bg={NAVY} fg="#ffe9a8" />
        {[-2.15, 1.65].map((x, i) => <group key={i} position={[x, 0, -1.35]}>
          <B c={CREAM} p={[0, 1.05, 0]} s={[0.42, 2.1, 0.42]} /><S c={GOLD} p={[0, 2.3, 0]} s={[0.3, 0.3, 0.3]} />
          <B c={NAVY} p={[i ? -0.75 : 0.75, 1.0, 0]} s={[1.1, 1.9, 0.07]} r={[0, i ? -0.7 - t * 0.3 : 0.7 + t * 0.3, 0]} />
        </group>)}
        <ShoeBox p={[cx + 0.68, 1.22 + Math.abs(Math.sin(lf * 0.34)) * 0.08, -0.05]} s={0.8} r={[0, 0.2, Math.sin(lf * 0.2) * 0.12]} />
        <Bunting f={f} y={3.0} z={-1.6} />
        <Leaves f={f} n={9} />
        <FgShoe />
      </group>; }
    case 'serahsepatu':
      return <group>
        <Tex id="wall-lapak-in" p={[0, 2.05, -2.0]} s={[8.6, 4.1]} draw={wallPaint('#f2e2c4', BRICK, '#8a6a48')} />
        <Floor id="floor-plank" draw={planks('#a8703a', '#8a5a2e')} />
        <Sign text="SOL SEPATU" p={[0, 1.98, -1.85]} w={1.18} h={0.42} bg={TEAL_D} />
        <ShoeRack p={[-2.0, 0, -1.5]} w={1.65} seed={3} />
        <ShoeRack p={[2.05, 0, -1.5]} w={1.65} seed={6} />
        <Bench p={[-0.1, 0, -0.85]} w={2.0} />
        <ShoeBox p={[0.05, 0.92 + lift * 0.32, -0.45]} s={1.0} r={[0, -0.2 + lift * 0.2, lift * 0.06]} />
        <Fan p={[1.35, 2.45, -1.8]} f={f} />
        <Bunting f={f} y={3.2} z={-1.3} />
        <LampHang p={[-0.9, 3.05, -0.8]} f={f} />
        <FgShoe />
      </group>;
    case 'palujahit':
      return <group>
        <Tex id="wall-kerja" p={[0, 2.05, -2.0]} s={[8.6, 4.1]} draw={wallPaint('#e8d8b8', TEAL, '#6a4a2e')} />
        <Floor id="floor-plank" draw={planks('#a8703a', '#8a5a2e')} />
        <Sign text="JAHIT SOL" p={[0.15, 1.98, -1.85]} w={1.12} h={0.42} bg={BRICK} />
        <ShoeRack p={[2.05, 0, -1.5]} w={1.6} seed={5} />
        <group position={[-1.95, 0, -1.45]}>
          {[0.7, 1.35, 2.0].map((y, i) => <B key={i} c={WOOD} p={[0, y, 0]} s={[1.35, 0.07, 0.5]} />)}
          {Array.from({length: 9}, (_, i) => <C key={i} c={SHOE_COLS[i % 8]}
            p={[-0.42 + (i % 3) * 0.42, 0.92 + Math.floor(i / 3) * 0.65, 0.05]} s={[0.14, 0.34, 0.14]} />)}
        </group>
        <Bench p={[0.42, 0, -0.65]} w={1.7} />
        <Shoe p={[0.42, 0.72 + (1 - digUp) * 0.09, -0.58]} s={1.15} r={[0, -0.3, (1 - digUp) * 0.1]} tread />
        <Hammer p={[-0.1, 1.02, -0.22]} />
        <group position={[0.72, 1.62 - digUp * 0.72, -0.3]} rotation={[0, 0, 0.5]}>
          <C c="#c8ced8" p={[0, 0, 0]} s={[0.025, 0.85, 0.025]} />
          <Tor c={BRICK} p={[0, 0.5, 0]} s={0.09} />
        </group>
        <Sparks p={[0.4, 1.05, -0.05]} f={f} n={9} />
        <Fan p={[-1.25, 2.5, -1.8]} f={f} />
        <LampHang p={[0.7, 3.05, -0.8]} f={f} c={BRICK} />
        <FgShoe />
      </group>;
    case 'piala': {
      const bob = Math.abs(Math.sin(lf * 0.38)) * 0.26;
      return <group>
        <Tex id="wall-piala" p={[0, 2.05, -2.0]} s={[8.6, 4.1]} draw={wallPaint('#f2e2c4', TEAL, '#8a6a48')} />
        <Floor id="floor-plank" draw={planks('#a8703a', '#8a5a2e')} />
        <Sign text="SELESAI!" p={[0.1, 1.98, -1.85]} w={1.08} h={0.44} bg={TEAL_D} fg="#ffe9a8" />
        <ShoeRack p={[-1.95, 0, -1.5]} w={1.7} seed={7} />
        <ShoeRack p={[2.0, 0, -1.5]} w={1.7} seed={2} />
        <Shoe p={[-0.5, 1.66 + bob, -0.1]} s={1.25} r={[0, -0.35, Math.sin(lf * 0.6) * 0.3]} tread />
        <Sparks p={[-0.5, 2.1, 0]} f={f} n={10} />
        <Bunting f={f} y={3.25} z={-1.25} />
        <BoxStack p={[1.25, 0, -0.85]} n={3} seed={3} />
        <FgShoe />
      </group>; }
    case 'marmerjalan': {
      return <group>
        <Mansion f={f} />
        <PrintTrail x0={-1.6} z={-0.25} lf={lf} n={7} step={10} />
        <Leaves f={f} n={10} cols={['#ffffff', GOLD, CREAM]} />
        <FgShoe />
      </group>; }
    case 'istrianak':
      return <group>
        <Mansion f={f} sign="JEJAK APA?!" />
        <PrintTrail x0={-0.9} z={0.15} lf={lf} n={5} step={9} s={1.1} />
        <Shoe p={[-0.85 + Math.min(1, lf / 55) * 1.7, 0.16 + Math.abs(Math.sin(lf * 0.3)) * 0.34, 0.32]} s={1.05} r={[0, -0.35, Math.sin(lf * 0.3) * 0.22]} tread />
        <Leaves f={f} n={8} cols={['#ffffff', GOLD, CREAM]} />
        <group position={[-1.55, 0, -0.7]}>
          <B c={TEAL} p={[0, 0.45, 0]} s={[1.3, 0.55, 0.6]} /><B c={TEAL} p={[0, 0.85, -0.22]} s={[1.3, 0.6, 0.22]} />
          <B c={YE} p={[0.3, 0.62, 0.32]} s={[0.38, 0.3, 0.08]} />
        </group>
        <Sparks p={[0.3, 0.35, 0.1]} f={f} n={6} c="#ffffff" />
        <FgShoe />
      </group>;
    case 'sopirpanik':
      return <group>
        <Tex id="wall-garasi" p={[0, 2.05, -2.05]} s={[8.8, 4.1]} draw={wallPaint('#d8dde4', NAVY, '#5a6472')} />
        <Floor id="floor-asphalt" draw={asphaltPaint} />
        <Sign text="TRUK MASUK?!" p={[-0.1, 1.9, -1.9]} w={1.02} h={0.38} bg={BRICK} />
        <group position={[1.55, 0, -1.35]} scale={[-1, 1, 1]}>
          <B c={NAVY} p={[0, 0.52, 0]} s={[2.1, 0.58, 0.85]} />
          <B c={NAVY} p={[-0.1, 1.0, 0]} s={[1.15, 0.52, 0.76]} />
          <B c="#bff0fa" p={[-0.1, 1.02, 0.4]} s={[1.02, 0.42, 0.04]} />
          <Tor c={TIRE} p={[-0.68, 0.32, 0.45]} s={0.26} /><Tor c={TIRE} p={[0.68, 0.32, 0.45]} s={0.26} />
          <Glow c="#fff3c8" p={[1.08, 0.58, 0.3]} s={0.09} />
        </group>
        <Tire p={[-1.95, 0.78, -1.3]} s={1.0} spin={f * 0.03} />
        <TireStack p={[-1.6, 0, -1.85]} n={3} />
        <PrintTrail x0={-1.3} z={-0.3} lf={999} n={6} step={1} />
        <LampHang p={[0.6, 3.05, -0.9]} f={f} c={NAVY} />
        <Sparks p={[0.75, 0.3, -0.1]} f={f} n={6} c="#ffffff" />
        <FgShoe />
      </group>;
    case 'marahbalik': {
      const runU = Math.min(1, t / 0.55), cx = -1.5 + (1 - (1 - runU) * (1 - runU)) * 1.55;
      const thrust = sm((t - 0.55) / 0.25);
      return <group>
        <Stall sign="SOL SEPATU" f={f} signBg={BRICK} />
        <Bench p={[0.55, 0, -0.75]} w={1.8} />
        <Shoe p={[cx + 0.25 + thrust * 0.45, 1.9 - thrust * 0.75 + Math.abs(Math.sin(lf * 0.34)) * 0.1 * (1 - thrust), -0.05]}
          s={1.2} r={[0, -0.4, Math.sin(lf * 0.25) * 0.2 * (1 - thrust) - thrust * 0.3]} tread />
        <PrintTrail x0={-1.7} z={-0.25} lf={lf} n={6} step={12} />
        <Motor f={f + 40} z={0.55} speed={0.032} col={TEAL} />
        <FgShoe />
      </group>; }
    case 'nahpotong':
      return <group>
        <Sky kind="day" /><Birds f={f} /><Floor id="floor-asphalt" draw={asphaltPaint} />
        <Tex id="wall-bengkel" p={[0, 1.85, -2.35]} s={[8.8, 3.7]} draw={wallPaint('#3a3f48', YE, '#22242a')} />
        <Sign text="BAN TRUK BEKAS" p={[0, 1.98, -2.0]} w={1.22} h={0.44} bg="#22242a" fg={YE} />
        <TireStack p={[-2.05, 0, -1.4]} n={4} />
        <TireStack p={[2.1, 0, -1.5]} n={3} />
        <Tire p={[1.15, 0.78, -1.15]} s={1.05} spin={f * 0.11} />
        <Tire p={[0.35, 0.82, -0.55]} s={1.2} />
        <group position={[-0.02 + sawSw * 0.36, 1.3 + Math.abs(sawSw) * 0.08, -0.18]} rotation={[0, 0, -0.35 + sawSw * 0.22]}>
          <B c="#c8ced8" p={[0, 0, 0]} s={[0.95, 0.16, 0.04]} />
          {Array.from({length: 7}, (_, i) => <Cone key={i} c="#9aa2ae" p={[-0.4 + i * 0.13, -0.13, 0]} s={[0.05, 0.12, 0.04]} r={[Math.PI, 0, 0]} />)}
          <B c={BRICK} p={[-0.62, 0.05, 0]} s={[0.28, 0.3, 0.09]} />
        </group>
        <B c={TIRE} p={[0.35, 0.16 + Math.abs(Math.sin(lf * 0.18)) * 0.22, 0.25]} s={[0.85, 0.14, 0.4]} r={[0.2, 0.4 + lf * 0.02, 0.1]} />
        <Sparks p={[0.3, 1.1, -0.15]} f={f} n={16} />
        <Bunting f={f} y={3.2} z={-1.4} />
        <FgShoe />
      </group>;
    case 'pasangsol':
      return <group>
        <Tex id="wall-malam" p={[0, 2.05, -2.0]} s={[8.6, 4.1]} draw={wallPaint('#4a3a5e', GOLD, '#2e2438')} />
        <Floor id="floor-plank" draw={planks('#7a5230', '#5f3f24')} />
        <ShoeRack p={[-2.0, 0, -1.5]} w={1.6} seed={1} />
        <TireStack p={[2.05, 0, -1.45]} n={3} />
        <Bench p={[0.4, 0, -0.6]} w={1.8} />
        <Shoe p={[0.4, 0.74, -0.5]} s={1.15} r={[0, -0.35, 0]} tread />
        <group position={[0.4 + Math.sin(lf * 0.09) * 0.1, 1.62 - press * 0.62, -0.4]}>
          <B c="#3a3f48" p={[0, 0, 0]} s={[0.95, 0.18, 0.55]} />
          <C c={WOOD} p={[0, 0.35, 0]} s={[0.05, 0.55, 0.05]} />
          <S c={BRICK} p={[0, 0.68, 0]} s={[0.13, 0.13, 0.13]} />
        </group>
        <group position={[0.98, 1.14 + Math.sin(lf * 0.15) * 0.06, -0.8]} rotation={[0, -0.18 + Math.sin(lf * 0.12) * 0.14, -0.03 + Math.sin(lf * 0.15) * 0.05]}>
          <B c={WOOD_D} p={[0, 0, -0.04]} s={[0.72, 0.92, 0.06]} />
          <Sign text="NOTA SOL|SOL BAN 25RB|LUNAS!" p={[0, 0, 0.01]} w={0.62} h={0.82} bg="#fdf6e0" fg="#7a2f12" />
        </group>
        <Splash p={[0.4, 0.95, 0.05]} f={f} n={14} big={1.5} />
        <Leaves f={f} n={8} cols={['#ffffff', '#ffd98a', CREAM]} />
        <LampHang p={[-0.5, 3.05, -0.8]} f={f} c={BRICK} /><LampHang p={[1.0, 3.05, -0.8]} f={f + 9} />
        <Fan p={[-1.3, 1.98, -1.8]} f={f} />
        <Sparks p={[0.35, 1.1, 0]} f={f} n={6} c="#ffd98a" />
        <FgShoe />
      </group>;
    case 'tapakecu': {
      const stomp = Math.abs(Math.sin(lf * 0.27));
      return <group>
        <Tex id="wall-bengkel2" p={[0, 2.05, -2.0]} s={[8.6, 4.1]} draw={wallPaint('#3a3f48', YE, '#22242a')} />
        <Floor id="floor-asphalt" draw={asphaltPaint} />
        <Tire p={[-1.95, 0.85, -1.35]} s={1.1} spin={f * 0.1} />
        <TireStack p={[2.05, 0, -1.45]} n={3} />
        <B c={WOOD} p={[0, 0.4, -0.65]} s={[2.4, 0.14, 1.0]} />
        <group position={[Math.sin(lf * 0.08) * 0.14, 1.0 + stomp * 0.4, -0.55]} rotation={[0.12, Math.sin(lf * 0.09) * 0.3, Math.sin(lf * 0.27) * 0.13]}>
          <Shoe p={[0, 0.18, -0.28]} s={2.0} r={[0, 0, 0]} tread />
          <Tex id="tread" p={[0, 0, 0.06]} s={[1.55, 0.95]} draw={treadTex} basic />
          <Sign text="ANTI SELIP" p={[0.52, 0.62, 0.1]} w={0.78} h={0.34} bg={YE} fg="#22242a" r={[0, 0, -0.14]} />
        </group>
        <Sparks p={[0, 0.55, 0]} f={f} n={16} c="#e8dcc0" />
        <LampHang p={[0, 3.05, -0.8]} f={f} c="#22242a" />
        <FgShoe />
      </group>; }
    case 'remstomp': {
      const cx = -1.35 + Math.min(1, t / 0.5) * 1.45;
      return <group>
        <Sky kind="rain" /><Floor id="floor-marble" draw={marblePaint} />
        <Tex id="wall-teras2" p={[0, 1.9, -2.3]} s={[8.6, 3.8]} draw={wallPaint('#f7ead2', BRICK, '#7a8a96')} />
        <Sign text="ANTI SELIP!" p={[0, 2.5, -2.05]} w={1.16} h={0.44} bg={TEAL_D} fg={YE} />
        {[-2.1, 2.1].map((x, i) => <C key={i} c={CREAM} p={[x, 1.6, -1.7]} s={[0.22, 3.2, 0.22]} />)}
        <PrintTrail x0={-1.6} z={-0.25} lf={lf} n={6} step={10} />
        <Rain f={f} n={46} />
        <Splash p={[cx + 0.35, 0.05, 0]} f={f} n={14} big={1.4} />
        <group position={[1.85, 0, -1.15]}>
          <Cone c={BRICK} p={[0, 1.55, 0]} s={[0.85, 0.4, 0.85]} r={[0, 0, Math.sin(f * 0.12) * 0.14]} />
          <C c={WOOD_D} p={[0, 0.8, 0]} s={[0.035, 1.6, 0.035]} />
        </group>
        <FgShoe />
      </group>; }
    case 'hujantangga':
      return <group>
        <Sky kind="rain" /><Floor id="floor-asphalt" draw={asphaltPaint} />
        <Tex id="wall-kantor" p={[0, 2.1, -2.4]} s={[9.0, 4.2]} draw={wallPaint('#8a9ab2', NAVY, '#4a5a72')} />
        <Sign text="TANGGA LICIN" p={[-0.35, 1.92, -2.05]} w={1.02} h={0.38} bg={NAVY} fg="#ffe9a8" />
        {Array.from({length: 6}, (_, i) => <B key={i} c={i % 2 ? '#c8d2de' : '#aebacb'}
          p={[-1.25 + i * 0.55, 0.09 + i * 0.19, -0.55]} s={[0.62, 0.18 + i * 0.19, 1.5]} />)}
        <B c={GOLD} p={[0.15, 1.05, -1.25]} s={[3.6, 0.05, 0.05]} r={[0, 0, 0.33]} />
        {[-1.6, -0.4, 0.8, 1.9].map((x, i) => <C key={i} c={GOLD} p={[x, 0.55 + i * 0.21, -1.25]} s={[0.03, 1.1, 0.03]} />)}
        <group position={[1.95, 0, -1.5]}>
          <B c={NAVY} p={[0, 1.5, 0]} s={[1.3, 3.0, 0.4]} /><B c="#bff0fa" p={[0, 1.9, 0.22]} s={[0.95, 1.1, 0.04]} />
          <B c={GOLD} p={[0, 3.1, 0]} s={[1.5, 0.18, 0.6]} />
        </group>
        <Rain f={f} n={70} />
        <Splash p={[-0.8, 0.3, 0.1]} f={f} n={10} />
        <Splash p={[0.6, 0.85, -0.3]} f={f + 7} n={10} />
        <group position={[-1.7 + ((f * 0.012) % 1) * 3.4, 1.9 - ((f * 0.012) % 1) * 1.2, -0.9]} rotation={[0.4, 0, f * 0.1]}>
          <Cone c={YE} p={[0, 0, 0]} s={[0.55, 0.3, 0.55]} /><C c={WOOD_D} p={[0, -0.35, 0]} s={[0.03, 0.7, 0.03]} />
        </group>
        <FgShoe />
      </group>;
    case 'pesanbanyak':
      return <group>
        <Tex id="wall-pesan" p={[0, 2.05, -2.0]} s={[8.6, 4.1]} draw={wallPaint('#f2e2c4', TEAL, '#8a6a48')} />
        <Floor id="floor-plank" draw={planks('#a8703a', '#8a5a2e')} />
        <Sign text="SOL BAN LARIS" p={[0.1, 1.94, -1.85]} w={1.12} h={0.42} bg={BRICK} fg="#ffe9a8" />
        <ShoeRack p={[-2.0, 0, -1.5]} w={1.65} seed={4} />
        <BoxStack p={[1.95, 0, -1.4]} n={4} seed={2} />
        <BoxStack p={[-0.95, lift * 0.45, -0.35]} n={3} seed={0} />
        <Shoe p={[0.35, 1.15 + Math.abs(Math.sin(f * 0.45)) * 0.18, -0.2]} s={1.05} r={[0, -0.4, 0.15]} tread />
        <Bunting f={f} y={3.25} z={-1.25} />
        <Fan p={[1.3, 2.5, -1.8]} f={f} />
        <FgShoe />
      </group>;
    case 'dansa':
      return <group>
        <Tex id="wall-ballroom" p={[0, 2.05, -2.05]} s={[8.8, 4.1]} draw={wallPaint('#5a3a7a', GOLD, '#3a2452')} />
        <Floor id="floor-marble" draw={marblePaint} />
        <Sign text="PESTA DANSA" p={[0, 1.98, -1.9]} w={1.2} h={0.44} bg="#3a2452" fg="#ffe9a8" />
        <Chandelier p={[-0.9, 2.95, -1.1]} f={f} /><Chandelier p={[1.15, 2.95, -1.2]} f={f + 20} />
        {Array.from({length: 10}, (_, i) => { const a = i / 10 * 6.283;
          return <Print key={i} p={[-0.35 + Math.cos(a + lf * 0.025) * 0.85, 0.02, -0.3 + Math.sin(a + lf * 0.025) * 0.5]} s={0.85} r={-a} />; })}
        {Array.from({length: 26}, (_, i) => { const u = (f * 0.016 + i / 26) % 1;
          return <B key={'c' + i} c={SHOE_COLS[i % 8]} p={[-2.3 + ((i * 0.71 + f * 0.016) % 4.6), 3.0 - u * 2.8, -0.6 + (i % 3) * 0.5]}
            s={[0.09, 0.05, 0.02]} r={[f * 0.12 + i, 0, f * 0.09]} />; })}
        {[-2.25, 2.25].map((x, i) => <group key={i} position={[x, 0, -1.6]}>
          <C c={CREAM} p={[0, 1.6, 0]} s={[0.22, 3.2, 0.22]} /><Glow c={i ? '#e85ad8' : YE} p={[0, 2.5 + 0.15 * Math.sin(f * 0.25 + i * 3), 0.25]} s={0.14} />
        </group>)}
        <FgShoe col={BRICK} />
      </group>;
    case 'antreakhir': {
      const bob = Math.abs(Math.sin(lf * 0.38)) * 0.26;
      return <group>
        <Stall sign="SOL BAN TRUK" f={f} signBg={BRICK} />
        <Bench p={[0.45, 0, -0.8]} w={1.9} />
        <Shoe p={[-0.68, 1.68 + bob, -0.08]} s={1.25} r={[0, -0.35, Math.sin(lf * 0.6) * 0.3]} tread />
        <Shoe p={[0.3, 1.1 + Math.abs(Math.sin(f * 0.45)) * 0.18, -0.2]} s={1.0} r={[0, 0.4, -0.1]} />
        <Tire p={[1.55, 0.72, -0.85]} s={0.95} spin={f * 0.04} />
        <Sparks p={[-0.68, 2.15, 0]} f={f} n={9} />
        <Motor f={f + 15} z={0.55} speed={0.03} col={YE} />
        <FgShoe />
      </group>; }
    case 'trukparkir': {
      const cx = -1.4 + ease * 1.75;
      return <group>
        <Sky kind="day" /><Birds f={f} /><Floor id="floor-asphalt" draw={asphaltPaint} />
        {[[-2.05, '#fdeec8', BRICK], [-0.6, '#e8f4d8', TEAL_D], [0.95, '#ffe9b8', NAVY], [2.35, '#f7d9a8', LEATHER_D]].map(([x, wall, roof], i) =>
          <group key={i} position={[x as number, 0, -2.0]}>
            <B c={wall as string} p={[0, 0.85, 0]} s={[1.3, 1.7, 0.5]} />
            <B c={roof as string} p={[0, 1.85, 0]} s={[1.55, 0.18, 0.85]} r={[0, 0, i % 2 ? 0.09 : -0.09]} />
            <B c={WOOD_D} p={[-0.3, 0.6, 0.28]} s={[0.45, 1.2, 0.05]} />
            <B c="#bff0fa" p={[0.34, 1.15, 0.28]} s={[0.45, 0.55, 0.05]} />
          </group>)}
        <group position={[0.15, 0, -1.55]}>
          <C c={WOOD_D} p={[-0.65, 1.0, 0]} s={[0.04, 2.0, 0.04]} /><C c={WOOD_D} p={[0.65, 1.0, 0]} s={[0.04, 2.0, 0.04]} />
          <Sign text="TRUK PARKIR" p={[0, 1.9, 0.03]} w={1.02} h={0.4} bg={TEAL_D} fg={YE} />
        </group>
        <PrintTrail x0={-1.75} z={-0.25} lf={lf} n={7} step={11} />
        <Shoe p={[cx + 0.45, 0.5 + Math.abs(Math.sin(lf * 0.32)) * 0.1, 0.05]} s={0.8} r={[0, -0.4, Math.sin(lf * 0.32) * 0.12]} tread />
        <Bunting f={f} y={3.15} z={-1.35} />
        <Leaves f={f} n={9} />
        <Car f={f + 30} z={-1.6} speed={0.016} col={TEAL} />
        <FgShoe />
      </group>; }
    default:
      return <group><Sky kind="day" /><Floor id="floor-asphalt" draw={asphaltPaint} /></group>;
  }
};
export const SetAfter: React.FC<P> = () => null;
