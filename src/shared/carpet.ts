/**
 * Remilia's carpet (`carpet.ts`). She foresees where one will turn, and two fairy maids unroll it there before one does.
 * All she really goes by is what people usually do: twice the same way at the same corner, and she counts on it. So her
 * foresight belongs to everybody, and can be taught nonsense. Straight on is what she expects of a stranger.
 */
import type { Body, CampusField } from "./field";
import { Dir } from "./protocol";
import type { ToyAsk, ToyEvent } from "./toys";

/** The roll stands here when nobody walks on it. */
export const ROLL = { x: -27, y: 22 } as const;
export const ROLL_REACH = 1.8;
export const CARPET_SEC = 150;
/** Corners are not counted by the tile: she is not that good. */
export const BLOCK = 3;
/** So sure at the most, and sure enough. */
const SURE = 3;
const ENOUGH = 2;
const MOST = 240;
const LEARN_MS = 90;

export enum Carpet {
  /** Asked for and told: `id` walks on it from now on (`at`). */
  On = 1,
  Off = 2,
  /** Asked for and told: at corner x, y (in blocks), coming along `to`, `id` went `tx`. */
  Went = 3,
  /** For whoever is new: everything she knows, three numbers a corner. */
  Knows = 4,
}

export const blockOf = (t: number): number => Math.floor(Math.round(t) / BLOCK);
export const DELTA: Record<Dir, readonly [number, number]> = { [Dir.Up]: [0, 1], [Dir.Down]: [0, -1], [Dir.Left]: [-1, 0], [Dir.Right]: [1, 0] };

export interface Laid {
  x: number;
  y: number;
  dir: Dir;
}

/** What people usually do. The server and every browser keep the same one. */
export class Habits {
  private readonly ways = new Map<number, { way: Dir; n: number }>();

  private key(bx: number, by: number, dir: Dir): number {
    return ((bx + 64) * 256 + by + 64) * 4 + dir;
  }

  get size(): number {
    return this.ways.size;
  }

  foresee(bx: number, by: number, dir: Dir): Dir {
    const h = this.ways.get(this.key(bx, by, dir));
    return h && h.n >= ENOUGH ? h.way : dir;
  }

  /** Would this change her mind about anything? */
  news(bx: number, by: number, dir: Dir, way: Dir): boolean {
    const h = this.ways.get(this.key(bx, by, dir));
    return h ? h.way !== way || h.n < SURE : way !== dir;
  }

  learn(bx: number, by: number, dir: Dir, way: Dir): void {
    const k = this.key(bx, by, dir), h = this.ways.get(k);
    if (h?.way === way) h.n = Math.min(SURE, h.n + 1);
    else if (h && --h.n > 0) return;
    else if (way === dir) this.ways.delete(k);
    else {
      this.ways.delete(k);
      this.ways.set(k, { way, n: 1 });
      // The oldest corner is the one nobody goes round any more
      if (this.ways.size > MOST) this.ways.delete(this.ways.keys().next().value!);
    }
  }

  list(): number[] {
    return [...this.ways].flatMap(([k, h]) => [k, h.way, h.n]);
  }

  load(list: readonly number[]): void {
    this.ways.clear();
    for (let i = 0; i + 2 < list.length; i += 3) this.ways.set(list[i]!, { way: list[i + 1]! as Dir, n: list[i + 2]! });
  }

  /** The next `n` tiles, as she sees them, for somebody at x, y who came into this block along `dir`. */
  lay(x: number, y: number, dir: Dir, n: number, open: (x: number, y: number) => boolean): Laid[] {
    const out: Laid[] = [];
    let px = Math.round(x), py = Math.round(y), d = dir, turned = false;
    for (let i = 0; i < n; i++) {
      const bx = blockOf(px), by = blockOf(py), [dx, dy] = DELTA[d];
      // One turns in the middle of the block, or not in this one
      if (!turned && px * Math.abs(dx) + py * Math.abs(dy) === (bx * Math.abs(dx) + by * Math.abs(dy)) * BLOCK + 1) {
        d = this.foresee(bx, by, d);
        turned = true;
      }
      const [ex, ey] = DELTA[d];
      if (!open(px + ex, py + ey)) break;
      px += ex;
      py += ey;
      if (blockOf(px) !== bx || blockOf(py) !== by) turned = false;
      out.push({ x: px, y: py, dir: d });
    }
    return out;
  }
}

const isDir = (n: unknown): n is Dir => typeof n === "number" && Number.isInteger(n) && n >= 0 && n < 4;

export class Carpets {
  readonly habits = new Habits();
  private readonly on = new Map<number, { until: number; at: number; skin: number; heard: number }>();

  constructor(private readonly f: CampusField) {}

  private off(id: number): void {
    const c = this.on.get(id);
    if (!c) return;
    this.on.delete(id);
    this.f.tell({ k: "carpet", id, skin: c.skin, x: 0, y: 0, a: Carpet.Off });
  }

  ask(w: Body, msg: ToyAsk, clockSec: number, now: number): void {
    const c = this.on.get(w.id);
    if (msg.a === Carpet.On) {
      if (c || this.f.rides(w.id)) return;
      this.on.set(w.id, { until: now + CARPET_SEC * 1000, at: clockSec, skin: w.skinIdx, heard: 0 });
      this.f.tell({ k: "carpet", id: w.id, skin: w.skinIdx, x: Math.round(w.x), y: Math.round(w.y), a: Carpet.On, at: clockSec });
    } else if (msg.a === Carpet.Off) this.off(w.id);
    else if (msg.a === Carpet.Went && c) {
      const { x, y, to, tx } = msg;
      if (!isDir(to) || !isDir(tx) || !Number.isInteger(x) || !Number.isInteger(y) || now - c.heard < LEARN_MS) return;
      if (Math.abs(x - blockOf(w.x)) > 2 || Math.abs(y - blockOf(w.y)) > 2) return;
      c.heard = now;
      this.habits.learn(x, y, to, tx);
      this.f.tell({ k: "carpet", id: w.id, skin: w.skinIdx, x, y, a: Carpet.Went, to, tx });
    }
  }

  tick(now: number): void {
    for (const [id, c] of this.on) if (now > c.until || !this.f.at(id) || this.f.rides(id)) this.off(id);
  }

  greet(): ToyEvent[] {
    const out: ToyEvent[] = this.habits.size > 0 ? [{ k: "carpet", id: 0, skin: 0, x: 0, y: 0, a: Carpet.Knows, list: this.habits.list() }] : [];
    for (const [id, c] of this.on) out.push({ k: "carpet", id, skin: c.skin, x: 0, y: 0, a: Carpet.On, at: c.at });
    return out;
  }

  emptied(): void {
    this.on.clear();
  }

  left(id: number): void {
    this.off(id);
  }
}
