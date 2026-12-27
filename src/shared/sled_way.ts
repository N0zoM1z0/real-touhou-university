/**
 * Where Cirno's sled goes (`sled_way.ts`): who belongs where, and the way there over the lake, which both sides work out
 * from the same few corners. The sled is as long as nine people, and bends.
 */
import { LAP_PERIOD_SEC, sampleBusAt } from "./bus_schedule";
import { hash } from "./field";

interface Spot {
  readonly x: number;
  readonly y: number;
}

/** The hindmost end of it, at the water's edge. It points east. */
export const SLED: Spot = { x: -22.2, y: -4.35 };
/** One seat, in tiles. */
export const PITCH = 0.56;
export const SEATS = 8;
/** Rolled snow, for want of company. */
export const SNOW: Spot = { x: -23.35, y: -4.25 };
export const SIGN: Spot = { x: -22.75, y: -3.55 };

/** Somewhere out of reach, where people come down in a heap. */
export interface Top extends Spot {
  /** So far to either side, in tiles, and so high, in pixels. */
  readonly half: number;
  readonly up: number;
  /** On a roof; on a very small piece of ice; under water. */
  readonly kind: "roof" | "floe" | "under";
}

export interface Home extends Spot {
  /** Whose it is: a character, or a thing somebody has a leaf on their head to look like. */
  readonly who: string;
  /** As in "The sled goes to …". */
  readonly name: string;
  readonly top?: Top;
}

const roof = (x: number, y: number, up: number, half: number): Top => ({ x, y, up, half, kind: "roof" });

/** The first is where it goes when nobody has interfered; the second is where snow comes from. */
export const HOMES: readonly Home[] = [
  { who: "home", x: -18, y: -3.6, name: "back where it started" },
  { who: "snow", x: -23, y: -4, name: "the heap" },
  { who: "reimu", x: -24, y: -14, name: "the roof of the Hakurei Shrine", top: roof(-25, -10, 110, 1.8) },
  { who: "marisa", x: -19, y: 19, name: "the roof of the library, by the chimney", top: roof(-18, 20, 108, 2.4) },
  { who: "yukari", x: 8, y: 11, name: "the roof of the Boundary Hall. Or underneath the sky, depending", top: roof(8, 14, 104, 2.2) },
  { who: "keine", x: 6, y: -15, name: "the Hieda History Hall, in time for class" },
  { who: "patchouli", x: -31, y: 18, name: "the roof of the Seven-Day Laboratory", top: roof(-31, 20, 108, 1.3) },
  { who: "eirin", x: 35, y: -12, name: "the clinic. Everybody is seen in order of landing" },
  { who: "nitori", x: 27, y: 7, name: "the bottom of the stream", top: { x: 27, y: 7, up: -10, half: 1.2, kind: "under" } },
  { who: "aya", x: 41, y: 15, name: "the roof of the Bunbunmaru, where the news is", top: roof(38, 16, 112, 1.3) },
  { who: "sakuya", x: -10, y: 19, name: "the ledge under the great clock", top: roof(-10, 22, 58, 1.5) },
  { who: "remilia", x: -33, y: 7, name: "the roof of the Scarlet Gatehouse", top: roof(-33, 10, 84, 1.3) },
  { who: "flandre", x: -35, y: 6, name: "the mansion's front door, from the outside" },
  { who: "cirno", x: -10, y: -1, name: "a very small piece of ice in the middle of the lake", top: { x: -8, y: 1, up: 8, half: 0.75, kind: "floe" } },
  { who: "alice", x: -34, y: -4, name: "the roof of the dollhouse", top: roof(-34, -2, 92, 1.4) },
  { who: "youmu", x: -17, y: -13, name: "the roof of the cherry gazebo", top: roof(-17, -11, 98, 1.3) },
  { who: "yuyuko", x: -13, y: -13, name: "the foot of the long stairs. She means to be carried up" },
  { who: "reisen", x: 39, y: -12, name: "the rabbits' side of Eientei" },
  { who: "kaguya", x: 35, y: -11, name: "the roof of Eientei, a little nearer to the moon", top: roof(36, -8, 100, 2.2) },
  { who: "mokou", x: 41, y: -23, name: "somewhere in the bamboo" },
  { who: "sanae", x: 28, y: 19, name: "the roof of the Moriya Shrine", top: roof(28, 22, 114, 1.8) },
  { who: "suwako", x: 19, y: 1, name: "the toads" },
  { who: "akyuu", x: 8, y: -14, name: "the roof of the Hieda house. It will be written down", top: roof(8, -11, 84, 2) },
  { who: "kosuzu", x: 8, y: -23, name: "the roof of Suzunaan", top: roof(8, -20, 106, 1.9) },
  { who: "rinnosuke", x: -10, y: -23, name: "Kourindou. Nothing you break is for sale" },
  { who: "mystia", x: -10, y: -13, name: "the Night Sparrow, hungry" },
  { who: "meiling", x: -30, y: 8, name: "the gate, where one can sleep" },
  { who: "ran", x: -10, y: 3, name: "the top of the floating torii", top: roof(-7, 5, 104, 1.5) },
  { who: "chen", x: -2, y: -23, name: "the roof of the festival tower. Getting down is another matter", top: roof(0, -24, 124, 1.2) },
  { who: "yuuka", x: 31, y: -1, name: "the garden, beside the can" },
  { who: "wriggle", x: 30, y: -2, name: "the top of the arbor, among the sunflowers", top: roof(30, 0, 94, 1.2) },
  { who: "lantern", x: 2, y: -3, name: "the lantern road, to stand there" },
  { who: "vending", x: 10, y: -5, name: "the feet of the Dragon God, who has no change" },
  { who: "tanuki", x: 39, y: 20, name: "the head of Hisoutensoku, disguised as a hat", top: roof(39, 22, 130, 0.6) },
  { who: "umbrella", x: 10, y: 20, name: "the roof over the temple bell", top: roof(10, 22, 104, 1.2) },
];
export const HOME = 0;
export const HEAP = 1;

