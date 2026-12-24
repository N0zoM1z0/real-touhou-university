import { describe, expect, test } from "bun:test";
import CONFIG from "../public/content/config.json";
import { Answer, byLook, Hand, Hands, haulAt, haulSec, ICE_SEC, NAP_SEC, NOD_SEC, PIPE_SEC, pipeSec, PIPES, TRAIN_SPEED } from "../src/shared/hands";
import { campus, grid, open } from "./campus";

const look = (c: string) => byLook(CONFIG.playableSkins.findIndex((s) => s.id === c));

function set(residents: Array<[string, number, number]>, players: Array<[number, number, number]> = [[1, 0, -6]]) {
  const c = campus(residents, players), h = new Hands(c.field);
  let now = 100_000;
  const pass = (sec: number) => {
    for (let t = 0; t < sec; t += 0.066) h.tick((now += 66) / 1000, now);
  };
  const ask = (a: Hand, more: object = {}, id = 1) => {
    const w = c.people.find((p) => p.id === id)!;
    h.ask(w, { k: "hand", x: w.x, y: w.y, a, ...more }, now / 1000, now);
  };
  const npc = (n: string) => c.npcs.find((r) => r.charId === n)!;
  const heard = (a: Hand) => c.said.filter((e) => e.k === "hand" && e.a === a);
  return { ...c, h, pass, ask, npc, heard, wait: (ms: number) => (now += ms) };
}

describe("a hand by the collar", () => {
  test("puts a resident down on open ground where it was told to, and not before", () => {
    const c = set([["marisa", 3, -6]]);
    c.ask(Hand.Haul, { to: look("marisa"), tx: 20, ty: 0 });
    const [e] = c.heard(Hand.Haul);
    expect(e).toMatchObject({ x: 3, y: -6 });
    expect(grid.isWalkable(e!.tx!, e!.ty!)).toBe(true);
    const all = haulSec(Math.hypot(e!.tx! - 3, e!.ty! + 6));
    c.pass(all - 0.3);
    expect(c.npc("marisa").x).toBe(3);
    expect(c.lifted.has(c.npc("marisa").id)).toBe(true);
    c.pass(0.5);
    expect(c.npc("marisa")).toMatchObject({ x: e!.tx, y: e!.ty });
    expect(c.lifted.size).toBe(0);
  });

  test("a player is told, and moves themself", () => {
    const c = set([], [[1, 0, -6], [2, 4, -6]]);
    c.ask(Hand.Haul, { to: 2, tx: 0, ty: -20 });
    expect(c.heard(Hand.Haul)[0]!.id).toBe(2);
    c.pass(6);
    expect(c.people[1]).toMatchObject({ x: 4, y: -6 });
    // And is left in peace for a while
    c.ask(Hand.Haul, { to: 2, tx: 0, ty: -20 });
    expect(c.heard(Hand.Haul).length).toBe(1);
    // Except by themself
    c.ask(Hand.Haul, { to: 0, tx: 0, ty: -20 }, 2);
    expect(c.heard(Hand.Haul).length).toBe(2);
  });

  test("up, along and down without a jump", () => {
    const a = { x: 0, y: 0 }, b = { x: 30, y: 10 };
    let was = haulAt(a, b, 0);
    expect(was).toEqual({ x: 0, y: 0, z: 0, done: false });
    for (let s = 0; s < 6; s += 0.02) {
      const p = haulAt(a, b, s);
      expect(Math.hypot(p.x - was.x, p.y - was.y)).toBeLessThan(0.7);
      was = p;
    }
    expect(was).toEqual({ x: 30, y: 10, z: 0, done: true });
  });

  test("nonsense is not carried out, and there are only so many orders", () => {
    const c = set([["marisa", 3, -6], ["cirno", 5, -6]]);
    for (const more of [{ to: look("marisa") }, { to: 999, tx: 1, ty: 1 }, { to: null, tx: 1, ty: 1 }]) c.ask(Hand.Haul, more);
    expect(c.said).toEqual([]);
    expect(c.answers.map((e) => e.to)).toEqual([Answer.Lost, Answer.Indoors, Answer.Lost]);
    c.wait(20_000);
    for (let i = 0; i < 12; i++) c.ask(Hand.Kill, { to: look(i & 1 ? "marisa" : "cirno") });
    expect(c.said.length).toBe(2);
    expect(c.answers.at(-1)!.to).toBe(Answer.Tired);
    c.pass(NAP_SEC + 3);
    c.ask(Hand.Kill, { to: look("cirno") });
    expect(c.said.length).toBe(3);
  });
});

