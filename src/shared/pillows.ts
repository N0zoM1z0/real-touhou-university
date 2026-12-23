/**
 * Lights out at Eientei (`pillows.ts`): one room, eight pillows and six rabbits who fight dirty. Every so often there are
 * steps on the veranda. Then the door slides open, and whoever is not asleep by that time stands in the corridor.
 */
import { hash, tenth } from "./field";
import type { HouseField, Tenant } from "./household";
import type { ToyEvent } from "./toys";

export const FUTONS = "eientei_futons";
/** Where one can stand in there. */
export const MATS = { x0: 2, x1: 17, y0: 2, y1: 8 } as const;
/** In the paper wall at the back. */
export const HATCH = { x: 12.5, y: 9 } as const;
export const PILLOWS = 8;
export const SLEEPERS = 6;

export const enum Pillow {
  /** `id` picks up pillow `to`. */
  Grab = 1,
  /** `id` throws pillow `to`; it gets to `tx, ty` if nobody is in the way. */
  Throw = 2,
  Lie = 3,
  Up = 4,
  /** Pillow `tx`, thrown by `id`, meets `to`. */
  Hit = 5,
  Land = 6,
  /** Rabbit `id` runs to `tx, ty`. */
  Run = 7,
  /** It is `Hush` `to` now, for `tx` seconds. `ty`: she comes from the left. */
  Hush = 8,
  /** `to` was not asleep. */
  Caught = 9,
}

export const enum Hush {
  Fight = 0,
  Steps = 1,
  Look = 2,
  /** She has walked past. Has she? */
  Past = 3,
}

export const FLIGHT = 9;
export const SCAMPER = 3.4;
const RANGE = 7.5;
const HIT = 0.62;
const REACH = 1.7;
export const FLAT_MS = 1100;
/** Nobody is hit twice before they are properly up. */
const UP_AGAIN_MS = 2200;
const GRACE_MS = 350;
const TWITCH = 0.16;
const ASK_MS = 200;
const DIRS = [[0, -1], [-1, 0], [1, 0], [0, 1]] as const;

/** Whose quilt is where, for those who live here. */
export const bedOf = (r: number): { x: number; y: number } => ({ x: 3 + r * 2.6, y: r % 2 ? 3.2 : 6.2 });

/** Rabbits are the ones below zero. */
export const sleeperId = (r: number): number => -(r + 1);

interface Thing {
  x: number;
  y: number;
  /** 0: on the floor. */
  by: number;
  fly: { vx: number; vy: number; left: number } | null;
}

interface Sleeper {
  x: number;
  y: number;
  tx: number;
  ty: number;
  next: number;
  flat: number;
  lying: boolean;
}

interface Guest {
  since: number;
  lying: boolean;
  flat: number;
  safe: number;
  askedAt: number;
  x: number;
  y: number;
  out: boolean;
}

export class Pillows {
  hush = Hush.Fight as Hush;
  private until = 0;
  private hushAt = 0;
  private fromLeft = false;
  private rolls = 0;
  private busy = false;
  private readonly things: Thing[] = [];
  private readonly sleepers: Sleeper[] = [];
  private readonly guests = new Map<number, Guest>();

  constructor(private readonly f: HouseField, private readonly punish: (id: number, skin: number) => void) {
    for (let i = 0; i < PILLOWS; i++) this.things.push({ x: 4 + ((i * 5) % 12), y: 3 + ((i * 3) % 5), by: 0, fly: null });
    for (let i = 0; i < SLEEPERS; i++) this.sleepers.push({ x: 3 + i * 2.5, y: 4 + (i % 3) * 1.5, tx: 0, ty: 0, next: 0, flat: 0, lying: false });
    for (const s of this.sleepers) {
      s.tx = s.x;
      s.ty = s.y;
    }
  }

  private roll(): number {
    return hash(++this.rolls, 41);
  }

  private tell(a: Pillow, id: number, skin: number, x: number, y: number, more: Partial<ToyEvent> = {}): void {
    this.f.tell(FUTONS, { k: "pillow", id, skin, x: tenth(x), y: tenth(y), a, ...more });
  }

  private setHush(h: Hush, sec: number, now: number): void {
    this.hush = h;
    this.hushAt = now;
    this.until = now + sec * 1000;
    this.tell(Pillow.Hush, 0, 0, HATCH.x, HATCH.y, { to: h, tx: tenth(sec), ty: this.fromLeft ? 1 : 0 });
  }

