// Set: 14 latar berpindah, palet UNGU+MINT, desa pegunungan. Tiap tempat beda
// palet+lantai+props hero. Motor boks buku = prop jangkar; tulisan hero hanya di <=7 shot.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '21_perpus_motor/vo_track.mp3', bed: null};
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
const Glass: React.FC<{p: V; s: V; r?: V; o?: number; c?: string}> = ({p, s, r, o = 0.35, c = '#7fe8c8'}) => <mesh position={p} scale={s} rotation={r}><boxGeometry args={[1, 1, 1]} /><meshBasicMaterial color={c} transparent opacity={o} depthWrite={false} /></mesh>;
const R = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = '#5b2a9a', fg = '#eafff5', r}) => {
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
const sky = (a: string, b: string, c2: string) => (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, a); gr.addColorStop(0.6, b); gr.addColorStop(1, c2);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.9)';
  for (let i = 0; i < 7; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.34, s = 22 + R(i + 7) * 38;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.34, 0, 0, 7); g.fill(); } }
};
const ground = (base: string, speck: string, line?: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { g.fillStyle = speck; g.globalAlpha = 0.12 + R(i) * 0.3;
    g.beginPath(); g.ellipse(R(i + 9) * w, R(i + 31) * h, 5 + R(i + 5) * 18, 3 + R(i + 7) * 7, R(i) * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1;
  if (line) { g.fillStyle = line; for (let x = 0; x < w; x += 170) g.fillRect(x, h * 0.46, 92, 16); }
};
const wallTex = (base: string, stripe: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 92) { g.fillStyle = stripe; g.globalAlpha = 0.4; g.fillRect(x, 0, 38, h); g.globalAlpha = 1; }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(0,0,0,${0.04 + R(i) * 0.09})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h, 30 + R(i + 9) * 80, 12 + R(i + 3) * 30, 0, 0, 7); g.fill(); }
};
const bukuKosongTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#fdf6e0'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#5b2a9a'; g.lineWidth = 18; g.strokeRect(14, 14, w - 28, h - 28);
  g.fillStyle = '#5b2a9a'; g.textAlign = 'center'; g.font = `bold ${h * 0.1}px Georgia,serif`;
  g.fillText('BUKU KOSONG', w / 2, h * 0.17, w * 0.86);
  g.font = `${h * 0.062}px Georgia,serif`; g.fillStyle = '#2f7a6a';
  g.fillText('untuk ditulis warga sendiri', w / 2, h * 0.27, w * 0.86);
  g.strokeStyle = 'rgba(91,42,154,.4)'; g.lineWidth = 4;
  for (let i = 0; i < 6; i++) { const y = h * (0.42 + i * 0.09); g.beginPath(); g.moveTo(w * 0.13, y); g.lineTo(w * 0.87, y); g.stroke(); }
  g.fillStyle = '#8a7a5a'; g.font = `italic ${h * 0.055}px Georgia,serif`;
  g.fillText('(halaman pertama masih kosong)', w / 2, h * 0.92, w * 0.86);
};
const daftarTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#fdf6e0'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#2f7a6a'; g.lineWidth = 14; g.strokeRect(12, 12, w - 24, h - 24);
  g.fillStyle = '#3a2c1c'; g.textAlign = 'center'; g.font = `bold ${h * 0.11}px Georgia,serif`;
  g.fillText('DAFTAR BUKU', w / 2, h * 0.18, w * 0.86);
  const rows = ['cerita panen', 'buku bergambar', 'cara tanam kopi', 'dongeng sungai'];
  g.textAlign = 'left'; g.font = `${h * 0.075}px Georgia,serif`; g.fillStyle = '#5a4632';
  rows.forEach((r, i) => g.fillText('• ' + r, w * 0.14, h * (0.4 + i * 0.15), w * 0.78));
};
// ---------- shared props ----------
const BOOKCOLS = ['#7a3aa8', '#2fbf9a', '#f2b234', '#e85a7a', '#3a9ad8', '#c8432a'];
const Books: React.FC<{p: V; n?: number; w?: number; h?: number}> = ({p, n = 7, w = 0.09, h = 0.34}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => <B key={i} c={BOOKCOLS[i % 6]} p={[(i - (n - 1) / 2) * (w + 0.015), h / 2, 0]} s={[w, h * (0.85 + R(i + 4) * 0.3), 0.2]} r={[0, 0, i === n - 1 ? 0.18 : 0]} />)}
</group>);
const Motor: React.FC<{p: V; f: number; hero?: boolean; plastic?: boolean; sign?: string; s?: number}> = ({p, f, hero = false, plastic = false, sign, s = 1}) => (<group position={p} scale={[s, s, s]}>
  {[-0.46, 0.46].map((x, i) => <group key={i} position={[x, 0.29, 0]}>
    <Tor c="#2a2438" p={[0, 0, 0]} s={0.27} />
    <C c="#8a8f9a" p={[0, 0, 0.02]} s={[0.07, 0.06, 0.07]} r={[Math.PI / 2, 0, 0]} />
    {[0, 1, 2].map((k) => <B key={k} c="#b8bcc8" p={[0, 0, 0.01]} s={[0.5, 0.035, 0.02]} r={[0, 0, k * 1.05 + f * 0.12]} />)}
  </group>)}
  <B c="#5b2a9a" p={[0.02, 0.52, 0]} s={[0.78, 0.2, 0.24]} r={[0, 0, 0.1]} />
  <B c="#7a3aa8" p={[0.34, 0.68, 0]} s={[0.34, 0.3, 0.22]} r={[0, 0, -0.35]} />
  <B c="#2a2438" p={[-0.12, 0.72, 0]} s={[0.52, 0.09, 0.26]} />
  <C c="#3a3448" p={[0.52, 0.82, 0]} s={[0.03, 0.5, 0.03]} r={[0, 0, -0.4]} />
  <C c="#2a2438" p={[0.62, 1.02, 0]} s={[0.025, 0.44, 0.025]} r={[Math.PI / 2, 0, 0]} />
  <Glow c="#ffd98a" p={[0.56, 0.86, 0.08]} s={0.075} />
  <C c="#8a8f9a" p={[-0.28, 0.34, 0.1]} s={[0.045, 0.62, 0.045]} r={[0, 0, Math.PI / 2.25]} />
  {/* boks buku ungu */}
  <group position={[-0.58, 0.98, 0]}>
    <B c="#5b2a9a" p={[0, 0, 0]} s={[0.62, 0.62, 0.46]} />
    <B c="#2fbf9a" p={[0, 0.34, 0]} s={[0.66, 0.07, 0.5]} />
    <Books p={[0, 0.36, 0]} n={5} w={0.08} h={0.24} />
    {hero && <Sign text={sign ?? 'PERPUS|MOTOR'} p={[0, -0.02, 0.245]} w={0.54} h={0.4} bg="#eafff5" fg="#5b2a9a" />}
    {plastic && <Glass p={[0, 0.05, 0.02]} s={[0.7, 0.78, 0.54]} o={0.22} />}
  </group>
</group>);
const Tree: React.FC<{p: V; s?: number; c?: string}> = ({p, s = 1, c = '#2f7a4a'}) => (<group position={p} scale={[s, s, s]}>
  <C c="#5a4028" p={[0, 0.7, 0]} s={[0.11, 1.4, 0.11]} />
  <S c={c} p={[0, 1.75, 0]} s={[0.72, 0.62, 0.6]} />
  <S c={c} p={[-0.5, 1.4, 0.1]} s={[0.48, 0.42, 0.42]} />
  <S c={c} p={[0.5, 1.45, -0.05]} s={[0.5, 0.44, 0.44]} />
</group>);
const House: React.FC<{p: V; wall: string; roof: string; s?: number}> = ({p, wall, roof, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <B c={wall} p={[0, 0.55, 0]} s={[1.15, 1.1, 0.8]} />
  <Cone c={roof} p={[0, 1.42, 0]} s={[0.95, 0.68, 0.72]} r={[0, Math.PI / 4, 0]} />
  <B c="#5a4028" p={[-0.22, 0.42, 0.42]} s={[0.34, 0.84, 0.05]} />
  <mesh position={[0.3, 0.72, 0.42]}><planeGeometry args={[0.34, 0.4]} /><meshBasicMaterial color="#ffca7a" toneMapped={false} /></mesh>
</group>);
const Mountains: React.FC<{c1?: string; c2?: string}> = ({c1 = '#4a6a9a', c2 = '#2f7a6a'}) => (<group>
  <Cone c={c1} p={[-3.1, 1.05, -3.2]} s={[2.0, 2.1, 0.7]} />
  <Cone c={c2} p={[0.2, 0.9, -3.25]} s={[2.4, 1.8, 0.7]} />
  <Cone c={c1} p={[3.2, 1.1, -3.2]} s={[1.9, 2.2, 0.7]} />
  <Cone c="#ffffff" p={[3.2, 1.95, -3.15]} s={[0.45, 0.55, 0.5]} />
  <Cone c="#ffffff" p={[-3.1, 1.85, -3.15]} s={[0.42, 0.5, 0.5]} />
</group>);
const Birds: React.FC<{f: number}> = ({f}) => (<group>
  {[-1.8, -0.5, 1.3].map((x, i) => <group key={i} position={[x + Math.sin(f * 0.03 + i * 2) * 0.2, 3.85 + i * 0.22, -2.7]}>
    <B c="#3a3a4a" p={[-0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, 0.45 + Math.sin(f * 0.35 + i) * 0.2]} />
    <B c="#3a3a4a" p={[0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, -0.45 - Math.sin(f * 0.35 + i) * 0.2]} />
  </group>)}
</group>);
const Splash: React.FC<{p: V; f: number; big?: number}> = ({p, f, big = 1}) => (<group position={p}>
  {Array.from({length: 10}, (_, i) => { const u = (f * 0.05 + i / 10) % 1;
    return <Glow key={i} c="#dff8ff" p={[(R(i + 2) - 0.5) * 1.15 * big, u * 0.5 * big, 0.18]} s={(0.035 + u * 0.045) * big} />; })}
</group>);
const Leaves: React.FC<{f: number; c?: string}> = ({f, c = '#7fe8a8'}) => (<group>
  {Array.from({length: 8}, (_, i) => { const u = (f * 0.008 + i / 8) % 1;
    return <S key={i} c={c} p={[-1.9 + R(i + 6) * 3.8 + Math.sin(f * 0.05 + i * 2) * 0.16, 2.7 - u * 2.5, 0.55]} s={[0.07, 0.035, 0.02]} r={[0, 0, f * 0.06 + i]} />; })}
</group>);
const FgRocks: React.FC<{c?: string}> = ({c = '#6e7280'}) => (<group>
  <S c={c} p={[-1.55, 0.14, 1.2]} s={[0.5, 0.3, 0.42]} />
  <S c={c} p={[1.6, 0.12, 1.25]} s={[0.44, 0.26, 0.4]} />
  <S c="#2fbf9a" p={[-0.8, 0.07, 1.35]} s={[0.34, 0.13, 0.26]} />
  <S c="#2f7a4a" p={[0.85, 0.07, 1.4]} s={[0.36, 0.13, 0.26]} />
</group>);
const Outdoor: React.FC<{f: number; id: string; skyId: string; skyDraw: (g: G, w: number, h: number) => void; groundDraw: (g: G, w: number, h: number) => void; sun?: V; children?: React.ReactNode}> =
  ({f, id, skyId, skyDraw, groundDraw, sun = [2.7, 3.8, -3.3], children}) => (<group>
    <Tex id={skyId} p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={skyDraw} basic />
    <Glow c="#ffd98a" p={sun} s={0.42} /><Glow c="#fff3c8" p={[sun[0], sun[1], sun[2] + 0.05]} s={0.3} />
    <Mountains />
    <Tex id={id} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={groundDraw} />
    <Birds f={f} />
    {children}
  </group>);
const ShelfUnit: React.FC<{p: V; ry?: number}> = ({p, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  {[-0.75, 0.75].map((x, i) => <B key={i} c="#4a2a6a" p={[x, 1.15, 0]} s={[0.09, 2.3, 0.4]} />)}
  {[0.25, 0.95, 1.65, 2.28].map((y, i) => <group key={i}>
    <B c="#5b2a9a" p={[0, y, 0]} s={[1.6, 0.07, 0.42]} />
    {i < 3 && <Books p={[-0.35, y + 0.04, 0.03]} n={6} />}
    {i < 3 && <Books p={[0.42, y + 0.04, 0.03]} n={5} h={0.3} />}
  </group>)}
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t, lf} = shotAt(f);
  const mx = -1.15 + 2.3 * t;
  switch (name) {
    case 'seberang': case 'sungai': {
      const big = name === 'sungai';
      return <Outdoor f={f} id="g-river" skyId="sky-mint" skyDraw={sky('#3a9ad8', '#8fe8d8', '#eafff5')} groundDraw={ground('#3a9ac8', '#bff0ff')}>
        {[-2.2, -0.9, 0.6, 2.0].map((x, i) => <S key={i} c="#6e8a9a" p={[x, 0.1, -1.25 - (i % 2) * 0.5]} s={[0.62, 0.34, 0.5]} />)}
        {Array.from({length: 7}, (_, i) => <B key={i} c="#dff8ff" p={[-2.6 + i * 0.85 + Math.sin(f * 0.09 + i * 2) * 0.1, 0.045, 0.75 - (i % 3) * 0.55]} s={[0.52, 0.03, 0.09]} />)}
        <Tree p={[-2.55, 0, -1.7]} s={1.15} /><Tree p={[2.6, 0, -1.8]} s={1.3} c="#2f9a6a" />
        <Motor p={[mx, 0.02, -0.28]} f={f} hero={!big} plastic={big} s={0.78} />
        <Splash p={[mx - 0.45, 0.06, -0.05]} f={f} big={big ? 1.35 : 1} />
        <Splash p={[mx + 0.5, 0.06, -0.05]} f={f + 6} big={big ? 1.2 : 0.85} />
        {big && <Sign text="TANPA JEMBATAN" p={[0.95, 2.15, -1.55]} w={1.35} h={0.42} bg="#eafff5" fg="#2a5a8a" r={[0, 0, -0.04]} />}
        <FgRocks c="#5a7a8a" />
      </Outdoor>; }
    case 'tanpa_jalan':
      return <Outdoor f={f} id="g-desa" skyId="sky-mint" skyDraw={sky('#3a9ad8', '#8fe8d8', '#eafff5')} groundDraw={ground('#7a4028', '#7a3a22')}>
        <House p={[-2.15, 0.55, -2.15]} wall="#f4ead6" roof="#5b2a9a" />
        <House p={[0.35, 0.95, -2.45]} wall="#bff0dd" roof="#7a3aa8" s={0.9} />
        <House p={[2.35, 0.5, -2.1]} wall="#f7e3b8" roof="#2f7a6a" s={1.05} />
        <B c="#7a4a22" p={[-1.45, 0.85, -1.35]} s={[0.09, 1.7, 0.09]} />
        <B c="#7a4a22" p={[1.5, 0.85, -1.35]} s={[0.09, 1.7, 0.09]} />
        <Sign text="DESA|TANPA JALAN" p={[-0.25, 1.85, -1.32]} w={1.35} h={0.62} bg="#5b2a9a" fg="#eafff5" />
        <Motor p={[mx, 0, -0.28]} f={f} hero s={0.8} />
        <Tree p={[-2.7, 0, -0.9]} /><Tree p={[2.75, 0, -1.0]} c="#2f9a6a" />
        <FgRocks c="#8a5a3a" />
      </Outdoor>;
    case 'tanya': case 'muat': {
      const muat = name === 'muat';
      return <group>
        <Tex id="wall-gudang" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallTex('#3a2a5e', '#5b2a9a')} />
        <Tex id="g-semen" p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={ground('#7a7f8c', '#565b68')} />
        <ShelfUnit p={[-2.15, 0, -1.55]} />
        <ShelfUnit p={[2.2, 0, -1.55]} />
        <ShelfUnit p={[0, 0, -1.78]} />
        <Sign text="GUDANG BUKU KOTA" p={[0, 3.12, -1.8]} w={1.8} h={0.44} bg="#2fbf9a" fg="#173a2e" />
        {muat
          ? <><Motor p={[0.62, 0, -0.2]} f={f} />
              <group position={[0.02, 0.72, -0.05]}><B c="#5b2a9a" p={[0, 0, 0]} s={[0.58, 0.58, 0.44]} /><Books p={[0, 0.3, 0]} n={5} w={0.08} h={0.22} /></group>
              </>
          : <><group position={[0.28, 0.78, -0.05]}><B c="#5b2a9a" p={[0, 0, 0]} s={[0.62, 0.62, 0.46]} />
                <Sign text="300 BUKU" p={[0, 0, 0.245]} w={0.54} h={0.34} bg="#eafff5" fg="#5b2a9a" />
                <Books p={[0, 0.32, 0]} n={5} w={0.08} h={0.24} /></group>
              <Sign text="KENAPA?" p={[0.72, 2.3, -1.55]} w={1.05} h={0.44} bg="#fdf6e0" fg="#5b2a9a" r={[0, 0, -0.04]} />
              <Motor p={[1.45, 0, -0.85]} f={f} /></>}
        <B c="#8a6a48" p={[-1.5, 0.26, 1.15]} s={[0.7, 0.52, 0.58]} r={[0, 0.2, 0]} />
        <Books p={[-1.5, 0.53, 1.15]} n={5} h={0.26} />
        <B c="#5b2a9a" p={[1.55, 0.24, 1.2]} s={[0.64, 0.48, 0.54]} r={[0, -0.15, 0]} />
      </group>; }
    case 'aspal':
      return <Outdoor f={f} id="g-aspal" skyId="sky-city" skyDraw={sky('#4aa8e0', '#a8e8f0', '#fdf0c0')} groundDraw={ground('#4a4a58', '#6e7280', '#f7e3b8')}>
        {[-2.3, -0.4, 1.6].map((x, i) => <group key={i} position={[x, 0, -1.85]}>
          <B c={i % 2 ? '#f4ead6' : '#bff0dd'} p={[0, 0.62, 0]} s={[1.55, 1.24, 0.8]} />
          {Array.from({length: 5}, (_, k) => <B key={k} c={k % 2 ? '#eafff5' : '#2fbf9a'} p={[-0.68 + k * 0.34, 1.42, 0.28]} s={[0.34, 0.05, 0.85]} r={[0.42, 0, 0]} />)}
          {[-0.42, 0, 0.42].map((cx, k) => <S key={k} c={BOOKCOLS[(i + k) % 6]} p={[cx, 0.78, 0.45]} s={[0.2, 0.16, 0.18]} />)}
        </group>)}
        <Sign text="PASAR PAGI" p={[0.35, 2.15, -1.7]} w={1.15} h={0.42} bg="#5b2a9a" fg="#eafff5" />
        <Motor p={[mx, 0, -0.28]} f={f} hero s={0.8} />
        {Array.from({length: 6}, (_, i) => <Glow key={i} c="#d8d2c4" p={[mx - 1.0 - i * 0.22, 0.16 + i * 0.07, 0.05]} s={0.06 + i * 0.02} />)}
        <FgRocks c="#6e7280" />
      </Outdoor>;
    case 'bungkus':
      return <Outdoor f={f} id="g-tanah" skyId="sky-mint" skyDraw={sky('#3a9ad8', '#8fe8d8', '#eafff5')} groundDraw={ground('#65401f', '#5a3a20')}>
        {[-2.4, 2.45].map((x, i) => <group key={i} position={[x, 0, -1.35]}>
          <C c="#7a9a4a" p={[0, 1.05, 0]} s={[0.1, 2.1, 0.1]} r={[0, 0, i ? -0.12 : 0.12]} />
          {[0, 1, 2, 3, 4].map((k) => <S key={k} c="#2f9a4a" p={[Math.cos(k * 1.26) * 0.72, 2.25 + Math.sin(k * 2.1) * 0.14, Math.sin(k * 1.26) * 0.3]} s={[0.78, 0.13, 0.3]} r={[0, 0, Math.cos(k * 1.26) * 0.55]} />)}
          <S c="#f2d24a" p={[0.18, 1.85, 0.22]} s={[0.17, 0.26, 0.17]} />
        </group>)}
        <Motor p={[0.38, 0, -0.25]} f={f} plastic={t > 0.45} s={0.85} />
        {t <= 0.45 && <Glass p={[-0.43, 1.45, 0.1]} s={[0.72, 0.5, 0.55]} o={0.45} r={[0, 0, 0.25]} />}
        <Sign text="JANGAN BASAH!" p={[0.1, 2.32, -1.5]} w={1.35} h={0.44} bg="#eafff5" fg="#5b2a9a" r={[0, 0, 0.03]} />
        <Leaves f={f} />
        <FgRocks c="#8a6a48" />
      </Outdoor>;
    case 'tanah':
      return <Outdoor f={f} id="g-tebing" skyId="sky-mint" skyDraw={sky('#3a9ad8', '#8fe8d8', '#eafff5')} groundDraw={ground('#9a6a42', '#6a4526')}>
        <B c="#7a4a5e" p={[-2.5, 1.25, -1.9]} s={[2.2, 2.5, 1.1]} r={[0, 0, 0.1]} />
        <B c="#8a5a6a" p={[2.55, 1.05, -1.95]} s={[2.0, 2.1, 1.1]} r={[0, 0, -0.08]} />
        {[-1.6, 0.2, 1.8].map((x, i) => <Cone key={i} c="#2f7a4a" p={[x, 2.35, -2.1]} s={[0.42, 1.05, 0.42]} />)}
        <B c="#c8a878" p={[0, 0.03, -0.2]} s={[5.6, 0.06, 1.05]} />
        <Sign text="JALAN|MENYEMPIT" p={[0.55, 2.05, -1.45]} w={1.15} h={0.58} h={0.42} bg="#f2b234" fg="#4a2a12" r={[0, 0, -0.05]} />
        <Motor p={[mx, 0.05, -0.28]} f={f} plastic s={0.8} />
        {Array.from({length: 6}, (_, i) => <Glow key={i} c="#d8b898" p={[mx - 1.0 - i * 0.2, 0.18 + i * 0.08, 0.08]} s={0.055 + i * 0.02} />)}
        <FgRocks c="#7a5a48" />
      </Outdoor>;
    case 'jembatan':
      return <Outdoor f={f} id="g-jurang" skyId="sky-mint" skyDraw={sky('#3a9ad8', '#8fe8d8', '#eafff5')} groundDraw={ground('#2f6a8a', '#8fd8f0')}>
        <B c="#5a7a4a" p={[-2.7, 0.55, -0.7]} s={[1.7, 1.15, 2.6]} />
        <B c="#4a6a42" p={[2.75, 0.55, -0.7]} s={[1.7, 1.15, 2.6]} />
        {Array.from({length: 11}, (_, i) => <B key={i} c={i % 2 ? '#c8a86a' : '#b8945a'} p={[-2.1 + i * 0.42, 0.16 + Math.sin(i / 10 * Math.PI) * 0.14, -0.2]} s={[0.4, 0.07, 0.92]} />)}
        {[-0.62, 0.22].map((z, j) => <group key={j}>
          <C c="#8a6a44" p={[0, 0.78, z]} s={[0.028, 4.5, 0.028]} r={[0, 0, Math.PI / 2]} />
          {[-2.0, -1.0, 0, 1.0, 2.0].map((x, i) => <C key={i} c="#a8845a" p={[x, 0.5, z]} s={[0.04, 0.68, 0.04]} />)}
        </group>)}
        <Sign text="SELEBAR BAN" p={[1.35, 1.95, -1.5]} w={1.2} h={0.42} bg="#eafff5" fg="#5a4028" r={[0, 0, 0.05]} />
        <Motor p={[mx, 0.24, -0.28]} f={f} hero plastic s={0.78} />
        <Tree p={[-2.8, 0.9, -1.8]} /><Tree p={[2.85, 0.9, -1.9]} c="#2f9a6a" />
        <Splash p={[0, 0.05, 0.7]} f={f} big={0.8} />
      </Outdoor>;
    case 'sawah':
      return <Outdoor f={f} id="g-sawah" skyId="sky-mint" skyDraw={sky('#3a9ad8', '#8fe8d8', '#eafff5')} groundDraw={ground('#5a9a4a', '#3a7a32')}>
        {[0, 1, 2, 3].map((i) => <group key={i} position={[0, 0.32 + i * 0.42, -1.55 - i * 0.42]}>
          <B c={i % 2 ? '#7fd8c8' : '#5ab8d8'} p={[0, 0, 0]} s={[6.4 - i * 0.7, 0.3, 0.62]} />
          <B c="#3a8a3a" p={[0, 0.18, 0.3]} s={[6.4 - i * 0.7, 0.09, 0.1]} />
          {Array.from({length: 9}, (_, k) => <Cone key={k} c="#8fe86a" p={[-2.6 + k * 0.65 + (i % 2) * 0.3, 0.3, 0.05]} s={[0.11, 0.34, 0.11]} />)}
        </group>)}
        <group position={[-0.35, 0.55, -0.05]} rotation={[0, 0, 0.7]}>
          <C c="#7a4a22" p={[0, 0, 0]} s={[0.03, 0.72, 0.03]} />
          <B c="#8a8f9a" p={[0.14, -0.36, 0]} s={[0.3, 0.07, 0.04]} r={[0, 0, -0.5]} />
        </group>
        <Tex id="daftar" p={[0.14, 1.0, -0.45]} s={[0.62, 0.8]} r={[0, 0, -0.05]} draw={daftarTex} basic />
        <Motor p={[1.75, 0, -1.05]} f={f} plastic />
        <Leaves f={f} c="#b8f0a8" />
        <FgRocks c="#5a8a5a" />
      </Outdoor>;
    case 'menunggu': case 'mengajar': {
      const ajar = name === 'mengajar';
      return <Outdoor f={f} id="g-balai" skyId="sky-mint" skyDraw={sky('#3a9ad8', '#8fe8d8', '#eafff5')} groundDraw={ground('#7c4526', '#8a4a2e')}>
        <group position={[0, 0, -2.0]}>
          <B c="#eafff5" p={[0, 0.95, 0]} s={[3.6, 1.9, 0.7]} />
          <Cone c="#2fbf9a" p={[0, 2.35, 0]} s={[2.55, 1.05, 0.95]} r={[0, Math.PI / 4, 0]} />
          {[-1.45, -0.5, 0.5, 1.45].map((x, i) => <C key={i} c="#5b2a9a" p={[x, 0.95, 0.42]} s={[0.07, 1.9, 0.07]} />)}
          <B c="#8a6a48" p={[0, 0.14, 0.55]} s={[3.8, 0.28, 0.9]} />
        </group>
        <Sign text="BALAI DESA" p={[0, 2.7, -1.15]} w={1.45} h={0.44} bg="#5b2a9a" fg="#eafff5" />
        <C c="#8a8f9a" p={[-2.25, 1.5, -1.15]} s={[0.035, 3.0, 0.035]} />
        <B c="#c8432a" p={[-1.98, 2.78 + Math.sin(f * 0.1) * 0.03, -1.15]} s={[0.56, 0.2, 0.03]} />
        <B c="#fdf6e0" p={[-1.98, 2.58 + Math.sin(f * 0.1) * 0.03, -1.15]} s={[0.56, 0.2, 0.03]} />
        {ajar
          ? <><group position={[0.02, 0, -0.85]}>
                <B c="#24382e" p={[0, 1.12, 0]} s={[1.05, 1.15, 0.07]} />
                <Sign text={'A B C|a b c'} p={[0, 1.16, 0.05]} w={0.92} h={0.92} bg="#24382e" fg="#ffe9a0" />
                {[-0.42, 0.42].map((x, i) => <B key={i} c="#7a4a22" p={[x, 0.3, 0]} s={[0.07, 0.62, 0.07]} />)}
              </group>
              <Books p={[-1.35, 0.28, -0.55]} n={6} h={0.3} /></>
          : <><Motor p={[-1.75, 0, -0.95]} f={f} plastic />
              {Array.from({length: 7}, (_, i) => <Cone key={i} c={BOOKCOLS[i % 6]} p={[-1.8 + i * 0.6, 2.42 - Math.abs(i - 3) * 0.07 + Math.sin(f * 0.07 + i) * 0.03, -1.25]} s={[0.14, 0.3, 0.03]} r={[0, 0, Math.PI]} />)}</>}
        <Tree p={[2.65, 0, -1.25]} c="#2f9a6a" />
        <FgRocks c="#a86a4a" />
      </Outdoor>; }
    case 'sekolah':
      return <Outdoor f={f} id="g-sekolah" skyId="sky-mint" skyDraw={sky('#3a9ad8', '#8fe8d8', '#eafff5')} groundDraw={ground('#6ab85a', '#4a9a42')}>
        <group position={[-0.55, 0, -2.05]}>
          <B c="#f7e3b8" p={[0, 0.95, 0]} s={[3.4, 1.9, 0.7]} />
          <Cone c="#5b2a9a" p={[0, 2.32, 0]} s={[2.45, 1.0, 0.95]} r={[0, Math.PI / 4, 0]} />
          {[-1.15, 0, 1.15].map((x, i) => <mesh key={i} position={[x, 1.15, 0.37]}><planeGeometry args={[0.62, 0.72]} /><meshBasicMaterial color="#bfe8ff" toneMapped={false} /></mesh>)}
        </group>
        <Sign text="SEKOLAH DESA" p={[-0.55, 2.88, -1.45]} w={1.55} h={0.44} bg="#5b2a9a" fg="#eafff5" />
        <group position={[2.05, 0, -1.15]}>
          <B c="#7a4a22" p={[-0.55, 0.85, 0]} s={[0.07, 1.7, 0.07]} r={[0, 0, 0.28]} />
          <B c="#7a4a22" p={[0.55, 0.85, 0]} s={[0.07, 1.7, 0.07]} r={[0, 0, -0.28]} />
          <B c="#5b2a9a" p={[0, 1.68, 0]} s={[1.35, 0.07, 0.07]} />
          <group position={[Math.sin(f * 0.06) * 0.22, 0, 0]}>
            <C c="#8a7a5a" p={[-0.2, 1.05, 0]} s={[0.018, 1.25, 0.018]} />
            <C c="#8a7a5a" p={[0.2, 1.05, 0]} s={[0.018, 1.25, 0.018]} />
            <B c="#2fbf9a" p={[0, 0.42, 0]} s={[0.58, 0.06, 0.34]} />
          </group>
        </group>
        <group position={[-0.85, 0.72, 0.12]} rotation={[-0.35, 0, 0]}>
          <B c="#e85a7a" p={[-0.19, 0, 0]} s={[0.38, 0.5, 0.04]} r={[0, 0.22, 0]} />
          <B c="#fdf6e0" p={[0.19, 0, 0]} s={[0.38, 0.5, 0.04]} r={[0, -0.22, 0]} />
          <Glow c="#f2b234" p={[-0.19, 0.08, 0.05]} s={0.09} />
          <S c="#2f7a4a" p={[0.19, -0.05, 0.05]} s={[0.13, 0.09, 0.03]} />
        </group>
        <B c="#c8a878" p={[0.55, 0.16, -0.45]} s={[1.7, 0.08, 0.7]} />
        <Leaves f={f} />
        <FgRocks c="#6a9a5a" />
      </Outdoor>;
    case 'pohon':
      return <Outdoor f={f} id="g-pohon" skyId="sky-mint" skyDraw={sky('#3a9ad8', '#8fe8d8', '#eafff5')} groundDraw={ground('#4a9a52', '#2f7a3a')}>
        <group position={[0.15, 0, -1.65]}>
          <C c="#5a4028" p={[0, 1.35, 0]} s={[0.34, 2.7, 0.34]} />
          {[-0.75, 0.75].map((x, i) => <C key={i} c="#5a4028" p={[x * 0.62, 2.45, 0]} s={[0.13, 1.5, 0.13]} r={[0, 0, x > 0 ? -0.75 : 0.75]} />)}
          <S c="#2f7a4a" p={[0, 3.35, 0]} s={[1.85, 1.05, 1.1]} />
          <S c="#2f9a5a" p={[-1.45, 2.85, 0.15]} s={[1.05, 0.78, 0.85]} />
          <S c="#257a42" p={[1.5, 2.9, -0.1]} s={[1.1, 0.82, 0.9]} />
          {Array.from({length: 9}, (_, i) => <Glow key={i} c="#f2b234" p={[-1.7 + R(i + 3) * 3.4, 2.55 + R(i + 8) * 0.95, 0.72]} s={0.05} />)}
        </group>
        <B c="#7a3aa8" p={[0.1, 0.035, -0.1]} s={[2.7, 0.05, 1.25]} />
        <B c="#2fbf9a" p={[0.1, 0.045, -0.1]} s={[2.35, 0.04, 0.95]} />
        <Books p={[-1.35, 0.06, 0.25]} n={6} h={0.3} />
        <Sign text="BACA BERSAMA" p={[1.1, 1.62, -1.35]} w={1.3} h={0.42} bg="#eafff5" fg="#2f6a3a" r={[0, 0, 0.04]} />
        <Leaves f={f} />
        <FgRocks c="#5a8a5a" />
      </Outdoor>;
    case 'kosong':
      return <group>
        <Tex id="wall-kosong" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallTex('#4a2a7a', '#5b2a9a')} />
        <Tex id="g-meja" p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={ground('#4a2f1a', '#5a3616')} />
        <B c="#5a4028" p={[0, 0.4, -0.75]} s={[3.2, 0.14, 0.9]} />
        <Tex id="buku-kosong" p={[0, 1.12, -0.7]} s={[0.98, 1.3]} r={[0, 0, -0.03]} draw={bukuKosongTex} basic />
        <Books p={[-1.25, 0.47, -0.5]} n={6} h={0.34} />
        <group position={[1.18, 0.62, -0.45]} rotation={[0, 0, -0.5]}>
          <C c="#f2b234" p={[0, 0, 0]} s={[0.035, 0.62, 0.035]} />
          <Cone c="#f4d8b8" p={[0, -0.38, 0]} s={[0.04, 0.14, 0.04]} r={[0, 0, Math.PI]} />
        </group>
        <FgRocks c="#7a5a48" />
      </group>;
    case 'rumah_anak':
      return <Outdoor f={f} id="g-rumah" skyId="sky-mint" skyDraw={sky('#3a9ad8', '#8fe8d8', '#eafff5')} groundDraw={ground('#75522f', '#7a5636')}>
        <group position={[-0.35, 0, -1.95]}>
          <B c="#8a5a36" p={[0, 1.0, 0]} s={[3.3, 2.0, 0.75]} />
          {[0.45, 0.95, 1.45].map((y, i) => <B key={i} c="#6a4526" p={[0, y, 0.4]} s={[3.3, 0.07, 0.04]} />)}
          <Cone c="#5a3a6a" p={[0, 2.42, 0]} s={[2.4, 1.0, 0.95]} r={[0, Math.PI / 4, 0]} />
          <mesh position={[0.85, 1.25, 0.4]}><planeGeometry args={[0.66, 0.76]} /><meshBasicMaterial color="#ffca7a" toneMapped={false} /></mesh>
          <B c="#c8a878" p={[0, 0.18, 0.72]} s={[3.5, 0.12, 0.95]} />
        </group>
        <group position={[1.95, 0, -1.05]}>
          <C c="#7a4a22" p={[-0.65, 0.95, 0]} s={[0.04, 1.9, 0.04]} />
          <C c="#7a4a22" p={[0.65, 0.95, 0]} s={[0.04, 1.9, 0.04]} />
          <C c="#d8d2c4" p={[0, 1.82, 0]} s={[0.015, 1.35, 0.015]} r={[0, 0, Math.PI / 2]} />
          {[-0.42, 0, 0.42].map((x, i) => <B key={i} c={BOOKCOLS[i + 1]} p={[x, 1.55 + Math.sin(f * 0.08 + i * 2) * 0.03, 0.03]} s={[0.34, 0.5, 0.03]} r={[0, 0, Math.sin(f * 0.08 + i) * 0.07]} />)}
        </group>
        <group position={[0.05, 0.72, -0.42]}>
          <B c="#7a4a22" p={[0, -0.06, 0]} s={[0.95, 0.07, 0.62]} />
          <Tex id="buku-kosong" p={[0, 0.14, 0.08]} s={[0.52, 0.68]} r={[-0.75, 0, 0.04]} draw={bukuKosongTex} basic />
        </group>
        <Sign text="RUMAH ANAK" p={[-1.45, 2.25, -1.5]} w={1.2} h={0.42} bg="#eafff5" fg="#6a4526" r={[0, 0, -0.04]} />
        <Tree p={[-2.65, 0, -1.0]} s={0.95} />
        <FgRocks c="#9a7a5a" />
      </Outdoor>;
    case 'kopi':
      return <Outdoor f={f} id="g-kopi" skyId="sky-mint" skyDraw={sky('#3a9ad8', '#8fe8d8', '#eafff5')} groundDraw={ground('#4a3626', '#2e2016')}>
        {[-2.35, -1.15, 1.35, 2.45].map((x, i) => <group key={i} position={[x, 0, -1.35 - (i % 2) * 0.45]}>
          <C c="#5a4028" p={[0, 0.55, 0]} s={[0.08, 1.1, 0.08]} />
          <S c="#1f5a38" p={[0, 1.35, 0]} s={[0.62, 0.72, 0.55]} />
          {Array.from({length: 8}, (_, k) => <Glow key={k} c="#c81e2a" p={[(R(k + i * 9) - 0.5) * 0.95, 1.0 + R(k + 4) * 0.75, 0.42]} s={0.045} />)}
        </group>)}
        <group position={[-0.05, 1.02, 0.02]} rotation={[0, 0, -0.1]}>
          <B c="#fdf6e0" p={[0, 0, 0]} s={[0.46, 0.6, 0.03]} />
          <Sign text="CERITA|WARGA" p={[0, 0.05, 0.03]} w={0.4} h={0.34} bg="#fdf6e0" fg="#5b2a9a" />
        </group>
        <Motor p={[1.7, 0, -0.95]} f={f} hero />
        <group position={[-1.55, 0, 0.55]}>
          <S c="#c8a878" p={[0, 0.34, 0]} s={[0.36, 0.44, 0.32]} />
          <Sign text="KOPI" p={[0, 0.38, 0.32]} w={0.46} h={0.26} bg="#fdf6e0" fg="#4a2a12" />
          {Array.from({length: 6}, (_, i) => <Glow key={i} c="#6a3a1e" p={[-0.18 + (i % 3) * 0.18, 0.8, 0.1]} s={0.05} />)}
        </group>
        <Leaves f={f} c="#5ab87a" />
        <FgRocks c="#5a4632" />
      </Outdoor>;
    case 'pulang':
      return <Outdoor f={f} id="g-senja" skyId="sky-senja" skyDraw={sky('#5b2a9a', '#e87a5a', '#ffd98a')} groundDraw={ground('#8a5a6a', '#5e3a4e')} sun={[-2.55, 2.15, -3.3]}>
        <House p={[2.35, 0.45, -2.1]} wall="#f4ead6" roof="#5b2a9a" s={0.95} />
        <House p={[-2.3, 0.8, -2.35]} wall="#bff0dd" roof="#7a3aa8" s={0.85} />
        <Sign text="SUARA DESA" p={[1.3, 2.05, -1.5]} w={1.3} h={0.44} bg="#5b2a9a" fg="#ffe9a0" r={[0, 0, 0.04]} />
        <Motor p={[mx, 0, -0.28]} f={f} hero s={0.8} />
        <Tree p={[-2.7, 0, -0.95]} c="#3a5a4a" /><Tree p={[2.8, 0, -1.0]} c="#2f6a4a" />
        <Leaves f={f} c="#ffb36b" />
        <FgRocks c="#7a5a6a" />
      </Outdoor>;
    default:
      return <Outdoor f={f} id="g-desa" skyId="sky-mint" skyDraw={sky('#3a9ad8', '#8fe8d8', '#eafff5')} groundDraw={ground('#6ab85a', '#4a9a42')}><FgRocks /></Outdoor>;
  }
};
export const SetAfter: React.FC<P> = () => null;
