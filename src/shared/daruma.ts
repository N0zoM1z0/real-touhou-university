/**
 * The three-day monk (`daruma.ts`, 三日坊主): somebody who gives a thing up at New Year, and gives that up on the third day.
 * A daruma has one eye painted in when one makes a promise, and gets the other when it has been kept. Until then it watches.
 */
import type { Body, CampusField, Resident } from "./field";
import { tenth } from "./field";
import type { ToyAsk, ToyEvent } from "./toys";

/** On the grass a few steps west of Myouren Temple, where nothing stands in front of it. */
export const STAND = { x: 0, y: 20 } as const;
export const STAND_REACH = 2.3;
/** Sizes it can have. It grows a size every time. */
export const SIZES = 6;
/** Marisa's. As a house. */
export const GIANT = 9;
/** There is nothing in particular yet, and it is waiting. */
export const NOTHING = 0;
/** What Marisa has given up, or rather taken up. The rest of the list is `client/daruma_lines.ts`. */
export const BOOKS = 1;
const MOST = 400;
const BUTT_MS = 2500;

export const enum Vow {
  /** Asked and told: `id` has a doll, for number `to`, size `tx`. `ty`: 1 it is broken, 2 both eyes are in. */
  Is = 1,
  /** Asked and told: `id` has done it again. Told with `ty`, a number for whatever is said about it to go by. */
  Butt = 2,
  /** Asked and told: `id` has none any more. */
  Gone = 3,
  /** Asked and told: `id` has painted in the other eye. */
  Eye = 4,
  /** Told: Marisa is here, and swears. */
  Swear = 5,
}

/** From five in the afternoon of the third day, by the campus clock: into the lake with all those that heard too much. */
export const LAKE_AT = 17 * 60;
/** Along the road, and down to the water. */
export const LAKE_WAY: ReadonlyArray<{ x: number; y: number }> = [{ x: 0, y: 20 }, { x: -1, y: 17 }, { x: -10, y: 17 }, { x: -10, y: 14 }, { x: -10.4, y: 11.6 }];
export const ROLL_PACE = 1.9;
export const NEXT_SEC = 1.15;
const legs = LAKE_WAY.slice(1).map((p, i) => Math.hypot(p.x - LAKE_WAY[i]!.x, p.y - LAKE_WAY[i]!.y));
export const WAY_LEN = legs.reduce((a, b) => a + b, 0);

/** `s` tiles along it. */
export function wayAt(s: number): { x: number; y: number; dx: number } {
  let rest = Math.max(0, Math.min(WAY_LEN, s)), i = 0;
  while (i < legs.length - 1 && rest > legs[i]!) rest -= legs[i++]!;
  const a = LAKE_WAY[i]!, b = LAKE_WAY[i + 1]!, u = rest / legs[i]!;
  return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, dx: b.x - a.x };
}

/** Near enough to be heard from the shelf, and not on top of it. */
const ARRIVE = { x: -5, y: 17 } as const;
const WALK: ReadonlyArray<{ x: number; y: number }> = [{ x: -9, y: 17 }, { x: -7, y: 19 }, { x: -3, y: 16 }, { x: 5, y: 17 }, { x: -4, y: 16 }, { x: -7, y: 18 }];
const COMES_MS = 45_000;
const SWEARS_MS = 6500;
/** This is how long it lasts. */
export const KEEPS_MS = 40_000;
const FLAT_MS = 6500;
const HOME_MS = 50_000;
const REST_MS = 210_000;
/** First a look at the shelf in peace. */
const ALONE_MS = 14_000;
const SEES = 11;

const enum Act { Comes, Swears, Strolls, Flat, Home }

interface Doll {
  vow: number;
  size: number;
  state: number;
  buttAt: number;
}

export class Resolutions {
  readonly dolls = new Map<number, Doll>();
  private marisa: { id: number; act: Act; since: number; home: { x: number; y: number }; posted: boolean; leg: number; askAt: number } | null = null;
  private restUntil = 0;
  private lookAt = 0;
  private since: number | null = null;

  constructor(private readonly f: CampusField, private readonly on: () => boolean) {}

  private tell(a: Vow, id: number, more: Partial<ToyEvent> = {}): void {
    const b = this.f.at(id);
    this.f.tell({ k: "daruma", id, skin: b?.skinIdx ?? 0, x: tenth(b?.x ?? 0), y: tenth(b?.y ?? 0), a, ...more });
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    if (!this.on()) return;
    const d = this.dolls.get(w.id);
    if (msg.a === Vow.Is) {
      const vow = (msg.to ?? 0) | 0, size = (msg.tx ?? 0) | 0;
      if (vow < 0 || vow > MOST || size < 0 || size >= SIZES) return;
      this.dolls.set(w.id, { vow, size, state: ((msg.ty ?? 0) | 0) & 3, buttAt: d?.buttAt ?? 0 });
      this.told(w.id);
    } else if (msg.a === Vow.Gone && d) this.gone(w.id);
    else if (msg.a === Vow.Eye && d && !(d.state & 1)) {
      d.state = 2;
      this.tell(Vow.Eye, w.id);
    } else if (msg.a === Vow.Butt && d && d.vow !== NOTHING && now - d.buttAt >= BUTT_MS) this.butt(w.id, d, now);
  }