  private held(id: number): number {
    return this.things.findIndex((t) => t.by === id);
  }

  private grab(id: number, skin: number, x: number, y: number): boolean {
    let best = -1;
    let reach = REACH;
    this.things.forEach((t, i) => {
      const d = Math.hypot(t.x - x, t.y - y);
      if (t.by !== 0 || t.fly || d > reach) return;
      best = i;
      reach = d;
    });
    if (best < 0) return false;
    this.things[best]!.by = id;
    this.tell(Pillow.Grab, id, skin, x, y, { to: best });
    return true;
  }

  private throw(id: number, skin: number, x: number, y: number, dx: number, dy: number): void {
    const i = this.held(id);
    const n = Math.hypot(dx, dy);
    if (i < 0 || n < 0.01) return;
    const vx = dx / n, vy = dy / n;
    // As far as the wall
    let far = RANGE;
    if (vx) far = Math.min(far, ((vx > 0 ? MATS.x1 + 0.4 : MATS.x0 - 0.4) - x) / vx);
    if (vy) far = Math.min(far, ((vy > 0 ? MATS.y1 + 0.4 : MATS.y0 - 0.4) - y) / vy);
    far = Math.max(0.3, far);
    Object.assign(this.things[i]!, { x, y, fly: { vx: vx * FLIGHT, vy: vy * FLIGHT, left: far } });
    this.tell(Pillow.Throw, id, skin, x, y, { to: i, tx: tenth(x + vx * far), ty: tenth(y + vy * far) });
  }

  /** Everybody on their feet, or as good as. */
  private *awake(): Generator<{ id: number; x: number; y: number }> {
    for (const s of this.f.souls(FUTONS)) {
      const g = this.guests.get(s.id);
      if (g && !g.lying && !g.out && g.flat === 0) yield s;
    }
    for (let r = 0; r < SLEEPERS; r++) {
      const s = this.sleepers[r]!;
      if (!s.lying && s.flat === 0) yield { id: sleeperId(r), x: s.x, y: s.y };
    }
  }

  ask(s: Tenant, a: number, now: number): void {
    const g = this.guests.get(s.id);
    if (s.roomId !== FUTONS || !g || g.out || now - g.askedAt < ASK_MS) return;
    g.askedAt = now;
    if (this.hush === Hush.Look) return this.wake(s);
    if (a === Pillow.Lie || a === Pillow.Up) {
      if (g.lying === (a === Pillow.Lie)) return;
      g.lying = a === Pillow.Lie;
      this.drop(s.id);
      return this.tell(a, s.id, s.skinIdx, s.x, s.y);
    }
    if (g.lying || g.flat > 0) return;
    if (a === Pillow.Grab && this.held(s.id) < 0) this.grab(s.id, s.skinIdx, s.x, s.y);
    else if (a === Pillow.Throw) {
      // At whoever is more or less in that direction
      const [fx, fy] = DIRS[s.dir & 3]!;
      let dx: number = fx, dy: number = fy;
      let best = Infinity;
      for (const o of this.awake()) {
        const ox = o.x - s.x, oy = o.y - s.y, d = Math.hypot(ox, oy);
        if (o.id === s.id || d < 0.2 || d > RANGE) continue;
        const cos = (ox * fx + oy * fy) / d;
        if (cos < 0.4 || d * (2 - cos) >= best) continue;
        best = d * (2 - cos);
        dx = ox;
        dy = oy;
      }
      this.throw(s.id, s.skinIdx, s.x, s.y, dx, dy);
    }
  }

  private drop(id: number): void {
    const i = this.held(id);
    if (i < 0) return;
    const t = this.things[i]!;
    if (t.fly) return;
    const at = id < 0 ? this.sleepers[-id - 1]! : ([...this.f.souls(FUTONS)].find((s) => s.id === id) ?? t);
    Object.assign(t, { x: Math.max(MATS.x0, Math.min(MATS.x1, at.x + 0.4)), y: Math.max(MATS.y0, Math.min(MATS.y1, at.y - 0.3)), by: 0 });
    this.tell(Pillow.Land, 0, 0, t.x, t.y, { to: i });
  }

