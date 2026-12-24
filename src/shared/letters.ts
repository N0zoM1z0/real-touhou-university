/**
 * Words have weight (`letters.ts`). Whatever is said in the stacks falls on the floor there, letter by letter, and goes on
 * being a thing: round ones roll, tall ones stand until they are pushed, a row of dashes is a plank. The server decides
 * where everything lies and who has walked into it, so it is the same heap for everybody. It only ever drops what has
 * already been said aloud, one character at a time.
 */
import { hash } from "./field";
import type { Tenant } from "./household";
import { type MansionField, STACKS, VAULT } from "./mansion";
import { Dir } from "./protocol";
import type { ToyEvent } from "./toys";

export const enum Word {
  /** Letter `to >> 1` (big if odd) is the character `tx`, `ty` of them long, and lands at `x`, `y` at the time `at`. */
  Fall = 0,
  /** Letter `to` goes from `x`, `y` to `tx`, `ty`. */
  Move = 1,
  /** Letter `to` falls over to the side `tx`. */
  Topple = 2,
  /** `id` has trodden on an S. */
  Spring = 3,
  /** `id` has trodden on a full stop. */
  Skid = 4,
  /** Something landed on the other end of `id`'s plank. Off to the side `tx`. */
  Fling = 5,
  /** Letter `to` has hit `id`, going `tx`, `ty`. */
  Bonk = 6,
  /** Asked for, and told: `id` digs themselves out. */
  Dig = 7,
  /** That is quite enough. */
  Cough = 8,
  /** Letter `to` is not here any more. */
  Gone = 9,
  /** Another floor: forget the last one. */
  Fresh = 10,
}

export const enum Cut {
  Block = 0,
  Round = 1,
  Tall = 2,
  Marble = 3,
  Spring = 4,
  Plank = 5,
}

const CUTS: ReadonlyArray<readonly [Cut, string]> = [
  [Cut.Round, "OoQ0@〇○◯●°"],
  [Cut.Tall, "IiLlTt1!|！｜丨"],
  [Cut.Marble, ".,·…。、，:;'\"’“”"],
  [Cut.Spring, "SsZz§"],
  [Cut.Plank, "-–—_=~ー一―"],
];
const cuts = new Map(CUTS.flatMap(([cut, all]) => [...all].map((c) => [c.codePointAt(0)!, cut] as const)));
export const cutOf = (cp: number): Cut => cuts.get(cp) ?? Cut.Block;

/** Shouted, or written with a brush. */
const heavy = (cp: number): boolean => cp >= 0x2e80;
export const LONGEST = 24;
/** Out of the mouth and on to the floor. */
export const DROP_SEC = 0.6;
const ROLL_SPEED = 7;
/** How wide one dash of a plank is. */
export const DASH = 0.5;
const SEESAW = 3;
/** This many, and somebody has had enough. */
export const TOO_MANY = 80;
const STALE_SEC = 90;
const KEPT = 70;

/** How far something that will go `far` has got, `sec` after it was pushed. */
export function rolled(far: number, sec: number): number {
  const t = Math.min(Math.max(0, sec), (2 * far) / ROLL_SPEED);
  return far <= 0 ? 0 : ROLL_SPEED * t - (ROLL_SPEED * ROLL_SPEED * t * t) / (4 * far);
}
export const rollSec = (far: number): number => (2 * far) / ROLL_SPEED;

interface Letter {
  n: number;
  cp: number;
  big: boolean;
  cut: Cut;
  len: number;
  skin: number;
  by: number;
  x: number;
  y: number;
  at: number;
  landed: boolean;
  down: number;
  going: { x: number; y: number; dx: number; dy: number; far: number; at: number; by: number } | null;
}

const fine = (v: number): number => Math.round(v * 100) / 100;

class Heap {
  readonly letters = new Map<number, Letter>();
  private readonly was = new Map<number, { x: number; y: number }>();
  private readonly restAt = new Map<number, number>();
  private readonly falling: Array<{ n: number; dir: number; at: number }> = [];
  private lastSaid = 0;
  private coughAt = Infinity;

  constructor(private readonly room: string, private readonly f: MansionField, private readonly next: () => number, private readonly swept: ((all: Letter[], clockSec: number) => void) | null) {}

  private tell(a: Word, id: number, x: number, y: number, more: Partial<ToyEvent> = {}): void {
    this.f.tell(this.room, { k: "word", id, skin: 0, x: fine(x), y: fine(y), a, ...more });
  }

  private open(x: number, y: number): boolean {
    return this.f.open(this.room, Math.round(x), Math.round(y));
  }

