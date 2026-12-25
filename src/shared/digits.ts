/**
 * Two digits (`digits.ts`, 年餅). By the old custom nobody has a birthday: everybody is a year older at New Year, all at
 * once, and gets it in a lump of mochi. These are rather strong, and are good for eleven. For the number itself two places
 * have been set aside, which has always been enough so far.
 */
import type { Body, CampusField } from "./field";
import { hash, tenth } from "./field";
import { onTheWay } from "./sweep";
import type { ToyAsk, ToyEvent } from "./toys";

/** On the lawn before Eientei, far enough from the mortars. */
export const TRAY = { x: 32, y: -5 } as const;
export const TRAY_REACH = 1.7;
export const FEED_REACH = 1.6;
export const HAND_MAX = 3;
export const GROWN = 20;
const YEARS = 11;
/** Nought and eight: there was no room for the one. */
export const BABY = 8;
/** All the way round, and old enough again. */
const ROUND = 19;
export const older = (age: number): number => (age + YEARS) % 100;
/** From the first of these the beard is longer than its owner. */
export const TRAILS_FROM = 97;
/** Tiles of it. */
export const BEARD = 3;

/** A friend has this long to be somewhere else, and has to be this far away. */
export const OFFER_SEC = 1.1;
const GULP_SEC = 0.5;
export const DODGED = 0.9;
export const LIFE_SEC = 150;
/** Between two of them, from others and from oneself. */
const REST_MS = 3500;
const OWN_REST_MS = 620;
const PEACE_MS = 20_000;
const HARD_MS = 180_000;
export const WAIL_MS = 2600;
/** A resident needs nobody to tell them when. */
const SULKS_MS = 14_000;
const HEARD = 26;
const NURSES = 3;
export const SOOTHE_SEC = 5;
const STROLL_SEC = 10;
const CARRY_MS = 45_000;
export const CARRY_REACH = 1.8;
/** Further than this from whoever is carrying them, and they are not. */
const FALLS = 4.5;
export const PIN_MS = 2200;
const SLACK_MS = 4000;
const REVENGE = 0.45;

export const enum Digit {
  /** Asked: a plateful from the tray. */
  Take = 1,
  /** Told: `id` has `to` of them in hand. */
  Hand = 2,
  /** Asked: into the mouth of `to`, or our own (0). */
  Feed = 3,
  /** Told: `id` holds one out to `to`, who will have eaten it at `at`. */
  Offer = 4,
  /** Told: `to` has had one from `id`, and it says `tx`, until `at`. `ty` 1: it always says that. 2: nobody saw it, it was before our time. */
  Eaten = 5,
  /** Told: `to` was not there any more. */
  Dodge = 6,
  /** Asked: enough of this. Told: `id` is as old as they were. */
  End = 7,
  /** Asked and told: at the top of their voice. */
  Wail = 8,
  /** Told: `id` has brought a rattle for `to`, and shakes it until `at`. */
  Soothe = 9,
  /** Asked: up with `to`, or down again (0). Told: `id` has `to` in their arms, or nobody any more. */
  Carry = 10,
  /** Asked: `to` is standing on it (`tx` 0), or we are standing on that of `to` (`tx` 1). Told: `id` is stopped by `to`. */
  Yank = 11,
  /** Asked: whatever is in our hand, away with it. */
  Drop = 12,
}

/** Those on whom it does not take, and what it says. */
export const FIXED: Readonly<Record<string, number>> = { kaguya: GROWN, mokou: GROWN, remilia: 0, flandre: 95, cirno: 9, yukari: 17, eirin: 99, yuyuko: GROWN };

interface Aged {
  age: number;
  until: number;
  real: boolean;
}
interface Nurse {
  to: number;
  /** Shaking it since, or 0: still running. */
  since: number;
  asked: number;
  /** When they last looked where it is coming from. */
  sent: number;
}
interface Held {
  by: number;
  until: number;
  /** A resident on the ground is moved by us, a player moves themselves. */
  real: boolean;
}

export class YearMochi {
  readonly ages = new Map<number, Aged>();
  readonly hands = new Map<number, { n: number; until: number }>();
  /** Babies in somebody's arms. */
  readonly held = new Map<number, Held>();
  private readonly offers = new Map<number, { by: number; at: number; x: number; y: number }>();
  private readonly fedAt = new Map<number, number>();
  private readonly peace = new Map<number, number>();
  private readonly wailed = new Map<number, number>();
  private readonly nurses = new Map<number, Nurse>();
  /** Stopped until, and left alone for a while after. */
  private readonly pinned = new Map<number, number>();
  private readonly slack = new Map<number, number>();
  private revenge: { id: number; to: number; from: number; until: number; done: boolean } | null = null;
  private strollAt = 0;

