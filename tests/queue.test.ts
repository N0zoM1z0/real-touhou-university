/** First in line: what goes up it, who moves, and that everybody is given back. */
import { afterAll, expect, test } from "bun:test";
import { hushNights } from "../src/shared/imperishable";
import { FirstInLine, DUNK_SEC, fate, HEAD, MORIYA, Off, OUT_OF_BOX, placeOf, Queue, QUEUE_FROM, QUEUE_UNTIL, SLEEVES_MS, TEETER_SEC, WELCOME } from "../src/shared/queue";
import { Season } from "../src/shared/season";
import { campus, clockAt, grid, open } from "./campus";

/** The other tests have a moon. */
afterAll(() => hushNights(false));

const RESIDENTS: Array<[string, number, number]> = [["cirno", -30, -16], ["chen", -29, -18], ["alice", -20, -17], ["youmu", -19, -19], ["wriggle", -32, -17], ["suwako", -30, -24], ["ran", -21, -24], ["tewi", -20, -26], ["sanae", 40, 20]];

function line(players: Array<[number, number, number]>, minute = 600) {
  const c = campus(RESIDENTS, players), q = new FirstInLine(c.field, () => on.now), on = { now: true };
  let now = 1_000_000;
  const pass = (sec: number, minuteNow = minute) => { for (let t = 0; t < sec; t += 0.05) { now += 50; q.tick(0.05, clockAt(0, minuteNow), now); if (Math.round(t * 20) % 20 === 0) c.arrive(); } };
  const ask = (id: number, a: Queue) => q.ask(c.field.at(id)!, { k: "queue", x: 0, y: 0, a }, clockAt(0, minute), now);
  const stand = (id: number, x: number, y: number) => Object.assign(c.people.find((p) => p.id === id)!, { x, y });
  /** From nowhere in particular to the end of it. */
  const join = (id: number) => { stand(id, HEAD.x + 3, HEAD.y - 5); pass(0.1); stand(id, HEAD.x, placeOf(q.line.length).y); pass(0.8); };
  const alone = (ids: number[]) => { for (const m of [...q.line]) if (!m.real) q.line.splice(q.line.indexOf(m), 1); return ids.map((id) => q.line.findIndex((m) => m.id === id)); };
  return { c, q, on, pass, ask, stand, join, alone, offs: () => c.of(Queue.Off) };
}

test("the longer the line, the further the first of it goes", () => {
  expect([1, 3, 4].map(fate)).toEqual([Off.Box, Off.Box, Off.Box]);
  expect([5, 6, 8].map(fate)).toEqual([Off.Roof, Off.Roof, Off.Roof]);
  expect([9, 12, 24].map(fate)).toEqual([Off.Moriya, Off.Moriya, Off.Moriya]);
});

test("a shove moves nobody but the first", () => {
  const l = line([[1, -22, -18]]);
  l.pass(3);
  l.join(1);
  const was = l.q.line.map((m) => m.id), i = was.indexOf(1);
  expect(i).toBe(was.length - 1);
  l.ask(1, Queue.Shove);
  l.pass(i * 0.11 + TEETER_SEC + 0.2);
  expect(l.offs().map((e) => e.id)).toEqual([was[0]!]);
  expect(l.q.line.map((m) => m.id)).toEqual(was.slice(1));
});

test("two shoves close together add up", () => {
  const l = line([[1, -22, -18], [2, -22, -20]]);
  l.pass(2);
  l.join(1);
  l.join(2);
  const [i, j] = [1, 2].map((id) => l.q.line.findIndex((m) => m.id === id));
  l.ask(1, Queue.Shove);
  l.ask(2, Queue.Shove);
  l.pass(1.6);
  expect(l.offs().at(-1)!.list![0]).toBe(i! + 1 + j! + 1);
});

