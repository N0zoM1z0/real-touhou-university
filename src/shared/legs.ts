/**
 * A house with legs (`legs.ts`). A thing that has been used for a hundred years gets a mind of its own, and a shop is a
 * thing. At midnight one of them gets up and goes for a walk, over trees, water and the bus; in the morning it sits
 * somewhere else, and that is where it is. Friends hold on to its rope and pull, or climb up and lean.
 */
import { SEATS, STAGE } from "./band";
import { DRUM } from "./bon";
import { TUB } from "./fish";
import { ANCHOR } from "./flood";
import { FROM, LANE_Y, PADS } from "./vault";
import { STAND } from "./parasol";
import { TALL } from "./seeds";
import { SIGN } from "./stroll";
import { RODS } from "./lure";
import { ROLL } from "./carpet";
import { PERCH } from "./crows";
import { JAR } from "./past";
import { KNIVES } from "./knife";
import { TEA_BELL } from "./teatime";
import { LOOSE_MAT } from "./mats";
import { ENDS, PARSEE } from "./after";
import { ANT_PATH } from "./ants";
import { BELL } from "./bell";
import { CIRCLE } from "./bodies";
import { BOX } from "./borrow";
import { BUS_STOPS, LAP_PERIOD_SEC, sampleBusAt } from "./bus_schedule";
import { campusDay, campusMinute } from "./campus_clock";
import { Carrier, Crowd, HOUSE_ID, type Rider } from "./carrier";
import { COAT_HOOK } from "./coat";
import { CANDLES } from "./courage";
import { POST } from "./duo";
import type { Body, CampusField } from "./field";
import { hash } from "./field";
import { SLIP_TABLE } from "./slips";
import { HEAP } from "./snowball";
import { CAPE } from "./heads";
import { doorstep, HOUSES, onPlot, plot, Whereabouts } from "./houses";
import { INTERIOR_DOORS } from "./interior_doors";
import { FEAST } from "./parade";
import { YARD } from "./project";
import { PATCH } from "./puffball";
import { ROOT } from "./rhizome";
import { KEINE } from "./rollcall";
import { BEAN_STAND } from "./setsubun";
import { GRILLS } from "./smells";
import { RACK } from "./stilts";
import { BENCHES, JIZO } from "./strays";
import { BARROW, SWEEP_POST } from "./sweep";
import { TOAD_HOME } from "./toad";
import { CRANE_TABLE, Flight, type ToyAsk, type ToyEvent } from "./toys";
import { TRAIN_Y } from "./train";
import { inVillage } from "./village";
import { TV_SET } from "./tv";

interface Spot {
  readonly x: number;
  readonly y: number;
}

/** Tiles a second, left to itself. */
export const PACE = 2.3;
/** What one person on the rope is worth. Two and a half of them are a house. */
export const PULL = 0.95;
/** Getting up, before the first step. */
export const RISE_SEC = 1.7;
export const HOLD_ROOM = 6;
/** How far behind it those on the rope are. */
export const ROPE = 3;
const REACH = 4.2;
const WALK_MS = 55_000;
/** After that it wants to sit down, and by then it does, wherever it has got to. */
const HURRY_MS = 26_000;
/** Half past midnight. */
const GETS_UP = 30;
const BY = 5 * 60;
const REST_MS = 4000;

/** Told to the whole campus: house `to` has got up from x, y, or has sat down at `tx`, `ty`. */
export const enum Moved {
  Up = 1,
  Sat = 2,
  /** For whoever has just arrived: that is where it is. */
  Is = 3,
}

export const enum Step {
  /** `id` has climbed on to the roof. */
  Climb = 1,
  /** It has seen a nice place. */
  Sit = 2,
}
/** In `to` of whoever is holding on: this one is on the roof. */
export const ROOF = 16;

/** Where it likes to go by itself. */
export const HAUNTS: ReadonlyArray<Spot & { readonly name: string }> = [
  { x: -4, y: 13, name: "on the lake shore, admiring the pier" },
  { x: -14, y: 23, name: "behind the Scarlet Clock Tower" },
  { x: 14, y: 19, name: "beside the road up to the mountain" },
  { x: 17, y: 16, name: "next to the Kappa Workshop, looking innocent" },
  { x: 42, y: 15, name: "outside the Bunbunmaru, reading over Aya's shoulder" },
  { x: 42, y: -1, name: "at the end of the garden, waiting for the music" },
  { x: 22, y: -2, name: "in the Garden of the Sun, on tiptoe" },
  { x: -36, y: -10, name: "in the trees behind the Hakurei Shrine" },
  { x: 41, y: -23, name: "deep in the bamboo" },
];

