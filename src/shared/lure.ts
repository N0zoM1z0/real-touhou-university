/**
 * Fishing for Reimu (`lure.ts`). There is a rod by the donation box with five yen on the string. She goes at the nearest
 * coin in a straight line, whatever is in the way, and gets it in the end. On her back one can hold it in front of her
 * nose, and then she goes wherever one likes, except slowly.
 */
import { Carrier, Crowd, LURE_ID, type Rider } from "./carrier";
import { type Body, type CampusField, hash } from "./field";
import type { OnLoan } from "./onloan";
import { compass } from "./project";
import { Dir } from "./protocol";
import { Flight, type ToyAsk, type ToyEvent } from "./toys";
import { landing } from "./whip";

/** A stand with rods on it, west of the donation box. */
export const RODS = { x: -28, y: -12 } as const;
export const RODS_REACH = 2;
/** So many on the stand. */
export const ROD_MOST = 3;
export const LURE_SEC = 75;
export const CLIMB_REACH = 3;
const ROOM = 3;
/** How far a coin hangs from whoever holds the rod: over the shoulder on foot, before her nose on her back. */
export const TRAIL = 1.1;
export const AHEAD = 1.5;
/** She can hear one from here. */
const HEARS = 46;
const GRAB = 0.55;
/** Close to it, she pretends not to have noticed. */
const STALK = 2.4;
const STALK_SEC = 1.5;
const POUNCE_SEC = 0.9;
/** The string holds for this many jumps. */
export const JUMPS = 6;
const JUMP_MS = 650;
const JUMP_REST_MS = 1500;
/** Two that are as near as each other, and she cannot decide, for so long. */
const TIE = 1.6;
const TORN_SEC = 2.2;
const DIZZY_MS = 3000;
export const GLEE_MS = 2400;
const TOLD_MS = 2000;
/** A rod with nobody on the other end. */
const PATIENCE_MS = 45_000;
const EDGE = { x0: -38, y0: -26, x1: 45, y1: 25 } as const;

/** With `Crowd.Act`: what is asked for or told. */
export const enum Do {
  /** Rider with a rod: lower the coin. Told: she jumps at it. `tx` jumps are left in the string. */
  Jump = 0,
  /** Asked: a rod, please. Told now and then: `id` has one, and she is at `tx`, `ty`. */
  Rod = 1,
  /** `id` has none any more. */
  Away = 2,
  /** `id` was in the way and lands at `tx`, `ty`, or stays put if there is no such place. */
  Knock = 3,
  /** She has the coin of `id`. */
  Got = 4,
  /** Round and round. */
  Dizzy = 5,
  /** Reimu is `id`. */
  Her = 6,
}

/** How it ended. */
export const enum Lure {
  Gone = 0,
  /** Into her purse, `tx` coins, with `ty` people bowled over on the way. */
  Purse = 1,
}

/** In the number that goes with every pose. */
export const OVER = 1, TORN = 2, REELS = 4, GLEE = 8, STALKS = 16, JUMPS_AT = 32, LED = 64;

const DIRS: Record<Dir, readonly [number, number]> = { [Dir.Down]: [0, -1], [Dir.Up]: [0, 1], [Dir.Left]: [-1, 0], [Dir.Right]: [1, 0] };

/** Over the shoulder, so on the side one is not looking. */
export function dangles(x: number, y: number, dir: Dir): { x: number; y: number } {
  const [dx, dy] = DIRS[dir];
  return { x: x - dx * TRAIL, y: y - dy * TRAIL };
}

interface Rod {
  skin: number;
  since: number;
}

interface Coin {
  id: number;
  x: number;
  y: number;
  d: number;
}

export class Fishing extends Carrier {
  static readonly ID = LURE_ID;
  readonly rods = new Map<number, Rod>();
  private readonly knocked = new Map<number, number>();
  private now = 0;
  private toldAt = 0;
  private triedAt = 0;
  private chase = 0;
  private stalk = 0;
  private torn = 0;
  private tie = false;
  private dizzyUntil = 0;
  private jumpUntil = 0;
  private jumps = 0;
  private gleeUntil = 0;
  private purse = 0;
  private bowled = 0;
  private heading = { x: 0, y: -1 };

