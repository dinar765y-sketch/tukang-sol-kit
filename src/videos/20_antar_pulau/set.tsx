// Set: turquoise + dawn-sand sea-island world, redressed per shot into 13 visual
// backgrounds (dawn pier, fish market, open sea, storm, reef islet, island village,
// recipient house, kitchen interior, island school, well/garden, sunset pier, starry
// night sea, night home pier) + 1 insert (old map crossed out). Living sea: moving foam,
// rowing oar, circling gulls, rain, drying-fish lines swaying, boat lamp glow.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '20_antar_pulau/vo_track.mp3', bed: null};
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
const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = '#0b6e7a', fg = '#fff6da', r}) => {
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
const skyPaint = (top: string, mid: string, low: string, stars = false, clouds = true) => (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(0.55, mid); gr.addColorStop(1, low);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  if (stars) for (let i = 0; i < 220; i++) { g.fillStyle = `rgba(255,250,220,${0.35 + R(i) * 0.65})`; g.beginPath(); g.arc(R(i + 3) * w, R(i + 21) * h * 0.9, 1 + R(i + 7) * 2.6, 0, 7); g.fill(); }
  if (clouds) { g.fillStyle = 'rgba(255,255,255,.9)';
    for (let i = 0; i < 6; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.4, s = 34 + R(i + 7) * 60;
      for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.32, 0, 0, 7); g.fill(); } } }
};
const seaPaint = (deep: string, lite: string, foam: string) => (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, lite); gr.addColorStop(1, deep);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.strokeStyle = foam; g.lineWidth = 5; g.globalAlpha = 0.75;
  for (let i = 0; i < 46; i++) { const y = R(i + 5) * h, x = R(i + 31) * w, len = 40 + R(i + 9) * 130;
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + len / 2, y - 9, x + len, y); g.stroke(); }
  g.globalAlpha = 1;
};
const sandPaint = (base: string, dot: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${dot},${0.12 + R(i) * 0.3})`; g.beginPath(); g.arc(R(i + 3) * w, R(i + 21) * h, 1.5 + R(i + 7) * 4, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(160,120,60,.35)'; g.lineWidth = 4;
  for (let i = 0; i < 14; i++) { const y = R(i + 40) * h; g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(w / 2, y + 22, w, y); g.stroke(); }
};
const plankPaint = (base: string, dark: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 92) { g.fillStyle = dark; g.fillRect(x, 0, 7, h);
    g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(x + 40, 0, 26, h); }
  for (let i = 0; i < 60; i++) { g.strokeStyle = `rgba(90,58,28,${0.15 + R(i) * 0.25})`; g.lineWidth = 2.5;
    const x = R(i + 3) * w; g.beginPath(); g.moveTo(x, R(i + 8) * h); g.lineTo(x + 8, R(i + 8) * h + 60 + R(i) * 90); g.stroke(); }
};
const wovenPaint = (g: G, w: number, h: number) => {
  g.fillStyle = '#e8c898'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 46) for (let x = 0; x < w; x += 92) {
    g.fillStyle = ((x + y) / 46) % 2 ? '#d8ae72' : '#f0d4a4'; g.fillRect(x + ((y / 46) % 2) * 46 - 46, y, 88, 42); }
  g.fillStyle = '#0b6e7a'; g.fillRect(0, h * 0.78, w, h * 0.22);
};
const petaKosong = (g: G, w: number, h: number) => {
  g.fillStyle = '#bfe8e2'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(11,110,122,.35)'; g.lineWidth = 3;
  for (let x = 0; x < w; x += 86) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let y = 0; y < h; y += 86) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.fillStyle = '#f2d8a0'; g.beginPath(); g.ellipse(w * 0.2, h * 0.78, w * 0.3, h * 0.3, 0.4, 0, 7); g.fill();
  g.strokeStyle = '#c8a86a'; g.lineWidth = 8; g.stroke();
  g.fillStyle = '#0b4a54'; g.textAlign = 'center'; g.font = `bold ${h * 0.1}px Georgia,serif`;
  g.fillText('PETA LAUT', w / 2, h * 0.14);
  g.strokeStyle = '#c8432a'; g.lineWidth = 10; g.setLineDash([22, 16]);
  g.beginPath(); g.moveTo(w * 0.24, h * 0.72); g.quadraticCurveTo(w * 0.55, h * 0.4, w * 0.78, h * 0.34); g.stroke(); g.setLineDash([]);
  g.fillStyle = '#c8432a'; g.font = `bold ${h * 0.16}px Georgia,serif`; g.fillText('?', w * 0.8, h * 0.3);
  g.fillStyle = 'rgba(11,74,84,.75)'; g.font = `italic ${h * 0.062}px Georgia,serif`;
  g.fillText('(kosong di sini)', w * 0.72, h * 0.52);
};
const petaLama = (g: G, w: number, h: number) => {
  g.fillStyle = '#f4e6c2'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#8a6a3a'; g.lineWidth = 16; g.strokeRect(12, 12, w - 24, h - 24);
  g.fillStyle = '#bfe0da'; g.fillRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
  g.fillStyle = '#f2d8a0'; g.beginPath(); g.ellipse(w * 0.5, h * 0.52, w * 0.3, h * 0.3, -0.3, 0, 7); g.fill();
  g.strokeStyle = '#c8a86a'; g.lineWidth = 8; g.stroke();
  g.fillStyle = '#0b4a54'; g.textAlign = 'center'; g.font = `bold ${h * 0.085}px Georgia,serif`;
  g.fillText('KAMPUNG PULAU', w / 2, h * 0.2);
  for (let i = 0; i < 9; i++) { const x = w * (0.32 + (i % 3) * 0.17), y = h * (0.38 + Math.floor(i / 3) * 0.15);
    g.fillStyle = '#8a5a2e'; g.fillRect(x - 26, y, 52, 36);
    g.fillStyle = '#c8432a'; g.beginPath(); g.moveTo(x - 34, y); g.lineTo(x, y - 30); g.lineTo(x + 34, y); g.fill(); }
  g.strokeStyle = '#c81e1e'; g.lineWidth = 20; g.lineCap = 'round';
  g.beginPath(); g.moveTo(w * 0.14, h * 0.16); g.lineTo(w * 0.86, h * 0.86); g.stroke();
  g.beginPath(); g.moveTo(w * 0.86, h * 0.16); g.lineTo(w * 0.14, h * 0.86); g.stroke();
  g.save(); g.translate(w * 0.5, h * 0.9); g.rotate(-0.07);
  g.strokeStyle = '#c81e1e'; g.lineWidth = 8; g.strokeRect(-w * 0.26, -h * 0.055, w * 0.52, h * 0.11);
  g.fillStyle = '#c81e1e'; g.font = `bold ${h * 0.08}px Georgia,serif`; g.fillText('DIHAPUS DARI PETA', 0, h * 0.03); g.restore();
};
// ---------- shared props ----------
const Fish: React.FC<{p: V; r?: V; s?: number; c?: string}> = ({p, r = [0, 0, 0], s = 1, c = '#9fd8dc'}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <S c={c} p={[0, 0, 0]} s={[0.2, 0.085, 0.05]} />
  <Cone c="#17a2b8" p={[-0.24, 0, 0]} s={[0.09, 0.17, 0.03]} r={[0, 0, Math.PI / 2]} />
  <Glow c="#12303a" p={[0.13, 0.03, 0.045]} s={0.022} />
  <S c="#e8f6f4" p={[0.02, -0.04, 0.02]} s={[0.14, 0.045, 0.04]} />
</group>);
const Net: React.FC<{p: V; r?: V; s?: [number, number]}> = ({p, r, s = [0.9, 0.7]}) => {
  const map = useMemo(() => { const c = document.createElement('canvas'); c.width = 256; c.height = 256; const g = c.getContext('2d')!;
    g.clearRect(0, 0, 256, 256); g.strokeStyle = 'rgba(240,230,200,.95)'; g.lineWidth = 4;
    for (let i = -256; i < 512; i += 36) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 256, 256); g.stroke();
      g.beginPath(); g.moveTo(i + 256, 0); g.lineTo(i, 256); g.stroke(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }, []);
  return <mesh position={p} rotation={r}><planeGeometry args={s} />
    <meshBasicMaterial map={map} transparent side={THREE.DoubleSide} depthWrite={false} /></mesh>;
};
const Basket: React.FC<{p: V; full?: boolean; s?: number}> = ({p, full = true, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <C c="#b98d4f" p={[0, 0.24, 0]} s={[0.34, 0.48, 0.34]} />
  <Tor c="#8a6a34" p={[0, 0.48, 0]} s={0.34} r={[Math.PI / 2, 0, 0]} />
  <Tor c="#a87f42" p={[0, 0.24, 0]} s={0.345} r={[Math.PI / 2, 0, 0]} />
  <Tor c="#8a6a34" p={[0, 0.5, 0]} s={0.3} r={[0, 0, 0]} />
  {full && <><Fish p={[-0.1, 0.52, 0.05]} r={[0, 0.3, 0.25]} /><Fish p={[0.12, 0.55, -0.04]} r={[0, -0.4, -0.2]} c="#7fc8d8" />
    <Fish p={[0, 0.6, 0.1]} r={[0, 0.9, 0.1]} s={0.9} /><Net p={[0.3, 0.42, 0.16]} r={[0.2, -0.5, 0.3]} s={[0.55, 0.5]} /></>}
</group>);
const Boat: React.FC<{p: V; f: number; rowing?: boolean; lamp?: boolean; empty?: boolean; ry?: number}> = ({p, f, rowing = false, lamp = false, empty = false, ry = 0}) => (<group position={p} rotation={[0, ry, Math.sin(f * 0.05) * 0.018]}>
  <B c="#ff8a66" p={[0, 0.22, 0]} s={[2.3, 0.34, 0.78]} />
  <Cone c="#ff8a66" p={[1.42, 0.22, 0]} s={[0.4, 0.85, 0.4]} r={[0, 0, -Math.PI / 2]} />
  <Cone c="#f0704f" p={[-1.38, 0.22, 0]} s={[0.38, 0.7, 0.38]} r={[0, 0, Math.PI / 2]} />
  <B c="#0b6e7a" p={[0, 0.42, 0.4]} s={[2.35, 0.09, 0.06]} />
  <B c="#0b6e7a" p={[0, 0.42, -0.4]} s={[2.35, 0.09, 0.06]} />
  <B c="#8a5a2e" p={[-0.55, 0.4, 0]} s={[0.34, 0.07, 0.7]} />
  <B c="#8a5a2e" p={[0.62, 0.4, 0]} s={[0.34, 0.07, 0.7]} />
  <Basket p={[0.95, 0.32, 0]} full={!empty} s={0.85} />
  <Net p={[-1.05, 0.5, 0.34]} r={[0.15, 0.2, 0.12]} s={[0.8, 0.55]} />
  {/* oar, circling when rowing */}
  <group position={[0.18, 0.66, 0.42]} rotation={[rowing ? Math.sin(f * 0.16) * 0.5 : 0.25, 0, rowing ? Math.cos(f * 0.16) * 0.45 - 0.5 : -0.55]}>
    <C c="#7a4a22" p={[0, -0.42, 0]} s={[0.032, 1.05, 0.032]} />
    <B c="#a8703a" p={[0, -1.0, 0]} s={[0.16, 0.34, 0.03]} />
  </group>
  {/* bell post */}
  <C c="#5a4028" p={[1.18, 0.85, -0.25]} s={[0.035, 0.75, 0.035]} />
  <Cone c="#f2c230" p={[1.18, 1.18, -0.25]} s={[0.11, 0.16, 0.11]} r={[Math.PI, 0, 0]} />
  <Glow c="#ffe9a0" p={[1.18, 1.08, -0.18]} s={0.035} />
  {lamp && <><C c="#3a2c1c" p={[-1.15, 0.85, 0.2]} s={[0.03, 0.7, 0.03]} />
    <Glow c="#ffd98a" p={[-1.15, 1.24, 0.2]} s={0.13 + 0.02 * Math.sin(f * 0.18)} />
    <Glow c="#fff3c8" p={[-1.15, 1.24, 0.24]} s={0.07} /></>}
</group>);
const Foam: React.FC<{f: number; n?: number; y?: number; c?: string}> = ({f, n = 9, y = 0.03, c = '#eafffb'}) => (<group>
  {Array.from({length: n}, (_, i) => { const x = -3.4 + ((i * 0.83 + f * 0.012) % 6.8), z = -1.5 + (i % 4) * 0.85;
    return <S key={i} c={c} p={[x, y, z]} s={[0.42 + (i % 3) * 0.14, 0.035, 0.09]} />; })}
</group>);
const Gull: React.FC<{p: V; f: number; ph?: number}> = ({p, f, ph = 0}) => (<group position={[p[0] + Math.sin(f * 0.035 + ph) * 0.55, p[1] + Math.sin(f * 0.09 + ph) * 0.12, p[2]]}>
  <S c="#ffffff" p={[0, 0, 0]} s={[0.17, 0.09, 0.08]} />
  <Glow c="#f2a81e" p={[0.19, 0.02, 0]} s={0.035} />
  {[-1, 1].map((s) => <B key={s} c="#eef6f6" p={[s * 0.24, 0.06 + Math.sin(f * 0.3 + ph) * 0.07, 0]} s={[0.42, 0.035, 0.14]} r={[0, 0, s * (0.35 + Math.sin(f * 0.3 + ph) * 0.3)]} />)}
</group>);
const Palm: React.FC<{p: V; f: number; s?: number}> = ({p, f, s = 1}) => (<group position={p} scale={[s, s, s]} rotation={[0, 0, Math.sin(f * 0.04) * 0.02]}>
  <C c="#8a6a48" p={[0.12, 0.95, 0]} s={[0.09, 1.95, 0.09]} r={[0, 0, -0.13]} />
  {[0, 1, 2, 3, 4, 5].map((i) => <S key={i} c={i % 2 ? '#1f9a6a' : '#17b978'}
    p={[0.38 + Math.cos(i * 1.05) * 0.55, 2.02 - Math.abs(Math.sin(i * 1.05)) * 0.16, Math.sin(i * 1.05) * 0.3]}
    s={[0.62, 0.09, 0.16]} r={[0, -i * 1.05, Math.cos(i * 1.05) * 0.5]} />)}
  <Glow c="#7a5a2e" p={[0.3, 1.86, 0.1]} s={0.09} /><Glow c="#7a5a2e" p={[0.44, 1.82, -0.06]} s={0.08} />
</group>);
const House: React.FC<{p: V; wall?: string; roof?: string; s?: number; dark?: boolean}> = ({p, wall = '#f7e3b8', roof = '#0b8a94', s = 1, dark = false}) => (<group position={p} scale={[s, s, s]}>
  {[[-0.55, -0.3], [0.55, -0.3], [-0.55, 0.3], [0.55, 0.3]].map(([x, z], i) => <C key={i} c="#6e4a28" p={[x, 0.35, z]} s={[0.06, 0.7, 0.06]} />)}
  <B c={wall} p={[0, 1.25, 0]} s={[1.5, 1.15, 0.9]} />
  <Cone c={roof} p={[0, 2.12, 0]} s={[1.12, 0.62, 0.78]} r={[0, Math.PI / 4, 0]} />
  <B c="#5a4028" p={[-0.32, 1.12, 0.47]} s={[0.42, 0.85, 0.05]} />
  <mesh position={[0.38, 1.42, 0.47]}><planeGeometry args={[0.42, 0.42]} /><meshBasicMaterial color={dark ? '#33414e' : '#ffd98a'} toneMapped={false} /></mesh>
  <B c="#5a4028" p={[0.38, 1.42, 0.49]} s={[0.05, 0.42, 0.03]} />
  <B c="#8a5a2e" p={[-0.32, 0.55, 0.62]} s={[0.5, 0.08, 0.4]} />
</group>);
const Jemuran: React.FC<{p: V; f: number}> = ({p, f}) => (<group position={p}>
  {[-1.05, 1.05].map((x, i) => <C key={i} c="#6e4a28" p={[x, 0.75, 0]} s={[0.04, 1.5, 0.04]} />)}
  <B c="#5a4028" p={[0, 1.48, 0]} s={[2.2, 0.025, 0.025]} />
  {Array.from({length: 6}, (_, i) => <group key={i} position={[-0.88 + i * 0.36, 1.42, 0.02]} rotation={[0, 0, Math.sin(f * 0.07 + i * 1.4) * 0.14]}>
    <Fish p={[0, -0.2, 0]} r={[0, 0, -Math.PI / 2]} s={0.85} c={i % 2 ? '#c8a86a' : '#9fd8dc'} /></group>)}
</group>);
const Crate: React.FC<{p: V; fish?: boolean; r?: number}> = ({p, fish = true, r = 0}) => (<group position={p} rotation={[0, r, 0]}>
  <B c="#8a6a48" p={[0, 0.24, 0]} s={[0.72, 0.48, 0.55]} />
  <B c="#6e5236" p={[0, 0.5, 0]} s={[0.78, 0.07, 0.6]} />
  {fish && <><Fish p={[-0.14, 0.58, 0.05]} r={[0, 0.2, 0.15]} /><Fish p={[0.16, 0.6, -0.06]} r={[0, -0.5, -0.1]} c="#7fc8d8" /></>}
</group>);
const Rain: React.FC<{f: number}> = ({f}) => (<group>
  {Array.from({length: 42}, (_, i) => { const x = -3 + R(i) * 6, y = 3.4 - ((f * 0.09 + R(i + 9) * 3.4) % 3.4), z = -1.4 + R(i + 20) * 2.2;
    return <B key={i} c="#cfeef2" p={[x, y, z]} s={[0.018, 0.3, 0.018]} r={[0, 0, 0.35]} />; })}
</group>);
const Wave: React.FC<{p: V; f: number; s?: number}> = ({p, f, s = 1}) => (<group position={[p[0], p[1] + Math.sin(f * 0.07) * 0.08, p[2]]} scale={[s, s, s]}>
  <S c="#0e7d8c" p={[0, 0, 0]} s={[1.15, 0.85, 0.55]} />
  <S c="#17a2b8" p={[0.35, 0.42, 0.12]} s={[0.8, 0.55, 0.45]} />
  {[-0.7, -0.25, 0.25, 0.7].map((x, i) => <Glow key={i} c="#ffffff" p={[x, 0.78 + Math.sin(f * 0.14 + i * 2) * 0.07, 0.3]} s={0.17 - i * 0.015} />)}
  <S c="#eafffb" p={[0.55, 0.62, 0.32]} s={[0.5, 0.2, 0.2]} r={[0, 0, -0.5]} />
</group>);
const Steam: React.FC<{p: V; f: number}> = ({p, f}) => (<group position={p}>
  {Array.from({length: 5}, (_, i) => { const u = ((f * 0.016 + i / 5) % 1);
    return <Glow key={i} c="#ffffff" p={[Math.sin(f * 0.07 + i * 2.1) * 0.06, 0.08 + u * 0.42, 0.03]} s={0.02 + u * 0.04} />; })}
</group>);
// ---------- backdrops ----------
type SkyKind = 'fajar' | 'siang' | 'badai' | 'senja' | 'malam';
const SKIES: Record<SkyKind, [string, string, string, boolean, boolean]> = {
  fajar: ['#17a2b8', '#7fd8cf', '#ffd9a0', false, true],
  siang: ['#0e9ac8', '#5fd4e0', '#d8f6ec', false, true],
  badai: ['#22384a', '#33566a', '#5a7d8c', false, false],
  senja: ['#7a4a8c', '#ff8a6a', '#ffd98a', false, true],
  malam: ['#0c1438', '#1a2a5e', '#0b4a5e', true, false],
};
const Backdrop: React.FC<{sky: SkyKind; floor: 'sea' | 'sand' | 'plank' | 'market' | 'stormsea' | 'nightsea'; f: number; sun?: V; moon?: boolean; children?: React.ReactNode}> = ({sky, floor, f, sun, moon, children}) => (<group>
  <Tex id={`sky-${sky}`} p={[0, 2.9, -3.45]} s={[11, 7]} draw={skyPaint(...SKIES[sky])} basic />
  {sun && <><Glow c="#ffd98a" p={sun} s={0.46} /><Glow c="#fff3c8" p={[sun[0], sun[1], sun[2] + 0.05]} s={0.32} /></>}
  {moon && <><Glow c="#fdf6d8" p={[2.5, 3.9, -3.3]} s={0.3} /><Glow c="#1a2a5e" p={[2.62, 4.0, -3.24]} s={0.24} /></>}
  {floor === 'sea' && <Tex id="sea-day" p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={seaPaint('#0b7d94', '#17c3b2', 'rgba(234,255,251,.9)')} />}
  {floor === 'stormsea' && <Tex id="sea-storm" p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={seaPaint('#17384a', '#2a5a6e', 'rgba(255,255,255,.95)')} />}
  {floor === 'nightsea' && <Tex id="sea-night" p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={seaPaint('#0a2a4a', '#0e5a6e', 'rgba(160,240,230,.8)')} />}
  {floor === 'sand' && <Tex id="sand" p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={sandPaint('#f2d8a0', '190,150,90')} />}
  {floor === 'plank' && <><Tex id="sea-day" p={[0, -0.12, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={seaPaint('#0b7d94', '#17c3b2', 'rgba(234,255,251,.9)')} />
    <Tex id="plank" p={[0, 0.01, 0.7]} s={[9, 5.2]} r={[-Math.PI / 2, 0, 0]} draw={plankPaint('#c9a876', '#8a6a42')} /></>}
  {floor === 'market' && <Tex id="market-floor" p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={sandPaint('#e8d0a0', '150,130,90')} />}
  {(floor === 'sea' || floor === 'stormsea' || floor === 'nightsea') && <Foam f={f} n={floor === 'stormsea' ? 13 : 9} />}
  {children}
</group>);
const PierPosts: React.FC<{lamp?: boolean; f?: number}> = ({lamp = false, f = 0}) => (<group>
  {[-2.2, -1.1, 1.15, 2.25].map((x, i) => <group key={i} position={[x, 0, -1.35]}>
    <C c="#6e4a28" p={[0, 0.65, 0]} s={[0.09, 1.3, 0.09]} />
    <Tor c="#e8dcc0" p={[0, 0.95, 0.1]} s={0.17} />
  </group>)}
  {lamp && [-1.9, 1.95].map((x, i) => <group key={i} position={[x, 0, -0.9]}>
    <C c="#2c3a44" p={[0, 1.15, 0]} s={[0.045, 2.3, 0.045]} />
    <Glow c="#ffd98a" p={[0, 2.38, 0.05]} s={0.17 + 0.015 * Math.sin(f * 0.15 + i * 2)} />
    <Cone c="#0b6e7a" p={[0, 2.58, 0]} s={[0.26, 0.2, 0.26]} />
  </group>)}
</group>);
const Fg: React.FC<{kind: 'crate' | 'rock' | 'plant'}> = ({kind}) => (<group>
  {kind === 'crate' && <><Crate p={[-1.5, 0, 0.85]} r={0.25} /><Basket p={[1.55, 0, 0.9]} s={0.95} /></>}
  {kind === 'rock' && <><S c="#8a94a0" p={[-1.55, 0.12, 0.9]} s={[0.55, 0.34, 0.42]} /><S c="#6e7a88" p={[1.58, 0.08, 0.95]} s={[0.46, 0.28, 0.38]} />
    <Glow c="#ffffff" p={[-1.35, 0.3, 1.45]} s={0.09} /><Glow c="#ffffff" p={[1.4, 0.24, 1.48]} s={0.08} /></>}
  {kind === 'plant' && <><group position={[-1.5, 0, 0.85]}><C c="#b85a32" p={[0, 0.24, 0]} s={[0.3, 0.48, 0.3]} />
      <S c="#1f9a6a" p={[0, 0.66, 0]} s={[0.38, 0.32, 0.38]} /><Glow c="#ff7a59" p={[0.2, 0.8, 0.18]} s={0.05} /></group>
    <Crate p={[1.55, 0, 0.9]} fish={false} r={-0.2} /></>}
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t} = shotAt(f);
  switch (name) {
    case 'muat':
      return <Backdrop sky="fajar" floor="plank" f={f} sun={[2.6, 2.5, -3.3]}>
        <PierPosts />
        <Boat p={[0.75, -0.08, -1.15]} f={f} />
        <Basket p={[0.3, 0.22, 0.15]} s={1.0} />
        <Net p={[-1.3, 0.5, 0.55]} r={[0.1, 0.35, 0.08]} s={[0.9, 0.8]} />
        <Crate p={[-1.7, 0, -0.5]} r={0.2} />
        <Sign text="JUMAT" p={[-1.55, 2.15, -1.5]} w={0.85} h={0.4} bg="#fff6da" fg="#0b6e7a" r={[0, 0, -0.04]} />
        <Gull p={[-1.4, 3.1, -2.4]} f={f} /><Gull p={[1.5, 3.45, -2.6]} f={f} ph={2} />
        <Fg kind="crate" />
      </Backdrop>;
    case 'peta':
      return <Backdrop sky="fajar" floor="plank" f={f} sun={[2.6, 2.5, -3.3]}>
        <PierPosts />
        <group position={[0.55, 0, -0.85]}>
          <C c="#6e4a28" p={[-0.55, 0.8, 0]} s={[0.06, 1.6, 0.06]} /><C c="#6e4a28" p={[0.55, 0.8, 0]} s={[0.06, 1.6, 0.06]} />
          <B c="#8a5a2e" p={[0, 1.32, -0.05]} s={[1.42, 1.24, 0.07]} />
          <Tex id="peta-kosong" p={[0, 1.32, 0.0]} s={[1.3, 1.12]} draw={petaKosong} basic />
        </group>
        <Boat p={[-1.55, -0.08, -1.5]} f={f} ry={0.25} />
        <Basket p={[-0.95, 0, 0.35]} />
        <Gull p={[0.4, 3.3, -2.5]} f={f} ph={1} />
        <Fg kind="crate" />
      </Backdrop>;
    case 'tanya':
      return <Backdrop sky="siang" floor="market" f={f}>
        {/* market stalls */}
        {[-1.85, 1.9].map((x, i) => <group key={i} position={[x, 0, -1.35]}>
          <B c="#8a5a2e" p={[0, 0.5, 0]} s={[1.7, 1.0, 0.75]} />
          {Array.from({length: 5}, (_, k) => <B key={k} c={k % 2 ? '#fff6da' : '#17a2b8'} p={[-0.72 + k * 0.36, 1.72, 0.12]} s={[0.36, 0.05, 1.05]} r={[0.38, 0, 0]} />)}
          <Crate p={[-0.4, 1.0, 0.15]} /><Crate p={[0.45, 1.0, 0.1]} r={0.3} />
        </group>)}
        <Sign text="KENAPA?" p={[0, 2.5, -1.55]} w={1.15} h={0.46} bg="#fff6da" fg="#c8432a" r={[0, 0, -0.04]} />
        <Basket p={[0.05, 0, 0.45]} />
        <Fg kind="crate" />
      </Backdrop>;
    case 'pilih':
      return <Backdrop sky="siang" floor="market" f={f}>
        <group position={[1.75, 0, -1.35]}>
          <B c="#8a5a2e" p={[0, 0.5, 0]} s={[1.7, 1.0, 0.75]} />
          {Array.from({length: 5}, (_, k) => <B key={k} c={k % 2 ? '#fff6da' : '#ff7a59'} p={[-0.72 + k * 0.36, 1.72, 0.12]} s={[0.36, 0.05, 1.05]} r={[0.38, 0, 0]} />)}
          <Crate p={[0, 1.0, 0.15]} />
        </group>
        <Sign text="PASAR IKAN" p={[0.75, 2.55, -1.65]} w={1.25} h={0.44} r={[0, 0, 0.03]} />
        {/* big scale with fish */}
        <group position={[0.28, 0, -0.55]}>
          <C c="#3a4a54" p={[0, 0.85, 0]} s={[0.05, 1.7, 0.05]} />
          <B c="#3a4a54" p={[0, 1.72, 0]} s={[1.25, 0.06, 0.06]} r={[0, 0, Math.sin(f * 0.08) * 0.06]} />
          {[-0.55, 0.55].map((x, i) => <group key={i} position={[x, 1.28, 0]}>
            <C c="#8a94a0" p={[0, 0.2, 0]} s={[0.015, 0.42, 0.015]} />
            <C c="#c8d4da" p={[0, -0.02, 0]} s={[0.34, 0.06, 0.34]} />
          </group>)}
          <Fish p={[-0.55, 1.36, 0.05]} s={1.25} />
          <Glow c="#f2c230" p={[0.55, 1.34, 0.05]} s={0.11} /><Glow c="#f2c230" p={[0.42, 1.3, 0.1]} s={0.08} />
        </group>
        <Basket p={[-0.85, 0, 0.3]} />
        <Fg kind="crate" />
      </Backdrop>;
    case 'tolak':
      return <Backdrop sky="fajar" floor="plank" f={f} sun={[-2.7, 2.6, -3.3]}>
        <PierPosts />
        {/* big ship behind, small boat in front */}
        <group position={[0.95, 0, -2.05]} scale={[1.3, 1.3, 1.3]}>
          <B c="#33566a" p={[0, 0.55, 0]} s={[2.6, 0.85, 0.7]} />
          <B c="#e8f2f2" p={[-0.5, 1.35, 0]} s={[1.15, 0.8, 0.6]} />
          <C c="#c8432a" p={[0.55, 1.75, 0]} s={[0.17, 1.05, 0.17]} />
          {[-0.95, -0.55, -0.15, 0.25].map((x, i) => <Glow key={i} c="#ffd98a" p={[x, 0.72, 0.37]} s={0.09} />)}
        </group>
        <Boat p={[-0.55, -0.1, -0.95]} f={f} />
        <Gull p={[0.8, 3.4, -2.5]} f={f} />
        <Fg kind="crate" />
      </Backdrop>;
    case 'dialog':
      return <Backdrop sky="siang" floor="sea" f={f} sun={[2.7, 3.6, -3.3]}>
        <Boat p={[0, -0.05, -0.85]} f={f} rowing />
        <Gull p={[-1.5, 2.9, -2.2]} f={f} /><Gull p={[1.6, 3.3, -2.5]} f={f} ph={2.4} />
        <S c="#0e8a9e" p={[-2.6, 0.1, -2.3]} s={[1.15, 0.32, 0.5]} />
        <S c="#0e8a9e" p={[2.75, 0.08, -2.5]} s={[0.95, 0.26, 0.45]} />
      </Backdrop>;
    case 'camar':
      return <Backdrop sky="siang" floor="sea" f={f} sun={[-2.7, 3.5, -3.3]}>
        <Boat p={[-0.3, -0.05, -0.9]} f={f} />
        <Gull p={[0.75, 2.0, -1.3]} f={f} />
        <Gull p={[1.7, 3.0, -2.2]} f={f} ph={1.6} /><Gull p={[-1.8, 3.25, -2.5]} f={f} ph={3.1} />
        <S c="#0e8a9e" p={[2.7, 0.1, -2.4]} s={[1.0, 0.3, 0.48]} />
      </Backdrop>;
    case 'badai':
      return <Backdrop sky="badai" floor="stormsea" f={f}>
        <Wave p={[-1.25, 0.65, -1.7]} f={f} s={1.5} />
        <Wave p={[1.45, 0.5, -1.9]} f={f + 9} s={1.25} />
        <Boat p={[0, -0.02, -0.9]} f={f} />
        <Basket p={[0.3, 0.28, 0.2]} s={0.95} />
        <Rain f={f} />
        <Fg kind="rock" />
      </Backdrop>;
    case 'timba':
      return <Backdrop sky="badai" floor="stormsea" f={f}>
        <Wave p={[1.95, 0.5, -1.95]} f={f + 5} s={1.25} />
        <Boat p={[-0.3, -0.02, -0.9]} f={f} rowing={t > 0.62} />
        {/* bucket being bailed */}
        <group position={[0.28, 0.5 + Math.abs(Math.sin(f * 0.16)) * 0.3, 0.15]} rotation={[0, 0, Math.sin(f * 0.16) * 0.5]}>
          <C c="#f2c230" p={[0, 0, 0]} s={[0.19, 0.3, 0.19]} />
          <C c="#17a2b8" p={[0, 0.16, 0]} s={[0.17, 0.04, 0.17]} />
        </group>
        {Array.from({length: 6}, (_, i) => <Glow key={i} c="#cfeef2" p={[0.62 + i * 0.11, 0.95 - i * 0.1 + Math.sin(f * 0.2 + i) * 0.04, 0.25]} s={0.045} />)}
        <Rain f={f} />
        {/* ECU wave foreground left */}
        <Wave p={[-1.7, -0.35, 0.95]} f={f + 3} s={0.8} />
      </Backdrop>;
    case 'karang':
      return <Backdrop sky="siang" floor="sea" f={f} sun={[2.7, 3.6, -3.3]}>
        {/* reef islet right */}
        <group position={[1.25, 0, -1.25]}>
          <S c="#8a94a0" p={[0, 0.28, 0]} s={[0.95, 0.55, 0.7]} />
          <S c="#6e7a88" p={[-0.6, 0.16, 0.25]} s={[0.55, 0.36, 0.45]} />
          <S c="#a8b2ba" p={[0.55, 0.42, -0.1]} s={[0.6, 0.5, 0.5]} />
          <C c="#6e4a28" p={[0.1, 1.25, 0]} s={[0.045, 1.15, 0.045]} />
          <B c="#ff7a59" p={[0.36, 1.68, 0]} s={[0.52, 0.3, 0.03]} r={[0, 0, Math.sin(f * 0.1) * 0.08]} />
          <Glow c="#ffffff" p={[-0.85, 0.12, 0.5]} s={0.13} /><Glow c="#ffffff" p={[0.8, 0.1, 0.45]} s={0.11} />
        </group>
        <Boat p={[-0.7, -0.05, -0.9]} f={f} />
        <Gull p={[-1.6, 3.2, -2.4]} f={f} ph={0.7} />
        <Fg kind="rock" />
      </Backdrop>;
    case 'sambut':
      return <Backdrop sky="siang" floor="sand" f={f} sun={[2.7, 3.6, -3.3]}>
        <Tex id="sea-day" p={[0, 0.02, -2.9]} s={[11, 2.6]} r={[-Math.PI / 2, 0, 0]} draw={seaPaint('#0b7d94', '#17c3b2', 'rgba(234,255,251,.9)')} />
        <House p={[-1.85, 0, -1.7]} s={0.95} />
        <House p={[0.15, 0, -1.95]} wall="#ffe9c8" roof="#ff7a59" s={1.05} />
        <House p={[2.05, 0, -1.65]} wall="#d8f0e8" s={0.9} />
        <Jemuran p={[1.15, 0, -0.95]} f={f} />
        <Palm p={[-2.55, 0, -0.9]} f={f} /><Palm p={[2.65, 0, -0.75]} f={f} s={0.85} />
        <Boat p={[-1.5, -0.02, 0.55]} f={f} ry={0.35} />
        <Basket p={[-0.4, 0, 0.6]} s={0.9} />
        <Fg kind="plant" />
      </Backdrop>;
    case 'nah':
      return <group>
        <Tex id="sky-siang" p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={skyPaint(...SKIES.siang)} basic />
        <Tex id="sand" p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={sandPaint('#f2d8a0', '190,150,90')} />
        <B c="#8a5a2e" p={[0, 0.42, -0.8]} s={[3.0, 0.14, 0.85]} />
        <Tex id="peta-lama" p={[0, 1.22, -0.72]} s={[1.35, 1.55]} r={[0, 0, -0.03]} draw={petaLama} basic />
        <Basket p={[-1.15, 0.48, -0.5]} s={0.9} />
        <Fish p={[1.15, 0.56, -0.5]} s={1.2} />
        <Fg kind="plant" />
      </group>;
    case 'asal':
      return <Backdrop sky="siang" floor="sand" f={f}>
        <House p={[-1.9, 0, -1.75]} wall="#d8d2c2" roof="#8a94a0" dark />
        <House p={[0.35, 0, -2.0]} wall="#cfc8b4" roof="#7a8894" s={1.05} dark />
        <House p={[2.2, 0, -1.7]} wall="#e2dcc8" roof="#8a94a0" s={0.9} dark />
        <group position={[1.25, 0, -0.8]} rotation={[0, 0.3, 0.5]}>
          <B c="#a8895e" p={[0, 0.5, 0]} s={[0.55, 1.0, 0.06]} />
        </group>
        <Palm p={[-2.6, 0, -0.8]} f={f} s={0.9} />
        <Crate p={[-1.35, 0, 0.25]} fish={false} r={0.4} />
        <Fg kind="plant" />
      </Backdrop>;
    case 'bagi':
      return <Backdrop sky="siang" floor="sand" f={f} sun={[-2.7, 3.6, -3.3]}>
        <House p={[0.55, 0, -1.95]} wall="#ffe9c8" roof="#ff7a59" s={1.25} />
        <Jemuran p={[-1.75, 0, -1.0]} f={f} />
        <Palm p={[2.6, 0, -0.85]} f={f} />
        <Basket p={[-0.25, 0.1, 0.25]} s={0.88} />
        <Sign text="GRATIS" p={[1.55, 1.95, -1.35]} w={0.95} h={0.42} bg="#1f9a6a" fg="#fff6da" r={[0, 0, 0.05]} />
        <Fg kind="plant" />
      </Backdrop>;
    case 'makan':
      return <group>
        <Tex id="woven" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wovenPaint} />
        <Tex id="plank" p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={plankPaint('#c89a68', '#8a6a42')} />
        <group position={[2.35, 2.15, -1.86]}>
          <B c="#5a4028" p={[0, 0, -0.04]} s={[1.05, 1.35, 0.1]} />
          <mesh position={[0, 0, 0.02]}><planeGeometry args={[0.9, 1.2]} /><meshBasicMaterial color="#7fd8cf" toneMapped={false} /></mesh>
          <B c="#5a4028" p={[0, 0, 0.05]} s={[0.06, 1.2, 0.05]} />
        </group>
        {/* dining table with fish plates */}
        <group position={[0.1, 0, -0.15]}>
          <B c="#8a5a2e" p={[0, 0.62, 0]} s={[2.1, 0.08, 0.85]} />
          {[[-0.92, -0.32], [0.92, -0.32], [-0.92, 0.32], [0.92, 0.32]].map(([x, z], i) => <B key={i} c="#5a3616" p={[x, 0.3, z]} s={[0.08, 0.6, 0.08]} />)}
          {[-0.65, 0.05, 0.72].map((x, i) => <group key={i} position={[x, 0.68, 0.08]}>
            <C c="#fff6da" p={[0, 0, 0]} s={[0.26, 0.04, 0.26]} />
            <Fish p={[0, 0.07, 0.02]} s={0.95} c="#c8a86a" />
            <Steam p={[0, 0.14, 0]} f={f + i * 4} />
          </group>)}
        </group>
        <group position={[-1.85, 0, -0.7]}>
          <C c="#3a4a54" p={[0, 0.4, 0]} s={[0.34, 0.55, 0.34]} />
          <Steam p={[0, 0.78, 0]} f={f} />
        </group>
        <Net p={[-2.3, 2.3, -1.8]} s={[1.0, 0.85]} />
        <group position={[0, 3.05, -0.7]}>
          <C c="#3a2c1c" p={[0, 0.4, 0]} s={[0.025, 0.8, 0.025]} />
          <Cone c="#0b8a94" p={[0, 0, 0]} s={[0.36, 0.28, 0.36]} />
          <Glow c="#ffd98a" p={[0, -0.14, 0.03]} s={0.13 + 0.012 * Math.sin(f * 0.2)} />
        </group>
        <Fg kind="plant" />
      </group>;
    case 'sekolah':
      return <Backdrop sky="siang" floor="sand" f={f} sun={[2.7, 3.6, -3.3]}>
        <group position={[0.25, 0, -1.95]}>
          <B c="#fff2d8" p={[0, 1.35, 0]} s={[3.1, 1.9, 0.9]} />
          <Cone c="#0b8a94" p={[0, 2.62, 0]} s={[2.05, 0.68, 0.85]} r={[0, Math.PI / 4, 0]} />
          {[-1.05, 0, 1.05].map((x, i) => <mesh key={i} position={[x, 1.55, 0.47]}><planeGeometry args={[0.62, 0.72]} /><meshBasicMaterial color="#bfe8e2" toneMapped={false} /></mesh>)}
          <B c="#5a4028" p={[0, 0.72, 0.47]} s={[0.62, 1.05, 0.05]} />
        </group>
        <Sign text="SEKOLAH PULAU" p={[0.25, 1.98, -1.42]} w={1.55} h={0.42} r={[0, 0, -0.02]} />
        <group position={[-2.05, 0, -0.9]}>
          <C c="#e8e2d2" p={[0, 1.5, 0]} s={[0.035, 3.0, 0.035]} />
          <B c="#c81e1e" p={[0.34, 2.78, 0]} s={[0.68, 0.24, 0.03]} r={[0, 0, Math.sin(f * 0.09) * 0.06]} />
          <B c="#ffffff" p={[0.34, 2.54, 0]} s={[0.68, 0.24, 0.03]} r={[0, 0, Math.sin(f * 0.09 + 0.4) * 0.06]} />
        </group>
        <Palm p={[2.65, 0, -0.85]} f={f} s={0.9} />
        <Basket p={[-0.32, 0.08, 0.3]} s={0.85} />
        <Fg kind="plant" />
      </Backdrop>;
    case 'sumur':
      return <Backdrop sky="siang" floor="sand" f={f}>
        {/* stone well left */}
        <group position={[-0.85, 0, -0.75]}>
          <C c="#9aa4ac" p={[0, 0.42, 0]} s={[0.52, 0.84, 0.52]} />
          <C c="#0b4a5e" p={[0, 0.86, 0]} s={[0.42, 0.05, 0.42]} />
          {[-0.55, 0.55].map((x, i) => <C key={i} c="#6e4a28" p={[x, 1.05, 0]} s={[0.05, 2.1, 0.05]} />)}
          <Cone c="#0b8a94" p={[0, 2.32, 0]} s={[0.85, 0.5, 0.7]} r={[0, Math.PI / 4, 0]} />
          <C c="#8a5a2e" p={[0, 1.78, 0]} s={[0.07, 1.15, 0.07]} r={[0, 0, Math.PI / 2]} />
          <group position={[0, 1.28 + Math.sin(f * 0.1) * 0.12, 0.1]}>
            <C c="#5a4028" p={[0, 0.28, 0]} s={[0.015, 0.55, 0.015]} />
            <C c="#f2c230" p={[0, -0.08, 0]} s={[0.19, 0.3, 0.19]} />
            <C c="#17a2b8" p={[0, 0.08, 0]} s={[0.17, 0.04, 0.17]} />
          </group>
        </group>
        {/* garden right */}
        <group position={[1.35, 0, -0.7]}>
          <B c="#5a4632" p={[0, 0.14, 0]} s={[1.9, 0.28, 1.0]} />
          {[-0.7, -0.25, 0.25, 0.7].map((x, i) => <group key={i} position={[x, 0.28, (i % 2) * 0.35 - 0.18]}>
            <C c="#1f9a6a" p={[0, 0.22, 0]} s={[0.035, 0.45, 0.035]} />
            <S c="#17b978" p={[0, 0.52, 0]} s={[0.24, 0.2, 0.24]} />
            <Glow c="#ff7a59" p={[0.13, 0.44, 0.14]} s={0.055} /><Glow c="#f2c230" p={[-0.12, 0.6, 0.12]} s={0.05} />
          </group>)}
        </group>
        <House p={[-2.35, 0, -1.85]} s={0.8} />
        <Palm p={[2.7, 0, -1.0]} f={f} s={0.85} />
        <Fg kind="plant" />
      </Backdrop>;
    case 'pamit':
      return <Backdrop sky="senja" floor="plank" f={f} sun={[-2.5, 1.9, -3.3]}>
        <PierPosts />
        <House p={[2.3, 0, -1.85]} wall="#ffe9c8" roof="#c85a3a" s={0.85} />
        <Palm p={[-2.6, 0, -1.0]} f={f} s={0.9} />
        <Boat p={[-0.95, -0.08, -0.55]} f={f} empty />
        <Gull p={[1.3, 3.2, -2.5]} f={f} ph={1.2} />
        <Fg kind="crate" />
      </Backdrop>;
    case 'malam':
      return <Backdrop sky="malam" floor="nightsea" f={f} moon>
        <Boat p={[0, -0.05, -0.6]} f={f} rowing lamp empty />
        <S c="#0a2a44" p={[-2.75, 0.12, -2.45]} s={[1.05, 0.36, 0.5]} />
        <Glow c="#ffd98a" p={[-2.75, 0.55, -2.3]} s={0.07} />
        {Array.from({length: 7}, (_, i) => <Glow key={i} c="#a0f0e6" p={[-1.6 + i * 0.5, 0.06, 0.65 + (i % 3) * 0.35]} s={0.035 + 0.02 * Math.sin(f * 0.16 + i * 2)} />)}
      </Backdrop>;
    case 'akhir':
      return <Backdrop sky="malam" floor="plank" f={f} moon>
        <PierPosts lamp f={f} />
        <Boat p={[0.95, -0.08, -1.15]} f={f} lamp empty />
        <Basket p={[-0.75, 0, 0.35]} full={false} s={1.1} />
        <Net p={[1.85, 0.95, -0.6]} r={[0.1, -0.3, 0.06]} s={[1.0, 0.9]} />
        <Sign text="JUMAT" p={[-1.65, 2.2, -1.5]} w={0.85} h={0.4} bg="#12303a" fg="#ffd98a" r={[0, 0, 0.04]} />
        <Fg kind="crate" />
      </Backdrop>;
    default:
      return <Backdrop sky="siang" floor="sea" f={f} />;
  }
};
export const SetAfter: React.FC<P> = () => null;
