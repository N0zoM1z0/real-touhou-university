/**
 * Karuta with the whole body (`karuta.ts`). The cards are as large as a door and lie all over the hall. A line is read out,
 * and everybody throws themselves at whoever says it. The boards are polished. Somebody in the hall knows where every card
 * is without looking, and has a long pointer.
 */
import { hash, tenth } from "./field";
import type { Tenant } from "./household";
import type { Rite, RoomField } from "./oldhall";
import type { ToyAsk, ToyEvent } from "./toys";

/** Whoever has a card. The lines are in `client/karuta_lines.ts`, in this order. */
export const DECK = ["reimu", "marisa", "cirno", "sakuya", "remilia", "flandre", "patchouli", "meiling", "youmu", "yuyuko", "yukari", "ran", "chen", "alice", "reisen", "eirin", "kaguya", "mokou", "keine", "aya", "nitori", "sanae", "suwako", "koishi", "satori", "mystia", "wriggle", "tewi", "rinnosuke", "kosuzu"] as const;
export const LINES = 3;
export const COLS = 4, ROWS = 3;
export const CARDS = COLS * ROWS;
/** The middle of card `i`, face up. */
export const cardAt = (i: number): { x: number; y: number } => ({ x: 6 + (i % COLS) * 3, y: 3.4 + Math.floor(i / COLS) * 2.2 });
/** Where one asks for it: in front of the lectern. */
export const LECTERN = { x: 10.5, y: 9 } as const;
export const LECTERN_REACH = 1.9;
/** How far one slides, how long that takes, and how wide one is. */
export const DIVE = 2.7;
export const DIVE_MS = 420;
const REACH = 0.85;
const BOWL = 0.8;
const DIVE_REST_MS = 700;
const DEAL_MS = 3600;
const NEXT_MS = 3000;
/** Nobody on the floor says that. */
const DEAD_MS = 6500;
const ALL_MS = 16_000;
/** How soon the pointer comes down, at first and with four cards left. */
const POINTER = [9000, 4600] as const;
/** Who holds it, if they are in. */
export const POINTERS = ["akyuu", "keine", "kosuzu"] as const;

export const enum Karuta {
  /** Asked. Told: these are on the floor (`list`: numbers in `DECK`, -1 for a gap). `at` 1: it has only just begun. */
  Deal = 1,
  /** Told: line `tx` of `to` in `DECK`. `at`: for so many seconds already. */
  Read = 2,
  /** Asked and told: `id` goes from x, y to `tx`, `ty` on their front. */
  Dive = 3,
  /** Told: `id` has card `to`, and it goes that way (`tx`, `ty`). `at` 1, 2, 3: it was one of `POINTERS`. */
  Took = 4,
  /** Told: `id` has touched card `to`, which was not it (-1: there was nothing to touch, it is not here). */
  Foul = 5,
  /** Told: `id` was in the way. */
  Bowled = 6,
  /** Told: nobody has it, and it is not on the floor. */
  Dead = 7,
  /** Told: that was the last one. `list`: who, how many, who, how many. */
  Over = 8,
}

const enum Is {
  Idle = 0,
  Dealt = 1,
  Reading = 2,
}

export class Cards implements Rite {
  floor: number[] = [];
  readonly won = new Map<number, number>();
  /** Card number, line, and when it began. */
  read: { who: number; line: number; at: number } | null = null;
  private is = Is.Idle;
  private nextAt = 0;
  private seed = 0;
  private turn = 0;
  private readonly diveAt = new Map<number, number>();
  private readonly out = new Set<number>();

  constructor(private readonly f: RoomField, private readonly quiet: () => boolean, private readonly fling: (by: Tenant | null, dx: number, dy: number) => void) {}

  get busy(): boolean {
    return this.is !== Is.Idle;
  }

