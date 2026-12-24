/**
 * What a terminal can do to people (`hands.ts`). `mv` is a hand that picks somebody up by the collar, `|` is a bamboo pipe
 * from one of them to the other, `kill` is a spell card, `fork` is Suika, and `sl` is a train. The server says who it is
 * and where they end up; residents it moves itself, and every browser moves its own player.
 */
import type { Body, CampusField } from "./field";
import { hash, tenth } from "./field";
import { Flight, type ToyAsk, type ToyEvent } from "./toys";

interface Spot {
  readonly x: number;
  readonly y: number;
}

export const enum Hand {
  /** Asked for: `to` (`whoIs`) to `tx`, `ty`. Told: `id` is on the way there from x, y since `at`. */
  Haul = 1,
  /** Asked for: from `to` to whoever `tx` is. Told: number `to` runs from x, y to `tx`, `ty` since `at`. */
  Pipe = 2,
  /** `id` has gone in at x, y and comes out at `tx`, `ty`. */
  Go = 3,
  /** Asked for: signal `tx` for `to`. Told: `id` has had signal `to`. */
  Kill = 4,
  /** There is one of her at x, y, and in a moment there are two. `to` is a seed. */
  Fork = 5,
  /** From x, y as far as `tx`. */
  Train = 6,
  /** It has hit `id`, who comes down at `tx`, `ty`. */
  Hit = 7,
  /** To whoever asked, once for everything they ask: `to` is an `Answer`. */
  Answer = 8,
}

export const enum Answer {
  Done = 0,
  /** That was too many orders at once. */
  Tired = 1,
  /** Somebody or something else has hold of them, or had until just now. */
  Busy = 2,
  /** Indoors, and not alone. */
  Indoors = 3,
  /** No ground there to stand on. */
  NoRoom = 4,
  /** There is one already. */
  Already = 5,
  /** There was none. */
  Lost = 6,
}

/** In `to` of anything asked: one's own self, somebody by number, or a resident by what they look like. */
export const byLook = (skin: number): number => -1 - skin;

export const LIFT_SEC = 0.8;
export const LOWER_SEC = 0.6;
const HAUL_SPEED = 15;
/** How high up that is, in pixels. */
export const HAUL_Z = 64;
export const haulSec = (d: number): number => LIFT_SEC + Math.max(0.4, d / HAUL_SPEED) + LOWER_SEC;

/** Where somebody who is being moved is, `sec` after they were taken by the collar. */
export function haulAt(from: Spot, to: Spot, sec: number): { x: number; y: number; z: number; done: boolean } {
  const all = haulSec(Math.hypot(to.x - from.x, to.y - from.y));
  const u = Math.max(0, Math.min(1, (sec - LIFT_SEC) / (all - LIFT_SEC - LOWER_SEC)));
  const k = u * u * (3 - 2 * u);
  return { x: from.x + (to.x - from.x) * k, y: from.y + (to.y - from.y) * k, z: HAUL_Z * Math.max(0, Math.min(1, sec / LIFT_SEC, (all - sec) / LOWER_SEC)), done: sec >= all };
}

export const PIPE_RISE_SEC = 0.8;
export const PIPE_SEC = 45;
export const PIPES = 3;
/** This near to the hole one is in it. */
const MOUTH = 0.65;
export const pipeSec = (d: number): number => 0.7 + d / 34;

export const ICE_SIGNAL = 9;
export const NAP_SEC = 13;
export const ICE_SEC = 8;
/** Those who are really here have better things to do. */
export const NOD_SEC = 3.2;
/** Neither of them stays dead. */
export const UNDYING: ReadonlySet<string> = new Set(["mokou", "kaguya"]);

export const FORK_SEC = 14;
export const TRAIN_SEC = 1;
export const TRAIN_SPEED = 10;
const TRAIN_REST_MS = 18_000;
const FORK_REST_MS = 22_000;
const EAST = 44;

/** So many orders in so many ms, from one terminal. */
const ORDERS = 6;
const ORDERS_MS = 9000;
/** Whoever has just been moved is left alone for a moment. */
const PEACE_MS = 9000;
const HOME_MS = 16_000;

interface Held {
  until: number;
  x: number;
  y: number;
  /** Thrown out of the end of something, rather than put down. */
  from?: Spot;
}
interface Pipe {
  n: number;
  a: Spot;
  b: Spot;
  at: number;
  opens: number;
  until: number;
  /** Whom it was laid for. */
  first: number;
}

