/**
 * Yukari's house (`mats.ts`): a hundred rooms and only twelve mats. Ran runs to put one under your foot before you notice.
 * Walk straight and she is ahead of you; turn sharply and she is not. She takes up whichever has been stood on least
 * lately, never one with somebody on it, and never the one Chen is asleep on. Nobody is moved: whoever finds no floor
 * hangs about below until she has brought some.
 */
import { Dir } from "./protocol";
import type { ToyAsk, ToyEvent } from "./toys";

export const MAYOHIGA = "mayohiga";
export const MAT_KINDS: ReadonlySet<string> = new Set(["mat"]);
export const inMayohiga = (roomId: string): boolean => roomId === MAYOHIGA;

/** Rooms along a side, tiles along a room, and the tile where the first one begins. */
export const ACROSS = 10;
export const ROOM = 3;
export const EDGE = 2;
export const ROOMS = ACROSS * ACROSS;
export const MATS = 12;
/** Neither room nor mat: the veranda, which stays where it is. */
export const NOWHERE = -1;

/** Out of doors, a mat that belongs to no floor. */
export const LOOSE_MAT = { x: 6, y: 22 } as const;

export const enum Mat {
  /** Mat `tx` is in room `to`, and has been. */
  Here = 0,
  /** Ran is off to room `to` with mat `tx`, and will be `ty` ms about it. */
  Fetch = 1,
  /** No floor in room `to`. */
  Fall = 2,
  /** Yukari is in bed in room `to`. */
  Bed = 3,
  /** The quilt goes back up, `to` times so far today. */
  Tuck = 4,
  /** Chen has lain down in room `to`. */
  Cat = 5,
  /** Everybody at once. */
  Busy = 6,
}

/** Which room that is. One is still in `was` with a foot over the sill. */
export function roomAt(x: number, y: number, was = NOWHERE): number {
  if (was >= 0) {
    const m = middle(was);
    if (Math.abs(x - m.x) < ROOM / 2 + SILL && Math.abs(y - m.y) < ROOM / 2 + SILL) return was;
  }
  const c = Math.floor((x + 0.5 - EDGE) / ROOM), r = Math.floor((y + 0.5 - EDGE) / ROOM);
  return c < 0 || r < 0 || c >= ACROSS || r >= ACROSS ? NOWHERE : r * ACROSS + c;
}
const SILL = 0.3;

export function middle(room: number): { x: number; y: number } {
  return { x: EDGE + (room % ACROSS) * ROOM + (ROOM - 1) / 2, y: EDGE + Math.floor(room / ACROSS) * ROOM + (ROOM - 1) / 2 };
}

/** How many rooms from one to the other, the way one walks. */
export function apart(a: number, b: number): number {
  return Math.abs((a % ACROSS) - (b % ACROSS)) + Math.abs(Math.floor(a / ACROSS) - Math.floor(b / ACROSS));
}

/** One room on, in that direction. */
export function beyond(room: number, dir: Dir): number {
  const c = (room % ACROSS) + (dir === Dir.Right ? 1 : dir === Dir.Left ? -1 : 0);
  const r = Math.floor(room / ACROSS) + (dir === Dir.Up ? 1 : dir === Dir.Down ? -1 : 0);
  return c < 0 || r < 0 || c >= ACROSS || r >= ACROSS ? NOWHERE : r * ACROSS + c;
}

interface Soul {
  readonly id: number;
  readonly skinIdx: number;
  readonly roomId: string;
  readonly x: number;
  readonly y: number;
  readonly dir: number;
}

export interface MatField {
  souls(roomId: string): Iterable<Soul>;
  tell(roomId: string, ev: ToyEvent): void;
}

/** Ahead of whoever keeps going the same way, at most. */
const AHEAD = 3;
/** Look somewhere for this long, and she has seen you looking. */
const LOOK_MS = 520;
const LAY_MS = 230;
/** From the far end of the house, and with an apology. */
const RESCUE_MS = 1150;
const CAT_MS = 26_000;
const BED_MS = 5200;
const TUCK_REACH = 1.6;
/** So many without a floor in so short a time, and it is no longer anybody's fault in particular. */
export const RUSH = 6;
const RUSH_MS = 12_000;
/** The first ones are by the veranda, where people come in. */
const DOORSTEP = [26, 23, 25, 24, 13, 6, 3, 16, 15, 14, 5, 4] as const;

