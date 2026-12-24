/**
 * Komachi's ferry (`ferry.ts`). The river is as wide as the worst person aboard has been bad today, and a stroke is a
 * stroke. She rows, in principle. The server keeps the boat; each browser says how much is on its own conscience.
 */
import { type Body, type CampusField, tenth } from "./field";
import type { ToyAsk, ToyEvent } from "./toys";

export const KOMACHI_ID = -41;
export enum Ferry {
  /** Aboard, with `to` things on one's conscience. In seat `a2`, which is `tx`. */
  Board = 1,
  Row = 2,
  Call = 3,
  /** Off again, before she has pushed off. */
  Leave = 4,
  /** Away from bank `tx`, over a river `to` strokes wide. */
  Go = 5,
  /** `tx` strokes of `to` so far, the last by `id`. */
  Stroke = 6,
  Doze = 7,
  Wake = 8,
  /** Everybody out at bank `tx`. */
  Land = 9,
  /** For whoever has just come: it lies at bank `tx`. */
  Dock = 10,
}

export interface Bank {
  /** Where the boat lies, and where one stands. */
  readonly x: number;
  readonly y: number;
  readonly sx: number;
  readonly sy: number;
}
export const BANKS: readonly [Bank, Bank] = [{ x: -14, y: -3.4, sx: -14, sy: -5 }, { x: -11, y: 12.4, sx: -11, sy: 14 }];
export const SEATS = 4;
export const FERRY_REACH = 2.4;
/** Two strokes for somebody blameless, and one more for everything else. */
export const NARROW = 2;
export const WIDEST = 42;
const WAIT_MS = 7000;
const ROW_MS = 1700;
const HURRY_MS = 600;
const EMPTY_MS = 700;
const OWN_MS = 330;
/** A river this wide is a good place for a nap. */
const LONG = 8;
const NAP_MS = 16_000;
const REST_MS = 2500;

export const widthOf = (sins: number): number => Math.min(WIDEST, NARROW + Math.max(0, Math.floor(sins) || 0));

/** Where the boat is, `u` of the way over from `bank`, with the bend one has to steer round the islet. */
export function boatAt(bank: number, u: number): { x: number; y: number } {
  const a = BANKS[bank === 1 ? 1 : 0], b = BANKS[bank === 1 ? 0 : 1], k = Math.max(0, Math.min(1, u));
  return { x: a.x + (b.x - a.x) * k + Math.sin(k * Math.PI) * 1.4, y: a.y + (b.y - a.y) * k };
}

interface Soul {
  skin: number;
  sins: number;
  seat: number;
  rowedAt: number;
}

export class Crossing {
  bank = 0;
  readonly crew = new Map<number, Soul>();
  private leaveAt = 0;
  /** Null while it lies at the bank. */
  private trip: { wide: number; done: number; next: number; asleep: number; napped: boolean; pace: number } | null = null;
  private restUntil = 0;

  constructor(private readonly f: CampusField) {}

  private event(a: Ferry, id: number, more: Partial<ToyEvent> = {}): ToyEvent {
    const at = BANKS[this.bank]!;
    return { k: "ferry", id, skin: this.crew.get(id)?.skin ?? 0, x: tenth(at.x), y: tenth(at.y), a, ...more };
  }

  private boarded(id: number): ToyEvent {
    const s = this.crew.get(id)!;
    return this.event(Ferry.Board, id, { to: s.sins, tx: s.seat });
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    const mine = this.crew.get(w.id), at = BANKS[this.bank]!, t = this.trip;
    if (msg.a === Ferry.Board) {
      if (mine || t || now < this.restUntil || this.crew.size >= SEATS || this.f.rides(w.id) || Math.hypot(w.x - at.sx, w.y - at.sy) > FERRY_REACH) return;
      const taken = new Set([...this.crew.values()].map((s) => s.seat));
      const sins = typeof msg.to === "number" && Number.isFinite(msg.to) ? Math.max(0, Math.min(WIDEST, Math.floor(msg.to))) : 0;
      if (this.crew.size === 0) this.leaveAt = now + WAIT_MS;
      this.crew.set(w.id, { skin: w.skinIdx, sins, seat: [0, 1, 2, 3].find((i) => !taken.has(i))!, rowedAt: now });
      this.f.tell(this.boarded(w.id));
    } else if (msg.a === Ferry.Call) {
      const other = BANKS[1 - this.bank]!;
      if (t || this.crew.size > 0 || now < this.restUntil || Math.hypot(w.x - other.sx, w.y - other.sy) > FERRY_REACH) return;
      this.push(now, 5, EMPTY_MS);
    } else if (msg.a === Ferry.Leave) {
      if (!mine || t) return;
      this.f.tell(this.event(Ferry.Leave, w.id));
      this.crew.delete(w.id);
    } else if (msg.a === Ferry.Row && mine && now - mine.rowedAt >= OWN_MS) {
      mine.rowedAt = now;
      if (t) this.stroke(w.id, now);
      else this.push(now, this.width, ROW_MS);
    }
  }

  private get width(): number {
    return widthOf(Math.max(0, ...[...this.crew.values()].map((s) => s.sins)));
  }

  private push(now: number, wide: number, pace: number): void {
    this.trip = { wide, done: 0, next: now + pace, asleep: 0, napped: pace === EMPTY_MS, pace };
    this.f.tell(this.event(Ferry.Go, KOMACHI_ID, { tx: this.bank, to: wide }));
  }

  private stroke(id: number, now: number): void {
    const t = this.trip!;
    t.done++;
    this.f.tell(this.event(Ferry.Stroke, id, { tx: t.done, to: t.wide }));
    if (t.done < t.wide) return;
    this.trip = null;
    this.bank = 1 - this.bank;
    this.restUntil = now + REST_MS;
    this.f.tell(this.event(Ferry.Land, KOMACHI_ID, { tx: this.bank, to: t.wide }));
    this.crew.clear();
  }

  tick(now: number): void {
    const t = this.trip;
    if (!t) {
      if (this.crew.size > 0 && now >= this.leaveAt) this.push(now, this.width, ROW_MS);
      return;
    }
    if (t.asleep) {
      if (now < t.asleep) return;
      // A small voice from the far bank
      t.asleep = 0;
      t.pace = HURRY_MS;
      t.next = now + 900;
      this.f.tell(this.event(Ferry.Wake, KOMACHI_ID));
      return;
    }
    if (now < t.next) return;
    t.next = now + t.pace;
    if (!t.napped && t.wide > LONG && t.done >= 3) {
      t.napped = true;
      t.asleep = now + NAP_MS;
      this.f.tell(this.event(Ferry.Doze, KOMACHI_ID));
      return;
    }
    this.stroke(KOMACHI_ID, now);
  }

  greet(): ToyEvent[] {
    // As everybody expects to find it
    if (this.bank === 0 && !this.trip && this.crew.size === 0) return [];
    const t = this.trip, out = [this.event(Ferry.Dock, KOMACHI_ID, { tx: this.bank }), ...[...this.crew.keys()].map((id) => this.boarded(id))];
    if (t) out.push(this.event(Ferry.Go, KOMACHI_ID, { tx: this.bank, to: t.wide }), this.event(Ferry.Stroke, KOMACHI_ID, { tx: t.done, to: t.wide }));
    if (t?.asleep) out.push(this.event(Ferry.Doze, KOMACHI_ID));
    return out;
  }

  left(id: number): void {
    if (!this.crew.has(id)) return;
    this.f.tell(this.event(Ferry.Leave, id));
    this.crew.delete(id);
  }

  emptied(): void {
    this.crew.clear();
    this.trip = null;
  }
}
