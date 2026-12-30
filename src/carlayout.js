export const BODY_DEF = [
  [-2.28, 0.64, 0.44, 0.78, 4, 3],
  [-2.25, 0.80, 0.33, 0.86, 4.5, 3.5],
  [-2.12, 0.885, 0.25, 0.90, 5, 4],
  [-1.90, 0.90, 0.215, 0.925, 5, 4],
  [-1.50, 0.915, 0.205, 0.945, 5, 4],
  [-1.05, 0.90, 0.205, 0.945, 5, 4],
  [-0.55, 0.878, 0.205, 0.925, 5, 4],
  [0.00, 0.865, 0.205, 0.885, 5, 4],
  [0.45, 0.87, 0.205, 0.865, 5, 4],
  [0.85, 0.885, 0.205, 0.855, 5, 4],
  [1.20, 0.895, 0.21, 0.83, 5, 4],
  [1.52, 0.885, 0.22, 0.79, 5, 4],
  [1.82, 0.86, 0.235, 0.735, 5, 4],
  [2.06, 0.815, 0.26, 0.675, 4.5, 4],
  [2.20, 0.725, 0.30, 0.60, 4.5, 4],
  [2.28, 0.57, 0.36, 0.50, 4, 4],
];

export function bodyAt(z) {
  const d = BODY_DEF;
  if (z <= d[0][0]) return { hw: d[0][1], yb: d[0][2], yt: d[0][3], topN: d[0][4], botN: d[0][5] };
  for (let i = 1; i < d.length; i++) {
    if (z <= d[i][0]) {
      const k = (z - d[i - 1][0]) / (d[i][0] - d[i - 1][0]);
      const L = d[i - 1], H = d[i];
      return { hw: L[1] + (H[1] - L[1]) * k, yb: L[2] + (H[2] - L[2]) * k, yt: L[3] + (H[3] - L[3]) * k, topN: H[4], botN: H[5] };
    }
  }
  const e = d[d.length - 1];
  return { hw: e[1], yb: e[2], yt: e[3], topN: e[4], botN: e[5] };
}

export function topY(z, x) {
  const s = bodyAt(z);
  const yc = (s.yb + s.yt) / 2, hh = (s.yt - s.yb) / 2;
  const ax = Math.min(0.995, Math.abs(x) / s.hw);
  return yc + hh * Math.pow(1 - Math.pow(ax, s.topN), 1 / s.topN);
}

export const HEADLAMP = {
  cx: 0.540, cz: 1.915, ax: 0.175, az: 0.215, taper: 0.12, power: 3.2,
  trim: 0.012, trimZ: 0.008, offTrim: 0.005, offLens: 0.011, offLamp: 0.019,
  projectors: [
    { x: 0.470, z: 1.940, ax: 0.047, az: 0.052 },
    { x: 0.622, z: 1.960, ax: 0.045, az: 0.050 },
  ],
  marker: { x: 0.642, z: 1.770, ax: 0.036, az: 0.050 },
  beam: { x: 0.546, z: 1.950, yOff: 0.024, aimY: 0.10, aimZ: 32, intensity: 100, distance: 90, angle: 0.36, penumbra: 0.8, decay: 1.2 },
};

export function beamOrigin() {
  const b = HEADLAMP.beam;
  return [b.x, topY(b.z, b.x) + b.yOff, b.z];
}
