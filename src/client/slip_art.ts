/** The pictures on Ran's slips: as she brushes them, and as they look from three steps behind somebody. */
import { Do, type Strip, When } from "../shared/slips";
import type { SpriteRef } from "./sprites";

// ── With a brush ──

/** x, y and how hard the brush is pressed, on a sheet of 100 by 100. */
type Dab = readonly [number, number, number];
interface Stroke {
  readonly at: readonly Dab[];
  /** In cinnabar: what moves, or what makes the noise. */
  readonly red?: boolean;
}

const line = (...at: Dab[]): Stroke => ({ at });
const red = (...at: Dab[]): Stroke => ({ at, red: true });

/** A small fox on its hind legs at x, y (its feet), `k` times as big, leaning by `lean` and looking left (-1) or right. */
function fox(x: number, y: number, k: number, lean = 0, side: 1 | -1 = 1, how: { sits?: boolean; legs?: number; arm?: readonly [number, number] } = {}): Stroke[] {
  const c = Math.cos(lean * side), s = Math.sin(lean * side), hip = how.sits ? -8 : -16;
  const low = (px: number, py: number, w: number): Dab => [x + px * side * k, y + py * k, w * k];
  // Everything above the hips leans
  const up = (px: number, py: number, w: number): Dab => {
    const rx = px * side, ry = py + 16;
    return [x + (rx * c - ry * s) * k, y + (hip + rx * s + ry * c) * k, w * k];
  };
  const l = how.legs ?? 5, [ax, ay] = how.arm ?? [11, -22];
  return [
    line(up(1, -33, 13), up(0, -26, 17), low(-1, hip, 21), low(-1, hip + 5, 19)),
    line(up(1, -45, 17), up(6, -44, 15), up(14, -41, 3)),
    line(up(-4, -50, 6), up(-6, -61, 1.5)),
    line(up(6, -51, 6), up(7, -62, 1.5)),
    line(low(-7, hip + 3, 5), low(-17, hip - 1, 13), low(-23, hip - 14, 12), low(-20, hip - 25, 2)),
    ...(how.sits ? [line(low(-8, -2, 9), low(10, -2, 9), low(14, -3, 4))] : [line(low(-3, hip + 6, 7), low(-l, -1, 5)), line(low(3, hip + 6, 7), low(l, -1, 5), low(l + 4, -1, 3))]),
    line(up(4, -30, 6), up(ax, ay, 3.5)),
  ];
}

/** A slip of paper, seen a little from the side. */
const paper = (x: number, y: number): Stroke[] => [line([x, y, 3], [x + 24, y - 3, 4.5], [x + 25, y + 38, 3.5], [x + 1, y + 42, 4], [x, y, 3]), line([x + 7, y + 11, 6], [x + 17, y + 10, 7]), line([x + 8, y + 22, 4], [x + 13, y + 19, 6], [x + 18, y + 23, 4]), line([x + 8, y + 32, 6], [x + 18, y + 31, 4])];

function paw(x: number, y: number, tilt: number): Stroke[] {
  const at = (dx: number, dy: number, w: number): Dab => [x + dx * Math.cos(tilt) - dy * Math.sin(tilt), y + dx * Math.sin(tilt) + dy * Math.cos(tilt), w];
  return [line(at(-3, 4, 12), at(3, 4, 13)), line(at(-9, -4, 6), at(-9, -7, 4)), line(at(-3, -9, 7), at(-3, -12, 4)), line(at(4, -9, 7), at(4, -12, 4)), line(at(10, -4, 6), at(10, -7, 4))];
}

