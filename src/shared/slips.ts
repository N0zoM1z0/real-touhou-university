/**
 * Ran's slips (`slips.ts`, 式神の札). Whoever wears one on the back is a shikigami of a very small kind: when *this*
 * happens, they do *that*. A slip is two small numbers and how many times it has been copied. The server says which of
 * them go off; it moves residents, and every browser moves its own player. What they do is what sets off the next one.
 */
import { BUS_COUNT, sampleBusAt } from "./bus_schedule";
import { type Body, type CampusField, hash, tenth } from "./field";
import { Dir } from "./protocol";
import { GEYSER_BLOW, geyserAt, type ToyAsk, type ToyEvent } from "./toys";

export enum When {
  Bumped = 0,
  Noise = 1,
  Still = 2,
  Greeted = 3,
  Magic = 4,
}
export enum Do {
  Hop = 0,
  Bow = 1,
  Turn = 2,
  Walk = 3,
  Sneeze = 4,
  Copy = 5,
}
export const WHENS = ["bumped", "it is loud", "standing still", "greeted", "there is magic"] as const;
export const DOS = ["hop", "bow", "turn round", "three steps", "sneeze", "pass it on"] as const;

/** One whom nobody ever notices, and two who sit on their own roofs. */
export const NO_BACK: ReadonlySet<string> = new Set(["koishi", "marisa", "aya"]);

export enum Slip {
  /** Asked: brush one, `to` is its `code`. */
  Take = 1,
  /** Told: what `id` has in their hand, in `list`. */
  Hand = 2,
  /** Asked: onto the back of `to`. Told: number `tx`, which says `ty`, is on `to` until `at`. `id` did it, or a slip on their back. */
  Stick = 3,
  /** Asked: off the back of `to`, and into our hand. */
  Peel = 4,
  /** Asked: we are wet through. */
  Wash = 5,
  /** Asked: away with all that is in our hand. */
  Drop = 6,
  /** Asked and told: `id` is after what is on their own back. */
  Reach = 7,
  /** Told: number `tx` on `id` goes off, and does `ty`. `to` is how many steps, or who gets the copy. */
  Fire = 8,
  /** Told: number `tx` has come off `id`. `to` is a `Gone`. */
  Off = 9,
  /** Told: Ran is here since `at` to collect all `to` of them. `id` is hers, or 0 if only her sleeves could come. */
  Sigh = 10,
  /** Told: `id` tried it on `to`, who wrote it. */
  Caught = 11,
  /** To whoever asked: not on `to`, not now. */
  Not = 12,
}
export enum Gone {
  Late = 0,
  Peeled = 1,
  Wet = 2,
}

/** On the grass between the dragon and the bamboo, beside the village road. She stands behind it. */
export const SLIP_TABLE = { x: 15, y: -5 } as const;
export const RAN_SPOT = { x: 15, y: -4 } as const;
export const SLIP_REACH = 1.6;
export const STICK_REACH = 1.8;
export const HAND_MAX = 4;
export const BACK_MAX = 3;
export const LIFE_SEC = 60;
/** It lights up, and then it does it. */
export const LEAD_MS = 340;
const REST_MS = 1200;
/** From one slip on a back to the next. */
const NEXT_MS = 1000;
const STILL_MS = 3000;
/** Copies of one slip, and slips on the whole campus, before she has to be told. */
export const COPIES = 6;
export const MOST = 16;
/** So many a second, all over the campus. */
const RATE = 8;
const PEACE_MS = 25_000;
const SLACK = 0.8;

/** How far each of them carries, in tiles, and how long it takes to get there, in ms for each. */
const EAR: Readonly<Record<When, readonly [number, number]>> = {
  [When.Bumped]: [0, 0], [When.Noise]: [9, 45], [When.Still]: [0, 0], [When.Greeted]: [2.7, 130], [When.Magic]: [7, 60],
};
const SNEEZE_EAR = 5;
const TOUCH = 1.2;
const APART = 1.6;
const COPY_REACH = 2.7;
/** Nobody next to them? Then they go and find somebody. */
const SEEK_REACH = 9;
const SEEK_MS = 7000;

