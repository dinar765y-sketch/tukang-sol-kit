// Set: one shared morning-market stage redressed per shot — saturated stalls (red/teal/yellow
// awnings), legible in-scene lettering (PASAR PAGI, KORAN PAGI, HARGA BERAS NAIK!, SKOR BOLA 2-1,
// WARUNG KOPI, A B C), newspaper stacks + crates filling the foreground, secondary motion every
// shot (bunting flags, flying papers, steam, birds, word signs). Kit primitives + canvas textures.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '15_anak_koran/vo_track.mp3', bed: null};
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
  return <mesh position={p} rotation={r} receiveShadow><planeGeometry args={s} />{basic ? <meshBasicMaterial map={map} toneMapped={false} side={THREE.DoubleSide} /> : <meshToonMaterial map={map} />}</mesh>;
};
// ---------- canvas painters ----------
const skyDay = (top: string, mid: string, bot: string) => (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(0.55, mid); gr.addColorStop(1, bot);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.92)';
  for (let i = 0; i < 7; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.38, s = 36 + R(i + 7) * 62;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.34, 0, 0, 7); g.fill(); } }
};
const tiles = (c1: string, c2: string, line: string, n = 9) => (g: G, w: number, h: number) => {
  const tw = w / n, th = h / Math.round(n * h / w);
  for (let y = 0; y < Math.round(n * h / w); y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? c1 : c2; g.fillRect(x * tw, y * th, tw, th);
    g.fillStyle = `rgba(60,30,10,${R(x * 13 + y * 29) * 0.1})`; g.fillRect(x * tw, y * th, tw, th); }
  g.strokeStyle = line; g.lineWidth = 3;
  for (let x = 0; x <= n; x++) { g.beginPath(); g.moveTo(x * tw, 0); g.lineTo(x * tw, h); g.stroke(); }
  for (let y = 0; y <= Math.round(n * h / w); y++) { g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
};
const paperTex = (head: string, sub: string, accent = '#b3261e') => (g: G, w: number, h: number) => {
  g.fillStyle = '#fdf8ea'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#3a2c1c'; g.lineWidth = 12; g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = '#241726'; g.textAlign = 'center';
  g.font = `bold ${h * 0.085}px Georgia,serif`; g.fillText('KORAN PAGI', w / 2, h * 0.12);
  g.fillStyle = accent; g.fillRect(w * 0.08, h * 0.16, w * 0.84, h * 0.012);
  g.font = `bold ${h * 0.11}px Georgia,serif`; g.fillText(head, w / 2, h * 0.3, w * 0.88);
  g.font = `bold ${h * 0.065}px Georgia,serif`; g.fillStyle = '#3a2c1c'; g.fillText(sub, w / 2, h * 0.4, w * 0.86);
  // photo box + columns of print
  g.fillStyle = '#bcd4ea'; g.fillRect(w * 0.1, h * 0.46, w * 0.36, h * 0.24);
  g.fillStyle = '#f2c230'; g.beginPath(); g.arc(w * 0.2, h * 0.54, h * 0.045, 0, 7); g.fill();
  g.fillStyle = '#2f7a4a'; g.beginPath(); g.moveTo(w * 0.1, h * 0.7); g.lineTo(w * 0.28, h * 0.56); g.lineTo(w * 0.46, h * 0.7); g.fill();
  g.strokeStyle = 'rgba(58,44,28,.55)'; g.lineWidth = 5;
  for (let col = 0; col < 2; col++) for (let i = 0; i < 9; i++) { const x = w * (0.52 + col * 0.22), y = h * (0.48 + i * 0.028);
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + w * 0.18 * (0.7 + R(i + col * 9) * 0.3), y); g.stroke(); }
  for (let i = 0; i < 6; i++) { const y = h * (0.76 + i * 0.032);
    g.beginPath(); g.moveTo(w * 0.1, y); g.lineTo(w * (0.55 + R(i + 30) * 0.35), y); g.stroke(); }
};
const lettersTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#2c4a3e'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#8a6a3a'; g.lineWidth = 26; g.strokeRect(14, 14, w - 28, h - 28);
  g.textAlign = 'center'; g.fillStyle = '#fff4d6';
  g.font = `bold ${h * 0.2}px Georgia,serif`;
  g.fillText('A  B  C', w / 2, h * 0.3); g.fillText('D  E  F', w / 2, h * 0.55);
  g.fillStyle = '#f2c230'; g.fillText('?  ?  ?', w / 2, h * 0.82);
};
const abcTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#2c4a3e'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#8a6a3a'; g.lineWidth = 26; g.strokeRect(14, 14, w - 28, h - 28);
  g.textAlign = 'center'; g.fillStyle = '#fff4d6';
  g.font = `bold ${h * 0.19}px Georgia,serif`;
  g.fillText('A  B  C', w / 2, h * 0.28); g.fillText('K O R A N', w / 2, h * 0.55);
  g.fillStyle = '#f2c230'; g.font = `bold ${h * 0.13}px Georgia,serif`;
  g.fillText('baca pelan-pelan', w / 2, h * 0.8);
};
// ---------- shared props ----------
const Bunting: React.FC<{f: number; y?: number; z?: number}> = ({f, y = 2.95, z = -1.55}) => (<group>
  <B c="#5a4028" p={[0, y + 0.16, z]} s={[6.4, 0.03, 0.03]} r={[0, 0, 0.02]} />
  {Array.from({length: 11}, (_, i) => { const x = -2.9 + i * 0.58, sag = Math.cos(x / 3.2 * Math.PI / 2) * -0.22;
    return <B key={i} c={['#c8432a', '#f2c230', '#2f7a7e', '#e85a7a', '#3f9a5a'][i % 5]}
      p={[x, y + sag + Math.sin(f * 0.12 + i * 1.3) * 0.035, z]} s={[0.34, 0.42, 0.03]}
      r={[Math.sin(f * 0.12 + i) * 0.18, 0, Math.sin(f * 0.1 + i * 1.7) * 0.14]} />; })}
</group>);
const FlyingPapers: React.FC<{f: number; n?: number}> = ({f, n = 5}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = ((f * 0.006 + i / n) % 1), x = -2.6 + u * 5.2;
    return <B key={i} c="#fdf8ea" p={[x, 1.5 + Math.sin(f * 0.09 + i * 2.1) * 0.45 + i * 0.16, -1.15 - (i % 3) * 0.25]}
      s={[0.34, 0.44, 0.015]} r={[f * 0.05 + i, f * 0.07 + i * 2, Math.sin(f * 0.08 + i) * 0.5]} />; })}
