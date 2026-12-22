import { describe, expect, test } from "bun:test";
import config from "../public/content/config.json";
import { districtBlend, hourMix, pitch, ROOTS, THEMES } from "../src/client/campus_music";

describe("campus score", () => {
  test("every district has a theme of its own", () => {
    expect(THEMES.map((t) => t.district).sort()).toEqual(config.districts.map((d) => d.name).sort());
    expect(new Set(THEMES.map((t) => t.voice)).size).toBe(THEMES.length);
    expect(new Set(THEMES.map((t) => JSON.stringify(t.phrases))).size).toBe(THEMES.length);
  });

  test("all phrases are eight eighths, start on a note and stay in A minor", () => {
    const scale = new Set([9, 11, 0, 2, 4, 5, 7]);
    for (const t of THEMES) for (const p of [...Object.values(t.phrases), t.arp]) {
      expect(p.length).toBe(8);
      expect(p[0]!).toBeLessThan(90);
      for (let bar = 0; bar < 8; bar++) for (const n of p) if (n < 90) {
        const pc = pitch(bar, n) % 12;
        expect(scale.has(pc) || (bar === 7 && pc === 8)).toBe(true);
      }
    }
  });

  test("chords are built on their roots, with G sharp on the dominant", () => {
    ROOTS.forEach((r, bar) => expect(pitch(bar, 0)).toBe(r));
    expect([0, 2, 4].map((s) => pitch(7, s) % 12)).toEqual([4, 8, 11]);
    expect([0, 2, 4].map((s) => pitch(2, s) % 12)).toEqual([9, 0, 4]);
  });

  test("blends sum to one, are pure deep inside and mixed at a border", () => {
    for (let x = -42; x <= 48; x += 3) for (let y = -30; y <= 28; y += 3) {
      expect(districtBlend(config.districts, x, y).reduce((a, b) => a + b, 0)).toBeCloseTo(1, 6);
    }
    expect(Math.max(...districtBlend(config.districts, -26, -16))).toBe(1);
    expect(districtBlend(config.districts, -12.5, -14).filter((w) => w > 0.2).length).toBe(2);
  });

  test("the band sleeps at the witching hour and is loudest during clubs", () => {
    expect(hourMix(60).lead).toBe(0);
    expect(hourMix(60).drum).toBe(0);
    for (let m = 0; m < 1440; m += 10) expect(hourMix(m).lead + hourMix(m).drum).toBeLessThanOrEqual(hourMix(960).lead + hourMix(960).drum);
  });
});
