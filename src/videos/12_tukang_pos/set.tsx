// Set: one shared stage redressed per shot — post-office orange/teal, terracotta house No.7,
// golden flashback porch, warm interior ending. Dense layered sets, legible in-scene lettering
// (KANTOR POS, GUDANG POS, RUMAH No. 7, TERLAMBAT 30 TAHUN, GANG MELATI, KERETA POS),
// one saturated colour family + one contrast accent per shot. Secondary motion every shot:
// waving flag/laundry, falling dust, tea steam, birds, cart wheels, clock pendulum, swinging lamp.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '12_tukang_pos/vo_track.mp3', bed: null};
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
const brick = (base: string, mortar: string) => (g: G, w: number, h: number) => {
  g.fillStyle = mortar; g.fillRect(0, 0, w, h);
  const bh = h / 14, bw = w / 9;
  for (let row = 0; row < 14; row++) for (let i = -1; i < 10; i++) {
    const x = i * bw + (row % 2) * bw / 2, y = row * bh, v = R(row * 31 + i * 7);
    g.fillStyle = base; g.globalAlpha = 0.82 + v * 0.18; g.fillRect(x + 3, y + 3, bw - 6, bh - 6); g.globalAlpha = 1;
  }
};
const plaster = (base: string, stripe: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 128) { g.fillStyle = stripe; g.globalAlpha = 0.35; g.fillRect(x, 0, 64, h); g.globalAlpha = 1; }
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(90,50,20,${0.04 + R(i) * 0.07})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h, 24 + R(i + 9) * 80, 10 + R(i + 3) * 30, 0, 0, 7); g.fill(); }
  g.fillStyle = '#7a4a22'; g.fillRect(0, h * 0.88, w, h * 0.12);
};
const skyDay = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3a9ad9'); gr.addColorStop(0.6, '#7fc4ec'); gr.addColorStop(1, '#cdeef7');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
};
const skySunset = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5a3a7a'); gr.addColorStop(0.5, '#e86a4a'); gr.addColorStop(1, '#f7c46a');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
};
const tiles = (c1: string, c2: string, line: string, n = 10) => (g: G, w: number, h: number) => {
  const tw = w / n, th = h / Math.round(n * h / w);
  for (let y = 0; y * th < h; y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? c1 : c2; g.fillRect(x * tw, y * th, tw, th); }
  g.strokeStyle = line; g.lineWidth = 3;
  for (let x = 0; x <= n; x++) { g.beginPath(); g.moveTo(x * tw, 0); g.lineTo(x * tw, h); g.stroke(); }
  for (let y = 0; y * th <= h; y++) { g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
};
const envelopeTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#f2d98c'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(150,110,40,${0.05 + R(i) * 0.12})`; g.beginPath(); g.ellipse(R(i + 5) * w, R(i + 50) * h, 18 + R(i) * 70, 8 + R(i + 2) * 26, 0, 0, 7); g.fill(); }
  g.strokeStyle = '#b3261e'; g.lineWidth = 10; g.strokeRect(14, 14, w - 28, h - 28);
  g.strokeStyle = 'rgba(58,44,28,.55)'; g.lineWidth = 5;
  g.beginPath(); g.moveTo(14, 14); g.lineTo(w / 2, h * 0.44); g.lineTo(w - 14, 14); g.stroke();
  // stamp
  g.fillStyle = '#2f6f73'; g.fillRect(w * 0.8, h * 0.06, w * 0.15, h * 0.24);
  g.fillStyle = '#fff4d6'; g.textAlign = 'center'; g.font = `bold ${h * 0.09}px Georgia,serif`;
  g.fillText('POS', w * 0.875, h * 0.17); g.font = `${h * 0.055}px Georgia,serif`; g.fillText('SURAT', w * 0.875, h * 0.24);
  // postmark
  g.strokeStyle = 'rgba(36,23,38,.75)'; g.lineWidth = 6;
  g.beginPath(); g.arc(w * 0.76, h * 0.2, h * 0.13, 0, 7); g.stroke();
  g.beginPath(); g.arc(w * 0.76, h * 0.2, h * 0.09, 0, 7); g.stroke();
  // address
  g.fillStyle = '#3a2c1c'; g.font = `italic bold ${h * 0.105}px Georgia,serif`;
  g.fillText('Kepada: Nenek', w * 0.44, h * 0.6, w * 0.8);
  g.font = `italic ${h * 0.09}px Georgia,serif`;
  g.fillText('Rumah No. 7, Gang Melati', w * 0.44, h * 0.73, w * 0.84);
  g.strokeStyle = 'rgba(120,90,50,.5)'; g.lineWidth = 3;
  for (const y of [0.65, 0.78]) { g.beginPath(); g.moveTo(w * 0.14, h * y); g.lineTo(w * 0.74, h * y); g.stroke(); }
  // late stamp, rotated
  g.save(); g.translate(w * 0.3, h * 0.3); g.rotate(-0.22);
  g.strokeStyle = '#b3261e'; g.lineWidth = 8; g.strokeRect(-w * 0.21, -h * 0.11, w * 0.42, h * 0.22);
  g.fillStyle = '#b3261e'; g.font = `bold ${h * 0.085}px Georgia,serif`;
  g.fillText('TERLAMBAT', 0, -h * 0.015); g.fillText('30 TAHUN', 0, h * 0.075);
  g.restore();
};
const letterTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#fdf6e0'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#c8a86a'; g.lineWidth = 12; g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = '#3a2c1c'; g.textAlign = 'center';
  g.font = `italic bold ${h * 0.1}px Georgia,serif`; g.fillText('Untuk istriku,', w / 2, h * 0.17);
  g.font = `italic ${h * 0.068}px Georgia,serif`; g.fillStyle = '#5a4630';
  g.fillText('Aku terpaksa merantau.', w / 2, h * 0.32, w * 0.86);
  g.fillText('Aku berjanji pulang', w / 2, h * 0.44, w * 0.86);
  g.fillText('membawa tabungan kita.', w / 2, h * 0.56, w * 0.86);
  g.fillText('Tunggu aku di teras.', w / 2, h * 0.68, w * 0.86);
  g.font = `italic bold ${h * 0.085}px Georgia,serif`; g.fillStyle = '#b3261e';
  g.fillText('— Suamimu', w * 0.68, h * 0.85);
};
const photoTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#e8d9b0'; g.fillRect(0, 0, w, h);
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#f2c98a'); gr.addColorStop(1, '#e89a6a');
  g.fillStyle = gr; g.fillRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
  g.fillStyle = '#fdf9f6'; g.beginPath(); g.arc(w / 2, h * 0.42, w * 0.2, 0, 7); g.fill();
  g.lineWidth = 8; g.strokeStyle = '#241726'; g.stroke();
  g.fillStyle = '#3a2c1c'; g.beginPath(); g.ellipse(w / 2, h * 0.3, w * 0.21, h * 0.07, 0, Math.PI, 0); g.fill();
  g.fillStyle = '#241726';
  for (const s of [-1, 1]) { g.beginPath(); g.arc(w / 2 + s * w * 0.075, h * 0.42, 8, 0, 7); g.fill(); }
  g.beginPath(); g.arc(w / 2, h * 0.5, w * 0.07, 0.15 * Math.PI, 0.85 * Math.PI); g.lineWidth = 7; g.stroke();
  g.fillStyle = '#4f7fa0'; g.beginPath(); g.ellipse(w / 2, h * 0.82, w * 0.26, h * 0.2, 0, Math.PI, 0); g.fill();
  g.fillStyle = '#b3261e'; g.font = `bold ${h * 0.07}px Georgia,serif`; g.textAlign = 'center';
  g.fillText('♥', w * 0.82, h * 0.16);
};
// ---------- shared props ----------
const Envelope: React.FC<{p: V; s?: number; r?: V}> = ({p, s = 1, r}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <B c="#e8c878" p={[0, 0, -0.015]} s={[0.62, 0.42, 0.03]} />
  <Tex id="envelope" p={[0, 0, 0.005]} s={[0.6, 0.4]} draw={envelopeTex} basic />
</group>);
const Satchel: React.FC<{p: V; r?: number; s?: number}> = ({p, r = 0.12, s = 0.85}) => (<group position={p} rotation={[0, 0, r]} scale={[s, s, s]}>
  <B c="#8a5a2e" p={[0, 0, 0]} s={[0.46, 0.38, 0.2]} />
  <B c="#75502a" p={[0, 0.13, 0.11]} s={[0.48, 0.16, 0.04]} />
  <Glow c="#f2c230" p={[0, 0.02, 0.13]} s={0.04} />
  <Envelope p={[0.1, 0.3, 0.02]} s={0.55} r={[0, 0, 0.18]} />
  <Envelope p={[-0.14, 0.28, -0.02]} s={0.5} r={[0, 0, -0.22]} />
</group>);
const Sack: React.FC<{p: V; r?: number; s?: number; label?: string}> = ({p, r = 0, s = 1, label = 'POS'}) => (<group position={p} rotation={[0, 0, r]} scale={[s, s, s]}>
  <S c="#a8845a" p={[0, 0, 0]} s={[0.34, 0.4, 0.28]} />
  <S c="#96754c" p={[0.09, -0.14, 0.1]} s={[0.22, 0.24, 0.19]} />
  <C c="#7a5c38" p={[0, 0.42, 0]} s={[0.1, 0.15, 0.1]} />
  <Tor c="#b3261e" p={[0, 0.36, 0]} s={0.11} r={[Math.PI / 2, 0, 0]} />
  <Sign text={label} p={[0, -0.02, 0.29]} w={0.42} h={0.24} bg="#fdf6e0" fg="#b3261e" />
</group>);
const Plant: React.FC<{p: V; s?: number; f?: number}> = ({p, s = 1, f = 0}) => (<group position={p} scale={[s, s, s]} rotation={[0, 0, Math.sin(f * 0.05 + p[0] * 3) * 0.03]}>
  <C c="#b85a32" p={[0, 0.16, 0]} s={[0.2, 0.32, 0.2]} />
  <C c="#9a4a28" p={[0, 0.33, 0]} s={[0.23, 0.07, 0.23]} />
  <S c="#2f7a4a" p={[0, 0.62, 0]} s={[0.34, 0.36, 0.34]} />
  <S c="#3f9a5a" p={[0.2, 0.48, 0.12]} s={[0.22, 0.24, 0.22]} />
  <Glow c="#e85a7a" p={[0.22, 0.72, 0.24]} s={0.055} /><Glow c="#f2c230" p={[-0.2, 0.6, 0.24]} s={0.05} /><Glow c="#e85a7a" p={[0, 0.88, 0.18]} s={0.05} />
</group>);
const Birds: React.FC<{f: number; y?: number}> = ({f, y = 3.5}) => (<group>
  {[-1.6, -0.6, 0.9].map((x, i) => <group key={i} position={[x + Math.sin(f * 0.02 + i * 2) * 0.35, y + i * 0.24, -2.7]}>
    <B c="#2c3a4a" p={[-0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, 0.45 + Math.sin(f * 0.35 + i) * 0.25]} />
    <B c="#2c3a4a" p={[0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, -0.45 - Math.sin(f * 0.35 + i) * 0.25]} />
  </group>)}
</group>);
const Clouds: React.FC<{f: number}> = ({f}) => (<group>
  {[-2.2, 0.4, 2.4].map((x, i) => <group key={i} position={[x + Math.sin(f * 0.008 + i * 2.2) * 0.4, 3.65 + i * 0.28, -3.1]}>
    <S c="#ffffff" p={[0, 0, 0]} s={[0.55, 0.2, 0.2]} /><S c="#ffffff" p={[0.4, 0.08, 0]} s={[0.4, 0.17, 0.18]} /><S c="#f2f7fb" p={[-0.42, 0.05, 0]} s={[0.36, 0.15, 0.16]} />
  </group>)}
</group>);
const Flag: React.FC<{p: V; f: number; c1?: string; c2?: string}> = ({p, f, c1 = '#e8641e', c2 = '#fdf6e0'}) => (<group position={p}>
  <C c="#5a4028" p={[0, 0.9, 0]} s={[0.035, 1.9, 0.035]} />
  <Glow c="#f2c230" p={[0, 1.88, 0]} s={0.05} />
  {[0, 1, 2].map((i) => <B key={i} c={i % 2 ? c2 : c1} p={[0.16 + i * 0.2, 1.68 + Math.sin(f * 0.16 + i * 1.1) * 0.035, 0]} s={[0.21, 0.3, 0.025]} r={[0, Math.sin(f * 0.16 + i) * 0.35, Math.sin(f * 0.13 + i) * 0.08]} />)}
</group>);
const WindowUnit: React.FC<{p: V; w?: number; h?: number; warm?: boolean; curtain?: string}> = ({p, w = 1.0, h = 1.3, warm = true, curtain = '#2f6f73'}) => (<group position={p}>
  <B c="#5a3616" p={[0, 0, -0.04]} s={[w + 0.16, h + 0.16, 0.1]} />
  <mesh position={[0, 0, 0.02]}><planeGeometry args={[w, h]} /><meshBasicMaterial color={warm ? '#ffca7a' : '#a8d8f0'} toneMapped={false} /></mesh>
  <B c="#5a3616" p={[0, 0, 0.05]} s={[0.06, h, 0.05]} />
  <B c="#5a3616" p={[0, 0, 0.05]} s={[w, 0.06, 0.05]} />
  {[-1, 1].map((s) => <B key={s} c={curtain} p={[s * (w / 2 - 0.1), 0.06, 0.07]} s={[0.2, h - 0.12, 0.04]} />)}
  <B c="#7a4a22" p={[0, -h / 2 - 0.07, 0.1]} s={[w + 0.3, 0.09, 0.28]} />
</group>);
const DoorUnit: React.FC<{p: V; open?: number}> = ({p, open = 0}) => (<group position={p}>
  <B c="#4a2c1c" p={[0, 1.1, -0.05]} s={[1.14, 2.28, 0.12]} />
  <mesh position={[0, 1.1, 0.02]}><planeGeometry args={[0.96, 2.1]} /><meshBasicMaterial color="#ffdfa8" toneMapped={false} /></mesh>
  <group position={[-0.48, 0, 0.06]} rotation={[0, -open, 0]}>
    <B c="#2f6f73" p={[0.48, 1.1, 0]} s={[0.96, 2.2, 0.08]} />
    <B c="#25666a" p={[0.48, 1.62, 0.05]} s={[0.68, 0.78, 0.03]} />
    <B c="#25666a" p={[0.48, 0.58, 0.05]} s={[0.68, 0.82, 0.03]} />
    <Glow c="#f2c230" p={[0.84, 1.08, 0.08]} s={0.05} />
  </group>
  <Sign text="No. 7" p={[0, 2.42, 0.06]} w={0.66} h={0.32} bg="#f2c230" fg="#3a2c1c" />
</group>);
const Mailbox: React.FC<{p: V}> = ({p}) => (<group position={p}>
  <C c="#5a4028" p={[0, 0.4, 0]} s={[0.05, 0.8, 0.05]} />
  <B c="#e8641e" p={[0, 0.98, 0]} s={[0.52, 0.4, 0.36]} />
  <C c="#c24e14" p={[0, 1.18, 0]} s={[0.26, 0.37, 0.26]} r={[Math.PI / 2, 0, 0]} />
  <Sign text="POS" p={[0, 0.98, 0.19]} w={0.4} h={0.22} bg="#fdf6e0" fg="#b3261e" />
</group>);
const Floor: React.FC<{c1?: string; c2?: string; line?: string; id?: string}> = ({c1 = '#c98a5a', c2 = '#b87a4e', line = '#8a5a38', id = 'floor'}) => (<group>
  <Tex id={id} p={[0, 0.01, 1.4]} s={[10, 8]} r={[-Math.PI / 2, 0, 0]} draw={tiles(c1, c2, line, 9)} />
  <B c="#8a5a38" p={[0, 0.05, -1.55]} s={[9, 0.1, 0.5]} />
</group>);
const Dust: React.FC<{f: number; n?: number; area?: [number, number]}> = ({f, n = 14, area = [2.6, 2.6]}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = ((f * 0.006 + R(i + 3)) % 1);
    return <Glow key={i} c="#e8d9b0" p={[-area[0] / 2 + R(i + 11) * area[0] + Math.sin(f * 0.05 + i) * 0.06, 0.3 + (1 - u) * area[1], -0.9 + R(i + 23) * 0.7]} s={0.016 + R(i) * 0.02} />; })}
