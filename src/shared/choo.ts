/**
 * A sneeze (`choo.ts`), in the library by the lake, where one does not. There is a very old book, and there is dust on it.
 * Hold one's nose, and it is only later, and larger. Whoever stands in front of it is next.
 */
import type { Tenant } from "./household";
import type { Rite, RoomField } from "./oldhall";
import { Dir } from "./protocol";
import type { ToyAsk, ToyEvent } from "./toys";

export const LIBRARY = "misty_lake_library";
export const TOME = { x: 9.5, y: 8.6 } as const;
export const TOME_REACH = 1.6;
const CLOUD = 3.4;
const FIRST = 0.3;
/** How fast it comes, a second, and how much faster for everything that has been held back. */
const COMES = 0.085, FASTER = 0.0062;
/** And beyond that there is no holding it. */
const BURSTS = 0.05;
const PINCH = 0.115;
export const PINCH_MS = 150;
/** So many times holding one's nose make it as large as they come. */
export const FULL = 34;
const FEATHER = 0.17;
export const FEATHER_REACH = 1.5;
const TOLD_MS = 260;
const SPENT_MS = 7000;
/** How far it carries, and how wide. */
const NEAR = 3, FAR = 6;

export const enum Choo {
  /** Asked for: blow the dust off. Told: `id` has. */
  Blow = 1,
  /** Asked for: hold one's nose. Told: `id` does. */
  Pinch = 2,
  /** Asked for: a feather, for `to`. Told as well. */
  Feather = 3,
  /** How it is with everybody: `list`, three each: who, how close it is and how large it will be, in hundredths. */
  Is = 4,
  /** There. `to`: how large, in hundredths. `tx`: which way. `list`: who was in front of it. */
  Bless = 5,
}

export const AHEAD: Readonly<Record<Dir, { x: number; y: number }>> = { [Dir.Down]: { x: 0, y: -1 }, [Dir.Left]: { x: -1, y: 0 }, [Dir.Right]: { x: 1, y: 0 }, [Dir.Up]: { x: 0, y: 1 } };
/** How far away it is still felt. */
export const reachOf = (size: number): number => NEAR + (FAR * size) / 100;

export class Sneeze implements Rite {
  readonly noses = new Map<number, { near: number; held: number }>();
  private readonly spent = new Map<number, number>();
  private readonly pressed = new Map<number, number>();
  private toldAt = 0;

  constructor(private readonly f: RoomField) {}

  get busy(): boolean {
    return this.noses.size > 0;
  }

  private ev(a: Choo, id: number, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "choo", id, skin: 0, x: TOME.x, y: TOME.y, a, ...more };
  }

  private itch(id: number, now: number): void {
    if (!this.noses.has(id) && now >= (this.spent.get(id) ?? 0)) this.noses.set(id, { near: FIRST, held: 0 });
  }

  ask(s: Tenant, msg: ToyAsk, now: number): void {
    if (now - (this.pressed.get(s.id) ?? 0) < PINCH_MS) return;
    this.pressed.set(s.id, now);
    const nose = this.noses.get(s.id);
    if (msg.a === Choo.Blow && !nose && Math.hypot(s.x - TOME.x, s.y - TOME.y) <= TOME_REACH) {
      this.spent.delete(s.id);
      this.f.tell(this.ev(Choo.Blow, s.id));
      for (const o of this.f.souls()) if (Math.hypot(o.x - TOME.x, o.y - TOME.y) < CLOUD) this.itch(o.id, now);
    } else if (msg.a === Choo.Pinch && nose) {
      nose.near = Math.max(0.05, nose.near - PINCH);
      nose.held++;
      this.f.tell(this.ev(Choo.Pinch, s.id));
    } else if (msg.a === Choo.Feather && !nose) {
      const to = (msg.to ?? 0) | 0, theirs = this.noses.get(to), o = [...this.f.souls()].find((q) => q.id === to);
      if (!theirs || !o || Math.hypot(o.x - s.x, o.y - s.y) > FEATHER_REACH) return;
      theirs.near += FEATHER;
      this.f.tell(this.ev(Choo.Feather, s.id, { to }));
    }
  }

  tick(dt: number, now: number): void {
    if (this.noses.size === 0) return;
    const all = [...this.f.souls()];
    for (const [id, n] of [...this.noses]) {
      const s = all.find((o) => o.id === id);
      if (!s) {
        this.noses.delete(id);
        continue;
      }
      n.near += (COMES + n.held * FASTER + Math.max(0, n.held - FULL) * BURSTS) * dt;
      if (n.near >= 1) this.bless(s, n.held, all, now);
    }
    if (now - this.toldAt < TOLD_MS && this.noses.size) return;
    this.toldAt = now;
    this.f.tell(this.is());
  }

  private bless(s: Tenant, held: number, all: readonly Tenant[], now: number): void {
    const size = Math.min(100, Math.round((held / FULL) * 100)), a = AHEAD[s.dir as Dir] ?? AHEAD[Dir.Down], r = reachOf(size);
    this.noses.delete(s.id);
    this.spent.set(s.id, now + SPENT_MS);
    const hit = all.filter((o) => {
      if (o.id === s.id) return false;
      const dx = o.x - s.x, dy = o.y - s.y, on = dx * a.x + dy * a.y, off = Math.abs(dx * a.y) + Math.abs(dy * a.x);
      // The largest one does not go in any particular direction
      return size >= 100 ? Math.hypot(dx, dy) < r : on > -0.2 && on < r && off < 0.8 + on * 0.5;
    });
    for (const o of hit) this.itch(o.id, now);
    this.f.tell(this.ev(Choo.Bless, s.id, { to: size, tx: s.dir, list: hit.map((o) => o.id) }));
  }

  private is(): ToyEvent {
    return this.ev(Choo.Is, 0, { list: [...this.noses].flatMap(([id, n]) => [id, Math.round(Math.min(1, n.near) * 100), Math.min(100, Math.round((n.held / FULL) * 100))]) });
  }

  greet(): ToyEvent[] {
    return this.busy ? [this.is()] : [];
  }

  left(id: number): void {
    this.noses.delete(id);
    this.spent.delete(id);
    this.pressed.delete(id);
  }
}
