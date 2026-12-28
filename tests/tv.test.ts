import { describe, expect, test } from "bun:test";
import { DEEDS, PEOPLE, THROWN } from "../src/client/tv/lines";
import { along, Channel, direct, DWELL_MS, KNOCKS, NEWS_MS, stage, turned } from "../src/client/tv/programme";
import { DISGUISE_BASE, type ToyEvent } from "../src/shared/toys";
import { FRAME_MS, IDLE_MS, KNOCK_REST_MS, letters, pack, SEE, TAP_REST_MS, Television, THROW_REST_MS, Tv, TV_REACH, TV_SET, unpack, WITHIN_MS } from "../src/shared/tv";
import REAL_CONFIG from "../public/content/config.json";
import { campus, grid, open } from "./campus";

const look = (x: number, y: number) => ({ k: "tv" as const, x, y, a: Tv.Look });
const of = (list: ToyEvent[], a: Tv) => list.filter((e) => e.k === "tv" && e.a === a);
const ids = (e: ToyEvent) => unpack(e.list ?? []).map((p) => p.id);

function set(players: Array<[number, number, number]>, residents: Array<[string, number, number]> = []) {
  const h = campus(residents, players);
  return { h, tv: new Television(h.field), me: h.people[0]! };
}

describe("the set", () => {
  test("stands where one can walk up to it", () => {
    expect(grid.isWalkable(TV_SET.x, TV_SET.y)).toBe(true);
    expect([-1, 1].some((d) => grid.isWalkable(TV_SET.x + d, TV_SET.y)) && TV_REACH > 1).toBe(true);
  });

  test("what is sent comes back as it was", () => {
    const sent = pack([{ id: 4097, skinIdx: 3, x: -12.5, y: 7.25, dir: 2, under: 3 }, { id: 5, skinIdx: DISGUISE_BASE, under: 7, x: 1, y: -20 }], new Set([4097]), new Set([5]));
    expect(unpack(sent)).toEqual([
      { id: 4097, skin: 3, x: -12.5, y: 7.25, dir: 2, player: true, within: false },
      { id: 5, skin: DISGUISE_BASE, under: 7, x: 1, y: -20, dir: 0, player: false, within: true },
    ]);
    expect(unpack([1, 2, 3])).toEqual([]);
  });

  test("whoever watches is told who is there, and everybody there is looked at", () => {
    const { h, tv, me } = set([[4097, -6, -23]], [["cirno", 20, 10], ["reimu", -30, 15]]);
    tv.ask(me, look(19, 10), 1000);
    tv.tick(1000);
    const [frame] = of(h.answers, Tv.Frame), [roster] = of(h.answers, Tv.Roster);
    expect(ids(frame!)).toEqual([100]);
    expect(ids(roster!).sort()).toEqual([100, 101, 4097]);
    expect(of(h.said, Tv.Eye)).toMatchObject([{ id: 4097, x: 19, y: 10 }]);
    h.answers.length = 0;
    tv.tick(1000 + FRAME_MS - 1);
    expect(h.answers).toEqual([]);
    tv.tick(1000 + FRAME_MS);
    expect(of(h.answers, Tv.Frame)).toHaveLength(1);
    expect(of(h.answers, Tv.Roster)).toHaveLength(0);
  });

  test("goes quiet when it is switched off, and when whoever had it on has gone", () => {
    const { h, tv, me } = set([[1, 0, 0]]);
    tv.ask(me, look(0, 0), 1000);
    tv.ask(me, { k: "tv", x: 0, y: 0, a: Tv.Off }, 1100);
    tv.tick(1200);
    expect([tv.watchers, h.answers.length]).toEqual([0, 0]);
    tv.ask(me, look(0, 0), 2000);
    tv.tick(2000 + IDLE_MS + 1);
    expect(tv.watchers).toBe(0);
    tv.ask(me, look(0, 0), 9000);
    tv.left(1);
    expect(tv.watchers).toBe(0);
  });

  test("takes no nonsense for a place to look", () => {
    const { tv, me } = set([[1, 0, 0]]);
    for (const [x, y] of [[NaN, 0], [0, Infinity], [1e9, 0], ["4", 0]] as const) tv.ask(me, look(x as number, y as number), 1000);
    expect(tv.watchers).toBe(0);
  });

  test("an eye can be hit from under it, and not too often", () => {
    const { h, tv, me } = set([[1, 0, 0], [2, 3, 0], [3, 40, 0]]);
    tv.ask(me, look(0, 0), 1000);
    const at = (i: number, now: number) => tv.ask(h.people[i]!, { k: "tv", x: 0, y: 0, a: Tv.Throw, to: 1 }, now);
    at(2, 2000);
    expect(of(h.answers, Tv.Splat)).toHaveLength(0);
    at(1, 2000);
    at(1, 2000 + THROW_REST_MS - 1);
    expect(of(h.answers, Tv.Splat)).toMatchObject([{ id: 2 }]);
  });

  test("a knock is heard where one is looking, by the knocker who is looking", () => {
    const { h, tv, me } = set([[1, 0, 0], [2, 0, 0]]);
    const knock = (w: typeof me, x: number, now: number) => tv.ask(w, { k: "tv", x, y: 0, a: Tv.Knock }, now);
    tv.ask(me, look(20, 0), 1000);
    knock(h.people[1]!, 20, 1000);
    knock(me, 20 + SEE.x + 1, 1000);
    expect(of(h.said, Tv.Knock)).toHaveLength(0);
    knock(me, 21, 1000);
    knock(me, 21, 1000 + KNOCK_REST_MS - 1);
    expect(of(h.said, Tv.Knock)).toMatchObject([{ x: 21, y: 0 }]);
  });

  test("during hide and seek nobody who plays is shown to anybody else", () => {
    const { h, tv, me } = set([[1, 0, 0], [2, 2, 0]], [["cirno", 1, 1]]);
    tv.shy = () => true;
    tv.ask(me, look(0, 0), 1000);
    tv.tick(1000);
    for (const e of h.answers) expect(ids(e).sort()).toEqual([1, 100]);
    h.answers.length = 0;
    tv.saw("fly", h.people[1]!);
    expect(h.answers).toEqual([]);
  });

  test("hears of mischief, and of nothing that is anybody's business", () => {
    const { h, tv, me } = set([[1, 0, 0], [2, 30, 0]]);
    tv.ask(me, look(0, 0), 1000);
    tv.saw("mind", h.people[1]!);
    tv.saw("tty", h.people[1]!);
    expect(h.answers).toEqual([]);
    tv.saw("spell", h.people[1]!);
    expect(of(h.answers, Tv.Saw)).toMatchObject([{ id: 2, list: letters("spell") }]);
  });
});

