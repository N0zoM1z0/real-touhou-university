/**
 * A bench on the run, and a jizo a few steps behind somebody (`strays.ts`). Where the bench goes is in
 * `shared/strays.ts` and on the server clock. Where a jizo is depends on who is looking: friends see it hopping after
 * you, and you never see it move at all.
 */
import { BENCHES, benchAt, benchId, benchOf, gallopOf, JIZO, REAR_SEC, type BenchPose, type Gallop } from "../shared/strays";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { PartyLender } from "./toys_party";

const RUN = ["Was that a BENCH?", "They grow up so fast.", "Hold on to the armrest!", "It never liked that spot.", "Whoa, boy!", "That one is overdue at the library."];
const SEEN = ["It moved. It MOVED.", "Do not look round.", "You have a… never mind.", "It is right behind you.", "What a well-behaved jizo.", "I count one jizo too many."];

/** Behind whoever it has adopted, in tiles. */
const BEHIND = 1.5;
/** Further than this, with your back turned, and it is suddenly closer. */
const SLACK = 2.7;

/** A picture that people can stand in front of and behind. */
export interface Solid {
  ref: SpriteRef;
  x: number;
  y: number;
  /** Centre, in pixels above the ground. */
  z: number;
  w: number;
  h: number;
  rot: number;
  /** Lying on the ground, or on the water, and seen from above. */
  flat?: boolean;
  /** Part of something else that has a shadow already. */
  bare?: boolean;
  alpha?: number;
}

interface Follower {
  i: number;
  x: number;
  y: number;
  /** Where they have been, newest last. */
  trail: Array<{ x: number; y: number }>;
  hop: number;
  tokAt: number;
  moved: boolean;
}

export class Strays {
  /** Bench number to when it left, on the server clock. */
  private readonly runs = new Map<number, number>();
  private readonly laps = new Map<number, Gallop>();
  private readonly poses = new Map<number, BenchPose>();
  private readonly jizo = new Map<number, Follower>();
  private readonly aboard = new Map<number, number>();
  private hoofAt = 0;
  private lineAt = 0;
  private told = false;
  private dust: SpriteRef | null = null;
  /** Everything of ours this frame that has a place among the people. */
  readonly solids: Solid[] = [];

  /** Of jizo `i`, if it is out and about. */
  whereabouts(i: number): { x: number; y: number; z: number } | null {
    for (const f of this.jizo.values()) if (f.i === i) return { x: f.x, y: f.y, z: Math.sin(f.hop) * 11 };
    return null;
  }

  constructor(private readonly l: PartyLender & { away(benches: number[], jizo: number[]): void; climb(id: number): void; seatedAt(x: number, y: number): boolean }) {}

  private lap(i: number): Gallop {
    let g = this.laps.get(i);
    if (!g) this.laps.set(i, (g = gallopOf(i, (x, y) => this.l.host.grid.isWalkable(x, y))));
    return g;
  }

  private tellAway(): void {
    this.l.away([...this.runs.keys()], [...this.jizo.values()].map((f) => f.i));
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    if (ev.k === "bench") {
      const i = ev.a ?? 0;
      if (!BENCHES[i] || ev.at === undefined || benchAt(this.lap(i), host.clockSec(now) - ev.at) === null) return;
      this.runs.set(i, ev.at);
      this.tellAway();
      const b = BENCHES[i]!;
      if (Math.hypot(b.x - host.me.x, b.y - host.me.y) < 14) playSfx("mecha");
      if (this.l.seatedAt(b.x, b.y)) {
        host.toast("The bench has had enough. HOLD ON. (R to jump off)", 4200);
        this.l.climb(benchId(i));
        host.note("bench");
      }
      return;
    }
    const mine = ev.id === host.myId();
    if (!ev.a) {
      if (!this.jizo.delete(ev.id)) return;
      this.tellAway();
      if (mine) host.toast("The jizo is back in its place. It has moss on it. It cannot possibly have moved.", 4200);
      return;
    }
    const at = JIZO[ev.a - 1];
    if (!at) return;
    this.jizo.set(ev.id, { i: ev.a - 1, x: at.x, y: at.y, trail: [], hop: 0, tokAt: 0, moved: false });
    this.tellAway();
    if (mine) {
      this.told = false;
      host.toast("You leave a dumpling. The jizo does nothing, because it is a statue. You walk on.", 4200);
    }
  }

  get following(): boolean {
    return this.jizo.has(this.l.host.myId());
  }

  // ── For `riding.ts` ──

  /** Which benches are out, as heads of a very short train. */
  heads(): Iterable<number> {
    return [...this.poses.keys()].map(benchId);
  }

  head(id: number): { x: number; y: number; dir: Dir } | null {
    const p = this.poses.get(benchOf(id));
    return p ? { x: p.x, y: p.y, dir: Dir.Down } : null;
  }

  clearSeats(): void {
    this.aboard.clear();
  }

  /** The next free half of it. */
  seat(id: number, who: number): { x: number; y: number; up: number } {
    const p = this.poses.get(benchOf(id))!;
    let n = 0;
    for (const b of this.aboard.values()) if (b === id) n++;
    this.aboard.set(who, id);
    return { x: p.x + (n % 2 ? 0.26 : -0.26), y: p.y + 0.06 - (n > 1 ? 0.03 : 0), up: this.bounce(p) + (n > 1 ? 14 : 0) };
  }

  private bounce(p: BenchPose): number {
    const t = this.l.host.clockSec(performance.now());
    return p.speed > 0 ? Math.abs(Math.sin(t * 11)) * Math.min(1, p.speed / 4) * 9 : 0;
  }