const WHEN_INK: Readonly<Record<When, readonly Stroke[]>> = {
  [When.Bumped]: [...fox(30, 90, 0.98, 0.16, 1, { arm: [13, -30] }), ...fox(70, 90, 0.98, 0.16, -1, { arm: [13, -30] }), red([50, 26, 7], [50, 8, 1.5]), red([40, 29, 6], [27, 15, 1.5]), red([60, 29, 6], [73, 15, 1.5])],
  [When.Noise]: [
    line([14, 73, 20], [20, 76, 27], [25, 73, 20]), line([30, 66, 7], [40, 56, 7], [38, 44, 6], [28, 46, 5], [31, 57, 6], [46, 54, 9], [56, 45, 17], [64, 38, 29]), line([57, 14, 4], [69, 30, 11], [80, 54, 4]),
    red([79, 20, 6], [88, 12, 1.5]), red([85, 32, 7], [97, 27, 1.5]), red([88, 45, 6], [98, 46, 1.5]),
  ],
  [When.Still]: [...fox(52, 84, 1.25, 0, 1, { sits: true, arm: [7, -18] }), line([10, 91, 3], [40, 88, 7], [92, 90, 2]), red([83, 24, 4], [88, 29, 6], [83, 34, 4])],
  [When.Greeted]: [...fox(38, 92, 1.28, 0.05, 1, { arm: [17, -46] }), red([70, 28, 6], [66, 14, 5], [80, 8, 6], [93, 16, 6], [89, 29, 5], [76, 32, 5], [68, 40, 2]), red([76, 20, 5], [77, 20, 4]), red([84, 20, 5], [85, 20, 4])],
  // As Seimei drew it: one stroke, and back to where it began
  [When.Magic]: [red([50, 8, 5], [74, 86, 9], [74, 86, 7], [10, 37, 8], [10, 37, 6], [90, 37, 8], [90, 37, 6], [26, 86, 9], [26, 86, 6], [50, 8, 3])],
};

const DO_INK: Readonly<Record<Do, readonly Stroke[]>> = {
  [Do.Hop]: [...fox(52, 68, 1.05, -0.12, 1, { legs: 11, arm: [15, -44] }), red([30, 90, 2], [42, 82, 7], [52, 80, 7], [64, 83, 6], [73, 91, 2]), line([20, 96, 2], [50, 94, 5], [84, 96, 2])],
  [Do.Bow]: [...fox(42, 91, 1.25, 1.18, 1, { arm: [5, -14] }), red([80, 20, 6], [88, 34, 6], [86, 50, 2]), line([12, 96, 2], [50, 94, 5], [92, 96, 2])],
  [Do.Turn]: [red([24, 30, 3], [40, 13, 9], [66, 12, 12], [86, 32, 12], [86, 62, 10], [66, 84, 9], [40, 86, 7], [22, 76, 4]), red([12, 86, 2], [21, 72, 9], [37, 71, 2]), ...fox(52, 74, 0.82, 0.05, -1)],
  [Do.Walk]: [...paw(23, 78, 0.35), ...paw(56, 55, 0.35), ...paw(76, 21, 0.35)],
  [Do.Sneeze]: [...fox(30, 92, 1.2, 0.42, 1, { arm: [2, -20] }), red([72, 48, 7], [84, 42, 11], [94, 50, 9], [88, 62, 9], [76, 60, 6]), red([72, 34, 5], [82, 24, 1.5]), red([68, 70, 5], [78, 80, 1.5])],
  [Do.Copy]: [...paper(12, 18), ...paper(58, 42), red([44, 26, 3], [58, 18, 8], [73, 27, 6]), red([63, 26, 2], [74, 33, 8], [80, 20, 2])],
};

