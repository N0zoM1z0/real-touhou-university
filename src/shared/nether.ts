/**
 * The Netherworld (`nether.ts`): the stairs that go on for as long as somebody is counting, and the house at the top of
 * them, where one can leave one's body on the step, be pruned, feed Yuyuko, chase half of Youmu, or be thrown into a tree.
 * `Nether` is the referee. It never moves a player: it says what happened, and every browser sees to its own feet.
 */
import type { ToyAsk, ToyEvent } from "./toys";

export const STAIRS = "nether_stairs";
export const HOUSE = "hakugyokurou";

export function inNether(roomId: string): boolean {
  return roomId === STAIRS || roomId === HOUSE;
}

// ── The stairs ──

/** Past this, whoever is still counting is put back by `STAIR_PERIOD`. Everything in between looks the same. */
export const STAIR_LOOP = 74;
export const STAIR_PERIOD = 32;
/** Where the steps begin and end, in tiles. */
export const FOOT = 7;
export const HEAD = 92;
export const STEPS_PER_TILE = 4;

export function stairLoops(roomId: string, y: number): boolean {
  return roomId === STAIRS && y >= STAIR_LOOP - 1.5 && y < STAIR_LOOP + 6;
}

export const enum Tray {
  Stop = 0,
  /** On a tray, on purpose. */
  Ride = 1,
  /** Taken along by somebody who was. */
  Swept = 2,
}

// ── Half a ghost ──

export const enum Ghost {
  Wake = 0,
  /** Lie down and leave. `x, y` is where the body stays. */
  Leave = 1,
  /** Somebody has drawn on the face of `to`; `tx` is how much there is on it by now. */
  Doodle = 2,
}
export const DOODLES = 5;
export const BODY_REACH = 1.7;
/** Left alone this long, and one of the locals finds a brush. */
const BORED_MS = 24_000;

// ── The garden ──

export const enum Trim {
  Move = 0,
  /** She took them for a shrub. */
  Cut = 1,
  /** Held on purpose; `to` is which. */
  Pose = 2,
  Praised = 3,
}
export const POSES = 4;

// ── The sheet under the tree ──

export const SHEET = { x: 15, y: 11 } as const;
/** In the middle of it, and at its edge. */
export const MIDDLE = 1.3;
export const EDGE = 4;
/** With nobody else about, this many hands come out of nowhere. */
export const PHANTOMS = 4;
const SHEET_REST_MS = 6500;
export const TOSS_SEC = 1.7;
export const TOSSES = 3;

/** How high, in pixels, `sec` after they started, with that many hands. The third one is the one to look at. */
export function tossZ(sec: number, hands: number): number {
  const n = Math.floor(sec / TOSS_SEC);
  if (sec < 0 || n >= TOSSES) return 0;
  const u = sec / TOSS_SEC - n;
  return 4 * u * (1 - u) * (0.35 + 0.325 * n) * Math.min(250, 90 + hands * 20);
}

// ── Dinner ──

export const enum Feast {
  /** She is not at home. */
  Out = 0,
  Start = 1,
  /** Out of the kitchen: dish `to`, of kind `tx`. */
  Dish = 2,
  /** Dish `to` has been sent on to place `tx`. */
  Pass = 3,
  /** Dish `to` is gone; `tx` so far. */
  Bite = 4,
  /** She has put her chopsticks down. */
  Hungry = 5,
  /** She is looking at `to`. That was dinner; `tx` dishes. */
  Look = 6,
}
/** Places along the table, from the kitchen to her. */
export const PLACES = 9;
export const PLACE_X = 14;
export const PLACE_STEP = 2;
export const TABLE_Y = 25;
const PASS = 3;
export const PASS_MS = 450;
const WAITING = 6;
const HUNGRY_MS = 4500;
const LOOK_MS = 9500;

interface Dish {
  id: number;
  kind: number;
  place: number;
  at: number;
}

// ── Myon ──

export const enum Myon {
  Home = 0,
  Loose = 1,
  /** Slipped out of the hands of `to`. */
  Slipped = 2,
  Held = 3,
}
export const GRAB = 1.6;
const SLIPS = 2;
export const HOLD_SEC = 7;
const LOOSE_EVERY_MS = 95_000;
const LOOSE_FOR_MS = 45_000;
const YARD = { x0: 6, x1: 40, y0: 4, y1: 21 };

export interface Soul {
  readonly id: number;
  readonly skinIdx: number;
  readonly roomId: string;
  readonly x: number;
  readonly y: number;
}