/** The number in `HOMES`. Koishi's is not on any list, so it is somebody else's. A jizo is a jizo. */
export function homeOf(who: string, seed: number): number {
  if (who === "jizo") return HOME;
  const i = HOMES.findIndex((h) => h.who === who);
  return i >= 0 ? i : 2 + Math.floor(hash(seed, 9) * (HOMES.length - 2));
}

// ── The way ──

const X0 = -40, Y0 = -28, W = 88, H = 56;
/** Once round the lake; and round the middle of it, for those who live behind us. */
const ROUND: readonly Spot[] = [{ x: -15.5, y: -0.5 }, { x: -9, y: -1 }, { x: -4, y: 2 }, { x: -4, y: 8 }, { x: -10, y: 11 }, { x: -16, y: 9 }, { x: -22, y: 8 }, { x: -23, y: 1 }];
const MIDDLE: readonly Spot[] = [{ x: -15.5, y: -0.5 }, { x: -11, y: 0 }, { x: -8, y: 4 }, { x: -10, y: 8 }, { x: -15, y: 9 }, { x: -20, y: 7 }, { x: -22, y: 2 }, { x: -22, y: -4 }];
const LEAST = 36;
const MOST = 68;
/** Nobody stays on in a sharper bend than this (radians, within two tiles). */
const SHARP = 1.25;
/** Straight ahead for as long as it is itself, and then round the ferry. */
const LEAD = 5.9;

let road: Uint8Array | null = null;
const at = (x: number, y: number): number => (Math.round(y) - Y0) * W + Math.round(x) - X0;

