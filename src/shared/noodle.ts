/**
 * One noodle (`noodle.ts`). Year-end soba, and the whole campus is eating the same one. It lies wherever whoever has hold
 * of the end has walked, and whoever slurps goes back the same way, round every lamp post, towards the other end. There is
 * somebody on that. It has to be finished before the year is.
 */
import { campusMinute } from "./campus_clock";
import type { Body, CampusField } from "./field";
import { hash, tenth } from "./field";
import { NOODLE_FROM } from "./newyear";
import { Dir, vecToDir } from "./protocol";
import { onTheWay } from "./sweep";
import { Flight, flightShape, type ToyAsk, type ToyEvent } from "./toys";
import { landing } from "./whip";

export enum Noodle {
  /** Asked for: an end, please. */
  Take = 1,
  /** `id` slurps, for `to` ms. */
  Slurp = 2,
  /** It is in two, and `id` and `to` have half each. `tx` did it, or (0) midnight did. In `list`, where they land, one after the other, and how much of it was left, in tenths. */
  Bite = 3,
  /** Number `tx` lies along `list`, from `id` to `to`, or to the pot. */
  Lies = 4,
  /** `id` and `to` have got to the middle. */
  Bonk = 5,
  /** `id` has got to the end of it, and there was `to`. They land at `tx`, `ty`. */
  Taste = 6,
  /** `id` has got to the end of it, and there was the pot. */
  Pot = 7,
  /** Number `tx` is gone. */
  Gone = 8,
}

interface Spot {
  readonly x: number;
  readonly y: number;
}

export const POT: Spot = { x: -8, y: -15.5 };
/** Over the rim and out at the front, where one can see what happens to it. */
export const OUT: Spot = { x: -8, y: -15.95 };
export const POT_REACH = 2.1;
/** From the pot to where Yuyuko sits: past the dango, on purpose. */
export const HERS: readonly Spot[] = [OUT, { x: -6, y: -15 }, { x: -3, y: -15 }, { x: -1, y: -14 }];
/** Two who show how it is done, and never learn. */
export const THEIRS: readonly [readonly Spot[], readonly Spot[]] = [
  [OUT, { x: -9, y: -16 }, { x: -10, y: -15 }, { x: -10, y: -13 }],
  [OUT, { x: -7, y: -16 }, { x: -4, y: -16 }],
];
/** That was all of it. */
export const LONGEST = 40;
export const GAP = 0.5;
/** One slurp lasts so long. */
export const SLURP_MS = 1100;
export const MOUTHS = 1.05;
export const DAZED_MS = 1900;
/** What it takes her to make up her mind. */
export const TASTE_MS = 2500;
export const DIP_MS = 1500;

const NEAR = 22;
const GONE_MS = 12_000;
const HESITATES_MS = 7000;
const REPEAT_MS = 2000;
const REST_MS = 2600;
const LATE_MS = 40_000;
const AMBLE = 2.7;
/** Tiles a second, after so many of them. Nobody walks as fast as she eats. */
export const appetite = (sec: number): number => Math.min(5.6, 0.9 + sec * 0.27);

/** How long it is, from one end to the other. */
export function lengthOf(pts: readonly Spot[], a: Spot, b: Spot): number {
  let d = 0, p = a;
  for (const q of [...pts, b]) {
    d += Math.hypot(q.x - p.x, q.y - p.y);
    p = q;
  }
  return d;
}

/** Whoever has the end is at `p` now: it lies there from now on, or is not there any more. */
export function follow(pts: Spot[], p: Spot, eats: boolean, front: boolean): void {
  const at = (k: number) => pts[front ? k : pts.length - 1 - k]!;
  if (!eats) {
    if (pts.length === 0 || Math.hypot(at(0).x - p.x, at(0).y - p.y) > GAP) pts.splice(front ? 0 : pts.length, 0, { x: tenth(p.x), y: tenth(p.y) });
    return;
  }
  let n = 0;
  for (let k = 0; k < Math.min(9, pts.length); k++) if (Math.hypot(at(k).x - p.x, at(k).y - p.y) < 0.6) n = k + 1;
  if (n > 0) pts.splice(front ? 0 : pts.length - n, n);
}

