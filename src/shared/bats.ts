/**
 * Nine bats (`bats.ts`). Everything has an eye, and Flandre can put hers on it. When yours is squeezed you come apart
 * into nine, and one of them is always late. So is your left leg.
 */
import type { Tenant } from "./household";
import { CELLAR, inMansion, type MansionField } from "./mansion";
import type { ToyEvent } from "./toys";

export const enum Bat {
  /** Asked for beside the cushion. Told: `id` has been nine bats since `at`. */
  Burst = 0,
  /** Asked for by the nine of them. Told: together again at `at`, but for the left leg. */
  Join = 1,
  /** `id` has caught the late one, which is part of `to`. */
  Catch = 2,
  /** `id` lets go of it. */
  Let = 3,
  /** `id` is complete. */
  Whole = 4,
}

export const EYE = { x: 25, y: 7 } as const;
export const EYE_REACH = 2.4;
export const BATS = 9;
/** How far behind the last of them is. */
export const LATE_SEC = 1.4;
export const LEG_SEC = 2;
export const CATCH_REACH = 1.7;
const BATS_SEC = 22;
/** One cannot keep somebody's leg. Not all day. */
const KEEP_SEC = 14;
const SAMPLE_SEC = 0.1;

interface Swarm {
  skin: number;
  at: number;
  /** When they came together, or 0. */
  joined: number;
  by: number;
  trail: Array<{ x: number; y: number; at: number }>;
}

export class Bats {
  private readonly out = new Map<number, Swarm>();
  private sampleAt = 0;

  constructor(private readonly f: MansionField, private readonly free: (id: number) => boolean) {}

  /** In the air, and without hands. */
  is(id: number): boolean {
    const b = this.out.get(id);
    return b !== undefined && b.joined === 0;
  }

  private ev(id: number, skin: number, a: Bat, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "bats", id, skin, x: 0, y: 0, a, ...more };
  }

  private where(id: number): string {
    for (const room of this.f.rooms) for (const s of this.f.souls(room)) if (s.id === id) return room;
    return "";
  }

  private state(id: number, b: Swarm): ToyEvent[] {
    return [this.ev(id, b.skin, Bat.Burst, { at: b.at }), ...(b.joined ? [this.ev(id, b.skin, Bat.Join, { at: b.joined })] : []), ...(b.by ? [this.ev(b.by, 0, Bat.Catch, { to: id })] : [])];
  }

  ask(s: Tenant, a: number, to: number, clockSec: number): void {
    const mine = this.out.get(s.id);
    if (a === Bat.Burst) {
      if (s.roomId !== CELLAR || mine || !this.free(s.id) || Math.hypot(s.x - EYE.x, s.y - EYE.y) > EYE_REACH + 0.6) return;
      const b: Swarm = { skin: s.skinIdx, at: clockSec, joined: 0, by: 0, trail: [{ x: s.x, y: s.y, at: clockSec }] };
      this.out.set(s.id, b);
      this.f.tell(s.roomId, this.ev(s.id, s.skinIdx, Bat.Burst, { at: clockSec }));
    } else if (a === Bat.Join) {
      if (mine && !mine.joined && clockSec - mine.at > 0.8) this.join(s.id, mine, s.roomId, clockSec);
    } else if (a === Bat.Catch) {
      const b = this.out.get(to);
      if (!b || b.by || to === s.id || this.is(s.id) || !this.free(s.id) || this.where(to) !== s.roomId) return;
      const p = this.late(b, clockSec);
      if (Math.hypot(p.x - s.x, p.y - s.y) > CATCH_REACH + 0.8) return;
      b.by = s.id;
      this.f.tell(s.roomId, this.ev(s.id, s.skinIdx, Bat.Catch, { to }));
    } else if (a === Bat.Let) for (const [id, b] of this.out) if (b.by === s.id) this.let(id, b, s.roomId, clockSec);
  }

  /** Where the last of them has got to. */
  private late(b: Swarm, clockSec: number): { x: number; y: number } {
    let p = b.trail[0]!;
    for (const q of b.trail) if (q.at <= clockSec - LATE_SEC) p = q;
    return p;
  }

  private join(id: number, b: Swarm, room: string, clockSec: number): void {
    b.joined = clockSec;
    this.f.tell(room, this.ev(id, b.skin, Bat.Join, { at: clockSec }));
  }

  private let(id: number, b: Swarm, room: string, clockSec: number): void {
    const by = b.by;
    b.by = 0;
    // It still has to walk
    if (b.joined) b.joined = Math.max(b.joined, clockSec);
    this.f.tell(room, this.ev(by, 0, Bat.Let, { to: id, at: clockSec }));
  }

  came(s: Tenant): void {
    const b = this.out.get(s.id);
    if (b) for (const e of this.state(s.id, b)) this.f.tell(s.roomId, e);
  }

  greet(room: string): ToyEvent[] {
    return [...this.f.souls(room)].flatMap((s) => {
      const b = this.out.get(s.id);
      return b ? this.state(s.id, b) : [];
    });
  }

  left(id: number, room: string, next: string, clockSec: number): void {
    for (const [o, b] of this.out) if (b.by === id) this.let(o, b, room, clockSec);
    const b = this.out.get(id);
    if (!b) return;
    if (b.by) this.let(id, b, room, clockSec);
    b.trail.length = 0;
    b.trail.push({ x: 0, y: 0, at: clockSec });
    if (inMansion(next)) return;
    this.out.delete(id);
    this.f.tell(room, this.ev(id, b.skin, Bat.Whole));
  }

  tick(clockSec: number): void {
    if (this.out.size === 0) return;
    const sample = clockSec - this.sampleAt >= SAMPLE_SEC;
    if (sample) this.sampleAt = clockSec;
    for (const room of this.f.rooms) for (const s of this.f.souls(room)) {
      const b = this.out.get(s.id);
      if (!b) continue;
      if (sample) {
        b.trail.push({ x: s.x, y: s.y, at: clockSec });
        while (b.trail.length > 30) b.trail.shift();
      }
      if (!b.joined) {
        if (clockSec - b.at > BATS_SEC) this.join(s.id, b, room, clockSec);
      } else if (b.by) {
        if (clockSec - b.joined > KEEP_SEC) this.let(s.id, b, room, clockSec);
      } else if (clockSec - b.joined > LEG_SEC) {
        this.out.delete(s.id);
        this.f.tell(room, this.ev(s.id, b.skin, Bat.Whole));
      }
    }
  }
}