/** Where the bus goes. One may cross it, and nothing more. */
export function onRoad(x: number, y: number): boolean {
  if (!road) {
    road = new Uint8Array(W * H);
    for (let t = 0; t < LAP_PERIOD_SEC; t += 0.1) {
      const b = sampleBusAt(t, 0);
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) road[at(b.x + dx, b.y + dy)] = 1;
    }
  }
  return road[at(x, y)] === 1;
}

/** From tile to tile, over grass and water. */
function crawl(from: Spot, to: Spot, free: (x: number, y: number) => boolean): Spot[] {
  const cost = new Float32Array(W * H).fill(Infinity), came = new Int32Array(W * H).fill(-1);
  const start = at(from.x, from.y), goal = at(to.x, to.y);
  const queue: number[][] = [[start]];
  cost[start] = 0;
  // Costs are small whole numbers, so a row of buckets will do for a heap
  for (let d = 0; d < queue.length; d++) for (const i of queue[d] ?? []) {
    if (cost[i] !== d) continue;
    if (i === goal) d = queue.length;
    const x = (i % W) + X0, y = Math.floor(i / W) + Y0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const nx = x + dx, ny = y + dy;
      if ((!dx && !dy) || nx <= X0 || ny <= Y0 || nx >= X0 + W - 1 || ny >= Y0 + H - 1 || !free(nx, ny) || (dx && dy && !(free(nx, y) && free(x, ny)))) continue;
      const c = cost[i]! + (dx && dy ? 7 : 5) * (onRoad(nx, ny) ? 4 : 1), n = at(nx, ny);
      if (c >= cost[n]!) continue;
      cost[n] = c;
      came[n] = i;
      (queue[c] ??= []).push(n);
    }
  }
  const out: Spot[] = [];
  for (let i = goal; i >= 0 && cost[goal]! < Infinity; i = came[i]!) out.push({ x: (i % W) + X0, y: Math.floor(i / W) + Y0 });
  return out.reverse();
}

/** Nothing in between, and no longer on the road than it takes to cross. */
function clear(a: Spot, b: Spot, free: (x: number, y: number) => boolean): boolean {
  const n = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) * 3);
  let onto = 0;
  for (let i = 0; i <= n; i++) {
    const x = a.x + ((b.x - a.x) * i) / n, y = a.y + ((b.y - a.y) * i) / n;
    if (!free(Math.round(x), Math.round(y))) return false;
    if (onRoad(x, y) && ++onto > 14) return false;
  }
  return true;
}

function leg(from: Spot, to: Spot, free: (x: number, y: number) => boolean): Spot[] {
  const tiles = crawl(from, to, free), out: Spot[] = [];
  for (let i = 0; i < tiles.length - 1; ) {
    let j = tiles.length - 1;
    while (j > i + 1 && !clear(tiles[i]!, tiles[j]!, free)) j--;
    out.push(tiles[(i = j)]!);
  }
  return out;
}

const length = (p: readonly Spot[]): number => p.reduce((s, q, i) => (i ? s + Math.hypot(q.x - p[i - 1]!.x, q.y - p[i - 1]!.y) : 0), 0);

/** The corners of the way to `to`, in tenths of a tile, as they are sent. Empty if there is none. */
export function wayTo(to: number, free: (x: number, y: number) => boolean): number[] {
  const h = HOMES[to]!, a = SLED, b = { x: SLED.x + LEAD, y: SLED.y + 0.1 };
  const sent = (way: readonly Spot[]): number[] => way.flatMap((p) => [Math.round(p.x * 10), Math.round(p.y * 10)]);
  if (to === HEAP) return sent([a, b]);
  // Home is in along the shore, the way it was lying
  if (to === HOME) return sent([a, b, ...ROUND, { x: -22.6, y: -2.6 }, h]);
  let best: number[] = [], worst = Infinity;
  for (let n = 1; n <= ROUND.length; n++) for (const round of [ROUND, MIDDLE]) {
    const way = [a, b, ...round.slice(0, n)];
    const all = length([...way, h]);
    if (all < LEAST || (all > MOST && best.length)) continue;
    const end = leg(way[way.length - 1]!, h, free);
    if (end.length === 0) return [];
    const list = sent([...way, ...end]), bend = sharpest(new Way(list));
    if (bend < worst) [best, worst] = [list, bend];
    if (worst < SHARP) return best;
  }
  return best;
}

