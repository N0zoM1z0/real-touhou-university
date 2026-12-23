/**
 * A war of two smells (`smells.ts`). Mokou's yakitori on one side of the clearing, Mystia's lamprey on the other. Fan a
 * grill and the smoke becomes a hand, and whoever it reaches floats in, nose first. In the end it reaches Yuyuko.
 */
import type { Body, CampusField } from "./field";
import type { ToyAsk, ToyEvent } from "./toys";

export const enum Grill {
  Mokou = 0,
  Mystia = 1,
}
export const GRILLS = [{ x: 24.7, y: -21 }, { x: 32, y: -21 }] as const;
export const GRILL_REACH = 1.6;
const FAN = 0.2;
const COOLING = 0.085;
/** How far a hand reaches over a hot grill, in tiles. */
const REACH = 9.5;
/** Nobody is hungry straight after. */
export const FULL_MS = 9000;
export const NOSE_MS = 7000;
/** Whoever has the fan in hand is too busy to smell anything. */
const BUSY_MS = 1300;
const BITE = 1.25;
/** Tiles a second over a grill at its hottest. */
export const DRIFT = 3.3;
/** With both hands on somebody they take turns, this many seconds for there and back. */
const TURN_SEC = 3.4;
const SWING = 0.5;
/** An arm that is stretched pulls harder, per tile. */
const STRETCH = 0.06;
/** How much a hotter grill counts for, so that whoever fans harder has them in the end. */
const EDGE = 1.5;
const TELL_MS = 240;
/** After this many helpings, word gets round. */
export const HELPINGS = 6;
export const SHUT_MS = 16_000;
const DRIFTING = 4.2;
const HUNGRY_FROM = { x: 43, y: -21 };

export const enum Smell {
  /** Asked for: fan. Told: `id` did. `to` is the grill. */
  Fan = 1,
  /** Grill `to` is this hot (`tx` in hundredths), and has `id` by the nose, or nobody. */
  Hand = 2,
  /** `id` has got there, and is eating. */
  Bite = 3,
  /** Asked for: hold my nose. */
  Nose = 4,
  /** Yuyuko (`id`, or 0 if nobody saw them) has been at grill `to`. */
  Gone = 5,
  /** Something is coming that smells it too. */
  Coming = 6,
}

/** How far the hand over a grill this hot can feel. */
export const handReach = (heat: number): number => (heat < 0.12 ? 0 : 1.5 + REACH * heat);

export class Smells {
  readonly heat: [number, number] = [0, 0];
  readonly has: [number, number] = [0, 0];
  private readonly fanned: [number, number] = [-Infinity, -Infinity];
  private readonly shut: [number, number] = [0, 0];
  private readonly busy = new Map<number, number>();
  private readonly full = new Map<number, number>();
  /** Residents in the air. */
  private readonly lifted = new Set<number>();
  private helpings = 0;
  private toldAt = 0;
  private quiet = true;
  /** Yuyuko, on the way to one grill after the other. */
  private guest: { id: number; x: number; y: number; next: Grill; waits: number } | null = null;

  constructor(private readonly f: CampusField) {}

  private tell(g: Grill, a: Smell, id = 0, more: Partial<ToyEvent> = {}): void {
    this.f.tell({ k: "smell", id, skin: 0, x: GRILLS[g].x, y: GRILLS[g].y, a, to: g, ...more });
  }

  ask(b: Body, msg: ToyAsk, now: number): void {
    if (msg.a === Smell.Nose) {
      if (this.has[0] === b.id || this.has[1] === b.id) this.full.set(b.id, now + NOSE_MS);
      return;
    }
    if (msg.a !== Smell.Fan) return;
    const g = GRILLS.findIndex((p) => Math.hypot(p.x - b.x, p.y - b.y) <= GRILL_REACH);
    if (g >= 0) this.fan(g as Grill, b.id, now);
  }

  private fan(g: Grill, id: number, now: number): void {
    if (now < this.shut[g] || now - (this.busy.get(id) ?? -Infinity) < 180) return;
    this.busy.set(id, now);
    this.fanned[g] = now;
    this.heat[g] = Math.min(1, this.heat[g] + FAN);
    this.tell(g, Smell.Fan, id);
  }

  /** Nobody fans against Mokou for nothing. */
  private rival(now: number): void {
    if (now - this.fanned[Grill.Mystia] > 4500 || now - this.fanned[Grill.Mokou] < 950 || this.heat[Grill.Mystia] < 0.35) return;
    const mokou = this.f.find("mokou");
    if (mokou && Math.hypot(mokou.x - GRILLS[0].x, mokou.y - GRILLS[0].y) < 6) this.fan(Grill.Mokou, mokou.id, now);
  }

  private smells(b: Body, now: number): boolean {
    return now >= (this.full.get(b.id) ?? 0) && now - (this.busy.get(b.id) ?? -Infinity) > BUSY_MS && b.id !== this.guest?.id;
  }

  private release(id: number): void {
    if (this.lifted.delete(id)) this.f.drop(id);
  }

  private pick(g: Grill, now: number, free: ReadonlyMap<number, Body>): number {
    const r = now < this.shut[g] ? 0 : handReach(this.heat[g]);
    if (r === 0) return 0;
    const at = GRILLS[g];
    const d = (b: Body) => Math.hypot(b.x - at.x, b.y - at.y);
    const had = this.has[g] ? this.f.at(this.has[g]) : null;
    if (had && d(had) < r + 1.5 && this.smells(had, now)) return had.id;
    let best = 0, near = r;
    for (const b of [...this.f.players(), ...free.values()]) {
      if (d(b) >= near || !this.smells(b, now)) continue;
      near = d(b);
      best = b.id;
    }
    return best;
  }

