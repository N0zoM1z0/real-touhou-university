/**
 * The treasure ship (`takarabune.ts`). On the first morning of the year the Palanquin Ship comes down for her anchor with
 * room for seven lucky gods, and sails once round the campus. Her captain has never lost a ship by accident. Where she is
 * depends on the server clock and on nothing else; what is told is who is aboard, and when she goes down.
 */
import { campusMinute } from "./campus_clock";
import type { Body, CampusField } from "./field";
import { SHIP_AFTER_SEC, SHIP_BY, type Eve } from "./newyear";
import { onRoad } from "./sled_way";
import { onTheWay } from "./sweep";
import type { ToyAsk, ToyEvent } from "./toys";

export enum Ship {
  /** It is there since `at`. `list`: see `pack`. */
  State = 1,
  /** Asked for: up the chain. */
  Climb = 2,
  /** Asked for: off, and down. */
  Off = 3,
  /** Asked for and told: a ladle of sky, over the side. */
  Bail = 4,
  /** Asked for: overboard with `to`. */
  Heave = 5,
  /** Let go of at `at`: these (`list`: id, x, y). `to` is a `Why`, and `id` whoever saw to it. */
  Down = 6,
}

export const enum Why {
  Jumped = 0,
  Heaved = 1,
  Sunk = 2,
}

/** The monument beside the bell, which is not a monument. */
export const ANCHOR = { x: 3, y: 22 } as const;
export const CHAIN_REACH = 2.9;
export const CREW = 7;
/** Seconds after she has been sighted: one can climb, she casts off, she springs a leak. */
export const CLIMB_AT = 4.5, SAIL_AT = 17, LEAK_AT = 30;
/** From the first drop of sky to the brim, if nobody does anything. */
export const FILL_SEC = 24;
/** Going down, and then everybody else going down. */
export const SINK_SEC = 5.4, FALL_SEC = 4.4;
/** A friend is worth this much, a ladle without a bottom this little, and all of it together no more than that. */
export const HEAVE_SEC = 10, SCOOP_SEC = 0.14, SCOOPS_MOST = 7, EXTRA_MOST = 24;
const NATURAL = LEAK_AT + FILL_SEC;
const PACE = 2.5;
/** From here on it is no use putting out any more. */
const LATEST = SHIP_BY - ((NATURAL + SINK_SEC + FALL_SEC) * 1440) / 960;
/** Residents wait and see who else would like to. */
const MANNERS_AT = 11.5;
const LOST = 11;
const COMES_FROM = 40;
/** The middle of the bench first. */
const ORDER = [3, 2, 4, 1, 5, 0, 6] as const;

const KNOTS: ReadonlyArray<readonly [number, number]> = [[6.2, 21.6], [-3, 18], [-14, 14], [-26, 11], [-30, 2], [-25, -8], [-14, -14], [0, -17], [16, -15], [29, -9], [35, 2], [29, 12], [15, 15], [2, 14]];
const STEP = 0.25;

let tour: Array<{ x: number; y: number; turn: number }> | null = null;

/** A smooth line through all of `KNOTS`, a quarter of a tile at a time. `turn`: 1 while she heads west, -1 for east. */
function course(): NonNullable<typeof tour> {
  if (tour) return tour;
  const at = (i: number) => KNOTS[Math.max(0, Math.min(KNOTS.length - 1, i))]!, out: Array<{ x: number; y: number }> = [{ x: KNOTS[0]![0], y: KNOTS[0]![1] }];
  for (let i = 0; i + 1 < KNOTS.length; i++) for (let u = 0; u < 1; u += 0.004) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const f = (n: 0 | 1) => 0.5 * (2 * b[n] + (c[n] - a[n]) * u + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * u * u + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * u * u * u);
    const p = { x: f(0), y: f(1) }, last = out.at(-1)!;
    if (Math.hypot(p.x - last.x, p.y - last.y) >= STEP) out.push(p);
  }
  let way = 1;
  const ways = out.map((p, i) => {
    const q = out[Math.min(out.length - 1, i + 1)]!, dx = q.x - p.x;
    if (Math.abs(dx) > STEP * 0.3) way = dx < 0 ? 1 : -1;
    return way;
  });
  // She comes about all at once, more or less
  return (tour = out.map((p, i) => ({ ...p, turn: ways.slice(Math.max(0, i - 3), i + 4).reduce((s, w) => s + w, 0) / ways.slice(Math.max(0, i - 3), i + 4).length })));
}