  private butt(id: number, d: Doll, now: number): void {
    d.buttAt = now;
    d.state = 1;
    if (d.size < SIZES - 1) d.size++;
    this.tell(Vow.Butt, id, { tx: d.size, ty: this.any() });
  }

  private told(id: number): void {
    const d = this.dolls.get(id)!;
    this.tell(Vow.Is, id, { to: d.vow, tx: d.size, ty: d.state });
  }

  private any(): number {
    return Math.floor(Math.random() * 60);
  }

  private gone(id: number): void {
    if (this.dolls.delete(id)) this.tell(Vow.Gone, id);
  }

  // ── Marisa brings everything back this year ──

  private begins(now: number): void {
    if (now < this.restUntil || now < this.lookAt) return;
    this.lookAt = now + 1500;
    if (!this.f.players().some((p) => Math.hypot(p.x - STAND.x, p.y - STAND.y) < SEES)) return void (this.since = null);
    if (now - (this.since ??= now) < ALONE_MS) return;
    const m: Resident | null = this.f.fetch("marisa") ?? this.f.find("marisa");
    if (!m || this.f.rides(m.id) || !this.f.coax(m.id, ARRIVE.x, ARRIVE.y, 6)) return;
    this.marisa = { id: m.id, act: Act.Comes, since: now, home: { x: Math.round(m.x), y: Math.round(m.y) }, posted: this.f.posted(m.id), leg: 0, askAt: now };
    this.dolls.set(m.id, { vow: BOOKS, size: GIANT, state: 0, buttAt: 0 });
    this.told(m.id);
  }

  private next(act: Act, now: number): void {
    Object.assign(this.marisa!, { act, since: now, askAt: 0 });
  }

  private scene(now: number): void {
    const m = this.marisa;
    if (!m) return this.begins(now);
    const b = this.f.at(m.id), ms = now - m.since;
    if (!b) return this.ends(now);
    const walk = (to: { x: number; y: number }, pace: number): boolean => {
      if (Math.hypot(b.x - to.x, b.y - to.y) < 0.8) return true;
      if (now >= m.askAt) {
        m.askAt = now + 500;
        this.f.coax(m.id, to.x, to.y, pace);
      }
      return false;
    };
    if (m.act === Act.Comes) {
      if (walk(ARRIVE, 6)) {
        this.f.dismiss(m.id);
        this.next(Act.Swears, now);
        this.tell(Vow.Swear, m.id);
      } else if (ms > COMES_MS) this.next(Act.Home, now);
    } else if (m.act === Act.Swears) {
      if (ms > SWEARS_MS) this.next(Act.Strolls, now);
    } else if (m.act === Act.Strolls) {
      if (walk(WALK[m.leg % WALK.length]!, 1.9)) m.leg++;
      if (ms <= KEEPS_MS) return;
      this.f.dismiss(m.id);
      this.next(Act.Flat, now);
      const d = this.dolls.get(m.id);
      if (d) d.state = 1;
      this.tell(Vow.Butt, m.id, { tx: GIANT, ty: this.any() });
    } else if (m.act === Act.Flat) {
      if (ms > FLAT_MS) this.next(Act.Home, now);
    } else if (!m.posted || walk(m.home, 5) || ms > HOME_MS) this.ends(now);
  }

  private ends(now: number): void {
    const m = this.marisa;
    if (!m) return;
    this.marisa = null;
    this.restUntil = now + REST_MS;
    const b = this.f.at(m.id);
    this.f.dismiss(m.id);
    if (b && m.posted && Math.hypot(b.x - m.home.x, b.y - m.home.y) >= 0.8) this.f.place(m.id, m.home.x, m.home.y);
    this.gone(m.id);
  }

  tick(now: number): void {
    if (!this.on()) {
      if (this.marisa || this.dolls.size > 0) this.emptied(now);
      return;
    }
    this.scene(now);
  }

  greet(): ToyEvent[] {
    return [...this.dolls].map(([id, d]) => ({ k: "daruma", id, skin: 0, x: 0, y: 0, a: Vow.Is, to: d.vow, tx: d.size, ty: d.state }));
  }

  emptied(now = 0): void {
    this.ends(now);
    this.restUntil = 0;
    for (const id of [...this.dolls.keys()]) this.gone(id);
  }

  left(id: number): void {
    this.gone(id);
  }
}
