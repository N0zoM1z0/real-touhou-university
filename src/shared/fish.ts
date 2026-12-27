/**
 * The one that got away (`fish.ts`, 金魚すくい). A tub in front of the stall. One can stand beside it with a hoop of paper and
 * scoop, and the paper lasts for three dips. One can also be in it, small and red. Whoever is scooped goes into a bag, and
 * the bag goes wherever the one who holds it goes: until it bursts, or until they come to some water.
 */
import { type Body, type CampusField, hash, tenth } from "./field";
import { compass } from "./project";
import type { ToyAsk, ToyEvent } from "./toys";

export const TUB = { x: 2, y: -14 } as const;
/** Half of it, in tiles. */
export const TUB_W = 1.4, TUB_H = 0.95;
export const TUB_REACH = 2.7;
export const PAPER = 3;
export const WRIGGLES = 12;
const SHOAL = 4;
const MOST = 6;
/** Tub widths a second. */
const SWIM = 0.75, DART = 2.6, HOOP = 0.85;
const DART_MS = 330, DART_REST = 1300;
const DIP_MS = 620;
const GRIP = 0.24;
const TOLD_MS = 160;
/** How long somebody new is left in peace, how long a paw hangs over one before it comes down, and how long it is licked after. */
const PEACE_MS = 2600, AIM_MS = 420, LICK_MS = 1500;
export const BAG_MS = 100_000;
/** Chen gives up after this long. */
export const HUNT_MS = 45_000;
const IDLE_MS = 60_000;
/** Whose paw it is, when nobody has a hoop. */
export const PAW = -2;

export const enum Fish {
  /** Asked for: into the tub. Told: `id` is a goldfish. */
  In = 1,
  /** Asked for: a hoop. Told: `id` has one. */
  Hoop = 2,
  /** Asked for: that way (`to`, as in `compass`). */
  Steer = 3,
  /** Asked for: X, whichever of the two one is. Told: `id` dips. `to`: how much paper is left. */
  Dip = 4,
  /** Everything in the tub: `list`, four numbers each: id (0: only a goldfish), 1 for a hoop, x and y in hundredths, 100 added. */
  Tub = 5,
  /** `id` has scooped `to` (0: only a goldfish), which is now in a bag. */
  Bag = 6,
  /** Asked for: out of here; or, with a bag and near water, in it goes. Told: `id` is out. `to`: how (`Out`). */
  Out = 7,
}
export const enum Out {
  Left = 0,
  Burst = 1,
  Freed = 2,
  /** Onto the ground, by a paw. */
  Batted = 3,
  /** And that was the last of the paper. */
  Torn = 4,
  /** Nobody caught it. */
  Won = 5,
}

interface Swimmer {
  /** 0: only a goldfish. */
  readonly id: number;
  readonly hoop: boolean;
  x: number;
  y: number;
  to: number;
  dartUntil: number;
  readyAt: number;
  paper: number;
  readonly since: number;
}

export class Stall {
  readonly all: Swimmer[] = [];
  /** Whoever holds it, and who is in it. */
  readonly bags = new Map<number, { fish: number; since: number; wriggles: number }>();
  private toldAt = 0;
  private busyAt = 0;
  private seed = 1;
  /** When the paw comes down. */
  private aim = 0;

  constructor(private readonly f: CampusField) {}

  private ev(a: Fish, id: number, more: Partial<ToyEvent> = {}): ToyEvent {
    const b = this.f.at(id);
    return { k: "fish", id, skin: b?.skinIdx ?? 0, x: tenth(b?.x ?? TUB.x), y: tenth(b?.y ?? TUB.y), a, ...more };
  }

  private bagOf(id: number): number | null {
    for (const [holder, b] of this.bags) if (b.fish === id) return holder;
    return null;
  }

