/**
 * The borrowing race, karimono kyoso (`borrow.ts`). Draw a slip from the box by the drum tower, find what it says, and bring
 * it back by the sleeve, by barrow or by bus. The slips were written by Tewi, so what they say is people.
 */
import type { Body, CampusField } from "./field";
import { tenth } from "./field";
import type { ToyAsk, ToyEvent } from "./toys";

export const BOX = { x: 4, y: -18 } as const;
export const BOX_REACH = 3.4;
export const SHOW_REACH = 3.6;
export const SLEEVE_REACH = 2.6;
export const RACE_SEC = 100;
/** Nobody is sent further than this. */
const SEARCH = 48;

export interface Slip {
  text: string;
  /** Character ids that will do. */
  who: readonly string[];
}

export const SLIPS: readonly Slip[] = [
  { text: "Somebody who has died", who: ["yuyuko", "youmu", "mokou"] },
  { text: "Somebody who never will", who: ["mokou", "kaguya", "eirin"] },
  { text: "Wings, with their owner", who: ["remilia", "flandre", "cirno", "aya", "mystia"] },
  { text: "Ears on top of the head", who: ["ran", "chen", "reisen", "mystia"] },
  { text: "A hat worth more than its owner", who: ["marisa", "suwako", "koishi", "keine", "yukari", "remilia", "ran"] },
  { text: "Somebody who has a knife on them", who: ["sakuya", "youmu"] },
  { text: "A vampire (check the sun first)", who: ["remilia", "flandre"] },
  { text: "Somebody who works too hard", who: ["ran", "sakuya", "reisen", "youmu", "keine", "eirin"] },
  { text: "Somebody who does not work", who: ["kaguya", "yuyuko", "remilia", "mokou", "yukari", "koishi"] },
  { text: "A god, or near enough", who: ["suwako", "sanae"] },
  { text: "Somebody who talks to dolls", who: ["alice"] },
  { text: "Somebody who will remember this", who: ["akyuu"] },
  { text: "Something with a tail", who: ["ran", "chen", "reisen"] },
  { text: "The nearest child (over 400)", who: ["remilia", "flandre", "suwako", "cirno"] },
  { text: "Somebody hungry", who: ["yuyuko", "reimu", "chen", "flandre"] },
];

export const enum Borrow {
  /** Asked for: a slip, please. Told: `id` drew number `to`, good until `at`. Somebody of the sort was last seen at `tx`, `ty`. */
  Slip = 1,
  /** `id` has `to` by the sleeve (0: has let go). */
  Sleeve = 2,
  /** Asked for: will this do? Told: `id` came in as number `tx` with `to`. */
  Good = 3,
  /** It would not do. `to` is who they brought, or 0. */
  Bad = 4,
  /** Time is up. `tx` made it. */
  Over = 5,
}

interface Runner {
  slip: number;
  helper: number;
  done: boolean;
  triedAt: number;
}

export class BorrowingRace {
  private until = 0;
  private untilClock = 0;
  private home = 0;
  private leadAt = 0;
  private readonly runners = new Map<number, Runner>();

  constructor(private readonly f: CampusField, private readonly rnd: () => number = Math.random) {}

