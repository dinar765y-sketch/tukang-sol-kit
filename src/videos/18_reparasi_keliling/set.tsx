// Set: 12 distinct locations, brick-red + cream warm afternoon -> golden dusk -> night.
// Each location has its own fingerprint (palette + floor + architecture + hero prop):
// bengkel brick/concrete, gang cream/earth+laundry, dapur mint tile/wood, pasar ochre/tarps,
// sekolah yellow/red tile, warung dark wood/amber, teras cream/terracotta, jembatan bamboo/river,
// sawah green-gold, rumah tua weathered wood/thatch dusk, dalam bamboo weave/mat, halaman fence/tree/lantern.
// Dense layered sets, legible signs kept inside frame (max 2 readable/shot), foreground fills bottom,
// secondary motion every shot (laundry, flame, steam, river, birds, padi, lamp glow). Kit primitives only.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '18_reparasi_keliling/vo_track.mp3', bed: null};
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
const wallTex = (base: string, stripe: string, band: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 92) { g.fillStyle = stripe; g.globalAlpha = 0.32; g.fillRect(x, 0, 36, h * 0.74); g.globalAlpha = 1; }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(90,50,25,${0.05 + R(i) * 0.09})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h * 0.7, 22 + R(i + 9) * 70, 9 + R(i + 3) * 26, 0, 0, 7); g.fill(); }
  g.fillStyle = band; g.fillRect(0, h * 0.74, w, h * 0.26);
  g.strokeStyle = 'rgba(255,244,214,.5)'; g.lineWidth = 4;
  for (let x = 0; x <= w; x += 92) { g.beginPath(); g.moveTo(x, h * 0.74); g.lineTo(x, h); g.stroke(); }
  g.beginPath(); g.moveTo(0, h * 0.87); g.lineTo(w, h * 0.87); g.stroke();
};
const brickTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#e8d9b8'; g.fillRect(0, 0, w, h);
  const bh = h / 14, bw = w / 9;
  for (let y = 0; y < 14; y++) for (let x = -1; x < 10; x++) {
    g.fillStyle = ['#a8442e', '#b5502f', '#9c3d28', '#b85a38'][(x + y * 3 + 20) % 4];
    g.fillRect(x * bw + (y % 2) * bw / 2 + 4, y * bh + 4, bw - 8, bh - 8);
  }
};
const weaveTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#c8a468'; g.fillRect(0, 0, w, h);
  const s = w / 16;
  for (let y = 0; y < h / s; y++) for (let x = 0; x < 16; x++) {
    g.fillStyle = (x + y) % 2 ? '#b8924e' : '#d8b878'; g.fillRect(x * s + 2, y * s + 2, s - 4, s - 4);
  }
};
const skyTex = (top: string, mid: string, bot: string, stars = false) => (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(0.6, mid); gr.addColorStop(1, bot);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  if (stars) { for (let i = 0; i < 130; i++) { g.fillStyle = `rgba(255,250,220,${0.3 + R(i) * 0.7})`; g.beginPath(); g.arc(R(i + 3) * w, R(i + 21) * h * 0.8, 1 + R(i + 7) * 2.2, 0, 7); g.fill(); } }
  else { g.fillStyle = 'rgba(255,248,230,.9)';
    for (let i = 0; i < 6; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.4, s = 34 + R(i + 7) * 60;
      for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.32, 0, 0, 7); g.fill(); } } }
};
const floorTex = (c1: string, c2: string, line: string, n = 9) => (g: G, w: number, h: number) => {
  const tw = w / n, th = h / Math.round(n * h / w);
  for (let y = 0; y < Math.round(n * h / w); y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? c1 : c2; g.fillRect(x * tw, y * th, tw, th);
    g.fillStyle = `rgba(60,35,15,${R(x * 13 + y * 29) * 0.12})`; g.fillRect(x * tw, y * th, tw, th); }
  g.strokeStyle = line; g.lineWidth = 3;
  for (let x = 0; x <= n; x++) { g.beginPath(); g.moveTo(x * tw, 0); g.lineTo(x * tw, h); g.stroke(); }
  for (let y = 0; y <= Math.round(n * h / w); y++) { g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
};
const plankTex = (c1: string, c2: string) => (g: G, w: number, h: number) => {
  const ph = h / 8;
  for (let y = 0; y < 8; y++) { g.fillStyle = y % 2 ? c1 : c2; g.fillRect(0, y * ph, w, ph);
    g.strokeStyle = 'rgba(40,22,10,.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, y * ph); g.lineTo(w, y * ph); g.stroke();
    for (let i = 0; i < 5; i++) { g.strokeStyle = 'rgba(60,35,15,.25)'; g.lineWidth = 2; g.beginPath();
      g.moveTo(R(y * 7 + i) * w, y * ph + ph * 0.3); g.lineTo(R(y * 7 + i) * w + 140, y * ph + ph * 0.6); g.stroke(); } }
};
const earthTex = (c1: string, c2: string) => (g: G, w: number, h: number) => {
  g.fillStyle = c1; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { g.fillStyle = i % 3 ? c2 : 'rgba(255,240,200,.35)';
    g.beginPath(); g.ellipse(R(i + 5) * w, R(i + 31) * h, 6 + R(i + 9) * 26, 4 + R(i + 3) * 12, R(i) * 3, 0, 7); g.fill(); }
};
const boardTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#24503c'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#8a6a44'; g.lineWidth = 18; g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = '#fdf6e0'; g.textAlign = 'left'; g.font = `bold ${h * 0.17}px Georgia,serif`;
  g.fillText('2 + 2 = 4', w * 0.1, h * 0.34); g.fillText('5 + 3 = 8', w * 0.1, h * 0.62);
  g.font = `${h * 0.13}px Georgia,serif`; g.fillText('a b c d e', w * 0.55, h * 0.34); g.fillText('jam berapa?', w * 0.5, h * 0.62, w * 0.42);
};
const fotoTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#f7e3b8'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#f2a860'; g.fillRect(0, h * 0.55, w, h * 0.45);
  g.fillStyle = '#fdf9f6';
  for (const [x, s] of [[0.3, 1], [0.52, 0.72], [0.72, 0.95]] as [number, number][]) {
    g.beginPath(); g.arc(w * x, h * (0.52 - 0.14 * s), w * 0.11 * s, 0, 7); g.fill(); }
  g.fillStyle = '#2a5f9a'; g.fillRect(w * 0.2, h * 0.52, w * 0.2, h * 0.34);
  g.fillStyle = '#e85a24'; g.fillRect(w * 0.45, h * 0.58, w * 0.14, h * 0.28);
  g.fillStyle = '#8f6aa8'; g.fillRect(w * 0.62, h * 0.52, w * 0.2, h * 0.34);
  g.fillStyle = '#5a4028'; g.textAlign = 'center'; g.font = `italic bold ${h * 0.09}px Georgia,serif`;
  g.fillText('keluarga', w / 2, h * 0.95);
};
// ---------- shared props ----------
const Steam: React.FC<{p: V; f: number; n?: number; big?: number}> = ({p, f, n = 5, big = 1}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => { const u = ((f * 0.014 + i / n) % 1);
    return <Glow key={i} c="#ffffff" p={[Math.sin(f * 0.07 + i * 2.1) * 0.08 * big, u * 0.55 * big, 0.03]} s={(0.032 + u * 0.07) * big} />; })}
