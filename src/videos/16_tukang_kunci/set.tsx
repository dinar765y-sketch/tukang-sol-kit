// Set: one shared stage redressed per shot — teal/orange key shop + gang day vs deep-blue night
// at grandma's old house (big brown door, brass lock plate) vs warm interior; dawn gold closing.
// Dense layered sets, legible in-scene lettering kept inside frame (TUKANG KUNCI, No. 9, JANGAN DIBUKA,
// TOK TOK TOK, POS POLISI, rule sign), foreground props every shot, secondary motion every shot:
// hanging keys sway, porch-lamp flicker, rain, laundry, clock pendulum, teapot steam, cat tail, knock bursts.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '16_tukang_kunci/vo_track.mp3', bed: null};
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
const sm = (t: number) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };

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
    if (v > 0.86) { g.fillStyle = 'rgba(10,10,30,.25)'; g.fillRect(x + bw * 0.2, y + bh * 0.3, bw * 0.4, bh * 0.35); }
  }
};
const wallpaper = (g: G, w: number, h: number) => {
  g.fillStyle = '#e8a34c'; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 64) { g.fillStyle = x % 128 ? '#dd9438' : '#f0b05a'; g.fillRect(x, 0, 32, h); }
  g.fillStyle = 'rgba(255,244,214,.5)';
  for (let y = 40; y < h; y += 92) for (let x = 32; x < w; x += 64) { g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); g.beginPath(); g.arc(x + 14, y + 14, 4, 0, 7); g.fill(); }
  g.fillStyle = '#8a4a22'; g.fillRect(0, h * 0.84, w, h * 0.16);
};
const skyNight = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#101a3e'); gr.addColorStop(0.6, '#1d2c5e'); gr.addColorStop(1, '#2c4076');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(255,250,220,${0.35 + R(i) * 0.65})`; g.beginPath(); g.arc(R(i + 3) * w, R(i + 21) * h * 0.85, 1 + R(i + 7) * 2.4, 0, 7); g.fill(); }
};
const skyDay = (dawn: boolean) => (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h);
  if (dawn) { gr.addColorStop(0, '#7fb2e8'); gr.addColorStop(0.55, '#f2c98a'); gr.addColorStop(1, '#f7e3b0'); }
  else { gr.addColorStop(0, '#4aa3e8'); gr.addColorStop(0.6, '#8ecdf2'); gr.addColorStop(1, '#cdeef7'); }
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.92)';
  for (let i = 0; i < 7; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.4, s = 34 + R(i + 7) * 60;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.34, 0, 0, 7); g.fill(); } }
};
const tiles = (c1: string, c2: string, line: string, n = 10) => (g: G, w: number, h: number) => {
  const tw = w / n, th = h / Math.round(n * h / w);
  for (let y = 0; y * th < h; y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? c1 : c2; g.fillRect(x * tw, y * th, tw, th);
    g.fillStyle = `rgba(0,0,0,${R(x * 13 + y * 29) * 0.12})`; g.fillRect(x * tw, y * th, tw, th); }
  g.strokeStyle = line; g.lineWidth = 3;
  for (let x = 0; x <= n; x++) { g.beginPath(); g.moveTo(x * tw, 0); g.lineTo(x * tw, h); g.stroke(); }
  for (let y = 0; y <= h / th; y++) { g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
};
const streetTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#2c3350'; g.fillRect(0, 0, w, h);
  const tw = w / 8, th = h / 6;
  for (let y = 0; y < 6; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? '#323a5c' : '#28304c'; g.fillRect(x * tw + 3, y * th + 3, tw - 6, th - 6); }
  for (let i = 0; i < 200; i++) { g.fillStyle = `rgba(180,200,255,${R(i) * 0.1})`; g.fillRect(R(i + 2) * w, R(i + 70) * h, 3, 3); }
};
// ---------- shared props ----------
const Sparkles: React.FC<{p: V; f: number; n?: number; s?: number}> = ({p, f, n = 6, s = 0.16}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => { const a = i * 2.4 + f * 0.06, rr = s * (0.6 + 0.4 * Math.sin(f * 0.14 + i * 1.7));
    return <Glow key={i} c="#ffe9a0" p={[Math.cos(a) * rr, Math.sin(a * 1.3) * rr * 0.8, 0.05]} s={0.018 + 0.012 * Math.abs(Math.sin(f * 0.2 + i))} />; })}
