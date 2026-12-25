/**
 * First in line (`queue.ts`). At New Year there is a queue at the Hakurei Shrine, in single file, and nobody in it knows
 * what for. Whoever shoves passes it on: it goes up the line from back to back, and only the one in front moves, into the
 * box, over the roof or as far as the competition, by how many were behind it.
 */
import { campusMinute } from "./campus_clock";
import type { Body, CampusField } from "./field";
import { hash, tenth } from "./field";
import { NOODLE_FROM } from "./newyear";
import { Dir } from "./protocol";
import { onTheWay } from "./sweep";
import { Flight, flightShape, type ToyAsk, type ToyEvent } from "./toys";
import { landing } from "./whip";

export enum Queue {
  /** Whoever is in front, on. Told: `id`, from place `to`, at `at`. */
  Shove = 1,
  /** In front, feet apart. */
  Brace = 2,
  Out = 3,
  /** In `list`, the first in line first. None: it is over. */
  Line = 4,
  /** `id` has had enough of waiting. */
  Sleeves = 5,
  /** `id` is off: `to` says how (`Off`), and it ends at `tx`, `ty`. In `list`, how many were behind it, and who is there to say hello. */
  Off = 6,
  /** `id` stood fast, and it all goes back the way it came, to place `to`. */
  Back = 7,
  /** `id` cannot go in: there is somebody in it. */
  Full = 8,
  /** `id` has paid and goes. */
  Pay = 9,
}

export enum Off {
  Box = 1,
  Roof = 2,
  Moriya = 3,
  Backwards = 4,
}

interface Spot {
  readonly x: number;
  readonly y: number;
}

export const DONATIONS: Spot = { x: -25, y: -13 };
export const HEAD: Spot = { x: -25, y: -14 };
/** The path is only so long. */
export const PLACES = 12;
export const placeOf = (i: number): Spot => ({ x: HEAD.x, y: HEAD.y - i });

export const QUEUE_FROM = 7 * 60;
/** After that Reimu wants to go to the party. */
export const QUEUE_UNTIL = 20 * 60 + 50;

/** From one back to the next. */
export const STEP_SEC = 0.11;
/** On tiptoe, arms going round. Another shove that gets there in this time counts, too. */
export const TEETER_SEC = 0.55;
/** So long before it gets to them, and up to the last moment. */
const BRACE_MS = 650;
const BRACE_REST_MS = 1700;
const SHOVE_REST_MS = 1300;
export const SLEEVES_MS = 1500;
/** Head first, found, pulled out, shaken, put down. */
export const DUNK_SEC = 4.6;
export const OUT_OF_BOX: Spot = { x: -24, y: -14 };
const BEHIND: readonly Spot[] = [{ x: -29, y: -9 }, { x: -20, y: -10 }, { x: -30, y: -9 }, { x: -30, y: -8 }];
/** The other shrine, and where Sanae stands to say so. */
export const MORIYA: Spot = { x: 28, y: 15 };
export const WELCOME: Spot = { x: 29, y: 15 };

/** Where one ends up with so many behind it, oneself included. */
export const fate = (power: number): Off => (power >= 9 ? Off.Moriya : power >= 5 ? Off.Roof : Off.Box);

const FIRST = 3;
const MOST = 8;
/** They are wanted elsewhere of an evening. */
const EVENING = 5;
const NEAR = 24;
const GROW_MS = 9000;
const GONE_MS = 12_000;
const STILL_MS = 650;
const LATE_MS = 45_000;
const PAY_MS = 6500;
const REPEAT_MS = 4000;
const REST_MS = 5000;
const WALK = 2.6;

interface Member {
  id: number;
  skin: number;
  real: boolean;
  x: number;
  y: number;
  /** Out of place since. */
  astray: number;
  shovedAt: number;
}

export class FirstInLine {
  readonly line: Member[] = [];
  private open = false;
  private want = FIRST;
  private readonly coming = new Map<number, number>();
  private readonly air = new Map<number, number>();
  private box: { id: number; real: boolean; until: number } | null = null;
  private waves: Array<{ power: number; arrive: number }> = [];
  private hit: { at: number; power: number } | null = null;
  private rebound: { at: number; power: number } | null = null;
  private braced = { id: 0, at: -Infinity };
  private sleeves: { id: number; at: number } | null = null;
  private host: { id: number; until: number } | null = null;
  private readonly seen = new Map<number, { x: number; y: number; ox: number; oy: number; still: number; walked: boolean }>();
  private readonly rest = new Map<number, number>();
  private nearAt = 0;
  private growAt = 0;
  private firstAt = 0;
  private itchAt = 0;
  private toldAt = 0;
  private told = "";
  /** Who has been here before, and would notice. */
  private readonly known = new Set<number>();
  private n = 0;

