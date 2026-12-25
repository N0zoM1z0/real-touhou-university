/**
 * Sakuya's red knife (`knife.ts`). Stuck in the ground, it stops whoever crosses it in the middle of a step. A poke from
 * behind, and they go on by one step and stop again; from the side, and they turn round. Pull it out, and they go on as
 * if nothing had been the matter. The rules know when: nobody stands there for longer than it is funny.
 */
import { type Body, type CampusField, tenth } from "./field";
import { Dir } from "./protocol";
import type { ToyAsk, ToyEvent } from "./toys";

/** The board they are stuck in when nobody has them. */
export const KNIVES = { x: -22, y: 23 } as const;
export const KNIVES_REACH = 1.8;

export enum Knife {
  /** Asked for: here, please. Told: `id`'s knife is in the ground at x, y. */
  Stick = 1,
  /** Asked for by whoever crossed knife `to`, going `tx`. Told: `id` has stopped. */
  Caught = 2,
  /** Asked for: a poke for `to`. Told: `id` went on to x, y, because of `to`. */
  Step = 3,
  /** Told: `id` looks `tx` now, because of `to`. */
  Turn = 4,
  /** Asked for by whoever has had enough. Told: `id` may go. */
  Free = 5,
  /** Asked for and told: knife `to` is out of the ground, thanks to `id`. */
  Pull = 6,
}

/** As close as this is across. */
export const EDGE = 0.7;
export const POKE_REACH = 1.9;
/** So long without a poke, and they go on by themselves. */
export const PATIENCE_MS = 8000;
/** And so long at the very most. */
export const MOST_MS = 20_000;
/** Then they step over it. */
export const WARY_MS = 14_000;
const STAYS_MS = 150_000;
const POKE_MS = 260;
/** Sooner or later somebody's way leads there. */
const LURE_MS = 5000;
const LURE_FAR = 14;
const KNIFE_MAX = 6;
/** Nobody has a knife put where everybody arrives, or waits for a bus. */
const POST_CLEAR = 2.5;

export const AHEAD: Record<Dir, readonly [number, number]> = { [Dir.Up]: [0, 1], [Dir.Down]: [0, -1], [Dir.Left]: [-1, 0], [Dir.Right]: [1, 0] };
const ROUND: Record<Dir, Dir> = { [Dir.Up]: Dir.Right, [Dir.Right]: Dir.Down, [Dir.Down]: Dir.Left, [Dir.Left]: Dir.Up };
export const heading = (dx: number, dy: number): Dir => (Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? Dir.Left : Dir.Right) : dy > 0 ? Dir.Up : Dir.Down);

/** From behind or from the front it is a push. From the side one gets them by the shoulder. */
export function pokes(dir: Dir, dx: number, dy: number): "step" | "turn" {
  const [ax, ay] = AHEAD[dir];
  return Math.abs(dx * ax + dy * ay) >= Math.abs(dx * ay - dy * ax) ? "step" : "turn";
}

interface Stuck {
  knife: number;
  x: number;
  y: number;
  dir: Dir;
  skin: number;
  real: boolean;
  since: number;
  touched: number;
}

export class RedKnives {
  /** By whose they are. */
  readonly knives = new Map<number, { x: number; y: number; since: number; skin: number; clear: boolean; luredAt: number }>();
  /** On their way there without knowing it. */
  private readonly lured = new Map<number, number>();
  readonly stuck = new Map<number, Stuck>();
  private readonly wary = new Map<number, number>();
  private readonly poked = new Map<number, number>();
  private readonly was = new Map<number, { x: number; y: number }>();

  constructor(private readonly f: CampusField) {}

  private tell(a: Knife, id: number, skin: number, x: number, y: number, more: Partial<ToyEvent> = {}): void {
    this.f.tell({ k: "knife", id, skin, x: tenth(x), y: tenth(y), a, ...more });
  }

  private catch(w: Body, knife: number, dir: Dir, real: boolean, now: number): void {
    if (this.stuck.has(w.id) || now < (this.wary.get(w.id) ?? 0)) return;
    // A tile of their own, so that a step is a step
    const x = Math.round(w.x), y = Math.round(w.y);
    if (!real) {
      if (this.lured.delete(w.id)) this.f.dismiss(w.id);
      if (!this.f.lift(w.id)) return;
      this.f.carry(w.id, x, y);
    }
    this.stuck.set(w.id, { knife, x, y, dir, skin: w.skinIdx, real, since: now, touched: now });
    this.tell(Knife.Caught, w.id, w.skinIdx, x, y, { to: knife, tx: dir });
  }

  private free(id: number, now: number): void {
    const s = this.stuck.get(id);
    if (!s) return;
    this.stuck.delete(id);
    this.wary.set(id, now + WARY_MS);
    if (!s.real) this.f.drop(id);
    this.tell(Knife.Free, id, s.skin, s.x, s.y);
  }

