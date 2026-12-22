/**
 * The campus circuit (`circuit.ts`): once round Misty Lake through four gates, either way about, on anything. Each ride
 * has its own best, and its own ghost, which being a ghost is half a phantom. Aya is at the finish.
 */
import { rideSpec } from "../shared/rides";
import { safeLocalGet, safeLocalSet } from "./stored";
import type { SpriteRef } from "./sprites";

export interface Gate {
  x: number;
  y: number;
}

/** The line by the lake front, the shrine bridge, the north shore, the west bridge. */
export const GATES: ReadonlyArray<Gate> = [
  { x: -14, y: -6 },
  { x: -1, y: 5 },
  { x: -14, y: 16 },
  { x: -27, y: 5 },
];
const REACH = 2.4;
/** Nobody takes this long. They have gone for tea. */
const LIMIT_MS = 150_000;
const SAMPLE_MS = 100;

export interface Best {
  ms: number;
  /** Tenths of a tile, x and y in turn, every tenth of a second. */
  path: number[];
}

export const enum LapEvent {
  None,
  Start,
  Gate,
  Finish,
  Lost,
}

/** One attempt. Knows nothing of screens or clocks. */
export class Lap {
  startedAt = 0;
  /** 0 when not running, else the gates passed, the line included. */
  passed = 0;
  /** 1 anticlockwise, -1 clockwise, 0 until the first gate. */
  way = 0;
  path: number[] = [];
  time = 0;
  /** The line does not count again until it has been left behind. */
  private armed = true;
  private lx = NaN;
  private ly = NaN;

  get running(): boolean {
    return this.passed > 0;
  }

  /** Gates that would count now. */
  next(): number[] {
    if (!this.running) return [0];
    if (this.passed === GATES.length) return [0];
    if (this.way === 0) return [1, 3];
    return [(this.way * this.passed + GATES.length) % GATES.length];
  }

  drop(): void {
    this.passed = this.way = 0;
    this.path = [];
  }

  update(now: number, x: number, y: number, riding: boolean): LapEvent {
    const px = Number.isNaN(this.lx) ? x : this.lx;
    const py = Number.isNaN(this.ly) ? y : this.ly;
    this.lx = x;
    this.ly = y;
    const was = this.running;
    // Thrown, warped or put somewhere: that is not riding
    if (!riding || Math.hypot(x - px, y - py) > 3 || (was && now - this.startedAt > LIMIT_MS)) {
      this.drop();
      return was ? LapEvent.Lost : LapEvent.None;
    }
    if (was) {
      while (this.path.length / 2 <= (now - this.startedAt) / SAMPLE_MS) this.path.push(Math.round(x * 10), Math.round(y * 10));
    }
    if (!was && !this.armed) {
      this.armed = Math.hypot(x - GATES[0]!.x, y - GATES[0]!.y) > REACH + 1.5;
      return LapEvent.None;
    }
    const hit = this.next().find((g) => near(GATES[g]!, px, py, x, y));
    if (hit === undefined || (!was && Math.hypot(x - px, y - py) < 0.01)) return LapEvent.None;
    if (!was) {
      this.startedAt = now;
      this.passed = 1;
      this.path = [Math.round(x * 10), Math.round(y * 10)];
      return LapEvent.Start;
    }
    if (hit === 0) {
      this.time = now - this.startedAt;
      this.passed = this.way = 0;
      this.armed = false;
      return LapEvent.Finish;
    }
    if (this.way === 0) this.way = hit === 1 ? 1 : -1;
    this.passed++;
    return LapEvent.Gate;
  }
}

function near(g: Gate, ax: number, ay: number, bx: number, by: number): boolean {
  const dx = bx - ax;
  const dy = by - ay;
  const l = dx * dx + dy * dy;
  const u = l > 0 ? Math.max(0, Math.min(1, ((g.x - ax) * dx + (g.y - ay) * dy) / l)) : 0;
  return Math.hypot(ax + dx * u - g.x, ay + dy * u - g.y) <= REACH;
}