  constructor(f: CampusField, private readonly her: OnLoan) {
    super(f, "lure", RODS, ROOM, 0, 0, LURE_SEC * 1000);
  }

  protected reach(): number {
    return CLIMB_REACH;
  }

  protected gauge(): number {
    const { now } = this;
    return (this.f.open(Math.round(this.x), Math.round(this.y)) ? 0 : OVER) | (this.tie ? TORN : 0) | (now < this.dizzyUntil ? REELS : 0) | (now < this.gleeUntil ? GLEE : 0) | (this.stalk > 0 ? STALKS : 0) | (now < this.jumpUntil ? JUMPS_AT : 0) | (this.leader ? LED : 0);
  }

  /** Whoever is on her back with a rod, the first one first. */
  private get leader(): Rider | null {
    return this.riders.find((r) => this.rods.has(r.id)) ?? null;
  }

  private does(what: Do, id = 0, more: Partial<ToyEvent> = {}): void {
    this.f.tell(this.ev(Crowd.Act, id, this.f.at(id)?.skinIdx ?? 0, { to: what, ...more }));
  }

  // ── Rods ──

  override ask(w: Body, msg: ToyAsk, now: number): void {
    this.now = now;
    if (msg.a !== Crowd.Act) {
      // Not while she is counting it, or cannot stand
      if (msg.a !== Crowd.In || (this.running && now >= this.gleeUntil && now >= this.dizzyUntil)) super.ask(w, msg, now);
    } else if (msg.to === Do.Rod) this.take(w, now);
    else if (msg.to === Do.Away) this.putAway(w.id);
    else super.ask(w, msg, now);
  }

  private take(w: Body, now: number): void {
    if (this.rods.has(w.id) || this.rods.size >= ROD_MOST || Math.hypot(w.x - RODS.x, w.y - RODS.y) > RODS_REACH || this.riders.some((r) => r.id === w.id)) return;
    this.rods.set(w.id, { skin: w.skinIdx, since: now });
    this.tellRod(w.id);
    if (!this.running) this.triedAt = 0;
  }

  private putAway(id: number): void {
    if (!this.rods.delete(id)) return;
    const b = this.f.at(id);
    this.does(Do.Away, id, b ? { x: b.x, y: b.y } : {});
  }

  private tellRod(id: number): void {
    const b = this.f.at(id), r = this.rods.get(id);
    if (b && r) this.f.tell({ k: "lure", id, skin: r.skin, x: b.x, y: b.y, a: Crowd.Act, to: Do.Rod, ...(this.running ? { tx: Math.round(this.x), ty: Math.round(this.y) } : {}) });
  }

  private round(now: number): void {
    if (now - this.toldAt < TOLD_MS) return;
    this.toldAt = now;
    for (const id of this.rods.keys()) this.tellRod(id);
    if (this.running) this.does(Do.Her, this.her.id);
  }

  protected override idle(now: number): void {
    this.now = now;
    for (const [id, r] of [...this.rods]) if (!this.f.at(id) || now - r.since > PATIENCE_MS) this.putAway(id);
    if (this.rods.size === 0) return;
    this.round(now);
    if (now < this.triedAt) return;
    this.triedAt = now + 1000;
    const b = this.her.take();
    if (!b) return;
    this.x = b.x;
    this.y = b.y;
    this.start(now);
    this.does(Do.Her, this.her.id);
  }

  protected override begin(): void {
    this.knocked.clear();
    this.chase = this.stalk = this.torn = this.dizzyUntil = this.jumpUntil = this.jumps = this.gleeUntil = this.purse = this.bowled = 0;
    this.tie = false;
  }

  /** She does not need anybody on her back for this. */
  protected override deserted(): void {}

