/**
 * Things that are not as still as they look (`strays.ts`): a bench that has been sat on for too long, and a jizo that
 * has been given a dumpling. Both know their own way home.
 */

// ── The bench ──

/** Every wooden bench outdoors. */
export const BENCHES: ReadonlyArray<{ x: number; y: number }> = [
  { x: 12, y: 11 }, { x: -23, y: 18 }, { x: 13, y: -10 }, { x: 20, y: 14 }, { x: 18, y: 23 },
];
/** Whom passengers of bench `i` say they hold on to: this, minus `i`. */
const BENCH_ID = -10;
export const benchId = (i: number): number => BENCH_ID - i;
/** Which bench that is, or -1. */
export const benchOf = (id: number): number => (id <= BENCH_ID && id > BENCH_ID - BENCHES.length ? BENCH_ID - id : -1);

/** Sat on for this long, it has had enough. */
export const PATIENCE_MS = 32_000;
export const BENCH_REST_MS = 60_000;
/** It gets up first. */
export const REAR_SEC = 1.1;
const TOP = 8.2;
const ACCEL = 7;
/** How far out it goes before turning, in tiles. */
const RANGE = 9;

export interface Gallop {
  /** Tile by tile, starting and ending at the bench. */
  points: Array<{ x: number; y: number }>;
  length: number;
  /** Seconds, standing up and all. */
  sec: number;
}

type Open = (x: number, y: number) => boolean;

function walk(fx: number, fy: number, tx: number, ty: number, open: Open): Array<{ x: number; y: number }> | null {
  const key = (x: number, y: number) => (x + 512) * 1024 + y + 512;
  const from = new Map<number, number>([[key(fx, fy), -1]]);
  const queue = [{ x: fx, y: fy }];
  for (let i = 0; i < queue.length && i < 4000; i++) {
    const p = queue[i]!;
    if (p.x === tx && p.y === ty) {
      const out: Array<{ x: number; y: number }> = [];
      for (let k = key(tx, ty); k !== -1; k = from.get(k)!) out.push({ x: Math.floor(k / 1024) - 512, y: (k % 1024) - 512 });
      return out.reverse();
    }
    for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]] as const) {
      const k = key(p.x + dx, p.y + dy);
      if (from.has(k) || !open(p.x + dx, p.y + dy)) continue;
      from.set(k, key(p.x, p.y));
      queue.push({ x: p.x + dx, y: p.y + dy });
    }
  }
  return null;
}

function nearestOpen(x: number, y: number, open: Open): { x: number; y: number } | null {
  let best: { x: number; y: number } | null = null;
  let d = 5;
  for (let ix = Math.round(x) - 4; ix <= Math.round(x) + 4; ix++) {
    for (let iy = Math.round(y) - 4; iy <= Math.round(y) + 4; iy++) {
      const q = Math.hypot(ix - x, iy - y);
      if (q >= d || !open(ix, iy)) continue;
      d = q;
      best = { x: ix, y: iy };
    }
  }
  return best;
}

/** Round the block and home, over ground anybody could walk. The same for everybody, since the ground is. */
export function gallopOf(i: number, open: Open): Gallop {
  const home = BENCHES[i]!;
  const start = nearestOpen(home.x, home.y - 1, open) ?? home;
  const tiles: Array<{ x: number; y: number }> = [home, start];
  let at = start;
  for (let k = 0; k < 3; k++) {
    const a = i * 1.9 + k * 1.35 + 0.4;
    const to = nearestOpen(home.x + Math.cos(a) * RANGE, home.y + Math.sin(a) * RANGE * 0.8, open);
    const leg = to && walk(at.x, at.y, to.x, to.y, open);
    // A detour through half the campus is not a lap
    if (!leg || leg.length > RANGE * 4) continue;
    tiles.push(...leg.slice(1));
    at = to;
  }
  tiles.push(...(walk(at.x, at.y, start.x, start.y, open) ?? []).slice(1), home);
  // Corners are for walking round
  const points = tiles.map((p, n) => {
    const a = tiles[n - 1] ?? p;
    const b = tiles[n + 1] ?? p;
    return { x: (a.x + p.x * 2 + b.x) / 4, y: (a.y + p.y * 2 + b.y) / 4 };
  });
  points[0] = home;
  points[points.length - 1] = home;
  let length = 0;
  for (let n = 1; n < points.length; n++) length += Math.hypot(points[n]!.x - points[n - 1]!.x, points[n]!.y - points[n - 1]!.y);
  return { points, length, sec: REAR_SEC + length / TOP + TOP / ACCEL };
}

export interface BenchPose {
  x: number;
  y: number;
  /** Which way it is going. */
  dx: number;
  dy: number;
  /** Tiles a second; 0 while it gets up. */
  speed: number;
}

/** Where it is `t` seconds after it had had enough, or null when it is where a bench should be. */
export function benchAt(g: Gallop, t: number): BenchPose | null {
  if (t < 0 || t >= g.sec) return null;
  const run = t - REAR_SEC;
  if (run < 0) return { ...g.points[0]!, dx: 0, dy: -1, speed: 0 };
  const up = TOP / ACCEL;
  const total = g.sec - REAR_SEC;
  // Up to speed, along, and down again
  const d = run < up ? (ACCEL * run * run) / 2 : run > total - up ? g.length - (ACCEL * (total - run) ** 2) / 2 : (TOP * up) / 2 + TOP * (run - up);
  let left = Math.max(0, Math.min(g.length, d));
  for (let n = 1; n < g.points.length; n++) {
    const a = g.points[n - 1]!;
    const b = g.points[n]!;
    const l = Math.hypot(b.x - a.x, b.y - a.y);
    if (left > l && n < g.points.length - 1) {
      left -= l;
      continue;
    }
    const u = l > 0 ? Math.min(1, left / l) : 0;
    return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, dx: l ? (b.x - a.x) / l : 0, dy: l ? (b.y - a.y) / l : 0, speed: Math.min(TOP, ACCEL * run, ACCEL * (total - run)) };
  }
  return null;
}

// ── The jizo ──

export const JIZO: ReadonlyArray<{ x: number; y: number }> = [{ x: -31, y: 6 }, { x: 31, y: 15 }, { x: 25, y: -10 }, { x: -27, y: -21 }];
export const JIZO_MS = 240_000;
export const JIZO_REACH = 3;