/** Tiles sailed after `t` seconds. */
const sailed = (t: number): number => (t <= SAIL_AT ? 0 : (PACE * (t - SAIL_AT) ** 2) / (t - SAIL_AT + 2.5));

/** Where her shadow is, `t` seconds after she was sighted, and which way she is heading. She goes down at `sink`, on the spot. */
export function shipAt(t: number, sink = Infinity): { x: number; y: number; turn: number } {
  const c = course(), i = Math.min(c.length - 1.001, sailed(Math.min(t, sink)) / STEP), a = c[Math.floor(i)]!, b = c[Math.floor(i) + 1]!, u = i % 1;
  return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, turn: a.turn + (b.turn - a.turn) * u };
}

/** How full of sky she is, 0 to 1. She goes down at `sink`. */
export const skyIn = (t: number, sink: number): number => (t < LEAK_AT ? 0 : Math.max(0.04, Math.min(1, 1 - (sink - t) / FILL_SEC)));

/** Tiles from the middle of her to seat `n`, towards the stern. */
export const berth = (n: number): number => (n - 3.4) * 0.72;

export interface Hand {
  id: number;
  skin: number;
  seat: number;
  /** Seconds after she was sighted. */
  since: number;
  real: boolean;
}

export const pack = (sink: number, crew: readonly Hand[]): number[] => [Math.round(sink * 10), ...crew.flatMap((h) => [h.id, h.skin, h.seat, Math.round(h.since * 10), h.real ? 1 : 0])];

export function unpack(l: readonly number[]): { sink: number; crew: Hand[] } {
  const crew: Hand[] = [];
  for (let i = 1; i + 4 < l.length; i += 5) crew.push({ id: l[i]!, skin: l[i + 1]!, seat: l[i + 2]!, since: l[i + 3]! / 10, real: l[i + 4] === 1 });
  return { sink: (l[0] ?? NATURAL * 10) / 10, crew };
}

export class TreasureShip {
  /** Server clock when she was sighted. */
  private at: number | null = null;
  private extra = 0;
  private scooped = 0;
  private crew: Hand[] = [];
  private readonly coming = new Set<number>();
  private readonly falling = new Map<number, { until: number; real: boolean }>();
  /** The sunrise she has already been out for. */
  private seen: number | null = null;
  private clock = 0;
  private now = 0;
  private said = "";
  private saidAt = 0;
  private stepAt = 0;
  private readonly askedAt = new Map<number, number>();

  constructor(private readonly f: CampusField, private readonly on: () => boolean, private readonly eve: Eve, private readonly quiet: () => boolean) {}

  /** For whoever holds on to it (`campus_games.ts`). */
  readonly hold = { carries: (w: Body): boolean => this.crew.some((h) => h.id === w.id) && this.gap(w) < LOST, left: (id: number): void => this.letGo(id) };

  /** Under way, or expected any moment. */
  get busy(): boolean {
    return this.at !== null || this.falling.size > 0 || this.due;
  }

  private get due(): boolean {
    const m = campusMinute(this.clock);
    return this.on() && this.eve.risen !== null && this.eve.risen !== this.seen && m > 4 * 60 && m < LATEST;
  }

  private get t(): number {
    return this.clock - (this.at ?? this.clock);
  }

  /** When she goes down, in seconds after she was sighted. */
  private get sink(): number {
    const left = this.at === null ? Infinity : ((SHIP_BY - campusMinute(this.at)) * 960) / 1440 - SINK_SEC - FALL_SEC;
    return Math.max(NATURAL, Math.min(NATURAL + Math.min(EXTRA_MOST, this.extra + this.scooped), left));
  }

  private gap(w: Body): number {
    const p = shipAt(this.t, this.sink);
    return Math.hypot(p.x - w.x, p.y - w.y);
  }

  // ── What is told ──

