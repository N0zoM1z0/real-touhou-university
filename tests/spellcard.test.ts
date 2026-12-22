import { describe, expect, test } from "bun:test";
import {
  atanT, cleanText, decodeCard, decodeReplay, decodeThesis, encodeCard, encodeReplay, encodeThesis, FPS, INPUT_CODES,
  judgeThesis, makeEmitter, MAX_BULLETS, PARAM_RANGE, PRESETS, randomCard, runReplay, SpellSim, type SpellCard,
} from "../src/shared/spellcard";

function lcg(seed: number): () => number {
  let s = seed >>> 0;
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
}

/** Receding-horizon player: hold each move for a few frames, look ahead, prefer survival then room to breathe. */
function solve(card: SpellCard, horizon: number, hold = 6): Uint8Array | null {
  const real = new SpellSim(card);
  const look = new SpellSim(card);
  const out = new Uint8Array(real.total);
  while (!real.over) {
    let best = 0;
    let bestScore = -Infinity;
    for (let code = 0; code < INPUT_CODES; code++) {
      if (code === 9) continue;
      look.copyFrom(real);
      let f = 0;
      for (; f < horizon && !look.over; f++) look.step(f < hold * 2 ? code : code >= 9 ? 9 : 0);
      const survived = look.hit ? f : horizon;
      const room = -Math.abs(look.px - 144) * 0.02 - Math.abs(look.py - 330) * 0.03 - (look.graze - real.graze) * 0.05;
      const score = survived * 10 + room;
      if (score > bestScore) { bestScore = score; best = code; }
    }
    for (let i = 0; i < hold && !real.over; i++) { out[real.frame] = best; real.step(best); }
  }
  return real.cleared ? out : null;
}

describe("spell-card codec", () => {
  test("round-trips every reference card and 300 random ones", () => {
    const rnd = lcg(9);
    for (const c of [...PRESETS.map((p) => p.card), ...Array.from({ length: 300 }, () => randomCard("Cirno ⑨", 3, rnd))]) {
      const s = encodeCard(c);
      expect(/^[A-Za-z0-9_-]+$/.test(s)).toBe(true);
      expect(decodeCard(s)).toEqual(c);
    }
  });

  test("rejects damaged, truncated and hostile links without throwing", () => {
    const good = encodeCard(PRESETS[0]!.card);
    expect(decodeCard(good.slice(0, -3))).toBeNull();
    let rejected = 0;
    for (let i = 0; i < good.length; i++) if (!decodeCard(good.slice(0, i) + (good[i] === "A" ? "B" : "A") + good.slice(i + 1))) rejected++;
    expect(rejected).toBeGreaterThanOrEqual(good.length - 1);
    const rnd = lcg(4);
    for (let i = 0; i < 2000; i++) {
      const junk = Array.from({ length: Math.floor(rnd() * 200) }, () => String.fromCharCode(33 + Math.floor(rnd() * 90))).join("");
      expect(() => decodeThesis(junk)).not.toThrow();
    }
    expect(decodeCard("A".repeat(100_000))).toBeNull();
  });

  test("text is flattened and never splits a character", () => {
    expect(cleanText("  a\n\u202eb\u0000  c ", 40)).toBe("a b c");
    expect(cleanText("弾幕弾幕", 7)).toBe("弾幕");
  });

  test("replays round-trip and cap their length", () => {
    const r = Uint8Array.from({ length: 1200 }, (_, i) => Math.floor(i / 300) * 3);
    expect(decodeReplay(encodeReplay(r))).toEqual(r);
    expect(decodeReplay(encodeReplay(new Uint8Array(41 * FPS)))).toBeNull();
    expect(decodeReplay(encodeReplay([INPUT_CODES]))).toBeNull();
  });
});

describe("spell-card simulator", () => {
  test("atan approximation is good to a fraction of a table step", () => {
    for (let i = 0; i < 720; i++) {
      const a = (i / 720) * Math.PI * 2;
      let d = Math.abs(atanT(Math.sin(a), Math.cos(a)) - (a / (Math.PI * 2)) * 4096);
      d = Math.min(d % 4096, 4096 - (d % 4096));
      expect(d).toBeLessThan(0.5);
    }
  });

  test("aimed shots reach a still player from either side, mirrored or not", () => {
    for (const mirror of [0, 1]) for (const offset of [-20, 0, 20]) {
      const sim = new SpellSim({ ...PRESETS[0]!.card, emitters: [makeEmitter({ shape: 2, count: 1, spin: 0, offset, mirror })] });
      while (!sim.over) sim.step(0);
      expect(sim.hit).toBe(true);
    }
  });

  test("the bullet cap holds under the most extreme card the format allows", () => {
    const max = Object.fromEntries(PARAM_RANGE.map(([k, , hi]) => [k, hi]));
    const e = makeEmitter({ ...max, shape: 0, interval: 4, speed: 10, accel: 0, start: 0 });
    const sim = new SpellSim({ name: "x", author: "y", skin: 0, duration: 40, climax: 100, seed: 0, emitters: [e, e, e, e] }, false);
    const t0 = performance.now();
    while (!sim.over) sim.step(0);
    expect(sim.peak).toBe(MAX_BULLETS);
    // Opening a hostile link must not hang the page
    expect(performance.now() - t0).toBeLessThan(1500);
  });

  test("previews and copies agree with the original run", () => {
    const a = new SpellSim(PRESETS[4]!.card, false);
    for (let i = 0; i < 400; i++) a.step(0);
    const b = new SpellSim(PRESETS[4]!.card, false);
    b.copyFrom(a);
    for (let i = 0; i < 300; i++) { a.step(0); b.step(0); }
    expect(b.n).toBe(a.n);
    expect(Array.from(b.x.subarray(0, b.n))).toEqual(Array.from(a.x.subarray(0, a.n)));
  });
});

describe("theses", () => {
  for (const p of PRESETS) {
    test.concurrent(`"${p.card.name}" can be cleared, and the link proves it`, async () => {
      const replay = solve(p.card, 45) ?? solve(p.card, 80, 4);
      expect(replay).not.toBeNull();
      const link = encodeThesis(p.card, replay);
      const back = decodeThesis(link)!;
      expect(back.replay).toEqual(replay!);
      expect(back.graze).toBe(runReplay(p.card, replay!).graze);
      if (process.env.CARD_STATS) {
        const v = judgeThesis(p.card, back.graze);
        console.log(p.card.name, { link: link.length, graze: back.graze, marks: v.panel.map((x) => x.score), grade: v.grade });
      }
    });
  }

  test("standing still does not clear any reference card, and a forged proof is dropped", () => {
    for (const p of PRESETS) {
      const idle = new Uint8Array(p.card.duration * FPS);
      expect(runReplay(p.card, idle).cleared).toBe(false);
      expect(decodeThesis(encodeThesis(p.card, idle))!.replay).toBeNull();
    }
  });

  test("an empty card is not a thesis", () => {
    const lazy = { ...PRESETS[0]!.card, emitters: [makeEmitter({ count: 1, interval: 120, shape: 1, spin: 90 })] };
    expect(runReplay(lazy, new Uint8Array(lazy.duration * FPS)).cleared).toBe(false);
  });

  test("marks are stable and use the whole scale", () => {
    const c = PRESETS[1]!.card;
    expect(judgeThesis(c, 50)).toEqual(judgeThesis(c, 50));
    const dull = { ...c, climax: 0, emitters: [makeEmitter({ spin: 0, count: 6, interval: 90 })] };
    expect(judgeThesis(dull, 0).average).toBeLessThan(judgeThesis(c, 80).average);
  });
});