/** `far` along it from `p`, eating. What is left of `far` when there is no more noodle. */
export function eat(pts: Spot[], p: { x: number; y: number }, far: number, front: boolean): number {
  while (far > 0 && pts.length > 0) {
    const q = pts[front ? 0 : pts.length - 1]!, d = Math.hypot(q.x - p.x, q.y - p.y);
    if (d > far) {
      p.x += ((q.x - p.x) / d) * far;
      p.y += ((q.y - p.y) / d) * far;
      return 0;
    }
    p.x = q.x;
    p.y = q.y;
    far -= d;
    if (front) pts.shift();
    else pts.pop();
  }
  return far;
}

interface End {
  id: number;
  skin: number;
  real: boolean;
  x: number;
  y: number;
  slurpUntil: number;
  /** Not a player: what is left of the way out, and when they began to eat. */
  way: Spot[];
  from: number;
}

interface Strand {
  n: number;
  /** From `a` to `b`, or to the pot. */
  pts: Spot[];
  a: End;
  b: End | null;
  /** Two of a kind. Nobody else gets an end of this. */
  show: boolean;
  told: number;
  at: number;
}

export class OneNoodle {
  readonly strands: Strand[] = [];
  private open = false;
  private yuyuko = 0;
  private readonly coming = new Map<number, { to: Spot; until: number }>();
  private readonly air = new Map<number, number>();
  /** Seeing stars. */
  private readonly dazed = new Map<number, number>();
  private readonly rest = new Map<number, number>();
  private readonly known = new Set<number>();
  private nearAt = 0;
  private showAt = 0;
  private callAt = 0;
  private n = 0;

  constructor(private readonly f: CampusField, private readonly on: () => boolean, private readonly calm: () => boolean = () => true) {}

  private tell(a: Noodle, w: { id: number; skin: number }, x: number, y: number, more: Partial<ToyEvent> = {}): void {
    this.f.tell({ k: "noodle", id: w.id, skin: w.skin, x: tenth(x), y: tenth(y), a, ...more });
  }

  private lies(s: Strand): ToyEvent {
    return { k: "noodle", id: s.a.id, skin: s.a.skin, x: POT.x, y: POT.y, a: Noodle.Lies, to: s.b?.id ?? 0, tx: s.n, list: s.pts.flatMap((p) => [tenth(p.x), tenth(p.y)]) };
  }

  private lay(s: Strand, now: number): void {
    s.told = now;
    this.f.tell(this.lies(s));
  }

  private end(b: Body, real: boolean): End {
    return { id: b.id, skin: b.skinIdx, real, x: b.x, y: b.y, slurpUntil: 0, way: [], from: 0 };
  }

  private of(id: number): Strand | undefined {
    return this.strands.find((s) => s.a.id === id || s.b?.id === id);
  }

  // ── Asked ──

  ask(w: Body, msg: ToyAsk, now: number): void {
    if (!this.open) return;
    const s = this.of(w.id);
    if (msg.a === Noodle.Take) {
      if (!s && now >= (this.rest.get(w.id) ?? 0) && Math.hypot(w.x - POT.x, w.y - POT.y) <= POT_REACH + 0.8 && !this.f.rides(w.id)) this.take(this.end(w, true), now);
      return;
    }
    if (!s) return;
    const e = s.a.id === w.id ? s.a : s.b!;
    if (msg.a === Noodle.Slurp) {
      e.slurpUntil = now + SLURP_MS;
      this.tell(Noodle.Slurp, e, e.x, e.y, { to: SLURP_MS });
    } else if (msg.a === Noodle.Bite) this.bite(s, e, now);
  }

