/**
 * One cup of tea, please (`teatime.ts`). A cup needs a saucer, a saucer needs a table, a table needs a mat, and a mat
 * wants the ground swept. Somebody has to bring each of them, and all of them come running at once, in any order.
 */
import { type Body, type CampusField, hash, tenth } from "./field";
import type { ToyAsk, ToyEvent } from "./toys";

export const TEA_BELL = { x: -11, y: -17 } as const;
export const TEA_BELL_REACH = 1.8;

export enum Tea {
  /** Asked for: tea, with `to` as well (0, 1 or 2). Told: it is laid at x, y, for `id`. */
  Ask = 1,
  /** Told: `id` comes running with thing `to`. */
  Bring = 2,
  /** Told: thing `to` is in its place. */
  Set = 3,
  /** Asked for: a sip. Told: `id` has had it. `to`: how many things it took. */
  Sip = 4,
  /** Told: everything is cleared away, but for thing `to`. */
  Over = 5,
}

interface Thing {
  readonly name: string;
  readonly needs: readonly number[];
  /** Only for whoever wants this much with it. */
  readonly with: number;
}

export const THINGS: readonly Thing[] = [
  { name: "a broom", needs: [], with: 0 },
  { name: "a mat", needs: [0], with: 0 },
  { name: "a table", needs: [1], with: 0 },
  { name: "a cloth", needs: [2], with: 0 },
  { name: "a saucer", needs: [3], with: 0 },
  { name: "a cup", needs: [4], with: 0 },
  { name: "a teapot", needs: [3], with: 0 },
  { name: "hot water", needs: [6], with: 0 },
  { name: "tea leaves", needs: [7], with: 0 },
  { name: "sugar", needs: [3], with: 1 },
  { name: "sugar tongs", needs: [9], with: 1 },
  { name: "a doily", needs: [3], with: 2 },
  { name: "a plate", needs: [11], with: 2 },
  { name: "a biscuit", needs: [12], with: 2 },
  { name: "a vase", needs: [3], with: 2 },
  { name: "a flower", needs: [14], with: 2 },
];
export const wanted = (much: number): number[] => THINGS.flatMap((t, i) => (t.with <= much ? [i] : []));
/** What a thing is still waiting for, or null. */
export const lacks = (thing: number, set: ReadonlySet<number>): number | null => THINGS[thing]!.needs.find((n) => !set.has(n)) ?? null;

const HANDS = 9;
const PACE = 5.4;
const NEAR = 3.4;
const SET_MS = 620;
/** Whatever nobody has brought by then was in Rinnosuke's sleeve. */
const SLEEVE_MS = 24_000;
const COLD_MS = 80_000;
const CLEAR_MS = 5200;
const REST_MS = 20_000;

export class TeaTime {
  private at: { x: number; y: number; by: number; skin: number; since: number; much: number } | null = null;
  private readonly hands = new Map<number, number[]>();
  readonly set = new Set<number>();
  private setAt = 0;
  private sipped = 0;
  private restUntil = 0;

  constructor(private readonly f: CampusField) {}

  private tell(a: Tea, id: number, skin: number, to: number): void {
    const { x, y } = this.at!;
    this.f.tell({ k: "tea", id, skin, x, y, a, to });
  }

