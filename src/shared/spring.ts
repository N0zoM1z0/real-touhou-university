/**
 * The Spring That Was Taken (`spring.ts`). One day in three it is white outside, and spring is lying about in pieces.
 * It melts the snow under whoever carries it. Enough of it brought to Reimu, and it is spring again; enough of it brought
 * to the old cherry tree, and it very nearly opens. Youmu is out collecting for the tree, one petal at a time, and she
 * does not take breaks.
 */
import { campusDay, campusMinute, CAMPUS_DAY_SEC, DAY_MINUTES } from "./campus_clock";
import type { ToyEvent } from "./toys";

export const SPRING_FROM = 8 * 60;
export const SPRING_UNTIL = 17 * 60;
/** In front of the offering box, and in front of the gazebo under the tree. */
export const SHRINE = { x: -25, y: -13 } as const;
export const TREE = { x: -17, y: -11 } as const;
export const GIVE_REACH = 3.4;
export const PICK_REACH = 1.1;
/** Both arms full. */
export const ARMFUL = 12;
/** Lying about at any one time. */
export const PETALS = 26;
const MOST_PETALS = 70;
/** Whoever dropped it does not get it straight back. */
const LOOSE_MS = 900;
const REGROW_MS = 2600;
export const YOUMU_SEC = 14;
/** Everybody this close to the tree goes up with it. */
export const LIFT = 9;

export const enum Spring {
  /** How things stand: `tx` for the shrine, `ty` for the tree, `to` is enough. */
  State = 1,
  /** One lying at x, y; `to` says which. */
  Petal = 2,
  /** `id` picked up `to`, and now has `tx`. */
  Took = 3,
  /** `id` handed theirs in (0: Youmu did). As `State`. */
  Given = 4,
  /** `id` was bumped into, and now has `tx`. */
  Spilt = 5,
  /** Over. `to` is an `Ending`. */
  Done = 6,
}

export const enum Ending {
  Shrine = 1,
  Tree = 2,
  /** It came back by itself. */
  Late = 3,
}

/** Which day it is, if it is one of those, and how many seconds of it are left. */
export function springAt(clockSec: number): { day: number; left: number } | null {
  const m = campusMinute(clockSec);
  const day = campusDay(clockSec);
  return day % 3 === 2 && m >= SPRING_FROM && m < SPRING_UNTIL ? { day, left: ((SPRING_UNTIL - m) / DAY_MINUTES) * CAMPUS_DAY_SEC } : null;
}

export function enough(players: number): number {
  return Math.min(70, 14 + 7 * Math.max(1, players));
}

export interface Walker {
  readonly id: number;
  readonly skinIdx: number;
  readonly x: number;
  readonly y: number;
}

export interface SpringField {
  /** Everybody out of doors. */
  walkers(): Walker[];
  /** Somewhere anybody can get to. */
  spot(): { x: number; y: number };
  open(x: number, y: number): boolean;
  tell(ev: ToyEvent): void;
}

export class StolenSpring {
  /** The day that is being played, or -1. */
  day = -1;
  shrine = 0;
  tree = 0;
  goal = 0;
  private settled = -1;
  private serial = 0;
  private youmuAt = 0;
  private lookedAt = -Infinity;
  private regrowAt = 0;
  private readonly petals = new Map<number, { x: number; y: number; from: number }>();
  private readonly arms = new Map<number, number>();

  constructor(private readonly f: SpringField) {}

  get running(): boolean {
    return this.day >= 0;
  }

  held(id: number): number {
    return this.arms.get(id) ?? 0;
  }