test("whoever stands fast sends it back, and the last in line has it", () => {
  const l = line([[1, -22, -18], [2, -22, -20]]);
  l.join(1);
  l.join(2);
  expect(l.alone([1, 2])).toEqual([0, 1]);
  l.ask(2, Queue.Shove);
  l.ask(1, Queue.Brace);
  l.pass(1);
  expect(l.c.of(Queue.Back)).toHaveLength(1);
  expect(l.offs().map((e) => [e.id, e.to])).toEqual([[2, Off.Backwards]]);
  expect(l.q.line[0]!.id).toBe(1);
});

test("nobody has to wait for a friend: somebody behind rolls up their sleeves, and says so first", () => {
  const l = line([[1, -22, -18]]);
  l.pass(12);
  const up = l.c.said.findIndex((e) => e.k === "queue" && e.a === Queue.Sleeves), shove = l.c.said.findIndex((e) => e.k === "queue" && e.a === Queue.Shove);
  expect(up).toBeGreaterThan(-1);
  expect(shove).toBeGreaterThan(up);
  expect(SLEEVES_MS).toBeGreaterThanOrEqual(1000);
  expect(l.offs().length).toBeGreaterThan(0);
});

test("only those are in it who walked up and stood there", () => {
  const l = line([[1, HEAD.x, placeOf(3).y]]);
  l.pass(3);
  // Set down there by the front gate, and has not moved
  expect(l.q.line.some((m) => m.id === 1)).toBe(false);
  l.join(1);
  expect(l.q.line.some((m) => m.id === 1)).toBe(true);
  l.stand(1, HEAD.x + 2, HEAD.y - 3);
  l.pass(0.2);
  expect(l.q.line.some((m) => m.id === 1)).toBe(false);
  l.join(1);
  expect(l.q.line.some((m) => m.id === 1)).toBe(false);
});

test("whoever was in the box is out of it soon, and nobody else goes in meanwhile", () => {
  const l = line([[1, -22, -18]]);
  l.pass(3);
  const first = l.q.line[0]!.id;
  l.join(1);
  l.ask(1, Queue.Shove);
  l.pass(1.2);
  expect(l.offs()[0]).toMatchObject({ id: first, to: Off.Box });
  l.pass(1);
  l.ask(1, Queue.Shove);
  l.pass(1);
  expect(l.offs()).toHaveLength(1);
  l.pass(DUNK_SEC - 1.8);
  expect(l.c.lifted.has(first)).toBe(false);
});

test("everybody is given back: out of season, out of hours, with nobody there, and when the last one goes", () => {
  for (const how of ["season", "hours", "nobody", "emptied"]) {
    const l = line([[1, -22, -18]]);
    l.pass(9);
    expect(l.c.lifted.size + l.c.errands.size).toBeGreaterThan(2);
    if (how === "season") l.on.now = false;
    if (how === "nobody") l.stand(1, 60, 30);
    if (how === "emptied") l.q.emptied();
    else l.pass(14, how === "hours" ? QUEUE_UNTIL + 5 : 600);
    expect([how, l.c.lifted.size, l.c.errands.size, l.q.line.length, l.q.greet()]).toEqual([how, 0, 0, 0, []]);
  }
});

test("somebody who has left is not first in line", () => {
  const l = line([[1, -22, -18]]);
  l.join(1);
  l.q.left(1);
  l.c.people.length = 0;
  expect(l.q.line.some((m) => m.id === 1)).toBe(false);
});

test("out of season there is no queue at the Hakurei Shrine. There never is", () => {
  const o = open(QUEUE_FROM + 60), a = o.join();
  a.put(-22, -18);
  o.pass(8);
  expect(a.heard.some((e) => e.k === "queue")).toBe(false);
  o.room.season = () => Season.NewYear;
  o.pass(8);
  expect(a.heard.filter((e) => e.k === "queue" && e.a === Queue.Line).at(-1)!.list!.length).toBeGreaterThan(1);
});

test("there is room for everybody, and for whoever lands", () => {
  for (let i = 0; i < 12; i++) expect([i, grid.isWalkable(HEAD.x, placeOf(i).y)]).toEqual([i, true]);
  for (const p of [OUT_OF_BOX, MORIYA, WELCOME]) expect(grid.isWalkable(p.x, p.y)).toBe(true);
});