describe("bamboo", () => {
  test("whoever it was laid for goes first, and comes out beside the other", () => {
    const c = set([["marisa", 3, -6], ["alice", 20, -6]]);
    c.ask(Hand.Pipe, { to: look("marisa"), tx: look("alice") });
    const [p] = c.heard(Hand.Pipe);
    expect(Math.hypot(p!.tx! - 20, p!.ty! + 6)).toBeLessThan(1.6);
    c.pass(1);
    expect(c.heard(Hand.Go).length).toBe(1);
    c.pass(pipeSec(18) + 0.2);
    expect(Math.hypot(c.npc("marisa").x - p!.tx!, c.npc("marisa").y - p!.ty!)).toBeLessThan(4.5);
    expect(c.said.some((e) => e.k === "fly" && e.id === c.npc("marisa").id)).toBe(true);
  });

  test("anybody may use it, both ways, until it goes", () => {
    const c = set([["marisa", 3, -6], ["alice", 20, -6]]);
    c.ask(Hand.Pipe, { to: look("marisa"), tx: look("alice") });
    c.pass(4);
    const p = c.heard(Hand.Pipe)[0]!, me = c.people[0]!;
    Object.assign(me, { x: p.tx, y: p.ty });
    c.pass(0.2);
    expect(c.heard(Hand.Go).at(-1)).toMatchObject({ id: 1, x: p.tx, tx: p.x });
    Object.assign(me, { x: 0, y: -20 });
    expect(c.h.greet().length).toBe(1);
    c.pass(PIPE_SEC);
    expect(c.h.greet().length).toBe(0);
    const n = c.heard(Hand.Go).length;
    Object.assign(me, { x: p.x, y: p.y });
    c.pass(1);
    expect(c.heard(Hand.Go).length).toBe(n);
  });

  test("not to oneself, and only so many", () => {
    const c = set([["marisa", 3, -6], ["alice", 20, -6]]);
    c.ask(Hand.Pipe, { to: look("marisa"), tx: look("marisa") });
    expect(c.said).toEqual([]);
    for (let i = 0; i < PIPES + 2; i++) {
      c.wait(4000);
      c.ask(Hand.Pipe, { to: look("alice"), tx: 0 });
    }
    expect(c.h.pipes.length).toBe(PIPES);
  });
});

describe("signals", () => {
  test("a nap, a block of ice, and those who do not stay dead", () => {
    const c = set([["marisa", 3, -6], ["cirno", 5, -6], ["mokou", 7, -6]]);
    c.ask(Hand.Kill, { to: look("marisa") });
    c.ask(Hand.Kill, { to: look("cirno"), tx: 9 });
    c.ask(Hand.Kill, { to: look("mokou"), tx: 9 });
    expect(c.lifted.size).toBe(2);
    c.pass(ICE_SEC + 0.3);
    expect(c.lifted.size).toBe(1);
    c.pass(NAP_SEC - ICE_SEC);
    expect(c.lifted.size).toBe(0);
    expect(c.heard(Hand.Kill).map((e) => e.to)).toEqual([15, 9, 9]);
    expect(NOD_SEC).toBeLessThan(4);
  });

  test("Suika forks once at a time", () => {
    const c = set([]);
    c.ask(Hand.Fork);
    c.ask(Hand.Fork);
    expect(c.heard(Hand.Fork).length).toBe(1);
  });
});