</group>);
const Birds: React.FC<{f: number}> = ({f}) => (<group>
  {[-1.7, -0.6, 1.2].map((x, i) => <group key={i} position={[x + Math.sin(f * 0.02 + i * 2) * 0.35, 3.5 + i * 0.2, -2.7]}>
    <B c="#3a3a4a" p={[-0.12, 0, 0]} s={[0.26, 0.035, 0.035]} r={[0, 0, 0.45 + Math.sin(f * 0.35 + i) * 0.25]} />
    <B c="#3a3a4a" p={[0.12, 0, 0]} s={[0.26, 0.035, 0.035]} r={[0, 0, -0.45 - Math.sin(f * 0.35 + i) * 0.25]} />
  </group>)}
</group>);
const Stack: React.FC<{p: V; s?: number; r?: number}> = ({p, s = 1, r = 0}) => (<group position={p} rotation={[0, r, 0]} scale={[s, s, s]}>
  {Array.from({length: 6}, (_, i) => <B key={i} c={i % 2 ? '#f4ead6' : '#fdf8ea'} p={[(R(i) - 0.5) * 0.05, 0.035 + i * 0.055, (R(i + 9) - 0.5) * 0.05]}
    s={[0.52, 0.05, 0.38]} r={[0, (R(i + 3) - 0.5) * 0.22, 0]} />)}
  <B c="#b3261e" p={[0, 0.2, 0]} s={[0.54, 0.045, 0.09]} />
  <B c="#241726" p={[0, 0.375, 0.1]} s={[0.4, 0.012, 0.07]} />
  <B c="#b3261e" p={[0, 0.375, -0.02]} s={[0.34, 0.012, 0.09]} />
</group>);
const Sheet: React.FC<{p: V; id: string; head: string; sub: string; w?: number; h?: number; r?: V; accent?: string}> =
  ({p, id, head, sub, w = 0.55, h = 0.72, r, accent}) => (<group position={p} rotation={r}>
    <B c="#e8dcc0" p={[0, 0, -0.012]} s={[w + 0.03, h + 0.03, 0.02]} />
    <Tex id={id} p={[0, 0, 0.005]} s={[w, h]} draw={paperTex(head, sub, accent)} basic />
  </group>);