</group>);
/** big golden key; sway = hanging swing, spin = turning in a lock */
const KeyProp: React.FC<{p: V; f: number; s?: number; sway?: number; spin?: boolean; r?: number}> = ({p, f, s = 1, sway = 0, spin = false, r = 0}) => (
  <group position={p} rotation={[0, 0, r + sway * Math.sin(f * 0.09 + p[0] * 3) + (spin ? Math.sin(f * 0.24) * 0.5 : 0)]} scale={[s, s, s]}>
    <Tor c="#e8bc4a" p={[0, 0.22, 0]} s={0.13} />
    <Tor c="#f7d774" p={[0, 0.22, 0.015]} s={0.095} />
    <B c="#e8bc4a" p={[0, -0.08, 0]} s={[0.07, 0.42, 0.05]} />
    <B c="#d8a838" p={[0.08, -0.2, 0]} s={[0.1, 0.07, 0.05]} />
    <B c="#d8a838" p={[0.08, -0.31, 0]} s={[0.1, 0.07, 0.05]} />
    <Glow c="#ffdf80" p={[0, 0.22, 0.06]} s={0.035} />
  </group>);
/** giant brass lock plate with keyhole + inserted turning key — the story's hero prop */
const LockPlate: React.FC<{p: V; f: number; s?: number}> = ({p, f, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <B c="#8a6a2a" p={[0, 0, -0.05]} s={[0.52, 0.72, 0.09]} />
  <B c="#c89a3a" p={[0, 0, 0]} s={[0.44, 0.64, 0.06]} />
  <C c="#2a1f1a" p={[0, 0.1, 0.05]} s={[0.09, 0.05, 0.09]} r={[Math.PI / 2, 0, 0]} />
  <B c="#2a1f1a" p={[0, -0.04, 0.05]} s={[0.07, 0.18, 0.04]} />
  {[[-0.17, 0.26], [0.17, 0.26], [-0.17, -0.26], [0.17, -0.26]].map(([x, y], i) => <Glow key={i} c="#ffe9a0" p={[x, y, 0.05]} s={0.028} />)}
  <KeyProp p={[0.02, 0.1, 0.16]} f={f} s={0.85} spin r={-1.35} />
  <Sparkles p={[0, 0.15, 0.12]} f={f} n={5} s={0.3} />
</group>);
const Toolbox: React.FC<{p: V; r?: number; s?: number}> = ({p, r = 0, s = 1}) => (<group position={p} rotation={[0, r, 0]} scale={[s, s, s]}>
  <B c="#c8432a" p={[0, 0, 0]} s={[0.78, 0.42, 0.44]} />
  <B c="#a8382e" p={[0, 0.24, 0]} s={[0.82, 0.1, 0.48]} />
  <Tor c="#3a2c1c" p={[0, 0.42, 0]} s={0.2} />
  <B c="#f2c230" p={[0, 0.02, 0.24]} s={[0.16, 0.14, 0.04]} />
  <KeyProp p={[-0.24, 0.05, 0.26]} f={0} s={0.55} r={0.4} />
  <C c="#6e7280" p={[0.3, 0.36, 0.1]} s={[0.035, 0.4, 0.035]} r={[0, 0, 0.5]} />
  <B c="#2f6f73" p={[0.42, 0.5, 0.1]} s={[0.09, 0.16, 0.09]} r={[0, 0, 0.5]} />
</group>);
const MoneyStack: React.FC<{p: V; f: number}> = ({p, f}) => (<group position={p} rotation={[0, 0, Math.sin(f * 0.12) * 0.05]}>
  {[0, 1, 2, 3].map((i) => <B key={i} c={i % 2 ? '#7ac74f' : '#5da83e'} p={[(i % 2) * 0.03 - 0.015, i * 0.055, 0]} s={[0.52, 0.05, 0.3]} r={[0, (i - 1.5) * 0.09, 0]} />)}
  <B c="#f2c230" p={[0, 0.09, 0]} s={[0.14, 0.24, 0.32]} />
  <Glow c="#d8ffb0" p={[0.18, 0.26, 0.1]} s={0.04} />
  <Sparkles p={[0, 0.18, 0.1]} f={f} n={4} s={0.3} />
</group>);
const Envelope: React.FC<{p: V; f: number; r?: number; s?: number}> = ({p, f, r = 0, s = 1}) => (<group position={p} rotation={[0, 0, r + Math.sin(f * 0.1) * 0.04]} scale={[s, s, s]}>
  <B c="#fdf6e0" p={[0, 0, 0]} s={[0.72, 0.46, 0.05]} />
  <B c="#e8d9b0" p={[0, 0.14, 0.035]} s={[0.72, 0.18, 0.02]} r={[0, 0, 0]} />
  <Sign text="PENSIUN" p={[0, -0.05, 0.045]} w={0.6} h={0.2} bg="#fdf6e0" fg="#b3261e" />
  <Glow c="#f2c230" p={[0.3, 0.16, 0.05]} s={0.045} />
</group>);
const KnockBursts: React.FC<{p: V; f: number}> = ({p, f}) => {
  const u = (f % 42) / 42, burst = u < 0.45 ? Math.pow(Math.abs(Math.sin(u / 0.45 * Math.PI * 3)), 0.6) : 0;
  return (<group position={p}>
    {[0, 1, 2, 3, 4, 5].map((i) => { const a = i / 6 * Math.PI * 2 + 0.4;
      return <B key={i} c="#ffe9a0" p={[Math.cos(a) * (0.22 + burst * 0.14), Math.sin(a) * (0.22 + burst * 0.14), 0.05]} s={[0.2 * burst + 0.02, 0.045, 0.03]} r={[0, 0, a]} />; })}
    <Glow c="#fff3c8" p={[0, 0, 0.06]} s={0.05 + burst * 0.06} />
  </group>);
};
const SoundArcs: React.FC<{p: V; f: number}> = ({p, f}) => (<group position={p}>
  {[0, 1, 2].map((i) => { const u = ((f * 0.02 + i * 0.33) % 1);
    return <Tor key={i} c="#bfe4ff" p={[0, 0, 0.05]} s={0.08 + u * 0.17} />; })}
</group>);
const Rain: React.FC<{f: number}> = ({f}) => (<group>
  {Array.from({length: 42}, (_, i) => { const x = -3.4 + R(i * 3) * 6.8, y = 3.6 - ((f * 0.09 + R(i * 7) * 3.6) % 3.6);
    return <B key={i} c="#9fc4e8" p={[x, y, -0.9 - R(i) * 0.8]} s={[0.016, 0.3, 0.016]} r={[0, 0, 0.18]} />; })}
</group>);
const LampPost: React.FC<{p: V; f: number; lit?: boolean}> = ({p, f, lit = true}) => {
  const flick = lit ? 0.85 + 0.15 * Math.sin(f * 0.7) * Math.sin(f * 0.23) : 0;
  return (<group position={p}>
    <C c="#1e2438" p={[0, 1.25, 0]} s={[0.05, 2.5, 0.05]} />
    <C c="#1e2438" p={[0, 0.06, 0]} s={[0.16, 0.12, 0.16]} />
    <Cone c="#1e2438" p={[0, 2.72, 0]} s={[0.24, 0.22, 0.24]} />
    {lit && <><Glow c="#ffd98a" p={[0, 2.52, 0]} s={0.14 * flick + 0.03} /><Glow c="#fff3c8" p={[0, 2.52, 0.06]} s={0.07 * flick + 0.02} /></>}
  </group>);
};
const WindowUnit: React.FC<{p: V; w?: number; h?: number; warm?: boolean; curtain?: string}> = ({p, w = 1.15, h = 1.45, warm = true, curtain = '#c8432a'}) => (<group position={p}>
  <B c="#3a2c1c" p={[0, 0, -0.04]} s={[w + 0.16, h + 0.16, 0.1]} />
  <mesh position={[0, 0, 0.02]}><planeGeometry args={[w, h]} /><meshBasicMaterial color={warm ? '#ffca7a' : '#9fc4e8'} toneMapped={false} /></mesh>
  <B c="#3a2c1c" p={[0, 0, 0.05]} s={[0.06, h, 0.05]} />
  <B c="#3a2c1c" p={[0, 0, 0.05]} s={[w, 0.06, 0.05]} />
  {[-1, 1].map((s) => <B key={s} c={curtain} p={[s * (w / 2 - 0.11), 0.08, 0.07]} s={[0.22, h - 0.12, 0.04]} />)}
  <B c="#5a4028" p={[0, -h / 2 - 0.07, 0.1]} s={[w + 0.34, 0.09, 0.3]} />
  {[-0.34, 0.34].map((x, i) => <group key={i} position={[x, -h / 2 + 0.02, 0.14]}>
    <C c="#b85a32" p={[0, 0, 0]} s={[0.09, 0.13, 0.09]} />
    <S c="#2f7a4a" p={[0, 0.13, 0]} s={[0.13, 0.1, 0.13]} />
    <Glow c="#e85a7a" p={[0.07, 0.18, 0.06]} s={0.035} /><Glow c="#f2c230" p={[-0.07, 0.16, 0.06]} s={0.03} />
  </group>)}
</group>);
const Crates: React.FC<{p: V}> = ({p}) => (<group position={p}>
  <B c="#8a6a48" p={[0, 0.3, 0]} s={[0.62, 0.6, 0.55]} r={[0, 0.15, 0]} />
  <B c="#75582e" p={[0.1, 0.85, -0.05]} s={[0.5, 0.48, 0.45]} r={[0, -0.2, 0]} />
  <C c="#3a5a6e" p={[-0.55, 0.36, 0.1]} s={[0.27, 0.72, 0.27]} />
  <C c="#2c4656" p={[-0.55, 0.75, 0.1]} s={[0.29, 0.06, 0.29]} />
</group>);
const Plant: React.FC<{p: V; f: number; s?: number}> = ({p, f, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <C c="#b85a32" p={[0, 0.2, 0]} s={[0.24, 0.4, 0.24]} />
  <S c="#2f7a4a" p={[Math.sin(f * 0.05 + p[0]) * 0.03, 0.62, 0]} s={[0.36, 0.42, 0.36]} />
  <S c="#3f9a5a" p={[0.2, 0.45, 0.1]} s={[0.24, 0.26, 0.24]} />
  <Glow c="#e85a7a" p={[0.22, 0.78, 0.2]} s={0.055} /><Glow c="#f2c230" p={[-0.2, 0.7, 0.2]} s={0.05} />
</group>);
const Cat: React.FC<{p: V; f: number}> = ({p, f}) => (<group position={p}>
  <S c="#e88a3a" p={[0, 0, 0]} s={[0.2, 0.15, 0.15]} />
  <S c="#e88a3a" p={[0.17, 0.13, 0]} s={[0.12, 0.11, 0.11]} />
  <Cone c="#e88a3a" p={[0.12, 0.26, 0.05]} s={[0.05, 0.1, 0.05]} />
  <Cone c="#e88a3a" p={[0.22, 0.26, -0.05]} s={[0.05, 0.1, 0.05]} />
  <Glow c="#2f7a4a" p={[0.27, 0.14, 0.05]} s={0.022} /><Glow c="#2f7a4a" p={[0.27, 0.14, -0.05]} s={0.022} />
  <C c="#d87a2e" p={[-0.24, 0.12, 0]} s={[0.03, 0.36, 0.03]} r={[0, 0, 0.7 + Math.sin(f * 0.09) * 0.2]} />
</group>);
const StreetFloor: React.FC<{day?: boolean}> = ({day = false}) => (<group>
  <Tex id={day ? 'street-day' : 'street-night'} p={[0, 0.01, 0.6]} s={[9, 5.4]} r={[-Math.PI / 2, 0, 0]} draw={day ? tiles('#b8a888', '#a89878', '#8a7a5e', 9) : streetTex} />
  <B c={day ? '#8a7a5e' : '#232c4a'} p={[0, 0.05, -1.55]} s={[9, 0.1, 0.5]} />
</group>);
const MoonStars: React.FC = () => (<group>
  <Glow c="#fdf6d8" p={[2.35, 3.85, -3.3]} s={0.34} />
  <Glow c="#fffbe8" p={[2.28, 3.92, -3.25]} s={0.27} />
</group>);
/** grandma's big brown door (centre x=0.55 in DoorSet); ajar = warm light spilling out */
const BigDoor: React.FC<{p: V; ajar?: boolean; sign?: string; signBg?: string}> = ({p, ajar = false, sign, signBg = '#f2c230'}) => (<group position={p}>
  <B c="#3a2c1c" p={[0, 1.25, -0.06]} s={[1.35, 2.6, 0.14]} />
  {ajar && <mesh position={[0.28, 1.22, 0.02]}><planeGeometry args={[0.5, 2.35]} /><meshBasicMaterial color="#ffca7a" toneMapped={false} /></mesh>}
  <group position={[-0.55, 0, 0.05]} rotation={[0, ajar ? -0.55 : 0, 0]}>
    <B c="#6e4526" p={[0.55, 1.22, 0]} s={[1.1, 2.44, 0.1]} />
    <B c="#7d5230" p={[0.55, 1.78, 0.06]} s={[0.82, 0.95, 0.04]} />
    <B c="#7d5230" p={[0.55, 0.62, 0.06]} s={[0.82, 0.95, 0.04]} />
    <B c="#5a3616" p={[0.55, 1.78, 0.09]} s={[0.62, 0.75, 0.03]} />
    <B c="#5a3616" p={[0.55, 0.62, 0.09]} s={[0.62, 0.75, 0.03]} />
    <Glow c="#f2c230" p={[0.98, 1.18, 0.1]} s={0.06} />
    <B c="#c89a3a" p={[0.98, 0.98, 0.08]} s={[0.14, 0.24, 0.04]} />
  </group>
  <Sign text="No. 9" p={[0, 2.78, 0.06]} w={0.72} h={0.36} bg="#f2c230" fg="#3a2c1c" />
  {sign && <Sign text={sign} p={[0, 2.28, 0.14]} w={0.98} h={0.42} bg={signBg} fg="#fff4d6" r={[0, 0, -0.04]} />}
  <B c="#8a7a5e" p={[0, 0.06, 0.32]} s={[1.6, 0.12, 0.7]} />
</group>);
const HangingKeys: React.FC<{p: V; f: number; n?: number}> = ({p, f, n = 5}) => (<group position={p}>
  <B c="#5a4028" p={[0, 0.32, 0]} s={[n * 0.34, 0.07, 0.07]} />
  {Array.from({length: n}, (_, i) => <KeyProp key={i} p={[(i - (n - 1) / 2) * 0.34, -0.05, 0.05]} f={f + i * 13} s={0.8} sway={0.16} />)}
</group>);
// ---------- sets ----------
const DoorSet: React.FC<{f: number; night?: boolean; ajar?: boolean; plate?: boolean; rain?: boolean; doorSign?: string; doorSignBg?: string; bubble?: string; bubbleP?: V; knock?: V; sound?: boolean; money?: V; bigKey?: V; toolbox?: boolean}> =
({f, night = true, ajar = false, plate = false, rain = false, doorSign, doorSignBg, bubble, bubbleP = [-1.15, 2.5, -1.2], knock, sound = false, money, bigKey, toolbox = true}) => (<group>
  <Tex id={night ? 'sky-night' : 'sky-day'} p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={night ? skyNight : skyDay(false)} basic />
  {night ? <MoonStars /> : <><Glow c="#ffd98a" p={[2.6, 3.6, -3.3]} s={0.42} /><Glow c="#fff3c8" p={[2.6, 3.6, -3.25]} s={0.3} /></>}
  <Tex id={night ? 'brick-door-night' : 'brick-door-day'} p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={brick(night ? '#5e4454' : '#b87a5e', night ? '#46303e' : '#96604a')} />
  <B c={night ? '#38222e' : '#7a4a3a'} p={[0, 4.22, -1.9]} s={[8.6, 0.26, 0.5]} />
  <BigDoor p={[0.55, 0, -1.82]} ajar={ajar} sign={doorSign} signBg={doorSignBg} />
  <WindowUnit p={[-1.85, 2.0, -1.86]} w={1.05} h={1.35} warm curtain="#e85a7a" />
  <WindowUnit p={[2.55, 2.85, -1.88]} w={0.75} h={0.95} warm={night} curtain="#2f6f73" />
  {/* porch lamp flicker beside door */}
  <group position={[1.55, 2.45, -1.7]}>
    <B c="#1e2438" p={[0, 0.22, 0]} s={[0.05, 0.3, 0.05]} />
    <Cone c="#1e2438" p={[0, 0.05, 0]} s={[0.2, 0.18, 0.2]} />
    <Glow c="#ffd98a" p={[0, -0.08, 0.05]} s={0.11 + 0.03 * Math.sin(f * 0.8) * Math.sin(f * 0.31)} />
  </group>
  {plate && <LockPlate p={[0.42, 0.88, -0.72]} f={f} s={1.0} />}
  {sound && <SoundArcs p={[0.42, 1.0, -0.45]} f={f} />}
  {knock && <KnockBursts p={knock} f={f} />}
  {money && <MoneyStack p={money} f={f} />}
  {bigKey && <><KeyProp p={bigKey} f={f} s={1.5} sway={0.1} /><Sparkles p={bigKey} f={f} n={7} s={0.34} /></>}
  {bubble && <Sign text={bubble} p={bubbleP} w={bubble.length > 6 ? 1.35 : 0.8} h={0.5} bg="#fdf6e0" fg="#b3261e" r={[0, 0, -0.05]} />}
  {rain && <Rain f={f} />}
  {/* foreground: fence ends, plants, toolbox, puddle */}
  {[-2.6, -2.25, 2.35, 2.7].map((x, i) => <B key={i} c="#5a4028" p={[x, 0.42, 0.55]} s={[0.12, 0.85, 0.08]} />)}
  <B c="#6e5232" p={[-2.42, 0.62, 0.55]} s={[0.85, 0.09, 0.07]} />
  <B c="#6e5232" p={[2.52, 0.62, 0.55]} s={[0.85, 0.09, 0.07]} />
  <Plant p={[-1.7, 0, 0.35]} f={f} s={1.15} />
  <Plant p={[1.8, 0, 0.3]} f={f + 20} />
  {toolbox && <Toolbox p={[-0.88, 0.19, 0.42]} r={0.3} s={0.85} />}
  {night && <mesh position={[0.9, 0.03, 0.5]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.55, 24]} /><meshBasicMaterial color="#4a6aa8" transparent opacity={0.4} toneMapped={false} /></mesh>}
  <LampPost p={[-3.1, 0, -0.7]} f={f} lit={night} />
  <StreetFloor day={!night} />
</group>);
const ShopSet: React.FC<{f: number; dawn?: boolean; rule?: boolean; liftToolbox?: number}> = ({f, dawn = false, rule = false, liftToolbox}) => (<group>
  <Tex id={dawn ? 'sky-dawn' : 'sky-day'} p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={skyDay(dawn)} basic />
  <Glow c="#ffd98a" p={[2.6, 3.6, -3.3]} s={0.42} /><Glow c="#fff3c8" p={[2.6, 3.6, -3.25]} s={0.3} />
  <Tex id="brick-shop" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={brick('#2f7a7e', '#1f565a')} />
  <B c="#173e42" p={[0, 4.22, -1.9]} s={[8.6, 0.26, 0.5]} />
  <Sign text="TUKANG KUNCI" p={[0, 3.55, -1.78]} w={2.7} h={0.6} bg="#b3261e" fg="#ffe9a0" />
  <Sign text="DUPLIKAT • BUKA PINTU" p={[0, 3.05, -1.8]} w={2.5} h={0.4} bg="#f2c230" fg="#5a3616" />
  {rule && <Sign text="KUNCI HANYA DIBUKA|UNTUK PEMILIKNYA" p={[0.1, 1.92, -1.72]} w={2.3} h={0.85} bg="#fdf6e0" fg="#b3261e" />}
  {/* shop window with key board */}
  <group position={[-1.7, 1.55, -1.82]}>
    <B c="#3a2c1c" p={[0, 0, -0.05]} s={[1.7, 1.7, 0.12]} />
    <mesh position={[0, 0, 0.03]}><planeGeometry args={[1.5, 1.5]} /><meshBasicMaterial color="#ffe2a8" toneMapped={false} /></mesh>
    <HangingKeys p={[0, 0.42, 0.12]} f={f} n={4} />
    <HangingKeys p={[0, -0.28, 0.12]} f={f + 30} n={4} />
    <Glass p={[0, 0, 0.2]} s={[1.5, 1.5, 0.03]} o={0.13} />
  </group>
  {/* awning stripes */}
  {Array.from({length: 7}, (_, i) => <B key={i} c={i % 2 ? '#f4ead6' : '#e88a2a'} p={[-2.6 + i * 0.44, 2.62, -1.42]} s={[0.44, 0.05, 0.85]} r={[0.42, 0, 0]} />)}
  {/* shop door right */}
  <group position={[2.15, 0, -1.84]}>
    <B c="#4a2c1c" p={[0, 1.12, 0]} s={[1.0, 2.24, 0.12]} />
    <Glass p={[0, 1.5, 0.08]} s={[0.68, 1.1, 0.04]} o={0.35} c="#ffe2a8" />
    <Glow c="#f2c230" p={[-0.34, 1.02, 0.1]} s={0.045} />
  </group>
  {!rule && <HangingKeys p={[1.15, 2.15, -1.55]} f={f + 9} n={3} />}
  {/* workbench foreground with tools + padlocks */}
  <group position={[1.75, 0, 0.25]}>
    <B c="#7a4a22" p={[0, 0.62, 0]} s={[1.5, 0.09, 0.62]} />
    {[[-0.62, -0.2], [0.62, -0.2], [-0.62, 0.2], [0.62, 0.2]].map(([x, z], i) => <B key={i} c="#5a3616" p={[x, 0.3, z]} s={[0.08, 0.6, 0.08]} />)}
    {[-0.45, -0.1, 0.28].map((x, i) => <group key={i} position={[x, 0.78, 0.05]}>
      <B c={['#c8432a', '#2f6f73', '#f2c230'][i]} p={[0, 0, 0]} s={[0.24, 0.26, 0.12]} />
      <Tor c="#6e7280" p={[0, 0.2, 0]} s={0.11} />
    </group>)}
    <KeyProp p={[0.58, 0.85, 0.12]} f={f} s={0.7} sway={0.12} />
  </group>
  {liftToolbox !== undefined
    ? <Toolbox p={[-0.68, 0.16 + liftToolbox * 0.8, -0.42]} r={0.12} s={0.7} />
    : <Toolbox p={[-1.7, 0.22, 0.2]} r={-0.25} />}
  <Plant p={[-2.6, 0, 0.3]} f={f} s={1.1} />
  <Crates p={[2.75, 0, -0.9]} />
  <LampPost p={[-3.15, 0, -0.7]} f={f} lit={false} />
  <StreetFloor day />
</group>);
const GangSet: React.FC<{f: number; night?: boolean; posPolisi?: boolean; toolboxX?: number}> = ({f, night = false, posPolisi = false, toolboxX}) => (<group>
  <Tex id={night ? 'sky-night' : 'sky-day'} p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={night ? skyNight : skyDay(false)} basic />
  {night ? <MoonStars /> : <><Glow c="#ffd98a" p={[-2.6, 3.65, -3.3]} s={0.42} /><Glow c="#fff3c8" p={[-2.6, 3.65, -3.25]} s={0.3} /></>}
  <Tex id={night ? 'brick-gang-night' : 'brick-gang-day'} p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={brick(night ? '#37406a' : '#c88a5e', night ? '#20294a' : '#a86e46')} />
  <B c={night ? '#1a213e' : '#7a4a3a'} p={[0, 4.22, -1.9]} s={[8.6, 0.26, 0.5]} />
  <Sign text="GANG|MELATI" p={[-2.15, 2.9, -1.82]} w={1.05} h={0.95} bg="#2f6f73" fg="#fff4d6" />
  <Sign text={posPolisi ? 'POS POLISI' : 'TUKANG KUNCI →'} p={[1.3, 3.3, -1.8]} w={1.9} h={0.5} bg={posPolisi ? '#26324e' : '#b3261e'} fg="#ffe9a0" />
  <WindowUnit p={[-2.5, 1.45, -1.86]} w={0.95} h={1.25} warm={night} curtain="#f2c230" />
  <BigDoor p={[1.55, 0, -1.84]} />
  <WindowUnit p={[3.0, 2.9, -1.88]} w={0.7} h={0.9} warm={night} curtain="#e85a7a" />
  {/* laundry line swaying */}
  <B c="#cfd6ee" p={[-0.6, 3.35, -1.6]} s={[3.4, 0.025, 0.025]} />
  {[-1.9, -1.05, -0.2].map((x, i) => <B key={i} c={['#e8e2d4', '#c8432a', '#3f9a8c'][i]} p={[x, 3.02 + Math.sin(f * 0.07 + i * 1.8) * 0.035, -1.6]} s={[0.66, 0.62, 0.03]} r={[0, 0, Math.sin(f * 0.07 + i) * 0.07]} />)}
  {toolboxX !== undefined && <Toolbox p={[toolboxX, 0.42, 0.02]} r={0.15} />}
  <Crates p={[-2.55, 0, 0.1]} />
  <Plant p={[2.65, 0, 0.35]} f={f} s={1.15} />
  <Cat p={[-2.35, 1.32, -0.05]} f={f} />
  <LampPost p={[0.1, 0, -1.15]} f={f} lit={night} />
  {night && <Rain f={f} />}
  <StreetFloor day={!night} />
</group>);
const InsideSet: React.FC<{f: number; knock?: boolean; envelope?: V}> = ({f, knock = false, envelope}) => (<group>
  <Tex id="wallpaper" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallpaper} />
  <Tex id="inside-floor" p={[0, 0.01, 0.6]} s={[9, 5.4]} r={[-Math.PI / 2, 0, 0]} draw={tiles('#b85a32', '#e8c898', '#8a4a22', 9)} />
  <WindowUnit p={[-2.55, 2.4, -1.86]} w={1.05} h={1.3} warm={false} curtain="#e85a7a" />
  {/* inside of the big door, right */}
  <group position={[1.85, 0, -1.84]}>
    <B c="#3a2c1c" p={[0, 1.25, -0.04]} s={[1.3, 2.6, 0.12]} />
    <B c="#6e4526" p={[0, 1.22, 0.03]} s={[1.08, 2.44, 0.09]} />
    <B c="#7d5230" p={[0, 1.78, 0.09]} s={[0.8, 0.95, 0.04]} />
    <B c="#7d5230" p={[0, 0.62, 0.09]} s={[0.8, 0.95, 0.04]} />
    <Glow c="#f2c230" p={[-0.42, 1.18, 0.12]} s={0.06} />
    <B c="#c89a3a" p={[-0.42, 0.96, 0.1]} s={[0.15, 0.26, 0.04]} />
    <Sign text="JANGAN DIBUKA" p={[0, 2.25, 0.12]} w={1.05} h={0.36} bg="#b3261e" fg="#fff4d6" r={[0, 0, -0.03]} />
  </group>
  {knock && <KnockBursts p={[1.6, 1.55, -1.55]} f={f} />}
  {/* wall clock with swinging pendulum */}
  <group position={[-1.15, 3.0, -1.84]}>
    <C c="#fdf6e0" p={[0, 0, 0]} s={[0.34, 0.06, 0.34]} r={[Math.PI / 2, 0, 0]} />
    <Tor c="#7a4a22" p={[0, 0, 0.04]} s={0.34} />
    <B c="#241726" p={[0.05, 0.08, 0.06]} s={[0.035, 0.24, 0.02]} r={[0, 0, -0.5]} />
    <B c="#241726" p={[-0.07, 0.02, 0.06]} s={[0.035, 0.18, 0.02]} r={[0, 0, 1.1 + f * 0.004]} />
    <group position={[0, -0.38, 0.02]} rotation={[0, 0, Math.sin(f * 0.11) * 0.32]}>
      <B c="#7a4a22" p={[0, -0.22, 0]} s={[0.035, 0.44, 0.03]} />
      <Glow c="#f2c230" p={[0, -0.48, 0.02]} s={0.07} />
    </group>
  </group>
  {/* shelf with jars */}
  <group position={[0.55, 2.5, -1.78]}>
    <B c="#7a4a22" p={[0, 0, 0]} s={[1.5, 0.07, 0.32]} />
    {[-0.52, -0.18, 0.16, 0.5].map((x, i) => <group key={i} position={[x, 0.2, 0.04]}>
      <C c={['#c8432a', '#f2c230', '#3f9a8c', '#e85a7a'][i]} p={[0, 0, 0]} s={[0.12, 0.32, 0.12]} />
      <C c="#5a3616" p={[0, 0.19, 0]} s={[0.13, 0.06, 0.13]} />
    </group>)}
  </group>
  {/* table foreground: teapot steam, cups, envelope */}
  <group position={[-0.85, 0, 0.3]}>
    <C c="#7a4a22" p={[0, 0.58, 0]} s={[0.72, 0.07, 0.72]} />
    <C c="#5a3616" p={[0, 0.28, 0]} s={[0.09, 0.56, 0.09]} />
    <C c="#5a3616" p={[0, 0.03, 0]} s={[0.32, 0.06, 0.32]} />
    <B c="#c8432a" p={[0, 0.625, 0]} s={[0.95, 0.02, 0.55]} r={[0, 0.2, 0]} />
    <group position={[-0.15, 0.75, 0.05]}>
      <S c="#2f7a7e" p={[0, 0, 0]} s={[0.18, 0.15, 0.16]} />
      <C c="#25666a" p={[0.18, 0.04, 0]} s={[0.035, 0.17, 0.035]} r={[0, 0, -0.9]} />
      <S c="#f2c230" p={[0, 0.16, 0]} s={[0.045, 0.045, 0.045]} />
      {Array.from({length: 4}, (_, i) => { const u = ((f * 0.012 + i * 0.25) % 1);
        return <Glow key={i} c="#ffffff" p={[0.26 + Math.sin(f * 0.1 + i * 2) * 0.03, 0.16 + u * 0.36, 0.02]} s={0.022 + u * 0.035} />; })}
    </group>
  </group>
  {envelope && <Envelope p={envelope} f={f} r={0.15} s={0.8} />}
  {/* rocking chair + cat foreground */}
  <group position={[1.9, 0, 0.25]} rotation={[0, -0.4, Math.sin(f * 0.06) * 0.03]}>
    <B c="#7a4a22" p={[0, 0.48, 0]} s={[0.56, 0.07, 0.5]} />
    <B c="#8a5a2e" p={[0, 0.92, -0.24]} s={[0.56, 0.85, 0.07]} />
    <B c="#e85a7a" p={[0, 0.54, 0.02]} s={[0.5, 0.06, 0.42]} />
    {[[-0.23, -0.19], [0.23, -0.19], [-0.23, 0.19], [0.23, 0.19]].map(([x, z], i) => <B key={i} c="#5a3616" p={[x, 0.24, z]} s={[0.06, 0.48, 0.06]} />)}
  </group>
  <Cat p={[-1.95, 0.16, 0.45]} f={f} />
  <Plant p={[2.7, 0, -0.9]} f={f} />
  <B c="#a83a4a" p={[0, 0.025, -0.3]} s={[3.4, 0.04, 1.8]} />
  {/* hanging lamp */}
  <C c="#3a2c1c" p={[-0.3, 3.8, -0.6]} s={[0.03, 0.7, 0.03]} />
  <Cone c="#c8432a" p={[-0.3, 3.36, -0.6]} s={[0.42, 0.3, 0.42]} />
  <Glow c="#ffd98a" p={[-0.3, 3.22, -0.6]} s={0.15} />
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, lf, len} = shotAt(f);
  switch (name) {
    case 'buka': return <DoorSet f={f} ajar plate />;
    case 'tolak': return <DoorSet f={f} money={[0.7, 0.48, 0.05]} bubble="10x LIPAT!" bubbleP={[0.35, 2.25, -1.1]} />;
    case 'tanya': return <DoorSet f={f} plate bubble="?" bubbleP={[-0.7, 2.3, -1.1]} />;
    case 'angkat': { const u = (lf % 54) / 54, lift = sm((u - 0.25) / 0.3) * (1 - sm((u - 0.8) / 0.18));
      return <ShopSet f={f} liftToolbox={lift * 0.42} />; }
    case 'keliling': { const tx = -1.55 + 1.6 * Math.min(1, lf / (len * 0.72));
      return <GangSet f={f} toolboxX={tx} />; }
    case 'panggil': return <DoorSet f={f} rain bubble="TOLONG!" bubbleP={[0.4, 2.3, -1.1]} />;
    case 'dengar': return <DoorSet f={f} plate sound />;
    case 'bentak': return <DoorSet f={f} money={[0.1, 0.5, 0.15]} knock={[0.75, 1.55, -1.55]} bubble="RUMAHKU!" bubbleP={[0.2, 2.4, -1.1]} />;
    case 'hadang': return <DoorSet f={f} rain knock={[0.3, 1.5, -1.4]} />;
    case 'pasang': return <DoorSet f={f} night={false} plate doorSign="KUNCI BARU" doorSignBg="#2f7a4a" />;
    case 'pesan': return <DoorSet f={f} night={false} doorSign="JANGAN DIBUKA" doorSignBg="#b3261e" />;
    case 'sembunyi': return <InsideSet f={f} knock />;
    case 'pensiun': return <InsideSet f={f} envelope={[0.5, 0.82, 0]} />;
    case 'kode': return <DoorSet f={f} knock={[0.55, 1.55, -1.55]} bubble="TOK! TOK! TOK!" bubbleP={[-0.2, 2.45, -1.1]} />;
    case 'polisi': return <GangSet f={f} night posPolisi />;
    case 'kabur': return <GangSet f={f} night posPolisi />;
    case 'serah': return <DoorSet f={f} ajar bigKey={[0, 1.15, 0.05]} toolbox={false} />;
    case 'papan': return <ShopSet f={f} dawn rule />;
    default: return <DoorSet f={f} />;
  }
};
export const SetAfter: React.FC<P> = () => null;
