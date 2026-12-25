/**
 * Orin collects (`sweep.ts`). She comes with her barrow and calls. Everybody takes somebody by the hand, and somebody had
 * better have hold of the post. Then the whistle goes, nobody can move, and a small blue flame walks from hand to hand.
 * Whoever it gets to may stay. Everybody else is hers.
 */
import { campusDay, campusMinute } from "./campus_clock";
import { type Body, type CampusField, hash } from "./field";
import { longNight } from "./imperishable";
import { clockWaits } from "./needle";
import { Flight, type ToyAsk, type ToyEvent } from "./toys";

export const ORIN_ID = -46;
/** Nobody has this number, so the post may. */
export const POST_ID = 0;

export enum Sweep {
  /** Asked for: the whistle, please. Told: she is here since `at`. */
  Call = 1,
  /** `id` has hold of `to`. */
  Hold = 2,
  /** `id` has let go of `to`. Asked for with -1: of everybody. */
  Let = 3,
  /** At `at`. In `list`: how many are kept, then each of them and how far along, then who is not, how they look and where they land. */
  Whistle = 4,
  /** To one player: `to` people were behind that hand. */
  Blame = 5,
}

interface Spot {
  readonly x: number;
  readonly y: number;
}
export const SWEEP_POST: Spot = { x: -14, y: -22 };
export const RING = 6;
/** Where the barrow waits, and where Okuu's vent is. */
export const BARROW: Spot = { x: -18, y: -24 };
export const VENT: Spot = { x: -35, y: -24 };
export const CALL_SEC = 14;
export const HAND_REACH = 1.6;
/** An arm, and an arm that comes off. */
export const ARM = 1.25;
export const TEAR = 3.1;
/** So long in the ring, and one is part of it. */
export const JOINED_SEC = 4;
const LOCALS = 9;
const COMES_FROM = 24;
/** Only for somebody who is as good as there. Everybody arrives on the campus just out of her sight. */
const SEEN = 7;
const REST_MS = 22_000;
const LATE_MIN = 120;
const HAND_MS = 260;
const RUN = 3.3;
const APART = 0.92;
const HUDDLE = 2.4;
const KOISHI_SEC = 3.6;
const BLAME_MS = 4000;

/** Seconds from the whistle, for so many hands in a row and so many who hold none of them. */
export function schedule(deep: number, lost: number) {
  const flame = 1.2, dark = flame + deep * HOP_SEC + 0.5, sweep = dark + 1.3, swept = sweep + (lost ? lost * EACH_SEC + 0.7 : 0);
  const off = swept + 0.5, tip = off + RUN_SEC, up = tip + 0.9;
  return { flame, dark, sweep, swept, off, tip, up, end: lost ? up + lost * UP_SEC + 1 : tip };
}
export const HOP_SEC = 0.36;
export const EACH_SEC = 0.3;
export const RUN_SEC = 2.6;
export const UP_SEC = 0.24;
/** What it takes the last of them to come down. */
export const UP_MS = 2700;

type Hands = ReadonlyArray<readonly [number, number]>;

/** Whom the flame gets to, how many hands along, and from whom. It goes out in a hollow one. */
export function reached(hands: Hands, hollow: (id: number) => boolean = () => false): Map<number, { deep: number; from: number }> {
  const out = new Map<number, { deep: number; from: number }>(), next = [POST_ID];
  for (let i = 0; i < next.length; i++) {
    const a = next[i]!, deep = a === POST_ID ? 0 : out.get(a)!.deep;
    for (const h of hands) {
      const b = h[0] === a ? h[1] : h[1] === a ? h[0] : a;
      if (b === a || b === POST_ID || out.has(b) || hollow(b)) continue;
      out.set(b, { deep: deep + 1, from: a });
      next.push(b);
    }
  }
  return out;
}

/** Further than anybody can see. */
const UNSEEN = 16;
const INDOORS = ["cirno", "chen", "youmu", "sanae", "reisen", "marisa", "alice", "aya", "wriggle", "kosuzu", "ran", "meiling", "akyuu", "sakuya"];

