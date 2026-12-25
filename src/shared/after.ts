/**
 * After you (`after.ts`). One plank, two people, and everybody has been brought up well. Both step aside, the same way;
 * and then both the other way. Whoever keeps time will be there all day. Whoever loses it gets past.
 */
import type { Body, CampusField } from "./field";
import { onTheWay } from "./sweep";
import { Flight, type ToyAsk, type ToyEvent } from "./toys";

export const PARSEE_ID = -45;

export enum After {
  /** On to the plank at end `to`, and in the middle `tx` milliseconds later. */
  On = 1,
  /** To side `to` (0 is west, 2 is east). With `tx` there is room beside them now. */
  Step = 2,
  /** Asked for: past them. Told: they are past each other, `to` steps later. `tx` says how. */
  Past = 3,
  Splash = 4,
  /** Back the way one came. */
  Off = 5,
  /** From behind, at end `to`. `tx` out of `PATIENCE` so far. */
  Shove = 6,
  /** Both stand still. "After you." */
  Bow = 7,
}

export enum How {
  /** There was nobody there. */
  Alone = 0,
  Slipped = 1,
  Pushed = 2,
}

interface Spot {
  readonly x: number;
  readonly y: number;
}
/** South and north. The plank lies between them, and there are three tiles of water under it. */
export const ENDS: readonly [Spot, Spot] = [{ x: 33, y: 4 }, { x: 33, y: 10 }];
export const MIDDLE: Spot = { x: 33, y: 7 };
export const QUEUES: readonly [readonly Spot[], readonly Spot[]] = [[{ x: 33, y: 3 }, { x: 34, y: 3 }, { x: 32, y: 3 }], [{ x: 33, y: 11 }, { x: 34, y: 11 }, { x: 32, y: 11 }]];
/** Where she sits. */
export const PARSEE: Spot = { x: 31.2, y: 4.1 };
export const PLANK_REACH = 1.6;
export const SHOVE_REACH = 2.6;
export const WALK_MS = 1400;
/** To the far bank, once there is room. */
export const PAST_MS = 1300;
export const SPLASH_MS = 1100;
/** Nobody is this polite for longer. */
export const DANCE_SEC = 50;
export const PATIENCE = 14;
export const BOW_MS = 2600;
/** How long somebody looks the wrong way for. */
export const GAP_MS = 750;
const REACT_MS = 200;
/** One has to see it first. */
export const EYES_MS = 160;
const STEP_MS = 110;
const SHOVE_MS = 450;
const REST_MS = 2600;
/** After this many steps they think they know what one will do next. */
export const KNOWS = 4;
/** When somebody else wants to get across too. */
const LATER = [7, 12, 18, 25];
const COMES_FROM = 40;
const CLOSE = 13;
const PACE = 4.2;

interface Walker {
  id: number;
  skin: number;
  real: boolean;
  /** When they are in the middle. */
  there: number;
  since: number;
  /** West, neither, east. */
  side: -1 | 0 | 1;
  steppedAt: number;
}

interface Waiting {
  id: number;
  end: 0 | 1;
  at: Spot;
  since: number;
  nextAt: number;
}

export class Manners {
  /** Who is on the plank, by the end they came from. */
  readonly on: [Walker | null, Walker | null] = [null, null];
  readonly queue: Waiting[] = [];
  /** Somebody who happens to be wanting to cross just when one does. */
  private due: Waiting | null = null;
  private called = false;
  /** When they came nose to nose, and since. */
  private met = 0;
  /** So far, and since somebody last stood still. */
  private total = 0;
  private steps = 0;
  private pressed = 0;
  private quietAt = 0;
  private open = Infinity;
  /** What the resident makes of the other's rhythm, and when they mean to step next. */
  private beat = 900;
  private nextAt = Infinity;
  private guess = false;
  private readonly back: Array<{ id: number; x: number; y: number; at: number; fly: boolean }> = [];
  private readonly shoved = new Map<number, number>();
  private restUntil = 0;
  private lookAt = 0;
  private last = 0;

  constructor(private readonly f: CampusField) {}

  get busy(): boolean {
    return this.on[0] !== null || this.on[1] !== null;
  }

