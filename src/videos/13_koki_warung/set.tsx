// Set: one shared stage redressed per shot — warm saturated warung day (orange/teal/red)
// vs deep-blue night kitchen for the theft, golden kitchen for the outcome.
// Dense layered sets, legible in-scene lettering kept inside the frame, foreground props
// filling the bottom of frame, secondary motion every shot (steam, flame, fan, garland,
// balloons, candle, cat). Kit primitives + canvas textures only.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '13_koki_warung/vo_track.mp3', bed: null};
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
const Glass: React.FC<{p: V; s: V; r?: V; o?: number; c?: string}> = ({p, s, r, o = 0.16, c = '#bfe4ff'}) => <mesh position={p} scale={s} rotation={r}><boxGeometry args={[1, 1, 1]} /><meshBasicMaterial color={c} transparent opacity={o} depthWrite={false} /></mesh>;
const R = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = '#b3261e', fg = '#fff4d6', r}) => {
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
const warungWall = (base: string, stripe: string, tile: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 86) { g.fillStyle = stripe; g.globalAlpha = 0.35; g.fillRect(x, 0, 34, h * 0.72); g.globalAlpha = 1; }
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(122,74,34,${0.05 + R(i) * 0.1})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h * 0.7, 24 + R(i + 9) * 80, 10 + R(i + 3) * 30, 0, 0, 7); g.fill(); }
  g.fillStyle = tile; g.fillRect(0, h * 0.72, w, h * 0.28);
  g.strokeStyle = 'rgba(255,244,214,.55)'; g.lineWidth = 4;
  for (let x = 0; x <= w; x += 86) { g.beginPath(); g.moveTo(x, h * 0.72); g.lineTo(x, h); g.stroke(); }
  g.beginPath(); g.moveTo(0, h * 0.86); g.lineTo(w, h * 0.86); g.stroke();
  g.fillStyle = '#7a4a22'; g.fillRect(0, h * 0.7, w, 10);
};
const skyDay = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3a9ad8'); gr.addColorStop(0.6, '#8fd0f0'); gr.addColorStop(1, '#fdf0c0');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.92)';
  for (let i = 0; i < 7; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.42, s = 36 + R(i + 7) * 64;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.34, 0, 0, 7); g.fill(); } }
};
const skyNight = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#101a3e'); gr.addColorStop(0.6, '#1d2c5e'); gr.addColorStop(1, '#2c4076');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 150; i++) { g.fillStyle = `rgba(255,250,220,${0.35 + R(i) * 0.65})`; g.beginPath(); g.arc(R(i + 3) * w, R(i + 21) * h * 0.85, 1 + R(i + 7) * 2.4, 0, 7); g.fill(); }
};
const tiles = (c1: string, c2: string, line: string, n = 10) => (g: G, w: number, h: number) => {
  const tw = w / n, th = h / Math.round(n * h / w);
  for (let y = 0; y < Math.round(n * h / w); y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? c1 : c2; g.fillRect(x * tw, y * th, tw, th);
    g.fillStyle = `rgba(0,0,0,${R(x * 13 + y * 29) * 0.1})`; g.fillRect(x * tw, y * th, tw, th); }
  g.strokeStyle = line; g.lineWidth = 3;
  for (let x = 0; x <= n; x++) { g.beginPath(); g.moveTo(x * tw, 0); g.lineTo(x * tw, h); g.stroke(); }
  for (let y = 0; y <= Math.round(n * h / w); y++) { g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
};
const menuTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#24382e'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#c8a86a'; g.lineWidth = 14; g.strokeRect(12, 12, w - 24, h - 24);
  g.fillStyle = '#ffe9a0'; g.textAlign = 'center'; g.font = `bold ${h * 0.16}px Georgia,serif`;
  g.fillText('MENU HARI INI', w / 2, h * 0.2);
  const rows = ['NASI + SAMBAL .... 10 RB', 'AYAM GORENG ...... 15 RB', 'ES TEH MANIS ..... 3 RB', 'SAMBAL RAHASIA ... GRATIS'];
  g.textAlign = 'left'; g.fillStyle = '#fdf6e0';
  rows.forEach((r, i) => { g.font = `${h * 0.1}px Georgia,serif`; g.fillText(r, w * 0.09, h * (0.42 + i * 0.16), w * 0.84); });
};
const resepPalsuTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#fdf6e0'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#b3261e'; g.lineWidth = 16; g.strokeRect(12, 12, w - 24, h - 24);
  g.fillStyle = '#3a2c1c'; g.textAlign = 'center';
  g.font = `bold ${h * 0.095}px Georgia,serif`; g.fillText('RESEP RAHASIA', w / 2, h * 0.15, w * 0.84);
  g.font = `${h * 0.07}px Georgia,serif`; g.fillStyle = '#6a5638';
  g.fillText('sambal warung — jangan disebar!', w / 2, h * 0.25, w * 0.86);
  const rows: [string, string][] = [['GARAM', '10 SENDOK BESAR'], ['CABAI', 'DIGANTI GULA MERAH'], ['BAWANG', 'SEDIKIT SAJA'], ['TERASI', 'DILUPAKAN']];
  rows.forEach(([a, b], i) => { const y = h * (0.42 + i * 0.13);
    g.textAlign = 'left'; g.fillStyle = '#3a2c1c'; g.font = `bold ${h * 0.062}px Georgia,serif`; g.fillText(a, w * 0.08, y, w * 0.3);
    g.textAlign = 'right'; g.fillStyle = '#b3261e'; g.font = `bold ${h * 0.058}px Georgia,serif`; g.fillText(b, w * 0.92, y, w * 0.5);
    g.strokeStyle = 'rgba(120,90,50,.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(w * 0.1, y + h * 0.035); g.lineTo(w * 0.9, y + h * 0.035); g.stroke(); });
  g.save(); g.translate(w * 0.72, h * 0.9); g.rotate(-0.18);
  g.strokeStyle = '#b3261e'; g.lineWidth = 8; g.strokeRect(-w * 0.2, -h * 0.055, w * 0.4, h * 0.11);
  g.fillStyle = '#b3261e'; g.textAlign = 'center'; g.font = `bold ${h * 0.075}px Georgia,serif`; g.fillText('JEBAKAN!', 0, h * 0.028); g.restore();
};
const kertasKosongTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#fdf6e0'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#c8a86a'; g.lineWidth = 12; g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = '#8a7a5a'; g.textAlign = 'center'; g.font = `italic ${h * 0.09}px Georgia,serif`;
  g.fillText('(kosong)', w / 2, h * 0.52);
  g.strokeStyle = 'rgba(120,90,50,.3)'; g.lineWidth = 3;
  for (const y of [0.3, 0.42, 0.66, 0.78]) { g.beginPath(); g.moveTo(w * 0.14, h * y); g.lineTo(w * 0.86, h * y); g.stroke(); }
};
// ---------- shared props ----------
const Steam: React.FC<{p: V; f: number; n?: number; big?: number}> = ({p, f, n = 6, big = 1}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => { const u = ((f * 0.014 + i / n) % 1);
    return <Glow key={i} c="#ffffff" p={[Math.sin(f * 0.07 + i * 2.1) * 0.09 * big, u * 0.62 * big, 0.03]} s={(0.035 + u * 0.075) * big} />; })}
