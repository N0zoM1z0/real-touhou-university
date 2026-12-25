/**
 * A hunch (`hunch.ts`, 勘). There is an incident, so Reimu sets out and beats up everybody she meets, because that is how
 * it is done. Whoever comes along goes round her, and fires when they feel like it. In the end she finds out who it was,
 * and they have been going round her all the time.
 */
import { campusDay, campusMinute } from "./campus_clock";
import { Carrier, Crowd, HUNCH_ID, type Rider } from "./carrier";
import { type Body, type CampusField, hash } from "./field";
import type { OnLoan } from "./onloan";
import { Flight, type ToyAsk, type ToyEvent } from "./toys";
import { landing } from "./whip";

/** So many go round her. A place that nobody has taken is taken by an orb. */
export const OPTIONS = 4;
export const ASK_REACH = 4;
export const GATHER_MS = 6500;
export const HUNCH_SEC = 60;
/** Every day at these times she has one without being asked. */
const HOURS = [10 * 60 + 20, 15 * 60 + 40] as const;
const EARSHOT = 14;
const PACE = 6.6;
/** She stops this far off, and it begins. */
const OFF = 2.7;
const WAY_OFF = 48;
/** People with a post do not run about. They are still people. */
const AT_POST = 30, POST_COST = 4;
/** Nobody at all to be seen, so many times. */
const EMPTY = 4;
const LIVES = 6;
/** All by herself, in a second. */
const HERS = 1.35;
const SHOT_REST_MS = 260;
const AWAY = 6.5;
const NEXT_MS = 900;
const ENOUGH = 7;
export const REVEAL_MS = 5200;
/** Into it, the seal is on its way. */
export const SEAL_MS = 3300;

/** With `Crowd.Act`. */
export const enum Do {
  /** Rider: fire. Told: `id` does. */
  Shot = 0,
  /** Her next one is `id`. `tx` 1: they are really here. */
  Meets = 1,
  /** `id` is down, and lands at `tx`, `ty`, or goes flat where they stand. */
  Down = 2,
  /** `id` has got away. */
  Lost = 3,
  /** It was `id`: `tx` is what they have most of on their conscience, `ty` how much there is in all. */
  Found = 4,
  /** Reimu is `id`. */
  Her = 5,
  /** Told to one: not now. */
  Busy = 6,
}

export const enum Hunch {
  Nobody = 0,
  /** After `ty` others. */
  Solved = 1,
}

/** In the number that goes with every pose. What is left of it is how many are down. */
export const FOCUS = 1, FOUND = 2, TALLY = 2;

export class Incident extends Carrier {
  static readonly ID = HUNCH_ID;
  private now = 0;
  private toldAt = 0;
  private lookAt = 0;
  private day = -1;
  private next = 0;
  private target: { id: number; real: boolean; posted: boolean; lives: number; met: boolean } | null = null;
  private restUntil = 0;
  private empty = 0;
  private foundAt = 0;
  private culprit = 0;
  private down = 0;
  private readonly met = new Set<number>();
  private readonly shotAt = new Map<number, number>();
  /** By rider: how much is on their conscience, and what most of it is. */
  private readonly past = new Map<number, { sum: number; worst: number }>();

  constructor(f: CampusField, private readonly her: OnLoan, private readonly quiet: () => boolean) {
    super(f, "hunch", { x: -24, y: -15 }, OPTIONS, 0, GATHER_MS, (HUNCH_SEC + 12) * 1000);
  }

  protected reach(): number {
    return ASK_REACH;
  }

  protected gauge(): number {
    return (this.target?.met ? FOCUS : 0) | (this.foundAt ? FOUND : 0) | (this.down << TALLY);
  }

  private does(what: Do, id = 0, more: Partial<ToyEvent> = {}): void {
    this.f.tell(this.ev(Crowd.Act, id, this.f.at(id)?.skinIdx ?? 0, { to: what, ...more }));
  }

  // ── Setting out ──

  override ask(w: Body, msg: ToyAsk, now: number): void {
    this.now = now;
    if (msg.a !== Crowd.In) return super.ask(w, msg, now);
    if (!this.running && !this.sets(w.x, w.y, now)) return this.f.whisper(w.id, { k: "hunch", id: 0, skin: 0, x: w.x, y: w.y, a: Crowd.Act, to: Do.Busy });
    // Nobody joins in the middle
    if (this.dueAt) return;
    const n = Math.max(0, (msg.to ?? 0) | 0);
    this.past.set(w.id, { sum: n & 255, worst: (n >> 8) & 255 });
    super.ask(w, msg, now);
  }

