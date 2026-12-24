/**
 * Satori (`satori.ts`). Beside her, what somebody typed and then deleted can be read by everybody near. That is only so
 * for people who have said yes to it, only while they stay close, and nothing is kept: the server passes on what a
 * browser sends it, and refuses if there was no yes. Only code points travel.
 */
import type { Body, CampusField } from "./field";
import type { ToyAsk, ToyEvent } from "./toys";

export const SATORI_ID = -42;
/** By the hot spring, which is where one comes out from underneath. */
export const SATORI = { x: -30, y: -20 } as const;
export enum Mind {
  Open = 1,
  Shut = 2,
  Think = 3,
}
export const ASK_REACH = 2.6;
/** As far as she reads. Whoever goes any further has taken it back. */
export const READS = 8;
const LONGEST = 60;
const REST_MS = 900;

/** Fit to be seen: no line breaks, nothing invisible, nothing that turns the text round. Null if nothing is left. */
export function thoughtOf(list: unknown): number[] | null {
  if (!Array.isArray(list) || list.length > LONGEST * 4) return null;
  let text = "";
  for (const c of list) {
    if (!Number.isInteger(c) || c < 0 || c > 0x10ffff || (c >= 0xd800 && c <= 0xdfff)) return null;
    text += String.fromCodePoint(c);
  }
  text = text.replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu, " ").replace(/[\p{Cf}\p{Co}\p{Cn}]/gu, "").replace(/ {2,}/g, " ").trim();
  const out = [...text].slice(0, LONGEST).map((c) => c.codePointAt(0)!);
  return out.length < 2 ? null : out;
}

export class Minds {
  /** Who has said yes, and when they last thought something. */
  readonly open = new Map<number, number>();

  constructor(private readonly f: CampusField) {}

  private tell(a: Mind, w: { id: number; skinIdx: number; x: number; y: number }, list?: number[]): void {
    this.f.tell({ k: "mind", id: w.id, skin: w.skinIdx, x: Math.round(w.x), y: Math.round(w.y), a, list });
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    const off = Math.hypot(w.x - SATORI.x, w.y - SATORI.y), last = this.open.get(w.id);
    if (msg.a === Mind.Open && last === undefined && off <= ASK_REACH) {
      this.open.set(w.id, -Infinity);
      this.tell(Mind.Open, w);
    } else if (msg.a === Mind.Shut && last !== undefined) {
      this.shut(w);
    } else if (msg.a === Mind.Think && last !== undefined && off <= READS && now - last >= REST_MS) {
      const list = thoughtOf(msg.list);
      if (!list) return;
      this.open.set(w.id, now);
      this.tell(Mind.Think, w, list);
    }
  }

  private shut(w: Body): void {
    this.open.delete(w.id);
    this.tell(Mind.Shut, w);
  }

  tick(): void {
    for (const id of this.open.keys()) {
      const w = this.f.at(id);
      if (!w) this.left(id);
      else if (Math.hypot(w.x - SATORI.x, w.y - SATORI.y) > READS) this.shut(w);
    }
  }

  greet(): ToyEvent[] {
    return [...this.open.keys()].map((id) => ({ k: "mind" as const, id, skin: 0, x: SATORI.x, y: SATORI.y, a: Mind.Open }));
  }

  left(id: number): void {
    if (this.open.delete(id)) this.f.tell({ k: "mind", id, skin: 0, x: SATORI.x, y: SATORI.y, a: Mind.Shut });
  }

  emptied(): void {
    this.open.clear();
  }
}