</group>);
const Flame: React.FC<{p: V; f: number; s?: number}> = ({p, f, s = 1}) => (<group position={p} scale={[s, s * (1 + 0.22 * Math.sin(f * 0.55)), s]}>
  <Cone c="#e85a24" p={[0, 0.09, 0]} s={[0.13, 0.24, 0.13]} />
  <Cone c="#f2a81e" p={[0.03, 0.07, 0.03]} s={[0.09, 0.18, 0.09]} />
  <Glow c="#ffd98a" p={[0, 0.05, 0.05]} s={0.055} />
</group>);
const Fan: React.FC<{p: V; f: number; slow?: boolean}> = ({p, f, slow = false}) => (<group position={p}>
  <C c="#3a3a44" p={[0, -0.42, -0.04]} s={[0.035, 0.5, 0.035]} />
  <Tor c="#6e7280" p={[0, 0, 0]} s={0.3} />
  <group rotation={[0, 0, f * (slow ? 0.06 : 0.32)]}>
    {[0, 1, 2].map((i) => <S key={i} c="#bfe3d8" p={[Math.cos(i * 2.1) * 0.16, Math.sin(i * 2.1) * 0.16, 0.01]} s={[0.17, 0.09, 0.02]} r={[0, 0, i * 2.1 + 0.6]} />)}
  </group>
  <Glow c="#3a3a44" p={[0, 0, 0.04]} s={0.06} />
</group>);
const Pot: React.FC<{p: V; f: number; empty?: boolean; big?: number}> = ({p, f, empty = false, big = 1}) => (<group position={p} scale={[big, big, big]}>
  <C c="#4a4a58" p={[0, -0.34, 0]} s={[0.3, 0.1, 0.3]} />
  {!empty && <><Flame p={[-0.14, -0.3, 0.08]} f={f} /><Flame p={[0.14, -0.3, 0.08]} f={f + 7} /></>}
  <C c="#8a8f9a" p={[0, 0, 0]} s={[0.34, 0.42, 0.34]} />
  <C c="#6e7280" p={[0, 0.22, 0]} s={[0.36, 0.05, 0.36]} />
  {empty
    ? <><C c="#3a3a44" p={[0, 0.24, 0]} s={[0.3, 0.03, 0.3]} /><C c="#8a8f9a" p={[0.3, 0.3, 0.05]} s={[0.3, 0.04, 0.3]} r={[0, 0, 0.5]} /></>
    : <><C c="#c8431a" p={[0, 0.25, 0]} s={[0.31, 0.04, 0.31]} />
      {[[-0.15, 0.08], [0.1, -0.12], [0.18, 0.14], [-0.05, -0.18]].map(([x, z], i) =>
        <Glow key={i} c={i % 2 ? '#e85a24' : '#f2a81e'} p={[x, 0.29 + 0.02 * Math.sin(f * 0.3 + i * 2), z]} s={0.045} />)}
      <Steam p={[0, 0.32, 0]} f={f} big={1.15} /></>}
  <Tor c="#5a5e6a" p={[-0.37, 0.1, 0]} s={0.09} r={[0, Math.PI / 2, 0]} />
  <Tor c="#5a5e6a" p={[0.37, 0.1, 0]} s={0.09} r={[0, Math.PI / 2, 0]} />
  {/* ladle */}
  <C c="#7a4a22" p={[0.22, 0.42, 0.05]} s={[0.03, 0.55, 0.03]} r={[0, 0, -0.55]} />
  <S c="#a8703a" p={[0.08, 0.24, 0.05]} s={[0.09, 0.05, 0.09]} />
</group>);
const Counter: React.FC<{p?: V; w?: number; c?: string}> = ({p = [0, 0, -0.95], w = 4.6, c = '#2f7a7e'}) => (<group position={p}>
  <B c={c} p={[0, 0.39, 0]} s={[w, 0.78, 0.62]} />
  <B c="#7a4a22" p={[0, 0.81, 0]} s={[w + 0.15, 0.07, 0.78]} />
  {Array.from({length: Math.floor(w / 0.55)}, (_, i) => <B key={i} c={i % 2 ? '#f2c230' : '#c8432a'} p={[-w / 2 + 0.3 + i * 0.55, 0.62, 0.33]} s={[0.4, 0.16, 0.03]} />)}
</group>);
const Shelf: React.FC<{p: V}> = ({p}) => (<group position={p}>
  <B c="#7a4a22" p={[0, 0, 0]} s={[1.7, 0.07, 0.34]} />
  <B c="#7a4a22" p={[0, 0.62, 0]} s={[1.7, 0.07, 0.34]} />
  {[-0.62, -0.3, 0.05, 0.42, 0.68].map((x, i) => <group key={i} position={[x, 0.22, 0.04]}>
    <C c={['#c8432a', '#f2c230', '#3f9a8c', '#e85a24', '#7a3aa8'][i]} p={[0, 0, 0]} s={[0.12, 0.36, 0.12]} />
    <C c="#5a3616" p={[0, 0.21, 0]} s={[0.13, 0.06, 0.13]} />
  </group>)}
  {[-0.55, -0.08, 0.4].map((x, i) => <C key={i} c="#fdf6e0" p={[x, 0.84, 0.02]} s={[0.2, 0.035, 0.2]} r={[Math.PI / 2.4, 0, 0]} />)}
</group>);
const Garland: React.FC<{p: V; f: number; w?: number}> = ({p, f, w = 3.4}) => (<group position={p}>
  <B c="#5a4028" p={[0, 0, 0]} s={[w, 0.025, 0.025]} />
  {Array.from({length: 9}, (_, i) => { const x = -w / 2 + 0.25 + i * (w - 0.5) / 8, sw = Math.sin(f * 0.06 + i * 1.3) * 0.05;
    return <group key={i} position={[x, -0.05, 0]} rotation={[0, 0, sw]}>
      <C c="#8a6a48" p={[0, -0.1, 0]} s={[0.015, 0.2, 0.015]} />
      {[0, 1, 2].map((k) => <Cone key={k} c={k % 2 ? '#e85a24' : '#c81e1e'} p={[(k - 1) * 0.05, -0.28 - k * 0.11, 0.02]} s={[0.045, 0.15, 0.045]} r={[0, 0, Math.PI + (k - 1) * 0.35]} />)}
      <S c="#2f7a4a" p={[0, -0.2, 0.02]} s={[0.06, 0.04, 0.04]} />
    </group>; })}
</group>);
const TableSet: React.FC<{p: V; f: number; served?: boolean}> = ({p, f, served = false}) => (<group position={p}>
  <B c="#8a5a2e" p={[0, 0.62, 0]} s={[0.95, 0.07, 0.7]} />
  {[[-0.4, -0.28], [0.4, -0.28], [-0.4, 0.28], [0.4, 0.28]].map(([x, z], i) => <B key={i} c="#5a3616" p={[x, 0.3, z]} s={[0.07, 0.6, 0.07]} />)}
  {[-0.72, 0.72].map((x, i) => <group key={i} position={[x, 0, 0]}>
    <B c="#c8432a" p={[0, 0.45, 0]} s={[0.44, 0.06, 0.42]} />
    <B c="#a8382e" p={[x > 0 ? 0.2 : -0.2, 0.78, 0]} s={[0.06, 0.66, 0.42]} />
    {[[-0.17, -0.16], [0.17, -0.16], [-0.17, 0.16], [0.17, 0.16]].map(([lx, lz], j) => <B key={j} c="#5a3616" p={[lx, 0.22, lz]} s={[0.055, 0.44, 0.055]} />)}
  </group>)}
  {served && <><C c="#fdf6e0" p={[-0.15, 0.69, 0.05]} s={[0.19, 0.04, 0.19]} />
    <S c="#fdf6e0" p={[-0.15, 0.74, 0.05]} s={[0.13, 0.07, 0.13]} />
    <Glow c="#c8431a" p={[-0.15, 0.8, 0.05]} s={0.055} />
    <Steam p={[-0.15, 0.82, 0.05]} f={f} n={4} big={0.6} />
    <C c="#f2a81e" p={[0.28, 0.74, -0.08]} s={[0.07, 0.16, 0.07]} /></>}
</group>);
const Paper: React.FC<{p: V; r?: V; s?: number; tex?: boolean}> = ({p, r = [0, 0, -0.12], s = 1, tex = false}) => tex
  ? <Tex id="resep-palsu" p={p} s={[0.95 * s, 1.25 * s]} r={r} draw={resepPalsuTex} basic />
  : <group position={p} rotation={r} scale={[s, s, s]}>
      <B c="#fdf6e0" p={[0, 0, 0]} s={[0.42, 0.56, 0.02]} />
      {[-0.16, -0.05, 0.06, 0.17].map((y, i) => <B key={i} c="#8a7a5a" p={[0, y, 0.015]} s={[0.32 - i * 0.03, 0.025, 0.01]} />)}
      <Sign text="RESEP" p={[0, 0.22, 0.02]} w={0.34} h={0.11} bg="#fdf6e0" fg="#b3261e" />
    </group>;