</group>);
const Steam: React.FC<{p: V; f: number}> = ({p, f}) => (<group position={p}>
  {Array.from({length: 4}, (_, i) => { const u = ((f * 0.012 + i * 0.25) % 1);
    return <Glow key={i} c="#ffffff" p={[Math.sin(f * 0.1 + i * 2) * 0.04, u * 0.36, 0.02]} s={0.024 + u * 0.04} />; })}
</group>);
const Chair: React.FC<{p: V; r?: number; c?: string}> = ({p, r = 0, c = '#7a4a22'}) => (<group position={p} rotation={[0, r, 0]}>
  <B c={c} p={[0, 0.45, 0]} s={[0.54, 0.07, 0.5]} />
  <B c={c} p={[0, 0.84, -0.23]} s={[0.54, 0.74, 0.07]} />
  <B c="#c8432a" p={[0, 0.5, 0.02]} s={[0.48, 0.05, 0.42]} />
  {[[-0.22, -0.19], [0.22, -0.19], [-0.22, 0.19], [0.22, 0.19]].map(([x, z], i) => <B key={i} c="#5a3616" p={[x, 0.22, z]} s={[0.06, 0.44, 0.06]} />)}
</group>);
const TeaTable: React.FC<{f: number; p?: V}> = ({f, p = [0.15, 0, -0.55]}) => (<group position={p}>
  <C c="#7a4a22" p={[0, 0.56, 0]} s={[0.58, 0.07, 0.58]} />
  <C c="#5a3616" p={[0, 0.27, 0]} s={[0.09, 0.54, 0.09]} />
  <C c="#5a3616" p={[0, 0.03, 0]} s={[0.28, 0.06, 0.28]} />
  <group position={[-0.1, 0.71, 0.04]}>
    <S c="#2f7a7e" p={[0, 0, 0]} s={[0.16, 0.13, 0.14]} />
    <C c="#25666a" p={[0.16, 0.04, 0]} s={[0.033, 0.15, 0.033]} r={[0, 0, -0.9]} />
    <S c="#f2c230" p={[0, 0.14, 0]} s={[0.042, 0.042, 0.042]} />
    <Steam p={[0.22, 0.12, 0]} f={f} />
  </group>
  {[[-0.36, 0.14], [0.32, 0.16]].map(([x, z], i) => <group key={i} position={[x, 0.64, z]}>
    <C c="#fdf6e0" p={[0, 0, 0]} s={[0.07, 0.07, 0.07]} />
    <C c="#b85a32" p={[0, 0.037, 0]} s={[0.06, 0.012, 0.06]} />
  </group>)}
</group>);
// ---------- sets ----------
const HouseSet: React.FC<{f: number; lf: number; shot: string}> = ({f, lf, shot}) => {
  const open = shot === 'ketuk' ? Math.min(0.5, Math.max(0, (lf - 40) / 30)) : shot === 'pintu' ? Math.min(0.85, Math.max(0, (lf - 55) / 40)) : 0.85;
  const stafX = shot === 'ketuk' ? -0.3 : shot === 'tanya' ? -0.62 : shot === 'pintu' ? -0.7 : -0.65;
  return (<group>
  <Tex id="sky-day" p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={skyDay} basic />
  <Glow c="#ffd98a" p={[-2.7, 3.85, -3.3]} s={0.4} /><Glow c="#fff3c8" p={[-2.7, 3.85, -3.25]} s={0.28} />
  <Clouds f={f} /><Birds f={f} />
  <Tex id="house-wall" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={plaster('#e89a5a', '#dd8a48')} />
  <B c="#b3261e" p={[0, 4.18, -1.85]} s={[8.6, 0.3, 0.7]} />
  {Array.from({length: 10}, (_, i) => <B key={i} c={i % 2 ? '#c23a2e' : '#a82a20'} p={[-3.8 + i * 0.85, 4.02, -1.6]} s={[0.8, 0.12, 0.5]} r={[0.35, 0, 0]} />)}
  <WindowUnit p={[-1.95, 1.95, -1.86]} w={1.05} h={1.35} warm curtain="#e85a7a" />
  <WindowUnit p={[2.35, 2.15, -1.86]} w={0.85} h={1.1} warm={false} curtain="#2f6f73" />
  <DoorUnit p={[0.45, 0, -1.84]} open={open} />
  {/* porch pillars + awning */}
  {[-1.35, 1.7].map((x, i) => <C key={i} c="#7a4a22" p={[x, 1.45, -1.15]} s={[0.09, 2.9, 0.09]} />)}
  {Array.from({length: 7}, (_, i) => <B key={i} c={i % 2 ? '#fdf6e0' : '#2f7a7e'} p={[-1.25 + i * 0.48, 2.98, -1.35]} s={[0.48, 0.05, 0.95]} r={[0.4, 0, 0]} />)}
  <Flag p={[1.85, 0, -1.05]} f={f} />
  <Mailbox p={[-1.95, 0, -0.95]} />
  <Satchel p={[stafX - 0.38, 0.62, -0.3]} />
  {(shot === 'serah') && <Envelope p={[-0.03, 0.98, -0.3]} s={0.82} r={[0, 0, -0.06]} />}
  {(shot === 'bisik') && <Envelope p={[0.34, 0.86, -0.32]} s={0.6} r={[0, 0, 0.1]} />}
  {(shot === 'tanya') && <Envelope p={[-0.02, 0.98, -0.28]} s={0.8} r={[0, 0, 0.14]} />}
  {/* foreground: plants, stepping stones, letters */}
  <Plant p={[-1.7, 0, 0.55]} s={1.15} f={f} />
  <Plant p={[1.85, 0, 0.45]} s={1.0} f={f} />
  <Plant p={[0.45, 0, -1.35]} s={0.8} f={f} />
  {[-0.9, -0.25, 0.4, 1.05].map((x, i) => <C key={i} c="#b8a88e" p={[x, 0.035, 0.75]} s={[0.3, 0.07, 0.24]} />)}
  <Envelope p={[-1.15, 0.09, 0.85]} s={0.8} r={[-Math.PI / 2.3, 0, 0.3]} />
  <Floor id="house-floor" />
</group>); };
const AmplopInsert: React.FC<{f: number}> = ({f}) => (<group>
  <Tex id="sky-day" p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={skyDay} basic />
  <Clouds f={f} />
  <Tex id="house-wall" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={plaster('#e89a5a', '#dd8a48')} />
  <Sign text="SURAT LAMA" p={[0, 2.85, -1.82]} w={1.9} h={0.5} bg="#7a2f3a" fg="#ffe9a0" />
  <B c="#7a4a22" p={[0, 0.42, -0.75]} s={[3.2, 0.14, 0.85]} />
  <Envelope p={[0, 1.15, -0.7]} s={2.5} r={[0, 0, -0.03]} />
  <Envelope p={[-1.15, 0.62, -0.55]} s={1.0} r={[0, 0, 0.28]} />
  <Envelope p={[1.2, 0.6, -0.5]} s={0.95} r={[0, 0, -0.24]} />
  <Mailbox p={[1.85, 0, -0.9]} />
  <Plant p={[-1.8, 0, 0.4]} s={1.1} f={f} />
  <Plant p={[1.9, 0, 0.55]} s={0.95} f={f} />
  <Dust f={f} n={10} area={[3, 2]} />
  <Floor id="house-floor" />
</group>);
const Storeroom: React.FC<{f: number; lf: number; shot: string}> = ({f, lf, shot}) => {
  const crateX = shot === 'bongkar' ? 0.28 + Math.min(1, lf / 55) * 0.8 : 1.25;
  const sackY = shot === 'karung' ? 0.42 + Math.min(1, Math.max(0, (lf - 14) / 30)) * 0.55 : 0.42;
  const sackX = shot === 'debu' ? 0.42 : shot === 'bongkar' ? 1.08 : 0.42;
  const sackZ = shot === 'bongkar' ? -1.2 : -0.85;
  return (<group>
  <Tex id="store-wall" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={brick('#8a6a4e', '#6e543c')} />
  <Sign text="GUDANG POS" p={[0, 2.82, -1.8]} w={1.9} h={0.46} bg="#e8641e" fg="#fff4d6" />
  {/* shelves with parcels + letters */}
  {[-2.35, 2.35].map((sx, si) => <group key={si} position={[sx, 0, -1.6]}>
    {[0.55, 1.35, 2.15].map((y, i) => <B key={i} c="#6e4a26" p={[0, y, 0]} s={[1.7, 0.08, 0.5]} />)}
    {[-0.55, -0.1, 0.38].map((x, i) => <B key={`a${i}`} c={['#c8a86a', '#a8845a', '#e8d9b0'][i]} p={[x, 0.82, 0.05]} s={[0.38, 0.46, 0.36]} r={[0, R(i + si) * 0.3 - 0.15, 0]} />)}
    {[-0.5, 0, 0.5].map((x, i) => <Envelope key={`b${i}`} p={[x, 1.62, 0.12]} s={0.62} r={[0, 0, (R(i + si * 3) - 0.5) * 0.25]} />)}
    {[-0.45, 0.15].map((x, i) => <Sack key={`c${i}`} p={[x, 2.5, 0]} s={0.62} label="POS" />)}
  </group>)}
  {/* back shelf centre */}
  <group position={[0.45, 0, -1.65]}>
    {[0.5, 1.3, 2.1].map((y, i) => <B key={i} c="#5f4020" p={[0, y, 0]} s={[1.9, 0.08, 0.5]} />)}
    {[-0.65, -0.2, 0.3, 0.72].map((x, i) => <B key={i} c={['#b8986a', '#8a6a48', '#d8c498', '#a8845a'][i]} p={[x, 1.58, 0.04]} s={[0.36, 0.48, 0.36]} r={[0, (R(i + 7) - 0.5) * 0.3, 0]} />)}
    {[-0.55, 0.05, 0.6].map((x, i) => <Envelope key={i} p={[x, 2.38, 0.1]} s={0.6} r={[0, 0, (R(i + 2) - 0.5) * 0.3]} />)}
  </group>
  {/* moving crates (bongkar) */}
  <group position={[crateX, 0, -1.05]}>
    <B c="#8a6a48" p={[0, 0.3, 0]} s={[0.62, 0.6, 0.55]} r={[0, 0.15, 0]} />
    <B c="#75582e" p={[0.08, 0.84, -0.05]} s={[0.5, 0.48, 0.45]} r={[0, -0.2, 0]} />
    <Sign text="PAKET" p={[0, 0.32, 0.3]} w={0.44} h={0.24} bg="#fdf6e0" fg="#7a4a22" />
  </group>
  <Sack p={[sackX, sackY, sackZ]} r={0.1} s={1.15} label="SURAT" />
  {shot === 'debu' && <group position={[0.5, 0.16, -0.55]}>
    {[-0.35, -0.08, 0.2, 0.45].map((x, i) => <S key={i} c="#d8c8a8" p={[x, 0, 0.08 * i]} s={[0.22, 0.09, 0.19]} />)}
  </group>}
  {shot === 'debu' && <group position={[-0.18, 0.55, -0.42]} rotation={[0, 0, 0.62 + Math.sin(f * 0.14) * 0.13]}>
    <C c="#8a5a2e" p={[0, 0.32, 0]} s={[0.032, 1.05, 0.032]} />
    <Cone c="#d8a84a" p={[0, -0.32, 0]} s={[0.17, 0.42, 0.13]} r={[Math.PI, 0, 0]} />
    <B c="#b3261e" p={[0, -0.13, 0]} s={[0.15, 0.07, 0.12]} />
  </group>}
  {/* swinging hanging lamp */}
  <group position={[0, 4.0, -0.7]} rotation={[0, 0, Math.sin(f * 0.045) * 0.09]}>
    <C c="#3a2c1c" p={[0, -0.35, 0]} s={[0.028, 0.7, 0.028]} />
    <Cone c="#e8641e" p={[0, -0.78, 0]} s={[0.4, 0.3, 0.4]} />
    <Glow c="#ffd98a" p={[0, -0.92, 0]} s={0.14} />
  </group>
  <Dust f={f} n={18} area={[4.4, 2.8]} />
  {/* foreground parcels */}
  <B c="#c8a86a" p={[-1.25, 0.26, 0.75]} s={[0.7, 0.52, 0.55]} r={[0, 0.3, 0]} />
  <Envelope p={[-1.22, 0.6, 0.85]} s={0.8} r={[-0.5, 0, 0.2]} />
  <B c="#a8845a" p={[1.35, 0.22, 0.8]} s={[0.62, 0.44, 0.5]} r={[0, -0.25, 0]} />
  <Floor id="store-floor" c1="#9a7a58" c2="#8a6a4a" line="#6e543c" />
</group>); };
const AlleySet: React.FC<{f: number; shot: string}> = ({f, shot}) => (<group>
  <Tex id="sky-day" p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={skyDay} basic />
  <Glow c="#ffd98a" p={[2.7, 3.85, -3.3]} s={0.4} /><Glow c="#fff3c8" p={[2.7, 3.85, -3.25]} s={0.28} />
  <Clouds f={f} /><Birds f={f} y={3.3} />
  <Tex id="alley-wall" p={[0, 2.05, -2.1]} s={[8.4, 4.1]} draw={plaster('#e8b06a', '#dda052')} />
  <Sign text="GANG MELATI" p={[-0.6, 3.0, -1.95]} w={1.85} h={0.48} bg="#2f6f73" fg="#fff4d6" />
  <Sign text="No. 7 →" p={[1.05, 2.42, -1.92]} w={1.05} h={0.42} bg="#f2c230" fg="#3a2c1c" r={[0, 0, -0.03]} />
  <WindowUnit p={[-2.45, 2.0, -2.0]} w={0.9} h={1.2} warm curtain="#c8432a" />
  <WindowUnit p={[2.6, 2.05, -2.0]} w={0.9} h={1.2} warm={false} curtain="#e85a7a" />
  <DoorUnit p={[2.55, 0, -1.98]} open={0.3} />
  {/* laundry line waving */}
  <B c="#5a4028" p={[0, 2.78, -1.55]} s={[5.4, 0.025, 0.025]} />
  {[-2.2, -1.35, 0.9, 1.75].map((x, i) => <B key={i} c={['#fdf6e0', '#e85a7a', '#3f9a8c', '#f2c230'][i]} p={[x, 2.46 + Math.sin(f * 0.09 + i * 1.7) * 0.04, -1.55]} s={[0.62, 0.6, 0.03]} r={[0, 0, Math.sin(f * 0.09 + i) * 0.07]} />)}
  <Flag p={[-2.6, 0, -1.2]} f={f} c1="#2f7a7e" />
  <Satchel p={shot === 'baca' ? [-0.78, 0.72, -0.18] : [-2.3, 0.42, -0.5]} />
  {shot === 'baca' && <Envelope p={[0.02, 0.92, -0.18]} s={0.78} r={[0, 0, -0.05]} />}
  {shot === 'lari' && <Envelope p={[0.2, 0.1, 0.7]} s={0.75} r={[-Math.PI / 2.3, 0, -0.4]} />}
  {/* bicycle foreground */}
  <group position={[-2.05, 0, 0.55]} rotation={[0, 0.35, 0]}>
    <Tor c="#2c3a4a" p={[-0.42, 0.34, 0]} s={0.34} />
    <Tor c="#2c3a4a" p={[0.45, 0.34, 0]} s={0.34} />
    <B c="#b3261e" p={[0, 0.62, 0]} s={[0.85, 0.06, 0.06]} r={[0, 0, 0.12]} />
    <B c="#b3261e" p={[0.38, 0.72, 0]} s={[0.06, 0.5, 0.06]} r={[0, 0, -0.35]} />
    <B c="#3a2c1c" p={[-0.28, 0.86, 0]} s={[0.3, 0.07, 0.16]} />
    <B c="#8a6a48" p={[0.62, 0.72, 0]} s={[0.34, 0.28, 0.3]} />
  </group>
  <Plant p={[2.15, 0, 0.6]} s={1.1} f={f} />
  <Plant p={[-0.6, 0, -1.5]} s={0.85} f={f} />
  <mesh position={[0.7, 0.03, 0.55]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.42, 24]} /><meshBasicMaterial color="#7fc4ec" transparent opacity={0.45} toneMapped={false} /></mesh>
  <Floor id="alley-floor" c1="#d8a878" c2="#c89868" line="#a87a4e" />