/** What it does, in ms after it has lit up, before others notice. */
const TELLS: Readonly<Record<Do, number>> = { [Do.Hop]: 560, [Do.Bow]: 260, [Do.Turn]: 0, [Do.Walk]: 0, [Do.Sneeze]: 520, [Do.Copy]: 260 };
export const STEP_MS = 330;
export const STEPS = 3;

/** How far along somebody is, in tiles, who puts one foot down at a time. */
export function strideAt(ms: number, steps: number): number {
  const n = Math.floor(ms / STEP_MS);
  if (n >= steps) return steps;
  const u = Math.max(0, Math.min(1, (ms / STEP_MS - n) / 0.7));
  return n + u * u * (3 - 2 * u);
}

export const AHEAD: Readonly<Record<Dir, readonly [number, number]>> = { [Dir.Down]: [0, -1], [Dir.Left]: [-1, 0], [Dir.Right]: [1, 0], [Dir.Up]: [0, 1] };
export const BACK: Readonly<Record<Dir, Dir>> = { [Dir.Down]: Dir.Up, [Dir.Up]: Dir.Down, [Dir.Left]: Dir.Right, [Dir.Right]: Dir.Left };

export interface Strip {
  when: When;
  act: Do;
  /** Copied this many times: the ink gets thinner. */
  gen: number;
  /** Chen's own hand. One stroke is wrong, and it does the next thing down the list. */
  slant: boolean;
}

export const codeOf = (s: Strip): number => s.when | (s.act << 3) | (Math.min(31, s.gen) << 6) | (s.slant ? 2048 : 0);

/** Null for anything that is not a slip. */
export function stripOf(code: unknown): Strip | null {
  if (typeof code !== "number" || !Number.isInteger(code) || code < 0 || code > 4095) return null;
  const when = code & 7, act = (code >> 3) & 7;
  return when >= WHENS.length || act >= DOS.length ? null : { when, act, gen: (code >> 6) & 31, slant: code >= 2048 };
}

/** What it really does. */
export const doneBy = (s: Strip): Do => (s.slant && s.act !== Do.Copy ? (s.act + 1) % Do.Copy : s.act);
export const readOut = (s: Strip): string => `When ${WHENS[s.when]}, ${DOS[s.act]}`;

/** Buses hoot as they pull out. Both sides of the wire ask this, and hear the same ones. */
export class Hooting {
  private readonly at: boolean[] = [];

  /** Where one has just pulled out. */
  tick(clockSec: number): Array<{ x: number; y: number }> {
    const out: Array<{ x: number; y: number }> = [];
    for (let i = 0; i < BUS_COUNT; i++) {
      const b = sampleBusAt(clockSec, i), stands = b.atStopId !== null;
      if (this.at[i] && !stands) out.push({ x: b.x, y: b.y });
      this.at[i] = stands;
    }
    return out;
  }
}

/** What Ran does, in seconds since she was called: she comes, she sighs, they fly, she counts them, she goes. */
export const COMES_SEC = 0.8;
export const CALLS_SEC = 2.4;
export const FLY_SEC = 2.4;
export const COUNTS_SEC = CALLS_SEC + FLY_SEC;
export const SIGH_SEC = COUNTS_SEC + 3.2;

interface Worn extends Strip {
  n: number;
  /** Whose doing it is, and which slip it was once copied from. */
  by: number;
  root: number;
  until: number;
  firedAt: number;
}
interface Later {
  at: number;
  run(now: number): void;
}
interface Stride {
  x: number;
  y: number;
  dir: Dir;
  steps: number;
  since: number;
}

/** Where the geyser comes out, which is wet. */
const VENT = { x: -35, y: -24 };
const CHEN_FIRST_MS = 70_000;
const CHEN_REST_MS = 210_000;
const CHEN_SEES = 18;

