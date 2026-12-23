/**
 * Things of somebody's that fit into a link (`keepsake.ts`): their best lap round the lake, and a letter, which is ten
 * seconds of them. Whoever opens it gets a copy of the person and not a copy of their campus.
 */
import { cleanText, encoder, seal, unseal } from "./linkcode";
import { RIDE_COUNT } from "./rides";

export const NAME_BYTES = 40;
export const LINE_BYTES = 72;
export const LETTER_SEC = 10;
/** A letter looks this often, in ms. */
export const LETTER_STEP = 200;
const LETTER_SAMPLES = (LETTER_SEC * 1000) / LETTER_STEP + 2;
export const MAX_ACTS = 6;
/** What a lap may be, at the outside: nobody is out there longer than this, or back sooner. */
const LAP_MS = [3000, 150_000] as const;
const VERSION = 1;

export interface LapLink {
  name: string;
  skin: number;
  ride: number;
  kit: number;
  ms: number;
  /** Tenths of a tile, x and y in turn, every tenth of a second. */
  path: number[];
}

export const enum ActKind {
  /** Their signature, `a` as on the wire. */
  Sig = 1,
  Say = 2,
}

export interface Act {
  /** Tenths of a second into it. */
  at: number;
  kind: ActKind;
  a: number;
  text: string;
}

export interface Letter {
  name: string;
  skin: number;
  /** Tenths of a tile from where it began, and quarters of the height in pixels: x, y, z, every `LETTER_STEP`. */
  path: number[];
  acts: Act[];
}

class Writer {
  readonly out: number[] = [VERSION];

  /** Seven bits at a time, small ones first. */
  put(n: number): void {
    let v = Math.max(0, Math.round(n));
    while (v > 127) {
      this.out.push((v & 127) | 128);
      v >>= 7;
    }
    this.out.push(v);
  }

  /** Either side of nought. */
  step(n: number): void {
    this.put(n < 0 ? -n * 2 - 1 : n * 2);
  }

  text(raw: string, max: number): void {
    const b = encoder.encode(cleanText(raw, max));
    this.out.push(b.length, ...b);
  }

  /** `width` numbers at a time, each as the difference from the last. */
  trail(path: ArrayLike<number>, width: number): void {
    this.put(path.length / width);
    for (let i = 0; i < path.length; i++) this.step(Math.round(path[i]!) - (i < width ? 0 : Math.round(path[i - width]!)));
  }
}

class Damaged extends Error {}

class Reader {
  private o = 1;
  constructor(private readonly b: Uint8Array) {
    if (b[0] !== VERSION) throw new Damaged();
  }

  private byte(): number {
    const v = this.b[this.o++];
    if (v === undefined) throw new Damaged();
    return v;
  }

  /** No more than `max`. */
  get(max: number): number {
    let v = 0;
    for (let shift = 0; shift < 28; shift += 7) {
      const b = this.byte();
      v |= (b & 127) << shift;
      if (b < 128) {
        if (v > max) break;
        return v;
      }
    }
    throw new Damaged();
  }

  step(max: number): number {
    const v = this.get(max * 2);
    return v & 1 ? -(v + 1) / 2 : v / 2;
  }

  text(max: number): string {
    const n = this.byte();
    if (n > max || this.o + n > this.b.length) throw new Damaged();
    const s = new TextDecoder("utf-8", { fatal: true }).decode(this.b.subarray(this.o, this.o + n));
    this.o += n;
    return cleanText(s, max);
  }

  trail(width: number, max: number, reach: number): number[] {
    const n = this.get(max);
    const path: number[] = [];
    for (let i = 0; i < n * width; i++) {
      const v = this.step(4000) + (i < width ? 0 : path[i - width]!);
      if (Math.abs(v) > reach) throw new Damaged();
      path.push(v);
    }
    return path;
  }

  end(): void {
    if (this.o !== this.b.length) throw new Damaged();
  }
}

function read<T>(code: string, maxChars: number, take: (r: Reader) => T): T | null {
  const b = unseal(code, maxChars);
  if (!b) return null;
  try {
    const r = new Reader(b);
    const v = take(r);
    r.end();
    return v;
  } catch {
    return null;
  }
}

const NOBODY = "Somebody";

/** Every other sample is enough: the ones between are put back halfway. */
export function encodeLap(l: LapLink): string {
  const w = new Writer();
  w.put(l.skin);
  w.put(l.ride);
  w.put(l.kit);
  w.put(l.ms);
  w.text(l.name, NAME_BYTES);
  const half: number[] = [];
  for (let i = 0; i + 1 < l.path.length; i += 4) half.push(l.path[i]!, l.path[i + 1]!);
  w.trail(half, 2);
  return seal(w.out);
}

export function decodeLap(code: string): LapLink | null {
  return read(code, 6000, (r) => {
    const skin = r.get(255), ride = r.get(RIDE_COUNT - 1), kit = r.get(511), ms = r.get(LAP_MS[1]);
    const name = r.text(NAME_BYTES) || NOBODY;
    const half = r.trail(2, LAP_MS[1] / 200 + 2, 2000);
    if (ride === 0 || ms < LAP_MS[0] || half.length < 4) throw new Damaged();
    const path: number[] = [];
    for (let i = 0; i < half.length; i += 2) {
      if (i > 0) path.push((half[i - 2]! + half[i]!) / 2, (half[i - 1]! + half[i + 1]!) / 2);
      path.push(half[i]!, half[i + 1]!);
    }
    return { name, skin, ride, kit, ms, path };
  });
}

export function encodeLetter(l: Letter): string {
  const w = new Writer();
  w.put(l.skin);
  w.text(l.name, NAME_BYTES);
  w.trail(l.path.slice(0, LETTER_SAMPLES * 3), 3);
  const acts = l.acts.slice(0, MAX_ACTS);
  w.put(acts.length);
  for (const a of acts) {
    w.put(a.at);
    w.put(a.kind);
    if (a.kind === ActKind.Sig) w.put(a.a);
    else w.text(a.text, LINE_BYTES);
  }
  return seal(w.out);
}

export function decodeLetter(code: string): Letter | null {
  return read(code, 2400, (r) => {
    const skin = r.get(255), name = r.text(NAME_BYTES) || NOBODY;
    const path = r.trail(3, LETTER_SAMPLES, 1200);
    if (path.length === 0) throw new Damaged();
    const acts: Act[] = [];
    for (let n = r.get(MAX_ACTS); n > 0; n--) {
      const at = r.get(LETTER_SEC * 10 + 10), kind = r.get(2);
      if (kind === ActKind.Sig) acts.push({ at, kind, a: r.get(255), text: "" });
      else if (kind === ActKind.Say) acts.push({ at, kind, a: 0, text: r.text(LINE_BYTES) });
      else throw new Damaged();
    }
    return { skin, name, path, acts };
  });
}

/** How long it goes on for, in ms. */
export const letterMs = (l: Letter): number => (l.path.length / 3 - 1) * LETTER_STEP;

/** Where they are `ms` into it, in tiles from the start, and pixels up. */
export function letterAt(l: Letter, ms: number): { x: number; y: number; z: number } {
  const last = l.path.length / 3 - 1;
  const f = Math.max(0, Math.min(last, ms / LETTER_STEP));
  const i = Math.min(Math.max(0, last - 1), Math.floor(f)), u = f - i;
  const at = (k: number) => l.path[Math.min(last, i) * 3 + k]! + (l.path[Math.min(last, i + 1) * 3 + k]! - l.path[Math.min(last, i) * 3 + k]!) * u;
  return { x: at(0) / 10, y: at(1) / 10, z: at(2) * 4 };
}
