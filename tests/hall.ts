/** One of the old halls with nobody in it but whoever one puts there. */
import INTERIORS from "../public/content/world/interiors.json";
import { clockAt } from "./campus";
import type { Tenant } from "../src/shared/household";
import type { OldHall, RoomField } from "../src/shared/oldhall";
import { HALL, Shrine } from "../src/shared/shrine";
import type { ToyAsk, ToyEvent } from "../src/shared/toys";

type Soul = { -readonly [K in keyof Tenant]: Tenant[K] };
type People = Array<[id: number, x: number, y: number]>;
type Asked = Omit<ToyAsk, "x" | "y"> & { x?: number; y?: number };

/** Is that a place to stand? The door is one. */
export const standsIn = (room: string) => {
  const layout = INTERIORS.find((d) => d.id === room)!.layout;
  return (x: number, y: number): boolean => /[^#X]/.test(layout[layout.length - 1 - y]?.[x] ?? "#");
};
export const standing = standsIn(HALL);

export function inside<H extends OldHall>(room: string, people: People, make: (f: RoomField) => H) {
  const said: ToyEvent[] = [], clock = { at: clockAt(0, 720) };
  const souls: Soul[] = people.map(([id, x, y]) => ({ id, skinIdx: id, roomId: room, x, y, dir: 0 }));
  const in_: Record<string, { x: number; y: number }> = {};
  const s = make({ souls: () => souls, tell: (ev) => void said.push(ev), at: (c) => in_[c] ?? null, open: standsIn(room), clock: () => clock.at });
  let now = 50_000;
  const pass = (sec: number, each: (now: number) => void = () => {}) => {
    for (let t = 0; t < sec; t += 0.066) {
      now += 66;
      each(now);
      s.tick(0.066, now);
    }
  };
  const ask = (id: number, msg: Asked) => {
    const w = souls.find((q) => q.id === id)!;
    s.ask(w, { x: w.x, y: w.y, ...msg }, now);
  };
  return { s, clock, said, souls, in: in_, pass, ask, now: () => now, of: (k: string, a: number) => said.filter((e) => e.k === k && e.a === a) };
}

/** The hall of the shrine. */
export function hall(people: People) {
  const patched: number[] = [], h = inside(HALL, people, (f) => new Shrine({ ...f, patched: (n) => void patched.push(n) }));
  const her = { get at() { return h.in.reimu ?? null; }, set at(p: { x: number; y: number } | null) { if (p) h.in.reimu = p; else delete h.in.reimu; } };
  return { ...h, patched, her };
}