</group>);
const Toolbox: React.FC<{p: V; r?: V; s?: number}> = ({p, r, s = 1}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <B c="#a83a26" p={[0, 0.16, 0]} s={[0.62, 0.32, 0.34]} />
  <B c="#8c2e1e" p={[0, 0.36, 0]} s={[0.66, 0.09, 0.38]} />
  <Tor c="#5a3616" p={[0, 0.47, 0]} s={0.13} r={[0, 0, 0]} />
  <Glow c="#f2c230" p={[0, 0.3, 0.2]} s={0.045} />
  <Sign text="REPARASI" p={[0, 0.16, 0.18]} w={0.5} h={0.17} bg="#a83a26" fg="#ffe9a0" />
</group>);
const Bicycle: React.FC<{p: V; f: number; c?: string; s?: number; box?: boolean}> = ({p, f, c = '#2a5f9a', s = 1, box = true}) => (<group position={p} scale={[s, s, s]}>
  {[-0.52, 0.52].map((x, i) => <group key={i} position={[x, 0.36, 0]} rotation={[0, 0, -f * 0.06]}>
    <Tor c="#2c2622" p={[0, 0, 0]} s={0.36} />
    {[0, 1, 2].map((k) => <B key={k} c="#9aa0aa" p={[0, 0, 0.01]} s={[0.68, 0.025, 0.025]} r={[0, 0, k * Math.PI / 3]} />)}
    <Glow c="#5a5e6a" p={[0, 0, 0.03]} s={0.05} />
  </group>)}
  <B c={c} p={[0, 0.62, 0]} s={[0.95, 0.06, 0.06]} r={[0, 0, 0.12]} />
  <B c={c} p={[-0.28, 0.52, 0]} s={[0.62, 0.06, 0.06]} r={[0, 0, -0.55]} />
  <B c={c} p={[0.3, 0.52, 0]} s={[0.62, 0.06, 0.06]} r={[0, 0, 0.62]} />
  <B c="#3a2c1c" p={[-0.42, 0.82, 0]} s={[0.3, 0.07, 0.16]} />
  <C c="#5a5e6a" p={[0.52, 0.78, 0]} s={[0.035, 0.34, 0.035]} r={[0, 0, -0.25]} />
  <B c="#3a2c1c" p={[0.58, 0.95, 0]} s={[0.07, 0.05, 0.44]} />
  <Glow c="#f2c230" p={[0.62, 0.72, 0.06]} s={0.055} />
  {box && <Toolbox p={[-0.62, 0.72, 0]} s={0.82} />}
</group>);
const Envelope: React.FC<{p: V; r?: V; s?: number}> = ({p, r = [0, 0, -0.1], s = 1}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <B c="#fdf6e0" p={[0, 0, 0]} s={[0.52, 0.34, 0.03]} />
  <B c="#e8d9b8" p={[0, 0.1, 0.02]} s={[0.52, 0.16, 0.01]} r={[0, 0, 0.0]} />
  <Glow c="#c8432a" p={[0, 0.02, 0.035]} s={0.05} />
  <Sign text="BAYARAN" p={[0, -0.1, 0.03]} w={0.4} h={0.12} bg="#fdf6e0" fg="#8c2e1e" />
</group>);
const Gear: React.FC<{p: V; f: number; s?: number}> = ({p, f, s = 1}) => (<group position={p} scale={[s, s, s]} rotation={[0, 0, f * 0.012]}>
  <Tor c="#c8a83a" p={[0, 0, 0]} s={0.42} />
  {Array.from({length: 12}, (_, i) => { const a = i * Math.PI / 6;
    return <B key={i} c="#b8922e" p={[Math.cos(a) * 0.52, Math.sin(a) * 0.52, 0]} s={[0.16, 0.2, 0.12]} r={[0, 0, a]} />; })}
  {[0, 1, 2].map((k) => <B key={k} c="#a87e28" p={[0, 0, 0.02]} s={[0.8, 0.11, 0.08]} r={[0, 0, k * Math.PI / 3]} />)}
  <C c="#5a4028" p={[0, 0, 0.05]} s={[0.13, 0.14, 0.13]} r={[Math.PI / 2, 0, 0]} />
  <Glow c="#ffe9a0" p={[0.3, 0.34, 0.1]} s={0.05 + 0.015 * Math.sin(f * 0.2)} />
</group>);
const Flame: React.FC<{p: V; f: number; s?: number; blue?: boolean}> = ({p, f, s = 1, blue = false}) => (<group position={p} scale={[s, s * (1 + 0.22 * Math.sin(f * 0.55)), s]}>
  <Cone c={blue ? '#2a7fd0' : '#e85a24'} p={[0, 0.1, 0]} s={[0.14, 0.26, 0.14]} />
  <Cone c={blue ? '#7fd0ff' : '#f2a81e'} p={[0.03, 0.08, 0.03]} s={[0.09, 0.19, 0.09]} />
  <Glow c={blue ? '#bfe8ff' : '#ffd98a'} p={[0, 0.05, 0.05]} s={0.055} />
</group>);
const Stove: React.FC<{p: V; f: number; lit?: number; s?: number}> = ({p, f, lit = 1, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <C c="#3f7a72" p={[0, 0, 0]} s={[0.34, 0.42, 0.34]} />
  <C c="#2c5a54" p={[0, 0.24, 0]} s={[0.37, 0.06, 0.37]} />
  <Tor c="#3a3a44" p={[0, 0.3, 0]} s={0.24} r={[Math.PI / 2, 0, 0]} />
  {lit > 0.05 && <><Flame p={[-0.15, 0.28, 0.1]} f={f} s={lit * 1.15} blue /><Flame p={[0, 0.28, 0.16]} f={f + 4} s={lit * 1.3} blue />
    <Flame p={[0.15, 0.28, 0.1]} f={f + 7} s={lit * 1.15} blue />
    <Glow c="#7fd0ff" p={[0, 0.42, 0.18]} s={0.1 * lit} /></>}
  <group position={[0.42, 0.34, -0.18]}>
    <S c="#8a8f9a" p={[0, 0, 0]} s={[0.17, 0.19, 0.17]} />
    <C c="#6e7280" p={[0.18, 0.08, 0]} s={[0.035, 0.28, 0.035]} r={[0, 0, -0.9]} />
  </group>
  <Glow c="#f2c230" p={[0.3, -0.05, 0.22]} s={0.06} />
  <C c="#c8432a" p={[0.36, -0.05, 0.1]} s={[0.045, 0.3, 0.045]} r={[0, 0, 1.1]} />
  <Steam p={[0.55, 0.62, -0.15]} f={f} n={4} big={0.6} />
</group>);
const Radio: React.FC<{p: V; f: number; on?: number; s?: number}> = ({p, f, on = 1, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <B c="#7a4a22" p={[0, 0, 0]} s={[0.78, 0.52, 0.3]} />
  <B c="#96602e" p={[0, 0, 0.14]} s={[0.7, 0.44, 0.05]} />
  <C c="#5a3616" p={[-0.18, 0.02, 0.18]} s={[0.17, 0.04, 0.17]} r={[Math.PI / 2, 0, 0]} />
  {[0.1, 0.16, 0.22].map((r, i) => <Tor key={i} c="#c8a468" p={[-0.18, 0.02, 0.2]} s={r} />)}
  <B c="#fdf6e0" p={[0.2, 0.13, 0.18]} s={[0.26, 0.11, 0.02]} />
  <B c="#c8432a" p={[0.2 + Math.sin(f * 0.05) * 0.07 * on, 0.13, 0.2]} s={[0.025, 0.1, 0.02]} />
  {[-0.02, 0.16, 0.32].map((x, i) => <C key={i} c="#3a2c1c" p={[x + 0.02, -0.15, 0.19]} s={[0.055, 0.07, 0.055]} r={[Math.PI / 2, 0, 0]} />)}
  <C c="#9aa0aa" p={[0.42, 0.5, -0.05]} s={[0.016, 0.75, 0.016]} r={[0, 0, -0.5]} />
  <Glow c="#f2c230" p={[0.6, 0.83, -0.05]} s={0.035} />
  {on > 0.1 && [0, 1, 2].map((i) => { const u = ((f * 0.02 + i / 3) % 1);
    return <Tor key={i} c="#ffd98a" p={[-0.18, 0.02, 0.24 + u * 0.18]} s={0.1 + u * 0.15} />; })}
  <Sign text="RADIO AYAH" p={[0.16, 0.36, 0.16]} w={0.46} h={0.14} bg="#fdf6e0" fg="#7a4a22" />
</group>);
const ClockBig: React.FC<{p: V; f: number; s?: number}> = ({p, f, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <C c="#fdf6e0" p={[0, 0, 0]} s={[0.42, 0.08, 0.42]} r={[Math.PI / 2, 0, 0]} />
  <Tor c="#8c2e1e" p={[0, 0, 0.05]} s={0.42} />
  {Array.from({length: 12}, (_, i) => { const a = i * Math.PI / 6;
    return <Glow key={i} c="#241726" p={[Math.sin(a) * 0.34, Math.cos(a) * 0.34, 0.06]} s={0.028} />; })}
  <B c="#241726" p={[0.05, 0.09, 0.07]} s={[0.045, 0.26, 0.02]} r={[0, 0, -0.6]} />
  <B c="#241726" p={[0, 0.12, 0.07]} s={[0.032, 0.34, 0.02]} r={[0, 0, f * 0.025]} />
  <Glow c="#c8432a" p={[0, 0, 0.09]} s={0.045} />
</group>);
const Foto: React.FC<{p: V; s?: [number, number]; r?: V}> = ({p, s = [0.72, 0.9], r}) => (<group position={p} rotation={r}>
  <B c="#5a4028" p={[0, 0, -0.03]} s={[s[0] + 0.12, s[1] + 0.12, 0.06]} />
  <Tex id="foto-keluarga" p={[0, 0, 0.01]} s={s} draw={fotoTex} basic />
</group>);
const LampOil: React.FC<{p: V; f: number; s?: number}> = ({p, f, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <C c="#8c2e1e" p={[0, 0, 0]} s={[0.13, 0.1, 0.13]} />
  <Glass p={[0, 0.17, 0]} s={[0.16, 0.26, 0.16]} o={0.3} c="#ffd98a" />
  <Flame p={[0, 0.1, 0.02]} f={f} s={0.75} />
  <Glow c="#ffd98a" p={[0, 0.2, 0.06]} s={0.13 + 0.015 * Math.sin(f * 0.3)} />
  <Tor c="#5a3616" p={[0, 0.38, 0]} s={0.09} />
</group>);
const LampHang: React.FC<{p: V; f: number}> = ({p, f}) => (<group position={p}>
  <C c="#3a2c1c" p={[0, 0.42, 0]} s={[0.025, 0.85, 0.025]} />
  <Cone c="#a83a26" p={[0, 0, 0]} s={[0.36, 0.28, 0.36]} />
  <Glow c="#ffd98a" p={[0, -0.14, 0.03]} s={0.13 + 0.012 * Math.sin(f * 0.2)} />
</group>);
const WindowUnit: React.FC<{p: V; w?: number; h?: number; warm?: boolean; curtain?: string}> = ({p, w = 1.05, h = 1.35, warm = true, curtain = '#a83a26'}) => (<group position={p}>
  <B c="#4a3420" p={[0, 0, -0.04]} s={[w + 0.16, h + 0.16, 0.1]} />
  <mesh position={[0, 0, 0.02]}><planeGeometry args={[w, h]} /><meshBasicMaterial color={warm ? '#ffca7a' : '#bfe0f2'} toneMapped={false} /></mesh>
  <B c="#4a3420" p={[0, 0, 0.05]} s={[0.06, h, 0.05]} />
  <B c="#4a3420" p={[0, 0, 0.05]} s={[w, 0.06, 0.05]} />
  {[-1, 1].map((sg) => <B key={sg} c={curtain} p={[sg * (w / 2 - 0.11), 0.08, 0.07]} s={[0.22, h - 0.12, 0.04]} />)}
  <B c="#6a4a2c" p={[0, -h / 2 - 0.07, 0.1]} s={[w + 0.34, 0.09, 0.3]} />
</group>);
const Plant: React.FC<{p: V; f: number; s?: number; pot?: string}> = ({p, f, s = 1, pot = '#b85a32'}) => (<group position={p} scale={[s, s, s]}>
  <C c={pot} p={[0, 0.22, 0]} s={[0.28, 0.44, 0.28]} />
  <S c="#2f7a4a" p={[Math.sin(f * 0.05) * 0.03, 0.66, 0]} s={[0.36, 0.32, 0.36]} />
  <S c="#3f9a5a" p={[0.2, 0.85, 0.08]} s={[0.24, 0.22, 0.24]} />
  <Glow c="#e85a7a" p={[0.24, 0.78, 0.24]} s={0.05} /><Glow c="#f2c230" p={[-0.2, 0.88, 0.2]} s={0.045} />
</group>);
const Tree: React.FC<{p: V; f: number; s?: number; leaf?: string}> = ({p, f, s = 1, leaf = '#2f6a3e'}) => (<group position={p} scale={[s, s, s]}>
  <C c="#5a4028" p={[0, 1.0, 0]} s={[0.17, 2.0, 0.17]} r={[0, 0, 0.06]} />
  <C c="#5a4028" p={[0.45, 1.85, 0]} s={[0.09, 1.0, 0.09]} r={[0, 0, -0.7]} />
  <S c={leaf} p={[Math.sin(f * 0.04) * 0.05, 2.55, 0]} s={[1.05, 0.85, 0.9]} />
  <S c={leaf} p={[0.75, 2.25, 0.15]} s={[0.7, 0.6, 0.65]} />
  <S c="#3f8a4e" p={[-0.7, 2.3, 0.1]} s={[0.65, 0.55, 0.6]} />
</group>);
const Birds: React.FC<{f: number; y?: number}> = ({f, y = 3.9}) => (<group>
  {[-1.8, -0.5, 1.1].map((x, i) => <group key={i} position={[x + Math.sin(f * 0.03 + i * 2) * 0.22, y + i * 0.22, -2.7]}>
    <B c="#3a3444" p={[-0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, 0.45 + Math.sin(f * 0.35 + i) * 0.2]} />
    <B c="#3a3444" p={[0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, -0.45 - Math.sin(f * 0.35 + i) * 0.2]} />
  </group>)}
</group>);
const Fg: React.FC<{f: number; left?: string; right?: string}> = ({f, left = '#8a6a48', right = '#b85a32'}) => (<group>
  <group position={[-1.55, 0, 1.15]}>
    <B c={left} p={[0, 0.27, 0]} s={[0.7, 0.54, 0.58]} r={[0, 0.2, 0]} />
    <B c="#6a4a2c" p={[0, 0.57, 0]} s={[0.74, 0.07, 0.62]} r={[0, 0.2, 0]} />
  </group>
  <Plant p={[1.78, 0, 1.25]} f={f} s={0.78} pot={right} />
  <B c="#a83a26" p={[-0.72, 0.05, 1.3]} s={[0.55, 0.1, 0.45]} />
  <B c="#e8d9b8" p={[0.78, 0.05, 1.32]} s={[0.55, 0.1, 0.45]} />
</group>);
const Table: React.FC<{p: V; w?: number; c?: string; h?: number}> = ({p, w = 1.5, c = '#7a4a22', h = 0.66}) => (<group position={p}>
  <B c={c} p={[0, h, 0]} s={[w, 0.08, 0.72]} />
  {[[-w / 2 + 0.12, -0.27], [w / 2 - 0.12, -0.27], [-w / 2 + 0.12, 0.27], [w / 2 - 0.12, 0.27]].map(([x, z], i) =>
    <B key={i} c="#5a3616" p={[x, h / 2, z]} s={[0.08, h, 0.08]} />)}
</group>);
// ---------- location shells ----------
const Shell: React.FC<{wallId: string; wall: (g: G, w: number, h: number) => void; floorId: string;
  floor: (g: G, w: number, h: number) => void; sky?: [string, string, string, boolean?];
  children?: React.ReactNode}> = ({wallId, wall, floorId, floor, sky, children}) => (<group>
  {sky && <Tex id={`sky-${wallId}`} p={[0, 3.6, -3.45]} s={[11, 4.4]} draw={skyTex(sky[0], sky[1], sky[2], sky[3])} basic />}
  <Tex id={wallId} p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wall} />
  <Tex id={floorId} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={floor} />
  {children}
</group>);
const OpenShell: React.FC<{skyId: string; sky: [string, string, string, boolean?]; floorId: string;
  floor: (g: G, w: number, h: number) => void; children?: React.ReactNode}> = ({skyId, sky, floorId, floor, children}) => (<group>
  <Tex id={skyId} p={[0, 3.4, -3.45]} s={[11, 5.2]} draw={skyTex(sky[0], sky[1], sky[2], sky[3])} basic />
  <Tex id={floorId} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={floor} />
  {children}
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t, lf} = shotAt(f);
  switch (name) {
    case 'bengkel':
      return <Shell wallId="wall-brick" wall={brickTex} floorId="floor-concrete" floor={floorTex('#b8b0a2', '#a2988a', '#7a7264')}>
        <Sign text="REPARASI KELILING" p={[0, 2.62, -1.82]} w={1.9} h={0.46} bg="#7a2c1a" fg="#ffe9a0" />
        {/* pegboard with tools + family photo clue */}
        <group position={[-1.75, 1.85, -1.86]}>
          <B c="#e8d9b8" p={[0, 0, 0]} s={[1.25, 1.35, 0.06]} />
          {[-0.42, -0.14, 0.14, 0.42].map((x, i) => <group key={i} position={[x, 0.25, 0.07]}>
            <C c="#5a5e6a" p={[0, 0, 0]} s={[0.035, 0.55, 0.035]} r={[0, 0, (i - 1.5) * 0.12]} />
            <Glow c={['#c8432a', '#f2c230', '#2a5f9a', '#3f9a5a'][i]} p={[0, 0.32, 0.02]} s={0.06} />
          </group>)}
          <Gear p={[0, -0.42, 0.08]} f={f} s={0.42} />
        </group>
        <Foto p={[1.5, 2.0, -1.84]} s={[0.58, 0.72]} r={[0, 0, 0.04]} />
        <Sign text="UJUNG DESA:|GRATIS" p={[1.42, 1.12, -1.8]} w={0.95} h={0.62} bg="#fdf6e0" fg="#8c2e1e" r={[0, 0, -0.04]} />
        <Table p={[0.55, 0, -0.95]} w={2.1} c="#6a4a2c" h={0.72} />
        <Envelope p={[0.85, 0.98, -0.78]} s={1.1} />
        <Toolbox p={[0.05, 0.76, -1.0]} s={0.95} />
        <Bicycle p={[1.95, 0, 0.25]} f={0} s={0.92} box={false} />
        <LampHang p={[-1.0, 3.2, -0.7]} f={f} /><LampHang p={[1.1, 3.2, -0.7]} f={f + 9} />
        <Fg f={f} />
      </Shell>;
    case 'gang': {
      const px = -1.25 + 2.3 * t;
      return <Shell wallId="wall-cream" wall={wallTex('#f2e2c0', '#e0b878', '#a83a26')} floorId="floor-earth"
        floor={earthTex('#b8925e', '#9a7648')} sky={['#3a9ad8', '#8fd0f0', '#fdf0c0']}>
        {/* laundry lines */}
        {[2.95, 2.55].map((y, li) => <group key={li} position={[0, y, -1.55 + li * 0.35]}>
          <B c="#5a4028" p={[0, 0, 0]} s={[5.6, 0.025, 0.025]} />
          {Array.from({length: 7}, (_, i) => { const x = -2.4 + i * 0.8, sw = Math.sin(f * 0.07 + i * 1.4 + li) * 0.07;
            return <B key={i} c={['#e85a7a', '#f2c230', '#3f9a8c', '#fdf6e0', '#5b7fb5', '#e85a24', '#8f6aa8'][(i + li * 3) % 7]}
              p={[x, -0.3, 0]} s={[0.52, 0.58, 0.03]} r={[0, 0, sw]} />; })}
        </group>)}
        <WindowUnit p={[-2.5, 1.65, -1.86]} warm={false} curtain="#3f9a8c" />
        <WindowUnit p={[2.55, 1.65, -1.86]} warm curtain="#e85a7a" />
        <Bicycle p={[px + 0.78, 0, -0.08]} f={lf} s={0.95} />
        <Plant p={[-2.2, 0, 0.35]} f={f} /><Plant p={[2.3, 0, 0.3]} f={f} pot="#2f7a72" />
        <Birds f={f} />
        <Fg f={f} />
      </Shell>; }
    case 'tanya':
      return <Shell wallId="wall-cream" wall={wallTex('#f2e2c0', '#e0b878', '#a83a26')} floorId="floor-earth"
        floor={earthTex('#b8925e', '#9a7648')} sky={['#3a9ad8', '#8fd0f0', '#fdf0c0']}>
        <group position={[0.85, 0, -1.15]}>
          <C c="#6a4a2c" p={[0, 0.85, 0]} s={[0.07, 1.7, 0.07]} />
          <Sign text="UJUNG DESA →" p={[0, 1.78, 0.06]} w={1.25} h={0.42} bg="#7a4a22" fg="#ffe9a0" r={[0, 0, -0.03]} />
          <Sign text="GRATIS?" p={[0, 1.28, 0.06]} w={0.85} h={0.38} bg="#fdf6e0" fg="#8c2e1e" r={[0, 0, 0.05]} />
        </group>
        <WindowUnit p={[-2.3, 1.9, -1.86]} warm curtain="#e85a7a" />
        <Bicycle p={[1.95, 0, 0.3]} f={0} s={0.9} />
        <Plant p={[-1.9, 0, 0.3]} f={f} />
        <Fg f={f} />
      </Shell>;
    case 'dapur':
      return <Shell wallId="wall-mint" wall={wallTex('#cfe8d8', '#9fd0b8', '#3f7a72')} floorId="floor-wood"
        floor={plankTex('#a8703a', '#96602e')}>
        <Sign text="SENIN" p={[0.15, 2.72, -1.82]} w={0.85} h={0.4} bg="#fdf6e0" fg="#2c5a54" r={[0, 0, 0.03]} />
        <WindowUnit p={[-2.2, 2.05, -1.86]} w={0.95} h={1.25} warm={false} curtain="#f2c230" />
        <group position={[2.25, 1.95, -1.8]}>
          <B c="#7a4a22" p={[0, 0, 0]} s={[1.5, 0.07, 0.32]} />
          {[-0.52, -0.18, 0.18, 0.52].map((x, i) => <C key={i} c={['#c8432a', '#f2c230', '#3f9a8c', '#e85a24'][i]}
            p={[x, 0.24, 0.03]} s={[0.13, 0.4, 0.13]} />)}
        </group>
        <Table p={[0.2, 0, -0.55]} w={1.35} c="#8a5a2e" h={0.42} />
        <Stove p={[0.2, 0.66, -0.55]} f={f} lit={0.25 + t * 0.5} s={0.95} />
        <Toolbox p={[-1.25, 0, 0.25]} r={[0, 0.4, 0]} />
        <Plant p={[2.2, 0, 0.25]} f={f} pot="#3f7a72" />
        <Fg f={f} left="#3f7a72" />
      </Shell>;
    case 'api':
      return <Shell wallId="wall-mint" wall={wallTex('#cfe8d8', '#9fd0b8', '#3f7a72')} floorId="floor-wood"
        floor={plankTex('#a8703a', '#96602e')}>
        <WindowUnit p={[2.15, 2.1, -1.86]} w={0.95} h={1.25} warm={false} curtain="#f2c230" />
        <Table p={[0.15, 0, -0.55]} w={1.5} c="#8a5a2e" h={0.42} />
        <Stove p={[0.15, 0.68, -0.55]} f={f} lit={0.7 + t * 0.6} s={1.25} />
        <group position={[-1.55, 0.95, -0.8]}>
          <C c="#fdf6e0" p={[0, 0, 0]} s={[0.2, 0.12, 0.2]} />
          <S c="#c8431a" p={[0, 0.08, 0]} s={[0.15, 0.06, 0.15]} />
          <Steam p={[0, 0.16, 0]} f={f} n={4} big={0.6} />
        </group>
        <Sign text="MENYALA!" p={[-1.15, 2.5, -1.78]} w={1.05} h={0.42} bg="#fdf6e0" fg="#2a5f9a" r={[0, 0, -0.05]} />
        <Fg f={f} left="#3f7a72" />
      </Shell>;
    case 'pasar':
      return <OpenShell skyId="sky-pasar" sky={['#3a9ad8', '#8fd0f0', '#fdf0c0']} floorId="floor-ochre"
        floor={earthTex('#c8a468', '#a8844e')}>
        {/* tarps */}
        {[-1.7, 0.1, 1.9].map((x, i) => <group key={i} position={[x, 2.75, -1.7]}>
          <B c={['#2a6aa8', '#e85a24', '#2a6aa8'][i]} p={[0, 0, 0]} s={[1.85, 0.06, 1.15]} r={[0.38, 0, (i - 1) * 0.05]} />
          <C c="#6a4a2c" p={[-0.85, -1.35, 0.35]} s={[0.05, 2.7, 0.05]} />
          <C c="#6a4a2c" p={[0.85, -1.35, 0.35]} s={[0.05, 2.7, 0.05]} />
        </group>)}
        <Sign text="PASAR LOAK" p={[0.1, 3.02, -1.9]} w={1.6} h={0.46} bg="#7a4a22" fg="#ffe9a0" />
        {/* scrap piles */}
        {[[-1.7, -0.9], [0.35, -0.75], [1.95, -0.95]].map(([x, z], pi) => <group key={pi} position={[x, 0, z]}>
          <Cone c="#8a8f9a" p={[0, 0.32, 0]} s={[0.72, 0.65, 0.6]} />
          <Gear p={[-0.3, 0.42, 0.32]} f={0} s={0.5} />
          <Tor c="#5a5e6a" p={[0.38, 0.3, 0.3]} s={0.26} r={[0.4, 0.3, 0]} />
          <C c="#a85a2a" p={[0.1, 0.62, 0.15]} s={[0.09, 0.55, 0.09]} r={[0, 0, 0.8]} />
          <Glow c="#f2c230" p={[-0.15, 0.72, 0.3]} s={0.045} />
        </group>)}
        <Toolbox p={[-1.35, 0, 0.3]} r={[0, 0.35, 0]} />
        <Birds f={f} y={4.15} />
        <Fg f={f} left="#6e7280" right="#2a6aa8" />
      </OpenShell>;
    case 'gigi':
      return <OpenShell skyId="sky-pasar" sky={['#3a9ad8', '#8fd0f0', '#fdf0c0']} floorId="floor-ochre"
        floor={earthTex('#c8a468', '#a8844e')}>
        <B c="#2a6aa8" p={[0, 3.0, -1.75]} s={[4.6, 0.07, 1.3]} r={[0.38, 0, 0]} />
        <Table p={[0, 0, -0.75]} w={2.6} c="#6a4a2c" h={0.5} />
        <Gear p={[0, 1.12, -0.65]} f={f} s={1.05} />
        <Sign text="5 RB SAJA" p={[0.42, 0.68, -0.3]} w={0.68} h={0.38} bg="#fdf6e0" fg="#8c2e1e" r={[0, -0.15, 0.06]} />
        <Gear p={[-1.55, 0.55, -0.6]} f={0} s={0.62} />
        <Tor c="#5a5e6a" p={[1.7, 0.42, -0.55]} s={0.34} r={[0.3, 0.4, 0]} />
        <Fg f={f} left="#6e7280" right="#2a6aa8" />
      </OpenShell>;
    case 'sekolah':
      return <Shell wallId="wall-yellow" wall={wallTex('#f7e3a8', '#e8c878', '#a83a26')} floorId="floor-redtile"
        floor={floorTex('#c86a4e', '#b85a3e', '#8c4230')}>
        <Tex id="papan-tulis" p={[0.85, 2.05, -1.88]} s={[2.3, 1.35]} draw={boardTex} />
        <ClockBig p={[-0.7, 2.55, -1.8]} f={f} s={1.05} />
        <Sign text="KELAS 3" p={[0.85, 2.8, -1.82]} w={1.0} h={0.42} bg="#24503c" fg="#ffe9a0" />
        {[-1.15, 0.15, 1.45].map((x, i) => <group key={i} position={[x, 0, 0.55]}>
          <B c="#8a5a2e" p={[0, 0.52, 0]} s={[0.85, 0.07, 0.5]} />
          <B c="#6a4a2c" p={[0, 0.26, 0.18]} s={[0.8, 0.52, 0.06]} />
          <B c={['#c8432a', '#2a6aa8', '#f2c230'][i]} p={[-0.18, 0.6, 0]} s={[0.34, 0.06, 0.26]} r={[0, 0.3, 0]} />
        </group>)}
        <WindowUnit p={[2.6, 2.2, -1.86]} w={0.85} h={1.15} warm={false} curtain="#24503c" />
        <Toolbox p={[-1.7, 0, 0.2]} r={[0, 0.4, 0]} s={0.9} />
        <Fg f={f} left="#24503c" right="#c86a4e" />
      </Shell>;
    case 'warung':
      return <Shell wallId="wall-darkwood" wall={plankTex('#5a4028', '#4a3420')} floorId="floor-plankdark"
        floor={plankTex('#7a5636', '#6a4a2c')}>
        <Sign text="WARUNG KOPI" p={[0, 2.85, -1.82]} w={1.7} h={0.48} bg="#2c1e12" fg="#ffd98a" />
        <LampHang p={[-1.25, 3.15, -0.7]} f={f} /><LampHang p={[0, 3.25, -0.9]} f={f + 6} /><LampHang p={[1.25, 3.15, -0.7]} f={f + 12} />
        <group position={[2.3, 1.9, -1.8]}>
          <B c="#6a4a2c" p={[0, 0, 0]} s={[1.3, 0.07, 0.3]} />
          {[-0.42, -0.14, 0.14, 0.42].map((x, i) => <C key={i} c={['#fdf6e0', '#e85a7a', '#3f9a8c', '#f2c230'][i]}
            p={[x, 0.18, 0.03]} s={[0.1, 0.28, 0.1]} />)}
        </group>
        <Table p={[0, 0, -0.45]} w={1.7} c="#6a4a2c" h={0.68} />
        {[-0.42, 0.42].map((x, i) => <group key={i} position={[x, 0.76, -0.4]}>
          <C c="#fdf6e0" p={[0, 0, 0]} s={[0.11, 0.12, 0.11]} />
          <C c="#3a2412" p={[0, 0.065, 0]} s={[0.095, 0.02, 0.095]} />
          <Steam p={[0, 0.1, 0]} f={f + i * 5} n={4} big={0.55} />
        </group>)}
        <group position={[0.05, 0.82, -0.68]}>
          <S c="#8a8f9a" p={[0, 0, 0]} s={[0.17, 0.2, 0.17]} />
          <C c="#6e7280" p={[0.2, 0.08, 0]} s={[0.035, 0.3, 0.035]} r={[0, 0, -0.9]} />
          <Steam p={[0.3, 0.2, 0]} f={f} n={3} big={0.5} />
        </group>
        <WindowUnit p={[-2.45, 1.95, -1.86]} w={0.9} h={1.2} warm curtain="#a83a26" />
        <Fg f={f} left="#4a3420" right="#8c2e1e" />
      </Shell>;
    case 'teras':
      return <Shell wallId="wall-teras" wall={wallTex('#f7ecd2', '#e8d0a0', '#b85a32')} floorId="floor-terracotta"
        floor={floorTex('#c87a52', '#b86a42', '#8c4e30')}
        sky={['#4a9ad8', '#9fd0f0', '#ffe0b0']}>
        <Sign text="12" p={[1.55, 2.5, -1.82]} w={0.62} h={0.5} bg="#2c5a54" fg="#ffe9a0" />
        <WindowUnit p={[-2.2, 2.0, -1.86]} warm curtain="#3f9a8c" />
        <group position={[0.75, 0, -1.8]}>
          <B c="#6a4a2c" p={[0, 1.05, 0]} s={[0.95, 2.1, 0.1]} />
          <Glow c="#f2c230" p={[0.32, 1.05, 0.08]} s={0.05} />
        </group>
        {/* child bicycle + pump */}
        <Bicycle p={[0.35, 0, -0.55]} f={0} c="#c8432a" s={0.72} box={false} />
        <group position={[-0.18, 0, -0.15]}>
          <C c="#2a6aa8" p={[0, 0.42, 0]} s={[0.07, 0.84, 0.07]} />
          <B c="#3a2c1c" p={[0, 0.88 + Math.sin(f * 0.45) * 0.09, 0]} s={[0.42, 0.06, 0.08]} />
          <C c="#3a2c1c" p={[0.16, 0.3, 0.1]} s={[0.025, 0.6, 0.025]} r={[0.5, 0, -0.6]} />
        </group>
        <Plant p={[-2.1, 0, 0.3]} f={f} /><Plant p={[2.25, 0, 0.25]} f={f} pot="#2f7a72" />
        {[-2.4, -1.9, 1.95, 2.45].map((x, i) => <B key={i} c="#fdf6e0" p={[x, 0.32, 0.95]} s={[0.09, 0.64, 0.09]} />)}
        <Fg f={f} right="#c87a52" />
      </Shell>;
    case 'jembatan': {
      const px = -1.35 + 2.5 * t;
      return <OpenShell skyId="sky-sore" sky={['#4a8ac8', '#f2b878', '#ffd9a0']} floorId="floor-riverbank"
        floor={earthTex('#8a9a5e', '#6e7e4a')}>
        {/* river */}
        <mesh position={[0, 0.04, -0.55]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[11, 1.7]} /><meshBasicMaterial color="#2e8a9a" toneMapped={false} /></mesh>
        {Array.from({length: 9}, (_, i) => <B key={i} c="#bfe8f2"
          p={[-3.6 + i * 0.9 + Math.sin(f * 0.06 + i * 2) * 0.14, 0.07, -0.95 + (i % 3) * 0.42]} s={[0.5, 0.03, 0.09]} />)}
        {/* bamboo bridge deck + rails */}
        {Array.from({length: 11}, (_, i) => <C key={i} c={i % 2 ? '#c8a468' : '#b8924e'}
          p={[-2.0 + i * 0.4, 0.16, -0.3]} s={[0.09, 1.15, 0.09]} r={[Math.PI / 2, 0, 0]} />)}
        {[-0.85].map((z, i) => <group key={i}>
          <C c="#8a6a3a" p={[0, 0.78, z]} s={[0.045, 4.4, 0.045]} r={[0, 0, Math.PI / 2]} />
          {[-1.9, -0.65, 0.65, 1.9].map((x, k) => <C key={k} c="#8a6a3a" p={[x, 0.45, z]} s={[0.04, 0.75, 0.04]} />)}
        </group>)}
        {/* sawah beyond + bamboo grove */}
        <B c="#7ab84e" p={[2.9, 0.85, -2.6]} s={[3.4, 1.7, 0.5]} />
        <B c="#e8c85a" p={[-3.0, 0.75, -2.6]} s={[3.2, 1.5, 0.5]} />
        {[-1.95, -1.7, 1.85, 2.1].map((x, i) => <group key={i} position={[x, 0, -1.9]}>
          <C c="#3f8a4e" p={[0, 1.7, 0]} s={[0.07, 3.4, 0.07]} r={[0, 0, (i - 1.5) * 0.05]} />
          <S c="#2f7a4a" p={[0.15, 3.3, 0]} s={[0.55, 0.7, 0.5]} />
        </group>)}
        <Bicycle p={[px + 0.78, 0.18, -0.12]} f={lf} s={0.95} />
        <Glow c="#ffd98a" p={[1.55, 3.15, -3.2]} s={0.42} /><Glow c="#fff3c8" p={[1.55, 3.15, -3.15]} s={0.3} />
        <Birds f={f} y={4.0} />
        {[-2.2, 2.3].map((x, i) => <S key={i} c="#8a8f9a" p={[x, 0.16, 0.95]} s={[0.42, 0.3, 0.36]} />)}
      </OpenShell>; }
    case 'nah':
      return <OpenShell skyId="sky-senja" sky={['#5a4a8a', '#e87a4e', '#ffd9a0']} floorId="floor-sawah"
        floor={earthTex('#7ab84e', '#5e9638')}>
        <Glow c="#ffb36b" p={[-2.4, 2.5, -3.2]} s={0.55} /><Glow c="#ffe0b0" p={[-2.4, 2.5, -3.15]} s={0.38} />
        {/* padi rows swaying */}
        {Array.from({length: 26}, (_, i) => { const x = -3.4 + (i % 13) * 0.57, z = -2.3 + Math.floor(i / 13) * 0.85;
          return <group key={i} position={[x, 0, z]} rotation={[0, 0, Math.sin(f * 0.06 + i * 1.3) * 0.09]}>
            <C c="#5e9638" p={[0, 0.42, 0]} s={[0.035, 0.85, 0.035]} />
            <Cone c="#e8c85a" p={[0.07, 0.92, 0]} s={[0.09, 0.3, 0.09]} r={[0, 0, -0.4]} />
          </group>; })}
        {/* scarecrow + hut */}
        <group position={[2.15, 0, -1.7]}>
          <C c="#6a4a2c" p={[0, 0.85, 0]} s={[0.06, 1.7, 0.06]} />
          <B c="#6a4a2c" p={[0, 1.35, 0]} s={[1.05, 0.06, 0.06]} r={[0, 0, Math.sin(f * 0.05) * 0.06]} />
          <B c="#c8432a" p={[0, 1.12, 0.03]} s={[0.5, 0.62, 0.1]} />
          <S c="#e8d9b8" p={[0, 1.72, 0]} s={[0.2, 0.2, 0.18]} />
          <Cone c="#c8a468" p={[0, 1.92, 0]} s={[0.34, 0.2, 0.34]} />
        </group>
        <group position={[-2.5, 0, -2.0]}>
          <B c="#8a6a48" p={[0, 0.55, 0]} s={[1.15, 1.1, 0.8]} />
          <Cone c="#a8844e" p={[0, 1.45, 0]} s={[0.95, 0.75, 0.95]} />
        </group>
        <Foto p={[0.32, 0.92, 0.05]} s={[0.42, 0.52]} r={[0, -0.2, -0.08]} />
        <Bicycle p={[1.85, 0, 0.35]} f={0} s={0.9} />
        <Birds f={f} y={3.7} />
        <Fg f={f} left="#5e9638" right="#7ab84e" />
      </OpenShell>;
    case 'ketuk':
    case 'pintu': {
      const open = name === 'pintu';
      return <Shell wallId="wall-oldhouse" wall={plankTex('#a89880', '#94846c')} floorId="floor-yard"
        floor={earthTex('#8a7a52', '#6e603e')} sky={['#4a3a72', '#c85a4e', '#ffb36b']}>
        {/* thatch roof */}
        {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? '#a8844e' : '#96743e'}
          p={[-2.2 + i * 0.55, 3.62, -1.55]} s={[0.55, 0.09, 1.5]} r={[0.5, 0, 0]} />)}
        <group position={[0.55, 0, -1.72]}>
          <B c="#4a3420" p={[0, 1.18, -0.06]} s={[1.25, 2.45, 0.12]} />
          <B c="#6a4a2c" p={[open ? -0.62 : 0, 1.18, 0.03]} s={[1.05, 2.3, 0.09]} r={[0, open ? -0.85 : 0, 0]} />
          {[0.55, 1.18, 1.8].map((y, i) => <B key={i} c="#7a5636" p={[open ? -0.62 : 0, y, 0.09]} s={[0.95, 0.14, 0.04]} r={[0, open ? -0.85 : 0, 0]} />)}
          <Glow c="#f2c230" p={[open ? -0.25 : 0.38, 1.18, 0.12]} s={0.055} />
          {open && <mesh position={[0.1, 1.18, -0.02]}><planeGeometry args={[0.95, 2.3]} />
            <meshBasicMaterial color="#ffca7a" toneMapped={false} /></mesh>}
        </group>
        <WindowUnit p={[-1.9, 1.95, -1.86]} w={0.9} h={1.15} warm curtain="#8f6aa8" />
        {open && <LampOil p={[0.78, 0.92, -0.35]} f={f} s={1.15} />}
        <Bicycle p={[-1.95, 0, 0.3]} f={0} s={0.92} />
        <Tree p={[2.6, 0, -1.2]} f={f} s={0.95} leaf="#2c5a34" />
        <Plant p={[-2.35, 0, 0.35]} f={f} pot="#8c2e1e" />
        <Fg f={f} left="#6e603e" right="#8c2e1e" />
      </Shell>; }
    case 'radio':
      return <Shell wallId="wall-weave" wall={weaveTex} floorId="floor-mat"
        floor={floorTex('#c8a468', '#a83a26', '#7a4a22', 7)}>
        <Foto p={[-1.75, 2.25, -1.84]} s={[0.62, 0.78]} r={[0, 0, -0.03]} />
        <WindowUnit p={[2.25, 2.1, -1.86]} w={0.9} h={1.2} warm curtain="#8f6aa8" />
        <Table p={[0.3, 0, -0.62]} w={1.6} c="#6a4a2c" h={0.62} />
        <Radio p={[0.3, 0.98, -0.62]} f={f} on={0.25 + t * 0.75} s={1.12} />
        <LampOil p={[-1.35, 0.72, -0.5]} f={f} s={1.2} />
        <Table p={[-1.35, 0, -0.55]} w={0.8} c="#5a4028" h={0.6} />
        <Toolbox p={[-1.15, 0, 0.3]} r={[0, 0.35, 0]} />
        <LampHang p={[0.2, 3.2, -0.8]} f={f} />
        <Fg f={f} left="#a8844e" right="#8f6aa8" />
      </Shell>;
    case 'teh':
      return <Shell wallId="wall-weave" wall={weaveTex} floorId="floor-mat"
        floor={floorTex('#c8a468', '#a83a26', '#7a4a22', 7)}>
        <Foto p={[1.85, 2.3, -1.84]} s={[0.58, 0.72]} r={[0, 0, 0.04]} />
        <WindowUnit p={[-2.3, 2.1, -1.86]} w={0.9} h={1.2} warm curtain="#8f6aa8" />
        <Table p={[0, 0, -0.5]} w={1.8} c="#6a4a2c" h={0.62} />
        <group position={[-0.12, 0.78, -0.52]}>
          <S c="#3f7a72" p={[0, 0, 0]} s={[0.2, 0.23, 0.2]} />
          <C c="#2c5a54" p={[0.24, 0.1, 0]} s={[0.04, 0.34, 0.04]} r={[0, 0, -0.95]} />
          <Steam p={[0.36, 0.22, 0]} f={f} n={4} big={0.6} />
        </group>
        {[-0.55, 0.5].map((x, i) => <group key={i} position={[x, 0.7, -0.38]}>
          <C c="#fdf6e0" p={[0, 0, 0]} s={[0.12, 0.13, 0.12]} />
          <C c="#a85a2a" p={[0, 0.07, 0]} s={[0.1, 0.02, 0.1]} />
          <Steam p={[0, 0.11, 0]} f={f + i * 6} n={4} big={0.55} />
        </group>)}
        <Radio p={[1.85, 0.92, -0.85]} f={f} on={1} s={0.85} />
        <Table p={[1.85, 0, -0.85]} w={1.1} c="#5a4028" h={0.58} />
        <LampOil p={[-1.7, 0.66, -0.45]} f={f} />
        <Fg f={f} left="#a8844e" right="#8f6aa8" />
      </Shell>;
    case 'amplop': {
      const ex = -0.12 + (t < 0.45 ? t * 0.5 : 0.225 - (t - 0.45) * 0.75);
      return <OpenShell skyId="sky-malam-awal" sky={['#2c2c54', '#7a4a72', '#e87a4e', true]} floorId="floor-yard2"
        floor={earthTex('#6e7e4a', '#55663a')}>
        <Tree p={[-2.5, 0, -1.5]} f={f} s={1.05} leaf="#24492c" />
        <group position={[2.1, 0, -1.85]}>
          <B c="#94846c" p={[0, 1.15, 0]} s={[1.9, 2.3, 0.18]} />
          <Cone c="#96743e" p={[0, 2.75, 0]} s={[1.5, 0.95, 1.1]} />
          <mesh position={[-0.35, 1.15, 0.12]}><planeGeometry args={[0.7, 1.7]} />
            <meshBasicMaterial color="#ffca7a" toneMapped={false} /></mesh>
        </group>
        {[-2.4, -1.6, -0.8, 0.8, 1.6, 2.4].map((x, i) => <B key={i} c="#8a6a48" p={[x, 0.48, -1.35]} s={[0.1, 0.96, 0.08]} />)}
        <B c="#7a5a36" p={[0, 0.78, -1.35]} s={[5.4, 0.09, 0.07]} />
        <Toolbox p={[0.15, 0, -0.05]} r={[0, -0.25, 0]} s={1.1} />
        <Envelope p={[ex, 0.95, -0.28]} s={0.85} />
        <group position={[0.66, 0.5, -0.15]} scale={[0.78, 0.78, 0.78]} rotation={[0, 0, t > 0.72 ? Math.sin(f * 0.2) * 0.08 : 0]}>
          <S c="#e8d9b0" p={[0, 0, 0]} s={[0.3, 0.36, 0.26]} />
          <Cone c="#c8432a" p={[0, 0.4, 0]} s={[0.16, 0.24, 0.16]} />
          <Sign text="BEKAL" p={[0, 0.02, 0.27]} w={0.44} h={0.16} bg="#e8d9b0" fg="#7a4a22" />
        </group>
        <LampOil p={[-1.55, 0.55, 0.25]} f={f} s={1.25} />
        <Bicycle p={[2.15, 0, 0.4]} f={0} s={0.9} box={false} />
        <Fg f={f} left="#55663a" right="#8c2e1e" />
      </OpenShell>; }
    case 'pulang': {
      const px = -0.95 + 2.2 * t;
      return <OpenShell skyId="sky-malam" sky={['#161c3e', '#2c3558', '#7a4a5e', true]} floorId="floor-yard2"
        floor={earthTex('#5e6e42', '#48563a')}>
        <Glow c="#fdf6d8" p={[2.6, 3.9, -3.2]} s={0.3} /><Glow c="#2c3558" p={[2.75, 4.0, -3.15]} s={0.24} />
        <group position={[-2.15, 0, -1.85]}>
          <B c="#94846c" p={[0, 1.15, 0]} s={[2.0, 2.3, 0.18]} />
          <Cone c="#96743e" p={[0, 2.75, 0]} s={[1.6, 0.95, 1.1]} />
          <mesh position={[0.35, 1.15, 0.12]}><planeGeometry args={[0.75, 1.75]} />
            <meshBasicMaterial color="#ffca7a" toneMapped={false} /></mesh>
          <LampOil p={[0.95, 1.0, 0.35]} f={f} s={1.1} />
        </group>
        <Tree p={[2.55, 0, -1.4]} f={f} s={1.0} leaf="#1e3e26" />
        {[-0.6, 0.2, 1.0, 1.8].map((x, i) => <B key={i} c="#7a5a36" p={[x, 0.45, -1.3]} s={[0.1, 0.9, 0.08]} />)}
        <B c="#6a4a2c" p={[0.6, 0.74, -1.3]} s={[3.2, 0.09, 0.07]} />
        <Bicycle p={[px + 0.78, 0, -0.08]} f={lf} s={0.95} />
        <group position={[px + 1.28, 0.78, 0.12]}>
          <S c="#e8d9b0" p={[0, 0, 0]} s={[0.24, 0.28, 0.2]} />
          <Cone c="#c8432a" p={[0, 0.32, 0]} s={[0.13, 0.2, 0.13]} />
        </group>
        {Array.from({length: 8}, (_, i) => <Glow key={i} c="#ffe9a0"
          p={[-2.4 + R(i + 8) * 4.8, 0.7 + R(i + 20) * 1.3 + Math.sin(f * 0.09 + i * 2) * 0.08, -0.9 + R(i + 4) * 0.9]}
          s={0.028 + 0.014 * Math.sin(f * 0.25 + i * 1.7)} />)}
        <Fg f={f} left="#48563a" right="#6e603e" />
      </OpenShell>; }
    default:
      return <Shell wallId="wall-brick" wall={brickTex} floorId="floor-concrete" floor={floorTex('#b8b0a2', '#a2988a', '#7a7264')}>
        <Fg f={f} />
      </Shell>;
  }
};
export const SetAfter: React.FC<P> = () => null;