  override tick(dt: number, now: number): void {
    this.now = now;
    super.tick(dt, now);
    if (this.running) this.round(now);
  }

  // ── After it ──

  private coins(): Coin[] {
    const out: Coin[] = [];
    for (const [id] of this.rods) {
      const r = this.riders.find((q) => q.id === id), b = this.f.at(id);
      if (!b) {
        this.putAway(id);
        continue;
      }
      const c = r ? compass(r.want) : null;
      const at = c ? (r!.want ? { x: this.x + c.x * AHEAD, y: this.y + c.y * AHEAD } : { x: this.x + this.heading.x * AHEAD, y: this.y + this.heading.y * AHEAD }) : dangles(b.x, b.y, b.dir ?? Dir.Down);
      out.push({ id, ...at, d: Math.hypot(at.x - this.x, at.y - this.y) });
    }
    return out.filter((c) => c.d < HEARS).sort((p, q) => p.d - q.d);
  }

  protected override act(r: Rider, now: number): void {
    if (!this.rods.has(r.id) || now < this.jumpUntil + JUMP_REST_MS - JUMP_MS || now < this.dizzyUntil || now < this.gleeUntil) return;
    this.jumps++;
    if (this.jumps > JUMPS) return this.got(r.id, now);
    this.jumpUntil = now + JUMP_MS;
    this.does(Do.Jump, r.id, { tx: JUMPS - this.jumps });
  }

  protected drive(dt: number, now: number): void {
    const ease = (rate: number, x: number, y: number) => {
      const k = 1 - Math.exp(-dt * rate);
      this.vx += (x - this.vx) * k;
      this.vy += (y - this.vy) * k;
    };
    if (this.gleeUntil) {
      ease(9, 0, 0);
      if (now < this.gleeUntil) return;
      this.gleeUntil = 0;
      if (this.rods.size === 0) return this.stop(Lure.Purse, { tx: this.purse, ty: this.bowled });
    }
    const all = this.coins(), [near, next] = all;
    if (!near) return this.stop(this.purse ? Lure.Purse : Lure.Gone, { tx: this.purse, ty: this.bowled });
    const led = this.riders.some((r) => r.id === near.id);
    const angle = (a: Coin, b: Coin) => Math.abs(Math.atan2((a.x - this.x) * (b.y - this.y) - (a.y - this.y) * (b.x - this.x), (a.x - this.x) * (b.x - this.x) + (a.y - this.y) * (b.y - this.y)));
    this.tie = Boolean(next && now >= this.dizzyUntil && this.torn >= 0 && next.d - near.d < TIE && near.d < 14 && angle(near, next) > 1);
    if (now < this.dizzyUntil) return ease(7, 0, 0), this.along(dt, now);
    if (this.tie) {
      this.torn += dt;
      ease(7, 0, 0);
      if (this.torn > TORN_SEC) this.reel(now);
      return this.along(dt, now);
    }
    this.torn = this.torn > 0 ? Math.max(0, this.torn - dt) : Math.min(0, this.torn + dt);
    this.chase += dt;
    const ux = (near.x - this.x) / (near.d || 1), uy = (near.y - this.y) / (near.d || 1);
    if (led) {
      this.stalk = 0;
      const pace = Math.min(7.6, 4.8 + this.chase * 0.07) * (now < this.jumpUntil ? 1.7 : 1);
      ease(now < this.jumpUntil ? 9 : 3.4, ux * pace, uy * pace);
      this.heading = { x: ux, y: uy };
    } else {
      if (near.d < GRAB) return this.got(near.id, now);
      let pace = Math.min(8, 3.6 + this.chase * 0.11);
      if (near.d < STALK || this.stalk > 0) {
        this.stalk += dt;
        pace = this.stalk < STALK_SEC && near.d < STALK + 0.8 ? 0.9 : 9.5;
        if (this.stalk > STALK_SEC + POUNCE_SEC || (this.stalk < STALK_SEC && near.d >= STALK + 0.8)) this.stalk = near.d < STALK ? 0.01 : 0;
      }
      ease(7, ux * pace, uy * pace);
    }
    this.along(dt, now);
  }

