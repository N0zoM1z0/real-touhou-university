/**
 * Seija turns the table over (`tenchi.ts`, 天地返し). Once a campus day she puts a low table down near somebody, with the
 * whole campus laid on it, and upends it. For a minute down is up. Whoever is out of doors and holds on to nothing falls
 * into the sky, and when it is over it rains people. Whoever gets to the table hand over hand can put it back.
 */
import { campusDay, campusMinute } from "./campus_clock";
import { type Body, type CampusField, hash, tenth } from "./field";
import type { ToyAsk, ToyEvent } from "./toys";

export const SEIJA_ID = -44;

export enum Turn {
  /** The table is at x, y since `at`. */
  Set = 1,
  /** Over it goes, or went, at `at`. */
  Flip = 2,
  /** Asked for and told: holding on, here. */
  Hold = 3,
  /** Asked for and told: not any more. */
  Fall = 4,
  /** Asked for and told: this far to one side in the sky (`tx`, from -1 to 1). */
  Drift = 5,
  /** Asked for: up with this end of the table. Told: `to` heaves so far. */
  Heave = 6,
  /** Down is down again. `to` did it, or nobody. */
  Right = 7,
  /** `id` comes down on tx, ty, `to` milliseconds from now. */
  Rain = 8,
}

/** Long enough to read what it says and find something. */
export const WARN_SEC = 13;
export const TURN_SEC = 60;
/** Nobody gets at the table before this. She is sitting on it. */
export const SAT_SEC = 12;
export const HEAVES = 24;
export const TABLE_REACH = 2.6;
/** The last of the rain. */
export const RAIN_SEC = 5;
const LATE_MIN = 90;
const HEAVE_MS = 240;
const DRIFT_MS = 300;
/** Everybody here can fly. These forgot. */
const FORGETFUL = 7;
const SEEN = 24;

/** The minute she comes, in the evening, when everybody is on the way home. */
export const turnAt = (day: number): number => 1165 + Math.floor(hash(day, 77) * 60);

export class Turnover {
  private table: { x: number; y: number; at: number; since: number } | null = null;
  private over: { at: number; since: number } | null = null;
  readonly holding = new Map<number, { x: number; y: number; skin: number }>();
  readonly fallen = new Map<number, { x: number; y: number; skin: number; real: boolean }>();
  private rain: Array<{ id: number; x: number; y: number; at: number }> = [];
  private readonly heard = new Map<number, number>();
  private heaves = 0;
  private done = -1;

  /** `quiet`: nothing else is wrong with the ground just now. */
  constructor(private readonly f: CampusField, private readonly quiet: () => boolean) {}

  get busy(): boolean {
    return this.table !== null || this.rain.length > 0;
  }

  private tell(a: Turn, id: number, skin: number, x: number, y: number, more: Partial<ToyEvent> = {}): void {
    this.f.tell({ k: "turn", id, skin, x: tenth(x), y: tenth(y), a, ...more });
  }

  /** Near somebody, where there is room to lay a table. */
  set(clockSec: number, now: number): boolean {
    const who = this.f.players();
    if (this.busy || who.length === 0 || !this.quiet()) return false;
    const s = Math.floor(now / 100), p = who[Math.floor(hash(s, 1) * who.length)]!;
    for (let i = 0; i < 40; i++) {
      const a = hash(s, i + 2) * Math.PI * 2, r = 5 + hash(s, i + 60) * 4;
      const x = Math.round(p.x + Math.cos(a) * r), y = Math.round(p.y + Math.sin(a) * r);
      if (![[0, 0], [1, 0], [-1, 0], [0, -1]].every(([dx, dy]) => this.f.open(x + dx!, y + dy!))) continue;
      this.table = { x, y, at: clockSec, since: now };
      this.heaves = 0;
      this.tell(Turn.Set, SEIJA_ID, 0, x, y, { at: clockSec });
      return true;
    }
    return false;
  }

  private flip(clockSec: number, now: number): void {
    const t = this.table!, players = this.f.players();
    this.over = { at: clockSec, since: now };
    this.tell(Turn.Flip, SEIJA_ID, 0, t.x, t.y, { at: clockSec });
    const near = (r: Body) => Math.min(...players.map((p) => Math.hypot(p.x - r.x, p.y - r.y)));
    const seen = this.f.free().map((r) => ({ r, d: near(r) })).filter((q) => q.d < SEEN).sort((a, b) => a.d - b.d);
    for (const { r } of seen) {
      if (this.fallen.size >= FORGETFUL) break;
      if (hash(r.id, Math.floor(now)) < 0.3 || !this.f.lift(r.id)) continue;
      this.fallen.set(r.id, { x: r.x, y: r.y, skin: r.skinIdx, real: false });
      this.tell(Turn.Fall, r.id, r.skinIdx, r.x, r.y);
    }
  }