/** Somebody nobody is looking at, who as it turns out has been on the way here all the time. */
export function onTheWay(f: CampusField, to: Spot, not: readonly number[], now: number, reach = 8): Body | null {
  const seen = (p: Spot, r: number) => f.players().some((q) => Math.hypot(q.x - p.x, q.y - p.y) < r);
  const could = (b: Body) => !not.includes(b.id) && !f.posted(b.id) && !seen(b, UNSEEN + 5);
  let r: Body | null = f.free().find(could) ?? null;
  // Or was just putting their shoes on
  for (let i = 0; !r && i < INDOORS.length; i++) {
    const b = f.fetch(INDOORS[(i + Math.floor(now / 1000)) % INDOORS.length]!);
    if (b && could(b) && f.free().some((o) => o.id === b.id)) r = b;
  }
  if (!r) return null;
  for (let i = 0; i < 60; i++) {
    const a = hash(r.id + i, Math.floor(now / 1000)) * Math.PI * 2, d = 10 + hash(i, r.id) * reach;
    const p = { x: Math.round(to.x + Math.cos(a) * d), y: Math.round(to.y + Math.sin(a) * d) };
    if (!f.open(p.x, p.y) || seen(p, UNSEEN)) continue;
    f.place(r.id, p.x, p.y);
    return r;
  }
  return null;
}

/** Once late in the morning, and once in the afternoon. */
export const rounds = (day: number): [number, number] => [Math.floor(700 + hash(day, 51) * 100), Math.floor(1000 + hash(day, 52) * 100)];
/** At night she is needed somewhere else. */
export const collects = (clockSec: number): boolean => longNight(clockSec) === null && !clockWaits(clockSec);

interface Member {
  id: number;
  skin: number;
  real: boolean;
  x: number;
  y: number;
  /** In the ring since. */
  since: number;
  wise: boolean;
  /** The only one they want. Nobody else gets a word in. */
  pal: number;
  /** Has a hand, and is happy with it. */
  content: boolean;
  thinkAt: number;
  want: number;
}

export class Collection {
  readonly crowd = new Map<number, Member>();
  /** Oldest first. */
  readonly hands: Array<[number, number]> = [];
  private readonly coming = new Set<number>();
  private call: { at: number; since: number } | null = null;
  private round: { at: number; since: number; list: number[]; lost: Array<{ id: number; x: number; y: number; up: number }>; swept: number; end: number } | null = null;
  private readonly touched = new Map<number, number>();
  private let: { by: number; hands: Hands; at: number } | null = null;
  private sneak: { x: number; y: number; id: number } | null = null;
  private restUntil = 0;
  private done = -1;

  /** `quiet`: the ground is where it usually is, and so is the time. */
  constructor(private readonly f: CampusField, private readonly quiet: () => boolean = () => true) {}

  get busy(): boolean {
    return this.call !== null || this.round !== null;
  }

  private tell(a: Sweep, id: number, more: Partial<ToyEvent> = {}): void {
    this.f.tell(this.event(a, id, more));
  }

  private event(a: Sweep, id: number, more: Partial<ToyEvent>): ToyEvent {
    return { k: "sweep", id, skin: this.crowd.get(id)?.skin ?? 0, x: SWEEP_POST.x, y: SWEEP_POST.y, a, ...more };
  }

  private inRing(p: Spot, more = 0): boolean {
    return Math.hypot(p.x - SWEEP_POST.x, p.y - SWEEP_POST.y) <= RING + more;
  }

  // ── Hands ──

  held(id: number): number {
    let n = 0;
    for (const h of this.hands) if (h[0] === id || h[1] === id) n++;
    return n;
  }

  private joined(a: number, b: number): boolean {
    return this.hands.some((h) => (h[0] === a && h[1] === b) || (h[0] === b && h[1] === a));
  }

  private hold(a: number, b: number): void {
    this.hands.push([a, b]);
    this.tell(Sweep.Hold, a, { to: b });
  }

  private release(i: number, by: number): void {
    const [h] = this.hands.splice(i, 1);
    if (h) this.tell(Sweep.Let, by, { to: h[0] === by ? h[1] : h[0] });
  }

  private releaseAll(id: number): void {
    for (let i = this.hands.length - 1; i >= 0; i--) if (this.hands[i]!.includes(id)) this.release(i, id);
  }

  private hollow = (id: number): boolean => id === this.sneak?.id || this.f.charOf(id) === "koishi";