export interface NetherField {
  /** Everybody in there who can be seen. */
  souls(roomId: string): Iterable<Soul>;
  tell(roomId: string, ev: ToyEvent): void;
  /** Where one of the two who live here is standing, if they are in. */
  host(charId: "youmu" | "yuyuko"): { x: number; y: number } | null;
}

export class Nether {
  // Bodies
  readonly bodies = new Map<number, { skin: number; x: number; y: number; doodles: number; alone: number }>();
  private readonly toldAt = new Map<number, number>();
  // Sheet
  private tossedAt = -Infinity;
  // Dinner
  private dishes: Dish[] = [];
  private dinner = false;
  private serial = 0;
  eaten = 0;
  private bakedAt = 0;
  private bittenAt = 0;
  private hungry = false;
  // Myon
  private myon = { x: 30, y: 12, vx: 0, vy: 0, state: Myon.Home as Myon, by: 0, slips: 0, until: 0, saidAt: 0, dash: 0, t: 0 };

  constructor(private readonly f: NetherField) {}

  private tell(roomId: string, k: ToyEvent["k"], s: { id: number; skinIdx: number }, x: number, y: number, more: Partial<ToyEvent>): void {
    this.f.tell(roomId, { k, id: s.id, skin: s.skinIdx, x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, ...more });
  }

  ask(s: Soul, msg: ToyAsk, now: number): void {
    const a = typeof msg.a === "number" ? msg.a | 0 : -1;
    const to = typeof msg.to === "number" ? msg.to | 0 : 0;
    // One thing at a time, but a plate may be passed as fast as anybody can tap
    if (now - (this.toldAt.get(s.id) ?? -Infinity) < (msg.k === "feast" || msg.k === "trim" ? 90 : 220) && !(msg.k === "ghost" && a === Ghost.Wake)) return;
    this.toldAt.set(s.id, now);
    if (msg.k === "ghost") this.ghost(s, a, to, now);
    else if (msg.k === "tray") {
      if (s.roomId === STAIRS && a >= Tray.Stop && a <= Tray.Swept) this.tell(STAIRS, "tray", s, s.x, s.y, { a });
    } else if (s.roomId !== HOUSE) return;
    else if (msg.k === "trim") {
      if (a >= Trim.Move && a <= Trim.Praised) this.tell(HOUSE, "trim", s, s.x, s.y, { a, to: ((to % POSES) + POSES) % POSES });
    } else if (msg.k === "sheet") this.toss(s, now);
    else if (msg.k === "feast") this.serve(s, now);
    else if (msg.k === "myon") this.grab(s, now);
  }

  private ghost(s: Soul, a: number, to: number, now: number): void {
    if (a === Ghost.Leave) {
      if (s.roomId !== STAIRS || s.y > FOOT || this.bodies.has(s.id)) return;
      this.bodies.set(s.id, { skin: s.skinIdx, x: Math.round(s.x), y: Math.round(s.y), doodles: 0, alone: now });
      this.say(s.id, Ghost.Leave);
    } else if (a === Ghost.Wake) this.wake(s.id);
    else if (a === Ghost.Doodle && to !== s.id) {
      const b = this.bodies.get(to);
      if (b && s.roomId === STAIRS && Math.hypot(b.x - s.x, b.y - s.y) <= BODY_REACH + 1) this.draw(to, now);
    }
  }

  private draw(id: number, now: number): void {
    const b = this.bodies.get(id)!;
    b.alone = now;
    if (b.doodles >= DOODLES) return;
    b.doodles++;
    this.say(id, Ghost.Doodle);
  }

  /** In both rooms: whoever is asleep on the step may be upstairs at dinner. */
  private say(id: number, a: Ghost): void {
    const b = this.bodies.get(id);
    if (!b) return;
    for (const room of [STAIRS, HOUSE]) this.tell(room, "ghost", { id, skinIdx: b.skin }, b.x, b.y, { a, to: id, tx: b.doodles });
  }

  private wake(id: number): void {
    if (!this.bodies.has(id)) return;
    this.say(id, Ghost.Wake);
    this.bodies.delete(id);
  }

  /** Out of the Netherworld, by whatever way. The body goes too. */
  left(id: number): void {
    this.wake(id);
    this.toldAt.delete(id);
    if (this.myon.by === id && this.myon.state === Myon.Held) this.home(id);
  }

