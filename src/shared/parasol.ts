/**
 * Yuuka's parasols (`parasol.ts`): the only flower that never withers, and the first Master Spark there was. It goes off
 * half a second after it is asked to. Whoever is in front goes away, whoever holds it goes the other way, further, and
 * whoever stood close behind goes with them.
 */
import { type Body, type CampusField, hash, tenth } from "./field";
import { compass } from "./project";
import { Flight, type ToyAsk, type ToyEvent } from "./toys";
import { landing } from "./whip";

export const STAND = { x: 32, y: -1 } as const;
export const STAND_REACH = 1.8;
/** So many in the stand. */
const MOST = 3;
export const LOADS = 6;
/** How far it throws whoever holds it, and how far it reaches, by how long it was held back. */
export const KICK = [5, 10, 17] as const;
export const LENGTH = [6, 9, 13] as const;
export const WIND_MS = 550;
export const BEAM_MS = 750;
const REST_MS = 900;
const WIDE = 0.95;
/** Close behind: on for the ride. */
const TAIL = 1.7;
const TAIL_MOST = 3;
const PATIENCE_MS = 240_000;

export const enum Beam {
  /** Asked for: one of those, please. Told: `id` has one, good for `to` more. */
  Take = 1,
  /** Asked for: here it is back. Told: `id` has none. `to`: 1 if there is nothing left of it. */
  Back = 2,
  /** Asked for: that way (`to` as in `compass`), this hard (`tx`, 1 to 3). Told: it is about to. */
  Aim = 3,
  /** Off it went, from x, y. `list`: how many it is good for, and where `id` comes down, if anywhere. */
  Fire = 4,
  /** `id` was in front of it (`to` 0) or behind (1), and comes down at `tx`, `ty`, if anywhere. */
  Hit = 5,
  /** Two of them, head to head, at x, y. `to`: the other one. */
  Clash = 6,
}

interface Shot {
  readonly id: number;
  readonly dir: number;
  readonly power: number;
  readonly at: number;
}

/** Is that in the way of a beam from `a` along `u`? How far along, or -1. */
export function along(a: { x: number; y: number }, u: { x: number; y: number }, b: { x: number; y: number }, reach: number): number {
  const dx = b.x - a.x, dy = b.y - a.y, d = dx * u.x + dy * u.y;
  return d > 0.4 && d <= reach && Math.abs(dx * u.y - dy * u.x) < WIDE ? d : -1;
}

export class Parasols {
  readonly held = new Map<number, { skin: number; loads: number; since: number; readyAt: number }>();
  private readonly shots: Shot[] = [];

  constructor(private readonly f: CampusField) {}

