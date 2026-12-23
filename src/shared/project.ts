/**
 * The group project (`project.ts`): one enormous engine, four seats, and a lever in front of each. It goes where the
 * four of them agree it should go. It has to be at the library before the deadline, preferably with most of it still on.
 */
import type { Body, CampusField } from "./field";
import { hash } from "./field";
import type { ToyAsk, ToyEvent } from "./toys";

export const YARD = { x: 20, y: 11 } as const;
export const HAND_IN = { x: -17, y: 16 } as const;
export const HAND_IN_REACH = 2.4;
export const CREW = 4;
export const PIECES = 9;
export const DEADLINE_SEC = 75;
/** Whom everybody aboard says they are holding on to. */
export const ENGINE_ID = -20;
const GATHER_MS = 5000;
export const BOARD_REACH = 3.4;
const TOP = 5.6;
const POSE_MS = 120;
/** How far out from the middle it bumps into things. */
const HALF = 0.75;
const DEEP = 0.3;
/** The way, as far as anybody can agree on one. */
const WAY = [YARD, { x: 16, y: 10 }, { x: 0, y: 10 }, { x: 0, y: 16 }, HAND_IN] as const;
const LOOK_AHEAD = 2.6;
/** How hard a resident pulls the right way. They are being polite about it. */
const SENSE = 0.42;

/** Where seat `i` is, from the middle of it. */
export const seatAt = (i: number): { x: number; y: number } => ({ x: i % 2 ? 0.62 : -0.62, y: i < 2 ? 0.3 : -0.3 });

export const enum Project {
  /** Asked for: a seat, please. Told, and told again now and then: `id` is in seat `to`. */
  Seat = 1,
  /** Asked for: that way (`to` 0 none, then clockwise from north). Told: resident `id` has had idea `tx`. */
  Opinion = 2,
  /** It is at x, y, doing `tx`, `ty` (tiles a second); `to` pieces are left, `at` seconds to go. */
  Pose = 3,
  /** It has hit something. `to` pieces left. */
  Bang = 4,
  /** Handed in: `to` pieces, `tx` seconds to spare. */
  Done = 5,
  /** Too late, or nobody is left on it. */
  Off = 6,
  /** `id` has got down. */
  Down = 7,
}

export const IDEAS = 6;
/** Which way a resident pulls instead, while they have the idea. */
const PULL = [[0, -1], [1, 0], [0, 1], [-0.6, -0.8], [1, 0.5], [0, 0]] as const;

export function compass(dir: number): { x: number; y: number } {
  if (dir < 1 || dir > 8) return { x: 0, y: 0 };
  const a = ((dir - 1) / 8) * Math.PI * 2;
  return { x: Math.sin(a), y: Math.cos(a) };
}

export function headingOf(x: number, y: number): number {
  if (Math.hypot(x, y) < 0.2) return 0;
  return (Math.round((Math.atan2(x, y) / (Math.PI * 2)) * 8 + 8) % 8) + 1;
}

export function gradeOf(pieces: number): string {
  if (pieces >= 8) return pieces === PIECES ? "A+" : "A";
  if (pieces >= 6) return "B";
  return pieces >= 3 ? "C" : "D, for the smell";
}

interface Seat {
  id: number;
  resident: boolean;
  want: number;
  idea: number;
  ideaUntil: number;
}

export class GroupProject {
  x: number = YARD.x;
  y: number = YARD.y;
  vx = 0;
  vy = 0;
  pieces = PIECES;
  private readonly seats: Array<Seat | null> = [null, null, null, null];
  private readonly coming: number[] = [];
  private gatherUntil = 0;
  private dueAt = 0;
  private leg = 1;
  private saidAt = 0;
  private seatedAt = 0;
  private bangAt = 0;
  private serial = 0;

  constructor(private readonly f: CampusField) {}

  get running(): boolean {
    return this.gatherUntil !== 0;
  }

  /** Is this one of ours, and still within reach of it? */
  carries(w: Body): boolean {
    return this.seats.some((s) => s?.id === w.id) && Math.hypot(w.x - this.x, w.y - this.y) < 6;
  }