describe("climbing in", () => {
  const ask = (a: Tv, to?: number) => ({ k: "tv" as const, x: 0, y: 0, a, to });
  /** One at the set with it on, one far off. */
  function inside() {
    const s = set([[1, TV_SET.x, TV_SET.y - 1], [2, 30, 0]], [["cirno", TV_SET.x + 1, TV_SET.y - 1], ["reimu", 30, 1]]);
    s.tv.ask(s.me, look(TV_SET.x, TV_SET.y), 1000);
    s.tv.ask(s.me, ask(Tv.In), 1000);
    return s;
  }

  test("is through the big set, with it on, and not while anybody counts", () => {
    const { h, tv, me } = set([[1, TV_SET.x, TV_SET.y - 1], [2, 30, 0]]);
    tv.ask(me, ask(Tv.In), 1000);
    tv.ask(h.people[1]!, look(30, 0), 1000);
    tv.ask(h.people[1]!, ask(Tv.In), 1000);
    tv.shy = () => true;
    tv.ask(me, look(0, 0), 1000);
    tv.ask(me, ask(Tv.In), 1000);
    expect(tv.insiders).toBe(0);
    tv.shy = () => false;
    tv.ask(me, ask(Tv.In), 1100);
    expect([tv.insiders, of(h.said, Tv.Within).map((e) => e.id)]).toEqual([1, [1]]);
  });

  test("whoever is near is told over and over, and whoever watches sees it", () => {
    const { h, tv } = inside();
    tv.tick(1000 + WITHIN_MS);
    expect(of(h.said, Tv.Within)).toHaveLength(2);
    h.people[0]!.x += 3;
    tv.tick(1000 + 2 * WITHIN_MS);
    expect(of(h.said, Tv.Within).at(-1)).toMatchObject({ x: TV_SET.x + 3 });
    tv.ask(h.people[1]!, look(TV_SET.x, TV_SET.y), 2000);
    tv.tick(2200);
    expect(unpack(of(h.answers, Tv.Frame).at(-1)!.list!).find((p) => p.id === 1)!.within).toBe(true);
  });

  test("one can touch whoever is at arm's length, and not all the time", () => {
    const { h, tv, me } = inside();
    tv.ask(me, ask(Tv.Tap, 101), 2000);
    tv.ask(me, ask(Tv.Tap, 1), 2000);
    tv.ask(h.people[1]!, ask(Tv.Tap, 101), 2000);
    expect(of(h.said, Tv.Tap)).toHaveLength(0);
    tv.ask(me, ask(Tv.Tap, 100), 2000);
    tv.ask(me, ask(Tv.Tap, 100), 2000 + TAP_REST_MS - 1);
    expect(of(h.said, Tv.Tap)).toMatchObject([{ id: 1, to: 100, x: TV_SET.x + 1 }]);
  });

  test("everybody is given back: on asking, on going indoors, on hiding and seeking, on leaving", () => {
    const asked = inside();
    asked.tv.ask(asked.me, ask(Tv.Out), 2000);
    expect([asked.tv.insiders, of(asked.h.said, Tv.Out).length]).toEqual([0, 1]);
    const indoors = inside();
    indoors.h.people.splice(0, 1);
    indoors.tv.tick(2000);
    expect([indoors.tv.insiders, of(indoors.h.answers, Tv.Out).length]).toEqual([0, 1]);
    const seek = inside();
    seek.tv.shy = () => true;
    seek.tv.tick(2000);
    expect([seek.tv.insiders, of(seek.h.said, Tv.Out).length]).toEqual([0, 1]);
    const gone = inside();
    gone.tv.left(1);
    expect(gone.tv.insiders).toBe(0);
    const all = inside();
    all.tv.emptied();
    expect(all.tv.insiders).toBe(0);
  });

  test("a wave reaches whoever is looking, from under the eye", () => {
    const { h, tv, me } = set([[1, 0, 0], [2, 3, 0], [3, 40, 0]]);
    tv.ask(me, look(0, 0), 1000);
    tv.ask(h.people[2]!, ask(Tv.Wave, 1), 2000);
    expect(of(h.said, Tv.Wave)).toHaveLength(0);
    tv.ask(h.people[1]!, ask(Tv.Wave, 1), 2000);
    expect(of(h.said, Tv.Wave)).toMatchObject([{ id: 2 }]);
    expect(of(h.answers, Tv.Saw)).toMatchObject([{ id: 2, list: letters("wave") }]);
  });
});