/** Where a ghost is at this moment of its lap. */
export function ghostAt(best: Best, ms: number): { x: number; y: number } | null {
  const n = best.path.length / 2;
  const f = ms / SAMPLE_MS;
  const i = Math.floor(f);
  if (i + 1 >= n) return null;
  const u = f - i;
  const at = (k: number) => best.path[k]! / 10;
  return { x: at(i * 2) + (at(i * 2 + 2) - at(i * 2)) * u, y: at(i * 2 + 1) + (at(i * 2 + 3) - at(i * 2 + 1)) * u };
}

export function clockText(ms: number): string {
  const s = Math.floor(ms / 100) / 10;
  return `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, "0")}`;
}

export function readBest(text: string | null): Best | null {
  try {
    const b = JSON.parse(text ?? "null") as Best | null;
    if (!b || !Number.isFinite(b.ms) || b.ms < 3000 || !Array.isArray(b.path) || b.path.length > 4000 || b.path.length % 2 || !b.path.every((n) => Number.isFinite(n))) return null;
    return b;
  } catch {
    return null;
  }
}

type Art = (w: number, h: number, draw: (box: (x: number, y: number, w: number, h: number, c: string) => void) => void) => SpriteRef;
type Board = (ref: SpriteRef, x: number, y: number, z: number, w: number, h: number, rot?: number, alpha?: number) => void;

export interface CircuitHost {
  slip(text: string | null): void;
  say(text: string): void;
  sound(kind: "start" | "gate" | "finish" | "lost"): void;
  /** Aya's picture of right now. */
  photo(title: string, line: string): void;
}

const HEADLINES = [
  "Too fast to be news. Printed anyway.",
  "Witnesses report a breeze.",
  "The lake was gone round. The lake had no comment.",
  "I was faster, but nobody timed me. — Aya",
  "Keine reminds readers that the footpath is a footpath.",
  "Sources close to the hat say it has been found.",
];

export class Circuit {
  readonly lap = new Lap();
  private best: Best | null = null;
  private ride = 0;
  private slipAt = 0;
  private refs: Record<"up" | "down" | "ghost" | "arrow", SpriteRef> | null = null;
  private aya = -Infinity;
  /** The photograph is taken once the frame with the finish in it is there. */
  private shot: (() => void) | null = null;

  constructor(private readonly art: Art, private readonly host: CircuitHost) {}

  bestOf(ride: number): Best | null {
    return readBest(safeLocalGet(`rtu.lap.${rideSpec(ride).key}`));
  }

  /** `ride` 0 for on foot, or not in control of where they are going. */
  update(now: number, x: number, y: number, ride: number): void {
    if (ride !== this.ride) {
      if (this.lap.running) this.lose();
      this.ride = ride;
      this.best = ride ? this.bestOf(ride) : null;
    }
    switch (this.lap.update(now, x, y, ride !== 0)) {
      case LapEvent.Start:
        this.host.sound("start");
        break;
      case LapEvent.Gate:
        this.host.sound("gate");
        break;
      case LapEvent.Lost:
        this.lose();
        break;
      case LapEvent.Finish:
        this.finish(now);
        break;
    }
    if (!this.lap.running) return;
    const ms = now - this.lap.startedAt;
    // Somebody who only crossed the line on the way to class is left in peace
    if (this.lap.passed === 1 && ms > 25_000) {
      this.lap.drop();
      this.host.slip(null);
    } else if (now - this.slipAt > 95) {
      this.slipAt = now;
      this.host.slip(`${clockText(ms)}  ·  gate ${this.lap.passed} of ${GATES.length}${this.best ? `  ·  best ${clockText(this.best.ms)}` : ""}`);
    }
  }

  private lose(): void {
    if (this.lap.passed > 1) this.host.sound("lost");
    this.lap.drop();
    this.host.slip(null);
  }