  private ev(a: Karuta, s: Tenant | null, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "karuta", id: s?.id ?? 0, skin: s?.skinIdx ?? 0, x: tenth(s?.x ?? LECTERN.x), y: tenth(s?.y ?? LECTERN.y), a, ...more };
  }

  ask(s: Tenant, msg: ToyAsk, now: number): void {
    if (msg.a === Karuta.Deal) this.deal(s, now);
    else if (msg.a === Karuta.Dive) this.dive(s, msg, now);
  }

  private deal(s: Tenant, now: number): void {
    if (this.busy || !this.quiet() || Math.hypot(s.x - LECTERN.x, s.y - LECTERN.y) > LECTERN_REACH + 0.4) return;
    this.seed = Math.floor(now) % 100_000;
    this.floor = DECK.map((_, i) => i).sort((p, q) => hash(this.seed, p) - hash(this.seed, q)).slice(0, CARDS);
    this.won.clear();
    this.out.clear();
    this.read = null;
    this.turn = 0;
    this.is = Is.Dealt;
    this.nextAt = now + DEAL_MS;
    this.f.tell(this.ev(Karuta.Deal, s, { list: [...this.floor], at: 1 }));
  }

  private get remaining(): number {
    return this.floor.filter((c) => c >= 0).length;
  }

  private reads(now: number): void {
    this.turn++;
    this.out.clear();
    const r = hash(this.seed + this.turn, 3), here = this.floor.filter((c) => c >= 0);
    // One in six is not here, and that is the oldest trick there is
    const dead = this.turn > 1 && hash(this.seed + this.turn, 5) < 0.17;
    const from = dead ? DECK.map((_, i) => i).filter((i) => !this.floor.includes(i)) : here;
    this.read = { who: from[Math.floor(r * from.length)]!, line: Math.floor(hash(this.seed + this.turn, 7) * LINES), at: now };
    this.is = Is.Reading;
    this.f.tell(this.ev(Karuta.Read, null, { to: this.read.who, tx: this.read.line, at: 0 }));
  }

  /** The next one, in a moment. */
  private then(now: number): void {
    this.read = null;
    this.is = Is.Dealt;
    this.nextAt = now + NEXT_MS;
  }

  private dive(s: Tenant, msg: ToyAsk, now: number): void {
    if (!this.busy || now - (this.diveAt.get(s.id) ?? -Infinity) < DIVE_REST_MS || !Number.isFinite(msg.tx) || !Number.isFinite(msg.ty)) return;
    const dx = msg.tx! - s.x, dy = msg.ty! - s.y, d = Math.hypot(dx, dy);
    if (d < 0.1) return;
    this.diveAt.set(s.id, now);
    const ux = dx / d, uy = dy / d, far = Math.min(DIVE, d);
    this.f.tell(this.ev(Karuta.Dive, s, { tx: tenth(s.x + ux * far), ty: tenth(s.y + uy * far) }));
    for (const o of this.f.souls()) {
      if (o.id === s.id) continue;
      const along = (o.x - s.x) * ux + (o.y - s.y) * uy, off = Math.abs((o.x - s.x) * uy - (o.y - s.y) * ux);
      if (along > 0 && along < far + 0.4 && off < BOWL) this.f.tell(this.ev(Karuta.Bowled, o, { tx: tenth(ux), ty: tenth(uy) }));
    }
    if (!this.read || this.out.has(s.id)) return;
    // The first one in the way is the one that is touched
    let hit = -1, near = Infinity;
    this.floor.forEach((c, i) => {
      if (c < 0) return;
      const p = cardAt(i), ahead = (p.x - s.x) * ux + (p.y - s.y) * uy, along = Math.max(0, Math.min(far, ahead));
      // Not with one's feet
      if (ahead > -0.3 && Math.hypot(s.x + ux * along - p.x, s.y + uy * along - p.y) < REACH && along < near) [hit, near] = [i, along];
    });
    if (hit < 0) return;
    if (this.floor[hit] !== this.read.who) {
      this.out.add(s.id);
      this.f.tell(this.ev(Karuta.Foul, s, { to: hit }));
      return;
    }
    this.floor[hit] = -1;
    this.won.set(s.id, (this.won.get(s.id) ?? 0) + 1);
    this.f.tell(this.ev(Karuta.Took, s, { to: hit, tx: tenth(ux), ty: tenth(uy) }));
    this.fling(s, ux, uy);
    this.then(now);
  }

  tick(_dt: number, now: number): void {
    if (!this.busy) return;
    if ([...this.f.souls()].length === 0) return this.over();
    if (this.is === Is.Dealt) {
      if (now < this.nextAt) return;
      if (this.remaining === 0) return this.over();
      return this.reads(now);
    }
    const r = this.read!, slot = this.floor.indexOf(r.who), age = now - r.at;
    if (slot < 0) {
      if (age < DEAD_MS) return;
      this.f.tell(this.ev(Karuta.Dead, null));
      return this.then(now);
    }
    const hand = POINTERS.findIndex((c) => this.f.at(c) !== null), k = Math.min(1, (CARDS - this.remaining) / (CARDS - 4));
    if (hand >= 0 ? age < POINTER[0] + (POINTER[1] - POINTER[0]) * k + hash(this.seed, this.turn) * 1800 : age < ALL_MS) return;
    this.floor[slot] = -1;
    this.f.tell(this.ev(Karuta.Took, null, { to: slot, tx: 0, ty: -1, at: hand + 1 }));
    this.then(now);
  }

  private over(): void {
    this.is = Is.Idle;
    this.read = null;
    this.floor = [];
    this.f.tell(this.ev(Karuta.Over, null, { list: [...this.won].sort((p, q) => q[1] - p[1]).slice(0, 8).flat() }));
  }

  greet(now: number): ToyEvent[] {
    if (!this.busy) return [];
    const r = this.read;
    return [this.ev(Karuta.Deal, null, { list: [...this.floor] }), ...(r ? [this.ev(Karuta.Read, null, { to: r.who, tx: r.line, at: tenth((now - r.at) / 1000) })] : [])];
  }

  left(id: number): void {
    this.won.delete(id);
    this.out.delete(id);
    this.diveAt.delete(id);
  }
}
