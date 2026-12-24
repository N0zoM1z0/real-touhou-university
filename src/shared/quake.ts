/**
 * Tenshi stamps her foot (`quake.ts`). Twice a day she comes down on her keystone, because heaven is dull. A crack runs
 * across the campus. The bus jumps it; whoever does not is in it up to the neck, until somebody pulls.
 */
import { campusDay, campusMinute } from "./campus_clock";
import type { Body, CampusField } from "./field";
import { hash, tenth } from "./field";
import { Flight, type ToyAsk, type ToyEvent } from "./toys";

export const TENSHI_ID = -31;

export const enum Quake {
  /** She is over x, y since `at`. */
  Here = 1,
  /** Asked for: go on, then. */
  Dare = 2,
  /** She stamps at x, y. The crack goes towards `tx` (radians), and `to` is its seed. */
  Stamp = 3,
  /** Asked for: we are in the air. */
  Jump = 4,
  /** `id` is in it, at x, y. */
  Stuck = 5,
  /** Asked for by whoever is stuck. */
  Wriggle = 6,
  /** Asked for: at `to`. Told: `id` has pulled at `to`, who has `tx` left to go. */
  Pull = 7,
  /** `id` is out of x, y and lands at `tx`, `ty`. `to` did it, or nobody. */
  Out = 8,
  /** Asked for: we cannot be stuck, we are somewhere else. */
  Free = 9,
  /** Asked for, by those who may: let it close. */
  Mend = 10,
  /** It is over. */
  Gone = 11,
}

export interface Step {
  x: number;
  y: number;
  /** How far the crack has come when it is here. */
  d: number;
}

/** Her foot is in the air for this long. */
export const WINDUP = 1.5;
/** Tiles a second. */
export const RUN = 8;
export const OPEN_SEC = 42;
/** She gets bored with waiting. */
export const WAIT_SEC = 32;
const FAR = 34;
const BACK = 10;
/** Wriggles. A friend is worth four. */
export const GRIP = 14;
const PULL = 4;
export const PULL_REACH = 2.3;
export const DARE_REACH = 4;
const CAUGHT = 0.72;
const SLIP = 0.36;
const AIR_MS = 1700;
const DUST_MS = 2600;
const HELP_MS = 4500;
const HELP_FAR = 18;
const STUCK_MS = 30_000;
const PEACH_MS = 180_000;
/** Residents who are not looking where they are going. */
const CLUMSY = 5;

/** Both ends of it, always the same for the same stamp. */
export function crackOf(x: number, y: number, heading: number, seed: number): Step[][] {
  return [FAR, BACK].map((far, arm) => {
    const out: Step[] = [{ x, y, d: 0 }];
    let px = x, py = y;
    const way = heading + arm * Math.PI;
    for (let d = 1; d <= far; d++) {
      // To and fro, and always back to the line it was aimed along
      const aside = (py - y) * Math.cos(way) - (px - x) * Math.sin(way);
      const h = way + (hash(seed + arm * 401, d) - 0.5) * 1.9 - Math.max(-1, Math.min(1, aside));
      px += Math.cos(h);
      py += Math.sin(h);
      out.push({ x: px, y: py, d });
    }
    return out;
  });
}