const Crates: React.FC<{p: V}> = ({p}) => (<group position={p}>
  <B c="#a8703a" p={[0, 0.28, 0]} s={[0.62, 0.56, 0.55]} r={[0, 0.15, 0]} />
  <B c="#8a5a2e" p={[0.08, 0.78, -0.05]} s={[0.5, 0.44, 0.45]} r={[0, -0.2, 0]} />
  {[-0.15, 0.1].map((x, i) => <S key={i} c={i ? '#e85a2a' : '#f2c230'} p={[x, 1.06, 0.08]} s={[0.11, 0.11, 0.11]} />)}
  <C c="#2f7a7e" p={[-0.58, 0.34, 0.12]} s={[0.26, 0.68, 0.26]} />
  <C c="#25666a" p={[-0.58, 0.7, 0.12]} s={[0.28, 0.06, 0.28]} />
</group>);
const Basket: React.FC<{p: V; c?: string}> = ({p, c = '#e85a2a'}) => (<group position={p}>
  <C c="#b8863e" p={[0, 0.22, 0]} s={[0.34, 0.44, 0.34]} />
  <Tor c="#8a6428" p={[0, 0.45, 0]} s={0.34} r={[Math.PI / 2, 0, 0]} />
  {[[-0.14, 0.05], [0.12, 0.1], [0, -0.12], [0.16, -0.08]].map(([x, z], i) =>
    <S key={i} c={i % 2 ? c : '#f2c230'} p={[x, 0.52, z]} s={[0.13, 0.13, 0.13]} />)}
</group>);
const Stall: React.FC<{p: V; awn: string; sign: string; signBg?: string; goods?: string[]}> = ({p, awn, sign, signBg = '#7a2f3a', goods = ['#e85a2a', '#f2c230', '#3f9a5a']}) => (<group position={p}>
  <B c="#8a5a34" p={[0, 0.5, 0]} s={[1.9, 1.0, 0.7]} />
  <B c="#a8703a" p={[0, 1.03, 0.05]} s={[2.0, 0.08, 0.85]} />
  {[-0.88, 0.88].map((x, i) => <C key={i} c="#6a4a2a" p={[x, 1.45, 0.3]} s={[0.045, 1.9, 0.045]} />)}
  {Array.from({length: 6}, (_, i) => <B key={i} c={i % 2 ? '#f4ead6' : awn} p={[-0.85 + i * 0.34, 2.42, 0.18]} s={[0.34, 0.05, 1.05]} r={[0.38, 0, 0]} />)}
  <B c={signBg} p={[0, 2.02, 0.42]} s={[1.55, 0.4, 0.05]} />
  {[-0.6, 0, 0.6].map((x, i) => <group key={i} position={[x, 1.07, 0.12]}>
    <C c="#b8863e" p={[0, 0.1, 0]} s={[0.26, 0.2, 0.26]} />
    {[[-0.1, 0.05], [0.1, 0.02], [0, -0.1]].map(([gx, gz], k) =>
      <S key={k} c={goods[(i + k) % goods.length]} p={[gx, 0.27, gz]} s={[0.11, 0.11, 0.11]} />)}
  </group>)}
</group>);
const Bench: React.FC<{p: V; r?: number}> = ({p, r = 0}) => (<group position={p} rotation={[0, r, 0]}>
  <B c="#8a5a2e" p={[0, 0.46, 0]} s={[1.5, 0.08, 0.42]} />
  <B c="#7a4a22" p={[0, 0.82, -0.2]} s={[1.5, 0.3, 0.06]} />
  {[-0.62, 0.62].map((x, i) => <B key={i} c="#5a3616" p={[x, 0.22, 0]} s={[0.08, 0.44, 0.36]} />)}
</group>);
const ChairS: React.FC<{p: V; r?: number}> = ({p, r = 0}) => (<group position={p} rotation={[0, r, 0]}>
  <B c="#2f7a7e" p={[0, 0.45, 0]} s={[0.5, 0.07, 0.46]} />
  <B c="#25666a" p={[0, 0.8, -0.21]} s={[0.5, 0.66, 0.06]} />
  {[[-0.2, -0.17], [0.2, -0.17], [-0.2, 0.17], [0.2, 0.17]].map(([x, z], i) => <B key={i} c="#1e4a4e" p={[x, 0.22, z]} s={[0.055, 0.44, 0.055]} />)}
</group>);
const LampPost: React.FC<{p: V; lit?: boolean}> = ({p, lit = false}) => (<group position={p}>
  <C c="#2c3a4a" p={[0, 1.25, 0]} s={[0.05, 2.5, 0.05]} />
  <C c="#2c3a4a" p={[0, 0.06, 0]} s={[0.16, 0.12, 0.16]} />
  <Cone c="#2c3a4a" p={[0, 2.72, 0]} s={[0.24, 0.22, 0.24]} />
  <Glow c={lit ? '#ffd98a' : '#e8f0f8'} p={[0, 2.52, 0]} s={0.13} />
</group>);
const Tree: React.FC<{p: V; f: number}> = ({p, f}) => (<group position={p}>
  <C c="#6a4a2a" p={[0, 0.7, 0]} s={[0.11, 1.4, 0.11]} />
  <S c="#3f9a5a" p={[Math.sin(f * 0.04) * 0.03, 1.85, 0]} s={[0.66, 0.76, 0.66]} />
  <S c="#2f7a4a" p={[0.4, 1.5, 0.15]} s={[0.44, 0.46, 0.44]} />
  <Glow c="#e85a7a" p={[0.32, 2.05, 0.48]} s={0.06} /><Glow c="#f2c230" p={[-0.3, 1.8, 0.48]} s={0.055} />
</group>);
// market shell: sky + stalls + floor + bunting + foreground props; variant changes signs/sky
const Market: React.FC<{f: number; sky?: 'day' | 'dusk' | 'sunset'; main: string; mainBg?: string; left?: string; right?: string}> =
  ({f, sky = 'day', main, mainBg = '#b3261e', left = 'SAYUR SEGAR', right = 'BUAH MANIS'}) => (<group>
  <Tex id={`sky-${sky}`} p={[0, 3.4, -3.45]} s={[11, 4.6]} basic
    draw={sky === 'day' ? skyDay('#4a9ae8', '#8ec8f2', '#f7e3b0') : sky === 'dusk' ? skyDay('#3a4a8a', '#7a6aa8', '#e8a86a') : skyDay('#5a6ac8', '#e88a5a', '#ffd98a')} />
  <Glow c="#ffd98a" p={[2.55, 3.7, -3.3]} s={sky === 'day' ? 0.4 : 0.5} />
  <Glow c="#fff3c8" p={[2.55, 3.7, -3.25]} s={0.28} />
  <Birds f={f} />
  {/* back buildings */}
  {[[-3.2, 2.5, '#e8a86a'], [-1.7, 3.1, '#d98a6a'], [1.8, 2.9, '#c8a878'], [3.3, 2.4, '#e0b088']].map(([x, hgt, c], bi) => <group key={bi} position={[x as number, 0, -2.85]}>
    <B c={c as string} p={[0, (hgt as number) / 2, 0]} s={[1.45, hgt as number, 0.5]} />
    <B c="#8a4a32" p={[0, (hgt as number) + 0.12, 0]} s={[1.62, 0.24, 0.62]} r={[0, 0, bi % 2 ? 0.06 : -0.06]} />
    {Array.from({length: 6}, (_, i) => <mesh key={i} position={[-0.38 + (i % 2) * 0.76, 0.7 + Math.floor(i / 2) * 0.75, 0.27]}>
      <planeGeometry args={[0.34, 0.46]} /><meshBasicMaterial color={R(bi * 9 + i) > 0.5 ? '#ffe2a8' : '#9fc4e8'} toneMapped={false} /></mesh>)}
  </group>)}
  <Stall p={[-2.15, 0, -1.75]} awn="#2f7a7e" sign={left} signBg="#25666a" />
  <Stall p={[2.15, 0, -1.75]} awn="#e8a02a" sign={right} signBg="#8a5a12" goods={['#e85a7a', '#c8432a', '#f2c230']} />
  <Sign text={main} p={[0, 2.86, -1.95]} w={2.0} h={0.48} bg={mainBg} fg="#ffe9a0" />
  <Bunting f={f} y={2.68} />
  <Tex id="pasar-floor" p={[0, 0.01, 0.6]} s={[9, 5.4]} r={[-Math.PI / 2, 0, 0]} draw={tiles('#d8b088', '#c8a078', '#a87f56', 9)} />
  <B c="#b08a5e" p={[0, 0.05, -1.35]} s={[9, 0.1, 0.45]} />
  <B c="#a83a4a" p={[0, 0.02, 0.55]} s={[3.4, 0.035, 1.15]} />
  {Array.from({length: 7}, (_, i) => <B key={i} c="#fdf8ea" p={[-1.35 + i * 0.45, 0.045, 0.72 + (i % 3) * 0.22]} s={[0.3, 0.015, 0.4]} r={[0, R(i + 50) * 1.2, 0]} />)}
  <LampPost p={[-3.05, 0, -0.7]} lit={sky !== 'day'} />
  <LampPost p={[3.05, 0, -0.7]} lit={sky !== 'day'} />
  <Tree p={[-3.25, 0, -1.2]} f={f} />
  <Tree p={[3.3, 0, -1.25]} f={f + 20} />
  {/* foreground fill (edges, low) */}
  <Crates p={[-1.28, 0, 0.62]} />
  <Basket p={[1.32, 0, 0.68]} />
  <Stack p={[1.08, 0, 0.38]} s={0.9} r={0.3} />
  <Stack p={[-1.1, 0, 0.35]} s={0.85} r={-0.25} />
</group>);
const WarungSet: React.FC<{f: number}> = ({f}) => (<group>
  <Market f={f} main="WARUNG KOPI" mainBg="#5a3616" left="KOPI PANAS" right="GORENGAN" />
  {/* stall counter + kettle steam behind the readers */}
  <group position={[-1.38, 0, -1.15]}>
    <B c="#7a4a22" p={[0, 0.55, 0]} s={[1.5, 1.1, 0.6]} />
    <B c="#8a5a2e" p={[0, 1.13, 0.05]} s={[1.65, 0.07, 0.75]} />
    <C c="#6e7280" p={[-0.35, 1.32, 0]} s={[0.19, 0.3, 0.19]} />
    <Cone c="#4a4e5a" p={[-0.35, 1.55, 0]} s={[0.12, 0.16, 0.12]} />
    {Array.from({length: 4}, (_, i) => { const u = ((f * 0.012 + i * 0.25) % 1);
      return <Glow key={i} c="#ffffff" p={[-0.35 + Math.sin(f * 0.09 + i * 2) * 0.05, 1.72 + u * 0.5, 0.05]} s={0.035 + u * 0.06} />; })}
    {[-0.02, 0.3, 0.58].map((x, i) => <group key={i} position={[x, 1.2, 0.12]}>
      <C c="#fdf6e0" p={[0, 0, 0]} s={[0.075, 0.07, 0.075]} />
      <C c="#5a3616" p={[0, 0.037, 0]} s={[0.065, 0.012, 0.065]} />
    </group>)}
    <Sign text="KOPI 5 RIBU" p={[0, 0.72, 0.34]} w={1.05} h={0.36} bg="#f2c230" fg="#5a3616" />
  </group>
  <ChairS p={[-0.58, 0, -0.62]} r={0.2} />
  <ChairS p={[0.08, 0, -0.67]} r={-0.15} />
  <group position={[-0.3, 0, -0.15]}>
    <C c="#7a4a22" p={[0, 0.54, 0]} s={[0.55, 0.06, 0.55]} />
    <C c="#5a3616" p={[0, 0.26, 0]} s={[0.08, 0.52, 0.08]} />
    <C c="#fdf6e0" p={[0.18, 0.61, 0.1]} s={[0.07, 0.07, 0.07]} />
    <C c="#5a3616" p={[0.18, 0.65, 0.1]} s={[0.06, 0.012, 0.06]} />
  </group>
  <Sheet p={[-0.58, 0.82, -0.28]} id="paper-warung" head="BERITA PAGI" sub="dibaca keras-keras" w={0.52} h={0.66} r={[-0.18, 0.1, 0]} />
  <FlyingPapers f={f} n={3} />
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t} = shotAt(f);
  switch (name) {
    case 'jaja': return (<group>
      <Market f={f} main="PASAR PAGI" />
      <Sheet p={[-0.04, 0.98 + Math.sin(f * 0.25) * 0.04, -0.12]} id="paper-hook" head="SEMUA BERITA!" sub="hari ini, lengkap" w={0.5} h={0.64} r={[0, -0.15, Math.sin(f * 0.5) * 0.22]} />
      <Stack p={[-1.15, 0, -0.15]} s={0.9} />
      <FlyingPapers f={f} n={4} />
    </group>);
    case 'tunjuk': return (<group>
      <Market f={f} main="KORAN PAGI" mainBg="#232946" />
      <Stack p={[0.12, 0.3, -0.42]} s={1.1} />
      <B c="#8a5a2e" p={[0.12, 0.16, -0.42]} s={[0.85, 0.32, 0.65]} />
      <Sign text="BELUM DIBUKA!" p={[0.15, 1.52, -0.95]} w={1.3} h={0.42} bg="#b3261e" fg="#fff4d6" r={[0, 0, -0.04]} />
    </group>);
    case 'tanya': return (<group>
      <Market f={f} main="KOK BISA?" mainBg="#2f6f73" />
      <Stack p={[1.15, 0, -0.15]} s={0.9} />
      <Sign text="?" p={[-0.8, 1.85, -0.9]} w={0.5} h={0.62} bg="#f2c230" fg="#7a2f12" r={[0, 0, Math.sin(f * 0.1) * 0.08]} />
      <Sign text="BELUM DIBACA" p={[1.4, 1.55, -1.2]} w={1.2} h={0.4} bg="#fdf6e0" fg="#b3261e" r={[0, -0.2, 0.04]} />
      <FlyingPapers f={f} n={3} />
    </group>);
    case 'lari': { const tx = -1.6 + 3.2 * t; return (<group>
      <Market f={f} main="PASAR PAGI" />
      <Stack p={[tx - 0.05, 0.62 + Math.abs(Math.sin(f * 0.45)) * 0.07, -0.1]} s={0.8} r={0.2} />
      {Array.from({length: 4}, (_, i) => <B key={i} c="#fdf8ea" p={[tx - 0.45 - i * 0.3, 0.75 + Math.sin(f * 0.3 + i * 1.8) * 0.22, -0.55 - i * 0.12]}
        s={[0.3, 0.4, 0.015]} r={[f * 0.06 + i, i, Math.sin(f * 0.2 + i) * 0.6]} />)}
      <Sign text="KORAN PAGI!" p={[0, 1.7, -1.5]} w={1.5} h={0.46} bg="#b3261e" fg="#ffe9a0" />
    </group>); }
    case 'teriak': return (<group>
      <Market f={f} main="JUDUL BESAR" mainBg="#7a2f3a" />
      <Sheet p={[-0.14, 0.98 + Math.sin(f * 0.25) * 0.04, -0.08]} id="paper-teriak" head="HARGA BERAS NAIK!" sub="judul besar hari ini" w={0.52} h={0.66} r={[0, -0.12, Math.sin(f * 0.5) * 0.22]} />
      <Sign text="HARGA BERAS|NAIK!" p={[1.05, 1.85, -1.15]} w={1.35} h={0.85} bg="#b3261e" fg="#fff4d6" r={[0, -0.18, -0.03]} />
      <Stack p={[-1.2, 0, -0.15]} s={0.9} />
    </group>);
    case 'uji': return (<group>
      <Market f={f} main="TES INGATAN" mainBg="#5a3a8a" />
      <Sign text="HARGA BERAS?" p={[-0.52, 1.95, -0.95]} w={1.05} h={0.42} bg="#fdf6e0" fg="#3a2c1c" r={[0, 0.12, -0.04]} />
      <Sign text="SKOR BOLA?" p={[0.58, 2.2, -1.3]} w={1.0} h={0.4} bg="#fdf6e0" fg="#2f7a4a" r={[0, -0.12, 0.04]} />
      <Stack p={[1.15, 0, -0.15]} s={0.9} />
    </group>);
    case 'jawab': return (<group>
      <Market f={f} main="JAWAB SEMUA!" mainBg="#2f7a4a" />
      <Sign text="BERAS 12 RIBU" p={[-0.85, 1.95, -1.2]} w={1.15} h={0.44} bg="#f2c230" fg="#5a3616" r={[0, 0.18, -0.04]} />
      <Sign text="SKOR 2-1" p={[0.35, 2.3, -1.45]} w={1.1} h={0.42} bg="#2f7a4a" fg="#fff4d6" />
      <Stack p={[-1.1, 0, -0.1]} s={0.9} />
      <FlyingPapers f={f} n={4} />
    </group>);
    case 'kutip': return (<group>
      <Market f={f} main="OLAHRAGA?" mainBg="#2f7a4a" />
      <Sign text="HALAMAN BERAPA?" p={[-0.8, 2.0, -0.95]} w={1.45} h={0.46} bg="#fdf6e0" fg="#3a2c1c" r={[0, 0.1, -0.03]} />
      <Stack p={[1.2, 0, -0.15]} s={0.9} />
      <S c="#fdf8ea" p={[1.45, 0.32, 0.25]} s={[0.3, 0.3, 0.3]} />
      <S c="#241726" p={[1.45, 0.42, 0.48]} s={[0.11, 0.11, 0.06]} />
      <S c="#241726" p={[1.28, 0.22, 0.48]} s={[0.09, 0.09, 0.06]} />
    </group>);
    case 'halaman': return (<group>
      <Market f={f} main="HALAMAN 7" mainBg="#2f7a4a" />
      <Sheet p={[0.4, 0.92, -0.6]} id="paper-olahraga" head="OLAHRAGA" sub="skor akhir 2 - 1" w={0.8} h={1.02} r={[0, -0.08, 0.02]} accent="#2f7a4a" />
      <B c="#8a5a2e" p={[0.45, 0.2, -0.6]} s={[1.15, 0.4, 0.6]} />
      <Sign text="TEPAT!" p={[-0.85, 1.78, -1.2]} w={0.85} h={0.42} bg="#f2c230" fg="#7a2f12" r={[0, 0.18, -0.05]} />
    </group>);
    case 'terlambat': { const cx = 1.7 - 0.95 * t; return (<group>
      <Market f={f} main="KORAN TELAT!" mainBg="#b3261e" />
      <Stack p={[cx, 1.28 + Math.abs(Math.sin(f * 0.45)) * 0.06, -0.6]} s={1.05} r={-0.15} />
      <group position={[-0.7, 2.15, -1.35]}>
        <C c="#fdf6e0" p={[0, 0, 0]} s={[0.42, 0.07, 0.42]} r={[Math.PI / 2, 0, 0]} />
        <Tor c="#7a2f12" p={[0, 0, 0.05]} s={0.42} />
        <B c="#241726" p={[0.08, 0.1, 0.07]} s={[0.045, 0.3, 0.02]} r={[0, 0, -0.6]} />
        <B c="#241726" p={[-0.1, 0.03, 0.07]} s={[0.045, 0.22, 0.02]} r={[0, 0, 1.2]} />
      </group>
      <Sign text="TERLAMBAT!" p={[0.75, 2.25, -1.4]} w={1.35} h={0.46} bg="#b3261e" fg="#fff4d6" r={[0, -0.1, 0.04]} />
      <FlyingPapers f={f} n={5} />
    </group>); }
    case 'panik': return (<group>
      <Market f={f} main="BERITA APA?!" mainBg="#7a2f3a" />
      <Sign text="TIDAK TAHU!" p={[-0.88, 1.92, -1.1]} w={1.2} h={0.42} bg="#fdf6e0" fg="#b3261e" r={[0, 0.15, Math.sin(f * 0.2) * 0.06]} />
      <Sign text="KORANNYA MANA?" p={[0.72, 2.18, -1.35]} w={1.5} h={0.46} bg="#fdf6e0" fg="#3a2c1c" r={[0, -0.12, Math.sin(f * 0.2 + 2) * 0.06]} />
      <Stack p={[0.05, 0, -0.55]} s={0.7} />
      <FlyingPapers f={f} n={6} />
    </group>);
    case 'rahasia': return (<group>
      <Market f={f} sky="dusk" main="RAHASIA" mainBg="#232946" />
      <Sheet p={[0.42, 0.58, -0.45]} id="paper-rahasia" head="BERITA PAGI" sub="hurufnya asing semua" w={0.52} h={0.66} r={[-0.25, -0.12, 0.05]} />
      <B c="#8a5a2e" p={[0.5, 0.14, -0.4]} s={[0.9, 0.28, 0.6]} />
      <Sign text="tidak bisa dibaca" p={[-1.25, 1.65, -1.2]} w={1.35} h={0.42} bg="#fdf6e0" fg="#5a3a8a" r={[0, 0.18, -0.04]} />
    </group>);
    case 'butahuruf': return (<group>
      <Market f={f} sky="dusk" main="BUTA HURUF" mainBg="#5a3a8a" />
      <Tex id="letters-board" p={[0.32, 1.1, -0.65]} s={[1.05, 1.2]} draw={lettersTex} basic />
      <B c="#6a4a2a" p={[0.32, 0.28, -0.72]} s={[0.09, 0.56, 0.09]} />
      <Sign text="HURUF APA INI?" p={[-0.72, 1.95, -1.15]} w={1.1} h={0.44} bg="#fdf6e0" fg="#b3261e" r={[0, 0.16, -0.04]} />
      <Stack p={[-1.25, 0, -0.1]} s={0.85} />
    </group>);
    case 'dengar': return (<group>
      <Market f={f} main="DENGARKAN" mainBg="#2f6f73" />
      <Sheet p={[0.95, 0.88, -0.62]} id="paper-dengar" head="BERITA PAGI" sub="dibaca keras-keras" w={0.5} h={0.64} r={[-0.15, -0.1, 0]} />
      {[0, 1, 2].map((i) => { const u = ((f * 0.03 + i * 0.33) % 1);
        return <Tor key={i} c="#f2c230" p={[0.45 - u * 0.55, 0.92 + Math.sin(u * 3) * 0.08, -0.45]} s={0.1 + u * 0.16} r={[0, 0.5, 0]} />; })}
      <Sign text="HARGA BERAS NAIK" p={[0.95, 1.95, -1.25]} w={1.55} h={0.44} bg="#fdf6e0" fg="#3a2c1c" r={[0, -0.12, 0.03]} />
      <Stack p={[-1.2, 0, -0.1]} s={0.9} />
    </group>);
    case 'warung': return <WarungSet f={f} />;
    case 'menempel': return (<group>
      <Market f={f} main="SEMUA MENEMPEL" mainBg="#5a3a8a" />
      {['BERAS', 'SKOR 2-1', 'CERAH', 'OLAHRAGA', 'PASAR'].map((w, i) => { const a = f * 0.045 + i * 1.26;
        return <Sign key={w} text={w} p={[-0.15 + Math.cos(a) * 0.95, 1.35 + Math.sin(a * 1.3) * 0.42, -0.55 + Math.sin(a) * 0.3]}
          w={0.92} h={0.36} bg={['#f2c230', '#2f7a4a', '#3a7fd0', '#c8432a', '#2f7a7e'][i]} fg="#fff4d6" r={[0, Math.sin(a) * 0.4, Math.cos(a) * 0.1]} />; })}
      <Stack p={[-1.05, 0, -0.1]} s={0.9} />
      <FlyingPapers f={f} n={5} />
    </group>);
    case 'ajar': return (<group>
      <Market f={f} sky="sunset" main="BELAJAR BACA" mainBg="#2c4a3e" />
      <Tex id="abc-board" p={[0.35, 1.5, -1.05]} s={[1.25, 1.35]} draw={abcTex} basic />
      <B c="#6a4a2a" p={[0.35, 0.42, -1.12]} s={[0.09, 0.85, 0.09]} />
      <Bench p={[0.55, 0, -0.38]} />
      <Sheet p={[0.55, 0.68, -0.05]} id="paper-ajar" head="KORAN PAGI" sub="A B C D E F" w={0.48} h={0.6} r={[-0.3, 0.05, 0]} />
    </group>);
    case 'huruf': return (<group>
      <Market f={f} sky="sunset" main="HURUF DEMI HURUF" mainBg="#7a4a22" />
      <Bench p={[-0.45, 0, -0.38]} />
      <group position={[0.05, 0.52, -0.3]} rotation={[-0.5, 0, 0.06]}>
        <B c="#fdf8ea" p={[0, 0, 0]} s={[0.55, 0.42, 0.02]} />
        <Sign text="K O R A N" p={[0, 0.08, 0.02]} w={0.5} h={0.16} bg="#fdf8ea" fg="#3a2c1c" />
        <Sign text="a b c d e" p={[0, -0.1, 0.02]} w={0.46} h={0.14} bg="#fdf8ea" fg="#b3261e" />
      </group>
      <C c="#b3261e" p={[-0.08, 0.66, -0.18]} s={[0.028, 0.42, 0.028]} r={[0.5, 0, 0.7]} />
      <LampPost p={[1.65, 0, -0.55]} lit />
    </group>);
    case 'bacasendiri': return (<group>
      <Market f={f} sky="sunset" main="BISA MEMBACA!" mainBg="#2f7a4a" />
      <Sheet p={[0.0, 0.6, -0.18]} id="paper-sendiri" head="KORAN PERTAMAKU" sub="kubaca sendiri" w={0.42} h={0.54} r={[-0.2, 0.08, 0]} accent="#2f7a4a" />
      <Stack p={[-1.15, 0, -0.1]} s={0.9} />
      <FlyingPapers f={f} n={4} />
    </group>);
    case 'penutup': return (<group>
      <Market f={f} sky="sunset" main="TETAP HAFAL SEMUA" mainBg="#b3261e" />
      <Sheet p={[0.0, 0.98 + Math.sin(f * 0.25) * 0.04, -0.02]} id="paper-penutup" head="SEMUA BERITA!" sub="hafal semuanya" w={0.52} h={0.66} r={[0, -0.12, Math.sin(f * 0.5) * 0.22]} />
      <Stack p={[-1.15, 0, -0.1]} s={0.9} />
      <FlyingPapers f={f} n={6} />
    </group>);
    default: return <Market f={f} main="PASAR PAGI" />;
  }
};
export const SetAfter: React.FC<P> = () => null;