  private where(id: number): Spot | null {
    return id === POST_ID ? SWEEP_POST : (this.crowd.get(id) ?? null);
  }

  // ── Coming ──

  /** She is here. Everybody who lives near comes running. */
  come(clockSec: number, now: number): boolean {
    if (this.busy || now < this.restUntil || !this.quiet() || !collects(clockSec)) return false;
    this.call = { at: clockSec, since: now };
    // Somebody has blown for her: that will do for this round
    this.done = Math.max(this.done, this.due(clockSec));
    this.let = null;
    this.tell(Sweep.Call, ORIN_ID, { at: clockSec });
    const far = (r: Body) => Math.hypot(r.x - SWEEP_POST.x, r.y - SWEEP_POST.y);
    const near = this.f.free().filter((r) => !this.f.posted(r.id) && far(r) < COMES_FROM).sort((a, b) => far(a) - far(b));
    for (let i = 0; i < LOCALS; i++) {
      const r = near[i] ?? onTheWay(this.f, SWEEP_POST, [...this.coming], now + i * 1000);
      if (!r) break;
      const to = this.spot(i, Math.floor(now / 1000));
      this.coming.add(r.id);
      this.f.send(r.id, to.x, to.y, 5.2);
    }
    return true;
  }

  private spot(i: number, seed: number): Spot {
    for (let k = 0; k < 20; k++) {
      const a = hash(i, seed + k) * Math.PI * 2, r = 1.3 + hash(i + 40, seed + k) * 1.9;
      const p = { x: Math.round(SWEEP_POST.x + Math.cos(a) * r), y: Math.round(SWEEP_POST.y + Math.sin(a) * r) };
      if (this.f.open(p.x, p.y)) return p;
    }
    return { x: SWEEP_POST.x, y: SWEEP_POST.y - 1 };
  }

  private enter(b: Body, real: boolean, now: number): Member {
    const m: Member = { id: b.id, skin: b.skinIdx, real, x: b.x, y: b.y, since: now, wise: hash(b.id, Math.floor(now / 1000)) < 0.35, pal: 0, content: false, thinkAt: now + 300 + hash(b.id, 5) * 900, want: -1 };
    this.crowd.set(b.id, m);
    return m;
  }

  /** The first two to arrive are the best of friends. */
  private pair(m: Member): void {
    const all = [...this.crowd.values()].filter((o) => !o.real), o = all[0];
    if (all.length !== 2 || !o) return;
    o.pal = m.id;
    m.pal = o.id;
    o.thinkAt = m.thinkAt = 0;
  }

  private gather(now: number): void {
    for (const id of [...this.coming]) {
      const r = this.f.at(id);
      if (!r) this.coming.delete(id);
      else if (this.inRing(r, -2)) {
        this.coming.delete(id);
        this.f.dismiss(id);
        if (this.f.lift(id)) this.pair(this.enter(r, false, now));
      }
    }
    for (const p of this.f.players()) {
      const m = this.crowd.get(p.id);
      if (!this.inRing(p, m ? 0.4 : 0) || this.f.rides(p.id) || !this.f.at(p.id)) {
        if (m) this.lose(p.id);
      } else if (m) Object.assign(m, { x: p.x, y: p.y });
      else this.enter(p, true, now);
    }
  }

  private lose(id: number): void {
    this.releaseAll(id);
    this.crowd.delete(id);
  }

  // ── What they make of it ──

  private think(m: Member, now: number): void {
    if (now < m.thinkAt || !this.call) return;
    m.thinkAt = now + 450 + hash(m.id, Math.floor(now / 100)) * 700;
    const mine = this.held(m.id), late = now - this.call.since > (CALL_SEC - 3) * 1000;
    m.want = -1;
    const safe = reached(this.hands, this.hollow);
    if (this.crowd.has(m.pal)) {
      if (mine < 2 && this.held(m.pal) < 2 && !this.joined(m.id, m.pal)) m.want = m.pal;
      return;
    }
    if (mine >= 2 || (mine === 1 && (m.wise ? safe.has(m.id) : m.content))) return;
    const near = (all: Member[]): number => {
      let best = -1, d = Infinity;
      for (const o of all) {
        const q = Math.hypot(o.x - m.x, o.y - m.y);
        // Nobody takes the hand of somebody who is only passing, or the last one somebody has
        if (q >= d || o.id === m.id || this.crowd.has(o.pal) || this.held(o.id) >= 2 || this.joined(o.id, m.id) || (o.real && (now - o.since < JOINED_SEC * 1000 || this.held(o.id) > 0))) continue;
        d = q;
        best = o.id;
      }
      return best;
    };
    const all = [...this.crowd.values()].filter((o) => o.id !== this.sneak?.id);
    if (m.wise && !late) {
      if (this.held(POST_ID) < 2) m.want = POST_ID;
      else m.want = near(all.filter((o) => safe.has(o.id)));
    }
    if (m.want < 0) m.want = near(all);
  }