  private fall(l: Letter): ToyEvent {
    return { k: "word", id: l.by, skin: l.skin, x: fine(l.x), y: fine(l.y), a: Word.Fall, to: l.n * 2 + (l.big ? 1 : 0), tx: l.cp, ty: l.len, at: l.at };
  }

  add(l: Omit<Letter, "n" | "landed" | "down" | "going">): void {
    const all: Letter = { ...l, n: this.next(), landed: false, down: 0, going: null };
    this.letters.set(all.n, all);
    this.f.tell(this.room, this.fall(all));
  }

  greet(): ToyEvent[] {
    const fresh: ToyEvent = { k: "word", id: 0, skin: 0, x: 0, y: 0, a: Word.Fresh };
    return [fresh, ...[...this.letters.values()].flatMap((l) => [this.fall(l), ...(l.down ? [{ k: "word" as const, id: 0, skin: 0, x: 0, y: 0, a: Word.Topple, to: l.n, tx: l.down, at: 0 }] : [])])];
  }

  say(s: Tenant, text: string, clockSec: number): void {
    this.lastSaid = clockSec;
    const shout = /\p{Lu}/u.test(text) && !/\p{Ll}/u.test(text) && text.length > 2;
    const cells: Array<{ cp: number; len: number; at: number; big: boolean }> = [];
    let x = 0;
    for (const c of [...text].slice(0, 60)) {
      const cp = c.codePointAt(0)!, cut = cutOf(cp), last = cells[cells.length - 1];
      const big = shout || heavy(cp);
      if (/\s/.test(c)) {
        x += DASH;
        continue;
      }
      if (cut === Cut.Plank && last && cutOf(last.cp) === Cut.Plank && last.len < 8 && x - last.at < DASH * last.len + 0.01) {
        last.len++;
        x += DASH;
        continue;
      }
      if (cells.length >= LONGEST) break;
      cells.push({ cp, len: 1, at: x, big });
      x += big ? 0.8 : DASH;
    }
    const fx = s.dir === Dir.Left ? -1 : s.dir === Dir.Right ? 1 : 0;
    const fy = s.dir === Dir.Down ? -1 : s.dir === Dir.Up ? 1 : 0;
    const px = s.x + fx * 2.2, py = s.y + fy * 2;
    // Said to somebody, it lands on them. Said to a bookcase, it comes back
    let on: { x: number; y: number } | null = this.open(s.x + fx, s.y + fy) ? null : s;
    let best = 1.4;
    if (!on) for (const o of this.f.souls(this.room)) {
      const d = Math.hypot(o.x - px, o.y - py);
      if (o.id !== s.id && d < best) {
        best = d;
        on = o;
      }
    }
    const wide = x;
    cells.forEach((c, i) => {
      const mid = c.at + (c.len * DASH) / 2;
      let lx: number, ly: number;
      if (on) {
        const a = i * 2.4 + this.letters.size, r = 0.22 * Math.sqrt(i + 0.4);
        lx = on.x + Math.cos(a) * r * 1.3;
        ly = on.y + Math.sin(a) * r;
      } else {
        // In a line, so that it can still be read. A long one takes two
        const row = Math.floor(mid / 9), left = mid - row * 9, w = Math.min(9, wide - row * 9);
        lx = fx > 0 ? s.x + 1 + left : fx < 0 ? s.x - 1 - w + left : s.x - w / 2 + left;
        ly = s.y + fy * 1.7 - row * 0.8 + (hash(i, this.letters.size) - 0.5) * 0.1;
      }
      for (let k = 0; k < 40 && !this.open(lx, ly); k++) {
        lx += (s.x - lx) * 0.1;
        ly += (s.y - ly) * 0.1;
      }
      this.add({ cp: c.cp, big: c.big, cut: cutOf(c.cp), len: c.len, skin: s.skinIdx, by: s.id, x: lx, y: ly, at: clockSec + DROP_SEC + i * 0.06 });
    });
    this.trim();
    if (this.swept && this.letters.size >= TOO_MANY) this.coughAt = Math.min(this.coughAt, clockSec + 2.6);
  }

  trim(): void {
    if (this.swept) return;
    for (const l of this.letters.values()) {
      if (this.letters.size <= KEPT) return;
      this.letters.delete(l.n);
      this.tell(Word.Gone, 0, l.x, l.y, { to: l.n });
    }
  }

  dig(s: Tenant, clockSec: number): void {
    const near = [...this.letters.values()].filter((l) => l.landed && !l.going && Math.hypot(l.x - s.x, l.y - s.y) < 1.3);
    if (near.length === 0 || this.resting(s.id, clockSec, 0.4)) return;
    this.tell(Word.Dig, s.id, s.x, s.y);
    for (const l of near) {
      const a = hash(l.n, Math.floor(clockSec * 7)) * Math.PI * 2;
      this.push(l, Math.cos(a), Math.sin(a), 1.4 + hash(l.n, 3) * 1.4, s.id, clockSec);
    }
  }