export class Slips {
  readonly hands = new Map<number, Strip[]>();
  readonly backs = new Map<number, Worn[]>();
  private readonly copies = new Map<number, number>();
  private readonly peace = new Map<string, number>();
  private readonly heard = new Map<number, number>();
  /** Where whoever has one for standing still was last seen moving. */
  private readonly still = new Map<number, { x: number; y: number; since: number }>();
  private readonly touching = new Map<number, Set<number>>();
  private readonly strides = new Map<number, Stride>();
  /** Residents on the way to somebody with a copy. */
  private readonly errands = new Map<number, { to: number; s: Worn; until: number }>();
  /** Those with a post, where it is, and when they remember it. */
  private readonly strayed = new Map<number, { x: number; y: number; at: number; walking: boolean }>();
  /** Which way they used to look, and which way they have been turned. */
  private readonly turned = new Map<number, { was: Dir; dir: Dir; at: number }>();
  /** Those who can go home. */
  private readonly folk = new Set<number>();
  private readonly hooting = new Hooting();
  private later: Later[] = [];
  private made = 1;
  private budget = RATE;
  private lookAt = 0;
  private sigh: { id: number; since: number; at: number; x: number; y: number; all: number; from: { x: number; y: number } | null; here: boolean } | null = null;
  private ran = { id: 0, until: 0, rest: 0, there: false };
  private chen: { id: number; to: number; until: number; done: boolean } | null = null;
  private chenAt = 0;

  constructor(private readonly f: CampusField) {}

  get busy(): boolean {
    return this.sigh !== null;
  }

  private tell(a: Slip, at: { x: number; y: number }, id: number, more: Partial<ToyEvent> = {}): void {
    this.f.tell({ k: "slip", id, skin: this.f.at(id)?.skinIdx ?? 0, x: tenth(at.x), y: tenth(at.y), a, ...more });
  }

  private real(id: number): boolean {
    return this.f.players().some((p) => p.id === id);
  }

  private spared(b: Body): boolean {
    const char = this.real(b.id) ? "" : this.f.charOf(b.id);
    return char === "ran" || NO_BACK.has(char);
  }

  private inHand(w: Body): void {
    const hand = this.hands.get(w.id) ?? [];
    if (hand.length === 0) this.hands.delete(w.id);
    this.tell(Slip.Hand, w, w.id, { list: hand.map(codeOf) });
  }

  // ── What people ask for ──

  ask(w: Body, msg: ToyAsk, clockSec: number, now: number): void {
    if (now - (this.heard.get(w.id) ?? -Infinity) < 160) return;
    this.heard.set(w.id, now);
    const hand = this.hands.get(w.id) ?? [], to = typeof msg.to === "number" ? msg.to | 0 : 0;
    if (msg.a === Slip.Take) {
      const s = stripOf(msg.to);
      if (!s || hand.length >= HAND_MAX || Math.hypot(w.x - SLIP_TABLE.x, w.y - SLIP_TABLE.y) > SLIP_REACH + SLACK) return;
      hand.push({ when: s.when, act: s.act, gen: 0, slant: false });
      this.hands.set(w.id, hand);
      this.inHand(w);
    } else if (msg.a === Slip.Drop && hand.length > 0) {
      hand.length = 0;
      this.inHand(w);
    } else if (msg.a === Slip.Stick && hand.length > 0) {
      const b = this.f.at(to);
      if (!b || b.id === w.id || Math.hypot(b.x - w.x, b.y - w.y) > STICK_REACH + SLACK) return;
      if (!this.real(b.id) && this.f.charOf(b.id) === "ran") {
        this.tell(Slip.Caught, b, w.id, { to: b.id, ty: codeOf(hand.shift()!) });
        this.inHand(w);
      } else if (!this.stick(b, hand[0]!, w.id, 0, w.id, clockSec, now)) this.f.whisper(w.id, { k: "slip", id: w.id, skin: 0, x: tenth(b.x), y: tenth(b.y), a: Slip.Not, to: b.id });
      else {
        hand.shift();
        this.inHand(w);
      }
    } else if (msg.a === Slip.Peel && hand.length < HAND_MAX && !this.sigh) {
      const b = this.f.at(to), s = b && this.backs.get(b.id)?.at(-1);
      if (!b || !s || b.id === w.id || Math.hypot(b.x - w.x, b.y - w.y) > STICK_REACH + SLACK) return;
      hand.push({ when: s.when, act: s.act, gen: s.gen, slant: s.slant });
      this.hands.set(w.id, hand);
      this.off(b.id, s, Gone.Peeled, now);
      this.inHand(w);
    } else if (msg.a === Slip.Wash) this.wash(w.id, now);
    else if (msg.a === Slip.Reach && this.backs.has(w.id)) this.tell(Slip.Reach, w, w.id);
  }

