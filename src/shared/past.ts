/**
 * Last year's you (`past.ts`): the last ten seconds of somebody's year, still going on, because nobody has told them. They
 * can be led away by the sleeve and put into a jar, where they keep until the next 31 December. All of it lives in one
 * browser. The server only passes on where they are, so that friends can see them, and lead them somewhere worse.
 */
import type { Body, CampusField } from "./field";
import { decodeLetter } from "./keepsake";
import { Season } from "./season";
import type { ToyAsk, ToyEvent } from "./toys";

/** Outside Eientei. Something was kept in it once that Mokou drank. */
export const JAR = { x: 40, y: -6 } as const;
export const JAR_REACH = 2.2;
export const SLEEVE = 1.9;
/** Whoever was not here at midnight fell asleep waiting, on the way to the bridge. */
export const ASLEEP = { x: 0, y: -4 } as const;
/** They have the ten seconds, and then a while in which nobody answers. */
export const ROUND_MS = 17_500;
const FURTHEST = 40;

export enum Past {
  /** They are at `tx`, `ty`, and `to` is what they are up to. */
  At = 1,
  /** Asked: the one who belongs to `to`, by the sleeve. Told to `to`: that `id` has. */
  Take = 2,
  Gone = 3,
}

export interface Left {
  /** The year they are still in. */
  year: number;
  x: number;
  y: number;
  /** A letter (`keepsake.ts`), or nothing at all if they slept through it. */
  code: string;
  jar: boolean;
  /** How often somebody could not wait. */
  looked: number;
  /** What they were told when they asked whether it is good. -1: they have not. */
  word: number;
  beside: string;
}

const whole = (v: unknown, min: number, max: number): v is number => typeof v === "number" && Number.isInteger(v) && v >= min && v <= max;

function sound(v: unknown): v is Left {
  if (typeof v !== "object" || v === null) return false;
  const l = v as Record<keyof Left, unknown>;
  return whole(l.year, 2000, 9999) && whole(l.x, -400, 400) && whole(l.y, -400, 400) && whole(l.looked, 0, 99_999) && whole(l.word, -1, 2) && typeof l.jar === "boolean"
    && typeof l.beside === "string" && l.beside.length <= 40 && typeof l.code === "string" && (l.code === "" || decodeLetter(l.code) !== null);
}

/** Whatever of it can still be read. */
export function recall(json: string): Left[] {
  try {
    const all: unknown = JSON.parse(json);
    return Array.isArray(all) ? all.filter(sound).slice(-4) : [];
  } catch {
    return [];
  }
}

/** For a link, in case the browser forgets. Who stood beside them stays at home. */
export const packed = (l: Left): string => [l.year, l.word + 1, l.looked, l.code].join(".");

export function unpacked(s: string): Left | null {
  const m = /^(\d{4})\.([0-3])\.(\d{1,5})\.([\w-]*)$/.exec(s);
  if (!m) return null;
  const l: Left = { year: Number(m[1]), x: JAR.x, y: JAR.y, code: m[4]!, jar: true, looked: Number(m[3]), word: Number(m[2]) - 1, beside: "" };
  return sound(l) ? l : null;
}

/** Is it their turn again? */
export function due(l: Left, today: { year: number; month: number; day: number }): boolean {
  return today.year > l.year + 1 || (today.year > l.year && today.month === 12 && today.day === 31);
}

export class Leftovers {
  private readonly out = new Map<number, { skin: number; x: number; y: number; what: number; at: number }>();

  constructor(private readonly f: CampusField, private readonly season: () => Season) {}

  ask(w: Body, msg: ToyAsk, now: number): void {
    if (msg.a === Past.At) {
      const x = msg.tx ?? w.x, y = msg.ty ?? w.y, had = this.out.get(w.id);
      if (this.season() !== Season.NewYear || Math.hypot(x - w.x, y - w.y) > FURTHEST || (had && now - had.at < 250)) return;
      const s = { skin: w.skinIdx, x, y, what: Math.max(0, Math.min(9, Math.floor(msg.to ?? 0))), at: now };
      this.out.set(w.id, s);
      this.f.tell(this.event(w.id, s));
    } else if (msg.a === Past.Take) {
      const s = this.out.get(msg.to ?? 0);
      if (s && msg.to !== w.id && Math.hypot(s.x - w.x, s.y - w.y) <= SLEEVE + 1) this.f.whisper(msg.to!, { k: "past", id: w.id, skin: w.skinIdx, x: w.x, y: w.y, a: Past.Take, to: msg.to! });
    } else if (msg.a === Past.Gone) this.left(w.id);
  }

  private event(id: number, s: { skin: number; x: number; y: number; what: number }): ToyEvent {
    return { k: "past", id, skin: s.skin, x: s.x, y: s.y, a: Past.At, to: s.what };
  }

  greet(): ToyEvent[] {
    return [...this.out].map(([id, s]) => this.event(id, s));
  }

  left(id: number): void {
    const s = this.out.get(id);
    if (!s) return;
    this.out.delete(id);
    this.f.tell({ k: "past", id, skin: s.skin, x: s.x, y: s.y, a: Past.Gone });
  }

  emptied(): void {
    this.out.clear();
  }
}
