/**
 * Exactly as strong as they always are (`claw.ts`). Nitori has turned her workshop into the inside of a crane game. East
 * until one presses, north until one presses, and then down. Whatever is under it is taken: something soft, or whoever is
 * standing there. Mostly it lets go on the way. If nobody is at the buttons, that is, if one sees nobody at the buttons,
 * it is Koishi's turn.
 */
import { hash } from "./field";
import type { Tenant } from "./household";
import type { Rite, RoomField } from "./oldhall";
import type { ToyAsk, ToyEvent } from "./toys";

export const WORKSHOP = "kappa_workshop";
/** The bottom of the box: as far as the claw goes, in tiles. */
export const BOX = { x0: 6.6, x1: 12.4, y0: 4.7, y1: 7.3 } as const;
export const BUTTONS = { x: 10, y: 3.2 } as const;
export const BUTTONS_REACH = 1.5;
/** Where whatever has been won comes out. */
export const CHUTE = { x: 13.6, y: 3.6 } as const;
/** Tiles a second. */
export const EAST = 2.1, NORTH = 1.35;
export const DOWN_MS = 700, UP_MS = 700, RIDE_MS = 2000;
/** How high it hangs, in pixels. */
export const HIGH = 92;
export const PRIZES = 7;
const GRAB = 0.72;
const ODDS = 0.3;
const SURE = 4;
const LEAVE_MS = 4500;
export const TAPS = 8;
export const CAPSULE_MS = 26_000;
const MOST_ON_A_HEAD = 6;

export const enum Claw {
  /** Asked for: the button. Told: it is off (`to`: 1 east, 2 north, 3 down), from `tx`, `ty` in hundredths, by `id` (0: nobody). */
  Go = 1,
  /** It has hold of something: `list`: 1 for a person, who or which, and how far it gets with it, in hundredths (100: all the way). */
  Grab = 2,
  /** There was nothing there. */
  Empty = 3,
  /** Out it comes: `id` has won it. `list` as in `Grab`. */
  Won = 4,
  /** What is in the box: `list`, three each: which look, x and y in hundredths. */
  Is = 5,
  /** Asked for: a knock on the capsule `to` is in. Told: and that makes `tx`. */
  Knock = 6,
  /** `id` is out of it. */
  Out = 7,
}

/** Where it is, `t` ms after it has closed on something at `x`, `y`: up, and over to the chute. */
export function carried(x: number, y: number, t: number): { x: number; y: number; z: number } {
  const up = Math.min(1, t / UP_MS), k = Math.min(1, Math.max(0, (t - UP_MS) / RIDE_MS));
  return { x: x + (CHUTE.x - x) * k, y: y + (CHUTE.y - y) * k, z: HIGH * 0.5 * up * (2 - up) };
}

interface Soft {
  look: number;
  x: number;
  y: number;
}

export class Crane implements Rite {
  readonly box: Soft[] = [];
  readonly capsules = new Map<number, { taps: number; since: number }>();
  phase = 0;
  private by = 0;
  private at = 0;
  x: number = BOX.x0;
  y: number = BOX.y0;
  private tries = 0;
  private got: { list: number[]; until: number } | null = null;
  private seed = 1;
  private readonly waits = new Map<number, number>();
  private aim = 0;

  constructor(private readonly f: RoomField, private readonly looks: () => number) {}

  private fill(): void {
    while (this.box.length < PRIZES) this.stock();
  }

  get busy(): boolean {
    return this.phase > 0;
  }

  private stock(): void {
    const n = this.seed++;
    this.box.push({ look: Math.floor(hash(n, 1) * this.looks()), x: BOX.x0 + 0.5 + hash(n, 2) * (BOX.x1 - BOX.x0 - 1), y: BOX.y0 + 0.3 + hash(n, 3) * (BOX.y1 - BOX.y0 - 0.6) });
  }