  private ev(a: Ship, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "ship", id: 0, skin: 0, x: ANCHOR.x, y: ANCHOR.y, a, ...more };
  }

  private state(): ToyEvent {
    return this.ev(Ship.State, { at: Math.round(this.at! * 100) / 100, list: pack(this.sink, this.crew) });
  }

  private tell(now: number): void {
    const key = pack(this.sink, this.crew).join();
    if (key === this.said || now - this.saidAt < 200) return;
    this.said = key;
    this.saidAt = now;
    this.f.tell(this.state());
  }

  greet(): ToyEvent[] {
    return this.at === null ? [] : [this.state()];
  }

  // ── What is asked for ──

  ask(w: Body, msg: ToyAsk, now: number): void {
    if (this.at === null) return;
    const { t } = this, me = this.crew.find((h) => h.id === w.id);
    if (msg.a === Ship.Off) {
      if (me) this.release([me], Why.Jumped, w.id, now);
      return;
    }
    if (now - (this.askedAt.get(w.id) ?? -Infinity) < 120) return;
    this.askedAt.set(w.id, now);
    if (msg.a === Ship.Climb) {
      if (me || t < CLIMB_AT || t >= SAIL_AT - 0.3 || this.falling.has(w.id) || this.f.rides(w.id) || Math.hypot(w.x - ANCHOR.x, w.y - ANCHOR.y) > CHAIN_REACH + 0.6) return;
      // A lucky god can always be found who would rather swim
      if (this.crew.length >= CREW) {
        const spare = this.crew.filter((h) => !h.real).at(-1);
        if (!spare) return;
        this.release([spare], Why.Jumped, spare.id, now);
      }
      this.sit(w, true);
    } else if (!me || t < LEAK_AT || t >= this.sink) return;
    else if (msg.a === Ship.Bail) {
      this.scooped = Math.min(SCOOPS_MOST, this.scooped + SCOOP_SEC);
      this.f.tell(this.ev(Ship.Bail, { id: w.id, skin: w.skinIdx }));
    } else if (msg.a === Ship.Heave) {
      const h = this.crew.find((o) => o.id === msg.to);
      // Whoever sits next to them on that side, and nobody further off
      if (!h || h === me || this.crew.some((o) => (o.seat - me.seat) * (o.seat - h.seat) < 0)) return;
      this.extra += HEAVE_SEC;
      this.release([h], Why.Heaved, w.id, now);
    }
  }

  private sit(w: Body, real: boolean): void {
    const seat = ORDER.find((n) => !this.crew.some((h) => h.seat === n))!;
    this.crew.push({ id: w.id, skin: w.skinIdx, seat, since: this.t, real });
  }

  /** Down they go, slowly, each to a tile of their own. */
  private release(who: readonly Hand[], to: Why, by: number, now: number): void {
    const p = shipAt(this.t, this.sink), at = this.tiles(p.x, p.y, who.length), list: number[] = [];
    who.forEach((h, i) => {
      const q = at[i] ?? ANCHOR;
      list.push(h.id, q.x, q.y);
      if (!h.real) this.f.carry(h.id, q.x, q.y);
      this.falling.set(h.id, { until: now + FALL_SEC * 1000, real: h.real });
    });
    this.crew = this.crew.filter((h) => !who.includes(h));
    this.f.tell(this.ev(Ship.Down, { id: by, to, at: Math.round(this.clock * 100) / 100, list }));
    this.tell(now);
  }

  /** Free tiles round there, off the road and not on top of each other. */
  private tiles(x: number, y: number, n: number): Array<{ x: number; y: number }> {
    const out: Array<{ x: number; y: number }> = [], cx = Math.round(x), cy = Math.round(y);
    for (let r = 8; r <= 48; r += 8) {
      const all: Array<{ x: number; y: number; k: number }> = [];
      for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
        const p = { x: cx + dx, y: cy + dy, k: Math.random() };
        if (Math.hypot(dx, dy) <= r && this.f.open(p.x, p.y) && !onRoad(p.x, p.y)) all.push(p);
      }
      for (const p of all.sort((a, b) => a.k - b.k)) {
        if (out.length >= n) return out;
        if (out.every((o) => Math.hypot(o.x - p.x, o.y - p.y) > 1.9)) out.push({ x: p.x, y: p.y });
      }
    }
    return out;
  }

  /** Their hands have slipped, and there is still a way down. */
  private letGo(id: number): void {
    const h = this.crew.find((o) => o.id === id);
    if (h && this.at !== null && this.f.at(id)) this.release([h], Why.Jumped, id, this.now);
  }

  private off(id: number): void {
    const h = this.crew.find((o) => o.id === id);
    if (!h) return;
    this.crew = this.crew.filter((o) => o !== h);
    if (!h.real) this.f.drop(id);
  }

  // ── All the time ──

  tick(clock: number, now: number): void {
    this.clock = clock;
    this.now = now;
    for (const [id, d] of this.falling) {
      if (now < d.until && this.f.at(id)) continue;
      this.falling.delete(id);
      if (!d.real) this.f.drop(id);
    }
    if (this.at === null) {
      if (this.due && clock - this.eve.risen! >= SHIP_AFTER_SEC && this.f.players().length > 0 && this.quiet()) this.sight(now);
      return;
    }
    const { t } = this;
    if (!this.on()) return this.emptied();
    if (t < SAIL_AT) this.board(t, now);
    else if (this.coming.size) this.nobodyElse();
    const p = shipAt(t, this.sink);
    for (const h of [...this.crew]) {
      const b = this.f.at(h.id);
      if (!b || (h.real && t - h.since > 2.5 && this.gap(b) > LOST)) this.off(h.id);
      else if (!h.real) this.f.carry(h.id, p.x + p.turn * berth(h.seat), p.y);
    }
    if (t >= this.sink + SINK_SEC) {
      this.release(this.crew, Why.Sunk, 0, now);
      this.over();
    } else this.tell(now);
  }

  private sight(now: number): void {
    this.over();
    this.seen = this.eve.risen;
    this.at = this.clock;
    this.tell(now);
    const near = this.f.free().map((r) => ({ id: r.id, d: Math.hypot(r.x - ANCHOR.x, r.y - ANCHOR.y) })).filter((r) => r.d < COMES_FROM).sort((a, b) => a.d - b.d);
    for (const r of near.slice(0, CREW)) this.call(r.id);
  }

  private call(id: number): void {
    const a = (this.coming.size / (CREW - 1)) * Math.PI;
    this.coming.add(id);
    this.f.send(id, Math.round(ANCHOR.x - Math.cos(a) * 2), Math.round(ANCHOR.y - 1 - Math.sin(a) * 1.4), 6.5);
  }

  /** One after the other, and only once it is clear who else is coming. */
  private board(t: number, now: number): void {
    if (this.coming.size + this.crew.length < CREW && t < SAIL_AT - 2 && now > this.stepAt) {
      this.stepAt = now + 260;
      const r = onTheWay(this.f, ANCHOR, [...this.coming], now);
      if (r) this.call(r.id);
      return;
    }
    if (t < MANNERS_AT || now < this.stepAt || this.crew.length >= CREW) return;
    for (const id of this.coming) {
      const b = this.f.at(id), far = b ? Math.hypot(b.x - ANCHOR.x, b.y - ANCHOR.y) : Infinity;
      if (far > (t > SAIL_AT - 2.5 ? 20 : 4)) continue;
      this.coming.delete(id);
      this.f.dismiss(id);
      if (!this.f.lift(id)) continue;
      this.sit(b!, false);
      this.stepAt = now + 480;
      return;
    }
  }

  private nobodyElse(): void {
    for (const id of this.coming) this.f.dismiss(id);
    this.coming.clear();
  }

  private over(): void {
    this.nobodyElse();
    this.at = null;
    this.crew = [];
    this.extra = this.scooped = 0;
    this.said = "";
    this.saidAt = -Infinity;
    this.askedAt.clear();
  }

  left(id: number): void {
    this.off(id);
    this.falling.delete(id);
    this.askedAt.delete(id);
  }

  emptied(): void {
    for (const h of this.crew) if (!h.real) this.f.drop(h.id);
    for (const [id, d] of this.falling) if (!d.real) this.f.drop(id);
    this.falling.clear();
    this.over();
  }
}
