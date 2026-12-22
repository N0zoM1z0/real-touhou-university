/** Trodden on, `s` seconds ago (`squash.ts`): 1 is as usual, less is flatter. */
export const SQUASH_SEC = 1.7;

export function squash(s: number, flattest = 0.24, stay = 1.1): number {
  if (s < 0 || s > stay + 0.6) return 1;
  if (s < stay) return flattest;
  const k = (s - stay) / 0.6;
  return flattest + (1 - flattest) * k + Math.sin(k * Math.PI * 3) * 0.3 * (1 - k);
}