  /** Onto that back, if there is room on it and they have not just been through this. */
  stick(b: Body, s: Strip, by: number, root: number, hand: number, clockSec: number, now: number): boolean {
    const worn = this.backs.get(b.id) ?? [];
    if (this.sigh || worn.length >= BACK_MAX || this.f.rides(b.id) || this.spared(b) || now < (this.peace.get(`${b.id}:${by}`) ?? -Infinity)) return false;
    const n = this.made++;
    worn.push({ when: s.when, act: s.act, gen: s.gen, slant: s.slant, n, by, root: root || n, until: now + LIFE_SEC * 1000, firedAt: -Infinity });
    this.backs.set(b.id, worn);
    if (this.real(b.id)) this.folk.add(b.id);
    this.still.set(b.id, { x: b.x, y: b.y, since: now });
    // Whoever is standing there already has not bumped into anybody
    if (!this.touching.has(b.id)) this.touching.set(b.id, new Set(this.f.near(b.x, b.y, APART).map((o) => o.id)));
    this.tell(Slip.Stick, b, hand, { to: b.id, tx: n, ty: codeOf(s), at: clockSec + LIFE_SEC });
    if (this.all >= MOST) this.call(b, clockSec, now);
    return true;
  }

  get all(): number {
    let n = 0;
    for (const w of this.backs.values()) n += w.length;
    return n;
  }

  private off(id: number, s: Worn, how: Gone, now: number): void {
    const worn = this.backs.get(id);
    if (!worn?.includes(s)) return;
    worn.splice(worn.indexOf(s), 1);
    if (this.folk.has(id) && !worn.some((o) => o.by === s.by)) this.peace.set(`${id}:${s.by}`, now + PEACE_MS);
    if (worn.length === 0) this.bare(id);
    this.tell(Slip.Off, this.f.at(id) ?? { x: 0, y: 0 }, id, { tx: s.n, to: how });
  }

  /** Nothing left on this back: they look where they always looked. */
  private bare(id: number): void {
    this.backs.delete(id);
    this.still.delete(id);
    this.touching.delete(id);
    this.folk.delete(id);
    const t = this.turned.get(id);
    if (t && this.f.at(id) && this.f.posted(id)) this.f.face(id, t.was);
    this.turned.delete(id);
  }

  private wash(id: number, now: number): void {
    for (const s of [...(this.backs.get(id) ?? [])]) if (!this.sigh) this.off(id, s, Gone.Wet, now);
  }

  // ── When ──

  /** Something has happened at x, y, and `id` did it. */
  notice(when: When, x: number, y: number, id: number, now: number, ear = EAR[when][0]): void {
    if (this.sigh) return;
    for (const w of this.backs.keys()) {
      const b = w === id ? null : this.f.at(w);
      const d = b ? Math.hypot(b.x - x, b.y - y) : Infinity;
      if (d <= ear) this.set(w, when, now + d * EAR[when][1]);
    }
  }

  /** It has happened to `id`, and to nobody else. */
  nudge(id: number, when: When, now: number): void {
    if (!this.sigh) this.set(id, when, now);
  }

  /** Every slip on this back that has been waiting for it, one after the other. */
  private set(id: number, when: When, at: number): void {
    let n = 0;
    for (const s of this.backs.get(id) ?? []) {
      if (s.when !== when || at - s.firedAt < REST_MS) continue;
      s.firedAt = at + n * NEXT_MS;
      this.later.push({ at: s.firedAt, run: (now) => this.fire(id, s, now) });
      n++;
    }
  }

  // ── What ──

  private fire(id: number, s: Worn, now: number): void {
    const b = this.f.at(id);
    if (!b || !this.backs.get(id)?.includes(s) || this.f.rides(id) || this.budget < 1) return;
    this.budget--;
    const act = doneBy(s), to = act === Do.Copy ? this.nearest(b, s, now) : null;
    if (act === Do.Copy && !to) return this.seek(b, s, now);
    const dir = this.looks(b), way = act === Do.Walk ? this.path(b, dir) : null;
    this.tell(Slip.Fire, b, id, { tx: s.n, ty: act, to: to?.id ?? way?.steps ?? 0 });
    this.later.push({ at: now + LEAD_MS + TELLS[act], run: (then) => this.did(id, s, act, way, to?.id ?? 0, then) });
  }