  /** Somebody nobody has noticed, between two who are holding hands. */
  private sneakIn(): void {
    const k = this.f.find("koishi"), i = this.hands.findIndex((h) => !h.includes(POST_ID) && h.some((id) => reached(this.hands).has(id)));
    if (!k || i < 0 || !this.f.lift(k.id, true)) return;
    const [a, b] = this.hands[i]!, p = this.where(a)!, q = this.where(b)!;
    this.sneak = { id: k.id, x: k.x, y: k.y };
    const m = this.enter({ id: k.id, skinIdx: k.skinIdx, x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 }, false, 0);
    m.content = true;
    this.release(i, a);
    this.hold(a, k.id);
    this.hold(k.id, b);
  }

  // ── Feet ──

  private walk(dt: number): void {
    const pull = new Map<number, { x: number; y: number }>();
    const feet = [...this.crowd.values()].filter((m) => !m.real);
    const push = (id: number, x: number, y: number) => {
      const p = pull.get(id);
      if (p) {
        p.x += x;
        p.y += y;
      }
    };
    for (const m of feet) {
      // With nothing better to do they drift to where the others are
      const to = (m.want >= 0 && this.where(m.want)) || SWEEP_POST, near = m.want >= 0 ? APART : HUDDLE, d = Math.hypot(to.x - m.x, to.y - m.y);
      const go = d > near ? (RUN * (m.want >= 0 ? 1 : 0.6) * dt) / d : 0;
      pull.set(m.id, { x: (to.x - m.x) * go, y: (to.y - m.y) * go });
    }
    for (const [a, b] of this.hands) {
      const p = this.where(a), q = this.where(b);
      if (!p || !q) continue;
      const d = Math.hypot(q.x - p.x, q.y - p.y);
      if (d <= ARM) continue;
      const k = ((d - ARM) / d) * Math.min(1, dt * 9);
      push(a, (q.x - p.x) * k, (q.y - p.y) * k);
      push(b, (p.x - q.x) * k, (p.y - q.y) * k);
    }
    const all: Array<Spot & { id: number }> = [...this.crowd.values(), { id: POST_ID, ...SWEEP_POST }];
    for (const m of feet) for (const o of all) {
      if (o.id === m.id) continue;
      const dx = m.x - o.x, dy = m.y - o.y, d = Math.hypot(dx, dy);
      if (d >= APART) continue;
      const k = (APART - d) * Math.min(1, dt * 7), a = d > 0.01 ? Math.atan2(dy, dx) : hash(m.id, 9) * Math.PI * 2;
      push(m.id, Math.cos(a) * k, Math.sin(a) * k);
    }
    for (const m of feet) {
      const p = pull.get(m.id)!, d = Math.hypot(p.x, p.y), k = Math.min(1, (RUN * 2 * dt) / Math.max(d, 0.0001));
      if (d < 0.004) continue;
      const open = (x: number, y: number) => this.f.open(Math.round(x), Math.round(y));
      const nx = m.x + p.x * k, ny = m.y + p.y * k;
      if (open(nx, ny)) [m.x, m.y] = [nx, ny];
      else if (open(nx, m.y)) m.x = nx;
      else if (open(m.x, ny)) m.y = ny;
      this.f.carry(m.id, m.x, m.y);
    }
  }

  // ── Asked ──