  constructor(private readonly f: CampusField, private readonly on: () => boolean, private readonly rnd: () => number = Math.random) {}

  private tell(a: Digit, id: number, more: Partial<ToyEvent> = {}): void {
    const b = this.f.at(id);
    this.f.tell({ k: "digits", id, skin: b?.skinIdx ?? 0, x: tenth(b?.x ?? 0), y: tenth(b?.y ?? 0), a, ...more });
  }

  private real(id: number): boolean {
    return this.f.players().some((p) => p.id === id);
  }

  ask(w: Body, msg: ToyAsk, clockSec: number, now: number): void {
    if (!this.on()) return;
    const to = (msg.to ?? 0) | 0;
    if (msg.a === Digit.Take) {
      if (this.baby(w.id) || Math.hypot(w.x - TRAY.x, w.y - TRAY.y) > TRAY_REACH + 0.8) return;
      this.hands.set(w.id, { n: HAND_MAX, until: now + HARD_MS });
      this.tell(Digit.Hand, w.id, { to: HAND_MAX });
    } else if (msg.a === Digit.Drop) this.empty(w.id);
    else if (msg.a === Digit.Feed) this.feed(w, to || w.id, clockSec, now);
    else if (msg.a === Digit.End) {
      this.peace.set(w.id, now + PEACE_MS);
      this.end(w.id);
    } else if (msg.a === Digit.Wail) this.wail(w, now);
    else if (msg.a === Digit.Carry) {
      if (to === 0) this.putDown(this.armful(w.id) ?? w.id);
      else this.pickUp(w, to, now, CARRY_MS);
    } else if (msg.a === Digit.Yank) this.yank(w, to, msg.tx === 1, now);
  }

  private baby(id: number): boolean {
    return this.ages.get(id)?.age === BABY;
  }

  private empty(id: number): void {
    if (this.hands.delete(id)) this.tell(Digit.Hand, id, { to: 0 });
  }

  // ── Say aah ──

  private feed(w: Body, to: number, clockSec: number, now: number): void {
    const h = this.hands.get(w.id), b = this.f.at(to);
    if (!h || !b || this.baby(w.id) || !this.offer(w, b, clockSec, now)) return;
    if (--h.n > 0) this.tell(Digit.Hand, w.id, { to: h.n });
    else this.empty(w.id);
  }

  private offer(by: Body, b: Body, clockSec: number, now: number): boolean {
    const own = by.id === b.id, real = this.real(b.id);
    if (this.offers.has(b.id) || Math.hypot(b.x - by.x, b.y - by.y) > FEED_REACH + 1 || this.f.rides(b.id) || (!real && this.f.charOf(b.id) === "koishi")) return false;
    if (now - (this.fedAt.get(b.id) ?? -Infinity) < (own ? OWN_REST_MS : REST_MS) || (!own && now < (this.peace.get(b.id) ?? 0))) return false;
    const sec = !own && real ? OFFER_SEC : GULP_SEC;
    this.offers.set(b.id, { by: by.id, at: now + sec * 1000, x: b.x, y: b.y });
    this.tell(Digit.Offer, by.id, { to: b.id, at: clockSec + sec });
    return true;
  }

  private swallow(id: number, o: { by: number; x: number; y: number }, clockSec: number, now: number): void {
    const b = this.f.at(id), by = this.f.at(o.by), real = this.real(id);
    if (!b) return;
    if (o.by !== id && real && (!by || Math.hypot(b.x - o.x, b.y - o.y) > DODGED || Math.hypot(b.x - by.x, b.y - by.y) > FEED_REACH + 1.2)) {
      this.tell(Digit.Dodge, o.by, { to: id });
      return;
    }
    this.fedAt.set(id, now);
    const fixed = real ? undefined : FIXED[this.f.charOf(id)], at = tenth(clockSec + LIFE_SEC);
    if (fixed !== undefined) {
      this.tell(Digit.Eaten, o.by, { to: id, tx: fixed, ty: 1, at });
      return;
    }
    const age = older(this.ages.get(id)?.age ?? GROWN);
    this.ages.set(id, { age, until: now + LIFE_SEC * 1000, real });
    this.tell(Digit.Eaten, o.by, { to: id, tx: age, ty: 0, at });
    if (age === BABY) this.empty(id);
    // From here on they can look after themselves
    if (age === ROUND) this.grown(id);
    if (!real && o.by !== id && this.real(o.by) && age !== BABY && !this.revenge && this.rnd() < REVENGE) this.revenge = { id, to: o.by, from: now + 2600, until: now + 11_000, done: false };
  }

