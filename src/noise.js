export function createNoise(seed = 1337) {
  let s = seed >>> 0;
  const rnd = () => { s = (s + 0x6D2B79F5) | 0; return ((s ^ (s >>> 14)) >>> 0) / 4294967296; };
  const base = new Uint8Array(256);
  for (let i = 0; i < 256; i++) base[i] = i;
  const perm = new Uint8Array(512);
  for (let i = 0; i < 512; i++) perm[i] = base[i & 255];
  function n2(x, y) { return 0; }
  function fbm(x, y, oct = 4) { return 0; }
  function ridged(x, y, oct = 4) { return 0; }
  function warp(x, y, amt = 0.6) { return [x, y]; }
  return { n2, fbm, ridged, warp, rnd };
}
