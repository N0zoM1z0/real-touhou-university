/**
 * Two people are one traveller (`duo.ts`). On the ground the human runs and steers. While the human holds the key the
 * youkai is solid, and flies: slowly, over water and through roofs, and wherever the youkai likes. So one of them has
 * the direction, the other has a thumb, and both get wet.
 */
import { Carrier, Crowd, DUO_ID, type Rider } from "./carrier";
import { type Body, type CampusField, hash } from "./field";
import { humanAt } from "./imperishable";
import { compass } from "./project";
import { Flight, type ToyAsk } from "./toys";

/** Two paper charms on a post, at the southern end of the bridge. */
export const POST = { x: 6, y: -5 } as const;
export const POST_REACH = 2.2;
export const DUO_SEC = 75;
export const RUN = 6.2;
export const FLY = 3.7;
/** One can run on nothing for this long, like anybody who has not looked down. */
const NOTICE_SEC = 0.24;
/** The campus from above. Beyond it there are only trees. */
const EDGE = { x0: -37, y0: -25, x1: 44, y1: 24 } as const;
/** When a youkai is on her own: how long the human who comes along can hold a key, and how long the thumb rests. */
const THUMB_SEC = 4.6;
const THUMB_MOST = 9;
const REST_SEC = 1.3;

export const enum Duo {
  Done = 0,
  /** The key was let go over water, */
  Wet = 1,
  /** or over a roof. */
  Roof = 2,
}
/** In the number that goes with every pose. */
export const FOCUS = 1;
export const OVER = 2;

/** Where the partner would like to go, if it is up to them. None of it was asked for. */
export const WHIMS: ReadonlyArray<{ x: number; y: number; name: string }> = [
  { x: -7, y: -12, name: "somewhere with lampreys" },
  { x: -34, y: -18, name: "a bath" },
  { x: -15, y: 3, name: "the middle of the lake" },
  { x: 36, y: -7, name: "the roof of the clinic" },
  { x: -10, y: 21, name: "a clock with a good view" },
  { x: 8, y: -20, name: "a bookshop, from above" },
  { x: 40, y: 9, name: "the crocodiles" },
];

/** Which of them runs: the first human, or the first one there if there is none. -1 if a youkai is on her own. */
export function runnerOf(chars: readonly string[]): number {
  const i = chars.findIndex(humanAt);
  return i < 0 && chars.length > 1 ? 0 : i;
}

export class PairFlight extends Carrier {
  static readonly ID = DUO_ID;
  private key = false;
  private focus = false;
  private fall = 0;
  /** Since when the thumb has been holding, or resting. */
  private thumb = 0;
  whim = 0;

  constructor(f: CampusField) {
    super(f, "duo", POST, 2, 0, 3500, DUO_SEC * 1000);
  }

  protected reach(): number {
    return POST_REACH;
  }

  /** Who runs: the human, or whoever got there first if there is no telling. Null if that is somebody who came along. */
  private get human(): Rider | null {
    return this.riders[runnerOf(this.riders.map((r) => this.f.charOf(r.id)))] ?? null;
  }

  protected gauge(): number {
    return (this.focus ? FOCUS : 0) | (this.f.open(this.x, this.y) ? 0 : OVER) | (this.whim << 2);
  }

  protected override begin(): void {
    this.x = POST.x;
    this.y = POST.y;
    this.key = this.focus = false;
    this.fall = this.thumb = 0;
  }

  protected override idle(): void {
    this.x = POST.x;
    this.y = POST.y;
  }

  override ask(w: Body, msg: ToyAsk, now: number): void {
    if (msg.a !== Crowd.Act) return super.ask(w, msg, now);
    if (this.human?.id === w.id) this.key = msg.to === 1;
  }

  /** The human who came along holds on for a while, and then does not. */
  private thumbs(dt: number, open: boolean): boolean {
    this.thumb += dt;
    if (this.focus && ((this.thumb > THUMB_SEC && open) || this.thumb > THUMB_MOST)) {
      this.thumb = 0;
      return false;
    }
    if (!this.focus && this.thumb < REST_SEC) return false;
    if (!this.focus) this.thumb = 0;
    return true;
  }

  protected drive(dt: number, now: number): void {
    const { human } = this;
    const youkai = this.riders.find((r) => r !== human) ?? null;
    const open = this.f.open(this.x, this.y);
    const was = this.focus;
    this.focus = human ? this.key : this.thumbs(dt, open);
    if (this.focus && !was) this.whim = Math.floor(hash(Math.round(this.x) + 40, Math.floor(now / 1000)) * WHIMS.length);
    const w = compass((this.focus ? youkai : human ?? youkai)?.want ?? 0);
    let { x, y } = w;
    if (this.focus && !youkai) {
      // Mostly where the partner likes. A little where the human leans
      const to = WHIMS[this.whim]!;
      const dx = to.x - this.x, dy = to.y - this.y, d = Math.hypot(dx, dy);
      const lean = compass(human?.want ?? 0);
      const k = Math.min(1, d / 2);
      x = (dx / (d || 1)) * k * 0.8 + lean.x * 0.35;
      y = (dy / (d || 1)) * k * 0.8 + lean.y * 0.35;
    }
    const speed = this.focus ? FLY : RUN;
    const ease = 1 - Math.exp(-dt * 9);
    this.vx += (x * speed - this.vx) * ease;
    this.vy += (y * speed - this.vy) * ease;
    const nx = this.x + this.vx * dt, ny = this.y + this.vy * dt;
    if (this.focus || !open) {
      this.x = Math.max(EDGE.x0, Math.min(EDGE.x1, nx));
      this.y = Math.max(EDGE.y0, Math.min(EDGE.y1, ny));
    } else {
      if (this.f.open(nx, this.y)) this.x = nx;
      else this.vx = 0;
      if (this.f.open(this.x, ny)) this.y = ny;
      else this.vy = 0;
    }
    this.fall = this.focus || open ? 0 : this.fall + dt;
    if (this.fall > NOTICE_SEC) this.drop();
  }

  /** They look down. */
  private drop(): void {
    const how = this.f.wet(this.x, this.y) ? Duo.Wet : Duo.Roof;
    // A browser finds its own way ashore from there
    for (const r of this.riders.splice(0)) this.f.tell(this.ev(Crowd.Out, r.id, r.skin, { tx: this.x, ty: this.y, to: Flight.Toss }));
    this.stop(how);
  }

  protected timeUp(): void {
    if (this.f.open(this.x, this.y)) this.stop(Duo.Done);
    else this.drop();
  }
}