  ask(w: Body, msg: ToyAsk, clockSec: number, now: number): void {
    if (msg.a === Sweep.Call) {
      if (Math.hypot(w.x - SWEEP_POST.x, w.y - SWEEP_POST.y) <= HAND_REACH + 0.4 && !this.f.rides(w.id)) this.come(clockSec, now);
      return;
    }
    if (!this.call) return;
    const to = typeof msg.to === "number" ? msg.to | 0 : -1;
    if (msg.a === Sweep.Let) {
      if (!this.held(w.id)) return;
      const i = to < 0 ? -1 : this.hands.findIndex((h) => h.includes(w.id) && h.includes(to));
      this.let = { by: w.id, hands: this.hands.filter((h, k) => (to < 0 ? h.includes(w.id) : k === i)), at: now };
      if (to < 0) this.releaseAll(w.id);
      else if (i >= 0) this.release(i, w.id);
      return;
    }
    if (msg.a !== Sweep.Hold || to < 0 || to === w.id || now - (this.touched.get(w.id) ?? -Infinity) < HAND_MS) return;
    if (!this.inRing(w) || this.f.rides(w.id) || this.held(w.id) >= 2 || this.joined(w.id, to)) return;
    const at = this.where(to), other = this.crowd.get(to);
    if (!at || Math.hypot(at.x - w.x, at.y - w.y) > HAND_REACH + 0.5) return;
    this.touched.set(w.id, now);
    if (!this.crowd.has(w.id)) this.enter(w, true, now);
    if (this.held(to) >= 2) {
      // Residents are easily led. Friends and posts have two hands
      if (!other || other.real) return;
      this.release(this.hands.findIndex((h) => h.includes(to)), to);
    }
    this.hold(w.id, to);
    if (other) other.content = true;
  }

  // ── The whistle ──

  private landing(seed: number): Spot {
    for (let i = 0; i < 80; i++) {
      const x = Math.round(-30 + hash(seed, i) * 50), y = Math.round(-20 + hash(seed, i + 100) * 34);
      let room = true;
      for (let dx = -2; dx <= 2 && room; dx++) for (let dy = -2; dy <= 2 && room; dy++) room = this.f.open(x + dx, y + dy);
      if (room) return { x, y };
    }
    return { x: SWEEP_POST.x, y: SWEEP_POST.y - 1 };
  }

  private whistle(clockSec: number, now: number): void {
    for (const id of this.coming) this.f.dismiss(id);
    this.coming.clear();
    const safe = reached(this.hands, this.hollow), l = this.let;
    if (l && this.crowd.get(l.by)?.real && now - l.at < BLAME_MS) {
      const n = [...reached([...this.hands, ...l.hands], this.hollow).keys()].filter((id) => id !== l.by && !safe.has(id)).length;
      if (n > 0) this.f.whisper(l.by, this.event(Sweep.Blame, ORIN_ID, { to: n }));
    }
    const lost = [...this.crowd.values()].filter((m) => !safe.has(m.id) && !this.hollow(m.id) && (!m.real || this.held(m.id) > 0 || now - m.since >= JOINED_SEC * 1000));
    // The way a barrow would go: always to the next nearest
    for (let i = 0, at: Spot = BARROW; i < lost.length; at = lost[i++]!) {
      const d = (m: Spot) => Math.hypot(m.x - at.x, m.y - at.y);
      let k = i;
      for (let j = i + 1; j < lost.length; j++) if (d(lost[j]!) < d(lost[k]!)) k = j;
      [lost[i], lost[k]] = [lost[k]!, lost[i]!];
    }
    const deep = Math.max(0, ...[...safe.values()].map((s) => s.deep)), t = schedule(deep, lost.length), list = [safe.size];
    for (const [id, s] of safe) list.push(id, s.deep);
    const flights = lost.map((m, i) => {
      const to = this.landing(Math.floor(now) + i * 131);
      list.push(m.id, m.skin, to.x, to.y);
      return { id: m.id, x: to.x, y: to.y, up: now + (t.up + i * UP_SEC) * 1000 };
    });
    this.call = null;
    this.round = { at: clockSec, since: now, list, lost: flights, swept: now + t.swept * 1000, end: now + t.end * 1000 };
    this.tell(Sweep.Whistle, ORIN_ID, { at: clockSec, list });
  }

  /** Whoever is still standing may go. */
  private spare(): void {
    const taken = new Set(this.round?.lost.map((l) => l.id));
    for (const m of [...this.crowd.values()]) {
      if (taken.has(m.id)) continue;
      this.crowd.delete(m.id);
      if (!m.real) this.home(m.id);
    }
    this.hands.length = 0;
  }