  /** Nobody within reach. A resident goes and gets somebody; a player has better things to do. */
  private seek(b: Body, s: Worn, now: number): void {
    const o = this.real(b.id) || this.errands.has(b.id) || !this.f.free().some((r) => r.id === b.id) ? null : this.nearest(b, s, now, SEEK_REACH);
    if (!o) return;
    this.errands.set(b.id, { to: o.id, s, until: now + SEEK_MS });
    this.f.send(b.id, o.x, o.y, 2.6);
  }

  private bring(now: number): void {
    for (const [id, e] of this.errands) {
      const b = this.f.at(id), o = this.f.at(e.to), d = b && o ? Math.hypot(b.x - o.x, b.y - o.y) : Infinity;
      const over = !b || !o || now >= e.until || !this.backs.get(id)?.includes(e.s);
      if (!over && d > 1.7) {
        this.f.send(id, o.x, o.y, 2.6);
        continue;
      }
      this.errands.delete(id);
      this.f.dismiss(id);
      if (!over) this.fire(id, e.s, now);
    }
  }

  private looks(b: Body): Dir {
    return this.turned.get(b.id)?.dir ?? b.dir ?? Dir.Down;
  }

  private did(id: number, s: Worn, act: Do, way: { steps: number; into: number } | null, to: number, now: number): void {
    const b = this.f.at(id);
    if (!b || this.sigh) return;
    // Down again, and on somebody's toes
    if (act === Do.Hop) for (const o of this.f.near(b.x, b.y, TOUCH)) if (o.id !== id) this.set(o.id, When.Bumped, now);
    if (act === Do.Bow) this.notice(When.Greeted, b.x, b.y, id, now);
    if (act === Do.Turn && !this.real(id)) {
      const dir = BACK[this.looks(b)];
      this.turned.set(id, { was: this.turned.get(id)?.was ?? b.dir ?? Dir.Down, dir, at: now });
      this.f.face(id, dir);
    }
    if (act === Do.Walk && way) this.walk(b, way, now);
    if (act === Do.Sneeze) {
      const [dx, dy] = AHEAD[this.looks(b)];
      this.notice(When.Noise, b.x, b.y, id, now, SNEEZE_EAR);
      for (const o of this.f.near(b.x + dx, b.y + dy, 0.8)) if (o.id !== id) this.set(o.id, When.Bumped, now);
    }
    const c = act === Do.Copy ? this.f.at(to) : null;
    if (!c || !this.backs.get(id)?.includes(s)) return;
    const clockSec = this.clock + (now - this.clockAt) / 1000;
    if (!this.stick(c, { ...s, gen: s.gen + 1 }, s.by, s.root, id, clockSec, now)) return;
    const n = (this.copies.get(s.root) ?? 0) + 1;
    this.copies.set(s.root, n);
    if (n >= COPIES) this.call(c, clockSec, now);
  }

  private clock = 0;
  private clockAt = 0;

  /** Whoever is closest and has not got this one. */
  private nearest(b: Body, s: Worn, now: number, reach = COPY_REACH): Body | null {
    let best: Body | null = null, near = reach;
    for (const o of this.f.near(b.x, b.y, reach)) {
      const d = Math.hypot(o.x - b.x, o.y - b.y), worn = this.backs.get(o.id);
      if (o.id === b.id || d >= near || (worn && (worn.length >= BACK_MAX || worn.some((q) => q.when === s.when && q.act === s.act))) || this.f.rides(o.id) || this.spared(o) || now < (this.peace.get(`${o.id}:${s.by}`) ?? -Infinity)) continue;
      near = d;
      best = o;
    }
    return best;
  }