const BookRed: React.FC<{p: V; r?: V; s?: number}> = ({p, r = [0, 0, 0.15], s = 1}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <B c="#a81e2a" p={[0, 0, 0]} s={[0.46, 0.6, 0.11]} />
  <B c="#fdf6e0" p={[0.03, 0, 0.02]} s={[0.4, 0.54, 0.09]} />
  <B c="#c81e2a" p={[-0.02, 0, 0.07]} s={[0.42, 0.56, 0.03]} />
  <Sign text="RESEP|RAHASIA" p={[-0.02, 0.05, 0.1]} w={0.36} h={0.3} bg="#c81e2a" fg="#ffe9a0" />
  <Glow c="#f2c230" p={[0.16, -0.24, 0.1]} s={0.04} />
</group>);
const SaltPile: React.FC<{p: V; s?: number}> = ({p, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <Cone c="#fdf6e0" p={[0, 0.16, 0]} s={[0.34, 0.34, 0.34]} />
  <Cone c="#f4ead0" p={[0.22, 0.09, 0.1]} s={[0.2, 0.18, 0.2]} />
  <Glow c="#ffffff" p={[0.05, 0.3, 0.14]} s={0.035} /><Glow c="#ffffff" p={[-0.14, 0.14, 0.16]} s={0.028} />
</group>);
const FgCrates: React.FC<{y?: number}> = () => (<group>
  <group position={[-1.5, 0, 1.15]}>
    <B c="#8a6a48" p={[0, 0.28, 0]} s={[0.72, 0.56, 0.6]} r={[0, 0.2, 0]} />
    {Array.from({length: 7}, (_, i) => <Cone key={i} c={i % 2 ? '#e85a24' : '#c81e1e'} p={[-0.22 + (i % 3) * 0.2, 0.62, -0.12 + Math.floor(i / 3) * 0.2]} s={[0.05, 0.17, 0.05]} r={[0.4, 0, Math.PI + (i % 3 - 1) * 0.4]} />)}
  </group>
  <group position={[1.55, 0, 1.2]}>
    <C c="#b85a32" p={[0, 0.24, 0]} s={[0.3, 0.48, 0.3]} />
    <S c="#2f7a4a" p={[0, 0.62, 0]} s={[0.36, 0.3, 0.36]} />
    <Glow c="#e85a7a" p={[0.2, 0.74, 0.18]} s={0.05} /><Glow c="#f2c230" p={[-0.18, 0.7, 0.2]} s={0.045} />
  </group>
  <B c="#c8432a" p={[-0.75, 0.22, 1.25]} s={[0.5, 0.08, 0.45]} />
  <B c="#2f7a7e" p={[0.8, 0.22, 1.3]} s={[0.5, 0.08, 0.45]} />
</group>);
const LampHang: React.FC<{p: V; f: number}> = ({p, f}) => (<group position={p}>
  <C c="#3a2c1c" p={[0, 0.42, 0]} s={[0.025, 0.85, 0.025]} />
  <Cone c="#c8432a" p={[0, 0, 0]} s={[0.36, 0.28, 0.36]} />
  <Glow c="#ffd98a" p={[0, -0.14, 0.03]} s={0.13 + 0.012 * Math.sin(f * 0.2)} />
</group>);
const WindowUnit: React.FC<{p: V; w?: number; h?: number; warm?: boolean; curtain?: string}> = ({p, w = 1.15, h = 1.45, warm = true, curtain = '#c8432a'}) => (<group position={p}>
  <B c="#3a2c1c" p={[0, 0, -0.04]} s={[w + 0.16, h + 0.16, 0.1]} />
  <mesh position={[0, 0, 0.02]}><planeGeometry args={[w, h]} /><meshBasicMaterial color={warm ? '#ffca7a' : '#9fc4e8'} toneMapped={false} /></mesh>
  <B c="#3a2c1c" p={[0, 0, 0.05]} s={[0.06, h, 0.05]} />
  <B c="#3a2c1c" p={[0, 0, 0.05]} s={[w, 0.06, 0.05]} />
  {[-1, 1].map((s) => <B key={s} c={curtain} p={[s * (w / 2 - 0.11), 0.08, 0.07]} s={[0.22, h - 0.12, 0.04]} />)}
  <B c="#5a4028" p={[0, -h / 2 - 0.07, 0.1]} s={[w + 0.34, 0.09, 0.3]} />
</group>);
const Clock: React.FC<{p: V; f: number}> = ({p, f}) => (<group position={p}>
  <C c="#fdf6e0" p={[0, 0, 0]} s={[0.32, 0.06, 0.32]} r={[Math.PI / 2, 0, 0]} />
  <Tor c="#7a4a22" p={[0, 0, 0.04]} s={0.32} />
  <B c="#241726" p={[0.04, 0.07, 0.06]} s={[0.035, 0.22, 0.02]} r={[0, 0, -0.5]} />
  <B c="#241726" p={[0, 0.1, 0.06]} s={[0.025, 0.26, 0.02]} r={[0, 0, f * 0.02]} />
</group>);
const Cat: React.FC<{p: V; f: number}> = ({p, f}) => (<group position={p}>
  <S c="#3a3444" p={[0, 0, 0]} s={[0.2, 0.15, 0.15]} />
  <S c="#3a3444" p={[0.17, 0.13, 0]} s={[0.12, 0.11, 0.11]} />
  <Cone c="#3a3444" p={[0.12, 0.26, 0.05]} s={[0.05, 0.1, 0.05]} />
  <Cone c="#3a3444" p={[0.22, 0.26, -0.05]} s={[0.05, 0.1, 0.05]} />
  <Glow c="#f2c230" p={[0.27, 0.14, 0.05]} s={0.022} /><Glow c="#f2c230" p={[0.27, 0.14, -0.05]} s={0.022} />
  <C c="#3a3444" p={[-0.24, 0.12, 0]} s={[0.03, 0.36, 0.03]} r={[0, 0, 0.7 + Math.sin(f * 0.09) * 0.18]} />
</group>);
// ---------- sets ----------
const Kitchen: React.FC<{f: number; sign?: string; signBg?: string; night?: boolean; children?: React.ReactNode}> = ({f, sign, signBg = '#b3261e', night = false, children}) => (<group>
  <Tex id={night ? 'wall-night' : 'wall-warm'} p={[0, 2.05, -1.95]} s={[8.4, 4.1]}
    draw={night ? warungWall('#2c3558', '#232c4e', '#1e3444') : warungWall('#f7e3b8', '#f2c230', '#2f7a7e')} />
  <Tex id={night ? 'floor-night' : 'floor-warm'} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]}
    draw={night ? tiles('#2c3350', '#232a44', '#161c30', 9) : tiles('#e8c898', '#d89a5a', '#a8703a', 9)} />
  {sign && <Sign text={sign} p={[0, 3.05, -1.82]} w={1.65} h={0.44} bg={signBg} fg="#ffe9a0" />}
  <Garland p={[0, 2.82, -1.7]} f={f} />
  <WindowUnit p={[-2.45, 2.1, -1.86]} w={0.95} h={1.25} warm={!night} curtain={night ? '#2f6f73' : '#e85a7a'} />
  <Shelf p={[2.3, 1.95, -1.78]} />
  <Fan p={[2.55, 2.95, -1.55]} f={f} slow={night} />
  <LampHang p={[-1.15, 3.15, -0.7]} f={f} />
  <LampHang p={[1.25, 3.15, -0.7]} f={f + 9} />
  <Counter />
  {children}
  <FgCrates />
