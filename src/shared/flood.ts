/**
 * Do not give her a ladle (`flood.ts`). Murasa sits on the anchor of her ship and asks everybody for one. She is the
 * phantom of a ship, and that is what they do: they pour, until everything is under water. Everybody floats, and walks
 * across what used to be the lake. The plug is under the anchor, and one of us alone needs a while. Whoever is pulling
 * gets a ladleful from her now and then.
 */
import { type Body, type CampusField, hash, tenth } from "./field";
import { Flight, type ToyAsk, type ToyEvent } from "./toys";
import { landing } from "./whip";

/** She sits on it, and the chain comes down here. */
export const ANCHOR = { x: 3, y: 21 } as const;
export const ANCHOR_REACH = 1.7;
export const RISE_MS = 9000;
export const HIGH_MS = 95_000;
export const DRAIN_MS = 5200;
/** So many tugs, whoever they are from, and not faster than this from anybody. */
export const TUGS = 34;
const TUG_MS = 170;
/** One lets go for as long as it takes to cough. */
const DUNK_MS = 1500;
const DUNK_EVERY = 5200;
/** The whole drain, and those who are taken round and round. */
export const WHIRL = 9;
const FAR = 9;
const REST_MS = 45_000;

export const enum Flood {
  /** Asked for: here, a ladle. Told: thank you, says she, and it rises. `at`: ms ago. */
  Ladle = 1,
  /** Asked for: a tug at the plug. Told: that makes `to`. */
  Tug = 2,
  /** `id` has had a ladleful. */
  Dunk = 3,
  /** Out it comes. `list`: whoever goes round with it, and where they come out: id, x, y (64 added). */
  Plug = 4,
  /** It has run off by itself. */
  Ebb = 5,
}

export class Ladle {
  /** 0: dry. */
  private since = 0;
  private drainAt = 0;
  private tugs = 0;
  private readyAt = 0;
  private dunkAt = 0;
  private readonly hands = new Map<number, number>();
  private readonly going: Array<{ id: number; x: number; y: number; at: number; from: Body }> = [];

  constructor(private readonly f: CampusField, private readonly quiet: () => boolean) {}

  get busy(): boolean {
    return this.since > 0 || this.drainAt > 0;
  }

  /** Deep enough to stand on, if that is what one calls it. A moment more than it looks, to get off it. */
  high(now: number): boolean {
    return (this.since > 0 && now - this.since > RISE_MS * 0.5) || this.drainAt > 0;
  }

  private ev(a: Flood, b: Body | null, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "flood", id: b?.id ?? 0, skin: b?.skinIdx ?? 0, x: tenth(b?.x ?? ANCHOR.x), y: tenth(b?.y ?? ANCHOR.y), a, ...more };
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    if (Math.hypot(w.x - ANCHOR.x, w.y - ANCHOR.y) > ANCHOR_REACH) return;
    if (msg.a === Flood.Ladle && !this.busy && now >= this.readyAt && this.quiet()) {
      this.since = now;
      this.tugs = 0;
      this.dunkAt = now + RISE_MS + DUNK_EVERY;
      this.hands.clear();
      this.f.tell(this.ev(Flood.Ladle, w, { at: 0 }));
    } else if (msg.a === Flood.Tug && this.since && now - this.since > RISE_MS && now - (this.hands.get(w.id) ?? 0) >= TUG_MS) {
      this.hands.set(w.id, now);
      this.tugs++;
      this.f.tell(this.ev(Flood.Tug, w, { to: this.tugs }));
      if (this.tugs >= TUGS) this.plug(now);
    }
  }

  private plug(now: number): void {
    this.since = 0;
    this.drainAt = now + DRAIN_MS;
    const real = new Set(this.f.players().map((p) => p.id)), list: number[] = [];
    for (const b of this.f.near(ANCHOR.x, ANCHOR.y, WHIRL)) {
      if (list.length >= 36 || this.f.rides(b.id) || (!real.has(b.id) && (this.f.posted(b.id) || !this.f.lift(b.id)))) continue;
      const a = hash(b.id, Math.floor(now)) * Math.PI * 2, to = landing(ANCHOR.x, ANCHOR.y - 1, Math.cos(a), Math.sin(a), FAR, (x, y) => this.f.open(x, y)) ?? { x: Math.round(b.x), y: Math.round(b.y) };
      list.push(b.id, to.x + 64, to.y + 64);
      if (!real.has(b.id)) this.going.push({ id: b.id, x: to.x, y: to.y, at: now + DRAIN_MS * 0.7, from: b });
    }
    this.f.tell(this.ev(Flood.Plug, null, { list }));
  }

  tick(now: number): void {
    for (const g of this.going.splice(0)) {
      if (now < g.at) {
        this.going.push(g);
        continue;
      }
      this.f.tell({ k: "fly", id: g.id, skin: g.from.skinIdx, x: ANCHOR.x, y: ANCHOR.y - 1, tx: g.x, ty: g.y, a: Flight.Toss });
      this.f.carry(g.id, g.x, g.y);
      this.f.drop(g.id);
    }
    if (this.drainAt && now >= this.drainAt) {
      this.drainAt = 0;
      this.readyAt = now + REST_MS;
    }
    if (!this.since) return;
    if (now - this.since > RISE_MS + HIGH_MS) {
      this.since = 0;
      this.readyAt = now + REST_MS;
      return this.f.tell(this.ev(Flood.Ebb, null));
    }
    if (now < this.dunkAt) return;
    this.dunkAt = now + DUNK_EVERY;
    // Whoever has pulled last
    const busy = [...this.hands].filter(([, at]) => now - at < 1200).sort((p, q) => q[1] - p[1])[0], b = busy && this.f.at(busy[0]);
    if (!b) return;
    this.hands.set(b.id, now + DUNK_MS);
    this.f.tell(this.ev(Flood.Dunk, b));
  }

  greet(now: number): ToyEvent[] {
    return this.since ? [this.ev(Flood.Ladle, null, { at: now - this.since }), this.ev(Flood.Tug, null, { to: this.tugs })] : [];
  }

  left(id: number): void {
    this.hands.delete(id);
  }

  emptied(): void {
    for (const g of this.going.splice(0)) this.f.drop(g.id);
    this.since = this.drainAt = 0;
    this.hands.clear();
  }
}
