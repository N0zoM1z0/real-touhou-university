/**
 * Somebody has to push the sun (`sunball.ts`). The bell has been struck a hundred and eight times and it is still dark:
 * Okuu has sat down on the sun for a moment, somewhere on the south side of the campus, and gone to sleep. It rolls if
 * people lean on it, and it is day wherever it is. Her vent will put it where it belongs.
 */
import { campusMinute } from "./campus_clock";
import { type Body, type CampusField, hash, tenth } from "./field";
import { type Eve, SUN_BY } from "./newyear";
import type { Dir } from "./protocol";
import { onTheWay, VENT } from "./sweep";
import type { ToyAsk, ToyEvent } from "./toys";

type Spot = { readonly x: number; readonly y: number };

export const OKUU_ID = -47;
export const SUN_START: Spot = { x: -6, y: -16 };
/** Three tiles across, in tiles. */
export const SUN_R = 1.5;
/** From this close one can lean on it. */
export const LEAN_REACH = SUN_R + 1.1;
/** It is day this far from it. */
export const DAY_R = 7.5;
/** Not before the year has turned, and has had a moment to look at itself. */
export const SUN_FROM = 6;
const BELL_BY = 5 * 60 + 10;
/** Whoever else is using the campus will have to share it from here on. */
const NO_LATER = 5 * 60 + 25;
/** Nobody has touched it for the second, and it has lain about for the first. */
const PATIENCE = 110;
const TOUCHED = 25;
export const SINK_SEC = 2.4;
/** She wakes up, and then she sees to it. */
export const WAKE_SEC = 2;
export const BOUNCE_SEC = 5.4;
/** Into the vent, a bad noise, and up. */
export const LAUNCH_SEC = 3.6;
/** In campus minutes, how long before the last minute she has to wake. */
const OWN_MIN = Math.ceil(((WAKE_SEC + BOUNCE_SEC + LAUNCH_SEC) / 40) * 60) + 1;
const HELPERS = 3;
const HELP = 0.6;
const SLEEPERS = 3;
/** Flat for this long at the most, and then left alone for this long. */
export const FLAT_MS = 3600;
const SPARED_MS = 9000;
const LEAN_MS = 700;
const POSE_MS = 120;
const IDLE_MS = 1500;
const IN = 1.3;

export enum Sun {
  /** It is at x, y, going tx, ty. `to` people are leaning on it. Has been lying about since `at`. */
  Here = 1,
  /** Asked for: that way (tx, ty). */
  Lean = 2,
  /** It has gone over `id`. */
  Flat = 3,
  /** Into the water at x, y, since `at`, and out again at tx, ty. */
  Sink = 4,
  /** Resident `id` is asleep at x, y. */
  Nap = 5,
  /** Resident `id` is helping, or (`to` 0) has done enough. */
  Help = 6,
  /** She has woken up, at `at`, and takes it from here by way of `list` (in tenths). */
  Alone = 7,
  /** It is in the vent since `at`. */
  Launch = 8,
  /** It is up since `at`, and it is a day like any other. */
  Up = 9,
}

/** The way she does it: along `path` in bounces, `u` from 0 to 1. `z` is how high, 0 to 1. */
export function bounce(path: readonly Spot[], u: number): { x: number; y: number; z: number } {
  const n = path.length - 1;
  if (n < 1) return { x: path[0]?.x ?? VENT.x, y: path[0]?.y ?? VENT.y, z: 0 };
  const k = Math.max(0, Math.min(0.9999, u)) * n, i = Math.floor(k), f = k - i, a = path[i]!, b = path[i + 1]!;
  return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, z: Math.sin(f * Math.PI) };
}

const EIGHT = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]] as const;
const WEST = -39, EAST = 14, SOUTH = -27, NORTH = 0;
const cell = (x: number, y: number): number => (y - SOUTH) * 64 + (x - WEST);

/** Where something this size can roll, and how hard it is to get to the vent from there. */
export class Lie {
  private readonly far = new Map<number, number>();
  private readonly houses = new Map<number, boolean>();
  private readonly roomy = new Map<number, boolean>();