  private ev(a: Borrow, w: Body, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "borrow", id: w.id, skin: w.skinIdx, x: tenth(w.x), y: tenth(w.y), a, ...more };
  }

  slipOf(id: number): number {
    return this.runners.get(id)?.slip ?? -1;
  }

  ask(w: Body, msg: ToyAsk, clockSec: number, now: number): void {
    const r = this.runners.get(w.id);
    const near = Math.hypot(w.x - BOX.x, w.y - BOX.y) <= BOX_REACH;
    if (msg.a === Borrow.Slip) {
      if (near && !r) this.draw(w, clockSec, now);
      return;
    }
    if (!r || r.done) return;
    if (msg.a === Borrow.Sleeve) return this.sleeve(w, r, typeof msg.to === "number" ? msg.to | 0 : 0);
    if (msg.a !== Borrow.Good || !near || now - r.triedAt < 900) return;
    r.triedAt = now;
    this.show(w, r, now);
  }

  private draw(w: Body, clockSec: number, now: number): void {
    if (!this.until) {
      this.until = now + RACE_SEC * 1000;
      this.untilClock = clockSec + RACE_SEC;
      this.home = 0;
    }
    // Only what can be had today, and not what somebody else is after
    const far = (n: { x: number; y: number }) => Math.hypot(n.x - BOX.x, n.y - BOX.y);
    const free = this.f.free().filter((n) => far(n) > 7 && far(n) < SEARCH).sort((a, b) => far(a) - far(b));
    const about = new Set(free.map((n) => n.charId));
    const taken = new Set([...this.runners.values()].map((o) => o.slip));
    const can = SLIPS.map((_, i) => i).filter((i) => SLIPS[i]!.who.some((c) => about.has(c)));
    const fresh = can.filter((i) => !taken.has(i));
    const pool = fresh.length > 0 ? fresh : can.length > 0 ? can : SLIPS.map((_, i) => i);
    const slip = pool[Math.floor(this.rnd() * pool.length)]!;
    this.runners.set(w.id, { slip, helper: 0, done: false, triedAt: 0 });
    const seen = free.find((n) => SLIPS[slip]!.who.includes(n.charId));
    this.f.tell(this.ev(Borrow.Slip, w, { to: slip, at: tenth(this.untilClock), ...(seen && { tx: Math.round(seen.x), ty: Math.round(seen.y) }) }));
  }

  private sleeve(w: Body, r: Runner, to: number): void {
    if (r.helper) this.f.dismiss(r.helper);
    r.helper = 0;
    const n = to ? this.f.free().find((o) => o.id === to) : undefined;
    if (n && Math.hypot(n.x - w.x, n.y - w.y) <= SLEEVE_REACH) {
      r.helper = n.id;
      this.f.send(n.id, Math.round(w.x), Math.round(w.y), 4.6);
    }
    this.f.tell(this.ev(Borrow.Sleeve, w, { to: r.helper }));
  }

  /** Whoever is standing about, by whatever means they came. */
  private show(w: Body, r: Runner, now: number): void {
    const want = SLIPS[r.slip]!.who;
    const about = this.f.near(w.x, w.y, SHOW_REACH).filter((b) => b.id !== w.id);
    const good = about.find((b) => want.includes(this.f.charOf(b.id)));
    if (!good) return this.f.tell(this.ev(Borrow.Bad, w, { to: r.helper || (about[0]?.id ?? 0) }));
    r.done = true;
    if (r.helper) this.f.dismiss(r.helper);
    r.helper = 0;
    this.home++;
    this.f.tell(this.ev(Borrow.Good, w, { to: good.id, tx: this.home, ty: Math.round((this.until - now) / 1000) }));
    if ([...this.runners.values()].every((o) => o.done)) this.over();
  }

  private over(): void {
    for (const o of this.runners.values()) if (o.helper) this.f.dismiss(o.helper);
    this.runners.clear();
    this.until = 0;
    this.f.tell({ k: "borrow", id: 0, skin: 0, ...BOX, a: Borrow.Over, tx: this.home });
  }

  tick(now: number): void {
    if (!this.until) return;
    if (now >= this.until || this.runners.size === 0) return this.over();
    if (now - this.leadAt < 350) return;
    this.leadAt = now;
    for (const [id, r] of this.runners) {
      const w = r.helper ? this.f.at(id) : null;
      const n = r.helper ? this.f.at(r.helper) : null;
      if (!r.helper) continue;
      if (!w || !n) {
        this.f.dismiss(r.helper);
        r.helper = 0;
      } else if (Math.hypot(w.x - n.x, w.y - n.y) > 1.6) this.f.send(n.id, Math.round(w.x), Math.round(w.y), 4.6);
    }
  }

  left(id: number): void {
    const r = this.runners.get(id);
    if (r?.helper) this.f.dismiss(r.helper);
    this.runners.delete(id);
  }
}
