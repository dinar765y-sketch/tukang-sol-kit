// Set: one shared cemetery stage redressed per shot — saturated green day, dawn-gold hook/flashback,
// golden-hour outcome. Dense layered graves, legible in-scene lettering (PEMAKAMAN MELATI, named nisan,
// TANPA NAMA plaque, worn letter), foreground flower beds fill the frame bottom, signs kept inside frame.
// Secondary motion every shot: falling petals/leaves, birds, swaying trees, gate banner, watering droplets.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '11_penjaga_kuburan/vo_track.mp3', bed: null};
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

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = '#1e5a3a', fg = '#fff4d6', r}) => {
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
const skyTex = (top: string, mid: string, bot: string) => (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(0.55, mid); gr.addColorStop(1, bot);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.92)';
  for (let i = 0; i < 8; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.42, s = 36 + R(i + 7) * 64;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.34, 0, 0, 7); g.fill(); } }
};
const grassTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#3f9a4a'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < 6; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? '#45a352' : '#389044'; g.fillRect(x * w / 8, y * h / 6, w / 8, h / 6); }
  for (let i = 0; i < 500; i++) { g.strokeStyle = `rgba(${20 + R(i) * 40},${110 + R(i + 9) * 70},40,.8)`; g.lineWidth = 3;
    const x = R(i + 2) * w, y = R(i + 70) * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4 - R(i + 5) * 8, y - 10 - R(i + 3) * 12); g.stroke(); }
  for (let i = 0; i < 60; i++) { g.fillStyle = ['#ffd23e', '#ff8ab0', '#ffffff'][i % 3]; g.beginPath(); g.arc(R(i + 31) * w, R(i + 51) * h, 4, 0, 7); g.fill(); }
};
const suratTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#f7ecd2'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#b89a68'; g.lineWidth = 14; g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = '#4a3a24'; g.textAlign = 'center';
  g.font = `italic bold ${h * 0.075}px Georgia,serif`; g.fillText('Untuk Bapak Penjaga,', w / 2, h * 0.14);
  g.font = `bold ${h * 0.076}px Georgia,serif`; g.fillStyle = '#8a2f22';
  g.fillText('JAGA DIA SEPERTI', w / 2, h * 0.3);
  g.fillText('KELUARGA SENDIRI', w / 2, h * 0.42);
  g.font = `${h * 0.062}px Georgia,serif`; g.fillStyle = '#4a3a24';
  g.fillText('Kami harus pindah jauh.', w / 2, h * 0.56);
  g.fillText('Sampai kami bisa pulang lagi,', w / 2, h * 0.65);
  g.fillText('tolong rawat makamnya.', w / 2, h * 0.74);
  g.font = `italic bold ${h * 0.07}px Georgia,serif`; g.fillStyle = '#1e5a3a';
  g.fillText('— Keluarga yang menitipkan', w / 2, h * 0.89, w * 0.88);
  g.strokeStyle = 'rgba(150,115,70,.4)'; g.lineWidth = 3;
  for (const y of [0.2, 0.8]) { g.beginPath(); g.moveTo(w * 0.14, h * y); g.lineTo(w * 0.86, h * y); g.stroke(); }
  g.fillStyle = 'rgba(180,140,80,.25)';
  for (let i = 0; i < 8; i++) { g.beginPath(); g.ellipse(R(i + 4) * w, R(i + 40) * h, 30 + R(i) * 60, 14 + R(i + 8) * 26, 0, 0, 7); g.fill(); }
};
// ---------- shared props ----------
const Flower: React.FC<{p: V; c: string; s?: number; sway?: number}> = ({p, c, s = 1, sway = 0}) => (<group position={p} rotation={[0, 0, sway]} scale={[s, s, s]}>
  <C c="#2f7a3a" p={[0, 0.09, 0]} s={[0.016, 0.18, 0.016]} />
  <Glow c={c} p={[0, 0.21, 0]} s={0.075} />
  <Glow c="#ffd23e" p={[0, 0.21, 0.055]} s={0.036} />
</group>);
const FlowerBed: React.FC<{p: V; f: number; n?: number; spread?: number; s?: number; wilt?: boolean}> = ({p, f, n = 9, spread = 0.85, s = 1, wilt = false}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => { const x = -spread / 2 + spread * (i / Math.max(1, n - 1)) + (R(i + p[0] * 10) - 0.5) * 0.12;
    const z = (R(i + 7 + p[2] * 10) - 0.5) * 0.3;
    return <Flower key={i} p={[x, 0, z]} c={wilt ? '#c8a86a' : ['#ff5a7a', '#ffd23e', '#ff8a3a', '#e85ad0', '#ffffff'][i % 5]}
      s={s * (0.85 + R(i + 3) * 0.45)} sway={Math.sin(f * 0.06 + i * 1.7) * 0.09} />; })}