  constructor(private readonly f: Pick<CampusField, "open" | "wet">) {
    let ring: Spot[] = [];
    for (let x = VENT.x - 2; x <= VENT.x + 2; x++) for (let y = VENT.y - 2; y <= VENT.y + 2; y++) if (this.fits(x, y)) ring.push({ x, y });
    for (const p of ring) this.far.set(cell(p.x, p.y), Math.hypot(p.x - VENT.x, p.y - VENT.y));
    while (ring.length > 0) {
      const next: Spot[] = [];
      for (const p of ring) {
        const d = this.far.get(cell(p.x, p.y))!;
        for (const [dx, dy] of EIGHT) {
          const x = p.x + dx, y = p.y + dy, to = d + Math.hypot(dx, dy) * (this.hidden(p.x, p.y) ? 2.5 : 1);
          if (x <= WEST || x >= EAST || y <= SOUTH || y >= NORTH || to >= (this.far.get(cell(x, y)) ?? Infinity) - 1e-6 || !this.fits(x, y)) continue;
          // Not between two corners
          if (dx && dy && (!this.fits(p.x + dx, p.y) || !this.fits(p.x, p.y + dy))) continue;
          this.far.set(cell(x, y), to);
          next.push({ x, y });
        }
      }
      ring = next;
    }
  }

  private shut(x: number, y: number): boolean {
    return !this.f.open(x, y) && !this.f.wet(x, y);
  }

  /** Part of something at least two tiles by two. It goes over lanterns, but not over houses. */
  house(x: number, y: number): boolean {
    const key = (y + 128) * 512 + x + 128;
    let is = this.houses.get(key);
    if (is === undefined) this.houses.set(key, (is = this.walled(x, y)));
    return is;
  }

  private walled(x: number, y: number): boolean {
    if (!this.shut(x, y)) return false;
    for (const a of [-1, 1]) for (const b of [-1, 1]) if (this.shut(x + a, y) && this.shut(x, y + b) && this.shut(x + a, y + b)) return true;
    return false;
  }

  fits(x: number, y: number): boolean {
    const key = (y + 128) * 512 + x + 128;
    let is = this.roomy.get(key);
    if (is === undefined) this.roomy.set(key, (is = this.clear(x, y)));
    return is;
  }

  private clear(x: number, y: number): boolean {
    if (!this.f.open(x, y)) return false;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (this.house(x + a, y + b)) return false;
    return true;
  }

  /** Behind a roof, where nobody would see it. */
  private hidden(x: number, y: number): boolean {
    for (let a = -1; a <= 1; a++) for (let b = 1; b <= 4; b++) if (this.house(x + a, y - b)) return true;
    return false;
  }

  /** How hard it still is, or infinity. */
  steps(x: number, y: number): number {
    return this.far.get(cell(Math.round(x), Math.round(y))) ?? Infinity;
  }

  /** Which way it is from here. */
  way(x: number, y: number): Spot {
    const cx = Math.round(x), cy = Math.round(y);
    let best = this.steps(cx, cy), to: Spot | null = null;
    for (const [dx, dy] of EIGHT) {
      const d = this.steps(cx + dx, cy + dy);
      if (d < best && (!dx || !dy || (this.fits(cx + dx, cy) && this.fits(cx, cy + dy)))) {
        best = d;
        to = { x: cx + dx, y: cy + dy };
      }
    }
    const t = to ?? VENT, n = Math.max(1e-6, Math.hypot(t.x - x, t.y - y));
    return { x: (t.x - x) / n, y: (t.y - y) / n };
  }

  /** From here to the vent, every `every` tiles of it. */
  path(x: number, y: number, every: number): Spot[] {
    let p: Spot = { x: Math.round(x), y: Math.round(y) };
    const out: Spot[] = [{ x, y }];
    for (let i = 1; i < 120 && this.steps(p.x, p.y) > 1; i++) {
      const w = this.way(p.x, p.y), q = { x: Math.round(p.x + w.x), y: Math.round(p.y + w.y) };
      if (this.steps(q.x, q.y) >= this.steps(p.x, p.y)) break;
      p = q;
      if (i % every === 0) out.push(p);
    }
    return [...out, VENT];
  }