  private finish(now: number): void {
    const { time, path } = this.lap;
    const old = this.best;
    const better = !old || time < old.ms;
    const spec = rideSpec(this.ride);
    if (better) {
      this.best = { ms: Math.round(time), path };
      safeLocalSet(`rtu.lap.${spec.key}`, JSON.stringify(this.best));
    }
    this.host.slip(null);
    this.host.sound("finish");
    this.aya = now;
    const by = old ? Math.abs(time - old.ms) / 1000 : 0;
    const line = !old ? "First time round. The ghost starts tomorrow. Or now." : better ? `${by.toFixed(1)} s faster than your own ghost.` : `${by.toFixed(1)} s behind your own ghost. It is not gloating. Much.`;
    this.shot = () => this.host.photo(`${spec.name.toUpperCase()}  ${clockText(time)}`, `${line} ${HEADLINES[Math.floor(time) % HEADLINES.length]!}`);
    if (better) this.host.say(`Round the lake in ${clockText(time)}!`);
  }

  /** After a frame has been drawn. */
  drawn(): void {
    const s = this.shot;
    this.shot = null;
    s?.();
  }

  private pictures(): NonNullable<Circuit["refs"]> {
    const flag = (cloth: string, dark: string): SpriteRef =>
      this.art(20, 44, (box) => {
        box(2, 0, 3, 44, "#2a1c30");
        box(3, 1, 1, 42, "#e8c56a");
        box(5, 3, 14, 13, "#2a1c30");
        box(5, 4, 13, 11, cloth);
        box(5, 12, 13, 3, dark);
        box(9, 7, 5, 5, "#fff8eb");
      });
    return (this.refs ??= {
      up: flag("#d63c4a", "#a02238"),
      down: flag("#8f98ac", "#6b748a"),
      arrow: this.art(12, 9, (box) => {
        for (let i = 0; i < 6; i++) box(i, i + 1, 12 - i * 2, 2, "#2a1c30");
        for (let i = 0; i < 5; i++) box(i + 1, i + 1, 10 - i * 2, 1, "#facc15");
      }),
      // Half a phantom
      ghost: this.art(22, 18, (box) => {
        box(8, 2, 11, 13, "#c9d8f0");
        box(6, 4, 15, 9, "#c9d8f0");
        box(9, 3, 9, 11, "#f4f8ff");
        box(7, 5, 13, 7, "#f4f8ff");
        box(2, 9, 6, 4, "#dfe9fa");
        box(0, 12, 4, 2, "#c9d8f0");
        box(10, 6, 2, 3, "#2a1c30");
        box(15, 6, 2, 3, "#2a1c30");
      }),
    });
  }

  collect(board: Board, person: (sheet: string, x: number, y: number, z: number, flip: boolean) => void, now: number, x: number, y: number): void {
    const u = (now - this.aya) / 1500;
    if (u >= 0 && u < 1) person("characters/aya.png", x - 9 + u * 18, y + 1.4, 46 + Math.sin(u * Math.PI) * 18, false);
    if (!this.lap.running) return;
    const p = this.pictures();
    const next = this.lap.next();
    for (let i = 0; i < GATES.length; i++) {
      const g = GATES[i]!;
      if (Math.abs(g.x - x) > 24 || Math.abs(g.y - y) > 18) continue;
      const on = next.includes(i);
      board(on ? p.up : p.down, g.x, g.y, 20, 20, 44);
      if (on) board(p.arrow, g.x, g.y, 52 + Math.abs(Math.sin(now * 0.006)) * 6, 12, 9);
    }
    // On the way to a gate that is out of sight: which way?
    const g = GATES[next[0]!]!;
    const d = Math.hypot(g.x - x, g.y - y);
    if (next.length === 1 && d > 9) board(p.arrow, x + ((g.x - x) / d) * 1.9, y + ((g.y - y) / d) * 1.9, 14, 12, 9, Math.atan2(-(g.y - y), g.x - x) - Math.PI / 2, 0.85);
    if (!this.best) return;
    const at = ghostAt(this.best, now - this.lap.startedAt);
    if (at) board(p.ghost, at.x, at.y, 16 + Math.sin(now * 0.005) * 3, 22, 18, 0, 0.72);
  }
}
