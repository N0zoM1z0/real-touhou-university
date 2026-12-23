import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import path from "node:path";
import {
  CAMPUS_DAY_SEC,
  campusDay,
  campusMinute,
  formatCampusTime,
  goldenAmount,
  nightAmount,
  periodAt,
  PERIODS,
  START_MINUTE,
  sunLean,
} from "../src/shared/campus_clock";
import { generateBunbunmaruStory } from "../src/client/camera_mode";
import { judgeHomeroom } from "../src/client/campus_life";
import { isUnnoticed, noticeTarget } from "../src/client/unnoticed";
import { Dir } from "../src/shared/protocol";
import { smallTalkFor } from "../src/shared/npc";
import { LOCALS, ROUTINES } from "../src/shared/routines";
import { TownRoomEngine } from "../src/shared/room";
import { SKITS, skitsFor } from "../src/shared/skits";

const CONTENT = path.join(import.meta.dir, "../public/content");
const readJson = (p: string) => JSON.parse(readFileSync(path.join(CONTENT, p), "utf8"));
const config = readJson("config.json");
const charIds: Set<string> = new Set(
  [...config.fixedNpcs, ...config.wanderingNpcs].map((n: { dialogue: string }) => n.dialogue.replace(".json", ""))
);
const wanderers: string[] = config.wanderingNpcs.map((n: { dialogue: string }) => n.dialogue.replace(".json", ""));

describe("campus clock", () => {
  test("starts before homeroom and wraps into the next day", () => {
    expect(formatCampusTime(campusMinute(0))).toBe("07:50");
    expect(campusDay(0)).toBe(0);
    const toMidnight = ((1440 - START_MINUTE) / 1440) * CAMPUS_DAY_SEC;
    expect(campusDay(toMidnight - 0.1)).toBe(0);
    expect(campusDay(toMidnight + 0.1)).toBe(1);
    expect(campusMinute(CAMPUS_DAY_SEC)).toBeCloseTo(START_MINUTE, 6);
  });

  test("periods are ordered, start at midnight and cover the day", () => {
    expect(PERIODS[0]!.start).toBe(0);
    for (let i = 1; i < PERIODS.length; i++) expect(PERIODS[i]!.start).toBeGreaterThan(PERIODS[i - 1]!.start);
    expect(periodAt(8 * 60 + 29.9).id).toBe("morning");
    expect(periodAt(8 * 60 + 30).id).toBe("first");
    expect(periodAt(1439.9).id).toBe("night");
  });

  test("daylight is continuous across the whole day, midnight included", () => {
    for (const f of [nightAmount, goldenAmount]) {
      let prev = f(1439.5);
      for (let m = 0; m < 1440; m += 0.5) {
        const v = f(m);
        expect(v).toBeGreaterThanOrEqual(0);
        expect(v).toBeLessThanOrEqual(1);
        expect(Math.abs(v - prev)).toBeLessThan(0.02);
        prev = v;
      }
    }
    expect(nightAmount(12 * 60)).toBe(0);
    expect(nightAmount(0)).toBe(1);
    expect(sunLean(7 * 60)).toBeLessThan(0);
    expect(sunLean(17 * 60)).toBeGreaterThan(0);
  });
});