/** One dab after another, thick and thin, up to `done` (0 to 1) of the whole drawing. */
function brush(g: CanvasRenderingContext2D, all: readonly Stroke[], done: number, ink: string, cinnabar: string): void {
  const long = all.map((s) => s.at.reduce((n, p, i) => (i ? n + Math.hypot(p[0] - s.at[i - 1]![0], p[1] - s.at[i - 1]![1]) : 6), 0));
  let left = long.reduce((a, b) => a + b, 0) * done;
  all.forEach((s, n) => {
    if (left <= 0) return;
    const most = Math.min(1, left / long[n]!), steps = Math.ceil(long[n]! * 1.6) + 2, { at } = s;
    left -= long[n]!;
    g.fillStyle = s.red ? cinnabar : ink;
    g.beginPath();
    for (let i = 0; i <= steps * most; i++) {
      const u = (i / steps) * (at.length - 1), k = Math.min(at.length - 2, Math.floor(u)), t = u - k;
      const p = at[Math.max(0, k - 1)]!, a = at[k]!, b = at[k + 1]!, q = at[Math.min(at.length - 1, k + 2)]!;
      const mid = (j: 0 | 1 | 2) => 0.5 * (2 * a[j] + (b[j] - p[j]) * t + (2 * p[j] - 5 * a[j] + 4 * b[j] - q[j]) * t * t + (3 * a[j] - p[j] - 3 * b[j] + q[j]) * t * t * t);
      // A hair of it is never quite round
      const w = Math.max(0.5, mid(2) / 2) * (1 + Math.sin(i * 1.7 + n) * 0.05), x = mid(0), y = mid(1);
      g.moveTo(x + w, y);
      g.ellipse(x, y, w, w * 0.92, 0.6, 0, Math.PI * 2);
    }
    g.fill();
  });
}

export function drawWhen(g: CanvasRenderingContext2D, w: When, done = 1): void {
  brush(g, WHEN_INK[w], done, "#2b2020", "#c0263a");
}

export function drawDo(g: CanvasRenderingContext2D, d: Do, done = 1): void {
  brush(g, DO_INK[d], done, "#2b2020", "#c0263a");
}

// ── From behind ──

/** The same, for somebody who sees it on a back. Seven wide. */
const WHEN_DOTS: Readonly<Record<When, readonly string[]>> = {
  [When.Bumped]: ["#..r..#", "##.r.##", "###r###", "##.r.##", "#..r..#"],
  [When.Noise]: ["..#...r", "###.r.r", "###.r.r", "###.r.r", "..#...r"],
  [When.Still]: ["..##...", "..##...", ".####..", ".####..", "#######"],
  [When.Greeted]: [".rrrrr.", "r.....r", "r.r.r.r", ".rrrrr.", ".r....."],
  [When.Magic]: ["...r...", "..rrr..", "rrrrrrr", ".rrrrr.", ".rr.rr."],
};
const DO_DOTS: Readonly<Record<Do, readonly string[]>> = {
  [Do.Hop]: ["...#...", "..###..", ".#####.", "...#...", ".......", "rrrrrrr"],
  [Do.Bow]: ["..###..", ".#...#.", "###..#.", ".#...#.", ".....#.", "rrrrrrr"],
  [Do.Turn]: ["..rrr.r", ".r...rr", "r...rrr", "r......", ".r...r.", "..rrr.."],
  [Do.Walk]: [".....##", ".....##", "..##...", "..##...", "##.....", "##....."],
  [Do.Sneeze]: ["##.....", "###..r.", "####rrr", "####rrr", "###..r.", "##....."],
  [Do.Copy]: ["####...", "#..####", "#..#..#", "####..#", "...#..#", "...####"],
};

export const STRIP_W = 11;
export const STRIP_H = 18;
const ROOM = 4;

const strips = new Map<string, SpriteRef>();

function sheet(w: number, h: number): CanvasRenderingContext2D {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c.getContext("2d")!;
}

function mix(a: readonly number[], b: readonly number[], k: number): string {
  return `rgb(${a.map((v, i) => Math.round(v + (b[i]! - v) * k)).join(",")})`;
}

const PAPER = [250, 242, 222], INK = [38, 30, 44], RED = [200, 30, 58], FIRE = [36, 92, 214];