/** How far it is from here to the nearest bit of it that has opened after `run` tiles, and where that is. */
export function gapAt(arms: ReadonlyArray<ReadonlyArray<Step>>, run: number, x: number, y: number): Step & { off: number } {
  let best = { x: 0, y: 0, d: 0, off: Infinity };
  for (const arm of arms) for (let i = 0; i + 1 < arm.length; i++) {
    const a = arm[i]!, b = arm[i + 1]!;
    if (a.d >= run) break;
    const dx = b.x - a.x, dy = b.y - a.y, u = Math.max(0, Math.min(1, run - a.d, ((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy)));
    const cx = a.x + dx * u, cy = a.y + dy * u, off = Math.hypot(x - cx, y - cy);
    if (off < best.off) best = { x: cx, y: cy, d: a.d + u, off };
  }
  return best;
}

/** When she comes, in minutes: once in the morning and once later. */
export const visits = (day: number): [number, number] => [Math.floor(555 + hash(day, 31) * 140), Math.floor(915 + hash(day, 32) * 230)];

interface Stuck {
  id: number;
  skin: number;
  x: number;
  y: number;
  grip: number;
  since: number;
  real: boolean;
  helper: number;
  helpAt: number;
}

export class Cracks {
  private here: { x: number; y: number; at: number; until: number } | null = null;
  private crack: { x: number; y: number; at: number; heading: number; seed: number; since: number; arms: Step[][]; run: number; mended: boolean } | null = null;
  readonly stuck = new Map<number, Stuck>();
  private readonly safe = new Map<number, number>();
  private readonly tugged = new Map<number, number>();
  private done = -1;

  /** `level`: the ground is where it usually is. */
  constructor(private readonly f: CampusField, private readonly level: () => boolean = () => true) {}

  get busy(): boolean {
    return this.here !== null || this.crack !== null;
  }

  private tell(a: Quake, id: number, skin: number, x: number, y: number, more: Partial<ToyEvent> = {}): void {
    this.f.tell({ k: "quake", id, skin, x: tenth(x), y: tenth(y), a, ...more });
  }

  private spare(id: number, until: number): void {
    this.safe.set(id, Math.max(until, this.safe.get(id) ?? 0));
  }

  // ── Her ──

  /** Down she comes, not far from somebody. */
  come(clockSec: number, now: number): boolean {
    const who = this.f.players();
    if (this.busy || who.length === 0 || !this.level()) return false;
    const s = Math.floor(now / 100), p = who[Math.floor(hash(s, 1) * who.length)]!;
    for (let i = 0; i < 40; i++) {
      const a = hash(s, i + 2) * Math.PI * 2, r = 5 + hash(s, i + 60) * 3;
      const x = Math.round(p.x + Math.cos(a) * r), y = Math.round(p.y + Math.sin(a) * r);
      if (![[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].every(([dx, dy]) => this.f.open(x + dx!, y + dy!))) continue;
      this.here = { x, y, at: clockSec, until: now + WAIT_SEC * 1000 };
      this.tell(Quake.Here, TENSHI_ID, 0, x, y, { at: clockSec });
      return true;
    }
    return false;
  }

  /** At whoever is near, or past whoever asked for it. */
  stamp(clockSec: number, now: number, by: Body | null = null): void {
    const { here } = this;
    if (!here) return;
    const seed = Math.floor(hash(Math.floor(now), here.x * 100 + here.y) * 10_000);
    const near = this.f.players().filter((p) => p.id !== by?.id).sort((a, b) => Math.hypot(a.x - here.x, a.y - here.y) - Math.hypot(b.x - here.x, b.y - here.y))[0];
    const raw = near ? Math.atan2(near.y - here.y, near.x - here.x) : by ? Math.atan2(here.y - by.y, here.x - by.x) : hash(seed, 7) * Math.PI * 2;
    const heading = Math.round(raw * 100) / 100;
    this.here = null;
    this.crack = { x: here.x, y: here.y, at: clockSec, heading, seed, since: now, arms: crackOf(here.x, here.y, heading, seed), run: 0, mended: false };
    this.f.tell(this.said());
  }

  private said(): ToyEvent {
    const c = this.crack!;
    return { k: "quake", id: TENSHI_ID, skin: 0, x: c.x, y: c.y, a: Quake.Stamp, tx: c.heading, to: c.seed, at: c.at };
  }

  // ── In it ──

  private take(b: Body, x: number, y: number, real: boolean, now: number): void {
    if (this.stuck.has(b.id) || now < (this.safe.get(b.id) ?? 0)) return;
    if (!real && b.id !== TENSHI_ID && !this.f.lift(b.id)) return;
    this.stuck.set(b.id, { id: b.id, skin: b.skinIdx, x, y, grip: GRIP, since: now, real, helper: 0, helpAt: now + HELP_MS });
    this.tell(Quake.Stuck, b.id, b.skinIdx, x, y);
  }

  private tug(s: Stuck, by: number, much: number, now: number): void {
    s.grip -= much;
    this.tell(Quake.Pull, by, 0, s.x, s.y, { to: s.id, tx: Math.max(0, s.grip) });
    if (s.grip <= 0) this.out(s, by === s.id ? 0 : by, now);
  }

  /** Like a carrot. Over the head of whoever pulled. */
  private out(s: Stuck, by: number, now: number): void {
    this.stuck.delete(s.id);
    if (s.helper) this.f.dismiss(s.helper);
    if (s.id === TENSHI_ID) {
      this.tell(Quake.Out, s.id, 0, s.x, s.y, { tx: s.x, ty: s.y, to: by });
      if (by > 0) this.spare(by, now + PEACH_MS);
      return;
    }
    const p = by ? this.f.at(by) : null, turn = p ? Math.atan2(p.y - s.y, p.x - s.x) : hash(s.id, Math.floor(now)) * Math.PI * 2;
    const to = this.landing(s.x, s.y, turn);
    this.tell(Quake.Out, s.id, s.skin, s.x, s.y, { tx: to.x, ty: to.y, to: by });
    this.spare(s.id, now + DUST_MS);
    if (s.real || !this.f.at(s.id)) return;
    this.f.tell({ k: "fly", id: s.id, skin: s.skin, x: tenth(s.x), y: tenth(s.y), tx: to.x, ty: to.y, a: Flight.Toss });
    this.f.carry(s.id, to.x, to.y);
    this.f.drop(s.id);
  }

  private landing(x: number, y: number, turn: number): { x: number; y: number } {
    let ok: { x: number; y: number } | null = null;
    for (let i = 0; i < 48; i++) {
      const a = turn + ((i % 12) >> 1) * 0.52 * (i & 1 ? 1 : -1), r = 3.4 - Math.floor(i / 12) * 0.7;
      const p = { x: Math.round(x + Math.cos(a) * r), y: Math.round(y + Math.sin(a) * r) };
      if (!this.f.open(p.x, p.y)) continue;
      ok ??= p;
      if (!this.crack || gapAt(this.crack.arms, FAR, p.x, p.y).off > 1) return p;
    }
    return ok ?? { x: Math.round(x), y: Math.round(y) };
  }

  /** Somebody who lives here has seen it, and comes to help. */
  private help(s: Stuck, now: number): void {
    if (s.helper) {
      const h = this.f.at(s.helper);
      if (h && Math.hypot(h.x - s.x, h.y - s.y) <= PULL_REACH) {
        s.helpAt = now + 1300;
        this.tug(s, h.id, PULL, now);
        return;
      }
      this.f.dismiss(s.helper);
      s.helper = 0;
    }
    s.helpAt = now + 1500;
    const taken = new Set([...this.stuck.values()].map((o) => o.helper));
    const h = this.f.free().filter((r) => !taken.has(r.id) && Math.hypot(r.x - s.x, r.y - s.y) < HELP_FAR).sort((a, b) => Math.hypot(a.x - s.x, a.y - s.y) - Math.hypot(b.x - s.x, b.y - s.y))[0];
    if (!h) return;
    const spot = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]].map(([dx, dy]) => ({ x: Math.round(s.x) + dx!, y: Math.round(s.y) + dy! })).find((p) => this.f.open(p.x, p.y));
    if (!spot) return;
    s.helper = h.id;
    s.helpAt = now + 1200 + (Math.hypot(h.x - s.x, h.y - s.y) / 2.6) * 1000;
    this.f.send(h.id, spot.x, spot.y, 2.8);
  }

  // ── All of it ──

  ask(w: Body, msg: ToyAsk, clockSec: number, now: number): void {
    if (msg.a === Quake.Dare) {
      if (this.here && clockSec > this.here.at + 1.6 && Math.hypot(w.x - this.here.x, w.y - this.here.y) <= DARE_REACH) this.stamp(clockSec, now, w);
      return;
    }
    if (msg.a === Quake.Mend) {
      if (this.crack && this.crack.run > 0) this.crack.mended = true;
      return;
    }
    const mine = this.stuck.get(w.id);
    if (msg.a === Quake.Jump) {
      if (this.crack && !mine) this.spare(w.id, now + AIR_MS);
      return;
    }
    if (msg.a === Quake.Free) {
      if (mine?.helper) this.f.dismiss(mine.helper);
      if (this.stuck.delete(w.id)) this.spare(w.id, now + DUST_MS);
      return;
    }
    if (msg.a !== Quake.Wriggle && msg.a !== Quake.Pull) return;
    const wait = msg.a === Quake.Wriggle ? 170 : 420;
    if (now - (this.tugged.get(w.id) ?? -Infinity) < wait) return;
    const s = msg.a === Quake.Wriggle ? mine : mine ? undefined : this.stuck.get(typeof msg.to === "number" ? msg.to | 0 : 0);
    if (!s || (s !== mine && Math.hypot(w.x - s.x, w.y - s.y) > PULL_REACH + 0.4)) return;
    this.tugged.set(w.id, now);
    this.tug(s, w.id, s === mine ? 1 : PULL, now);
  }

  private visit(clockSec: number, now: number): void {
    if (this.here || this.crack) return;
    const day = campusDay(clockSec), minute = campusMinute(clockSec);
    visits(day).forEach((m, i) => {
      if (minute < m || minute > m + 40 || this.done >= day * 2 + i) return;
      if (this.come(clockSec, now)) this.done = day * 2 + i;
    });
  }

  tick(clockSec: number, now: number): void {
    this.visit(clockSec, now);
    if (this.here && now >= this.here.until) this.stamp(clockSec, now);
    const c = this.crack;
    if (!c) return;
    const sec = (now - c.since) / 1000 - WINDUP;
    if (sec < 0) return;
    if (sec > OPEN_SEC || c.mended) {
      // Shut, with a pop for everybody still in it
      for (const s of [...this.stuck.values()]) this.out(s, 0, now);
      this.crack = null;
      this.tell(Quake.Gone, TENSHI_ID, 0, c.x, c.y);
      return;
    }
    const was = c.run;
    c.run = Math.min(FAR, sec * RUN);
    // One time in three she has not thought it through
    if (was === 0 && c.seed % 3 === 0) this.take({ id: TENSHI_ID, skinIdx: 0, x: c.x, y: c.y }, c.x, c.y, false, now);
    if (c.run > was) {
      const free = new Set(this.f.free().map((r) => r.id));
      for (const arm of c.arms) for (const p of arm) {
        if (p.d <= was || p.d > c.run || !this.f.open(Math.round(p.x), Math.round(p.y))) continue;
        for (const b of this.f.near(p.x, p.y, CAUGHT)) if (free.has(b.id) && [...this.stuck.values()].filter((s) => !s.real).length < CLUMSY) this.take(b, p.x, p.y, false, now);
      }
    }
    for (const p of this.f.players()) {
      if (this.f.rides(p.id) || !this.f.at(p.id) || !this.f.open(Math.round(p.x), Math.round(p.y))) continue;
      const g = gapAt(c.arms, c.run, p.x, p.y);
      // It is wider while it is still tearing
      if (g.off < (g.d > was - 1.5 && c.run < FAR ? CAUGHT : SLIP)) this.take(p, g.x, g.y, true, now);
    }
    for (const s of [...this.stuck.values()]) {
      if (s.id === TENSHI_ID) continue;
      if (!this.f.at(s.id)) {
        if (s.helper) this.f.dismiss(s.helper);
        this.stuck.delete(s.id);
      } else if (now - s.since > STUCK_MS) this.out(s, 0, now);
      else if (now >= s.helpAt) this.help(s, now);
    }
  }

  greet(): ToyEvent[] {
    const { here } = this;
    if (here) return [{ k: "quake", id: TENSHI_ID, skin: 0, x: here.x, y: here.y, a: Quake.Here, at: here.at }];
    return this.crack ? [this.said(), ...[...this.stuck.values()].map((s): ToyEvent => ({ k: "quake", id: s.id, skin: s.skin, x: tenth(s.x), y: tenth(s.y), a: Quake.Stuck }))] : [];
  }

  emptied(): void {
    for (const s of this.stuck.values()) {
      if (s.helper) this.f.dismiss(s.helper);
      if (!s.real && this.f.at(s.id)) {
        const to = this.landing(s.x, s.y, 0);
        this.f.carry(s.id, to.x, to.y);
        this.f.drop(s.id);
      }
    }
    for (const m of [this.stuck, this.safe, this.tugged]) m.clear();
    this.here = this.crack = null;
  }

  left(id: number): void {
    const s = this.stuck.get(id);
    if (s?.helper) this.f.dismiss(s.helper);
    for (const m of [this.stuck, this.safe, this.tugged]) m.delete(id);
  }
}
