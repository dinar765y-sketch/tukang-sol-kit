// Set: one shared stage redressed per shot into 10 physically different night-market places.
// Palette: PURPLE-NAVY night + NEON PINK/CYAN + ORANGE (vest/whistle/cones). Dense layered
// sets (fg cones/flags, mid action, bg neon/ferris), hero sign centre margin >=8%, max 2
// readable signs/shot, secondary motion EVERY shot: rotating ferris wheel, waving bunting,
// flickering neon, flying tickets/papers, steam, confetti, sparkles, dust (motion target 25).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
import {Scooter} from '../../engine/kits/spbu/spbu';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '38_tukang_parkir/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
const OR = '#f2761b', OR_D = '#c6530d', PINK = '#ff2e88', CYAN = '#22d3ee', YE = '#ffc61a',
  NAVY = '#1b1440', PURP = '#3a2a6e', CREAM = '#fdf3d8', WOOD = '#8a5a2e', WOOD_D = '#5a3616';
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 24);
const sph = new THREE.SphereGeometry(1, 20, 14);
const cone = new THREE.ConeGeometry(1, 1, 24);
const tor = new THREE.TorusGeometry(1, 0.16, 10, 36);
const cache = new Map<string, THREE.MeshToonMaterial>();
const mat = (c: string) => { let m = cache.get(c); if (!m) cache.set(c, m = new THREE.MeshToonMaterial({color: c})); return m; };
const B: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={box} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const C: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={cyl} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const S: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={sph} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Cone: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={cone} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Tor: React.FC<{c: string; p: V; s: number; r?: V}> = ({c, p, s, r}) => <mesh geometry={tor} material={mat(c)} position={p} scale={[s, s, s]} rotation={r} castShadow receiveShadow />;
const Glow: React.FC<{c: string; p: V; s: number}> = ({c, p, s}) => <mesh position={p} scale={[s, s, s]}><sphereGeometry args={[1, 16, 12]} /><meshBasicMaterial color={c} toneMapped={false} /></mesh>;
const R = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = NAVY, fg = '#ffffff', r}) => {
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
const skyNight = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#120e33'); gr.addColorStop(0.55, '#3a2a6e'); gr.addColorStop(0.85, '#7a2a6e'); gr.addColorStop(1, '#c6530d');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff3c8'; g.beginPath(); g.arc(w * 0.84, h * 0.2, h * 0.07, 0, 7); g.fill();
  g.fillStyle = '#3a2a6e'; g.beginPath(); g.arc(w * 0.865, h * 0.18, h * 0.06, 0, 7); g.fill();
  g.fillStyle = '#ffffff';
  for (let i = 0; i < 90; i++) g.fillRect(R(i + 11) * w, R(i + 31) * h * 0.55, 3, 3);
};
const asphalt = (g: G, w: number, h: number) => {
  g.fillStyle = '#2e2a3e'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 420; i++) { g.fillStyle = i % 2 ? '#3a3550' : '#241f33'; g.globalAlpha = 0.25 + R(i) * 0.4;
    g.beginPath(); g.ellipse(R(i + 3) * w, R(i + 7) * h, 8 + R(i) * 42, 5 + R(i + 2) * 16, R(i) * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1;
};
const wallPaint = (base: string, stripe: string, low: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 86) { g.fillStyle = stripe; g.globalAlpha = 0.25; g.fillRect(x, 0, 34, h * 0.74); g.globalAlpha = 1; }
  g.fillStyle = low; g.fillRect(0, h * 0.74, w, h * 0.26);
};
const planks = (c1: string, c2: string) => (g: G, w: number, h: number) => {
  const rows = 7, th = h / rows;
  for (let y = 0; y < rows; y++) { g.fillStyle = y % 2 ? c1 : c2; g.fillRect(0, y * th, w, th);
    g.strokeStyle = 'rgba(40,24,10,.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
};
const bookTex = (extra: boolean) => (g: G, w: number, h: number) => {
  g.fillStyle = CREAM; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#c8b898'; g.lineWidth = 3;
  for (let y = h * 0.24; y < h; y += h * 0.13) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.fillStyle = '#c22a2a'; g.fillRect(w * 0.08, 0, 5, h);
  g.textAlign = 'center'; g.fillStyle = '#7a2f12'; g.font = `bold ${h * 0.105}px Georgia,serif`;
  g.fillText('BUKU HAFALAN', w / 2, h * 0.15, w * 0.85);
  g.textAlign = 'left'; g.font = `bold ${h * 0.08}px Georgia,serif`;
  const rows: [string, string][] = [['1.', 'B 4713 XY'], ['2.', 'B 2088 AB'], ['3.', 'B 7777 CD'], extra ? ['4.', 'B 9999 BARU!'] : ['4.', '???']];
  rows.forEach(([a, b], i) => { g.fillStyle = '#3a2a1a'; g.fillText(a, w * 0.14, h * (0.36 + i * 0.14));
    g.fillStyle = extra && i === 3 ? '#c22a2a' : OR_D; g.fillText(b, w * 0.3, h * (0.36 + i * 0.14)); });
};
// ---------- shared props ----------
const Sky: React.FC = () => <Tex id="sky-night" p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={skyNight} basic />;
const Floor: React.FC<{id?: string; draw?: (g: G, w: number, h: number) => void}> = ({id = 'floor-asphalt', draw = asphalt}) =>
  <Tex id={id} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={draw} />;
/** rotating ferris wheel with lit cabins — big background motion */
const Ferris: React.FC<{p: V; f: number; s?: number}> = ({p, f, s = 1}) => {
  const a = f * 0.012;
  return <group position={p} scale={[s, s, s]}>
    <B c="#241a4a" p={[-0.55, -0.9, 0]} s={[0.09, 1.9, 0.09]} r={[0, 0, 0.3]} />
    <B c="#241a4a" p={[0.55, -0.9, 0]} s={[0.09, 1.9, 0.09]} r={[0, 0, -0.3]} />
    <group rotation={[0, 0, a]}>
      <Tor c={CYAN} p={[0, 0, 0]} s={1.05} />
      {Array.from({length: 8}, (_, i) => { const t = i / 8 * Math.PI * 2;
        return <group key={i}>
          <B c="#4a3a8a" p={[Math.cos(t) * 0.52, Math.sin(t) * 0.52, 0]} s={[1.05, 0.045, 0.045]} r={[0, 0, t]} />
          <group position={[Math.cos(t) * 1.05, Math.sin(t) * 1.05, 0.06]} rotation={[0, 0, -a]}>
            <B c={[PINK, YE, CYAN, OR][i % 4]} p={[0, -0.13, 0]} s={[0.3, 0.26, 0.2]} />
            <Glow c="#fff3c8" p={[0, -0.1, 0.12]} s={0.055} />
          </group>
        </group>; })}
    </group>
    <Glow c={PINK} p={[0, 0, 0.1]} s={0.13 + 0.02 * Math.sin(f * 0.15)} />
  </group>;
};
/** waving triangle bunting across the top */
const Flags: React.FC<{f: number; y?: number; z?: number}> = ({f, y = 3.05, z = -1.5}) => (<group>
  {Array.from({length: 13}, (_, i) => <Cone key={i} c={[PINK, YE, CYAN, OR, '#3f9a8c'][i % 5]}
    p={[-2.6 + i * 0.44, y - Math.sin(i / 12 * Math.PI) * 0.32, z]} s={[0.17, 0.32, 0.03]}
    r={[Math.PI, 0, Math.sin(f * 0.14 + i * 0.9) * 0.28]} />)}
</group>);
/** string lights with flicker */
const Bulbs: React.FC<{f: number; y?: number; z?: number}> = ({f, y = 2.72, z = -1.7}) => (<group>
  {Array.from({length: 15}, (_, i) =>
    <Glow key={i} c={[YE, PINK, CYAN][i % 3]} p={[-2.8 + i * 0.4, y - Math.sin(i / 14 * Math.PI) * 0.26, z]}
      s={0.045 + 0.02 * Math.abs(Math.sin(f * 0.12 + i * 1.3))} />)}
</group>);
const ConeProp: React.FC<{p: V; s?: number}> = ({p, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <Cone c={OR} p={[0, 0.3, 0]} s={[0.24, 0.6, 0.24]} />
  <C c="#ffffff" p={[0, 0.32, 0]} s={[0.155, 0.13, 0.155]} />
  <B c={OR_D} p={[0, 0.03, 0]} s={[0.44, 0.06, 0.44]} />
</group>);
const FgCones: React.FC = () => (<group>
  <ConeProp p={[-1.05, 0, 0.95]} s={1.15} /><ConeProp p={[1.08, 0, 0.95]} s={1.15} />
  <ConeProp p={[-1.45, 0, 0.35]} s={0.85} /><ConeProp p={[1.48, 0, 0.35]} s={0.85} />
</group>);
/** giant parking ticket with number */
const Ticket: React.FC<{p: V; num: string; s?: number; r?: V; col?: string}> = ({p, num, s = 1, r, col = YE}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <B c={CREAM} p={[0, 0, -0.03]} s={[1.06, 1.3, 0.05]} />
  <B c={col} p={[0, 0.48, 0]} s={[1.06, 0.34, 0.06]} />
  <Sign text="KARCIS PARKIR" p={[0, 0.48, 0.04]} w={0.98} h={0.26} bg={col} fg="#3a1a08" />
  <Sign text={num} p={[0, -0.08, 0.04]} w={0.95} h={0.52} bg={CREAM} fg="#c22a2a" />
  <Sign text="PASAR MALAM" p={[0, -0.48, 0.04]} w={0.8} h={0.2} bg={CREAM} fg="#5a4a3a" />
</group>);
/** giant orange whistle */
const Whistle: React.FC<{p: V; s?: number; r?: V}> = ({p, s = 1, r}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <S c={OR} p={[0.1, 0, 0]} s={[0.34, 0.3, 0.2]} />
  <B c={OR} p={[-0.38, 0.1, 0]} s={[0.55, 0.17, 0.18]} r={[0, 0, 0.12]} />
  <B c={OR_D} p={[-0.62, 0.16, 0]} s={[0.1, 0.22, 0.2]} />
  <C c="#3a1a08" p={[0.16, 0.02, 0.19]} s={[0.11, 0.04, 0.11]} r={[Math.PI / 2, 0, 0]} />
  <Tor c={YE} p={[0.42, 0.28, 0]} s={0.14} />
  <Glow c="#fff3c8" p={[-0.05, 0.16, 0.17]} s={0.06} />
</group>);
/** giant licence plate */
const Plate: React.FC<{p: V; text: string; s?: number; r?: V}> = ({p, text, s = 1, r}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <B c="#16161c" p={[0, 0, -0.03]} s={[1.5, 0.62, 0.05]} />
  <Sign text={text} p={[0, 0, 0.02]} w={1.42} h={0.54} bg="#16161c" fg="#ffffff" />
  <Glow c={YE} p={[-0.66, 0.22, 0.03]} s={0.035} /><Glow c={YE} p={[0.66, 0.22, 0.03]} s={0.035} />
</group>);
const Coins: React.FC<{f: number; cx?: number}> = ({f, cx = 0}) => (<group>
  {Array.from({length: 9}, (_, i) => { const u = (f * 0.02 + i / 9) % 1;
    return <C key={i} c={YE} p={[cx - 0.7 + (i % 5) * 0.35, 0.15 + Math.abs(Math.sin(u * Math.PI)) * 0.75, 0.25 + (i % 3) * 0.18]}
      s={[0.09, 0.025, 0.09]} r={[f * 0.12 + i, 0, 0.6]} />; })}
</group>);
const Sparkles: React.FC<{f: number; c?: V; n?: number}> = ({f, c = [0, 1.4, -0.3], n = 10}) => (<group>
  {Array.from({length: n}, (_, i) => { const a = f * 0.05 + i * 2.4;
    return <Glow key={i} c={[YE, PINK, CYAN][i % 3]}
      p={[c[0] + Math.cos(a) * (0.55 + R(i) * 0.5), c[1] + Math.sin(f * 0.09 + i * 2.1) * 0.45, c[2] + Math.sin(a) * 0.25]}
      s={0.026 + 0.016 * Math.abs(Math.sin(f * 0.2 + i))} />; })}
</group>);
/** flying tickets / papers swirling */
const FlyingPapers: React.FC<{f: number; n?: number; cols?: string[]}> = ({f, n = 10, cols = [CREAM, YE, '#ffd9e8']}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.008 + i / n) % 1;
    return <B key={i} c={cols[i % cols.length]}
      p={[-2.2 + ((i * 0.53 + f * 0.02) % 4.4), 0.35 + u * 2.0, -1.25 + (i % 4) * 0.22]}
      s={[0.26, 0.34, 0.02]} r={[f * 0.06 + i, f * 0.04, i]} />; })}
