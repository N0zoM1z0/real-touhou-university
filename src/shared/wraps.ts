/**
 * First aid at Eientei (`wraps.ts`). Reisen is thorough: a scraped knee is bandaged up to the ears. One end trails behind,
 * and whoever takes it and runs decides how far its other end is going to spin.
 */
import { hash, tenth } from "./field";
import type { HouseField, Tenant } from "./household";
import { GARDEN } from "./lost";
import type { ToyEvent } from "./toys";

export const enum Wrap {
  /** Shrugged off. */
  Off = 0,
  On = 1,
  /** `to` has the loose end of `id`. A rabbit (below zero) is on its way to `tx, ty`. */
  Take = 2,
  /** And pulls. `tx`: how many tiles of bandage that is. */
  Pull = 3,
}

export const NURSE_REACH = 2.6;
export const END_REACH = 2.2;
/** It is only so long. */
export const LONGEST = 8;
/** Nobody has touched it for this long, and a rabbit does. */
const TEMPTING_MS = 5000;
export const DASH = 4.6;
const REST_MS = 2500;
const ASK_MS = 200;

/** How long one spins, and how far that takes one in the end. */
export function spinSec(tiles: number): number {
  return 0.9 + tiles * 0.3;
}

interface Roll {
  skin: number;
  by: number;
  at: number;
  /** When a rabbit has got to where it was going. */
  done: number;
  run: number;
}

export class Wraps {
  readonly rolls = new Map<number, Roll>();
  private readonly restUntil = new Map<number, number>();
  private readonly askedAt = new Map<number, number>();

  /** `spun` is told about everybody who comes undone. */
  constructor(private readonly f: HouseField, private readonly spun: (id: number, now: number) => void) {}

  private tell(id: number, skin: number, x: number, y: number, a: Wrap, more: Partial<ToyEvent> = {}): void {
    this.f.tell(GARDEN, { k: "wrap", id, skin, x: tenth(x), y: tenth(y), a, ...more });
  }

  private soul(id: number): Tenant | null {
    for (const s of this.f.souls(GARDEN)) if (s.id === id) return s;
    return null;
  }

  ask(s: Tenant, a: number, to: number, now: number): void {
    if (s.roomId !== GARDEN || now - (this.askedAt.get(s.id) ?? -Infinity) < ASK_MS) return;
    this.askedAt.set(s.id, now);
    const mine = this.rolls.get(s.id);
    if (a === Wrap.On && !mine) {
      const nurse = this.f.host("reisen");
      if (!nurse || Math.hypot(nurse.x - s.x, nurse.y - s.y) > NURSE_REACH + 1 || now < (this.restUntil.get(s.id) ?? 0)) return;
      // Hands full
      for (const [id, r] of this.rolls) if (r.by === s.id) this.pull(id, now);
      this.rolls.set(s.id, { skin: s.skinIdx, by: 0, at: now, done: 0, run: 0 });
      this.tell(s.id, s.skinIdx, s.x, s.y, Wrap.On);
    } else if (a === Wrap.Off && mine) {
      this.rolls.delete(s.id);
      this.restUntil.set(s.id, now + REST_MS);
      this.tell(s.id, mine.skin, s.x, s.y, Wrap.Off);
    } else if (a === Wrap.Take && !mine && to !== s.id) {
      const r = this.rolls.get(to), at = this.soul(to);
      if (!r || r.by !== 0 || !at || Math.hypot(at.x - s.x, at.y - s.y) > END_REACH + 1) return;
      r.by = s.id;
      r.at = now;
      this.tell(to, r.skin, at.x, at.y, Wrap.Take, { to: s.id });
    } else if (a === Wrap.Pull) for (const [id, r] of this.rolls) if (r.by === s.id) this.pull(id, now);
  }

  private pull(id: number, now: number): void {
    const r = this.rolls.get(id)!;
    const at = this.soul(id);
    const by = r.by > 0 ? this.soul(r.by) : null;
    this.rolls.delete(id);
    this.restUntil.set(id, now + REST_MS);
    if (!at) return;
    const tiles = r.by < 0 ? r.run : by ? Math.min(LONGEST, Math.hypot(by.x - at.x, by.y - at.y)) : 1;
    this.tell(id, r.skin, at.x, at.y, Wrap.Pull, { to: r.by, tx: tenth(tiles) });
    this.spun(id, now);
  }

  tick(now: number): void {
    for (const [id, r] of this.rolls) {
      const at = this.soul(id);
      if (!at) this.rolls.delete(id);
      else if (r.by > 0) {
        const by = this.soul(r.by);
        if (!by) {
          r.by = 0;
          r.at = now;
        } else if (Math.hypot(by.x - at.x, by.y - at.y) >= LONGEST) this.pull(id, now);
      } else if (r.by < 0) {
        if (now >= r.done) this.pull(id, now);
      } else if (now - r.at > TEMPTING_MS) {
        // Towards the middle of the gravel, where there is room to run
        const h = hash(id, Math.floor(now));
        const a = Math.atan2(10 - at.y, 13 - at.x) + (h - 0.5) * 1.6;
        r.run = Math.min(LONGEST, 4 + h * 3.5);
        r.by = -1 - Math.floor(h * 7);
        r.done = now + (r.run / DASH) * 1000;
        this.tell(id, r.skin, at.x, at.y, Wrap.Take, { to: r.by, tx: tenth(at.x + Math.cos(a) * r.run), ty: tenth(at.y + Math.sin(a) * r.run) });
      }
    }
  }

  greet(): ToyEvent[] {
    return [...this.rolls].map(([id, r]) => ({ k: "wrap" as const, id, skin: r.skin, x: 0, y: 0, a: Wrap.On }));
  }

  left(id: number): void {
    const r = this.rolls.get(id);
    this.rolls.delete(id);
    if (r) this.tell(id, r.skin, 0, 0, Wrap.Off);
    this.restUntil.delete(id);
    this.askedAt.delete(id);
  }
}
