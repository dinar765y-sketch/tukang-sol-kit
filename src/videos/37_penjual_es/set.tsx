// Set: one shared stage redressed per shot into 9 physically different places.
// Dominant palette ICE CYAN + STRAWBERRY MAGENTA + SNOW WHITE + PURPLE; bright morning,
// scorching midday, red neighbour shop, blue-purple night, pale dawn. DENSE layered sets
// (shelves/props/posters fill the frame, empty band <10%), hero sign centre zone with
// >=8% margin when first shown (max 2 readable signs/shot). MOTION-25: moving background
// in EVERY shot (pennant flags, passing motorbike/bicycle, falling leaves, drifting
// clouds, freezer cold vapour, wall fan, swinging bell/board, running cat).
// Kit primitives + canvas only. DOF engine OFF (sharp everywhere).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '37_penjual_es/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
const CY = '#19b8d8', CY_D = '#0e7ea8', ICE = '#bff0fa', MAG = '#e83a7a', MAG_D = '#b81e56',
  PUR = '#7a3aa8', YE = '#ffc61a', WH = '#fdfbf4', WOOD = '#8a5a2e', WOOD_D = '#5a3616',
  GREEN = '#2f9a3a', GREEN_D = '#1e6a2e', RED = '#c22a2a';
const ES_COLS = [MAG, CY, YE, '#7ec83a', '#f2761b', PUR, '#e85a7a', '#2ab8d8'];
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

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = MAG_D, fg = '#ffffff', r}) => {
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
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1288d8'); gr.addColorStop(0.6, '#8fd4f0'); gr.addColorStop(1, '#e8f8ff');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
};
const skyHot = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0e76c8'); gr.addColorStop(0.55, '#a8e0f8'); gr.addColorStop(1, '#fff3c8');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
};
const skyNight = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#141a4a'); gr.addColorStop(0.6, '#3a2a6e'); gr.addColorStop(1, '#6a3a7a');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff3c8'; g.beginPath(); g.arc(w * 0.8, h * 0.24, h * 0.09, 0, 7); g.fill();
  g.fillStyle = '#3a2a6e'; g.beginPath(); g.arc(w * 0.83, h * 0.21, h * 0.08, 0, 7); g.fill();
  g.fillStyle = '#ffffff';
  for (let i = 0; i < 70; i++) g.fillRect(R(i + 11) * w, R(i + 31) * h * 0.6, 3, 3);
};
const skyDawn = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#4a6ac8'); gr.addColorStop(0.55, '#f2a65a'); gr.addColorStop(1, '#ffd98a');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff3c8'; g.beginPath(); g.arc(w * 0.22, h * 0.8, h * 0.1, 0, 7); g.fill();
};
const wallPaint = (base: string, stripe: string, low: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 86) { g.fillStyle = stripe; g.globalAlpha = 0.25; g.fillRect(x, 0, 34, h * 0.74); g.globalAlpha = 1; }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(60,40,20,${0.04 + R(i) * 0.08})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h * 0.7, 24 + R(i + 9) * 80, 10 + R(i + 3) * 30, 0, 0, 7); g.fill(); }
  g.fillStyle = low; g.fillRect(0, h * 0.74, w, h * 0.26);
};
const asphaltPaint = (base: string, speck: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 420; i++) { g.fillStyle = speck; g.globalAlpha = 0.12 + R(i) * 0.28;
    g.beginPath(); g.ellipse(R(i + 3) * w, R(i + 7) * h, 7 + R(i) * 36, 4 + R(i + 2) * 14, R(i) * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1;
  g.fillStyle = 'rgba(255,255,255,.8)';
  for (let x = 30; x < w; x += 150) g.fillRect(x, h * 0.52, 84, 13);
};
const tilesPaint = (c1: string, c2: string) => (g: G, w: number, h: number) => {
  const n = 8, tw = w / n, th = h / 6;
  for (let y = 0; y < 6; y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? c1 : c2; g.fillRect(x * tw, y * th, tw, th); }
  g.strokeStyle = 'rgba(40,60,80,.4)'; g.lineWidth = 4;
  for (let x = 0; x <= n; x++) { g.beginPath(); g.moveTo(x * tw, 0); g.lineTo(x * tw, h); g.stroke(); }
  for (let y = 0; y <= 6; y++) { g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
};
const posterTex = (title: string, col: string) => (g: G, w: number, h: number) => {
  g.fillStyle = WH; g.fillRect(0, 0, w, h);
  g.fillStyle = col; g.fillRect(0, 0, w, h * 0.3);
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.font = `bold ${h * 0.17}px Georgia,serif`;
  g.fillText(title, w / 2, h * 0.21, w * 0.9);
  for (let i = 0; i < 5; i++) { g.fillStyle = ES_COLS[i % ES_COLS.length];
    const x = w * (0.16 + i * 0.17);
    g.beginPath(); g.roundRect(x - w * 0.05, h * 0.42, w * 0.1, h * 0.34, 18); g.fill();
    g.fillStyle = '#e8c898'; g.fillRect(x - 5, h * 0.76, 10, h * 0.16); }
};
// ---------- moving background elements (motion in every shot) ----------
const Clouds: React.FC<{f: number; dark?: boolean}> = ({f, dark}) => (<group>
  {[0, 1, 2].map((i) => { const x = -3.4 + ((f * 0.008 + i * 2.6) % 7.2);
    return <group key={i} position={[x, 3.55 + i * 0.32, -3.15]}>
      <S c={dark ? '#2a3060' : '#ffffff'} p={[0, 0, 0]} s={[0.62, 0.2, 0.18]} />
      <S c={dark ? '#343a70' : '#ffffff'} p={[0.42, 0.09, 0]} s={[0.44, 0.17, 0.16]} />
      <S c={dark ? '#2a3060' : '#f0f8ff'} p={[-0.42, 0.05, 0]} s={[0.4, 0.15, 0.15]} />
    </group>; })}
</group>);
const Birds: React.FC<{f: number}> = ({f}) => (<group>
  {[-1.8, -0.4, 1.2].map((x, i) => <group key={i} position={[x + Math.sin(f * 0.03 + i * 2) * 0.3 + (f * 0.004 % 1.2), 3.3 + i * 0.24, -2.7]}>
    <B c="#24304a" p={[-0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, 0.45 + Math.sin(f * 0.4 + i) * 0.25]} />
    <B c="#24304a" p={[0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, -0.45 - Math.sin(f * 0.4 + i) * 0.25]} />
  </group>)}
</group>);
/** pennant flag string, every flag fluttering */
const Umbul: React.FC<{f: number; y?: number; z?: number; n?: number}> = ({f, y = 2.95, z = -1.5, n = 13}) => (<group>
  {Array.from({length: n}, (_, i) => {
    const x = -2.7 + i * (5.4 / (n - 1));
    const sag = Math.sin(i / (n - 1) * Math.PI) * 0.34;
    return <Cone key={i} c={ES_COLS[i % ES_COLS.length]}
      p={[x, y - sag, z]} s={[0.17, 0.34, 0.03]}
      r={[Math.PI + Math.sin(f * 0.16 + i * 1.3) * 0.28, Math.sin(f * 0.11 + i) * 0.3, Math.sin(f * 0.14 + i * 0.9) * 0.22]} />;
  })}
</group>);
/** falling leaves / paper scraps */
const Daun: React.FC<{f: number; n?: number; cols?: string[]}> = ({f, n = 9, cols = [GREEN, YE, MAG, '#ffffff']}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.007 + i / n) % 1;
    return <S key={i} c={cols[i % cols.length]}
      p={[-2.2 + ((i * 0.57 + f * 0.01) % 4.6), 2.9 - u * 2.7, -0.6 + (i % 3) * 0.55]}
      s={[0.06, 0.032, 0.02]} r={[f * 0.06 + i, 0, f * 0.09 + i * 2]} />; })}
