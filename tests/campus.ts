/** A campus to try games on: one made of nothing but people, and the real one with everybody in it. */
import REAL_CONFIG from "../public/content/config.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { CAMPUS_DAY_SEC, DAY_MINUTES, START_MINUTE } from "../src/shared/campus_clock";
import type { CampusField, Resident } from "../src/shared/field";
import { TownGrid } from "../src/shared/grid";
import { Dir } from "../src/shared/protocol";
import { TownRoomEngine } from "../src/shared/room";
import type { ToyEvent } from "../src/shared/toys";

export const clockAt = (day: number, minute: number) => ((day * DAY_MINUTES + minute - START_MINUTE) / DAY_MINUTES) * CAMPUS_DAY_SEC;
export const grid = new TownGrid(REAL_WORLD as never);

/** A campus with obliging residents, who are wherever they were asked to be a moment later. */
export function campus(residents: Array<[string, number, number]>, players: Array<[number, number, number]>) {
  const said: ToyEvent[] = [];
  const looks = REAL_CONFIG.playableSkins.map((s) => s.id);
  const npcs: Array<Resident & { x: number; y: number }> = residents.map(([charId, x, y], i) => ({ id: 100 + i, charId, skinIdx: looks.indexOf(charId), x, y }));
  const people = players.map(([id, x, y]) => ({ id, x, y, skinIdx: 0 }));
  const errands = new Map<number, { x: number; y: number }>();
  const lifted = new Set<number>();
  const riding = new Set<number>();
  /** What only the one who asked was told. */
  const answers: ToyEvent[] = [];
  const all = () => [...people, ...npcs];
  const field: CampusField = {
    players: () => people,
    free: () => npcs.filter((n) => !errands.has(n.id) && !lifted.has(n.id)),
    near: (x, y, r) => all().filter((b) => Math.hypot(b.x - x, b.y - y) <= r),
    find: (c) => npcs.find((n) => n.charId === c) ?? null,
    fetch: () => null,
    at: (id) => all().find((b) => b.id === id) ?? null,
    charOf: (id, skin) => looks[skin ?? all().find((b) => b.id === id)?.skinIdx ?? -1] ?? "",
    send: (id, x, y) => void errands.set(id, { x, y }),
    dismiss: (id) => void errands.delete(id),
    coax: (id, x, y) => Boolean(errands.set(id, { x, y })),
    rides: (id) => riding.has(id),
    posted: () => false,
    open: (x, y) => grid.isWalkable(x, y),
    cover: (tiles, on) => grid.cover(tiles, on),
    posts: () => [],
    wet: (x, y) => grid.isWater(x, y),
    place: (id, x, y) => void Object.assign(npcs.find((n) => n.id === id) ?? {}, { x, y }),
    lift: (id) => Boolean(lifted.add(id)),
    carry: (id, x, y) => void Object.assign(npcs.find((n) => n.id === id)!, { x, y }),
    drop: (id) => void lifted.delete(id),
    face: (id, dir) => void Object.assign(npcs.find((n) => n.id === id) ?? {}, { dir }),
    tell: (ev) => void said.push(ev),
    whisper: (_id, ev) => void answers.push(ev),
  };
  const arrive = () => { for (const [id, e] of errands) Object.assign(npcs.find((n) => n.id === id)!, e); };
  return { field, said, answers, npcs, people, errands, lifted, riding, arrive, of: (a: number) => said.filter((e) => e.k !== "fly" && e.a === a) };
}

/** The real thing, at this minute of the day. */
export const open = (minute: number) => {
  let now = 1_000_000;
  const room = new TownRoomEngine(REAL_WORLD as never, REAL_CONFIG as never, {}, () => now);
  now += clockAt(0, minute) * 1000;
  const join = () => {
    const heard: ToyEvent[] = [];
    const sock = { sendText: (t: string) => { for (const m of [JSON.parse(t)].flat()) if (m.t === "play") heard.push(m); }, sendBinary: () => false, close() {} } as never;
    const s = room.onOpen(sock)!;
    const put = (x: number, y: number) => {
      s.x = s.cellX = x;
      s.y = s.cellY = y;
      room.store.setPose(s.id, x, y, Dir.Down, 0, s.skinIdx);
      (room as unknown as { hashUpdate(id: number, room: number, x: number, y: number): void }).hashUpdate(s.id, s.roomIdx, x, y);
    };
    const send = (m: object) => room.onMessage(sock, JSON.stringify(m));
    return { heard, s, put, send, say: (m: object) => send({ t: "play", x: 0, y: 0, ...m }), chat: (text: string) => send({ t: "chat", text }) };
  };
  const pass = (sec: number) => { for (let t = 0; t < sec; t += 0.066) { now += 66; room.tick(0.066); } };
  return { room, join, pass };
};