  private grown(id: number): void {
    this.ages.delete(id);
    this.wailed.delete(id);
    this.putDown(id);
    for (const [n, q] of this.nurses) if (q.to === id) this.excuse(n);
  }

  private end(id: number): void {
    if (!this.ages.has(id)) return;
    this.grown(id);
    this.unpin(id);
    this.tell(Digit.End, id);
  }

  /** One good turn. */
  private repay(clockSec: number, now: number): void {
    const r = this.revenge;
    if (!r || now < r.from) return;
    const b = this.f.at(r.id), p = this.f.at(r.to);
    if (b && p && now < r.until && !this.baby(r.id) && !r.done) {
      if (Math.hypot(b.x - p.x, b.y - p.y) > 1.5) {
        this.f.send(r.id, Math.round(p.x), Math.round(p.y), 4.4);
        return;
      }
      r.done = true;
      r.until = now + 2000;
      this.offer(b, p, clockSec, now);
    }
    if (r.done && now < r.until) return;
    this.f.dismiss(r.id);
    this.revenge = null;
  }

  // ── And round to the beginning ──

  private wail(w: Body, now: number): void {
    if (!this.baby(w.id) || now - (this.wailed.get(w.id) ?? -Infinity) < WAIL_MS) return;
    this.wailed.set(w.id, now);
    this.tell(Digit.Wail, w.id);
    if ([...this.nurses.values()].some((n) => n.to === w.id) || this.held.has(w.id)) return;
    const far = (b: Body): number => Math.hypot(b.x - w.x, b.y - w.y);
    const near = this.f.free().filter((r) => far(r) < HEARD && !this.ages.has(r.id) && r.id !== this.revenge?.id).sort((a, b) => far(a) - far(b));
    for (let i = 0; i < NURSES; i++) {
      const r = near[i] ?? (i < 2 ? onTheWay(this.f, w, [...this.nurses.keys(), ...this.ages.keys()], now + i * 1000) : null);
      if (!r) break;
      this.nurses.set(r.id, { to: w.id, since: 0, asked: now, sent: now });
      this.sendBy(r.id, w, i);
    }
  }

  private sendBy(id: number, b: Body, i: number): void {
    for (let k = 0; k < 8; k++) {
      const a = (i / NURSES + k / 8) * Math.PI * 2 + 0.5, x = Math.round(b.x + Math.cos(a) * 1.2), y = Math.round(b.y + Math.sin(a) * 1.2);
      if (!this.f.open(x, y)) continue;
      this.f.send(id, x, y, 5.6);
      return;
    }
  }

  private excuse(id: number): void {
    if (!this.nurses.delete(id)) return;
    this.f.dismiss(id);
    if (this.armful(id) !== null) this.putDown(this.armful(id)!);
  }

  private nurse(clockSec: number, now: number): void {
    let i = 0;
    for (const [id, n] of this.nurses) {
      i++;
      const r = this.f.at(id), b = this.f.at(n.to);
      if (!r || !b || !this.baby(n.to) || now - n.asked > 40_000) {
        this.excuse(id);
        continue;
      }
      const far = Math.hypot(r.x - b.x, r.y - b.y);
      if (this.held.get(n.to)?.by === id) {
        if (now < this.strollAt) continue;
        this.strollAt = now + 2600;
        const a = hash(id, Math.floor(now / 1000)) * Math.PI * 2;
        for (const d of [6, 4, 2]) {
          const x = Math.round(r.x + Math.cos(a) * d), y = Math.round(r.y + Math.sin(a) * d);
          if (!this.f.open(x, y)) continue;
          this.f.send(id, x, y, 2.6);
          break;
        }
      } else if (!n.since) {
        if (far > 1.9) {
          if (now - n.sent < 900) continue;
          n.sent = now;
          this.sendBy(id, b, i);
          continue;
        }
        n.since = now;
        this.tell(Digit.Soothe, id, { to: n.to, at: tenth(clockSec + SOOTHE_SEC) });
      } else if (now - n.since > SOOTHE_SEC * 1000) {
        // The first one there has the right touch
        if (!this.held.has(n.to) && far < 3 && this.pickUp(r, n.to, now, STROLL_SEC * 1000)) n.asked = now;
        else if (this.held.get(n.to)?.by !== id) this.excuse(id);
      }
    }
  }

  // ── Up ──

  /** Whom they have in their arms. */
  private armful(by: number): number | null {
    for (const [id, h] of this.held) if (h.by === by) return id;
    return null;
  }