describe("in a real room", () => {
  test("in a disguise one is still oneself on the other channel", () => {
    const r = open(12 * 60);
    const a = r.join(), b = r.join();
    b.put(20, 9);
    b.send({ t: "meta", skinIdx: 5 });
    b.send({ t: "meta", skinIdx: DISGUISE_BASE });
    a.say({ k: "tv", a: Tv.Look, x: 20, y: 9 });
    r.pass(1);
    const seen = unpack(of(a.heard, Tv.Frame).at(-1)!.list!).find((p) => p.id === b.s.id)!;
    expect(seen).toMatchObject({ skin: DISGUISE_BASE, under: 5 });
  });

  test("it can be watched from indoors, and nothing a player says is carried", () => {
    const r = open(12 * 60);
    const a = r.join(), b = r.join();
    b.put(20, 9);
    a.put(-7, -22);
    a.send({ t: "enter", buildingId: "bldg_kourindou" });
    r.pass(1);
    expect(a.s.roomId).toBe("kourindou");
    a.say({ a: Tv.Look, k: "tv", x: 20, y: 9 });
    r.pass(1);
    b.chat("a secret, between me and the grass");
    r.pass(1);
    expect(of(a.heard, Tv.Frame).some((e) => ids(e).includes(b.s.id))).toBe(true);
    const words = a.heard.filter((e) => e.k === "tv" && e.a === Tv.Heard).map((e) => String.fromCodePoint(...e.list!));
    expect(words.join(" ")).not.toContain("secret");
    // And whoever is under it is told that it is there
    expect(of(b.heard, Tv.Eye).length).toBeGreaterThan(0);
    a.say({ k: "tv", a: Tv.Off });
    r.pass(0.5);
    a.heard.length = 0;
    r.pass(1);
    expect(of(a.heard, Tv.Frame)).toEqual([]);
  });
});