</group>);
/** cold vapour puffs rising + expanding */
const Uap: React.FC<{p: V; f: number; big?: number; n?: number}> = ({p, f, big = 1, n = 7}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => { const u = ((f * 0.016 + i / n) % 1);
    return <Glow key={i} c="#eaf8ff" p={[Math.sin(f * 0.08 + i * 2.1) * 0.16 * big, u * 0.85 * big, 0.05 + u * 0.12]} s={(0.05 + u * 0.13) * big} />; })}
</group>);
/** passing motorbike in the background, wheels spinning */
const MotorLewat: React.FC<{f: number; z?: number; speed?: number; col?: string; y?: number}> = ({f, z = -1.7, speed = 0.045, col = RED, y = 0}) => {
  const x = -3.6 + ((f * speed) % 7.6);
  const spin = f * 0.55;
  return <group position={[x, y, z]}>
    {[-0.34, 0.34].map((wx, i) => <group key={i} position={[wx, 0.24, 0]} rotation={[0, 0, -spin]}>
      <Tor c="#22242c" p={[0, 0, 0]} s={0.24} />
      <B c="#9aa2ae" p={[0, 0, 0]} s={[0.44, 0.045, 0.045]} /><B c="#9aa2ae" p={[0, 0, 0]} s={[0.045, 0.44, 0.045]} />
    </group>)}
    <B c={col} p={[0.02, 0.48, 0]} s={[0.72, 0.2, 0.2]} r={[0, 0, 0.08]} />
    <B c="#22242c" p={[-0.16, 0.62, 0]} s={[0.42, 0.09, 0.22]} />
    <B c={col} p={[0.42, 0.62, 0]} s={[0.12, 0.42, 0.16]} r={[0, 0, -0.35]} />
    <Glow c="#ffe98a" p={[0.52, 0.72, 0.06]} s={0.07} />
    {/* rider */}
    <S c="#f0d2b6" p={[-0.05, 1.18, 0]} s={[0.17, 0.17, 0.17]} />
    <B c={CY_D} p={[-0.05, 1.33, 0]} s={[0.36, 0.1, 0.3]} />
    <B c={PUR} p={[-0.08, 0.88, 0]} s={[0.3, 0.44, 0.26]} r={[0, 0, -0.18]} />
    <B c="#384a6b" p={[0.1, 0.55, 0.1]} s={[0.42, 0.13, 0.13]} r={[0, 0, -0.3]} />
  </group>;
};
/** wall fan with spinning blades */
const Kipas: React.FC<{p: V; f: number}> = ({p, f}) => (<group position={p}>
  <Tor c="#5a6472" p={[0, 0, 0]} s={0.34} />
  <group rotation={[0, 0, f * 0.6]}>
    {[0, 1, 2].map((i) => { const a = i / 3 * Math.PI * 2;
      return <S key={i} c={ICE} p={[Math.cos(a) * 0.17, Math.sin(a) * 0.17, 0.02]} s={[0.2, 0.1, 0.03]} r={[0, 0, a]} />; })}
  </group>
  <Glow c={YE} p={[0, 0, 0.05]} s={0.06} />
</group>);
/** wall clock, hands rotating */
const Jam: React.FC<{p: V; f: number; s?: number; hour?: number}> = ({p, f, s = 1, hour = 9}) => (<group position={p} scale={[s, s, s]}>
  <C c={WH} p={[0, 0, 0]} s={[0.3, 0.07, 0.3]} r={[Math.PI / 2, 0, 0]} />
  <Tor c={MAG_D} p={[0, 0, 0.04]} s={0.3} />
  {Array.from({length: 12}, (_, i) => { const a = i / 12 * Math.PI * 2;
    return <B key={i} c="#24304a" p={[Math.sin(a) * 0.24, Math.cos(a) * 0.24, 0.05]} s={[0.03, 0.07, 0.02]} r={[0, 0, -a]} />; })}
  <group rotation={[0, 0, -hour / 12 * Math.PI * 2 + Math.sin(f * 0.05) * 0.04]}>
    <B c="#24304a" p={[0, 0.1, 0.06]} s={[0.05, 0.2, 0.02]} />
  </group>
  <group rotation={[0, 0, -f * 0.02]}>
    <B c={RED} p={[0, 0.13, 0.07]} s={[0.03, 0.27, 0.02]} />
  </group>
  <Glow c={MAG} p={[0, 0, 0.08]} s={0.04} />
</group>);
/** one ice lolly: coloured rounded block + stick */
const EsLilin: React.FC<{p: V; c: string; s?: number; r?: V}> = ({p, c, s = 1, r}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <B c={c} p={[0, 0.14, 0]} s={[0.17, 0.34, 0.1]} />
  <S c={c} p={[0, 0.31, 0]} s={[0.085, 0.07, 0.05]} />
  <Glow c="#ffffff" p={[-0.045, 0.2, 0.055]} s={0.028} />
  <B c="#e8c898" p={[0, -0.09, 0]} s={[0.045, 0.14, 0.03]} />
</group>);
/** dense shelf of bottles/boxes for shop interiors */
const RakPadat: React.FC<{p: V; rows?: number; seed?: number}> = ({p, rows = 3, seed = 0}) => (<group position={p}>
  {Array.from({length: rows}, (_, row) => <group key={row}>
    <B c={WOOD} p={[0, 0.55 + row * 0.62, 0]} s={[1.5, 0.07, 0.46]} />
    {Array.from({length: 6}, (_, i) => {
      const x = -0.62 + i * 0.25, y = 0.55 + row * 0.62;
      return (i + row) % 3 === 2
        ? <B key={i} c={ES_COLS[(i + row + seed) % 8]} p={[x, y + 0.2, 0.02]} s={[0.2, 0.34, 0.3]} />
        : <group key={i}><C c={ES_COLS[(i * 2 + row + seed) % 8]} p={[x, y + 0.19, 0.02]} s={[0.085, 0.32, 0.085]} />
            <C c={YE} p={[x, y + 0.39, 0.02]} s={[0.05, 0.08, 0.05]} /></group>;
    })}
  </group>)}
  <B c={WOOD_D} p={[-0.78, 0.9, 0]} s={[0.07, 1.9, 0.46]} /><B c={WOOD_D} p={[0.78, 0.9, 0]} s={[0.07, 1.9, 0.46]} />
</group>);
const Tree: React.FC<{p: V; s?: number; c?: string; fruit?: string}> = ({p, s = 1, c = GREEN_D, fruit}) => (<group position={p} scale={[s, s, s]}>
  <C c="#6a4526" p={[0, 0.7, 0]} s={[0.14, 1.4, 0.14]} />
  <S c={c} p={[0, 1.75, 0]} s={[0.75, 0.65, 0.6]} />
  <S c={GREEN} p={[-0.5, 1.4, 0.1]} s={[0.45, 0.4, 0.4]} />
  <S c={c} p={[0.52, 1.45, -0.05]} s={[0.48, 0.42, 0.4]} />
  {fruit && Array.from({length: 8}, (_, i) =>
    <Glow key={i} c={fruit} p={[(R(i + 3) - 0.5) * 1.1, 1.35 + R(i + 9) * 0.6, 0.42]} s={0.06} />)}
</group>);
const LampHang: React.FC<{p: V; f: number; c?: string}> = ({p, f, c = CY_D}) => (<group position={p} rotation={[0, 0, Math.sin(f * 0.07) * 0.09]}>
  <C c="#2e3138" p={[0, 0.42, 0]} s={[0.025, 0.85, 0.025]} />
  <Cone c={c} p={[0, 0, 0]} s={[0.36, 0.28, 0.36]} />
  <Glow c="#ffd98a" p={[0, -0.14, 0.03]} s={0.13 + 0.015 * Math.sin(f * 0.25)} />
</group>);
/** foreground ice lollies + leaves filling the bottom corners (no empty band) */
const FgEs: React.FC<{f: number}> = ({f}) => (<group>
  <group position={[-0.88, -0.18, 1.02]} rotation={[0, 0, 0.35 + Math.sin(f * 0.1) * 0.05]}>
    <EsLilin p={[0, 0, 0]} c={MAG} s={1.5} /><EsLilin p={[0.34, -0.06, 0.1]} c={CY} s={1.25} r={[0, 0, -0.3]} />
  </group>
  <group position={[0.9, -0.18, 1.02]} rotation={[0, 0, -0.35 + Math.cos(f * 0.09) * 0.05]}>
    <EsLilin p={[0, 0, 0]} c={YE} s={1.45} /><EsLilin p={[-0.34, -0.06, 0.1]} c={'#7ec83a'} s={1.2} r={[0, 0, 0.3]} />
  </group>
</group>);
const Sky: React.FC<{kind: 'day' | 'hot' | 'night' | 'dawn'; f: number}> = ({kind, f}) => (<group>
  <Tex id={'sky-' + kind} p={[0, 3.4, -3.45]} s={[11, 4.6]}
    draw={kind === 'night' ? skyNight : kind === 'dawn' ? skyDawn : kind === 'hot' ? skyHot : skyDay} basic />
  {kind !== 'night' && <><Glow c="#ffd98a" p={[2.7, 3.95, -3.3]} s={0.44 + 0.03 * Math.sin(f * 0.1)} /><Glow c="#fff3c8" p={[2.7, 3.95, -3.25]} s={0.31} /></>}
  <Clouds f={f} dark={kind === 'night'} />
</group>);
const Floor: React.FC<{id: string; draw: (g: G, w: number, h: number) => void}> = ({id, draw}) =>
  <Tex id={id} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={draw} />;