  /** In a straight line. What is in it is somebody else's business. */
  private along(dt: number, now: number): void {
    this.x = Math.max(EDGE.x0, Math.min(EDGE.x1, this.x + this.vx * dt));
    this.y = Math.max(EDGE.y0, Math.min(EDGE.y1, this.y + this.vy * dt));
    this.her.move(this.x, this.y);
    const v = Math.hypot(this.vx, this.vy);
    if (v < 3) return;
    for (const b of this.f.near(this.x, this.y, 0.95)) {
      if (b.id === this.her.id || this.riders.some((r) => r.id === b.id) || now < (this.knocked.get(b.id) ?? 0)) continue;
      this.knocked.set(b.id, now + 3500);
      this.bowl(b, v);
    }
  }

  private bowl(b: Body, v: number): void {
    // Forwards and to the side they were on
    const ux = this.vx / v, uy = this.vy / v;
    const side = (b.x - this.x) * -uy + (b.y - this.y) * ux >= 0 ? 0.8 : -0.8;
    const to = landing(b.x, b.y, ux - uy * side, uy + ux * side, 3 + Math.round(hash(b.id, this.bowled)), (x, y) => this.f.open(x, y));
    const real = this.f.players().some((p) => p.id === b.id);
    this.bowled++;
    if (!to || (!real && (this.f.posted(b.id) || !this.f.lift(b.id)))) return this.does(Do.Knock, b.id);
    this.does(Do.Knock, b.id, { tx: to.x, ty: to.y });
    if (real) return;
    this.f.tell({ k: "fly", id: b.id, skin: b.skinIdx, x: b.x, y: b.y, tx: to.x, ty: to.y, a: Flight.Toss });
    this.f.carry(b.id, to.x, to.y);
    this.f.drop(b.id);
  }

  private reel(now: number): void {
    this.torn = -7;
    this.tie = false;
    this.dizzyUntil = now + DIZZY_MS;
    this.does(Do.Dizzy);
    this.riders.slice().forEach((r, i) => {
      const a = 0.6 + i * 2.1;
      this.out(r, { x: this.x + Math.cos(a) * 3, y: this.y + Math.sin(a) * 3 });
    });
  }

  private got(id: number, now: number): void {
    this.rods.delete(id);
    this.purse++;
    this.stalk = 0;
    this.tie = false;
    this.gleeUntil = now + GLEE_MS;
    this.dueAt = Math.max(this.dueAt, this.gleeUntil + 500);
    this.does(Do.Got, id);
  }

  /** No string lasts for ever. */
  protected timeUp(now: number): void {
    const c = this.coins()[0];
    if (c) this.got(c.id, now);
    else this.stop(Lure.Gone);
  }

  /** Whoever gets off pays. */
  override left(id: number): void {
    const rode = this.riders.some((r) => r.id === id);
    super.left(id);
    if (rode && this.running && this.rods.has(id) && this.f.at(id)) this.got(id, this.now);
    else this.putAway(id);
  }

  protected override stop(how: number, more: Partial<ToyEvent> = {}): void {
    super.stop(how, more);
    for (const id of [...this.rods.keys()]) this.putAway(id);
    this.her.give(this.now);
  }

  override emptied(): void {
    super.emptied();
    this.rods.clear();
    this.her.end();
  }

  greet(): ToyEvent[] {
    const out: ToyEvent[] = [];
    if (this.running) out.push(this.ev(Crowd.Act, this.her.id, 0, { to: Do.Her }));
    for (const [id, r] of this.rods) {
      const b = this.f.at(id);
      if (b) out.push({ k: "lure", id, skin: r.skin, x: b.x, y: b.y, a: Crowd.Act, to: Do.Rod });
    }
    return out;
  }
}