  private join(id: number, hoop: boolean, now: number): void {
    const a = hash(this.seed++, 3) * Math.PI * 2;
    this.all.push({ id, hoop, x: hoop ? 0 : Math.cos(a) * 0.6, y: hoop ? -0.7 : Math.sin(a) * 0.6, to: 0, dartUntil: 0, readyAt: now + 600, paper: PAPER, since: now });
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    const me = this.all.find((s) => s.id === w.id), near = Math.hypot(w.x - TUB.x, w.y - TUB.y) <= TUB_REACH;
    if ((msg.a === Fish.In || msg.a === Fish.Hoop) && !me && near && !this.bags.has(w.id) && this.bagOf(w.id) === null && !this.f.rides(w.id)) {
      if (this.all.filter((s) => s.id > 0).length >= MOST) return;
      while (this.all.filter((s) => s.id === 0).length < SHOAL) this.join(0, false, now);
      this.join(w.id, msg.a === Fish.Hoop, now);
      this.busyAt = now;
      return this.f.tell(this.ev(msg.a, w.id));
    }
    if (msg.a === Fish.Steer && me) me.to = Math.max(0, Math.min(8, (msg.to ?? 0) | 0));
    else if (msg.a === Fish.Dip) this.press(w, me, now);
    else if (msg.a === Fish.Out) {
      if (me) this.leave(me, Out.Left);
      else if (this.bags.has(w.id)) this.empty(w.id, this.wet(w) ? Out.Freed : Out.Burst);
      else this.empty(this.bagOf(w.id) ?? 0, Out.Burst);
    }
  }

