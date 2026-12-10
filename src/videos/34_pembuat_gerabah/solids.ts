// Solids for the checkers: one shared stage shell — back wall at z=-3.5 (every shot redresses the same stage).
// Furniture/props are visual-only (no solid entry): global solids for shot-specific furniture
// spuriously flag actors who stand on that spot in other shots. Every waiver needs a written reason.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [[-6, 6, 0, 4.5, -3.7, -3.5, 'back wall']];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
// FLOOR waivers (restage ronde 2): grandma's feet are on ladder rungs, not floating —
// bengkelrak climbs y 0.12->1.02, tanggarak climbs y 0.08->1.28 (stage.ts climb profile,
// ladder + rungs drawn in set.tsx at her x/z). Keys incl. '~' = camera travelling between keys.
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  ...['bengkelrak0', 'bengkelrak1', 'bengkelrak1~'].map((key) => ({key, kind: 'FLOOR', why: 'grandma climbing ladder to top shelf, feet on rungs (y 0.12->1.02)'})),
  ...['tanggarak0', 'tanggarak1', 'tanggarak1~', 'tanggarak2', 'tanggarak2~'].map((key) => ({key, kind: 'FLOOR', why: 'grandma climbing ladder to top shelf, feet on rungs (y 0.08->1.28)'})),
];