</group>);
const Nisan: React.FC<{p: V; name?: string; tilt?: number; big?: boolean; plaque?: string}> = ({p, name, tilt = 0, big = false, plaque}) => {
  const w = big ? 0.62 : 0.46, h = big ? 0.95 : 0.72;
  return (<group position={p} rotation={[0, 0, tilt]}>
    <B c="#8a8f9a" p={[0, h / 2, 0]} s={[w, h, 0.11]} />
    <C c="#9aa0ac" p={[0, h, 0]} s={[w / 2, 0.11, w / 2]} r={[Math.PI / 2, 0, 0]} />
    <B c="#6e7482" p={[0, 0.05, 0.02]} s={[w + 0.16, 0.1, 0.24]} />
    {name
      ? <Sign text={name} p={[0, h * 0.66, 0.065]} w={w * 0.88} h={h * 0.34} bg="#e8e4d8" fg="#3a3f4a" />
      : <Sign text="?" p={[0, h * 0.66, 0.065]} w={w * 0.5} h={h * 0.4} bg="#d8d4c8" fg="#8a8f9a" />}
    {plaque && <Sign text={plaque} p={[0, 0.17, 0.15]} w={0.72} h={0.24} bg="#1e5a3a" fg="#fff4d6" r={[-0.25, 0, 0]} />}
  </group>);
};
const Grave: React.FC<{p: V; name?: string; f: number; flowers?: boolean; wilt?: boolean}> = ({p, name, f, flowers = true, wilt = false}) => (<group position={p}>
  <S c="#5a4632" p={[0, -0.06, 0.28]} s={[0.52, 0.24, 0.72]} />
  <S c="#6b5540" p={[0, -0.02, 0.3]} s={[0.42, 0.2, 0.6]} />
  <Nisan p={[0, 0, -0.42]} name={name} />
  {flowers && <FlowerBed p={[0, 0.1, 0.3]} f={f} n={6} spread={0.62} s={0.85} wilt={wilt} />}
</group>);
const Tree: React.FC<{p: V; f: number; s?: number; c?: string}> = ({p, f, s = 1, c = '#2f8a4a'}) => (<group position={p} scale={[s, s, s]}>
  <C c="#6a4a2a" p={[0, 0.75, 0]} s={[0.13, 1.5, 0.13]} />
  <group rotation={[0, 0, Math.sin(f * 0.035 + p[0]) * 0.035]}>
    <S c={c} p={[0, 1.95, 0]} s={[0.78, 0.85, 0.78]} />
    <S c="#3f9a5a" p={[0.45, 1.6, 0.15]} s={[0.5, 0.52, 0.5]} />
    <S c="#26703c" p={[-0.42, 1.66, -0.1]} s={[0.46, 0.5, 0.46]} />
    {[[-0.4, 2.15, 0.55], [0.35, 2.3, 0.45], [0.05, 1.75, 0.68], [-0.62, 1.8, 0.35]].map(([x, y, z], i) =>
      <Glow key={i} c={['#ff8ab0', '#ffd23e', '#ff5a7a', '#ffffff'][i]} p={[x, y, z]} s={0.055} />)}
  </group>
</group>);
const Petals: React.FC<{f: number; leaf?: boolean}> = ({f, leaf = false}) => (<group>
  {Array.from({length: 14}, (_, i) => { const u = ((f * 0.006 + i * 0.173) % 1);
    const x = -2.6 + R(i + 2) * 5.2 + Math.sin(f * 0.05 + i * 2.1) * 0.22, y = 3.1 - u * 3.0;
    return <Glow key={i} c={leaf ? ['#e8a03a', '#c86a2a', '#8ab04a'][i % 3] : ['#ffb0c8', '#ffd23e', '#ffffff'][i % 3]}
      p={[x, y, -0.4 - R(i + 9) * 1.3]} s={0.028 + R(i + 5) * 0.02} />; })}
</group>);
const Birds: React.FC<{f: number}> = ({f}) => (<group>
  {[-1, 0.2, 1.3].map((x0, i) => { const x = x0 + Math.sin(f * 0.011 + i * 2.2) * 1.15;
    return <group key={i} position={[x, 3.35 + i * 0.24 + Math.sin(f * 0.07 + i) * 0.06, -2.7]}>
      <B c="#2c3a4a" p={[-0.12, 0, 0]} s={[0.26, 0.035, 0.035]} r={[0, 0, 0.5 + Math.sin(f * 0.4 + i * 1.7) * 0.28]} />
      <B c="#2c3a4a" p={[0.12, 0, 0]} s={[0.26, 0.035, 0.035]} r={[0, 0, -0.5 - Math.sin(f * 0.4 + i * 1.7) * 0.28]} />
    </group>; })}
</group>);
const WateringCan: React.FC<{p: V; flip?: boolean}> = ({p, flip = false}) => (<group position={p} scale={[flip ? -1 : 1, 1, 1]} rotation={[0, 0, -0.5]}>
  <C c="#2f7a9a" p={[0, 0, 0]} s={[0.16, 0.24, 0.16]} />
  <C c="#25667e" p={[0, 0.14, 0]} s={[0.1, 0.05, 0.1]} />
  <C c="#2f7a9a" p={[0.24, 0.05, 0]} s={[0.035, 0.34, 0.035]} r={[0, 0, -1.05]} />
  <Cone c="#f2c230" p={[0.4, 0.14, 0]} s={[0.09, 0.1, 0.09]} r={[0, 0, -1.9]} />
  <Tor c="#25667e" p={[-0.17, 0.05, 0]} s={0.11} />
</group>);
const Droplets: React.FC<{p: V; f: number; flip?: boolean}> = ({p, f, flip = false}) => (<group position={p} scale={[flip ? -1 : 1, 1, 1]}>
  {Array.from({length: 16}, (_, i) => { const u = ((f * 0.03 + i * 0.173) % 1);
    return <Glow key={i} c="#7fd4ff" p={[u * 0.55, -u * u * 0.5 + Math.sin(u * 3.1) * 0.08, (R(i) - 0.5) * 0.22]} s={0.02 + u * 0.014} />; })}
</group>);
const Broom: React.FC<{p: V; f: number}> = ({p, f}) => (<group position={p} rotation={[0, 0, 0.42 + Math.sin(f * 0.16) * 0.18]}>
  <C c="#a8703a" p={[0, 0.45, 0]} s={[0.028, 0.95, 0.028]} />
  <Cone c="#e8c878" p={[0, -0.12, 0]} s={[0.17, 0.42, 0.1]} r={[Math.PI, 0, 0]} />
  <B c="#c8432a" p={[0, 0.06, 0]} s={[0.13, 0.06, 0.08]} />
</group>);
const Basket: React.FC<{p: V; f: number}> = ({p, f}) => (<group position={p}>
  <C c="#a8703a" p={[0, 0.14, 0]} s={[0.3, 0.28, 0.3]} />
  <Tor c="#8a5a2e" p={[0, 0.3, 0]} s={0.29} r={[Math.PI / 2, 0, 0]} />
  <FlowerBed p={[0, 0.24, 0]} f={f} n={6} spread={0.4} s={0.95} />
</group>);
const Suitcase: React.FC<{p: V; c: string; r?: number}> = ({p, c, r = 0}) => (<group position={p} rotation={[0, 0, r]}>
  <B c={c} p={[0, 0, 0]} s={[0.52, 0.66, 0.2]} />
  <B c="#3a2c1c" p={[0, 0, 0.11]} s={[0.54, 0.09, 0.02]} />
  <B c="#3a2c1c" p={[0, 0.4, 0]} s={[0.26, 0.05, 0.06]} />
  <Sign text="PULANG" p={[0, -0.16, 0.115]} w={0.4} h={0.16} bg="#fff4d6" fg="#8a2f22" />
</group>);
const Gate: React.FC<{f: number}> = ({f}) => (<group position={[2.4, 0, -2.15]}>
  {[-0.75, 0.75].map((x, i) => <group key={i} position={[x, 0, 0]}>
    <B c="#e8e0cc" p={[0, 1.05, 0]} s={[0.3, 2.1, 0.3]} />
    <Cone c="#1e5a3a" p={[0, 2.3, 0]} s={[0.34, 0.42, 0.34]} />
    <Glow c="#ffd98a" p={[0, 1.72, 0.18]} s={0.09} />
  </group>)}
  <B c="#1e5a3a" p={[0, 2.02, 0]} s={[1.85, 0.34, 0.14]} />
  
  {[-0.45, -0.15, 0.15, 0.45].map((x, i) => <B key={i} c="#2c3a34" p={[x, 0.72, 0]} s={[0.045, 1.44, 0.045]} />)}
  <B c="#2c3a34" p={[0, 1.32, 0]} s={[1.2, 0.06, 0.05]} />
  <B c="#2c3a34" p={[0, 0.18, 0]} s={[1.2, 0.06, 0.05]} />
  {/* waving banner flags */}
  {[-0.6, -0.3, 0, 0.3, 0.6].map((x, i) => <B key={i} c={['#ff5a7a', '#ffd23e', '#3f9a8c', '#ff8a3a', '#e85ad0'][i]}
    p={[x, 1.72 + Math.sin(f * 0.09 + i * 1.4) * 0.035, 0.12]} s={[0.2, 0.26, 0.02]} r={[0, 0, Math.sin(f * 0.09 + i) * 0.16]} />)}
</group>);
// ---------- main cemetery set ----------
type Opts = {sky: 'dawn' | 'day' | 'golden' | 'grey'; sign: string; signBg?: string;
  nisanTilt?: number; plaque?: string; wilt?: boolean; leaves?: boolean; gate?: boolean;
  bubble?: string; bubbleP?: V; extra?: React.ReactNode; gateNear?: boolean; bench?: boolean; kampung?: boolean};