describe("what is on", () => {
  const who = (id: number) => ({ id, skin: 0, x: 0, y: 0, dir: 0, player: false, within: false });
  const roster = [who(1), who(2), who(3)];

  test("the knob goes round, past the empty one, and does not come to the last", () => {
    expect([turned(Channel.Live), turned(Channel.Inside), turned(Channel.Nothing), turned(Channel.Outside)]).toEqual([Channel.Inside, Channel.Nothing, Channel.Live, Channel.Live]);
    expect(KNOCKS).toBeGreaterThan(1);
  });

  test("it stays a while with somebody, goes on, and every fifth is whoever watches", () => {
    let shot = direct(0, roster, [], 1, null, 0)!;
    expect(shot.id).toBe(2);
    expect(direct(DWELL_MS - 1, roster, [], 1, shot, 1)).toBe(shot);
    shot = direct(DWELL_MS, roster, [], 1, shot, 1)!;
    expect(shot.id).toBe(3);
    expect(direct(2 * DWELL_MS, roster, [], 1, shot, 2)!.id).toBe(2);
    expect(direct(2 * DWELL_MS, roster, [], 1, shot, 4)!.id).toBe(1);
    expect(direct(0, [], [], 1, null, 0)).toBeNull();
  });

  test("whatever has just happened comes first", () => {
    const was = direct(0, roster, [], 1, null, 0)!;
    const news = [{ id: 3, at: 3000, line: "Three is in the air" }];
    expect(direct(3100, roster, news, 1, was, 1)).toMatchObject({ id: 3, line: "Three is in the air" });
    expect(direct(3000 + NEWS_MS, roster, news, 1, was, 1)).toBe(was);
    expect(direct(3100, [who(1), who(2)], news, 1, was, 1)).toBe(was);
  });

  test("one can go along them by hand", () => {
    expect([along(roster, 1, 1), along(roster, 3, 1), along(roster, 1, -1), along(roster, 99, 1), along([], 7, 1)]).toEqual([2, 1, 3, 1, 7]);
  });

  test("on the other channel time stops now and then, and late at night they look", () => {
    const at = (minute: number) => Array.from({ length: 600 }, (_, i) => stage(i * 250, minute));
    expect(at(12 * 60).some((s) => s.stopped)).toBe(true);
    expect(at(12 * 60).some((s) => s.stare || s.late)).toBe(false);
    expect(at(23 * 60).some((s) => s.stare)).toBe(true);
    expect(at(23 * 60).some((s) => s.stare && s.stopped)).toBe(false);
  });

  test("has something on every resident, and on every deed it reports", () => {
    const residents = REAL_CONFIG.playableSkins.map((s) => s.id);
    expect(Object.keys(PEOPLE).sort()).toEqual([...residents].sort());
    for (const p of Object.values(PEOPLE)) expect(p.news.length > 0 && p.inside.length > 1).toBe(true);
    for (const id of Object.keys(THROWN)) expect(residents).toContain(id);
    for (const line of Object.values(DEEDS)) expect(line).toContain("{who}");
  });
});
