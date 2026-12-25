/**
 * A print in four colours (`print.ts`, 多色刷り). There are four tubs in Suzunaan and a very large sheet of paper. Somebody
 * climbs into the yellow and throws themselves flat on the sheet, then somebody red, blue, black. If they all come down on
 * the same spot it is a picture, of whoever was first.
 */
import { tenth } from "./field";
import type { Tenant } from "./household";
import type { Rite, RoomField } from "./oldhall";
import type { ToyAsk, ToyEvent } from "./toys";

export const INKS = 4;
export const enum Ink {
  Yellow = 0,
  Red = 1,
  Blue = 2,
  Black = 3,
}
export const TUBS = [{ x: 8, y: 8 }, { x: 16, y: 8 }, { x: 8, y: 4 }, { x: 16, y: 4 }] as const;
export const TUB_REACH = 1.15;
/** The south-west corner of it, in tiles, and how large it is. */
export const SHEET = { x: 9, y: 4, w: 7, h: 5 } as const;
/** Where the mark is. */
export const MARK = { x: 12, y: 6 } as const;
/** How far one slides on one's front: from standing, and for every tile a second one had before. */
export const FLOP = 1.1, RUN = 0.13;
export const WET_SEC = 45;
/** The picture is so many pixels to a tile, as everything is. */
const PX = 32;
const TILT = 0.35;
const REST_MS = 600;
/** One gets up on a whole tile, but does not come down on one. */
const AWRY = 1;
/** As long as everybody looks at it. */
export const ADMIRED_MS = 6500;
/** Up to so many pixels out, on average: in register, nearly, and one can still see what it was going to be. */
export const GRADES = [5, 12, 26] as const;

export const enum Print {
  /** Asked: into the tub that is here. Told: `id` is colour `to`. */
  Dip = 1,
  /** Asked, from where one has come to rest: tilted by `tx`. Told: colour `to` is on the sheet, `tx`, `ty` pixels out and tilted by `at` hundredths; it is a picture of look `skin`. */
  Flop = 2,
  /** Told: that was all four. `to`: how good it is (0 is best), `tx` how far out on average. */
  Done = 3,
  /** Told: a clean sheet. */
  Clean = 4,
}

export interface Plate {
  readonly dx: number;
  readonly dy: number;
  readonly tilt: number;
}

/** What hangs outside, and what is on the sheet: a look and four plates, in whole numbers above nought. */
export function pack(skin: number, plates: ReadonlyArray<Plate | null>): number[] {
  return [skin, ...plates.flatMap((p) => (p ? [Math.round(p.dx) + 500, Math.round(p.dy) + 500, Math.round(p.tilt * 100) + 500] : [0, 0, 0]))];
}

export function unpack(list: readonly number[]): { skin: number; plates: Array<Plate | null> } {
  const plates = Array.from({ length: INKS }, (_, i) => {
    const [x, y, t] = list.slice(1 + i * 3, 4 + i * 3);
    return x ? { dx: x - 500, dy: y! - 500, tilt: (t! - 500) / 100 } : null;
  });
  return { skin: list[0] ?? 0, plates };
}

/** How far each of them is from where they are on average: it does not matter where the picture is, if all of it is there. */
export function outBy(plates: ReadonlyArray<Plate | null>): number {
  const all = plates.filter((p) => p !== null);
  if (!all.length) return 0;
  const mx = all.reduce((n, p) => n + p.dx, 0) / all.length, my = all.reduce((n, p) => n + p.dy, 0) / all.length;
  return all.reduce((n, p) => n + Math.hypot(p.dx - mx, p.dy - my) + Math.abs(p.tilt) * 20, 0) / all.length;
}

export const gradeOf = (out: number): number => {
  const i = GRADES.findIndex((g) => out <= g);
  return i < 0 ? GRADES.length : i;
};

