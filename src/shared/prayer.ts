/**
 * Highly responsive (`prayer.ts`, 靈異伝). The big yin-yang orb rolls about the hall with somebody curled up in it, and
 * everybody else has a stick with paper on it. Whatever mat it rolls over is turned. When all of them are, that was the
 * spring cleaning.
 */
import { tenth } from "./field";
import type { Tenant } from "./household";
import { compass } from "./project";
import type { Rite, RoomField } from "./oldhall";
import type { ToyAsk, ToyEvent } from "./toys";

/** East of the altar, on its cushion. */
export const CUSHION = { x: 12, y: 8 } as const;
export const CUSHION_REACH = 1.5;
/** The mats: eight by three. */
export const FLOOR = { x: 5, y: 5, w: 8, h: 3 } as const;
export const FLOOR_MATS = FLOOR.w * FLOOR.h;
const ALL = 2 ** FLOOR_MATS - 1;
export const BALL_R = 0.55;
export const HIT_REACH = 1.8;
export const PRAYER_SEC = 120;
const HIT = 6.2, KICK = 3.4, FAST = 7.4;
export const HIT_REST_MS = 480;
export const KICK_REST_MS = 1100;
const LEAN = 2.6;
const ROLLS_ON = 0.32;
const BOUNCE = 0.9;
const POSE_MS = 100;
const BONK_REST_MS = 1600;
/** She has one, too, and is standing right there. */
const HER_REST_MS = 1500;

export const enum Pray {
  /** Asked: let me in. Told: `id` is in it. */
  In = 1,
  /** Asked and told: `id` is out. */
  Out = 2,
  /** Asked: hit it, or, from inside, kick. Told: `id` did (0 is Reimu). */
  Hit = 3,
  /** Asked, from inside: lean that way (`to`, as in `compass`). */
  Lean = 4,
  /** It is at x, y, going `tx`, `ty`; `to` has a bit for each mat that is turned, and it has been `at` seconds. */
  Pose = 5,
  /** It ran into `id`, going `tx`, `ty`. */
  Bonk = 6,
  /** `to` 1: all of them are turned, in `tx` seconds, and nobody has been quicker than `ty`. */
  Over = 7,
}

export const matOf = (x: number, y: number): number => {
  const c = Math.round(x) - FLOOR.x, r = Math.round(y) - FLOOR.y;
  return c < 0 || r < 0 || c >= FLOOR.w || r >= FLOOR.h ? -1 : r * FLOOR.w + c;
};

const RIM = Array.from({ length: 8 }, (_, i) => [Math.cos((i / 8) * Math.PI * 2) * BALL_R, Math.sin((i / 8) * Math.PI * 2) * BALL_R] as const);

export class Prayer implements Rite {
  x: number = CUSHION.x;
  y: number = CUSHION.y;
  vx = 0;
  vy = 0;
  mats = 0;
  rider = 0;
  private skin = 0;
  private since = 0;
  private saidAt = 0;
  private lean = 0;
  private best = 0;
  private readonly hitAt = new Map<number, number>();
  private readonly bonkAt = new Map<number, number>();

  constructor(private readonly f: RoomField, private readonly quiet: () => boolean) {}

  get busy(): boolean {
    return this.rider !== 0;
  }

