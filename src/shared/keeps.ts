/**
 * "Again." (`keeps.ts`). Kaguya can make an instant last. When something silly has just happened in her garden she keeps
 * four seconds of it, and they go on happening until she goes in. What she keeps is where somebody was, five times a
 * second, and the moment at which it went wrong.
 */
import { tenth } from "./field";
import type { HouseField, Tenant } from "./household";
import { GARDEN } from "./lost";
import { Dir } from "./protocol";
import type { ToyEvent } from "./toys";

export const enum Keep {
  /** Point `to % 32` of keepsake `to >> 5`: `tx` is a direction, plus 4 for walking; `ty` what went wrong there, from 1. */
  Point = 1,
  /** That is all of it. It has been going round since `at`. */
  Ready = 2,
  /** She has gone in, and taken them with her. */
  Gone = 3,
  /** Nothing worth seeing. */
  Dull = 4,
}

export const STEP_MS = 200;
export const POINTS = 21;
export const LOOP_SEC = ((POINTS - 1) * STEP_MS) / 1000;
/** Before it starts again. */
export const PAUSE_SEC = 1.1;
export const KEPT = 3;
export const ASK_REACH = 3;
/** How long she remembers. */
const MEMORY = 90;
/** Of the four seconds, this much is before the accident. */
const LEAD = 8;
const REST_MS = 2500;

export interface Frame {
  x: number;
  y: number;
  dir: Dir;
  moving: boolean;
  /** `Oops`, or -1. */
  oops: number;
}

export interface Keepsake {
  id: number;
  skin: number;
  since: number;
  frames: Frame[];
}

/** Where it has got to, or null in between. `u` is seconds since the start. */
export function keptAt(k: Keepsake, clockSec: number): { x: number; y: number; dir: Dir; moving: boolean; sec: number } | null {
  const lap = LOOP_SEC + PAUSE_SEC;
  const sec = (((clockSec - k.since) % lap) + lap) % lap;
  if (sec >= LOOP_SEC) return null;
  const t = (sec * 1000) / STEP_MS;
  const i = Math.floor(t);
  const a = k.frames[i], b = k.frames[Math.min(k.frames.length - 1, i + 1)];
  if (!a || !b) return null;
  const u = t - i;
  return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, dir: a.dir, moving: a.moving, sec };
}

export class Keeps {
  readonly kept: Array<Keepsake | null> = Array.from({ length: KEPT }, () => null);
  private readonly tracks = new Map<number, { skin: number; frames: Frame[] }>();
  private readonly due = new Map<number, number>();
  private last: { id: number; at: number } | null = null;
  private sampledAt = -Infinity;
  private askedAt = -Infinity;
  private next = 0;

  constructor(private readonly f: HouseField) {}

  /** Something has gone wrong for `id`. */
  mark(id: number, oops: number, now: number): void {
    this.due.set(id, oops);
    this.last = { id, at: now };
  }

  tick(now: number): void {
    if (this.kept.some(Boolean) && !this.f.host("kaguya")) {
      this.kept.fill(null);
      this.f.tell(GARDEN, { k: "again", id: 0, skin: 0, x: 0, y: 0, a: Keep.Gone });
    }
    if (now - this.sampledAt < STEP_MS - 20) return;
    this.sampledAt = now;
    for (const s of this.f.souls(GARDEN)) {
      let t = this.tracks.get(s.id);
      if (!t) this.tracks.set(s.id, (t = { skin: s.skinIdx, frames: [] }));
      const was = t.frames.at(-1);
      t.skin = s.skinIdx;
      t.frames.push({ x: s.x, y: s.y, dir: (s.dir & 3) as Dir, moving: was !== undefined && Math.hypot(s.x - was.x, s.y - was.y) > 0.12, oops: this.due.get(s.id) ?? -1 });
      if (t.frames.length > MEMORY) t.frames.shift();
    }
    this.due.clear();
  }

  ask(s: Tenant, clockSec: number, now: number): void {
    const her = s.roomId === GARDEN ? this.f.host("kaguya") : null;
    if (!her || Math.hypot(her.x - s.x, her.y - s.y) > ASK_REACH + 1 || now - this.askedAt < REST_MS) return;
    this.askedAt = now;
    const whose = this.last && now - this.last.at < (MEMORY - LEAD) * STEP_MS && this.tracks.has(this.last.id) ? this.last.id : 0;
    const t = this.tracks.get(whose);
    let i = -1;
    if (t) for (let k = t.frames.length - 1; k >= 0 && i < 0; k--) if (t.frames[k]!.oops >= 0) i = k;
    if (!t || i < 0) return this.f.tell(GARDEN, { k: "again", id: s.id, skin: s.skinIdx, x: tenth(s.x), y: tenth(s.y), a: Keep.Dull });
    const from = Math.max(0, Math.min(i - LEAD, t.frames.length - POINTS));
    const frames = t.frames.slice(from, from + POINTS);
    while (frames.length < POINTS) frames.push({ ...frames.at(-1)!, moving: false, oops: -1 });
    const slot = this.next;
    this.next = (this.next + 1) % KEPT;
    this.last = null;
    const k: Keepsake = { id: whose, skin: t.skin, since: Math.round(clockSec * 10) / 10, frames };
    this.kept[slot] = k;
    for (const ev of this.pages(slot, k)) this.f.tell(GARDEN, ev);
  }

  private pages(slot: number, k: Keepsake): ToyEvent[] {
    const head = { k: "again" as const, id: k.id, skin: k.skin };
    return [
      ...k.frames.map((p, i) => ({ ...head, x: tenth(p.x), y: tenth(p.y), a: Keep.Point, to: slot * 32 + i, tx: p.dir + (p.moving ? 4 : 0), ty: p.oops + 1 })),
      { ...head, x: 0, y: 0, a: Keep.Ready, to: slot, at: k.since },
    ];
  }

  greet(): ToyEvent[] {
    return this.kept.flatMap((k, slot) => (k ? this.pages(slot, k) : []));
  }

  left(id: number): void {
    this.tracks.delete(id);
    this.due.delete(id);
  }
}