  /** The nearest tile it can roll from. */
  bank(x: number, y: number): Spot {
    let best: Spot = SUN_START, d = Infinity;
    for (let px = WEST + 1; px < EAST; px++) for (let py = SOUTH + 1; py < NORTH; py++) {
      const e = Math.hypot(px - x, py - y);
      if (e < d && this.steps(px, py) < Infinity) {
        d = e;
        best = { x: px, y: py };
      }
    }
    return best;
  }
}

/** How fast for this many pairs of arms, in tiles a second. */
export const pace = (arms: number): number => Math.min(1.9, 0.46 * Math.sqrt(arms));

type Phase = "rolls" | "sinks" | "alone" | "launch";
interface Helper {
  readonly id: number;
  readonly skin: number;
  held: boolean;
  readonly since: number;
}

const cent = (n: number): number => Math.round(n * 100) / 100;

export class SunBall {
  phase: Phase | null = null;
  x = SUN_START.x;
  y = SUN_START.y;
  vx = 0;
  vy = 0;
  private lie: Lie | null = null;
  private lookedAt = 0;
  private since = 0;
  private sinceClock = 0;
  private startedAt = 0;
  private startedClock = 0;
  private pushedAt = 0;
  private to: Spot = VENT;
  private path: Spot[] = [];
  private saidAt = 0;
  readonly leans = new Map<number, { x: number; y: number; at: number }>();
  readonly helpers: Helper[] = [];
  readonly naps = new Map<number, Spot & { skin: number }>();
  private readonly flats = new Map<number, number>();
  private readonly spared = new Map<number, number>();
  private helpAt = 0;

  /** `quiet`: nothing else has the whole campus just now. */
  constructor(private readonly f: CampusField, private readonly on: () => boolean, private readonly eve: Eve, private readonly quiet: () => boolean) {}

  get busy(): boolean {
    return this.phase !== null;
  }