  private sets(x: number, y: number, now: number): boolean {
    if (!this.quiet()) return false;
    const at = this.f.find("reimu") ?? this.f.fetch("reimu");
    if (!at || Math.hypot(at.x - x, at.y - y) > ASK_REACH + 1 || !this.her.take()) return false;
    this.x = at.x;
    this.y = at.y;
    this.start(now);
    this.does(Do.Her, this.her.id);
    return true;
  }

  /** Twice a day, with nobody asking. */
  hour(clockSec: number, now: number): void {
    if (this.running || now < this.lookAt) return;
    this.lookAt = now + 1000;
    const day = campusDay(clockSec), minute = campusMinute(clockSec);
    if (day !== this.day) {
      this.day = day;
      this.next = HOURS.filter((h) => minute > h + 5).length;
    }
    const h = HOURS[this.next];
    if (h === undefined || minute < h) return;
    this.next++;
    const at = this.f.find("reimu");
    if (at && this.f.players().some((p) => Math.hypot(p.x - at.x, p.y - at.y) < EARSHOT)) this.sets(at.x, at.y, now);
  }

  protected override begin(): void {
    this.met.clear();
    this.shotAt.clear();
    this.past.clear();
    this.target = null;
    this.down = this.foundAt = this.culprit = this.restUntil = this.empty = 0;
  }

  /** While she waits for company there need not be any. */
  protected override deserted(): void {
    if (this.dueAt) this.stop(Hunch.Nobody, { ty: this.down });
  }

  // ── Everybody she meets ──

  protected override act(r: Rider, now: number): void {
    if (this.foundAt || now - (this.shotAt.get(r.id) ?? -Infinity) < SHOT_REST_MS) return;
    this.shotAt.set(r.id, now);
    if (this.target?.met) this.target.lives--;
    this.does(Do.Shot, r.id);
  }

  /** The nearest, or rather the nearest on the side where they all lean. */
  private pick(): void {
    const w = this.wish();
    const players = this.f.players().filter((p) => !this.riders.some((r) => r.id === p.id) && !this.f.rides(p.id)).map((p) => ({ b: p, real: true }));
    const posted = this.f.near(this.x, this.y, AT_POST).filter((b) => this.f.posted(b.id)).map((b) => ({ b, real: false }));
    let best: { b: Body; real: boolean } | null = null, least = WAY_OFF;
    for (const c of [...this.f.free().map((b) => ({ b, real: false })), ...posted, ...players]) {
      if (this.met.has(c.b.id) || c.b.id === this.her.id) continue;
      const dx = c.b.x - this.x, dy = c.b.y - this.y, d = Math.hypot(dx, dy);
      const score = d + (this.f.posted(c.b.id) ? POST_COST : 0) - ((dx * w.x + dy * w.y) / (d || 1)) * 9;
      if (d < WAY_OFF && score < least) [best, least] = [c, score];
    }
    if (!best) {
      this.empty++;
      this.restUntil = this.now + 500;
      return;
    }
    const { b, real } = best, stays = this.f.posted(b.id);
    this.empty = 0;
    this.met.add(b.id);
    if (real || stays || this.f.lift(b.id)) this.target = { id: b.id, real, posted: stays, lives: LIVES, met: false };
  }

  protected drive(dt: number, now: number): void {
    this.now = now;
    const steer = (x: number, y: number, rate: number) => {
      const k = 1 - Math.exp(-dt * rate);
      this.vx += (x - this.vx) * k;
      this.vy += (y - this.vy) * k;
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      this.her.move(this.x, this.y);
    };
    if (this.foundAt) return steer(0, 0, 6), this.reveal(now);
    if (!this.target && (this.down >= ENOUGH || this.empty >= EMPTY || now > this.dueAt - 12_000)) return this.finds(now);
    if (!this.target && now >= this.restUntil) this.pick();
    const t = this.target, b = t && this.f.at(t.id);
    if (!t || !b) {
      if (t) this.target = null;
      return steer(0, 0, 3);
    }
    const dx = b.x - this.x, dy = b.y - this.y, d = Math.hypot(dx, dy) || 1;
    if (!t.met) {
      steer((dx / d) * PACE, (dy / d) * PACE, 4);
      if (d > OFF) return;
      t.met = true;
      return this.does(Do.Meets, t.id, { x: b.x, y: b.y, tx: t.real ? 1 : 0 });
    }
    // Back and forth in front of them, and they can always run for it
    const sway = Math.sin(now * 0.004) * 1.5, want = (d - OFF) * 1.6;
    steer((dx / d) * want - (dy / d) * sway, (dy / d) * want + (dx / d) * sway, 7);
    t.lives -= HERS * dt;
    if (t.real && d > AWAY) {
      this.does(Do.Lost, t.id, { x: b.x, y: b.y });
      this.done(now);
    } else if (t.lives <= 0) this.fell(b, t.real, t.posted, now);
  }