</group>);
const PorchSet: React.FC<{f: number; shot: string}> = ({f, shot}) => (<group>
  <Tex id="sky-sunset" p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={skySunset} basic />
  <Glow c="#ffb84a" p={[1.9, 2.5, -3.3]} s={0.55} /><Glow c="#ffd98a" p={[1.9, 2.5, -3.25]} s={0.4} />
  <Birds f={f} y={3.6} />
  <Tex id="house-wall" p={[-1.4, 2.05, -2.0]} s={[5.6, 4.1]} draw={plaster('#e89a5a', '#dd8a48')} />
  <Sign text={shot === 'tunggu' ? 'TERAS SORE' : 'TERAS NENEK'} p={[-0.7, 2.85, -1.88]} w={1.85} h={0.46} bg="#7a2f3a" fg="#ffe9a0" />
  <WindowUnit p={[-2.3, 2.0, -1.92]} w={0.95} h={1.25} warm curtain="#e85a7a" />
  <DoorUnit p={[0.35, 0, -1.9]} open={0.6} />
  {[-1.9, 1.55].map((x, i) => <C key={i} c="#7a4a22" p={[x, 1.45, -1.1]} s={[0.09, 2.9, 0.09]} />)}
  {Array.from({length: 7}, (_, i) => <B key={i} c={i % 2 ? '#fdf6e0' : '#c8432a'} p={[-1.75 + i * 0.52, 2.98, -1.3]} s={[0.52, 0.05, 0.95]} r={[0.4, 0, 0]} />)}
  {/* distant hills + fence right */}
  <S c="#7a4a6e" p={[3.2, 0.5, -2.9]} s={[1.9, 1.1, 0.5]} />
  <S c="#5e3a5a" p={[2.2, 0.35, -2.7]} s={[1.4, 0.8, 0.5]} />
  {Array.from({length: 6}, (_, i) => <B key={i} c="#8a5a3a" p={[1.95 + i * 0.34, 0.42, -1.35]} s={[0.09, 0.85, 0.06]} />)}
  <B c="#8a5a3a" p={[2.8, 0.62, -1.35]} s={[2.0, 0.08, 0.06]} />
  <Chair p={[-0.75, 0, -0.85]} r={0.2} />
  {shot !== 'tunggu' && <Chair p={[0.85, 0, -0.85]} r={-0.2} />}
  <TeaTable f={f} p={[0.08, 0, -0.5]} />
  {shot === 'tunggu' && <group position={[0.75, 0.4, -1.35]}><B c="#6e4a26" p={[0, 0, 0]} s={[0.5, 0.68, 0.24]} /><B c="#5a3a1e" p={[0, 0.4, 0]} s={[0.54, 0.1, 0.26]} /></group>}
  {(shot === 'baca2') && <Tex id="letter-paper" p={[0.0, 0.9, -0.45]} s={[0.42, 0.55]} r={[0, 0, -0.04]} draw={letterTex} basic />}
  {(shot === 'lega') && <Envelope p={[-0.08, 0.86, -0.35]} s={0.68} r={[0, 0, 0.18]} />}
  <Flag p={[1.7, 0, -0.95]} f={f} />
  <Plant p={[-1.85, 0, 0.55]} s={1.2} f={f} />
  <Plant p={[1.95, 0, 0.5]} s={1.05} f={f} />
  <B c="#a83a4a" p={[0, 0.025, -0.35]} s={[3.0, 0.04, 1.6]} />
  <Floor id="porch-floor" c1="#c98a5a" c2="#b87a4e" line="#8a5a38" />
</group>);
const DeskSet: React.FC<{f: number}> = ({f}) => (<group>
  <Tex id="desk-wall" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={plaster('#d88a4e', '#cc7c42')} />
  <Sign text="MERANTAU" p={[-0.4, 3.02, -1.82]} w={1.75} h={0.46} bg="#5a3a6e" fg="#ffe9a0" />
  <WindowUnit p={[1.95, 2.25, -1.86]} w={1.0} h={1.35} warm={false} curtain="#5a3a6e" />
  <Glow c="#f7c46a" p={[1.95, 2.5, -1.7]} s={0.3} />
  {/* desk */}
  <group position={[0.18, 0, -0.75]}>
    <B c="#7a4a22" p={[0, 0.68, 0]} s={[1.7, 0.09, 0.75]} />
    {[[-0.75, -0.28], [0.75, -0.28], [-0.75, 0.28], [0.75, 0.28]].map(([x, z], i) => <B key={i} c="#5a3616" p={[x, 0.33, z]} s={[0.08, 0.66, 0.08]} />)}
    <Tex id="letter-paper" p={[-0.28, 0.94, 0.18]} s={[0.5, 0.64]} r={[-0.42, 0, -0.03]} draw={letterTex} basic />
    <C c="#b3261e" p={[0.55, 0.78, 0.15]} s={[0.032, 0.6, 0.032]} r={[Math.PI / 2, 0, 0.7]} />
    <Envelope p={[0.62, 0.8, -0.12]} s={0.85} r={[-Math.PI / 2.4, 0, 0.15]} />
    {/* oil lamp flicker */}
    <group position={[-0.68, 0.85, -0.1]}>
      <C c="#3a3a44" p={[0, 0, 0]} s={[0.11, 0.16, 0.11]} />
      <Glow c="#ffb84a" p={[0, 0.17 + Math.sin(f * 0.4) * 0.012, 0.03]} s={0.075 + Math.sin(f * 0.33) * 0.012} />
      <Glow c="#ffe9a0" p={[0, 0.17, 0.06]} s={0.04} />
    </group>
  </group>
  <Chair p={[-0.35, 0, -0.62]} r={0.15} />
  {/* suitcase + photo on wall */}
  <group position={[1.55, 0.34, -0.95]} rotation={[0, -0.2, 0]}>
    <B c="#6e4a26" p={[0, 0, 0]} s={[0.62, 0.68, 0.26]} />
    <B c="#5a3a1e" p={[0, 0.38, 0]} s={[0.66, 0.1, 0.28]} />
    <Sign text="TABUNGAN" p={[0, -0.05, 0.14]} w={0.5} h={0.22} bg="#fdf6e0" fg="#7a4a22" />
  </group>
  <group position={[-1.85, 2.35, -1.84]}>
    <B c="#7a4a22" p={[0, 0, 0]} s={[0.8, 0.98, 0.06]} />
    <Tex id="photo" p={[0, 0, 0.04]} s={[0.66, 0.84]} draw={photoTex} basic />
  </group>
  <Plant p={[-1.35, 0, 0.55]} s={1.05} f={f} />
  <B c="#5a3a6e" p={[0, 0.025, -0.3]} s={[3.2, 0.04, 1.7]} />
  <Dust f={f} n={8} area={[3.4, 2.2]} />
  <Floor id="desk-floor" c1="#b87a4e" c2="#a86e44" line="#7a4e2c" />
</group>);
const CartSet: React.FC<{f: number; lf: number}> = ({f, lf}) => {
  const fall = Math.min(1, lf / 42);
  const sackY = 1.55 - fall * fall * 1.13 + (fall >= 1 ? Math.abs(Math.sin((lf - 42) * 0.22)) * 0.09 * Math.max(0, 1 - (lf - 42) / 35) : 0);
  const cartX = 0.75 + Math.min(1, lf / 80) * 0.55;
  return (<group>
  <Tex id="sky-day" p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={skyDay} basic />
  <Glow c="#ffd98a" p={[-2.7, 3.85, -3.3]} s={0.4} /><Glow c="#fff3c8" p={[-2.7, 3.85, -3.25]} s={0.28} />
  <Clouds f={f} /><Birds f={f} y={3.4} />
  <S c="#3f9a5a" p={[-3.0, 0.45, -2.8]} s={[1.9, 1.0, 0.5]} />
  <S c="#2f7a4a" p={[3.1, 0.4, -2.8]} s={[1.8, 0.9, 0.5]} />
  <Sign text="KERETA POS" p={[-0.45, 2.95, -2.2]} w={1.9} h={0.48} bg="#e8641e" fg="#fff4d6" />
  {/* post cart */}
  <group position={[cartX, 0, -1.25]}>
    <B c="#8a5a2e" p={[0, 1.02, 0]} s={[1.9, 0.62, 0.85]} />
    <B c="#75502a" p={[0, 1.38, 0]} s={[2.0, 0.12, 0.95]} />
    <Sign text="POS" p={[0, 1.02, 0.44]} w={0.72} h={0.4} bg="#fdf6e0" fg="#b3261e" />
    {[-0.68, 0.68].map((x, i) => <group key={i} position={[x, 0.42, 0.32]} rotation={[0, 0, -f * 0.09]}>
      <Tor c="#5a3616" p={[0, 0, 0]} s={0.42} />
      {[0, 1, 2].map((k) => <B key={k} c="#7a4a22" p={[0, 0, 0]} s={[0.8, 0.055, 0.055]} r={[0, 0, k * Math.PI / 3]} />)}
      <Glow c="#f2c230" p={[0, 0, 0.04]} s={0.07} />
    </group>)}
    <Sack p={[-0.55, 1.62, -0.1]} s={0.8} label="POS" />
    <Sack p={[0.35, 1.66, 0.05]} s={0.85} r={0.15} label="SURAT" />
    <Flag p={[0.95, 1.3, -0.2]} f={f} />
  </group>
  {/* falling sack + dust burst */}
  <Sack p={[0.55, sackY, -0.75]} r={fall * 0.5} s={1.05} label="SURAT" />
  {lf > 40 && Array.from({length: 8}, (_, i) => { const u = Math.min(1, (lf - 40) / 26);
    return <Glow key={i} c="#e8d9b0" p={[0.55 + Math.cos(i * 2.4) * u * 0.55, 0.18 + u * 0.3, -0.6]} s={0.05 + u * 0.07} />; })}
  <Plant p={[-2.1, 0, 0.5]} s={1.15} f={f} />
  <Plant p={[2.2, 0, 0.55]} s={1.0} f={f} />
  {[-1.4, -0.5, 0.9, 1.7].map((x, i) => <S key={i} c="#b8a88e" p={[x, 0.07, 0.8]} s={[0.24, 0.12, 0.2]} />)}
  <Floor id="cart-floor" c1="#c8a878" c2="#b89868" line="#96754c" />
</group>); };
const InteriorSet: React.FC<{f: number}> = ({f}) => (<group>
  <Tex id="in-wall" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={plaster('#f0b05a', '#e8a34c')} />
  <Sign text="SURAT 30 TAHUN" p={[0.05, 3.05, -1.82]} w={2.0} h={0.48} bg="#7a2f3a" fg="#ffe9a0" />
  {/* framed letter + husband photo (camera insert target ~[-0.15,1.85]) */}
  <group position={[-0.3, 1.85, -1.84]}>
    <B c="#7a4a22" p={[0, 0, 0]} s={[0.78, 1.0, 0.07]} />
    <Tex id="envelope" p={[0, 0.08, 0.045]} s={[0.64, 0.43]} draw={envelopeTex} basic />
    <Tex id="letter-paper" p={[0, -0.3, 0.045]} s={[0.4, 0.3]} draw={letterTex} basic />
  </group>
  <group position={[0.55, 1.85, -1.84]}>
    <B c="#7a4a22" p={[0, 0, 0]} s={[0.72, 0.92, 0.07]} />
    <Tex id="photo" p={[0, 0, 0.045]} s={[0.58, 0.76]} draw={photoTex} basic />
  </group>
  <WindowUnit p={[2.15, 2.2, -1.86]} w={0.95} h={1.3} warm curtain="#e85a7a" />
  {/* clock with swinging pendulum */}
  <group position={[-2.05, 2.55, -1.84]}>
    <C c="#fdf6e0" p={[0, 0.25, 0]} s={[0.32, 0.06, 0.32]} r={[Math.PI / 2, 0, 0]} />
    <Tor c="#7a4a22" p={[0, 0.25, 0.04]} s={0.32} />
    <B c="#241726" p={[0.04, 0.32, 0.06]} s={[0.035, 0.22, 0.02]} r={[0, 0, -0.5]} />
    <B c="#241726" p={[-0.06, 0.27, 0.06]} s={[0.035, 0.16, 0.02]} r={[0, 0, 1.1]} />
    <group position={[0, -0.05, 0.02]} rotation={[0, 0, Math.sin(f * 0.11) * 0.32]}>
      <B c="#7a4a22" p={[0, -0.28, 0]} s={[0.04, 0.56, 0.03]} />
      <Glow c="#f2c230" p={[0, -0.58, 0.02]} s={0.09} />
    </group>
  </group>
  {/* sofa + tea table */}
  <group position={[-1.75, 0, -1.15]}>
    <B c="#2f7a7e" p={[0, 0.42, 0]} s={[1.35, 0.5, 0.62]} />
    <B c="#25666a" p={[0, 0.85, -0.24]} s={[1.35, 0.55, 0.2]} />
    <B c="#e85a7a" p={[-0.35, 0.72, 0.08]} s={[0.42, 0.36, 0.16]} r={[0, 0, 0.15]} />
    <B c="#f2c230" p={[0.38, 0.72, 0.08]} s={[0.42, 0.36, 0.16]} r={[0, 0, -0.12]} />
  </group>
  <TeaTable f={f} p={[-0.55, 0, -0.45]} />
  <Plant p={[2.25, 0, -0.7]} s={1.25} f={f} />
  <Plant p={[-2.15, 0, 0.55]} s={1.0} f={f} />
  <B c="#a83a4a" p={[0.2, 0.025, -0.3]} s={[3.6, 0.04, 1.8]} />
  <Envelope p={[1.35, 0.09, 0.8]} s={0.8} r={[-Math.PI / 2.3, 0, 0.35]} />
  <Floor id="in-floor" c1="#c98a5a" c2="#e8c898" line="#8a4a22" />
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, lf} = shotAt(f);
  switch (name) {
    case 'ketuk': case 'tanya': case 'pintu': case 'keluar': case 'serah': case 'bisik':
      return <HouseSet f={f} lf={lf} shot={name} />;
    case 'amplop': return <AmplopInsert f={f} />;
    case 'bongkar': case 'karung': case 'debu': return <Storeroom f={f} lf={lf} shot={name} />;
    case 'baca': case 'lari': return <AlleySet f={f} shot={name} />;
    case 'tunggu': case 'baca2': case 'lega': return <PorchSet f={f} shot={name} />;
    case 'tulis': return <DeskSet f={f} />;
    case 'jatuh': return <CartSet f={f} lf={lf} />;
    case 'bingkai': return <InteriorSet f={f} />;
    default: return <HouseSet f={f} lf={lf} shot={name} />;
  }
};
export const SetAfter: React.FC<P> = () => null;
