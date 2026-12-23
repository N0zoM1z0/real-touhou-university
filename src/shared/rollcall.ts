/**
 * Answering for the absent, daihen (`rollcall.ts`). After homeroom Keine reads out the names of everybody who is not there.
 * Their cushions are. Kneel on the right one and say "Here!" while she is writing on the board. Which names, in what
 * order, and when she turns round all come from the clock, so everybody sees the same back.
 */
import { campusDay, campusMinute, CAMPUS_DAY_SEC, DAY_MINUTES } from "./campus_clock";
import type { Body, CampusField } from "./field";
import { hash, tenth } from "./field";
import type { ToyEvent } from "./toys";

export const ROLL_FROM = 8 * 60 + 40;
export const CALL_SEC = 7;
export const SEATS = 6;
export const ROW_Y = -15;
export const KEINE = { x: 8, y: -13 } as const;
export const seatX = (i: number): number => 1 + i * 2;
export const SEAT_REACH = 0.95;
/** Never early, never sorry. */
const TRUANTS = ["kaguya", "marisa", "cirno", "mokou", "flandre", "koishi", "remilia", "suwako", "chen", "mystia", "yuyuko", "reisen"];

export const enum Roll {
  /** `id` said it on cushion `to`; `tx` so far. */
  Here = 1,
  /** She turned round. `id` was on cushion `to`. */
  Caught = 2,
  /** The end: `tx` of them were present, one way or another. */
  Tally = 3,
}

/** Which call it is, and how many seconds into it. */
export function rollAt(clockSec: number): { day: number; call: number; t: number } | null {
  const sec = ((campusMinute(clockSec) - ROLL_FROM) / DAY_MINUTES) * CAMPUS_DAY_SEC;
  if (sec < 0 || sec >= CALL_SEC * SEATS) return null;
  return { day: campusDay(clockSec), call: Math.floor(sec / CALL_SEC), t: sec % CALL_SEC };
}

function shuffled(n: number, seed: number): number[] {
  const out = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(hash(seed, i) * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

/** Whose cushion is where today. */
export function truantsOn(day: number): string[] {
  return shuffled(TRUANTS.length, day * 3 + 1).slice(0, SEATS).map((i) => TRUANTS[i]!);
}

/** Which cushion a call is about. */
export function seatOf(day: number, call: number): number {
  return shuffled(SEATS, day * 3 + 2)[call]!;
}

/** Is she writing? She looks up at the class to read out the name, writes, and sometimes looks round half way. */
export function atBoard(day: number, call: number, t: number): boolean {
  const s = day * 64 + call;
  const from = 1.5 + hash(s, 1) * 1.3;
  const to = from + 2.4 + hash(s, 2) * 1.1;
  if (t < from || t > to) return false;
  // Did somebody giggle?
  const glance = from + 1 + hash(s, 4) * 0.5;
  return !(hash(s, 3) < 0.4 && t > glance && t < glance + 0.6);
}

export class Register {
  private day = -1;
  private call = -1;
  private readonly answered = new Set<number>();
  private restUntil = new Map<number, number>();

  constructor(private readonly f: CampusField) {}

  private ev(a: Roll, id: number, skin: number, x: number, more: Partial<ToyEvent>): ToyEvent {
    return { k: "roll", id, skin, x: tenth(x), y: ROW_Y, a, ...more };
  }

  here(w: Body, clockSec: number, now: number): void {
    const r = rollAt(clockSec);
    if (!r || now < (this.restUntil.get(w.id) ?? 0)) return;
    this.turn(r.day);
    const seat = Array.from({ length: SEATS }, (_, i) => i).find((i) => Math.hypot(w.x - seatX(i), w.y - ROW_Y) <= SEAT_REACH);
    if (seat === undefined) return;
    this.restUntil.set(w.id, now + 700);
    this.call = r.call;
    // Half a second for the post
    const safe = atBoard(r.day, r.call, r.t) || (r.t > 0.4 && atBoard(r.day, r.call, r.t - 0.4));
    if (!safe) {
      this.restUntil.set(w.id, now + 3000);
      return this.f.tell(this.ev(Roll.Caught, w.id, w.skinIdx, w.x, { to: seat, tx: this.answered.size }));
    }
    if (seat !== seatOf(r.day, r.call) || this.answered.has(r.call)) return;
    this.answered.add(r.call);
    this.f.tell(this.ev(Roll.Here, w.id, w.skinIdx, w.x, { to: seat, tx: this.answered.size }));
  }

  private turn(day: number): void {
    if (this.day === day) return;
    this.day = day;
    this.answered.clear();
    this.restUntil.clear();
  }

  tick(clockSec: number): void {
    if (this.call < 0 || rollAt(clockSec)) return;
    this.call = -1;
    this.f.tell(this.ev(Roll.Tally, 0, 0, KEINE.x, { tx: this.answered.size }));
  }
}
