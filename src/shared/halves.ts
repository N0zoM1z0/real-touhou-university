/**
 * The lower half (`halves.ts`). There is a gap in the floor of the mezzanine, and it shuts a moment too early. Everybody who
 * was in it has somebody else's legs, and everybody's legs go on doing what their owner tells them. Whoever stands on the
 * gap together with whoever has their legs gets them back. Somebody who is alone only has theirs run away.
 */
import { hash, tenth } from "./field";
import type { Tenant } from "./household";
import type { Rite, RoomField } from "./oldhall";
import { compass } from "./project";
import type { ToyAsk, ToyEvent } from "./toys";

export const MEZZANINE = "boundary_mezzanine";
export const GAP = { x: 9.5, y: 5 } as const;
export const GAP_R = 1.9;
export const HALVES_SEC = 70;
/** Legs with somebody on them, legs with nobody on them, and somebody on their elbows. */
export const LEGS_PACE = 3.1;
const LOOSE = 2.6;
export const CRAWL = 1.5;
export const CATCH = 0.95;
const SHUTS_MS = 2600;
const TOLD_MS = 200;
const MOST = 8;

export const enum Half {
  /** Asked for: into the gap. Told: it shuts in `at` seconds. */
  In = 1,
  /** Those are in it, and whose legs each of them has: `list`, two by two. 0: nobody's. */
  Whose = 2,
  /** Asked for: legs, that way (`to` as in `compass`). Told: the legs of `id` go that way. */
  Want = 3,
  /** The legs of `id` are at x, y, by themselves, going `tx`, `ty`. */
  Loose = 4,
  /** Asked for: got them! Or: enough of this. */
  Catch = 5,
  /** Everybody is whole. `to`: 1 if they saw to it themselves. */
  Over = 6,
}

interface Torso {
  readonly id: number;
  /** Whose legs they are on. */
  legs: number;
  /** Has been away from the gap since, or it would all be over before it began. */
  off: boolean;
}

export class Halves implements Rite {
  readonly torsos: Torso[] = [];
  readonly loose = { id: 0, x: 0, y: 0, vx: 0, vy: 0 };
  private shutsAt = 0;
  private dueAt = 0;
  private toldAt = 0;
  private turnAt = 0;
  private seed = 1;
  private readonly wants = new Map<number, number>();

  constructor(private readonly f: RoomField) {}

  get busy(): boolean {
    return this.torsos.length > 0 || this.shutsAt > 0;
  }