/** HERO PROP: little ice cart — striped canopy, spinning wheels, swinging bell,
 *  rainbow ice-lolly row, ES KELILING sign. lf = shot-local frame (wheel/bell sync). */
const Gerobak: React.FC<{p: V; lf: number; f: number; s?: number; habis?: boolean; kotak?: number}> =
  ({p, lf, f, s = 1, habis, kotak = 0}) => {
  const spin = lf * 0.34, bob = Math.abs(Math.sin(lf * 0.34)) * 0.035;
  return <group position={[p[0], p[1] + bob, p[2]]} scale={[s, s, s]} rotation={[0, 0, Math.sin(lf * 0.34) * 0.02]}>
    {/* body + ice box */}
    <B c={CY} p={[0, 0.72, 0]} s={[1.05, 0.62, 0.72]} />
    <B c={WH} p={[0, 0.98, 0]} s={[1.12, 0.12, 0.78]} />
    <B c={MAG} p={[0, 0.5, 0.37]} s={[1.05, 0.16, 0.03]} />
    <Sign text="ES|KELILING" p={[0, 0.76, 0.39]} w={0.78} h={0.4} bg={MAG_D} />
    {/* push handles toward hero (left) */}
    <B c={WOOD_D} p={[-0.72, 0.86, 0.24]} s={[0.42, 0.05, 0.05]} r={[0, 0, 0.18]} />
    <B c={WOOD_D} p={[-0.72, 0.86, -0.24]} s={[0.42, 0.05, 0.05]} r={[0, 0, 0.18]} />
    {/* wheels */}
    {[[0.34, 0.4], [-0.36, 0.4]].map(([wx, wz], i) => <group key={i} position={[wx, 0.3, wz]} rotation={[0, 0, -spin]}>
      <Tor c="#22242c" p={[0, 0, 0]} s={0.3} />
      <B c="#c8ced8" p={[0, 0, 0]} s={[0.56, 0.05, 0.05]} /><B c="#c8ced8" p={[0, 0, 0]} s={[0.05, 0.56, 0.05]} />
      <Glow c={YE} p={[0, 0, 0.03]} s={0.06} />
    </group>)}
    <B c={WOOD_D} p={[0.48, 0.24, -0.3]} s={[0.06, 0.48, 0.06]} />
    {/* canopy poles + striped canopy fluttering */}
    {[[-0.48, 0.32], [0.48, 0.32], [-0.48, -0.32], [0.48, -0.32]].map(([x, z], i) =>
      <C key={i} c={WOOD_D} p={[x, 1.5, z]} s={[0.03, 1.0, 0.03]} />)}
    <group position={[0, 2.02, 0]} rotation={[Math.sin(f * 0.13) * 0.045, 0, Math.sin(f * 0.1) * 0.03]}>
      {Array.from({length: 6}, (_, i) => <B key={i} c={i % 2 ? WH : MAG}
        p={[-0.62 + i * 0.25, 0, 0]} s={[0.25, 0.07, 1.0]} r={[0.1, 0, 0]} />)}
      {Array.from({length: 6}, (_, i) => <Cone key={'t' + i} c={i % 2 ? MAG : YE}
        p={[-0.62 + i * 0.25, -0.14, 0.5]} s={[0.11, 0.2, 0.03]} r={[Math.PI + Math.sin(f * 0.18 + i) * 0.3, 0, 0]} />)}
    </group>
    {/* rainbow ice-lolly row on top, swaying */}
    {Array.from({length: 6}, (_, i) => <EsLilin key={i}
      p={[-0.42 + i * 0.17, 1.12 + Math.sin(f * 0.16 + i * 1.2) * 0.02, 0.22]}
      c={ES_COLS[i % 8]} s={0.85} r={[0, 0, Math.sin(f * 0.14 + i) * 0.12]} />)}
    {/* swinging bell */}
    <group position={[0.55, 1.78, 0.38]} rotation={[0, 0, Math.sin(lf * 0.5) * 0.55]}>
      <C c="#5a3616" p={[0, -0.08, 0]} s={[0.02, 0.16, 0.02]} />
      <Cone c={YE} p={[0, -0.24, 0]} s={[0.11, 0.16, 0.11]} />
      <Glow c="#fff3c8" p={[0, -0.33, 0.03]} s={0.04} />
    </group>
    {/* stacked ice boxes (night titip) */}
    {Array.from({length: kotak}, (_, i) => <group key={'k' + i} position={[-0.12 + (i % 2) * 0.3, 1.28 + Math.floor(i / 2) * 0.42, -0.12]} rotation={[0, (i % 2) * 0.14, 0]}>
      <B c={ICE} p={[0, 0, 0]} s={[0.52, 0.4, 0.52]} />
      <B c={CY_D} p={[0, 0.22, 0]} s={[0.56, 0.07, 0.56]} />
      <Sign text="ES" p={[0, 0, 0.27]} w={0.3} h={0.22} bg={CY_D} />
    </group>)}
    {habis && <group position={[0.1, 1.5, 0.45]} rotation={[0, 0, Math.sin(f * 0.12) * 0.1]}>
      <Sign text="HABIS" p={[0, 0, 0]} w={0.72} h={0.36} bg={RED} />
    </group>}
    <Uap p={[-0.38, 1.05, 0.3]} f={f} big={0.34} n={4} />
  </group>;
};
/** HERO PROP 2: wardrobe-size freezer — swinging door, shelves of ice (or empty),
 *  cold vapour, TITIPAN sticker. door = 0 closed .. 1 wide open. */