  /** Not twice in the same breath. */
  private resting(id: number, clockSec: number, sec: number): boolean {
    if (clockSec < (this.restAt.get(id) ?? -Infinity)) return true;
    this.restAt.set(id, clockSec + sec);
    return false;
  }

  private push(l: Letter, dx: number, dy: number, most: number, by: number, clockSec: number): void {
    let far = 0;
    while (far < most && this.open(l.x + dx * (far + 0.45), l.y + dy * (far + 0.45))) far += 0.2;
    if (far < 0.2) return;
    l.going = { x: l.x, y: l.y, dx, dy, far, at: clockSec, by };
    this.tell(Word.Move, by, l.x, l.y, { to: l.n, tx: fine(l.x + dx * far), ty: fine(l.y + dy * far), at: clockSec });
  }

  private topple(l: Letter, dir: number, clockSec: number): void {
    if (l.down) return;
    l.down = dir;
    this.tell(Word.Topple, 0, l.x, l.y, { to: l.n, tx: dir, at: clockSec });
    const reach = l.big ? 1.25 : 0.95;
    let next: Letter | null = null;
    for (const o of this.letters.values()) {
      const d = (o.x - l.x) * dir;
      if (o !== l && o.cut === Cut.Tall && o.landed && !o.down && !o.going && d > 0 && d < reach && Math.abs(o.y - l.y) < 0.4 && (!next || d < (next.x - l.x) * dir)) next = o;
    }
    if (next) this.falling.push({ n: next.n, dir, at: clockSec + 0.14 });
    else for (const s of this.f.souls(this.room)) {
      const d = (s.x - l.x) * dir;
      if (d > 0.45 && d < reach && Math.abs(s.y - l.y) < 0.5 && !this.resting(s.id, clockSec, 1)) this.tell(Word.Bonk, s.id, s.x, s.y, { to: l.n, tx: dir, ty: 0 });
    }
  }

  private land(l: Letter, clockSec: number): void {
    l.landed = true;
    const souls = [...this.f.souls(this.room)];
    for (const p of this.letters.values()) {
      const half = (p.len * DASH) / 2;
      if (p === l || p.cut !== Cut.Plank || p.len < SEESAW || !p.landed || Math.abs(l.y - p.y) > 0.6 || Math.abs(l.x - p.x) > half + 0.2) continue;
      const end = l.x > p.x ? -1 : 1;
      for (const s of souls) {
        const d = (s.x - p.x) * end;
        if (d > 0.2 && d < half + 0.5 && Math.abs(s.y - p.y) < 0.6 && !this.resting(s.id, clockSec, 1.6)) this.tell(Word.Fling, s.id, s.x, s.y, { to: p.n, tx: end });
      }
    }
    if (l.big) for (const s of souls) if (s.id !== l.by && Math.hypot(s.x - l.x, s.y - l.y) < 0.5 && !this.resting(s.id, clockSec, 1)) this.tell(Word.Bonk, s.id, s.x, s.y, { to: l.n, tx: 0, ty: 0 });
  }

  tick(clockSec: number): void {
    if (this.letters.size === 0) return;
    if (this.swept && (clockSec > this.coughAt || clockSec - this.lastSaid > STALE_SEC)) return this.cough(clockSec);
    for (let i = this.falling.length - 1; i >= 0; i--) {
      const p = this.falling[i]!;
      if (clockSec < p.at) continue;
      this.falling.splice(i, 1);
      const l = this.letters.get(p.n);
      if (l) this.topple(l, p.dir, p.at);
    }
    const souls: Array<{ s: Tenant; vx: number; vy: number; v: number }> = [];
    for (const s of this.f.souls(this.room)) {
      const w = this.was.get(s.id);
      const vx = w ? s.x - w.x : 0, vy = w ? s.y - w.y : 0, v = Math.hypot(vx, vy);
      if (w) {
        w.x = s.x;
        w.y = s.y;
      } else this.was.set(s.id, { x: s.x, y: s.y });
      // Through a door is not on foot
      souls.push({ s, vx, vy, v: v < 2 ? v : 0 });
    }
    for (const l of this.letters.values()) {
      if (!l.landed) {
        if (clockSec >= l.at) this.land(l, clockSec);
        continue;
      }
      if (l.going) this.go(l, l.going, souls, clockSec);
      else if (l.cut !== Cut.Block && l.cut !== Cut.Plank && !l.down) for (const o of souls) {
        if (o.v < 0.02) continue;
        const d = Math.hypot(l.x - o.s.x, l.y - o.s.y);
        if (d > (l.big ? 0.7 : 0.5)) continue;
        if (l.cut === Cut.Round) this.push(l, o.vx / o.v, o.vy / o.v, 14, o.s.id, clockSec);
        else if (l.cut === Cut.Tall) this.topple(l, Math.abs(o.vx) > 0.01 ? Math.sign(o.vx) : l.x >= o.s.x ? 1 : -1, clockSec);
        else if (!this.resting(o.s.id, clockSec, 1.3)) this.tell(l.cut === Cut.Spring ? Word.Spring : Word.Skid, o.s.id, l.x, l.y, { to: l.n, tx: fine(o.vx / o.v), ty: fine(o.vy / o.v) });
        break;
      }
    }
  }

