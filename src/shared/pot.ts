/**
 * Dark hot pot (`pot.ts`, 闇鍋), at the Night Sparrow. Mystia sings, and nobody can see a thing. Everybody puts something in.
 * Then everybody has to eat what they find, and only after that does the light come on, and everybody can see who it was.
 */
import { hash } from "./field";
import type { Tenant } from "./household";
import type { Rite, RoomField } from "./oldhall";
import type { ToyAsk, ToyEvent } from "./toys";

export const DINER = "mystia_izakaya";
export const POT = { x: 8.5, y: 4.4 } as const;
export const POT_REACH = 2.6;
export const PUT_MS = 13_000;
export const EAT_MS = 16_000;
/** Nobody is told before they have swallowed. */
const CHEW_MS = 2400;
export const FULL_MS = 30_000;
/** So many each, in and out. */
export const EACH = 2;

export const enum Food {
  Lamprey = 0,
  Boot = 1,
  Big = 2,
  Small = 3,
  Ice = 4,
  Pepper = 5,
  Puffer = 6,
  Toad = 7,
  Sake = 8,
  Natto = 9,
}
export const FOODS = 10;
/** Those who are always there have brought something as well. */
export const REGULARS = [-1, -2, -3] as const;

export const enum Pot {
  /** Asked for: let it begin. Told: the light goes. */
  Dark = 1,
  /** Asked for: in it goes. Told: plop, by `id`. Nobody says what. */
  Put = 2,
  /** Told to one: `to` is what you have in your hand. */
  Hand = 3,
  /** Now eat. */
  Eat = 4,
  /** Asked for: a bite. Told: `id` has something in their mouth. */
  Bite = 5,
  /** Light. `list`, three each: who put it in, what it was, who ate it (0: nobody). Below 0 are the regulars. */
  Light = 6,
}

interface Morsel {
  readonly by: number;
  readonly food: Food;
  eater: number;
}

export class DarkPot implements Rite {
  readonly inside: Morsel[] = [];
  private phase = 0;
  private at = 0;
  private readyAt = 0;
  private bitAt = 0;
  private seed = 1;
  /** What each of them would put in next, and how often they have. */
  private readonly hands = new Map<number, { food: Food; n: number }>();
  private readonly eaten = new Map<number, number>();

  constructor(private readonly f: RoomField, private readonly whisper: (id: number, ev: ToyEvent) => void) {}

  get busy(): boolean {
    return this.phase > 0;
  }

  private ev(a: Pot, id = 0, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "pot", id, skin: 0, x: POT.x, y: POT.y, a, ...more };
  }

  private near(s: Tenant): boolean {
    return Math.hypot(s.x - POT.x, s.y - POT.y) <= POT_REACH;
  }

  /** Whatever happens to be in one's bag. */
  private deal(id: number, now: number): void {
    const n = this.hands.get(id)?.n ?? 0, food = Math.floor(hash(id * 7 + n, Math.floor(now) + this.seed++) * FOODS) as Food;
    this.hands.set(id, { food, n });
    this.whisper(id, this.ev(Pot.Hand, id, { to: food }));
  }

  ask(s: Tenant, msg: ToyAsk, now: number): void {
    if (msg.a === Pot.Dark && !this.phase && now >= this.readyAt && this.near(s)) {
      this.phase = 1;
      this.at = now;
      this.inside.length = 0;
      this.hands.clear();
      this.eaten.clear();
      for (const [i, by] of REGULARS.entries()) this.inside.push({ by, food: Math.floor(hash(Math.floor(now), i) * FOODS) as Food, eater: 0 });
      this.f.tell(this.ev(Pot.Dark, s.id));
      for (const o of this.f.souls()) this.deal(o.id, now);
    } else if (msg.a === Pot.Put && this.phase === 1 && this.near(s)) {
      const h = this.hands.get(s.id);
      if (!h) return this.deal(s.id, now);
      if (h.n >= EACH) return;
      this.inside.push({ by: s.id, food: h.food, eater: 0 });
      h.n++;
      this.f.tell(this.ev(Pot.Put, s.id));
      if (h.n < EACH) this.deal(s.id, now);
    } else if (msg.a === Pot.Bite && this.phase === 2 && this.near(s)) {
      const n = this.eaten.get(s.id) ?? 0, left = this.inside.filter((m) => !m.eater);
      if (n >= EACH || left.length === 0) return;
      this.eaten.set(s.id, n + 1);
      this.bitAt = now;
      left[Math.floor(hash(s.id + n * 5, Math.floor(now)) * left.length)]!.eater = s.id;
      this.f.tell(this.ev(Pot.Bite, s.id));
    }
  }

  tick(_dt: number, now: number): void {
    if (!this.phase) return;
    const all = [...this.f.souls()].filter((s) => this.near(s)), t = now - this.at;
    if (this.phase === 1 && (t > PUT_MS || (t > 3000 && all.length > 0 && all.every((s) => (this.hands.get(s.id)?.n ?? 0) >= EACH)))) {
      this.phase = 2;
      this.at = now;
      return this.f.tell(this.ev(Pot.Eat));
    }
    if (this.phase === 2 && (t > EAT_MS || (t > 2500 && now - this.bitAt > CHEW_MS && (this.inside.every((m) => m.eater) || (all.length > 0 && all.every((s) => (this.eaten.get(s.id) ?? 0) >= EACH)))))) {
      this.phase = 0;
      this.readyAt = now + 9000;
      this.f.tell(this.ev(Pot.Light, 0, { list: this.inside.flatMap((m) => [m.by, m.food, m.eater]) }));
    }
  }

  greet(): ToyEvent[] {
    return this.phase ? [this.ev(Pot.Dark), ...(this.phase === 2 ? [this.ev(Pot.Eat)] : [])] : [];
  }

  left(id: number): void {
    this.hands.delete(id);
  }
}
