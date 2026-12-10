// Set: one shared stage redressed per shot into 10 physically different places.
// Dominant palette INTERIOR KOS TEAL + KUNING LAMPU + ORANYE kabel/cooker; malam
// biru-teal, dapur hangat, atap pagi, warung siang, pos sore. Dense layered sets
// (fg prop besar / mid aksi / bg dinding berdetail, band kosong <10%), hero sign
// centre zone margin >=8%, max 2 readable signs/shot. Secondary motion EVERY shot
// (motion target 25): lampu flicker, LED kedip, uap besar, jemuran berkibar, kabel
// bergoyang, kipas berputar, motor lewat, bendera, kertas beterbangan. Kit primitives + canvas only.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '40_anak_kos_listrik/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
const TEAL = '#14665e', TEAL_D = '#0c4440', TEAL_L = '#2a9a8c', LAMP = '#ffd23e', ORAN = '#f2761b',
  CREAM = '#fdf3d8', WOOD = '#8a5a2e', WOOD_D = '#5a3616', RED = '#c22a2a', WALL = '#bfe8dc';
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
const wallPaint = (base: string, stripe: string, low: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 86) { g.fillStyle = stripe; g.globalAlpha = 0.3; g.fillRect(x, 0, 34, h * 0.74); g.globalAlpha = 1; }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(20,60,55,${0.04 + R(i) * 0.08})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h * 0.7, 24 + R(i + 9) * 80, 10 + R(i + 3) * 30, 0, 0, 7); g.fill(); }
  g.fillStyle = low; g.fillRect(0, h * 0.74, w, h * 0.26);
};
const tilePaint = (base: string, line: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h); g.strokeStyle = line; g.lineWidth = 5;
  for (let x = 0; x <= w; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let y = 0; y <= h; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${0.05 + R(i) * 0.12})`; g.beginPath(); g.ellipse(R(i + 3) * w, R(i + 7) * h, 20 + R(i) * 50, 8 + R(i) * 20, 0, 0, 7); g.fill(); }
};
const floorPaint = (base: string, speck: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 400; i++) { g.fillStyle = speck; g.globalAlpha = 0.12 + R(i) * 0.28;
    g.beginPath(); g.ellipse(R(i + 3) * w, R(i + 7) * h, 8 + R(i) * 42, 5 + R(i + 2) * 16, R(i) * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1; g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 4;
  for (let x = 0; x <= w; x += 170) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
};
const skyPaint = (top: string, mid: string, bot: string, stars?: boolean) => (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(0.55, mid); gr.addColorStop(1, bot);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  if (stars) { g.fillStyle = '#ffffff'; for (let i = 0; i < 70; i++) g.fillRect(R(i + 11) * w, R(i + 31) * h * 0.6, 3, 3); }
  else { g.fillStyle = 'rgba(255,255,255,.95)';
    for (let i = 0; i < 7; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.4, s = 36 + R(i + 7) * 64;
      for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.34, 0, 0, 7); g.fill(); } } }
};
const ledgerTex = (g: G, w: number, h: number) => {
  g.fillStyle = CREAM; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#c8b898'; g.lineWidth = 3;
  for (let y = h * 0.26; y < h; y += h * 0.14) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.fillStyle = RED; g.fillRect(w * 0.08, 0, 5, h);
  g.textAlign = 'center'; g.fillStyle = RED; g.font = `bold ${h * 0.12}px Georgia,serif`;
  g.fillText('LISTRIK EKSTRA', w / 2, h * 0.16, w * 0.85);
  g.textAlign = 'left'; g.font = `bold ${h * 0.08}px Georgia,serif`;
  const rows: [string, string][] = [['KAMAR 3', '50.000'], ['KAMAR 5', '50.000'], ['KAMAR UJUNG', '300.000']];
  rows.forEach(([a, b], i) => { g.fillStyle = '#3a2a1a'; g.fillText(a, w * 0.14, h * (0.4 + i * 0.14));
    g.fillStyle = i === 2 ? RED : TEAL_D; g.fillText(b, w * 0.62, h * (0.4 + i * 0.14)); });
};
const receiptTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
  g.textAlign = 'center'; g.fillStyle = TEAL_D; g.font = `bold ${h * 0.11}px Georgia,serif`;
  g.fillText('TOKEN LISTRIK', w / 2, h * 0.16, w * 0.9);
  g.fillStyle = ORAN; g.font = `bold ${h * 0.2}px Georgia,serif`;
  g.fillText('20.000', w / 2, h * 0.42, w * 0.9);
  g.fillStyle = '#3a2a1a'; g.font = `bold ${h * 0.085}px monospace`;
  g.fillText('1234 5678 9012', w / 2, h * 0.64, w * 0.9);
  g.fillText('3456 7890', w / 2, h * 0.78, w * 0.9);
  g.fillStyle = TEAL; g.font = `bold ${h * 0.08}px Georgia,serif`;
  g.fillText('AWET YA!', w / 2, h * 0.93, w * 0.9);
};
// ---------- moving secondary elements ----------
const flick = (f: number, seed = 0) => (Math.sin(f * 0.9 + seed) > 0.82 || Math.sin(f * 0.37 + seed * 2) > 0.93) ? 0.25 : 1;
const LampHang: React.FC<{p: V; f: number; fl?: boolean; c?: string}> = ({p, f, fl, c = TEAL_D}) => {
  const k = fl ? flick(f, p[0] * 3) : 1;
  return <group position={[p[0] + Math.sin(f * 0.06 + p[0]) * 0.05, p[1], p[2]]} rotation={[0, 0, Math.sin(f * 0.06 + p[0]) * 0.07]}>
    <C c="#2e3138" p={[0, 0.42, 0]} s={[0.025, 0.85, 0.025]} />
    <Cone c={c} p={[0, 0, 0]} s={[0.38, 0.3, 0.38]} />
    <Glow c="#ffd98a" p={[0, -0.15, 0.03]} s={(0.14 + 0.015 * Math.sin(f * 0.2)) * k} />
  </group>;
};
const Steam: React.FC<{p: V; f: number; big?: number; n?: number}> = ({p, f, big = 1, n = 8}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => { const u = ((f * 0.016 + i / n) % 1);
    return <Glow key={i} c="#ffffff" p={[Math.sin(f * 0.07 + i * 2.1) * 0.13 * big, u * 0.85 * big, 0.03]} s={(0.032 + u * 0.085) * big} />; })}
</group>);
const Fan: React.FC<{p: V; f: number; s?: number}> = ({p, f, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <C c="#5a6a72" p={[0, -0.55, 0]} s={[0.04, 1.1, 0.04]} />
  <Tor c="#8a9aa2" p={[0, 0, 0]} s={0.42} />
  <group rotation={[0, 0, f * 0.55]}>
    {[0, 1, 2].map((i) => <S key={i} c={TEAL_L} p={[Math.cos(i * 2.1) * 0.2, Math.sin(i * 2.1) * 0.2, 0.02]} s={[0.2, 0.11, 0.02]} r={[0, 0, i * 2.1]} />)}
  </group>
  <Glow c={LAMP} p={[0, 0, 0.05]} s={0.08} />
</group>);
const Papers: React.FC<{f: number; n?: number}> = ({f, n = 7}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.008 + i / n) % 1;
    return <B key={i} c={i % 2 ? CREAM : '#ffffff'} p={[-2 + ((i * 0.63 + f * 0.014) % 4), 0.4 + Math.sin(u * 6.28 + i) * 0.7 + u * 1.2, -0.4 + (i % 3) * 0.45]}
      s={[0.22, 0.3, 0.015]} r={[f * 0.06 + i, f * 0.04, i]} />; })}
</group>);
/** swaying cable: spheres along a sagging line from a to b */
const Cable: React.FC<{a: V; b: V; f: number; c?: string; sag?: number; r?: number}> = ({a, b, f, c = ORAN, sag = 0.35, r = 0.035}) => (<group>
  {Array.from({length: 15}, (_, i) => { const u = i / 14;
    return <S key={i} c={c} p={[a[0] + (b[0] - a[0]) * u + Math.sin(f * 0.09 + u * 4) * 0.05 * Math.sin(u * 3.14),
      a[1] + (b[1] - a[1]) * u - Math.sin(u * 3.14) * sag + Math.sin(f * 0.11 + u * 5) * 0.03,
      a[2] + (b[2] - a[2]) * u]} s={[r, r, r]} />; })}
</group>);
const Laundry: React.FC<{f: number; y?: number; z?: number; seed?: number}> = ({f, y = 2.15, z = -1.5, seed = 0}) => (<group>
  <Cable a={[-2.6, y + 0.35, z]} b={[2.6, y + 0.35, z]} f={f} c="#5a6a72" sag={0.12} r={0.018} />
  {[-1.9, -1.05, -0.2, 0.65, 1.5, 2.2].map((x, i) =>
    <B key={i} c={[ORAN, '#e85a7a', TEAL_L, LAMP, '#ffffff', '#5b7fb5'][(i + seed) % 6]}
      p={[x, y - 0.1 + Math.sin(f * 0.1 + i * 1.7) * 0.06, z + 0.03]} s={[0.62, 0.85, 0.03]}
      r={[Math.sin(f * 0.12 + i * 2.1) * 0.28, Math.sin(f * 0.09 + i) * 0.2, Math.sin(f * 0.1 + i * 1.3) * 0.12]} />)}
</group>);
const Flags: React.FC<{f: number; y?: number; z?: number}> = ({f, y = 2.9, z = -1.4}) => (<group>
  {Array.from({length: 11}, (_, i) => <Cone key={i} c={[LAMP, '#e85a7a', TEAL_L, ORAN][i % 4]}
    p={[-2.2 + i * 0.44, y - Math.sin(i / 10 * Math.PI) * 0.3, z]} s={[0.17, 0.32, 0.03]}
    r={[Math.PI, 0, Math.sin(f * 0.14 + i * 1.4) * 0.3]} />)}
</group>);
const Motor: React.FC<{f: number; z?: number; col?: string; speed?: number; dir?: number}> = ({f, z = -1.7, col = RED, speed = 0.045, dir = 1}) => {
  const x = dir > 0 ? -3.2 + ((f * speed) % 6.8) : 3.2 - ((f * speed) % 6.8);
  return <group position={[x, 0, z]} rotation={[0, dir > 0 ? 0 : Math.PI, 0]}>
    <B c={col} p={[0, 0.48, 0]} s={[0.95, 0.34, 0.3]} r={[0, 0, 0.06]} />
    <B c="#2a2a33" p={[-0.12, 0.72, 0]} s={[0.5, 0.12, 0.32]} />
    <C c="#1c1a22" p={[0.48, 0.26, 0]} s={[0.26, 0.09, 0.26]} r={[Math.PI / 2, 0, 0]} />
    <C c="#1c1a22" p={[-0.48, 0.26, 0]} s={[0.26, 0.09, 0.26]} r={[Math.PI / 2, 0, 0]} />
    <Glow c="#fff3c8" p={[0.55, 0.55, 0.1]} s={0.09} />
    <B c="#3a3a48" p={[0.42, 0.78, 0]} s={[0.07, 0.4, 0.07]} r={[0, 0, -0.4]} />
  </group>;
};
const Plant: React.FC<{p: V; f: number; s?: number}> = ({p, f, s = 1}) => (<group position={p} scale={[s, s, s]} rotation={[0, 0, Math.sin(f * 0.07 + p[0] * 2) * 0.05]}>
  <C c="#c6530d" p={[0, 0.22, 0]} s={[0.24, 0.44, 0.24]} />
  <S c="#2f9a3a" p={[0, 0.72, 0]} s={[0.42, 0.38, 0.36]} />
  <S c="#7ec83a" p={[-0.28, 0.55, 0.08]} s={[0.26, 0.24, 0.24]} />
  <S c="#2f9a3a" p={[0.28, 0.58, -0.05]} s={[0.28, 0.26, 0.24]} />
</group>);
/** giant torch with sweeping beam, follows hero x */
const Torch: React.FC<{x: number; f: number; y?: number}> = ({x, f, y = 0.7}) => {
  const sw = Math.sin(f * 0.14) * 0.35;
  return <group position={[x + 0.46, y + Math.abs(Math.sin(f * 0.34)) * 0.07, -0.02]} rotation={[0, 0, -0.55 + sw]}>
    <C c={RED} p={[0, 0, 0]} s={[0.055, 0.3, 0.055]} r={[0, 0, Math.PI / 2]} />
    <Cone c={LAMP} p={[0.2, 0, 0]} s={[0.1, 0.15, 0.1]} r={[0, 0, -Math.PI / 2]} />
    <Cone c="#fff3c8" p={[0.72, 0, 0]} s={[0.3, 0.95, 0.3]} r={[0, 0, Math.PI / 2]} />
    <Glow c="#fff3c8" p={[0.28, 0, 0.04]} s={0.09} />
  </group>;
};
/** rice cooker with lid angle + steam */
const Cooker: React.FC<{p: V; f: number; s?: number; lid?: number; col?: string; steam?: number}> =
  ({p, f, s = 1, lid = 0, col = ORAN, steam = 1}) => (<group position={p} scale={[s, s, s]}>
    <C c={col} p={[0, 0.26, 0]} s={[0.34, 0.52, 0.34]} />
    <C c="#ffffff" p={[0, 0.5, 0]} s={[0.3, 0.1, 0.3]} />
    <S c="#ffffff" p={[0, 0.56, 0]} s={[0.27, 0.1, 0.27]} />
    <group position={[-0.3, 0.55, 0]} rotation={[0, 0, lid]}>
      <C c={col} p={[0.3, 0.05, 0]} s={[0.36, 0.14, 0.36]} />
      <S c="#2a2a33" p={[0.3, 0.16, 0]} s={[0.09, 0.06, 0.09]} />
    </group>
    <Glow c={flick(f, p[0] * 5) > 0.5 ? '#7ec83a' : RED} p={[0.18, 0.3, 0.3]} s={0.045} />
    <B c="#2a2a33" p={[0, 0.16, 0.34]} s={[0.16, 0.07, 0.03]} />
    {steam > 0 && <Steam p={[0, 0.62, 0.05]} f={f} big={steam} />}
  </group>);
/** shared electricity meter box with big digits */
const Meter: React.FC<{p: V; f: number; digits: string; led?: string; s?: number; sign?: string}> =
  ({p, f, digits, led = RED, s = 1, sign}) => (<group position={p} scale={[s, s, s]}>
    <B c="#e8eaf0" p={[0, 0, 0]} s={[0.95, 1.25, 0.22]} />
    <B c={TEAL_D} p={[0, 0.48, 0.12]} s={[0.95, 0.24, 0.03]} />
    <Sign text="METERAN BERSAMA" p={[0, 0.48, 0.15]} w={0.88} h={0.2} bg={TEAL_D} fg={LAMP} />
    <B c="#12241f" p={[0, 0.12, 0.12]} s={[0.78, 0.4, 0.03]} />
    <Sign text={digits} p={[0, 0.12, 0.15]} w={0.72} h={0.34} bg="#12241f" fg="#7effc8" />
    <Glow c={led} p={[-0.32, -0.22, 0.15]} s={flick(f, 1) > 0.5 ? 0.07 : 0.03} />
    <Glow c="#7ec83a" p={[0.32, -0.22, 0.15]} s={0.04} />
    {[-0.24, 0, 0.24].map((x, i) => [-0.42, -0.56].map((y, j) =>
      <B key={i + '-' + j} c={i === 1 && j === 0 ? ORAN : '#5a6a72'} p={[x, y, 0.13]} s={[0.15, 0.1, 0.04]} />))}
    {sign && <Sign text={sign} p={[0, -0.92, 0.1]} w={0.95} h={0.34} bg={RED} fg="#ffffff" r={[0, 0, Math.sin(f * 0.16) * 0.05]} />}
  </group>);
// ---------- room shells ----------
const Floor: React.FC<{id: string; draw: (g: G, w: number, h: number) => void}> = ({id, draw}) =>
  <Tex id={id} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={draw} />;
const Room: React.FC<{f: number; sign: string; wall?: string; stripe?: string; fl?: boolean; fan?: boolean}> =
  ({f, sign, wall = WALL, stripe = TEAL_L, fl, fan = true}) => (<group>
    <Tex id={'wall-' + wall} p={[0, 1.9, -2.35]} s={[8.6, 3.8]} draw={wallPaint(wall, stripe, TEAL)} />
    <Floor id="floor-kos" draw={tilePaint('#d8e8e2', '#9ab8ae')} />
    <B c={ORAN} p={[0, 0.03, -0.2]} s={[3.4, 0.05, 1.7]} />
    <B c={LAMP} p={[0, 0.045, -0.2]} s={[2.9, 0.02, 1.3]} />
    {/* window with swaying curtains */}
    <group position={[-1.85, 2.05, -2.28]}>
      <B c="#12283a" p={[0, 0, 0]} s={[1.15, 1.5, 0.06]} />
      <Glow c="#fff3c8" p={[0.28, 0.42, 0.05]} s={0.14} />
      <B c={CREAM} p={[0, 0, 0.05]} s={[0.07, 1.5, 0.03]} /><B c={CREAM} p={[0, 0, 0.05]} s={[1.15, 0.07, 0.03]} />
      <B c="#e85a7a" p={[-0.62, 0.1, 0.08]} s={[0.3, 1.6, 0.04]} r={[0, 0, Math.sin(f * 0.1) * 0.09]} />
      <B c="#e85a7a" p={[0.62, 0.1, 0.08]} s={[0.3, 1.6, 0.04]} r={[0, 0, -Math.sin(f * 0.1 + 1) * 0.09]} />
    </group>
    {/* posters + shelf + clock */}
    <Sign text="HEMAT|LISTRIK!" p={[1.95, 2.35, -2.3]} w={0.85} h={0.85} bg={LAMP} fg={TEAL_D} r={[0, 0, 0.04]} />
    <Sign text="KOS|PUTRI" p={[2.05, 1.35, -2.3]} w={0.75} h={0.55} bg={TEAL} fg="#ffffff" r={[0, 0, -0.05]} />
    <group position={[1.55, 0, -1.95]}>
      <B c={WOOD} p={[0, 0.75, 0]} s={[1.25, 0.08, 0.42]} /><B c={WOOD} p={[0, 1.25, 0]} s={[1.25, 0.08, 0.42]} />
      {[-0.45, -0.2, 0.05, 0.32].map((x, i) => <B key={i} c={[RED, TEAL_L, LAMP, '#5b7fb5'][i]} p={[x, 0.98, 0]} s={[0.17, 0.4, 0.3]} r={[0, 0, i === 3 ? 0.18 : 0]} />)}
      <Cooker p={[0.42, 1.3, 0]} f={f} s={0.55} steam={0} col={TEAL_L} />
      <Plant p={[-0.45, 1.3, 0]} f={f} s={0.7} />
    </group>
    <group position={[-0.15, 3.0, -2.3]}>
      <C c="#ffffff" p={[0, 0, 0]} s={[0.3, 0.06, 0.3]} r={[Math.PI / 2, 0, 0]} />
      <B c="#2a2a33" p={[0.08, 0.05, 0.05]} s={[0.2, 0.04, 0.02]} r={[0, 0, f * 0.02]} />
      <B c="#2a2a33" p={[0, 0.1, 0.05]} s={[0.04, 0.22, 0.02]} r={[0, 0, -0.6]} />
    </group>
    <Sign text={sign} p={[0.15, 2.62, -2.05]} w={1.35} h={0.42} bg={TEAL_D} fg={LAMP} />
    <LampHang p={[-1.5, 2.95, -1.1]} f={f} fl={fl} /><LampHang p={[1.6, 2.95, -1.1]} f={f} fl={fl} />
    {fan && <Fan p={[2.15, 1.55, -0.9]} f={f} s={0.95} />}
    <Plant p={[-2.35, 0, -1.2]} f={f} s={1.05} />
    {/* bed */}
    <group position={[-1.55, 0, -1.55]}>
      <B c={WOOD_D} p={[0, 0.28, 0]} s={[1.7, 0.32, 0.85]} />
      <B c="#5b7fb5" p={[0, 0.52, 0]} s={[1.62, 0.18, 0.78]} />
      <B c="#ffffff" p={[-0.58, 0.66, 0]} s={[0.5, 0.16, 0.55]} r={[0, 0, 0.08]} />
      <B c={WOOD_D} p={[-0.88, 0.65, 0]} s={[0.1, 1.05, 0.85]} />
    </group>
  </group>);
const Lorong: React.FC<{f: number; sign: string; digits: string; fl?: boolean}> = ({f, sign, digits, fl}) => (<group>
  <Tex id="wall-lorong" p={[0, 1.9, -2.35]} s={[8.6, 3.8]} draw={wallPaint('#a8d8cc', TEAL, TEAL_D)} />
  <Floor id="floor-lorong" draw={tilePaint('#c8dcd4', '#7a9a8e')} />
  <B c={RED} p={[0, 0.03, -0.25]} s={[5.2, 0.05, 1.15]} />
  {[-2.15, -1.15, 1.55, 2.45].map((x, i) => <group key={i} position={[x, 0, -2.22]}>
    <B c={[TEAL, ORAN, '#5b7fb5', '#e85a7a'][i]} p={[0, 1.05, 0]} s={[0.82, 2.1, 0.09]} />
    <B c="#12283a" p={[0, 1.62, 0.06]} s={[0.5, 0.55, 0.03]} />
    <Glow c={LAMP} p={[0.3, 1.0, 0.08]} s={0.05} />
    <Sign text={String(i + 2)} p={[0, 2.28, 0.06]} w={0.34} h={0.3} bg="#ffffff" fg={TEAL_D} />
  </group>)}
  <Meter p={[0.55, 1.62, -2.05]} f={f} digits={digits} s={0.92} />
  <Cable a={[-2.6, 3.05, -2.15]} b={[0.55, 2.35, -2.05]} f={f} sag={0.22} />
  <Cable a={[0.55, 2.35, -2.05]} b={[2.7, 3.0, -2.15]} f={f} sag={0.2} c={RED} />
  <Sign text={sign} p={[-0.55, 2.78, -2.1]} w={1.5} h={0.44} bg={TEAL_D} fg={LAMP} />
  <LampHang p={[-1.7, 3.0, -1.0]} f={f} fl={fl} /><LampHang p={[1.85, 3.0, -1.0]} f={f} fl={fl} />
  <Plant p={[-2.5, 0, -1.1]} f={f} /><Plant p={[2.65, 0, -1.15]} f={f} s={0.9} />
  <B c={WOOD} p={[2.15, 0.32, -1.5]} s={[0.85, 0.1, 0.45]} />
  <Cooker p={[2.15, 0.38, -1.5]} f={f} s={0.6} steam={0.5} col={TEAL_L} />
</group>);
const Dapur: React.FC<{f: number; sign: string}> = ({f, sign}) => (<group>
  <Tex id="wall-dapur" p={[0, 1.9, -2.35]} s={[8.6, 3.8]} draw={wallPaint('#ffe9c8', ORAN, TEAL)} />
  <Floor id="floor-dapur" draw={tilePaint('#e8dcc8', '#b8a888')} />
  <B c={TEAL_L} p={[0, 0.03, -0.2]} s={[3.6, 0.05, 1.6]} />
  {/* counter + stove */}
  <group position={[0.55, 0, -1.75]}>
    <B c={TEAL} p={[0, 0.45, 0]} s={[2.5, 0.9, 0.75]} />
    <B c={CREAM} p={[0, 0.94, 0]} s={[2.6, 0.09, 0.85]} />
    <C c="#2a2a33" p={[-0.75, 1.02, 0]} s={[0.3, 0.07, 0.3]} />
    <Glow c={ORAN} p={[-0.75, 1.08, 0.1]} s={0.1 + 0.03 * Math.sin(f * 0.4)} />
    <C c="#9aa2ae" p={[-0.75, 1.22, 0]} s={[0.27, 0.3, 0.27]} />
    <Steam p={[-0.75, 1.42, 0.05]} f={f} big={0.9} />
    {[0.15, 0.55, 0.95].map((x, i) => <C key={i} c={[RED, LAMP, TEAL_L][i]} p={[x, 1.16, -0.12]} s={[0.11, 0.34, 0.11]} />)}
  </group>
  {/* hanging pans swaying */}
  <B c={WOOD_D} p={[-1.35, 2.45, -2.15]} s={[1.7, 0.07, 0.07]} />
  {[-1.95, -1.4, -0.85].map((x, i) => <group key={i} position={[x, 2.42, -2.1]} rotation={[0, 0, Math.sin(f * 0.09 + i * 2) * 0.16]}>
    <C c="#5a6a72" p={[0, -0.16, 0]} s={[0.025, 0.32, 0.025]} />
    <C c={['#9aa2ae', RED, TEAL_L][i]} p={[0, -0.52, 0]} s={[0.27, 0.07, 0.27]} r={[Math.PI / 2, 0, 0]} />
  </group>)}
  <group position={[1.95, 0, -1.9]}>
    <B c="#c8ced8" p={[0, 0.95, 0]} s={[0.85, 1.9, 0.6]} />
    <B c={TEAL_D} p={[0, 1.35, 0.32]} s={[0.85, 0.05, 0.03]} />
    <Sign text="JANGAN|AMBIL!" p={[0, 1.62, 0.33]} w={0.62} h={0.5} bg={LAMP} fg={RED} r={[0, 0, 0.06]} />
    <Glow c={RED} p={[-0.28, 1.05, 0.33]} s={0.05} />
  </group>
  <Sign text={sign} p={[-0.35, 2.95, -2.1]} w={1.55} h={0.44} bg={TEAL_D} fg={LAMP} />
  <LampHang p={[-1.6, 3.0, -1.0]} f={f} c={ORAN} /><LampHang p={[1.5, 3.0, -1.0]} f={f} c={ORAN} />
  <Fan p={[-2.25, 1.5, -0.95]} f={f} s={0.9} />
  <Plant p={[2.6, 0, -1.1]} f={f} />
  {/* table with plates fg */}
  <group position={[-1.75, 0, -0.85]}>
    <B c={WOOD} p={[0, 0.55, 0]} s={[1.15, 0.09, 0.7]} />
    {[[-0.48, -0.26], [0.48, -0.26], [-0.48, 0.26], [0.48, 0.26]].map(([x, z], i) =>
      <B key={i} c={WOOD_D} p={[x, 0.27, z]} s={[0.08, 0.55, 0.08]} />)}
    <C c="#ffffff" p={[-0.28, 0.64, 0]} s={[0.2, 0.05, 0.2]} /><C c="#ffffff" p={[0.3, 0.64, 0.08]} s={[0.2, 0.05, 0.2]} />
    <Steam p={[0, 0.7, 0.05]} f={f} big={0.55} n={5} />
  </group>
</group>);
const Sky: React.FC<{kind: 'day' | 'night' | 'golden'}> = ({kind}) => (<group>
  <Tex id={'sky-' + kind} p={[0, 3.4, -3.45]} s={[11, 4.6]} basic
    draw={kind === 'day' ? skyPaint('#1e8ad8', '#8fd4f0', '#e8f8d8') : kind === 'night' ? skyPaint('#0c1e3a', '#1c3a5e', '#2a5a6e', true) : skyPaint('#5a7ad8', '#f2a65a', '#ffd98a')} />
  {kind === 'day' && <><Glow c="#ffd98a" p={[2.7, 3.9, -3.3]} s={0.42} /><Glow c="#fff3c8" p={[2.7, 3.9, -3.25]} s={0.3} /></>}
  {kind === 'night' && <><Glow c="#fdf3d8" p={[-2.4, 3.8, -3.3]} s={0.3} /><Glow c="#0c1e3a" p={[-2.28, 3.88, -3.25]} s={0.26} /></>}
</group>);
const FgProps: React.FC<{f: number}> = ({f}) => (<group>
  <group position={[-1.15, -0.5, 1.25]}>
    <Cooker p={[0, 0, 0]} f={f} s={0.8} steam={0.35} col={TEAL_L} />
    <Plant p={[0.55, 0, 0.1]} f={f} s={0.6} />
  </group>
  <group position={[1.15, -0.5, 1.25]}>
    <B c={ORAN} p={[0, 0.3, 0]} s={[0.62, 0.6, 0.5]} r={[0, 0.3, 0]} />
    <B c={LAMP} p={[0.1, 0.72, 0]} s={[0.5, 0.28, 0.42]} r={[0, -0.2, 0.05]} />
    <Plant p={[-0.55, 0, 0.1]} f={f} s={0.58} />
  </group>
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t, lf} = shotAt(f);
  const ease = 1 - (1 - t) * (1 - t);
  const lidU = (lf % 48) / 48;
  const lid = Math.max(0, Math.min(1, (lidU - 0.2) / 0.3)) * (1 - Math.max(0, Math.min(1, (lidU - 0.8) / 0.18)));
  switch (name) {
    case 'kamarPadam': {
      const cx = -1.4 + ease * 1.75;
      return <group><Room f={f} sign="KAMAR 3" fl /><Torch x={cx} f={f} /><Papers f={f} /><FgProps f={f} /></group>; }
    case 'ecuNol':
      return <group>
        <Tex id="wall-ecu" p={[0, 1.9, -2.0]} s={[8.6, 3.8]} draw={wallPaint('#a8d8cc', TEAL, TEAL_D)} />
        <Floor id="floor-lorong" draw={tilePaint('#c8dcd4', '#7a9a8e')} />
        <Meter p={[0, 1.35, -0.7]} f={f} digits="0.00" s={1.25} sign="TIT TIT!" />
        <Cable a={[-2.4, 2.9, -1.2]} b={[0, 2.15, -0.7]} f={f} sag={0.3} r={0.05} />
        <Cable a={[0, 2.15, -0.7]} b={[2.4, 2.85, -1.2]} f={f} sag={0.28} c={RED} r={0.05} />
        <LampHang p={[-1.8, 3.0, -0.9]} f={f} fl /><LampHang p={[1.8, 3.0, -0.9]} f={f} fl />
        <FgProps f={f} />
      </group>;
    case 'siapaSedot': {
      const cx = lf < 40 ? -0.75 + (lf / 40) * 0.6 : -0.15 - ((lf - 40) / 40) * 0.5;
      return <group>
        <Lorong f={f} sign="SIAPA BOROS?" digits="12.40" fl />
        {/* giant magnifier sweeping the digits */}
        <group position={[cx + 0.85, 1.5 + Math.sin(f * 0.16) * 0.18, 0.05]} rotation={[0, 0, Math.sin(f * 0.13) * 0.25]}>
          <Tor c={ORAN} p={[0, 0, 0]} s={0.42} />
          <C c={WOOD_D} p={[-0.38, -0.42, 0]} s={[0.06, 0.62, 0.06]} r={[0, 0, 0.7]} />
          <Glow c="#bff0fa" p={[0.1, 0.12, 0.03]} s={0.09} />
        </group>
        <FgProps f={f} />
      </group>; }
    case 'mengakuLampu':
      return <group>
        <Room f={f} sign="CUMA LAMPU!" />
        {[-0.85, 0, 0.85].map((x, i) => <group key={i} position={[x + (i - 1) * 0.12, 1.72 + Math.abs(Math.sin(f * 0.3 + i * 2)) * 0.14, 0.12]}>
          <Cone c={LAMP} p={[0, 0.12, 0]} s={[0.24, 0.26, 0.24]} />
          <Glow c="#ffd98a" p={[0, -0.05, 0.04]} s={0.11} />
          <C c="#2a2a33" p={[0, -0.28, 0]} s={[0.035, 0.4, 0.035]} />
        </group>)}
        <FgProps f={f} />
      </group>;
    case 'tanggaSenter': {
      const cx = -1.35 + ease * 1.75;
      return <group>
        <Tex id="wall-tangga" p={[0, 1.9, -2.35]} s={[8.6, 3.8]} draw={wallPaint('#bfe8dc', TEAL_L, TEAL_D)} />
        <Floor id="floor-lorong" draw={tilePaint('#c8dcd4', '#7a9a8e')} />
        {Array.from({length: 7}, (_, i) => <B key={i} c={i % 2 ? TEAL : TEAL_L}
          p={[-1.9 + i * 0.62, 0.14 + i * 0.24, -1.65]} s={[0.66, 0.28 + i * 0.48, 0.95]} />)}
        <Cable a={[-2.2, 1.15, -1.15]} b={[2.2, 2.75, -1.15]} f={f} c={WOOD_D} sag={0.04} r={0.045} />
        {[-1.6, -0.4, 0.8, 1.9].map((x, i) => <C key={i} c={WOOD_D} p={[x, 0.75 + i * 0.42, -1.15]} s={[0.04, 1.1, 0.04]} />)}
        <Sign text="TANGGA" p={[0.9, 3.05, -2.1]} w={1.15} h={0.42} bg={TEAL_D} fg={LAMP} />
        <Sign text="HEMAT|LISTRIK!" p={[-1.95, 2.6, -2.28]} w={0.8} h={0.8} bg={LAMP} fg={TEAL_D} r={[0, 0, -0.05]} />
        <LampHang p={[1.9, 3.05, -1.0]} f={f} fl />
        <Plant p={[2.55, 0, -1.1]} f={f} />
        <Torch x={cx} f={f} />
        <FgProps f={f} />
      </group>; }
    case 'kabelParkir':
      return <group>
        <Sky kind="night" />
        <Floor id="floor-parkir" draw={floorPaint('#4a5a62', '#2e3a40')} />
        <B c="#e8eaf0" p={[0, 0.03, -0.3]} s={[6.4, 0.05, 0.28]} />
        <group position={[0.75, 0, -1.35]}>
          <C c={WOOD_D} p={[0, 1.7, 0]} s={[0.11, 3.4, 0.11]} />
          <B c={WOOD_D} p={[0, 3.15, 0]} s={[1.5, 0.12, 0.12]} />
          <Glow c="#ffd98a" p={[0.55, 2.95, 0.08]} s={0.14 * flick(f, 2)} />
          <Sign text="P" p={[0, 2.35, 0.1]} w={0.5} h={0.55} bg="#2a5f9a" fg="#ffffff" />
        </group>
        <Cable a={[-2.8, 3.25, -1.5]} b={[0.75, 3.15, -1.35]} f={f} sag={0.4} r={0.045} />
        <Cable a={[0.75, 3.15, -1.35]} b={[1.15, 0.45, -0.75]} f={f} sag={0.18} r={0.05} />
        <Motor f={f} z={-2.05} col={TEAL_L} speed={0.055} />
        <Motor f={f + 60} z={-2.45} col={ORAN} speed={0.04} dir={-1} />
        {[-2.05, -1.25, 1.85, 2.6].map((x, i) => <group key={i} position={[x, 0, -1.55]} rotation={[0, 0.25, 0]}>
          <B c={[RED, '#5b7fb5', LAMP, TEAL_L][i]} p={[0, 0.46, 0]} s={[0.9, 0.32, 0.28]} />
          <B c="#2a2a33" p={[-0.1, 0.7, 0]} s={[0.48, 0.11, 0.3]} />
          <C c="#1c1a22" p={[0.45, 0.25, 0]} s={[0.25, 0.09, 0.25]} r={[Math.PI / 2, 0, 0]} />
          <C c="#1c1a22" p={[-0.45, 0.25, 0]} s={[0.25, 0.09, 0.25]} r={[Math.PI / 2, 0, 0]} />
        </group>)}
        <Sign text="PARKIR KOS" p={[-1.55, 2.75, -2.2]} w={1.4} h={0.44} bg={TEAL_D} fg={LAMP} />
        <Torch x={-0.45} f={f} y={0.62} />
        <FgProps f={f} />
      </group>;
    case 'dapurRice':
      return <group>
        <Dapur f={f} sign="DAPUR BERSAMA" />
        <B c={WOOD} p={[0.12, 0.42, -0.55]} s={[1.05, 0.85, 0.8]} />
        <Cooker p={[0.12, 0.86, -0.55]} f={f} s={1.05} lid={lid * 1.9} steam={1.15} />
        <FgProps f={f} />
      </group>;
    case 'ecuNasi':
      return <group>
        <Dapur f={f} sign="MATANG SEJAK SORE" />
        <B c={WOOD} p={[0, 0.32, -0.55]} s={[1.7, 0.65, 1.0]} />
        <Cooker p={[0, 0.66, -0.55]} f={f} s={1.55} lid={1.75 + Math.sin(f * 0.1) * 0.12} steam={1.9} />
        {/* giant rice paddle stirring */}
        <group position={[0.42, 1.62, 0.05]} rotation={[0, 0, -0.7 + Math.sin(f * 0.22) * 0.45]}>
          <C c={WOOD} p={[0, 0.3, 0]} s={[0.045, 0.75, 0.045]} />
          <S c="#ffffff" p={[0, -0.18, 0]} s={[0.2, 0.26, 0.07]} />
        </group>
        <FgProps f={f} />
      </group>;
    case 'atapLari': {
      const cx = -1.4 + ease * 1.75;
      return <group>
        <Sky kind="day" />
        <Floor id="floor-atap" draw={floorPaint('#b8c4c8', '#7a8a90')} />
        <B c={TEAL} p={[0, 0.5, -2.5]} s={[7.5, 1.0, 0.4]} />
        <Laundry f={f} y={1.82} z={-1.55} />
        <Laundry f={f + 30} y={2.18} z={-2.15} seed={3} />
        <group position={[2.15, 0, -1.7]}>
          <C c="#2a5f9a" p={[0, 1.05, 0]} s={[0.62, 1.15, 0.62]} />
          <Cone c={TEAL_D} p={[0, 1.78, 0]} s={[0.7, 0.35, 0.7]} />
          <C c="#5a6a72" p={[-0.5, 0.5, 0.2]} s={[0.05, 1.0, 0.05]} />
        </group>
        <Cable a={[-2.7, 2.95, -1.9]} b={[0.6, 2.2, -1.5]} f={f} sag={0.35} r={0.05} />
        <Sign text="JEMURAN" p={[-1.35, 2.62, -2.2]} w={1.3} h={0.44} bg={TEAL_D} fg={LAMP} />
        <Plant p={[-2.45, 0, -1.0]} f={f} s={1.1} /><Plant p={[2.7, 0, -0.9]} f={f} />
        <FgProps f={f} />
      </group>; }
    case 'kabelAtap':
      return <group>
        <Sky kind="day" />
        <Floor id="floor-atap" draw={floorPaint('#b8c4c8', '#7a8a90')} />
        <B c={TEAL} p={[0, 0.45, -2.2]} s={[7.5, 0.9, 0.4]} />
        <Laundry f={f} y={2.35} z={-1.85} seed={2} />
        <Cable a={[-2.3, 3.15, -1.3]} b={[0, 2.05, -0.7]} f={f} sag={0.42} r={0.075} />
        <Cable a={[0, 2.05, -0.7]} b={[0.35, 0.25, -0.55]} f={f} sag={0.1} r={0.075} />
        <Glow c={LAMP} p={[0.35, 0.3, -0.45]} s={0.1 + 0.04 * Math.sin(f * 0.5)} />
        <Sign text="KABEL SIAPA?" p={[-1.15, 3.15, -2.0]} w={1.45} h={0.46} bg={RED} fg="#ffffff" r={[0, 0, Math.sin(f * 0.12) * 0.04]} />
        <Plant p={[2.35, 0, -1.1]} f={f} s={1.15} />
        <FgProps f={f} />
      </group>;
    case 'lariJalan':
      return <group>
        <Sky kind="day" />
        <Floor id="floor-jalan" draw={floorPaint('#8a9298', '#5a646a')} />
        <B c="#ffffff" p={[0, 0.03, -1.15]} s={[7, 0.05, 0.22]} />
        {[[-2.3, TEAL, 'KOS PUTRI'], [-0.55, ORAN, 'LAUNDRY'], [1.35, '#e85a7a', 'WARTEG'], [2.9, TEAL_L, 'FOTOKOPI']].map(([x, col, txt], i) =>
          <group key={i} position={[x as number, 0, -2.35]}>
            <B c="#fdf3d8" p={[0, 1.15, 0]} s={[1.55, 2.3, 0.5]} />
            <B c={col as string} p={[0, 2.45, 0.1]} s={[1.75, 0.34, 0.85]} r={[0.18, 0, 0]} />
            <B c="#12283a" p={[0, 0.85, 0.28]} s={[0.95, 1.5, 0.05]} />
            <Sign text={txt as string} p={[0, 2.02, 0.3]} w={1.35} h={0.4} bg={col as string} fg="#ffffff" />
          </group>)}
        <Flags f={f} y={3.25} z={-1.6} />
        <Motor f={f} z={-1.75} col={RED} speed={0.07} dir={-1} />
        <Motor f={f + 45} z={-2.1} col={TEAL_L} speed={0.05} />
        <Plant p={[-2.7, 0, -0.9]} f={f} s={1.2} />
        <FgProps f={f} />
      </group>;
    case 'beliToken':
      return <group>
        <Sky kind="day" />
        <Floor id="floor-jalan" draw={floorPaint('#c8b898', '#9a8668')} />
        <group position={[0.35, 0, -2.0]}>
          <B c="#fdf3d8" p={[0, 1.2, 0]} s={[3.6, 2.4, 0.5]} />
          <B c={ORAN} p={[0, 2.62, 0.25]} s={[4.0, 0.4, 1.15]} r={[0.22, 0, 0]} />
          <B c="#12283a" p={[-0.95, 0.95, 0.28]} s={[1.25, 1.7, 0.05]} />
          <Sign text="TOKEN LISTRIK" p={[0.25, 2.12, 0.32]} w={2.0} h={0.52} bg={TEAL_D} fg={LAMP} />
          {[0.75, 1.15, 1.55].map((x, i) => <B key={i} c={[RED, LAMP, TEAL_L][i]} p={[x, 1.25, 0.3]} s={[0.3, 0.75, 0.06]} />)}
        </group>
        <B c={WOOD} p={[0.55, 0.5, -0.95]} s={[1.7, 0.12, 0.75]} />
        {[[-0.7, -0.28], [0.7, -0.28], [-0.7, 0.28], [0.7, 0.28]].map(([x, z], i) =>
          <B key={i} c={WOOD_D} p={[0.55 + x, 0.25, -0.95 + z]} s={[0.09, 0.5, 0.09]} />)}
        {/* giant token card hawked high */}
        <group position={[0.55, 1.85 + Math.abs(Math.sin(f * 0.28)) * 0.16, -0.15]} rotation={[0, Math.sin(f * 0.18) * 0.3, Math.sin(f * 0.22) * 0.12]}>
          <B c={LAMP} p={[0, 0, 0]} s={[0.72, 0.48, 0.04]} />
          <Sign text="TOKEN|20.000" p={[0, 0, 0.04]} w={0.66} h={0.42} bg={LAMP} fg={TEAL_D} />
        </group>
        <Flags f={f} y={3.15} z={-1.45} />
        <Motor f={f + 20} z={-2.6} col="#5b7fb5" speed={0.045} />
        <Plant p={[-2.4, 0, -1.0]} f={f} s={1.1} /><Plant p={[2.55, 0, -1.0]} f={f} />
        <FgProps f={f} />
      </group>;
    case 'ecuStruk':
      return <group>
        <Tex id="wall-warung" p={[0, 1.9, -2.1]} s={[8.6, 3.8]} draw={wallPaint('#ffe9c8', ORAN, TEAL)} />
        <Floor id="floor-jalan" draw={floorPaint('#c8b898', '#9a8668')} />
        <B c={WOOD} p={[0, 0.38, -0.6]} s={[2.4, 0.76, 1.1]} />
        <group position={[-0.25, 1.35, -0.6]} rotation={[0, Math.sin(f * 0.14) * 0.16, Math.sin(f * 0.18) * 0.07]}>
          <Tex id="struk" p={[0, 0, 0]} s={[1.05, 1.35]} draw={receiptTex} basic />
          <B c="#ffffff" p={[0, 0, -0.03]} s={[1.08, 1.38, 0.03]} />
        </group>
        <group position={[0.7, 1.15 + Math.abs(Math.sin(f * 0.3)) * 0.14, -0.35]} rotation={[0, -0.25, Math.sin(f * 0.24) * 0.14]}>
          <B c={LAMP} p={[0, 0, 0]} s={[0.78, 0.52, 0.04]} />
          <Sign text="TOKEN" p={[0, 0, 0.04]} w={0.7} h={0.34} bg={LAMP} fg={TEAL_D} />
        </group>
        <Glow c="#7ec83a" p={[0.85, 1.62, -0.3]} s={flick(f, 3) > 0.5 ? 0.09 : 0.04} />
        <Flags f={f} y={3.05} z={-1.5} />
        <FgProps f={f} />
      </group>;
    case 'lompatKasur':
      return <group>
        <Room f={f} sign="PAGI!" />
        <group position={[-0.85, 0.75 + Math.abs(Math.sin(f * 0.2)) * 0.35, -0.7]} rotation={[Math.sin(f * 0.16) * 0.3, 0.4, Math.sin(f * 0.2) * 0.35]}>
          <B c="#e85a7a" p={[0, 0, 0]} s={[1.15, 0.14, 0.8]} />
          <B c={LAMP} p={[0.15, 0.1, 0]} s={[0.8, 0.1, 0.6]} />
        </group>
        <Sign text="TIT TIT!" p={[1.15, 2.5, -1.9]} w={1.15} h={0.46} bg={RED} fg="#ffffff" r={[0, 0, Math.sin(f * 0.3) * 0.09]} />
        <Papers f={f} n={5} />
        <FgProps f={f} />
      </group>;
    case 'ecuTit':
      return <group>
        <Tex id="wall-ecu" p={[0, 1.9, -2.0]} s={[8.6, 3.8]} draw={wallPaint('#a8d8cc', TEAL, TEAL_D)} />
        <Floor id="floor-lorong" draw={tilePaint('#c8dcd4', '#7a9a8e')} />
        <Meter p={[0, 1.35, -0.7]} f={f} digits="0.85" s={1.25} sign="TIT TIT!" />
        <Cable a={[-2.4, 2.9, -1.2]} b={[0, 2.15, -0.7]} f={f} sag={0.3} r={0.05} />
        <Cable a={[0, 2.15, -0.7]} b={[2.4, 2.85, -1.2]} f={f} sag={0.28} c={RED} r={0.05} />
        <LampHang p={[-1.8, 3.0, -0.9]} f={f} fl /><LampHang p={[1.8, 3.0, -0.9]} f={f} fl />
        <FgProps f={f} />
      </group>;
    case 'bukaKamar':
      return <group>
        <Room f={f} sign="KAMAR UJUNG" wall="#ffe0c8" stripe={ORAN} />
        <group position={[-1.95, 0, -1.35]} rotation={[0, -0.85 + Math.sin(f * 0.1) * 0.1, 0]}>
          <B c={ORAN} p={[0.45, 1.05, 0]} s={[0.9, 2.1, 0.08]} />
          <Glow c={LAMP} p={[0.78, 1.0, 0.08]} s={0.06} />
        </group>
        <B c={WOOD} p={[0.62, 0.4, -0.95]} s={[1.5, 0.8, 0.8]} />
        <Cooker p={[0.35, 0.82, -0.95]} f={f} s={1.05} lid={lid * 1.7} steam={1.4} />
        <Cooker p={[0.95, 0.82, -1.05]} f={f + 15} s={0.9} lid={1.2} steam={1.1} col={TEAL_L} />
        <Cable a={[0.35, 1.0, -1.25]} b={[2.4, 2.7, -1.9]} f={f} sag={0.3} r={0.045} />
        <Cable a={[0.95, 1.0, -1.3]} b={[-0.6, 2.85, -1.9]} f={f} sag={0.26} c={RED} r={0.045} />
        <FgProps f={f} />
      </group>;
    case 'tigaCooker':
      return <group>
        <Room f={f} sign="3 RICE COOKER!" wall="#ffe0c8" stripe={ORAN} />
        <B c={WOOD} p={[0, 0.34, -0.6]} s={[2.7, 0.68, 1.05]} />
        <Cooker p={[-0.85, 0.7, -0.6]} f={f} s={1.18} lid={1.65 + Math.sin(f * 0.11) * 0.14} steam={1.05} col={ORAN} />
        <Cooker p={[0, 0.7, -0.68]} f={f + 12} s={1.28} lid={lid * 1.9} steam={1.2} col={RED} />
        <Cooker p={[0.85, 0.7, -0.6]} f={f + 24} s={1.18} lid={1.5 + Math.cos(f * 0.13) * 0.14} steam={1.05} col={TEAL_L} />
        <Cable a={[-0.85, 0.95, -0.95]} b={[0, 1.05, -1.0]} f={f} sag={0.16} r={0.05} />
        <Cable a={[0, 1.05, -1.0]} b={[0.85, 0.95, -0.95]} f={f} sag={0.16} c={RED} r={0.05} />
        <Cable a={[0, 1.05, -1.0]} b={[0.2, 2.9, -1.9]} f={f} sag={0.2} r={0.055} />
        <FgProps f={f} />
      </group>;
    case 'adukMie':
      return <group>
        <Room f={f} sign="MIE INSTAN" wall="#ffe0c8" stripe={ORAN} />
        <B c={WOOD} p={[0.4, 0.4, -0.55]} s={[1.35, 0.8, 0.9]} />
        <C c="#9aa2ae" p={[0.4, 1.02, -0.55]} s={[0.44, 0.42, 0.44]} />
        <S c={LAMP} p={[0.4, 1.26, -0.55]} s={[0.4, 0.13, 0.4]} />
        <Steam p={[0.4, 1.35, -0.45]} f={f} big={1.6} n={10} />
        {/* noodles lifted high, swinging */}
        <group position={[0.32, 1.75 + Math.sin(f * 0.24) * 0.16, -0.35]} rotation={[0, 0, Math.sin(f * 0.24) * 0.3]}>
          {[0, 1, 2, 3].map((i) => <C key={i} c={LAMP} p={[-0.12 + i * 0.08, -0.28, 0]} s={[0.028, 0.58, 0.028]} r={[0, 0, Math.sin(f * 0.3 + i) * 0.16]} />)}
          <C c={WOOD_D} p={[0.18, 0.22, 0]} s={[0.03, 0.65, 0.03]} r={[0, 0, -0.7]} />
        </group>
        <Cooker p={[1.35, 0.82, -1.15]} f={f} s={0.85} lid={1.3} steam={1.0} />
        <FgProps f={f} />
      </group>;
    case 'mandiHangat':
      return <group>
        <Tex id="wall-mandi" p={[0, 1.9, -2.35]} s={[8.6, 3.8]} draw={tilePaint('#a8d8e8', '#5a9ab8')} />
        <Floor id="floor-mandi" draw={tilePaint('#8ab8cc', '#4a7a94')} />
        <B c="#2a5f9a" p={[0, 0.03, -0.2]} s={[3.4, 0.05, 1.6]} />
        <group position={[0.75, 0, -1.15]}>
          <C c={ORAN} p={[0, 0.42, 0]} s={[0.52, 0.84, 0.52]} />
          <C c="#bff0fa" p={[0, 0.86, 0]} s={[0.47, 0.07, 0.47]} />
          <Steam p={[0, 0.95, 0.05]} f={f} big={1.5} n={10} />
        </group>
        <Cooker p={[1.75, 0, -1.5]} f={f} s={0.95} lid={1.55} steam={1.2} col={RED} />
        {/* giant dipper scooping + water splash */}
        <group position={[0.15, 1.35 + Math.sin(f * 0.26) * 0.28, -0.3]} rotation={[0, 0, -0.9 + Math.sin(f * 0.26) * 0.65]}>
          <C c={WOOD} p={[0.3, 0, 0]} s={[0.04, 0.7, 0.04]} r={[0, 0, Math.PI / 2]} />
          <S c={TEAL_L} p={[-0.15, 0, 0]} s={[0.24, 0.17, 0.24]} />
          <S c="#bff0fa" p={[-0.15, 0.1, 0.03]} s={[0.2, 0.08, 0.2]} />
        </group>
        {Array.from({length: 9}, (_, i) => { const u = (f * 0.03 + i / 9) % 1;
          return <Glow key={i} c="#bff0fa" p={[-0.35 + u * 0.9, 1.55 - u * u * 1.15, -0.15]} s={0.05 + u * 0.04} />; })}
        <Sign text="AIR HANGAT" p={[-0.75, 2.8, -2.1]} w={1.4} h={0.44} bg="#2a5f9a" fg="#ffffff" />
        <B c="#e85a7a" p={[-1.95, 1.75, -2.15]} s={[0.55, 1.05, 0.05]} r={[0, 0, Math.sin(f * 0.1) * 0.07]} />
        <B c={LAMP} p={[-1.3, 1.85, -2.15]} s={[0.45, 0.85, 0.05]} r={[0, 0, -Math.sin(f * 0.12) * 0.07]} />
        <LampHang p={[1.7, 3.0, -1.0]} f={f} c="#2a5f9a" />
        <FgProps f={f} />
      </group>;
    case 'ibuDatang': {
      const cx = -1.35 + ease * 1.05;
      return <group>
        <Sky kind="golden" />
        <Floor id="floor-pos" draw={floorPaint('#c8a878', '#9a7a52')} />
        <group position={[0.55, 0, -2.25]}>
          <B c="#fdf3d8" p={[0, 1.25, 0]} s={[4.4, 2.5, 0.5]} />
          <B c={TEAL_D} p={[0, 2.72, 0.3]} s={[4.9, 0.42, 1.5]} r={[0.2, 0, 0]} />
          <B c="#12283a" p={[-1.25, 1.0, 0.28]} s={[1.1, 1.85, 0.05]} />
          <B c="#bff0fa" p={[0.85, 1.55, 0.28]} s={[1.25, 1.05, 0.05]} />
          <Sign text="POS IBU KOS" p={[0.15, 2.18, 0.34]} w={1.9} h={0.5} bg={TEAL_D} fg={LAMP} />
        </group>
        <Flags f={f} y={3.3} z={-1.55} />
        <Plant p={[-2.45, 0, -1.05]} f={f} s={1.25} /><Plant p={[2.65, 0, -1.05]} f={f} s={1.15} />
        {/* giant ledger carried high */}
        <group position={[cx + 0.42, 1.32 + Math.abs(Math.sin(f * 0.34)) * 0.08, 0.1]} rotation={[0, -0.2, Math.sin(f * 0.2) * 0.1]}>
          <B c={RED} p={[0, 0, -0.04]} s={[0.66, 0.86, 0.09]} />
          <Tex id="buku-kecil" p={[0, 0, 0.02]} s={[0.59, 0.79]} draw={ledgerTex} basic />
        </group>
        <Motor f={f + 30} z={-2.75} col={ORAN} speed={0.04} dir={-1} />
        <FgProps f={f} />
      </group>; }
    case 'ecuBuku':
      return <group>
        <Tex id="wall-pos" p={[0, 1.9, -2.1]} s={[8.6, 3.8]} draw={wallPaint('#ffe9c8', TEAL_L, TEAL_D)} />
        <Floor id="floor-pos" draw={floorPaint('#c8a878', '#9a7a52')} />
        <B c={WOOD} p={[0, 0.36, -0.6]} s={[2.5, 0.72, 1.15]} />
        <group position={[0, 1.32, -0.6]} rotation={[0, Math.sin(f * 0.13) * 0.15, Math.sin(f * 0.3) * 0.045]}>
          <B c={RED} p={[0, 0, -0.05]} s={[1.28, 1.58, 0.1]} />
          <Tex id="buku-besar" p={[0, 0, 0.02]} s={[1.16, 1.46]} draw={ledgerTex} basic />
          <B c={CREAM} p={[0.52, 0.55, 0.06]} s={[0.34, 0.5, 0.02]} r={[0, Math.sin(f * 0.35) * 0.5, 0.2]} />
        </group>
        <Sign text="BAYAR YA!" p={[1.45, 2.55, -1.8]} w={1.15} h={0.44} bg={RED} fg="#ffffff" r={[0, 0, Math.sin(f * 0.2) * 0.06]} />
        <Plant p={[-2.2, 0, -1.0]} f={f} s={1.15} />
        <FgProps f={f} />
      </group>;
    case 'dapurAwet':
      return <group>
        <Dapur f={f} sign="TOKEN AWET!" />
        <B c={WOOD} p={[0, 0.4, -1.15]} s={[1.2, 0.8, 0.85]} />
        <Cooker p={[0, 0.82, -1.15]} f={f} s={1.1} lid={0.25 + Math.sin(f * 0.12) * 0.1} steam={0.8} col={TEAL_L} />
        <Papers f={f} n={6} />
        <FgProps f={f} />
      </group>;
    case 'tidurNyenyak':
      return <group>
        <Room f={f} sign="TIDUR NYENYAK" />
        <group position={[-0.35, 1.05 + Math.sin(f * 0.14) * 0.22, -0.75]} rotation={[Math.sin(f * 0.12) * 0.25, 0.3, Math.sin(f * 0.15) * 0.3]}>
          <B c="#5b7fb5" p={[0, 0, 0]} s={[1.25, 0.15, 0.85]} />
          <B c={CREAM} p={[0.18, 0.11, 0]} s={[0.85, 0.1, 0.62]} />
        </group>
        <Sign text="Z Z Z" p={[1.25, 2.65, -1.95]} w={0.95} h={0.44} bg={TEAL_D} fg={LAMP} r={[0, 0, Math.sin(f * 0.1) * 0.06]} />
        <FgProps f={f} />
      </group>;
    case 'dengarTit':
      return <group>
        <Dapur f={f} sign="TIT TIT!" />
        <B c={WOOD} p={[0, 0.52, -0.75]} s={[2.5, 0.11, 0.85]} />
        {[-0.85, 0, 0.85].map((x, i) => <group key={i}>
          <C c="#ffffff" p={[x, 0.62 + (lf > s.len * 0.45 ? Math.abs(Math.sin(f * 0.4 + i)) * 0.07 : 0), -0.7]} s={[0.23, 0.06, 0.23]} />
          <S c={LAMP} p={[x, 0.68, -0.7]} s={[0.17, 0.07, 0.17]} />
          <Steam p={[x, 0.75, -0.62]} f={f + i * 9} big={0.6} n={5} />
        </group>)}
        <FgProps f={f} />
      </group>;
    case 'akhirLari':
      return <group>
        <Lorong f={f} sign="METERAN BERSAMA" digits="8.40" fl />
        <FgProps f={f} />
      </group>;
    default:
      return <group><Room f={f} sign="KOS" /><FgProps f={f} /></group>;
  }
};
export const SetAfter: React.FC<P> = () => null;