/** `wind` from -2 to 2 is which way the loose end is blown. `lit`: it is doing it now. */
export function stripRef(s: Strip, wind: number, lit: boolean): SpriteRef {
  const key = `${s.when}:${s.act}:${Math.min(8, s.gen)}:${s.slant}:${wind}:${lit}`;
  let ref = strips.get(key);
  if (ref) return ref;
  if (strips.size > 500) strips.clear();
  const g = sheet(STRIP_W + ROOM * 2, STRIP_H);
  const thin = Math.min(0.66, s.gen * 0.12), page = lit ? [232, 246, 255] : PAPER;
  const ink = mix(lit ? FIRE : INK, page, thin), seal = mix(lit ? [20, 150, 240] : RED, page, thin);
  const bend = (y: number): number => ROOM + Math.round(wind * Math.max(0, (y - 5) / (STRIP_H - 6)) ** 2 * 1.9);
  const dot = (x: number, y: number, c: string): void => {
    g.fillStyle = c;
    g.fillRect(bend(y) + x, y, 1, 1);
  };
  for (let y = 0; y < STRIP_H; y++) for (let x = 0; x < STRIP_W; x++) {
    const edge = x === 0 || y === 0 || x === STRIP_W - 1 || y === STRIP_H - 1;
    dot(x, y, edge ? (lit ? "#2f6fe0" : "#4a3a34") : mix(page, [206, 188, 150], !lit && (x === STRIP_W - 2 || y === STRIP_H - 2) ? 0.6 : 0));
  }
  for (let x = 3; x < 8; x++) dot(x, 1, seal);
  const put = (rows: readonly string[], top: number, wrong: boolean): void => rows.forEach((row, y) => [...row].forEach((c, x) => {
    if (c !== ".") dot(2 + x, top + y, c === "r" ? seal : ink);
    // One stroke too many
    else if (wrong && x === y + 1) dot(2 + x, top + y, ink);
  }));
  put(WHEN_DOTS[s.when], 4, false);
  put(DO_DOTS[s.act], 10, s.slant);
  ref = { img: g.canvas, sx: 0, sy: 0, w: g.canvas.width, h: STRIP_H };
  strips.set(key, ref);
  return ref;
}

// ── People, bent ──

const poses = new Map<string, SpriteRef>();
export const POSE_W = 48;
export const POSE_H = 44;

/** Somebody at `bend`: -1 leaning back with their nose in the air, 1 on the way down, 2 as low as is polite. */
export function poseRef(from: SpriteRef, who: string, dir: number, bend: -1 | 1 | 2): SpriteRef {
  const key = `${who}:${dir}:${bend}:${from.w}`;
  let ref = poses.get(key);
  if (ref) return ref;
  if (poses.size > 300) poses.clear();
  const g = sheet(POSE_W, POSE_H), fw = from.w / 3, k = fw / 32, left = (POSE_W - 32) / 2, top = POSE_H - 32;
  g.imageSmoothingEnabled = false;
  /** Rows `a` to `b` of them, as `h` rows from `y`. */
  const rows = (a: number, b: number, y: number, h: number, x = 0): void => g.drawImage(from.img, from.sx + fw, from.sy + (dir * from.h) / 4 + a * k, fw, (b - a) * k, left + x, top + y, 32, h);
  if (dir === 1 || dir === 2) {
    // From the side: over at the hips
    const side = dir === 1 ? -1 : 1, hip = 22;
    rows(hip, 32, hip, 32 - hip);
    g.save();
    g.translate(left + 16 - side, top + hip + 1);
    g.rotate(side * (bend === -1 ? -0.3 : bend === 1 ? 0.5 : 1.05));
    g.drawImage(from.img, from.sx + fw, from.sy + (dir * from.h) / 4, fw, (hip + 1) * k, -16 + side, -hip - 1, 32, hip + 1);
    g.restore();
  } else if (bend === -1) {
    rows(18, 32, 18, 14);
    rows(9, 19, 6, 13);
    rows(0, 9, -1, 7);
  } else {
    const d = bend === 1 ? 4 : 9;
    if (dir === 3) {
      // Going away from us: what is left is mostly back
      rows(0, 19, d + 2, 19 - d);
      rows(18, 32, 17, 15);
    } else {
      rows(18, 32, 18, 14);
      // More hat, less face
      rows(9, 19, d + 9, 10 - Math.floor(d / 2));
      rows(0, 10, d - 1, 11);
    }
  }
  ref = { img: g.canvas, sx: 0, sy: 0, w: POSE_W, h: POSE_H };
  poses.set(key, ref);
  return ref;
}