  /** Room for a table and everybody round it. */
  private spot(w: Body): { x: number; y: number } | null {
    for (const r of [2, 3, 4, 5, 6]) for (let i = 0; i < 12; i++) {
      const a = i * 0.5236 - 1.5708, x = Math.round(w.x + Math.cos(a) * r), y = Math.round(w.y + Math.sin(a) * r);
      let room = true;
      for (let dx = -2; dx <= 2; dx++) for (let dy = -1; dy <= 1; dy++) room &&= this.f.open(x + dx, y + dy);
      // Nobody can see a table behind a house
      for (const dy of [-2, -3, -4]) room &&= this.f.open(x, y + dy);
      if (room) return { x, y };
    }
    return null;
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    if (msg.a === Tea.Sip) {
      if (!this.at || this.sipped || !this.ready || Math.hypot(w.x - this.at.x, w.y - this.at.y) > NEAR) return;
      this.sipped = now;
      return this.tell(Tea.Sip, w.id, w.skinIdx, this.set.size);
    }
    const much = Math.max(0, Math.min(2, Number(msg.to) | 0)), at = this.at || now < this.restUntil || msg.a !== Tea.Ask ? null : this.spot(w);
    if (!at) return;
    this.at = { ...at, by: w.id, skin: w.skinIdx, since: now, much };
    this.setAt = now + 1200;
    this.tell(Tea.Ask, w.id, w.skinIdx, much);
    // The cup first, of course, and the broom last
    const things = wanted(much).sort((a, b) => hash(Math.floor(now), a) + (b - a) * 0.045 - hash(Math.floor(now), b));
    const who = this.f.free().filter((r) => !this.f.posted(r.id)).sort((a, b) => Math.hypot(a.x - at.x, a.y - at.y) - Math.hypot(b.x - at.x, b.y - at.y)).slice(0, HANDS);
    if (who.length === 0) return;
    things.forEach((t, i) => {
      const r = who[i % who.length]!, has = this.hands.get(r.id);
      if (has) has.push(t);
      else {
        const a = (i / Math.min(who.length, things.length)) * Math.PI * 2, p = this.round(at, a);
        if (!this.f.coax(r.id, p.x, p.y, PACE)) return;
        this.hands.set(r.id, [t]);
      }
      this.tell(Tea.Bring, r.id, r.skinIdx, t);
    });
  }

  private round(at: { x: number; y: number }, a: number): { x: number; y: number } {
    for (const r of [2.9, 2.4, 3.4]) {
      const p = { x: Math.round(at.x + Math.cos(a) * r), y: Math.round(at.y + Math.sin(a) * r * 0.8) };
      if (this.f.open(p.x, p.y)) return p;
    }
    return at;
  }

  get ready(): boolean {
    return this.at !== null && wanted(this.at.much).every((t) => this.set.has(t));
  }

  /** The next thing that is here and has what it needs. */
  private next(now: number): number | null {
    const { x, y, since, much } = this.at!, brought = new Set([...this.hands.values()].flat());
    for (const t of wanted(much)) {
      if (this.set.has(t) || lacks(t, this.set) !== null) continue;
      if (now - since > SLEEVE_MS || !brought.has(t)) return now - since > 4000 ? t : null;
      const [id] = [...this.hands].find(([, has]) => has.includes(t))!, b = this.f.at(id);
      if (b && Math.hypot(b.x - x, b.y - y) < NEAR + 0.6) return t;
    }
    return null;
  }

  tick(now: number): void {
    const { at } = this;
    if (!at) return;
    if (this.sipped ? now - this.sipped > CLEAR_MS : now - at.since > COLD_MS) return this.clear(now);
    if (now < this.setAt || this.ready) return;
    const t = this.next(now);
    if (t === null) return;
    this.setAt = now + SET_MS;
    this.set.add(t);
    const by = [...this.hands].find(([, has]) => has.includes(t))?.[0] ?? 0;
    this.tell(Tea.Set, by, 0, t);
  }

  private clear(now: number): void {
    // One thing is always left that nobody remembers asking for
    const left = wanted(this.at!.much).at(-1)!;
    this.tell(Tea.Over, 0, 0, left);
    this.restUntil = now + REST_MS;
    this.emptied();
  }

  greet(): ToyEvent[] {
    const { at } = this;
    if (!at) return [];
    const ev = (a: Tea, id: number, to: number): ToyEvent => ({ k: "tea", id, skin: at.skin, x: tenth(at.x), y: tenth(at.y), a, to });
    return [ev(Tea.Ask, at.by, at.much), ...[...this.hands].flatMap(([id, has]) => has.filter((t) => !this.set.has(t)).map((t) => ev(Tea.Bring, id, t))), ...[...this.set].map((t) => ev(Tea.Set, 0, t))];
  }

  emptied(): void {
    for (const id of this.hands.keys()) this.f.dismiss(id);
    this.hands.clear();
    this.set.clear();
    this.at = null;
    this.sipped = 0;
  }
}
