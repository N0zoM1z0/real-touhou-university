/**
 * Two claps in front of the altar, and somebody comes (`kami.ts`, 神降ろし). There are eight million of them, and which one
 * it is everybody can see, except whoever it has come into. It goes home by itself, or when a friend asks it to properly.
 */
import { hash, tenth } from "./field";
import type { Tenant } from "./household";
import type { Rite, RoomField } from "./oldhall";
import type { ToyAsk, ToyEvent } from "./toys";

/** In front of the altar. */
export const ALTAR = { x: 8.5, y: 7 } as const;
export const ALTAR_REACH = 1.5;
export const KAMI_SEC = 40;
export const FRIEND_REACH = 2.2;
/** At once. The others have to wait on the roof. */
export const MOST = 3;
/** The proper distance between two claps, in milliseconds. */
export const PROPER: readonly [number, number] = [330, 950];
/** Two bows, two claps, one bow, so far apart and no more than this out of time. */
export const RITE = ["bow", "bow", "clap", "clap", "bow"] as const;
export const BEAT_MS = 620;
export const OFF_MS = 210;
const TOUCH = 1.05;
const CATCH_MS = 700;
export const CAUGHT_SEC = 9;
const ZAP_REST_MS = 1300;
const TRIP_REACH = 2.4, TRIP_REST_MS = 2600;
/** She has guests at eight. */
const HER_REACH = 1.3, HER_MS = 2600;

export const enum God {
  /** Danced a goddess out of a cave once. */
  Uzume = 1,
  /** Everything that is made of metal. */
  Kanayama = 2,
  /** The sea, wherever one happens to be. */
  Sumiyoshi = 3,
  Thunder = 4,
  /** Only passing. */
  Suwako = 5,
  /** Comes when it is not done properly. */
  Shion = 6,
}
const PROPERLY = 5;

export const enum Kami {
  /** Asked: two claps (`to` 1: properly). */
  Clap = 1,
  /** Told: god `to` is in `id`, for another `at` seconds. */
  In = 2,
  /** Asked: would you mind, whoever is in `to`. */
  Home = 3,
  /** Told: `id` is themselves again. `to` 1: `tx` has asked, 2: Reimu has. */
  Out = 4,
  /** Told: `id` cannot help dancing either. */
  Caught = 5,
  /** Told: `id` has touched it, and goes off that way (`tx`, `ty`). */
  Zap = 6,
  /** Told: `id` has slipped on nothing. */
  Trip = 7,
}

interface Vessel {
  readonly id: number;
  readonly skin: number;
  readonly god: God;
  readonly until: number;
  herSince: number;
  toldAt: number;
}

export class Descent implements Rite {
  readonly up = new Map<number, Vessel>();
  private n = 0;
  private bag: God[] = [];
  private last: God = God.Shion;
  /** By who and whom: when they came near, or when it last happened. */
  private readonly near = new Map<string, number>();
  private readonly caught = new Map<number, number>();

  constructor(private readonly f: RoomField, private readonly quiet: () => boolean) {}

  get busy(): boolean {
    return this.up.size > 0;
  }

  private tell(s: { id: number; x: number; y: number }, skin: number, a: Kami, more: Partial<ToyEvent> = {}): void {
    this.f.tell({ k: "kami", id: s.id, skin, x: tenth(s.x), y: tenth(s.y), a, ...more });
  }

  private soul(id: number): Tenant | null {
    for (const s of this.f.souls()) if (s.id === id) return s;
    return null;
  }

  ask(s: Tenant, msg: ToyAsk, now: number): void {
    if (msg.a === Kami.Clap) {
      if (this.up.has(s.id) || this.up.size >= MOST || (!this.up.size && !this.quiet()) || Math.hypot(s.x - ALTAR.x, s.y - ALTAR.y) > ALTAR_REACH + 0.3) return;
      const god = msg.to === 1 ? this.next() : God.Shion;
      const v: Vessel = { id: s.id, skin: s.skinIdx, god, until: now + KAMI_SEC * 1000, herSince: 0, toldAt: now };
      this.up.set(s.id, v);
      this.tell(s, s.skinIdx, Kami.In, { to: god, at: KAMI_SEC });
    } else if (msg.a === Kami.Home) {
      const v = this.up.get((msg.to ?? 0) | 0), at = v && this.soul(v.id);
      if (!v || !at || Math.hypot(at.x - s.x, at.y - s.y) > FRIEND_REACH + 0.5) return;
      // By oneself it only works where they can hear it
      if (v.id === s.id && Math.hypot(s.x - ALTAR.x, s.y - ALTAR.y) > ALTAR_REACH + 0.5) return;
      this.out(v, 1, s.id);
    }
  }

