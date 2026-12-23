/**
 * Practical magic (`bodies.ts`). Marisa has drawn a circle in front of the lab. Whoever is standing in it when the words are
 * finished finds themselves in the body of whoever stood next to them, and in their shoes.
 */
import type { Body, CampusField } from "./field";
import { tenth } from "./field";
import type { ToyAsk, ToyEvent } from "./toys";

export const CIRCLE = { x: -32, y: 15 } as const;
export const CIRCLE_R = 2.4;
export const CHANT_MS = 4600;
/** And a little longer, if somebody is still on the way. */
const DRAWL_MS = 5000;
export const SWAP_SEC = 75;
const REST_MS = 5000;
/** Residents who will wander in to see what the noise is. */
const CURIOUS = 3;
const EARSHOT = 42;

export const enum Swap {
  /** Asked for: say the words. Told: somebody is saying them. */
  Chant = 1,
  /** `id` is in the body of `to`, which looks like `skin`, for `tx` seconds; and in their shoes, at x, y, if `ty`. */
  Bang = 2,
  /** `id` is themselves again; asked for: let me out. */
  Own = 3,
  /** One person is not enough. */
  Fizzle = 4,
}

export const inCircle = (p: { x: number; y: number }): boolean => Math.hypot(p.x - CIRCLE.x, p.y - CIRCLE.y) <= CIRCLE_R;

export class Bodies {
  private until = 0;
  private caster = 0;
  private restUntil = 0;
  private readonly guests: number[] = [];
  /** Who is in whose body. */
  readonly worn = new Map<number, { body: number; skin: number; until: number }>();

  constructor(private readonly f: CampusField, private readonly rnd: () => number = Math.random) {}

  private ev(a: Swap, id: number, skin: number, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "swap", id, skin, ...CIRCLE, a, ...more };
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    if (msg.a === Swap.Own) return this.own(w.id);
    if (this.until || now < this.restUntil || !inCircle(w)) return;
    this.until = now + CHANT_MS;
    this.caster = w.id;
    this.f.tell(this.ev(Swap.Chant, w.id, w.skinIdx));
    const near = this.f.free().filter((r) => Math.hypot(r.x - CIRCLE.x, r.y - CIRCLE.y) < EARSHOT).sort((a, b) => Math.hypot(a.x - CIRCLE.x, a.y - CIRCLE.y) - Math.hypot(b.x - CIRCLE.x, b.y - CIRCLE.y));
    near.slice(0, CURIOUS).forEach((r, i) => {
      this.guests.push(r.id);
      this.f.send(r.id, CIRCLE.x + [-1, 1, 0][i]!, CIRCLE.y + [0, 1, -1][i]!, 7);
    });
  }

  tick(now: number): void {
    for (const [id, w] of this.worn) if (now >= w.until) this.own(id);
    if (!this.until || now < this.until) return;
    const here = this.guests.filter((id) => inCircle(this.f.at(id) ?? { x: 0, y: 0 })).length;
    if (here < Math.min(2, this.guests.length) && now < this.until + DRAWL_MS) return;
    this.until = 0;
    this.restUntil = now + REST_MS;
    const seen = new Set<number>();
    const all: Body[] = [];
    for (const b of [...this.f.players(), ...this.guests.map((id) => this.f.at(id))]) {
      if (!b || seen.has(b.id) || !inCircle(b)) continue;
      seen.add(b.id);
      all.push({ id: b.id, skinIdx: b.skinIdx, x: b.x, y: b.y });
    }
    for (const id of this.guests.splice(0)) this.f.dismiss(id);
    // Marisa leans over to check the spelling
    const alone = all.length === 1 ? this.f.find("marisa") : null;
    if (alone && alone.id !== all[0]!.id) all.push({ id: alone.id, skinIdx: alone.skinIdx, x: alone.x, y: alone.y });
    if (all.length < 2) return this.f.tell(this.ev(Swap.Fizzle, this.caster, 0));
    for (let i = all.length - 1; i > 0; i--) {
      const j = Math.floor(this.rnd() * (i + 1));
      [all[i], all[j]] = [all[j]!, all[i]!];
    }
    // Once round: nobody keeps their own, unless it is coming back to them
    const were = all.map((b) => ({ body: this.worn.get(b.id)?.body ?? b.id, skin: this.worn.get(b.id)?.skin ?? b.skinIdx, x: b.x, y: b.y }));
    all.forEach((b, i) => {
      const next = were[(i + 1) % all.length]!;
      if (!alone) this.f.place(b.id, next.x, next.y);
      if (next.body === b.id) return this.own(b.id, true);
      this.worn.set(b.id, { body: next.body, skin: next.skin, until: now + SWAP_SEC * 1000 });
      this.f.tell(this.ev(Swap.Bang, b.id, next.skin, { to: next.body, tx: SWAP_SEC, ty: alone ? 0 : 1, x: tenth(next.x), y: tenth(next.y) }));
    });
  }

  private own(id: number, sure = false): void {
    if (!this.worn.delete(id) && !sure) return;
    const at = this.f.at(id);
    this.f.tell(this.ev(Swap.Own, id, 0, at ? { x: tenth(at.x), y: tenth(at.y) } : {}));
  }

  greet(now: number): ToyEvent[] {
    return [...this.worn].map(([id, w]) => this.ev(Swap.Bang, id, w.skin, { to: w.body, tx: Math.ceil((w.until - now) / 1000), ty: 0 }));
  }

  left(id: number): void {
    this.worn.delete(id);
  }
}
