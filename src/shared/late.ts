/**
 * Late for ninth period (`late.ts`). The lecture is about to begin, one's seat is over there, and walking does not work the
 * way it did. It is a different way each time, and it is the same for everybody. Whoever finds out how, sits down. The
 * lecture is the same as ever: everybody falls asleep, and is awake.
 */
import { hash, tenth } from "./field";
import type { Tenant } from "./household";
import type { Rite, RoomField } from "./oldhall";
import type { ToyAsk, ToyEvent } from "./toys";

export const LECTURE = "phantasm_hall";
/** The altar, where the lecturer would be. */
export const ALTAR = { x: 8.5, y: 7 } as const;
export const ALTAR_REACH = 2;
export const LATE_SEC = 55;
export const DESK_REACH = 0.85;
/** The desk is this fast, once it has made up its mind, and thinks about it for this long. */
const CREEP = 1.5;
const STILL_MS = 900;
const SHY = 3.4;
const HOP_MS = 700;

export const enum Way {
  /** The other way. */
  Back = 0,
  /** Off to the left of it. */
  Aside = 1,
  /** Only the first step counts. */
  Tap = 2,
  /** Not at all: the desk has to come. */
  Still = 3,
}
export const WAYS = 4;

export const enum Late {
  /** Asked for: let it begin. Told: this way (`to`), and the desk is at x, y. `at`: seconds left. */
  Begin = 1,
  /** The desk is there now. */
  Desk = 2,
  /** Asked for: made it! Told: `id` has sat down, as number `to`. */
  Sit = 3,
  /** The bell. `list`: who sat, in order. */
  Bell = 4,
}

/** Desks are not found in the aisles, and never beside the door. */
const DESKS = [{ x: 2, y: 2 }, { x: 15, y: 2 }, { x: 2, y: 9 }, { x: 15, y: 9 }, { x: 13, y: 3 }, { x: 4, y: 3 }] as const;

/** Where that takes one, in tiles a second. `x, y` is where the keys point, and `held` how long they have, in ms. */
export function steps(way: number, x: number, y: number, held: number): { x: number; y: number } {
  const d = Math.hypot(x, y);
  if (d < 0.2) return { x: 0, y: 0 };
  const u = x / d, v = y / d;
  if (way === Way.Back) return { x: -u * 3.4, y: -v * 3.4 };
  if (way === Way.Aside) return { x: -v * 3.4, y: u * 3.4 };
  if (way === Way.Tap) return held < 170 ? { x: u * 6.5, y: v * 6.5 } : { x: 0, y: 0 };
  return { x: u * 2.6, y: v * 2.6 };
}

export class Lecture implements Rite {
  way = -1;
  readonly desk = { x: 2, y: 2 };
  readonly seated: number[] = [];
  private dueAt = 0;
  private readyAt = 0;
  private toldAt = 0;
  private hopAt = 0;
  private n = 0;
  private readonly seen = new Map<number, { x: number; y: number; at: number }>();

  constructor(private readonly f: RoomField) {}

  get busy(): boolean {
    return this.way >= 0;
  }

  private ev(a: Late, id = 0, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "late", id, skin: 0, x: tenth(this.desk.x), y: tenth(this.desk.y), a, ...more };
  }

  /** Somewhere else, and as far from everybody as it can be. */
  private flee(): void {
    const all = [...this.f.souls()].filter((s) => !this.seated.includes(s.id));
    const far = (p: { x: number; y: number }) => Math.min(20, ...all.map((s) => Math.hypot(s.x - p.x, s.y - p.y)));
    Object.assign(this.desk, [...DESKS].sort((p, q) => far(q) - far(p))[0]!);
  }

  ask(s: Tenant, msg: ToyAsk, now: number): void {
    if (msg.a === Late.Begin && !this.busy && now >= this.readyAt && Math.hypot(s.x - ALTAR.x, s.y - ALTAR.y) <= ALTAR_REACH) {
      // Every one of them comes round, and nobody knows in what order
      this.way = Math.floor(hash(Math.floor(this.n / WAYS), 7) * WAYS);
      this.way = (this.way + (this.n % WAYS)) % WAYS;
      this.n++;
      this.dueAt = now + LATE_SEC * 1000;
      this.seated.length = 0;
      this.seen.clear();
      this.flee();
      this.f.tell(this.ev(Late.Begin, s.id, { to: this.way, at: LATE_SEC }));
    } else if (msg.a === Late.Sit && this.busy && !this.seated.includes(s.id) && Math.hypot(s.x - this.desk.x, s.y - this.desk.y) <= DESK_REACH + 0.4) {
      this.seated.push(s.id);
      this.f.tell(this.ev(Late.Sit, s.id, { to: this.seated.length }));
    }
  }

  tick(dt: number, now: number): void {
    if (!this.busy) return;
    const all = [...this.f.souls()], up = all.filter((s) => !this.seated.includes(s.id));
    if (now >= this.dueAt || up.length === 0) {
      this.way = -1;
      this.readyAt = now + 7000;
      return this.f.tell(this.ev(Late.Bell, 0, { list: [...this.seated] }));
    }
    if (this.way === Way.Still) this.come(up, Math.min(0.1, dt), now);
  }

  /** It is a shy desk. */
  private come(up: Tenant[], dt: number, now: number): void {
    let calm: Tenant | null = null, best = Infinity, fright = false;
    for (const s of up) {
      const was = this.seen.get(s.id), d = Math.hypot(s.x - this.desk.x, s.y - this.desk.y);
      if (!was || Math.hypot(was.x - s.x, was.y - s.y) > 0.06) {
        this.seen.set(s.id, { x: s.x, y: s.y, at: now });
        fright ||= was !== undefined && d < SHY;
      } else if (now - was.at > STILL_MS && d < best) [calm, best] = [s, d];
    }
    if (fright && now > this.hopAt) {
      this.hopAt = now + HOP_MS;
      this.flee();
      return this.f.tell(this.ev(Late.Desk, 0, { to: 1 }));
    }
    if (!calm || best < 0.5) return;
    this.desk.x += ((calm.x - this.desk.x) / best) * CREEP * dt;
    this.desk.y += ((calm.y - this.desk.y) / best) * CREEP * dt;
    if (now - this.toldAt < 200) return;
    this.toldAt = now;
    this.f.tell(this.ev(Late.Desk));
  }

  greet(now: number): ToyEvent[] {
    return this.busy ? [this.ev(Late.Begin, 0, { to: this.way, at: Math.max(1, Math.ceil((this.dueAt - now) / 1000)) })] : [];
  }

  left(id: number): void {
    this.seen.delete(id);
  }
}