  private ev(a: Project, id: number, skin: number, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "project", id, skin, x: Math.round(this.x * 100) / 100, y: Math.round(this.y * 100) / 100, a, ...more };
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    const mine = this.seats.find((s) => s?.id === w.id);
    if (msg.a === Project.Opinion) {
      if (mine) mine.want = Math.max(0, Math.min(8, (msg.to ?? 0) | 0));
      return;
    }
    if (msg.a === Project.Down) return this.left(w.id);
    if (msg.a !== Project.Seat || mine || Math.hypot(w.x - this.x, w.y - this.y) > BOARD_REACH) return;
    if (!this.running) this.begin(now);
    // A place, or one that a resident will give up with visible relief
    let i = this.seats.findIndex((s) => s === null);
    if (i < 0) i = this.seats.findIndex((s) => s?.resident);
    if (i < 0) return;
    const old = this.seats[i];
    if (old) this.f.drop(old.id);
    this.sit(i, w.id, w.skinIdx, false);
  }

  private begin(now: number): void {
    this.x = YARD.x;
    this.y = YARD.y;
    this.vx = this.vy = 0;
    this.pieces = PIECES;
    this.leg = 1;
    this.serial++;
    this.gatherUntil = now + GATHER_MS;
    this.dueAt = 0;
    const near = this.f.free().map((r) => ({ id: r.id, d: Math.hypot(r.x - YARD.x, r.y - YARD.y) })).filter((r) => r.d < 30).sort((p, q) => p.d - q.d);
    for (const r of near.slice(0, CREW - 1)) {
      this.coming.push(r.id);
      this.f.send(r.id, YARD.x, YARD.y + 1, 6);
    }
  }

  private sit(i: number, id: number, skin: number, resident: boolean): void {
    this.seats[i] = { id, resident, want: 0, idea: -1, ideaUntil: 0 };
    this.f.tell(this.ev(Project.Seat, id, skin, { to: i }));
  }

  tick(dt: number, now: number): void {
    if (!this.running) return;
    this.seats.forEach((s, i) => {
      if (!s) return;
      const b = this.f.at(s.id);
      // Fallen off, gone indoors, or gone altogether
      if (!b || (!s.resident && Math.hypot(b.x - this.x, b.y - this.y) > 6)) this.vacate(i);
    });
    if (!this.seats.some((s) => s && !s.resident)) return this.stop(Project.Off);
    if (!this.dueAt) {
      this.pose(now);
      if (now < this.gatherUntil && !(this.coming.length > 0 && this.coming.every((id) => this.close(id)) && now > this.gatherUntil - GATHER_MS + 1500)) return;
      for (const id of this.coming.splice(0)) {
        this.f.dismiss(id);
        const i = this.seats.findIndex((s) => s === null);
        const b = this.f.at(id);
        if (i >= 0 && b && Math.hypot(b.x - this.x, b.y - this.y) < 12 && this.f.lift(id)) this.sit(i, id, b.skinIdx, true);
      }
      this.dueAt = now + DEADLINE_SEC * 1000;
      return;
    }
    if (now >= this.dueAt) return this.stop(Project.Off);
    this.drive(Math.min(0.1, dt), now);
    this.seats.forEach((s, i) => {
      if (s?.resident) this.f.carry(s.id, this.x + seatAt(i).x, this.y + seatAt(i).y);
    });
    this.pose(now);
    if (Math.hypot(this.x - HAND_IN.x, this.y - HAND_IN.y) <= HAND_IN_REACH) this.stop(Project.Done, now);
  }

  private close(id: number): boolean {
    const b = this.f.at(id);
    return b !== null && Math.hypot(b.x - this.x, b.y - this.y) < 2.5;
  }

  private drive(dt: number, now: number): void {
    // A little way ahead on the line they have drawn on the back of the assignment
    let to: { x: number; y: number } = HAND_IN;
    for (;;) {
      const a = WAY[this.leg - 1]!, b = WAY[this.leg]!;
      const len = Math.hypot(b.x - a.x, b.y - a.y);
      const ux = (b.x - a.x) / len, uy = (b.y - a.y) / len;
      const along = (this.x - a.x) * ux + (this.y - a.y) * uy;
      if (along > len - 1 && this.leg < WAY.length - 1) {
        this.leg++;
        continue;
      }
      const s = Math.min(len, Math.max(0, along) + LOOK_AHEAD);
      to = { x: a.x + ux * s, y: a.y + uy * s };
      break;
    }
    const d = Math.hypot(to.x - this.x, to.y - this.y) || 1;
    let ox = 0, oy = 0, n = 0;
    this.seats.forEach((s, i) => {
      if (!s) return;
      n++;
      if (!s.resident) {
        const o = compass(s.want);
        ox += o.x;
        oy += o.y;
        return;
      }
      if (now >= s.ideaUntil) {
        const roll = hash(this.serial * 97 + i, Math.floor(now / 100));
        // Sensible for a while, and then it comes to them
        const had = s.idea >= 0;
        s.idea = had || roll > 0.7 ? -1 : Math.floor((roll / 0.7) * IDEAS);
        s.ideaUntil = now + (s.idea >= 0 ? 2200 : 2600 + roll * 2500);
        if (s.idea >= 0) this.f.tell(this.ev(Project.Opinion, s.id, 0, { tx: s.idea }));
      }
      const [px, py] = s.idea >= 0 ? PULL[s.idea]! : [((to.x - this.x) / d) * SENSE, ((to.y - this.y) / d) * SENSE];
      ox += px;
      oy += py;
    });
    const k = 1 - Math.exp(-dt * 1.7);
    this.vx += ((ox / Math.max(1, n)) * TOP - this.vx) * k;
    this.vy += ((oy / Math.max(1, n)) * TOP - this.vy) * k;
    const fits = (x: number, y: number) => ([[0, 0], [-1, -1], [1, -1], [-1, 1], [1, 1]] as const).every(([a, b]) => this.f.open(Math.round(x + a * HALF), Math.round(y + b * DEEP)));
    const nx = this.x + this.vx * dt, ny = this.y + this.vy * dt;
    const stuck = !fits(this.x, this.y);
    const hitX = !stuck && !fits(nx, this.y), hitY = !stuck && !fits(this.x, ny);
    const hard = Math.max(hitX ? Math.abs(this.vx) : 0, hitY ? Math.abs(this.vy) : 0);
    if (hitX) this.vx *= -0.55;
    else this.x = nx;
    if (hitY) this.vy *= -0.55;
    else if (fits(this.x, ny) || stuck) this.y = ny;
    if (hard > 1.2 && now - this.bangAt > 700) {
      this.bangAt = now;
      this.pieces = Math.max(1, this.pieces - 1);
      this.f.tell(this.ev(Project.Bang, 0, 0, { to: this.pieces }));
    }
  }

  private pose(now: number): void {
    if (now - this.saidAt < POSE_MS) return;
    this.saidAt = now;
    // For whoever has just come round the corner
    if (now - this.seatedAt > 2500) {
      this.seatedAt = now;
      this.seats.forEach((s, i) => s && this.f.tell(this.ev(Project.Seat, s.id, this.f.at(s.id)?.skinIdx ?? 0, { to: i })));
    }
    this.f.tell(this.ev(Project.Pose, 0, 0, { tx: Math.round(this.vx * 100) / 100, ty: Math.round(this.vy * 100) / 100, to: this.pieces, at: this.dueAt ? Math.ceil((this.dueAt - now) / 1000) : 0 }));
  }

  private vacate(i: number): void {
    const s = this.seats[i];
    if (!s) return;
    this.seats[i] = null;
    if (s.resident) this.f.drop(s.id);
    this.f.tell(this.ev(Project.Down, s.id, 0));
  }

  private stop(how: Project.Done | Project.Off, now = 0): void {
    this.f.tell(this.ev(how, 0, 0, { to: this.pieces, tx: how === Project.Done ? Math.round((this.dueAt - now) / 1000) : 0 }));
    this.seats.forEach((_, i) => this.vacate(i));
    for (const id of this.coming.splice(0)) this.f.dismiss(id);
    this.gatherUntil = this.dueAt = 0;
    this.x = YARD.x;
    this.y = YARD.y;
  }

  left(id: number): void {
    const i = this.seats.findIndex((s) => s?.id === id);
    if (i >= 0) this.vacate(i);
  }
}
