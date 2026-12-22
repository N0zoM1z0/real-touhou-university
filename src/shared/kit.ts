/** What Nitori has done to somebody's ride (`kit.ts`): paint, a charm and a horn, in nine bits. */
export const PAINTS = ["As built", "Shrine red", "Marigold", "Moss", "Kappa teal", "Lake blue", "Gap violet", "Witch black"] as const;
export const CHARMS = ["None", "Paper streamer", "Cucumber", "Ice crystal", "Dango", "Gold bell", "Tiny hat"] as const;
export const HORNS = ["Bicycle bell", "Kappa klaxon", "Temple bell", "Crow", "Cat", "Shamisen"] as const;

export const paintOf = (kit: number): number => kit & 7;
export const charmOf = (kit: number): number => (kit >> 3) & 7;
export const hornOf = (kit: number): number => (kit >> 6) & 7;
export const packKit = (paint: number, charm: number, horn: number): number => paint | (charm << 3) | (horn << 6);

/** Whatever arrives, only what is on the shelf. */
export function cleanKit(v: unknown): number {
  if (typeof v !== "number" || !Number.isFinite(v)) return 0;
  const k = Math.floor(v) & 511;
  return packKit(paintOf(k), charmOf(k) < CHARMS.length ? charmOf(k) : 0, hornOf(k) < HORNS.length ? hornOf(k) : 0);
}