  private ev(a: Claw, id: number, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "claw", id, skin: 0, x: BUTTONS.x, y: BUTTONS.y, a, ...more };
  }

  /** Where it has got to by now. */
  private where(now: number): { x: number; y: number } {
    const t = (now - this.at) / 1000;
    return { x: this.phase === 1 ? Math.min(BOX.x1, this.x + EAST * t) : this.x, y: this.phase === 2 ? Math.min(BOX.y1, this.y + NORTH * t) : this.y };
  }

  ask(s: Tenant, msg: ToyAsk, now: number): void {
    if (msg.a === Claw.Knock) return this.knock(s, (msg.to ?? 0) | 0);
    if (msg.a !== Claw.Go || this.capsules.has(s.id) || Math.hypot(s.x - BUTTONS.x, s.y - BUTTONS.y) > BUTTONS_REACH) return;
    if (this.phase === 0) this.start(s.id, now);
    else if (this.phase < 3 && this.by === s.id && now - this.at > 150) this.next(now);
  }

  private start(by: number, now: number): void {
    this.fill();
    this.by = by;
    this.x = BOX.x0;
    this.y = BOX.y0;
    this.go(1, now);
  }

  private go(phase: number, now: number): void {
    this.phase = phase;
    this.at = now;
    this.f.tell(this.ev(Claw.Go, this.by, { to: phase, tx: Math.round(this.x * 100), ty: Math.round(this.y * 100) }));
  }

  private next(now: number): void {
    const p = this.where(now);
    this.x = p.x;
    this.y = p.y;
    this.go(this.phase + 1, now);
  }

  private knock(s: Tenant, to: number): void {
    const id = to || s.id, c = this.capsules.get(id), other = [...this.f.souls()].find((o) => o.id === id);
    if (!c || !other || (id !== s.id && Math.hypot(other.x - s.x, other.y - s.y) > 2)) return;
    c.taps += id === s.id ? 1 : 3;
    this.f.tell(this.ev(Claw.Knock, s.id, { to: id, tx: Math.min(TAPS, c.taps) }));
    if (c.taps >= TAPS) this.open(id);
  }

  private open(id: number): void {
    if (this.capsules.delete(id)) this.f.tell(this.ev(Claw.Out, id));
  }

  private inBox(s: Tenant): boolean {
    return !this.capsules.has(s.id) && s.x > BOX.x0 - 0.4 && s.x < BOX.x1 + 0.4 && s.y > BOX.y0 - 0.3 && s.y < BOX.y1 + 0.4;
  }

  tick(_dt: number, now: number): void {
    for (const [id, c] of this.capsules) if (now - c.since > CAPSULE_MS) this.open(id);
    if (this.phase === 0) return this.koishi(now);
    if (this.phase < 3) {
      const p = this.where(now);
      if (this.by === 0) {
        // She goes by where they are, not by where they are going to be
        const s = [...this.f.souls()].find((o) => o.id === this.aim);
        if (s && now - this.at > 150 && (this.phase === 1 ? p.x >= s.x : p.y >= s.y)) return this.next(now);
      }
      if (this.phase === 1 ? p.x >= BOX.x1 : p.y >= BOX.y1) this.next(now);
      return;
    }
    if (this.got) {
      if (now < this.got.until) return;
      const [person, which, far] = this.got.list as [number, number, number];
      if (far >= 100 && person && [...this.f.souls()].some((s) => s.id === which)) this.capsules.set(which, { taps: 0, since: now });
      if (far >= 100) this.f.tell(this.ev(Claw.Won, this.by, { list: this.got.list }));
      this.got = null;
      this.phase = 0;
      this.fill();
      return this.f.tell(this.is());
    }
    if (now - this.at >= DOWN_MS) this.close(now);
  }

  private close(now: number): void {
    const d = (p: { x: number; y: number }) => Math.hypot(p.x - this.x, p.y - this.y);
    const who = [...this.f.souls()].filter((s) => this.inBox(s) && d(s) < GRAB).sort((p, q) => d(p) - d(q))[0];
    const i = this.box.map((b, i) => ({ i, d: d(b) })).filter((b) => b.d < GRAB).sort((p, q) => p.d - q.d)[0]?.i;
    if (!who && i === undefined) {
      this.phase = 0;
      return this.f.tell(this.ev(Claw.Empty, this.by));
    }
    this.tries++;
    const holds = this.tries % SURE === 0 || hash(this.seed++, 7) < ODDS, far = holds ? 100 : 12 + Math.floor(hash(this.seed, 8) * 76);
    const list = [who ? 1 : 0, who ? who.id : this.box[i!]!.look, far];
    if (!who) {
      const b = this.box[i!]!;
      if (holds) this.box.splice(i!, 1);
      else {
        // It rolls back down among the others
        b.x = Math.min(BOX.x1 - 0.3, b.x + (CHUTE.x - b.x) * (far / 100));
        b.y = Math.max(BOX.y0 + 0.2, b.y + (CHUTE.y - b.y) * (far / 100));
      }
    }
    this.got = { list, until: now + UP_MS + (RIDE_MS * far) / 100 + 350 };
    this.f.tell(this.ev(Claw.Grab, this.by, { list, tx: Math.round(this.x * 100), ty: Math.round(this.y * 100) }));
  }

  /** Somebody stands about in there, and nobody is at the buttons. */
  private koishi(now: number): void {
    const there = new Set<number>();
    for (const s of this.f.souls()) if (this.inBox(s)) there.add(s.id);
    for (const id of this.waits.keys()) if (!there.has(id)) this.waits.delete(id);
    for (const id of there) if (!this.waits.has(id)) this.waits.set(id, now);
    const id = [...this.waits].find(([, since]) => now - since > LEAVE_MS)?.[0];
    if (id === undefined) return;
    this.waits.clear();
    this.aim = id;
    this.start(0, now);
  }

  private is(): ToyEvent {
    this.fill();
    return this.ev(Claw.Is, 0, { list: this.box.flatMap((b) => [b.look, Math.round(b.x * 100), Math.round(b.y * 100)]) });
  }

  greet(): ToyEvent[] {
    return [this.is(), ...[...this.capsules].map(([id, c]) => this.ev(Claw.Knock, id, { to: id, tx: c.taps }))];
  }

  left(id: number): void {
    this.capsules.delete(id);
    this.waits.delete(id);
  }
}

/** How many one can carry on one's head. */
export const onHead = (had: readonly number[], look: number): number[] => [...had, look].slice(-MOST_ON_A_HEAD);