  private right(by: number, now: number): void {
    const t = this.table!;
    this.tell(Turn.Right, SEIJA_ID, 0, t.x, t.y, { to: by });
    let n = 0;
    for (const [id, b] of this.fallen) {
      if (b.real) continue;
      const to = this.landing(b.x, b.y, id + n), ms = 1900 + Math.round(((n++ + hash(id, 3)) / FORGETFUL) * (RAIN_SEC - 2.4) * 1000);
      this.rain.push({ id, x: to.x, y: to.y, at: now + ms });
      this.tell(Turn.Rain, id, b.skin, b.x, b.y, { tx: to.x, ty: to.y, to: ms });
    }
    this.clear();
  }

  private clear(): void {
    this.table = this.over = null;
    for (const m of [this.holding, this.fallen, this.heard]) m.clear();
  }

  /** Not quite where they set out from. */
  private landing(x: number, y: number, seed: number): { x: number; y: number } {
    for (let i = 0; i < 30; i++) {
      const a = hash(seed, i) * Math.PI * 2, r = 1.5 + hash(seed, i + 40) * 4;
      const p = { x: Math.round(x + Math.cos(a) * r), y: Math.round(y + Math.sin(a) * r) };
      if (this.f.open(p.x, p.y)) return p;
    }
    return { x: Math.round(x), y: Math.round(y) };
  }

  private often(id: number, now: number, ms: number): boolean {
    if (now - (this.heard.get(id) ?? -Infinity) < ms) return true;
    this.heard.set(id, now);
    return false;
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    const t = this.table;
    if (!t) return;
    const held = this.holding.get(w.id);
    if (msg.a === Turn.Hold) {
      if (this.fallen.has(w.id) || (held && this.often(w.id, now, 120))) return;
      this.holding.set(w.id, { x: w.x, y: w.y, skin: w.skinIdx });
      this.tell(Turn.Hold, w.id, w.skinIdx, w.x, w.y);
    } else if (msg.a === Turn.Fall) {
      if (this.fallen.has(w.id) || (!this.over && !held)) return;
      this.holding.delete(w.id);
      if (this.over) this.fallen.set(w.id, { x: w.x, y: w.y, skin: w.skinIdx, real: true });
      this.tell(Turn.Fall, w.id, w.skinIdx, w.x, w.y);
    } else if (msg.a === Turn.Drift) {
      const tx = Number(msg.tx);
      if (!this.fallen.has(w.id) || !Number.isFinite(tx) || this.often(w.id, now, DRIFT_MS)) return;
      this.tell(Turn.Drift, w.id, w.skinIdx, w.x, w.y, { tx: Math.round(Math.max(-1, Math.min(1, tx)) * 100) / 100 });
    } else if (msg.a === Turn.Heave) {
      if (!held || !this.over || now - this.over.since < SAT_SEC * 1000 || Math.hypot(w.x - t.x, w.y - t.y) > TABLE_REACH || this.often(w.id, now, HEAVE_MS)) return;
      this.tell(Turn.Heave, w.id, w.skinIdx, t.x, t.y, { to: ++this.heaves });
      if (this.heaves >= HEAVES) this.right(w.id, now);
    }
  }

  tick(clockSec: number, now: number): void {
    if (this.rain.length > 0) {
      for (const r of this.rain) if (now >= r.at && this.f.at(r.id)) {
        this.f.carry(r.id, r.x, r.y);
        this.f.drop(r.id);
      }
      this.rain = this.rain.filter((r) => now < r.at);
    }
    if (!this.table) {
      const day = campusDay(clockSec), late = campusMinute(clockSec) - turnAt(day);
      if (this.done !== day && late >= 0 && late < LATE_MIN && this.set(clockSec, now)) this.done = day;
    } else if (!this.over) {
      if (now - this.table.since >= WARN_SEC * 1000) this.flip(clockSec, now);
    } else if (now - this.over.since >= TURN_SEC * 1000) this.right(0, now);
  }

  greet(): ToyEvent[] {
    const t = this.table;
    if (!t) return [];
    const out: ToyEvent[] = [{ k: "turn", id: SEIJA_ID, skin: 0, x: t.x, y: t.y, a: Turn.Set, at: t.at }];
    if (this.over) out.push({ k: "turn", id: SEIJA_ID, skin: 0, x: t.x, y: t.y, a: Turn.Flip, at: this.over.at });
    for (const [a, who] of [[Turn.Hold, this.holding], [Turn.Fall, this.fallen]] as const) for (const [id, b] of who) out.push({ k: "turn", id, skin: b.skin, x: tenth(b.x), y: tenth(b.y), a });
    return out;
  }

  emptied(): void {
    for (const [id, b] of this.fallen) if (!b.real && this.f.at(id)) this.f.drop(id);
    for (const r of this.rain) if (this.f.at(r.id)) this.f.drop(r.id);
    this.rain = [];
    this.clear();
  }

  left(id: number): void {
    if (this.fallen.get(id)?.real || this.holding.has(id)) this.tell(Turn.Fall, id, 0, 0, 0, { to: -1 });
    for (const m of [this.holding, this.fallen, this.heard]) m.delete(id);
  }
}
