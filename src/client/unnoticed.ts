/**
 * Koishi's presence (`unnoticed.ts`).
 *
 * People do not notice Koishi. She is there while you look elsewhere, gone when you look at her, never
 * labelled, and perfectly visible to Aya's camera, which has no subconscious to slip past.
 */
import { Dir } from "../shared/protocol";

const VISIBLE_RANGE = 9;

export function isUnnoticed(name: string, isNpc: boolean): boolean {
  return isNpc && (name === "Koishi" || name.startsWith("Koishi "));
}

/** Target opacity of someone at offset (dx, dy) from a player facing `dir`. */
export function noticeTarget(dx: number, dy: number, dir: Dir, throughLens: boolean): number {
  if (throughLens) return 1;
  const d = Math.hypot(dx, dy);
  if (d > VISIBLE_RANGE) return 0;
  if (d < 0.01) return 0;
  const fx = dir === Dir.Right ? 1 : dir === Dir.Left ? -1 : 0;
  const fy = dir === Dir.Up ? 1 : dir === Dir.Down ? -1 : 0;
  const facing = (dx * fx + dy * fy) / d;
  return facing > 0.2 ? 0 : 0.85;
}

export class UnnoticedPresence {
  alpha = 0;

  tick(
    dt: number,
    entities: Iterable<{ name: string; isNpc: boolean; sitting: boolean; x: number; y: number }>,
    px: number,
    py: number,
    dir: Dir,
    throughLens: boolean
  ): void {
    let target = throughLens ? 1 : 0;
    for (const e of entities) {
      if (e.sitting || !isUnnoticed(e.name, e.isNpc)) continue;
      target = noticeTarget(e.x - px, e.y - py, dir, throughLens);
      break;
    }
    // Slow to appear, quick to slip away
    const rate = target > this.alpha ? 2.6 : 9;
    this.alpha += (target - this.alpha) * (1 - Math.exp(-dt * rate));
    if (this.alpha < 0.01) this.alpha = 0;
  }
}