  tick(dt: number, now: number, clockSec: number): void {
    if (this.heat[0] === 0 && this.heat[1] === 0 && !this.guest && this.quiet) return;
    this.rival(now);
    for (const g of [Grill.Mokou, Grill.Mystia]) this.heat[g] = Math.max(0, this.heat[g] - COOLING * dt);
    const free = new Map<number, Body>();
    for (const r of this.f.free()) if (r.charId !== "yuyuko") free.set(r.id, r);
    for (const id of this.lifted) {
      const b = this.f.at(id);
      if (b) free.set(id, b);
      else this.release(id);
    }
    const people = new Set(this.f.players().map((p) => p.id));
    for (const g of [Grill.Mokou, Grill.Mystia]) this.has[g] = this.pick(g, now, free);
    for (const id of [...this.lifted]) if (!this.has.includes(id)) this.release(id);
    for (const id of new Set(this.has)) {
      if (!id || people.has(id)) continue;
      const b = this.f.at(id)!;
      if (!this.lifted.has(id)) {
        if (!this.f.lift(id)) {
          this.full.set(id, now + FULL_MS);
          continue;
        }
        this.lifted.add(id);
      }
      const p = this.pull(id, b.x, b.y, clockSec);
      this.f.carry(id, b.x + p.x * dt, b.y + p.y * dt);
    }
    for (const g of [Grill.Mokou, Grill.Mystia]) {
      const b = this.has[g] ? this.f.at(this.has[g]) : null;
      if (!b || Math.hypot(b.x - GRILLS[g].x, b.y - GRILLS[g].y) > BITE) continue;
      this.full.set(b.id, now + FULL_MS);
      this.has[0] = this.has[0] === b.id ? 0 : this.has[0];
      this.has[1] = this.has[1] === b.id ? 0 : this.has[1];
      this.release(b.id);
      this.tell(g, Smell.Bite, b.id);
      if (++this.helpings >= HELPINGS && !this.guest) this.invite(now);
    }
    this.dine(dt, now);
    if (this.full.size > 64) for (const [id, t] of this.full) if (now > t) this.full.delete(id);
    if (this.busy.size > 64) for (const [id, t] of this.busy) if (now - t > BUSY_MS) this.busy.delete(id);
    if (now - this.toldAt < TELL_MS) return;
    this.toldAt = now;
    this.quiet = this.heat[0] === 0 && this.heat[1] === 0;
    for (const g of [Grill.Mokou, Grill.Mystia]) this.tell(g, Smell.Hand, this.has[g], { tx: Math.round(this.heat[g] * 100) });
  }

  /** Which way both grills together would like `id` to go, in tiles a second. */
  private pull(id: number, x: number, y: number, clockSec: number): { x: number; y: number } {
    return pullOf([0, 1].map((g) => (this.has[g as Grill] === id ? this.heat[g as Grill] : 0)), x, y, clockSec);
  }

  private invite(now: number): void {
    this.helpings = 0;
    const y = this.f.free().find((r) => r.charId === "yuyuko");
    if (y && this.f.lift(y.id)) {
      this.guest = { id: y.id, ...HUNGRY_FROM, next: Grill.Mystia, waits: now + 700 };
      this.f.carry(y.id, HUNGRY_FROM.x, HUNGRY_FROM.y);
    } else this.guest = { id: 0, ...HUNGRY_FROM, next: Grill.Mystia, waits: now + 700 };
    this.tell(Grill.Mystia, Smell.Coming, this.guest.id);
  }

  private dine(dt: number, now: number): void {
    const u = this.guest;
    if (!u) return;
    if (u.id && !this.f.at(u.id)) {
      this.guest = null;
      return;
    }
    if (now >= u.waits) {
      const at = GRILLS[u.next];
      const d = Math.hypot(at.x - u.x, at.y - u.y), s = Math.min(1, (DRIFTING * dt) / Math.max(d, 0.001));
      u.x += (at.x - u.x) * s;
      u.y += (at.y - u.y) * s;
      if (d < 1) {
        this.heat[u.next] = 0;
        this.shut[u.next] = now + SHUT_MS;
        this.tell(u.next, Smell.Gone, u.id);
        u.waits = now + 1900;
        if (u.next === Grill.Mokou) {
          if (u.id) this.f.drop(u.id);
          this.guest = null;
          return;
        }
        u.next = Grill.Mokou;
      }
    }
    if (u.id) this.f.carry(u.id, u.x, u.y);
  }

  left(id: number): void {
    this.busy.delete(id);
    this.full.delete(id);
  }
}

/** Both hands at once: `heats` are 0 for a grill that has not got hold. Two of them pull back and forth by the server clock. */
export function pullOf(heats: ReadonlyArray<number>, x: number, y: number, clockSec: number): { x: number; y: number } {
  const out = { x: 0, y: 0 };
  const [a = 0, b = 0] = heats;
  const [toA, toB] = GRILLS.map((p) => Math.hypot(p.x - x, p.y - y)) as [number, number];
  const lean = a > 0 && b > 0 ? SWING * Math.sin((clockSec / TURN_SEC) * Math.PI * 2) + (a - b) * EDGE + (toA - toB) * STRETCH : 0;
  GRILLS.forEach((p, g) => {
    const d = Math.hypot(p.x - x, p.y - y);
    const h = heats[g] ?? 0;
    if (h <= 0 || d < 0.05) return;
    const v = DRIFT * (0.35 + 0.65 * h) * Math.max(0, g === Grill.Mokou ? 1 + lean : 1 - lean);
    out.x += ((p.x - x) / d) * v;
    out.y += ((p.y - y) / d) * v;
  });
  return out;
}
