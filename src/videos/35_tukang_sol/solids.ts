// Solids for the checkers: one shared stage shell — back wall at z=-3.5 (every shot redresses the same stage).
// Furniture/props are visual-only (no solid entry): global solids for shot-specific furniture
// spuriously flag actors who stand on that spot in other shots. Every waiver needs a written reason.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [[-6, 6, 0, 4.5, -3.7, -3.5, 'back wall']];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  // hujantangga: rich man runs UP the office stairs (y 0 -> 1.05 along the stair
  // prop in set.tsx), youngman slips on a top tread (y=1.25).
  // Feet are on the stair slabs, not floating; checker only knows floor plane + back wall.
  {key: 'hujantangga0', kind: 'FLOOR', why: 'banker runs up stair prop y 0->1.05 + youngman on tread y=1.25 in set.tsx hujantangga, feet on treads'},
  {key: 'hujantangga1', kind: 'FLOOR', why: 'banker runs up stair prop y 0->1.05 + youngman on tread y=1.25 in set.tsx hujantangga, feet on treads'},
  {key: 'hujantangga1~', kind: 'FLOOR', why: 'banker runs up stair prop y 0->1.05 + youngman on tread y=1.25 in set.tsx hujantangga, feet on treads'},
];