  /** What somebody who has just walked in ought to know. */
  greet(roomId: string): ToyEvent[] {
    const out: ToyEvent[] = [];
    for (const [id, b] of this.bodies) {
      out.push({ k: "ghost", id, skin: b.skin, x: b.x, y: b.y, a: Ghost.Leave, to: id, tx: b.doodles });
    }
    if (roomId !== HOUSE) return out;
    if (this.dinner) {
      out.push({ k: "feast", id: 0, skin: 0, x: 0, y: TABLE_Y, a: Feast.Start, tx: this.eaten });
      for (const d of this.dishes) out.push({ k: "feast", id: 0, skin: 0, x: d.place, y: TABLE_Y, a: Feast.Dish, to: d.id, tx: d.kind });
    }
    return out;
  }

  // ── The sheet ──

  private toss(s: Soul, now: number): void {
    if (now - this.tossedAt < SHEET_REST_MS || Math.hypot(s.x - SHEET.x, s.y - SHEET.y) > MIDDLE + 0.5) return;
    this.tossedAt = now;
    let hands = 0;
    for (const o of this.f.souls(HOUSE)) if (o.id !== s.id && Math.hypot(o.x - SHEET.x, o.y - SHEET.y) <= EDGE) hands++;
    this.tell(HOUSE, "sheet", s, SHEET.x, SHEET.y, { a: Math.min(9, hands) });
  }

  // ── Dinner ──

  private feast(a: Feast, more: Partial<ToyEvent>, s = { id: 0, skinIdx: 0 }): void {
    this.tell(HOUSE, "feast", s, PLACE_X, TABLE_Y, { a, ...more });
  }

  private serve(s: Soul, now: number): void {
    if (Math.abs(s.y - TABLE_Y) > 1.6) return;
    if (!this.f.host("yuyuko")) return this.feast(Feast.Out, {}, s);
    if (!this.dinner) {
      if (Math.abs(s.x - PLACE_X) > 3) return;
      this.dinner = true;
      this.dishes = [];
      this.eaten = 0;
      this.hungry = false;
      this.bittenAt = now;
      this.bakedAt = -Infinity;
      return this.feast(Feast.Start, { tx: 0 }, s);
    }
    // The one in front of them that is closest to her
    let best: Dish | null = null;
    for (const d of this.dishes) {
      if (d.place >= PLACES - 1 || now < d.at || Math.abs(PLACE_X + d.place * PLACE_STEP - s.x) > 1.7) continue;
      if (!best || d.place > best.place) best = d;
    }
    if (!best) return;
    best.place = Math.min(PLACES - 1, best.place + PASS);
    best.at = now + PASS_MS;
    this.feast(Feast.Pass, { to: best.id, tx: best.place }, s);
  }

  /** She gets into her stride. */
  private get biteMs(): number {
    return Math.max(650, 1700 - this.eaten * 28);
  }

  private dine(now: number): void {
    if (!this.dinner) return;
    const at = this.f.host("yuyuko");
    let near: Soul | null = null;
    let reach = 24;
    for (const s of this.f.souls(HOUSE)) {
      const d = Math.hypot(s.x - (PLACE_X + PLACE_STEP * PLACES), s.y - TABLE_Y);
      if (d >= reach) continue;
      near = s;
      reach = d;
    }
    if (!at || !near) {
      this.dinner = false;
      return this.feast(Feast.Look, { to: 0, tx: this.eaten });
    }
    if (now - this.bakedAt >= Math.max(800, 2000 - this.eaten * 30) && this.dishes.filter((d) => d.place < PLACES - 1).length < WAITING) {
      this.bakedAt = now;
      const d: Dish = { id: ++this.serial & 1023, kind: (this.serial * 7) % 6, place: 0, at: now };
      this.dishes.push(d);
      this.feast(Feast.Dish, { to: d.id, tx: d.kind });
    }
    const served = this.dishes.findIndex((d) => d.place === PLACES - 1 && now >= d.at);
    if (served >= 0 && now - this.bittenAt >= this.biteMs) {
      const [d] = this.dishes.splice(served, 1);
      this.bittenAt = now;
      this.hungry = false;
      this.eaten++;
      return this.feast(Feast.Bite, { to: d!.id, tx: this.eaten });
    }
    const waited = now - this.bittenAt - this.biteMs;
    if (waited >= HUNGRY_MS && !this.hungry) {
      this.hungry = true;
      this.feast(Feast.Hungry, { tx: this.eaten });
    }
    if (waited < LOOK_MS) return;
    this.dinner = false;
    this.feast(Feast.Look, { to: near.id, tx: this.eaten });
  }