  private home(id: number): void {
    if (!this.f.at(id)) return;
    if (id === this.sneak?.id) {
      this.f.carry(id, this.sneak.x, this.sneak.y);
      this.sneak = null;
    }
    this.f.drop(id);
  }

  tick(dt: number, clockSec: number, now: number): void {
    if (this.call) {
      const sec = (now - this.call.since) / 1000;
      this.gather(now);
      for (const m of this.crowd.values()) {
        if (m.real || m.id === this.sneak?.id) continue;
        if (!this.f.at(m.id)) {
          this.lose(m.id);
          continue;
        }
        this.think(m, now);
        const to = m.want >= 0 ? this.where(m.want) : null;
        if (!to || Math.hypot(to.x - m.x, to.y - m.y) > ARM) continue;
        if (this.held(m.want) < 2 && this.held(m.id) < 2 && !this.joined(m.id, m.want)) {
          this.hold(m.id, m.want);
          m.content = hash(m.id, this.held(m.id) + Math.floor(now / 1000)) < 0.85;
        }
        m.want = -1;
      }
      this.walk(Math.min(0.1, dt));
      for (let i = this.hands.length - 1; i >= 0; i--) {
        const [a, b] = this.hands[i]!, p = this.where(a), q = this.where(b);
        if (!p || !q || Math.hypot(p.x - q.x, p.y - q.y) > TEAR) this.release(i, a);
      }
      if (!this.sneak && sec > CALL_SEC - KOISHI_SEC && sec - dt <= CALL_SEC - KOISHI_SEC && hash(Math.floor(this.call.at), 3) < 0.34) this.sneakIn();
      if (sec >= CALL_SEC) this.whistle(clockSec, now);
      return;
    }
    const { round } = this;
    if (round) {
      if (now >= round.swept && this.hands.length + this.crowd.size > round.lost.length) this.spare();
      for (const l of round.lost) {
        if (!l.up || now < l.up) continue;
        const m = this.crowd.get(l.id);
        l.up = 0;
        if (!m || m.real || !this.f.at(l.id)) continue;
        this.f.tell({ k: "fly", id: l.id, skin: m.skin, x: VENT.x, y: VENT.y, tx: l.x, ty: l.y, a: Flight.Geyser });
        this.f.carry(l.id, l.x, l.y);
        this.f.drop(l.id);
      }
      if (now >= round.end) {
        this.clear();
        this.restUntil = now + REST_MS;
      }
      return;
    }
    if (this.due(clockSec) > this.done && this.f.players().some((p) => !this.f.rides(p.id) && Math.hypot(p.x - SWEEP_POST.x, p.y - SWEEP_POST.y) < SEEN)) this.come(clockSec, now);
  }

  /** The number of the round she is on by now, or -1 between them. */
  private due(clockSec: number): number {
    const day = campusDay(clockSec), minute = campusMinute(clockSec), i = rounds(day).findIndex((m) => minute >= m && minute <= m + LATE_MIN);
    return i < 0 ? -1 : day * 2 + i;
  }

  private clear(): void {
    this.call = this.round = this.let = null;
    this.hands.length = 0;
    for (const m of [this.crowd, this.coming, this.touched]) m.clear();
  }

  greet(): ToyEvent[] {
    if (this.round) return [this.event(Sweep.Whistle, ORIN_ID, { at: this.round.at, list: this.round.list })];
    return this.call ? [this.event(Sweep.Call, ORIN_ID, { at: this.call.at }), ...this.hands.map(([a, b]) => this.event(Sweep.Hold, a, { to: b }))] : [];
  }

  emptied(): void {
    for (const id of this.coming) this.f.dismiss(id);
    const up = new Set(this.round?.lost.filter((l) => !l.up).map((l) => l.id));
    for (const m of this.crowd.values()) if (!m.real && !up.has(m.id)) this.home(m.id);
    this.clear();
  }

  left(id: number): void {
    if (this.call) this.lose(id);
    else this.crowd.delete(id);
    this.touched.delete(id);
  }
}

/** For the barrow, `u` of the way to the vent. */
export const barrowAt = (u: number): Spot => ({ x: BARROW.x + (VENT.x + 1.4 - BARROW.x) * u, y: BARROW.y });