export class Hands {
  private readonly held = new Map<number, Held>();
  private readonly peace = new Map<number, number>();
  private readonly orders = new Map<number, number[]>();
  /** Those with a post, where it is, and when they remember it. */
  private readonly strayed = new Map<number, { x: number; y: number; at: number; walking: boolean }>();
  readonly pipes: Pipe[] = [];
  private laid = 0;
  private train: { x: number; y: number; to: number; since: number; hit: Set<number> } | null = null;
  private trainAfter = -Infinity;
  private forkAfter = -Infinity;

  constructor(private readonly f: CampusField) {}

  /** Them, or why not. */
  private whoIs(w: Body, to: unknown, now: number): Body | Answer {
    if (typeof to !== "number" || !Number.isFinite(to)) return Answer.Lost;
    const n = to | 0;
    if (n >= 0) return this.f.at(n || w.id) ?? Answer.Indoors;
    const char = this.f.charOf(0, byLook(n));
    // Nobody would believe that she was there
    if (!char || char === "koishi") return Answer.Lost;
    const out = this.f.find(char);
    if (out && !this.fair(out.id, now)) return Answer.Busy;
    return out ?? this.f.fetch(char) ?? Answer.Indoors;
  }

  private real(id: number): boolean {
    return this.f.players().some((p) => p.id === id);
  }

  private tell(a: Hand, b: Body | null, x: number, y: number, more: Partial<ToyEvent> = {}): void {
    this.f.tell({ k: "hand", id: b?.id ?? 0, skin: b?.skinIdx ?? 0, x: tenth(x), y: tenth(y), a, ...more });
  }

  private mayOrder(id: number, now: number): boolean {
    const mine = (this.orders.get(id) ?? []).filter((t) => now - t < ORDERS_MS);
    this.orders.set(id, mine);
    if (mine.length >= ORDERS) return false;
    mine.push(now);
    return true;
  }

  /** Nobody else has hold of them, and it has been a while. */
  private fair(id: number, now: number): boolean {
    return !this.held.has(id) && now >= (this.peace.get(id) ?? -Infinity);
  }

