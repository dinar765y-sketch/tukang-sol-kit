// Set: one shared stage redressed per shot into 15 visual backgrounds with distinct fingerprints
// (palette/architecture/floor/hero props/int-ext/scale) — magenta + leaf-green morning kampung-market.
// Pasar pagi (stalls, dawn sky) != pasar senja (string lights, magenta dusk) != warung kopi (cart,
// stools, kettle) != rumah pelanggan (sofa interior) != rumah misterius (bottle shelf dusk) !=
// puskesmas (white-green, cross). Dense layered sets, hero signs centred with margin, foreground
// filling the bottom band, secondary motion every shot. Kit primitives + canvas textures only.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '22_penjual_jamu/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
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
const MAG = '#c2185b', MAG2 = '#e0507a', LEAF = '#2e7d32', LEAF2 = '#43a047', CREAM = '#fdf3e0', WOOD = '#7a4a22', DWOOD = '#5a3616';
const BOTTLE_COLS = ['#f39c12', '#e8dcc0', '#f2c230', '#33691e', '#c2185b', '#8e24aa', '#fb8c00', '#558b2f'];

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = MAG, fg = '#fff4d6', r}) => {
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
const wallTex = (base: string, stripe: string, tile: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 86) { g.fillStyle = stripe; g.globalAlpha = 0.32; g.fillRect(x, 0, 34, h * 0.72); g.globalAlpha = 1; }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(60,30,40,${0.04 + R(i) * 0.08})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h * 0.7, 24 + R(i + 9) * 80, 10 + R(i + 3) * 30, 0, 0, 7); g.fill(); }
  g.fillStyle = tile; g.fillRect(0, h * 0.72, w, h * 0.28);
  g.strokeStyle = 'rgba(255,244,214,.5)'; g.lineWidth = 4;
  for (let x = 0; x <= w; x += 86) { g.beginPath(); g.moveTo(x, h * 0.72); g.lineTo(x, h); g.stroke(); }
  g.beginPath(); g.moveTo(0, h * 0.86); g.lineTo(w, h * 0.86); g.stroke();
};
const skyTex = (top: string, mid: string, bot: string) => (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(0.6, mid); gr.addColorStop(1, bot);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.85)';
  for (let i = 0; i < 6; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.4, s = 36 + R(i + 7) * 60;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.32, 0, 0, 7); g.fill(); } }
};
const tiles = (c1: string, c2: string, line: string, n = 9) => (g: G, w: number, h: number) => {
  const tw = w / n, rows = Math.round(n * h / w), th = h / rows;
  for (let y = 0; y < rows; y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? c1 : c2; g.fillRect(x * tw, y * th, tw, th);
    g.fillStyle = `rgba(0,0,0,${R(x * 13 + y * 29) * 0.09})`; g.fillRect(x * tw, y * th, tw, th); }
  g.strokeStyle = line; g.lineWidth = 3;
  for (let x = 0; x <= n; x++) { g.beginPath(); g.moveTo(x * tw, 0); g.lineTo(x * tw, h); g.stroke(); }
  for (let y = 0; y <= rows; y++) { g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
};
const earthTex = (c1: string, c2: string) => (g: G, w: number, h: number) => {
  g.fillStyle = c1; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { g.fillStyle = i % 3 ? c2 : 'rgba(255,255,255,.14)'; g.globalAlpha = 0.25 + R(i) * 0.5;
    g.beginPath(); g.ellipse(R(i + 5) * w, R(i + 31) * h, 8 + R(i + 2) * 42, 4 + R(i + 7) * 16, R(i) * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1;
};
const bukuTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#fdf6e0'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#e8d9b0'; g.fillRect(w / 2 - 6, 0, 12, h);
  g.strokeStyle = MAG; g.lineWidth = 14; g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = '#3a2c1c'; g.textAlign = 'center'; g.font = `bold ${h * 0.062}px Georgia,serif`;
  g.fillText('BUKU PELANGGAN', w / 2, h * 0.1, w * 0.8);
  const rows = ['GURU SERAK', 'MONTIR PEGAL', 'NENEK SUSAH TIDUR', 'PETANI LELAH', 'WARUNG: PEGAL'];
  g.textAlign = 'left';
  rows.forEach((r, i) => { const y = h * (0.24 + i * 0.11);
    g.fillStyle = '#3a2c1c'; g.font = `bold ${h * 0.042}px Georgia,serif`; g.fillText(r, w * 0.07, y, w * 0.4);
    g.fillStyle = LEAF; g.font = `bold ${h * 0.05}px Georgia,serif`; g.fillText('✓', w * 0.44, y); });
  g.fillStyle = MAG; g.textAlign = 'center'; g.font = `bold ${h * 0.052}px Georgia,serif`;
  g.fillText('PRIA MISTERIUS', w * 0.75, h * 0.3, w * 0.42);
  g.font = `bold ${h * 0.3}px Georgia,serif`; g.fillText('?', w * 0.75, h * 0.66);
  g.fillStyle = '#8a7a5a'; g.font = `italic ${h * 0.045}px Georgia,serif`;
  g.fillText('(kosong)', w * 0.75, h * 0.82);
};
const hasilTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#fdf6e0'; g.fillRect(0, 0, w, h);
  g.strokeStyle = LEAF; g.lineWidth = 14; g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = '#24402a'; g.textAlign = 'center';
  g.font = `bold ${h * 0.085}px Georgia,serif`; g.fillText('HASIL PEMERIKSAAN', w / 2, h * 0.16, w * 0.86);
  g.font = `${h * 0.06}px Georgia,serif`; g.fillStyle = '#5a6a5a';
  g.fillText('racikan jamu keliling', w / 2, h * 0.27, w * 0.8);
  ['kunyit asam .... bersih', 'beras kencur ... bersih', 'jamu pahit ..... bersih'].forEach((r, i) => {
    g.font = `${h * 0.055}px Georgia,serif`; g.fillStyle = '#3a4a3a'; g.fillText(r, w / 2, h * (0.42 + i * 0.11), w * 0.84); });
  g.save(); g.translate(w * 0.5, h * 0.86); g.rotate(-0.1);
  g.strokeStyle = LEAF; g.lineWidth = 9; g.strokeRect(-w * 0.26, -h * 0.07, w * 0.52, h * 0.14);
  g.fillStyle = LEAF; g.font = `bold ${h * 0.095}px Georgia,serif`; g.fillText('AMAN ✓', 0, h * 0.035); g.restore();
};
// ---------- shared props ----------
const Steam: React.FC<{p: V; f: number; n?: number; big?: number}> = ({p, f, n = 6, big = 1}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => { const u = ((f * 0.014 + i / n) % 1);
    return <Glow key={i} c="#ffffff" p={[Math.sin(f * 0.07 + i * 2.1) * 0.09 * big, u * 0.6 * big, 0.03]} s={(0.032 + u * 0.07) * big} />; })}