</group>);
const Exterior: React.FC<{f: number; sign?: string; signBg?: string; rival?: boolean; children?: React.ReactNode}> = ({f, sign, signBg = '#b3261e', rival = false, children}) => (<group>
  <Tex id="sky-day" p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={skyDay} basic />
  <Glow c="#ffd98a" p={[2.7, 3.75, -3.3]} s={0.42} /><Glow c="#fff3c8" p={[2.7, 3.75, -3.25]} s={0.3} />
  <Tex id={rival ? 'wall-rival' : 'wall-warm'} p={[0, 2.05, -1.95]} s={[8.4, 4.1]}
    draw={rival ? warungWall('#d8e2ea', '#5b7fb5', '#3a5a6e') : warungWall('#f7e3b8', '#f2c230', '#2f7a7e')} />
  <Tex id="floor-street" p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={tiles('#c8b898', '#b8a888', '#8a7a5a', 9)} />
  {sign && <Sign text={sign} p={[0, 3.02, -1.82]} w={1.7} h={0.46} bg={signBg} fg="#ffe9a0" />}
  {/* awning */}
  {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? '#f4ead6' : (rival ? '#5b7fb5' : '#c8432a')} p={[-1.9 + i * 0.475, 2.62, -1.42]} s={[0.475, 0.05, 0.95]} r={[0.42, 0, 0]} />)}
  <WindowUnit p={[-2.5, 1.7, -1.86]} w={0.95} h={1.3} warm curtain={rival ? '#5b7fb5' : '#e85a7a'} />
  <WindowUnit p={[2.5, 1.7, -1.86]} w={0.95} h={1.3} warm={!rival} curtain={rival ? '#5b7fb5' : '#2f6f73'} />
  <Garland p={[0, 2.32, -1.55]} f={f} w={3.0} />
  {/* birds */}
  {[-1.8, -0.6, 1.2].map((x, i) => <group key={i} position={[x + Math.sin(f * 0.03 + i * 2) * 0.18, 3.9 + i * 0.2, -2.7]}>
    <B c="#3a3a4a" p={[-0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, 0.45 + Math.sin(f * 0.35 + i) * 0.2]} />
    <B c="#3a3a4a" p={[0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, -0.45 - Math.sin(f * 0.35 + i) * 0.2]} />
  </group>)}
  {children}
  <FgCrates />
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t, lf, len} = shotAt(f);
  switch (name) {
    case 'bawa': {
      const u = 1 - (1 - t) * (1 - t), px = -1.35 + 2.5 * u;
      return <Exterior f={f} sign="WARUNG SAMBAL">
        <Counter p={[-1.6, 0, -1.15]} w={2.6} />
        <Pot p={[-1.7, 1.12, -1.15]} f={f} big={0.85} />
        <Paper p={[px + 0.45, 1.02 + Math.abs(Math.sin(lf * 0.35)) * 0.07, 0.02]} r={[0, -0.3, -0.35]} />
        <TableSet p={[1.85, 0, -0.7]} f={f} served />
      </Exterior>; }
    case 'lambai':
      return <Kitchen f={f}>
        <Pot p={[0.85, 1.12, -0.95]} f={f} />
        <TableSet p={[1.9, 0, 0.15]} f={f} served />
        <Sign text="SAMPAI JUMPA!" p={[0.95, 2.35, -1.8]} w={1.4} h={0.4} bg="#fdf6e0" fg="#3a2c1c" r={[0, 0, 0.05]} />
      </Kitchen>;
    case 'tanya':
      return <Kitchen f={f}>
        <Paper p={[0, 1.02, 0.05]} r={[0, 0, -0.08]} s={1.1} />
        <Sign text="KENAPA?" p={[0, 2.42, -1.7]} w={1.1} h={0.46} bg="#fdf6e0" fg="#b3261e" r={[0, 0, -0.04]} />
        <Pot p={[-1.75, 1.12, -0.95]} f={f} big={0.9} />
      </Kitchen>;
    case 'antre':
      return <Exterior f={f} sign="WARUNG SAMBAL">
        <Counter p={[0.1, 0, -1.25]} w={3.6} />
        <Pot p={[0.75, 1.12, -1.25]} f={f} big={0.9} />
        <Sign text="ANTRE DI SINI" p={[-0.85, 2.02, -1.3]} w={1.25} h={0.42} bg="#2f7a4a" fg="#fff4d6" r={[0, 0, 0.04]} />
        {[-1.5, -0.5, 0.5, 1.5].map((x, i) => <group key={i} position={[x, 0, 0.75]}>
          <C c="#3a3a44" p={[0, 0.4, 0]} s={[0.035, 0.8, 0.035]} />
          <Glow c="#f2c230" p={[0, 0.84, 0]} s={0.055} />
        </group>)}
        <B c="#c8432a" p={[0, 0.74 + Math.sin(f * 0.08) * 0.02, 0.75]} s={[3.1, 0.05, 0.05]} />
      </Exterior>;
    case 'aduk':
      return <Kitchen f={f}>
        <Pot p={[0.5, 0.84, -0.5]} f={f} big={1.15} />
        <Sign text="TANPA CATATAN" p={[-0.7, 2.02, -1.7]} w={1.2} h={0.42} bg="#fdf6e0" fg="#b3261e" r={[0, 0, -0.05]} />
        <B c="#b3261e" p={[-0.7, 2.02, -1.64]} s={[1.35, 0.07, 0.03]} r={[0, 0, -0.32]} />
        {[-1.35, -0.95, -0.55].map((x, i) => <group key={i} position={[x, 0.98, -0.75]}>
          <C c="#fdf6e0" p={[0, 0, 0]} s={[0.16, 0.09, 0.16]} />
          <S c={['#c8431a', '#f2a81e', '#2f7a4a'][i]} p={[0, 0.06, 0]} s={[0.12, 0.05, 0.12]} />
        </group>)}
      </Kitchen>;
    case 'intip':
      return <Kitchen f={f}>
        <WindowUnit p={[-0.85, 1.95, -1.86]} w={1.1} h={1.35} warm curtain="#2f6f73" />
        <Sign text="MENGINTIP!" p={[-0.35, 2.5, -1.7]} w={1.15} h={0.4} bg="#fdf6e0" fg="#3a2c1c" r={[0, 0, 0.05]} />
        <Paper p={[-0.3, 0.66, 0.18]} r={[-0.55, 0, 0.08]} s={0.8} />
        <Pot p={[0.3, 0.88, -0.7]} f={f} big={1.0} />
        <C c="#f2c230" p={[0.62, 1.62 + Math.sin(f * 0.11) * 0.04, -0.62]} s={[0.09, 0.22, 0.09]} r={[0, 0, 0.7]} />
        <Steam p={[0.35, 1.5, -0.7]} f={f + 4} />
      </Kitchen>;
    case 'kutip':
      return <Kitchen f={f}>
        <TableSet p={[-1.75, 0, -0.35]} f={f} />
        <TableSet p={[1.8, 0, -0.2]} f={f} />
        <Sign text="BELUM ADA|PELANGGAN" p={[0.8, 2.35, -1.75]} w={1.3} h={0.72} bg="#fdf6e0" fg="#3a5a6e" r={[0, 0, -0.04]} />
        <Clock p={[-1.55, 2.6, -1.84]} f={f} />
        <Pot p={[1.55, 1.12, -0.95]} f={f} empty big={0.9} />
        <Cat p={[-2.2, 0.95, -0.9]} f={f} />
      </Kitchen>;
    case 'selinap': {
      const book = t > 0.64;
      return <Kitchen f={f} night>
        <group position={[0.75, 0, -0.85]}>
          <B c="#5a4028" p={[0, 0.45, 0]} s={[1.15, 0.9, 0.55]} />
          <B c="#7a5a36" p={[0, 0.68, 0.3]} s={[0.95, 0.34, 0.06]} />
          <B c="#8a6a44" p={[0, 0.3, 0.3]} s={[0.95, 0.34, 0.06]} />
          <Glow c="#f2c230" p={[0, 0.68, 0.36]} s={0.045} /><Glow c="#f2c230" p={[0, 0.3, 0.36]} s={0.045} />
          {t > 0.42 && <B c="#6e5636" p={[0, 0.68, 0.48]} s={[0.9, 0.3, 0.34]} />}
        </group>
        {book && <BookRed p={[0.42, 1.0, -0.3]} r={[0, -0.2, 0.12]} s={0.9} />}
        <Pot p={[-1.8, 1.12, -0.95]} f={f} empty big={0.9} />
        <Cat p={[2.25, 0.95, -0.9]} f={f} />
        <Glow c="#fdf6d8" p={[-2.45, 2.45, -1.8]} s={0.16} />
      </Kitchen>; }
    case 'salin':
      return <Kitchen f={f} night>
        <group position={[-0.35, 0, -0.75]}>
          <B c="#7a4a22" p={[0, 0.66, 0]} s={[1.35, 0.08, 0.7]} />
          {[[-0.58, -0.26], [0.58, -0.26], [-0.58, 0.26], [0.58, 0.26]].map(([x, z], i) => <B key={i} c="#5a3616" p={[x, 0.32, z]} s={[0.07, 0.64, 0.07]} />)}
        </group>
        <BookRed p={[-0.52, 0.92, -0.62]} r={[-0.9, 0, 0.1]} s={0.95} />
        <Paper p={[-0.05, 0.74, -0.55]} r={[-Math.PI / 2.3, 0, 0.06]} s={0.95} />
        {/* candle */}
        <group position={[0.32, 0.78, -0.85]}>
          <C c="#fdf6e0" p={[0, 0.09, 0]} s={[0.05, 0.18, 0.05]} />
          <Flame p={[0, 0.2, 0.02]} f={f} s={0.55} />
          <Glow c="#ffd98a" p={[0, 0.3, 0.06]} s={0.11 + 0.02 * Math.sin(f * 0.4)} />
        </group>
        {/* dawn creeping in */}
        <mesh position={[-2.45, 2.1, -1.8]}><planeGeometry args={[0.95, 1.25]} />
          <meshBasicMaterial color="#ffb36b" transparent opacity={Math.max(0, (t - 0.55)) * 1.6} toneMapped={false} /></mesh>
        <Sign text="SEBELUM FAJAR" p={[0.8, 2.4, -1.75]} w={1.35} h={0.42} bg="#232c4e" fg="#ffe9a0" r={[0, 0, 0.04]} />
      </Kitchen>;
    case 'jebakan':
      return <group>
        <Tex id="sky-night" p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={skyNight} basic />
        <Tex id="wall-night" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={warungWall('#2c3558', '#232c4e', '#1e3444')} />
        <Tex id="floor-night" p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={tiles('#2c3350', '#232a44', '#161c30', 9)} />
        <B c="#5a4028" p={[0, 0.42, -0.75]} s={[3.2, 0.14, 0.85]} />
        <Paper p={[0, 1.15, -0.7]} r={[0, 0, -0.03]} s={1.02} tex />
        <SaltPile p={[-1.05, 0.49, -0.45]} s={1.15} />
        <group position={[1.05, 0.55, -0.45]}>
          <C c="#8a4a22" p={[0, 0.08, 0]} s={[0.2, 0.16, 0.2]} />
          <C c="#a85a2a" p={[0.16, 0.2, 0.08]} s={[0.16, 0.14, 0.16]} />
        </group>
        <LampHang p={[0, 3.0, -0.6]} f={f} />
        <FgCrates />
      </group>;
    case 'garam':
      return <Kitchen f={f}>
        <group position={[0.15, 0, -0.8]}>
          <B c="#7a4a22" p={[0, 0.66, 0]} s={[1.5, 0.08, 0.72]} />
          {[[-0.65, -0.27], [0.65, -0.27], [-0.65, 0.27], [0.65, 0.27]].map(([x, z], i) => <B key={i} c="#5a3616" p={[x, 0.32, z]} s={[0.07, 0.64, 0.07]} />)}
        </group>
        <Paper p={[-0.15, 0.74, -0.62]} r={[-Math.PI / 2.3, 0, -0.05]} />
        <Pot p={[0.55, 0.86, -0.6]} f={f} big={1.0} />
        <SaltPile p={[0.08, 0.7, -0.25]} s={0.3 + t * 0.35} />
        <group position={[-1.55, 0, -0.55]}>
          <S c="#e8d9b0" p={[0, 0.34, 0]} s={[0.34, 0.42, 0.3]} />
          <Sign text="GARAM" p={[0, 0.38, 0.3]} w={0.52} h={0.26} bg="#fdf6e0" fg="#3a2c1c" />
        </group>
        <Sign text="JEBAKAN!" p={[1.0, 2.3, -1.8]} w={0.95} h={0.42} bg="#b3261e" fg="#ffe9a0" r={[0, 0, 0.06]} />
      </Kitchen>;
    case 'asli':
      return <Kitchen f={f}>
        <Tex id="kertas-kosong" p={[0, 2.35, -1.84]} s={[0.95, 1.15]} r={[0, 0, 0.03]} draw={kertasKosongTex} basic />
        <Sign text="TIDAK TERTULIS" p={[0, 1.55, -1.8]} w={1.45} h={0.4} bg="#fdf6e0" fg="#b3261e" r={[0, 0, -0.03]} />
        <Pot p={[1.7, 1.12, -0.95]} f={f} big={0.95} />
        {[-0.5, -0.08, 0.34].map((x, i) => <group key={i} position={[x, 0.98, -0.7]}>
          <C c="#fdf6e0" p={[0, 0, 0]} s={[0.17, 0.1, 0.17]} />
          <S c={['#c8431a', '#f2c230', '#2f7a4a'][i]} p={[0, 0.07, 0]} s={[0.13, 0.06, 0.13]} />
        </group>)}
        <group position={[-1.8, 2.45, -1.84]}>
          <B c="#7a4a22" p={[0, 0, 0]} s={[0.8, 0.62, 0.06]} />
          <mesh position={[0, 0, 0.04]}><planeGeometry args={[0.68, 0.5]} /><meshBasicMaterial color="#f7e3b8" toneMapped={false} /></mesh>
          <Glow c="#fdf9f6" p={[-0.14, 0.05, 0.07]} s={0.13} /><Glow c="#fdf9f6" p={[0.16, 0.02, 0.07]} s={0.11} />
          <S c="#8f6aa8" p={[-0.14, -0.16, 0.06]} s={[0.16, 0.12, 0.05]} /><S c="#e88aa0" p={[0.16, -0.18, 0.06]} s={[0.15, 0.11, 0.05]} />
        </group>
      </Kitchen>;
    case 'spanduk':
      return <Exterior f={f} rival>
        <Sign text="BUKA! SAMBAL RAHASIA!" p={[0, 2.42, -1.55]} w={2.0} h={0.48} bg="#f2c230" fg="#b3261e" r={[0, 0, Math.sin(f * 0.05) * 0.02]} />
        {[-1.55, 1.55].map((x, i) => <group key={i} position={[x, 1.55 + Math.sin(f * 0.07 + i * 2) * 0.07, -0.85]}>
          <S c={i ? '#3f9a8c' : '#e85a7a'} p={[0, 0.35, 0]} s={[0.24, 0.3, 0.24]} />
          <S c={i ? '#f2c230' : '#5b7fb5'} p={[0.3, 0.55, 0.05]} s={[0.2, 0.25, 0.2]} />
          <C c="#8a7a5a" p={[0, -0.15, 0]} s={[0.012, 0.55, 0.012]} />
        </group>)}
        <Counter p={[0.3, 0, -1.2]} w={3.2} c="#3a5a6e" />
        <Pot p={[1.15, 1.12, -1.2]} f={f} big={0.9} />
        <TableSet p={[-1.9, 0, -0.3]} f={f} />
      </Exterior>;
    case 'meringis':
      return <Kitchen f={f}>
        <Counter p={[0, 0, -0.85]} w={4.2} c="#3a5a6e" />
        {[-0.75, 0.35].map((x, i) => <group key={i} position={[x, 0.92, -0.45]}>
          <C c="#fdf6e0" p={[0, 0, 0]} s={[0.2, 0.1, 0.2]} />
          <S c="#a85a2a" p={[0, 0.07, 0]} s={[0.15, 0.06, 0.15]} />
          <Steam p={[0, 0.14, 0]} f={f + i * 5} n={4} big={0.55} />
        </group>)}
        <Sign text="ASIN!" p={[-0.45, 2.35, -1.65]} w={0.85} h={0.42} bg="#fdf6e0" fg="#b3261e" r={[0, 0, -0.07]} />
        <Sign text="MANIS?!" p={[0.45, 2.55, -1.65]} w={1.0} h={0.42} bg="#fdf6e0" fg="#7a4a22" r={[0, 0, 0.06]} />
        <SaltPile p={[1.55, 0.85, -0.8]} s={0.8} />
        <Clock p={[-1.85, 2.6, -1.84]} f={f} />
      </Kitchen>;
    case 'antre2':
      return <Exterior f={f} sign="WARUNG SAMBAL">
        <Counter p={[-0.5, 0, -1.2]} w={3.4} />
        <Pot p={[-1.35, 1.12, -1.2]} f={f} big={0.95} />
        <group position={[-0.62, 0.98, -0.25]}>
          <C c="#fdf6e0" p={[0, 0, 0]} s={[0.2, 0.04, 0.2]} />
          <S c="#fdf6e0" p={[0, 0.06, 0]} s={[0.14, 0.07, 0.14]} />
          <Glow c="#c8431a" p={[0, 0.12, 0]} s={0.06} />
          <Steam p={[0, 0.16, 0]} f={f} n={4} big={0.6} />
        </group>
        <Sign text="ANTRE DI SINI" p={[0.85, 2.02, -1.3]} w={1.25} h={0.42} bg="#2f7a4a" fg="#fff4d6" r={[0, 0, -0.04]} />
        {[-1.2, -0.2, 0.8, 1.8].map((x, i) => <group key={i} position={[x, 0, 0.85]}>
          <C c="#3a3a44" p={[0, 0.4, 0]} s={[0.035, 0.8, 0.035]} />
          <Glow c="#f2c230" p={[0, 0.84, 0]} s={0.055} />
        </group>)}
        <B c="#c8432a" p={[0.3, 0.74 + Math.sin(f * 0.08) * 0.02, 0.85]} s={[3.1, 0.05, 0.05]} />
      </Exterior>;
    case 'kosong':
      return <Kitchen f={f}>
        <Pot p={[0.48, 0.86, -0.6]} f={f} empty big={1.05} />
        <Sign text="SEPI..." p={[0.4, 1.95, -1.65]} w={0.9} h={0.44} bg="#fdf6e0" fg="#3a5a6e" r={[0, 0, 0.05]} />
        <TableSet p={[-1.85, 0, -0.3]} f={f} />
        <group position={[1.9, 0.1, 0.1]} rotation={[0, 0.4, 1.35]}>
          <B c="#c8432a" p={[0, 0.45, 0]} s={[0.44, 0.06, 0.42]} />
          <B c="#a8382e" p={[0.2, 0.78, 0]} s={[0.06, 0.66, 0.42]} />
        </group>
        <Clock p={[-1.6, 2.65, -1.84]} f={f} />
        <Cat p={[2.3, 0.95, -0.9]} f={f} />
      </Kitchen>;
    case 'akhir':
      return <Kitchen f={f}>
        <Pot p={[0.62, 0.84, -0.6]} f={f} big={1.0} />
        <Tex id="kertas-kosong" p={[-0.95, 1.12, -0.5]} s={[0.72, 0.9]} r={[0, 0.25, -0.04]} draw={kertasKosongTex} basic />
        <group position={[0.42, 0.95, -0.05]}>
          <C c="#fdf6e0" p={[0, 0, 0]} s={[0.21, 0.04, 0.21]} />
          <S c="#fdf6e0" p={[0, 0.06, 0]} s={[0.15, 0.07, 0.15]} />
          <Glow c="#c8431a" p={[0, 0.12, 0]} s={0.06} />
          <Steam p={[0, 0.16, 0]} f={f} n={4} big={0.6} />
        </group>
        <TableSet p={[1.95, 0, 0.2]} f={f} served />
        <Sign text="TETAP RAMAI!" p={[-0.85, 2.45, -1.75]} w={1.25} h={0.42} bg="#f2c230" fg="#7a2f12" r={[0, 0, 0.04]} />
      </Kitchen>;
    default:
      return <Kitchen f={f} />;
  }
};
export const SetAfter: React.FC<P> = () => null;