  /** The nearest ground to stand on. */
  private ground(x: number, y: number, most = 14): Spot | null {
    let best: Spot | null = null, near = most;
    const cx = Math.round(x), cy = Math.round(y);
    for (let r = 0; r <= most && r <= near + 1; r++) for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
      const d = Math.hypot(cx + dx - x, cy + dy - y);
      if (d < near && this.f.open(cx + dx, cy + dy)) {
        near = d;
        best = { x: cx + dx, y: cy + dy };
      }
    }
    return best;
  }

  ask(w: Body, msg: ToyAsk, clockSec: number, now: number): void {
    const to = this.mayOrder(w.id, now) ? this.order(w, msg, clockSec, now) : Answer.Tired;
    this.f.whisper(w.id, { k: "hand", id: 0, skin: 0, x: tenth(w.x), y: tenth(w.y), a: Hand.Answer, to });
  }

  private order(w: Body, msg: ToyAsk, clockSec: number, now: number): Answer {
    if (msg.a === Hand.Fork || msg.a === Hand.Train) {
      const b = this.f.at(w.id);
      return !b ? Answer.Indoors : msg.a === Hand.Fork ? this.fork(b, clockSec, now) : this.derail(b, clockSec, now);
    }
    if (msg.a !== Hand.Haul && msg.a !== Hand.Pipe && msg.a !== Hand.Kill) return Answer.Lost;
    const to = msg.a === Hand.Haul ? this.target(msg) : null;
    if (typeof to === "number") return to;
    if (msg.a === Hand.Pipe && (msg.to === msg.tx || this.pipes.length >= PIPES)) return Answer.Already;
    const b = this.whoIs(w, msg.to, now);
    if (typeof b === "number") return b;
    // Nobody has to be protected from themself
    if (b.id === w.id ? this.held.has(b.id) : !this.fair(b.id, now)) return Answer.Busy;
    if (to) return this.haul(b, to, clockSec, now);
    if (msg.a === Hand.Kill) return this.kill(b, msg.tx, clockSec, now);
    const c = this.whoIs(w, msg.tx, now);
    return typeof c === "number" ? c : this.lay(b, c, clockSec, now);
  }

  private target(msg: ToyAsk): Spot | Answer {
    if (typeof msg.tx !== "number" || typeof msg.ty !== "number" || !Number.isFinite(msg.tx) || !Number.isFinite(msg.ty)) return Answer.Lost;
    return this.ground(Math.max(-60, Math.min(60, msg.tx)), Math.max(-60, Math.min(60, msg.ty))) ?? Answer.NoRoom;
  }

  /** Off their feet until then. Residents only; false if this one is busy. */
  private hold(b: Body, until: number, to: Spot, from?: Spot): boolean {
    const real = this.real(b.id);
    if (!real) {
      if (!this.f.lift(b.id, true)) return false;
      if (this.f.posted(b.id) && !this.strayed.has(b.id)) this.strayed.set(b.id, { x: b.x, y: b.y, at: 0, walking: false });
    }
    this.held.set(b.id, { until, x: to.x, y: to.y, from });
    this.peace.set(b.id, until + (real ? PEACE_MS : 1500));
    return true;
  }

  private haul(b: Body, to: Spot, clockSec: number, now: number): Answer {
    const { x, y } = b;
    if (!this.hold(b, now + haulSec(Math.hypot(to.x - x, to.y - y)) * 1000, to)) return Answer.Busy;
    this.tell(Hand.Haul, b, x, y, { tx: to.x, ty: to.y, at: clockSec });
    return Answer.Done;
  }

  // ── Pipes ──

  private lay(a: Body, b: Body, clockSec: number, now: number): Answer {
    if (a.id === b.id) return Answer.Already;
    const from = this.ground(a.x, a.y, 4);
    // Beside them, not under them
    const to = from && [[1, 0], [-1, 0], [0, -1], [0, 1], [1, -1], [-1, -1]].map(([dx, dy]) => ({ x: Math.round(b.x) + dx!, y: Math.round(b.y) + dy! })).find((p) => this.f.open(p.x, p.y) && Math.hypot(p.x - from.x, p.y - from.y) > 2.5);
    if (!from || !to) return Answer.NoRoom;
    const p: Pipe = { n: this.laid++ % 1000, a: from, b: to, at: clockSec, opens: now + PIPE_RISE_SEC * 1000, until: now + PIPE_SEC * 1000, first: a.id };
    this.pipes.push(p);
    this.f.tell(this.said(p));
    return Answer.Done;
  }

  private said(p: Pipe): ToyEvent {
    return { k: "hand", id: 0, skin: 0, x: p.a.x, y: p.a.y, tx: p.b.x, ty: p.b.y, a: Hand.Pipe, to: p.n, at: p.at };
  }

  private through(b: Body, from: Spot, to: Spot, clockSec: number, now: number): void {
    const s = hash(b.id, Math.floor(now / 100)) * Math.PI * 2;
    let land = to;
    for (let i = 0; i < 12 && land === to; i++) {
      const p = { x: Math.round(to.x + Math.cos(s + i * 2.4) * 3), y: Math.round(to.y + Math.sin(s + i * 2.4) * 3) };
      if (this.f.open(p.x, p.y)) land = p;
    }
    if (!this.hold(b, now + pipeSec(Math.hypot(to.x - from.x, to.y - from.y)) * 1000, land, to)) return;
    // Those who are really here may go straight back in
    this.peace.set(b.id, now + 2600);
    this.tell(Hand.Go, b, from.x, from.y, { tx: to.x, ty: to.y, at: clockSec });
  }

  private flow(clockSec: number, now: number): void {
    for (let i = this.pipes.length - 1; i >= 0; i--) {
      const p = this.pipes[i]!;
      if (now >= p.until) {
        this.pipes.splice(i, 1);
        continue;
      }
      if (now < p.opens) continue;
      if (p.first) {
        const b = this.f.at(p.first);
        p.first = 0;
        if (b && !this.held.has(b.id)) this.through(b, p.a, p.b, clockSec, now);
      }
      for (const [from, to] of [[p.a, p.b], [p.b, p.a]] as const) for (const b of this.f.near(from.x, from.y, MOUTH)) {
        if (this.fair(b.id, now) && (this.real(b.id) || !this.f.posted(b.id))) this.through(b, from, to, clockSec, now);
      }
    }
  }

  // ── Signals ──

  private kill(b: Body, sig: unknown, clockSec: number, now: number): Answer {
    const s = typeof sig === "number" && sig >= 1 && sig <= 15 ? sig | 0 : 15;
    const { x, y } = b, real = this.real(b.id);
    if (UNDYING.has(this.f.charOf(b.id)) && !real) this.peace.set(b.id, now + 1200);
    else if (!this.hold(b, now + (real ? NOD_SEC : s === ICE_SIGNAL ? ICE_SEC : NAP_SEC) * 1000, { x, y })) return Answer.Busy;
    this.tell(Hand.Kill, b, x, y, { to: s, at: clockSec });
    return Answer.Done;
  }

  private fork(b: Body, clockSec: number, now: number): Answer {
    if (now < this.forkAfter) return Answer.Already;
    this.forkAfter = now + FORK_REST_MS;
    this.tell(Hand.Fork, b, b.x, b.y, { to: Math.floor(hash(b.id, Math.floor(now)) * 1000), at: clockSec });
    return Answer.Done;
  }

  // ── The wrong way round ──

  private derail(b: Body, clockSec: number, now: number): Answer {
    if (this.train || now < this.trainAfter) return Answer.Already;
    const x = Math.round(b.x) - 7, y = Math.round(b.y), to = Math.min(EAST, x + 42);
    this.trainAfter = now + TRAIN_REST_MS;
    this.train = { x, y, to, since: now + TRAIN_SEC * 1000, hit: new Set() };
    this.tell(Hand.Train, b, x, y, { tx: to, at: clockSec });
    return Answer.Done;
  }

  private ram(now: number): void {
    const t = this.train;
    if (!t || now < t.since) return;
    const x = t.x + ((now - t.since) / 1000) * TRAIN_SPEED;
    if (x > t.to + 7) {
      this.train = null;
      return;
    }
    if (x > t.to) return;
    for (const b of this.f.near(x, t.y, 1.05)) {
      if (t.hit.has(b.id) || this.held.has(b.id)) continue;
      t.hit.add(b.id);
      const side = hash(b.id, t.hit.size) < 0.5 ? -1 : 1;
      let land: Spot | null = null;
      for (let i = 0; i < 8 && !land; i++) {
        const p = { x: Math.round(b.x + 4 - (i >> 1)), y: Math.round(t.y + side * (i & 1 ? -4 : 4)) };
        if (this.f.open(p.x, p.y)) land = p;
      }
      const real = this.real(b.id), stays = !land || (!real && !this.f.free().some((r) => r.id === b.id));
      const to = stays ? { x: b.x, y: b.y } : land!;
      this.tell(Hand.Hit, b, b.x, b.y, { tx: tenth(to.x), ty: tenth(to.y) });
      if (real) continue;
      this.f.tell({ k: "fly", id: b.id, skin: b.skinIdx, x: tenth(b.x), y: tenth(b.y), tx: tenth(to.x), ty: tenth(to.y), a: stays ? Flight.Rise : Flight.Kick });
      if (!stays) this.f.place(b.id, to.x, to.y);
    }
  }

  // ── All of it ──

  tick(clockSec: number, now: number): void {
    for (const [id, h] of this.held) {
      if (now < h.until) continue;
      this.held.delete(id);
      const b = this.f.at(id);
      if (!b || this.real(id)) continue;
      if (h.from) this.f.tell({ k: "fly", id, skin: b.skinIdx, x: h.from.x, y: h.from.y, tx: h.x, ty: h.y, a: Flight.Toss });
      this.f.carry(id, h.x, h.y);
      this.f.drop(id);
      const s = this.strayed.get(id);
      if (s) s.at = now + HOME_MS;
    }
    this.flow(clockSec, now);
    this.ram(now);
    for (const [id, s] of this.strayed) {
      if (this.held.has(id) || now < s.at) continue;
      const b = this.f.at(id);
      if (!b) this.strayed.delete(id);
      else if (Math.hypot(b.x - s.x, b.y - s.y) < 0.7) {
        this.strayed.delete(id);
        this.f.dismiss(id);
      } else if (!s.walking || now > s.at + 5000) {
        s.walking = this.f.coax(id, s.x, s.y, 1.2);
        s.at = now + 400;
      }
    }
  }

  greet(): ToyEvent[] {
    return this.pipes.map((p) => this.said(p));
  }

  emptied(): void {
    for (const [id, h] of this.held) if (this.f.at(id)) {
      this.f.carry(id, h.x, h.y);
      this.f.drop(id);
    }
    for (const id of this.strayed.keys()) this.f.dismiss(id);
    for (const m of [this.held, this.peace, this.orders, this.strayed]) m.clear();
    this.pipes.length = 0;
    this.train = null;
  }

  left(id: number): void {
    this.held.delete(id);
    this.peace.delete(id);
    this.orders.delete(id);
  }
}
