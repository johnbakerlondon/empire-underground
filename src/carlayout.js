export const BODY_DEF = [
  [-2.28, 0.64, 0.44, 0.78, 4, 3],
  [2.28, 0.57, 0.36, 0.50, 4, 4],
];
export const HEADLAMP = { cx: 0.540, cz: 1.915, ax: 0.175, az: 0.215 };
export function bodyAt(z) { return { hw: 0.8, yb: 0.2, yt: 0.9 }; }
export function topY(z, x) { return 0.8; }
export function beamOrigin() { return [0.546, 0.9, 1.95]; }