  /** `calm`: nothing has got hold of the whole campus. */
  constructor(private readonly f: CampusField, private readonly on: () => boolean, private readonly calm: () => boolean = () => true) {}

  private ev(a: Queue, w: { id: number; skin: number }, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "queue", id: w.id, skin: w.skin, x: HEAD.x, y: HEAD.y - 3, a, ...more };
  }

  private luck(k: number): number {
    return hash(k, this.n++);
  }

  // ── Asked ──

  ask(w: Body, msg: ToyAsk, clockSec: number, now: number): void {
    if (!this.open) return;
    if (msg.a === Queue.Out) return this.leave(w.id, now);
    let i = this.line.findIndex((m) => m.id === w.id);
    if (msg.a === Queue.Shove) {
      if (i < 0 && this.atBack(w)) i = this.join(w, true);
      if (i > 0) this.shove(i, clockSec, now);
    } else if (msg.a === Queue.Brace && i === 0 && now - this.braced.at >= BRACE_REST_MS) {
      this.braced = { id: w.id, at: now };
      this.f.tell(this.ev(Queue.Brace, this.line[0]!));
    }
  }

  private shove(i: number, clockSec: number, now: number): void {
    const m = this.line[i]!;
    if (now - m.shovedAt < SHOVE_REST_MS) return;
    m.shovedAt = now;
    if (this.sleeves?.id === m.id) this.sleeves = null;
    this.waves.push({ power: i + 1, arrive: now + i * STEP_SEC * 1000 });
    this.f.tell(this.ev(Queue.Shove, m, { to: i, at: clockSec }));
  }

  // ── Who is in it ──

  /** While there is somebody in the box, the rest of them keep a step away from it. */
  private get gap(): number {
    return this.box ? 1 : 0;
  }

  private atBack(w: Body): boolean {
    const i = HEAD.y - w.y - this.gap;
    return Math.abs(w.x - HEAD.x) <= 0.6 && i > this.line.length - 0.5 && i < this.line.length + 1.6 && this.line.length < PLACES && !this.f.rides(w.id);
  }

  private join(b: Body, real: boolean): number {
    this.line.push({ id: b.id, skin: b.skinIdx, real, x: b.x, y: b.y, astray: 0, shovedAt: -Infinity });
    return this.line.length - 1;
  }

  private leave(id: number, now: number): void {
    const i = this.line.findIndex((m) => m.id === id);
    if (i < 0) return;
    const [m] = this.line.splice(i, 1);
    if (m!.real) this.rest.set(id, now + REST_MS);
    else this.f.drop(id);
    if (i === 0) this.front(now);
  }

  private front(now: number): void {
    this.firstAt = now;
    if (this.line[0]?.real) this.itchAt = now + 2600 + this.luck(7) * 3400;
  }

  private get lineEvent(): ToyEvent {
    return this.ev(Queue.Line, { id: 0, skin: 0 }, { list: this.line.map((m) => m.id) });
  }

  private get theirs(): number {
    return this.line.filter((m) => !m.real).length + this.coming.size + this.air.size + (this.box && !this.box.real ? 1 : 0);
  }

  /** `at once`: nobody has seen yet that they were not there. */
  private recruit(now: number, atOnce: boolean): boolean {
    const back = placeOf(this.line.length + this.gap), f = this.f;
    const sanae = f.find("sanae")?.id ?? 0, not = [sanae, ...this.coming.keys()];
    const far = (r: Spot) => Math.hypot(r.x - back.x, r.y - back.y), unseen = () => onTheWay(f, back, not, now + this.n++ * 1000);
    const r = atOnce ? unseen() : null;
    if (r && f.lift(r.id)) {
      f.carry(r.id, back.x, back.y);
      f.face(r.id, Dir.Up);
      this.join({ ...r, ...back }, false);
      return true;
    }
    const walks = f.free().filter((q) => !f.posted(q.id) && q.id !== sanae && far(q) < NEAR).sort((a, b) => far(a) - far(b))[0] ?? unseen();
    if (!walks) return false;
    this.back(walks.id, now);
    return true;
  }

  /** To the end of it, like everybody. */
  private back(id: number, now: number): void {
    const p = placeOf(Math.min(PLACES, this.line.length + this.gap));
    this.coming.set(id, now + LATE_MS);
    this.f.send(id, p.x, p.y, 4.4);
  }

  /** They have walked up to the end of it and stopped. */
  private waits(p: Body, now: number): boolean {
    return Boolean(this.seen.get(p.id)?.walked) && now >= (this.rest.get(p.id) ?? 0) && this.atBack(p) && !this.line.some((m) => m.id === p.id);
  }

  private gather(now: number): void {
    const here = this.f.players(), after = here.some((p) => this.waits(p, now));
    for (const [id, until] of [...this.coming]) {
      const r = this.f.at(id), p = placeOf(this.line.length + this.gap);
      if (r && now < until && this.line.length < PLACES) {
        if (after) continue;
        if (Math.hypot(r.x - p.x, r.y - p.y) > 1.7) {
          this.f.send(id, p.x, p.y, 4.4);
          continue;
        }
        this.f.dismiss(id);
        if (this.f.lift(id)) {
          this.f.face(id, Dir.Up);
          this.join(r, false);
        }
      } else this.f.dismiss(id);
      this.coming.delete(id);
    }
    for (const id of [...this.seen.keys()]) if (!here.some((p) => p.id === id)) this.seen.delete(id);
    for (const p of here) {
      if (Math.hypot(p.x - HEAD.x, p.y - HEAD.y) < 14) this.known.add(p.id);
      let s = this.seen.get(p.id);
      if (!s) this.seen.set(p.id, (s = { x: p.x, y: p.y, ox: p.x, oy: p.y, still: now, walked: false }));
      if (Math.hypot(p.x - s.x, p.y - s.y) > 0.05) Object.assign(s, { x: p.x, y: p.y, still: now });
      // People arrive on the campus just here, and have not lined up for anything yet
      if (Math.hypot(p.x - s.ox, p.y - s.oy) > 1.4) s.walked = true;
      const i = this.line.findIndex((m) => m.id === p.id), m = this.line[i];
      if (!m) {
        if (now - s.still > STILL_MS && this.waits(p, now) && this.f.at(p.id)) this.join(p, true);
        continue;
      }
      Object.assign(m, { x: p.x, y: p.y });
      const to = placeOf(i + this.gap), dy = Math.abs(p.y - to.y);
      m.astray = dy > 1.1 ? m.astray || now : 0;
      if (Math.abs(p.x - to.x) > 0.9 || dy > 4 || (m.astray && now - m.astray > 2500) || this.f.rides(p.id) || !this.f.at(p.id)) this.leave(p.id, now);
    }
    for (const m of [...this.line]) if (!m.real && !this.f.at(m.id)) this.leave(m.id, now);
    for (const m of [...this.line]) if (m.real && !here.some((p) => p.id === m.id)) this.leave(m.id, now);
  }

  /** One forward, and the next, and the next. */
  private shuffle(dt: number): void {
    this.line.forEach((m, i) => {
      if (m.real) return;
      const to = placeOf(i + this.gap), dx = to.x - m.x, dy = to.y - m.y, d = Math.hypot(dx, dy);
      const ahead = this.line[i - 1];
      if (d < 0.02 || (ahead && dy > 0 && ahead.y - m.y < 0.75)) return;
      const k = Math.min(1, (WALK * dt) / d);
      m.x += dx * k;
      m.y += dy * k;
      this.f.carry(m.id, m.x, m.y);
    });
  }

  // ── What goes through it ──

  private pass(clockSec: number, now: number): void {
    for (const w of this.waves.filter((v) => v.arrive <= now)) {
      if (this.hit) this.hit.power += w.power;
      else this.hit = { at: w.arrive + TEETER_SEC * 1000, power: w.power };
    }
    this.waves = this.waves.filter((v) => v.arrive > now);
    if (this.hit && now >= this.hit.at) {
      const { power } = this.hit, m = this.line[0];
      this.hit = null;
      if (m) this.arrives(m, power, clockSec, now);
    }
    if (this.rebound && now >= this.rebound.at) {
      const m = this.line[this.line.length - 1], { power } = this.rebound;
      this.rebound = null;
      if (m && this.line.length > 1) {
        const n = 3 + Math.min(5, Math.floor(power / 2)), way = this.luck(3) - 0.5;
        const to = fate(power) === Off.Moriya ? MORIYA : (landing(m.x, m.y, way * 1.6, -1, n, (x, y) => this.f.open(x, y)) ?? { x: HEAD.x - 1, y: m.y });
        this.send(m, to === MORIYA ? Off.Moriya : Off.Backwards, to, power, now);
      }
    }
  }

  private arrives(m: Member, power: number, clockSec: number, now: number): void {
    if (this.braced.id === m.id && now - this.braced.at <= BRACE_MS + TEETER_SEC * 1000) {
      const last = this.line.length - 1;
      this.f.tell(this.ev(Queue.Back, m, { to: last, at: clockSec }));
      this.rebound = { at: now + last * STEP_SEC * 1000, power };
      return;
    }
    const how = fate(power);
    if (how === Off.Box && this.box) return this.f.tell(this.ev(Queue.Full, m));
    this.send(m, how, how === Off.Box ? OUT_OF_BOX : how === Off.Roof ? (BEHIND.find((p, i) => this.f.open(p.x, p.y) && (i > 2 || this.luck(i) < 0.5)) ?? BEHIND[0]!) : MORIYA, power, now);
  }

  private send(m: Member, how: Off, to: Spot, power: number, now: number): void {
    const first = this.line[0] === m;
    this.line.splice(this.line.indexOf(m), 1);
    if (first) this.front(now);
    const hello = how === Off.Moriya ? this.welcome(m.id, now) : 0;
    this.f.tell(this.ev(Queue.Off, m, { x: tenth(m.x), y: tenth(m.y), to: how, tx: to.x, ty: to.y, list: [power, hello] }));
    if (how === Off.Box) this.box = { id: m.id, real: m.real, until: now + DUNK_SEC * 1000 };
    if (m.real) this.rest.set(m.id, now + REST_MS + (how === Off.Box ? DUNK_SEC * 1000 : 0));
    else if (how === Off.Box) this.f.carry(m.id, DONATIONS.x, DONATIONS.y);
    else {
      const flight = { k: "fly", id: m.id, skin: m.skin, x: tenth(m.x), y: tenth(m.y), tx: to.x, ty: to.y, a: Flight.Kick } as const;
      this.f.tell(flight);
      this.f.carry(m.id, to.x, to.y);
      this.air.set(m.id, now + flightShape(Flight.Kick, Math.hypot(to.x - m.x, to.y - m.y)).durMs + 400);
    }
    // That got rid of enough people for now
    if (how === Off.Moriya) this.want = FIRST;
    this.growAt = now + GROW_MS;
  }

  /** Sanae has seen somebody coming. */
  private welcome(id: number, now: number): number {
    if (this.host) return this.host.id;
    const s = this.f.fetch("sanae") ?? this.f.find("sanae");
    if (!s || s.id === id || this.f.posted(s.id) || this.coming.has(s.id) || !this.f.free().some((r) => r.id === s.id)) return 0;
    const seen = (p: Spot) => this.f.players().some((q) => Math.hypot(q.x - p.x, q.y - p.y) < 14);
    if (Math.hypot(s.x - WELCOME.x, s.y - WELCOME.y) > 5) {
      if (seen(s) || seen(WELCOME)) return 0;
      this.f.place(s.id, WELCOME.x, WELCOME.y);
    }
    this.f.send(s.id, WELCOME.x, WELCOME.y, 2);
    this.host = { id: s.id, until: now + 11_000 };
    return s.id;
  }

  private land(now: number): void {
    if (this.box && now >= this.box.until) {
      const b = this.box;
      this.box = null;
      if (!b.real && this.f.at(b.id)) {
        this.f.carry(b.id, OUT_OF_BOX.x, OUT_OF_BOX.y);
        this.f.drop(b.id);
        this.back(b.id, now);
      }
    }
    for (const [id, at] of [...this.air]) {
      if (now < at) continue;
      this.air.delete(id);
      this.f.drop(id);
      this.back(id, now);
    }
    if (this.host && now >= this.host.until) {
      this.f.dismiss(this.host.id);
      this.host = null;
    }
  }

  // ── People ──

  private itch(clockSec: number, now: number): void {
    const s = this.sleeves;
    if (s) {
      if (now < s.at) return;
      this.sleeves = null;
      const i = this.line.findIndex((m) => m.id === s.id);
      if (i > 0) this.shove(i, clockSec, now);
      return;
    }
    const first = this.line[0], busy = this.waves.length > 0 || this.hit !== null || this.rebound !== null;
    if (!first || busy) return;
    if (now >= this.itchAt && !this.box) {
      const who = this.line.filter((m, i) => !m.real && i > 0);
      this.itchAt = now + 9000 + this.luck(5) * 6000;
      const last = who[who.length - 1], one = this.luck(9) < 0.6 ? last : who[Math.floor(this.luck(11) * who.length)];
      if (one) {
        this.sleeves = { id: one.id, at: now + SLEEVES_MS };
        this.f.tell(this.ev(Queue.Sleeves, one));
      }
      return;
    }
    if (!first.real && this.line.length > 2 && now - this.firstAt > PAY_MS && !this.box) {
      this.f.tell(this.ev(Queue.Pay, first));
      this.line.shift();
      this.front(now);
      this.f.carry(first.id, HEAD.x - 1, HEAD.y);
      this.f.drop(first.id);
      this.back(first.id, now);
    }
  }

  tick(dt: number, clockSec: number, now: number): void {
    const m = campusMinute(clockSec), hours = this.on() && m >= QUEUE_FROM && m < QUEUE_UNTIL && this.calm();
    const about = hours && this.f.players().some((p) => Math.hypot(p.x - HEAD.x, p.y - (HEAD.y - 4)) < NEAR);
    if (about) this.nearAt = now;
    if (!this.open) {
      if (!about) return;
      this.open = true;
      this.want = FIRST;
      this.itchAt = now + 5000;
      this.growAt = now + GROW_MS;
      const fresh = this.f.players().every((p) => !this.known.has(p.id) || Math.hypot(p.x - HEAD.x, p.y - (HEAD.y - 4)) > 16);
      for (let i = 0; i < FIRST; i++) if (!this.recruit(now, fresh)) break;
      this.front(now);
    } else if (!hours || now - this.nearAt > GONE_MS) return this.close();
    this.land(now);
    this.gather(now);
    if (now >= this.growAt) {
      this.growAt = now + GROW_MS;
      const most = m >= NOODLE_FROM ? EVENING : MOST;
      this.want = Math.min(most, this.want + 1);
      while (this.theirs < this.want && this.line.length + this.coming.size < PLACES && this.recruit(now, false));
    }
    this.shuffle(Math.min(0.1, dt));
    this.itch(clockSec, now);
    this.pass(clockSec, now);
    const is = this.line.map((q) => q.id).join();
    if (is !== this.told || now - this.toldAt > REPEAT_MS) {
      this.told = is;
      this.toldAt = now;
      this.f.tell(this.lineEvent);
    }
  }

  /** Everybody may go. */
  private close(): void {
    if (!this.open) return;
    for (const m of this.line) if (!m.real) this.f.drop(m.id);
    for (const id of this.air.keys()) this.f.drop(id);
    if (this.box && !this.box.real) {
      this.f.carry(this.box.id, OUT_OF_BOX.x, OUT_OF_BOX.y);
      this.f.drop(this.box.id);
    }
    for (const id of this.coming.keys()) this.f.dismiss(id);
    if (this.host) this.f.dismiss(this.host.id);
    this.line.length = this.waves.length = 0;
    this.box = this.hit = this.rebound = this.sleeves = this.host = null;
    this.open = false;
    for (const c of [this.air, this.coming, this.rest]) c.clear();
    this.f.tell(this.lineEvent);
  }

  greet(): ToyEvent[] {
    return this.open ? [this.lineEvent] : [];
  }

  emptied(): void {
    this.close();
  }

  left(id: number): void {
    const i = this.line.findIndex((m) => m.id === id);
    if (i >= 0) this.line.splice(i, 1);
    if (this.box?.id === id) this.box = null;
    this.seen.delete(id);
    this.known.delete(id);
    this.rest.delete(id);
  }
}