describe("skits and routines", () => {
  test("every skit can actually happen and has two voices", () => {
    expect(SKITS.length).toBeGreaterThanOrEqual(30);
    for (const s of SKITS) {
      expect(charIds.has(s.a)).toBe(true);
      expect(charIds.has(s.b)).toBe(true);
      expect(s.a).not.toBe(s.b);
      // Two fixed characters never leave their posts, so at least one side has to wander
      expect(wanderers.includes(s.a) || wanderers.includes(s.b)).toBe(true);
      expect(new Set(s.lines.map((l) => l[0])).size).toBe(2);
      for (const [, text] of s.lines) {
        expect(text.length).toBeLessThanOrEqual(110);
        // House rule: English and Japanese only. Kana-free CJK runs would be Chinese.
        const cjk = text.match(/[\u4e00-\u9fff]+/g);
        if (cjk) expect(/[\u3040-\u30ff]/.test(text)).toBe(true);
      }
    }
  });

  test("every wanderer has a routine made of real places and someone to talk to", () => {
    const pois = new Set(config.pois.map((p: { name: string }) => p.name));
    for (const id of wanderers.filter((w: string) => !LOCALS[w])) {
      const r = ROUTINES[id]!;
      expect(r).toBeDefined();
      for (const stop of [...r.classes, ...r.free, ...r.night]) expect(pois.has(stop)).toBe(true);
      expect(SKITS.some((s) => s.a === id || s.b === id)).toBe(true);
    }
  });

  test("nobody gossips about themselves", () => {
    for (const id of charIds) for (let i = 0; i < 60; i++) {
      const line = smallTalkFor(id, () => (i % 2 ? 0.99 : 0.61) * ((i + 1) / 61)).toLowerCase();
      expect(line.includes(id)).toBe(false);
    }
  });

  test("time-limited skits stay in their half of the day", () => {
    expect(skitsFor("mokou", "kaguya", true).every((s) => s.when !== "day")).toBe(true);
    expect(skitsFor("mokou", "kaguya", false).every((s) => s.when !== "night")).toBe(true);
  });

  test("a simulated day plays complete, correctly attributed skits", () => {
    let now = 0;
    const engine = new TownRoomEngine(readJson("world/walkable.json"), config, {}, () => now);
    const said: Array<{ who: string; text: string }> = [];
    const byId = engine.npcSystem.npcs;
    for (let i = 0; i < CAMPUS_DAY_SEC * 15; i++) {
      now += 1000 / 15;
      engine.npcSystem.tick(1 / 15, now, engine.grid, (id, _n, text) => said.push({ who: byId.get(id)!.charId, text }), now);
    }
    const speakerOf = new Map<string, string>();
    for (const s of SKITS) for (const [part, text] of s.lines) speakerOf.set(`${part === "a" ? s.a : s.b}|${text}`, text);
    const skitTexts = new Set(SKITS.flatMap((s) => s.lines.map((l) => l[1])));
    const skitLines = said.filter((l) => skitTexts.has(l.text));
    expect(skitLines.every((l) => speakerOf.has(`${l.who}|${l.text}`))).toBe(true);
    const openings = SKITS.filter((s) => said.some((l) => l.text === s.lines[0]![1])).length;
    const endings = SKITS.filter((s) => said.some((l) => l.text === s.lines[s.lines.length - 1]![1])).length;
    if (process.env.SKIT_STATS) console.log({ said: said.length, skitLines: skitLines.length, openings, endings });
    expect(openings).toBeGreaterThanOrEqual(8);
    // Nothing interrupts them here, so everything that starts must finish (bar one cut off by the end of the run)
    expect(openings - endings).toBeLessThanOrEqual(2);
  });
});

describe("homeroom and Koishi", () => {
  test("the roll: on time near Keine, headbutt when late, once per day", () => {
    const bell = 8 * 60 + 30;
    expect(judgeHomeroom(bell - 1, 1, false)).toBeNull();
    expect(judgeHomeroom(bell + 1, 2, false)).toBe("present");
    expect(judgeHomeroom(bell + 1, 20, false)).toBeNull();
    expect(judgeHomeroom(bell + 30, 2, false)).toBe("late");
    expect(judgeHomeroom(bell + 30, 9, false)).toBeNull();
    expect(judgeHomeroom(bell + 30, 2, true)).toBeNull();
    expect(judgeHomeroom(12 * 60, 1, false)).toBeNull();
  });

  test("Koishi is there until you look, and always on film", () => {
    expect(isUnnoticed("Koishi", true)).toBe(true);
    expect(isUnnoticed("Koishi", false)).toBe(false); // a human player who picked that name
    expect(noticeTarget(3, 0, Dir.Right, false)).toBe(0);
    expect(noticeTarget(3, 0, Dir.Left, false)).toBeGreaterThan(0.5);
    expect(noticeTarget(30, 0, Dir.Left, false)).toBe(0);
    expect(noticeTarget(3, 0, Dir.Right, true)).toBe(1);
  });

  test("the camera catches her even in a crowd", () => {
    const story = generateBunbunmaruStory({
      photographer: "Tester", district: "Misty Lake", weather: "clear", visibleNpcs: ["Sakuya", "Koishi"],
      landmarks: [], transitMode: "foot", recentSpell: "", inInterior: false,
    });
    expect(story.headline).toContain("EXTRA STUDENT");
  });
});

describe("portraits", () => {
  test("every character has an illustration or a pixel scene", async () => {
    const { SCENES } = await import("../src/client/portraits");
    const dir = `${import.meta.dir}/../public/content/dialogues`;
    for (const f of new Bun.Glob("*.json").scanSync(dir)) {
      const d = await Bun.file(`${dir}/${f}`).json();
      expect(Boolean(d.portrait) || f.replace(".json", "") in SCENES).toBe(true);
    }
  });
});
