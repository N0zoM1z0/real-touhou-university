/**
 * The Horse will not hand over (`tug.ts`). At midnight the old year hangs from a rope across the pond below the mountain.
 * Saki has one end and Yuuma the other, and everybody else takes a side. One pulls when the row shouts "ho": out of time one
 * is only somebody holding a rope. Whoever loses goes in like beads off a string. If Yuuma wins, she eats the old year, and
 * the new one can come. If Saki wins, it cannot, until tomorrow at midnight.
 */
import { CAMPUS_DAY_SEC, campusDay, campusMinute, DAY_MINUTES } from "./campus_clock";
import { type Body, type CampusField, hash } from "./field";
import { MIDNIGHT, TUG_FROM, TUG_UNTIL } from "./newyear";
import { onTheWay } from "./sweep";
import type { ToyAsk, ToyEvent } from "./toys";

export const SAKI_ID = -47;
export const YUUMA_ID = -48;

export enum Rope {
  /** They are here since `at`, and it starts at `tx`, both by the server clock. */
  Come = 1,
  /** Asked for: a place on side `to`. Told: `id` has place `tx` on side `to`. */
  Hold = 2,
  /** Asked for and told: `id` has let go. */
  Let = 3,
  /** Asked for: pulls, `tx` seconds after the shout (or before it). Told: the rope is `tx` to the north, doing `ty`, at `at`. */
  Pull = 4,
  /** Side `to` has won, at `at`. */
  Over = 5,
  /** All dry, all home. `to` is 1 if it is still the old year. */
  End = 6,
  /** For whoever has just arrived: it is still the old year. */
  Kept = 7,
}

/** -1 is the south bank, which is Saki's. 1 is the north bank, which is Yuuma's. */
export type Side = -1 | 1;

interface Spot {
  readonly x: number;
  readonly y: number;
}
/** The middle of the water, and which way north is along the rope. */
export const POND: Spot = { x: 41.5, y: 9.5 };
const NORTH: Spot = { x: -0.196, y: 0.981 };
/** Where the sign stands for as long as it is still last year. */
export const SIGN: Spot = { x: 40, y: 6 };
/** From the middle to the water's edge. */
export const EDGE = 2.05;
const FIRST = 2.75;
const APART = 0.68;
export const ROOM = 8;
/** As many a side as come by themselves. */
const LOCALS = 6;
const WALK_OFF_MS = 5000;
/** How far along the last one stands. */
export const ANCHOR = FIRST + APART * 3 + 0.8;
/** Slid this far, there is no more stopping it. */
export const WIN = 0.86;
const REACH = 2.6;

/** `d` along the rope to the north, `off` to its right as seen from the south. */
export const along = (d: number, off = 0): Spot => ({ x: POND.x + NORTH.x * d + NORTH.y * off, y: POND.y + NORTH.y * d - NORTH.x * off });
/** How far from the middle place `i` is. */
export const placeAt = (i: number): number => FIRST + Math.floor(i / 2) * APART;
export const sideOf = (i: number): number => (i % 2 ? 0.5 : -0.5);
/** Every tile somebody may be standing on. Nothing else is to be put here. */
export const LANE: readonly Spot[] = [-1, 1].flatMap((s) => [...Array(ROOM).keys()].map((i) => along(s * placeAt(i), sideOf(i))).concat(along(s * ANCHOR)).map((p) => ({ x: Math.round(p.x), y: Math.round(p.y) })));

/** So long before midnight they start on each other, for people who have some way to go. */
export const COME_SEC = 32;
const SOONEST_SEC = 14;
export const COUNT_SEC = 3.3;
export const BEAT = 1.1;
/** Nobody gets away with it before this, and from here on there is no more going back and forth. */
const EARLY = 13;
const LATE = 21;
export const LONGEST = 40;
/** Saki's row shouts first, and Yuuma's in between. In seconds since the start. */
export const shoutAt = (side: Side, n: number): number => COUNT_SEC + n * BEAT + (side > 0 ? BEAT / 2 : 0);
/** Seconds from the nearest shout of one's own side. */
export function offBeat(side: Side, sec: number): number {
  const u = (sec - shoutAt(side, 0)) / BEAT;
  return (u - Math.round(u)) * BEAT;
}

const DRAG = 3;
/** Where the rope is `dt` seconds after somebody last pulled. */
export const slide = (p: number, v: number, dt: number): number => p + (v / DRAG) * (1 - Math.exp(-DRAG * Math.max(0, dt)));

const SHOVE = 0.56;
const TAP = 0.1;
/** One of them has eaten better. Pulling in time makes up for that, and pulling anyhow does not always. */
const NIGHT = 0.105;
/** Before this long there is nothing left in one's arms. */
const BREATH = 0.62;

