// Set: 14 latar kota malam berpindah (halte puing, interior angkot, terminal, neon, sekolah,
// pasar, RS, gang, jembatan, warung, jalan sepi, halte dulu emas, rumah istri, garasi fajar).
// Palet kuning angkot + biru tua malam + neon per lokasi. Kit primitives + canvas textures only.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '19_sopir_angkot/vo_track.mp3', bed: null};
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
// ---------- canvas painters ----------
const skyNight = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0a1230'); gr.addColorStop(0.6, '#16245c'); gr.addColorStop(1, '#24356e');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(255,250,220,${0.3 + R(i) * 0.7})`; g.beginPath(); g.arc(R(i + 3) * w, R(i + 21) * h * 0.85, 1 + R(i + 7) * 2.4, 0, 7); g.fill(); }
};
const skyGolden = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#e88a4a'); gr.addColorStop(0.55, '#f2b25e'); gr.addColorStop(1, '#fde3a8');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,240,210,.9)';
  for (let i = 0; i < 6; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.4, s = 40 + R(i + 7) * 60;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y, s, s * 0.32, 0, 0, 7); g.fill(); } }
};
const skyDawn = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2c4a7e'); gr.addColorStop(0.6, '#7e9cc4'); gr.addColorStop(1, '#f2c98a');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
};
const wallTex = (base: string, stripe: string, low: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 92) { g.fillStyle = stripe; g.globalAlpha = 0.32; g.fillRect(x, 0, 36, h * 0.74); g.globalAlpha = 1; }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(0,0,0,${0.04 + R(i) * 0.09})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h * 0.7, 24 + R(i + 9) * 80, 10 + R(i + 3) * 30, 0, 0, 7); g.fill(); }
  g.fillStyle = low; g.fillRect(0, h * 0.74, w, h * 0.26);
  g.strokeStyle = 'rgba(255,244,214,.4)'; g.lineWidth = 4;
  for (let x = 0; x <= w; x += 92) { g.beginPath(); g.moveTo(x, h * 0.74); g.lineTo(x, h); g.stroke(); }
};
const asphalt = (base: string, line: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(255,255,255,${R(i) * 0.09})`; g.fillRect(R(i + 5) * w, R(i + 9) * h, 3, 3); }
  g.fillStyle = line;
  for (let x = 0; x < w; x += 150) g.fillRect(x, h * 0.52, 84, 13);
  g.fillRect(0, h * 0.16, w, 8); g.fillRect(0, h * 0.88, w, 8);
};
const tiles = (c1: string, c2: string, line: string, n = 9) => (g: G, w: number, h: number) => {
  const tw = w / n, th = h / Math.round(n * h / w);
  for (let y = 0; y < Math.round(n * h / w); y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? c1 : c2; g.fillRect(x * tw, y * th, tw, th); }
  g.strokeStyle = line; g.lineWidth = 3;
  for (let x = 0; x <= n; x++) { g.beginPath(); g.moveTo(x * tw, 0); g.lineTo(x * tw, h); g.stroke(); }
  for (let y = 0; y <= Math.round(n * h / w); y++) { g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
};
const termosTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#b3261e'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#8c1a14'; g.fillRect(0, 0, w, h * 0.16); g.fillRect(0, h * 0.84, w, h * 0.16);
  g.fillStyle = '#fdf6e0'; g.fillRect(w * 0.12, h * 0.34, w * 0.76, h * 0.34);
  g.strokeStyle = '#f2c230'; g.lineWidth = 10; g.strokeRect(w * 0.12, h * 0.34, w * 0.76, h * 0.34);
  g.fillStyle = '#7a2f12'; g.textAlign = 'center';
  g.font = `bold ${h * 0.13}px Georgia,serif`; g.fillText('TEH', w / 2, h * 0.5, w * 0.7);
  g.font = `bold ${h * 0.095}px Georgia,serif`; g.fillText('UNTUKMU', w / 2, h * 0.62, w * 0.7);
};
// ---------- shared props ----------
const Steam: React.FC<{p: V; f: number; n?: number; big?: number}> = ({p, f, n = 5, big = 1}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => { const u = ((f * 0.016 + i / n) % 1);
    return <Glow key={i} c="#ffffff" p={[Math.sin(f * 0.07 + i * 2.1) * 0.08 * big, u * 0.55 * big, 0.03]} s={(0.03 + u * 0.07) * big} />; })}
</group>);
const LampPost: React.FC<{p: V; f: number; c?: string}> = ({p, f, c = '#ffd98a'}) => (<group position={p}>
  <C c="#26324e" p={[0, 1.35, 0]} s={[0.045, 2.7, 0.045]} />
  <B c="#26324e" p={[0.22, 2.68, 0]} s={[0.5, 0.06, 0.06]} />
  <Glow c={c} p={[0.44, 2.58, 0.03]} s={0.13 + 0.015 * Math.sin(f * 0.18)} />
  <Glow c="#fff3c8" p={[0.44, 2.58, 0.05]} s={0.075} />
</group>);
const Buildings: React.FC<{f: number; warm?: boolean}> = ({f, warm = false}) => (<group>
  {[-3.4, -2.2, -1.05, 0.15, 1.3, 2.45, 3.55].map((x, i) => {
    const hh = 1.9 + R(i + 31) * 1.7;
    return <group key={i} position={[x, 0, -2.75 - (i % 2) * 0.35]}>
      <B c={warm ? '#8a5a3e' : (i % 2 ? '#1a2750' : '#141f42')} p={[0, hh / 2 + 0.55, 0]} s={[1.05, hh, 0.5]} />
      {Array.from({length: 12}, (_, k) => {
        const wx = -0.34 + (k % 3) * 0.34, wy = 0.95 + Math.floor(k / 3) * (hh / 4.4);
        const lit = R(i * 17 + k * 7) > 0.42;
        return <Glow key={k} c={lit ? (k % 3 ? '#ffd98a' : '#9fe8ff') : '#0e1738'} p={[wx, wy, 0.27]} s={0.055} />;
      })}
    </group>; })}
</group>);
const Angkot: React.FC<{p: V; f: number; door?: boolean; sign?: string; flip?: boolean}> = ({p, f, door = false, sign, flip = false}) => (
  <group position={p} scale={[flip ? -1 : 1, 1, 1]}>
    <B c="#f2b234" p={[0, 0.98, 0]} s={[2.75, 1.12, 0.92]} />
    <mesh position={[0, 0.98, 0.465]}><planeGeometry args={[2.72, 1.1]} /><meshBasicMaterial color="#f7b733" toneMapped={false} /></mesh>
    <B c="#ffd23e" p={[0, 1.58, 0]} s={[2.6, 0.14, 0.98]} />
    <B c="#1d2c5e" p={[0, 0.58, 0.47]} s={[2.75, 0.2, 0.03]} />
    {/* window band */}
    <B c="#9fd4f2" p={[-0.15, 1.24, 0.47]} s={[2.25, 0.42, 0.03]} />
    {[-1.05, -0.5, 0.05, 0.6, 1.05].map((x, i) => <B key={i} c="#1d2c5e" p={[x, 1.24, 0.49]} s={[0.07, 0.44, 0.03]} />)}
    {/* cab front */}
    <B c="#f2b234" p={[1.32, 0.82, 0]} s={[0.34, 0.8, 0.9]} />
    <Glow c="#fff3c8" p={[1.5, 0.78, 0.28]} s={0.11 + 0.01 * Math.sin(f * 0.2)} />
    <Glow c="#ffe9a0" p={[1.56, 0.78, 0.28]} s={0.17} />
    <Sign text="RUTE|TERAKHIR" p={[1.18, 1.32, 0.5]} w={0.42} h={0.3} bg="#fdf6e0" fg="#b3261e" />
    {/* sliding door */}
    {door
      ? <group position={[0.62, 0.95, 0.52]} rotation={[0, -0.65, 0]}><B c="#e09a1e" p={[0.3, 0, 0]} s={[0.62, 1.05, 0.05]} /><B c="#9fd4f2" p={[0.3, 0.28, 0.04]} s={[0.5, 0.36, 0.03]} /></group>
      : <B c="#e09a1e" p={[0.72, 0.95, 0.48]} s={[0.62, 1.05, 0.03]} />}
    {sign && <Sign text={sign} p={[-0.55, 0.82, 0.5]} w={1.15} h={0.3} bg="#1d2c5e" fg="#ffd23e" />}
    {/* wheels */}
    {[-0.95, 0.95].map((x, i) => <group key={i} position={[x, 0.34, 0.42]} rotation={[Math.PI / 2, 0, 0]}>
      <C c="#1a1a22" p={[0, 0, 0]} s={[0.34, 0.16, 0.34]} />
      <C c="#c8ccd4" p={[0, 0.09, 0]} s={[0.16, 0.03, 0.16]} />
    </group>)}
    <Glow c="#ff5a4a" p={[-1.4, 0.8, 0.3]} s={0.07} />
  </group>);
const Halte: React.FC<{p: V; utuh?: boolean; sign: string; neon: string}> = ({p, utuh = false, sign, neon}) => (<group position={p}>
  {utuh ? <>
    <B c="#7a4a22" p={[-1.05, 1.05, 0]} s={[0.12, 2.1, 0.12]} /><B c="#7a4a22" p={[1.05, 1.05, 0]} s={[0.12, 2.1, 0.12]} />
    <B c="#b3261e" p={[0, 2.22, 0]} s={[2.7, 0.14, 1.0]} r={[0.1, 0, 0]} />
    <B c="#8a5a2e" p={[0, 0.55, -0.1]} s={[2.0, 0.09, 0.45]} />
    <B c="#8a5a2e" p={[0, 0.95, -0.32]} s={[2.0, 0.09, 0.08]} />
    {[-0.85, 0.85].map((x, i) => <B key={i} c="#5a3616" p={[x, 0.27, -0.1]} s={[0.09, 0.55, 0.4]} />)}
    <Sign text={sign} p={[0.12, 1.78, 0.18]} w={1.12} h={0.38} bg="#fdf6e0" fg="#7a2f12" />
  </> : <>
    <B c="#5a5e6a" p={[-1.0, 0.55, 0]} s={[0.16, 1.1, 0.16]} r={[0, 0, 0.14]} />
    <B c="#4a4e5a" p={[1.02, 0.3, 0]} s={[0.16, 0.6, 0.16]} r={[0, 0, -0.2]} />
    <B c="#6e7280" p={[-0.2, 0.14, 0.15]} s={[1.5, 0.28, 0.7]} r={[0, 0.15, 0.05]} />
    {[[-0.7, 0.3], [0.15, 0.42], [0.75, 0.26], [-0.25, 0.2]].map(([x, y], i) =>
      <B key={i} c={i % 2 ? '#7d828e' : '#5f646e'} p={[x, y * 0.55, 0.32]} s={[0.42, y, 0.4]} r={[0.1 * i, 0.3 * i, 0.12 * i]} />)}
    <Sign text={sign} p={[0, 1.42, 0.1]} w={1.18} h={0.38} bg="#26324e" fg={neon} r={[0, 0, -0.09]} />
    <B c="#3a3e4a" p={[0.1, 0.72, 0.02]} s={[0.09, 0.85, 0.09]} r={[0, 0, 0.1]} />
  </>}
</group>);
const Termos: React.FC<{p: V; f: number; s?: number; r?: V}> = ({p, f, s = 1, r = [0, 0, 0]}) => (
  <group position={p} rotation={r} scale={[s, s, s]}>
    <Tex id="termos" p={[0, 0, 0.285]} s={[0.52, 0.78]} draw={termosTex} basic />
    <C c="#b3261e" p={[0, 0, 0]} s={[0.27, 0.78, 0.27]} />
    <C c="#f2c230" p={[0, 0.46, 0]} s={[0.2, 0.16, 0.2]} />
    <C c="#8c1a14" p={[0, -0.43, 0]} s={[0.28, 0.1, 0.28]} />
    <Tor c="#8c1a14" p={[0.3, 0.12, 0]} s={0.17} r={[0, Math.PI / 2, 0]} />
    <Steam p={[0, 0.58, 0.05]} f={f} n={4} big={0.7} />
  </group>);
const ClockBig: React.FC<{p: V; f: number; label?: string}> = ({p, f, label = '00.00'}) => (<group position={p}>
  <C c="#fdf6e0" p={[0, 0, 0]} s={[0.42, 0.07, 0.42]} r={[Math.PI / 2, 0, 0]} />
  <Tor c="#1d2c5e" p={[0, 0, 0.05]} s={0.42} />
  <B c="#241726" p={[0, 0.14, 0.07]} s={[0.045, 0.3, 0.02]} />
  <B c="#241726" p={[0.1, 0.05, 0.07]} s={[0.04, 0.24, 0.02]} r={[0, 0, -1.2 + Math.sin(f * 0.05) * 0.1]} />
  <Glow c="#b3261e" p={[0, 0, 0.08]} s={0.05} />
  <Sign text={label} p={[0, -0.62, 0.05]} w={0.72} h={0.3} bg="#1d2c5e" fg="#ffd23e" />
</group>);
const CapSopir: React.FC<{p: V; r?: V}> = ({p, r = [0, 0, 0]}) => (<group position={p} rotation={r}>
  <S c="#1d2c5e" p={[0, 0, 0]} s={[0.3, 0.17, 0.3]} />
  <B c="#141f42" p={[0, -0.06, 0.3]} s={[0.42, 0.05, 0.3]} />
  <Glow c="#f2c230" p={[0, 0.05, 0.29]} s={0.06} />
</group>);
const Fg: React.FC<{kind?: string}> = ({kind = 'cones'}) => (<group>
  {kind === 'cones' && <>{[-1.05, 1.1].map((x, i) => <group key={i} position={[x, 0, 1.05]}>
    <Cone c="#e85a24" p={[0, 0.26, 0]} s={[0.24, 0.52, 0.24]} />
    <C c="#fdf6e0" p={[0, 0.28, 0]} s={[0.16, 0.12, 0.16]} />
    <B c="#b3261e" p={[0, 0.03, 0]} s={[0.44, 0.06, 0.44]} />
  </group>)}</>}
  {kind === 'crates' && <>{[-1.5, 1.55].map((x, i) => <group key={i} position={[x, 0, 1.15]}>
    <B c="#8a6a48" p={[0, 0.28, 0]} s={[0.72, 0.56, 0.6]} r={[0, 0.2, 0]} />
    {[0, 1, 2, 3].map((k) => <Glow key={k} c={['#e85a24', '#f2c230', '#3f9a8c', '#e85a7a'][k]} p={[-0.2 + (k % 2) * 0.38, 0.62, -0.1 + Math.floor(k / 2) * 0.25]} s={0.09} />)}
  </group>)}</>}
  {kind === 'rubble' && <>{[-1.55, 1.6].map((x, i) =>
    <B key={i} c={i % 2 ? '#6e7280' : '#565b66'} p={[x, 0.07, 1.32]} s={[0.48, 0.15, 0.4]} r={[0.08 * i, 0.35 * i, 0.1]} />)}</>}
  {kind === 'plants' && <>{[-1.5, 1.55].map((x, i) => <group key={i} position={[x, 0, 1.15]}>
    <C c="#b85a32" p={[0, 0.24, 0]} s={[0.3, 0.48, 0.3]} />
    <S c="#2f7a4a" p={[0, 0.66, 0]} s={[0.38, 0.32, 0.38]} />
    <Glow c="#e85a7a" p={[0.2, 0.78, 0.18]} s={0.05} /><Glow c="#f2c230" p={[-0.18, 0.74, 0.2]} s={0.045} />
  </group>)}</>}
</group>);
const Backdrop: React.FC<{sky?: string; wall?: [string, string, string]; ground?: [string, string]; tileFloor?: boolean; buildings?: boolean; children?: React.ReactNode}> =
  ({sky = 'night', wall, ground = ['#2e3a66', '#f2c230'], tileFloor = false, buildings = true, children}) => (<group>
    <Tex id={`sky-${sky}`} p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={sky === 'golden' ? skyGolden : sky === 'dawn' ? skyDawn : skyNight} basic />
    {sky === 'night' && <><Glow c="#fdf6d8" p={[2.75, 3.85, -3.3]} s={0.3} /><Glow c="#16245c" p={[2.88, 3.94, -3.28]} s={0.24} /></>}
    {sky === 'golden' && <Glow c="#fff3c8" p={[-2.6, 3.5, -3.3]} s={0.42} />}
    {buildings && <Buildings f={0} warm={sky === 'golden'} />}
    {wall && <Tex id={`wall-${wall[0]}`} p={[0, 2.0, -1.95]} s={[8.4, 4.0]} draw={wallTex(wall[0], wall[1], wall[2])} />}
    <Tex id={tileFloor ? `tile-${ground[0]}` : `asp-${ground[0]}`} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]}
      draw={tileFloor ? tiles(ground[0], ground[1], '#141c30', 9) : asphalt(ground[0], ground[1])} />
    {children}
  </group>);
const Interior: React.FC<{f: number; children?: React.ReactNode}> = ({f, children}) => (<group>
  <Tex id="wall-cabin" p={[0, 2.0, -1.55]} s={[8.4, 4.0]} draw={wallTex('#2c3558', '#f2b234', '#1d2c5e')} />
  <Tex id="tile-cabin" p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={tiles('#3a3e4a', '#2e323e', '#16181f', 9)} />
  {/* cabin windows with night city streaks */}
  {[-1.7, 0, 1.7].map((x, i) => <group key={i} position={[x, 2.05, -1.48]}>
    <B c="#1d2c5e" p={[0, 0, -0.03]} s={[1.35, 1.0, 0.08]} />
    <mesh position={[0, 0, 0.02]}><planeGeometry args={[1.2, 0.86]} /><meshBasicMaterial color="#24356e" toneMapped={false} /></mesh>
    {[-0.4, -0.1, 0.25].map((wx, k) => <Glow key={k} c={k % 2 ? '#ffd98a' : '#9fe8ff'} p={[wx + Math.sin(f * 0.09 + i + k) * 0.06, -0.22 + k * 0.2, 0.05]} s={0.05} />)}
  </group>)}
  {/* jok seats */}
  {[-0.52, 0.52].map((x, i) => <group key={i} position={[x, 0, -0.62]}>
    <B c="#2456a8" p={[0, 0.48, 0]} s={[0.78, 0.14, 0.62]} />
    <B c="#1d4488" p={[0, 0.92, -0.3]} s={[0.78, 0.85, 0.14]} />
    <B c="#f2b234" p={[0, 0.92, -0.22]} s={[0.78, 0.1, 0.03]} />
  </group>)}
  <Sign text="BANGKU DEPAN" p={[-0.12, 1.58, -0.88]} w={0.8} h={0.28} bg="#fdf6e0" fg="#b3261e" />
  {/* dashboard + steering wheel + driver cap on hook */}
  <B c="#26324e" p={[-0.75, 0.5, 0.18]} s={[1.15, 0.3, 0.36]} />
  <Tor c="#1a1a22" p={[-0.52, 0.86, 0.08]} s={0.25} r={[0.5, 0, Math.sin(f * 0.06) * 0.14]} />
  <Glow c="#f2c230" p={[-0.52, 0.86, 0.14]} s={0.055} />
  <CapSopir p={[-1.25, 1.62, -1.35]} r={[0.2, 0.3, 0.12]} />
  <Glow c="#ffd98a" p={[0, 2.85, -0.7]} s={0.14 + 0.012 * Math.sin(f * 0.2)} />
  {children}
  <Fg kind="cones" />
</group>);
export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t} = shotAt(f);
  switch (name) {
    case 'berhenti':
      return <Backdrop>
        <Halte p={[0.5, 0, -1.15]} sign="HALTE DIBONGKAR" neon="#9fe8ff" />
        <Angkot p={[-1.1, 0, -1.3]} f={f} door />
        <LampPost p={[-2.1, 0, -0.7]} f={f} />
        <Fg kind="rubble" />
      </Backdrop>;
    case 'pintu':
      return <Interior f={f} />;
    case 'tanya':
      return <Backdrop buildings={false} wall={['#3a4668', '#f2b234', '#26324e']} ground={['#4a5878', '#38466a']} tileFloor>
        <ClockBig p={[0, 2.55, -1.8]} f={f} label="24.00" />
        <Sign text="RUTE TERAKHIR" p={[0, 1.62, -1.82]} w={1.35} h={0.4} bg="#b3261e" fg="#ffe9a0" />
        {[-1.55, 1.55].map((x, i) => <group key={i} position={[x, 0, -0.95]}>
          <B c="#2456a8" p={[0, 0.48, 0]} s={[1.15, 0.1, 0.45]} />
          <B c="#1d4488" p={[0, 0.85, -0.22]} s={[1.15, 0.55, 0.09]} />
          {[-0.45, 0.45].map((lx, k) => <B key={k} c="#26324e" p={[lx, 0.23, 0]} s={[0.08, 0.46, 0.4]} />)}
        </group>)}
        <Fg kind="crates" />
      </Backdrop>;
    case 'berangkat':
      return <Backdrop>
        <B c="#26324e" p={[-1.75, 1.5, -1.5]} s={[0.28, 3.0, 0.28]} />
        <B c="#26324e" p={[1.75, 1.5, -1.5]} s={[0.28, 3.0, 0.28]} />
        <Sign text="TERMINAL" p={[0, 2.42, -1.5]} w={1.9} h={0.52} bg="#1d2c5e" fg="#ff5ad2" />
        <Glow c="#ff5ad2" p={[-1.15, 2.42, -1.42]} s={0.07 + 0.02 * Math.sin(f * 0.35)} />
        <Glow c="#4ae8ff" p={[1.15, 2.42, -1.42]} s={0.07 + 0.02 * Math.cos(f * 0.35)} />
        <Angkot p={[0.1, 0, -1.3]} f={f} />
        <LampPost p={[2.2, 0, -0.6]} f={f} c="#9fe8ff" />
        <Fg kind="cones" />
      </Backdrop>;
    case 'sekolah':
      return <Backdrop>
        {/* school fence + gate */}
        {Array.from({length: 11}, (_, i) => <B key={i} c="#2f7a4a" p={[-2.4 + i * 0.48, 0.85, -1.6]} s={[0.07, 1.7, 0.07]} />)}
        <B c="#256b3e" p={[0, 1.62, -1.6]} s={[5.2, 0.1, 0.09]} />
        <B c="#256b3e" p={[0, 0.35, -1.6]} s={[5.2, 0.1, 0.09]} />
        <Halte p={[-0.5, 0, -1.25]} utuh sign="HALTE SEKOLAH" neon="#7dff9a" />
        <Angkot p={[1.3, 0, -1.35]} f={f} door />
        {/* backpack on ground */}
        <group position={[-1.15, 0, 0.7]} scale={[0.75,0.75,0.75]}><B c="#b3261e" p={[0, 0.24, 0]} s={[0.42, 0.48, 0.3]} r={[0, 0.3, 0]} /><B c="#f2c230" p={[0, 0.3, 0.17]} s={[0.3, 0.24, 0.04]} /></group>
        <Fg kind="plants" />
      </Backdrop>;
    case 'pasar':
      return <Backdrop ground={['#2c2440', '#ff5ad2']}>
        {[-1.85, 0, 1.85].map((x, i) => <group key={i} position={[x, 0, -1.55]}>
          <Cone c={i % 2 ? '#e85a7a' : '#3f9a8c'} p={[0, 2.35, 0]} s={[1.05, 0.75, 1.05]} />
          <B c="#7a4a22" p={[0, 1.15, 0]} s={[1.5, 0.09, 0.7]} />
          {[-0.65, 0.65].map((lx, k) => <B key={k} c="#5a3616" p={[lx, 0.95, 0]} s={[0.08, 1.9, 0.08]} />)}
          {[0, 1, 2].map((k) => <Glow key={k} c={['#ffd98a', '#ff5ad2', '#4ae8ff'][k]} p={[-0.45 + k * 0.45, 1.92 + Math.sin(f * 0.1 + i + k) * 0.04, 0.3]} s={0.07} />)}
        </group>)}
        <Sign text="PASAR MALAM" p={[0, 2.55, -1.5]} w={1.7} h={0.46} bg="#4a1e5e" fg="#ffd23e" />
        <Angkot p={[1.35, 0, -0.95]} f={f} door sign="BANGKU DEPAN KOSONG" />
        <Fg kind="crates" />
      </Backdrop>;
    case 'dialog':
      return <Interior f={f} />;
    case 'rs':
      return <Backdrop buildings={false} wall={['#dfe9f2', '#9fd4f2', '#5b8ab5']} ground={['#3a4668', '#fdf6e0']}>
        <Sign text="RUMAH SAKIT" p={[0, 2.55, -1.82]} w={1.8} h={0.5} bg="#fdf6e0" fg="#b3261e" />
        <group position={[0, 2.02, -1.8]}><B c="#b3261e" p={[0, 0, 0]} s={[0.16, 0.52, 0.05]} /><B c="#b3261e" p={[0, 0, 0]} s={[0.52, 0.16, 0.05]} /></group>
        {[-1.6, 1.6].map((x, i) => <group key={i} position={[x, 1.55, -1.86]}>
          <B c="#5b8ab5" p={[0, 0, -0.03]} s={[1.0, 1.25, 0.08]} />
          <mesh position={[0, 0, 0.02]}><planeGeometry args={[0.88, 1.12]} /><meshBasicMaterial color="#cfeaf8" toneMapped={false} /></mesh>
        </group>)}
        {/* ambulance-ish white van */}
        <group position={[1.75, 0, -1.05]}>
          <B c="#fdf6e0" p={[0, 0.95, 0]} s={[1.9, 1.1, 0.9]} />
          <B c="#9fd4f2" p={[0.2, 1.22, 0.47]} s={[1.3, 0.4, 0.03]} />
          <B c="#b3261e" p={[-0.45, 0.78, 0.48]} s={[0.13, 0.42, 0.03]} /><B c="#b3261e" p={[-0.45, 0.78, 0.48]} s={[0.42, 0.13, 0.03]} />
          {[-0.6, 0.6].map((x, i) => <C key={i} c="#1a1a22" p={[x, 0.3, 0.42]} s={[0.3, 0.15, 0.3]} r={[Math.PI / 2, 0, 0]} />)}
          <Glow c="#ff5a4a" p={[0, 1.62, 0.2]} s={0.09 + 0.03 * Math.sin(f * 0.5)} />
        </group>
        <Angkot p={[-1.65, 0, -1.0]} f={f} door />
        <Fg kind="plants" />
      </Backdrop>;
    case 'gang':
      return <Backdrop buildings={false} wall={['#6e4a3a', '#8a5a44', '#4a3226']} ground={['#33302e', '#8a7a5a']}>
        <Sign text="GANG MELATI" p={[-0.85, 2.5, -1.82]} w={1.3} h={0.4} bg="#2f7a4a" fg="#fff4d6" r={[0, 0, 0.04]} />
        {/* laundry lines */}
        {[2.55, 2.15].map((y, row) => <group key={row}>
          <B c="#c8ccd4" p={[0.4, y, -1.35 + row * 0.25]} s={[4.4, 0.025, 0.025]} />
          {Array.from({length: 6}, (_, i) => <B key={i} c={['#e85a7a', '#4ae8ff', '#f2c230', '#7dff9a', '#fdf6e0', '#ff8a5a'][(i + row * 2) % 6]}
            p={[-1.5 + i * 0.72, y - 0.3, -1.35 + row * 0.25]} s={[0.52, 0.58, 0.04]} r={[0, 0, Math.sin(f * 0.07 + i * 1.7) * 0.07]} />)}
        </group>)}
        <Angkot p={[0.35, 0, -1.3]} f={f} />
        <LampPost p={[2.15, 0, -0.55]} f={f} />
        <Fg kind="plants" />
      </Backdrop>;
    case 'jembatan':
      return <Backdrop ground={['#1a2750', '#4ae8ff']}>
        {/* flyover deck + railing, city lights below */}
        <B c="#3a4668" p={[0, 0.32, -1.15]} s={[7.5, 0.22, 1.1]} />
        {Array.from({length: 13}, (_, i) => <B key={i} c="#5b7fb5" p={[-3.3 + i * 0.55, 0.78, -1.55]} s={[0.07, 0.72, 0.07]} />)}
        <B c="#7e9cc4" p={[0, 1.12, -1.55]} s={[7.5, 0.09, 0.09]} />
        {Array.from({length: 26}, (_, i) => <Glow key={i} c={i % 3 ? '#ffd98a' : '#9fe8ff'}
          p={[-3.4 + R(i + 61) * 6.8, 0.12 + R(i + 71) * 0.5, 0.75 + R(i + 81) * 0.9]} s={0.045} />)}
        <Angkot p={[0, 0.43, -1.45]} f={f} />
        <LampPost p={[-2.3, 0.43, -0.8]} f={f} c="#9fe8ff" />
        <LampPost p={[2.3, 0.43, -0.8]} f={f} c="#9fe8ff" />
      </Backdrop>;
    case 'klakson':
      return <Backdrop>
        <Halte p={[0.42, 0, -1.15]} sign="HALTE DIBONGKAR" neon="#9fe8ff" />
        <ClockBig p={[0.85, 2.35, -0.95]} f={f} />
        <Angkot p={[-1.2, 0, -1.35]} f={f} door />
        {/* honk rings */}
        {[0, 1].map((i) => { const u = ((f * 0.03 + i * 0.5) % 1);
          return <Tor key={i} c="#ffd23e" p={[0.62, 1.15, -0.45]} s={0.18 + u * 0.42} r={[0, 0.5, 0]} />; })}
        <Fg kind="rubble" />
      </Backdrop>;
    case 'warung':
      return <Backdrop buildings={false} wall={['#7a4a2e', '#a86a3e', '#4a3226']} ground={['#4a3a2c', '#6e5636']} tileFloor>
        <Sign text="WARUNG KOPI SOPIR" p={[0, 2.5, -1.82]} w={1.95} h={0.48} bg="#b3261e" fg="#ffe9a0" />
        {Array.from({length: 8}, (_, i) => <Glow key={i} c={i % 2 ? '#ffd98a' : '#ff8a5a'}
          p={[-1.9 + i * 0.55, 2.42 + Math.sin(f * 0.08 + i) * 0.05, -1.45]} s={0.065} />)}
        {/* counter + coffee cups + steam */}
        <B c="#5a4028" p={[0, 0.5, -1.25]} s={[4.4, 1.0, 0.6]} />
        <B c="#8a5a2e" p={[0, 1.04, -1.25]} s={[4.6, 0.09, 0.78]} />
        {[-1.3, -0.45, 0.45, 1.3].map((x, i) => <group key={i} position={[x, 1.09, -1.15]}>
          <C c="#fdf6e0" p={[0, 0.07, 0]} s={[0.11, 0.14, 0.11]} />
          <Steam p={[0, 0.16, 0]} f={f + i * 6} n={3} big={0.55} />
        </group>)}
        <CapSopir p={[1.5, 1.35, -1.7]} r={[0.15, -0.3, 0.1]} />
        <Fg kind="crates" />
      </Backdrop>;
    case 'sepi':
      return <Backdrop ground={['#1c2a22', '#3f6a4a']}>
        <Sign text="BATAS KOTA" p={[1.05, 1.55, -1.35]} w={1.15} h={0.42} bg="#2f7a4a" fg="#fff4d6" r={[0, 0, -0.05]} />
        <B c="#4a4e5a" p={[1.05, 0.65, -1.4]} s={[0.09, 1.35, 0.09]} />
        {/* power poles + wires, rice-field rows */}
        {[-2.4, -0.8, 1.9].map((x, i) => <group key={i} position={[x, 0, -1.9]}>
          <C c="#3a2c1c" p={[0, 1.6, 0]} s={[0.06, 3.2, 0.06]} />
          <B c="#3a2c1c" p={[0, 2.95, 0]} s={[0.95, 0.07, 0.07]} />
        </group>)}
        {Array.from({length: 18}, (_, i) => <Cone key={i} c="#2f6a3e"
          p={[-2.6 + (i % 9) * 0.62, 0.24, 0.95 + Math.floor(i / 9) * 0.55]} s={[0.17, 0.48, 0.17]} r={[0, 0, Math.sin(f * 0.05 + i) * 0.08]} />)}
        <Angkot p={[-0.25, 0, -1.3]} f={f} />
      </Backdrop>;
    case 'dulu':
      return <Backdrop sky="golden" ground={['#8a7a5a', '#fdf6e0']}>
        <Halte p={[-0.42, 0, -1.3]} utuh sign="HALTE MELATI" neon="#7a2f12" />
        <Angkot p={[1.2, 0, -1.35]} f={f} door />
        <Termos p={[-0.08, 0.78, 0.12]} f={f} s={0.62} r={[0, 0.2, -0.15]} />
        <Fg kind="plants" />
      </Backdrop>;
    case 'termos':
      return <Backdrop sky="golden" ground={['#8a7a5a', '#fdf6e0']}>
        <B c="#7a4a22" p={[0, 0.42, -0.7]} s={[3.0, 0.14, 0.85]} />
        <Termos p={[0, 1.05, -0.65]} f={f} s={1.35} r={[0, 0, -0.04]} />
        <Sign text="TEH UNTUKMU" p={[0, 2.32, -1.3]} w={1.35} h={0.42} bg="#fdf6e0" fg="#b3261e" r={[0, 0, 0.03]} />
        <Fg kind="plants" />
      </Backdrop>;
    case 'janji':
      return <Backdrop>
        <Halte p={[0.35, 0, -1.2]} sign="HALTE DIBONGKAR" neon="#ffd23e" />
        <Sign text="RUTE DITUTUP" p={[0.1, 0.62, -0.55]} w={1.05} h={0.36} bg="#fdf6e0" fg="#b3261e" r={[0, 0.15, 0.14]} />
        <Angkot p={[-1.85, 0, -1.05]} f={f} />
        <Fg kind="rubble" />
      </Backdrop>;
    case 'rumah':
      return <Backdrop buildings={false} wall={['#5e4a6e', '#7a5e8a', '#3e3049']} ground={['#3a3444', '#8a7a9a']} tileFloor>
        <Sign text="No. 7" p={[-1.35, 2.35, -1.82]} w={0.8} h={0.42} bg="#fdf6e0" fg="#4a2c5e" />
        {/* door + warm window + porch lamp */}
        <B c="#4a2c5e" p={[-0.85, 1.05, -1.88]} s={[0.95, 2.1, 0.1]} />
        <Glow c="#f2c230" p={[-0.55, 1.05, -1.8]} s={0.05} />
        <group position={[0.95, 1.75, -1.86]}>
          <B c="#3e3049" p={[0, 0, -0.03]} s={[1.15, 1.35, 0.08]} />
          <mesh position={[0, 0, 0.02]}><planeGeometry args={[1.0, 1.2]} /><meshBasicMaterial color="#ffca7a" toneMapped={false} /></mesh>
          <B c="#3e3049" p={[0, 0, 0.05]} s={[0.06, 1.2, 0.04]} /><B c="#3e3049" p={[0, 0, 0.05]} s={[1.0, 0.06, 0.04]} />
        </group>
        <Glow c="#ffd98a" p={[-0.15, 2.5, -1.7]} s={0.13 + 0.015 * Math.sin(f * 0.2)} />
        {/* fence */}
        {Array.from({length: 9}, (_, i) => <B key={i} c="#fdf6e0" p={[-2.2 + i * 0.55, 0.42, -0.95]} s={[0.11, 0.85, 0.06]} />)}
        <B c="#e8dcc8" p={[0, 0.68, -0.95]} s={[4.9, 0.08, 0.06]} />
        <Termos p={[0.35, 0.72, 0.18]} f={f} s={0.55} r={[0, 0.2, 0.12]} />
        <Fg kind="plants" />
      </Backdrop>;
    case 'puing':
      return <Backdrop>
        <Halte p={[0.45, 0, -1.15]} sign="HALTE DIBONGKAR" neon="#ff5ad2" />
        <Angkot p={[-1.3, 0, -1.35]} f={f} door />
        <Termos p={[0.78, 1.28, 0.02]} f={f} s={0.66} r={[0, 0.15, 0.35 + Math.sin(f * 0.22) * 0.18]} />
        <LampPost p={[2.15, 0, -0.65]} f={f} c="#ff5ad2" />
        <Fg kind="rubble" />
      </Backdrop>;
    case 'duduk':
      return <Interior f={f}>
        <Termos p={[0.95, 0.68, -0.1]} f={f} s={0.55} />
      </Interior>;
    case 'garasi':
      return <Backdrop sky="dawn" ground={['#3a4668', '#ffd23e']}>
        <Sign text="POOL ANGKOT" p={[0, 2.5, -1.7]} w={1.8} h={0.5} bg="#1d2c5e" fg="#ffd23e" />
        <B c="#26324e" p={[-2.0, 1.45, -1.7]} s={[0.26, 2.9, 0.26]} />
        <B c="#26324e" p={[2.0, 1.45, -1.7]} s={[0.26, 2.9, 0.26]} />
        <Angkot p={[-1.55, 0, -1.15]} f={f} sign="PARKIR" />
        <Angkot p={[1.6, 0, -1.25]} f={f} flip />
        <CapSopir p={[0.95, 0.32, 0.85]} r={[0.1, 0.4, 0]} />
        <Fg kind="cones" />
      </Backdrop>;
    default:
      return <Backdrop><Angkot p={[0, 0, -1.0]} f={f} door /></Backdrop>;
  }
};
export const SetAfter: React.FC<P> = () => null;