export interface ShopField extends RoomField {
  /** Out of doors they will leave marks. */
  wet(s: Tenant, ink: Ink, now: number): void;
  /** Up it goes, in front of the shop. */
  hang(list: number[]): void;
}

export class Press implements Rite {
  readonly busy = false;
  skin = -1;
  plates: Array<Plate | null> = [null, null, null, null];
  readonly dipped = new Map<number, { ink: Ink; until: number }>();
  private readonly flopAt = new Map<number, number>();
  private cleanAt = 0;

  constructor(private readonly f: ShopField) {}

  private ev(a: Print, s: { id: number; skinIdx: number; x: number; y: number } | null, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "print", id: s?.id ?? 0, skin: s?.skinIdx ?? 0, x: tenth(s?.x ?? MARK.x), y: tenth(s?.y ?? MARK.y), a, ...more };
  }

  private plate(ink: Ink, s: Tenant | null): ToyEvent {
    const p = this.plates[ink]!;
    return { ...this.ev(Print.Flop, s, { to: ink, tx: Math.round(p.dx), ty: Math.round(p.dy), at: Math.round(p.tilt * 100) }), ride: this.skin };
  }

  ask(s: Tenant, msg: ToyAsk, now: number): void {
    if (msg.a === Print.Dip) {
      const ink = TUBS.findIndex((t) => Math.hypot(t.x - s.x, t.y - s.y) <= TUB_REACH + 0.4);
      if (ink < 0 || this.dipped.get(s.id)?.ink === ink) return;
      this.dipped.set(s.id, { ink, until: now + WET_SEC * 1000 });
      this.f.wet(s, ink, now);
      this.f.tell(this.ev(Print.Dip, s, { to: ink }));
    } else if (msg.a === Print.Flop) this.flop(s, msg, now);
  }

  private flop(s: Tenant, msg: ToyAsk, now: number): void {
    const d = this.dipped.get(s.id);
    if (!d || this.cleanAt || now - (this.flopAt.get(s.id) ?? -Infinity) < REST_MS) return;
    const there = Number.isFinite(msg.x) && Number.isFinite(msg.y) && Math.hypot(msg.x - s.x, msg.y - s.y) <= AWRY, { x, y } = there ? msg : s;
    if (x < SHEET.x - 0.6 || x > SHEET.x + SHEET.w - 0.4 || y < SHEET.y - 0.6 || y > SHEET.y + SHEET.h - 0.4) return;
    this.flopAt.set(s.id, now);
    if (this.skin < 0) this.skin = s.skinIdx;
    const tilt = Number.isFinite(msg.tx) ? Math.max(-TILT, Math.min(TILT, msg.tx!)) : 0;
    // A colour that is there already is printed over: one is allowed to be sorry
    this.plates[d.ink] = { dx: (x - MARK.x) * PX, dy: (MARK.y - y) * PX, tilt };
    this.f.tell({ ...this.plate(d.ink, s), x: tenth(x), y: tenth(y) });
    if (!this.plates.every((p) => p !== null)) return;
    const out = outBy(this.plates);
    this.f.tell(this.ev(Print.Done, s, { to: gradeOf(out), tx: Math.round(out) }));
    this.f.hang(pack(this.skin, this.plates));
    this.cleanAt = now + ADMIRED_MS;
  }

  tick(_dt: number, now: number): void {
    for (const [id, d] of this.dipped) if (now > d.until) this.dipped.delete(id);
    if (this.cleanAt && now > this.cleanAt) this.clean();
  }

  private clean(): void {
    this.cleanAt = 0;
    this.skin = -1;
    this.plates = [null, null, null, null];
    this.f.tell(this.ev(Print.Clean, null));
  }

  greet(): ToyEvent[] {
    return [this.ev(Print.Clean, null), ...this.plates.flatMap((p, i) => (p ? [this.plate(i, null)] : []))];
  }

  left(id: number): void {
    this.dipped.delete(id);
    this.flopAt.delete(id);
  }
}