/** What a pull is worth, from 0 to 1: in time, and not one of twenty. */
export function worth(off: number, rest: number): number {
  const timed = Math.abs(off) < 0.09 ? 1 : Math.max(0.1, 1 - (Math.abs(off) - 0.09) / 0.22);
  return Math.max(0.045, timed * Math.min(1, rest / BREATH) ** 2);
}

/** After it is over, in seconds: the first one in, how far apart they go, when they wade out, and when it is all done. */
export const PLOP = 0.35;
export const PLOPS = 0.24;
export const OUT_SEC = 7;
export const END_SEC = 14.5;

/** Off the front of the row first. `i` is a place, and the last one of all is whoever has been pulling hardest. */
export const plopAt = (i: number, n: number): number => PLOP + Math.min(i, n) * PLOPS + (i >= n ? 0.35 : 0);

interface Hand {
  skin: number;
  side: Side;
  place: number;
  real: boolean;
  at: number;
}

/** Cirno before anybody else: it is not the same without somebody pulling the other way. */
const KEEPERS = ["cirno", "aya", "nitori", "meiling", "kosuzu", "marisa"];

export class Tug {
  readonly crew = new Map<number, Hand>();
  private readonly coming = new Map<number, { side: Side; place: number }>();
  private readonly posts = new Map<number, { x: number; y: number }>();
  /** Those whose post is far away walk off, and are there after this. */
  private readonly walking = new Map<number, number>();
  private on: { at: number; go: number } | null = null;
  over: { at: number; won: Side; out: boolean } | null = null;
  /** It is still the old year: Saki has won, and it is not midnight yet. */
  kept = false;
  p = 0;
  v = 0;
  private pAt = 0;
  private shouts = [0, 0];
  private night = -1;
  private calledAt = 0;
  /** How many of the keepers have been looked for. */
  private asked = 0;

  /** `season`: is it the night for it. `quiet`: nothing else has hold of the campus. */
  constructor(private readonly f: CampusField, private readonly season: () => boolean, private readonly quiet: () => boolean = () => true) {}

  get busy(): boolean {
    return this.on !== null;
  }