interface Walker {
  room: number;
  heading: Dir | -1;
  run: number;
  look: Dir;
  since: number;
  fell: boolean;
  skin: number;
}

export class Mats {
  /** Which room each mat is in, and when it was last wanted. */
  readonly at: number[] = [...DOORSTEP];
  private readonly used: number[] = DOORSTEP.map(() => 0);
  private readonly who = new Map<number, Walker>();
  private job: { mat: number; to: number; until: number } | null = null;
  private readonly falls: number[] = [];
  bed = 77;
  cat = DOORSTEP[7] as number;
  private catAt = 0;
  private bedAt = 0;
  private tucked = 0;
  private rushAt = 0;
  private n = 0;

  constructor(private readonly f: MatField) {}

  private tell(a: Mat, to: number, id = 0, skin = 0, tx = 0, ty = 0): void {
    this.f.tell(MAYOHIGA, this.ev(a, to, id, skin, tx, ty));
  }
  private ev(a: Mat, to: number, id = 0, skin = 0, tx = 0, ty = 0): ToyEvent {
    return { k: "mat", id, skin, x: 0, y: 0, a, to, tx, ty };
  }

  floor(room: number): boolean {
    return room < 0 || this.at.includes(room);
  }

  fell(id: number): boolean {
    return this.who.get(id)?.fell ?? false;
  }

  ask(s: Soul, msg: ToyAsk, now: number): void {
    if (msg.a !== Mat.Tuck || this.bedAt > now || this.fell(s.id) || roomAt(s.x, s.y) !== this.bed || !this.floor(this.bed)) return;
    const m = middle(this.bed);
    if (Math.hypot(s.x - m.x, s.y - m.y) > TUCK_REACH) return;
    this.bedAt = now + BED_MS;
    this.tell(Mat.Tuck, ++this.tucked, s.id, s.skinIdx);
  }

  greet(): ToyEvent[] {
    const out = this.at.map((room, i) => this.ev(Mat.Here, room, 0, 0, i));
    if (this.job) out.push(this.ev(Mat.Fetch, this.job.to, 0, 0, this.job.mat, LAY_MS));
    for (const [id, w] of this.who) if (w.fell) out.push(this.ev(Mat.Fall, w.room, id, w.skin));
    out.push(this.ev(Mat.Bed, this.bed), this.ev(Mat.Cat, this.cat));
    return out;
  }

  left(id: number): void {
    this.who.delete(id);
  }

  tick(now: number): void {
    const want: number[] = [], under = new Set<number>([this.cat]);
    let anybody = false;
    for (const s of this.f.souls(MAYOHIGA)) {
      anybody = true;
      this.watch(s, now);
      const w = this.who.get(s.id)!;
      if (w.room < 0) {
        // On the veranda, and about to come in
        const first = roomAt(s.x, EDGE);
        if (first >= 0) want.push(first);
        continue;
      }
      under.add(w.room);
      if (w.fell) want.unshift(w.room);
    }
    if (this.job && now >= this.job.until) this.lay(now);
    if (!anybody) return;
    this.moves(now);
    if (this.job) return;
    // Whoever has nothing to stand on first, and then whoever will not in a moment
    for (let k = 1; k <= AHEAD; k++) for (const w of this.who.values()) {
      if (w.fell || k > w.run) continue;
      let to = w.room;
      if (to < 0) continue;
      for (let i = 0; i < k && to >= 0; i++) to = beyond(to, w.heading as Dir);
      if (to >= 0) want.push(to);
    }
    const to = want.find((r) => !this.at.includes(r));
    if (to === undefined) return;
    const mat = this.spare(under, want);
    if (mat < 0) return;
    let ms = LAY_MS;
    for (const w of this.who.values()) if (w.fell && w.room === to) ms = RESCUE_MS;
    this.at[mat] = NOWHERE;
    this.job = { mat, to, until: now + ms };
    this.tell(Mat.Fetch, to, 0, 0, mat, ms);
  }