  private wet(w: Body): boolean {
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) if (this.f.wet(Math.round(w.x) + dx, Math.round(w.y) + dy)) return true;
    return false;
  }

  private press(w: Body, me: Swimmer | undefined, now: number): void {
    this.busyAt = now;
    if (me && now >= me.readyAt) {
      if (me.hoop) this.dip(me, now);
      else {
        me.dartUntil = now + DART_MS;
        me.readyAt = now + DART_REST;
      }
      return;
    }
    // From inside a bag
    const holder = me ? null : this.bagOf(w.id), bag = holder === null ? undefined : this.bags.get(holder);
    if (holder !== null && bag && ++bag.wriggles >= WRIGGLES) this.empty(holder, Out.Burst);
  }

  private dip(h: Swimmer, now: number): void {
    h.readyAt = now + DIP_MS;
    h.paper--;
    const got = this.all.filter((s) => !s.hoop && Math.hypot((s.x - h.x), (s.y - h.y) * 0.6) < GRIP && now >= s.dartUntil).sort((p, q) => Math.sign(q.id) - Math.sign(p.id) || Math.hypot(p.x - h.x, p.y - h.y) - Math.hypot(q.x - h.x, q.y - h.y))[0];
    this.f.tell(this.ev(Fish.Dip, h.id, { to: Math.max(0, h.paper) }));
    if (got && h.id === PAW) return this.leave(got, Out.Batted);
    if (got) {
      this.all.splice(this.all.indexOf(got), 1);
      this.all.splice(this.all.indexOf(h), 1);
      this.bags.set(h.id, { fish: got.id, since: now, wriggles: 0 });
      return this.f.tell(this.ev(Fish.Bag, h.id, { to: got.id }));
    }
    if (h.paper <= 0 && h.id !== PAW) this.leave(h, Out.Torn);
  }

  private leave(s: Swimmer, how: Out): void {
    const i = this.all.indexOf(s);
    if (i >= 0) this.all.splice(i, 1);
    if (s.id > 0) this.f.tell(this.ev(Fish.Out, s.id, { to: how }));
  }

  private empty(holder: number, how: Out): void {
    const bag = this.bags.get(holder);
    if (!bag) return;
    this.bags.delete(holder);
    this.f.tell(this.ev(Fish.Out, holder, { to: how, tx: bag.fish }));
  }

  tick(dt: number, now: number): void {
    for (const [holder, b] of this.bags) if (now - b.since > BAG_MS || !this.f.at(holder)) this.empty(holder, Out.Burst);
    if (this.all.length === 0) return;
    const real = this.all.filter((s) => s.id > 0), hoops = this.all.filter((s) => s.hoop), prey = real.filter((s) => !s.hoop);
    if (real.length === 0 || now - this.busyAt > IDLE_MS) {
      for (const s of real) this.leave(s, Out.Left);
      this.all.length = 0;
      return this.f.tell(this.ev(Fish.Tub, 0, { list: [] }));
    }
    // Somebody who has been watching the tub for some time, from under the stall
    const paw = hoops.find((h) => h.id === PAW);
    if (prey.some((s) => now - s.since > PEACE_MS) && hoops.length === 0) this.join(PAW, true, now);
    else if (paw && (prey.length === 0 || hoops.length > 1)) this.all.splice(this.all.indexOf(paw), 1);
    else if (paw) this.hunt(paw, prey, now);
    for (const s of prey) if (paw && now - Math.max(s.since, paw.since) > HUNT_MS) this.leave(s, Out.Won);
    for (const s of this.all) this.swim(s, Math.min(0.1, dt), now);
    if (now - this.toldAt < TOLD_MS) return;
    this.toldAt = now;
    this.f.tell(this.ev(Fish.Tub, 0, { list: this.all.flatMap((s) => [s.id, s.hoop ? 1 : 0, Math.round(s.x * 100) + 100, Math.round(s.y * 100) + 100]) }));
  }

  private hunt(paw: Swimmer, prey: Swimmer[], now: number): void {
    const it = prey.sort((p, q) => Math.hypot(p.x - paw.x, p.y - paw.y) - Math.hypot(q.x - paw.x, q.y - paw.y))[0]!, d = Math.hypot(it.x - paw.x, it.y - paw.y);
    const a = Math.atan2(it.x - paw.x, it.y - paw.y);
    paw.to = d < 0.08 ? 0 : ((Math.round((a / (Math.PI * 2)) * 8) + 8) % 8) + 1;
    paw.paper = PAPER;
    // It hangs there for a moment. That is when one ought to be somewhere else
    if (this.aim) {
      paw.to = 0;
      if (now < this.aim) return;
      this.aim = 0;
      this.dip(paw, now);
      paw.readyAt = now + LICK_MS + hash(this.seed++, 5) * 900;
    } else if (d < GRIP && now >= paw.readyAt) this.aim = now + AIM_MS;
  }

  private swim(s: Swimmer, dt: number, now: number): void {
    if (s.id === 0 && now >= s.readyAt) {
      s.to = hash(this.seed++, 11) < 0.3 ? 0 : 1 + Math.floor(hash(this.seed, 12) * 8);
      s.readyAt = now + 500 + hash(this.seed, 13) * 1100;
    }
    const u = compass(s.to), v = s.hoop ? (s.id === PAW ? HOOP * 0.72 : HOOP) : now < s.dartUntil ? DART : s.id === 0 ? SWIM * 0.6 : SWIM;
    s.x += u.x * v * dt;
    s.y += u.y * v * 1.5 * dt;
    const r = Math.hypot(s.x, s.y);
    if (r <= 0.92) return;
    s.x *= 0.92 / r;
    s.y *= 0.92 / r;
    if (s.id === 0) s.readyAt = now;
  }

  greet(): ToyEvent[] {
    return [...this.all.filter((s) => s.id > 0).map((s) => this.ev(s.hoop ? Fish.Hoop : Fish.In, s.id)), ...[...this.bags].map(([id, b]) => this.ev(Fish.Bag, id, { to: b.fish }))];
  }

  left(id: number): void {
    const s = this.all.find((o) => o.id === id);
    if (s) this.leave(s, Out.Left);
    this.empty(this.bags.has(id) ? id : (this.bagOf(id) ?? 0), Out.Burst);
  }

  emptied(): void {
    this.all.length = 0;
    this.bags.clear();
  }
}
