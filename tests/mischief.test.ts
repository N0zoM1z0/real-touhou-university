import { describe, expect, test } from "bun:test";
import config from "../public/content/config.json";
import { composeFrontPage, DEEDS, LOST_PROPERTY, REMEDIAL, reimuOnDonations, WONDERS } from "../src/client/mischief_text";

describe("small mischief", () => {
  test("every deed makes the front page, once or many times, and fits the layout", () => {
    for (const d of DEEDS) for (const n of [1, 2, 7]) {
      const p = composeFrontPage("Hana", { [d]: n }, 123);
      expect(p.headline.length).toBeLessThan(64);
      expect(p.subhead.length).toBeLessThan(150);
      expect(JSON.stringify(p)).not.toMatch(/undefined|NaN/);
    }
    expect(new Set(DEEDS.map((d) => composeFrontPage("Hana", { [d]: 1 }, 1).headline)).size).toBe(DEEDS.length);
  });

  test("a busy day leads with the biggest scandal; a quiet day is suspicious", () => {
    const busy = composeFrontPage("Hana", Object.fromEntries(DEEDS.map((d) => [d, 2])), 1);
    expect(busy.headline).toContain("DETECTIVE");
    expect(busy.colLeft).toContain("ALSO TODAY");
    expect(composeFrontPage("Hana", {}, 1).headline).toContain("NOTHING");
  });

  test("only the ⑨ answer passes Cirno's class", () => {
    for (const q of REMEDIAL) q.options.forEach((o, i) => expect(o.includes("⑨")).toBe(i === q.right));
  });

  test("Reimu warms up with every tier", () => {
    const tiers = [0, 1, 3, 9, 25, 100].map(reimuOnDonations);
    expect(new Set(tiers).size).toBe(tiers.length);
  });

  test("lost property has one right answer each; there are six wonders, at real places", () => {
    expect(LOST_PROPERTY.length).toBe(9);
    for (const it of LOST_PROPERTY) {
      expect(new Set(it.options).size).toBe(3);
      // His ability gives him the name and the purpose; only the use escapes him
      expect(it.claim).toMatch(/^(This is an?|These are) \*[^*]+\*, for /);
    }
    expect(WONDERS.length).toBe(6);
    const places = new Set(config.pois.map((p) => p.name));
    for (const w of WONDERS) expect(places.has(w.place)).toBe(true);
  });
});