</group>);
const Flame: React.FC<{p: V; f: number; s?: number}> = ({p, f, s = 1}) => (<group position={p} scale={[s, s * (1 + 0.22 * Math.sin(f * 0.55)), s]}>
  <Cone c="#e85a24" p={[0, 0.09, 0]} s={[0.13, 0.24, 0.13]} />
  <Cone c="#f2a81e" p={[0.03, 0.07, 0.03]} s={[0.09, 0.18, 0.09]} />
  <Glow c="#ffd98a" p={[0, 0.05, 0.05]} s={0.055} />
</group>);
const Bottle: React.FC<{p: V; c: string; s?: number; r?: V}> = ({p, c, s = 1, r}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <C c={c} p={[0, 0.14, 0]} s={[0.075, 0.28, 0.075]} />
  <C c={c} p={[0, 0.32, 0]} s={[0.035, 0.1, 0.035]} />
  <C c={DWOOD} p={[0, 0.39, 0]} s={[0.04, 0.05, 0.04]} />
  <B c={CREAM} p={[0, 0.14, 0.072]} s={[0.09, 0.12, 0.012]} />
</group>);
const Bakul: React.FC<{p: V; s?: number; r?: V; empty?: boolean}> = ({p, s = 1, r, empty = false}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <C c="#a8703a" p={[0, 0.26, 0]} s={[0.42, 0.52, 0.42]} />
  <C c="#8a5a2e" p={[0, 0.5, 0]} s={[0.45, 0.07, 0.45]} />
  {[0.12, 0.3, 0.44].map((y, i) => <Tor key={i} c="#6e4520" p={[0, y, 0]} s={0.43} r={[Math.PI / 2, 0, 0]} />)}
  <B c={MAG2} p={[0, 0.3, 0.4]} s={[0.55, 0.42, 0.04]} r={[0.12, 0, 0.04]} />
  {!empty && BOTTLE_COLS.map((c, i) => <Bottle key={i} c={c} s={0.92}
    p={[-0.27 + (i % 4) * 0.18, 0.48, -0.14 + Math.floor(i / 4) * 0.26]} r={[0, 0, (i % 3 - 1) * 0.07]} />)}
  <Tor c={DWOOD} p={[0, 0.62, 0]} s={0.34} r={[0, 0, 0]} />
</group>);
const Gelas: React.FC<{p: V; c?: string; s?: number; f?: number}> = ({p, c = '#33691e', s = 1, f}) => (<group position={p} scale={[s, s, s]}>
  <C c="#e8f2f0" p={[0, 0, 0]} s={[0.11, 0.2, 0.11]} />
  <C c={c} p={[0, 0.02, 0]} s={[0.095, 0.15, 0.095]} />
  <C c="#fdf6e0" p={[0, 0.11, 0]} s={[0.1, 0.03, 0.1]} />
  {f !== undefined && <Steam p={[0, 0.16, 0]} f={f} n={4} big={0.55} />}
</group>);
const PotJamu: React.FC<{p: V; f: number; big?: number}> = ({p, f, big = 1}) => (<group position={p} scale={[big, big, big]}>
  <B c="#4a4a58" p={[0, -0.42, 0]} s={[0.72, 0.22, 0.6]} />
  <Flame p={[-0.15, -0.32, 0.1]} f={f} /><Flame p={[0.15, -0.32, 0.1]} f={f + 7} />
  <C c="#37474f" p={[0, 0, 0]} s={[0.36, 0.44, 0.36]} />
  <C c="#f39c12" p={[0, 0.24, 0]} s={[0.32, 0.04, 0.32]} />
  {[[-0.15, 0.08], [0.12, -0.1], [0.18, 0.14]].map(([x, z], i) =>
    <Glow key={i} c={i % 2 ? '#fb8c00' : '#ffd54f'} p={[x, 0.28 + 0.02 * Math.sin(f * 0.3 + i * 2), z]} s={0.045} />)}
  <Steam p={[0, 0.32, 0]} f={f} big={1.2} />
  <C c={WOOD} p={[0.24, 0.44, 0.05]} s={[0.03, 0.58, 0.03]} r={[0, 0, -0.55]} />
  <Tor c="#263238" p={[-0.39, 0.1, 0]} s={0.09} r={[0, Math.PI / 2, 0]} />
  <Tor c="#263238" p={[0.39, 0.1, 0]} s={0.09} r={[0, Math.PI / 2, 0]} />
</group>);
const ShelfBottles: React.FC<{p: V; rows?: number; w?: number}> = ({p, rows = 3, w = 1.5}) => (<group position={p}>
  {Array.from({length: rows}, (_, r) => <group key={r} position={[0, r * 0.52, 0]}>
    <B c={WOOD} p={[0, 0, 0]} s={[w, 0.06, 0.34]} />
    {Array.from({length: 6}, (_, i) => <Bottle key={i} c={BOTTLE_COLS[(i + r * 3) % 8]} s={0.95}
      p={[-w / 2 + 0.16 + i * (w - 0.32) / 5, 0.03, 0.02]} />)}
  </group>)}
  <B c={DWOOD} p={[-w / 2, rows * 0.26 - 0.26, -0.05]} s={[0.07, rows * 0.52 + 0.3, 0.3]} />
  <B c={DWOOD} p={[w / 2, rows * 0.26 - 0.26, -0.05]} s={[0.07, rows * 0.52 + 0.3, 0.3]} />
</group>);
const Krat: React.FC<{p: V; veg?: string; r?: V}> = ({p, veg = LEAF2, r}) => (<group position={p} rotation={r}>
  <B c="#a8703a" p={[0, 0.24, 0]} s={[0.68, 0.48, 0.55]} />
  {[0.1, 0.26, 0.42].map((y, i) => <B key={i} c="#6e4520" p={[0, y, 0.29]} s={[0.68, 0.05, 0.03]} />)}
  {Array.from({length: 7}, (_, i) => <S key={i} c={i % 3 ? veg : '#e85a24'}
    p={[-0.22 + (i % 3) * 0.22, 0.55, -0.13 + Math.floor(i / 3) * 0.22]} s={[0.13, 0.11, 0.13]} />)}
</group>);
const Stall: React.FC<{p: V; c1: string; f: number; flip?: boolean}> = ({p, c1, f, flip = false}) => (<group position={p}>
  <B c={WOOD} p={[0, 0.45, 0]} s={[1.9, 0.9, 0.7]} />
  <B c={DWOOD} p={[0, 0.93, 0]} s={[2.05, 0.07, 0.85]} />
  {[-0.9, 0.9].map((x, i) => <C key={i} c={DWOOD} p={[x, 1.35, 0.3]} s={[0.04, 1.9, 0.04]} />)}
  {Array.from({length: 6}, (_, i) => <B key={i} c={i % 2 ? CREAM : c1}
    p={[-0.85 + i * 0.34, 2.28 + Math.sin(f * 0.05 + i) * 0.012, 0.12]} s={[0.34, 0.05, 1.15]} r={[0.38, 0, 0]} />)}
  {[-0.55, 0, 0.55].map((x, i) => <Krat key={i} p={[x, 0.82, 0.12]} veg={[LEAF2, '#f39c12', MAG2][i]} />)}
  <Bottle c={BOTTLE_COLS[flip ? 3 : 0]} p={[flip ? -0.8 : 0.8, 0.97, -0.2]} />
</group>);
const Tree: React.FC<{p: V; f: number; s?: number}> = ({p, f, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <C c={DWOOD} p={[0, 0.8, 0]} s={[0.14, 1.6, 0.14]} r={[0, 0, 0.06]} />
  {[[0, 2.0, 0, 0.85], [-0.55, 1.65, 0.1, 0.6], [0.55, 1.7, -0.05, 0.65], [0.1, 2.45, 0, 0.6]].map(([x, y, z, r], i) =>
    <S key={i} c={i % 2 ? LEAF : LEAF2} p={[x + Math.sin(f * 0.04 + i * 2) * 0.03, y, z]} s={[r, r * 0.82, r]} />)}
  {[[-0.4, 1.9], [0.35, 2.2], [0.6, 1.6]].map(([x, y], i) => <Glow key={i} c={MAG2} p={[x, y, 0.55]} s={0.06} />)}
</group>);
const House: React.FC<{p: V; wall: string; roof: string; door?: boolean; w?: number}> = ({p, wall, roof, door = true, w = 2.6}) => (<group position={p}>
  <B c={wall} p={[0, 1.15, 0]} s={[w, 2.3, 0.5]} />
  <B c={roof} p={[-w / 4 - 0.08, 2.62, 0]} s={[w / 2 + 0.55, 0.12, 0.95]} r={[0, 0, 0.52]} />
  <B c={roof} p={[w / 4 + 0.08, 2.62, 0]} s={[w / 2 + 0.55, 0.12, 0.95]} r={[0, 0, -0.52]} />
  {door && <><B c={DWOOD} p={[0.35, 0.85, 0.28]} s={[0.72, 1.7, 0.08]} />
    <Glow c="#f2c230" p={[0.62, 0.85, 0.34]} s={0.045} /></>}
  <group position={[-w / 2 + 0.55, 1.45, 0.28]}>
    <B c={DWOOD} p={[0, 0, 0]} s={[0.78, 0.95, 0.08]} />
    <mesh position={[0, 0, 0.05]}><planeGeometry args={[0.64, 0.81]} /><meshBasicMaterial color="#ffca7a" toneMapped={false} /></mesh>
    <B c={DWOOD} p={[0, 0, 0.08]} s={[0.05, 0.81, 0.04]} /><B c={DWOOD} p={[0, 0, 0.08]} s={[0.64, 0.05, 0.04]} />
  </group>
</group>);
const Fence: React.FC<{p: V; w?: number; c?: string}> = ({p, w = 4.4, c = CREAM}) => (<group position={p}>
  {Array.from({length: Math.floor(w / 0.34)}, (_, i) => <B key={i} c={c}
    p={[-w / 2 + 0.17 + i * 0.34, 0.42, 0]} s={[0.16, 0.84, 0.05]} r={[0, 0, (i % 3 - 1) * 0.02]} />)}
  <B c={c} p={[0, 0.62, -0.04]} s={[w, 0.09, 0.04]} /><B c={c} p={[0, 0.24, -0.04]} s={[w, 0.09, 0.04]} />
</group>);
const Jemuran: React.FC<{p: V; f: number; w?: number}> = ({p, f, w = 3.6}) => (<group position={p}>
  <B c="#5a4028" p={[0, 0, 0]} s={[w, 0.025, 0.025]} />
  {[MAG2, LEAF2, '#f2c230', '#5b7fb5', CREAM, '#e85a24'].map((c, i) => {
    const x = -w / 2 + 0.35 + i * (w - 0.7) / 5;
    return <B key={i} c={c} p={[x, -0.32, 0.02]} s={[0.44, 0.6, 0.03]} r={[Math.sin(f * 0.06 + i * 1.4) * 0.09, 0, Math.sin(f * 0.05 + i) * 0.05]} />; })}
</group>);
const LampuUntaian: React.FC<{p: V; f: number; w?: number}> = ({p, f, w = 4.2}) => (<group position={p}>
  {Array.from({length: 13}, (_, i) => { const u = i / 12, x = -w / 2 + u * w, y = -Math.sin(u * Math.PI) * 0.42;
    return <group key={i}><Glow c={['#ffd98a', MAG2, '#a5d6a7'][i % 3]}
      p={[x, y - 0.09, 0]} s={0.055 + 0.012 * Math.sin(f * 0.15 + i * 2)} />
      <C c="#3a2c1c" p={[x, y - 0.02, 0]} s={[0.015, 0.08, 0.015]} /></group>; })}
</group>);
const Ayam: React.FC<{p: V; f: number}> = ({p, f}) => (<group position={p}>
  <S c="#fdf6e0" p={[0, 0.24, 0]} s={[0.24, 0.2, 0.18]} />
  <group position={[0.22, 0.38 + Math.max(0, Math.sin(f * 0.22)) * -0.14, 0]} rotation={[0, 0, Math.max(0, Math.sin(f * 0.22)) * -0.7]}>
    <S c="#fdf6e0" p={[0, 0, 0]} s={[0.11, 0.1, 0.09]} />
    <Glow c="#c81e1e" p={[0, 0.11, 0]} s={0.05} />
    <Cone c="#f39c12" p={[0.14, -0.02, 0]} s={[0.045, 0.12, 0.045]} r={[0, 0, -Math.PI / 2]} />
  </group>
  <Cone c={LEAF} p={[-0.26, 0.42, 0]} s={[0.1, 0.3, 0.06]} r={[0, 0, 0.7]} />
  {[-0.07, 0.07].map((z, i) => <C key={i} c="#f39c12" p={[0.02, 0.06, z]} s={[0.018, 0.14, 0.018]} />)}
</group>);
const Padi: React.FC<{p: V; f: number; n?: number}> = ({p, f, n = 9}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => { const x = (R(i + 3) - 0.5) * 1.5, z = (R(i + 17) - 0.5) * 0.7, sw = Math.sin(f * 0.05 + i * 1.7) * 0.07;
    return <group key={i} position={[x, 0, z]} rotation={[0, 0, sw]}>
      <C c={LEAF} p={[0, 0.42, 0]} s={[0.022, 0.85, 0.022]} />
      {[0, 1, 2].map((k) => <S key={k} c="#c0ca33" p={[(k - 1) * 0.07, 0.88 - k * 0.07, 0.03]} s={[0.05, 0.09, 0.05]} r={[0, 0, (k - 1) * 0.5]} />)}
    </group>; })}
