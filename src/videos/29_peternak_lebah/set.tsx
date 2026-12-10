// Set: one shared stage redressed per shot into 9 physically different places.
// Dominant palette HONEY YELLOW + GARDEN GREEN + SKY/RIVER BLUE; golden morning,
// bright day, warm kitchen, purple garden, purple-orange dusk. Dense layered sets,
// hero sign in the centre zone (margin >=8% when first shown, max 2 readable signs/shot),
// foreground flowers framing the bottom, secondary motion every shot (bee cloud with
// flapping wings, smoker smoke, river splash, petals, honey drips). Kit primitives + canvas only.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '29_peternak_lebah/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
const YE = '#ffc61a', HONEY = '#e89a1c', HONEY_D = '#b86e0a', GREEN = '#2f9a3a', GREEN_D = '#1e6a2e',
  LEAF = '#7ec83a', SKY = '#2a9ad8', CREAM = '#fdf3d8', WOOD = '#8a5a2e', WOOD_D = '#5a3616';
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 24);
const sph = new THREE.SphereGeometry(1, 20, 14);
const cone = new THREE.ConeGeometry(1, 1, 24);
const tor = new THREE.TorusGeometry(1, 0.16, 10, 36);
const cache = new Map<string, THREE.MeshToonMaterial>();
const mat = (c: string) => { let m = cache.get(c); if (!m) cache.set(c, m = new THREE.MeshToonMaterial({color: c})); return m; };
const B: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={box} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const C: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={cyl} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const S: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={sph} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Cone: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={cone} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Tor: React.FC<{c: string; p: V; s: number; r?: V}> = ({c, p, s, r}) => <mesh geometry={tor} material={mat(c)} position={p} scale={[s, s, s]} rotation={r} castShadow receiveShadow />;
const Glow: React.FC<{c: string; p: V; s: number}> = ({c, p, s}) => <mesh position={p} scale={[s, s, s]}><sphereGeometry args={[1, 16, 12]} /><meshBasicMaterial color={c} toneMapped={false} /></mesh>;
const R = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = HONEY_D, fg = '#ffffff', r}) => {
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
const skyGolden = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5a7ad8'); gr.addColorStop(0.5, '#f2a65a'); gr.addColorStop(0.85, '#ffd98a'); gr.addColorStop(1, '#fff3c8');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff3c8'; g.beginPath(); g.arc(w * 0.2, h * 0.72, h * 0.11, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,240,210,.85)';
  for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(R(i + 5) * w, h * (0.12 + R(i + 9) * 0.3), 90 + R(i) * 90, 15, 0, 0, 7); g.fill(); }
};
const skyDay = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1e8ad8'); gr.addColorStop(0.6, '#8fd4f0'); gr.addColorStop(1, '#e8f8d8');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.95)';
  for (let i = 0; i < 7; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.4, s = 36 + R(i + 7) * 64;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.34, 0, 0, 7); g.fill(); } }
};
const skyDusk = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3a2a6e'); gr.addColorStop(0.55, '#a84a7a'); gr.addColorStop(0.85, '#f2761b'); gr.addColorStop(1, '#ffc61a');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#ffe98a'; g.beginPath(); g.arc(w * 0.78, h * 0.78, h * 0.1, 0, 7); g.fill();
  g.fillStyle = '#ffffff';
  for (let i = 0; i < 50; i++) g.fillRect(R(i + 11) * w, R(i + 31) * h * 0.45, 3, 3);
};
const wallPaint = (base: string, stripe: string, low: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 86) { g.fillStyle = stripe; g.globalAlpha = 0.28; g.fillRect(x, 0, 34, h * 0.74); g.globalAlpha = 1; }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(60,40,20,${0.04 + R(i) * 0.08})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h * 0.7, 24 + R(i + 9) * 80, 10 + R(i + 3) * 30, 0, 0, 7); g.fill(); }
  g.fillStyle = low; g.fillRect(0, h * 0.74, w, h * 0.26);
};
const grassPaint = (base: string, speck: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 500; i++) { g.fillStyle = speck; g.globalAlpha = 0.15 + R(i) * 0.3;
    g.beginPath(); g.ellipse(R(i + 3) * w, R(i + 7) * h, 6 + R(i) * 30, 4 + R(i + 2) * 12, R(i) * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1;
  for (let i = 0; i < 60; i++) { g.fillStyle = [YE, '#ffffff', '#e85a7a'][i % 3];
    g.beginPath(); g.arc(R(i + 51) * w, R(i + 71) * h, 4, 0, 7); g.fill(); }
};
const dirtPaint = (base: string, speck: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 300; i++) { g.fillStyle = speck; g.globalAlpha = 0.12 + R(i) * 0.25;
    g.beginPath(); g.ellipse(R(i + 3) * w, R(i + 7) * h, 8 + R(i) * 42, 5 + R(i + 2) * 16, R(i) * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1;
};
const planks = (c1: string, c2: string) => (g: G, w: number, h: number) => {
  const rows = 7, th = h / rows;
  for (let y = 0; y < rows; y++) { g.fillStyle = y % 2 ? c1 : c2; g.fillRect(0, y * th, w, th);
    g.strokeStyle = 'rgba(60,38,18,.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
};
const riverPaint = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1a8ab0'); gr.addColorStop(1, '#2ab8d8');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.75)';
  for (let i = 0; i < 70; i++) g.fillRect(R(i + 2) * w, R(i + 6) * h, 30 + R(i) * 90, 6);
  g.fillStyle = 'rgba(20,90,140,.5)';
  for (let i = 0; i < 40; i++) g.fillRect(R(i + 21) * w, R(i + 26) * h, 40 + R(i) * 70, 8);
};
const honeycombTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#f2b63a'; g.fillRect(0, 0, w, h);
  const r = w / 14;
  for (let row = 0; row < 12; row++) for (let col = 0; col < 14; col++) {
    const x = col * r * 1.05 + (row % 2) * r * 0.5, y = row * r * 0.92;
    g.fillStyle = ['#ffc61a', '#e89a1c', '#ffd94a', '#d8840a'][(row + col) % 4];
    g.beginPath();
    for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + 0.5;
      const px = x + Math.cos(a) * r * 0.52, py = y + Math.sin(a) * r * 0.52;
      if (k === 0) g.moveTo(px, py); else g.lineTo(px, py); }
    g.closePath(); g.fill();
    g.strokeStyle = '#b86e0a'; g.lineWidth = 4; g.stroke();
  }
};
const notebookTex = (g: G, w: number, h: number) => {
  g.fillStyle = CREAM; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#c8b898'; g.lineWidth = 3;
  for (let y = h * 0.24; y < h; y += h * 0.13) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.fillStyle = '#c22a2a'; g.fillRect(w * 0.08, 0, 5, h);
  g.textAlign = 'center'; g.fillStyle = '#7a2f12'; g.font = `bold ${h * 0.11}px Georgia,serif`;
  g.fillText('CATATAN RASA', w / 2, h * 0.15, w * 0.85);
  g.textAlign = 'left'; g.font = `bold ${h * 0.072}px Georgia,serif`;
  const rows: [string, string][] = [['SENIN', 'MELATI'], ['SELASA', 'MANGGA'], ['RABU', 'KOPI'], ['KAMIS', '???']];
  rows.forEach(([a, b], i) => { g.fillStyle = '#3a2a1a'; g.fillText(a, w * 0.14, h * (0.35 + i * 0.13));
    g.fillStyle = HONEY_D; g.fillText(b, w * 0.52, h * (0.35 + i * 0.13)); });
};
// ---------- shared props ----------
const Birds: React.FC<{f: number}> = ({f}) => (<group>
  {[-1.8, -0.5, 1.1].map((x, i) => <group key={i} position={[x + Math.sin(f * 0.03 + i * 2) * 0.22, 3.55 + i * 0.22, -2.7]}>
    <B c="#3a2a1a" p={[-0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, 0.45 + Math.sin(f * 0.35 + i) * 0.2]} />
    <B c="#3a2a1a" p={[0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, -0.45 - Math.sin(f * 0.35 + i) * 0.2]} />
  </group>)}
</group>);
const Petals: React.FC<{f: number; n?: number; cols?: string[]}> = ({f, n = 8, cols = [YE, '#e85a7a', '#ffffff']}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.006 + i / n) % 1;
    return <S key={i} c={cols[i % cols.length]} p={[-2 + ((i * 0.61 + f * 0.008) % 4), 2.6 - u * 2.3, -0.5 + (i % 3) * 0.5]} s={[0.055, 0.03, 0.02]} r={[0, 0, f * 0.08 + i]} />; })}
