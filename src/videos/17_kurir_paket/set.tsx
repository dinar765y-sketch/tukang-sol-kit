// Set: one shared stage redressed per shot into 15 physically different places on a
// city->village journey. Dominant palette LIME + CYAN bright day; golden only at the end.
// Dense layered sets, hero sign in the centre zone (margin >=8% when first shown, max 2
// readable signs/shot), foreground props filling the bottom, secondary motion every shot
// (birds, leaves, river flow, bell swing, flag, steam, fan). Kit primitives + canvas only.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '17_kurir_paket/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
const LIME = '#9be815', LIME_D = '#6fbf0a', CYAN = '#12b5cb', CYAN_D = '#0a7d94', CREAM = '#fdf6e0', BROWN = '#a8703a';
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

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = CYAN_D, fg = '#ffffff', r}) => {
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
// ---------- canvas painters (each place: different palette / architecture / floor) ----------
const skyCyan = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#19c2e0'); gr.addColorStop(0.6, '#8fe8f4'); gr.addColorStop(1, '#eaffd0');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.95)';
  for (let i = 0; i < 7; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.4, s = 36 + R(i + 7) * 64;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.34, 0, 0, 7); g.fill(); } }
};
const skySunset = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5a3a8c'); gr.addColorStop(0.45, '#e85a7a'); gr.addColorStop(0.8, '#ffb36b'); gr.addColorStop(1, '#ffe9a0');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff3c8'; g.beginPath(); g.arc(w * 0.72, h * 0.62, h * 0.13, 0, 7); g.fill();
  g.fillStyle = 'rgba(90,58,140,.55)';
  for (let i = 0; i < 6; i++) { const x = R(i + 5) * w, y = h * (0.12 + R(i + 9) * 0.3);
    g.beginPath(); g.ellipse(x, y, 90 + R(i) * 90, 16, 0, 0, 7); g.fill(); }
};
const wallPaint = (base: string, stripe: string, low: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 86) { g.fillStyle = stripe; g.globalAlpha = 0.3; g.fillRect(x, 0, 34, h * 0.74); g.globalAlpha = 1; }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(60,50,30,${0.04 + R(i) * 0.08})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h * 0.7, 24 + R(i + 9) * 80, 10 + R(i + 3) * 30, 0, 0, 7); g.fill(); }
  g.fillStyle = low; g.fillRect(0, h * 0.74, w, h * 0.26);
  g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 4;
  for (let x = 0; x <= w; x += 86) { g.beginPath(); g.moveTo(x, h * 0.74); g.lineTo(x, h); g.stroke(); }
};
const floorPaint = (c1: string, c2: string, line: string, n = 9) => (g: G, w: number, h: number) => {
  const rows = Math.round(n * h / w), tw = w / n, th = h / rows;
  for (let y = 0; y < rows; y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? c1 : c2; g.fillRect(x * tw, y * th, tw, th);
    g.fillStyle = `rgba(0,0,0,${R(x * 13 + y * 29) * 0.09})`; g.fillRect(x * tw, y * th, tw, th); }
  g.strokeStyle = line; g.lineWidth = 3;
  for (let x = 0; x <= n; x++) { g.beginPath(); g.moveTo(x * tw, 0); g.lineTo(x * tw, h); g.stroke(); }
  for (let y = 0; y <= rows; y++) { g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
};
const asphalt = (g: G, w: number, h: number) => {
  g.fillStyle = '#3d4450'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(255,255,255,${R(i) * 0.12})`; g.fillRect(R(i + 3) * w, R(i + 7) * h, 3, 3); }
  g.fillStyle = '#fdf6e0';
  for (let x = 0; x < w; x += 150) g.fillRect(x, h * 0.46, 84, 16);            // lane dashes
  for (let i = 0; i < 6; i++) g.fillRect(w * 0.06 + i * w * 0.16, h * 0.78, w * 0.09, h * 0.16); // zebra
};
const dirtPath = (base: string, speck: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { g.fillStyle = speck; g.globalAlpha = 0.12 + R(i) * 0.25;
    g.beginPath(); g.ellipse(R(i + 3) * w, R(i + 7) * h, 8 + R(i) * 42, 5 + R(i + 2) * 16, R(i) * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1;
};
const planks = (c1: string, c2: string) => (g: G, w: number, h: number) => {
  const rows = 7, th = h / rows;
  for (let y = 0; y < rows; y++) { g.fillStyle = y % 2 ? c1 : c2; g.fillRect(0, y * th, w, th);
    g.strokeStyle = 'rgba(60,38,18,.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke();
    for (let i = 0; i < 9; i++) { g.strokeStyle = 'rgba(90,58,30,.35)'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(0, y * th + R(y * 9 + i) * th); g.bezierCurveTo(w * 0.3, y * th + R(i + 3) * th, w * 0.7, y * th + R(i + 5) * th, w, y * th + R(i + 7) * th); g.stroke(); } }
};
const labelTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#c98d54'; g.fillRect(0, 0, w, h);
  g.fillStyle = LIME; g.fillRect(0, 0, w, h * 0.07); g.fillRect(0, h * 0.93, w, h * 0.07);
  g.fillStyle = CREAM; g.fillRect(w * 0.09, h * 0.13, w * 0.82, h * 0.74);
  g.strokeStyle = CYAN_D; g.lineWidth = 10; g.strokeRect(w * 0.09, h * 0.13, w * 0.82, h * 0.74);
  g.textAlign = 'center'; g.fillStyle = '#5a4028';
  g.font = `italic ${h * 0.055}px Georgia,serif`; g.fillText('kepada:', w / 2, h * 0.24);
  g.fillStyle = '#24382e'; g.font = `bold italic ${h * 0.105}px Georgia,serif`;
  g.fillText('BU GURU', w / 2, h * 0.38, w * 0.76);
  g.font = `bold italic ${h * 0.085}px Georgia,serif`; g.fillStyle = CYAN_D;
  g.fillText('Jalan Kenanga', w / 2, h * 0.52, w * 0.76);
  g.fillText('Rumah Pohon', w / 2, h * 0.64, w * 0.76);
  g.save(); g.translate(w * 0.66, h * 0.78); g.rotate(-0.16);
  g.strokeStyle = '#c8432a'; g.lineWidth = 7; g.strokeRect(-w * 0.24, -h * 0.045, w * 0.48, h * 0.09);
  g.fillStyle = '#c8432a'; g.font = `bold ${h * 0.055}px Georgia,serif`; g.fillText('KAMPUNG LAMA', 0, h * 0.02); g.restore();
  g.fillStyle = '#c8432a'; g.font = `bold ${h * 0.06}px Georgia,serif`;
  g.fillText('TIDAK ADA DI PETA!', w * 0.42, h * 0.905, w * 0.62);
};
const fotoTex = (g: G, w: number, h: number) => {
  g.fillStyle = CREAM; g.fillRect(0, 0, w, h);
  const x0 = w * 0.07, y0 = h * 0.07, pw = w * 0.86, ph = h * 0.72;
  const gr = g.createLinearGradient(0, y0, 0, y0 + ph); gr.addColorStop(0, '#8fe8f4'); gr.addColorStop(0.55, '#d8f7b0'); gr.addColorStop(1, '#9be815');
  g.fillStyle = gr; g.fillRect(x0, y0, pw, ph);
  g.fillStyle = '#ffd98a'; g.beginPath(); g.arc(x0 + pw * 0.82, y0 + ph * 0.2, ph * 0.11, 0, 7); g.fill();
  g.fillStyle = '#6fbf0a'; g.beginPath(); g.ellipse(x0 + pw * 0.15, y0 + ph * 0.62, pw * 0.34, ph * 0.3, 0, Math.PI, 7); g.fill();
  g.beginPath(); g.ellipse(x0 + pw * 0.9, y0 + ph * 0.66, pw * 0.3, ph * 0.26, 0, Math.PI, 7); g.fill();
  // river
  g.strokeStyle = CYAN; g.lineWidth = ph * 0.09; g.beginPath();
  g.moveTo(x0, y0 + ph * 0.94); g.bezierCurveTo(x0 + pw * 0.35, y0 + ph * 0.72, x0 + pw * 0.6, y0 + ph * 1.0, x0 + pw, y0 + ph * 0.8); g.stroke();
  // houses + school with bell tower
  const house = (hx: number, hy: number, s: number, wall: string, roof: string) => {
    g.fillStyle = wall; g.fillRect(hx, hy, s, s * 0.8);
    g.fillStyle = roof; g.beginPath(); g.moveTo(hx - s * 0.12, hy); g.lineTo(hx + s / 2, hy - s * 0.55); g.lineTo(hx + s * 1.12, hy); g.fill();
    g.fillStyle = '#5a4028'; g.fillRect(hx + s * 0.38, hy + s * 0.34, s * 0.24, s * 0.46); };
  house(x0 + pw * 0.12, y0 + ph * 0.52, pw * 0.16, '#fdf6e0', '#c8432a');
  house(x0 + pw * 0.66, y0 + ph * 0.5, pw * 0.15, '#ffe9a0', CYAN_D);
  house(x0 + pw * 0.38, y0 + ph * 0.42, pw * 0.24, '#ffffff', '#e85a24');
  g.fillStyle = '#c8432a'; g.fillRect(x0 + pw * 0.465, y0 + ph * 0.2, pw * 0.05, ph * 0.24);
  g.fillStyle = '#f2c230'; g.beginPath(); g.arc(x0 + pw * 0.49, y0 + ph * 0.19, ph * 0.045, 0, 7); g.fill();
  // big tree
  g.fillStyle = '#7a4a22'; g.fillRect(x0 + pw * 0.27, y0 + ph * 0.44, pw * 0.035, ph * 0.3);
  g.fillStyle = '#3f9a3a'; g.beginPath(); g.arc(x0 + pw * 0.29, y0 + ph * 0.36, ph * 0.17, 0, 7); g.fill();
  g.strokeStyle = '#8a7a5a'; g.lineWidth = 6; g.strokeRect(x0, y0, pw, ph);
  g.fillStyle = '#5a4028'; g.textAlign = 'center'; g.font = `bold italic ${h * 0.07}px Georgia,serif`;
  g.fillText('KAMPUNG KENANGA', w / 2, h * 0.9, w * 0.8);
};
const suratTex = (g: G, w: number, h: number) => {
  g.fillStyle = CREAM; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#c8a86a'; g.lineWidth = 12; g.strokeRect(10, 10, w - 20, h - 20);
  g.textAlign = 'center'; g.fillStyle = CYAN_D; g.font = `bold italic ${h * 0.1}px Georgia,serif`;
  g.fillText('TERIMA KASIH,', w / 2, h * 0.2, w * 0.84);
  g.fillText('BU GURU', w / 2, h * 0.34, w * 0.84);
  g.strokeStyle = 'rgba(90,64,40,.5)'; g.lineWidth = 4;
  for (const y of [0.5, 0.62, 0.74]) { g.beginPath(); g.moveTo(w * 0.16, h * y); g.lineTo(w * 0.84, h * y); g.stroke(); }
  g.fillStyle = '#c8432a'; g.font = `${h * 0.12}px Georgia,serif`; g.fillText('♥', w / 2, h * 0.92);
};
const wadukTex = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8fe8f4'); gr.addColorStop(0.5, '#c8f0a0'); gr.addColorStop(1, CYAN);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#6fbf0a'; g.beginPath(); g.ellipse(w * 0.1, h * 0.52, w * 0.42, h * 0.3, 0, Math.PI, 7); g.fill();
  g.beginPath(); g.ellipse(w * 0.95, h * 0.55, w * 0.38, h * 0.28, 0, Math.PI, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,.75)';
  for (let i = 0; i < 26; i++) g.fillRect(R(i + 2) * w, h * (0.66 + R(i + 6) * 0.3), 26 + R(i) * 60, 5);
  g.fillStyle = '#5a4028'; g.fillRect(w * 0.47, h * 0.6, 8, h * 0.2);
  g.fillStyle = '#3f9a3a'; g.beginPath(); g.arc(w * 0.48, h * 0.56, h * 0.09, 0, 7); g.fill();
  g.fillStyle = '#0a4a5a'; g.textAlign = 'center'; g.font = `bold ${h * 0.11}px Georgia,serif`;
  g.fillText('WADUK', w / 2, h * 0.16);
};
// ---------- shared props ----------
const Birds: React.FC<{f: number}> = ({f}) => (<group>
  {[-1.8, -0.5, 1.1].map((x, i) => <group key={i} position={[x + Math.sin(f * 0.03 + i * 2) * 0.22, 3.55 + i * 0.22, -2.7]}>
    <B c="#24382e" p={[-0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, 0.45 + Math.sin(f * 0.35 + i) * 0.2]} />
    <B c="#24382e" p={[0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, -0.45 - Math.sin(f * 0.35 + i) * 0.2]} />
  </group>)}
</group>);
const Leaves: React.FC<{f: number; n?: number}> = ({f, n = 7}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.006 + i / n) % 1;
    return <S key={i} c={i % 2 ? LIME : '#3f9a3a'} p={[-2 + ((i * 0.61 + f * 0.008) % 4), 2.6 - u * 2.3, -0.6 + (i % 3) * 0.5]} s={[0.055, 0.03, 0.02]} r={[0, 0, f * 0.08 + i]} />; })}
</group>);
const Steam: React.FC<{p: V; f: number; big?: number}> = ({p, f, big = 1}) => (<group position={p}>
  {Array.from({length: 5}, (_, i) => { const u = ((f * 0.014 + i / 5) % 1);
    return <Glow key={i} c="#ffffff" p={[Math.sin(f * 0.07 + i * 2.1) * 0.08 * big, u * 0.55 * big, 0.03]} s={(0.03 + u * 0.07) * big} />; })}
</group>);
/** lime courier helmet worn over the head (head centre ~y1.16 for youngwoman) */
const Helmet: React.FC<{p: V; side?: boolean}> = ({p, side}) => (<group position={p}>
  <S c={LIME} p={[0, 0.13, 0]} s={[0.275, 0.145, 0.275]} />
  <B c="#ffffff" p={[0, 0.25, 0]} s={[0.1, 0.05, 0.28]} />
  <C c={LIME_D} p={[0, 0.035, 0]} s={[0.285, 0.05, 0.285]} />
  <B c={CYAN_D} p={[side ? 0.26 : 0, 0.02, side ? 0 : 0.26]} s={side ? [0.16, 0.035, 0.3] : [0.34, 0.035, 0.14]} />
</group>);
/** the brown parcel with lime tape — the story object, tracks her hands */
const Parcel: React.FC<{p: V; r?: V; s?: number; open?: boolean}> = ({p, r = [0, 0, 0.06], s = 1, open}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <B c="#c98d54" p={[0, 0, 0]} s={[0.52, 0.42, 0.4]} />
  <B c={LIME} p={[0, 0.215, 0]} s={[0.53, 0.03, 0.12]} />
  <B c={LIME} p={[0, 0, 0.205]} s={[0.12, 0.43, 0.02]} />
  <Sign text="JALAN|KENANGA" p={[0.1, 0.02, 0.22]} w={0.3} h={0.24} bg={CREAM} fg={CYAN_D} />
  {open && <><B c="#b57a42" p={[-0.3, 0.26, 0]} s={[0.3, 0.03, 0.4]} r={[0, 0, 0.7]} />
    <B c="#b57a42" p={[0.3, 0.26, 0]} s={[0.3, 0.03, 0.4]} r={[0, 0, -0.7]} />
    <B c={CREAM} p={[0, 0.24, 0]} s={[0.4, 0.1, 0.3]} r={[0.2, 0, 0.15]} /></>}
</group>);
/** courier motorbike: cyan body, big lime delivery box */
const Motor: React.FC<{p: V; r?: V; s?: number}> = ({p, r, s = 1}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <Tor c="#24382e" p={[-0.52, 0.3, 0]} s={0.3} /><Tor c="#24382e" p={[0.55, 0.3, 0]} s={0.3} />
  <Glow c="#8a8f9a" p={[-0.52, 0.3, 0.02]} s={0.07} /><Glow c="#8a8f9a" p={[0.55, 0.3, 0.02]} s={0.07} />
  <B c={CYAN} p={[0.02, 0.52, 0]} s={[0.95, 0.3, 0.3]} r={[0, 0, 0.1]} />
  <B c="#24382e" p={[-0.08, 0.74, 0]} s={[0.55, 0.1, 0.34]} />
  <C c="#5a5e6a" p={[0.52, 0.72, 0]} s={[0.035, 0.62, 0.035]} r={[0, 0, -0.35]} />
  <B c="#24382e" p={[0.66, 1.0, 0]} s={[0.3, 0.05, 0.05]} />
  <Glow c="#ffe9a0" p={[0.68, 0.72, 0.1]} s={0.09} />
  <group position={[-0.62, 0.98, 0]}>
    <B c={LIME} p={[0, 0, 0]} s={[0.62, 0.58, 0.58]} />
    <B c={LIME_D} p={[0, 0.31, 0]} s={[0.66, 0.07, 0.62]} />
    <Sign text="KURIR|CEPAT" p={[0, 0, 0.3]} w={0.5} h={0.4} bg={LIME} fg="#24382e" />
  </group>
</group>);
const Tree: React.FC<{p: V; s?: number; c?: string}> = ({p, s = 1, c = '#3f9a3a'}) => (<group position={p} scale={[s, s, s]}>
  <C c="#7a4a22" p={[0, 0.7, 0]} s={[0.14, 1.4, 0.14]} />
  <S c={c} p={[0, 1.75, 0]} s={[0.75, 0.65, 0.6]} />
  <S c={LIME_D} p={[-0.5, 1.4, 0.1]} s={[0.45, 0.4, 0.4]} />
  <S c={c} p={[0.52, 1.45, -0.05]} s={[0.48, 0.42, 0.4]} />
  {[[0.3, 1.9], [-0.35, 1.65], [0.55, 1.3]].map(([x, y], i) => <Glow key={i} c="#e85a24" p={[x, y, 0.45]} s={0.05} />)}
</group>);
const PotPlant: React.FC<{p: V; flower?: string; s?: number}> = ({p, flower = '#e85a7a', s = 1}) => (<group position={p} scale={[s, s, s]}>
  <C c="#b85a32" p={[0, 0.2, 0]} s={[0.24, 0.4, 0.24]} />
  <S c="#2f7a4a" p={[0, 0.55, 0]} s={[0.3, 0.26, 0.3]} />
  <Glow c={flower} p={[0.16, 0.68, 0.16]} s={0.055} /><Glow c="#f2c230" p={[-0.14, 0.64, 0.18]} s={0.05} />
  <Glow c={flower} p={[0, 0.78, 0.1]} s={0.05} />
</group>);
const LampHang: React.FC<{p: V; f: number; c?: string}> = ({p, f, c = CYAN_D}) => (<group position={p}>
  <C c="#24382e" p={[0, 0.42, 0]} s={[0.025, 0.85, 0.025]} />
  <Cone c={c} p={[0, 0, 0]} s={[0.36, 0.28, 0.36]} />
  <Glow c="#ffd98a" p={[0, -0.14, 0.03]} s={0.13 + 0.012 * Math.sin(f * 0.2)} />
</group>);
const WindowUnit: React.FC<{p: V; w?: number; h?: number; curtain?: string; tex?: boolean}> = ({p, w = 1.15, h = 1.45, curtain = LIME_D, tex}) => (<group position={p}>
  <B c="#5a4028" p={[0, 0, -0.04]} s={[w + 0.16, h + 0.16, 0.1]} />
  {tex ? <Tex id="waduk-win" p={[0, 0, 0.02]} s={[w, h]} draw={wadukTex} basic />
    : <mesh position={[0, 0, 0.02]}><planeGeometry args={[w, h]} /><meshBasicMaterial color="#bff0fa" toneMapped={false} /></mesh>}
  <B c="#5a4028" p={[0, 0, 0.05]} s={[0.06, h, 0.05]} />
  {[-1, 1].map((s) => <B key={s} c={curtain} p={[s * (w / 2 - 0.11), 0.08, 0.07]} s={[0.22, h - 0.12, 0.04]} />)}
  <B c="#7a4a22" p={[0, -h / 2 - 0.07, 0.1]} s={[w + 0.34, 0.09, 0.3]} />
</group>);
const FgBoxes: React.FC = () => (<group>
  <group position={[-1.55, 0, 1.15]} rotation={[0, 0.25, 0]}>
    <B c="#c98d54" p={[0, 0.26, 0]} s={[0.68, 0.52, 0.55]} />
    <B c={LIME} p={[0, 0.53, 0]} s={[0.69, 0.03, 0.14]} />
    <B c="#b57a42" p={[0.1, 0.72, 0.05]} s={[0.5, 0.4, 0.45]} r={[0, -0.2, 0.05]} />
  </group>
  <PotPlant p={[1.6, 0, 1.2]} s={1.15} />
</group>);
// ---------- place shells (each: own palette / architecture / floor fingerprint) ----------
const Sky: React.FC<{f: number; sunset?: boolean}> = ({f, sunset}) => (<group>
  <Tex id={sunset ? 'sky-sunset' : 'sky-cyan'} p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={sunset ? skySunset : skyCyan} basic />
  {!sunset && <><Glow c="#ffd98a" p={[2.7, 3.8, -3.3]} s={0.42} /><Glow c="#fff3c8" p={[2.7, 3.8, -3.25]} s={0.3} /></>}
  <Birds f={f} />
</group>);
const Floor: React.FC<{id: string; draw: (g: G, w: number, h: number) => void}> = ({id, draw}) =>
  <Tex id={id} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={draw} />;

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t, lf} = shotAt(f);
  const bob = Math.abs(Math.sin(lf * 0.32)) * 0.05;
  switch (name) {
    case 'gudang': {
      const gu = t < 0.35 ? 0 : (t - 0.35) / 0.65; const cx = -0.85 + (1 - (1 - gu) * (1 - gu)) * 1.6;
      return <group>
        <Tex id="wall-gudang" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#cfe8ec', CYAN, '#5a7a84')} />
        <Floor id="floor-beton" draw={floorPaint('#b8c4c8', '#9fb2b8', '#6e828a', 9)} />
        <Sign text="PAKET TERAKHIR" p={[0.05, 1.88, -1.75]} w={1.35} h={0.44} bg={LIME} fg="#24382e" />
        {/* shelving racks full of parcels */}
        {[-2.2, 2.2].map((x, ri) => <group key={ri} position={[x, 0, -1.55]}>
          {[0.45, 1.15, 1.85].map((y, i) => <B key={i} c={CYAN_D} p={[0, y, 0]} s={[1.9, 0.07, 0.55]} />)}
          {[-0.9, 0.9].map((lx, i) => <B key={i} c="#3a5a64" p={[lx, 1.15, 0]} s={[0.08, 2.3, 0.55]} />)}
          {Array.from({length: 9}, (_, i) => <B key={i} c={['#c98d54', '#b57a42', LIME, '#e8d9b0'][i % 4]}
            p={[-0.6 + (i % 3) * 0.6, 0.68 + Math.floor(i / 3) * 0.7, 0.05]} s={[0.48, 0.4, 0.45]} r={[0, R(i + ri * 9) * 0.3 - 0.15, 0]} />)}
        </group>)}
        {/* conveyor */}
        <group position={[-0.35, 0, -0.95]}>
          <B c="#3a5a64" p={[0, 0.62, 0]} s={[2.6, 0.14, 0.7]} />
          {Array.from({length: 7}, (_, i) => <C key={i} c="#8a8f9a" p={[-1.1 + i * 0.37, 0.71, 0]} s={[0.09, 0.62, 0.09]} r={[Math.PI / 2, 0, f * 0.05]} />)}
          {[[-1.15, -0.25], [1.15, -0.25], [-1.15, 0.25], [1.15, 0.25]].map(([x, z], i) => <B key={i} c="#24382e" p={[x, 0.3, z]} s={[0.08, 0.6, 0.08]} />)}
          <Parcel p={[0.85, 0.92, 0]} s={0.8} /><Parcel p={[-1.0, 0.92, 0.05]} s={0.7} r={[0, 0.3, -0.05]} />
        </group>
        <LampHang p={[-1.3, 3.15, -0.7]} f={f} /><LampHang p={[1.35, 3.15, -0.7]} f={f + 9} c={LIME_D} />
        <Helmet p={[cx, 1.11 + (t >= 0.35 ? bob : 0), -0.28]} side={t < 0.35} />
        <Parcel p={[cx + 0.38, 0.8 + bob, -0.02]} s={0.82} />
        <FgBoxes />
      </group>; }
    case 'label':
      return <group>
        <Tex id="wall-gudang" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#cfe8ec', CYAN, '#5a7a84')} />
        <Floor id="floor-beton" draw={floorPaint('#b8c4c8', '#9fb2b8', '#6e828a', 9)} />
        <B c="#7a4a22" p={[0, 0.42, -0.75]} s={[3.0, 0.14, 0.85]} />
        <Tex id="label-paket" p={[0, 1.16, -0.65]} s={[1.08, 1.36]} r={[0, 0, -0.03]} draw={labelTex} basic />
        <Parcel p={[-1.25, 0.72, -0.5]} s={0.9} /><Parcel p={[1.3, 0.68, -0.55]} s={0.8} r={[0, -0.3, 0.08]} />
        <LampHang p={[0, 3.0, -0.6]} f={f} />
        <FgBoxes />
      </group>;
    case 'jalan':
      return <group>
        <Sky f={f} />
        {/* city buildings */}
        {[[-2.6, 2.6, '#7ad4e8'], [-1.35, 3.4, '#a8e063'], [1.5, 3.0, '#5ec8d8'], [2.75, 2.3, '#c8ec9a']].map(([x, hgt, c], i) => <group key={i} position={[x as number, 0, -2.2]}>
          <B c={c as string} p={[0, (hgt as number) / 2, 0]} s={[1.05, hgt as number, 0.5]} />
          {Array.from({length: 8}, (_, k) => <B key={k} c={k % 3 ? '#eafffa' : '#ffe9a0'} p={[-0.28 + (k % 2) * 0.56, 0.55 + Math.floor(k / 2) * 0.62, 0.27]} s={[0.34, 0.42, 0.03]} />)}
        </group>)}
        <Floor id="floor-aspal" draw={asphalt} />
        <Sign text="JALAN RAYA" p={[0.72, 1.95, -1.7]} w={1.1} h={0.42} bg={CYAN_D} />
        <C c="#3a5a64" p={[0.72, 0.95, -1.72]} s={[0.04, 1.9, 0.04]} />
        <Motor p={[0.98, 0, -0.9]} s={0.85} />
        <Tree p={[-2.1, 0, -1.2]} s={0.9} />
        {/* phone with empty map */}
        <group position={[0.14, 0.82 + Math.sin(f * 0.1) * 0.02, 0.05]} rotation={[0, -0.25, 0.1]}>
          <B c="#24382e" p={[0, 0, 0]} s={[0.27, 0.46, 0.04]} />
          <Sign text="PETA|TIDAK|DITEMUKAN" p={[0, 0, 0.03]} w={0.24} h={0.4} bg="#eafffa" fg="#c8432a" />
        </group>
        <Helmet p={[-0.25, 1.11, -0.28]} />
        <Parcel p={[-0.62, 0.55, 0.35]} s={0.85} />
        <FgBoxes />
      </group>;
    case 'gang': {
      const cx = -1.25 + (1 - (1 - t) * (1 - t)) * 1.1;
      return <group>
        <Sky f={f} />
        <Tex id="wall-gang" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f7e3b8', '#e8a02a', '#b57a42')} />
        <Floor id="floor-paving" draw={floorPaint('#d8b898', '#c8a888', '#8a6a48', 8)} />
        {/* close side walls = narrow alley */}
        <B c="#e8c898" p={[-2.35, 1.7, -0.4]} s={[0.7, 3.4, 2.6]} />
        <B c="#d8b088" p={[2.4, 1.7, -0.4]} s={[0.7, 3.4, 2.6]} />
        <WindowUnit p={[-1.55, 2.2, -1.86]} w={0.8} h={1.05} curtain="#e85a7a" />
        <Sign text="GANG KENANGA?" p={[0.3, 2.18, -1.78]} w={1.35} h={0.44} bg={CREAM} fg="#7a4a12" r={[0, 0, -0.04]} />
        {/* laundry line */}
        <B c="#5a4028" p={[0, 3.15, -1.2]} s={[4.2, 0.025, 0.025]} />
        {[-1.5, -0.75, 0.05, 0.85, 1.6].map((x, i) => <B key={i} c={[CYAN, LIME, '#e85a7a', '#f2c230', '#ffffff'][i]}
          p={[x, 2.84 + Math.sin(f * 0.07 + i * 1.4) * 0.03, -1.2]} s={[0.55, 0.62, 0.03]} r={[0, 0, Math.sin(f * 0.06 + i) * 0.06]} />)}
        <PotPlant p={[-1.7, 0, -0.9]} /><PotPlant p={[1.75, 0, -0.7]} flower={CYAN} s={0.9} />
        <Helmet p={[cx, 1.11 + bob, -0.23]} side />
        <Parcel p={[cx + 0.36, 0.78 + bob, 0.0]} s={0.8} />
        <Leaves f={f} n={5} />
        <FgBoxes />
      </group>; }
    case 'pasar': {
      const cx = -1.3 + (1 - (1 - t) * (1 - t)) * 2.2;
      return <group>
        <Sky f={f} />
        <Tex id="wall-pasar" p={[0, 1.6, -2.3]} s={[8.4, 3.2]} draw={wallPaint('#ffe9c8', '#f2a81e', '#c98d54')} />
        <Floor id="floor-tanah" draw={dirtPath('#c8a878', '#8a6a48')} />
        <Sign text="PASAR PAGI" p={[0.1, 2.15, -1.85]} w={1.45} h={0.46} bg="#e85a24" />
        {/* stalls with umbrellas */}
        {[-1.7, 0.1, 1.85].map((x, i) => <group key={i} position={[x, 0, -1.35]}>
          <B c="#7a4a22" p={[0, 0.5, 0]} s={[1.5, 0.1, 0.8]} />
          {[[-0.65, -0.3], [0.65, -0.3], [-0.65, 0.3], [0.65, 0.3]].map(([lx, lz], k) => <B key={k} c="#5a3616" p={[lx, 0.25, lz]} s={[0.07, 0.5, 0.07]} />)}
          <C c="#5a4028" p={[0, 1.15, 0]} s={[0.035, 1.3, 0.035]} />
          <Cone c={[LIME, CYAN, '#e85a7a'][i]} p={[0, 1.85, 0]} s={[1.05, 0.42, 1.05]} />
          {Array.from({length: 6}, (_, k) => <S key={k} c={['#e85a24', LIME, '#c8432a', '#f2c230'][k % 4]}
            p={[-0.55 + (k % 3) * 0.5, 0.66, -0.18 + Math.floor(k / 3) * 0.36]} s={[0.17, 0.13, 0.17]} />)}
        </group>)}
        <Helmet p={[cx, 1.11 + bob, -0.08]} side />
        <Parcel p={[cx + 0.36, 0.8 + bob, 0.14]} s={0.8} />
        <FgBoxes />
      </group>; }
    case 'jembatan': {
      const cx = -1.5 + (1 - (1 - t) * (1 - t)) * 2.85;
      return <group>
        <Sky f={f} />
        <S c={LIME_D} p={[-2.6, 0.55, -2.6]} s={[1.9, 1.15, 0.7]} />
        <S c="#3f9a3a" p={[2.7, 0.5, -2.6]} s={[1.8, 1.05, 0.7]} />
        <Floor id="floor-sungai" draw={(g, w, h) => { g.fillStyle = CYAN; g.fillRect(0, 0, w, h);
          g.fillStyle = 'rgba(255,255,255,.7)';
          for (let i = 0; i < 40; i++) g.fillRect(R(i + 2) * w, R(i + 6) * h, 30 + R(i) * 70, 6); }} />
        {/* bridge deck + railing */}
        <B c="#a8703a" p={[0, 0.06, -0.35]} s={[6.4, 0.12, 1.5]} />
        {Array.from({length: 9}, (_, i) => <B key={i} c="#7a4a22" p={[-2.6 + i * 0.65, 0.45, -1.02]} s={[0.07, 0.8, 0.07]} />)}
        <B c={LIME_D} p={[0, 0.88, -1.02]} s={[5.6, 0.08, 0.08]} />
        <B c={LIME_D} p={[0, 0.55, -1.02]} s={[5.6, 0.05, 0.05]} />
        <Sign text="SUNGAI KENANGA" p={[0.9, 1.85, -1.75]} w={1.12} h={0.44} bg={CYAN_D} />
        <C c="#5a4028" p={[0.42, 0.9, -1.78]} s={[0.04, 1.8, 0.04]} />
        <C c="#5a4028" p={[1.38, 0.9, -1.78]} s={[0.04, 1.8, 0.04]} />
        {/* little boat drifting */}
        <group position={[-1.6 + Math.sin(f * 0.02) * 0.5, 0.05, 0.95]}>
          <B c="#c8432a" p={[0, 0.12, 0]} s={[0.95, 0.22, 0.4]} r={[0, 0.2, 0.03]} />
          <C c="#7a4a22" p={[0, 0.45, 0]} s={[0.03, 0.6, 0.03]} />
          <B c={CREAM} p={[0.16, 0.5, 0]} s={[0.34, 0.42, 0.03]} r={[0, 0, Math.sin(f * 0.05) * 0.05]} />
        </group>
        <Helmet p={[cx, 1.17 + bob, -0.28]} side />
        <Parcel p={[cx + 0.36, 0.86 + bob, -0.02]} s={0.8} />
      </group>; }
    case 'tanjakan': {
      const cx = -0.95 + (1 - (1 - t) * (1 - t)) * 1.3;
      return <group>
        <Sky f={f} />
        <S c={LIME_D} p={[2.4, 0.9, -2.7]} s={[2.3, 1.7, 0.7]} />
        <S c="#3f9a3a" p={[-2.8, 0.45, -2.7]} s={[1.7, 0.95, 0.7]} />
        <Floor id="floor-kerikil" draw={dirtPath('#9aa88a', '#5a6a4a')} />
        {/* steep diagonal road */}
        <B c="#4a5058" p={[0.15, 0.32, -0.45]} s={[5.6, 0.14, 1.7]} r={[0, 0, 0.16]} />
        <B c="#fdf6e0" p={[0.15, 0.42, -0.45]} s={[5.6, 0.03, 0.12]} r={[0, 0, 0.16]} />
        {[-2.3, -1.5, 1.9, 2.6].map((x, i) => <group key={i} position={[x, 0, -1.5 - (i % 2) * 0.5]}>
          <C c="#5a4028" p={[0, 0.5, 0]} s={[0.09, 1.0, 0.09]} />
          <Cone c="#1e7a4a" p={[0, 1.45, 0]} s={[0.55, 1.5, 0.55]} />
          <Cone c="#2f9a5a" p={[0, 2.05, 0]} s={[0.4, 1.1, 0.4]} />
        </group>)}
        <group position={[1.55, 0.62, -1.15]} rotation={[0, 0, 0.1]}>
          <C c="#5a4028" p={[0, -0.55, 0]} s={[0.04, 1.1, 0.04]} />
          <Sign text="TANJAKAN!" p={[0, 0.25, 0.03]} w={1.15} h={0.42} bg="#f2c230" fg="#24382e" />
        </group>
        <Motor p={[cx + 1.08, 0.1 + t * 0.22, -0.62]} r={[0, 0, 0.16]} s={0.82} />
        <Helmet p={[cx, 1.23 + t * 0.22, -0.23]} side />
        <Leaves f={f} n={6} />
        <FgBoxes />
      </group>; }
    case 'warung':
      return <group>
        <Sky f={f} />
        <Tex id="wall-warung" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#d8f7c8', LIME, '#7ab84a')} />
        <Floor id="floor-paving2" draw={floorPaint('#c8d8b8', '#aec49a', '#6e8a5a', 8)} />
        {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? CREAM : LIME} p={[-1.9 + i * 0.475, 2.68, -1.42]} s={[0.475, 0.05, 0.95]} r={[0.42, 0, 0]} />)}
        <Sign text="WARUNG TEPI JALAN" p={[0, 2.3, -1.82]} w={1.85} h={0.46} bg={LIME_D} fg="#ffffff" />
        {/* glass etalase with jars */}
        <group position={[0.85, 0, -1.15]}>
          <B c="#7a4a22" p={[0, 0.45, 0]} s={[1.7, 0.9, 0.6]} />
          <mesh position={[0, 1.25, 0]}><boxGeometry args={[1.7, 0.72, 0.6]} /><meshBasicMaterial color="#bff0fa" transparent opacity={0.28} depthWrite={false} /></mesh>
          {[-0.55, -0.18, 0.2, 0.58].map((x, i) => <group key={i} position={[x, 1.12, 0.12]}>
            <C c={['#e85a24', '#f2c230', '#c8432a', LIME][i]} p={[0, 0, 0]} s={[0.13, 0.34, 0.13]} />
            <C c="#5a3616" p={[0, 0.2, 0]} s={[0.14, 0.06, 0.14]} />
          </group>)}
        </group>
        <group position={[-1.75, 0, -0.8]}>
          <B c="#8a5a2e" p={[0, 0.45, 0]} s={[1.15, 0.08, 0.42]} />
          {[[-0.48, -0.14], [0.48, -0.14], [-0.48, 0.14], [0.48, 0.14]].map(([x, z], i) => <B key={i} c="#5a3616" p={[x, 0.22, z]} s={[0.07, 0.44, 0.07]} />)}
          <C c={CYAN} p={[-0.3, 0.62, 0]} s={[0.11, 0.26, 0.11]} />
          <Steam p={[-0.3, 0.78, 0.05]} f={f} big={0.7} />
        </group>
        <Motor p={[-1.55, 0, 0.15]} s={0.9} />
        <Helmet p={[-0.55, 1.11, -0.18]} side />
        <Parcel p={[-0.1, 0.8, 0.04]} s={0.82} />
        <FgBoxes />
      </group>;
    case 'warungdalam':
      return <group>
        <Tex id="wall-dalamwarung" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f7e8c8', '#e8a02a', '#a8703a')} />
        <Floor id="floor-keramik" draw={floorPaint('#e8f4e0', '#b8dcb0', '#7ab84a', 9)} />
        <WindowUnit p={[1.15, 2.05, -1.86]} w={1.25} h={1.5} curtain={LIME_D} tex />
        {/* bottle shelves */}
        <group position={[-1.85, 1.75, -1.78]}>
          {[0, 0.62].map((y, i) => <B key={i} c="#7a4a22" p={[0, y, 0]} s={[1.6, 0.07, 0.34]} />)}
          {Array.from({length: 10}, (_, i) => <group key={i} position={[-0.68 + (i % 5) * 0.34, 0.22 + Math.floor(i / 5) * 0.62, 0.04]}>
            <C c={[CYAN, '#e85a24', LIME, '#f2c230', '#e85a7a'][i % 5]} p={[0, 0, 0]} s={[0.11, 0.36, 0.11]} />
            <C c="#5a3616" p={[0, 0.21, 0]} s={[0.12, 0.06, 0.12]} />
          </group>)}
        </group>
        <group position={[0.55, 0, -0.85]}>
          <B c="#8a5a2e" p={[0, 0.62, 0]} s={[1.15, 0.07, 0.75]} />
          {[[-0.5, -0.3], [0.5, -0.3], [-0.5, 0.3], [0.5, 0.3]].map(([x, z], i) => <B key={i} c="#5a3616" p={[x, 0.3, z]} s={[0.07, 0.6, 0.07]} />)}
          <C c={CYAN_D} p={[-0.25, 0.78, 0.05]} s={[0.13, 0.24, 0.13]} />
          <Steam p={[-0.25, 0.92, 0.08]} f={f} big={0.8} />
          <C c={CREAM} p={[0.28, 0.7, -0.1]} s={[0.17, 0.05, 0.17]} />
        </group>
        <LampHang p={[-0.9, 3.15, -0.7]} f={f} c={LIME_D} />
        <Parcel p={[-1.35, 0.32, 0.55]} s={0.95} />
        <FgBoxes />
      </group>;
    case 'sawah': {
      const cx = -1.15 + (1 - (1 - t) * (1 - t)) * 1.3;
      return <group>
        <Sky f={f} />
        {/* terraced fields backdrop */}
        {[0, 1, 2, 3].map((i) => <B key={i} c={['#6fbf0a', '#9be815', '#57a80a', '#b8f04a'][i]}
          p={[0, 0.35 + i * 0.52, -2.5 + i * 0.28]} s={[8.6, 0.52, 0.55]} />)}
        <Floor id="floor-sawah" draw={(g, w, h) => { g.fillStyle = '#8fe03a'; g.fillRect(0, 0, w, h);
          g.strokeStyle = 'rgba(70,140,20,.65)'; g.lineWidth = 7;
          for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(0, i * h / 11); g.bezierCurveTo(w * 0.3, i * h / 11 - 26, w * 0.7, i * h / 11 + 26, w, i * h / 11); g.stroke(); }
          g.fillStyle = 'rgba(18,181,203,.5)';
          for (let i = 0; i < 20; i++) g.fillRect(R(i + 4) * w, R(i + 8) * h, 60 + R(i) * 90, 9); }} />
        {/* bund path */}
        <B c="#a8703a" p={[0, 0.05, 0.05]} s={[6.2, 0.1, 0.85]} />
        {/* scarecrow */}
        <group position={[1.85, 0, -1.15]}>
          <C c="#7a4a22" p={[0, 0.85, 0]} s={[0.05, 1.7, 0.05]} />
          <B c="#7a4a22" p={[0, 1.35, 0]} s={[1.05, 0.06, 0.06]} r={[0, 0, Math.sin(f * 0.04) * 0.05]} />
          <B c={CYAN} p={[0, 1.12, 0]} s={[0.52, 0.62, 0.3]} />
          <S c="#e8d9b0" p={[0, 1.68, 0]} s={[0.24, 0.24, 0.22]} />
          <Cone c="#e8c878" p={[0, 1.92, 0]} s={[0.42, 0.24, 0.42]} />
        </group>
        <Tree p={[-2.45, 0, -1.4]} s={1.0} />
        <Helmet p={[cx, 1.17 + bob, 0.07]} side />
        <Parcel p={[cx + 0.34, 0.72 + bob, 0.3]} s={0.8} />
        <Leaves f={f} n={5} />
      </group>; }
    case 'posronda':
      return <group>
        <Sky f={f} />
        <S c={LIME_D} p={[-2.8, 0.5, -2.7]} s={[1.8, 1.0, 0.7]} />
        <Floor id="floor-tanah2" draw={dirtPath('#b89868', '#7a5a36')} />
        {/* guard hut */}
        <group position={[0.95, 0, -1.35]}>
          {[[-0.95, -0.45], [0.95, -0.45], [-0.95, 0.45], [0.95, 0.45]].map(([x, z], i) => <C key={i} c="#a8845a" p={[x, 0.95, z]} s={[0.07, 1.9, 0.07]} />)}
          <B c="#c8a86a" p={[0, 0.55, 0]} s={[2.15, 0.12, 1.15]} />
          <B c="#b89868" p={[0, 1.05, -0.52]} s={[2.15, 0.95, 0.08]} />
          <Cone c="#8a5a2e" p={[0, 2.35, 0]} s={[1.65, 0.85, 1.15]} r={[0, Math.PI / 4, 0]} />
          <Sign text="POS RONDA" p={[-0.28, 1.78, 0.5]} w={1.12} h={0.42} bg={CYAN_D} />
          <C c={CREAM} p={[-0.72, 1.28, 0.52]} s={[0.2, 0.05, 0.2]} r={[Math.PI / 2, 0, 0]} />
          <B c="#24382e" p={[-0.72, 1.34, 0.56]} s={[0.03, 0.16, 0.02]} r={[0, 0, f * 0.02]} />
          <LampHang p={[0.72, 1.95, 0.3]} f={f} c={LIME_D} />
        </group>
        {/* big kentongan she knocks */}
        <group position={[0.02, 0, -0.5]}>
          <C c="#5a4028" p={[0, 0.62, 0]} s={[0.045, 1.25, 0.045]} />
          <C c="#a8703a" p={[0, 1.32, 0]} s={[0.17, 0.62, 0.17]} r={[0, 0, Math.sin(f * 0.3) * 0.04]} />
          <Tor c={LIME_D} p={[0, 1.55, 0]} s={0.18} r={[Math.PI / 2, 0, 0]} />
        </group>
        <Tree p={[-2.3, 0, -1.3]} s={1.05} />
        <Motor p={[-1.7, 0, 0.25]} s={0.9} />
        <Helmet p={[-0.6, 1.11, -0.18]} side />
        <Parcel p={[-1.05, 0.32, 0.5]} s={0.9} />
        <FgBoxes />
      </group>;
    case 'sekolah':
      return <group>
        <Sky f={f} />
        <Tex id="wall-sekolah" p={[0, 2.05, -2.15]} s={[8.4, 4.1]} draw={wallPaint('#fdf3d8', '#f2c230', '#c8432a')} />
        <Floor id="floor-lapangan" draw={dirtPath('#c8b088', '#9a7a52')} />
        <Sign text="SEKOLAH DASAR" p={[-0.2, 2.38, -2.0]} w={1.5} h={0.48} bg="#c8432a" />
        {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? CREAM : '#c8432a'} p={[-1.9 + i * 0.475, 2.62, -1.62]} s={[0.475, 0.05, 0.9]} r={[0.42, 0, 0]} />)}
        <WindowUnit p={[-2.3, 1.75, -2.06]} w={0.95} h={1.25} curtain={CYAN} />
        <WindowUnit p={[2.35, 1.75, -2.06]} w={0.95} h={1.25} curtain={LIME_D} />
        {/* flag pole */}
        <group position={[-1.55, 0, -0.95]}>
          <C c="#8a8f9a" p={[0, 1.7, 0]} s={[0.035, 3.4, 0.035]} />
          <B c="#c8432a" p={[0.34, 3.18 + Math.sin(f * 0.09) * 0.03, 0]} s={[0.68, 0.24, 0.03]} r={[0, Math.sin(f * 0.07) * 0.18, 0]} />
          <B c="#ffffff" p={[0.34, 2.94 + Math.sin(f * 0.09 + 0.5) * 0.03, 0]} s={[0.68, 0.24, 0.03]} r={[0, Math.sin(f * 0.07 + 0.4) * 0.18, 0]} />
        </group>
        {/* swinging school bell */}
        <group position={[1.15, 0, -1.05]}>
          {[[-0.42], [0.42]].map(([x], i) => <C key={i} c="#7a4a22" p={[x, 1.05, 0]} s={[0.06, 2.1, 0.06]} />)}
          <B c="#7a4a22" p={[0, 2.14, 0]} s={[1.15, 0.1, 0.12]} />
          <Cone c="#8a5a2e" p={[0, 2.42, 0]} s={[0.85, 0.45, 0.6]} r={[0, Math.PI / 4, 0]} />
          <group position={[0, 2.08, 0]} rotation={[0, 0, Math.sin(f * 0.16) * 0.28]}>
            <C c="#5a4028" p={[0, -0.14, 0]} s={[0.025, 0.28, 0.025]} />
            <Cone c="#f2c230" p={[0, -0.42, 0]} s={[0.3, 0.42, 0.3]} />
            <Glow c="#c8981e" p={[0, -0.66, 0.03]} s={0.07} />
          </group>
        </group>
        <Helmet p={[-0.45, 1.11, -0.13]} />
        <Parcel p={[-0.88, 0.32, 0.45]} s={0.9} />
        <Leaves f={f} n={6} />
        <FgBoxes />
      </group>;
    case 'rumahtua': {
      const cx = -1.2 + (1 - (1 - t) * (1 - t)) * 1.1;
      return <group>
        <Sky f={f} />
        <S c={LIME_D} p={[-2.9, 0.55, -2.7]} s={[1.7, 1.1, 0.7]} />
        <Tex id="wall-rumah" p={[1.15, 1.85, -2.25]} s={[5.6, 3.7]} draw={wallPaint('#f7ecd2', '#c8a86a', '#8a6a48')} />
        <Cone c="#a85a2a" p={[1.15, 3.95, -2.15]} s={[2.6, 1.0, 1.1]} r={[0, Math.PI / 4, 0]} />
        <Floor id="floor-rumput" draw={dirtPath('#7ec83a', '#4a8a2a')} />
        <WindowUnit p={[1.95, 1.95, -2.16]} w={0.95} h={1.25} curtain="#e85a7a" />
        <B c="#7a4a22" p={[0.55, 1.05, -2.14]} s={[0.85, 2.1, 0.1]} />
        <Glow c="#f2c230" p={[0.82, 1.05, -2.05]} s={0.05} />
        {/* wooden fence + gate sign */}
        {Array.from({length: 11}, (_, i) => i === 4 || i === 5 ? null :
          <B key={i} c={i % 2 ? '#a8845a' : '#97744a'} p={[-2.6 + i * 0.52, 0.5, -1.15]} s={[0.34, 1.0, 0.07]} r={[0, 0, (R(i) - 0.5) * 0.05]} />)}
        <B c="#7a4a22" p={[0, 0.72, -1.18]} s={[5.6, 0.09, 0.05]} />
        <Sign text="RUMAH POHON" p={[0.1, 1.66, -1.08]} w={1.18} h={0.44} bg={LIME_D} fg="#ffffff" r={[0, 0, -0.03]} />
        <Tree p={[2.55, 0, -1.5]} s={1.55} />
        <PotPlant p={[-1.9, 0, -0.75]} /><PotPlant p={[1.7, 0, -0.65]} flower="#f2c230" s={0.9} />
        <Helmet p={[cx, 1.11 + bob, -0.03]} side />
        <Parcel p={[cx + 0.36, 0.8 + bob, 0.2]} s={0.8} />
        <Leaves f={f} n={7} />
      </group>; }
    case 'terasketuk': case 'terasbuka': case 'fotoguru': {
      const open = name !== 'terasketuk';
      return <group>
        <Tex id="wall-teras" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f3e8ce', '#d8b878', '#97744a')} />
        <Floor id="floor-papan" draw={planks('#b8845a', '#a87448')} />
        {/* door (opens after the knock) */}
        <group position={[0.35, 0, -1.82]}>
          <B c="#5a4028" p={[0, 1.15, -0.04]} s={[1.05, 2.3, 0.1]} />
          <mesh position={[0, 1.15, 0.02]}><planeGeometry args={[0.9, 2.15]} /><meshBasicMaterial color="#ffe9b8" toneMapped={false} /></mesh>
          <group position={[-0.45, 0, 0.06]} rotation={[0, open ? -0.85 : -0.12, 0]}>
            <B c="#7a4a22" p={[0.45, 1.12, 0]} s={[0.9, 2.24, 0.07]} />
            <B c="#8a5a2e" p={[0.45, 1.62, 0.05]} s={[0.62, 0.8, 0.03]} />
            <Glow c="#f2c230" p={[0.78, 1.05, 0.08]} s={0.05} />
          </group>
        </group>
        <WindowUnit p={[-1.95, 2.1, -1.86]} w={0.95} h={1.3} curtain="#e85a7a" />
        <Sign text="SELAMAT DATANG" p={[1.12, 2.5, -1.8]} w={1.18} h={0.42} bg={CREAM} fg={CYAN_D} r={[0, 0, 0.04]} />
        {/* porch table + chairs */}
        <group position={[0.05, 0, -0.55]}>
          <B c="#8a5a2e" p={[0, 0.66, 0]} s={[1.15, 0.07, 0.7]} />
          {[[-0.5, -0.28], [0.5, -0.28], [-0.5, 0.28], [0.5, 0.28]].map(([x, z], i) => <B key={i} c="#5a3616" p={[x, 0.32, z]} s={[0.07, 0.64, 0.07]} />)}
          <C c={CYAN} p={[-0.38, 0.8, 0.08]} s={[0.1, 0.22, 0.1]} />
          <Steam p={[-0.38, 0.94, 0.1]} f={f} big={0.65} />
        </group>
        {name === 'terasbuka' && <Parcel p={[0.05, 0.92, -0.35]} s={1.0} open={t > 0.45} />}
        {name === 'fotoguru' && <><Parcel p={[0.05, 0.92, -0.35]} s={1.0} open />
          <Tex id="foto-kecil" p={[0.12, 1.0, 0.02]} s={[0.52, 0.64]} r={[-0.35, -0.15, 0.06]} draw={fotoTex} basic /></>}
        <PotPlant p={[-1.85, 0, -0.55]} s={1.2} /><PotPlant p={[1.95, 0, -0.5]} flower={CYAN} s={1.1} />
        <PotPlant p={[-1.35, 0, 0.55]} flower="#f2c230" s={0.95} /><PotPlant p={[1.5, 0, 0.6]} s={0.95} />
        <LampHang p={[0.9, 3.15, -0.8]} f={f} c={LIME_D} />
        {name !== 'fotoguru' && <Helmet p={[-0.55, 1.11, -0.13]} side={name === 'terasketuk'} />}
        {name === 'fotoguru' && <Helmet p={[0.72, 1.11, -0.43]} />}
        {name === 'terasketuk' && <Parcel p={[-0.72, 0.3, 0.5]} s={0.9} />}
        <Leaves f={f} n={5} />
      </group>; }
    case 'foto':
      return <group>
        <Tex id="wall-teras" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f3e8ce', '#d8b878', '#97744a')} />
        <Floor id="floor-papan" draw={planks('#b8845a', '#a87448')} />
        <B c="#8a5a2e" p={[0, 0.42, -0.75]} s={[3.0, 0.14, 0.85]} />
        <Tex id="foto-besar" p={[0, 1.14, -0.65]} s={[1.1, 1.36]} r={[0, 0, 0.03]} draw={fotoTex} basic />
        <Parcel p={[-1.3, 0.7, -0.5]} s={0.9} open />
        <Tex id="surat-kecil" p={[1.28, 0.85, -0.55]} s={[0.62, 0.78]} r={[0, -0.25, -0.08]} draw={suratTex} basic />
        <PotPlant p={[1.85, 0, -0.4]} s={1.1} /><PotPlant p={[-1.9, 0, -0.4]} flower={CYAN} s={1.1} />
        <LampHang p={[0, 3.0, -0.6]} f={f} c={LIME_D} />
        <FgBoxes />
      </group>;
    case 'dalamrumah':
      return <group>
        <Tex id="wall-dalamrumah" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#e8f0dc', LIME, '#7ab84a')} />
        <Floor id="floor-papan2" draw={planks('#c89868', '#b8845a')} />
        <WindowUnit p={[-2.25, 2.1, -1.86]} w={0.95} h={1.35} curtain="#e85a7a" tex />
        {/* bookshelf */}
        <group position={[2.05, 0, -1.7]}>
          {[0.35, 1.0, 1.65, 2.3].map((y, i) => <B key={i} c="#7a4a22" p={[0, y, 0]} s={[1.35, 0.07, 0.4]} />)}
          {[-0.65, 0.65].map((x, i) => <B key={i} c="#5a3616" p={[x, 1.32, 0]} s={[0.08, 2.65, 0.4]} />)}
          {Array.from({length: 15}, (_, i) => <B key={i} c={[CYAN_D, '#c8432a', LIME_D, '#f2c230', '#e85a7a'][i % 5]}
            p={[-0.5 + (i % 5) * 0.25, 0.66 + Math.floor(i / 5) * 0.65, 0.05]} s={[0.17, 0.52, 0.3]} r={[0, 0, i % 5 === 4 ? 0.18 : 0]} />)}
        </group>
        {/* framed photo on wall + big letter in her hands area */}
        <Tex id="foto-dinding" p={[0.15, 2.5, -1.84]} s={[0.85, 1.05]} r={[0, 0, -0.03]} draw={fotoTex} basic />
        <Tex id="surat-besar" p={[0.02, 1.0, 0.08]} s={[0.56, 0.7]} r={[-0.3, 0.1, 0.05]} draw={suratTex} basic />
        <group position={[-1.55, 0, -0.55]}>
          <B c="#8a5a2e" p={[0, 0.62, 0]} s={[1.05, 0.07, 0.7]} />
          {[[-0.45, -0.28], [0.45, -0.28], [-0.45, 0.28], [0.45, 0.28]].map(([x, z], i) => <B key={i} c="#5a3616" p={[x, 0.3, z]} s={[0.07, 0.6, 0.07]} />)}
          <C c={CYAN} p={[-0.25, 0.76, 0.05]} s={[0.1, 0.2, 0.1]} />
          <Steam p={[-0.25, 0.88, 0.08]} f={f} big={0.6} />
          <Parcel p={[0.28, 0.88, -0.05]} s={0.75} open />
        </group>
        <LampHang p={[0.85, 3.15, -0.7]} f={f} c={LIME_D} />
        <Helmet p={[0.6, 1.11, -0.28]} />
        <PotPlant p={[-2.2, 0, -0.5]} s={1.1} />
        <FgBoxes />
      </group>;
    case 'pulang': {
      const pu = Math.min(1, t / 0.55); const cx = -0.9 + (1 - (1 - pu) * (1 - pu)) * 1.05;
      return <group>
        <Sky f={f} sunset />
        <S c="#4a3468" p={[-2.7, 0.55, -2.7]} s={[1.9, 1.1, 0.7]} />
        <S c="#5a4078" p={[2.8, 0.5, -2.7]} s={[1.8, 1.0, 0.7]} />
        <Tex id="waduk-jauh" p={[0, 0.62, -2.45]} s={[7.5, 1.05]} draw={wadukTex} basic />
        <Floor id="floor-senja" draw={dirtPath('#8a6a58', '#5a4038')} />
        <B c="#4a4048" p={[0, 0.05, -0.35]} s={[6.4, 0.1, 1.6]} />
        <B c="#ffe9a0" p={[0, 0.11, -0.35]} s={[6.4, 0.025, 0.1]} />
        <group position={[1.22, 0, -1.15]} rotation={[0, 0, -0.04]}>
          <C c="#5a4028" p={[0, 0.75, 0]} s={[0.045, 1.5, 0.045]} />
          <Sign text="SAMPAI MINGGU|DEPAN" p={[0, 1.72, 0.03]} w={1.25} h={0.62} bg={LIME} fg="#24382e" />
        </group>
        <Tree p={[-2.35, 0, -1.25]} s={1.1} c="#2f6a3a" />
        <Motor p={[-1.02, 0, -0.7]} s={0.88} />
        <Helmet p={[cx, 1.11 + (t < 0.55 ? bob : 0), -0.18]} side={t < 0.55} />
        <Leaves f={f} n={6} />
        <FgBoxes />
      </group>; }
    default:
      return <group><Sky f={f} /><Floor id="floor-rumput" draw={dirtPath('#7ec83a', '#4a8a2a')} /></group>;
  }
};
export const SetAfter: React.FC<P> = () => null;