  /** Not asleep, then. */
  private wake(s: Tenant): void {
    const g = this.guests.get(s.id);
    if (!g || g.out || g.since > this.hushAt - 1500) return;
    g.out = true;
    this.drop(s.id);
    this.tell(Pillow.Caught, 0, 0, s.x, s.y, { to: s.id });
    this.punish(s.id, s.skinIdx);
  }

  tick(dt: number, now: number): void {
    const souls = [...this.f.souls(FUTONS)];
    if (souls.length === 0) {
      this.busy = false;
      return;
    }
    if (!this.busy) {
      this.busy = true;
      this.setHush(Hush.Fight, 14 + this.roll() * 8, now);
    }
    for (const s of souls) {
      const g = this.guests.get(s.id);
      if (!g) this.guests.set(s.id, { since: now, lying: false, flat: 0, safe: now + UP_AGAIN_MS, askedAt: 0, x: s.x, y: s.y, out: false });
      else if (g.flat > 0 && now >= g.flat) g.flat = 0;
    }
    if (now >= this.until) this.next(now, souls);
    if (this.hush === Hush.Look && now - this.hushAt > GRACE_MS) {
      for (const s of souls) {
        const g = this.guests.get(s.id)!;
        if (!g.lying || Math.hypot(s.x - g.x, s.y - g.y) > TWITCH) this.wake(s);
      }
    } else {
      for (const s of souls) {
        const g = this.guests.get(s.id)!;
        // Nobody sleepwalks
        if (g.lying && Math.hypot(s.x - g.x, s.y - g.y) > 0.5) {
          g.lying = false;
          this.tell(Pillow.Up, s.id, s.skinIdx, s.x, s.y);
        }
        if (!g.lying) {
          g.x = s.x;
          g.y = s.y;
        }
      }
    }
    this.fly(dt, now);
    if (this.hush !== Hush.Look) this.scuffle(dt, now);
  }

  private next(now: number, souls: Tenant[]): void {
    if (this.hush === Hush.Fight) {
      this.fromLeft = this.roll() < 0.5;
      // They have done this before, and are in bed in good time
      for (let r = 0; r < SLEEPERS; r++) if (this.sleepers[r]!.flat === 0) this.run(r, bedOf(r));
      return this.setHush(Hush.Steps, 2.8, now);
    }
    if (this.hush === Hush.Steps) {
      // Once in a while she only seems to go by
      if (this.roll() < 0.35) return this.setHush(Hush.Past, 1.8, now);
    }
    if (this.hush !== Hush.Look) {
      for (const s of souls) {
        const g = this.guests.get(s.id);
        if (!g) continue;
        g.x = s.x;
        g.y = s.y;
      }
      for (let r = 0; r < SLEEPERS; r++) this.lie(r, true);
      return this.setHush(Hush.Look, 2.4 + this.roll() * 1.8, now);
    }
    this.setHush(Hush.Fight, 13 + this.roll() * 11, now);
    for (let r = 0; r < SLEEPERS; r++) {
      this.lie(r, false);
      this.sleepers[r]!.next = now + 300 + this.roll() * 900;
    }
  }

  private lie(r: number, down: boolean): void {
    const s = this.sleepers[r]!;
    if (s.lying === down) return;
    s.lying = down;
    s.tx = s.x;
    s.ty = s.y;
    if (down) this.drop(sleeperId(r));
    this.tell(down ? Pillow.Lie : Pillow.Up, sleeperId(r), 0, s.x, s.y);
  }

  private fly(dt: number, now: number): void {
    this.things.forEach((t, i) => {
      if (!t.fly) return;
      const step = Math.min(t.fly.left, FLIGHT * dt);
      const steps = Math.max(1, Math.ceil(step / 0.3));
      for (let n = 0; n < steps && t.fly; n++) {
        t.x += (t.fly.vx / FLIGHT) * (step / steps);
        t.y += (t.fly.vy / FLIGHT) * (step / steps);
        for (const o of this.awake()) {
          if (o.id === t.by || Math.hypot(o.x - t.x, o.y - t.y) > HIT || now < (this.guests.get(o.id)?.safe ?? 0)) continue;
          const by = t.by;
          Object.assign(t, { by: 0, fly: null });
          this.tell(Pillow.Hit, by, 0, t.x, t.y, { to: o.id, tx: i });
          this.drop(o.id);
          if (o.id < 0) this.sleepers[-o.id - 1]!.flat = now + FLAT_MS;
          else Object.assign(this.guests.get(o.id)!, { flat: now + FLAT_MS, safe: now + FLAT_MS + UP_AGAIN_MS });
          break;
        }
      }
      if (!t.fly) return;
      t.fly.left -= step;
      if (t.fly.left > 0.01) return;
      Object.assign(t, { by: 0, fly: null });
      this.tell(Pillow.Land, 0, 0, t.x, t.y, { to: i });
    });
  }

