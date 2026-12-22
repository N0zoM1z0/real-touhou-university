import { describe, expect, test } from "bun:test";
import { Glob } from "bun";
import { plain, sealFor } from "../src/client/seal";

describe("Paper and ink", () => {
  test("every kanji and kana we show is in the bundled font", async () => {
    const have = new Set(await Bun.file("public/content/fonts/charset.txt").text());
    const missing = new Set<string>();
    for (const pattern of ["src/**/*.ts", "public/index.html", "public/content/**/*.json"]) {
      for await (const f of new Glob(pattern).scan(".")) {
        for (const c of (await Bun.file(f).text()).match(/[\u3000-\u30ff\u3400-\u9fff\uff00-\uffef]/g) ?? []) if (!have.has(c)) missing.add(c);
      }
    }
    expect([...missing].join("")).toBe("");
  });

  test("fonts stay under 100 KB", () => {
    expect(Bun.file("public/content/fonts/shippori-400.woff2").size + Bun.file("public/content/fonts/shippori-600.woff2").size).toBeLessThan(100_000);
  });

  test("emoji become seals or disappear; words, music and stars stay", () => {
    expect(sealFor("🕵 A clue")).toBe("異");
    expect(sealFor("A clue")).toBeNull();
    expect(plain("🕵 A clue ☯")).toBe("A clue");
    expect(plain("♪ La la ✦ No. 9")).toBe("♪ La la ✦ No. 9");
    expect(plain("⏱️ Time")).toBe("Time");
    expect(plain("- one\n\n- two")).toBe("- one\n\n- two");
  });
});