  /** How many steps there are ahead, and who is at the end of them. */
  private path(b: Body, dir: Dir): { steps: number; into: number } {
    const [dx, dy] = AHEAD[dir], x = Math.round(b.x), y = Math.round(b.y);
    for (let n = 1; n <= STEPS; n++) {
      const o = this.f.near(x + dx * n, y + dy * n, 0.75).find((q) => q.id !== b.id);
      if (o) return { steps: n - 1, into: o.id };
      if (!this.f.open(x + dx * n, y + dy * n)) return { steps: n - 1, into: 0 };
    }
    return { steps: STEPS, into: 0 };
  }

  /** Residents only: a browser walks its own player. */
  private walk(b: Body, way: { steps: number; into: number }, now: number): void {
    const { steps, into } = way, end = now + steps * STEP_MS;
    if (into) this.later.push({ at: end, run: (then) => this.set(into, When.Bumped, then) });
    if (steps === 0 || this.real(b.id) || this.strides.has(b.id) || !this.f.lift(b.id, true)) return;
    if (this.f.posted(b.id) && !this.strayed.has(b.id)) this.strayed.set(b.id, { x: b.x, y: b.y, at: Infinity, walking: false });
    this.strides.set(b.id, { x: b.x, y: b.y, dir: this.looks(b), steps, since: now });
  }

  private stride(id: number, s: Stride, now: number): void {
    const [dx, dy] = AHEAD[s.dir], d = strideAt(now - s.since, s.steps);
    if (this.f.at(id)) {
      this.f.carry(id, s.x + dx * d, s.y + dy * d);
      if (d < s.steps) return;
    }
    this.strides.delete(id);
    this.f.drop(id);
    const home = this.strayed.get(id);
    if (home) home.at = now + 7000;
  }

  // ── Ran ──

  /** There are too many of them. She comes for all of them, to where it is worst. */
  private call(near: { x: number; y: number }, clockSec: number, now: number): void {
    if (this.sigh) return;
    const at = this.ground(near) ?? { x: Math.round(near.x), y: Math.round(near.y) };
    if (this.ran.id) this.f.dismiss(this.ran.id);
    this.ran = { id: 0, until: 0, rest: now + 60_000, there: false };
    const r = this.f.find("ran") ?? this.f.fetch("ran");
    const from = r && { x: r.x, y: r.y }, id = r && this.f.lift(r.id, true) ? r.id : 0;
    this.sigh = { id, since: now, at: clockSec, ...at, all: this.all, from, here: false };
    this.later = [];
    this.tell(Slip.Sigh, at, id, { at: clockSec, to: this.all });
  }

