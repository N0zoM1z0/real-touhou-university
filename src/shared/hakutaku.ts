/**
 * Full moon (`hakutaku.ts`). Horns, a ribbon on one of them, and a great deal of marking to do. Everything that was ever
 * eaten goes back, all at once, and the place it goes back to is wherever people happen to be standing.
 */
import { BUSY_FROM, moonNight } from "./eaten";
import { campusMinute, CAMPUS_DAY_SEC, DAY_MINUTES } from "./campus_clock";
import { type Body, type CampusField, hash, tenth } from "./field";
import { KEINE } from "./rollcall";
import type { ToyAsk, ToyEvent } from "./toys";

const HORNS_UNTIL = 23 * 60;
/** Between one time and the next, and how long she can be seen losing her patience. */
export const EVERY_SEC = 24;
export const WARNING_SEC = 3;
export const PUT_REACH = 13;
export const PUT_MS = 8000;
const MOST = 14;
export const DESK_REACH = 2.8;
const MARK_MS = 2500;
/** The third time in a row it is not the pen. */
const PATIENCE = 3;

/** What turns up underneath, and how high up that leaves one, in pixels. */
export const THINGS: ReadonlyArray<{ sprite: string; up: number }> = [
  { sprite: "touhou/props/wooden_bench.png", up: 15 },
  { sprite: "touhou/props/stone_jizo_statue.png", up: 40 },
  { sprite: "touhou/props/terakoya_desk.png", up: 24 },
  { sprite: "touhou/props/paper_lantern_post.png", up: 54 },
  { sprite: "touhou/props/festival_dango_stall.png", up: 50 },
  { sprite: "touhou/props/donation_box.png", up: 24 },
  { sprite: "touhou/props/torii_gate.png", up: 78 },
  { sprite: "touhou/suzunaan.png", up: 96 },
];
/** There was only ever one of these. */
const HOUSE = THINGS.length - 1;

export const enum Mark {
  /** `to` is one of `THINGS`, and `id` is on top of it. */
  Under = 1,
  /** Asked for and told: off it. */
  Down = 2,
  /** Asked for: here is my homework. Told: `to` is a `Grade`. */
  Hand = 3,
  /** That was the third time. */
  Horns = 4,
}

export const enum Grade {
  Flower = 0,
  Triangle = 1,
  Tick = 2,
}

/** Seconds since she started, or null. */
export function hornsAt(clockSec: number): number | null {
  const m = campusMinute(clockSec);
  return m >= BUSY_FROM && m < HORNS_UNTIL && moonNight(clockSec) === "full" ? ((m - BUSY_FROM) / DAY_MINUTES) * CAMPUS_DAY_SEC : null;
}

/** How long until everything goes back, in seconds, or null. */
export function untilPut(clockSec: number): number | null {
  const s = hornsAt(clockSec);
  return s === null ? null : EVERY_SEC - (s % EVERY_SEC);
}

interface Up {
  thing: number;
  until: number;
  npc: boolean;
}

export class Marking {
  readonly up = new Map<number, Up>();
  private round = -1;
  private readonly handed = new Map<number, { n: number; at: number }>();

  constructor(private readonly f: CampusField) {}

  private tell(id: number, x: number, y: number, a: Mark, to = 0): void {
    this.f.tell({ k: "mark", id, skin: 0, x: tenth(x), y: tenth(y), a, to });
  }

  ask(w: Body, msg: ToyAsk, clockSec: number, now: number): void {
    if (msg.a === Mark.Down) return this.off(w.id);
    const k = hornsAt(clockSec) === null ? null : this.f.find("keine");
    if (msg.a !== Mark.Hand || !k || this.up.has(w.id) || Math.hypot(k.x - w.x, k.y - w.y) > DESK_REACH) return;
    const was = this.handed.get(w.id);
    if (was && now - was.at < MARK_MS) return;
    const n = was && now - was.at < 30_000 ? was.n + 1 : 1;
    this.handed.set(w.id, { n: n >= PATIENCE ? 0 : n, at: now });
    if (n >= PATIENCE) return this.tell(w.id, w.x, w.y, Mark.Horns);
    const r = hash(w.id * 7 + n, Math.floor(clockSec));
    this.tell(w.id, w.x, w.y, Mark.Hand, r < 0.4 ? Grade.Flower : r < 0.7 ? Grade.Triangle : Grade.Tick);
  }

  tick(clockSec: number, now: number): void {
    for (const [id, u] of this.up) if (now > u.until || !this.f.at(id)) this.off(id);
    const s = hornsAt(clockSec);
    const round = s === null ? -1 : Math.floor(s / EVERY_SEC);
    if (round === this.round) return;
    const before = this.round;
    this.round = round;
    // Nothing at the very start: she has only just sat down
    if (round < 1 || before < 0) return;
    const k = this.f.find("keine");
    if (!k) return;
    let house = false;
    const players = new Set(this.f.players().map((p) => p.id));
    for (const b of this.f.near(k.x, k.y, PUT_REACH)) {
      if (b.id === k.id || this.up.has(b.id) || this.f.rides(b.id) || this.up.size >= MOST) continue;
      const npc = !players.has(b.id);
      if (npc && !this.f.lift(b.id)) continue;
      let thing = Math.floor(hash(b.id, round * 13 + 5) * THINGS.length);
      if (thing === HOUSE && house) thing = b.id % HOUSE;
      house ||= thing === HOUSE;
      this.up.set(b.id, { thing, until: now + PUT_MS, npc });
      this.tell(b.id, b.x, b.y, Mark.Under, thing);
    }
  }

  private off(id: number): void {
    const u = this.up.get(id);
    if (!u) return;
    this.up.delete(id);
    if (u.npc) this.f.drop(id);
    const b = this.f.at(id);
    this.tell(id, b?.x ?? KEINE.x, b?.y ?? KEINE.y, Mark.Down);
  }

  greet(): ToyEvent[] {
    return [...this.up].flatMap(([id, u]) => {
      const b = this.f.at(id);
      return b ? [{ k: "mark" as const, id, skin: 0, x: tenth(b.x), y: tenth(b.y), a: Mark.Under, to: u.thing }] : [];
    });
  }

  left(id: number): void {
    this.off(id);
    this.handed.delete(id);
  }
}
