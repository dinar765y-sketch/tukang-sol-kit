// Set: one shared stage redressed per shot into 13 physically different places in a coconut
// village. Dominant palette COCONUT GREEN + TROPICAL YELLOW + TRUNK BROWN; orange dawn and
// cream market only as time/place transitions. Dense layered sets, hero sign in the centre
// zone (margin >=8% when first shown, max 2 readable signs/shot), foreground fronds/coconuts
// filling the bottom, secondary motion every shot (swaying fronds, falling/rolling coconuts,
// leaves, birds, the monkey). The monkey is a big animated set prop, hidden until "Nah,".
// Kit primitives + canvas only.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
import {gerobakCx, sembunyiPos, mogokPos} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '32_pemanjat_kelapa/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
const GREEN = '#2e9e44', GREEN_D = '#1d7030', GREEN_L = '#7ec83a', YELLOW = '#f2c230', YEL_D = '#e8a81e';
const BROWN = '#8a5a2e', BROWN_D = '#5e3d1e', CREAM = '#fdf3d8', RED = '#d8232a', COCO = '#6a9a3a', COCO_D = '#4a7030';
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

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = GREEN_D, fg = '#ffffff', r}) => {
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
const skyPaint = (top: string, mid: string, bot: string, sunY: number) => (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(0.6, mid); gr.addColorStop(1, bot);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff3c8'; g.beginPath(); g.arc(w * 0.72, h * sunY, h * 0.11, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,.92)';
  for (let i = 0; i < 7; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.38, s = 36 + R(i + 7) * 64;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.34, 0, 0, 7); g.fill(); } }
};
const skyDawn = skyPaint('#5a6ab0', '#e87a5a', '#ffd98a', 0.62);
const skyDay = skyPaint('#2f9fe8', '#8fd8f4', '#e8f8d8', 0.2);
const skySore = skyPaint('#7a8ac8', '#f2a85a', '#ffe9a0', 0.55);
const wallPaint = (base: string, stripe: string, low: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 86) { g.fillStyle = stripe; g.globalAlpha = 0.25; g.fillRect(x, 0, 34, h * 0.74); g.globalAlpha = 1; }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(60,50,30,${0.04 + R(i) * 0.08})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h * 0.7, 24 + R(i + 9) * 80, 10 + R(i + 3) * 30, 0, 0, 7); g.fill(); }
  g.fillStyle = low; g.fillRect(0, h * 0.74, w, h * 0.26);
};
const floorPaint = (c1: string, c2: string, line: string, n = 9) => (g: G, w: number, h: number) => {
  const rows = Math.round(n * h / w), tw = w / n, th = h / rows;
  for (let y = 0; y < rows; y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? c1 : c2; g.fillRect(x * tw, y * th, tw, th);
    g.fillStyle = `rgba(0,0,0,${R(x * 13 + y * 29) * 0.09})`; g.fillRect(x * tw, y * th, tw, th); }
  g.strokeStyle = line; g.lineWidth = 3;
  for (let x = 0; x <= n; x++) { g.beginPath(); g.moveTo(x * tw, 0); g.lineTo(x * tw, h); g.stroke(); }
  for (let y = 0; y <= rows; y++) { g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
};
const grassPaint = (base: string, speck: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 420; i++) { g.fillStyle = speck; g.globalAlpha = 0.12 + R(i) * 0.3;
    g.fillRect(R(i + 3) * w, R(i + 7) * h, 5, 12 + R(i) * 18); }
  g.globalAlpha = 1;
  for (let i = 0; i < 60; i++) { g.fillStyle = 'rgba(90,64,36,.25)';
    g.beginPath(); g.ellipse(R(i + 11) * w, R(i + 13) * h, 14 + R(i) * 40, 6 + R(i) * 12, R(i) * 3, 0, 7); g.fill(); }
};
const dirtPaint = (base: string, speck: string) => (g: G, w: number, h: number) => {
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
const docTex = (title: string, big: string, sub: string, accent: string) => (g: G, w: number, h: number) => {
  g.fillStyle = '#f7ecd2'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#8a6a48'; g.lineWidth = 8; g.setLineDash([22, 14]); g.strokeRect(w * 0.06, h * 0.05, w * 0.88, h * 0.9); g.setLineDash([]);
  g.textAlign = 'center'; g.fillStyle = '#5a4028';
  g.font = `bold ${h * 0.085}px Georgia,serif`; g.fillText(title, w / 2, h * 0.18, w * 0.84);
  // palm sketch: trunk + fronds + coconuts
  g.strokeStyle = BROWN_D; g.lineWidth = 14; g.beginPath();
  g.moveTo(w * 0.5, h * 0.62); g.quadraticCurveTo(w * 0.46, h * 0.45, w * 0.52, h * 0.3); g.stroke();
  g.strokeStyle = GREEN_D; g.lineWidth = 10;
  for (let i = 0; i < 7; i++) { const a = -0.3 - i * 0.42;
    g.beginPath(); g.moveTo(w * 0.52, h * 0.3);
    g.quadraticCurveTo(w * 0.52 + Math.cos(a) * w * 0.17, h * 0.3 + Math.sin(a) * h * 0.13 - h * 0.04,
      w * 0.52 + Math.cos(a) * w * 0.26, h * 0.3 + Math.sin(a) * h * 0.17 + h * 0.03); g.stroke(); }
  g.fillStyle = COCO_D;
  for (const [dx, dy] of [[-0.035, 0.02], [0.04, 0.025], [0, 0.05]]) { g.beginPath(); g.arc(w * (0.52 + dx), h * (0.3 + dy), h * 0.028, 0, 7); g.fill(); }
  g.fillStyle = accent; g.font = `bold ${h * 0.11}px Georgia,serif`;
  g.fillText(big, w / 2, h * 0.76, w * 0.84);
  g.fillStyle = GREEN_D; g.font = `bold italic ${h * 0.07}px Georgia,serif`;
  g.fillText(sub, w / 2, h * 0.88, w * 0.84);
};
// ---------- shared props ----------
const Birds: React.FC<{f: number}> = ({f}) => (<group>
  {[-1.8, -0.5, 1.1].map((x, i) => <group key={i} position={[x + Math.sin(f * 0.03 + i * 2) * 0.22, 3.55 + i * 0.22, -2.7]}>
    <B c="#24382e" p={[-0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, 0.45 + Math.sin(f * 0.35 + i) * 0.2]} />
    <B c="#24382e" p={[0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, -0.45 - Math.sin(f * 0.35 + i) * 0.2]} />
  </group>)}
</group>);
const Leaves: React.FC<{f: number; n?: number}> = ({f, n = 7}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.0095 + i / n) % 1;
    return <S key={i} c={i % 2 ? GREEN_L : GREEN} p={[-2 + ((i * 0.61 + 0.37 + f * 0.013) % 4), 2.7 - u * 2.5, -0.6 + (i % 3) * 0.5]} s={[0.062, 0.034, 0.022]} r={[0, 0, f * 0.08 + i]} />; })}