</group>);
const Steam: React.FC<{p: V; f: number; big?: number}> = ({p, f, big = 1}) => (<group position={p}>
  {Array.from({length: 6}, (_, i) => { const u = ((f * 0.014 + i / 6) % 1);
    return <Glow key={i} c="#ffffff" p={[Math.sin(f * 0.07 + i * 2.1) * 0.1 * big, u * 0.6 * big, 0.03]} s={(0.035 + u * 0.09) * big} />; })}
</group>);
/** one bee: yellow striped body, black head, flapping white wings */
const Bee: React.FC<{p: V; f: number; s?: number; ph?: number}> = ({p, f, s = 1, ph = 0}) => {
  const flap = Math.sin(f * 0.95 + ph) * 0.85;
  return <group position={p} scale={[s, s, s]} rotation={[0, Math.sin(f * 0.05 + ph) * 0.4, Math.sin(f * 0.13 + ph) * 0.18]}>
    <S c={YE} p={[0, 0, 0]} s={[0.115, 0.09, 0.09]} />
    <B c="#2a2018" p={[-0.035, 0, 0]} s={[0.035, 0.17, 0.17]} />
    <B c="#2a2018" p={[0.045, 0, 0]} s={[0.03, 0.155, 0.155]} />
    <S c="#2a2018" p={[0.125, 0.01, 0]} s={[0.055, 0.055, 0.055]} />
    <Cone c="#2a2018" p={[-0.14, 0, 0]} s={[0.035, 0.09, 0.035]} r={[0, 0, Math.PI / 2]} />
    <S c="#ffffff" p={[-0.01, 0.1, 0.07]} s={[0.09, 0.02, 0.055]} r={[flap, 0, 0.3]} />
    <S c="#ffffff" p={[-0.01, 0.1, -0.07]} s={[0.09, 0.02, 0.055]} r={[-flap, 0, 0.3]} />
  </group>;
};
/** the bee cloud: n bees orbiting a centre that follows the hero / hive */
const Swarm: React.FC<{c: V; f: number; n?: number; rad?: number; s?: number}> = ({c, f, n = 16, rad = 0.58, s = 1}) => (<group>
  {Array.from({length: n}, (_, i) => {
    const a = f * 0.055 + i * 2.399;
    const rr = rad * (0.45 + R(i + 3) * 0.75);
    return <Bee key={i} f={f} ph={i * 1.7} s={s * (0.8 + R(i + 7) * 0.55)}
      p={[c[0] + Math.cos(a) * rr, c[1] + Math.sin(f * 0.1 + i * 2.1) * 0.3 + (R(i + 11) - 0.5) * 0.35, c[2] + Math.sin(a) * rr * 0.55]} />;
  })}
</group>);
// Veil prop removed in restage round 1: in still f0040 the rings+strands read as a
// giant cage floating above the head and hid the sign. Costume identity = fedora +
// vest + moustache + yellow hive prop (same call as tambal-ban apron removal).
const Veil: React.FC<{p: V}> = () => null;
/** stacked yellow hive box with roof and entrance */
const Hive: React.FC<{p: V; s?: number; r?: V; lidY?: number}> = ({p, s = 1, r, lidY = 0}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  {[[-0.26, -0.2], [0.26, -0.2], [-0.26, 0.2], [0.26, 0.2]].map(([x, z], i) =>
    <B key={i} c={WOOD_D} p={[x, 0.09, z]} s={[0.07, 0.18, 0.07]} />)}
  <B c="#f2b63a" p={[0, 0.34, 0]} s={[0.72, 0.32, 0.56]} />
  <B c={YE} p={[0, 0.66, 0]} s={[0.72, 0.32, 0.56]} />
  <B c="#f2b63a" p={[0, 0.98, 0]} s={[0.72, 0.32, 0.56]} />
  {[0.5, 0.82].map((y, i) => <B key={'l' + i} c={HONEY_D} p={[0, y, 0.29]} s={[0.72, 0.035, 0.02]} />)}
  <B c="#2a2018" p={[0, 0.26, 0.29]} s={[0.3, 0.09, 0.03]} />
  <B c={WOOD} p={[0, 0.19, 0.38]} s={[0.44, 0.04, 0.2]} />
  <group position={[0, lidY, 0]}>
    <B c={WOOD} p={[0, 1.2, 0]} s={[0.84, 0.09, 0.68]} />
    <B c="#c6530d" p={[0, 1.32, 0]} s={[0.7, 0.16, 0.56]} r={[0, 0, 0.06]} />
  </group>
</group>);
/** honey jar with label */
const Jar: React.FC<{p: V; s?: number; label?: string; r?: V}> = ({p, s = 1, label = 'MADU', r}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <C c={HONEY} p={[0, 0, 0]} s={[0.21, 0.42, 0.21]} />
  <Cone c={HONEY} p={[0, 0.28, 0]} s={[0.2, 0.16, 0.2]} />
  <C c={YE} p={[0, 0.4, 0]} s={[0.13, 0.09, 0.13]} />
  <Glow c="#ffe98a" p={[-0.1, 0.08, 0.17]} s={0.045} />
  <Sign text={label} p={[0, -0.02, 0.215]} w={0.34} h={0.24} bg={CREAM} fg="#7a2f12" />
</group>);
/** bee smoker: metal can, cone nozzle, bellows */
const Smoker: React.FC<{p: V; r?: V; s?: number}> = ({p, r, s = 1}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <C c="#9aa2ae" p={[0, 0, 0]} s={[0.17, 0.42, 0.17]} />
  <Cone c="#c8ced8" p={[0.05, 0.36, 0]} s={[0.16, 0.34, 0.16]} r={[0, 0, -0.35]} />
  <B c="#c6530d" p={[-0.26, 0.02, 0]} s={[0.2, 0.36, 0.24]} r={[0, 0, 0.15]} />
  <B c={WOOD_D} p={[-0.26, 0.24, 0]} s={[0.24, 0.05, 0.28]} />
  <B c={WOOD_D} p={[-0.26, -0.2, 0]} s={[0.24, 0.05, 0.28]} />
</group>);
const Flower: React.FC<{p: V; c: string; s?: number}> = ({p, c, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <C c={GREEN_D} p={[0, 0.22, 0]} s={[0.025, 0.44, 0.025]} />
  <S c={GREEN} p={[0.09, 0.18, 0]} s={[0.1, 0.04, 0.05]} r={[0, 0, -0.5]} />
  {[0, 1, 2, 3, 4].map((i) => { const a = i / 5 * Math.PI * 2;
    return <S key={i} c={c} p={[Math.cos(a) * 0.11, 0.48, Math.sin(a) * 0.06 + 0.03]} s={[0.085, 0.085, 0.04]} />; })}
  <Glow c={YE} p={[0, 0.48, 0.07]} s={0.06} />
</group>);
const FlowerField: React.FC<{cols: string[]; seed?: number; rows?: number}> = ({cols, seed = 0, rows = 3}) => (<group>
  {Array.from({length: rows}, (_, row) => Array.from({length: 11}, (_, i) => {
    const x = -2.5 + i * 0.5 + (R(seed + row * 31 + i) - 0.5) * 0.2;
    const z = -1.55 + row * 0.55;
    return <Flower key={row + '-' + i} p={[x, 0, z]} c={cols[(i + row) % cols.length]} s={0.95 + R(seed + i * 7 + row) * 0.5} />;
  }))}
</group>);
const Tree: React.FC<{p: V; s?: number; c?: string; fruit?: string}> = ({p, s = 1, c = GREEN_D, fruit}) => (<group position={p} scale={[s, s, s]}>
  <C c="#6a4526" p={[0, 0.7, 0]} s={[0.14, 1.4, 0.14]} />
  <S c={c} p={[0, 1.75, 0]} s={[0.75, 0.65, 0.6]} />
  <S c={GREEN} p={[-0.5, 1.4, 0.1]} s={[0.45, 0.4, 0.4]} />
  <S c={c} p={[0.52, 1.45, -0.05]} s={[0.48, 0.42, 0.4]} />
  {fruit && Array.from({length: 8}, (_, i) =>
    <Glow key={i} c={fruit} p={[(R(i + 3) - 0.5) * 1.1, 1.35 + R(i + 9) * 0.6, 0.42]} s={0.06} />)}
</group>);
const LampHang: React.FC<{p: V; f: number; c?: string}> = ({p, f, c = HONEY_D}) => (<group position={p}>
  <C c="#2e3138" p={[0, 0.42, 0]} s={[0.025, 0.85, 0.025]} />
  <Cone c={c} p={[0, 0, 0]} s={[0.36, 0.28, 0.36]} />
  <Glow c="#ffd98a" p={[0, -0.14, 0.03]} s={0.13 + 0.012 * Math.sin(f * 0.2)} />
</group>);
const FgFlowers: React.FC<{cols?: string[]}> = ({cols = ['#e85a7a', YE, '#f2761b']}) => (<group>
  <group position={[-0.92, -0.22, 1.2]}>
    <Flower p={[0, 0, 0]} c={cols[0]} s={1.15} /><Flower p={[0.42, 0, 0.15]} c={cols[1]} s={0.95} />
    <S c={GREEN_D} p={[0.1, 0.18, -0.1]} s={[0.42, 0.3, 0.3]} />
  </group>
  <group position={[0.95, -0.22, 1.2]}>
    <Flower p={[0, 0, 0]} c={cols[2]} s={1.1} /><Flower p={[-0.4, 0, 0.12]} c={cols[0]} s={0.9} />
    <S c={GREEN} p={[-0.05, 0.16, -0.1]} s={[0.4, 0.28, 0.3]} />
  </group>
</group>);
const Sky: React.FC<{kind: 'golden' | 'day' | 'dusk'}> = ({kind}) => (<group>
  <Tex id={'sky-' + kind} p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={kind === 'golden' ? skyGolden : kind === 'dusk' ? skyDusk : skyDay} basic />
  {kind === 'day' && <><Glow c="#ffd98a" p={[2.7, 3.9, -3.3]} s={0.42} /><Glow c="#fff3c8" p={[2.7, 3.9, -3.25]} s={0.3} /></>}
</group>);
const Floor: React.FC<{id: string; draw: (g: G, w: number, h: number) => void}> = ({id, draw}) =>
  <Tex id={id} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={draw} />;
const Hills: React.FC<{c1?: string; c2?: string}> = ({c1 = GREEN_D, c2 = GREEN}) => (<group>
  <S c={c1} p={[-2.9, 0.45, -2.8]} s={[2.0, 1.0, 0.7]} />
  <S c={c2} p={[3.0, 0.4, -2.8]} s={[1.9, 0.9, 0.7]} />
  <S c={c2} p={[0.2, 0.3, -3.0]} s={[2.4, 0.75, 0.6]} />
</group>);
/** apiary dressing: hive row, fence, sign, trees, flowers */
const Apiary: React.FC<{sign: string; f: number; dusk?: boolean}> = ({sign, f, dusk}) => (<group>
  <Sky kind={dusk ? 'dusk' : 'golden'} /><Hills c1={dusk ? '#3a4a3a' : GREEN_D} c2={dusk ? '#4a5a42' : GREEN} />
  <Floor id={dusk ? 'floor-grass-dusk' : 'floor-grass'} draw={grassPaint(dusk ? '#3a6a34' : '#5aa83a', dusk ? '#2a4a26' : '#3a7a2a')} />
  <B c="#c8a878" p={[0, 0.04, -0.25]} s={[6.6, 0.08, 1.35]} />
  <Hive p={[-2.05, 0, -1.35]} s={0.95} /><Hive p={[-1.25, 0, -1.55]} s={0.85} />
  <Hive p={[1.95, 0, -1.55]} s={0.8} /><Hive p={[2.6, 0, -1.35]} s={0.72} />
  {Array.from({length: 11}, (_, i) => <B key={i} c={i % 2 ? CREAM : YE} p={[-2.5 + i * 0.5, 0.4, -1.95]} s={[0.11, 0.8, 0.05]} />)}
  <B c={WOOD} p={[0, 0.6, -1.98]} s={[5.4, 0.07, 0.04]} />
  <group position={[0.45, 0, -1.8]}>
    <C c={WOOD_D} p={[-0.5, 0.82, 0]} s={[0.04, 1.65, 0.04]} /><C c={WOOD_D} p={[0.5, 0.82, 0]} s={[0.04, 1.65, 0.04]} />
    <Sign text={sign} p={[0, 1.72, 0.03]} w={1.3} h={0.38} bg={GREEN_D} />
  </group>
  <Tree p={[-2.6, 0, -1.0]} s={1.1} /><Tree p={[2.75, 0, -0.9]} s={1.0} fruit="#f2761b" />
  <Petals f={f} n={6} />
</group>);
/** market stall row */
const Market: React.FC<{sign: string; f: number; chaotic?: boolean}> = ({sign, f, chaotic}) => (<group>
  <Sky kind="day" /><Birds f={f} />
  <Tex id="wall-pasar" p={[0, 1.6, -2.35]} s={[8.4, 3.2]} draw={wallPaint('#ffe9c8', GREEN, '#c98d54')} />
  <Floor id="floor-tanah" draw={dirtPaint('#c8a878', '#8a6a48')} />
  <Sign text={sign} p={[0.1, 2.3, -2.0]} w={1.45} h={0.44} bg={GREEN_D} />
  {[-1.8, 0.05, 1.9].map((x, i) => <group key={i} position={[x, 0, -1.45]} rotation={[0, 0, chaotic && i === 1 ? 0.05 : 0]}>
    <B c={WOOD} p={[0, 0.52, 0]} s={[1.55, 0.1, 0.85]} />
    {[[-0.68, -0.32], [0.68, -0.32], [-0.68, 0.32], [0.68, 0.32]].map(([lx, lz], k) => <B key={k} c={WOOD_D} p={[lx, 0.26, lz]} s={[0.07, 0.52, 0.07]} />)}
    <C c={WOOD_D} p={[0, 1.2, 0]} s={[0.035, 1.35, 0.035]} />
    <Cone c={[GREEN, YE, '#e85a7a'][i]} p={[0, 1.95, 0]} s={[1.1, 0.44, 1.1]} />
    {i === 1
      ? Array.from({length: 5}, (_, k) => <Jar key={k} p={[-0.55 + k * 0.28, 0.82, 0.12]} s={0.62} label="MADU" />)
      : Array.from({length: 6}, (_, k) => <S key={k} c={['#f2761b', LEAF, '#c22a2a', YE][k % 4]}
          p={[-0.55 + (k % 3) * 0.5, 0.68, -0.18 + Math.floor(k / 3) * 0.36]} s={[0.17, 0.13, 0.17]} />)}
  </group>)}
  <Petals f={f} n={5} />
</group>);
/** village houses row + dirt road */
const Kampung: React.FC<{f: number; bright?: boolean}> = ({f, bright}) => (<group>
  <Sky kind="day" /><Birds f={f} /><Hills />
  <Floor id="floor-kampung" draw={dirtPaint('#c8a878', '#8a6a48')} />
  <B c="#a87f52" p={[0, 0.04, -0.3]} s={[6.8, 0.08, 1.6]} />
  {[[-2.05, '#fdeec8', '#c6530d'], [-0.6, '#e8f4d8', GREEN_D], [0.95, '#ffe9b8', '#c22a2a'], [2.35, '#f7d9a8', HONEY_D]].map(([x, wall, roof], i) =>
    <group key={i} position={[x as number, 0, -2.0]}>
      <B c={wall as string} p={[0, 0.85, 0]} s={[1.3, 1.7, 0.5]} />
      <B c={roof as string} p={[0, 1.85, 0]} s={[1.55, 0.18, 0.85]} r={[0, 0, i % 2 ? 0.09 : -0.09]} />
      <B c={WOOD_D} p={[-0.3, 0.6, 0.28]} s={[0.45, 1.2, 0.05]} />
      <B c="#bff0fa" p={[0.34, 1.15, 0.28]} s={[0.45, 0.55, 0.05]} />
    </group>)}
  <Tree p={[-2.7, 0, -1.05]} s={1.05} fruit="#f2761b" /><Tree p={[2.8, 0, -1.0]} s={0.95} />
  {bright && <group>
    {Array.from({length: 11}, (_, i) => <Cone key={i} c={[YE, '#e85a7a', GREEN, '#f2761b'][i % 4]}
      p={[-2.2 + i * 0.44, 3.0 - Math.sin(i / 10 * Math.PI) * 0.3, -1.45]} s={[0.16, 0.3, 0.03]} r={[Math.PI, 0, Math.sin(f * 0.08 + i) * 0.12]} />)}
  </group>}
  <Petals f={f} n={6} />
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t, lf} = shotAt(f);
  const bob = Math.abs(Math.sin(lf * 0.34)) * 0.06;
  const ease = 1 - (1 - t) * (1 - t);
  const liftU = (lf % 54) / 54;
  const lift = Math.max(0, Math.min(1, (liftU - 0.22) / 0.32)) * (1 - Math.max(0, Math.min(1, (liftU - 0.82) / 0.16)));
  switch (name) {
    case 'larikejar': {
      const cx = -1.35 + ease * 1.6;
      return <group>
        <Apiary sign="PETERNAKAN|LEBAH" f={f} />
        <Veil p={[cx, bob, -0.25]} />
        <Swarm c={[cx - 0.58, 1.42, -0.38]} f={f} n={18} rad={0.52} />
        <FgFlowers />
      </group>; }
    case 'laritawa': {
      const cx = -1.15 + ease * 1.5;
      return <group>
        <Kampung f={f} />
        <Veil p={[cx, bob, -0.2]} />
        <Bee p={[cx + 0.36, 1.42 + Math.sin(f * 0.2) * 0.05, 0.12]} f={f} s={1.2} ph={2} />
        <Swarm c={[cx - 0.55, 1.5, -0.42]} f={f} n={12} rad={0.44} />
        <FgFlowers />
      </group>; }
    case 'sarangmarah':
      return <group>
        <Apiary sign="SARANGKU" f={f} />
        <Hive p={[0.5, 0, -0.55]} s={0.95} lidY={0.35 + lift * 0.6} />
        <Veil p={[-0.55, 0, -0.25]} />
        <Swarm c={[0.15, 1.85, -0.45]} f={f} n={18} rad={0.66} />
        <FgFlowers />
      </group>;
    case 'pasarlaris':
      return <group>
        <Market sign="MADU LARIS" f={f} />
        <Veil p={[-0.55, 0, -0.25]} />
        <Jar p={[-1.04, 1.22 + Math.sin(f * 0.1) * 0.04, 0.12]} s={0.95} label="MADU" />
        <Bee p={[0.1, 2.15, -0.3]} f={f} s={1.1} ph={1} /><Bee p={[-1.25, 2.3, -0.4]} f={f} s={0.95} ph={4} />
        <FgFlowers cols={[YE, '#e85a7a', GREEN]} />
      </group>;
    case 'angkatsarang':
      return <group>
        <Apiary sign="PETERNAKAN|LEBAH" f={f} />
        <Hive p={[0.02, 0.02 + lift * 1.02, -0.3]} s={0.8} r={[0, 0, (1 - lift) * 0.05]} />
        <Veil p={[-0.3, 0, -0.25]} />
        <Swarm c={[0.45, 2.05, -0.5]} f={f} n={14} rad={0.55} />
        <FgFlowers />
      </group>;
    case 'larikebun': {
      const cx = -1.3 + ease * 1.6;
      return <group>
        <Sky kind="day" /><Birds f={f} /><Hills />
        <Floor id="floor-grass" draw={grassPaint('#5aa83a', '#3a7a2a')} />
        <B c="#c8a878" p={[0, 0.04, -0.25]} s={[6.8, 0.08, 1.3]} />
        <FlowerField cols={['#e85a7a', '#c22a2a', YE, '#f2761b']} seed={7} />
        <group position={[0.7, 0, -1.7]}>
          <C c={WOOD_D} p={[0, 0.85, 0]} s={[0.04, 1.7, 0.04]} />
          <Sign text="KEBUN BUNGA" p={[0, 1.72, 0.03]} w={1.35} h={0.42} bg={GREEN_D} />
        </group>
        <Tree p={[-2.6, 0, -1.2]} s={1.05} /><Tree p={[2.7, 0, -1.15]} s={0.95} fruit="#e85a7a" />
        <Hive p={[cx + 0.16, 1.52 + bob, -0.28]} s={0.66} />
        <Veil p={[cx, bob, -0.25]} />
        <Swarm c={[cx - 0.62, 1.68, -0.42]} f={f} n={16} rad={0.5} />
        <Petals f={f} n={9} />
        <FgFlowers />
      </group>; }
    case 'sungai': {
      const cx = -1.3 + ease * 1.65;
      return <group>
        <Sky kind="day" /><Birds f={f} /><Hills />
        <Floor id="floor-river" draw={riverPaint} />
        <B c="#5aa83a" p={[0, 0.06, -1.85]} s={[7.2, 0.12, 1.5]} />
        <FlowerField cols={['#e85a7a', YE, '#ffffff']} seed={21} rows={2} />
        <group position={[-0.85, 0, -1.55]}>
          <C c={WOOD_D} p={[0, 0.8, 0]} s={[0.04, 1.6, 0.04]} />
          <Sign text="SUNGAI" p={[0, 1.58, 0.03]} w={0.95} h={0.4} bg="#1a6a9a" />
        </group>
        {[[-1.9, -0.9], [1.75, -1.0], [2.35, -0.45], [-2.45, -0.4]].map(([x, z], i) =>
          <S key={i} c="#8a8f9a" p={[x, 0.14, z]} s={[0.42, 0.26, 0.34]} />)}
        {Array.from({length: 9}, (_, i) => <C key={'r' + i} c={GREEN_D}
          p={[-2.4 + i * 0.6 + (R(i) - 0.5) * 0.2, 0.42, -1.28]} s={[0.03, 0.85, 0.03]} r={[0, 0, Math.sin(f * 0.06 + i) * 0.07]} />)}
        {/* splash around the hero's feet */}
        {Array.from({length: 12}, (_, i) => { const u = ((f * 0.03 + i / 12) % 1);
          return <Glow key={'s' + i} c="#ffffff" p={[cx + (R(i + 5) - 0.5) * 0.85, 0.12 + u * 0.55, 0.08 + (R(i + 9) - 0.5) * 0.3]} s={0.05 + u * 0.05} />; })}
        <Hive p={[cx + 0.16, 1.52 + bob, -0.28]} s={0.66} />
        <Veil p={[cx, bob, -0.25]} />
        <Swarm c={[cx - 0.7, 1.8, -0.5]} f={f} n={14} rad={0.46} />
        <FgFlowers cols={['#ffffff', YE, '#e85a7a']} />
      </group>; }
    case 'atap': {
      const cx = -1.25 + ease * 1.7;
      return <group>
        <Sky kind="day" /><Birds f={f} /><Hills />
        <Floor id="floor-kampung" draw={dirtPaint('#c8a878', '#8a6a48')} />
        {/* neighbour houses behind */}
        {[[-2.35, '#fdeec8', GREEN_D], [2.45, '#ffe9b8', '#c22a2a']].map(([x, wall, roof], i) =>
          <group key={i} position={[x as number, 0, -2.15]}>
            <B c={wall as string} p={[0, 0.8, 0]} s={[1.35, 1.6, 0.5]} />
            <B c={roof as string} p={[0, 1.72, 0]} s={[1.6, 0.18, 0.85]} r={[0, 0, i ? 0.09 : -0.09]} />
            <B c="#bff0fa" p={[0.3, 1.05, 0.28]} s={[0.45, 0.55, 0.05]} />
          </group>)}
        {/* hero house: walls + two roof slabs meeting at the ridge he runs on */}
        <group position={[-0.15, 0, -0.85]}>
          <B c="#fdeec8" p={[0, 0.55, 0]} s={[3.3, 1.1, 1.15]} />
          <B c={WOOD_D} p={[-0.95, 0.5, 0.6]} s={[0.6, 1.0, 0.06]} />
          <B c="#bff0fa" p={[0.55, 0.68, 0.6]} s={[0.75, 0.6, 0.05]} />
          <B c={WOOD_D} p={[0.55, 0.68, 0.64]} s={[0.06, 0.6, 0.03]} />
          <B c="#c6530d" p={[0, 1.38, 0.42]} s={[3.7, 0.13, 1.15]} r={[0.62, 0, 0]} />
          <B c="#a8430a" p={[0, 1.38, -0.42]} s={[3.7, 0.13, 1.15]} r={[-0.62, 0, 0]} />
          <B c="#8a3408" p={[0, 1.66, 0.3]} s={[3.7, 0.1, 0.22]} />
          {Array.from({length: 7}, (_, i) => <B key={i} c="#e87a3a" p={[-1.55 + i * 0.52, 1.3, 0.52]} s={[0.44, 0.05, 0.8]} r={[0.62, 0, 0]} />)}
        </group>
        {/* ladder up the left side */}
        <group position={[-1.85, 0, -0.25]} rotation={[0, 0, 0.22]}>
          <B c={WOOD} p={[-0.16, 0.85, 0]} s={[0.06, 1.75, 0.06]} /><B c={WOOD} p={[0.16, 0.85, 0]} s={[0.06, 1.75, 0.06]} />
          {[0.25, 0.6, 0.95, 1.3, 1.62].map((y, i) => <B key={i} c={WOOD_D} p={[0, y, 0]} s={[0.38, 0.05, 0.05]} />)}
        </group>
        <Tree p={[2.6, 0, -0.95]} s={1.0} fruit="#f2761b" />
        <Veil p={[cx, 1.58 + bob, -0.55]} />
        <Swarm c={[cx - 0.68, 1.3, -0.35]} f={f} n={15} rad={0.48} />
        <Petals f={f} n={6} />
        <FgFlowers />
      </group>; }
    case 'pasarasap': {
      const sw = Math.sin(lf * 0.17);
      return <group>
        <Market sign="PENGASAP" f={f} />
        <Veil p={[-0.45, 0, -0.25]} />
        <Smoker p={[0.34 + sw * 0.22, 0.56 + Math.abs(sw) * 0.18, 0.02]} r={[0, 0, -0.4 + sw * 0.55]} s={0.72} />
        <Steam p={[0.5 + sw * 0.25, 0.95 + Math.abs(sw) * 0.18, 0.1]} f={f} big={1.4} />
        <Steam p={[0.85, 1.35, -0.25]} f={f + 17} big={1.2} />
        <Swarm c={[1.35, 2.35, -0.6]} f={f} n={12} rad={0.6} />
        <FgFlowers cols={[YE, GREEN, '#e85a7a']} />
      </group>; }
    case 'pasarteriak': {
      const cx = -1.3 + ease * 1.6;
      const hx = -1.7 + ease * 1.35;
      return <group>
        <Market sign="PASAR DESA" f={f} chaotic />
        {/* fleeing mother's basket, vegetables bouncing */}
        <group position={[cx + 0.42, 0.62 + bob, 0.05]}>
          <C c="#c98d54" p={[0, 0, 0]} s={[0.24, 0.3, 0.24]} />
          <S c={LEAF} p={[-0.1, 0.2, 0]} s={[0.14, 0.1, 0.14]} /><S c="#f2761b" p={[0.1, 0.22, 0.05]} s={[0.11, 0.1, 0.11]} />
          <S c="#c22a2a" p={[0, 0.28, -0.05]} s={[0.1, 0.09, 0.1]} />
        </group>
        <Veil p={[hx, bob, -0.85]} />
        <Swarm c={[hx - 0.75, 1.8, -0.95]} f={f} n={13} rad={0.52} />
        <Bee p={[0.25, 2.2, -0.3]} f={f} s={1.05} ph={3} />
        <FgFlowers />
      </group>; }
    case 'tetangga': {
      return <group>
        <Sky kind="day" /><Birds f={f} /><Hills />
        <Floor id="floor-grass" draw={grassPaint('#5aa83a', '#3a7a2a')} />
        <B c="#c8a878" p={[0, 0.04, -0.3]} s={[6.6, 0.08, 1.45]} />
        <group position={[1.55, 0, -1.95]}>
          <B c="#e8f4d8" p={[0, 0.9, 0]} s={[1.9, 1.8, 0.5]} />
          <B c={GREEN_D} p={[0, 1.92, 0]} s={[2.2, 0.18, 0.85]} r={[0, 0, -0.08]} />
          <B c={WOOD_D} p={[-0.45, 0.65, 0.28]} s={[0.55, 1.3, 0.05]} />
          <B c="#bff0fa" p={[0.48, 1.2, 0.28]} s={[0.6, 0.65, 0.05]} />
        </group>
        <group position={[-1.5, 0, -1.6]}>
          <C c={WOOD_D} p={[0, 0.8, 0]} s={[0.04, 1.6, 0.04]} />
          <Sign text="TETANGGA" p={[0, 1.6, 0.03]} w={1.15} h={0.42} bg={GREEN_D} />
        </group>
        {Array.from({length: 11}, (_, i) => <B key={i} c={i % 2 ? CREAM : YE} p={[-2.5 + i * 0.5, 0.4, -1.35]} s={[0.11, 0.8, 0.05]} />)}
        <B c={WOOD} p={[0, 0.6, -1.38]} s={[5.4, 0.07, 0.04]} />
        <Tree p={[-2.45, 0, -0.95]} s={1.2} fruit="#f2b63a" />
        <Flower p={[-1.35, 0, 0.35]} c="#e85a7a" s={1.25} /><Flower p={[1.45, 0, 0.3]} c={YE} s={1.15} />
        <Veil p={[0.65, 0, -0.25]} />
        <Swarm c={[0.65, 1.95, -0.35]} f={f} n={5} rad={0.34} s={0.9} />
        <Petals f={f} n={6} />
        <FgFlowers />
      </group>; }
    case 'polkabur': {
      const cx = t < 0.45 ? -0.42 : -0.42 + (1 - Math.pow(1 - (t - 0.45) / 0.55, 2)) * 1.72;
      return <group>
        <Sky kind="day" /><Birds f={f} /><Hills />
        <Floor id="floor-kampung" draw={dirtPaint('#c8a878', '#8a6a48')} />
        <B c="#a87f52" p={[0, 0.04, -0.3]} s={[6.8, 0.08, 1.6]} />
        <group position={[-1.05, 0, -1.95]}>
          <B c="#dfe8f4" p={[0, 0.95, 0]} s={[1.75, 1.9, 0.5]} />
          <B c="#2e4a7a" p={[0, 2.0, 0]} s={[2.0, 0.18, 0.85]} />
          <B c="#2e4a7a" p={[-0.42, 0.65, 0.28]} s={[0.55, 1.3, 0.05]} />
          <B c="#bff0fa" p={[0.45, 1.25, 0.28]} s={[0.6, 0.65, 0.05]} />
          <Sign text="POS DESA" p={[0, 1.62, 0.3]} w={1.25} h={0.42} bg="#2e4a7a" />
        </group>
        <Tree p={[2.55, 0, -1.05]} s={1.05} />
        <Cone c="#f2761b" p={[1.65, 0.3, -0.75]} s={[0.28, 0.6, 0.28]} />
        <Hive p={[-2.35, 0, -0.85]} s={0.8} />
        <Veil p={[cx, t < 0.45 ? 0 : bob, -0.25]} />
        {t >= 0.4 && <Swarm c={[cx - 0.6, 1.55, -0.42]} f={f} n={13} rad={0.48} />}
        <Petals f={f} n={5} />
        <FgFlowers />
      </group>; }
    case 'peras': {
      return <group>
        <Tex id="wall-dapur" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f7e2b8', HONEY, '#a8703a')} />
        <Floor id="floor-plank-dapur" draw={planks('#a8703a', '#8a5a2e')} />
        <Sign text="DAPUR MADU" p={[-0.15, 2.42, -1.85]} w={1.5} h={0.44} bg={HONEY_D} />
        {/* window with garden view */}
        <group position={[1.75, 1.7, -1.88]}>
          <B c={WOOD_D} p={[0, 0, -0.02]} s={[1.15, 1.25, 0.07]} />
          <B c="#bff0fa" p={[0, 0, 0.02]} s={[1.0, 1.1, 0.03]} />
          <S c={GREEN} p={[-0.25, -0.35, 0.05]} s={[0.4, 0.3, 0.05]} /><S c={LEAF} p={[0.3, -0.42, 0.05]} s={[0.35, 0.26, 0.05]} />
          <Glow c={YE} p={[0.28, 0.32, 0.06]} s={0.13} />
          <B c={WOOD_D} p={[0, 0, 0.06]} s={[0.06, 1.1, 0.03]} />
        </group>
        {/* shelf of jars */}
        <group position={[-1.95, 0, -1.55]}>
          {[0.85, 1.5, 2.15].map((y, i) => <B key={i} c={WOOD} p={[0, y, 0]} s={[1.35, 0.07, 0.5]} />)}
          {Array.from({length: 9}, (_, i) => <Jar key={i} p={[-0.42 + (i % 3) * 0.42, 1.1 + Math.floor(i / 3) * 0.65, 0.05]} s={0.58} label="MADU" />)}
        </group>
        {/* table + bowl + honey frame being squeezed */}
        <group position={[0.12, 0, -0.55]}>
          <B c={WOOD} p={[0, 0.62, 0]} s={[1.7, 0.09, 0.95]} />
          {[[-0.75, -0.38], [0.75, -0.38], [-0.75, 0.38], [0.75, 0.38]].map(([x, z], i) =>
            <B key={i} c={WOOD_D} p={[x, 0.3, z]} s={[0.08, 0.6, 0.08]} />)}
          <C c="#c22a2a" p={[0.05, 0.74, 0.1]} s={[0.34, 0.16, 0.34]} />
          <C c={HONEY} p={[0.05, 0.83, 0.1]} s={[0.3, 0.04, 0.3]} />
          <group position={[-0.05, 1.28, -0.05]} rotation={[0.25, 0, -0.12 + Math.sin(lf * 0.16) * 0.05]}>
            <B c={WOOD_D} p={[0, 0, -0.04]} s={[0.78, 0.92, 0.06]} />
            <Tex id="honeycomb" p={[0, 0, 0.01]} s={[0.68, 0.82]} draw={honeycombTex} basic />
          </group>
          {/* honey drips streaming into the bowl */}
          {Array.from({length: 7}, (_, i) => { const u = ((f * 0.025 + i / 7) % 1);
            return <C key={'d' + i} c={HONEY} p={[-0.12 + (i % 3) * 0.13, 1.0 - u * 0.22, 0.12]} s={[0.022, 0.14, 0.022]} />; })}
          <Jar p={[0.62, 0.9, 0.15]} s={0.8} label="MADU" />
        </group>
        <LampHang p={[-0.9, 3.05, -0.7]} f={f} /><LampHang p={[1.1, 3.05, -0.7]} f={f + 9} c={YE} />
        <Veil p={[-0.6, 0, -0.25]} />
        <Bee p={[1.15, 2.35, -0.5]} f={f} s={1.0} ph={5} />
        <FgFlowers cols={[YE, '#e85a7a', HONEY]} />
      </group>; }
    case 'cicipcatat': {
      return <group>
        <Tex id="wall-dapur2" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f7e2b8', GREEN, '#a8703a')} />
        <Floor id="floor-plank-dapur" draw={planks('#a8703a', '#8a5a2e')} />
        {/* big flavour notebook board (document insert) */}
        <group position={[0.58, 1.08, -0.72]} rotation={[0, -0.06, -0.02]}>
          <B c={WOOD_D} p={[0, 0, -0.04]} s={[1.06, 1.34, 0.06]} />
          <Tex id="notebook" p={[0, 0, 0.01]} s={[0.96, 1.24]} draw={notebookTex} basic />
        </group>
        <group position={[-1.85, 0, -1.5]}>
          {[0.85, 1.5].map((y, i) => <B key={i} c={WOOD} p={[0, y, 0]} s={[1.25, 0.07, 0.5]} />)}
          {Array.from({length: 6}, (_, i) => <Jar key={i} p={[-0.4 + (i % 3) * 0.4, 1.1 + Math.floor(i / 3) * 0.65, 0.05]} s={0.58} label="MADU" />)}
        </group>
        {/* small table: tea glass + honey spoon drip */}
        <group position={[-0.15, 0, 0.15]}>
          <B c={WOOD} p={[0, 0.5, 0]} s={[0.95, 0.08, 0.65]} />
          {[[-0.4, -0.25], [0.4, -0.25], [-0.4, 0.25], [0.4, 0.25]].map(([x, z], i) =>
            <B key={i} c={WOOD_D} p={[x, 0.24, z]} s={[0.07, 0.48, 0.07]} />)}
          <C c={CREAM} p={[0.18, 0.64, 0.05]} s={[0.13, 0.2, 0.13]} />
          <C c="#3a2412" p={[0.18, 0.73, 0.05]} s={[0.11, 0.03, 0.11]} />
          <Steam p={[0.18, 0.8, 0.08]} f={f} big={0.8} />
          <Jar p={[-0.34, 0.72, 0]} s={0.55} label="MADU" />
        </group>
        <LampHang p={[0, 3.05, -0.7]} f={f} />
        <Veil p={[-0.65, 0, -0.25]} />
        <Bee p={[-0.05, 1.95, -0.2]} f={f} s={1.15} ph={2} />
        <FgFlowers cols={[YE, HONEY, '#e85a7a']} />
      </group>; }
    case 'nahpindah': {
      const u = Math.max(0, Math.min(1, (t - 0.5) / 0.4));
      const hx = -0.05 + u * 0.65, hy = 1.08 - u * 1.05;
      return <group>
        <Sky kind="day" /><Birds f={f} /><Hills c1="#4a6a3a" c2="#5a7a42" />
        <Floor id="floor-grass" draw={grassPaint('#5aa83a', '#3a7a2a')} />
        <B c="#c8a878" p={[0, 0.04, -0.25]} s={[6.8, 0.08, 1.3]} />
        <FlowerField cols={['#a85ad8', '#7a3ab8', '#e85ad8', '#c88af0']} seed={33} />
        <group position={[-0.85, 0, -1.7]}>
          <C c={WOOD_D} p={[0, 0.85, 0]} s={[0.04, 1.7, 0.04]} />
          <Sign text="BUNGA BARU!" p={[0, 1.74, 0.03]} w={1.35} h={0.44} bg="#7a3ab8" />
        </group>
        <Tree p={[-2.6, 0, -1.2]} s={1.05} c="#4a6a3a" fruit="#a85ad8" /><Tree p={[2.7, 0, -1.15]} s={0.95} fruit="#e85ad8" />
        <Hive p={[hx, hy, -0.42]} s={0.95} />
        <Veil p={[-0.55, 0, -0.25]} />
        <Swarm c={[hx + 0.15, hy + 1.55, -0.5]} f={f} n={16} rad={0.58} />
        <Petals f={f} n={9} cols={['#a85ad8', '#e85ad8', '#ffffff']} />
        <FgFlowers cols={['#a85ad8', '#e85ad8', YE]} />
      </group>; }
    case 'nahrasa': {
      return <group>
        <Tex id="wall-botol" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f7e2b8', HONEY, '#a8703a')} />
        <Floor id="floor-plank-botol" draw={planks('#a8703a', '#8a5a2e')} />
        <group position={[-1.95, 0, -1.5]}>
          {[0.85, 1.5, 2.15].map((y, i) => <B key={i} c={WOOD} p={[0, y, 0]} s={[1.3, 0.07, 0.5]} />)}
          {Array.from({length: 9}, (_, i) => <Jar key={i} p={[-0.4 + (i % 3) * 0.4, 1.1 + Math.floor(i / 3) * 0.65, 0.05]} s={0.56} label="MADU" />)}
        </group>
        <group position={[1.95, 0, -1.5]}>
          {[0.85, 1.5].map((y, i) => <B key={i} c={WOOD} p={[0, y, 0]} s={[1.3, 0.07, 0.5]} />)}
          {Array.from({length: 6}, (_, i) => <Hive key={i} p={[-0.4 + (i % 3) * 0.4, 0.88 + Math.floor(i / 3) * 0.65, 0.05]} s={0.42} />)}
        </group>
        <B c={WOOD} p={[0, 0.42, -0.7]} s={[2.4, 0.13, 0.95]} />
        <Jar p={[0, 1.02, -0.55]} s={2.15} label="MADU|RASA BEDA" />
        <Bee p={[0.34, 2.02, -0.35]} f={f} s={1.35} ph={1} />
        <Bee p={[-0.62, 1.75, -0.3]} f={f} s={1.05} ph={6} />
        <LampHang p={[0, 3.05, -0.65]} f={f} />
        <FgFlowers cols={[YE, HONEY, '#e85a7a']} />
      </group>; }
    case 'botolrasa': {
      return <group>
        <Tex id="wall-kopi" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#d8ecc8', GREEN_D, '#4a6a34')} />
        <Floor id="floor-plank-kopi" draw={planks('#8a6a42', '#75582f')} />
        {/* coffee branches framing the shelf */}
        {[-2.35, 2.35].map((x, i) => <group key={i} position={[x, 0, -1.35]}>
          <C c="#4a3420" p={[0, 1.1, 0]} s={[0.09, 2.2, 0.09]} />
          <S c={GREEN_D} p={[0, 2.35, 0]} s={[0.62, 0.55, 0.5]} />
          <S c={GREEN} p={[-0.42, 2.0, 0.1]} s={[0.42, 0.38, 0.38]} />
          {Array.from({length: 9}, (_, k) => <Glow key={k} c="#c22a2a"
            p={[(R(k + i * 9) - 0.5) * 0.95, 1.95 + R(k + 4) * 0.65, 0.42]} s={0.055} />)}
        </group>)}
        <B c={WOOD} p={[0, 0.44, -0.68]} s={[3.1, 0.13, 0.95]} />
        <B c={WOOD_D} p={[0, 0.2, -0.68]} s={[2.9, 0.36, 0.8]} />
        <Jar p={[-0.78, 1.0, -0.6]} s={1.52} label="SENIN|MELATI" />
        <Jar p={[0, 1.06, -0.55]} s={1.62} label="SELASA|MANGGA" />
        <Jar p={[0.78, 1.0, -0.6]} s={1.52} label="RABU|KOPI" />
        <Bee p={[-0.92 + ((f * 0.012) % 1) * 1.84, 2.05 + Math.sin(f * 0.15) * 0.09, -0.3]} f={f} s={1.2} ph={3} />
        <LampHang p={[-1.15, 3.05, -0.7]} f={f} /><LampHang p={[1.15, 3.05, -0.7]} f={f + 9} c={YE} />
        <FgFlowers cols={['#ffffff', YE, GREEN]} />
      </group>; }
    case 'lebahpulang': {
      const sx = -0.25 + ease * 0.8, sy = 2.0 - ease * 1.05, sr = 0.66 - ease * 0.4;
      return <group>
        <Apiary sign="PULANG|SENDIRI" f={f} dusk />
        <Hive p={[0.62, 0, -0.55]} s={1.22} />
        <group position={[-1.75, 0, -0.7]}>
          <C c="#2e3138" p={[0, 1.25, 0]} s={[0.045, 2.5, 0.045]} />
          <Glow c="#ffb36b" p={[0, 2.58, 0.05]} s={0.17 + 0.015 * Math.sin(f * 0.2)} />
          <Glow c="#fff3c8" p={[0, 2.58, 0.09]} s={0.1} />
        </group>
        {Array.from({length: 10}, (_, i) => { const u = (f * 0.008 + i / 10) % 1;
          return <Glow key={i} c="#ffe98a" p={[-2 + ((i * 0.47 + f * 0.005) % 4), 0.5 + u * 1.4, -0.4 + (i % 3) * 0.45]} s={0.035} />; })}
        <Veil p={[-0.7, 0, -0.25]} />
        <Swarm c={[sx, sy, -0.5]} f={f} n={17} rad={sr} />
        <FgFlowers cols={[YE, '#a85ad8', '#f2761b']} />
      </group>; }
    case 'tokoantre': {
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <Tex id="wall-toko" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#ffe9a8', GREEN, '#8a6a34')} />
        <Floor id="floor-tanah" draw={dirtPaint('#c8a878', '#8a6a48')} />
        {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? CREAM : GREEN} p={[-1.9 + i * 0.475, 2.78, -1.42]} s={[0.475, 0.05, 0.95]} r={[0.42, 0, 0]} />)}
        <Sign text="TOKO MADU" p={[-0.15, 2.4, -1.84]} w={1.6} h={0.48} bg={GREEN_D} />
        {/* shop window full of jars + price board */}
        <group position={[1.55, 1.3, -1.84]}>
          <B c={WOOD_D} p={[0, 0, -0.03]} s={[1.25, 1.35, 0.08]} />
          <B c="#fff3c8" p={[0, 0, 0.02]} s={[1.1, 1.2, 0.03]} />
          {Array.from({length: 6}, (_, i) => <Jar key={i} p={[-0.36 + (i % 3) * 0.36, -0.28 + Math.floor(i / 3) * 0.58, 0.08]} s={0.55} label="MADU" />)}
        </group>
        <group position={[-1.85, 0, -1.35]} rotation={[0, 0.15, 0]}>
          <B c={WOOD_D} p={[0, 0.72, 0]} s={[0.85, 1.15, 0.06]} />
          <Sign text="MADU|50RB" p={[0, 0.78, 0.05]} w={0.72} h={0.85} bg="#2e3138" fg="#ffe98a" />
        </group>
        <group position={[-1.35, 0, -1.8]}>
          <B c={WOOD_D} p={[0, 0.85, 0]} s={[0.95, 1.7, 0.08]} />
          <Glow c={YE} p={[0.32, 0.85, 0.08]} s={0.05} />
        </group>
        {Array.from({length: 11}, (_, i) => <Cone key={i} c={[YE, '#e85a7a', GREEN, '#f2761b'][i % 4]}
          p={[-2.2 + i * 0.44, 3.12 - Math.sin(i / 10 * Math.PI) * 0.26, -1.5]} s={[0.16, 0.3, 0.03]} r={[Math.PI, 0, Math.sin(f * 0.08 + i) * 0.12]} />)}
        <Veil p={[-0.65, 0, -0.3]} />
        <Jar p={[-0.65, t < 0.65 ? 1.3 : 1.72, 0.05]} s={1.05} label="MADU" />
        <Bee p={[0.15, 2.2, -0.35]} f={f} s={1.05} ph={4} />
        <Petals f={f} n={6} />
        <FgFlowers />
      </group>; }
    case 'akhirlari': {
      const cx = -1.35 + ease * 1.5;
      return <group>
        <Kampung f={f} bright />
        <group position={[0.35, 0, -1.55]}>
          <C c={WOOD_D} p={[-0.6, 1.0, 0]} s={[0.04, 2.0, 0.04]} /><C c={WOOD_D} p={[0.6, 1.0, 0]} s={[0.04, 2.0, 0.04]} />
          <Sign text="OLAHRAGA|MANIS" p={[0, 2.05, 0.03]} w={1.5} h={0.62} bg={HONEY_D} />
        </group>
        <Hive p={[-2.15, 0, -0.8]} s={0.85} />
        <Veil p={[cx, bob, -0.25]} />
        <Swarm c={[cx - 0.6, 1.52, -0.4]} f={f} n={17} rad={0.52} />
        <FgFlowers />
      </group>; }
    default:
      return <group><Sky kind="day" /><Floor id="floor-grass" draw={grassPaint('#5aa83a', '#3a7a2a')} /></group>;
  }
};
export const SetAfter: React.FC<P> = () => null;