  /** Everybody gets a turn, in no particular order, and nobody comes twice in a row. */
  private next(): God {
    if (this.bag.length === 0) {
      this.n++;
      this.bag = Array.from({ length: PROPERLY }, (_, i) => (i + 1) as God).sort((p, q) => hash(this.n, p) - hash(this.n, q));
      if (this.bag[0] === this.last) this.bag.reverse();
    }
    const here = new Set([...this.up.values()].map((v) => v.god));
    const i = Math.max(0, this.bag.findIndex((g) => !here.has(g)));
    return (this.last = this.bag.splice(i, 1)[0]!);
  }

  private out(v: Vessel, how: number, by = 0): void {
    this.up.delete(v.id);
    this.tell(this.soul(v.id) ?? { id: v.id, ...ALTAR }, v.skin, Kami.Out, { to: how, tx: by });
    if (this.up.size) return;
    this.near.clear();
    this.caught.clear();
  }

  tick(_dt: number, now: number): void {
    if (!this.up.size) return;
    const her = this.f.at("reimu");
    for (const v of [...this.up.values()]) {
      const at = this.soul(v.id);
      if (!at || now > v.until) {
        this.out(v, 0);
        continue;
      }
      if (now - v.toldAt > 3000) {
        v.toldAt = now;
        this.tell(at, v.skin, Kami.In, { to: v.god, at: Math.ceil((v.until - now) / 1000) });
      }
      if (her && Math.hypot(her.x - at.x, her.y - at.y) < HER_REACH) {
        v.herSince ||= now;
        if (now - v.herSince > HER_MS) {
          this.out(v, 2);
          continue;
        }
      } else v.herSince = 0;
      for (const s of this.f.souls()) if (s.id !== v.id && !this.up.has(s.id)) this.meets(v, at, s, now);
    }
  }

  private meets(v: Vessel, at: Tenant, s: Tenant, now: number): void {
    const dx = s.x - at.x, dy = s.y - at.y, d = Math.hypot(dx, dy), key = `${v.id}:${s.id}`, last = this.near.get(key);
    if (v.god === God.Uzume) {
      if (d > TOUCH + 0.5) return void this.near.delete(key);
      if (now < (this.caught.get(s.id) ?? 0)) return;
      if (last === undefined) this.near.set(key, now);
      else if (now - last > CATCH_MS) {
        this.caught.set(s.id, now + CAUGHT_SEC * 1000);
        this.near.delete(key);
        this.tell(s, s.skinIdx, Kami.Caught, { at: CAUGHT_SEC });
      }
    } else if (v.god === God.Thunder) {
      if (d > TOUCH || now - (last ?? -Infinity) < ZAP_REST_MS) return;
      this.near.set(key, now);
      const n = d > 0.05 ? d : 1;
      this.tell(s, s.skinIdx, Kami.Zap, { to: v.id, tx: tenth(d > 0.05 ? dx / n : 1), ty: tenth(dy / n) });
    } else if (v.god === God.Shion) {
      if (d > TRIP_REACH || now - (last ?? -Infinity) < TRIP_REST_MS) return;
      this.near.set(key, now);
      const a = hash(s.id, Math.floor(now / 100)) * Math.PI * 2;
      this.tell(s, s.skinIdx, Kami.Trip, { to: v.id, tx: tenth(Math.cos(a)), ty: tenth(Math.sin(a)) });
    }
  }

  greet(now: number): ToyEvent[] {
    return [...this.up.values()].flatMap((v) => {
      const at = this.soul(v.id);
      return at ? [{ k: "kami" as const, id: v.id, skin: v.skin, x: tenth(at.x), y: tenth(at.y), a: Kami.In, to: v.god, at: Math.ceil((v.until - now) / 1000) }] : [];
    });
  }

  left(id: number): void {
    const v = this.up.get(id);
    if (v) this.out(v, 0);
  }
}