  private scuffle(dt: number, now: number): void {
    for (let r = 0; r < SLEEPERS; r++) {
      const s = this.sleepers[r]!;
      const id = sleeperId(r);
      if (s.flat > 0) {
        if (now < s.flat) continue;
        s.flat = 0;
        s.next = now + 200;
        if (this.hush === Hush.Steps) this.run(r, bedOf(r));
      }
      if (s.lying) continue;
      const dx = s.tx - s.x, dy = s.ty - s.y, d = Math.hypot(dx, dy);
      if (d > 0.05) {
        const go = Math.min(d, SCAMPER * dt);
        s.x += (dx / d) * go;
        s.y += (dy / d) * go;
        continue;
      }
      if (this.hush !== Hush.Fight) {
        this.lie(r, true);
        continue;
      }
      if (now < s.next) continue;
      s.next = now + 500 + this.roll() * 900;
      if (this.held(id) >= 0) {
        const others = [...this.awake()].filter((o) => o.id !== id);
        const people = others.filter((o) => o.id > 0);
        const at = people.length > 0 && this.roll() < 0.4 ? people[Math.floor(this.roll() * people.length)] : others[Math.floor(this.roll() * others.length)];
        if (at) this.throw(id, 0, s.x, s.y, at.x - s.x + (this.roll() - 0.5) * 0.9, at.y - s.y + (this.roll() - 0.5) * 0.9);
        continue;
      }
      if (this.grab(id, 0, s.x, s.y)) continue;
      const free = this.things.filter((t) => t.by === 0 && !t.fly);
      const t = free[Math.floor(this.roll() * free.length)];
      this.run(r, t ?? { x: MATS.x0 + this.roll() * (MATS.x1 - MATS.x0), y: MATS.y0 + this.roll() * (MATS.y1 - MATS.y0) });
    }
  }

  private run(r: number, to: { x: number; y: number }): void {
    const s = this.sleepers[r]!;
    s.tx = to.x;
    s.ty = to.y;
    this.tell(Pillow.Run, sleeperId(r), 0, s.x, s.y, { tx: tenth(s.tx), ty: tenth(s.ty) });
  }

  greet(now: number): ToyEvent[] {
    const ev = (a: Pillow, id: number, x: number, y: number, more: Partial<ToyEvent> = {}): ToyEvent => ({ k: "pillow", id, skin: 0, x: tenth(x), y: tenth(y), a, ...more });
    return [
      ...this.things.map((t, i) => (t.by !== 0 && !t.fly ? ev(Pillow.Grab, t.by, t.x, t.y, { to: i }) : ev(Pillow.Land, 0, t.x, t.y, { to: i }))),
      ...this.sleepers.map((s, r) => ev(Pillow.Run, sleeperId(r), s.x, s.y, { tx: tenth(s.tx), ty: tenth(s.ty) })),
      ...this.sleepers.flatMap((s, r) => (s.lying ? [ev(Pillow.Lie, sleeperId(r), s.x, s.y)] : [])),
      ...[...this.f.souls(FUTONS)].flatMap((s) => (this.guests.get(s.id)?.lying ? [ev(Pillow.Lie, s.id, s.x, s.y)] : [])),
      ...(this.busy ? [ev(Pillow.Hush, 0, HATCH.x, HATCH.y, { to: this.hush, tx: tenth(Math.max(0.1, (this.until - now) / 1000)), ty: this.fromLeft ? 1 : 0 })] : []),
    ];
  }

  left(id: number): void {
    const i = this.held(id);
    if (i >= 0 && !this.things[i]!.fly) {
      this.things[i]!.by = 0;
      this.tell(Pillow.Land, 0, 0, this.things[i]!.x, this.things[i]!.y, { to: i });
    }
    this.guests.delete(id);
  }
}