</group>);
const Steam: React.FC<{p: V; f: number; big?: number}> = ({p, f, big = 1}) => (<group position={p}>
  {Array.from({length: 6}, (_, i) => { const u = ((f * 0.014 + i / 6) % 1);
    return <Glow key={i} c="#ffffff" p={[Math.sin(f * 0.07 + i * 2.1) * 0.1 * big, u * 0.6 * big, 0.03]} s={(0.035 + u * 0.09) * big} />; })}
</group>);
const LampPost: React.FC<{p: V; f: number; col?: string}> = ({p, f, col = YE}) => (<group position={p}>
  <C c="#241a4a" p={[0, 1.3, 0]} s={[0.05, 2.6, 0.05]} />
  <Glow c={col} p={[0, 2.68, 0.05]} s={0.16 + 0.03 * Math.sin(f * 0.18)} />
  <Glow c="#fff3c8" p={[0, 2.68, 0.1]} s={0.09} />
</group>);
/** market stall row */
const Stalls: React.FC<{f: number; sign: string; signBg?: string}> = ({f, sign, signBg = PINK}) => (<group>
  <Sky /><Floor />
  <Tex id="wall-lapak" p={[0, 1.7, -2.5]} s={[8.4, 3.4]} draw={wallPaint('#2a1e52', PINK, '#1b1440')} />
  <Sign text={sign} p={[0.05, 1.92, -2.05]} w={1.3} h={0.42} bg={signBg} />
  {[-1.45, 0, 1.45].map((x, i) => <group key={i} position={[x, 0, -1.5]}>
    <B c={WOOD} p={[0, 0.52, 0]} s={[1.55, 0.1, 0.85]} />
    {[[-0.68, -0.32], [0.68, -0.32], [-0.68, 0.32], [0.68, 0.32]].map(([lx, lz], k) => <B key={k} c={WOOD_D} p={[lx, 0.26, lz]} s={[0.07, 0.52, 0.07]} />)}
    <C c={WOOD_D} p={[0, 1.2, 0]} s={[0.035, 1.35, 0.035]} />
    <Cone c={[PINK, CYAN, YE][i]} p={[0, 1.98, 0]} s={[1.12, 0.46, 1.12]} />
    {Array.from({length: 6}, (_, k) => <S key={k} c={[OR, '#3f9a8c', PINK, YE][k % 4]}
      p={[-0.55 + (k % 3) * 0.5, 0.7, -0.18 + Math.floor(k / 3) * 0.36]} s={[0.17, 0.14, 0.17]} />)}
    <Glow c={YE} p={[0, 1.62, 0.3]} s={0.07 + 0.02 * Math.sin(f * 0.15 + i * 2)} />
  </group>)}
  <Flags f={f} /><Bulbs f={f} />
</group>);
/** night-market gate with ferris behind */
const Gate: React.FC<{f: number; sign: string}> = ({f, sign}) => (<group>
  <Sky /><Floor />
  <Ferris p={[1.85, 1.8, -2.5]} f={f} s={1.0} />
  <Ferris p={[-1.95, 1.6, -2.7]} f={f + 40} s={0.75} />
  {[-1.18, 1.18].map((x, i) => <group key={i} position={[x, 0, -1.85]}>
    <B c={PURP} p={[0, 1.35, 0]} s={[0.42, 2.7, 0.42]} />
    <Glow c={[PINK, CYAN][i]} p={[0, 2.15, 0.24]} s={0.11 + 0.025 * Math.sin(f * 0.16 + i * 3)} />
    <Glow c={YE} p={[0, 1.55, 0.24]} s={0.09} /><Glow c={OR} p={[0, 0.95, 0.24]} s={0.09} />
  </group>)}
  <B c={NAVY} p={[0, 1.86, -1.85]} s={[2.5, 0.48, 0.3]} />
  <Sign text={sign} p={[-0.18, 1.84, -1.66]} w={1.08} h={0.4} bg={NAVY} fg={YE} />
  <Flags f={f} y={2.45} z={-1.6} /><Bulbs f={f} y={2.3} />
  {[-0.88, 0.88].map((x, i) => <group key={'gs' + i} position={[x, 0, -2.15]}>
    <Cone c={[PINK, CYAN][i]} p={[0, 1.55, 0]} s={[0.72, 0.4, 0.72]} />
    <B c={WOOD} p={[0, 0.55, 0]} s={[1.05, 0.1, 0.6]} />
    <Glow c={YE} p={[0, 1.22, 0.25]} s={0.07 + 0.02 * Math.sin(f * 0.15 + i * 2)} />
  </group>)}
  <B c="#f7f0e2" p={[0, 0.035, -0.55]} s={[5.6, 0.02, 0.14]} />
</group>);
/** road with lane dashes + lamps */
const Road: React.FC<{f: number}> = ({f}) => (<group>
  <Sky /><Floor />
  <Ferris p={[-1.9, 1.85, -2.6]} f={f} s={0.95} />
  {Array.from({length: 7}, (_, i) => <B key={i} c={YE} p={[-2.7 + i * 0.9, 0.04, -0.95]} s={[0.52, 0.025, 0.13]} />)}
  <B c="#f7f0e2" p={[0, 0.035, -0.18]} s={[6.4, 0.02, 0.1]} />
  {[-1.9, -1.05, -0.2, 0.65, 1.5].map((x, i) => <group key={'sky' + i} position={[x, 0, -2.45]}>
    <B c={['#2a1e52', '#241a4a', '#32225e'][i % 3]} p={[0, 0.85 + (i % 3) * 0.22, 0]} s={[0.78, 1.7 + (i % 3) * 0.44, 0.3]} />
    {Array.from({length: 6}, (_, k) => <Glow key={k} c={[YE, PINK, CYAN][k % 3]}
      p={[-0.22 + (k % 3) * 0.22, 0.55 + Math.floor(k / 3) * 0.55 + (i % 3) * 0.15, 0.18]} s={0.045} />)}
  </group>)}
  <LampPost p={[-1.7, 0, -1.7]} f={f} /><LampPost p={[1.75, 0, -1.7]} f={f + 12} col={CYAN} />
  <Flags f={f} /><Bulbs f={f} />
</group>);
/** parking area: painted bays + parked scooter shapes row */
const ParkArea: React.FC<{f: number; sign?: string}> = ({f, sign}) => (<group>
  <Sky /><Floor />
  <Tex id="wall-parkir" p={[0, 1.7, -2.55]} s={[8.4, 3.4]} draw={wallPaint('#241a52', CYAN, '#16103a')} />
  {sign && <Sign text={sign} p={[0, 1.92, -2.1]} w={1.3} h={0.42} bg={OR_D} />}
  {Array.from({length: 6}, (_, i) => <B key={'bay' + i} c="#f7f0e2" p={[-2.5 + i * 1.0, 0.035, -1.15]} s={[0.09, 0.02, 1.5]} />)}
  {[-1.6, -0.85, 0.95, 1.65].map((x, i) => <group key={i} position={[x, 0, -1.75]} rotation={[0, 0.5, 0]}>
    <Tor c="#16161c" p={[-0.34, 0.2, 0]} s={0.2} /><Tor c="#16161c" p={[0.36, 0.2, 0]} s={0.2} />
    <B c={[CYAN, PINK, YE, '#3f9a8c'][i]} p={[0, 0.48, 0]} s={[0.95, 0.34, 0.3]} r={[0, 0, 0.1]} />
    <B c="#2a2024" p={[-0.12, 0.72, 0]} s={[0.55, 0.12, 0.3]} />
    <Glow c="#fff3c8" p={[0.5, 0.58, 0.1]} s={0.06} />
  </group>)}
  <Flags f={f} /><Bulbs f={f} />
</group>);
/** interior pos / desk for inserts */
const PosRoom: React.FC<{f: number; sign: string}> = ({f, sign}) => (<group>
  <Tex id="wall-pos" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#3a2a6e', OR, '#241a4a')} />
  <Floor id="floor-plank-pos" draw={planks('#6a4a7a', '#573d66')} />
  <Sign text={sign} p={[0, 1.96, -1.84]} w={1.35} h={0.42} bg={OR_D} fg={YE} />
  {[-1.55, 1.55].map((x, i) => <group key={i} position={[x, 0, -1.5]}>
    {[0.85, 1.5, 2.15].map((y, k) => <B key={k} c={WOOD} p={[0, y, 0]} s={[1.3, 0.07, 0.5]} />)}
    {Array.from({length: 9}, (_, k) => <B key={'t' + k} c={[YE, PINK, CYAN][k % 3]}
      p={[-0.42 + (k % 3) * 0.42, 1.08 + Math.floor(k / 3) * 0.65, 0.05]} s={[0.3, 0.4, 0.08]} r={[0, 0, (k % 3 - 1) * 0.08]} />)}
  </group>)}
  <B c={WOOD} p={[0, 0.42, -0.7]} s={[2.6, 0.13, 0.95]} />
  <B c={WOOD_D} p={[0, 0.18, -0.7]} s={[2.4, 0.36, 0.8]} />
  <Coins f={f} />
  <Sparkles f={f} />
</group>);
const Book: React.FC<{p: V; extra?: boolean; r?: V}> = ({p, extra, r}) => (<group position={p} rotation={r}>
  <B c={OR_D} p={[0, 0, -0.045]} s={[1.14, 1.42, 0.06]} />
  <Tex id={extra ? 'book-extra' : 'book'} p={[0, 0, 0.01]} s={[1.04, 1.32]} draw={bookTex(!!extra)} basic />
</group>);
const Pencil: React.FC<{p: V; f: number}> = ({p, f}) => (<group position={[p[0] + Math.sin(f * 0.16) * 0.14, p[1] + Math.abs(Math.sin(f * 0.3)) * 0.05, p[2]]} rotation={[0, 0, -0.7 + Math.sin(f * 0.16) * 0.15]}>
  <C c={YE} p={[0, 0, 0]} s={[0.045, 0.62, 0.045]} />
  <Cone c="#f2d6bd" p={[0, -0.38, 0]} s={[0.045, 0.14, 0.045]} r={[Math.PI, 0, 0]} />
  <C c={PINK} p={[0, 0.34, 0]} s={[0.05, 0.09, 0.05]} />
</group>);