</group>);
/** one coconut: green husk ball + stem + three dark eyes */
const Coconut: React.FC<{p: V; s?: number; r?: V; c?: string}> = ({p, s = 1, r, c = COCO}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <S c={c} p={[0, 0, 0]} s={[0.16, 0.18, 0.16]} />
  <C c={BROWN_D} p={[0, 0.19, 0]} s={[0.03, 0.09, 0.03]} />
  {[[-0.05, 0.06], [0.05, 0.06], [0, -0.02]].map(([x, y], i) => <Glow key={i} c="#2c3a22" p={[x, y, 0.145]} s={0.022} />)}
</group>);
/** coconuts falling in a loop from the crown, bouncing/rolling at the bottom */
const Falling: React.FC<{f: number; xs: number[]; z?: number; top?: number; speed?: number}> = ({f, xs, z = -0.55, top = 3.1, speed = 0.021}) => (<group>
  {xs.map((x, i) => { const u = (f * speed + i / xs.length) % 1;
    const y = top - (top - 0.18) * u * u;
    const bounce = u > 0.92 ? Math.sin((u - 0.92) / 0.08 * Math.PI) * 0.2 : 0;
    return <Coconut key={i} p={[x + u * 0.22 * (i % 2 ? 1 : -1), y + bounce, z + (i % 3) * 0.14]}
      r={[f * 0.11 + i * 2, 0, f * 0.07]} s={0.9} c={i % 2 ? COCO : '#7ab84a'} />; })}
</group>);
/** palm fronds radiating from a point, swaying */
const Fronds: React.FC<{p: V; f: number; s?: number; n?: number}> = ({p, f, s = 1, n = 8}) => (<group position={p} scale={[s, s, s]}>
  {Array.from({length: n}, (_, i) => { const a = (i / n) * Math.PI * 2 + 0.4;
    const sway = Math.sin(f * 0.075 + i * 1.3) * 0.12;
    return <group key={i} rotation={[0, -a, 0]}>
      <S c={i % 2 ? GREEN : GREEN_D} p={[0.85, 0.16 + sway, 0]} s={[0.95, 0.09, 0.24]} r={[0, 0, -0.32 + sway]} />
      <S c={GREEN_L} p={[1.45, -0.08 + sway * 1.6, 0]} s={[0.62, 0.07, 0.18]} r={[0, 0, -0.62 + sway]} />
    </group>; })}
  {[[0.18, -0.22, 0.1], [-0.2, -0.26, 0.05], [0.02, -0.34, 0.16], [-0.05, -0.18, -0.14]].map(([x, y, z], i) =>
    <Coconut key={i} p={[x, y, z]} s={0.95} />)}
</group>);
/** segmented palm trunk with ring bands, gentle sway; base at p, height h */
const Trunk: React.FC<{p: V; f: number; h?: number; lean?: number; r?: number}> = ({p, f, h = 4.4, lean = 0.05, r = 0.21}) => {
  const seg = 7, sh = h / seg;
  return <group position={p} rotation={[0, 0, lean + Math.sin(f * 0.03) * 0.008]}>
    {Array.from({length: seg}, (_, i) => <group key={i}>
      <C c={i % 2 ? BROWN : '#9a6c3c'} p={[Math.sin(i * 0.55) * 0.045, sh * (i + 0.5), 0]} s={[r * (1 - i * 0.045), sh + 0.02, r * (1 - i * 0.045)]} />
      <Tor c={BROWN_D} p={[Math.sin(i * 0.55) * 0.045, sh * (i + 1), 0]} s={r * (1 - i * 0.045) + 0.012} r={[Math.PI / 2, 0, 0]} />
    </group>)}
  </group>;
};
const PalmBg: React.FC<{p: V; f: number; s?: number}> = ({p, f, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <Trunk p={[0, 0, 0]} f={f} h={3.4} lean={0.09} r={0.15} />
  <Fronds p={[0.32, 3.45, 0]} f={f} s={0.85} />
</group>);
/** THE MONKEY: big brown prop creature, pose-driven arms, curved tail, ~0.95 m seated */
const Monkey: React.FC<{p: V; f: number; pose: 'pick' | 'drop' | 'drink' | 'mogok' | 'cheer' | 'sit'; s?: number; flip?: boolean}> =
({p, f, pose, s = 1, flip}) => {
  const bob = Math.abs(Math.sin(f * 0.14)) * 0.035;
  const swayZ = pose === 'mogok' ? Math.sin(f * 0.16) * 0.07 : Math.sin(f * 0.1) * 0.02;
  const armR = pose === 'pick' ? -2.5 + Math.sin(f * 0.45) * 0.6
    : pose === 'drop' ? -0.7 + Math.sin(f * 0.22) * 0.5
    : pose === 'drink' ? -1.85 : pose === 'mogok' ? 0.95
    : pose === 'cheer' ? -2.8 + Math.sin(f * 0.3) * 0.3 : -0.35;
  const armL = pose === 'pick' ? -0.5 + Math.sin(f * 0.3 + 1.5) * 0.3
    : pose === 'drop' ? -1.6 + Math.cos(f * 0.22) * 0.4
    : pose === 'drink' ? -0.45 : pose === 'mogok' ? 0.95
    : pose === 'cheer' ? -2.8 - Math.sin(f * 0.3) * 0.3 : -0.35;
  const arm = (side: number, rot: number) => (
    <group position={[side * 0.24, 0.52, 0.02]} rotation={[0, 0, side * rot]}>
      <C c="#7a5230" p={[side * 0.05, -0.2, 0]} s={[0.065, 0.44, 0.065]} r={[0, 0, side * 0.18]} />
      <S c="#e8c8a0" p={[side * 0.13, -0.44, 0.02]} s={[0.085, 0.085, 0.08]} />
    </group>);
  return <group position={[p[0], p[1] + bob, p[2]]} rotation={[0, 0, swayZ]} scale={[(flip ? -1 : 1) * s, s, s]}>
    {/* tail: curved segments behind */}
    {[0, 1, 2, 3].map((i) => <C key={i} c="#7a5230"
      p={[-0.3 - i * 0.13, 0.16 + Math.sin(f * 0.09 + i) * 0.05 + i * i * 0.045, -0.08]}
      s={[0.04, 0.3, 0.04]} r={[0, 0, 1.15 - i * 0.42]} />)}
    {/* legs folded */}
    <S c="#7a5230" p={[-0.2, 0.07, 0.14]} s={[0.2, 0.1, 0.13]} r={[0, 0.5, 0]} />
    <S c="#7a5230" p={[0.2, 0.07, 0.14]} s={[0.2, 0.1, 0.13]} r={[0, -0.5, 0]} />
    {/* body + belly */}
    <S c="#8a5f36" p={[0, 0.38, 0]} s={[0.3, 0.36, 0.26]} />
    <S c="#e8c8a0" p={[0, 0.34, 0.17]} s={[0.2, 0.26, 0.13]} />
    {arm(1, armR)}{arm(-1, armL)}
    {/* head: ears, face, muzzle, eyes */}
    <S c="#8a5f36" p={[-0.27, 0.86, 0]} s={[0.11, 0.12, 0.06]} />
    <S c="#8a5f36" p={[0.27, 0.86, 0]} s={[0.11, 0.12, 0.06]} />
    <S c="#e8c8a0" p={[-0.28, 0.86, 0.04]} s={[0.06, 0.07, 0.03]} />
    <S c="#e8c8a0" p={[0.28, 0.86, 0.04]} s={[0.06, 0.07, 0.03]} />
    <S c="#8a5f36" p={[0, 0.84, 0]} s={[0.27, 0.26, 0.24]} />
    <S c="#f2dcba" p={[0, 0.8, 0.15]} s={[0.19, 0.17, 0.13]} />
    <S c="#e8c8a0" p={[0, 0.68, 0.22]} s={[0.13, 0.09, 0.09]} />
    <Glow c="#2c1e14" p={[-0.085, 0.88, 0.26]} s={0.032} />
    <Glow c="#2c1e14" p={[0.085, 0.88, 0.26]} s={0.032} />
    <B c="#2c1e14" p={[0, 0.72, 0.3]} s={[pose === 'mogok' ? 0.05 : 0.1, 0.018, 0.01]} />
    {pose === 'mogok' && <>{[-1, 1].map((sd) => <B key={sd} c="#2c1e14" p={[sd * 0.09, 0.97, 0.25]} s={[0.11, 0.025, 0.01]} r={[0, 0, -sd * 0.5]} />)}</>}
    {pose === 'pick' && <Coconut p={[0.52, 1.02 + Math.sin(f * 0.3) * 0.08, 0.08]} s={1.0} />}
    {pose === 'drop' && <Coconut p={[-0.48, 0.62 + Math.cos(f * 0.22) * 0.06, 0.1]} s={1.0} />}
    {pose === 'drink' && <group position={[0.3, 0.62, 0.24]}>
      <Coconut p={[0, 0, 0]} s={1.35} c="#8ac84a" />
      <C c={RED} p={[-0.1, 0.24, 0.02]} s={[0.018, 0.34, 0.018]} r={[0, 0, 0.5]} />
    </group>}
  </group>;
};
/** red headband + climbing-rope coil following the climber (head centre ~y1.09 standing) */
const ClimberKit: React.FC<{p: V}> = ({p}) => (<group position={p}>
  <Tor c={RED} p={[0, 0.13, -0.01]} s={0.175} r={[1.45, 0, 0.08]} />
  <B c={RED} p={[0.24, 0.06, -0.12]} s={[0.05, 0.18, 0.03]} r={[0, 0, -0.3]} />
  <Tor c="#c8a878" p={[-0.17, -0.38, -0.14]} s={0.075} r={[0.3, 0.4, 0]} />
  <Tor c="#b89468" p={[-0.17, -0.38, -0.09]} s={0.058} r={[0.3, 0.4, 0]} />
</group>);
const Sack: React.FC<{p: V; s?: number; full?: boolean}> = ({p, s = 1, full = true}) => (<group position={p} scale={[s, s, s]}>
  <S c="#c8a878" p={[0, 0.36, 0]} s={[0.42, 0.4, 0.38]} />
  <C c="#a8845a" p={[0, 0.78, 0]} s={[0.24, 0.18, 0.24]} />
  <Tor c={BROWN_D} p={[0, 0.72, 0]} s={0.25} r={[Math.PI / 2, 0, 0]} />
  {full && <>{[[-0.16, 0.92, 0.05], [0.14, 0.95, -0.04], [0, 1.04, 0.1]].map(([x, y, z], i) =>
    <Coconut key={i} p={[x, y, z]} s={0.95} />)}</>}
</group>);
const Ladder: React.FC<{p: V; f: number; wobble?: number; h?: number}> = ({p, f, wobble = 0, h = 2.9}) =>
  (<group position={p} rotation={[0, 0, 0.34 + Math.sin(f * 0.16) * wobble]}>
    {[-0.26, 0.26].map((x, i) => <C key={i} c="#a8845a" p={[x, h / 2, 0]} s={[0.045, h, 0.045]} />)}
    {Array.from({length: 8}, (_, i) => <C key={i} c="#c8a878" p={[0, 0.35 + i * (h - 0.6) / 7, 0]} s={[0.035, 0.56, 0.035]} r={[0, 0, Math.PI / 2]} />)}
  </group>);
const Cart: React.FC<{p: V; f: number; moving?: boolean; s?: number}> = ({p, f, moving, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <B c="#8a5a2e" p={[0, 0.62, 0]} s={[1.5, 0.1, 0.9]} />
  {[-0.72, 0.72].map((x, i) => <B key={i} c="#7a4a22" p={[x, 0.82, 0]} s={[0.07, 0.5, 0.9]} />)}
  {[-0.42, 0.42].map((z, i) => <B key={i} c="#7a4a22" p={[0, 0.82, z]} s={[1.5, 0.5, 0.07]} />)}
  {[-0.42, 0.42].map((z, i) => <group key={i} position={[0.1, 0.34, z]} rotation={[0, 0, moving ? -f * 0.09 : 0.4]}>
    <Tor c="#5e3d1e" p={[0, 0, 0]} s={0.33} />
    {[0, 1.05, 2.1].map((a, k) => <B key={k} c="#8a5a2e" p={[0, 0, 0]} s={[0.62, 0.045, 0.045]} r={[0, 0, a]} />)}
  </group>)}
  {[-0.3, 0.3].map((z, i) => <C key={i} c="#7a4a22" p={[-0.92, 0.6, z]} s={[0.035, 0.58, 0.035]} r={[0, 0, Math.PI / 2.3]} />)}
  {[[-0.45, 1.0, -0.15], [0.05, 1.05, 0.12], [0.5, 0.98, -0.1], [-0.2, 1.22, 0.05], [0.32, 1.2, -0.18]].map(([x, y, z], i) =>
    <Coconut key={i} p={[x, y + (moving ? Math.abs(Math.sin(f * 0.3 + i)) * 0.03 : 0), z]} s={1.1} />)}
</group>);
/** coconut rolling across the foreground (secondary motion for inserts/static shots) */
const RollCoco: React.FC<{lf: number; z?: number; y?: number; speed?: number}> = ({lf, z = 0.55, y = 0.17, speed = 0.022}) => {
  const x = -1.7 + ((lf * speed) % 3.4);
  return <Coconut p={[x, y + Math.abs(Math.sin(lf * 0.3)) * 0.04, z]} s={1.15} r={[0, 0, -lf * 0.14]} c="#7ab84a" />;
};
/** push-cart matched to rig grip geometry: group origin = cart centre for hold{}, handle bar ends
    at local x=-0.30,y=1.01 (where the hands grip), bed shifted right, big spoked wheels turning */
const PushCart: React.FC<{p: V; f: number; moving: boolean}> = ({p, f, moving}) => (<group position={p} scale={[0.82, 0.82, 0.82]}>
  <B c="#8a5a2e" p={[0.35, 0.72, 0]} s={[1.05, 0.1, 0.88]} />
  <B c="#7a4a22" p={[0.86, 0.95, 0]} s={[0.07, 0.55, 0.88]} />
  <B c="#7a4a22" p={[-0.16, 0.95, 0]} s={[0.07, 0.55, 0.88]} />
  {[-0.41, 0.41].map((z, i) => <B key={i} c="#7a4a22" p={[0.35, 0.95, z]} s={[1.05, 0.55, 0.07]} />)}
  {[-0.3, 0.3].map((z, i) => <C key={i} c="#5e3d1e" p={[-0.23, 1.01, z]} s={[0.035, 0.34, 0.035]} r={[0, 0, Math.PI / 2]} />)}
  <C c="#5e3d1e" p={[-0.3, 1.01, 0]} s={[0.035, 0.66, 0.035]} r={[Math.PI / 2, 0, 0]} />
  {[-0.46, 0.46].map((z, i) => <group key={i} position={[0.38, 0.37, z]} rotation={[0, 0, moving ? -f * 0.1 : 0.4]}>
    <Tor c="#5e3d1e" p={[0, 0, 0]} s={0.36} />
    {[0, 1.05, 2.1].map((a, k) => <B key={k} c="#8a5a2e" p={[0, 0, 0]} s={[0.68, 0.05, 0.05]} r={[0, 0, a]} />)}
    <S c="#3a2812" p={[0, 0, 0]} s={[0.09, 0.09, 0.09]} />
  </group>)}
  {[0.82, 1.02].map((y, i) => <B key={i} c="#6b4a2e" p={[0.35, y, 0.46]} s={[1.02, 0.045, 0.03]} />)}
  <Sack p={[0.18, 0.74, -0.08]} s={0.72} />
  {[[0.62, 1.12, 0.18], [0.55, 1.1, -0.25], [0.78, 1.28, -0.02]].map(([x, y, z], i) =>
    <Coconut key={i} p={[x, y + (moving ? Math.abs(Math.sin(f * 0.32 + i)) * 0.035 : 0), z]} s={1.05} />)}
</group>);
const House: React.FC<{p: V; wall: string; roof: string; s?: number}> = ({p, wall, roof, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <B c={wall} p={[0, 1.0, 0]} s={[1.8, 2.0, 0.7]} />
  <Cone c={roof} p={[0, 2.4, 0]} s={[1.45, 0.85, 0.95]} r={[0, Math.PI / 4, 0]} />
  <B c="#7a4a22" p={[0, 0.7, 0.37]} s={[0.55, 1.4, 0.06]} />
  <B c="#bfe8fa" p={[-0.55, 1.4, 0.37]} s={[0.42, 0.55, 0.05]} />
  <B c="#bfe8fa" p={[0.55, 1.4, 0.37]} s={[0.42, 0.55, 0.05]} />
</group>);
const Fence: React.FC<{p: V; n?: number}> = ({p, n = 7}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => <B key={i} c={i % 2 ? '#a8845a' : '#97744a'}
    p={[-1.5 + i * 0.5, 0.45, 0]} s={[0.3, 0.9, 0.07]} r={[0, 0, (R(i) - 0.5) * 0.05]} />)}
  <B c="#7a4a22" p={[0, 0.68, -0.03]} s={[n * 0.5, 0.09, 0.05]} />
</group>);
/** foreground coconut pile + frond framing the bottom (kills empty lower band) */
const FgCoco: React.FC<{f: number}> = ({f}) => (<group>
  <group position={[-1.2, 0, 0.85]}>
    <Coconut p={[0, 0.12, 0]} s={0.85} /><Coconut p={[0.28, 0.11, 0.08]} s={0.8} c="#7ab84a" />
    <Coconut p={[0.14, 0.3, 0.02]} s={0.75} />
  </group>
  <Sack p={[1.2, 0, 0.9]} s={0.62} />
  <Coconut p={[0.55, 0.1, 1.0]} s={0.75} c="#7ab84a" /><Coconut p={[-0.45, 0.09, 1.05]} s={0.7} />
  {[-1.5, -0.9, 0.1, 0.9, 1.55].map((x, i) => <Cone key={i} c={i % 2 ? GREEN : GREEN_D}
    p={[x, 0.16 + Math.sin(f * 0.09 + i * 2) * 0.015, 0.95]} s={[0.16, 0.34, 0.16]} r={[0, 0, Math.sin(f * 0.07 + i) * 0.12]} />)}
  <Fronds p={[-2.25, 2.75, 0.9]} f={f} s={0.62} n={6} />
  <Fronds p={[2.0, 0.35, 0.9]} f={f * 1.4} s={0.55} n={5} />
</group>);
const Sky: React.FC<{f: number; kind: 'dawn' | 'day' | 'sore'}> = ({f, kind}) => (<group>
  <Tex id={`sky-${kind}`} p={[0, 2.55, -3.45]} s={[11, 6.1]}
    draw={kind === 'dawn' ? skyDawn : kind === 'sore' ? skySore : skyDay} basic />
  <Birds f={f} />
</group>);
const Floor: React.FC<{id: string; draw: (g: G, w: number, h: number) => void}> = ({id, draw}) =>
  <Tex id={id} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={draw} />;
const GroveBg: React.FC<{f: number}> = ({f}) => (<group>
  <S c={GREEN_D} p={[-3.0, 0.5, -2.8]} s={[1.9, 1.0, 0.7]} />
  <S c={GREEN} p={[3.05, 0.45, -2.8]} s={[1.8, 0.95, 0.7]} />
  <PalmBg p={[-2.45, 0, -1.7]} f={f} s={1.0} />
  <PalmBg p={[2.55, 0, -1.6]} f={f} s={0.9} />
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t, lf} = shotAt(f);
  const bob = Math.abs(Math.sin(lf * 0.32)) * 0.05;
  switch (name) {
    case 'panjathook':
      return <group>
        <Sky f={f} kind="dawn" /><GroveBg f={f} />
        <Floor id="floor-rumput-subuh" draw={grassPaint('#4a9a44', '#2c7030')} />
        <Sign text="KEBUN KELAPA" p={[0.58, 1.04, -1.7]} w={0.78} h={0.33} bg={GREEN_D} />
        {[-0.4, 0.4].map((dx, i) => <C key={i} c="#7a4a22" p={[0.58 + dx, 0.52, -1.75]} s={[0.045, 1.1, 0.045]} />)}
        <Trunk p={[-0.42, 0, -0.85]} f={f} h={4.6} lean={0.04} r={0.23} />
        <Fronds p={[-0.2, 4.55, -0.85]} f={f} s={1.15} />
        <Falling f={f} xs={[0.3, 0.8, 1.2]} z={-0.5} top={3.4} speed={0.024} />
        <Sack p={[0.95, 0, -0.15]} s={0.95} />
        <ClimberKit p={[-0.25, 0.76 + 0.32 * t + 1.09, -0.53]} />
        <Leaves f={f} n={6} /><FgCoco f={f} />
      </group>;
    case 'insertcatatan':
      return <group>
        <Tex id="wall-pondok" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#e8f0d0', GREEN, BROWN)} />
        <Floor id="floor-papan" draw={planks('#b8845a', '#a87448')} />
        <B c="#7a4a22" p={[0, 0.42, -0.75]} s={[3.0, 0.14, 0.85]} />
        <Tex id="catatan-besar" p={[0, 1.14, -0.65]} s={[1.1, 1.36]} r={[0, 0, -0.02 + Math.sin(f * 0.06) * 0.018]}
          draw={docTex('CATATAN PANEN SUBUH', '120 BUTIR', 'PALING BANYAK SE-DESA!', RED)} basic />
        <Sack p={[-1.22, 0.45 + Math.abs(Math.sin(f * 0.16)) * 0.05, -0.5]} s={0.8} /><Sack p={[1.25, 0.45, -0.55]} s={0.75} />
        <Leaves f={f} n={10} /><RollCoco lf={lf} z={-0.15} y={0.62} speed={0.018} /><FgCoco f={f} />
      </group>;
    case 'tanyatangga':
      return <group>
        <Sky f={f} kind="day" /><GroveBg f={f} />
        <Floor id="floor-rumput-pagi" draw={grassPaint('#55b04a', '#2e7a34')} />
        <Trunk p={[1.35, 0, -1.15]} f={f} h={4.4} lean={-0.06} r={0.2} />
        <Fronds p={[1.1, 4.35, -1.15]} f={f} s={1.05} />
        <Ladder p={[0.95, 0, -0.85]} f={f} wobble={0.03} />
        <Sack p={[-1.55, 0, -0.6]} s={0.9} />
        <ClimberKit p={[0.48 - 0.24 * t, 1.09 + bob * 0.4, -0.18]} />
        <Leaves f={f} n={6} /><FgCoco f={f} />
      </group>;
    case 'tanggagoyang':
      return <group>
        <Sky f={f} kind="day" />
        <Floor id="floor-rumput-pagi" draw={grassPaint('#55b04a', '#2e7a34')} />
        <Trunk p={[0.8, 0, -1.05]} f={f} h={4.6} lean={0.03} r={0.22} />
        <Fronds p={[0.95, 4.55, -1.05]} f={f} s={1.15} />
        <PalmBg p={[-2.5, 0, -1.8]} f={f} s={0.95} />
        <Ladder p={[-0.28, 0, -0.72]} f={f} wobble={0.045} h={3.1} />
        <ClimberKit p={[0.0, 0.8 + 0.3 * t + 1.09, -0.48]} />
        <Leaves f={f} n={7} /><FgCoco f={f} />
      </group>;
    case 'turunlari': {
      const cx = -0.9 + (1 - (1 - t) * (1 - t)) * 1.4;
      const rollX = cx - 0.58 - Math.sin(t * Math.PI) * 0.12;
      return <group>
        <Sky f={f} kind="day" /><GroveBg f={f} />
        <Floor id="floor-rumput-jalan" draw={grassPaint('#4fae46', '#2e7a34')} />
        <B c="#c8a878" p={[0, 0.04, 0.05]} s={[7.0, 0.08, 1.35]} r={[0, -0.05, 0]} />
        <Sign text="JALAN KEBUN" p={[0.55, 1.92, -1.55]} w={0.92} h={0.36} bg={BROWN_D} />
        {[-0.42, 0.42].map((dx, i) => <C key={i} c="#7a4a22" p={[0.55 + dx, 0.95, -1.6]} s={[0.045, 1.9, 0.045]} />)}
        <Coconut p={[rollX, 0.26 + Math.abs(Math.sin(f * 0.35)) * 0.07, 0.55]} s={1.7} r={[0, 0, -f * 0.16]} />
        <Coconut p={[1.55, 0.16, -0.5]} s={1.1} /><Coconut p={[-1.9, 0.16, -0.35]} s={1.05} c="#7ab84a" />
        <ClimberKit p={[cx, 1.09 + bob, 0.02]} />
        <Leaves f={f} n={7} /><FgCoco f={f} />
      </group>; }
    case 'hujankelapa':
      return <group>
        <Sky f={f} kind="day" />
        <Floor id="floor-halaman" draw={dirtPaint('#c8b088', '#9a7a52')} />
        <House p={[-2.35, 0, -1.95]} wall="#fde8d8" roof={RED} />
        <House p={[2.45, 0, -2.0]} wall="#e2f0dc" roof={GREEN_D} s={0.92} />
        <Fence p={[0, 0, -1.55]} n={9} />
        <Trunk p={[0.25, 0, -1.25]} f={f} h={4.6} lean={0.05} r={0.2} />
        <Fronds p={[0.48, 4.55, -1.25]} f={f} s={1.2} />
        <Falling f={f} xs={[-0.95, -0.45, 0.05, 0.55, 1.05]} z={-0.75} top={3.3} speed={0.027} />
        <Sack p={[-1.1, 0, 0.05]} s={0.8} />
        <ClimberKit p={[-0.45 + 0.12 * Math.sin(lf * 0.05), 1.09 + bob * 0.5, -0.18]} />
        <Leaves f={f} n={6} /><FgCoco f={f} />
      </group>;
    case 'gerobakjalan': {
      const cx = gerobakCx(lf, 121);
      return <group>
        <Sky f={f} kind="day" />
        <S c={GREEN_L} p={[-3.0, 0.45, -2.8]} s={[1.9, 0.9, 0.7]} />
        <S c={GREEN} p={[3.05, 0.4, -2.8]} s={[1.8, 0.85, 0.7]} />
        <Floor id="floor-sawah" draw={grassPaint('#6ec84e', '#3a8a34')} />
        <B c="#9a8a76" p={[0, 0.05, -0.05]} s={[7.0, 0.1, 1.7]} />
        <B c={CREAM} p={[0, 0.11, -0.05]} s={[7.0, 0.025, 0.1]} />
        <group position={[0.15, 0, -1.55]}>
          {[-0.55, 0.55].map((x, i) => <C key={i} c="#7a4a22" p={[x, 0.95, 0]} s={[0.055, 1.9, 0.055]} />)}
          <Sign text="DESA KELAPA" p={[0, 1.86, 0.03]} w={1.08} h={0.38} bg={GREEN_D} />
        </group>
        <PalmBg p={[-2.5, 0, -1.6]} f={f} s={0.95} />
        {t < 0.3 && <Sack p={[-0.6 + (t / 0.3) * 0.38, 0.3 + Math.sin(t / 0.3 * Math.PI) * 0.62, -0.12]} s={0.62} />}
        <PushCart p={[cx + 0.66, 0, -0.18]} f={f} moving={t >= 0.3} />
        <ClimberKit p={[cx, 1.09 + (t >= 0.3 ? bob : 0), -0.08]} />
        <Leaves f={f} n={6} /><FgCoco f={f} />
      </group>; }
    case 'pasar':
      return <group>
        <Sky f={f} kind="day" />
        <Tex id="wall-pasar" p={[0, 1.6, -2.3]} s={[8.4, 3.2]} draw={wallPaint('#ffe9c8', YEL_D, '#c98d54')} />
        <Floor id="floor-tanah-pasar" draw={dirtPaint('#c8a878', '#8a6a48')} />
        <Sign text="PASAR PAGI" p={[-0.18, 2.28, -1.9]} w={1.06} h={0.4} bg={YEL_D} fg="#5e3d1e" />
        {[-1.8, 1.55].map((x, i) => <group key={i} position={[x, 0, -1.25]}>
          <B c="#7a4a22" p={[0, 0.52, 0]} s={[1.65, 0.1, 0.85]} />
          {[[-0.72, -0.32], [0.72, -0.32], [-0.72, 0.32], [0.72, 0.32]].map(([lx, lz], k) =>
            <B key={k} c="#5a3616" p={[lx, 0.26, lz]} s={[0.07, 0.52, 0.07]} />)}
          <C c="#5a4028" p={[0, 1.25, 0]} s={[0.035, 1.45, 0.035]} />
          <Cone c={[GREEN, YELLOW][i]} p={[0, 2.05, 0]} s={[1.15, 0.45, 1.15]} />
          {[[-0.5, 0.72, -0.1], [0, 0.74, 0.12], [0.5, 0.72, -0.08], [-0.25, 0.98, 0.02], [0.28, 0.96, 0]].map(([cx2, cy, cz], k) =>
            <Coconut key={k} p={[cx2, cy, cz]} s={1.05} c={k % 2 ? '#7ab84a' : COCO} />)}
        </group>)}
        <Sack p={[-0.05, 0, -0.85]} s={0.85} />
        <Coconut p={[-0.08 + Math.sin(f * 0.14) * 0.3, 0.95 + Math.abs(Math.sin(f * 0.14)) * 0.38, 0.05]} s={0.95} r={[0, 0, f * 0.1]} />
        <ClimberKit p={[-0.6, 1.09 + bob * 0.4, -0.28]} />
        <FgCoco f={f} />
      </group>;
    case 'insertharga':
      return <group>
        <Tex id="wall-pasar" p={[0, 1.6, -2.3]} s={[8.4, 3.2]} draw={wallPaint('#ffe9c8', YEL_D, '#c98d54')} />
        <Floor id="floor-tanah-pasar" draw={dirtPaint('#c8a878', '#8a6a48')} />
        <B c="#7a4a22" p={[0, 0.42, -0.75]} s={[3.0, 0.14, 0.85]} />
        <Tex id="harga-besar" p={[0, 1.12, -0.65]} s={[1.12, 1.32]} r={[0, 0, 0.02 + Math.sin(f * 0.06) * 0.018]}
          draw={docTex('KELAPA MUDA', 'Rp5.000', 'PALING LARIS DI PASAR!', YEL_D)} basic />
        <Sack p={[-1.22, 0.45, -0.5]} s={0.8} /><Sack p={[1.25, 0.45 + Math.abs(Math.cos(f * 0.16)) * 0.05, -0.55]} s={0.75} />
        <Leaves f={f} n={10} /><RollCoco lf={lf + 40} z={-0.15} y={0.62} speed={0.018} /><FgCoco f={f} />
      </group>;
    case 'pucuktertutup':
      return <group>
        <Sky f={f} kind="day" /><GroveBg f={f} />
        <Floor id="floor-rumput-pagi" draw={grassPaint('#55b04a', '#2e7a34')} />
        <Trunk p={[-0.38, 0, -0.9]} f={f} h={4.8} lean={0.04} r={0.24} />
        {/* giant fronds hiding the crown, shaking hard (something is up there) */}
        <Fronds p={[0.15, 3.15, -0.9]} f={f * 3.1} s={1.55} n={9} />
        <Falling f={f} xs={[0.4, 0.85, 1.25]} z={-0.45} top={3.2} speed={0.025} />
        <Sack p={[1.15, 0, -0.2]} s={0.9} />
        <ClimberKit p={[-0.2, 0.82 + 0.26 * Math.abs(Math.sin(lf * 0.045)) + 1.09, -0.53]} />
        <Leaves f={f} n={8} /><FgCoco f={f} />
      </group>;
    case 'kelapajatuh':
      return <group>
        <Sky f={f} kind="day" /><GroveBg f={f} />
        <Floor id="floor-rumput-bawah" draw={grassPaint('#4fae46', '#2c7030')} />
        <Trunk p={[0.3, 0, -1.15]} f={f} h={4.8} lean={0.07} r={0.23} />
        <Fronds p={[0.62, 4.7, -1.15]} f={f * 2.6} s={1.25} />
        <Falling f={f} xs={[-0.5, 0.05, 0.55, 1.05]} z={-0.5} top={3.4} speed={0.029} />
        <Sack p={[0.78, 0, -0.55]} s={0.9} />
        <Coconut p={[-1.15, 0.16, 0.25]} s={1.15} /><Coconut p={[1.5, 0.16, 0.1]} s={1.1} c="#7ab84a" />
        <Leaves f={f} n={7} /><FgCoco f={f} />
      </group>;
    case 'insertkarung':
      return <group>
        <Tex id="wall-pondok" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#e8f0d0', GREEN, BROWN)} />
        <Floor id="floor-papan" draw={planks('#b8845a', '#a87448')} />
        <B c="#7a4a22" p={[0, 0.42, -0.75]} s={[3.0, 0.14, 0.85]} />
        <Tex id="karung-besar" p={[0, 1.12, -0.65]} s={[1.12, 1.32]} r={[0, 0, -0.015 + Math.sin(f * 0.06) * 0.018]}
          draw={docTex('KARUNG PENUH', '120 BUTIR', 'TANPA TANGAN TERLIHAT?', GREEN_D)} basic />
        <Sack p={[-1.22, 0.45 + Math.abs(Math.sin(f * 0.18)) * 0.05, -0.5]} s={0.85} /><Sack p={[1.25, 0.45, -0.55]} s={0.8} />
        <Falling f={f} xs={[1.05]} z={0.1} top={2.6} speed={0.026} />
        <Leaves f={f} n={10} /><RollCoco lf={lf + 80} z={-0.15} y={0.62} speed={0.018} /><FgCoco f={f} />
      </group>;
    case 'nahmonyet':
      return <group>
        <Sky f={f} kind="day" /><GroveBg f={f} />
        <Floor id="floor-rumput-pagi" draw={grassPaint('#55b04a', '#2e7a34')} />
        <Trunk p={[-0.75, 0, -0.95]} f={f} h={4.6} lean={0.1} r={0.21} />
        <Fronds p={[0.12, 2.38, -0.95]} f={f} s={1.2} n={9} />
        <Monkey p={[0.08, 1.5, -0.7]} f={f} pose="pick" s={1.0} />
        <Falling f={f} xs={[0.85, 1.25]} z={-0.45} top={2.6} speed={0.022} />
        <Sack p={[1.25, 0, -0.2]} s={0.9} />
        <ClimberKit p={[-0.6, 0.62 + 0.28 * t + 1.09, -0.48]} />
        <Leaves f={f} n={7} /><FgCoco f={f} />
      </group>;
    case 'sembunyi':
      return <group>
        <Sky f={f} kind="day" />
        <Floor id="floor-rumput-pagi" draw={grassPaint('#55b04a', '#2e7a34')} />
        <Trunk p={[-0.25, 0, -0.95]} f={f} h={4.8} lean={0.03} r={0.23} />
        <Fronds p={[0.35, 3.3, -0.95]} f={f} s={1.35} n={9} />
        {/* middle fronds framing/hiding him */}
        <Fronds p={[-1.65, 1.4, -0.35]} f={f * 2.3} s={0.8} n={6} />
        <Fronds p={[1.7, 1.55, -0.4]} f={f * 2.1} s={0.78} n={6} />
        <Falling f={f} xs={[0.75, 1.2]} z={-0.3} top={3.1} speed={0.024} />
        <ClimberKit p={[sembunyiPos(lf)[0], sembunyiPos(lf)[1] + 1.09, -0.43]} />
        <Leaves f={f} n={12} /><FgCoco f={f} />
      </group>;
    case 'monyetjatuhkan':
      return <group>
        <Sky f={f} kind="day" /><GroveBg f={f} />
        <Floor id="floor-rumput-bawah" draw={grassPaint('#4fae46', '#2c7030')} />
        <Trunk p={[-0.95, 0, -1.05]} f={f} h={4.6} lean={0.08} r={0.21} />
        <Fronds p={[-0.55, 3.1, -1.05]} f={f} s={1.25} n={9} />
        <Monkey p={[-0.12, 0.98, -0.7]} f={f} pose="drop" s={0.95} />
        <Falling f={f} xs={[-0.35, 0.05, 0.45]} z={-0.4} top={2.2} speed={0.027} />
        <Sack p={[0.98, 0, -0.4]} s={0.85} />
        <ClimberKit p={[0.4, 1.09 + bob * 0.5, -0.18]} />
        <Leaves f={f} n={6} /><FgCoco f={f} />
      </group>;
    case 'upahmonyet':
      return <group>
        <Tex id="wall-teras" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#fdf0d0', YELLOW, BROWN)} />
        <Floor id="floor-ubin-teras" draw={floorPaint('#f4e2c0', '#e8d0a8', '#b8845a', 8)} />
        <B c="#7a4a22" p={[-1.35, 1.15, -1.82]} s={[0.95, 2.3, 0.1]} />
        <Glow c={YELLOW} p={[-1.05, 1.1, -1.74]} s={0.05} />
        <Sign text="UPAH MONYET" p={[0.05, 1.95, -1.85]} w={1.22} h={0.42} bg={YEL_D} fg="#5e3d1e" />
        {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? CREAM : GREEN} p={[-1.9 + i * 0.475, 2.85, -1.5]} s={[0.475, 0.05, 0.95]} r={[0.42, 0, 0]} />)}
        {/* chair + table for the wage ceremony */}
        <group position={[0.18, 0, -0.55]}>
          <B c="#8a5a2e" p={[0, 0.48, 0]} s={[0.85, 0.09, 0.8]} />
          <B c="#8a5a2e" p={[0, 1.0, -0.38]} s={[0.85, 1.05, 0.08]} />
          {[[-0.36, -0.32], [0.36, -0.32], [-0.36, 0.32], [0.36, 0.32]].map(([x, z], i) =>
            <B key={i} c="#6b4a2e" p={[x, 0.24, z]} s={[0.08, 0.48, 0.08]} />)}
        </group>
        <group position={[1.32, 0, -0.7]}>
          <B c="#8a5a2e" p={[0, 0.66, 0]} s={[0.95, 0.08, 0.75]} />
          {[[-0.4, -0.3], [0.4, -0.3], [-0.4, 0.3], [0.4, 0.3]].map(([x, z], i) =>
            <B key={i} c="#6b4a2e" p={[x, 0.33, z]} s={[0.07, 0.66, 0.07]} />)}
          <Coconut p={[-0.2, 0.88, 0.05]} s={1.15} c="#8ac84a" />
          <Coconut p={[0.25, 0.86, -0.08]} s={1.05} />
        </group>
        <Monkey p={[0.18, 0.52, -0.45]} f={f} pose="drink" s={1.05} />
        <ClimberKit p={[-0.45, 1.09 + bob * 0.4, -0.23]} />
        <RollCoco lf={lf + 20} z={0.75} /><FgCoco f={f} />
      </group>;
    case 'mogok':
      return <group>
        <Sky f={f} kind="day" /><GroveBg f={f} />
        <Floor id="floor-rumput-pagi" draw={grassPaint('#55b04a', '#2e7a34')} />
        <Trunk p={[0.35, 0, -1.1]} f={f} h={4.8} lean={0.05} r={0.22} />
        <Fronds p={[0.6, 3.35, -1.1]} f={f} s={1.35} n={9} />
        <Monkey p={[0.4, 1.42, -0.8]} f={f} pose="mogok" s={1.05} />
        <Coconut p={[0.5, 3.35, -0.75]} s={1.0} c="#8ac84a" />
        <Sack p={[t < 0.2 ? -1.08 : t < 0.42 ? -1.08 + (t - 0.2) / 0.22 * 0.4 : -0.68,
          t >= 0.2 && t < 0.42 ? Math.sin((t - 0.2) / 0.22 * Math.PI) * 0.6 : 0, -0.35]} s={0.85} full={false} />
        <ClimberKit p={[mogokPos(lf, 148)[0], mogokPos(lf, 148)[1] + 1.09 + bob * 0.3,
          lf >= 148 * 0.6 && lf < 148 * 0.9 ? -0.6 : -0.18]} />
        <Falling f={f} xs={[1.25]} z={-0.4} top={3.0} speed={0.02} />
        <Leaves f={f} n={9} /><FgCoco f={f} />
      </group>;
    case 'panjatpucuk':
      return <group>
        <Sky f={f} kind="day" /><GroveBg f={f} />
        <Floor id="floor-rumput-pagi" draw={grassPaint('#55b04a', '#2e7a34')} />
        <Trunk p={[-0.35, 0, -0.9]} f={f} h={4.9} lean={0.04} r={0.23} />
        <Fronds p={[-0.12, 3.6, -0.9]} f={f} s={1.35} n={9} />
        <Monkey p={[0.55, 0.55, -0.65]} f={f} pose="cheer" s={0.9} />
        <Sack p={[0.55, 0, -0.65]} s={0.75} />
        <Falling f={f} xs={[0.55, 1.05]} z={-0.45} top={3.3} speed={0.021} />
        <ClimberKit p={[-0.15, 0.88 + 0.38 * t + 1.09, -0.53]} />
        <Leaves f={f} n={7} /><FgCoco f={f} />
      </group>;
    case 'sorakakhir':
      return <group>
        <Sky f={f} kind="sore" /><GroveBg f={f} />
        <Floor id="floor-rumput-sore" draw={grassPaint('#5aa848', '#2c7030')} />
        <Sign text="KEBUN KELAPA" p={[-0.42, 2.02, -1.75]} w={1.02} h={0.38} bg={GREEN_D} />
        {[-0.44, 0.44].map((dx, i) => <C key={i} c="#7a4a22" p={[-0.42 + dx, 1.0, -1.8]} s={[0.045, 2.0, 0.045]} />)}
        <Trunk p={[1.65, 0, -1.25]} f={f} h={4.4} lean={-0.05} r={0.19} />
        <Fronds p={[1.45, 4.35, -1.25]} f={f} s={1.05} />
        <Cart p={[1.42, 0, -0.9]} f={f} s={0.85} />
        <Monkey p={[-1.02, 0.62, 0.28]} f={f} pose="drink" s={1.0} />
        <Sack p={[-1.02, 0, 0.28]} s={0.8} />
        <Coconut p={[-0.18 + Math.sin(f * 0.16) * 0.16, 1.6 + Math.abs(Math.sin(f * 0.16)) * 0.26, -0.05]} s={1.1} c="#8ac84a" r={[0, 0, f * 0.12]} />
        <ClimberKit p={[-0.3, 1.03 + bob * 0.5, -0.18]} />
        <Leaves f={f} n={8} /><FgCoco f={f} />
      </group>;
    default:
      return <group><Sky f={f} kind="day" /><Floor id="floor-rumput-pagi" draw={grassPaint('#55b04a', '#2e7a34')} /></group>;
  }
};
export const SetAfter: React.FC<P> = () => null;
