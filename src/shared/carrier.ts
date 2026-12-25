/**
 * Several people in one thing (`carrier.ts`): what the coat, the toad and the snowball have in common. Everybody inside
 * says which way they would like to go, the server moves the thing, and each browser keeps its own player in it.
 */
import type { Body, CampusField } from "./field";
import { tenth } from "./field";
import { compass, ENGINE_ID } from "./project";
import { Flight, type ToyAsk, type ToyEvent, type ToyKind } from "./toys";

/** Whom everybody inside says they are holding on to. */
export const COAT_ID = ENGINE_ID - 1;
export const TOAD_ID = ENGINE_ID - 2;
export const BALL_ID = ENGINE_ID - 3;
export const ANTS_ID = ENGINE_ID - 4;
export const NEEDLE_ID = ENGINE_ID - 5;
export const DUO_ID = ENGINE_ID - 6;
export const HOUSE_ID = ENGINE_ID - 7;
export const SLED_ID = ENGINE_ID - 8;
export const SHIP_ID = ENGINE_ID - 9;
export const KOTATSU_ID = ENGINE_ID - 12;
export const LURE_ID = ENGINE_ID - 13;
export const HUNCH_ID = ENGINE_ID - 14;
export const SCROLL_ID = ENGINE_ID - 15;
export const isCarrier = (id: number): boolean => (id <= ENGINE_ID && id >= SHIP_ID) || (id <= KOTATSU_ID && id >= SCROLL_ID);

export const enum Crowd {
  /** Asked for: let me in. Told, and told again now and then: `id` is number `to` inside. */
  In = 1,
  /** Asked for: that way (`to` as in `compass`). */
  Want = 2,
  /** It is at x, y, doing `tx`, `ty`. `to` is its own affair; `at` seconds to go, or 0 while it waits for people. */
  Pose = 3,
  /** Asked for: let me out. Told: `id` is out, by way of `tx`, `ty` in flight style `to`, if there is one. */
  Out = 4,
  /** That was that. `to` says how it ended. */
  Over = 5,
  /** Asked for: do what this thing does. Told: it is doing it, and `to` says what. */
  Act = 6,
  /** Resident `id` has something to say, line `to`. */
  Say = 7,
}

export interface Rider {
  readonly id: number;
  readonly skin: number;
  readonly resident: boolean;
  want: number;
}

const POSE_MS = 120;
const SEATS_MS = 2500;
const HURRY_MS = 1500;
/** Further off than this, and they are not in it any more. */
const LOST = 6;

const cent = (n: number): number => Math.round(n * 100) / 100;

export abstract class Carrier {
  x: number;
  y: number;
  vx = 0;
  vy = 0;
  readonly riders: Rider[] = [];
  protected running = false;
  private readonly coming: number[] = [];
  private goAt = 0;
  protected dueAt = 0;
  private saidAt = 0;
  private seatedAt = 0;

  constructor(
    protected readonly f: CampusField,
    private readonly k: ToyKind,
    readonly home: { readonly x: number; readonly y: number },
    /** Room for this many. */
    private readonly most: number,
    /** How many residents come along at the start, and how long everybody waits for them. */
    private readonly guests: number,
    private readonly gatherMs: number,
    private readonly runMs: number,
  ) {
    this.x = home.x;
    this.y = home.y;
  }

  protected abstract drive(dt: number, now: number): void;
  /** How close one has to stand to get in. */
  protected abstract reach(): number;
  /** The number that goes with every pose. */
  protected abstract gauge(): number;
  /** Time is up. */
  protected abstract timeUp(now: number): void;
  /** Somebody inside pressed the key. */
  protected act(_r: Rider, _now: number): void {}
  /** The first one is getting in. */
  protected begin(): void {}
  /** Nobody is in it. */
  protected idle(_now: number): void {}
  /** Everybody who is coming is in. */
  protected off(_now: number): void {}
  /** Nobody who is really here is in it any more. */
  protected deserted(): void {
    this.stop(0);
  }
  /** What the others are told about where somebody is in it. */
  protected place(_r: Rider, i: number): number {
    return i;
  }

  carries(w: Body): boolean {
    return this.riders.some((r) => r.id === w.id) && Math.hypot(w.x - this.x, w.y - this.y) < LOST;
  }