  /** The other end of one is always somebody's, or will be. */
  private take(e: End, now: number): void {
    let s = this.strands.find((q) => !q.b && q.a.real) ?? this.strands.find((q) => !q.b && !q.show);
    if (!s) {
      // Between friends she can wait
      const hers = this.strands.find((q) => q.b && q.a.real !== q.b.real && !q.a.from && !q.b.from);
      if (hers) {
        const [friend, her] = hers.a.real ? [hers.a, hers.b!] : [hers.b!, hers.a];
        if (hers.a === her) hers.pts.reverse();
        this.home(her, now);
        s = hers;
        s.a = friend;
        s.b = null;
        s.pts.splice(1 + s.pts.findIndex((p) => p.x === OUT.x && p.y === OUT.y));
      }
    }
    if (s) {
      s.b = e;
      s.at = now;
    } else {
      s = { n: ++this.n, pts: [OUT], a: e, b: null, show: false, told: 0, at: now };
      this.strands.push(s);
    }
    this.lay(s, now);
  }

  // ── How it ends ──

  private finish(s: Strand): void {
    const i = this.strands.indexOf(s);
    if (i < 0) return;
    this.strands.splice(i, 1);
    this.tell(Noodle.Gone, s.a, POT.x, POT.y, { tx: s.n });
  }

  /** Away from the noodle, whichever way it was. */
  private back(s: Strand, e: End, tiles: number): Spot {
    const q = (e === s.a ? s.pts[1] ?? s.pts[0] : s.pts[s.pts.length - 2] ?? s.pts[0]) ?? POT;
    const dx = e.x - q.x, dy = e.y - q.y, still = Math.hypot(dx, dy) < 0.1;
    return landing(e.x, e.y, still ? hash(e.id, 3) - 0.5 : dx, still ? 1 : dy, tiles, (x, y) => this.f.open(x, y)) ?? { x: Math.round(e.x), y: Math.round(e.y) };
  }

  private fly(e: End, to: Spot, now: number): void {
    if (e.real) return void this.rest.set(e.id, now + REST_MS);
    const style = Flight.Kick;
    this.f.tell({ k: "fly", id: e.id, skin: e.skin, x: tenth(e.x), y: tenth(e.y), tx: to.x, ty: to.y, a: style });
    this.f.carry(e.id, to.x, to.y);
    this.air.set(e.id, now + flightShape(style, Math.hypot(to.x - e.x, to.y - e.y)).durMs + 300);
  }

  /** `by` null: it was midnight, or that was all of it. */
  private bite(s: Strand, by: End | null, now: number): void {
    const left = lengthOf(s.pts, s.a, s.b ?? POT), hard = 3 + Math.max(0, 4 - Math.floor(left / 5));
    const list = [s.a, s.b].flatMap((e) => {
      const to = e ? this.back(s, e, hard) : POT;
      if (e) this.fly(e, to, now);
      return [to.x, to.y];
    });
    this.tell(Noodle.Bite, s.a, s.a.x, s.a.y, { to: s.b?.id ?? 0, tx: by?.id ?? 0, list: [...list, Math.round(left * 10)] });
    this.finish(s);
  }

  private meet(s: Strand, now: number): void {
    const { a, b } = s;
    if (!b) {
      this.tell(Noodle.Pot, a, POT.x, POT.y);
      if (a.real) this.rest.set(a.id, now + REST_MS + DIP_MS);
      return this.finish(s);
    }
    const her = a.id === this.yuyuko ? a : b.id === this.yuyuko ? b : null, them = her === a ? b : a;
    if (her) {
      const to = this.back(s, them, 4);
      this.tell(Noodle.Taste, her, them.x, them.y, { to: them.id, tx: to.x, ty: to.y });
      if (them.real) this.rest.set(them.id, now + REST_MS + TASTE_MS);
      this.dazed.set(her.id, now + TASTE_MS + 2200);
      return this.finish(s);
    }
    this.tell(Noodle.Bonk, a, (a.x + b.x) / 2, (a.y + b.y) / 2, { to: b.id });
    for (const e of [a, b]) {
      if (e.real) this.rest.set(e.id, now + REST_MS);
      else this.dazed.set(e.id, now + DAZED_MS);
    }
    this.finish(s);
  }

