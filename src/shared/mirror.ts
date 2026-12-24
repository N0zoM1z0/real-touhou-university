/**
 * The vacancy in the mirror (`mirror.ts`). There has been no glass in that frame for a hundred years, because nobody who
 * lives here has ever had any use for it, and whoever minds about that stands in. Up to two at once. The server decides
 * who has come to look, what they do and when, and whether what they saw was themselves.
 */
import { hash } from "./field";
import type { Tenant } from "./household";
import { HALL, type MansionField } from "./mansion";
import type { ToyEvent } from "./toys";

export const enum Glass {
  In = 0,
  Off = 1,
  /** `to` (see `Who`) steps up to it, at `at`. Everything they do comes out of `tx`. */
  Start = 2,
  /** Asked for, and told: `id` did `to`. */
  Pose = 3,
  /** `id` was not who they expected to see, for the `to`th time. */
  Slip = 4,
  /** That was the third. */
  Caught = 5,
  /** They have seen enough. `to`: 1 if they liked it. */
  Over = 6,
}

export const enum Who {
  Remilia = 0,
  Flandre = 1,
  Maid = 2,
}

/** The four things one does at a mirror. Left and right are as one sees them. */
export const enum Move {
  Left = 0,
  Right = 1,
  Up = 2,
  Down = 3,
}

export const FRAME = { x: 22.5, y: 16 } as const;
export const FRAME_REACH = 1.9;
export const PLACES = 2;
export const MOVES = 12;
/** Twice is odd. Three times is a stranger. */
export const SLIPS = 3;
const ARRIVE_SEC = 2.6;

/** Seconds after `Start` at which they make move `n`. They get into the swing of it. */
export function moveAt(n: number): number {
  let t = ARRIVE_SEC;
  for (let i = 0; i < n; i++) t += Math.max(1.05, 2.1 - i * 0.11);
  return t;
}
export const moveOf = (seed: number, n: number): Move => Math.floor(hash(seed, n) * 4) as Move;
/** After that long, whatever one has not done one has not done. */
const allowance = (n: number): number => (moveAt(n + 1) - moveAt(n)) * 0.9;

interface Stand {
  skin: number;
  slot: number;
  slips: number;
  pose: number;
  posedAt: number;
}

export class Mirror {
  private readonly in = new Map<number, Stand>();
  private look: { at: number; who: Who; seed: number; n: number } | null = null;
  private nextAt = Infinity;
  private seed = 1;

  constructor(private readonly f: MansionField) {}

  has(id: number): boolean {
    return this.in.has(id);
  }

  private ev(id: number, a: Glass, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "mirror", id, skin: this.in.get(id)?.skin ?? 0, x: FRAME.x, y: FRAME.y, a, ...more };
  }

  ask(s: Tenant, a: number, to: number, clockSec: number): void {
    const mine = this.in.get(s.id);
    if (s.roomId !== HALL) return;
    if (a === Glass.In) {
      if (mine || this.in.size >= PLACES || Math.hypot(s.x - FRAME.x, s.y - FRAME.y) > FRAME_REACH + 0.6) return;
      const slot = [...this.in.values()].some((o) => o.slot === 0) ? 1 : 0;
      this.in.set(s.id, { skin: s.skinIdx, slot, slips: 0, pose: -1, posedAt: -Infinity });
      this.f.tell(HALL, this.ev(s.id, Glass.In, { to: slot }));
      if (!this.look) this.nextAt = Math.min(this.nextAt, clockSec + 1.2);
    } else if (!mine) return;
    else if (a === Glass.Off) this.out(s.id, Glass.Off);
    else if (a === Glass.Pose && to >= 0 && to < 4 && clockSec - mine.posedAt > 0.12) {
      mine.pose = to;
      mine.posedAt = clockSec;
      this.f.tell(HALL, this.ev(s.id, Glass.Pose, { to }));
    }
  }

  private out(id: number, a: Glass.Off | Glass.Caught): void {
    const ev = this.ev(id, a);
    this.in.delete(id);
    this.f.tell(HALL, ev);
    if (this.in.size > 0) return;
    if (this.look) this.f.tell(HALL, this.ev(0, Glass.Over, { to: 0 }));
    this.look = null;
    this.nextAt = Infinity;
  }

  left(id: number): void {
    if (this.in.has(id)) this.out(id, Glass.Off);
  }

  greet(): ToyEvent[] {
    const l = this.look;
    return [...[...this.in].map(([id, s]) => this.ev(id, Glass.In, { to: s.slot })), ...(l ? [this.ev(0, Glass.Start, { to: l.who, tx: l.seed, at: l.at })] : [])];
  }

  tick(clockSec: number): void {
    if (!this.look) {
      if (clockSec < this.nextAt) return;
      this.nextAt = Infinity;
      const who = this.f.host(HALL, "remilia") ? Who.Remilia : this.f.host(HALL, "flandre") ? Who.Flandre : Who.Maid;
      this.seed = (this.seed * 31 + Math.floor(clockSec * 10)) % 9973;
      this.look = { at: clockSec, who, seed: this.seed, n: 0 };
      this.f.tell(HALL, this.ev(0, Glass.Start, { to: who, tx: this.seed, at: clockSec }));
      return;
    }
    const l = this.look, t = clockSec - l.at;
    if (t < moveAt(l.n) + allowance(l.n)) return;
    const want = moveOf(l.seed, l.n), from = l.at + moveAt(l.n) - 0.2;
    l.n++;
    for (const [id, s] of [...this.in]) {
      if (s.pose === want && s.posedAt >= from) continue;
      s.slips++;
      this.f.tell(HALL, this.ev(id, Glass.Slip, { to: s.slips, tx: l.n - 1 }));
      if (s.slips >= SLIPS) this.out(id, Glass.Caught);
    }
    if (!this.look || l.n < MOVES) return;
    this.f.tell(HALL, this.ev(0, Glass.Over, { to: 1 }));
    this.look = null;
    // Somebody else will want to know how they look
    for (const s of this.in.values()) s.slips = 0;
    this.nextAt = clockSec + 7;
  }
}