  // ── Myon ──

  private sayMyon(a: Myon, now: number): void {
    const m = this.myon;
    m.saidAt = now;
    this.tell(HOUSE, "myon", { id: 0, skinIdx: 0 }, m.x, m.y, { a, to: m.by });
  }

  private home(by: number): void {
    this.myon.state = Myon.Home;
    this.myon.by = by;
    this.myon.until = 0;
    this.sayMyon(Myon.Home, 0);
  }

  private grab(s: Soul, now: number): void {
    const m = this.myon;
    if (m.state !== Myon.Loose || m.dash > 0 || Math.hypot(m.x - s.x, m.y - s.y) > GRAB + 0.7) return;
    m.by = s.id;
    if (m.slips < SLIPS) {
      m.slips++;
      m.dash = 0.6;
      const d = Math.hypot(m.x - s.x, m.y - s.y) || 1;
      // Never into a corner
      const cx = (YARD.x0 + YARD.x1) / 2 - m.x, cy = (YARD.y0 + YARD.y1) / 2 - m.y, c = Math.hypot(cx, cy) || 1;
      m.vx = ((m.x - s.x) / d + (cx / c) * 0.8) * 8;
      m.vy = ((m.y - s.y) / d + (cy / c) * 0.8) * 8;
      return this.sayMyon(Myon.Slipped, now);
    }
    m.state = Myon.Held;
    m.t = 0;
    this.sayMyon(Myon.Held, now);
  }

  private drift(dt: number, now: number): void {
    const m = this.myon;
    const youmu = this.f.host("youmu");
    if (m.state === Myon.Home) {
      if (m.until === 0) m.until = now + LOOSE_EVERY_MS;
      if (!youmu || now < m.until) return;
      Object.assign(m, { x: youmu.x + 1, y: youmu.y, vx: 2, vy: 1, state: Myon.Loose, slips: 0, by: 0, until: now + LOOSE_FOR_MS, dash: 0.5 });
      return this.sayMyon(Myon.Loose, now);
    }
    m.t += dt;
    m.dash = Math.max(0, m.dash - dt);
    let near: Soul | null = null;
    let d = 5;
    for (const s of this.f.souls(HOUSE)) {
      const q = Math.hypot(s.x - m.x, s.y - m.y);
      if (m.state === Myon.Held ? s.id === m.by : q < d) {
        near = s;
        d = q;
      }
    }
    if (m.state === Myon.Held) {
      if (!near || m.t > HOLD_SEC || d > 9) return this.home(m.by);
      const h = m.t * 1.3 + Math.sin(m.t * 2.3) * 1.4;
      m.vx = Math.cos(h) * 5.6;
      m.vy = Math.sin(h) * 5.6;
    } else {
      if (!youmu || now > m.until) return this.home(0);
      if (m.dash <= 0) {
        const h = m.t * 0.9 + Math.sin(m.t * 1.7) * 1.6;
        let ax = Math.cos(h) * 1.6, ay = Math.sin(h) * 1.6;
        if (near) {
          ax += ((m.x - near.x) / (d || 1)) * 3.4;
          ay += ((m.y - near.y) / (d || 1)) * 3.4;
        }
        const k = Math.min(1, dt * 5);
        m.vx += (ax - m.vx) * k;
        m.vy += (ay - m.vy) * k;
      }
    }
    m.x += m.vx * dt;
    m.y += m.vy * dt;
    if (m.x < YARD.x0 || m.x > YARD.x1) m.vx = -m.vx;
    if (m.y < YARD.y0 || m.y > YARD.y1) m.vy = -m.vy;
    m.x = Math.max(YARD.x0, Math.min(YARD.x1, m.x));
    m.y = Math.max(YARD.y0, Math.min(YARD.y1, m.y));
    if (now - m.saidAt >= 200) this.sayMyon(m.state, now);
  }

  /** Nothing goes on up there while nobody is looking, except being asleep. */
  tick(dt: number, now: number): void {
    for (const [id, b] of this.bodies) if (now - b.alone > BORED_MS) this.draw(id, now);
    let any = false;
    for (const s of this.f.souls(HOUSE)) if (s) any = true;
    if (!any) {
      this.dinner = false;
      this.dishes = [];
      if (this.myon.state !== Myon.Home) this.home(0);
      return;
    }
    this.dine(now);
    this.drift(Math.min(0.2, dt), now);
  }
}
