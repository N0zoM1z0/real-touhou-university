/**
 * 獣道 (`trails.ts`). Wherever people keep walking the ground wears down, and where nobody goes it grows over again. The
 * server counts feet and tells everybody how bare each tile is, from 0 to 8; only grass has anything to show for it.
 */
import type { CampusField } from "./field";
import type { TownGrid } from "./grid";
import type { ToyEvent } from "./toys";

/** So many times over it for each of the eight steps from grass to earth. */
export const STEPS = [2, 4, 7, 11, 16, 22, 30, 40] as const;
export const BARE = STEPS.length;
/** From this on it is a path, also for those who only live here. */
export const PATH = 4;
const MOST = 60;
/** Half of it is gone after two days without anybody. */
export const HALF_MS = 2 * 86_400_000;
const AGE_MS = 60_000;
const TELL_MS = 1000;
/** Pairs in one message. */
const CHUNK = 400;

export const bareness = (feet: number): number => {
  let n = 0;
  while (n < BARE && feet >= STEPS[n]!) n++;
  return n;
};

export class Trails {
  private readonly feet = new Map<number, number>();
  private readonly told = new Map<number, number>();
  private readonly on = new Map<number, number>();
  private readonly news = new Set<number>();
  private toldAt = -Infinity;
  private agedAt = 0;
  /** Something has been walked on since it was last asked for. */
  fresh = false;

  constructor(private readonly f: CampusField, private readonly grid: () => Pick<TownGrid, "toIndex" | "inBounds" | "wear" | "walkable">) {}

  private set(i: number, feet: number): void {
    if (feet < 0.5) this.feet.delete(i);
    else this.feet.set(i, Math.min(MOST, feet));
    const n = bareness(feet);
    if (n === (this.told.get(i) ?? 0)) return;
    if (n) this.told.set(i, n);
    else this.told.delete(i);
    this.news.add(i);
    this.grid().wear(i, n >= PATH);
  }

  private age(ms: number): void {
    const k = 0.5 ** (ms / HALF_MS);
    for (const [i, n] of [...this.feet]) this.set(i, n * k);
  }

  tick(now: number): void {
    this.agedAt ||= now;
    for (const p of this.f.players()) {
      const x = Math.round(p.x), y = Math.round(p.y);
      if (!this.grid().inBounds(x, y)) continue;
      const i = this.grid().toIndex(x, y);
      if (this.on.get(p.id) === i) continue;
      this.on.set(p.id, i);
      // Whoever is on the bus, or on somebody's roof, has their feet elsewhere
      if (!this.f.open(x, y) || !this.f.at(p.id) || this.f.rides(p.id)) continue;
      this.fresh = true;
      this.set(i, (this.feet.get(i) ?? 0) + 1);
    }
    if (now - this.agedAt > AGE_MS) {
      this.age(now - this.agedAt);
      this.agedAt = now;
    }
    if (this.news.size === 0 || now - this.toldAt < TELL_MS) return;
    this.toldAt = now;
    for (const ev of this.say([...this.news])) this.f.tell(ev);
    this.news.clear();
  }

  private say(which: number[]): ToyEvent[] {
    const out: ToyEvent[] = [];
    for (let k = 0; k < which.length; k += CHUNK) out.push({ k: "trail", id: 0, skin: 0, x: 0, y: 0, list: which.slice(k, k + CHUNK).flatMap((i) => [i, this.told.get(i) ?? 0]) });
    return out;
  }

  greet(): ToyEvent[] {
    return this.say([...this.told.keys()]);
  }

  left(id: number): void {
    this.on.delete(id);
  }

  /** For whoever keeps it while nobody is here: tile, feet, tile, feet. */
  remember(): number[] {
    this.fresh = false;
    return [...this.feet].flatMap(([i, n]) => [i, Math.round(n * 10) / 10]);
  }

  /** And back again, `awayMs` later. Anything that makes no sense is left out. */
  recall(list: unknown, awayMs: number): void {
    if (!Array.isArray(list)) return;
    const k = 0.5 ** (Math.max(0, Number.isFinite(awayMs) ? awayMs : 0) / HALF_MS);
    for (let j = 0; j + 1 < list.length && j < 12_000; j += 2) {
      const i: unknown = list[j], n: unknown = list[j + 1];
      if (typeof i === "number" && typeof n === "number" && Number.isInteger(i) && i >= 0 && i < this.grid().walkable.length && n > 0 && n <= MOST) this.set(i, Math.max(this.feet.get(i) ?? 0, n * k));
    }
  }
}