  private done(now: number): void {
    const t = this.target;
    this.target = null;
    this.restUntil = now + NEXT_MS;
    if (t) this.lets(t);
  }

  private lets(t: { id: number; real: boolean; posted: boolean }): void {
    if (!t.real && !t.posted) this.f.drop(t.id);
  }

  private fell(b: Body, real: boolean, posted: boolean, now: number): void {
    const dx = b.x - this.x, dy = b.y - this.y;
    const to = landing(b.x, b.y, dx, dy, 4 + Math.round(hash(b.id, this.down)), (x, y) => this.f.open(x, y)) ?? { x: Math.round(b.x), y: Math.round(b.y) };
    this.down++;
    if (posted) {
      this.does(Do.Down, b.id, { x: b.x, y: b.y });
      return this.done(now);
    }
    this.does(Do.Down, b.id, { x: b.x, y: b.y, tx: to.x, ty: to.y });
    if (!real) {
      this.f.tell({ k: "fly", id: b.id, skin: b.skinIdx, x: b.x, y: b.y, tx: to.x, ty: to.y, a: Flight.Toss });
      this.f.carry(b.id, to.x, to.y);
    }
    this.done(now);
  }

  // ── Whoever it was ──

  private finds(now: number): void {
    const weight = (r: Rider) => this.past.get(r.id)?.sum ?? 0;
    const it = this.riders.filter((r) => !r.resident).sort((p, q) => weight(q) - weight(p))[0];
    if (!it) return this.stop(Hunch.Nobody, { ty: this.down });
    this.foundAt = now;
    this.culprit = it.id;
    const p = this.past.get(it.id);
    this.does(Do.Found, it.id, { tx: p?.worst ?? 0, ty: p?.sum ?? 0 });
  }

  private reveal(now: number): void {
    if (now - this.foundAt < REVEAL_MS) return;
    const it = this.riders.find((r) => r.id === this.culprit);
    if (it) {
      const a = hash(it.id, Math.floor(now / 1000)) * Math.PI * 2;
      const to = landing(this.x, this.y, Math.cos(a), Math.sin(a), 13, (x, y) => this.f.open(x, y));
      this.out(it, to ?? this.f.at(this.her.id), Flight.Kick);
    }
    this.stop(Hunch.Solved, { ty: this.down, tx: this.culprit });
  }

  protected timeUp(now: number): void {
    if (this.foundAt) this.reveal(this.foundAt + REVEAL_MS);
    else this.finds(now);
  }

  override tick(dt: number, now: number): void {
    this.now = now;
    super.tick(dt, now);
    // The one who found out may need a little longer than that
    if (this.foundAt && this.running) this.dueAt = Math.max(this.dueAt, this.foundAt + REVEAL_MS + 1000);
    if (!this.running || now - this.toldAt < 2000) return;
    this.toldAt = now;
    this.does(Do.Her, this.her.id);
    if (this.target?.met) {
      const b = this.f.at(this.target.id);
      if (b) this.does(Do.Meets, this.target.id, { x: b.x, y: b.y, tx: this.target.real ? 1 : 0 });
    }
  }

  protected override stop(how: number, more: Partial<ToyEvent> = {}): void {
    if (this.target) this.lets(this.target);
    this.target = null;
    super.stop(how, more);
    this.her.give(this.now);
  }

  override emptied(): void {
    super.emptied();
    this.her.end();
  }

  greet(): ToyEvent[] {
    return this.running ? [this.ev(Crowd.Act, this.her.id, 0, { to: Do.Her })] : [];
  }
}