  // ── Who is at the table ──

  /** Off home, or back to her place. */
  private home(e: End, now: number): void {
    if (e.real) return;
    this.f.drop(e.id);
    if (e.id !== this.yuyuko) return;
    const seat = HERS[HERS.length - 1]!;
    this.coming.set(e.id, { to: seat, until: now + LATE_MS });
    this.f.send(e.id, seat.x, seat.y, 3.4);
  }

  private seen(p: Spot, r: number): boolean {
    return this.f.players().some((q) => Math.hypot(q.x - p.x, q.y - p.y) < r);
  }

  private invite(now: number, fresh: boolean): void {
    const f = this.f, seat = HERS[HERS.length - 1]!;
    if (!this.yuyuko || (!this.coming.has(this.yuyuko) && !this.of(this.yuyuko) && !this.dazed.has(this.yuyuko) && !this.air.has(this.yuyuko))) {
      const y = f.fetch("yuyuko") ?? f.find("yuyuko");
      this.yuyuko = y && f.free().some((r) => r.id === y.id) ? y.id : 0;
      if (this.yuyuko && y) {
        if (fresh || (!this.seen(y, 15) && !this.seen(seat, 15))) f.place(y.id, seat.x, seat.y);
        this.coming.set(y.id, { to: seat, until: now + LATE_MS });
        f.send(y.id, seat.x, seat.y, 3.6);
      }
    }
    const about = [...this.coming.keys(), ...this.dazed.keys(), ...this.air.keys()].filter((id) => id !== this.yuyuko).length;
    if (about > 1 || this.strands.some((s) => s.show)) return;
    const far = (r: Spot) => Math.hypot(r.x - POT.x, r.y - POT.y);
    const free = f.free().filter((r) => !f.posted(r.id) && r.id !== this.yuyuko && far(r) < NEAR).sort((p, q) => far(p) - far(q));
    const places = [POT.x - 1, POT.x + 1].filter((x) => ![...this.coming.values()].some((c) => c.to.x === x)).slice(0, 2 - about);
    for (const [i, x] of places.entries()) {
      const r = (fresh ? null : free[i]) ?? onTheWay(f, POT, [this.yuyuko, ...this.coming.keys()], now + i * 1000);
      if (!r) return;
      const to = { x, y: Math.round(POT.y + 0.5) };
      if (fresh) f.place(r.id, to.x, to.y);
      this.coming.set(r.id, { to, until: now + LATE_MS });
      f.send(r.id, to.x, to.y, 3.8);
    }
  }