  frame(now: number, outdoors: boolean): void {
    const { host } = this.l;
    const clock = host.clockSec(now);
    this.poses.clear();
    for (const [i, at] of this.runs) {
      const p = benchAt(this.lap(i), clock - at);
      if (p) {
        this.poses.set(i, p);
        const d = Math.hypot(p.x - host.me.x, p.y - host.me.y);
        if (outdoors && p.speed > 1 && d < 15 && now > this.hoofAt) {
          this.hoofAt = now + 210;
          playSfx("step");
        }
        if (outdoors && p.speed > 3 && now > this.lineAt) {
          this.lineAt = now + 1400;
          this.l.react(p.x, p.y, 5, 2, RUN, now);
        }
      } else if (clock > at) {
        this.runs.delete(i);
        this.tellAway();
      }
    }
    for (const [id, f] of this.jizo) this.stalk(id, f, now);
    this.solids.length = 0;
    if (!outdoors) return;
    const bench = this.poses.size > 0 ? this.l.sprite("touhou/props/wooden_bench.png") : null;
    if (bench) for (const [i, p] of this.poses) {
      const since = clock - this.runs.get(i)!;
      // It gets up on its hind legs first, as they do
      const rear = since < REAR_SEC ? Math.sin((since / REAR_SEC) * Math.PI) : 0;
      const run = p.speed > 0 ? Math.sin(since * 11) * 0.1 * Math.min(1, p.speed / 4) : 0;
      this.solids.push({ ref: bench, x: p.x, y: p.y + 0.12, z: bench.h / 2 + this.bounce(p) + rear * 10, w: bench.w, h: bench.h, rot: rear * 0.35 * (i % 2 ? 1 : -1) + run });
    }
    const stone = this.jizo.size > 0 ? this.l.sprite("touhou/props/stone_jizo_statue.png") : null;
    if (stone) for (const f of this.jizo.values()) this.solids.push({ ref: stone, x: f.x, y: f.y, z: stone.h / 2 + Math.sin(f.hop) * 11, w: stone.w, h: stone.h, rot: Math.sin(f.hop * 2) * 0.12 });
  }

  private stalk(id: number, f: Follower, now: number): void {
    const { host } = this.l;
    const mine = id === host.myId();
    const who = mine ? host.me : host.entities().get(id);
    // Through a door: it waits outside, as is only polite
    if (!who || (mine && host.transport.isActive())) return;
    const last = f.trail.at(-1);
    if (!last || Math.hypot(last.x - who.x, last.y - who.y) > 0.2) {
      // A gap, a cable car, a catapult. It does not ask
      if (last && Math.hypot(last.x - who.x, last.y - who.y) > 6) f.trail.length = 0;
      f.trail.push({ x: who.x, y: who.y });
      if (f.trail.length > 60) f.trail.shift();
    }
    let left = BEHIND;
    let to = f.trail[0]!;
    for (let n = f.trail.length - 1; n > 0; n--) {
      const a = f.trail[n]!;
      const b = f.trail[n - 1]!;
      left -= Math.hypot(a.x - b.x, a.y - b.y);
      if (left <= 0) {
        to = b;
        break;
      }
    }
    const far = Math.hypot(who.x - f.x, who.y - f.y);
    if (mine) {
      const fx = who.dir === Dir.Left ? -1 : who.dir === Dir.Right ? 1 : 0;
      const fy = who.dir === Dir.Down ? -1 : who.dir === Dir.Up ? 1 : 0;
      const seen = (f.x - who.x) * fx + (f.y - who.y) * fy > 0;
      if (far < SLACK || (seen && far < 14) || now < f.tokAt) return;
      f.tokAt = now + 900;
      f.x = to.x;
      f.y = to.y;
      playSfx("taiko");
      if (!f.moved) {
        f.moved = true;
        return;
      }
      if (!this.told) {
        this.told = true;
        host.toast("Tok.", 1800);
      } else if (now > this.lineAt) {
        this.lineAt = now + 7000;
        this.l.react(f.x, f.y, 4.5, 1, SEEN, now);
      }
      return;
    }
    const step = Math.min(1, 0.12);
    const gap = Math.hypot(to.x - f.x, to.y - f.y);
    if (gap > 9) {
      f.x = to.x;
      f.y = to.y;
    } else if (gap > 0.12) {
      f.x += (to.x - f.x) * step;
      f.y += (to.y - f.y) * step;
      f.hop += 0.24;
      if (f.hop > Math.PI && now > f.tokAt && Math.hypot(f.x - host.me.x, f.y - host.me.y) < 9) {
        f.tokAt = now + 420;
        playSfx("taiko");
      }
      f.hop %= Math.PI;
    } else f.hop = 0;
  }

  collect(now: number): void {
    const { l } = this;
    this.dust ??= l.art(8, 6, (box) => {
      box(1, 1, 6, 4, "#cdb896");
      box(2, 0, 4, 6, "#ddcbad");
    });
    for (const [i, p] of this.poses) {
      if (p.speed <= 2) continue;
      const since = l.host.clockSec(now) - this.runs.get(i)!;
      for (let n = 0; n < 5; n++) {
        const u = (since * 2.4 + n * 0.2) % 1;
        l.board(this.dust, p.x - p.dx * (0.7 + u * 1.6) + Math.sin(n * 2.4) * 0.35, p.y - p.dy * (0.7 + u * 1.6) + 0.12, 3 + u * 10, 9 + u * 9, 7 + u * 7, 0, 0.8 * (1 - u));
      }
    }
  }
}
