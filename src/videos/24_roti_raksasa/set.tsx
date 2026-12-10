// Set: one shared stage redressed per shot into 18 visual backgrounds.
// Palette CREAM-BAKED-BROWN + BRICK-RED accent. Dense layered sets, hero sign in the
// centre zone (margin >=8% when first shown, max 2 readable signs/shot), foreground
// props filling the bottom, secondary motion every shot (steam, fire, wheel, birds,
// dough rising/swelling, string lights). Kit primitives + canvas only.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '24_roti_raksasa/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
const CREAM = '#fdf3d8', CRUST = '#c47a2e', CRUST_D = '#8a4f1a', DOUGH = '#eec27a', BRICK = '#b23a26', BRICK_D = '#7e2818', WOOD = '#8a5a2e', WOOD_D = '#5a3616';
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

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = BRICK, fg = '#ffffff', r}) => {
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
const skyWarm = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffd98a'); gr.addColorStop(0.55, '#ffe9b8'); gr.addColorStop(1, '#fff6dd');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.95)';
  for (let i = 0; i < 7; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.38, s = 36 + R(i + 7) * 64;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.34, 0, 0, 7); g.fill(); } }
};
const skyNight = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#33202e'); gr.addColorStop(0.6, '#5a3040'); gr.addColorStop(1, '#8a4a3a');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff3c8';
  for (let i = 0; i < 60; i++) { g.globalAlpha = 0.4 + R(i) * 0.6; g.beginPath(); g.arc(R(i + 3) * w, R(i + 9) * h * 0.6, 2 + R(i) * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1; g.beginPath(); g.arc(w * 0.8, h * 0.2, h * 0.09, 0, 7); g.fill();
};
const wallPaint = (base: string, stripe: string, low: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 86) { g.fillStyle = stripe; g.globalAlpha = 0.28; g.fillRect(x, 0, 34, h * 0.74); g.globalAlpha = 1; }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(90,54,22,${0.04 + R(i) * 0.08})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h * 0.7, 24 + R(i + 9) * 80, 10 + R(i + 3) * 30, 0, 0, 7); g.fill(); }
  g.fillStyle = low; g.fillRect(0, h * 0.74, w, h * 0.26);
  g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 4;
  for (let x = 0; x <= w; x += 86) { g.beginPath(); g.moveTo(x, h * 0.74); g.lineTo(x, h); g.stroke(); }
};
const brickPaint = (g: G, w: number, h: number) => {
  g.fillStyle = '#a83a26'; g.fillRect(0, 0, w, h);
  const bh = h / 9, bw = w / 7;
  for (let y = 0; y < 9; y++) for (let x = -1; x < 8; x++) {
    g.fillStyle = ['#b8442c', '#9c3420', '#c04e30'][(x + y * 3 + 9) % 3];
    g.fillRect(x * bw + (y % 2) * bw / 2 + 4, y * bh + 4, bw - 8, bh - 8); }
  g.fillStyle = 'rgba(40,16,8,.35)'; g.fillRect(0, h * 0.86, w, h * 0.14);
};
const crumbPaint = (g: G, w: number, h: number) => {
  g.fillStyle = '#f2d492'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { g.fillStyle = i % 3 ? 'rgba(196,122,46,.35)' : 'rgba(255,246,221,.8)';
    g.beginPath(); g.ellipse(R(i + 3) * w, R(i + 7) * h, 6 + R(i) * 30, 4 + R(i + 2) * 18, R(i) * 3, 0, 7); g.fill(); }
  const gr = g.createRadialGradient(w / 2, h * 0.45, h * 0.1, w / 2, h * 0.45, w * 0.62);
  gr.addColorStop(0, 'rgba(255,220,150,0)'); gr.addColorStop(1, 'rgba(138,79,26,.55)');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
};
const floorPaint = (c1: string, c2: string, line: string, n = 9) => (g: G, w: number, h: number) => {
  const rows = Math.round(n * h / w), tw = w / n, th = h / rows;
  for (let y = 0; y < rows; y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? c1 : c2; g.fillRect(x * tw, y * th, tw, th);
    g.fillStyle = `rgba(60,32,10,${R(x * 13 + y * 29) * 0.1})`; g.fillRect(x * tw, y * th, tw, th); }
  g.strokeStyle = line; g.lineWidth = 3;
  for (let x = 0; x <= n; x++) { g.beginPath(); g.moveTo(x * tw, 0); g.lineTo(x * tw, h); g.stroke(); }
  for (let y = 0; y <= rows; y++) { g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
};
const dirtPath = (base: string, speck: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 280; i++) { g.fillStyle = speck; g.globalAlpha = 0.12 + R(i) * 0.25;
    g.beginPath(); g.ellipse(R(i + 3) * w, R(i + 7) * h, 8 + R(i) * 42, 5 + R(i + 2) * 16, R(i) * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1;
};
const roadPaint = (g: G, w: number, h: number) => {
  g.fillStyle = '#6a5a4a'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(255,240,210,${R(i) * 0.14})`; g.fillRect(R(i + 3) * w, R(i + 7) * h, 4, 4); }
  g.fillStyle = CREAM;
  for (let x = 0; x < w; x += 150) g.fillRect(x, h * 0.46, 84, 16);
};
const checkTex = (g: G, w: number, h: number) => {
  const n = 6, s = w / n;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? BRICK : CREAM; g.fillRect(x * s, y * s, s, s); }
  g.strokeStyle = BRICK_D; g.lineWidth = 14; g.strokeRect(0, 0, w, h);
};
// ---------- shared props ----------
const Birds: React.FC<{f: number}> = ({f}) => (<group>
  {[-1.8, -0.5, 1.1].map((x, i) => <group key={i} position={[x + Math.sin(f * 0.03 + i * 2) * 0.22, 3.55 + i * 0.22, -2.7]}>
    <B c="#5a3616" p={[-0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, 0.45 + Math.sin(f * 0.35 + i) * 0.2]} />
    <B c="#5a3616" p={[0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, -0.45 - Math.sin(f * 0.35 + i) * 0.2]} />
  </group>)}
</group>);
const Steam: React.FC<{p: V; f: number; big?: number}> = ({p, f, big = 1}) => (<group position={p}>
  {Array.from({length: 5}, (_, i) => { const u = ((f * 0.014 + i / 5) % 1);
    return <Glow key={i} c="#ffffff" p={[Math.sin(f * 0.07 + i * 2.1) * 0.09 * big, u * 0.6 * big, 0.03]} s={(0.035 + u * 0.08) * big} />; })}
</group>);
/** white chef hat + red-brick checkered apron worn by the baker (head centre ~y1.09) */
const Chef: React.FC<{p: V}> = ({p}) => (<group position={p}>
  {/* hat band sits LOW, overlapping the skull (was floating above the head); slight +x for side lean */}
  <C c="#ffffff" p={[0.04, 1.18, 0]} s={[0.24, 0.17, 0.24]} />
  <S c="#ffffff" p={[0.04, 1.33, 0]} s={[0.27, 0.17, 0.27]} />
  <S c="#fdf6e8" p={[-0.11, 1.28, 0.04]} s={[0.15, 0.12, 0.15]} />
  <S c="#fdf6e8" p={[0.19, 1.28, 0.04]} s={[0.15, 0.12, 0.15]} />
  <Tex id="apron-check" p={[0.02, 0.52, 0.19]} s={[0.3, 0.42]} draw={checkTex} basic />
</group>);
/** a baked loaf: crust dome + pale score slashes */
const Loaf: React.FC<{p: V; s?: number; r?: V}> = ({p, s = 1, r}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <S c="#8a4f1a" p={[0, -0.05, 0]} s={[0.44, 0.24, 0.3]} />
  <S c="#c47a2e" p={[0, 0.02, 0.05]} s={[0.42, 0.26, 0.29]} />
  <S c="#e0a24e" p={[0, 0.11, 0.12]} s={[0.34, 0.18, 0.21]} />
  {[-0.21, 0, 0.21].map((x, i) => <group key={i}>
    <B c="#7e4413" p={[x, 0.23, 0.2]} s={[0.2, 0.05, 0.05]} r={[0.35, 0, 0.55]} />
    <B c="#f7e3b0" p={[x, 0.255, 0.21]} s={[0.17, 0.045, 0.05]} r={[0.35, 0, 0.55]} />
  </group>)}
</group>);
/** the giant loaf — story hero, grows between shots */
const GiantLoaf: React.FC<{p: V; s?: number; r?: V}> = ({p, s = 1, r}) => (<group position={p} rotation={r} scale={[s * 1.12, s * 0.94, s]}>
  {/* wooden board + checkered cloth under the loaf so it reads as bread on a tray, not a ball */}
  <B c={WOOD_D} p={[0, -1.04, 0.1]} s={[3.3, 0.12, 1.7]} />
  <Tex id="cloth-check" p={[0, -0.96, 0.32]} s={[3.1, 0.34]} r={[-0.5, 0, 0]} draw={checkTex} basic />
  {/* elongated loaf (not a ball): dark base crust -> golden body -> pale-gold crown */}
  <S c="#5f3208" p={[0, -0.34, 0]} s={[1.5, 0.72, 0.84]} />
  <S c="#8a4f1a" p={[0, -0.1, 0.08]} s={[1.52, 0.88, 0.85]} />
  <S c="#b06a24" p={[-0.08, 0.24, 0.3]} s={[1.28, 0.66, 0.6]} />
  <S c="#d99a44" p={[-0.15, 0.46, 0.42]} s={[0.95, 0.44, 0.45]} />
  {/* crust side bands (baked ridges) */}
  {[-1.05, -0.55, 0, 0.55, 1.05].map((x, i) => <S key={`bd${i}`} c="#6e3c10" p={[x, -0.42, 0.62 - Math.abs(x) * 0.18]} s={[0.16, 0.42, 0.14]} />)}
  {/* big diagonal score slashes across the crown: dark groove + pale opened crumb */}
  {[-0.85, -0.3, 0.25, 0.8].map((x, i) => <group key={i}>
    <B c="#4a2706" p={[x, 0.72 - Math.abs(x) * 0.2, 0.66]} s={[0.62, 0.14, 0.1]} r={[0.4, 0, 0.55]} />
    <B c="#fff3d0" p={[x, 0.78 - Math.abs(x) * 0.2, 0.69]} s={[0.55, 0.12, 0.1]} r={[0.4, 0, 0.55]} />
  </group>)}
  {/* baked speckles / flour dusting on the crust front */}
  {Array.from({length: 14}, (_, i) => <S key={`sp${i}`} c={i % 3 ? '#8a4f1a' : '#f2d492'}
    p={[-1.15 + R(i + 31) * 2.3, -0.55 + R(i + 47) * 0.95, 0.78 - Math.abs(-1.15 + R(i + 31) * 2.3) * 0.22]}
    s={[0.05 + R(i) * 0.05, 0.035, 0.03]} />)}
</group>);
const Sack: React.FC<{p: V; s?: number; r?: V; label?: string}> = ({p, s = 1, r, label = 'TEPUNG'}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <S c="#e8d9b0" p={[0, 0, 0]} s={[0.34, 0.42, 0.28]} />
  <C c="#c8a86a" p={[0, 0.42, 0]} s={[0.16, 0.14, 0.16]} />
  <Sign text={label} p={[0, 0.02, 0.29]} w={0.44} h={0.2} bg={CREAM} fg={BRICK_D} />
</group>);
const Table: React.FC<{p: V; w?: number}> = ({p, w = 1.9}) => (<group position={p}>
  <B c={WOOD} p={[0, 0.72, 0]} s={[w, 0.09, 0.85]} />
  {[[-w / 2 + 0.12, -0.32], [w / 2 - 0.12, -0.32], [-w / 2 + 0.12, 0.32], [w / 2 - 0.12, 0.32]].map(([x, z], i) =>
    <B key={i} c={WOOD_D} p={[x, 0.35, z]} s={[0.09, 0.7, 0.09]} />)}
</group>);
const ShelfBread: React.FC<{p: V}> = ({p}) => (<group position={p}>
  {[0.45, 1.1, 1.75].map((y, i) => <B key={i} c={WOOD} p={[0, y, 0]} s={[1.7, 0.07, 0.5]} />)}
  {[-0.8, 0.8].map((x, i) => <B key={i} c={WOOD_D} p={[x, 1.1, 0]} s={[0.08, 2.2, 0.5]} />)}
  {[0.62, 1.27, 1.92].map((y, r) => [-0.52, 0, 0.52].map((x, i) =>
    <Loaf key={`${r}-${i}`} p={[x, y, 0.05]} s={0.62} r={[0, R(r * 3 + i) * 0.5 - 0.25, 0]} />))}
</group>);
const Etalase: React.FC<{p: V; r?: V}> = ({p, r}) => (<group position={p} rotation={r}>
  <B c={WOOD_D} p={[0, 0.42, 0]} s={[1.55, 0.84, 0.62]} />
  <mesh position={[0, 1.18, 0]}><boxGeometry args={[1.55, 0.66, 0.62]} /><meshBasicMaterial color="#ffe9c8" transparent opacity={0.3} depthWrite={false} /></mesh>
  {[-0.48, 0, 0.48].map((x, i) => <Loaf key={i} p={[x, 1.02, 0.08]} s={0.66} />)}
  <B c={BRICK} p={[0, 1.55, 0]} s={[1.62, 0.07, 0.68]} />
</group>);
const LampHang: React.FC<{p: V; f: number; c?: string}> = ({p, f, c = BRICK}) => (<group position={p}>
  <C c="#3a2418" p={[0, 0.42, 0]} s={[0.025, 0.85, 0.025]} />
  <Cone c={c} p={[0, 0, 0]} s={[0.36, 0.28, 0.36]} />
  <Glow c="#ffd98a" p={[0, -0.14, 0.03]} s={0.13 + 0.012 * Math.sin(f * 0.2)} />
</group>);
const TreeWarm: React.FC<{p: V; s?: number}> = ({p, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <C c="#7a4a22" p={[0, 0.7, 0]} s={[0.14, 1.4, 0.14]} />
  <S c="#3a5a22" p={[0, 1.75, 0]} s={[0.75, 0.65, 0.6]} />
  <S c="#44662a" p={[-0.5, 1.4, 0.1]} s={[0.45, 0.4, 0.4]} />
  <S c="#3a5a22" p={[0.52, 1.45, -0.05]} s={[0.48, 0.42, 0.4]} />
</group>);
const PotPlant: React.FC<{p: V; s?: number}> = ({p, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <C c="#b85a32" p={[0, 0.2, 0]} s={[0.24, 0.4, 0.24]} />
  <S c="#5a7a30" p={[0, 0.55, 0]} s={[0.3, 0.26, 0.3]} />
  <Glow c="#e85a24" p={[0.16, 0.68, 0.16]} s={0.055} /><Glow c="#f2c230" p={[-0.14, 0.64, 0.18]} s={0.05} />
</group>);
const FgCrates: React.FC = () => (<group>
  <group position={[-1.12, 0, 0.8]} rotation={[0, 0.25, 0]}>
    <B c={WOOD} p={[0, 0.26, 0]} s={[0.7, 0.52, 0.55]} />
    <Loaf p={[0.05, 0.62, 0.05]} s={0.8} />
  </group>
  <Sack p={[0.9, 0.3, 0.82]} s={0.7} />
</group>);
const Sky: React.FC<{f: number; night?: boolean}> = ({f, night}) => (<group>
  <Tex id={night ? 'sky-night' : 'sky-warm'} p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={night ? skyNight : skyWarm} basic />
  <B c={night ? '#4a2c34' : '#d8a860'} p={[0, 0.72, -3.05]} s={[11, 1.5, 0.2]} />
  <S c={night ? '#5a3640' : '#c89858'} p={[-2.8, 1.25, -2.95]} s={[2.2, 0.75, 0.5]} />
  <S c={night ? '#5a3640' : '#c89858'} p={[2.9, 1.2, -2.95]} s={[2.1, 0.7, 0.5]} />
  {!night && <><Glow c="#ffcf6a" p={[2.7, 3.8, -3.3]} s={0.42} /><Glow c="#fff3c8" p={[2.7, 3.8, -3.25]} s={0.3} /><Birds f={f} /></>}
</group>);
const Floor: React.FC<{id: string; draw: (g: G, w: number, h: number) => void}> = ({id, draw}) =>
  <Tex id={id} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={draw} />;
const Wall: React.FC<{id: string; draw: (g: G, w: number, h: number) => void}> = ({id, draw}) =>
  <Tex id={id} p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={draw} />;
/** shop facade with door + awning, centred x=0.55 so the loaf can bulge from the door */
const Facade: React.FC<{sign: string}> = ({sign}) => (<group>
  <Tex id="wall-fasad" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f7e3b0', CRUST, BRICK_D)} />
  {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? CREAM : BRICK} p={[-1.9 + i * 0.475, 2.72, -1.4]} s={[0.475, 0.05, 0.95]} r={[0.42, 0, 0]} />)}
  <Sign text={sign} p={[-0.5, 2.28, -1.86]} w={0.94} h={0.38} bg={BRICK} />
  <B c={WOOD_D} p={[0.85, 1.0, -1.82]} s={[1.15, 2.0, 0.12]} />
  <B c="#2a1a10" p={[0.85, 0.98, -1.74]} s={[0.95, 1.86, 0.06]} />
  <B c={WOOD_D} p={[-1.35, 1.55, -1.82]} s={[1.3, 1.25, 0.1]} />
  <mesh position={[-1.35, 1.55, -1.75]}><planeGeometry args={[1.14, 1.09]} /><meshBasicMaterial color="#ffe9c8" toneMapped={false} /></mesh>
  {[-1.62, -1.08].map((x, i) => <Loaf key={i} p={[x, 1.3, -1.68]} s={0.55} />)}
</group>);
const Oven: React.FC<{p: V; f: number; s?: number}> = ({p, f, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <Tex id="oven-bata" p={[0, 1.25, -0.28]} s={[2.3, 2.5]} draw={brickPaint} />
  <S c="#1e0f08" p={[0, 0.85, -0.12]} s={[0.62, 0.62, 0.18]} />
  <B c="#1e0f08" p={[0, 0.42, -0.12]} s={[1.24, 0.85, 0.2]} />
  {[-0.3, 0, 0.3].map((x, i) => <Cone key={i} c={i % 2 ? '#f28a1e' : '#ffc23e'} p={[x, 0.55 + 0.06 * Math.sin(f * 0.4 + i * 2), 0.02]} s={[0.2, 0.55 + 0.12 * Math.sin(f * 0.35 + i), 0.2]} />)}
  <Glow c="#ff9a2e" p={[0, 0.5, 0.06]} s={0.3 + 0.03 * Math.sin(f * 0.3)} />
  <B c={WOOD_D} p={[0, 0.12, 0.18]} s={[1.5, 0.1, 0.5]} />
  <C c={BRICK_D} p={[0.75, 2.85, -0.28]} s={[0.2, 0.8, 0.2]} />
  <Steam p={[0.75, 3.3, -0.28]} f={f} big={0.8} />
</group>);
const Bunting: React.FC<{f: number; y?: number}> = ({f, y = 2.9}) => (<group>
  <B c="#5a3616" p={[0, y + 0.18, -1.5]} s={[5.4, 0.03, 0.03]} />
  {Array.from({length: 11}, (_, i) => <Cone key={i} c={[BRICK, '#f2c230', CREAM, CRUST][i % 4]}
    p={[-2.4 + i * 0.48, y - Math.sin(i / 10 * Math.PI) * 0.22 + Math.sin(f * 0.08 + i) * 0.02, -1.5]}
    s={[0.17, 0.34, 0.03]} r={[Math.PI, 0, Math.sin(f * 0.07 + i * 1.3) * 0.12]} />)}
</group>);

/** falling crumbs from a cut / loaf surface */
const Crumbs: React.FC<{f: number; x: number; y: number; z?: number; n?: number}> = ({f, x, y, z = 0.15, n = 7}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.035 + i / n) % 1;
    return <S key={i} c={i % 2 ? DOUGH : CRUST} p={[x + (R(i + 5) - 0.5) * 0.3, y - u * (y - 0.06), z]} s={[0.045, 0.035, 0.03]} />; })}
</group>);
/** dust puffs kicked up behind a runner at world x */
const Dust: React.FC<{f: number; x: number; z?: number}> = ({f, x, z = 0.1}) => (<group>
  {Array.from({length: 5}, (_, i) => { const u = (f * 0.05 + i / 5) % 1;
    return <Glow key={i} c="#e8d9b8" p={[x - 0.22 - u * 0.45, 0.08 + u * 0.22, z]} s={0.035 + u * 0.06} />; })}
</group>);
/** falling party confetti */
const Confetti: React.FC<{f: number}> = ({f}) => (<group>
  {Array.from({length: 30}, (_, i) => { const u = (f * 0.02 + R(i + 9)) % 1;
    return <B key={i} c={[BRICK, '#f2c230', CREAM, CRUST, '#5a7a30'][i % 5]}
      p={[-2.2 + R(i + 3) * 4.4 + Math.sin(f * 0.06 + i) * 0.12, 3.1 - u * 2.9, -0.5 + R(i + 7) * 0.7]}
      s={[0.09, 0.05, 0.02]} r={[f * 0.05 + i, i, f * 0.04]} />; })}
</group>);
export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t, lf} = shotAt(f);
  const bob = Math.abs(Math.sin(lf * 0.32)) * 0.05;
  switch (name) {
    case 'tokopenuh':
      return <group>
        <Wall id="wall-toko" draw={wallPaint('#f7e3b0', CRUST, BRICK_D)} />
        <Floor id="floor-toko" draw={floorPaint('#e8c898', '#d8b078', '#a87a48', 8)} />
        <Sign text="TOKO ROTI" p={[-0.48, 2.12, -1.86]} w={0.94} h={0.38} bg={BRICK} r={[0, 0, Math.sin(f * 0.09) * 0.02]} />
        <ShelfBread p={[-2.15, 0, -1.35]} />
        <GiantLoaf p={[0.98 - t * 0.14, 1.12, -0.95]} s={1.0 + t * 0.22} />
        <Crumbs f={f} x={-0.15} y={1.5} z={0.05} />
        <Steam p={[0.95, 2.35, -0.7]} f={f} big={1.3} />
        <Etalase p={[-1.55 - t * 0.12, 0, -0.55]} r={[0, 0.25, Math.sin(f * 0.22) * 0.02]} />
        <LampHang p={[-1.2, 3.05, -0.7]} f={f} />
        <Chef p={[-0.42 - t * 0.48, 0, -0.15]} />
        <FgCrates />
      </group>;
    case 'jalanroti':
      return <group>
        <Sky f={f} />
        <Facade sign="TOKO ROTI" />
        <Floor id="floor-jalan" draw={roadPaint} />
        <GiantLoaf p={[0.88 - t * 0.12, 1.02, -1.15]} s={0.92 + t * 0.2} />
        <Crumbs f={f} x={0.05} y={1.4} z={-0.3} />
        <Steam p={[0.85, 2.2, -0.9]} f={f} big={1.2} />
        <TreeWarm p={[-2.45, 0, -1.15]} s={0.95} />
        <Chef p={[-0.52 - t * 0.42, bob * 0.3, -0.05]} />
        <FgCrates />
      </group>;
    case 'adonan': {
      const rise = 0.62 + t * 0.85;
      return <group>
        <Wall id="wall-dapur" draw={wallPaint('#f2dfae', '#d8a860', '#8a5a2e')} />
        <Floor id="floor-dapur" draw={floorPaint('#d8b078', '#c89a5e', '#8a5a2e', 8)} />
        <Table p={[0, 0, -0.6]} w={2.6} />
        <C c={BRICK} p={[0, 0.92, -0.6]} s={[0.62, 0.34, 0.62]} />
        <S c={DOUGH} p={[0, 1.08 + Math.sin(f * 0.3) * 0.045, -0.6]} s={[0.55 * rise * (1 + Math.sin(f * 0.3) * 0.09), 0.34 * rise * (1 + Math.cos(f * 0.3) * 0.15), 0.55 * rise]} />
        <S c="#f7e3b0" p={[-0.12, 1.2 + t * 0.22, -0.35]} s={[0.34 * rise, 0.2 * rise, 0.3]} />
        {Array.from({length: 14}, (_, i) => { const u = (f * 0.045 + i / 14) % 1;
          return <Glow key={i} c="#fff6dd" p={[-0.45 + R(i) * 0.9, 1.25 + u * 0.7, -0.25]} s={0.05 + u * 0.09} />; })}
        {Array.from({length: 12}, (_, i) => { const u = (f * 0.075 + i / 12) % 1;
          return <Glow key={`yp${i}`} c="#f7e3b0" p={[0.78 - u * 0.55, 1.42 - u * u * 0.35, -0.2]} s={0.05} />; })}
        <group position={[0.6, 1.05 + Math.sin(f * 0.18) * 0.03, -0.55]} rotation={[0, 0, -0.15 + Math.sin(f * 0.18) * 0.07]}>
          <C c="#fdf6e8" p={[0, 0, 0]} s={[0.24, 0.52, 0.24]} />
          <C c={BRICK} p={[0, 0.3, 0]} s={[0.26, 0.1, 0.26]} />
          <Sign text="RAGI" p={[0, 0, 0.25]} w={0.4} h={0.2} bg={CREAM} fg={BRICK_D} />
        </group>
        <Sign text="RAGI 2x LIPAT" p={[-0.05, 2.18, -1.86]} w={1.12} h={0.4} bg={BRICK} />
        <Sack p={[-0.66, 1.12, -0.6]} s={0.72} />
        <LampHang p={[0, 3.0, -0.6]} f={f} />
        <Sack p={[-0.56, 0.3, 0.35]} s={0.68} /><Sack p={[0.58, 0.28, 0.38]} s={0.66} label="GANDUM" />
        <FgCrates />
      </group>; }
    case 'dapur':
      return <group>
        <Wall id="wall-dapur" draw={wallPaint('#f2dfae', '#d8a860', '#8a5a2e')} />
        <Floor id="floor-dapur" draw={floorPaint('#d8b078', '#c89a5e', '#8a5a2e', 8)} />
        {/* dawn window */}
        <B c={WOOD_D} p={[1.45, 2.15, -1.86]} s={[1.15, 1.45, 0.1]} />
        <mesh position={[1.45, 2.15, -1.79]}><planeGeometry args={[0.98, 1.28]} /><meshBasicMaterial color="#7a9ac8" toneMapped={false} /></mesh>
        <Glow c="#ffe9a0" p={[1.68, 1.78, -1.74]} s={0.17} />
        <B c={WOOD_D} p={[1.45, 2.15, -1.74]} s={[0.06, 1.28, 0.04]} />
        <Sign text="DAPUR SUBUH" p={[-0.35, 2.05, -1.86]} w={0.88} h={0.36} bg={BRICK} />
        {/* R3 ULENI SAMPING: baker stands LEFT and IN FRONT (z 0.24); giant dough sits RIGHT and BEHIND
            his hand plane (centre z -0.28, front surface z~0.12) on a low board, so both hands press-fold
            the dough's left-top in full view and the body is never behind the dough. */}
        <B c={WOOD} p={[-0.02, 0.4, -0.08]} s={[1.95, 0.1, 0.95]} />
        {[[-0.86, -0.42], [0.78, -0.42], [-0.86, 0.26], [0.78, 0.26]].map(([x, z], i) =>
          <B key={i} c={WOOD_D} p={[x, 0.18, z]} s={[0.1, 0.36, 0.1]} />)}
        <Tex id="cloth-check" p={[-0.02, 0.47, -0.08]} s={[1.8, 0.85]} r={[-Math.PI / 2, 0, 0]} draw={checkTex} basic />
        {(() => { const dn = 0.5 - 0.5 * Math.sin((lf % 36) / 36 * Math.PI * 2); return <group>
          {/* main dough mass: squashes wide+low on every press, springs back tall on the lift */}
          <S c="#dfa952" p={[-0.02, 0.62 - dn * 0.07, -0.28]} s={[0.6 + dn * 0.15, 0.34 - dn * 0.13, 0.4]} />
          {/* fold lump: his hands drag it from the left edge OVER the top to the right on each press (melipat) */}
          <S c="#eebd6e" p={[-0.38 + dn * 0.34, 0.84 - dn * 0.17, -0.14]} s={[0.4 + dn * 0.1, 0.23 - dn * 0.1, 0.34]} r={[0, 0, -dn * 0.35]} />
          {/* right shoulder of dough bulges out as the fold lands (memutar/mengembang ke samping) */}
          <S c="#e8b84a" p={[0.42 + dn * 0.1, 0.58 - dn * 0.03, -0.18]} s={[0.3 + dn * 0.09, 0.23 - dn * 0.06, 0.32]} r={[0, 0, dn * 0.2]} />
          {/* handprint dents where the palms land, deepening with the press */}
          <S c="#a86e24" p={[-0.48 + dn * 0.22, 0.8 - dn * 0.13, 0.06]} s={[0.14, 0.075, 0.05]} />
          <S c="#a86e24" p={[-0.34 + dn * 0.22, 0.74 - dn * 0.12, 0.08]} s={[0.12, 0.065, 0.05]} />
          {/* flour puffs LOW over the dough only — never up to face/hands */}
          {Array.from({length: 8}, (_, i) => <Glow key={i} c="#ffffff"
            p={[-0.45 + R(i + 2) * 0.8 + Math.sin(i * 2.4) * dn * 0.14, 0.82 + dn * (0.05 + R(i) * 0.22), -0.02]}
            s={0.02 + dn * 0.032} />)}
          {Array.from({length: 8}, (_, i) => <S key={`fd${i}`} c="#ffffff" p={[-0.55 + R(i + 9) * 1.4, 0.49, -0.35 + R(i + 4) * 0.5]} s={[0.09, 0.02, 0.07]} />)}
        </group>; })()}
        {/* rolling pin beside the dough */}
        <group position={[0.7, 0.52, 0.18]} rotation={[0, 0.4, Math.PI / 2]}>
          <C c={WOOD} p={[0, 0, 0]} s={[0.07, 0.62, 0.07]} />
          <C c={WOOD_D} p={[0, 0.4, 0]} s={[0.035, 0.18, 0.035]} /><C c={WOOD_D} p={[0, -0.4, 0]} s={[0.035, 0.18, 0.035]} />
        </group>
        {/* dreamed trophy on shelf */}
        <group position={[-1.62, 1.85, -1.55]}>
          <B c={WOOD} p={[0, -0.42, 0]} s={[0.85, 0.07, 0.4]} />
          <C c="#f2c230" p={[0, 0.05, 0]} s={[0.2, 0.34, 0.2]} />
          <C c="#d8a02a" p={[0, -0.22, 0]} s={[0.07, 0.22, 0.07]} />
          <B c="#d8a02a" p={[0, -0.36, 0]} s={[0.34, 0.07, 0.2]} />
          <Glow c="#ffe9a0" p={[0.28, 0.22, 0.1]} s={0.05 + 0.02 * Math.sin(f * 0.25)} />
        </group>
        <Sack p={[1.52, 0.4, -0.95]} s={0.88} /><Sack p={[-1.42, 0.34, -1.1]} s={0.72} label="GANDUM" />
        <LampHang p={[-0.7 + Math.sin(f * 0.08) * 0.1, 3.05, -0.7]} f={f} />
        <Chef p={[lf < 108 ? -0.83 + 0.24 * (0.5 - 0.5 * Math.sin((lf % 36) / 36 * Math.PI * 2)) : -0.63, lf < 108 ? -0.08 : bob * 0.5, 0.05]} />
        {/* PALMS synced EXACTLY to the putar_jam hand circle (centre char+0.34, y0.79, r0.17, 36f) —
            rig fists are white-on-pale-dough and vanish; skin palms + ink ring read as hands kneading. */}
        {lf < 108 && (() => { const ph = (lf % 36) / 36 * Math.PI * 2, dn2 = 0.5 - 0.5 * Math.sin(ph), bx = -0.95 + 0.24 * dn2;
          const hx = bx + 0.34 + 0.17 * Math.cos(ph), hy = 0.79 + 0.17 * Math.sin(ph);
          return <group>
            {[[hx, hy, 0.2], [hx - 0.05, hy - 0.07, 0.17]].map(([x, y, z], i) => <group key={i} position={[x, y, z]}>
              <S c="#241726" p={[0, 0, -0.012]} s={[0.14, 0.12, 0.04]} />
              <S c="#f2c49b" p={[0, 0, 0]} s={[0.128, 0.108, 0.045]} />
              {[-0.07, 0, 0.07].map((fx, k) => <S key={k} c="#f2c49b" p={[fx + 0.04, -0.1, 0.005]} s={[0.042, 0.06, 0.035]} />)}
            </group>)}
          </group>; })()}
        <FgCrates />
      </group>;
    case 'pasar':
      return <group>
        <Sky f={f} />
        <Wall id="wall-pasar" draw={wallPaint('#ffe9c8', '#e8a02a', '#b57a42')} />
        <Floor id="floor-tanah" draw={dirtPath('#c8a878', '#8a6a48')} />
        <Sign text="PASAR TEPUNG" p={[-0.05, 2.22, -1.86]} w={1.16} h={0.4} bg={BRICK} />
        {[-1.75, 0.15, 1.9].map((x, i) => <group key={i} position={[x, 0, -1.35]}>
          <B c={WOOD} p={[0, 0.5, 0]} s={[1.55, 0.1, 0.8]} />
          {[[-0.68, -0.3], [0.68, -0.3], [-0.68, 0.3], [0.68, 0.3]].map(([lx, lz], k) => <B key={k} c={WOOD_D} p={[lx, 0.25, lz]} s={[0.07, 0.5, 0.07]} />)}
          <C c={WOOD_D} p={[0, 1.18, 0]} s={[0.035, 1.35, 0.035]} />
          <Cone c={[BRICK, '#e8a02a', CREAM][i]} p={[0, 1.92, 0]} s={[1.08, 0.44, 1.08]} />
          <Sack p={[-0.42, 0.82, 0.05]} s={0.62} /><Sack p={[0.4, 0.82, -0.05]} s={0.58} label="GANDUM" />
        </group>)}
        <Sack p={[0.05, 1.22 + Math.abs(Math.sin(f * 0.13)) * 0.22, -0.25]} s={0.85} r={[0, 0, Math.sin(f * 0.13) * 0.13]} />
        <Chef p={[-0.5, 0, -0.18]} />
        <FgCrates />
      </group>;
    case 'gang': {
      const cx = -1.3 + (1 - (1 - t) * (1 - t)) * 1.75;
      return <group>
        <Sky f={f} />
        <Wall id="wall-gang" draw={wallPaint('#f7e3b8', '#d88a3a', '#a86a3a')} />
        <Floor id="floor-paving" draw={floorPaint('#d8b898', '#c8a888', '#8a6a48', 8)} />
        <B c="#e8c898" p={[-2.4, 1.7, -0.4]} s={[0.7, 3.4, 2.6]} />
        <B c="#d8b088" p={[2.45, 1.7, -0.4]} s={[0.7, 3.4, 2.6]} />
        <Sign text="GANG KAMPUNG" p={[-0.12, 2.22, -1.86]} w={1.12} h={0.38} bg={CREAM} fg={BRICK_D} r={[0, 0, -0.03]} />
        <B c={WOOD_D} p={[0, 3.12, -1.2]} s={[4.2, 0.025, 0.025]} />
        {[-1.5, -0.75, 0.05, 0.85, 1.6].map((x, i) => <B key={i} c={[BRICK, CREAM, '#f2c230', '#e88a5a', '#ffffff'][i]}
          p={[x, 2.8 + Math.sin(f * 0.07 + i * 1.4) * 0.03, -1.2]} s={[0.55, 0.62, 0.03]} r={[0, 0, Math.sin(f * 0.06 + i) * 0.06]} />)}
        <PotPlant p={[-1.75, 0, -0.9]} /><PotPlant p={[1.8, 0, -0.7]} s={0.9} />
        <Sack p={[cx - 0.2, 1.08 + bob, -0.28]} s={0.78} r={[0, 0, 0.25]} />
        <Chef p={[cx, bob * 0.5, -0.18]} />
        <FgCrates />
      </group>; }
    case 'giling':
      return <group>
        <Sky f={f} />
        <Wall id="wall-giling" draw={wallPaint('#e8d9b8', '#b89a6a', '#7a5a3a')} />
        <Floor id="floor-batu" draw={floorPaint('#b8a888', '#a08a68', '#6a5638', 7)} />
        <Sign text="GILING GANDUM" p={[-0.78, 2.2, -1.88]} w={0.76} h={0.32} bg={BRICK} />
        {/* great grinding wheel turning */}
        <group position={[0.8, 1.35, -0.95]} rotation={[0, 0, lf * Math.PI / 36]}>
          <Tor c="#8a7a62" p={[0, 0, 0]} s={1.05} />
          <Tor c={WOOD_D} p={[0, 0, 0.06]} s={0.72} />
          {[0, 1, 2, 3].map((i) => <B key={i} c={WOOD} p={[0, 0, 0.03]} s={[2.0, 0.11, 0.08]} r={[0, 0, i * Math.PI / 4]} />)}
          <C c={WOOD_D} p={[0, 0, 0.08]} s={[0.17, 0.22, 0.17]} r={[Math.PI / 2, 0, 0]} />
        </group>
        <B c={WOOD_D} p={[0.8, 0.28, -0.95]} s={[1.7, 0.16, 0.7]} />
        {/* hopper pouring grain into the wheel + flour stream + growing flour pile */}
        <Cone c={WOOD} p={[0.8, 2.62, -0.9]} s={[0.42, 0.5, 0.42]} r={[Math.PI, 0, 0]} />
        {Array.from({length: 16}, (_, i) => { const u2 = (f * 0.09 + i / 16) % 1;
          return <S key={`gr${i}`} c="#e8b84a" p={[0.8 + (R(i) - 0.5) * 0.16, 2.42 - u2 * 0.6, -0.5]} s={[0.045, 0.065, 0.035]} />; })}
        {Array.from({length: 16}, (_, i) => { const u2 = (f * 0.085 + i / 16) % 1;
          return <Glow key={`fl${i}`} c="#ffffff" p={[1.35 + (R(i + 4) - 0.5) * 0.2, 1.0 - u2 * 0.65, -0.35]} s={0.05 + u2 * 0.045} />; })}
        <S c="#fdf6e8" p={[1.35, 0.16, -0.45]} s={[0.42 + t * 0.22, 0.24 + t * 0.14, 0.38]} />
        {/* crank handle EXACTLY where putar_jam hands circle: hx=0.34+0.17cos, hy~0.95+0.17sin (36f) */}
        {(() => { const ph = (lf % 36) / 36 * Math.PI * 2, bx = -0.68 + 0.13 * Math.sin(ph);
          const cxk = bx + 0.34, cyk = 0.79, kx = cxk + 0.17 * Math.cos(ph), ky = cyk + 0.17 * Math.sin(ph);
          return <group>
            {/* crank wheel centred exactly on the putar_jam hand circle (shoulder y~0.77) */}
            <Tor c={WOOD_D} p={[cxk, cyk, 0.06]} s={0.23} />
            <B c={WOOD} p={[cxk, cyk, 0.08]} s={[0.46, 0.07, 0.06]} r={[0, 0, ph]} />
            <B c={WOOD} p={[cxk, cyk, 0.08]} s={[0.07, 0.46, 0.06]} r={[0, 0, ph]} />
            <C c={BRICK} p={[kx, ky, 0.16]} s={[0.065, 0.2, 0.065]} r={[Math.PI / 2, 0, 0]} />
            <C c={WOOD_D} p={[cxk, cyk, 0.1]} s={[0.07, 0.16, 0.07]} r={[Math.PI / 2, 0, 0]} />
            {/* drive belt with moving dashes from crank to great wheel */}
            <B c="#5a5e6a" p={[0.22, 1.02, -0.4]} s={[1.15, 0.06, 0.06]} r={[0, 0.42, 0.32]} />
            {Array.from({length: 6}, (_, i) => { const u = (lf / 36 + i / 6) % 1;
              return <S key={`bt${i}`} c="#f2c230" p={[-0.2 + u * 0.95, 0.82 + u * 0.48, -0.05 - u * 0.7]} s={[0.05, 0.04, 0.04]} />; })}
            {/* support post under crank axle */}
            <B c={WOOD_D} p={[cxk, 0.38, -0.05]} s={[0.1, 0.76, 0.1]} />
          </group>; })()}
        <Sack p={[-1.28, 0.4, -1.05]} s={0.88} label="GANDUM" /><Sack p={[-0.98, 0.36, -0.6]} s={0.74} />
        <S c="#f2d492" p={[1.95, 0.22, -0.55]} s={[0.55, 0.3, 0.45]} />
        <Chef p={[-0.68 + 0.13 * Math.sin((lf % 36) / 36 * Math.PI * 2), -0.02, -0.02]} />
        <FgCrates />
      </group>;
    case 'ragi':
      return <group>
        <Wall id="wall-giling" draw={wallPaint('#e8d9b8', '#b89a6a', '#7a5a3a')} />
        <Floor id="floor-batu" draw={floorPaint('#b8a888', '#a08a68', '#6a5638', 7)} />
        <Sign text="RAGI x2" p={[-0.3, 2.1, -1.86]} w={0.86} h={0.4} bg={BRICK} />
        <Table p={[0.02, 0, -0.45]} w={1.9} />
        <C c={BRICK} p={[0.1, 0.94, -0.45]} s={[0.5, 0.36, 0.5]} />
        <S c={DOUGH} p={[0.1, 1.12 + t * 0.22 + Math.sin(f * 0.3) * 0.02, -0.45]} s={[(0.44 + t * 0.24) * (1 + Math.sin(f * 0.3) * 0.06), 0.3 + t * 0.2, 0.44 + t * 0.12]} />
        {/* tilted yeast jar pouring */}
        <group position={[0.0, 1.18 + Math.sin(f * 0.1) * 0.02, -0.15]} rotation={[0, 0, -1.9 + Math.sin(f * 0.11) * 0.18]} scale={[0.72, 0.72, 0.72]}>
          <C c="#fdf6e8" p={[0, 0, 0]} s={[0.22, 0.5, 0.22]} />
          <Sign text="RAGI" p={[0, 0, 0.23]} w={0.36} h={0.18} bg={CREAM} fg={BRICK_D} />
        </group>
        {lf < 46 && Array.from({length: 14}, (_, i) => { const u = (f * 0.055 + i / 14) % 1;
          return <Glow key={i} c="#f7e3b0" p={[0.16 + u * 0.2, 1.5 - u * u * 0.42, 0.1]} s={0.055} />; })}
        {lf >= 46 && (() => { const ph = ((lf - 42) % 30) / 30 * Math.PI * 2;
          return <group position={[-0.24 + 0.09 * Math.cos(ph), 0.82 + 0.09 * Math.sin(ph), 0.12]} rotation={[0, 0, 0.7 + Math.cos(ph) * 0.35]}>
            <C c={WOOD} p={[0.22, 0, 0]} s={[0.035, 0.55, 0.035]} r={[0, 0, Math.PI / 2]} />
            <S c={WOOD_D} p={[0.52, 0, 0]} s={[0.11, 0.06, 0.08]} />
          </group>; })()}
        <Sack p={[1.42, 0.4, -0.95]} s={0.9} label="GANDUM" />
        <LampHang p={[0.9, 3.05, -0.7]} f={f} />
        <Chef p={[-0.62 + 0.14 * Math.sin(lf * 0.21), 0, -0.05]} />
        <FgCrates />
      </group>;
    case 'loyang': {
      const cx = -1.15 + (1 - (1 - t) * (1 - t)) * 0.95;
      return <group>
        <Wall id="wall-oven" draw={wallPaint('#e8cfa8', '#c47a2e', '#7e2818')} />
        <Floor id="floor-bata" draw={floorPaint('#c88a62', '#b87a52', '#7a4a2e', 8)} />
        <Sign text="OVEN BATA" p={[-0.42, 2.08, -1.78]} w={0.86} h={0.36} bg={BRICK} />
        <Oven p={[1.15, 0, -1.05]} f={f} s={1.05} />
        {/* door-sized tray with dough, pushed toward the oven */}
        <group position={[cx + 0.9, 0.62, -0.1]}>
          <B c="#8a8f9a" p={[0, 0, 0]} s={[1.4, 0.08, 0.9]} />
          <B c="#5a5e6a" p={[0, -0.08, 0]} s={[1.3, 0.06, 0.8]} />
          <S c={DOUGH} p={[0, 0.26, 0]} s={[0.64, 0.32, 0.42]} />
          <S c="#f7e3b0" p={[-0.1, 0.42, 0.12]} s={[0.42, 0.2, 0.3]} />
          {Array.from({length: 6}, (_, i) => { const u = (f * 0.04 + i / 6) % 1;
            return <Glow key={`ht${i}`} c="#ffb84a" p={[0.75 + u * 0.3, 0.15 + u * 0.5, 0.25]} s={0.045 + u * 0.04} />; })}
          {[-0.5, 0.5].map((x, i) => <group key={i} position={[x, -0.28, 0.28]} rotation={[0, 0, -lf * 0.09]}><Tor c="#5a5e6a" p={[0, 0, 0]} s={0.17} /><B c="#3a3e4a" p={[0, 0, 0.02]} s={[0.32, 0.05, 0.04]} /></group>)}
        </group>
        <Sack p={[-1.95, 0.42, -1.0]} s={0.9} />
        <Chef p={[cx, 0, -0.15]} />
        <FgCrates />
      </group>; }
    case 'oven':
      return <group>
        <Wall id="wall-oven" draw={wallPaint('#e8cfa8', '#c47a2e', '#7e2818')} />
        <Floor id="floor-bata" draw={floorPaint('#c88a62', '#b87a52', '#7a4a2e', 8)} />
        <Sign text="OVEN BATA" p={[-1.4, 1.42, -1.3]} w={0.78} h={0.33} bg={BRICK} />
        <Oven p={[0.75, 0, -1.0]} f={f} s={1.3} />
        {(() => { const out = lf < 26 ? 0 : Math.min(1, (lf - 26) / 12);
          return <group>
            {/* tray + swelling dough slides OUT of the oven mouth toward camera-left */}
            <group position={[0.75 - out * 0.55, 0.62, -0.55 + out * 0.35]}>
              <B c="#8a8f9a" p={[0, 0, 0]} s={[1.15, 0.07, 0.75]} />
              <S c={DOUGH} p={[0, 0.24 + Math.sin(f * 0.3) * 0.015, 0]} s={[0.5 + t * 0.22, 0.3 + t * 0.16, 0.36]} />
              <S c="#f7e3b0" p={[-0.08, 0.4, 0.1]} s={[0.34, 0.18, 0.26]} />
            </group>
            {/* heat blast particles + steam burst when tray emerges */}
            {out > 0 && Array.from({length: 14}, (_, i) => { const u = (f * 0.05 + i / 14) % 1;
              return <Glow key={`hb${i}`} c={i % 2 ? '#ffb84a' : '#ffffff'}
                p={[0.45 - u * 0.85, 0.75 + u * 0.75 + Math.sin(i * 2.2) * 0.12, 0.05]} s={0.04 + u * 0.07} />; })}
          </group>; })()}
        <Steam p={[0.55, 1.4, -0.35]} f={f} big={1.15} />
        <group position={[-1.75, 0, -0.85]}>
          {[0, 1, 2].map((i) => <C key={i} c="#7a4a22" p={[0, 0.16 + i * 0.24, 0]} s={[0.13, 1.0, 0.13]} r={[0, 0, Math.PI / 2]} />)}
        </group>
        <Chef p={[-0.35 - (lf < 26 ? 0 : Math.min(1, (lf - 26) / 10)) * 0.42, lf < 26 ? -0.14 : bob * 0.4, 0.0]} />
        <FgCrates />
      </group>;
    case 'sembul': {
      const g = 0.78 + t * 0.58;
      return <group>
        <Wall id="wall-toko" draw={wallPaint('#f7e3b0', CRUST, BRICK_D)} />
        <Floor id="floor-toko" draw={floorPaint('#e8c898', '#d8b078', '#a87a48', 8)} />
        <Sign text="AWAS MENGEMBANG!" p={[-0.35, 2.12, -1.86]} w={1.0} h={0.38} bg={BRICK} r={[0, 0, -0.04 + Math.sin(f * 0.15) * 0.03]} />
        <ShelfBread p={[-2.05, 0, -1.3]} />
        <S c={DOUGH} p={[0.95 - t * 0.2, 1.05, -0.9]} s={[1.05 * g, 0.95 * g, 0.75]} />
        <Crumbs f={f} x={0.1} y={1.6} z={-0.2} />
        <S c="#fbeec4" p={[0.55, 1.45, -0.55]} s={[0.7 * g, 0.6 * g, 0.55]} />
        <S c={DOUGH} p={[1.55, 0.55, -0.45]} s={[0.62 * g, 0.55 * g, 0.5]} />
        {Array.from({length: 6}, (_, i) => <Glow key={i} c="#fff6dd" p={[0.3 + R(i) * 1.3, 1.7 + R(i + 3) * 0.5, -0.3]} s={0.05} />)}
        <Steam p={[0.95, 2.2, -0.6]} f={f} big={1.2} />
        <Chef p={[-0.38 - t * 0.52, 0, -0.12]} />
        <FgCrates />
      </group>; }
    case 'trotoar': {
      const cx = -1.55 + (1 - (1 - t) * (1 - t)) * 2.6;
      return <group>
        <Sky f={f} />
        <Facade sign="TOKO ROTI" />
        <Floor id="floor-jalan" draw={roadPaint} />
        <GiantLoaf p={[0.85, 1.0, -1.2]} s={0.98 + t * 0.12} />
        <Dust f={f} x={cx} z={0.35} />
        <Etalase p={[1.05 + t * 0.3, 0.06, -0.15]} r={[0, -0.25, 0.1 + Math.sin(f * 0.18) * 0.03]} />
        <Loaf p={[-0.55, 0.22, 0.35]} s={0.85} r={[0, 0.4, 0.2]} />
        <Chef p={[-0.65, 0, -0.55]} />
        <FgCrates />
      </group>; }
    case 'warga': {
      const eo = 1 - (1 - t) * (1 - t);
      return <group>
        <Sky f={f} />
        <Dust f={f} x={-1.55 + eo * 2.6} z={0.05} />
        <Dust f={f + 9} x={-1.1 + eo * 2.4} z={0.4} />
        <Floor id="floor-jalan" draw={roadPaint} />
        {[[-1.85, '#f7e3b0', BRICK], [-0.15, '#ffe9c8', CRUST_D], [1.65, '#f2dfae', BRICK_D]].map(([x, wall, roof], i) =>
          <group key={i} position={[x as number, 0, -1.75]}>
            <B c={wall as string} p={[0, 1.05, 0]} s={[1.45, 2.1, 0.45]} />
            <Cone c={roof as string} p={[0, 2.42, 0]} s={[1.15, 0.65, 0.6]} r={[0, Math.PI / 4, 0]} />
            <B c="#2a1a10" p={[-0.3, 0.72, 0.26]} s={[0.55, 1.44, 0.06]} />
            <B c={WOOD} p={[0.18, 0.72, 0.3]} s={[0.5, 1.4, 0.05]} r={[0, -0.7 - Math.sin(f * 0.06 + i) * 0.08, 0]} />
            <B c="#ffe9c8" p={[0.42, 1.5, 0.25]} s={[0.45, 0.5, 0.05]} />
          </group>)}
        <TreeWarm p={[2.5, 0, -1.1]} s={0.9} />
        <FgCrates />
      </group>; }
    case 'juri':
      return <group>
        <Sky f={f} />
        <Floor id="floor-jalan" draw={roadPaint} />
        <Bunting f={f} y={2.75} />
        <Sign text="JURI LOMBA" p={[-0.15, 2.02, -1.86]} w={0.92} h={0.36} bg={BRICK} />
        <C c={WOOD_D} p={[-0.55, 0.95, -1.82]} s={[0.04, 1.9, 0.04]} />
        <GiantLoaf p={[1.6 - t * 0.1, 1.02, -1.25]} s={0.98 + t * 0.16} />
        <Crumbs f={f} x={0.55} y={1.55} z={-0.2} n={9} />
        <Steam p={[1.65, 2.25, -0.95]} f={f} big={1.1} />
        {/* judge's ribbon + clipboard */}
        <B c="#f2c230" p={[-0.22 - Math.min(1, lf / 16) * 0.38, 0.82, 0.05]} s={[0.2, 0.09, 0.04]} r={[0, 0, 0.5]} />
        <Sign text="JURI" p={[0.1 - Math.min(1, lf / 16) * 0.38, 0.78 + Math.abs(Math.sin(lf * 0.38)) * 0.09, 0.12]} w={0.3} h={0.4} bg={CREAM} fg={BRICK_D} r={[0, -0.15, 0.1 + Math.sin(lf * 0.34) * 0.16]} />
        <TreeWarm p={[-2.4, 0, -1.15]} s={0.95} />
        <Chef p={[0.42 + Math.sin(lf * 0.2) * 0.11, 0, -0.6]} />
        <FgCrates />
      </group>;
    case 'terjepit':
      return <group>
        <Sky f={f} />
        <Facade sign="TOKO ROTI" />
        <Floor id="floor-jalan" draw={roadPaint} />
        <GiantLoaf p={[0.88 - t * 0.08, 1.08, -1.05]} s={1.05 + t * 0.14} />
        <Sign text="TIDAK MUAT!" p={[-1.22, 1.42, -0.3]} w={0.54} h={0.28} bg={CREAM} fg={BRICK_D} r={[0, 0.1, 0.06 + Math.sin(f * 0.12) * 0.02]} />
        {/* cracked door frame */}
        {[-0.62, 0.62].map((x, i) => <B key={i} c={WOOD_D} p={[0.85 + x, 1.05, -0.55]} s={[0.13, 2.15, 0.13]} r={[0, 0, x > 0 ? 0.09 : -0.09]} />)}
        <Steam p={[0.85, 2.4, -0.8]} f={f} big={1.2} />
        <Chef p={[-0.42 - t * 0.48, 0, -0.12]} />
        <FgCrates />
      </group>;
    case 'potong': {
      const saw = Math.sin(lf * 0.16) * 0.26; // same phase as sapu rig stroke
      return <group>
        <Sky f={f} />
        <Floor id="floor-jalan" draw={roadPaint} />
        <GiantLoaf p={[1.3, 1.2, -1.15]} s={1.18} />
        {/* dashed door outline on the loaf */}
        {Array.from({length: 5}, (_, i) => <B key={`l${i}`} c={CREAM} p={[0.28, 0.25 + i * 0.36, -0.12]} s={[0.07, 0.24, 0.05]} />)}
        {Array.from({length: 5}, (_, i) => <B key={`r${i}`} c={CREAM} p={[1.28, 0.25 + i * 0.36, -0.12]} s={[0.07, 0.24, 0.05]} />)}
        {Array.from({length: 3}, (_, i) => <B key={`t${i}`} c={CREAM} p={[0.55 + i * 0.36, 1.92, -0.12]} s={[0.26, 0.07, 0.05]} />)}
        {/* dark cut gap growing down the door's left edge as he saws */}
        <B c="#3a2410" p={[0.24, 1.85 - t * 0.85, -0.05]} s={[0.09, 0.15 + t * 1.6, 0.06]} />
        {/* cut door panel swings open in the last beat (cheer) */}
        {t > 0.72 && <group position={[1.24, 0.95, -0.02]} rotation={[0, -(t - 0.72) * 2.6, 0]}>
          <S c={CRUST} p={[-0.45, 0, 0]} s={[0.46, 0.9, 0.13]} />
          <S c={DOUGH} p={[-0.45, 0, 0.09]} s={[0.36, 0.78, 0.07]} />
        </group>}
        {/* giant saw sawing, blade buried in the crust, handle in his grip */}
        <group position={[-0.08 + saw, 0.74 + Math.abs(Math.sin(lf * 0.16)) * 0.04, 0.08]} rotation={[0, 0, -0.1 + Math.sin(lf * 0.16) * 0.06]}>
          <B c="#c8ccd4" p={[0.42, 0, 0]} s={[1.05, 0.2, 0.04]} />
          {Array.from({length: 9}, (_, i) => <Cone key={i} c="#8a8f9a" p={[0.02 + i * 0.11, -0.14, 0]} s={[0.055, 0.1, 0.04]} r={[Math.PI, 0, 0]} />)}
          <B c={WOOD_D} p={[-0.2, 0.0, 0]} s={[0.24, 0.26, 0.09]} />
        </group>
        <Crumbs f={f} x={0.3} y={0.95} z={0.18} n={10} />
        <S c={DOUGH} p={[0.35, 0.09, 0.3]} s={[0.3 + t * 0.25, 0.1 + t * 0.08, 0.25]} />
        <Sign text="PINTU ROTI" p={[-0.52, 2.0, -1.8]} w={0.78} h={0.36} bg={BRICK} />
        <TreeWarm p={[-2.45, 0, -1.15]} s={0.9} />
        <Chef p={[-0.62, lf < 72 ? -0.02 : bob * 0.5, -0.12]} />
        <FgCrates />
      </group>; }
    case 'masuk': {
      const cx = -1.15 + (1 - (1 - t) * (1 - t)) * 1.45;
      return <group>
        <Sky f={f} />
        <Floor id="floor-jalan" draw={roadPaint} />
        <GiantLoaf p={[1.25, 1.22, -1.25]} s={1.22} />
        {/* open bread door: dark doorway + leaning slice door */}
        <B c="#3a2410" p={[0.62, 0.92, -0.42]} s={[0.92, 1.84, 0.1]} />
        <Glow c="#ffd98a" p={[0.62, 1.25, -0.34]} s={0.2 + 0.02 * Math.sin(f * 0.2)} />
        <group position={[1.32, 0.85, -0.3]} rotation={[0, -0.55 + Math.sin(f * 0.07) * 0.07, 0.06]}>
          <S c={CRUST} p={[0, 0, 0]} s={[0.48, 0.92, 0.14]} />
          <S c={DOUGH} p={[0, 0, 0.1]} s={[0.38, 0.8, 0.08]} />
        </group>
        <B c={WOOD} p={[0.62, 0.09, 0.05]} s={[1.1, 0.18, 0.6]} />
        <Bunting f={f} y={2.95} />
        <Chef p={[-0.85, 0, -1.05]} />
        <FgCrates />
      </group>; }
    case 'dalamroti':
      return <group>
        <Wall id="wall-remah" draw={crumbPaint} />
        <Floor id="floor-remah" draw={dirtPath('#e8c078', '#c47a2e')} />
        <S c={CRUST} p={[-2.5, 1.5, -1.3]} s={[1.1, 1.9, 0.7]} />
        <S c={CRUST} p={[2.55, 1.5, -1.3]} s={[1.1, 1.9, 0.7]} />
        <Sign text="DI DALAM ROTI" p={[-0.02, 2.08, -1.86]} w={0.82} h={0.35} bg={BRICK} />
        <Table p={[-0.1, 0, -1.0]} w={2.2} />
        {[-0.85, -0.1, 0.6].map((x, i) => <group key={i} position={[x + Math.sin(f * 0.08 + i * 2.1) * 0.22, 0.86 + Math.abs(Math.sin(f * 0.11 + i)) * 0.05, -0.55]}>
          <C c="#ffffff" p={[0, 0, 0]} s={[0.21, 0.04, 0.21]} />
          <Loaf p={[0, 0.12, 0]} s={0.5} />
        </group>)}
        <Steam p={[0.38, 1.15, -0.5]} f={f} big={0.9} />
        <LampHang p={[-1.1 + Math.sin(f * 0.09) * 0.14, 2.95, -0.7]} f={f} /><LampHang p={[1.15 + Math.sin(f * 0.09 + 2) * 0.14, 2.95, -0.7]} f={f + 7} c={CRUST_D} />
        <Chef p={[0.66 + Math.sin(lf * 0.18) * 0.08, 0, -0.25]} />
        {/* slices in hands: grandma's rises to her mouth (cicip 44f), baker lifts his high then hands it over */}
        {(() => { const u2 = (lf % 44) / 44, lift = Math.min(1, u2 / 0.3) * (1 - Math.max(0, (u2 - 0.62) / 0.3));
          return <Loaf p={[-0.2, 0.82 + lift * 0.2, 0.02]} s={0.34} r={[0, 0.3, lift * 0.4]} />; })()}
        <Loaf p={lf < 48 ? [0.4, 1.32 + Math.abs(Math.sin(f * 0.1)) * 0.08, -0.05] : [0.32, 0.95, -0.05]} s={0.42} r={[0, -0.3, 0.15]} />
        <Crumbs f={f} x={0.1} y={1.15} z={0.1} n={9} />
        <FgCrates />
      </group>;
    case 'alun':
      return <group>
        <Sky f={f} />
        <Floor id="floor-rumput" draw={dirtPath('#668434', '#4a6424')} />
        <Bunting f={f} y={3.0} />
        <Sign text="LOMBA ROTI KAMPUNG" p={[-0.15, 2.16, -1.9]} w={1.04} h={0.36} bg={BRICK} />
        <Confetti f={f} />
        {/* contest stage + loaves on tables */}
        <B c={WOOD} p={[0, 0.22, -1.35]} s={[4.4, 0.44, 1.1]} />
        {[-1.55, -0.5, 0.55, 1.6].map((x, i) => <group key={i} position={[x, 0.44, -1.3]}>
          <B c={CREAM} p={[0, 0.18, 0]} s={[0.8, 0.36, 0.6]} />
          <Loaf p={[0, 0.52, 0.05]} s={i === 2 ? 1.0 : 0.72} />
        </group>)}
        {/* trophy held by the winner */}
        <group position={[0.08 + Math.sin(lf * 0.28) * 0.06, 1.78 + Math.abs(Math.sin(f * 0.24)) * 0.13, -0.45]} rotation={[0, 0, Math.sin(f * 0.2) * 0.12]}>
          <C c="#f2c230" p={[0, 0.1, 0]} s={[0.19, 0.32, 0.19]} />
          <C c="#d8a02a" p={[0, -0.16, 0]} s={[0.06, 0.2, 0.06]} />
          <B c="#d8a02a" p={[0, -0.3, 0]} s={[0.32, 0.07, 0.2]} />
        </group>
        <TreeWarm p={[-2.6, 0, -1.2]} /><TreeWarm p={[2.65, 0, -1.2]} s={0.9} />
        <Chef p={[0.82 + Math.sin(lf * 0.16) * 0.1, 0, -0.22]} />
        <FgCrates />
      </group>;
    case 'antri':
      return <group>
        <Sky f={f} />
        <Facade sign="TOKO ROTI" />
        <Floor id="floor-jalan" draw={roadPaint} />
        <Etalase p={[-1.7, 0, -0.75]} r={[0, 0.3, 0]} />
        <Sign text="ANTRI DI SINI" p={[0.24, 2.02, -1.66]} w={0.78} h={0.33} bg={CREAM} fg={BRICK_D} r={[0, -0.05, 0.03]} />
        {(() => { const u2 = (lf % 46) / 46; return <Loaf p={[-0.42 + u2 * 0.62, 0.98 + Math.sin(u2 * Math.PI) * 0.34, 0.12]} s={0.72} r={[0, u2 * 1.2, Math.sin(u2 * Math.PI) * 0.3]} />; })()}
        <Steam p={[-0.58, 1.15, 0.15]} f={f} big={0.65} />
        <Crumbs f={f} x={0.0} y={1.25} z={0.2} n={7} />
        <Chef p={[-0.72 + Math.sin(lf * 0.2) * 0.07, 0, -0.22]} />
        <FgCrates />
      </group>;
    case 'pesta':
      return <group>
        <Sky f={f} night />
        <Wall id="wall-pesta" draw={wallPaint('#6a4030', '#8a4a3a', '#3a2418')} />
        <Floor id="floor-pesta" draw={floorPaint('#8a6248', '#75523a', '#4a3220', 8)} />
        <Sign text="PESTA ROTI" p={[0, 2.08, -1.86]} w={0.98} h={0.4} bg={BRICK} />
        {/* string lights */}
        {[2.95, 2.62].map((y, r) => <group key={r}>
          <B c="#2a1a10" p={[0, y + 0.14, -1.15 - r * 0.35]} s={[5.2, 0.025, 0.025]} />
          {Array.from({length: 11}, (_, i) => <Glow key={i} c={['#ffd98a', '#ff9a5a', '#fff3c8'][i % 3]}
            p={[-2.4 + i * 0.48, y - Math.sin(i / 10 * Math.PI) * 0.2, -1.15 - r * 0.35]}
            s={0.055 + 0.015 * Math.sin(f * 0.25 + i * 1.7 + r)} />)}
        </group>)}
        <Table p={[0.15, 0, -0.88]} w={2.6} />
        <Loaf p={[-0.55, 0.95, -0.85]} s={0.9} /><Loaf p={[0.55, 0.92, -0.9]} s={0.75} r={[0, 0.5, 0]} />
        <Steam p={[0, 1.25, -0.85]} f={f} big={1.0} />
        <LampHang p={[-1.7, 3.0, -0.7]} f={f} /><LampHang p={[1.75, 3.0, -0.7]} f={f + 5} c={CRUST_D} />
        <Chef p={[-0.5 + Math.sin(lf * 0.26) * 0.11, bob * 0.4, -0.18]} />
        <Confetti f={f} />
        <Loaf p={lf < 55 ? [-0.5, 1.12 + Math.abs(Math.sin(f * 0.14)) * 0.08, 0.12] : [-0.5, 1.22 + Math.abs(Math.sin(f * 0.1)) * 0.1, 0.12]} s={0.45} />
        {(() => { const u2 = (lf % 44) / 44, lift = Math.min(1, u2 / 0.3) * (1 - Math.max(0, (u2 - 0.62) / 0.3));
          return <Loaf p={[0.56, 0.82 + lift * 0.2, -0.15]} s={0.34} r={[0, 0.3, lift * 0.4]} />; })()}
        <FgCrates />
      </group>;
    default:
      return <group><Sky f={f} /><Floor id="floor-tanah" draw={dirtPath('#c8a878', '#8a6a48')} /></group>;
  }
};
export const SetAfter: React.FC<P> = () => null;