  protected ev(a: Crowd, id = 0, skin = 0, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: this.k, id, skin, x: cent(this.x), y: cent(this.y), a, ...more };
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    const mine = this.riders.find((r) => r.id === w.id);
    if (msg.a === Crowd.Want && mine) mine.want = Math.max(0, Math.min(8, (msg.to ?? 0) | 0));
    else if (msg.a === Crowd.Out) this.left(w.id);
    else if (msg.a === Crowd.Act && mine) {
      if (!this.goAt) this.act(mine, now);
    } else if (msg.a === Crowd.In && !mine && Math.hypot(w.x - this.x, w.y - this.y) <= this.reach()) {
      if (this.running && this.riders.length >= this.most) {
        // A resident will make room, and not mind
        const spare = this.riders.filter((r) => r.resident).pop();
        if (!spare) return;
        this.out(spare);
      }
      if (!this.running) this.start(now);
      this.sit(w, false);
    }
  }

  protected start(now: number): void {
    this.running = true;
    this.vx = this.vy = 0;
    this.goAt = now + this.gatherMs;
    this.dueAt = 0;
    this.begin();
    const near = this.f.free().map((r) => ({ id: r.id, d: Math.hypot(r.x - this.x, r.y - this.y) })).filter((r) => r.d < 34).sort((p, q) => p.d - q.d);
    for (const r of near.slice(0, this.guests)) {
      this.coming.push(r.id);
      this.f.send(r.id, Math.round(this.x), Math.round(this.y) - 1, 7);
    }
  }

  protected sit(w: Body, resident: boolean): void {
    this.riders.push({ id: w.id, skin: w.skinIdx, resident, want: 0 });
    this.f.tell(this.ev(Crowd.In, w.id, w.skinIdx, { to: this.riders.length - 1 }));
  }

  tick(dt: number, now: number): void {
    if (!this.running) return this.idle(now);
    for (const r of [...this.riders]) {
      const b = this.f.at(r.id);
      if (!b || (!r.resident && Math.hypot(b.x - this.x, b.y - this.y) > LOST)) this.out(r);
    }
    if (!this.riders.some((r) => !r.resident)) {
      this.deserted();
      if (!this.running) return;
    }
    if (this.goAt) {
      this.pose(now);
      const here = this.coming.every((id) => Math.hypot((this.f.at(id)?.x ?? 99) - this.x, (this.f.at(id)?.y ?? 99) - this.y) < 2.5);
      if (now < this.goAt && !(here && now > this.goAt - this.gatherMs + HURRY_MS)) return;
      for (const id of this.coming.splice(0)) {
        this.f.dismiss(id);
        const b = this.f.at(id);
        if (b && this.riders.length < this.most && Math.hypot(b.x - this.x, b.y - this.y) < 12 && this.f.lift(id)) this.sit(b, true);
      }
      this.goAt = 0;
      this.dueAt = now + this.runMs;
      this.off(now);
      return;
    }
    if (now >= this.dueAt) return this.timeUp(now);
    this.drive(Math.min(0.1, dt), now);
    if (!this.running) return;
    for (const r of this.riders) if (r.resident) this.f.carry(r.id, this.x, this.y);
    this.pose(now);
  }

  protected pose(now: number): void {
    if (now - this.saidAt < POSE_MS) return;
    this.saidAt = now;
    // For whoever has just come round the corner
    if (now - this.seatedAt > SEATS_MS) {
      this.seatedAt = now;
      this.riders.forEach((r, i) => this.f.tell(this.ev(Crowd.In, r.id, r.skin, { to: this.place(r, i) })));
    }
    this.f.tell(this.ev(Crowd.Pose, 0, 0, { tx: cent(this.vx), ty: cent(this.vy), to: this.gauge(), at: this.dueAt ? Math.max(1, Math.ceil((this.dueAt - now) / 1000)) : 0 }));
  }

  /** What the players inside (or those of them who are `who`) would like, on average and all told. */
  protected wish(who?: (r: Rider) => boolean): { x: number; y: number; sum: { x: number; y: number } } {
    let x = 0, y = 0, n = 0;
    for (const r of this.riders) {
      if (r.resident || (who && !who(r))) continue;
      const c = compass(r.want);
      x += c.x;
      y += c.y;
      n++;
    }
    return { x: x / Math.max(1, n), y: y / Math.max(1, n), sum: { x, y } };
  }

  /** The nearest place to stand, or null. */
  protected spot(x: number, y: number): { x: number; y: number } | null {
    const cx = Math.round(x), cy = Math.round(y);
    let best: { x: number; y: number } | null = null;
    let d = Infinity;
    for (let dx = -4; dx <= 4; dx++) {
      for (let dy = -4; dy <= 4; dy++) {
        const e = Math.hypot(cx + dx - x, cy + dy - y);
        if (e < d && this.f.open(cx + dx, cy + dy)) {
          d = e;
          best = { x: cx + dx, y: cy + dy };
        }
      }
    }
    return best;
  }

  /** Out, on foot or through the air. A browser throws its own player; residents are put down where they land. */
  protected out(r: Rider, to: { x: number; y: number } | null = null, style: Flight = Flight.Toss): void {
    const i = this.riders.indexOf(r);
    if (i < 0) return;
    this.riders.splice(i, 1);
    const at = to && this.spot(to.x, to.y);
    this.f.tell(this.ev(Crowd.Out, r.id, r.skin, at ? { tx: at.x, ty: at.y, to: style } : {}));
    if (!r.resident) return;
    if (at) {
      this.f.tell({ k: "fly", id: r.id, skin: r.skin, x: tenth(this.x), y: tenth(this.y), tx: at.x, ty: at.y, a: style });
      this.f.carry(r.id, at.x, at.y);
    }
    this.f.drop(r.id);
  }

  protected stop(how: number, more: Partial<ToyEvent> = {}): void {
    this.f.tell(this.ev(Crowd.Over, 0, 0, { to: how, ...more }));
    for (const r of [...this.riders]) this.out(r);
    for (const id of this.coming.splice(0)) this.f.dismiss(id);
    this.running = false;
    this.goAt = this.dueAt = 0;
    this.vx = this.vy = 0;
  }

  /** The last visitor has gone, and time here stops with them. */
  emptied(): void {
    if (this.running) this.stop(0);
  }

  left(id: number): void {
    const r = this.riders.find((q) => q.id === id);
    if (r) this.out(r);
  }
}