  private go(l: Letter, g: NonNullable<Letter["going"]>, souls: ReadonlyArray<{ s: Tenant }>, clockSec: number): void {
    const sec = clockSec - g.at, s = rolled(g.far, sec);
    l.x = g.x + g.dx * s;
    l.y = g.y + g.dy * s;
    if (sec >= rollSec(g.far)) {
      l.going = null;
      return;
    }
    if (l.cut !== Cut.Round || g.far - s < 0.4) return;
    for (const { s: o } of souls) {
      if (Math.hypot(o.x - l.x, o.y - l.y) > 0.55 || (o.id === g.by && sec < 0.7) || this.resting(o.id, clockSec, 1.2)) continue;
      this.tell(Word.Bonk, o.id, o.x, o.y, { to: l.n, tx: fine(g.dx), ty: fine(g.dy) });
    }
    for (const o of this.letters.values()) {
      if (o === l || !o.landed || o.going || o.down || Math.hypot(o.x - l.x, o.y - l.y) > 0.45) continue;
      if (o.cut === Cut.Tall) this.topple(o, g.dx < 0 ? -1 : 1, clockSec);
      else if (o.cut === Cut.Round && (o.x - l.x) * g.dx + (o.y - l.y) * g.dy > 0) {
        // As with the desk toy: this one stops, and that one goes
        l.going = null;
        this.tell(Word.Move, g.by, l.x, l.y, { to: l.n, tx: fine(l.x), ty: fine(l.y), at: clockSec });
        return this.push(o, g.dx, g.dy, Math.max(1, g.far - s), g.by, clockSec);
      }
    }
  }

  private cough(clockSec: number): void {
    this.coughAt = Infinity;
    this.tell(Word.Cough, 0, 0, 0, { at: clockSec, to: this.letters.size });
    const all = [...this.letters.values()];
    this.letters.clear();
    this.falling.length = 0;
    this.swept?.(all, clockSec);
  }

  left(id: number): void {
    this.was.delete(id);
    this.restAt.delete(id);
  }
}

export class Letters {
  private n = 0;
  readonly stacks: Heap;
  /** Everything anybody has said too much of. It goes under the door. */
  readonly vault: Heap;

  constructor(private readonly f: MansionField) {
    const next = () => (this.n = (this.n + 1) % 1_000_000);
    this.vault = new Heap(VAULT, f, next, null);
    this.stacks = new Heap(STACKS, f, next, (all, clockSec) => this.sweep(all, clockSec));
  }

  private heap(room: string): Heap | null {
    return room === STACKS ? this.stacks : room === VAULT ? this.vault : null;
  }

  private sweep(all: readonly Letter[], clockSec: number): void {
    all.slice(-KEPT).forEach((l, i) => {
      let x = 0, y = 0;
      for (let k = 0; k < 12; k++) {
        x = 1.6 + hash(l.n, k * 2) * 12.6;
        y = 1.4 + hash(l.n, k * 2 + 1) * 4.4;
        if (this.f.open(VAULT, Math.round(x), Math.round(y))) break;
      }
      this.vault.add({ cp: l.cp, big: l.big, cut: l.cut, len: l.len, skin: l.skin, by: 0, x, y, at: clockSec + 1.6 + i * 0.03 });
    });
    this.vault.trim();
  }

  say(s: Tenant, text: string, clockSec: number): void {
    this.heap(s.roomId)?.say(s, text, clockSec);
  }

  dig(s: Tenant, clockSec: number): void {
    this.heap(s.roomId)?.dig(s, clockSec);
  }

  greet(room: string): ToyEvent[] {
    return this.heap(room)?.greet() ?? [];
  }

  left(id: number, room: string): void {
    this.heap(room)?.left(id);
  }

  tick(clockSec: number): void {
    this.stacks.tick(clockSec);
    this.vault.tick(clockSec);
  }
}