</group>);
const Birds: React.FC<{f: number; y?: number}> = ({f, y = 3.9}) => (<group>
  {[-1.8, -0.5, 1.3].map((x, i) => <group key={i} position={[x + Math.sin(f * 0.03 + i * 2) * 0.2, y + i * 0.18, -2.7]}>
    <B c="#3a3a4a" p={[-0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, 0.45 + Math.sin(f * 0.35 + i) * 0.2]} />
    <B c="#3a3a4a" p={[0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, -0.45 - Math.sin(f * 0.35 + i) * 0.2]} />
  </group>)}
</group>);
const LampHang: React.FC<{p: V; f: number; c?: string}> = ({p, f, c = MAG}) => (<group position={p}>
  <C c="#3a2c1c" p={[0, 0.42, 0]} s={[0.025, 0.85, 0.025]} />
  <Cone c={c} p={[0, 0, 0]} s={[0.36, 0.28, 0.36]} />
  <Glow c="#ffd98a" p={[0, -0.14, 0.03]} s={0.13 + 0.012 * Math.sin(f * 0.2)} />
</group>);
const WindowUnit: React.FC<{p: V; warm?: boolean; curtain?: string}> = ({p, warm = true, curtain = MAG2}) => (<group position={p}>
  <B c={DWOOD} p={[0, 0, -0.04]} s={[1.05, 1.35, 0.1]} />
  <mesh position={[0, 0, 0.02]}><planeGeometry args={[0.9, 1.2]} /><meshBasicMaterial color={warm ? '#ffca7a' : '#9fc4e8'} toneMapped={false} /></mesh>
  <B c={DWOOD} p={[0, 0, 0.05]} s={[0.06, 1.2, 0.05]} /><B c={DWOOD} p={[0, 0, 0.05]} s={[0.9, 0.06, 0.05]} />
  {[-1, 1].map((s) => <B key={s} c={curtain} p={[s * 0.36, 0.06, 0.07]} s={[0.2, 1.1, 0.04]} />)}
</group>);
const FgPots: React.FC<{f: number}> = ({f}) => (<group>
  <group position={[-1.55, 0, 1.15]}>
    <C c="#b85a32" p={[0, 0.26, 0]} s={[0.34, 0.52, 0.34]} />
    <S c={LEAF} p={[0, 0.72, 0]} s={[0.42, 0.36, 0.42]} />
    <Glow c={MAG2} p={[0.24, 0.86, 0.2]} s={0.06} /><Glow c="#f2c230" p={[-0.2, 0.8, 0.22]} s={0.055} />
  </group>
  <Krat p={[1.6, 0, 1.2]} veg={LEAF2} r={[0, -0.25, 0]} />
  <B c={MAG} p={[-0.8, 0.2, 1.3]} s={[0.52, 0.08, 0.46]} />
  <B c={LEAF} p={[0.85, 0.2, 1.35]} s={[0.52, 0.08, 0.46]} />
</group>);
// ---------- scene shells (distinct fingerprints) ----------
const Interior: React.FC<{f: number; id: string; base: string; stripe: string; tile: string;
  floor: [string, string, string]; sign?: string; signBg?: string; children?: React.ReactNode}> =
  ({f, id, base, stripe, tile, floor, sign, signBg, children}) => (<group>
    <Tex id={id} p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallTex(base, stripe, tile)} />
    <Tex id={id + '-floor'} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={tiles(floor[0], floor[1], floor[2])} />
    {sign && <Sign text={sign} p={[0, 2.58, -1.8]} w={1.4} h={0.44} bg={signBg ?? MAG} />}
    {children}
    <FgPots f={f} />
  </group>);
