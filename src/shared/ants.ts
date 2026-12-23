/**
 * Carried off by ants (`ants.ts`). Lie down on the moss, and after a moment one begins to move. Wriggle Nightbug
 * directs the traffic. At the other end there is a hole the size of a coin, and nobody has measured anything.
 */
import { ANTS_ID, Carrier, Crowd, type Rider } from "./carrier";
import type { Body, CampusField } from "./field";
import { Flight, type ToyAsk, type ToyEvent } from "./toys";

export const MOSS = { x: 30, y: -25 } as const;
export const MOSS_REACH = 1.75;
export const ANT_ROOM = 5;
/** Out of the clearing, up the path, over the road and along to the nest. */
export const ANT_PATH: ReadonlyArray<{ x: number; y: number }> = [
  MOSS, { x: 27.4, y: -23.6 }, { x: 25.4, y: -21 }, { x: 25, y: -18 }, { x: 25, y: -12.6 }, { x: 27, y: -12.2 }, { x: 37, y: -12.2 },
];
export const NEST = ANT_PATH[ANT_PATH.length - 1]!;
/** Where somebody who does fit comes out again. */
export const BACK_DOOR = { x: 28, y: -17 } as const;
const PACE = 2.5;
/** How far apart they lie, in tiles. */
export const ANT_GAP = 1.25;
export const TRY_SEC = 2.6;
/** Backwards, and then as fast as ants can. */
export const RUN_UP_SEC = 1.3;
export const RUN_SEC = 0.55;
const RUN_UP = 4;

const LEGS = ANT_PATH.slice(1).map((p, i) => Math.hypot(p.x - ANT_PATH[i]!.x, p.y - ANT_PATH[i]!.y));
export const ANT_LEN = LEGS.reduce((a, b) => a + b, 0);
/** From here on it is the road. */
const ROAD_S = LEGS[0]! + LEGS[1]! + LEGS[2]! + 2;

/** Where the procession is after `s` tiles, and which way it is going. */
export function antAt(s: number): { x: number; y: number; dx: number; dy: number } {
  let left = Math.max(0, Math.min(ANT_LEN, s));
  for (let i = 0; i < LEGS.length; i++) {
    const n = LEGS[i]!;
    if (left > n && i < LEGS.length - 1) {
      left -= n;
      continue;
    }
    const a = ANT_PATH[i]!, b = ANT_PATH[i + 1]!;
    return { x: a.x + ((b.x - a.x) * left) / n, y: a.y + ((b.y - a.y) * left) / n, dx: (b.x - a.x) / n, dy: (b.y - a.y) / n };
  }
  return { ...NEST, dx: 1, dy: 0 };
}

export const enum Ants {
  /** Everybody has got up. */
  Up = 0,
  /** Nobody fitted: `tx` of them, sent back. */
  Returned = 1,
}
/** What the ants are trying. */
export const enum Post {
  March = 0,
  HeadFirst = 1,
  FeetFirst = 2,
  RunUp = 3,
}
/** Wriggle's lines, by number. */
export const enum Order {
  Go = 0,
  Road = 1,
  Head = 2,
  Feet = 3,
  Run = 4,
  Sorry = 5,
}

/** The number in every pose: what they are trying, and how far along they are in tenths of a tile. */
export const readGauge = (g: number): { post: Post; s: number } => ({ post: Math.floor(g / 1000) as Post, s: (g % 1000) / 10 });

export class AntTrain extends Carrier {
  static readonly ID = ANTS_ID;
  private s = 0;
  private post = Post.March;
  private since = 0;
  /** Wriggle, if they are about. */
  private guide = 0;
  private sentAt = 0;
  private roadTold = false;
  private readonly small = new Set<number>();

  constructor(f: CampusField) {
    super({ ...f, free: () => f.free().filter((r) => r.charId !== "wriggle") }, "ants", MOSS, ANT_ROOM, 1, 3200, 60_000);
  }

  protected reach(): number {
    return MOSS_REACH;
  }

  protected gauge(): number {
    return this.post * 1000 + Math.round(this.s * 10);
  }

