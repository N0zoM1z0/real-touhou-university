/** The hall of the shrine with nobody in it but whoever one puts there. */
import INTERIORS from "../public/content/world/interiors.json";
import { clockAt } from "./campus";
import type { Tenant } from "../src/shared/household";
import { HALL, type HallField, Shrine } from "../src/shared/shrine";
import type { ToyAsk, ToyEvent } from "../src/shared/toys";

type Soul = { -readonly [K in keyof Tenant]: Tenant[K] };
const LAYOUT = INTERIORS.find((d) => d.id === HALL)!.layout;

/** Is that a place to stand? The door is one. */
export const standing = (x: number, y: number): boolean => /[^#X]/.test(LAYOUT[LAYOUT.length - 1 - y]?.[x] ?? "#");

export function hall(people: Array<[id: number, x: number, y: number]>) {
  const said: ToyEvent[] = [], patched: number[] = [], clock = { at: clockAt(0, 720) };
  const souls: Soul[] = people.map(([id, x, y]) => ({ id, skinIdx: 1, roomId: HALL, x, y, dir: 0 }));
  const her: { at: { x: number; y: number } | null } = { at: null };
  const field: HallField = { souls: () => souls, tell: (ev) => void said.push(ev), her: () => her.at, open: standing, clock: () => clock.at, patched: (n) => void patched.push(n) };
  const s = new Shrine(field);
  let now = 50_000;
  const pass = (sec: number, each: (now: number) => void = () => {}) => {
    for (let t = 0; t < sec; t += 0.066) {
      now += 66;
      each(now);
      s.tick(0.066, now);
    }
  };
  const ask = (id: number, msg: Omit<ToyAsk, "x" | "y">) => {
    const w = souls.find((q) => q.id === id)!;
    s.ask(w, { x: w.x, y: w.y, ...msg }, now);
  };
  return { s, clock, said, patched, souls, her, pass, ask, now: () => now, of: (k: string, a: number) => said.filter((e) => e.k === k && e.a === a) };
}