const Exterior: React.FC<{f: number; id: string; sky: [string, string, string]; ground: [string, string];
  sign?: string; signBg?: string; sun?: boolean; children?: React.ReactNode}> =
  ({f, id, sky, ground, sign, signBg, sun = true, children}) => (<group>
    <Tex id={id} p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={skyTex(sky[0], sky[1], sky[2])} basic />
    {sun && <><Glow c="#ffd98a" p={[2.7, 3.8, -3.3]} s={0.42} /><Glow c="#fff3c8" p={[2.7, 3.8, -3.25]} s={0.3} /></>}
    <Tex id={id + '-ground'} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={earthTex(ground[0], ground[1])} />
    {sign && <Sign text={sign} p={[0, 2.58, -1.7]} w={1.4} h={0.44} bg={signBg ?? MAG} />}
    <Birds f={f} />
    {children}
    <FgPots f={f} />
  </group>);
const SKY_PAGI: [string, string, string] = ['#4aa3d8', '#a8dcf0', '#fdf0c0'];
const SKY_SENJA: [string, string, string] = ['#7b1e5e', '#e0507a', '#ffb36b'];

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t, lf} = shotAt(f);
  switch (name) {
    case 'racik':
      return <Interior f={f} id="dapur-subuh" base="#5e2750" stripe="#7b1e5e" tile={LEAF}
        floor={['#6d4c5e', '#5a3d4e', '#3a2634']} sign="DAPUR JAMU" signBg={MAG}>
        <WindowUnit p={[-2.2, 2.05, -1.86]} warm curtain={LEAF2} />
        <ShelfBottles p={[2.05, 1.55, -1.75]} rows={3} w={1.4} />
        <LampHang p={[-0.9, 3.1, -0.7]} f={f} /><LampHang p={[1.1, 3.1, -0.7]} f={f + 9} c={LEAF} />
        <B c={WOOD} p={[0.45, 0.27, -0.65]} s={[1.5, 0.54, 0.8]} />
        <PotJamu p={[0.5, 0.86, -0.4]} f={f} big={1.05} />
        {[-1.5, -1.1, -0.7].map((x, i) => <group key={i} position={[x, 0.82, -0.8]}>
          <C c={CREAM} p={[0, 0, 0]} s={[0.17, 0.1, 0.17]} />
          <S c={['#f39c12', LEAF2, MAG2][i]} p={[0, 0.07, 0]} s={[0.13, 0.06, 0.13]} /></group>)}
        <Bakul p={[1.25, 0, 0.05]} s={0.95} />
        <Jemuran p={[0, 2.72, -1.55]} f={f} w={3.0} />
      </Interior>;
    case 'gang': {
      const px = -1.25 + 2.3 * (1 - (1 - t) * (1 - t));
      return <Exterior f={f} id="gang-pagi" sky={SKY_PAGI} ground={['#b8a888', '#8a7a5a']}>
        <House p={[-2.15, 0, -1.7]} wall="#f7e3b8" roof={MAG} w={2.3} />
        <House p={[2.2, 0, -1.75]} wall="#dcedc8" roof={LEAF} w={2.3} />
        <Jemuran p={[0, 2.95, -1.35]} f={f} />
        <Tree p={[-1.7, 0, -0.9]} f={f} s={0.85} />
        <Fence p={[0, 0, -1.15]} w={5.2} c="#e8dcc0" />
        <Bakul p={[px - 0.42, 0.42, 0.12]} s={0.72} r={[0, 0, Math.sin(lf * 0.3) * 0.05]} />
        <Ayam p={[1.35, 0, 0.55]} f={f} />
        <LampHang p={[0.9, 2.9, -1.2]} f={f} c={LEAF} />
      </Exterior>; }
    case 'tanya':
      return <Exterior f={f} id="pasar-pagi" sky={SKY_PAGI} ground={['#c8b898', '#a08a68']} sign="PASAR PAGI">
        <Stall p={[-1.95, 0, -1.55]} c1={MAG} f={f} />
        <Stall p={[2.0, 0, -1.55]} c1={LEAF} f={f + 5} flip />
        <Bakul p={[0, 0, 0.32]} s={1.0} />
        <Gelas p={[0, 0.98, -0.08]} c="#33691e" s={1.25} f={f} />
        <Sign text="KENAPA?" p={[0, 2.28, -1.6]} w={1.05} h={0.42} bg={CREAM} fg={MAG} r={[0, 0, -0.04]} />
        <Krat p={[-1.35, 0, 0.5]} veg="#f39c12" /><Krat p={[1.4, 0, 0.45]} veg={MAG2} />
      </Exterior>;
    case 'sekolah':
      return <Exterior f={f} id="sekolah" sky={SKY_PAGI} ground={['#a8c898', '#7a9a68']} sign="SEKOLAH" signBg={LEAF}>
        <House p={[0, 0, -2.0]} wall="#fdf3e0" roof={LEAF} door={false} w={4.6} />
        <group position={[1.85, 0, -1.1]}>
          <C c="#e8e8e8" p={[0, 1.7, 0]} s={[0.035, 3.4, 0.035]} />
          <B c="#c81e1e" p={[0.32, 3.18, 0]} s={[0.62, 0.3, 0.03]} r={[0, Math.sin(f * 0.09) * 0.18, Math.sin(f * 0.12) * 0.06]} />
          <B c={CREAM} p={[0.32, 2.9, 0]} s={[0.62, 0.28, 0.03]} r={[0, Math.sin(f * 0.09 + 0.4) * 0.18, 0]} />
        </group>
        <Tree p={[-2.1, 0, -1.0]} f={f} />
        <Fence p={[0, 0, -1.25]} w={5.4} c={CREAM} />
        <Bakul p={[1.0, 0, 0.3]} s={0.9} />
        <Bottle c="#f39c12" p={[0.0, 0.86, -0.12]} r={[0, 0, 0.85]} />
        <C c="#f39c12" p={[0.2, 0.8, -0.12]} s={[0.016, 0.22, 0.016]} r={[0, 0, 0.25]} />
        <Gelas p={[0.3, 0.82, -0.12]} c="#f39c12" s={1.15} f={f} />
      </Exterior>;
    case 'bengkel':
      return <Exterior f={f} id="bengkel" sky={SKY_PAGI} ground={['#9a9a92', '#6e6e66']} sign="BENGKEL" signBg="#37474f">
        <B c="#b0bec5" p={[0, 1.5, -2.0]} s={[6.4, 3.0, 0.4]} />
        <B c="#546e7a" p={[0, 3.12, -1.75]} s={[6.6, 0.14, 1.3]} r={[0.3, 0, 0]} />
        <group position={[1.75, 0, -1.15]}>
          <Tor c="#263238" p={[-0.55, 0.34, 0]} s={0.34} /><Tor c="#263238" p={[0.6, 0.34, 0]} s={0.34} />
          <B c={MAG} p={[0, 0.62, 0]} s={[1.25, 0.34, 0.4]} r={[0, 0, 0.1]} />
          <B c="#263238" p={[0.55, 0.95, 0]} s={[0.5, 0.09, 0.09]} r={[0, 0, 0.55]} />
          <S c="#37474f" p={[0, 0.88, 0]} s={[0.42, 0.16, 0.24]} />
        </group>
        {[-2.0, -1.55].map((x, i) => <group key={i} position={[x, 0, -1.0]}>
          {[0.22, 0.62, 1.02].map((y, k) => <Tor key={k} c="#263238" p={[0, y, 0]} s={0.3} r={[Math.PI / 2, 0, 0]} />)}
        </group>)}
        <Tor c="#263238" p={[-0.62, 0.66, 0.08]} s={0.4} />
        <group position={[-0.15, 1.85, -1.72]}><B c="#37474f" p={[0, 0, 0]} s={[1.5, 0.95, 0.07]} />{[-0.5,-0.18,0.15,0.48].map((x,i)=><group key={i} position={[x,0.05,0.07]}><C c="#f2c230" p={[0,0.12,0]} s={[0.035,0.42,0.035]} r={[0,0,(i%2?0.25:-0.2)]} /><Glow c={MAG2} p={[0,-0.18,0.02]} s={0.055} /></group>)}</group>
        <C c={LEAF} p={[2.25, 0.42, -0.4]} s={[0.3, 0.84, 0.3]} />
        <Bakul p={[1.15, 0, 0.35]} s={0.95} />
        <Gelas p={[0.05, 0.95, -0.1]} c="#e8dcc0" s={1.15} f={f} />
      </Exterior>;
    case 'rumahnenek':
      return <Interior f={f} id="rumah-nenek" base="#f7e3c8" stripe="#e8b4c8" tile={MAG2}
        floor={['#e8c898', '#d89a5a', '#a8703a']}>
        <WindowUnit p={[-2.1, 2.05, -1.86]} warm curtain={MAG} />
        <group position={[0.52, 0, -0.62]}>
          <B c={LEAF} p={[0, 0.42, 0]} s={[1.5, 0.5, 0.7]} />
          <B c="#1b5e20" p={[0, 0.95, -0.28]} s={[1.5, 0.85, 0.24]} />
          {[-0.82, 0.82].map((x, i) => <B key={i} c={LEAF} p={[x, 0.68, 0]} s={[0.24, 0.75, 0.7]} />)}
          <B c="#f2c230" p={[-0.45, 0.78, 0.1]} s={[0.4, 0.4, 0.14]} r={[0, 0, 0.15]} />
        </group>
        <LampHang p={[1.7, 2.9, -0.9]} f={f} c={LEAF} />
        {[-0.9, -0.15].map((x, i) => <group key={i} position={[x, 2.45, -1.86]}>
          <B c={WOOD} p={[0, 0, 0]} s={[0.62, 0.78, 0.06]} />
          <mesh position={[0, 0, 0.04]}><planeGeometry args={[0.5, 0.66]} /><meshBasicMaterial color={i ? '#c8e6c9' : '#f8bbd0'} toneMapped={false} /></mesh>
          <Glow c="#fdf9f6" p={[0, 0.14, 0.07]} s={0.13} /><S c={i ? LEAF : MAG} p={[0, -0.18, 0.06]} s={[0.17, 0.14, 0.05]} />
        </group>)}
        <Bakul p={[-1.25, 0, 0.15]} s={0.95} />
        <Gelas p={[0.02, 0.95, -0.12]} c="#f2c230" s={1.2} f={f} />
        <Cat2 p={[1.85, 0.12, 0.3]} f={f} />
      </Interior>;
    case 'sawah':
      return <Exterior f={f} id="sawah" sky={SKY_PAGI} ground={['#7cb342', '#558b2f']}>
        {[0, 1, 2].map((i) => <B key={i} c={['#8bc34a', '#7cb342', '#689f38'][i]}
          p={[0, 0.35 + i * 0.42, -2.5 - i * 0.55]} s={[9 - i * 1.2, 0.7 + i * 0.3, 0.9]} />)}
        <group position={[2.15, 0, -1.6]}>
          <B c="#a8703a" p={[0, 0.75, 0]} s={[1.1, 1.1, 0.8]} />
          <Cone c="#c8a86a" p={[0, 1.65, 0]} s={[0.95, 0.75, 0.95]} />
        </group>
        <group position={[-1.95, 0, -1.15]}>
          <C c={DWOOD} p={[0, 0.85, 0]} s={[0.045, 1.7, 0.045]} />
          <B c={DWOOD} p={[0, 1.35, 0]} s={[1.05, 0.07, 0.07]} r={[0, 0, Math.sin(f * 0.05) * 0.05]} />
          <B c={MAG2} p={[0, 1.05, 0.05]} s={[0.55, 0.7, 0.1]} />
          <Cone c="#e8c878" p={[0, 1.78, 0]} s={[0.34, 0.3, 0.34]} />
          <Glow c="#fdf9f6" p={[0, 1.58, 0.08]} s={0.14} />
        </group>
        <Padi p={[-1.5, 0, 0.75]} f={f} n={11} /><Padi p={[1.55, 0, 0.8]} f={f + 9} n={11} />
        <Padi p={[0, 0, -1.35]} f={f + 4} n={13} />
        <Bakul p={[0.12, 0, 0.4]} s={0.95} />
        <Gelas p={[-0.08, 0.95, -0.1]} c="#33691e" s={1.2} f={f} />
      </Exterior>;
    case 'warung':
      return <Exterior f={f} id="warung-kopi" sky={SKY_PAGI} ground={['#c8b898', '#a08a68']} sign="WARUNG KOPI" signBg={WOOD}>
        <group position={[-0.15, 0, -1.55]}>
          <B c={WOOD} p={[0, 0.75, 0]} s={[2.6, 1.1, 0.85]} />
          <B c={DWOOD} p={[0, 1.34, 0]} s={[2.8, 0.08, 1.0]} />
          {Array.from({length: 7}, (_, i) => <B key={i} c={i % 2 ? CREAM : LEAF}
            p={[-1.25 + i * 0.42, 2.15, 0.15]} s={[0.42, 0.05, 1.25]} r={[0.4, 0, 0]} />)}
          {[-1.25, 1.25].map((x, i) => <C key={i} c={DWOOD} p={[x, 1.5, 0.45]} s={[0.04, 1.7, 0.04]} />)}
          <group position={[-0.75, 1.38, 0.1]}>
            <C c="#8a8f9a" p={[0, 0.16, 0]} s={[0.2, 0.32, 0.2]} />
            <Cone c="#6e7280" p={[0.24, 0.24, 0]} s={[0.07, 0.24, 0.07]} r={[0, 0, -0.8]} />
            <Steam p={[0, 0.38, 0]} f={f} n={5} big={0.7} />
          </group>
          {[-0.15, 0.3, 0.75].map((x, i) => <C key={i} c={CREAM} p={[x, 1.46, 0.15]} s={[0.09, 0.13, 0.09]} />)}
          <Tor c="#263238" p={[-0.95, 0.3, 0.5]} s={0.3} /><Tor c="#263238" p={[0.95, 0.3, 0.5]} s={0.3} />
        </group>
        {[-1.5, 1.55].map((x, i) => <group key={i} position={[x, 0, -0.35]}>
          <C c={i ? MAG : LEAF} p={[0, 0.48, 0]} s={[0.3, 0.07, 0.3]} />
          <C c={DWOOD} p={[0, 0.24, 0]} s={[0.05, 0.48, 0.05]} /></group>)}
        <Bakul p={[1.2, 0, 0.35]} s={0.95} />
        <Gelas p={[0, 0.98, -0.08]} c="#e8dcc0" s={1.3} f={f} />
      </Exterior>;
    case 'buku':
      return <Interior f={f} id="insert-buku" base="#4a2440" stripe="#5e2750" tile="#37474f"
        floor={['#5a3d4e', '#4a3040', '#2e1e28']}>
        <B c={WOOD} p={[0, 0.42, -0.75]} s={[3.0, 0.14, 0.9]} />
        <Tex id="buku-catatan" p={[0, 1.15, -0.7]} s={[1.05, 1.32]} r={[0, 0, -0.03]} draw={bukuTex} basic />
        <Bottle c="#33691e" p={[-0.95, 0.5, -0.45]} s={1.3} />
        <Bottle c="#f39c12" p={[0.95, 0.5, -0.45]} s={1.3} />
        <LampHang p={[0, 3.05, -0.6]} f={f} />
        <Bakul p={[-1.45, 0, 0.35]} s={0.9} />
      </Interior>;
    case 'rak':
      return <Interior f={f} id="rumah-misterius" base="#274046" stripe="#1d3238" tile="#5e2750"
        floor={['#37474f', '#2c3a40', '#1c262a']}>
        <WindowUnit p={[-2.15, 2.05, -1.86]} warm={false} curtain={MAG} />
        <ShelfBottles p={[0.8, 0.62, -1.15]} rows={3} w={1.55} />
        <group position={[-1.15, 2.55, -1.84]}>
          <C c={CREAM} p={[0, 0, 0]} s={[0.3, 0.06, 0.3]} r={[Math.PI / 2, 0, 0]} />
          <Tor c={WOOD} p={[0, 0, 0.04]} s={0.3} />
          <B c="#241726" p={[0.03, 0.06, 0.06]} s={[0.03, 0.2, 0.02]} r={[0, 0, -0.6]} />
          <B c="#241726" p={[0, 0.09, 0.06]} s={[0.022, 0.24, 0.02]} r={[0, 0, f * 0.02]} />
        </group>
        <B c={WOOD} p={[-0.75, 0.4, -0.85]} s={[1.4, 0.8, 0.7]} />
        <Bottle c="#33691e" p={[0.3, 0.8, -0.1]} s={1.0} r={[0, 0, -0.15]} />
        <LampHang p={[-0.7, 3.0, -0.7]} f={f} c="#37474f" />
        <Sign text="BELUM DIBUKA" p={[0.8, 2.48, -1.7]} w={1.3} h={0.4} bg={CREAM} fg="#274046" r={[0, 0, -0.03]} />
      </Interior>;
    case 'dokter':
      return <Interior f={f} id="puskesmas-int" base="#f4fbf4" stripe="#c8e6c9" tile={LEAF2}
        floor={['#e8f2e8', '#cfe4cf', '#9ab89a']} sign="PUSKESMAS" signBg={LEAF}>
        <group position={[-2.0, 2.35, -1.82]}>
          <B c="#ffffff" p={[0, 0, 0]} s={[0.72, 0.72, 0.06]} />
          <B c={LEAF} p={[0, 0, 0.05]} s={[0.2, 0.56, 0.04]} /><B c={LEAF} p={[0, 0, 0.05]} s={[0.56, 0.2, 0.04]} />
        </group>
        <Sign text="SEHAT|ITU MAHAL" p={[1.82, 2.25, -1.82]} w={0.95} h={0.72} bg="#e8f5e9" fg={LEAF} />
        <B c="#a5d6a7" p={[1.55, 0.45, -1.15]} s={[1.7, 0.12, 0.55]} />
        <B c={WOOD} p={[1.55, 0.22, -1.15]} s={[1.5, 0.44, 0.45]} />
        <Tex id="hasil-aman" p={[0, 1.02, -0.45]} s={[0.72, 0.92]} r={[0, 0, 0.04]} draw={hasilTex} basic />
        <Stetoskop p={[-0.58, 0.88, -0.06]} />
        <Bakul p={[-1.5, 0, 0.3]} s={0.9} />
        <Gelas p={[0.95, 0.62, -0.7]} c="#33691e" s={1.0} f={f} />
      </Interior>;
    case 'ketuk':
      return <Exterior f={f} id="halaman-pagi" sky={SKY_PAGI} ground={['#a8c898', '#7a9a68']}>
        <House p={[0.35, 0, -1.85]} wall="#f8bbd0" roof={MAG} w={3.2} />
        <Tree p={[-2.0, 0, -1.0]} f={f} />
        <Fence p={[0, 0, -0.95]} w={5.6} c={CREAM} />
        {[0, 1, 2].map((i) => <C key={i} c="#d8cfc0" p={[-0.5 + i * 0.55, 0.03, 0.55 - i * 0.4]} s={[0.34, 0.05, 0.3]} />)}
        <Bakul p={[0.85, 0.08, 0.5]} s={0.95} empty r={[0, 0.3, 0.35]} />
        <Ayam p={[-1.45, 0, 0.5]} f={f} />
        <Sign text="TUTUP?" p={[1.3, 2.18, -1.55]} w={0.95} h={0.42} bg={CREAM} fg={MAG} r={[0, 0, 0.05]} />
      </Exterior>;
    case 'demam':
      return <Interior f={f} id="kamar" base="#f3d9e4" stripe="#e8b4c8" tile="#8e6a7a"
        floor={['#e0c8b8', '#cbb09c', '#9a7a66']}>
        <WindowUnit p={[1.95, 2.1, -1.86]} warm curtain={LEAF2} />
        <group position={[-0.35, 0, -0.62]}>
          <B c={WOOD} p={[0, 0.3, 0]} s={[1.7, 0.35, 0.85]} />
          <B c={CREAM} p={[0, 0.53, 0]} s={[1.6, 0.14, 0.78]} />
          <B c={MAG2} p={[0.18, 0.58, 0.06]} s={[1.15, 0.16, 0.8]} />
          <B c="#ffffff" p={[-0.55, 0.66, 0]} s={[0.5, 0.16, 0.55]} />
          <B c={DWOOD} p={[-0.88, 0.75, 0]} s={[0.1, 1.1, 0.85]} />
        </group>
        <B c="#a5d6a7" p={[-0.35, 1.38, -0.08]} s={[0.34, 0.1, 0.05]} r={[0, 0, 0.06]} />
        <group position={[1.35, 0, -0.7]}>
          <B c={WOOD} p={[0, 0.42, 0]} s={[0.75, 0.84, 0.6]} />
          <C c={CREAM} p={[0, 0.92, 0.05]} s={[0.24, 0.12, 0.24]} />
          <S c="#f39c12" p={[0, 1.0, 0.05]} s={[0.19, 0.07, 0.19]} />
          <Steam p={[0, 1.08, 0.05]} f={f} n={5} big={0.7} />
        </group>
        <LampHang p={[-1.5, 2.95, -0.8]} f={f} c={LEAF} />
        <Bakul p={[-1.6, 0, 0.3]} s={0.85} empty />
      </Interior>;
    case 'rawat':
      return <Exterior f={f} id="halaman-rawat" sky={SKY_PAGI} ground={['#a8c898', '#7a9a68']}>
        <House p={[0.55, 0, -1.95]} wall="#f8bbd0" roof={MAG} w={3.4} />
        <Tree p={[-2.1, 0, -1.0]} f={f} />
        <Jemuran p={[-0.9, 2.8, -1.3]} f={f} w={2.8} />
        <Fence p={[0, 0, -1.05]} w={5.6} c={CREAM} />
        <group position={[-0.45, 0.55, 0.08]} rotation={[0, 0, 0.5 + Math.sin(f * 0.14) * 0.16]}>
          <C c={WOOD} p={[0, 0.35, 0]} s={[0.03, 0.95, 0.03]} />
          <Cone c="#c8a86a" p={[0, -0.28, 0]} s={[0.2, 0.5, 0.12]} r={[0, 0, Math.PI]} />
        </group>
        <Krat p={[0.12, 0.62, 0.08]} veg="#f39c12" />
        <Bakul p={[1.45, 0, 0.4]} s={0.9} />
        <Ayam p={[-1.6, 0, 0.55]} f={f} />
      </Exterior>;
    case 'racik2':
      return <Interior f={f} id="dapur-siang" base="#fce4ec" stripe="#f8bbd0" tile={LEAF2}
        floor={['#e8c898', '#d89a5a', '#a8703a']} sign="DAPUR JAMU" signBg={MAG}>
        <WindowUnit p={[-2.2, 2.05, -1.86]} warm curtain={MAG2} />
        <ShelfBottles p={[2.05, 1.55, -1.75]} rows={3} w={1.4} />
        <B c={WOOD} p={[0.1, 0.27, -0.65]} s={[1.6, 0.54, 0.8]} />
        <PotJamu p={[0.1, 0.86, -0.4]} f={f} big={1.05} />
        <Gelas p={[0.62, 0.95, -0.12]} c="#f39c12" s={1.2} f={f} />
        <Bakul p={[1.45, 0, 0.15]} s={0.9} />
        <Jemuran p={[0, 2.72, -1.55]} f={f} w={3.0} />
      </Interior>;
    case 'kembali': {
      const px = -1.15 + 2.1 * (1 - (1 - t) * (1 - t));
      return <Exterior f={f} id="gang-senja" sky={SKY_SENJA} ground={['#8a6a72', '#664a54']} sun={false}>
        <Glow c="#ffb36b" p={[-2.6, 2.9, -3.3]} s={0.5} />
        <House p={[-2.15, 0, -1.7]} wall="#e8b4c8" roof="#7b1e5e" w={2.3} />
        <House p={[2.2, 0, -1.75]} wall="#c8e6c9" roof={LEAF} w={2.3} />
        <LampuUntaian p={[0, 3.05, -1.3]} f={f} />
        <Tree p={[1.8, 0, -0.9]} f={f} s={0.85} />
        <Fence p={[0, 0, -1.15]} w={5.2} c="#e8dcc0" />
        <Bakul p={[px - 0.42, 0.42, 0.12]} s={0.72} r={[0, 0, Math.sin(lf * 0.3) * 0.05]} />
        <Ayam p={[-1.5, 0, 0.55]} f={f} />
      </Exterior>; }
    case 'senja':
      return <Exterior f={f} id="pasar-senja" sky={SKY_SENJA} ground={['#9a7a72', '#75584f']}
        sign="PASAR SENJA" signBg="#7b1e5e" sun={false}>
        <Glow c="#ffb36b" p={[2.6, 3.1, -3.3]} s={0.48} />
        <Stall p={[-2.0, 0, -1.6]} c1="#7b1e5e" f={f} />
        <Stall p={[2.05, 0, -1.6]} c1={MAG} f={f + 5} flip />
        <LampuUntaian p={[0, 3.2, -1.15]} f={f} w={4.6} />
        <Bakul p={[-1.05, 0, 0.35]} s={1.0} />
        <Gelas p={[-0.05, 1.0, -0.08]} c="#f39c12" s={1.25} f={f} />
        <Krat p={[1.45, 0, 0.5]} veg={LEAF2} />
      </Exterior>;
    case 'gelas':
      return <Exterior f={f} id="puskesmas-fasad" sky={SKY_PAGI} ground={['#b8c8b0', '#8aa882']}
        sign="PUSKESMAS" signBg={LEAF}>
        <House p={[0, 0, -2.05]} wall="#f4fbf4" roof={LEAF} w={4.8} />
        <group position={[-1.85, 2.3, -1.72]}>
          <B c="#ffffff" p={[0, 0, 0]} s={[0.66, 0.66, 0.06]} />
          <B c={LEAF} p={[0, 0, 0.05]} s={[0.18, 0.5, 0.04]} /><B c={LEAF} p={[0, 0, 0.05]} s={[0.5, 0.18, 0.04]} />
        </group>
        <Tree p={[2.2, 0, -1.05]} f={f} s={0.9} />
        <B c="#a5d6a7" p={[-1.6, 0.45, -1.0]} s={[1.5, 0.12, 0.5]} />
        <B c={WOOD} p={[-1.6, 0.22, -1.0]} s={[1.35, 0.44, 0.42]} />
        <Bakul p={[-1.15, 0, 0.35]} s={0.95} />
        <Gelas p={[0, 0.98, -0.14]} c="#33691e" s={1.45} f={f} />
        <Stetoskop p={[0.52, 0.88, -0.06]} />
      </Exterior>;
    default:
      return <Exterior f={f} id="pasar-pagi" sky={SKY_PAGI} ground={['#c8b898', '#a08a68']} sign="PASAR PAGI">
        <Bakul p={[0, 0, 0.3]} />
      </Exterior>;
  }
};
const Stetoskop: React.FC<{p: V}> = ({p}) => (<group position={p}>
  <Tor c="#263238" p={[0, 0.05, 0]} s={0.16} r={[0.3, 0, 0]} />
  <C c="#263238" p={[0.14, -0.18, 0.03]} s={[0.022, 0.34, 0.022]} r={[0, 0, 0.25]} />
  <C c="#b0bec5" p={[0.2, -0.36, 0.05]} s={[0.07, 0.035, 0.07]} r={[Math.PI / 2.4, 0, 0]} />
  <Glow c={MAG2} p={[-0.15, 0.16, 0.04]} s={0.035} /><Glow c={MAG2} p={[0.15, 0.16, 0.04]} s={0.035} />
</group>);
const Cat2: React.FC<{p: V; f: number}> = ({p, f}) => (<group position={p}>
  <S c="#4a3a4a" p={[0, 0.1, 0]} s={[0.22, 0.16, 0.16]} />
  <S c="#4a3a4a" p={[0.19, 0.24, 0]} s={[0.12, 0.11, 0.11]} />
  <Cone c="#4a3a4a" p={[0.13, 0.37, 0.05]} s={[0.05, 0.1, 0.05]} />
  <Cone c="#4a3a4a" p={[0.25, 0.37, -0.05]} s={[0.05, 0.1, 0.05]} />
  <Glow c="#f2c230" p={[0.29, 0.25, 0.05]} s={0.022} /><Glow c="#f2c230" p={[0.29, 0.25, -0.05]} s={0.022} />
  <C c="#4a3a4a" p={[-0.26, 0.22, 0]} s={[0.03, 0.38, 0.03]} r={[0, 0, 0.7 + Math.sin(f * 0.09) * 0.18]} />
</group>);
export const SetAfter: React.FC<P> = () => null;