  private event(a: After, id: number, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "after", id, skin: this.on.find((w) => w?.id === id)?.skin ?? 0, x: MIDDLE.x, y: MIDDLE.y, a, ...more };
  }

  private endOf(id: number): 0 | 1 | -1 {
    return this.on[0]?.id === id ? 0 : this.on[1]?.id === id ? 1 : -1;
  }

  // ── On and off ──

  private enter(b: Body, end: 0 | 1, real: boolean, ms: number, now: number): void {
    this.on[end] = { id: b.id, skin: b.skinIdx, real, there: now + ms, since: now, side: 0, steppedAt: now };
    this.f.tell(this.event(After.On, b.id, { to: end, tx: ms }));
  }

  private board(w: Body, now: number): void {
    if (now < this.restUntil || this.endOf(w.id) >= 0 || this.f.rides(w.id)) return;
    const end = ENDS.findIndex((e) => Math.hypot(w.x - e.x, w.y - e.y) <= PLANK_REACH);
    if (end !== 0 && end !== 1) return;
    if (this.on[end] || this.met) return;
    const far = end ? 0 : 1, there = ENDS[far], { due } = this;
    let ms = WALK_MS;
    if (!this.busy && due?.end === far && !this.f.players().some((p) => p.id !== w.id && Math.hypot(p.x - there.x, p.y - there.y) < SHOVE_REACH && !this.f.rides(p.id))) {
      const r = this.f.at(due.id), eta = r ? Math.hypot(r.x - there.x, r.y - there.y) / PACE : Infinity;
      if (eta < 4) {
        this.called = true;
        due.since = now;
        ms = Math.max(ms, Math.round((eta + 1) * 1000));
      }
    }
    this.enter(w, end, true, ms, now);
  }

  private off(end: 0 | 1, now: number): void {
    const w = this.on[end]!, o = this.on[end ? 0 : 1];
    this.f.tell(this.event(After.Off, w.id, { to: end }));
    this.on[end] = null;
    if (!w.real) this.home(w.id, ENDS[end], now, false);
    if (o?.real) return this.past(How.Alone, now);
    if (o) this.home(o.id, ENDS[end ? 0 : 1], now, false);
    this.over(now);
  }

  private home(id: number, to: Spot, at: number, fly: boolean): void {
    this.back.push({ id, x: to.x, y: to.y, at, fly });
  }

  /** Whoever is still on it is across. */
  private past(how: How, now: number): void {
    const by = this.on.find((w) => w?.real) ?? this.on[0];
    if (by) this.f.tell(this.event(After.Past, by.id, { to: this.total, tx: how }));
    this.on.forEach((w, end) => {
      if (w && !w.real) this.home(w.id, ENDS[end ? 0 : 1]!, now + PAST_MS, false);
    });
    this.over(now);
  }

  private splash(now: number): void {
    this.f.tell(this.event(After.Splash, (this.on[0] ?? this.on[1])!.id, { to: this.total }));
    this.on.forEach((w, end) => {
      if (w && !w.real) this.home(w.id, ENDS[end]!, now + SPLASH_MS, true);
    });
    this.over(now);
  }

  private over(now: number): void {
    this.last = this.on.find((w) => w && !w.real)?.id ?? this.last;
    this.on[0] = this.on[1] = null;
    for (const q of this.queue) this.f.dismiss(q.id);
    this.queue.length = 0;
    if (this.due) this.f.dismiss(this.due.id);
    this.due = null;
    this.called = false;
    this.met = this.total = this.steps = this.pressed = 0;
    this.open = this.nextAt = Infinity;
    this.beat = 900;
    this.shoved.clear();
    this.restUntil = now + REST_MS;
  }

  private putBack(now: number): void {
    for (let i = this.back.length - 1; i >= 0; i--) {
      const b = this.back[i]!;
      if (now < b.at) continue;
      this.back.splice(i, 1);
      if (!this.f.at(b.id)) continue;
      if (b.fly) this.f.tell({ k: "fly", id: b.id, skin: this.f.at(b.id)!.skinIdx, x: MIDDLE.x, y: MIDDLE.y, tx: b.x, ty: b.y, a: Flight.Toss });
      this.f.carry(b.id, b.x, b.y);
      this.f.drop(b.id);
    }
  }

  // ── The dance ──

  private step(w: Walker, side: -1 | 1, now: number, gap: boolean): void {
    w.side = side;
    w.steppedAt = this.quietAt = now;
    this.open = gap ? now + EYES_MS : Infinity;
    this.f.tell(this.event(After.Step, w.id, { to: side + 1, tx: gap ? 1 : 0 }));
  }

  /** Somebody real has stepped aside. What the other makes of it. */
  private stepped(w: Walker, o: Walker, side: -1 | 1, now: number): void {
    const since = now - w.steppedAt;
    this.steps++;
    this.total++;
    const room = o.real && o.side === -side;
    this.step(w, side, now, room);
    if (o.real) return;
    if (this.steps > 1 && since < 1600) this.beat = this.beat * 0.4 + since * 0.6;
    if (o.side === side) {
      // Together. By now one knows how this goes on, and gets there a little sooner
      this.guess = this.steps >= KNOWS;
      this.nextAt = this.guess ? now + Math.max(260, this.beat * 0.95) : Infinity;
    } else {
      this.guess = false;
      this.nextAt = Math.min(this.nextAt, now + REACT_MS);
    }
  }

  /** The resident's own feet. */
  private answer(r: Walker, w: Walker, now: number): void {
    if (now < this.nextAt) return;
    this.nextAt = Infinity;
    if (this.guess && r.side === w.side && r.side !== 0) {
      // They were so sure
      this.step(r, r.side === 1 ? -1 : 1, now, true);
      this.guess = false;
      this.nextAt = now + GAP_MS;
      return;
    }
    if (w.side === 0 || r.side === w.side) return;
    this.step(r, w.side, now, false);
    this.guess = this.steps >= KNOWS && now - w.steppedAt < GAP_MS;
    if (this.guess) this.nextAt = w.steppedAt + Math.max(260, this.beat * 0.95);
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    if (msg.a === After.On) return this.board(w, now);
    if (msg.a === After.Shove) return this.shoveBy(w, now);
    const end = this.endOf(w.id);
    if (end < 0) return;
    const me = this.on[end as 0 | 1]!, o = this.on[end ? 0 : 1];
    if (msg.a === After.Off) return this.off(end as 0 | 1, now);
    if (!this.met || !o) return;
    if (msg.a === After.Step) {
      const side = msg.to === 0 ? -1 : msg.to === 2 ? 1 : 0;
      if (side && side !== me.side && now - me.steppedAt >= STEP_MS) this.stepped(me, o, side, now);
    } else if (msg.a === After.Past && now >= this.open && me.side !== o.side) this.past(How.Slipped, now);
  }

  // ── Behind them ──

  private shoveBy(w: Body, now: number): void {
    if (!this.met || this.endOf(w.id) >= 0 || now - (this.shoved.get(w.id) ?? -Infinity) < SHOVE_MS) return;
    const end = ENDS.findIndex((e) => Math.hypot(w.x - e.x, w.y - e.y) <= SHOVE_REACH);
    if (end < 0) return;
    this.shoved.set(w.id, now);
    this.shove(w, end, now);
  }

  private shove(w: Body, end: number, now: number): void {
    this.pressed++;
    this.f.tell(this.event(After.Shove, w.id, { skin: w.skinIdx, to: end, tx: Math.min(PATIENCE, this.pressed) }));
    if (this.pressed >= PATIENCE) this.burst(now);
  }

  /** Whoever goes along with it is through. Whoever was in the middle of a step is not. */
  private burst(now: number): void {
    if (this.on.every((w) => !w?.real || now - w.steppedAt > 900)) this.past(How.Pushed, now);
    else this.splash(now);
  }

  private nearest(to: Spot, not: number[], within = COMES_FROM): Body | null {
    let best: Body | null = null, near = within;
    for (const r of this.f.free()) {
      const d = Math.hypot(r.x - to.x, r.y - to.y);
      if (d < near && !not.includes(r.id) && !this.f.posted(r.id)) {
        near = d;
        best = r;
      }
    }
    return best;
  }

  private line(now: number): void {
    const sec = (now - this.met) / 1000, n = this.queue.length;
    if (n < LATER.length && sec > LATER[n]!) {
      const end = n % 2 ? 1 : 0, at = QUEUES[end][n >> 1]!, r = this.nearest(at, [], CLOSE) ?? onTheWay(this.f, at, [this.last], now) ?? this.nearest(at, []);
      if (r) {
        this.queue.push({ id: r.id, end, at, since: now, nextAt: 0 });
        this.f.send(r.id, at.x, at.y, 3.4);
      }
    }
    for (const q of [...this.queue]) {
      const r = this.f.at(q.id);
      if (!r || Math.hypot(r.x - q.at.x, r.y - q.at.y) > 1.2) continue;
      if (!q.nextAt) q.nextAt = now + 1600;
      else if (now >= q.nextAt) {
        q.nextAt = now + 3100;
        this.shove(r, q.end, now);
        if (!this.met) return;
      }
    }
  }

  /** There is always somebody. */
  private expect(now: number): void {
    if (now < this.lookAt) return;
    this.lookAt = now + 700;
    const near = this.f.players().filter((p) => !this.f.rides(p.id) && ENDS.some((e) => Math.hypot(p.x - e.x, p.y - e.y) < 9));
    const me = near[0], { due } = this;
    if (!me || now < this.restUntil) {
      if (due) this.f.dismiss(due.id);
      this.due = null;
      return;
    }
    const far = Math.hypot(me.x - ENDS[0].x, me.y - ENDS[0].y) < Math.hypot(me.x - ENDS[1].x, me.y - ENDS[1].y) ? 1 : 0;
    if (due && (due.end !== far || now - due.since > 60_000 || !this.f.at(due.id))) {
      this.f.dismiss(due.id);
      this.last = due.id;
      this.due = null;
    }
    if (this.due) return;
    const at = QUEUES[far][0]!, r = this.nearest(at, [this.last], CLOSE) ?? onTheWay(this.f, at, [this.last], now) ?? this.nearest(at, []);
    if (!r) return;
    this.due = { id: r.id, end: far, at, since: now, nextAt: 0 };
    this.f.send(r.id, at.x, at.y, PACE);
  }

  private arrive(now: number): void {
    const { due } = this;
    if (!due || !this.called) return;
    const e = ENDS[due.end], r = this.f.at(due.id);
    if (r && Math.hypot(r.x - e.x, r.y - e.y) > 1.3 && now - due.since < 5000) return this.f.send(r.id, e.x, e.y, PACE);
    this.called = false;
    this.due = null;
    this.f.dismiss(due.id);
    if (!r || Math.hypot(r.x - e.x, r.y - e.y) > 1.3 || !this.f.lift(r.id)) return;
    this.f.carry(r.id, e.x, e.y);
    this.enter(r, due.end, false, WALK_MS, now);
  }

  tick(now: number): void {
    this.putBack(now);
    if (!this.busy) return this.expect(now);
    for (const end of [0, 1] as const) {
      const w = this.on[end];
      if (w && (!this.f.at(w.id) || (w.real && this.f.rides(w.id)))) return this.off(end, now);
    }
    const [a, b] = this.on;
    if (!a || !b) {
      this.arrive(now);
      const w = a ?? b;
      if (w && !this.called && now >= w.there && !(this.on[0] && this.on[1])) this.past(How.Alone, now);
      return;
    }
    if (!this.met) {
      if (now < a.there || now < b.there) return;
      this.met = this.quietAt = now;
      a.steppedAt = b.steppedAt = now;
      return;
    }
    const r = a.real ? (b.real ? null : b) : a;
    if (r) this.answer(r, r === a ? b : a, now);
    if (now - this.quietAt >= BOW_MS) {
      this.quietAt = now;
      // Nobody has any rhythm any more
      this.steps = 0;
      this.guess = false;
      this.f.tell(this.event(After.Bow, a.id));
    }
    if (now - this.met > DANCE_SEC * 1000) return this.burst(now);
    this.line(now);
  }

  greet(now: number): ToyEvent[] {
    return this.on.flatMap((w, end) => (w ? [this.event(After.On, w.id, { to: end, tx: Math.max(0, w.there - now) }), ...(w.side ? [this.event(After.Step, w.id, { to: w.side + 1 })] : [])] : []));
  }

  emptied(): void {
    this.on.forEach((w, end) => {
      if (w && !w.real) this.home(w.id, ENDS[end]!, 0, false);
    });
    for (const b of this.back) b.at = 0;
    this.putBack(0);
    this.over(0);
  }

  left(id: number, now: number): void {
    this.shoved.delete(id);
    const end = this.endOf(id);
    if (end >= 0) this.off(end as 0 | 1, now);
  }
}