const KEEP: ReadonlyArray<Spot> = [
  ...INTERIOR_DOORS.map((d) => d.returnDoor), ...BUS_STOPS, ...BENCHES, ...JIZO, ...ANT_PATH, ...CANDLES, ...GRILLS,
  BELL, CIRCLE, BOX, COAT_HOOK, POST, HEAP, CAPE, FEAST, YARD, PATCH, ROOT, KEINE, BEAN_STAND, RACK, TOAD_HOME, CRANE_TABLE, KNIVES, ROLL, PERCH, TEA_BELL, LOOSE_MAT, SLIP_TABLE, SWEEP_POST, BARROW, ...ENDS, PARSEE, JAR, RODS,
  ANCHOR, TUB, DRUM, { x: FROM, y: LANE_Y }, ...PADS.map((x) => ({ x, y: LANE_Y })), SIGN, { x: 30, y: -3 }, STAND, TALL, STAGE, ...SEATS, TV_SET,
];
let road: Spot[] | null = null;

/** From a point to the nearest wall. */
const gap = (p: Spot, x: number, y: number): number => Math.hypot(Math.max(0, Math.abs(p.x - x) - 2), Math.max(0, y - p.y, p.y - y - 1));

const AROUND = 4;

/** Whoever stands beside it can still walk all the way round it, or never could. */
function walksRound(x: number, y: number, open: (x: number, y: number) => boolean): boolean {
  const at = { x, y }, key = (a: number, b: number) => (b - y + 8) * 32 + (a - x + 8);
  const free = (a: number, b: number) => Math.abs(a - x) <= 2 + AROUND && b >= y - AROUND && b <= y + 1 + AROUND && !onPlot(at, a, b) && open(a, b);
  const seen = new Set<number>([key(x, y - 1)]), todo = [{ x, y: y - 1 }];
  while (todo.length > 0) {
    const p = todo.pop()!;
    for (const [a, b] of [[p.x + 1, p.y], [p.x - 1, p.y], [p.x, p.y + 1], [p.x, p.y - 1]] as const) {
      if (seen.has(key(a, b)) || !free(a, b)) continue;
      seen.add(key(a, b));
      todo.push({ x: a, y: b });
    }
  }
  for (let dy = -1; dy <= 2; dy++) for (let dx = -3; dx <= 3; dx++) if (free(x + dx, y + dy) && !seen.has(key(x + dx, y + dy))) return false;
  return true;
}

/**
 * May a house sit here? The ground is open, there is room before the door, nobody is walled in by it, and it is not in
 * the way of the bus, a door, a post or a game.
 */
export function maySit(x: number, y: number, open: (x: number, y: number) => boolean, posts: ReadonlyArray<Spot>): boolean {
  if (plot(x, y).some((p) => !open(p.x, p.y))) return false;
  for (let dy = -2; dy < 0; dy++) for (let dx = -1; dx <= 1; dx++) if (!open(x + dx, y + dy)) return false;
  if (TRAIN_Y >= y - 2 && TRAIN_Y <= y + 3) return false;
  road ??= Array.from({ length: Math.ceil(LAP_PERIOD_SEC * 3) }, (_, i) => sampleBusAt(i / 3, 0));
  // Nobody would find it again once Keine has eaten the village
  if (inVillage(x, y)) return false;
  return !KEEP.some((p) => gap(p, x, y) < 2) && !posts.some((p) => gap(p, x, y) < 1.5) && !road.some((p) => gap(p, x, y) < 2) && walksRound(x, y, open);
}

export class HouseWalk extends Carrier {
  static readonly ID = HOUSE_ID;
  readonly places = new Whereabouts();
  /** The one that is up, or -1. */
  which = -1;
  private readonly roof = new Set<number>();
  private goal: Spot | null = null;
  private heading = 0;
  private upAt = 0;
  private settling = false;
  private lastDay = -1;
  private restUntil = 0;

  /** `taken`: where there is something only just now. */
  constructor(f: CampusField, private readonly taken: () => ReadonlyArray<Spot> = () => []) {
    super(f, "legs", HOUSES[0]!, HOLD_ROOM, 0, 0, WALK_MS);
  }

  protected reach(): number {
    return REACH;
  }

  protected gauge(): number {
    return this.which;
  }

  /** It is not going anywhere for the sake of whoever is holding on. */
  protected override deserted(): void {}

  protected override place(r: Rider, i: number): number {
    return this.roof.has(r.id) ? i + ROOF : i;
  }

  override ask(w: Body, msg: ToyAsk, now: number): void {
    // One cannot get on to something that is sitting on the ground pretending to be a shop
    if (msg.a === Crowd.In && !this.running) return;
    super.ask(w, msg, now);
  }

  // ── Up ──