  private ev(a: Half, id = 0, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "half", id, skin: 0, x: GAP.x, y: GAP.y, a, ...more };
  }

  private on(s: { x: number; y: number }): boolean {
    return Math.hypot(s.x - GAP.x, s.y - GAP.y) <= GAP_R;
  }

  ask(s: Tenant, msg: ToyAsk, now: number): void {
    if (msg.a === Half.In && !this.busy && this.on(s)) {
      this.shutsAt = now + SHUTS_MS;
      this.f.tell(this.ev(Half.In, s.id, { at: Math.ceil(SHUTS_MS / 1000) }));
    } else if (msg.a === Half.Want && this.torsos.some((t) => t.id === s.id)) {
      const to = Math.max(0, Math.min(8, (msg.to ?? 0) | 0));
      if (this.wants.get(s.id) === to) return;
      this.wants.set(s.id, to);
      this.f.tell(this.ev(Half.Want, s.id, { to }));
    } else if (msg.a === Half.Catch) {
      if (this.loose.id === s.id && Math.hypot(s.x - this.loose.x, s.y - this.loose.y) <= CATCH + 0.35) this.over(1);
      else if (msg.to === 1) this.left(s.id);
    }
  }

  tick(dt: number, now: number): void {
    if (this.shutsAt && now >= this.shutsAt) this.shut(now);
    if (this.torsos.length === 0) return;
    if (now >= this.dueAt) return this.over(0);
    if (this.loose.id) return this.run(dt, now);
    this.meet();
  }

  private shut(now: number): void {
    this.shutsAt = 0;
    const all = [...this.f.souls()].filter((s) => this.on(s)).slice(0, MOST);
    if (all.length === 0) return this.f.tell(this.ev(Half.Over, 0, { to: 2 }));
    this.dueAt = now + HALVES_SEC * 1000;
    this.wants.clear();
    // Everybody has the next one's
    all.forEach((s, i) => this.torsos.push({ id: s.id, legs: all.length > 1 ? all[(i + 1) % all.length]!.id : 0, off: false }));
    if (all.length === 1) Object.assign(this.loose, { id: all[0]!.id, x: GAP.x, y: GAP.y, vx: 0, vy: 0 });
    this.tellWhose();
  }

  private tellWhose(): void {
    this.f.tell(this.ev(Half.Whose, 0, { list: this.torsos.flatMap((t) => [t.id, t.legs]), at: Math.max(1, HALVES_SEC) }));
  }

  /** Both of them on the gap, and it opens again. */
  private meet(): void {
    const at = new Map([...this.f.souls()].map((s) => [s.id, s]));
    for (const t of this.torsos) t.off ||= !at.has(t.id) || !this.on(at.get(t.id)!);
    for (const t of this.torsos) {
      if (t.legs === t.id) continue;
      const owner = this.torsos.find((o) => o.id === t.legs), a = at.get(t.id), b = at.get(t.legs);
      if (!owner?.off || !t.off || !a || !b || !this.on(a) || !this.on(b)) continue;
      const other = owner.legs;
      owner.legs = owner.id;
      t.legs = other;
      this.tellWhose();
      if (this.torsos.every((o) => o.legs === o.id)) this.over(1);
      return;
    }
  }

  /** They have always wanted to. */
  private run(dt: number, now: number): void {
    const l = this.loose, me = [...this.f.souls()].find((s) => s.id === l.id);
    if (!me) return this.over(0);
    const d = Math.hypot(l.x - me.x, l.y - me.y), near = d < 2.6;
    if (now >= this.turnAt) {
      // Now and then they stand still, and scratch one with the other
      const rest = !near && hash(this.seed, 9) < 0.4;
      this.turnAt = now + (rest ? 1500 : 500 + hash(this.seed, 2) * 900);
      const a = near && hash(this.seed, 5) < 0.62 ? Math.atan2(l.y - me.y, l.x - me.x) + (hash(this.seed, 3) - 0.5) * 1.6 : hash(this.seed, 4) * Math.PI * 2;
      this.seed++;
      l.vx = rest ? 0 : Math.cos(a) * LOOSE;
      l.vy = rest ? 0 : Math.sin(a) * LOOSE;
    }
    const step = Math.min(0.1, dt);
    for (const [k, v] of [["x", "vx"], ["y", "vy"]] as const) {
      const to = { x: l.x, y: l.y };
      to[k] += l[v] * step;
      if (this.f.open(Math.round(to.x), Math.round(to.y))) l[k] = to[k];
      else {
        l[v] = -l[v] * 0.8;
        this.turnAt = Math.min(this.turnAt, now + 350);
      }
    }
    if (now - this.toldAt < TOLD_MS) return;
    this.toldAt = now;
    this.f.tell(this.ev(Half.Loose, l.id, { x: tenth(l.x), y: tenth(l.y), tx: tenth(l.vx), ty: tenth(l.vy) }));
  }

  private over(how: number): void {
    this.torsos.length = 0;
    this.loose.id = 0;
    this.f.tell(this.ev(Half.Over, 0, { to: how }));
  }

  greet(): ToyEvent[] {
    if (this.torsos.length === 0) return [];
    return [this.ev(Half.Whose, 0, { list: this.torsos.flatMap((t) => [t.id, t.legs]), at: HALVES_SEC })];
  }

  /** Whoever goes takes their own with them, and so must everybody. */
  left(id: number): void {
    if (this.torsos.some((t) => t.id === id)) this.over(0);
  }
}

/** Where legs that are told `to` go, a second. */
export function goes(to: number): { x: number; y: number } {
  const c = compass(to);
  return { x: c.x * LEGS_PACE, y: c.y * LEGS_PACE };
}
