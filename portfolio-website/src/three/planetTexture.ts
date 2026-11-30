import { CanvasTexture, SRGBColorSpace } from 'three';

const W = 512;
const H = 256;

function fract(x: number) {
  return x - Math.floor(x);
}

function hash2(x: number, y: number, seed: number) {
  return fract(Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453);
}

function smooth(t: number) {
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

// value noise periodic in x so the texture wraps seamlessly around the sphere
function pnoise(x: number, y: number, period: number, seed: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const u = smooth(x - xi);
  const v = smooth(y - yi);
  const wrap = (n: number) => ((n % period) + period) % period;
  const a = hash2(wrap(xi), yi, seed);
  const b = hash2(wrap(xi + 1), yi, seed);
  const c = hash2(wrap(xi), yi + 1, seed);
  const d = hash2(wrap(xi + 1), yi + 1, seed);
  return lerp(lerp(a, b, u), lerp(c, d, u), v);
}

function fbm(x: number, y: number, period: number, seed: number, octaves = 5) {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  for (let o = 0; o < octaves; o++) {
    val += amp * pnoise(x * freq, y * freq, period * freq, seed + o * 101);
    freq *= 2;
    amp *= 0.5;
  }
  return val;
}

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export type SurfaceStyle = 'rocky' | 'banded';

type Options = {
  base: string;
  accent: string;
  style: SurfaceStyle;
  seed: number;
  craters?: number;
};

export type PlanetTextures = {
  map: CanvasTexture;
  bump: CanvasTexture;
};

export function makePlanetTextures({ base, accent, style, seed, craters = 0 }: Options): PlanetTextures {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(W, H);

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = W;
  bumpCanvas.height = H;
  const bctx = bumpCanvas.getContext('2d')!;
  const bimg = bctx.createImageData(W, H);

  const [br, bg, bb] = hexToRgb(base);
  const [ar, ag, ab] = hexToRgb(accent);

  const cells = 8; // noise cells across the equator
  const noise = (u: number, v: number, f: number, s: number) =>
    fbm(u * cells * f, v * cells * 0.5 * f, Math.round(cells * f), s);

  for (let y = 0; y < H; y++) {
    const v = y / H;
    const polar = 1 - 0.3 * Math.pow(Math.abs(v - 0.5) * 2, 3);
    for (let x = 0; x < W; x++) {
      const u = x / W;
      const i = (y * W + x) * 4;

      let t: number;
      if (style === 'banded') {
        const swirl = (noise(u, v, 1.4, seed) - 0.5) * 1.6;
        const band = 0.5 + 0.5 * Math.sin((v * 7 + swirl) * Math.PI * 2);
        const detail = noise(u, v, 3.5, seed + 7);
        t = band * 0.8 + detail * 0.3;
      } else {
        const n = noise(u, v, 1, seed);
        const n2 = noise(u, v, 3, seed + 31);
        t = n * 1.15 + n2 * 0.25;
      }

      const shade = polar * (0.82 + 0.32 * Math.min(1, Math.max(0, t)));
      const r = Math.min(255, lerp(br, ar, Math.min(1, Math.max(0, t))) * shade);
      const g = Math.min(255, lerp(bg, ag, Math.min(1, Math.max(0, t))) * shade);
      const b = Math.min(255, lerp(bb, ab, Math.min(1, Math.max(0, t))) * shade);
      img.data[i] = r;
      img.data[i + 1] = g;
      img.data[i + 2] = b;
      img.data[i + 3] = 255;

      const relief = style === 'banded' ? t : noise(u, v, 2.2, seed + 53);
      const bv = Math.min(255, relief * 255);
      bimg.data[i] = bv;
      bimg.data[i + 1] = bv;
      bimg.data[i + 2] = bv;
      bimg.data[i + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  bctx.putImageData(bimg, 0, 0);

  // impact craters for rocky worlds, drawn with wrap so the seam stays clean
  for (let k = 0; k < craters; k++) {
    const cx = hash2(k, 1, seed) * W;
    const cy = H * 0.12 + hash2(k, 2, seed) * H * 0.76;
    const cr = 4 + hash2(k, 3, seed) * 18;
    for (const ox of [-W, 0, W]) {
      const grad = ctx.createRadialGradient(cx + ox, cy, cr * 0.2, cx + ox, cy, cr);
      grad.addColorStop(0, 'rgba(0,0,0,0.32)');
      grad.addColorStop(0.75, 'rgba(0,0,0,0.12)');
      grad.addColorStop(0.92, 'rgba(255,255,255,0.14)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx + ox, cy, cr, 0, Math.PI * 2);
      ctx.fill();

      const bgrad = bctx.createRadialGradient(cx + ox, cy, 0, cx + ox, cy, cr);
      bgrad.addColorStop(0, 'rgba(0,0,0,0.5)');
      bgrad.addColorStop(1, 'rgba(0,0,0,0)');
      bctx.fillStyle = bgrad;
      bctx.beginPath();
      bctx.arc(cx + ox, cy, cr, 0, Math.PI * 2);
      bctx.fill();
    }
  }

  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  const bump = new CanvasTexture(bumpCanvas);
  return { map, bump };
}