describe("the train", () => {
  test("comes from behind, hits everybody once, and nobody lands in the lake", () => {
    const c = set([["marisa", 5, -6], ["cirno", 5, -12]]);
    c.ask(Hand.Train);
    c.ask(Hand.Train);
    expect(c.heard(Hand.Train).length).toBe(1);
    c.pass(1 + 60 / TRAIN_SPEED);
    const hit = c.heard(Hand.Hit);
    expect(hit.map((e) => e.id).sort()).toEqual([1, c.npc("marisa").id]);
    for (const e of hit) expect(grid.isWalkable(Math.round(e.tx!), Math.round(e.ty!))).toBe(true);
  });
});

test("on the real campus, those with a post go back to it", () => {
  const { room, join, pass } = open(12 * 60);
  const a = join();
  const fixed = CONFIG.fixedNpcs.find((n) => n.sprite === "characters/meiling.png") ?? CONFIG.fixedNpcs[0]!;
  const npcs = (room as unknown as { npcSystem: { npcs: Map<number, { name: string; x: number; y: number }>; carried: Map<number, number>; errands: Map<number, unknown> } }).npcSystem;
  const who = [...npcs.npcs.values()].find((n) => n.name === fixed.name)! as { id: number; skinIdx: number; x: number; y: number } & { name: string };
  const home = { x: who.x, y: who.y };
  a.put(fixed.x, fixed.y - 3);
  pass(1);
  a.say({ k: "hand", a: Hand.Haul, to: byLook(who.skinIdx), tx: home.x + 9, ty: home.y - 4 });
  pass(5);
  expect(Math.hypot(who.x - home.x, who.y - home.y)).toBeGreaterThan(3);
  expect(npcs.carried.size).toBe(0);
  pass(60);
  expect(Math.hypot(who.x - home.x, who.y - home.y)).toBeLessThan(1);
  expect(npcs.errands.has(who.id)).toBe(false);
});

test("on the real campus, the glove reaches indoors, unless there is a visitor, and nobody is ever in two places", () => {
  const { room, join, pass } = open(12 * 60);
  const a = join(), b = join();
  const inner = room as unknown as {
    npcSystem: { byChar(c: string): Array<{ id: number; skinIdx: number; absent: boolean; x: number; y: number }> };
    indoorPosts(): Map<string, Array<{ absent: boolean; roomId: string }>>;
    roomSockets: Map<string, Set<unknown>>;
  };
  a.put(0, -6);
  b.put(0, -50);
  pass(2);
  const flan = inner.npcSystem.byChar("flandre")[0]!, posts = () => inner.indoorPosts().get("flandre")!;
  expect(flan.absent).toBe(true);
  const hall = posts().find((n) => !n.absent)!.roomId;
  const ask = () => a.say({ k: "hand", a: Hand.Haul, to: byLook(flan.skinIdx), tx: 3, ty: -6 });
  const said = () => a.heard.filter((e) => e.k === "hand" && e.a === Hand.Answer).at(-1)?.to;
  const was = inner.roomSockets.get(hall);
  inner.roomSockets.set(hall, new Set([{}]));
  ask();
  inner.roomSockets.delete(hall);
  if (was) inner.roomSockets.set(hall, was);
  pass(0.2);
  expect(said()).toBe(Answer.Indoors);
  expect(flan.absent).toBe(true);
  ask();
  pass(0.2);
  expect(said()).toBe(Answer.Done);
  expect(flan.absent).toBe(false);
  expect(posts().every((n) => n.absent)).toBe(true);
  pass(6);
  expect(Math.hypot(flan.x - 3, flan.y + 6)).toBeLessThan(12);
  // And in again when nobody is looking
  a.put(-40, 30);
  pass(80);
  expect(flan.absent).toBe(true);
  expect(posts().filter((n) => !n.absent).length).toBe(1);
});
