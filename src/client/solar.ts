/** The sun from close by (`solar.ts`): a ball that is on fire, drawn again and again as it turns, one speck at a time. */
import { hash } from "../shared/field";
import type { SpriteRef } from "./sprites";

/** Three tiles across, and some room for the flames. */
export const SUN_PX = 48;
const SIZE = 128, MID = SIZE / 2;
const TONES = ["#fffce2", "#fff0a6", "#ffdc62", "#ffbc34", "#ff9620", "#ee6a16", "#c2450f"].map((c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)));
const PACKED = TONES.map(([r, g, b]) => (255 << 24) | (b! << 16) | (g! << 8) | r!);
const FAR = Math.SQRT1_2;
const W = 96, H = 48;

let boil: Float32Array | null = null;

/** Smooth noise that closes on itself round the equator. */
function skin(): Float32Array {
  if (boil) return boil;
  boil = new Float32Array(W * H);
  for (const [n, k] of [[6, 0.5], [12, 0.32], [24, 0.18]] as const) {
    const cell = W / n;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const fx = x / cell, fy = y / cell, ix = Math.floor(fx), iy = Math.floor(fy);
      const s = (t: number) => t * t * (3 - 2 * t), u = s(fx - ix), v = s(fy - iy);
      const at = (a: number, b: number) => hash((a % n) + n * 31, b + n * 7);
      boil[y * W + x]! += k * ((at(ix, iy) * (1 - u) + at(ix + 1, iy) * u) * (1 - v) + (at(ix, iy + 1) * (1 - u) + at(ix + 1, iy + 1) * u) * v);
    }
  }
  return boil;
}

export class Solar {
  readonly ref: SpriteRef;
  private readonly g: CanvasRenderingContext2D;
  private readonly px: ImageData;
  private readonly dots: Uint32Array;
  /** Which way round it is: rows of a rotation, from the picture to the ball. */
  private m = [1, 0, 0, 0, 1, 0, 0, 0, 1];
  private paintedAt = -Infinity;

  constructor() {
    const c = document.createElement("canvas");
    c.width = c.height = SIZE;
    this.g = c.getContext("2d")!;
    this.px = this.g.createImageData(SIZE, SIZE);
    this.dots = new Uint32Array(this.px.data.buffer);
    this.ref = { img: c, sx: 0, sy: 0, w: SIZE, h: SIZE, rev: 0 };
  }

  /** It has rolled this far, in tiles, over ground that is seen from above at half a right angle. */
  roll(dx: number, dy: number, r: number): void {
    const wx = -dy / r, wy = (dx * FAR) / r, wz = (-dx * FAR) / r, a = Math.hypot(wx, wy, wz);
    if (a < 1e-5) return;
    const x = wx / a, y = wy / a, z = wz / a, c = Math.cos(a), s = Math.sin(a), t = 1 - c;
    const q = [t * x * x + c, t * x * y - s * z, t * x * z + s * y, t * x * y + s * z, t * y * y + c, t * y * z - s * x, t * x * z - s * y, t * y * z + s * x, t * z * z + c];
    const { m } = this, out: number[] = [];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) out.push(q[i * 3]! * m[j]! + q[i * 3 + 1]! * m[3 + j]! + q[i * 3 + 2]! * m[6 + j]!);
    this.m = out;
  }

  /** `heat`: how high the flames are, 1 as usual. */
  paint(now: number, heat = 1): void {
    if (now - this.paintedAt < 60) return;
    this.paintedAt = now;
    const map = skin(), { m, dots } = this, t = now * 0.001;
    dots.fill(0);
    // Tongues of flame, each with a mind of its own
    const lick = Array.from({ length: 128 }, (_, i) => {
      const a = (i / 128) * Math.PI * 2;
      const f = Math.sin(a * 7 + t * 2.1) + Math.sin(a * 11 - t * 3.3) + Math.sin(a * 17 + t * 5.1) * 0.7;
      return SUN_PX + 2 + Math.max(0, f * 2.6 + 1.4) * heat;
    });
    for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
      const px = x + 0.5 - MID, py = MID - y - 0.5, r = Math.hypot(px, py);
      if (r > SUN_PX + 14) continue;
      if (r > SUN_PX) {
        const a = Math.atan2(py, px), l = lick[Math.floor(((a / (Math.PI * 2) + 1) % 1) * 128)]!;
        if (r < l) dots[y * SIZE + x] = PACKED[r < SUN_PX + 1.2 ? 6 : r > l - 1.4 ? 5 : r > l - 3.4 ? 4 : 3]!;
        continue;
      }
      const nx = px / SUN_PX, ny = py / SUN_PX, nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
      const ox = m[0]! * nx + m[3]! * ny + m[6]! * nz, oy = m[1]! * nx + m[4]! * ny + m[7]! * nz, oz = m[2]! * nx + m[5]! * ny + m[8]! * nz;
      const u = Math.floor(((Math.atan2(oz, ox) / (Math.PI * 2) + 1 + t * 0.004) % 1) * W), v = Math.min(H - 1, Math.floor((Math.asin(Math.max(-1, Math.min(1, oy))) / Math.PI + 0.5) * H));
      const n = map[v * W + u]!;
      // Darker towards the edge, and where it is cooler
      let k = (1 - nz) * 2.6 + (0.62 - n) * 7.5 + 0.7;
      if (n < 0.3) k += 1.4;
      k += ((x + y) & 1 ? 0.28 : -0.28);
      dots[y * SIZE + x] = PACKED[r > SUN_PX - 1.1 ? 5 : Math.max(0, Math.min(5, Math.round(k)))]!;
    }
    this.g.putImageData(this.px, 0, 0);
    this.ref.rev!++;
  }
}