  private ev(a: Sun, id = OKUU_ID, skin = 0, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "sun", id, skin, x: cent(this.x), y: cent(this.y), a, ...more };
  }

  private here(): ToyEvent {
    return this.ev(Sun.Here, OKUU_ID, 0, { tx: cent(this.vx), ty: cent(this.vy), to: this.leans.size + this.helpers.filter((h) => h.held).length, at: this.startedClock });
  }

  private late(): ToyEvent | null {
    if (this.phase === "sinks") return this.ev(Sun.Sink, OKUU_ID, 0, { tx: this.to.x, ty: this.to.y, at: this.sinceClock });
    if (this.phase === "alone") return this.ev(Sun.Alone, OKUU_ID, 0, { at: this.sinceClock, list: this.path.flatMap((p) => [Math.round(p.x * 10), Math.round(p.y * 10)]) });
    return this.phase === "launch" ? this.ev(Sun.Launch, OKUU_ID, 0, { at: this.sinceClock }) : null;
  }

  private enter(p: Phase, clock: number, now: number): void {
    this.phase = p;
    this.since = now;
    this.sinceClock = clock;
    this.vx = this.vy = 0;
    const ev = this.late();
    if (ev) this.f.tell(ev);
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    if (msg.a !== Sun.Lean || this.phase !== "rolls") return;
    const tx = Number(msg.tx), ty = Number(msg.ty), n = Math.hypot(tx, ty);
    if (!Number.isFinite(n) || n < 0.1 || this.flats.has(w.id) || this.f.rides(w.id)) return void this.leans.delete(w.id);
    const dx = this.x - w.x, dy = this.y - w.y, d = Math.hypot(dx, dy);
    if (d > LEAN_REACH + 0.4 || (dx * tx + dy * ty) / (d * n || 1) < 0.15) return void this.leans.delete(w.id);
    this.leans.set(w.id, { x: tx / n, y: ty / n, at: now });
  }

  tick(dt: number, clock: number, now: number): void {
    const { eve } = this, m = campusMinute(clock);
    // The bell is always done by then, whether or not anybody was here to count
    if (this.on() && eve.struck === null && m >= BELL_BY && m < 12 * 60) eve.struck = clock;
    if (!this.on() || eve.struck === null || eve.risen !== null) return this.phase ? this.clear() : undefined;
    // Struck before midnight: the old year has the right to be dark to the end
    if (m >= 12 * 60 || m < SUN_FROM) return;
    if (!this.phase) {
      if (m >= SUN_BY - OWN_MIN) {
        eve.risen = clock;
        this.f.tell(this.ev(Sun.Up, OKUU_ID, 0, { at: clock }));
      } else if (this.f.players().length > 0 && (this.quiet() || m >= NO_LATER)) this.start(clock, now);
      return;
    }
    for (const [id, until] of this.flats) if (now >= until) this.rise(id);
    if (this.phase === "rolls") return this.roll(Math.min(0.1, dt), m, clock, now);
    const sec = (now - this.since) / 1000;
    if (this.phase === "sinks") {
      if (sec < SINK_SEC) return;
      this.x = this.to.x;
      this.y = this.to.y;
      this.enter("rolls", clock, now);
      this.say(now, true);
    } else if (this.phase === "alone") {
      if (sec < WAKE_SEC + BOUNCE_SEC) return;
      this.launch(clock, now);
    } else if (sec >= LAUNCH_SEC) {
      eve.risen = clock;
      this.f.tell(this.ev(Sun.Up, OKUU_ID, 0, { at: clock }));
      this.clear();
    }
  }

  private start(clock: number, now: number): void {
    this.x = SUN_START.x;
    this.y = SUN_START.y;
    this.lie = new Lie(this.f);
    this.lookedAt = this.startedAt = this.pushedAt = now;
    this.startedClock = clock;
    this.helpAt = now + 1500;
    this.enter("rolls", clock, now);
    this.say(now, true);
    this.tuckIn(now);
  }

  /** On the grass beside the way, and none of them is going to notice anything until it is light. */
  private tuckIn(now: number): void {
    const way = this.lie!.path(this.x, this.y, 1), keep = this.f.posts();
    for (let i = 0; i < SLEEPERS; i++) {
      const p = way[Math.floor(way.length * (0.3 + i * 0.22))];
      if (!p) return;
      const at = [2, -2, 3, -3].map((d) => ({ x: Math.round(p.x) + (i & 1), y: Math.round(p.y) + d })).find((q) => this.f.open(q.x, q.y) && !keep.some((k) => Math.hypot(k.x - q.x, k.y - q.y) < 2) && !this.f.players().some((k) => Math.hypot(k.x - q.x, k.y - q.y) < 16));
      const r = at && onTheWay(this.f, at, [...this.naps.keys()], now + i * 1000);
      if (!r || !this.f.lift(r.id)) continue;
      this.f.carry(r.id, at.x, at.y);
      this.naps.set(r.id, { ...at, skin: r.skinIdx });
      this.f.tell(this.ev(Sun.Nap, r.id, r.skinIdx, at));
    }
  }

  private say(now: number, soon = false): void {
    const moving = Math.hypot(this.vx, this.vy) > 0.03;
    if (!soon && now - this.saidAt < (moving ? POSE_MS : IDLE_MS)) return;
    this.saidAt = now;
    this.f.tell(this.here());
  }

  private roll(dt: number, m: number, clock: number, now: number): void {
    if (now - this.lookedAt > 10_000) {
      this.lookedAt = now;
      this.lie = new Lie(this.f);
    }
    const lie = this.lie!, way = lie.way(this.x, this.y);
    let ax = 0, ay = 0;
    for (const [id, l] of this.leans) {
      if (now - l.at > LEAN_MS || !this.f.at(id)) {
        this.leans.delete(id);
        continue;
      }
      ax += l.x;
      ay += l.y;
    }
    if (this.leans.size > 0) this.pushedAt = now;
    const patient = now - this.startedAt < PATIENCE * 1000 || now - this.pushedAt < TOUCHED * 1000;
    if (m >= SUN_BY - OWN_MIN || !patient) {
      this.dismiss();
      this.path = lie.path(this.x, this.y, 7);
      return this.enter("alone", clock, now);
    }
    this.help(dt, ax, ay, way, now);
    const held = this.helpers.filter((h) => h.held).length, n = Math.hypot(ax, ay);
    let top = 0, hx = way.x, hy = way.y;
    if (n > 0.05) {
      // They go along with whoever is pushing, and know a little better where to
      const px = ax / n, py = ay / n, ok = px * way.x + py * way.y > -0.3;
      hx = ok ? px * 0.65 + way.x * 0.35 : px;
      hy = ok ? py * 0.65 + way.y * 0.35 : py;
      const k = (held * HELP) / Math.max(0.01, Math.hypot(hx, hy));
      ax += hx * k;
      ay += hy * k;
      top = pace(Math.hypot(ax, ay));
    } else if (held > 0 && this.f.players().some((p) => Math.hypot(p.x - this.x, p.y - this.y) < 9)) {
      // Somebody is watching. Something has to be seen to happen
      ax = way.x;
      ay = way.y;
      top = 0.24;
    }
    const all = Math.max(0.01, Math.hypot(ax, ay));
    // More people make it faster, and make it take longer to change its mind
    const ease = 1 - Math.exp(-dt / (0.75 + 0.1 * all));
    this.vx += ((ax / all) * top - this.vx) * ease;
    this.vy += ((ay / all) * top - this.vy) * ease;
    this.move(dt, way);
    if (this.f.wet(Math.round(this.x), Math.round(this.y))) {
      this.to = lie.bank(this.x, this.y);
      this.leans.clear();
      return this.enter("sinks", clock, now);
    }
    if (Math.hypot(this.x - VENT.x, this.y - VENT.y) < IN) return this.launch(clock, now);
    this.flatten(now);
    this.say(now);
  }

  private move(dt: number, way: Spot): void {
    const lie = this.lie!;
    const free = (x: number, y: number): boolean => {
      const cx = Math.round(x), cy = Math.round(y);
      if (Math.hypot(x - VENT.x, y - VENT.y) < 2) return true;
      if (cx <= WEST || cx >= EAST || cy <= SOUTH) return false;
      return this.f.wet(cx, cy) || lie.fits(cx, cy);
    };
    const nx = this.x + this.vx * dt, ny = this.y + this.vy * dt;
    // The ground has changed under it
    if (!free(this.x, this.y)) return void Object.assign(this, lie.bank(this.x, this.y));
    const quick = Math.hypot(this.vx, this.vy);
    if (free(nx, this.y)) this.x = nx;
    else {
      this.vx *= -0.25;
      this.vy += way.y * quick * 0.35;
    }
    if (free(this.x, ny)) this.y = ny;
    else {
      this.vy *= -0.25;
      this.vx += way.x * quick * 0.35;
    }
  }

  /** Whoever stands about gets to lend a hand. */
  private help(dt: number, ax: number, ay: number, way: Spot, now: number): void {
    const near = this.f.players().some((p) => Math.hypot(p.x - this.x, p.y - this.y) < 16);
    if (near && this.helpers.length < HELPERS && now >= this.helpAt) {
      this.helpAt = now + 1600;
      const close = this.f.free().filter((b) => !this.f.posted(b.id)).map((b) => ({ b, d: Math.hypot(b.x - this.x, b.y - this.y) })).filter((q) => q.d < 14).sort((p, q) => p.d - q.d)[0]?.b;
      const r = close ?? onTheWay(this.f, this, [...this.naps.keys(), ...this.helpers.map((h) => h.id)], now);
      if (r) this.helpers.push({ id: r.id, skin: r.skinIdx, held: false, since: now });
    }
    const n = Math.hypot(ax, ay), dx = n > 0.05 ? ax / n : way.x, dy = n > 0.05 ? ay / n : way.y, back = Math.atan2(-dy, -dx);
    [...this.helpers].forEach((h, i) => {
      const b = this.f.at(h.id);
      if (!b) return this.unhelp(h);
      const a = back + (i - 1) * 0.55, r = SUN_R + 0.45;
      const at = { x: this.x + Math.cos(a) * r, y: this.y + Math.sin(a) * r };
      if (!h.held) {
        const d = Math.hypot(b.x - this.x, b.y - this.y);
        this.f.send(h.id, Math.round(at.x), Math.round(at.y), 6);
        if (d > 3.2) return now - h.since > 14_000 ? this.unhelp(h) : undefined;
        this.f.dismiss(h.id);
        if (!this.f.lift(h.id)) return this.unhelp(h);
        h.held = true;
        this.f.tell(this.ev(Sun.Help, h.id, h.skin, { to: 1 }));
      }
      const gx = at.x - b.x, gy = at.y - b.y, g = Math.hypot(gx, gy), k = g > 0 ? Math.min(1, (4.5 * dt) / g) : 0;
      this.f.carry(h.id, b.x + gx * k, b.y + gy * k);
      this.f.face(h.id, facing(this.x - b.x, this.y - b.y));
    });
  }

  private unhelp(h: Helper): void {
    this.helpers.splice(this.helpers.indexOf(h), 1);
    this.f.dismiss(h.id);
    if (!h.held) return;
    this.f.drop(h.id);
    this.f.tell(this.ev(Sun.Help, h.id, h.skin, { to: 0 }));
  }

  /** Whoever is in front of it and has not been so lately. */
  private flatten(now: number): void {
    const v = Math.hypot(this.vx, this.vy);
    if (v < 0.4) return;
    const real = new Set(this.f.players().map((p) => p.id));
    for (const b of [...this.f.players(), ...this.f.free()]) {
      const dx = b.x - this.x, dy = b.y - this.y, d = Math.hypot(dx, dy);
      if (d > SUN_R - 0.1 || (dx * this.vx + dy * this.vy) / (d * v || 1) < 0.45 || now < (this.spared.get(b.id) ?? 0) || this.f.rides(b.id)) continue;
      if (!real.has(b.id) && (this.f.posted(b.id) || !this.f.lift(b.id))) continue;
      this.leans.delete(b.id);
      this.flats.set(b.id, now + FLAT_MS);
      this.spared.set(b.id, now + SPARED_MS);
      this.f.tell({ k: "sun", id: b.id, skin: b.skinIdx, x: tenth(b.x), y: tenth(b.y), a: Sun.Flat });
    }
  }

  private rise(id: number): void {
    this.flats.delete(id);
    if (this.f.at(id) && !this.f.players().some((p) => p.id === id)) this.f.drop(id);
  }

  private launch(clock: number, now: number): void {
    this.x = VENT.x;
    this.y = VENT.y;
    this.leans.clear();
    this.dismiss();
    this.enter("launch", clock, now);
  }

  private dismiss(): void {
    for (const h of [...this.helpers]) this.unhelp(h);
  }

  private clear(): void {
    this.dismiss();
    for (const id of [...this.flats.keys()]) this.rise(id);
    for (const id of this.naps.keys()) if (this.f.at(id)) this.f.drop(id);
    this.naps.clear();
    this.leans.clear();
    this.spared.clear();
    this.phase = null;
    this.vx = this.vy = 0;
  }

  greet(): ToyEvent[] {
    if (!this.on()) return [];
    if (this.eve.risen !== null) return [this.ev(Sun.Up, OKUU_ID, 0, { at: this.eve.risen })];
    if (!this.phase) return [];
    const now = this.late();
    return [this.here(), ...[...this.naps].map(([id, p]) => this.ev(Sun.Nap, id, p.skin, { x: p.x, y: p.y })), ...this.helpers.filter((h) => h.held).map((h) => this.ev(Sun.Help, h.id, h.skin, { to: 1 })), ...(now ? [now] : [])];
  }

  emptied(): void {
    this.clear();
  }

  left(id: number): void {
    this.leans.delete(id);
    this.flats.delete(id);
    this.spared.delete(id);
  }
}

/** Four ways to look, from which way it is. */
const facing = (dx: number, dy: number): Dir => (Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 2) : dy > 0 ? 3 : 0) as Dir;

/** Where a sunflower would come up, given a reason. More of them where there is `grass`. */
export const flowerAt = (x: number, y: number, grass: boolean): boolean => hash(x * 3 + 1, y * 5 + 2) < (grass ? 0.2 : 0.09);