  protected override begin(): void {
    this.s = 0;
    this.post = Post.March;
    this.roadTold = false;
    this.x = MOSS.x;
    this.y = MOSS.y;
    const w = this.f.find("wriggle");
    this.guide = w && Math.hypot(w.x - this.x, w.y - this.y) < 30 ? w.id : 0;
    if (this.guide) this.f.send(this.guide, MOSS.x - 2, MOSS.y + 1, 6);
  }

  override ask(w: Body, msg: ToyAsk, now: number): void {
    // Nobody has to ask twice to get up
    if (msg.a === Crowd.Act) return this.left(w.id);
    if (msg.a === Crowd.In) {
      if (msg.to === 1) this.small.add(w.id);
      else this.small.delete(w.id);
    }
    super.ask(w, msg, now);
  }

  private order(line: Order): void {
    if (this.guide) this.f.tell(this.ev(Crowd.Say, this.guide, 0, { to: line }));
  }

  protected override off(): void {
    this.order(Order.Go);
  }

  private lead(now: number): void {
    if (!this.guide || now - this.sentAt < 350) return;
    this.sentAt = now;
    const p = this.post ? { x: NEST.x + 1, y: NEST.y - 1 } : antAt(this.s + 2.6);
    this.f.send(this.guide, Math.round(p.x), Math.round(p.y), 5);
  }

  protected drive(dt: number, now: number): void {
    this.lead(now);
    const was = { x: this.x, y: this.y };
    if (this.post === Post.March) {
      const at = antAt(this.s), w = this.wish();
      // One can wriggle. It makes very little difference to several thousand ants
      this.s = Math.min(ANT_LEN, this.s + PACE * (1 + 0.45 * (w.x * at.dx + w.y * at.dy)) * dt);
      if (!this.roadTold && this.s > ROAD_S) {
        this.roadTold = true;
        this.order(Order.Road);
      }
      if (this.s >= ANT_LEN) this.attempt(Post.HeadFirst, now);
    } else {
      const sec = (now - this.since) / 1000;
      if (this.post === Post.RunUp) {
        const u = sec < RUN_UP_SEC ? sec / RUN_UP_SEC : 1 - (sec - RUN_UP_SEC) / RUN_SEC;
        this.s = ANT_LEN - RUN_UP * Math.max(0, u);
        if (sec >= RUN_UP_SEC + RUN_SEC) return this.returned();
      } else if (sec >= TRY_SEC) this.attempt(this.post + 1, now);
    }
    const p = antAt(this.s);
    this.x = p.x;
    this.y = p.y;
    this.vx = (this.x - was.x) / Math.max(0.01, dt);
    this.vy = (this.y - was.y) / Math.max(0.01, dt);
  }

  private attempt(post: Post, now: number): void {
    this.post = post;
    this.since = now;
    this.order(post === Post.HeadFirst ? Order.Head : post === Post.FeetFirst ? Order.Feet : Order.Run);
  }

  private returned(): void {
    this.x = NEST.x;
    this.y = NEST.y;
    const all = [...this.riders];
    all.forEach((r: Rider, i) => {
      if (this.small.has(r.id)) return this.out(r, BACK_DOOR, Flight.Dash);
      const a = Math.PI * (0.35 + (0.45 * (i + 1)) / (all.length + 1));
      let to: { x: number; y: number } = NEST;
      for (let d = 5.5; d > 1; d -= 1.5) {
        to = { x: NEST.x + Math.cos(a) * d * (i % 2 ? 1 : -1), y: NEST.y + Math.sin(a) * d * 0.6 };
        if (this.spot(to.x, to.y)) break;
      }
      this.out(r, to, Flight.Toss);
    });
    this.order(Order.Sorry);
    this.stop(Ants.Returned, { tx: all.length });
  }

  protected timeUp(): void {
    this.stop(Ants.Up);
  }

  protected override stop(how: number, more: Partial<ToyEvent> = {}): void {
    super.stop(how, more);
    if (this.guide) this.f.dismiss(this.guide);
    this.guide = 0;
    this.small.clear();
  }
}