  private gather(now: number): void {
    const there: Body[] = [];
    for (const [id, c] of [...this.coming]) {
      const r = this.f.at(id);
      if (!r || now > c.until) {
        this.f.dismiss(id);
        this.coming.delete(id);
      } else if (Math.hypot(r.x - c.to.x, r.y - c.to.y) < 1.2 || (id !== this.yuyuko && Math.hypot(r.x - 2 * POT.x + c.to.x, r.y - c.to.y) < 1.2)) {
        // Either side will do. Two people who want to change places stand there all evening
        if (id !== this.yuyuko) {
          there.push(r);
          continue;
        }
        this.f.dismiss(id);
        this.coming.delete(id);
        if (!this.f.lift(id)) continue;
        const seat = HERS[HERS.length - 1]!, e = this.end({ ...r, id, skinIdx: r.skinIdx, ...seat }, false);
        this.f.carry(id, seat.x, seat.y);
        this.f.face(id, Dir.Left);
        const s: Strand = { n: ++this.n, pts: spaced(HERS).reverse(), a: e, b: null, show: false, told: 0, at: now };
        // Somebody was waiting for exactly this
        const alone = this.strands.find((q) => !q.b && q.a.real);
        if (alone) {
          alone.b = e;
          alone.at = now;
          alone.pts.push(...spaced(HERS).slice(1));
        } else this.strands.push(s);
        this.lay(alone ?? s, now);
      }
    }
    if (there.length < 2 || now < this.showAt) return;
    const pair = there.slice(0, 2).map((r) => {
      this.f.dismiss(r.id);
      this.coming.delete(r.id);
      return this.f.lift(r.id) ? this.end(r, false) : null;
    });
    const [a, b] = pair;
    if (!a || !b) return void pair.forEach((e) => e && this.f.drop(e.id));
    const [l, r] = a.x <= b.x ? [a, b] : [b, a];
    l.way = THEIRS[0].slice(1);
    r.way = THEIRS[1].slice(1);
    const s: Strand = { n: ++this.n, pts: [OUT], a: l, b: r, show: true, told: 0, at: now };
    this.strands.push(s);
    this.lay(s, now);
  }

  // ── Eating ──

  private slurps(e: End, now: number): void {
    e.from = now;
    e.slurpUntil = Infinity;
    this.tell(Noodle.Slurp, e, e.x, e.y, { to: 60_000 });
  }

  /** The ones who are not players. */
  private eats(s: Strand, e: End, dt: number, now: number): void {
    const front = e === s.a, x = e.x, y = e.y;
    if (e.way.length > 0) {
      const q = e.way[0]!, d = Math.hypot(q.x - e.x, q.y - e.y), k = Math.min(1, (AMBLE * dt) / Math.max(d, 0.001));
      e.x += (q.x - e.x) * k;
      e.y += (q.y - e.y) * k;
      if (k === 1) e.way.shift();
      follow(s.pts, e, false, front);
      if (e.way.length === 0) {
        s.at = now;
        this.f.face(e.id, Dir.Down);
        return this.f.carry(e.id, e.x, e.y);
      }
    } else if (e.from === 0) {
      const other = front ? s.b : s.a;
      if (other && other.way.length === 0 && (s.show ? now - s.at > 1300 : now - s.at > HESITATES_MS || other.slurpUntil > 0)) this.slurps(e, now);
      return;
    } else {
      const sec = (now - e.from) / 1000;
      const far = eat(s.pts, e, (s.show ? Math.min(5, 1 + sec * 2.6) : appetite(sec)) * dt, front), o = front ? s.b : s.a;
      if (far > 0 && o) eat([{ x: o.x, y: o.y }], e, far, true);
    }
    if (Math.abs(e.x - x) + Math.abs(e.y - y) < 0.001) return;
    this.f.carry(e.id, e.x, e.y);
    this.f.face(e.id, vecToDir(e.x - x, e.y - y, Dir.Down));
  }

  private strand(s: Strand, dt: number, now: number): void {
    for (const e of [s.a, s.b]) {
      if (!e) continue;
      const b = this.f.at(e.id);
      if (!b || (e.real && this.f.rides(e.id))) return this.lose(s, e, now);
      if (!e.real) {
        this.eats(s, e, dt, now);
        continue;
      }
      // Not on two feet any more, and not by our doing
      if (Math.hypot(b.x - e.x, b.y - e.y) > 5) return this.lose(s, e, now);
      e.x = b.x;
      e.y = b.y;
      follow(s.pts, e, now < e.slurpUntil, e === s.a);
    }
    const left = lengthOf(s.pts, s.a, s.b ?? POT), eaten = [s.a, s.b].some((e) => e && e.slurpUntil > 0);
    if (left > LONGEST + 12) return this.bite(s, null, now);
    if (eaten && left < MOUTHS) return this.meet(s, now);
    if (now - s.told > REPEAT_MS) this.lay(s, now);
  }

