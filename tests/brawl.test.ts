import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { TownGrid } from "../src/shared/grid";
import { COOL_MS, HotPotato, Spud, type SpudBody } from "../src/shared/potato";
import { packRam } from "../src/shared/ram";
import { BOUT_MS, CALL_MS, RING, ringNear, Sumo, SumoReferee } from "../src/shared/sumo";
import { TownRoomEngine } from "../src/shared/room";
import { Ride } from "../src/shared/rides";

const DT = 0.066;

function ring(resident = 0) {
  const people = new Map<number, { x: number; y: number }>([[1, { x: -1, y: 0 }], [2, { x: 1, y: 0 }]]);
  const told: Array<[Sumo, number, number]> = [];
  const rams: Array<[number, number, number]> = [];
  const ref = new SumoReferee({
    at: (id) => people.get(id) ?? null,
    open: () => true,
    enlist: () => true,
    resident: (id) => id === resident,
    place: (id, x, y) => void people.set(id, { x, y }),
    dismiss: () => {},
    ram: (by, _to, vx, vy) => void rams.push([by, vx, vy]),
    tell: (phase, a, b) => void told.push([phase, a, b]),
  });
  let now = 1000;
  const run = (ms: number, each?: () => void) => {
    for (const end = now + ms; now < end; ) {
      now += DT * 1000;
      each?.();
      ref.tick(now, DT);
    }
  };
  const quarrel = () => [1, 2, 3].map(() => ref.bumped(1, 2, (now += 900)));
  return { people, told, rams, ref, run, quarrel, now: () => now };
}

describe("Nokotta!", () => {
  test("three bumps in a row are an argument, three in a day are not", () => {
    const r = ring();
    for (let i = 0; i < 5; i++) expect(r.ref.bumped(1, 2, i * 8000)).toBe(false);
    const s = ring();
    expect(s.quarrel()).toEqual([false, false, true]);
    expect(s.told).toEqual([[Sumo.Call, 1, 2]]);
  });

  test("first out loses, walking out beforehand is only a no, and nobody going is Suika's turn", () => {
    const lose = ring();
    lose.quarrel();
    lose.run(CALL_MS + 200);
    expect(lose.ref.engaged(1, 2)).toBe(true);
    lose.people.set(2, { x: RING + 1, y: 0 });
    lose.run(200);
    expect(lose.told.at(-1)).toEqual([Sumo.Out, 2, 1]);

    const no = ring();
    no.quarrel();
    no.people.set(1, { x: -9, y: 0 });
    no.run(CALL_MS + 200);
    expect(no.told.at(-1)![0]).toBe(Sumo.Off);

    const draw = ring();
    draw.quarrel();
    draw.run(CALL_MS + BOUT_MS + 400);
    expect(draw.told.at(-1)![0]).toBe(Sumo.Draw);

    const gone = ring();
    gone.quarrel();
    gone.run(CALL_MS + 200);
    gone.people.delete(1);
    gone.run(200);
    expect(gone.told.at(-1)).toEqual([Sumo.Out, 1, 2]);
  });

  test("a resident pushes back, stays in the ring by themselves, and can be pushed out of it", () => {
    const r = ring(2);
    r.quarrel();
    r.run(CALL_MS + 5000);
    expect(r.rams.length).toBeGreaterThan(1);
    expect(r.ref.phase).toBe(Sumo.Go);
    let shoves = 0;
    r.run(8000, () => {
      const [p, q] = [r.people.get(1)!, r.people.get(2)!];
      const d = Math.hypot(q.x - p.x, q.y - p.y) || 1;
      // Walking after them, and charging whenever we have our breath back
      if (d > 0.7) {
        p.x += ((q.x - p.x) / d) * 3.9 * DT;
        p.y += ((q.y - p.y) / d) * 3.9 * DT;
      }
      if (d < 1 && ++shoves % 12 === 1) r.ref.shoved(((q.x - p.x) / d) * 7.8, ((q.y - p.y) / d) * 7.8);
    });
    expect(r.told.at(-1)).toEqual([Sumo.Out, 2, 1]);
  });

  test("there is room for a ring near most places, and never on a wall", () => {
    const grid = new TownGrid(REAL_WORLD as never);
    const open = (x: number, y: number) => grid.isWalkable(x, y);
    let found = 0;
    for (const [x, y] of [[-20, -6], [0, -20], [12, 11], [-33, 4], [28, 14]] as const) {
      const at = ringNear(x, y, open);
      if (!at) continue;
      found++;
      for (let a = 0; a < 6.3; a += 0.2) expect(open(Math.round(at.x + Math.cos(a) * 2), Math.round(at.y + Math.sin(a) * 2))).toBe(true);
    }
    expect(found).toBeGreaterThan(2);
  });

  test("on the real campus, a resident who has been run over three times takes it up", () => {
    let now = 50_000;
    const room = new TownRoomEngine(REAL_WORLD as never, REAL_CONFIG as never, {}, () => now);
    const sock = { sendText: () => {}, sendBinary: () => true, close: () => {} };
    const me = room.onOpen(sock as never);
    room.tick(DT);
    const npc = [...room.npcSystem.npcs.values()].find((n) => room.npcSystem.isFree(n) && ringNear(n.x, n.y, (x, y) => room.grid.isWalkable(x, y)))!;
    me.ride = Ride.Scooter;
    for (let i = 0; i < 3; i++) {
      me.x = npc.x + 1;
      me.y = npc.y;
      room.onMessage(sock as never, JSON.stringify({ t: "play", k: "ram", x: 0, y: 0, to: npc.id, a: packRam(-6, 0) }));
      now += 900;
      room.tick(DT);
    }
    expect(room.npcSystem.carried.has(npc.id)).toBe(true);
    // And goes back to their day when nobody turns up for it
    for (let i = 0; i < 90; i++) {
      now += 66;
      me.x = npc.x + 30;
      room.tick(DT);
    }
    expect(room.npcSystem.carried.has(npc.id)).toBe(false);
    expect(room.grid.isWalkable(npc.x, npc.y)).toBe(true);
  });
});