  private ev(a: Beam, b: Body, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "parasol", id: b.id, skin: b.skinIdx, x: tenth(b.x), y: tenth(b.y), a, ...more };
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    const mine = this.held.get(w.id);
    if (msg.a === Beam.Take && !mine) {
      if (this.held.size >= MOST || Math.hypot(w.x - STAND.x, w.y - STAND.y) > STAND_REACH) return;
      this.held.set(w.id, { skin: w.skinIdx, loads: LOADS, since: now, readyAt: 0 });
      this.f.tell(this.ev(Beam.Take, w, { to: LOADS }));
    } else if (msg.a === Beam.Back && mine) this.back(w.id);
    else if (msg.a === Beam.Aim && mine) {
      const dir = (msg.to ?? 0) | 0, power = (msg.tx ?? 0) | 0;
      if (dir < 1 || dir > 8 || power < 1 || power > 3 || now < mine.readyAt || this.f.rides(w.id)) return;
      mine.readyAt = now + WIND_MS + REST_MS;
      mine.since = now;
      this.shots.push({ id: w.id, dir, power, at: now + WIND_MS });
      this.f.tell(this.ev(Beam.Aim, w, { to: dir, tx: power }));
    }
  }

  private back(id: number, spent = 0): void {
    const h = this.held.get(id);
    if (!h) return;
    this.held.delete(id);
    const b = this.f.at(id);
    this.f.tell(b ? this.ev(Beam.Back, b, { to: spent }) : { k: "parasol", id, skin: h.skin, x: STAND.x, y: STAND.y, a: Beam.Back, to: spent });
  }

  tick(now: number): void {
    for (const [id, h] of this.held) if (!this.f.at(id) || now - h.since > PATIENCE_MS) this.back(id);
    for (const s of [...this.shots]) {
      if (now < s.at || !this.shots.includes(s)) continue;
      this.shots.splice(this.shots.indexOf(s), 1);
      const b = this.f.at(s.id);
      if (!b || !this.held.has(s.id)) continue;
      const u = compass(s.dir), reach = LENGTH[s.power - 1]!;
      // Somebody who is about to do the same, the other way
      const foe = this.shots.find((o) => {
        const p = this.f.at(o.id);
        return p && (o.dir - s.dir + 12) % 8 === 0 && along(b, u, p, reach + LENGTH[o.power - 1]!) >= 0;
      });
      // The copy, and whoever made it
      const marisa = foe ? undefined : this.f.free().find((r) => r.charId === "marisa" && along(b, u, r, reach) >= 0);
      const other = foe ? this.f.at(foe.id) : marisa;
      if (other) {
        if (foe) this.shots.splice(this.shots.indexOf(foe), 1);
        this.f.tell(this.ev(Beam.Clash, b, { x: tenth((b.x + other.x) / 2), y: tenth((b.y + other.y) / 2), to: other.id, tx: s.dir }));
        this.fire(b, s.dir, s.power, now, 1.7, other.id);
        if (foe) this.fire(other, foe.dir, foe.power, now, 1.7, b.id);
        else this.hit(other, u, 0, 12);
      } else this.fire(b, s.dir, s.power, now, 1, 0);
    }
  }

  private fire(b: Body, dir: number, power: number, now: number, more: number, not: number): void {
    const h = this.held.get(b.id);
    if (!h) return;
    h.loads--;
    const u = compass(dir), open = (x: number, y: number) => this.f.open(x, y), kick = Math.round(KICK[power - 1]! * more);
    const to = landing(b.x, b.y, -u.x, -u.y, kick, open);
    this.f.tell(this.ev(Beam.Fire, b, { to: dir, tx: power, list: to ? [h.loads, to.x + 64, to.y + 64] : [h.loads] }));
    const all = [...this.f.players(), ...this.f.free()].filter((p) => p.id !== b.id && p.id !== not && !this.f.rides(p.id));
    for (const p of all) if (along(b, u, p, LENGTH[power - 1]!) >= 0) this.hit(p, u, 0, 2 + power * 2);
    if (to) all.filter((p) => along(b, { x: -u.x, y: -u.y }, p, TAIL) >= 0).slice(0, TAIL_MOST).forEach((p) => this.hit(p, { x: -u.x, y: -u.y }, 1, Math.max(3, kick - 1)));
    if (h.loads <= 0) this.back(b.id, 1);
    h.since = now;
  }

  private hit(p: Body, u: { x: number; y: number }, tail: number, far: number): void {
    const side = (hash(p.id, far) - 0.5) * 0.3;
    const to = landing(p.x, p.y, u.x - u.y * side, u.y + u.x * side, far, (x, y) => this.f.open(x, y));
    const real = this.f.players().some((q) => q.id === p.id);
    const goes = to && (real || (!this.f.posted(p.id) && this.f.lift(p.id)));
    this.f.tell(this.ev(Beam.Hit, p, goes ? { to: tail, tx: to.x, ty: to.y } : { to: tail }));
    if (!goes || real) return;
    this.f.tell({ k: "fly", id: p.id, skin: p.skinIdx, x: tenth(p.x), y: tenth(p.y), tx: to.x, ty: to.y, a: Flight.Toss });
    this.f.carry(p.id, to.x, to.y);
    this.f.drop(p.id);
  }

  greet(): ToyEvent[] {
    return [...this.held].flatMap(([id, h]) => {
      const b = this.f.at(id);
      return b ? [this.ev(Beam.Take, b, { to: h.loads })] : [];
    });
  }

  left(id: number): void {
    this.back(id);
  }

  emptied(): void {
    for (const id of [...this.held.keys()]) this.back(id);
    this.shots.length = 0;
  }
}