const Freezer: React.FC<{p: V; f: number; s?: number; door?: number; isi?: boolean; stiker?: boolean; sign?: string; getar?: number}> =
  ({p, f, s = 1, door = 0.7, isi = true, stiker, sign, getar = 0}) => {
  const shake = getar * Math.sin(f * 0.9) * 0.02;
  return <group position={[p[0] + shake, p[1], p[2]]} scale={[s, s, s]} rotation={[0, 0, shake * 0.6]}>
    <B c={WH} p={[0, 1.05, 0]} s={[1.15, 2.1, 0.85]} />
    <B c={CY} p={[0, 2.14, 0]} s={[1.22, 0.1, 0.92]} />
    <B c={CY_D} p={[0, 0.12, 0.44]} s={[1.15, 0.24, 0.03]} />
    {/* interior cavity + shelves */}
    <B c="#dff4fc" p={[0, 1.08, 0.3]} s={[0.98, 1.86, 0.3]} />
    {[0.55, 1.08, 1.6].map((y, row) => <group key={row}>
      <B c="#9ad4ea" p={[0, y, 0.42]} s={[0.98, 0.05, 0.34]} />
      {isi && Array.from({length: 5}, (_, i) => <EsLilin key={i}
        p={[-0.36 + i * 0.18, y + 0.2 + Math.sin(f * 0.15 + i + row) * 0.012, 0.46]}
        c={ES_COLS[(i + row * 3) % 8]} s={0.78} r={[0, 0, Math.sin(f * 0.12 + i) * 0.08]} />)}
      {isi && row === 1 && <Sign text="ES LILIN" p={[0, y + 0.42, 0.5]} w={0.62} h={0.2} bg={MAG_D} />}
    </group>)}
    <Glow c="#bff0fa" p={[0.38, 1.95, 0.48]} s={0.07 + 0.015 * Math.sin(f * 0.3)} />
    {/* swinging door (hinge at left edge) */}
    <group position={[-0.58, 1.05, 0.45]} rotation={[0, -door * 1.85, 0]}>
      <B c="#eef7fb" p={[0.58, 0, 0.03]} s={[1.12, 2.02, 0.09]} />
      <B c={CY} p={[0.58, 0.82, 0.09]} s={[0.9, 0.3, 0.03]} />
      <C c="#5a6472" p={[1.02, 0, 0.14]} s={[0.035, 0.7, 0.035]} />
      {sign && <Sign text={sign} p={[0.58, 0.32, 0.09]} w={0.92} h={0.4} bg={CY_D} />}
      {stiker && <group position={[0.42, -0.42, 0.1]} rotation={[0, 0, -0.16 + Math.sin(f * 0.1) * 0.05]}>
        <Sign text="TITIPAN" p={[0, 0, 0]} w={0.66} h={0.34} bg={YE} fg="#7a2f12" />
      </group>}
      <Uap p={[0.58, -0.7, 0.16]} f={f + 9} big={0.48} n={4} />
    </group>
    {door > 0.15 && <Uap p={[0.1, 0.3, 0.62]} f={f} big={0.85} n={7} />}
  </group>;
};
/** big ice box carried overhead / into freezer */
const KotakEs: React.FC<{p: V; s?: number; kosong?: boolean; r?: V}> = ({p, s = 1, kosong, r}) => (<group position={p} scale={[s, s, s]} rotation={r}>
  <B c={ICE} p={[0, 0, 0]} s={[0.78, 0.56, 0.66]} />
  <B c={CY_D} p={[0, 0.32, 0]} s={[0.84, 0.1, 0.72]} r={kosong ? [0, 0, 0.5] : undefined} />
  <Sign text={kosong ? 'KOSONG' : 'ES LILIN'} p={[0, 0, 0.34]} w={0.62} h={0.3} bg={kosong ? RED : MAG_D} />
  {!kosong && Array.from({length: 4}, (_, i) => <EsLilin key={i} p={[-0.27 + i * 0.18, 0.42, 0.12]} c={ES_COLS[i % 8]} s={0.8} />)}
</group>);
/** village houses row + road + pennants */
const Kampung: React.FC<{f: number; kind?: 'day' | 'hot' | 'night' | 'dawn'; sign?: string}> = ({f, kind = 'day', sign}) => (<group>
  <Sky kind={kind} f={f} /><Birds f={f} />
  <Floor id={kind === 'night' ? 'floor-aspal-malam' : 'floor-aspal'} draw={asphaltPaint(kind === 'night' ? '#3a4060' : '#7a7f8a', kind === 'night' ? '#2a2f4a' : '#5a5f6a')} />
  {Array.from({length: 12}, (_, i) => <B key={'curb' + i} c={i % 2 ? MAG : WH} p={[-2.75 + i * 0.5, 0.035, 0.92]} s={[0.5, 0.07, 0.34]} />)}
  <B c={kind === 'night' ? '#4a4f6a' : '#c8a878'} p={[0, 0.05, -1.35]} s={[7.4, 0.1, 1.1]} />
  {[[-2.2, '#fdeec8', MAG_D], [-0.75, '#dff4fc', CY_D], [0.75, '#ffe9b8', '#c6530d'], [2.2, '#f7d9f0', PUR]].map(([x, wall, roof], i) =>
    <group key={i} position={[x as number, 0, -2.05]}>
      <B c={wall as string} p={[0, 0.9, 0]} s={[1.35, 1.8, 0.5]} />
      <B c={roof as string} p={[0, 1.95, 0]} s={[1.6, 0.2, 0.85]} r={[0, 0, i % 2 ? 0.09 : -0.09]} />
      <B c={WOOD_D} p={[-0.32, 0.62, 0.28]} s={[0.46, 1.24, 0.05]} />
      <B c={kind === 'night' ? '#ffd98a' : ICE} p={[0.34, 1.2, 0.28]} s={[0.46, 0.56, 0.05]} />
      <B c={WOOD_D} p={[0.34, 1.2, 0.32]} s={[0.05, 0.56, 0.03]} />
      {i % 2 === 0 && <Tex id={'poster-k' + i} p={[0.34, 0.55, 0.29]} s={[0.44, 0.55]} draw={posterTex('ES!', MAG)} basic />}
    </group>)}
  <Tree p={[-2.75, 0, -1.0]} s={1.05} fruit={MAG} /><Tree p={[2.85, 0, -0.95]} s={0.95} />
  <Umbul f={f} y={3.0} z={-1.55} />
  {sign && <group position={[0, 0, -1.7]}>
    <C c={WOOD_D} p={[-0.62, 1.15, 0]} s={[0.04, 2.3, 0.04]} /><C c={WOOD_D} p={[0.62, 1.15, 0]} s={[0.04, 2.3, 0.04]} />
    <Sign text={sign} p={[0, 2.1, 0.03]} w={1.24} h={0.42} bg={CY_D} />
  </group>}
  {kind === 'night' && [-1.9, 1.9].map((x, i) => <group key={i} position={[x, 0, -1.15]}>
    <C c="#2e3138" p={[0, 1.3, 0]} s={[0.045, 2.6, 0.045]} />
    <Glow c="#ffb36b" p={[0, 2.68, 0.05]} s={0.18 + 0.03 * Math.sin(f * 0.35 + i * 2)} />
    <Glow c="#fff3c8" p={[0, 2.68, 0.1]} s={0.1} />
  </group>)}
  <Daun f={f} n={8} />
</group>);
/** neighbour shop facade: red, dense window shelves, awning, sign */
const TokoDepan: React.FC<{f: number; sign: string}> = ({f, sign}) => (<group>
  <Sky kind="day" f={f} /><Birds f={f} />
  <Tex id="wall-toko-depan" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#ffe2d8', RED, '#a84a3a')} />
  <Floor id="floor-aspal" draw={asphaltPaint('#7a7f8a', '#5a5f6a')} />
  {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? WH : RED}
    p={[-1.9 + i * 0.475, 2.82 + Math.sin(f * 0.12 + i) * 0.015, -1.42]} s={[0.475, 0.05, 0.95]} r={[0.42, 0, 0]} />)}
  <Sign text={sign} p={[0, 2.06, -1.84]} w={1.28} h={0.42} bg={RED} />
  <group position={[1.62, 1.28, -1.84]}>
    <B c={WOOD_D} p={[0, 0, -0.03]} s={[1.3, 1.5, 0.08]} />
    <B c="#fff3c8" p={[0, 0, 0.02]} s={[1.15, 1.35, 0.03]} />
    {Array.from({length: 9}, (_, i) => <C key={i} c={ES_COLS[i % 8]}
      p={[-0.38 + (i % 3) * 0.38, -0.42 + Math.floor(i / 3) * 0.44, 0.08]} s={[0.11, 0.34, 0.11]} />)}
  </group>
  <group position={[-1.72, 0, -1.8]}>
    <B c={WOOD_D} p={[0, 0.88, 0]} s={[0.98, 1.76, 0.08]} />
    <B c={ICE} p={[0, 1.25, 0.06]} s={[0.66, 0.7, 0.03]} />
    <Glow c={YE} p={[0.34, 0.88, 0.08]} s={0.05} />
  </group>
  <Tex id="poster-toko" p={[-1.72, 2.15, -1.86]} s={[0.8, 0.95]} draw={posterTex('ES DINGIN', CY_D)} basic />
  <Umbul f={f} y={3.18} z={-1.35} n={11} />
  <Daun f={f} n={7} />
