// Solids for the checkers: one shared stage shell — far bank/hills wall at z=-3.5 (every shot redresses
// the same bridge stage). Deck, palang, hut and desk are visual-only: global solids for shot-specific
// furniture spuriously flag actors who stand on that spot in other shots. Every waiver needs a written reason.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [[-6, 6, 0, 4.5, -3.7, -3.5, 'far bank']];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  // ibulewat: penjaga stands ON a wooden crate (set.tsx prop at [-1.1,0.22,-0.65], top y=0.45)
  // to lift the palang and wave; feet are on the crate top, not floating.
  {key: 'ibulewat0', kind: 'FLOOR', why: 'penjaga berdiri di atas peti kayu (prop set, permukaan y=0.45) untuk mengangkat palang'},
];
