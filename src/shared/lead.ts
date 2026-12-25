/**
 * Whatever is printed is true (`lead.ts`), at least in the Bunbunmaru. The words lie about in lead, each as large as a
 * suitcase. Three of them go into the forme: somebody, does something, to somebody. Then one pulls the lever, and it was
 * always so. With the words in the wrong order it is only ink.
 */
import { hash, tenth } from "./field";
import type { Tenant } from "./household";
import type { Rite, RoomField } from "./oldhall";
import type { ToyAsk, ToyEvent } from "./toys";

export const PRESSROOM = "tengu_press";
/** Seven names, and then five things to do. */
export const WORDS = ["YOU", "EVERYBODY", "AYA", "CIRNO", "A FROG", "THE CEILING", "LUNCH", "EATS", "BECOMES", "MARRIES", "FLATTENS", "THROWS"] as const;
export const NAMES = 7;
export const enum Verb {
  Eats = 7,
  Becomes = 8,
  Marries = 9,
  Flattens = 10,
  Throws = 11,
}
export const FORME = [{ x: 7, y: 3 }, { x: 9, y: 3 }, { x: 11, y: 3 }] as const;
export const LEVER = { x: 11, y: 7 } as const;
export const PICK = 1.25;
/** Where they lie before anybody has touched them. */
const CASES = [[1, 8], [1, 6], [2, 4], [1, 2], [5, 9], [10, 9], [16, 9], [16, 7], [16, 5], [15, 2], [12, 2], [6, 2]] as const;
const REST_MS = 220;
/** The sheets come off the press, and everybody reads them. */
const RUN_MS = 1700;
export const TRUE_MS = 14_000;

export const enum Lead {
  /** Asked for: that word (`to`). Told: `id` has it. */
  Lift = 1,
  /** Asked for: down with it. Told: word `to` is at x, y, or in place `tx` of the forme. */
  Down = 2,
  /** Asked for: the lever. Told: it is running, and `id` pulled it. */
  Pull = 3,
  /** It says `list`, and `id` is YOU. */
  True = 4,
  /** It was the wrong way round. */
  Pie = 5,
}

interface Word {
  x: number;
  y: number;
  by: number;
  /** In the forme, or -1. */
  slot: number;
}

/** Somebody, does something, to somebody. */
export const reads = (w: readonly number[]): boolean => w.length === 3 && w[0]! < NAMES && w[1]! >= NAMES && w[2]! < NAMES && w[0]! >= 0 && w[2]! >= 0;

export class Composing implements Rite {
  readonly words: Word[] = CASES.map(([x, y]) => ({ x, y, by: 0, slot: -1 }));
  private puller: Tenant | null = null;
  private at = 0;
  private until = 0;
  private askedAt = 0;
  private runs = 0;

  constructor(private readonly f: RoomField) {}

  get busy(): boolean {
    return this.puller !== null;
  }

  private ev(a: Lead, id: number, x: number, y: number, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "lead", id, skin: 0, x: tenth(x), y: tenth(y), a, ...more };
  }

  private get forme(): number[] {
    return FORME.map((_, i) => this.words.findIndex((w) => w.slot === i));
  }

  ask(s: Tenant, msg: ToyAsk, now: number): void {
    if (this.busy || now < this.until || (now - this.askedAt < REST_MS && this.runs === s.id)) return;
    this.askedAt = now;
    this.runs = s.id;
    const mine = this.words.findIndex((w) => w.by === s.id);
    if (msg.a === Lead.Lift && mine < 0) {
      const i = (msg.to ?? -1) | 0, w = this.words[i];
      if (!w || w.by || Math.hypot(w.x - s.x, w.y - s.y) > PICK) return;
      w.by = s.id;
      w.slot = -1;
      this.f.tell(this.ev(Lead.Lift, s.id, s.x, s.y, { to: i }));
    } else if (msg.a === Lead.Down && mine >= 0) this.down(mine, s.x, s.y);
    else if (msg.a === Lead.Pull && mine < 0 && Math.hypot(LEVER.x - s.x, LEVER.y - s.y) <= PICK && this.forme.every((i) => i >= 0)) {
      this.puller = s;
      this.at = now + RUN_MS;
      this.f.tell(this.ev(Lead.Pull, s.id, s.x, s.y));
    }
  }

  private down(i: number, x: number, y: number): void {
    const w = this.words[i]!;
    const slot = FORME.findIndex((p, n) => Math.hypot(p.x - x, p.y - y) < PICK && !this.words.some((o) => o.slot === n));
    w.by = 0;
    w.slot = slot;
    w.x = slot >= 0 ? FORME[slot]!.x : Math.round(x);
    w.y = slot >= 0 ? FORME[slot]!.y : Math.round(y);
    this.f.tell(this.ev(Lead.Down, 0, w.x, w.y, { to: i, tx: slot }));
  }

  tick(_dt: number, now: number): void {
    if (!this.puller || now < this.at) return;
    const { puller, forme } = this;
    this.puller = null;
    if (reads(forme)) {
      this.until = now + TRUE_MS;
      this.f.tell(this.ev(Lead.True, puller.id, puller.x, puller.y, { list: forme }));
    } else {
      this.until = now + 2500;
      this.f.tell(this.ev(Lead.Pie, puller.id, puller.x, puller.y));
    }
    // It is only lead again, and somebody has kicked it all over the floor
    for (const i of forme) {
      const w = this.words[i]!;
      for (let k = 0; k < 40; k++) {
        const x = 1 + Math.floor(hash(i + k, now) * 16), y = 1 + Math.floor(hash(now, i * 3 + k) * 9);
        if (!this.f.open(x, y) || FORME.some((p) => Math.hypot(p.x - x, p.y - y) < 1.6) || this.words.some((o) => o !== w && Math.hypot(o.x - x, o.y - y) < 1.2)) continue;
        Object.assign(w, { x, y, slot: -1 });
        break;
      }
      w.slot = -1;
      this.f.tell(this.ev(Lead.Down, 0, w.x, w.y, { to: i, tx: -1 }));
    }
  }

  greet(): ToyEvent[] {
    return this.words.map((w, i) => (w.by ? this.ev(Lead.Lift, w.by, w.x, w.y, { to: i }) : this.ev(Lead.Down, 0, w.x, w.y, { to: i, tx: w.slot })));
  }

  left(id: number): void {
    this.words.forEach((w, i) => {
      if (w.by !== id) return;
      const at = [...this.f.souls()].find((s) => s.id === id);
      this.down(i, at?.x ?? CASES[i]![0], at?.y ?? CASES[i]![1]);
    });
  }
}