</group>);
/** shop interior: dense shelves both sides, posters, fan, lamps, tiled floor */
const TokoDalam: React.FC<{f: number; sign?: string; malam?: boolean}> = ({f, sign, malam}) => (<group>
  <Tex id={malam ? 'wall-toko-malam' : 'wall-toko-dalam'} p={[0, 2.05, -1.95]} s={[8.4, 4.1]}
    draw={wallPaint(malam ? '#c8d4f0' : '#ffe9d8', malam ? PUR : RED, '#8a5a4a')} />
  <Floor id="floor-ubin" draw={tilesPaint('#dff4fc', '#f7d9f0')} />
  {sign && <Sign text={sign} p={[0, 2.12, -1.85]} w={1.22} h={0.42} bg={RED} />}
  <RakPadat p={[-2.05, 0, -1.45]} seed={1} />
  <RakPadat p={[2.05, 0, -1.45]} seed={4} />
  <Tex id="poster-dalam" p={[-1.15, 2.2, -1.88]} s={[0.72, 0.88]} draw={posterTex('ES LILIN', MAG)} basic />
  <Tex id="poster-dalam2" p={[1.18, 2.24, -1.88]} s={[0.72, 0.88]} draw={posterTex('DINGIN!', CY_D)} basic />
  <Kipas p={[1.35, 2.95, -1.8]} f={f} />
  <Jam p={[-1.35, 2.98, -1.82]} f={f} s={0.85} hour={malam ? 11 : 9} />
  <LampHang p={[-0.85, 3.1, -0.7]} f={f} c={RED} /><LampHang p={[0.95, 3.1, -0.7]} f={f + 9} c={CY_D} />
  {/* counter with jars in front-left, crates right: dense foreground */}
  <group position={[-1.55, 0, -0.35]}>
    <B c={WOOD} p={[0, 0.5, 0]} s={[1.25, 1.0, 0.7]} />
    {Array.from({length: 4}, (_, i) => <C key={i} c={ES_COLS[i * 2 % 8]} p={[-0.42 + i * 0.28, 1.18, 0.1]} s={[0.1, 0.36, 0.1]} />)}
  </group>
  <group position={[1.65, 0, -0.3]}>
    <B c="#c98d54" p={[0, 0.28, 0]} s={[0.85, 0.56, 0.7]} />
    <B c="#a8703a" p={[0.08, 0.8, 0]} s={[0.75, 0.5, 0.62]} r={[0, 0.12, 0]} />
    {Array.from({length: 5}, (_, i) => <S key={i} c={ES_COLS[i % 8]} p={[-0.25 + i * 0.14, 1.12, 0.15]} s={[0.09, 0.09, 0.09]} />)}
  </group>
</group>);
/** market stalls row, cloth fluttering */
const Pasar: React.FC<{f: number; sign: string}> = ({f, sign}) => (<group>
  <Sky kind="day" f={f} /><Birds f={f} />
  <Tex id="wall-pasar-es" p={[0, 1.7, -2.4]} s={[8.4, 3.4]} draw={wallPaint('#e8f8ff', CY, '#c98d54')} />
  <Floor id="floor-aspal" draw={asphaltPaint('#7a7f8a', '#5a5f6a')} />
  <Sign text={sign} p={[0, 2.06, -1.95]} w={1.18} h={0.4} bg={CY_D} />
  {[-1.85, 0.05, 1.95].map((x, i) => <group key={i} position={[x, 0, -1.5]}>
    <B c={WOOD} p={[0, 0.55, 0]} s={[1.6, 0.1, 0.9]} />
    {[[-0.7, -0.34], [0.7, -0.34], [-0.7, 0.34], [0.7, 0.34]].map(([lx, lz], k) => <B key={k} c={WOOD_D} p={[lx, 0.27, lz]} s={[0.07, 0.55, 0.07]} />)}
    <C c={WOOD_D} p={[0, 1.25, 0]} s={[0.035, 1.4, 0.035]} />
    <Cone c={[CY, MAG, YE][i]} p={[0, 2.02, 0]} s={[1.15, 0.46, 1.15]} r={[0, 0, Math.sin(f * 0.12 + i * 2) * 0.04]} />
    {Array.from({length: 8}, (_, k) => <S key={k} c={ES_COLS[(k + i * 2) % 8]}
      p={[-0.6 + (k % 4) * 0.4, 0.72 + Math.floor(k / 4) * 0.22, -0.16 + Math.floor(k / 4) * 0.34]} s={[0.16, 0.13, 0.16]} />)}
    <B c={i % 2 ? MAG : CY} p={[0, 1.52, 0.48]} s={[1.5, 0.42, 0.03]} r={[Math.sin(f * 0.15 + i) * 0.1, 0, 0]} />
  </group>)}
  <Umbul f={f} y={3.05} z={-1.6} />
  <Daun f={f} n={8} />
</group>);
export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t, lf, len} = shotAt(f);
  const ease = 1 - (1 - t) * (1 - t);
  const run = (x0: number, x1: number) => x0 + (x1 - x0) * ease;
  const liftU = (lf % 54) / 54;
  const lift = Math.max(0, Math.min(1, (liftU - 0.2) / 0.34)) * (1 - Math.max(0, Math.min(1, (liftU - 0.84) / 0.14)));
  switch (name) {
    case 'doronghook': {
      const cx = run(-1.25, 0.3);
      return <group>
        <Kampung f={f} />
        <MotorLewat f={f} z={-1.72} speed={0.05} col={CY_D} />
        <Gerobak p={[cx + 0.62, 0, -0.7]} lf={lf} f={f} s={0.78} />
        <FgEs f={f} />
      </group>; }
    case 'habisjam': {
      // ECU: HABIS board swinging + clock hands turning to 9, houses parallax past.
      const par = -((f * 0.03) % 1.5);
      return <group>
        <Sky kind="day" f={f} />
        <Floor id="floor-aspal" draw={asphaltPaint('#7a7f8a', '#5a5f6a')} />
        {[0, 1, 2, 3].map((i) => <group key={i} position={[par - 2.6 + i * 1.55, 0, -2.1]}>
          <B c={['#fdeec8', '#dff4fc', '#ffe9b8', '#f7d9f0'][i]} p={[0, 0.95, 0]} s={[1.4, 1.9, 0.5]} />
          <B c={[MAG_D, CY_D, '#c6530d', PUR][i]} p={[0, 2.02, 0]} s={[1.65, 0.2, 0.85]} />
          <B c={ICE} p={[0.3, 1.25, 0.28]} s={[0.48, 0.58, 0.05]} />
        </group>)}
        <Umbul f={f} y={3.05} z={-1.6} />
        <Gerobak p={[-0.1, -0.34, -0.72]} lf={lf + 30} f={f} s={1.18} />
        <group position={[0.0, 1.55, -0.2]} rotation={[0, 0, Math.sin(f * 0.14) * 0.13]}>
          <C c={WOOD_D} p={[-0.42, 0.34, 0]} s={[0.018, 0.34, 0.018]} r={[0, 0, 0.25]} />
          <C c={WOOD_D} p={[0.42, 0.34, 0]} s={[0.018, 0.34, 0.018]} r={[0, 0, -0.25]} />
          <Sign text="HABIS" p={[0, 0, 0]} w={0.92} h={0.46} bg={RED} />
        </group>
        <Jam p={[-0.66, 1.72, -0.32]} f={f} s={1.05} hour={9} />
        <Daun f={f} n={7} />
        <FgEs f={f} />
      </group>; }
    case 'kotakkosong':
      return <group>
        <TokoDepan f={f} sign="TOKO TETANGGA" />
        <Freezer p={[0.92, 0, -1.3]} f={f} s={0.82} door={0.55} sign="FREEZER" />
        <Gerobak p={[-1.35, 0, -0.55]} lf={0} f={f} s={0.9} />
        <KotakEs p={[-0.4, 0.55 + lift * 1.2, -0.22]} s={0.88} kosong r={[0, 0, (1 - lift) * 0.1]} />
        <MotorLewat f={f + 40} z={-1.68} speed={0.042} col={PUR} />
        <FgEs f={f} />
      </group>;
    case 'freezerbesar': {
      const door = 0.25 + ease * 0.75;
      return <group>
        <TokoDepan f={f} sign="FREEZER RAKSASA" />
        <Freezer p={[0.48, 0, -0.8]} f={f} s={1.0} door={door} sign="FREEZER" stiker={false} />
        <Gerobak p={[-1.85, 0, -0.7]} lf={0} f={f} s={0.72} />
        <FgEs f={f} />
      </group>; }
    case 'terikkejar': {
      const cx = run(-1.3, 0.3);
      return <group>
        <Sky kind="hot" f={f} /><Birds f={f} />
        <Floor id="floor-aspal" draw={asphaltPaint('#8a8f9a', '#6a6f7a')} />
        {/* school gate + building */}
        <group position={[0.4, 0, -2.05]}>
          <B c="#fff3d8" p={[0, 1.05, 0]} s={[3.6, 2.1, 0.5]} />
          <B c={CY_D} p={[0, 2.22, 0]} s={[3.9, 0.22, 0.85]} />
          {[-1.3, -0.45, 0.45, 1.3].map((x, i) => <B key={i} c={ICE} p={[x, 1.35, 0.28]} s={[0.62, 0.8, 0.05]} />)}
          <Sign text="SEKOLAH" p={[0, 1.95, 0.3]} w={1.3} h={0.42} bg={CY_D} />
        </group>
        {[-1.55, 1.55].map((x, i) => <group key={i} position={[x, 0, -1.55]}>
          <B c={MAG_D} p={[0, 1.05, 0]} s={[0.34, 2.1, 0.34]} />
          <Glow c={YE} p={[0, 2.25, 0.05]} s={0.13} />
        </group>)}
        <Sign text="ES LILIN" p={[-0.28, 2.36, -1.5]} w={1.08} h={0.4} bg={MAG_D} />
        <Tree p={[-2.6, 0, -1.0]} s={1.1} fruit={YE} /><Tree p={[2.75, 0, -0.95]} s={1.0} />
        <Umbul f={f} y={3.0} z={-1.45} />
        <Gerobak p={[cx + 0.62, 0, -0.7]} lf={lf} f={f} s={0.78} />
        <Daun f={f} n={10} cols={[YE, '#ffffff', MAG, GREEN]} />
        <FgEs f={f} />
      </group>; }
    case 'labelharga': {
      // ECU: rainbow row, big 2RB label, kid hand takes one lolly up and out.
      const take = Math.max(0, Math.min(1, (t - 0.35) / 0.45));
      return <group>
        <Sky kind="hot" f={f} />
        <Floor id="floor-aspal" draw={asphaltPaint('#8a8f9a', '#6a6f7a')} />
        <Gerobak p={[0, -0.55, -0.95]} lf={lf} f={f} s={1.7} />
        <group position={[0, 0.72, -0.42]}>
          <B c={WH} p={[0, 0, 0]} s={[1.9, 0.34, 0.5]} />
          <B c={CY} p={[0, 0.2, 0]} s={[1.9, 0.08, 0.54]} />
          {Array.from({length: 7}, (_, i) => {
            const taken = i === 4;
            return <EsLilin key={i}
              p={[-0.78 + i * 0.26 + (taken ? take * 0.55 : 0),
                 0.42 + Math.sin(f * 0.16 + i * 1.2) * 0.025 + (taken ? take * 0.95 : 0), 0.12]}
              c={ES_COLS[i % 8]} s={1.55} r={[0, 0, Math.sin(f * 0.14 + i) * 0.1 + (taken ? take * 0.5 : 0)]} />;
          })}
          {/* kid hand grabbing the taken lolly */}
          <group position={[0.26 + take * 0.55, 0.32 + take * 0.95, 0.3]}>
            <S c="#f8e6d6" p={[0, 0, 0]} s={[0.14, 0.12, 0.12]} />
            <C c="#f8e6d6" p={[0.3, -0.22, 0]} s={[0.07, 0.62, 0.07]} r={[0, 0, 0.8]} />
            <C c={YE} p={[0.52, -0.4, 0]} s={[0.1, 0.3, 0.1]} r={[0, 0, 0.8]} />
          </group>
          {/* coin jumping */}
          <group position={[-0.62, 0.55 + Math.abs(Math.sin(f * 0.22)) * 0.3, 0.34]} rotation={[f * 0.3, 0, 0]}>
            <C c={YE} p={[0, 0, 0]} s={[0.13, 0.035, 0.13]} r={[Math.PI / 2, 0, 0]} />
          </group>
        </group>
        <Sign text="ES LILIN|2RB" p={[-0.55, 1.95, -0.5]} w={1.05} h={0.62} bg={MAG_D} />
        <Uap p={[0.62, 1.05, -0.3]} f={f} big={0.5} n={5} />
        <Daun f={f} n={6} />
        <FgEs f={f} />
      </group>; }
    case 'kelilingpasar': {
      const cx = run(-1.3, 0.3);
      return <group>
        <Pasar f={f} sign="PASAR PAGI" />
        <Gerobak p={[cx + 0.62, 0, -0.7]} lf={lf} f={f} s={0.78} />
        <FgEs f={f} />
      </group>; }
    case 'antreular':
      return <group>
        <Pasar f={f} sign="ANTRE DI SINI" />
        <Gerobak p={[-1.45, 0, -0.5]} lf={lf} f={f} s={0.95} />
        <EsLilin p={[-0.12, 1.14 + Math.sin(f * 0.18) * 0.05, 0.05]} c={MAG} s={0.92} r={[0, 0, -0.5 + Math.sin(f * 0.15) * 0.12]} />
        <MotorLewat f={f + 90} z={-1.75} speed={0.04} col={MAG_D} />
        <FgEs f={f} />
      </group>;
    case 'bukafreezer': {
      const door = 0.2 + ease * 0.85;
      return <group>
        <TokoDalam f={f} sign="TOKO TETANGGA" />
        <Freezer p={[0.4, 0, -0.9]} f={f} s={0.95} door={door} sign="FREEZER" />
        <FgEs f={f} />
      </group>; }
    case 'pembelpergi': {
      const cx = run(-0.9, 0.75);
      return <group>
        <TokoDepan f={f} sign="TOKO TETANGGA" />
        <Gerobak p={[1.55, 0, -0.85]} lf={lf} f={f} s={0.85} />
        <EsLilin p={[cx + 0.44, 1.12 + Math.abs(Math.sin(lf * 0.34)) * 0.08, 0.02]} c={CY} s={0.72} r={[0, 0, -0.4]} />
        <MotorLewat f={f + 20} z={-1.7} speed={0.048} col={GREEN_D} />
        <FgEs f={f} />
      </group>; }
    case 'bantingpintu': {
      // door slams shut mid-shot then rattles
      const slam = t < 0.42 ? 0.95 - (t / 0.42) * 0.9 : 0.05;
      const getar = t >= 0.42 && t < 0.75 ? 1 : 0.25;
      return <group>
        <TokoDalam f={f} sign="FREEZER" />
        <Freezer p={[0.46, 0, -0.85]} f={f} s={1.02} door={slam} sign="FREEZER" getar={getar} />
        <Gerobak p={[1.9, 0, -1.35]} lf={lf} f={f} s={0.6} />
        <FgEs f={f} />
      </group>; }
    case 'garukkepala':
      return <group>
        <TokoDepan f={f} sign="TOKO TETANGGA" />
        <Freezer p={[1.25, 0, -1.3]} f={f} s={0.9} door={0.12} sign="FREEZER" />
        {/* bouncing question-mark board */}
        <group position={[0.4, 1.82 + Math.abs(Math.sin(f * 0.18)) * 0.16, -0.5]} rotation={[0, 0, Math.sin(f * 0.14) * 0.18]}>
          <Sign text="?" p={[0, 0, 0]} w={0.44} h={0.56} bg={PUR} />
        </group>
        <FgEs f={f} />
      </group>;
    case 'nahmalam': {
      const cx = run(-1.25, -0.36);
      const catX = 2.6 - ((f * 0.05) % 5.6);
      return <group>
        <Kampung f={f} kind="night" sign="TITIP ES" />
        <Gerobak p={[cx + 0.62, 0, -0.7]} lf={lf} f={f} s={0.78} kotak={4} />
        {/* running cat */}
        <group position={[catX, 0.16 + Math.abs(Math.sin(f * 0.5)) * 0.07, 0.42]}>
          <S c="#3a3f58" p={[0, 0, 0]} s={[0.24, 0.13, 0.12]} />
          <S c="#3a3f58" p={[-0.26, 0.08, 0]} s={[0.11, 0.11, 0.11]} />
          <Cone c="#3a3f58" p={[-0.3, 0.2, 0.05]} s={[0.05, 0.11, 0.05]} />
          <Cone c="#3a3f58" p={[-0.22, 0.2, -0.05]} s={[0.05, 0.11, 0.05]} />
          <C c="#3a3f58" p={[0.3, 0.14, 0]} s={[0.03, 0.36, 0.03]} r={[0, 0, -0.7 + Math.sin(f * 0.4) * 0.25]} />
          <Glow c="#ffe98a" p={[-0.35, 0.1, 0.05]} s={0.025} />
        </group>
        <FgEs f={f} />
      </group>; }
    case 'masukfreezer':
      return <group>
        <TokoDalam f={f} sign="FREEZER" malam />
        <Freezer p={[0.52, 0, -0.9]} f={f} s={1.02} door={0.62} sign="FREEZER" stiker />
        <KotakEs p={[-0.55 + ease * 0.55, 0.42 + lift * 0.92, -0.3]} s={0.92} />
        {/* sleeping neighbour on a sofa */}
        <group position={[1.72, 0, -1.15]}>
          <B c={PUR} p={[0, 0.42, 0]} s={[1.15, 0.5, 0.62]} />
          <B c="#5e2a86" p={[0, 0.82, -0.22]} s={[1.15, 0.55, 0.2]} />
          <Sign text="Z z z" p={[-0.15, 1.55 + Math.sin(f * 0.08) * 0.06, 0.1]} w={0.55} h={0.32} bg={PUR} />
        </group>
        <FgEs f={f} />
      </group>;
    case 'subuhambil':
      return <group>
        <TokoDalam f={f} sign="FREEZER" malam />
        <Freezer p={[0.52, 0, -0.9]} f={f} s={1.02} door={0.62} sign="FREEZER" stiker />
        <KotakEs p={[-0.1 - ease * 0.3, 1.32 - ease * 0.08 + lift * 0.18, -0.3]} s={0.92} />
        {/* dawn window with birds */}
        <group position={[-1.55, 1.85, -1.86]}>
          <B c={WOOD_D} p={[0, 0, -0.02]} s={[1.05, 1.2, 0.07]} />
          <B c="#ffd98a" p={[0, 0, 0.02]} s={[0.9, 1.05, 0.03]} />
          <Glow c="#fff3c8" p={[-0.2, -0.28, 0.06]} s={0.16} />
          <B c={MAG} p={[0.42, 0, 0.06]} s={[0.16, 1.05, 0.03]} r={[0, 0, Math.sin(f * 0.12) * 0.07]} />
        </group>
        <Birds f={f} />
        <FgEs f={f} />
      </group>;
    case 'kabursubuh': {
      const cx = run(-1.3, 0.35);
      return <group>
        <Kampung f={f} kind="dawn" />
        <Gerobak p={[cx + 0.62, 0, -0.7]} lf={lf} f={f} s={0.78} kotak={2} />
        <MotorLewat f={f + 130} z={-1.7} speed={0.038} col={CY_D} />
        <FgEs f={f} />
      </group>; }
    case 'isidia': {
      // ECU: freezer shelves packed with his labelled ice, one taken out, vapour rolling.
      const take = Math.max(0, Math.min(1, (t - 0.4) / 0.45));
      return <group>
        <TokoDalam f={f} sign="ES DIA SEMUA" malam />
        <Freezer p={[0, -0.32, -0.85]} f={f} s={1.55} door={1.0} sign="ES DIA SEMUA" />
        <EsLilin p={[0.45 + take * 0.7, 1.35 + take * 0.85, -0.05]} c={MAG} s={1.5} r={[0, 0, take * 0.45]} />
        <Uap p={[-0.45, 0.4, -0.15]} f={f} big={0.75} n={6} />
        <FgEs f={f} />
      </group>; }
    case 'gratiscicip':
      return <group>
        <TokoDepan f={f} sign="GRATIS SATU" />
        <Freezer p={[1.3, 0, -1.3]} f={f} s={0.9} door={0.3} sign="FREEZER" />
        <Gerobak p={[-1.7, 0, -0.75]} lf={0} f={f} s={0.8} />
        <EsLilin p={[-0.3, 1.42 + Math.sin(f * 0.16) * 0.04, 0.05]} c={MAG} s={1.2} r={[0, 0, 0.45]} />
        <MotorLewat f={f + 60} z={-1.7} speed={0.044} col={RED} />
        <FgEs f={f} />
      </group>;
    case 'kosongmelompong': {
      const door = 0.15 + ease * 0.9;
      return <group>
        <TokoDalam f={f} sign="KOSONG!" />
        <Freezer p={[0.48, 0, -0.88]} f={f} s={1.04} door={door} isi={false} sign="FREEZER" stiker getar={t > 0.6 ? 0.7 : 0} />
        <FgEs f={f} />
      </group>; }
    case 'stikertinggal':
      // ECU: TITIPAN sticker swinging half-peeled on the empty freezer.
      return <group>
        <TokoDalam f={f} />
        <Freezer p={[0.25, -0.3, -0.9]} f={f} s={1.5} door={0.55} isi={false} sign="FREEZER" />
        <group position={[-0.42, 1.32, -0.12]} rotation={[Math.sin(f * 0.13) * 0.22, 0.3, -0.18 + Math.sin(f * 0.11) * 0.1]}>
          <Sign text="TITIPAN" p={[0, 0, 0]} w={1.0} h={0.52} bg={YE} fg="#7a2f12" />
          <B c="#e8d8a8" p={[0.42, -0.3, -0.02]} s={[0.3, 0.24, 0.02]} r={[0.5, 0, 0.4]} />
        </group>
        <Uap p={[0.5, 0.55, -0.2]} f={f} big={0.9} n={6} />
        <FgEs f={f} />
      </group>;
    case 'antrehabis':
      return <group>
        <Kampung f={f} sign="ES KELILING" />
        <Gerobak p={[-1.5, 0, -0.55]} lf={lf} f={f} s={0.95} />
        <MotorLewat f={f + 170} z={-1.72} speed={0.046} col={MAG_D} />
        <FgEs f={f} />
      </group>;
    case 'papanhabis':
      return <group>
        <Kampung f={f} />
        <Gerobak p={[-1.35, 0, -0.6]} lf={0} f={f} s={1.0} />
        <group position={[-0.05, 1.35 + lift * 0.55, -0.15]} rotation={[0, 0, Math.sin(f * 0.13) * 0.12]}>
          <Sign text="HABIS" p={[0, 0, 0]} w={0.95} h={0.48} bg={RED} />
        </group>
        <MotorLewat f={f + 210} z={-1.7} speed={0.04} col={PUR} />
        <FgEs f={f} />
      </group>;
    default:
      return <group><Kampung f={f} /><FgEs f={f} /></group>;
  }
};
export const SetAfter: React.FC<P> = () => null;