  private pickUp(w: Body, to: number, now: number, ms: number): boolean {
    const b = this.f.at(to), real = this.real(to);
    if (!b || to === w.id || !this.baby(to) || this.baby(w.id) || this.held.has(to) || this.armful(w.id) !== null || Math.hypot(b.x - w.x, b.y - w.y) > CARRY_REACH + 1.4 || this.f.rides(to)) return false;
    if (!real && !this.f.lift(to)) return false;
    this.held.set(to, { by: w.id, until: now + ms, real });
    this.tell(Digit.Carry, w.id, { to });
    return true;
  }

  private putDown(id: number): void {
    const h = this.held.get(id);
    if (!h) return;
    this.held.delete(id);
    if (!h.real && this.f.at(id)) this.f.drop(id);
    if (this.nurses.has(h.by)) this.excuse(h.by);
    this.tell(Digit.Carry, h.by, { to: 0, tx: id });
  }

  private carry(now: number): void {
    for (const [id, h] of this.held) {
      const by = this.f.at(h.by), b = this.f.at(id);
      if (!by || !b || now >= h.until || this.f.rides(h.by) || (h.real && Math.hypot(by.x - b.x, by.y - b.y) > FALLS)) this.putDown(id);
      else if (!h.real) this.f.carry(id, by.x, by.y);
    }
  }

  // ── Three tiles behind, and part of them all the same ──

  private yank(w: Body, to: number, ours: boolean, now: number): void {
    const owner = ours ? to : w.id, foot = ours ? w : this.f.at(to), b = this.f.at(owner);
    if (!b || !foot || this.ages.get(owner)?.age !== TRAILS_FROM || now < (this.slack.get(owner) ?? 0) || Math.hypot(foot.x - b.x, foot.y - b.y) > BEARD + 2) return;
    if (!this.real(owner) && !this.f.lift(owner)) return;
    this.pinned.set(owner, now + PIN_MS);
    this.slack.set(owner, now + PIN_MS + SLACK_MS);
    this.tell(Digit.Yank, owner, { to: foot.id });
  }

  private unpin(id: number): void {
    if (!this.pinned.delete(id) || this.real(id) || !this.f.at(id)) return;
    this.f.drop(id);
  }

  tick(clockSec: number, now: number): void {
    if (!this.on()) {
      if (this.ages.size + this.hands.size + this.nurses.size > 0) this.emptied();
      return;
    }
    for (const [id, o] of this.offers) if (now >= o.at) {
      this.offers.delete(id);
      this.swallow(id, o, clockSec, now);
    }
    for (const [id, h] of this.hands) if (now >= h.until) this.empty(id);
    for (const [id, a] of this.ages) if (now >= a.until) this.end(id);
    for (const [id, until] of this.pinned) if (now >= until) this.unpin(id);
    for (const [id, a] of this.ages) if (!a.real && a.age === BABY && now >= a.until - LIFE_SEC * 1000 + 3200 && now - (this.wailed.get(id) ?? -Infinity) > SULKS_MS) {
      const b = this.f.at(id);
      if (b) this.wail(b, now);
    }
    this.carry(now);
    this.nurse(clockSec, now);
    this.repay(clockSec, now);
  }

  greet(clockSec: number, now: number): ToyEvent[] {
    const ev = (a: Digit, id: number, more: Partial<ToyEvent>): ToyEvent => ({ k: "digits", id, skin: 0, x: 0, y: 0, a, ...more });
    return [
      ...[...this.ages].map(([id, a]) => ev(Digit.Eaten, id, { to: id, tx: a.age, ty: 2, at: tenth(clockSec + (a.until - now) / 1000) })),
      ...[...this.hands].map(([id, h]) => ev(Digit.Hand, id, { to: h.n })),
      ...[...this.held].map(([id, h]) => ev(Digit.Carry, h.by, { to: id })),
    ];
  }

  emptied(): void {
    for (const id of [...this.held.keys()]) this.putDown(id);
    for (const id of [...this.nurses.keys()]) this.excuse(id);
    for (const id of [...this.pinned.keys()]) this.unpin(id);
    if (this.revenge) this.f.dismiss(this.revenge.id);
    this.revenge = null;
    for (const id of [...this.ages.keys()]) this.end(id);
    for (const id of [...this.hands.keys()]) this.empty(id);
    for (const m of [this.offers, this.fedAt, this.peace, this.wailed, this.slack]) m.clear();
  }

  left(id: number): void {
    const carried = this.armful(id);
    if (carried !== null) this.putDown(carried);
    this.end(id);
    this.empty(id);
    for (const [to, o] of this.offers) if (to === id || o.by === id) this.offers.delete(to);
    for (const m of [this.fedAt, this.peace, this.wailed, this.slack, this.pinned]) m.delete(id);
  }
}