  private event(a: Rope, id: number, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "rope", id, skin: this.crew.get(id)?.skin ?? 0, x: POND.x, y: POND.y, a, ...more };
  }

  private tell(a: Rope, id: number, more: Partial<ToyEvent> = {}): void {
    this.f.tell(this.event(a, id, more));
  }

  /** Which midnight this belongs to, or null if it is no time for it. */
  private due(clockSec: number): { night: number; left: number } | null {
    const m = campusMinute(clockSec), left = ((MIDNIGHT - m) / DAY_MINUTES) * CAMPUS_DAY_SEC;
    if (m >= TUG_FROM && m < TUG_UNTIL) return { night: campusDay(clockSec), left: 0 };
    return left <= COME_SEC ? { night: campusDay(clockSec) + 1, left } : null;
  }

  private come(night: number, left: number, clockSec: number): void {
    this.night = night;
    if (this.kept) this.tell(Rope.End, 0);
    this.kept = false;
    this.on = { at: clockSec, go: clockSec + Math.max(left, SOONEST_SEC) };
    this.p = this.v = 0;
    this.shouts = [0, 0];
    this.calledAt = this.asked = 0;
    this.tell(Rope.Come, SAKI_ID, { at: clockSec, tx: this.on.go });
  }

  // ── Who holds it ──

  private free(side: Side, upTo = ROOM): number {
    const taken = new Set([...this.crew.values(), ...this.coming.values()].filter((h) => h.side === side).map((h) => h.place));
    for (let i = 0; i < upTo; i++) if (!taken.has(i)) return i;
    return -1;
  }

  private where(h: { side: Side; place: number }): Spot {
    return along(h.side * placeAt(h.place) + this.p, sideOf(h.place));
  }

  /** Fetched from wherever they are, one after the other. Nobody sees them set out. */
  private call(clockSec: number, now: number): void {
    if (now - this.calledAt < 350 || this.on!.go - clockSec < 4) return;
    this.calledAt = now;
    const south = this.free(-1, LOCALS), north = this.free(1, LOCALS);
    if (south < 0 && north < 0) return;
    const side: Side = north < 0 || (south >= 0 && south <= north) ? -1 : 1, place = side < 0 ? south : north;
    const to = this.where({ side, place }), spot = { x: Math.round(to.x), y: Math.round(to.y) };
    const r = this.neighbour(spot) ?? onTheWay(this.f, spot, [...this.crew.keys(), ...this.coming.keys()], now, 22);
    if (!r) return;
    this.coming.set(r.id, { side, place });
    if (!this.f.coax(r.id, spot.x, spot.y, 5.6)) this.coming.delete(r.id);
  }

  /** Somebody with a post to keep, who is not needed there at midnight. They are put back when it is over. */
  private neighbour(to: Spot): Body | null {
    const seen = (x: number, y: number, r: number) => this.f.players().some((p) => Math.hypot(p.x - x, p.y - y) < r);
    while (this.asked < KEEPERS.length) {
      const r = this.f.find(KEEPERS[this.asked++]!);
      if (!r || !this.f.posted(r.id)) continue;
      const post = { x: r.x, y: r.y };
      if (Math.hypot(r.x - to.x, r.y - to.y) > 12) {
        if (seen(r.x, r.y, 12)) continue;
        const at = [...Array(60).keys()].map((i) => ({ x: Math.round(to.x - 4 - hash(i, r.id) * 22), y: Math.round(to.y + (hash(r.id, i) - 0.5) * 24) })).find((q) => this.f.open(q.x, q.y) && !seen(q.x, q.y, 14));
        if (!at) continue;
        this.f.place(r.id, at.x, at.y);
      }
      this.posts.set(r.id, post);
      return r;
    }
    return null;
  }

  private join(b: Body, side: Side, place: number, real: boolean): void {
    this.crew.set(b.id, { skin: b.skinIdx, side, place, real, at: -Infinity });
    this.tell(Rope.Hold, b.id, { to: side, tx: place });
  }

  private gather(clockSec: number): void {
    const late = clockSec - this.on!.go;
    for (const [id, h] of this.coming) {
      const b = this.f.at(id), to = this.where(h);
      if (b && Math.hypot(b.x - to.x, b.y - to.y) > (late > 0 ? 3 : 1.7) && late < 8) continue;
      this.coming.delete(id);
      this.f.dismiss(id);
      if (b && late < 8 && this.f.lift(id, true)) this.join(b, h.side, h.place, false);
      else this.back(id);
    }
  }

  private let(id: number, now: number): void {
    const h = this.crew.get(id);
    if (!h) return;
    this.tell(Rope.Let, id);
    this.crew.delete(id);
    if (!h.real) this.home(id, along(h.side * 4, -1.6), now);
  }

  /** On their feet, and where they came from if that is a place to keep. */
  private home(id: number, at: Spot, now: number): void {
    const spot = this.ashore(at);
    this.f.carry(id, spot.x, spot.y);
    this.f.drop(id);
    if (!this.posts.has(id)) return;
    this.f.coax(id, spot.x, spot.y - 6, 4);
    this.walking.set(id, now + WALK_OFF_MS);
  }

  private back(id: number): void {
    const post = this.posts.get(id);
    this.walking.delete(id);
    this.posts.delete(id);
    this.f.dismiss(id);
    if (post) this.f.place(id, post.x, post.y);
  }

  /** Dry land next to there. */
  private ashore(at: Spot): Spot {
    for (let r = 0; r < 5; r++) for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) {
      const x = Math.round(at.x) + dx, y = Math.round(at.y) + dy;
      if (Math.max(Math.abs(dx), Math.abs(dy)) === r && this.f.open(x, y)) return { x, y };
    }
    return at;
  }

  // ── What is asked for ──

  ask(w: Body, msg: ToyAsk, clockSec: number, now: number): void {
    if (!this.on || this.over) return;
    const mine = this.crew.get(w.id);
    if (msg.a === Rope.Let) return this.let(w.id, now);
    if (msg.a === Rope.Hold && !mine) {
      const d = (w.x - POND.x) * NORTH.x + (w.y - POND.y) * NORTH.y, side: Side = d < 0 ? -1 : 1;
      const past = Math.max(0, Math.abs(d) - ANCHOR - 1), aside = (w.x - POND.x) * NORTH.y - (w.y - POND.y) * NORTH.x;
      if (this.f.rides(w.id) || Math.hypot(past, aside) > REACH) return;
      // Whoever lives here can take a step back
      const front = [...this.crew].filter(([, h]) => h.side === side && !h.real).sort((a, b) => a[1].place - b[1].place)[0];
      let place = this.free(side);
      if (front && (place < 0 || front[1].place < place)) {
        const [id, h] = front, back = place;
        place = h.place;
        if (back < 0) this.let(id, now);
        else {
          h.place = back;
          this.tell(Rope.Hold, id, { to: side, tx: back });
        }
      }
      if (place >= 0) this.join(w, side, place, true);
    } else if (msg.a === Rope.Pull && mine && clockSec >= this.on.go + COUNT_SEC - 0.4) {
      const off = typeof msg.tx === "number" && Number.isFinite(msg.tx) ? Math.max(-BEAT, Math.min(BEAT, msg.tx)) : BEAT;
      const rest = (now - mine.at) / 1000;
      if (rest < 0.05) return;
      mine.at = now;
      const mates = [...this.crew.values()].filter((h) => h.real && h.side === mine.side).length;
      this.settle(clockSec);
      this.shove(mine.side * TAP * worth(off, rest) / mates, clockSec);
    }
  }

  /** The rope to where it is by now. */
  private settle(clockSec: number): void {
    const dt = clockSec - this.pAt;
    this.p = slide(this.p, this.v, dt);
    this.v *= Math.exp(-DRAG * dt);
    this.pAt = clockSec;
  }

  private shove(v: number, clockSec: number): void {
    this.v += v;
    this.tell(Rope.Pull, 0, { tx: Math.round(this.p * 1000) / 1000, ty: Math.round(this.v * 1000) / 1000, at: clockSec });
  }

  /** One row, all together, at their shout. */
  private heave(side: Side, n: number, sec: number, clockSec: number): void {
    // The first one only takes up the slack
    const luck = (hash(this.night * 7 + n, side + 5) - 0.5) * 0.3 - (side < 0 && n === 0 ? 0.5 : 0);
    // Now one side has the better of it, and now the other
    const tide = Math.sin(sec * 0.36 + hash(this.night, 9) * 6.3) * 0.26;
    this.settle(clockSec);
    let push = SHOVE * (1 + luck + side * tide) + side * (hash(this.night, 21) - 0.5) * NIGHT;
    // Whoever is about to lose finds something to dig their heels into
    const lead = this.p * side;
    if (sec < EARLY) push -= Math.max(0, lead - 0.2) * 0.75;
    else if (sec < LATE) push -= Math.max(0, lead - 0.33) * 0.3;
    else push += Math.sign(lead) * Math.min(0.36, (sec - LATE) * 0.03);
    this.shove(side * push, clockSec);
  }

  // ── Time ──

  tick(clockSec: number, now: number): void {
    for (const [id, until] of this.walking) if (now >= until) this.back(id);
    if (!this.on) {
      if (!this.season()) {
        this.kept = false;
        return;
      }
      const due = this.due(clockSec);
      if (due && due.night !== this.night && this.f.players().length > 0 && this.quiet()) this.come(due.night, due.left, clockSec);
      return;
    }
    if (this.over) return this.after(clockSec, now);
    this.call(clockSec, now);
    this.gather(clockSec);
    for (const [id, h] of this.crew) {
      if (!this.f.at(id)) this.crew.delete(id);
      else if (!h.real) {
        const at = this.where(h);
        this.f.carry(id, at.x, at.y);
      }
    }
    const sec = clockSec - this.on.go;
    for (const side of [-1, 1] as const) {
      const i = side < 0 ? 0 : 1;
      if (sec < shoutAt(side, this.shouts[i]!)) continue;
      this.heave(side, this.shouts[i]!++, sec, clockSec);
    }
    if (sec < COUNT_SEC) return;
    this.settle(clockSec);
    if (Math.abs(this.p) >= WIN || sec > LONGEST) this.finish(this.p < 0 ? -1 : 1, clockSec);
  }

  private finish(won: Side, clockSec: number): void {
    for (const id of this.coming.keys()) this.back(id);
    this.coming.clear();
    this.over = { at: clockSec, won, out: false };
    this.kept = won < 0;
    this.tell(Rope.Over, 0, { to: won, tx: Math.round(this.p * 100) / 100, at: clockSec });
  }

  private after(clockSec: number, now: number): void {
    const o = this.over!, sec = clockSec - o.at;
    if (sec >= OUT_SEC && !o.out) {
      o.out = true;
      this.release(now);
    }
    if (sec < END_SEC) return;
    this.on = this.over = null;
    this.tell(Rope.End, 0, { to: this.kept ? 1 : 0 });
  }

  /** Everybody has their legs back. Browsers see to their own. */
  private release(now: number): void {
    for (const [id, h] of this.crew) if (!h.real) this.home(id, along(h.side * (placeAt(h.place) + 0.4), sideOf(h.place) * 2.2), now);
    this.crew.clear();
  }

  greet(): ToyEvent[] {
    if (!this.on) return this.kept ? [this.event(Rope.Kept, 0)] : [];
    const out = [this.event(Rope.Come, SAKI_ID, { at: this.on.at, tx: this.on.go }), ...[...this.crew].map(([id, h]) => this.event(Rope.Hold, id, { to: h.side, tx: h.place }))];
    if (this.over) out.push(this.event(Rope.Over, 0, { to: this.over.won, tx: Math.round(this.p * 100) / 100, at: this.over.at }));
    else out.push(this.event(Rope.Pull, 0, { tx: this.p, ty: this.v, at: this.pAt }));
    return out;
  }

  emptied(): void {
    for (const id of this.coming.keys()) this.back(id);
    this.coming.clear();
    this.release(0);
    for (const id of this.walking.keys()) this.back(id);
    this.on = this.over = null;
    this.kept = false;
  }

  left(id: number, now: number): void {
    if (this.crew.get(id)?.real) this.let(id, now);
  }
}
