const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const lerp = (a, b, t) => a + (b - a) * t;

export function createNoise(seed = 1337) {
  let s = seed >>> 0;
  const rnd = () => {
    s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const base = new Uint8Array(256);
  for (let i = 0; i < 256; i++) base[i] = i;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const t = base[i]; base[i] = base[j]; base[j] = t;
  }
  const perm = new Uint8Array(512);
  for (let i = 0; i < 512; i++) perm[i] = base[i & 255];
  const GX = new Float32Array(16), GY = new Float32Array(16);
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; GX[i] = Math.cos(a); GY[i] = Math.sin(a); }
  function n2(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const X = xi & 255, Y = yi & 255;
    const u = fade(xf), v = fade(yf);
    const aa = perm[perm[X] + Y] & 15, ab = perm[perm[X] + Y + 1] & 15;
    const ba = perm[perm[X + 1] + Y] & 15, bb = perm[perm[X + 1] + Y + 1] & 15;
    const d00 = GX[aa] * xf + GY[aa] * yf;
    const d10 = GX[ba] * (xf - 1) + GY[ba] * yf;
    const d01 = GX[ab] * xf + GY[ab] * (yf - 1);
    const d11 = GX[bb] * (xf - 1) + GY[bb] * (yf - 1);
    return lerp(lerp(d00, d10, u), lerp(d01, d11, u), v) * 1.41;
  }
  function fbm(x, y, oct = 4, lac = 2.03, gain = 0.5) {
    let amp = 1, f = 1, sum = 0, norm = 0;
    for (let i = 0; i < oct; i++) {
      sum += amp * n2(x * f + i * 17.13, y * f - i * 9.71);
      norm += amp; amp *= gain; f *= lac;
    }
    return sum / norm;
  }
  function ridged(x, y, oct = 4, lac = 2.07, gain = 0.5) {
    let amp = 1, f = 1, sum = 0, norm = 0;
    for (let i = 0; i < oct; i++) {
      const n = 1 - Math.abs(n2(x * f + i * 5.3, y * f + i * 11.9));
      sum += amp * n * n; norm += amp; amp *= gain; f *= lac;
    }
    return sum / norm;
  }
  function warp(x, y, amt = 0.6) {
    return [x + amt * n2(x + 13.7, y - 4.1), y + amt * n2(x - 8.3, y + 21.9)];
  }
  return { n2, fbm, ridged, warp, rnd };
}