  private ev(a: Spring, id: number, skin: number, x: number, y: number, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "spring", id, skin, x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, a, ...more };
  }

  private state(): ToyEvent {
    return this.ev(Spring.State, 0, 0, 0, 0, { tx: this.shrine, ty: this.tree, to: this.goal });
  }

  /** For somebody who has just arrived. */
  greet(): ToyEvent[] {
    if (!this.running) return [];
    const out = [this.state()];
    for (const [id, p] of this.petals) out.push(this.ev(Spring.Petal, 0, 0, p.x, p.y, { to: id }));
    for (const [id, n] of this.arms) out.push(this.ev(Spring.Took, id, 0, 0, 0, { to: 0, tx: n }));
    return out;
  }

  private drop(x: number, y: number, from: number): void {
    if (this.petals.size >= MOST_PETALS) return;
    const id = (this.serial = (this.serial % 60000) + 1);
    this.petals.set(id, { x, y, from });
    this.f.tell(this.ev(Spring.Petal, 0, 0, x, y, { to: id }));
  }

  tick(clockSec: number, now: number): void {
    const s = springAt(clockSec);
    if (!s || s.day === this.settled) {
      if (this.running) this.finish(Ending.Late);
      return;
    }
    if (!this.running) {
      this.day = s.day;
      this.shrine = this.tree = 0;
      this.goal = enough(this.f.walkers().length);
      this.youmuAt = now;
      this.regrowAt = now;
      this.f.tell(this.state());
      for (let i = 0; i < PETALS; i++) {
        const p = this.f.spot();
        this.drop(p.x, p.y, now);
      }
      return;
    }
    if (now - this.lookedAt < 150) return;
    this.lookedAt = now;
    for (const w of this.f.walkers()) {
      let n = this.held(w.id);
      if (n >= ARMFUL) continue;
      for (const [id, p] of this.petals) {
        if (now < p.from || Math.abs(p.x - w.x) > PICK_REACH || Math.abs(p.y - w.y) > PICK_REACH) continue;
        this.petals.delete(id);
        this.arms.set(w.id, ++n);
        this.f.tell(this.ev(Spring.Took, w.id, w.skinIdx, w.x, w.y, { to: id, tx: n }));
        if (n >= ARMFUL) break;
      }
    }
    if (this.petals.size < PETALS && now >= this.regrowAt) {
      this.regrowAt = now + REGROW_MS / Math.max(1, Math.min(6, this.arms.size));
      const p = this.f.spot();
      this.drop(p.x, p.y, now);
    }
    if (now - this.youmuAt >= YOUMU_SEC * 1000) {
      this.youmuAt = now;
      this.tree++;
      this.handed(0, 0, TREE);
    }
  }

  give(w: Walker): void {
    const n = this.held(w.id);
    if (!this.running || n === 0) return;
    const shrine = Math.hypot(w.x - SHRINE.x, w.y - SHRINE.y);
    const tree = Math.hypot(w.x - TREE.x, w.y - TREE.y);
    if (Math.min(shrine, tree) > GIVE_REACH) return;
    this.arms.delete(w.id);
    if (shrine <= tree) this.shrine += n;
    else this.tree += n;
    this.handed(w.id, w.skinIdx, shrine <= tree ? SHRINE : TREE);
  }

  private handed(id: number, skin: number, to: { x: number; y: number }): void {
    this.f.tell(this.ev(Spring.Given, id, skin, to.x, to.y, { tx: this.shrine, ty: this.tree, to: this.goal }));
    if (this.shrine >= this.goal) this.finish(Ending.Shrine);
    else if (this.tree >= this.goal) this.finish(Ending.Tree);
  }

  private finish(how: Ending): void {
    this.settled = this.day;
    this.day = -1;
    this.petals.clear();
    this.arms.clear();
    this.f.tell(this.ev(Spring.Done, 0, 0, 0, 0, { to: how, tx: this.shrine, ty: this.tree }));
  }

  /** Somebody ran into them, or jumped out at them. */
  bumped(w: Walker | undefined, now: number): void {
    const n = w ? this.held(w.id) : 0;
    if (!w || n === 0) return;
    this.arms.delete(w.id);
    this.f.tell(this.ev(Spring.Spilt, w.id, w.skinIdx, w.x, w.y, { tx: 0 }));
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, r = 1.7 + (i % 3) * 0.6;
      const x = Math.round(w.x + Math.cos(a) * r), y = Math.round(w.y + Math.sin(a) * r);
      const ok = this.f.open(x, y);
      this.drop(ok ? x : Math.round(w.x), ok ? y : Math.round(w.y), now + LOOSE_MS);
    }
  }

  left(id: number): void {
    this.arms.delete(id);
  }
}