  private fits(x: number, y: number): boolean {
    // Nor where another one lives, which will want to come home
    if (HOUSES.some((h, i) => i !== this.which && Math.abs(h.x - x) <= 5 && Math.abs(h.y - y) <= 3)) return false;
    if (this.taken().some((p) => gap(p, x, y) < 1.5)) return false;
    return maySit(x, y, (a, b) => this.f.open(a, b), this.f.posts());
  }

  /** Somewhere to sit, the nearest first. Home is always free: nobody can build there. */
  private seatNear(x: number, y: number, most: number): Spot | null {
    let best: Spot | null = null, near = most;
    const cx = Math.round(x), cy = Math.round(y), r = Math.ceil(most);
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      const d = Math.hypot(cx + dx - x, cy + dy - y);
      if (d < near && this.fits(cx + dx, cy + dy)) {
        near = d;
        best = { x: cx + dx, y: cy + dy };
      }
    }
    const h = HOUSES[this.which];
    return h && Math.hypot(h.x - x, h.y - y) < near ? h : best;
  }

  /** On its feet. False if one is up already, or it has only just sat down. */
  wake(i: number, to: Spot | null, now: number): boolean {
    if (this.running || !HOUSES[i] || now < this.restUntil) return false;
    const from = this.places.at[i]!;
    this.which = i;
    this.places.up[i] = true;
    this.x = from.x;
    this.y = from.y;
    this.f.cover(plot(from.x, from.y), false);
    this.roof.clear();
    this.settling = false;
    this.upAt = now;
    this.goal = to && (this.isHome(i, to) || this.fits(to.x, to.y)) ? to : null;
    if (!this.goal) {
      const n = Math.floor(hash(i + 1, Math.floor(now / 1000)) * HAUNTS.length);
      for (let k = 0; k < HAUNTS.length && !this.goal; k++) {
        const s = HAUNTS[(n + k) % HAUNTS.length]!;
        if (Math.hypot(s.x - from.x, s.y - from.y) > 9 && this.fits(s.x, s.y)) this.goal = s;
      }
    }
    this.goal ??= HOUSES[i]!;
    this.f.tell({ k: "moved", id: 0, skin: 0, x: from.x, y: from.y, a: Moved.Up, to: i });
    this.start(now);
    return true;
  }

  private isHome(i: number, p: Spot): boolean {
    return p.x === HOUSES[i]!.x && p.y === HOUSES[i]!.y;
  }

  /** Down, boy. */
  down(i: number, now: number): void {
    if (this.running && this.which === i) this.settle(now);
  }

  private settle(now: number): void {
    if (this.settling) return;
    this.settling = true;
    this.goal = this.seatNear(this.x, this.y, 12) ?? HOUSES[this.which]!;
    this.dueAt = now + HURRY_MS;
    this.f.tell(this.ev(Crowd.Act, 0, 0, { to: Step.Sit, tx: this.goal.x, ty: this.goal.y }));
  }

  // ── Along ──

  protected override act(r: Rider, now: number): void {
    if (this.roof.has(r.id)) return this.settle(now);
    this.roof.add(r.id);
    this.f.tell(this.ev(Crowd.Act, r.id, r.skin, { to: Step.Climb }));
  }

  protected drive(dt: number, now: number): void {
    if (now - this.upAt < RISE_SEC * 1000) return;
    const lean = this.wish((r) => this.roof.has(r.id));
    const pull = this.wish((r) => !this.roof.has(r.id));
    if (!this.settling && Math.hypot(lean.x, lean.y) > 0.2) {
      this.heading = Math.atan2(lean.y, lean.x);
      this.goal = null;
    } else if (this.goal) this.heading = Math.atan2(this.goal.y - this.y, this.goal.x - this.x);
    const left = this.goal ? Math.hypot(this.goal.x - this.x, this.goal.y - this.y) : Infinity;
    const pace = Math.min(PACE, Math.max(0.5, left * 1.6));
    // Nobody argues with a house that is about to sit
    const strength = this.settling || left < 2 ? 0.25 : 1;
    let vx = Math.cos(this.heading) * pace + pull.sum.x * PULL * strength;
    let vy = Math.sin(this.heading) * pace + pull.sum.y * PULL * strength;
    const fast = Math.hypot(vx, vy);
    if (fast > PACE * 1.7) {
      vx *= (PACE * 1.7) / fast;
      vy *= (PACE * 1.7) / fast;
    }
    const k = 1 - Math.exp(-dt * 4);
    this.vx += (vx - this.vx) * k;
    this.vy += (vy - this.vy) * k;
    this.x = Math.max(-34, Math.min(42, this.x + this.vx * dt));
    this.y = Math.max(-23, Math.min(22, this.y + this.vy * dt));
    if (this.goal && Math.hypot(this.goal.x - this.x, this.goal.y - this.y) < 0.22) this.arrive(this.goal, now);
  }

  protected timeUp(now: number): void {
    if (!this.settling) return this.settle(now);
    this.arrive(this.goal ?? HOUSES[this.which]!, now);
  }

  // ── Down ──

  private arrive(at: Spot, now: number): void {
    const i = this.which;
    if (!this.isHome(i, at) && !this.fits(at.x, at.y)) {
      // Another house has got there first
      this.goal = this.seatNear(this.x, this.y, 12) ?? HOUSES[i]!;
      if (now < this.dueAt) return;
      at = HOUSES[i]!;
    }
    this.put(i, at);
    this.x = at.x;
    this.y = at.y;
    this.restUntil = now + REST_MS;
    this.f.tell({ k: "moved", id: 0, skin: 0, x: at.x, y: at.y, a: Moved.Sat, to: i, tx: at.x, ty: at.y });
    // Residents step aside. Visitors find themselves in the shop: their own browser sees to that
    const front = doorstep(at);
    for (const b of this.f.near(at.x, at.y + 0.5, 4)) {
      if (!onPlot(at, b.x, b.y) || this.riders.some((r) => r.id === b.id)) continue;
      const s = this.spot(front.x + ((b.id % 5) - 2), front.y);
      if (s) this.f.place(b.id, s.x, s.y);
    }
    [...this.riders].forEach((r, n) => this.out(r, { x: front.x + ((n % 5) - 2), y: front.y - Math.floor(n / 5) }, Flight.Toss));
    this.stop(1);
  }

  private put(i: number, at: Spot): void {
    this.places.at[i] = { x: at.x, y: at.y };
    this.places.up[i] = false;
    this.f.cover(plot(at.x, at.y), true);
    this.which = -1;
    this.goal = null;
    this.roof.clear();
  }

  /** Nobody is left hanging over the lake. */
  protected override spot(x: number, y: number): Spot | null {
    const cx = Math.round(x), cy = Math.round(y);
    let best: Spot | null = null, d = Infinity;
    for (let r = 0; r <= 16 && r <= d + 1; r++) for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
      const e = Math.hypot(cx + dx - x, cy + dy - y);
      if (e < d && this.f.open(cx + dx, cy + dy)) {
        d = e;
        best = { x: cx + dx, y: cy + dy };
      }
    }
    return best;
  }

  override left(id: number): void {
    const r = this.riders.find((q) => q.id === id);
    if (r) this.out(r, { x: this.x, y: this.y - 1 }, Flight.Toss);
    this.roof.delete(id);
  }

  /** Out of doors, from inside house `i`, by where its door is now. Null: by the way one came in. */
  wayOut(buildingId: string | undefined, back: Spot): Spot | null {
    const door = this.places.door(buildingId);
    if (!door) return null;
    if (this.places.away(buildingId)) return this.spot(this.x, this.y - 1);
    const near = Math.hypot(back.x - door.x, back.y - door.y) < 7 && this.f.open(back.x, back.y);
    return near ? null : this.spot(door.x, door.y);
  }

  // ── The night ──

  night(clockSec: number, now: number): void {
    const m = campusMinute(clockSec), day = campusDay(clockSec);
    if (m < GETS_UP || m >= BY || this.lastDay === day || this.running) return;
    // One that is out goes home, and otherwise another goes out
    const out = HOUSES.findIndex((_, i) => !this.places.isHome(i));
    const i = out >= 0 ? out : Math.floor(hash(day, 7) * HOUSES.length);
    if (this.wake(i, out >= 0 ? HOUSES[i]! : HAUNTS[Math.floor(hash(day, 11) * HAUNTS.length)]!, now)) this.lastDay = day;
  }

  override emptied(): void {
    super.emptied();
    // With nobody to see it, everything is where it belongs
    HOUSES.forEach((h, i) => {
      if (this.places.isHome(i) && !this.places.up[i]) return;
      if (!this.places.up[i]) this.f.cover(plot(this.places.at[i]!.x, this.places.at[i]!.y), false);
      this.put(i, h);
    });
  }

  greet(): ToyEvent[] {
    const out: ToyEvent[] = [];
    HOUSES.forEach((_, i) => {
      const at = this.places.at[i]!;
      if (this.places.up[i]) out.push({ k: "moved", id: 0, skin: 0, x: at.x, y: at.y, a: Moved.Up, to: i, at: 1 });
      else if (!this.places.isHome(i)) out.push({ k: "moved", id: 0, skin: 0, x: at.x, y: at.y, a: Moved.Is, to: i, tx: at.x, ty: at.y });
    });
    return out;
  }
}