describe("Hot potato", () => {
  function game(...people: SpudBody[]) {
    const told: Array<[Spud, number, number]> = [];
    const sent: number[] = [];
    const at = new Map(people.map((p) => [p.id, p]));
    const spud = new HotPotato({
      at: (id) => at.get(id) ?? null,
      around: () => [...at.values()],
      send: (id) => void sent.push(id),
      dismiss: () => {},
      tell: (phase, holder, from) => void (phase !== Spud.Still && told.push([phase, holder, from])),
    });
    return { spud, told, sent, at };
  }
  const body = (id: number, x: number, who = "", resident = who !== ""): SpudBody => ({ id, x, y: 0, who, resident });

  test("passes on a touch, not straight back, and belongs to whoever has it when it cools", () => {
    const g = game(body(1, 0), body(2, 9));
    expect(g.spud.take(1, 0)).toBe(true);
    expect(g.spud.take(2, 10)).toBe(false);
    g.spud.tick(2000);
    g.at.get(2)!.x = 1;
    g.spud.tick(2100);
    g.spud.tick(3300);
    expect(g.told).toEqual([[Spud.Take, 1, 0], [Spud.Pass, 2, 1]]);
    g.spud.tick(6000);
    expect(g.told.at(-1)).toEqual([Spud.Pass, 1, 2]);
    g.at.get(2)!.x = 9;
    g.spud.tick(COOL_MS);
    expect(g.told.at(-1)).toEqual([Spud.Eaten, 1, 2]);
    expect(g.spud.about).toBe(false);
  });

  test("residents run after somebody with it; Mokou does not notice; Yuyuko ends it", () => {
    const g = game(body(1, 0), body(7, 1, "sanae"));
    g.spud.take(1, 0);
    g.spud.tick(1500);
    g.at.get(1)!.x = 6;
    g.spud.tick(5200);
    expect(g.sent).toContain(7);

    const m = game(body(1, 0), body(7, 1, "mokou"));
    m.spud.take(1, 0);
    for (let t = 1500; t <= COOL_MS; t += 500) m.spud.tick(t);
    expect(m.told.at(-1)).toEqual([Spud.Eaten, 7, 1]);

    const y = game(body(1, 0), body(7, 1, "yuyuko"));
    y.spud.take(1, 0);
    y.spud.tick(1500);
    expect(y.told.at(-1)![0]).toBe(Spud.Gone);
    expect(y.spud.about).toBe(false);
  });
});