const SetScene: React.FC<{f: number}> = ({f}) => {
  const {name, t, lf} = shotAt(f);
  const ease = 1 - (1 - t) * (1 - t);
  const wig = Math.sin(lf * 0.16);
  switch (name) {
    case 'hookarah':
      return <group><Gate f={f} sign="PARKIR|PASAR MALAM" />
        <Whistle p={[0.38, 1.55 + Math.abs(Math.sin(lf * 0.3)) * 0.12, -0.15]} s={0.45} r={[0, 0, wig * 0.18]} />
        <Sparkles f={f} c={[-0.35, 1.35, -0.2]} n={6} /><FgCones /></group>;
    case 'hookpluit':
      return <group><ParkArea f={f} sign="POS PARKIR" />
        <Whistle p={[0.38, 1.05 + Math.sin(lf * 0.2) * 0.05, -0.4]} s={1.15} r={[0, -0.15, wig * 0.12]} />
        <Ticket p={[0.72, 0.62, -0.55]} num="4713" s={0.55} r={[0, -0.2, 0.14]} />
        <Coins f={f} cx={0.3} /><Sparkles f={f} c={[0.38, 1.3, -0.3]} n={9} /><FgCones /></group>;
    case 'karcisECU':
      return <group><PosRoom f={f} sign="KARCIS AJAIB?" />
        <Ticket p={[0, 1.08, -0.55]} num="4713" s={1.28} r={[0, wig * 0.06, wig * 0.05]} />
        <Sparkles f={f} c={[0, 1.35, -0.3]} n={12} /><FgCones /></group>;
    case 'jalankosong':
      return <group><Road f={f} />
        <group position={[0.72, 0, -1.8]}><C c="#3a3550" p={[0, 0.85, 0]} s={[0.04, 1.7, 0.04]} />
          <Sign text="PARKIR →" p={[0, 1.72, 0.03]} w={1.02} h={0.4} bg={CYAN} fg="#0a2a3a" /></group>
        <FlyingPapers f={f} n={8} /><FgCones /></group>;
    case 'motordatang': {
      const mx = -2.3 + ease * 2.75;
      return <group><Road f={f} />
        <Glow c="#fff3c8" p={[mx + 0.62, 0.62, -0.72]} s={0.14} />
        {Array.from({length: 10}, (_, i) => { const u = (f * 0.03 + i / 10) % 1;
          return <Glow key={i} c="#c8b8e8" p={[mx - 0.55 - u * 0.8, 0.16 + u * 0.4, -0.8 + (R(i) - 0.5) * 0.3]} s={0.05 + u * 0.07} />; })}
        <FlyingPapers f={f} n={6} /><FgCones /></group>; }
    case 'platECU':
      return <group><ParkArea f={f} />
        <Plate p={[0.14, 0.98, -0.42]} text="B 4713 XY" s={1.02} r={[0, wig * 0.05, wig * 0.03]} />
        <Sparkles f={f} c={[0, 1.25, -0.25]} n={11} /><Coins f={f} /><FgCones /></group>;
    case 'sobek':
      return <group><ParkArea f={f} sign="KARCIS" />
        <Ticket p={[-0.08, 1.5 + Math.abs(wig) * 0.14, 0.05]} num="4713" s={0.62} r={[0, 0, -0.25 + wig * 0.3]} />
        <FlyingPapers f={f} n={9} cols={[YE, CREAM]} /><Coins f={f} /><FgCones /></group>;
    case 'mundur':
      return <group><ParkArea f={f} sign="MUNDUR!" />
        <ConeProp p={[-0.85, 0, -0.35]} /><ConeProp p={[0.95, 0, -0.4]} s={0.9} />
        <Sparkles f={f} c={[0.4, 1.4, -0.3]} n={7} /><FgCones /></group>;
    case 'teriak':
      return <group><Stalls f={f} sign="PASAR MALAM" />
        <group position={[0.42, 1.95 + Math.abs(Math.sin(lf * 0.28)) * 0.1, -0.55]} rotation={[0, 0, wig * 0.07]}>
          <S c="#ffffff" p={[0, 0, -0.04]} s={[0.72, 0.42, 0.1]} />
          <Cone c="#ffffff" p={[-0.55, -0.32, -0.04]} s={[0.16, 0.34, 0.06]} r={[0, 0, 2.6]} />
          <Sign text="2088!" p={[0, 0, 0.05]} w={1.15} h={0.52} bg="#ffffff" fg="#c22a2a" />
        </group>
        <Sparkles f={f} c={[-0.5, 1.6, -0.2]} n={9} /><FgCones /></group>;
    case 'ibuberhenti':
      return <group><Stalls f={f} sign="OBRAL!" signBg={CYAN} />
        <group position={[0.05, 0.66 + Math.abs(Math.sin(lf * 0.3)) * 0.08, 0.08]} rotation={[0, 0, 0.35 + wig * 0.12]}>
          <C c="#c98d54" p={[0, 0, 0]} s={[0.26, 0.32, 0.26]} />
          <S c="#3f9a8c" p={[-0.1, 0.22, 0]} s={[0.15, 0.11, 0.15]} /><S c={OR} p={[0.11, 0.24, 0.05]} s={[0.12, 0.11, 0.12]} />
          <S c={PINK} p={[0, 0.3, -0.05]} s={[0.11, 0.1, 0.11]} />
        </group>
        <FlyingPapers f={f} n={6} /><FgCones /></group>;
    case 'antre':
      return <group><Road f={f} />
        <Sign text="ANTRE!" p={[0.7, 2.02, -2.0]} w={1.15} h={0.46} bg={PINK} />
        <FlyingPapers f={f} n={7} cols={[YE, CREAM]} /><FgCones /></group>;
    case 'dirigen':
      return <group><Gate f={f} sign="DIRIGEN PARKIR" />
        <Whistle p={[0.42, 1.85 + Math.abs(Math.sin(lf * 0.34)) * 0.16, 0.05]} s={0.6} r={[0, 0, wig * 0.35]} />
        <Sparkles f={f} c={[0, 1.7, -0.2]} n={13} /><Coins f={f} /><FgCones /></group>;
    case 'warung':
      return <group>
        <Tex id="wall-warung" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#4a2a3e', YE, '#2e1a28')} />
        <Floor id="floor-plank-warung" draw={planks('#7a5230', '#654326')} />
        <Sign text="WARUNG KOPI" p={[-0.2, 1.96, -1.84]} w={1.35} h={0.42} bg="#7a2f12" fg={YE} />
        <group position={[1.55, 0, -1.35]}>
          <B c={WOOD} p={[0, 0.55, 0]} s={[1.35, 0.1, 0.8]} />
          {[[-0.58, -0.3], [0.58, -0.3], [-0.58, 0.3], [0.58, 0.3]].map(([lx, lz], k) => <B key={k} c={WOOD_D} p={[lx, 0.27, lz]} s={[0.07, 0.54, 0.07]} />)}
          {Array.from({length: 5}, (_, k) => <C key={'g' + k} c={CREAM} p={[-0.45 + k * 0.23, 0.7, 0.12]} s={[0.075, 0.16, 0.075]} />)}
          <Steam p={[0.1, 0.82, 0.15]} f={f} big={1.1} />
        </group>
        <group position={[-1.75, 0, -1.3]}>
          <B c="#3f9a8c" p={[0, 0.62, 0]} s={[1.05, 0.95, 0.7]} />
          <C c="#c8ced8" p={[0.15, 1.22, 0.1]} s={[0.34, 0.3, 0.34]} />
          <Steam p={[0.15, 1.42, 0.15]} f={f + 9} big={1.3} />
        </group>
        <Flags f={f} y={3.15} z={-1.5} /><FgCones /></group>;
    case 'baksotumpah':
      return <group>
        <Tex id="wall-bakso" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#2e4a3e', YE, '#1e3229')} />
        <Floor id="floor-plank-warung" draw={planks('#7a5230', '#654326')} />
        <Sign text="BAKSO!" p={[0.15, 2.0, -1.84]} w={1.25} h={0.48} bg="#c22a2a" fg="#ffffff" />
        <group position={[-1.55, 0, -1.25]}>
          <B c="#3f9a8c" p={[0, 0.62, 0]} s={[1.1, 0.95, 0.72]} />
          <C c="#c8ced8" p={[0.1, 1.24, 0.12]} s={[0.36, 0.32, 0.36]} />
          <Steam p={[0.1, 1.45, 0.18]} f={f} big={1.5} />
        </group>
        {/* flying bowls + meatballs */}
        {Array.from({length: 8}, (_, i) => { const u = (f * 0.018 + i / 8) % 1;
          return <group key={i} position={[-0.5 + i * 0.24, 0.5 + Math.sin(u * Math.PI) * 1.25, 0.15 + (i % 3) * 0.16]} rotation={[f * 0.09 + i, 0, i]}>
            {i % 2 ? <C c={CREAM} p={[0, 0, 0]} s={[0.17, 0.11, 0.17]} /> : <S c="#8a5a3a" p={[0, 0, 0]} s={[0.11, 0.11, 0.11]} />}
          </group>; })}
        <C c="#e8c878" p={[0.1, 0.05, 0.45]} s={[0.65, 0.05, 0.45]} />
        <FgCones /></group>;
    case 'polisiantre':
      return <group><ParkArea f={f} sign="ANTRE DULU" />
        <Sparkles f={f} c={[0.4, 1.5, -0.3]} n={7} /><FgCones /></group>;
    case 'polisicatat':
      return <group><ParkArea f={f} />
        <Ticket p={[0.42, 1.0 + Math.sin(lf * 0.18) * 0.05, -0.45]} num="7777" s={0.78} r={[0, -0.12, wig * 0.06]} col={CYAN} />
        <Pencil p={[-0.05, 1.05, 0.02]} f={f} />
        <Sparkles f={f} c={[0.42, 1.35, -0.3]} n={8} /><FgCones /></group>;
    case 'nahurutan':
      return <group><Gate f={f} sign="URUTAN SAMA" />
        {[-1.2, -0.15, 0.9].map((x, i) =>
          <Sign key={i} text={String(i + 1)} p={[x, 1.88 + Math.sin(f * 0.14 + i * 2) * 0.06, -1.35]} w={0.42} h={0.42} bg={[PINK, CYAN, YE][i]} fg="#1b1440" />)}
        <Sparkles f={f} c={[-0.7, 1.5, -0.2]} n={9} /><FgCones /></group>;
    case 'tiapmalam':
      return <group><Gate f={f} sign="TIAP MALAM" />
        <group position={[1.35, 1.95, -1.7]}>
          <C c={CREAM} p={[0, 0, 0]} s={[0.42, 0.08, 0.42]} r={[Math.PI / 2, 0, 0]} />
          <B c="#1b1440" p={[0, 0.12, 0.06]} s={[0.05, 0.3, 0.03]} r={[0, 0, -f * 0.05]} />
          <B c="#c22a2a" p={[0.1, 0, 0.06]} s={[0.26, 0.045, 0.03]} r={[0, 0, -f * 0.3]} />
        </group>
        <FlyingPapers f={f} n={8} /><FgCones /></group>;
    case 'hafalECU':
      return <group><PosRoom f={f} sign="BUKU HAFALAN" />
        <Book p={[0, 1.05, -0.55]} r={[0, wig * 0.05, wig * 0.03]} />
        <Pencil p={[0.62, 1.15, -0.25]} f={f} />
        <Sparkles f={f} c={[0, 1.4, -0.3]} n={10} /><FgCones /></group>;
    case 'sakti':
      return <group><PosRoom f={f} sign="SAKTI?" />
        <Ticket p={[0.55, 1.35 + Math.abs(wig) * 0.12, -0.35]} num="2088" s={0.72} r={[0, -0.15, wig * 0.16]} />
        <Sparkles f={f} c={[-0.4, 1.6, -0.2]} n={14} /><FgCones /></group>;
    case 'motorbaru':
      return <group><Road f={f} />
        <Sign text="BARU?!" p={[-0.75, 2.02, -1.95]} w={1.15} h={0.48} bg={PINK} />
        <FlyingPapers f={f} n={8} cols={['#ffd9e8', CREAM]} /><FgCones /></group>;
    case 'paniklari':
      return <group><ParkArea f={f} />
        <FlyingPapers f={f} n={16} cols={[YE, CREAM, PINK, CYAN]} />
        <Coins f={f} /><FgCones /></group>;
    case 'daftarbaru':
      return <group><PosRoom f={f} sign="DAFTAR BARU" />
        <Book p={[0, 1.05, -0.55]} extra r={[0, wig * 0.05, wig * 0.03]} />
        <Pencil p={[0.62, 0.85, -0.25]} f={f} />
        <Sparkles f={f} c={[0, 1.4, -0.3]} n={12} /><FgCones /></group>;
    case 'akhirpluit':
      return <group><Gate f={f} sign="PARKIR SAKTI" />
        <Whistle p={[0.45, 1.8 + Math.abs(Math.sin(lf * 0.32)) * 0.14, 0.05]} s={0.66} r={[0, 0, wig * 0.3]} />
        <FlyingPapers f={f} n={14} cols={[PINK, YE, CYAN, OR]} />
        <Sparkles f={f} c={[0, 1.8, -0.2]} n={14} /><Coins f={f} /><FgCones /></group>;
    default:
      return <group><Sky /><Floor /></group>;
  }
};
export const SetBefore: React.FC<P> = ({f, st}) => (<><SetScene f={f} />{st.cars.map((c, i) => <Scooter key={i} c={c} />)}</>);
export const SetAfter: React.FC<P> = () => null;