  /** Beside them, or better in front of them, where there is room for sleeves. */
  private ground(p: { x: number; y: number }): { x: number; y: number } | null {
    let best: { x: number; y: number } | null = null, most = -Infinity;
    const far = (x: number, y: number) => this.f.players().reduce((d, o) => Math.min(d, Math.hypot(o.x - x, o.y - y)), 12);
    for (const r of [2, 3]) for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2, x = Math.round(p.x + Math.cos(a) * r), y = Math.round(p.y + Math.sin(a) * r);
      if (!this.f.open(x, y)) continue;
      const room = this.f.near(x, y, 1.7).reduce((d, o) => Math.min(d, Math.hypot(o.x - x, o.y - y)), 1.7) + (y < p.y ? 0.3 : 0) - far(x, y) * 0.15;
      if (room <= most) continue;
      most = room;
      best = { x, y };
    }
    return best;
  }

  private collect(now: number): void {
    const s = this.sigh!, sec = (now - s.since) / 1000;
    if (s.id && !s.here && sec >= COMES_SEC) {
      s.here = true;
      this.f.carry(s.id, s.x, s.y);
      this.f.face(s.id, Dir.Down);
    }
    if (sec >= COUNTS_SEC && this.backs.size > 0) {
      for (const id of [...this.backs.keys()]) {
        if (this.folk.has(id)) for (const w of this.backs.get(id)!) this.peace.set(`${id}:${w.by}`, now + PEACE_MS);
        this.bare(id);
      }
      this.copies.clear();
    }
    if (sec < SIGH_SEC) return;
    if (s.id) this.home();
    this.sigh = null;
  }

  private home(): void {
    const s = this.sigh!;
    if (!s.id || !this.f.at(s.id)) return;
    if (s.from) this.f.carry(s.id, s.from.x, s.from.y);
    this.f.drop(s.id);
  }

  /** She likes to be there when somebody comes for paper. */
  private mind(now: number): void {
    const r = this.ran, guest = this.f.players().some((p) => Math.hypot(p.x - SLIP_TABLE.x, p.y - SLIP_TABLE.y) < 13);
    if (!r.id) {
      if (!guest || now < r.rest) return;
      const her = this.f.free().find((q) => q.charId === "ran");
      r.rest = now + 4000;
      if (!her || Math.hypot(her.x - RAN_SPOT.x, her.y - RAN_SPOT.y) > 34) return;
      this.ran = { id: her.id, until: now + 90_000, rest: now, there: false };
      this.f.send(her.id, RAN_SPOT.x, RAN_SPOT.y, 2.6);
      return;
    }
    const b = this.f.at(r.id);
    if (b && !r.there && Math.hypot(b.x - RAN_SPOT.x, b.y - RAN_SPOT.y) < 0.2) {
      r.there = true;
      r.until = now + 80_000;
      this.f.face(r.id, Dir.Down);
    }
    if (b && now < r.until && (guest || !r.there)) return;
    this.f.dismiss(r.id);
    this.ran = { id: 0, until: 0, rest: now + 45_000, there: false };
  }

  // ── Chen ──

  /** Now and then she brings one of her own, and puts it on somebody who is not looking. */
  private sneak(clockSec: number, now: number): void {
    const c = this.chen;
    if (!c) {
      if (this.chenAt === 0) this.chenAt = now + CHEN_FIRST_MS;
      if (now < this.chenAt || this.sigh) return;
      this.chenAt = now + 9000;
      const her = this.f.free().find((q) => q.charId === "chen");
      const who = her && this.f.players().filter((p) => !this.backs.has(p.id) && !this.f.rides(p.id) && !this.hands.has(p.id) && now >= (this.peace.get(`${p.id}:${her.id}`) ?? 0) && Math.hypot(p.x - her.x, p.y - her.y) < CHEN_SEES);
      if (her && who?.length) this.chen = { id: her.id, to: who[Math.floor(hash(her.id, Math.floor(now)) * who.length)]!.id, until: now + 14_000, done: false };
      return;
    }
    const b = this.f.at(c.id), p = this.f.at(c.to);
    if (!b || !p || now >= c.until) {
      if (b) this.f.dismiss(c.id);
      this.chen = null;
      this.chenAt = now + (c.done ? CHEN_REST_MS : 20_000);
      return;
    }
    if (c.done) return;
    if (Math.hypot(b.x - p.x, b.y - p.y) > 1.6) {
      const [dx, dy] = AHEAD[p.dir ?? Dir.Down];
      this.f.send(c.id, Math.round(p.x - dx), Math.round(p.y - dy), 4.6);
      return;
    }
    const h = (k: number) => hash(Math.floor(now / 10), k);
    const whens = [When.Noise, When.Greeted, When.Still, When.Bumped], acts = [Do.Hop, Do.Bow, Do.Turn, Do.Sneeze];
    c.done = this.stick(p, { when: whens[Math.floor(h(1) * 4)]!, act: acts[Math.floor(h(2) * 4)]!, gen: 0, slant: h(3) < 0.4 }, c.id, 0, c.id, clockSec, now);
    c.until = now + (c.done ? 3500 : 0);
    // And away, as if she had been going there all along
    this.f.send(c.id, Math.round(b.x + (b.x - p.x) * 5), Math.round(b.y + (b.y - p.y) * 5), 4.6);
  }

  // ── All of it ──

  tick(dt: number, clockSec: number, now: number): void {
    this.clock = clockSec;
    this.clockAt = now;
    this.budget = Math.min(RATE, this.budget + dt * RATE);
    for (const [id, s] of [...this.strides]) this.stride(id, s, now);
    if (this.sigh) this.collect(now);
    if (this.later.length > 0) {
      const due = this.later.filter((l) => now >= l.at);
      this.later = this.later.filter((l) => now < l.at);
      for (const l of due) l.run(now);
    }
    for (const at of this.hooting.tick(clockSec)) this.notice(When.Noise, at.x, at.y, 0, now);
    if (now < this.lookAt) return;
    this.lookAt = now + 100;
    this.look(clockSec, now);
    this.bring(now);
    this.mind(now);
    this.sneak(clockSec, now);
    this.lead(now);
  }

  private look(clockSec: number, now: number): void {
    const blows = geyserAt(clockSec).since < GEYSER_BLOW;
    for (const id of this.hands.keys()) if (!this.f.at(id)) this.hands.delete(id);
    if (this.sigh) return;
    for (const [id, worn] of [...this.backs]) {
      const b = this.f.at(id);
      for (const s of [...worn]) if (now >= s.until) this.off(id, s, Gone.Late, now);
      // On a bus one keeps it. Behind a door one does not
      if (!b) {
        if (this.folk.has(id)) for (const s of [...worn]) this.off(id, s, Gone.Late, now);
        continue;
      }
      if (this.f.wet(Math.round(b.x), Math.round(b.y)) || (blows && Math.hypot(b.x - VENT.x, b.y - VENT.y) < 2)) {
        this.wash(id, now);
        continue;
      }
      const at = this.still.get(id);
      if (at && Math.hypot(b.x - at.x, b.y - at.y) > 0.15) Object.assign(at, { x: b.x, y: b.y, since: now });
      else if (at && now - at.since >= STILL_MS) {
        at.since = now;
        this.set(id, When.Still, now);
      }
      const near = this.f.near(b.x, b.y, APART), was = this.touching.get(id);
      if (!was) continue;
      for (const o of was) if (!near.some((q) => q.id === o)) was.delete(o);
      for (const o of near) if (o.id !== id && !was.has(o.id) && Math.hypot(o.x - b.x, o.y - b.y) <= TOUCH) {
        was.add(o.id);
        this.set(id, When.Bumped, now);
      }
    }
  }

  /** Everybody with a post back to it. */
  private lead(now: number): void {
    for (const [id, s] of this.strayed) {
      if (this.strides.has(id) || now < s.at) continue;
      const b = this.f.at(id);
      if (!b) this.strayed.delete(id);
      else if (Math.hypot(b.x - s.x, b.y - s.y) < 0.7) {
        this.strayed.delete(id);
        this.f.dismiss(id);
      } else if (!s.walking || now > s.at + 5000) {
        s.walking = this.f.coax(id, s.x, s.y, 1.2);
        s.at = now + 400;
      }
    }
  }

  greet(clockSec: number, now: number): ToyEvent[] {
    const out: ToyEvent[] = [];
    for (const [id, list] of this.hands) out.push({ k: "slip", id, skin: 0, x: 0, y: 0, a: Slip.Hand, list: list.map(codeOf) });
    for (const [id, worn] of this.backs) for (const s of worn) out.push({ k: "slip", id: 0, skin: 0, x: 0, y: 0, a: Slip.Stick, to: id, tx: s.n, ty: codeOf(s), at: clockSec + (s.until - now) / 1000 });
    const g = this.sigh;
    if (g) out.push({ k: "slip", id: g.id, skin: 0, x: g.x, y: g.y, a: Slip.Sigh, at: g.at, to: g.all });
    return out;
  }

  emptied(): void {
    for (const id of this.strides.keys()) if (this.f.at(id)) this.f.drop(id);
    for (const [id, s] of this.strayed) {
      if (this.f.at(id)) this.f.place(id, s.x, s.y);
      this.f.dismiss(id);
    }
    for (const id of [...this.backs.keys()]) this.bare(id);
    if (this.sigh) this.home();
    if (this.ran.id) this.f.dismiss(this.ran.id);
    if (this.chen) this.f.dismiss(this.chen.id);
    for (const id of this.errands.keys()) this.f.dismiss(id);
    this.sigh = this.chen = null;
    this.ran = { id: 0, until: 0, rest: 0, there: false };
    this.chenAt = 0;
    this.later = [];
    for (const m of [this.hands, this.copies, this.peace, this.heard, this.strides, this.strayed, this.errands]) m.clear();
  }

  left(id: number): void {
    this.hands.delete(id);
    this.heard.delete(id);
    if (this.backs.has(id)) this.bare(id);
    for (const k of this.peace.keys()) if (k.startsWith(`${id}:`) || k.endsWith(`:${id}`)) this.peace.delete(k);
  }
}