  /** `e` has gone, and has not said a word. */
  private lose(s: Strand, e: End, now: number): void {
    this.finish(s);
    for (const o of [s.a, s.b]) if (o && o !== e) this.home(o, now);
    if (!e.real) this.f.drop(e.id);
  }

  private wake(now: number): void {
    for (const m of [this.dazed, this.air]) for (const [id, at] of [...m]) {
      if (now < at) continue;
      m.delete(id);
      const r = this.f.at(id);
      this.f.drop(id);
      if (!r) continue;
      const to = id === this.yuyuko ? HERS[HERS.length - 1]! : { x: POT.x - 1 + (hash(id, 1) < 0.5 ? 0 : 2), y: Math.round(POT.y + 0.5) };
      this.coming.set(id, { to, until: now + LATE_MS });
      this.f.send(id, to.x, to.y, 3.2);
      if (id !== this.yuyuko) this.showAt = now + 5500;
    }
  }

  tick(dt: number, clockSec: number, now: number): void {
    const m = campusMinute(clockSec), hours = this.on() && this.calm() && m >= NOODLE_FROM;
    const about = hours && this.f.players().some((p) => Math.hypot(p.x - POT.x, p.y - POT.y) < NEAR || this.of(p.id));
    if (about) this.nearAt = now;
    if (!this.open) {
      if (!about) return;
      this.open = true;
      this.callAt = 0;
    } else if (!hours) {
      // It has to be finished before the year is
      for (const s of [...this.strands]) this.bite(s, null, now);
      this.wake(now);
      if (this.air.size === 0) this.close();
      return;
    } else if (now - this.nearAt > GONE_MS) return this.close();
    if (now >= this.callAt) {
      const fresh = this.callAt === 0 && this.f.players().every((p) => !this.known.has(p.id) || Math.hypot(p.x - POT.x, p.y - POT.y) > 15);
      this.callAt = now + 1500;
      this.invite(now, fresh);
      // Somebody may have stopped to talk to them
      for (const [id, c] of this.coming) this.f.send(id, c.to.x, c.to.y, 3.6);
      for (const p of this.f.players()) if (Math.hypot(p.x - POT.x, p.y - POT.y) < 15) this.known.add(p.id);
    }
    this.gather(now);
    this.wake(now);
    for (const s of [...this.strands]) this.strand(s, Math.min(0.1, dt), now);
  }

  private close(): void {
    if (!this.open) return;
    this.open = false;
    for (const s of [...this.strands]) {
      for (const e of [s.a, s.b]) if (e && !e.real) this.f.drop(e.id);
      this.finish(s);
    }
    for (const id of [...this.air.keys(), ...this.dazed.keys()]) this.f.drop(id);
    for (const id of this.coming.keys()) this.f.dismiss(id);
    this.yuyuko = 0;
    for (const c of [this.coming, this.air, this.dazed, this.rest]) c.clear();
  }

  greet(): ToyEvent[] {
    return this.strands.map((s) => this.lies(s));
  }

  emptied(): void {
    this.close();
  }

  left(id: number, now: number): void {
    const s = this.of(id);
    if (s) this.lose(s, s.a.id === id ? s.a : s.b!, now);
    this.rest.delete(id);
    this.known.delete(id);
  }
}

/** With a point every so often, so that it can be eaten a bit at a time. */
export function spaced(way: readonly Spot[]): Spot[] {
  const out: Spot[] = [way[0]!];
  for (let i = 1; i < way.length; i++) {
    const a = way[i - 1]!, b = way[i]!, n = Math.max(1, Math.round(Math.hypot(b.x - a.x, b.y - a.y) / GAP));
    for (let k = 1; k <= n; k++) out.push({ x: a.x + ((b.x - a.x) * k) / n, y: a.y + ((b.y - a.y) * k) / n });
  }
  return out;
}
