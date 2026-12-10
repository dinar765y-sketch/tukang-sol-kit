// Solids for the checkers: one shared stage shell — back wall at z=-3.5 (every shot redresses the same stage).
// Furniture/props are visual-only (no solid entry): global solids for shot-specific furniture
// spuriously flag actors who stand on that spot in other shots. Every waiver needs a written reason.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [[-6, 6, 0, 4.5, -3.7, -3.5, 'back wall']];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  // Restage aksi 2026-12-09: atap beats 2-3 kakek stands/walks ON the roof ridge (y=0.82,
  // ridge prop top), not floating — FLOOR gate only knows the stage floor y=0.
  {key: 'atap0', kind: 'FLOOR', why: 'kakek stands on roof ridge prop (y=0.82) waving at kite'},
  {key: 'atap1', kind: 'FLOOR', why: 'kakek tiredWalk along roof ridge prop (y=0.82)'},
  {key: 'atap1~', kind: 'FLOOR', why: 'same ridge walk during camera arc move'},
];
