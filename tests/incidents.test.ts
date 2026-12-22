import { describe, expect, test } from "bun:test";
import config from "../public/content/config.json";
import { duelCard, SUSPECTS, weeklyIncident, weekOf, WITNESSES, type Suspect } from "../src/shared/incidents";
import { FPS, runReplay } from "../src/shared/spellcard";
import { solve } from "./solver";

const weeks = Array.from({ length: 600 }, (_, i) => 2900 + i);
const fits = (x: Suspect, c: Suspect) => x.hat === c.hat && x.hair === c.hair && x.feral === c.feral;

describe("weekly incident", () => {
  test("weeks turn over on Monday, UTC", () => {
    const monday = Date.UTC(2026, 11, 21);
    expect(weekOf(monday)).toBe(weekOf(monday - 1) + 1);
    expect(weekOf(monday + 7 * 86_400_000 - 1)).toBe(weekOf(monday));
  });

  test("all five clues together leave exactly one suspect, every week", () => {
    for (const w of weeks) {
      const inc = weeklyIncident(w);
      const culprit = inc.suspects.find((x) => x.id === inc.culprit)!;
      const cleared = inc.clues.flatMap((c) => (c.kind === "witness" && c.clears ? [c.clears] : []));
      expect(new Set(inc.suspects.map((x) => x.id)).size).toBe(6);
      expect(inc.clues.length).toBe(5);
      expect(cleared).not.toContain(inc.culprit);
      expect(inc.suspects.filter((x) => fits(x, culprit) && !cleared.includes(x.id)).map((x) => x.id)).toEqual([inc.culprit]);
    }
  });

  test("looks alone settle it only for the two suspects who look like nobody else", () => {
    for (const w of weeks) {
      const inc = weeklyIncident(w);
      const culprit = inc.suspects.find((x) => x.id === inc.culprit)!;
      if (culprit.hair === "dark") continue;
      expect(inc.suspects.filter((x) => fits(x, culprit)).length).toBeGreaterThan(1);
    }
  });

  test("the same week is the same case, and neighbours differ", () => {
    for (const w of weeks) {
      const [a, b] = [weeklyIncident(w), weeklyIncident(w + 1)];
      expect(weeklyIncident(w)).toEqual(a);
      expect(a.title).not.toBe(b.title);
      expect(a.culprit).not.toBe(b.culprit);
    }
    expect(new Set(weeks.map((w) => weeklyIncident(w).culprit)).size).toBe(SUSPECTS.length);
  });

  test("every place and witness exists on campus", () => {
    const pois = new Set(config.pois.map((p) => p.name));
    const posts = new Set(config.fixedNpcs.map((n) => n.id));
    for (const w of WITNESSES) {
      expect(pois.has(w.place)).toBe(true);
      expect(posts.has(`npc_${w.id}`)).toBe(true);
    }
    for (const w of weeks.slice(0, 20)) expect(pois.has(weeklyIncident(w).scene)).toBe(true);
  });
});

describe("duels", () => {
  for (const x of SUSPECTS) {
    test(`${x.name}'s card can be cleared, but not by standing still`, () => {
      const card = duelCard(x.id);
      const replay = solve(card, 45) ?? solve(card, 80, 4);
      expect(replay).not.toBeNull();
      expect(runReplay(card, replay!).cleared).toBe(true);
      expect(runReplay(card, new Uint8Array(card.duration * FPS)).cleared).toBe(false);
    });
  }
});