const STEP = 0.2;

/** The same corners, rounded off. Everything on it is a distance from the hindmost end of the sled as it lies there. */
export class Way {
  readonly long: number;
  private readonly x: number[] = [];
  private readonly y: number[] = [];

  constructor(list: readonly number[]) {
    let p: Spot[] = [];
    for (let i = 0; i + 1 < list.length; i += 2) p.push({ x: list[i]! / 10, y: list[i + 1]! / 10 });
    for (let k = 0; k < 3; k++) {
      const q: Spot[] = [p[0]!];
      for (let i = 0; i + 1 < p.length; i++) {
        const a = p[i]!, b = p[i + 1]!;
        if (i > 0) q.push({ x: a.x * 0.75 + b.x * 0.25, y: a.y * 0.75 + b.y * 0.25 });
        if (i + 2 < p.length) q.push({ x: a.x * 0.25 + b.x * 0.75, y: a.y * 0.25 + b.y * 0.75 });
      }
      q.push(p[p.length - 1]!);
      p = q;
    }
    let left = 0;
    for (let i = 0; i + 1 < p.length; i++) {
      const a = p[i]!, b = p[i + 1]!, d = Math.hypot(b.x - a.x, b.y - a.y);
      for (; left < d; left += STEP) {
        this.x.push(a.x + ((b.x - a.x) * left) / d);
        this.y.push(a.y + ((b.y - a.y) * left) / d);
      }
      left -= d;
    }
    this.long = (this.x.length - 1) * STEP;
  }

  /** `turn` is the heading in radians, and it goes on in a straight line at both ends. */
  at(s: number): { x: number; y: number; turn: number } {
    const n = this.x.length, k = Math.max(0, Math.min(n - 2, Math.floor(s / STEP))), u = s / STEP - k;
    const dx = this.x[k + 1]! - this.x[k]!, dy = this.y[k + 1]! - this.y[k]!;
    return { x: this.x[k]! + dx * u, y: this.y[k]! + dy * u, turn: Math.atan2(dy, dx) };
  }
}

function sharpest(way: Way): number {
  let most = 0;
  for (let s = 0; s < way.long - 2; s += 0.4) {
    const d = way.at(s + 2).turn - way.at(s).turn;
    most = Math.max(most, Math.abs(Math.atan2(Math.sin(d), Math.cos(d))));
  }
  return most;
}

/** How far along its seats are, from the hindmost end. */
export const seatAt = (place: number): number => (place + 0.5) * PITCH;

const HEAVE = 0.55;
const PUSH = 0.9;
const pace = (far: number): number => Math.max(6.5, Math.min(13.5, far / 6.8));

/** How long it takes to go `far`, in seconds. */
export const rideSec = (far: number): number => HEAVE + PUSH / 2 + far / pace(far);

/** How far it has gone after `sec`: back a little, first. */
export function gone(sec: number, far: number): number {
  if (sec < HEAVE) return sec <= 0 ? 0 : -0.32 * Math.sin((sec / HEAVE) * Math.PI);
  const t = sec - HEAVE, v = pace(far);
  return Math.min(far, t < PUSH ? (v / PUSH / 2) * t * t : v * (t - PUSH / 2));
}

/** For whoever turns out to be snow: with great force, and not very far, and the wrong way. */
export const HEAP_SEC = 1.5;
export const slump = (sec: number): number => (sec < 0.9 ? Math.sin(sec * 40) * 0.05 * Math.min(1, sec) : -1.25 * Math.min(1, (sec - 0.9) / 0.35) ** 2);