  private watch(s: Soul, now: number): void {
    let w = this.who.get(s.id);
    if (!w) this.who.set(s.id, (w = { room: roomAt(s.x, s.y), heading: -1, run: 0, look: s.dir as Dir, since: now, fell: false, skin: s.skinIdx }));
    if (s.dir !== w.look) {
      w.look = s.dir as Dir;
      w.since = now;
    }
    const room = roomAt(s.x, s.y, w.room);
    if (room !== w.room) {
      const way = [Dir.Down, Dir.Left, Dir.Right, Dir.Up].find((d) => w.room >= 0 && beyond(w.room, d) === room) ?? (w.room < 0 ? Dir.Up : w.look);
      w.run = way === w.heading ? Math.min(AHEAD, w.run + 1) : 1;
      w.heading = way;
      w.room = room;
      w.fell = false;
    } else if (w.look !== w.heading && now - w.since >= LOOK_MS) {
      w.heading = w.look;
      w.run = 1;
    }
    const i = this.at.indexOf(w.room);
    if (i >= 0) {
      this.used[i] = ++this.n;
      w.fell = false;
    } else if (w.room >= 0 && !w.fell && !(this.job && this.job.to === w.room && this.job.until - now < 90)) {
      w.fell = true;
      w.run = 0;
      this.tell(Mat.Fall, w.room, s.id, s.skinIdx);
      this.falls.push(now);
      while (this.falls.length && now - this.falls[0]! > RUSH_MS) this.falls.shift();
      if (this.falls.length >= RUSH && now > this.rushAt) {
        this.rushAt = now + RUSH_MS;
        this.tell(Mat.Busy, this.falls.length);
      }
    }
  }

  private lay(now: number): void {
    const { mat, to } = this.job!;
    this.job = null;
    this.at[mat] = to;
    this.used[mat] = ++this.n;
    this.tell(Mat.Here, to, 0, 0, mat);
    for (const w of this.who.values()) if (w.fell && w.room === to) {
      w.fell = false;
      // They were going somewhere, and she has now seen where
      w.run = 1;
      w.since = now;
    }
  }

  /** The one nobody has stood on for longest. */
  private spare(under: ReadonlySet<number>, want: readonly number[]): number {
    let best = -1;
    for (let i = 0; i < MATS; i++) {
      if (under.has(this.at[i]!) || want.includes(this.at[i]!)) continue;
      if (best < 0 || this.used[i]! < this.used[best]!) best = i;
    }
    return best;
  }

  /** Chen turns round three times somewhere else, and Yukari does not wake up at all. */
  private moves(now: number): void {
    if (now >= this.catAt) {
      if (this.catAt) {
        const free = this.at.filter((r) => r >= 0 && r !== this.cat);
        this.cat = free[this.n % free.length] ?? this.cat;
        this.tell(Mat.Cat, this.cat);
      }
      this.catAt = now + CAT_MS;
    }
    if (this.bedAt && now >= this.bedAt) {
      this.bedAt = 0;
      const far = Array.from({ length: ROOMS }, (_, r) => r).filter((r) => apart(r, this.bed) >= 6 && r >= ACROSS * 2 && !BUSY.has(r));
      this.bed = far[(this.n * 7 + this.tucked * 13) % far.length]!;
      this.tell(Mat.Bed, this.bed);
    }
  }
}

/** Rooms with something large in the middle of the wall: no room for a bed. */
export const THINGS = [
  { room: 10, id: "yk_tv" }, { room: 18, id: "yk_post" }, { room: 22, id: "yk_kotatsu" }, { room: 29, id: "yk_vending" },
  { room: 34, id: "yk_tansu" }, { room: 37, id: "yk_sign" }, { room: 41, id: "yk_clock" }, { room: 48, id: "yk_kotatsu" },
  { room: 53, id: "yk_phone" }, { room: 60, id: "yk_vending" }, { room: 66, id: "yk_tansu" }, { room: 69, id: "yk_tv" },
  { room: 71, id: "yk_sign" }, { room: 85, id: "yk_kotatsu" }, { room: 90, id: "yk_door" }, { room: 98, id: "yk_clock" },
] as const;
const BUSY: ReadonlySet<number> = new Set(THINGS.map((t) => t.room));