  private ev(a: Pray, id = 0, skin = 0, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "prayer", id, skin, x: Math.round(this.x * 100) / 100, y: Math.round(this.y * 100) / 100, a, ...more };
  }

  private fits(x: number, y: number): boolean {
    // Not out of the door with it
    return RIM.every(([dx, dy]) => y + dy >= 0.5 && this.f.open(Math.round(x + dx), Math.round(y + dy)));
  }

  ask(s: Tenant, msg: ToyAsk, now: number): void {
    const { a } = msg;
    if (a === Pray.In) {
      if (this.rider || !this.quiet() || Math.hypot(s.x - CUSHION.x, s.y - CUSHION.y) > CUSHION_REACH) return;
      Object.assign(this, { rider: s.id, skin: s.skinIdx, since: now, saidAt: 0, lean: 0, mats: 0, x: CUSHION.x, y: CUSHION.y, vx: -1.2, vy: -1.6 });
      this.hitAt.clear();
      this.bonkAt.clear();
      // Whoever has just got in is not run over by it
      this.bonkAt.set(s.id, Infinity);
      this.f.tell(this.ev(Pray.In, s.id, s.skinIdx));
    } else if (!this.rider) return;
    else if (a === Pray.Out && s.id === this.rider) this.over(0, now);
    else if (a === Pray.Lean && s.id === this.rider) this.lean = Math.max(0, Math.min(8, (msg.to ?? 0) | 0));
    else if (a === Pray.Hit) this.hit(s, now);
  }

  private hit(s: Tenant, now: number): void {
    const mine = s.id === this.rider;
    if (now - (this.hitAt.get(s.id) ?? -Infinity) < (mine ? KICK_REST_MS : HIT_REST_MS)) return;
    const dx = this.x - s.x, dy = this.y - s.y, d = Math.hypot(dx, dy);
    if (!mine && d > HIT_REACH) return;
    this.hitAt.set(s.id, now);
    if (!mine) this.push(d > 0.1 ? dx / d : 0, d > 0.1 ? dy / d : 1, HIT);
    else {
      const c = compass(this.lean), v = Math.hypot(this.vx, this.vy) || 1;
      if (this.lean) this.push(c.x, c.y, KICK);
      else this.push(this.vx / v, this.vy / v, KICK);
    }
    this.f.tell(this.ev(Pray.Hit, s.id, s.skinIdx, { tx: tenth(this.vx), ty: tenth(this.vy) }));
  }

  private push(x: number, y: number, by: number): void {
    // Hit against the way it goes, it turns round
    const along = this.vx * x + this.vy * y;
    if (along < 0) {
      this.vx -= x * along;
      this.vy -= y * along;
    }
    this.vx += x * by;
    this.vy += y * by;
    this.slow();
  }

  private slow(): void {
    const v = Math.hypot(this.vx, this.vy);
    if (v <= FAST) return;
    this.vx *= FAST / v;
    this.vy *= FAST / v;
  }

  tick(dt: number, now: number): void {
    if (!this.rider) return;
    const c = compass(this.lean), step = Math.min(0.1, dt);
    this.vx += c.x * LEAN * step;
    this.vy += c.y * LEAN * step;
    const k = Math.exp(-ROLLS_ON * step);
    this.vx *= k;
    this.vy *= k;
    this.slow();
    for (let i = 0; i < 4; i++) {
      const nx = this.x + (this.vx * step) / 4, ny = this.y + (this.vy * step) / 4;
      if (this.fits(nx, this.y)) this.x = nx;
      else this.vx *= -BOUNCE;
      if (this.fits(this.x, ny)) this.y = ny;
      else this.vy *= -BOUNCE;
      const m = matOf(this.x, this.y);
      if (m >= 0) this.mats |= 1 << m;
    }
    this.her(now);
    this.bonk(now);
    if (this.mats === ALL) return this.over(1, now);
    if (now - this.since > PRAYER_SEC * 1000) return this.over(0, now);
    if (now - this.saidAt < POSE_MS) return;
    this.saidAt = now;
    this.f.tell(this.pose(now));
  }

  private pose(now: number): ToyEvent {
    return this.ev(Pray.Pose, 0, 0, { tx: Math.round(this.vx * 100) / 100, ty: Math.round(this.vy * 100) / 100, to: this.mats, at: Math.floor((now - this.since) / 1000) });
  }

  private her(now: number): void {
    const p = this.f.at("reimu");
    if (!p || now - (this.hitAt.get(0) ?? -Infinity) < HER_REST_MS) return;
    const dx = this.x - p.x, dy = this.y - p.y, d = Math.hypot(dx, dy);
    if (d > 1.5) return;
    this.hitAt.set(0, now);
    this.push(d > 0.1 ? dx / d : 0, d > 0.1 ? dy / d : 1, HIT);
    this.f.tell(this.ev(Pray.Hit, 0, 0, { tx: tenth(this.vx), ty: tenth(this.vy) }));
  }

  private bonk(now: number): void {
    if (Math.hypot(this.vx, this.vy) < 2.6) return;
    for (const s of this.f.souls()) {
      if (s.id === this.rider || Math.hypot(s.x - this.x, s.y - this.y) > BALL_R + 0.3 || now - (this.bonkAt.get(s.id) ?? -Infinity) < BONK_REST_MS) continue;
      // Whoever has only just hit it saw it coming
      if (now - (this.hitAt.get(s.id) ?? -Infinity) < 350) continue;
      this.bonkAt.set(s.id, now);
      this.f.tell(this.ev(Pray.Bonk, s.id, s.skinIdx, { tx: tenth(this.vx), ty: tenth(this.vy) }));
    }
  }

  private over(how: 0 | 1, now: number): void {
    const sec = tenth((now - this.since) / 1000);
    if (how) this.best = this.best ? Math.min(this.best, sec) : sec;
    this.f.tell(this.pose(now));
    this.f.tell(this.ev(Pray.Over, this.rider, this.skin, { to: how, tx: sec, ty: this.best }));
    this.rider = 0;
  }

  greet(now: number): ToyEvent[] {
    return this.rider ? [this.ev(Pray.In, this.rider, this.skin), this.pose(now)] : [];
  }

  left(id: number, now: number): void {
    if (id && id === this.rider) this.over(0, now);
  }
}