const CemSet: React.FC<{f: number; o: Opts}> = ({f, o}) => {
  const sky = {dawn: ['#5a9ae8', '#f2a65a', '#f7b96a'], day: ['#2f8ae8', '#6fc4f2', '#9fe0c0'],
    golden: ['#4a6ac8', '#f2783a', '#ffa04a'], grey: ['#6a7a8e', '#9aa8b2', '#b8c4ae']}[o.sky] as [string, string, string];
  return (<group>
    <Tex id={`sky-${o.sky}`} p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={skyTex(sky[0], sky[1], sky[2])} basic />
    <Glow c={o.sky === 'grey' ? '#e8e4d8' : '#ffd98a'} p={[-2.55, 3.7, -3.3]} s={0.44} />
    <Glow c="#fff3c8" p={[-2.55, 3.7, -3.25]} s={0.31} />
    <Birds f={f} />
    {/* distant hill + back graves row */}
    <S c="#2f7a44" p={[0, -0.7, -3.1]} s={[5.6, 1.5, 0.8]} />
    {[-2.9, -1.95, -1.0, 0.95, 1.9].map((x, i) =>
      <Grave key={i} p={[x, 0, -2.45]} name={['H. KARSO', 'IBU SARI', 'PAK DARTO', 'BU WATI', 'MBAH JOYO'][i]} f={f + i * 7} />)}
    <Tree p={[-3.15, 0, -2.1]} f={f} s={1.25} />
    <Tree p={[3.25, 0, -2.2]} f={f + 30} s={1.1} c="#26703c" />
    <Tree p={[-2.35, 0, -1.35]} f={f + 12} s={0.82} />
    {o.gate !== false && <group position={o.gateNear ? [-0.85, 0, 0.25] : [0, 0, 0]}><Gate f={f} /></group>}
    {/* main sign, centred high, inside frame */}
    <B c="#5a4028" p={[-0.7, 1.58, -2.6]} s={[0.09, 0.8, 0.09]} />
    <B c="#5a4028" p={[0.7, 1.58, -2.6]} s={[0.09, 0.8, 0.09]} />
    <Sign text={o.sign} p={[0, 2.02, -2.58]} w={1.7} h={0.42} bg={o.signBg ?? '#1e5a3a'} fg="#ffe9a0" />
    {/* ground + path */}
    <Tex id="grass" p={[0, 0.01, 0.6]} s={[9.5, 5.6]} r={[-Math.PI / 2, 0, 0]} draw={grassTex} />
    <B c="#c8b088" p={[0.2, 0.025, -0.35]} s={[5.6, 0.04, 0.52]} r={[0, 0.06, 0]} />
    {[-2.2, -1.3, -0.4, 0.55, 1.5, 2.4].map((x, i) =>
      <C key={i} c={i % 2 ? '#c8b890' : '#e2d4ae'} p={[x, 0.045, -0.35 + (i % 2) * 0.14 - 0.07]} s={[0.24, 0.035, 0.18]} />)}
    {/* side graves (named) flanking the main grave */}
    <Grave p={[-1.9, 0, -1.55]} name="IBU SARI" f={f + 4} />
    <Grave p={[2.1, 0, -1.6]} name="PAK DARTO" f={f + 9} />
    <Grave p={[-2.65, 0, -0.95]} name="BU WATI" f={f + 14} />
    {/* THE main grave: mound + blank nisan + dense flowers */}
    <group position={[0.45, 0, -0.95]}>
      <S c="#5a4632" p={[0, -0.05, 0.1]} s={[0.62, 0.3, 0.82]} />
      <S c="#6b5540" p={[0, 0.0, 0.12]} s={[0.5, 0.25, 0.68]} />
      <Nisan p={[0, 0, -0.38]} tilt={o.nisanTilt ?? 0} big plaque={o.plaque ?? 'TANPA NAMA'} />
      <FlowerBed p={[0, 0.14, 0.14]} f={f} n={7} spread={0.7} s={0.95} wilt={o.wilt} />
      <FlowerBed p={[0, 0.05, 0.62]} f={f + 5} n={8} spread={0.95} s={0.95} wilt={o.wilt} />
    </group>
    {/* foreground flower beds fill frame bottom */}
    <FlowerBed p={[-1.45, 0, 0.58]} f={f + 3} n={10} spread={1.5} s={1.0} />
    <FlowerBed p={[1.5, 0, 0.62]} f={f + 8} n={10} spread={1.5} s={1.05} />
    <FlowerBed p={[0.05, 0, 0.82]} f={f + 13} n={9} spread={1.3} s={0.9} />
    <FlowerBed p={[0, 0, 1.14]} f={f + 17} n={8} spread={1.8} s={0.9} />
    <FlowerBed p={[0, 0, 1.52]} f={f + 23} n={9} spread={2.3} s={1.15} />
    {o.bench && <group position={[-1.85, 0, -1.15]}>
      <B c="#7a4a22" p={[0, 0.42, 0]} s={[1.15, 0.08, 0.42]} />
      <B c="#8a5a2e" p={[0, 0.78, -0.2]} s={[1.15, 0.5, 0.07]} />
      {[-0.45, 0.45].map((x, i) => <B key={i} c="#5a3616" p={[x, 0.2, 0]} s={[0.08, 0.4, 0.36]} />)}
    </group>}
    {o.kampung && <group position={[1.32, 0, -1.35]}>
      <B c="#5a4028" p={[0, 0.55, 0]} s={[0.08, 1.1, 0.08]} />
      <Sign text="JALAN|KAMPUNG" p={[0, 1.32, 0.05]} w={0.72} h={0.55} bg="#2f6f73" fg="#fff4d6" />
    </group>}
    <Basket p={[-1.15, 0, 0.18]} f={f} />
    <Petals f={f} leaf={o.leaves} />
    {o.bubble && <Sign text={o.bubble} p={o.bubbleP ?? [0, 2.25, -1.3]} w={1.35} h={0.44} bg="#fdf6e0" fg="#3a2c1c" r={[0, 0, -0.05]} />}
    {o.extra}
  </group>);
};
const SuratInsert: React.FC<{f: number}> = ({f}) => (<group>
  <Tex id="sky-day" p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={skyTex('#4a9ae8', '#8fd0f2', '#d8f2e0')} basic />
  <Birds f={f} />
  <Tree p={[-2.9, 0, -2.0]} f={f} s={1.15} />
  <Tree p={[3.0, 0, -2.1]} f={f + 20} s={1.0} c="#26703c" />
  <Tex id="grass" p={[0, 0.01, 0.6]} s={[9.5, 5.6]} r={[-Math.PI / 2, 0, 0]} draw={grassTex} />
  <B c="#7a4a22" p={[0, 0.3, -0.75]} s={[3.2, 0.13, 0.75]} />
  <Tex id="surat-paper" p={[0, 1.05, -0.72]} s={[1.22, 1.42]} r={[0, 0, -0.03]} draw={suratTex} basic />
  <Basket p={[-1.05, 0, -0.25]} f={f} />
  <FlowerBed p={[-1.4, 0, 0.72]} f={f} n={9} spread={1.4} s={1.0} />
  <FlowerBed p={[1.45, 0, 0.78]} f={f + 6} n={9} spread={1.4} s={1.05} />
  <Sign text="SURAT TITIPAN" p={[0, 2.62, -1.9]} w={2.1} h={0.5} bg="#8a2f22" fg="#ffe9a0" />
  <Petals f={f} />
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t} = shotAt(f);
  switch (name) {
    case 'tanam': return <CemSet f={f} o={{sky: 'dawn', sign: 'PEMAKAMAN MELATI', extra: <>
      <Flower p={[0.28, 0.16, -0.62]} c="#ff5a7a" s={0.7 + t * 0.7} sway={Math.sin(f * 0.08) * 0.08} />
    </>}} />;
    case 'nisan': return <CemSet f={f} o={{sky: 'dawn', sign: 'MAKAM TANPA NAMA', signBg: '#8a2f22'}} />;
    case 'gerbang': return <CemSet f={f} o={{sky: 'day', sign: 'PEMAKAMAN MELATI', gateNear: true, bubble: 'SEPI…', bubbleP: [1.55, 2.5, -1.5]}} />;
    case 'tanya': return <CemSet f={f} o={{sky: 'day', sign: 'PEMAKAMAN MELATI', bubble: 'UNTUK SIAPA?', bubbleP: [-0.35, 2.3, -1.25]}} />;
    case 'rawat': return <CemSet f={f} o={{sky: 'day', sign: 'PEMAKAMAN MELATI', nisanTilt: t < 0.62 ? -0.16 : -0.16 * (1 - (t - 0.62) / 0.38), extra: <>
      {t < 0.3 && <><WateringCan p={[0.02, 0.52, -0.42]} /><Droplets p={[0.42, 0.62, -0.5]} f={f} /></>}
      {t >= 0.3 && t < 0.62 && <><Broom p={[0.32, 0.34, -0.35]} f={f} />
        {Array.from({length: 6}, (_, i) => { const u = ((f * 0.02 + i * 0.19) % 1);
          return <Glow key={i} c="#e8d9b0" p={[0.3 + u * 0.5, 0.08 + u * 0.22, -0.35]} s={0.03 + u * 0.045} />; })}</>}
    </>}} />;
    case 'ramai': return <CemSet f={f} o={{sky: 'day', sign: 'ZIARAH KELUARGA', extra: <>
      <Basket p={[-1.55, 0, -0.15]} f={f} /><Basket p={[1.55, 0, -0.18]} f={f + 4} />
    </>}} />;
    case 'sepi': return <CemSet f={f} o={{sky: 'grey', sign: 'PEMAKAMAN MELATI', leaves: true}} />;
    case 'bisik': return <CemSet f={f} o={{sky: 'day', sign: 'PEMAKAMAN MELATI', bench: true, bubble: 'SIAPA DIA?', bubbleP: [-0.5, 2.35, -1.3]}} />;
    case 'tunggu': return <CemSet f={f} o={{sky: 'grey', sign: 'PEMAKAMAN MELATI', leaves: true, gateNear: true, bubble: 'MENUNGGU…', bubbleP: [0.9, 2.4, -1.4]}} />;
    case 'kutip': return <CemSet f={f} o={{sky: 'day', sign: 'PEMAKAMAN MELATI', bench: true, bubble: 'MAKAM SIAPA?', bubbleP: [-0.68, 1.68, -1.1]}} />;
    case 'baca': return <CemSet f={f} o={{sky: 'day', sign: 'SURAT LUSUH', signBg: '#8a2f22', bench: true, extra: <>
      <Tex id="surat-paper" p={[-0.32, 0.6, -0.3]} s={[0.36, 0.44]} r={[0, 0, -0.05]} draw={suratTex} basic />
    </>}} />;
    case 'titip': return <CemSet f={f} o={{sky: 'golden', sign: 'TITIPAN KELUARGA', signBg: '#8a2f22', extra: <>
      <Tex id="surat-paper" p={[-0.35, 0.9, -0.4]} s={[0.36, 0.44]} r={[0, 0, 0.08]} draw={suratTex} basic />
      <Suitcase p={[-1.5, 0.34, -0.35]} c="#c8432a" />
    </>}} />;
    case 'pergi': return <CemSet f={f} o={{sky: 'golden', sign: 'PEMAKAMAN MELATI', extra: <>
      <Suitcase p={[0.32 + 1.7 * t, 0.36 + Math.abs(Math.sin(f * 0.22)) * 0.05, -0.42]} c="#c8432a" r={Math.sin(f * 0.22) * 0.06} />
      <Suitcase p={[1.0 + 1.7 * t, 0.3 + Math.abs(Math.sin(f * 0.26)) * 0.05, -0.55]} c="#2f7a9a" r={Math.sin(f * 0.26) * 0.07} />
    </>}} />;
    case 'isi': return <SuratInsert f={f} />;
    case 'musim': return <CemSet f={f} o={{sky: t < 0.5 ? 'grey' : 'day', sign: 'MUSIM BERGANTI', leaves: true, wilt: t < 0.45, extra: <>
      <WateringCan p={[0.02, 0.52, -0.42]} /><Droplets p={[0.42, 0.62, -0.5]} f={f} />
    </>}} />;
    case 'tiba': return <CemSet f={f} o={{sky: 'golden', sign: 'PEMAKAMAN MELATI', gateNear: true, bubble: 'ITU MAKAMNYA!', bubbleP: [0.1, 2.3, -1.25], extra: <>
      <Suitcase p={[-1.55, 0.34, -0.32]} c="#c8432a" /><Suitcase p={[-0.55, 0.3, -0.25]} c="#2f7a9a" r={0.08} />
    </>}} />;
    case 'lari': { const u = Math.min(1, t / 0.92); return <CemSet f={f} o={{sky: 'golden', sign: 'PEMAKAMAN MELATI', extra: <>
      <Suitcase p={[-1.05 + 1.55 * u, 0.4 + Math.abs(Math.sin(f * 0.34)) * 0.09, -0.32]} c="#c8432a" r={Math.sin(f * 0.34) * 0.12} />
    </>}} />; }
    case 'haru': return <CemSet f={f} o={{sky: 'golden', sign: 'MAKAMNYA TERAWAT', signBg: '#1e5a3a', extra: <>
      <Basket p={[0.55, 0, -0.12]} f={f} />
    </>}} />;
    case 'bersama': return <CemSet f={f} o={{sky: 'golden', sign: 'KELUARGA BARU', plaque: 'KELUARGA', extra: <>
      <WateringCan p={[0.78, 0.48, -0.44]} flip /><Droplets p={[0.38, 0.58, -0.52]} f={f} flip />
      <Basket p={[-0.55, 0, -0.1]} f={f} />
      <Flower p={[0.42, 0.16, -0.6]} c="#ff5a7a" s={0.7 + t * 0.8} sway={Math.sin(f * 0.08) * 0.08} />
    </>}} />;
    default: return <CemSet f={f} o={{sky: 'day', sign: 'PEMAKAMAN MELATI'}} />;
  }
};
export const SetAfter: React.FC<P> = () => null;