  private pull(owner: number, by: number, now: number): void {
    const k = this.knives.get(owner);
    if (!k) return;
    this.knives.delete(owner);
    this.tell(Knife.Pull, by, k.skin, k.x, k.y, { to: owner });
    for (const [id, s] of [...this.stuck]) if (s.knife === owner) this.free(id, now);
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    const to = Number(msg.to);
    if (msg.a === Knife.Free) return this.free(w.id, now);
    if (this.stuck.has(w.id)) return;
    if (msg.a === Knife.Stick) {
      const x = Math.round(w.x), y = Math.round(w.y);
      if (!this.f.open(x, y) || this.f.rides(w.id) || this.f.posts().some((p) => Math.hypot(x - p.x, y - p.y) < POST_CLEAR)) return;
      if (!this.knives.has(w.id) && this.knives.size >= KNIFE_MAX) return;
      this.pull(w.id, w.id, now);
      this.knives.set(w.id, { x, y, since: now, skin: w.skinIdx, clear: false, luredAt: now });
      this.tell(Knife.Stick, w.id, w.skinIdx, x, y);
    } else if (msg.a === Knife.Caught) {
      const k = this.knives.get(to), dir = Number(msg.tx);
      if (!k || !(dir in AHEAD) || Math.hypot(w.x - k.x, w.y - k.y) > 2 || (to === w.id && !k.clear)) return;
      this.catch(w, to, dir as Dir, true, now);
    } else if (msg.a === Knife.Pull) {
      const k = this.knives.get(to);
      if (k && Math.hypot(w.x - k.x, w.y - k.y) <= POKE_REACH) this.pull(to, w.id, now);
    } else if (msg.a === Knife.Step) {
      const s = this.stuck.get(to);
      if (!s || Math.hypot(w.x - s.x, w.y - s.y) > POKE_REACH + 0.4 || now - (this.poked.get(to) ?? -Infinity) < POKE_MS) return;
      this.poked.set(to, now);
      s.touched = now;
      if (pokes(s.dir, w.x - s.x, w.y - s.y) === "turn") {
        s.dir = ROUND[s.dir];
        return this.tell(Knife.Turn, to, s.skin, s.x, s.y, { to: w.id, tx: s.dir });
      }
      const [dx, dy] = AHEAD[s.dir];
      // Against a wall they go on walking on the spot
      if (this.f.open(s.x + dx, s.y + dy)) {
        s.x += dx;
        s.y += dy;
        if (!s.real) this.f.carry(to, s.x, s.y);
      }
      this.tell(Knife.Step, to, s.skin, s.x, s.y, { to: w.id, tx: s.dir });
    }
  }

  tick(now: number): void {
    for (const [id, until] of this.wary) if (now > until) this.wary.delete(id);
    for (const [id, s] of [...this.stuck]) if (now - s.touched > PATIENCE_MS || now - s.since > MOST_MS || !this.f.at(id)) this.free(id, now);
    for (const [id, until] of this.lured) if (now > until) {
      this.lured.delete(id);
      this.f.dismiss(id);
    }
    const near = new Set<number>(), coming = [...this.lured.keys()].map((id) => this.f.at(id)).filter((b) => b !== null);
    for (const [owner, k] of [...this.knives]) {
      if (now - k.since > STAYS_MS) {
        this.pull(owner, 0, now);
        continue;
      }
      const mine = this.f.at(owner);
      if (!mine || Math.hypot(mine.x - k.x, mine.y - k.y) > EDGE + 0.6) k.clear = true;
      if ([...this.stuck.values()].some((s) => s.knife === owner)) k.luredAt = now;
      else if (now - k.luredAt > LURE_MS) {
        k.luredAt = now;
        const far = (r: Body) => Math.hypot(r.x - k.x, r.y - k.y);
        const r = this.f.free().filter((q) => far(q) < LURE_FAR && far(q) > 2 && !this.wary.has(q.id) && !this.f.posted(q.id)).sort((a, b) => far(a) - far(b))[0];
        if (r) {
          this.lured.set(r.id, now + LURE_MS * 2);
          this.f.send(r.id, k.x, k.y, 2.4);
        }
      }
      for (const r of [...this.f.free(), ...coming]) {
        const d = Math.hypot(r.x - k.x, r.y - k.y);
        if (d > 3) continue;
        near.add(r.id);
        const from = this.was.get(r.id);
        this.was.set(r.id, { x: r.x, y: r.y });
        if (d < EDGE && from && Math.hypot(r.x - from.x, r.y - from.y) > 0.004) this.catch(r, owner, heading(r.x - from.x, r.y - from.y), false, now);
      }
    }
    for (const id of this.was.keys()) if (!near.has(id)) this.was.delete(id);
  }

  greet(): ToyEvent[] {
    return [
      ...[...this.knives].map(([id, k]): ToyEvent => ({ k: "knife", id, skin: k.skin, x: k.x, y: k.y, a: Knife.Stick })),
      ...[...this.stuck].map(([id, s]): ToyEvent => ({ k: "knife", id, skin: s.skin, x: s.x, y: s.y, a: Knife.Caught, to: s.knife, tx: s.dir })),
    ];
  }

  emptied(): void {
    for (const [id, s] of this.stuck) if (!s.real && this.f.at(id)) this.f.drop(id);
    for (const id of this.lured.keys()) this.f.dismiss(id);
    for (const m of [this.knives, this.stuck, this.wary, this.poked, this.was, this.lured]) m.clear();
  }

  left(id: number, now: number): void {
    this.free(id, now);
    this.pull(id, 0, now);
    this.poked.delete(id);
  }
}
