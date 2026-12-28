import { Answer } from "../../src/shared/hands";
import type { Unit } from "../../src/client/outings";
import type { Campus } from "../../src/client/tty/campus";
import { programs } from "../../src/client/tty/programs";
import { type Io, Shell, Stop } from "../../src/client/tty/shell";
import { disk } from "../../src/client/tty/world";

/** A terminal with nobody in front of it. `keys` are what they would have answered. */
export function tty(keys: Array<string | null> = [], yule = false, units: Unit[] = [], ails: { cirno?: string[]; me?: string[] } = {}, left: number | null = null) {
  const did: string[] = [];
  const houses = [
    { file: "kourindou", name: "Kourindou", x: -7, y: -20, home: true, up: false },
    { file: "izakaya", name: "The Night Sparrow", x: -7, y: -11, home: true, up: false },
  ];
  const campus: Campus = {
    name: () => "Renko", room: () => "outside", at: () => ({ x: 0, y: 0 }),
    people: () => [
      { pid: 9, char: "reimu", name: "Reimu Hakurei", x: 1, y: 1, doing: "standing about", here: true, ails: [] },
      { pid: 18, char: "cirno", name: "Cirno", x: 9, y: 1, doing: ails.cirno?.[0] ?? "being the strongest", here: true, ails: ails.cirno ?? [] },
    ],
    students: () => ["Renko"], day: () => 1, minute: () => 600, moon: () => "plain", white: () => false, yule: () => yule, turn: () => (left === null ? null : { left, year: 2027 }), snow: () => void did.push("snow"),
    places: () => [{ file: "misty-lake-library", name: "Misty Lake Library", x: 10, y: 2 }],
    houses: () => houses,
    wake: (i) => void (did.push(`wake ${i}`), (houses[i]!.up = true)),
    sit: (i) => void (did.push(`sit ${i}`), (houses[i]!.up = false)),
    report: () => void did.push("report"),
    units: () => units, ails: () => ails.me ?? [], crash: () => void did.push("crash"),
    gap: (x, y) => did.push(`gap ${x},${y}`) > 0,
    fireworks: () => {}, television: () => void did.push("television"), shake: () => {}, stopTime: () => {}, weightless: () => did.push("float") > 0,
    unmake: (on) => void did.push(`unmake ${on}`), sky: () => {}, note: () => {},
    who: (n) => (n === "me" ? { to: 0, char: "you", name: "Renko", real: true } : ["reimu", "cirno", "marisa", "mokou"].includes(n) ? { to: -1 - n.length, char: n, name: n, real: false } : null),
    haul: async (p, x, y) => (did.push(`haul ${p.char} ${x},${y}`), Answer.Done), pipe: async (a, b) => (did.push(`pipe ${a.char} ${b.char}`), Answer.Done),
    signal: async (p, n) => (did.push(`signal ${p.char} ${n}`), n === 3 ? Answer.Indoors : Answer.Done), fork: async () => (did.push("fork"), Answer.Done), train: async () => (did.push("train"), Answer.Done),
    mend: () => void did.push("mend"), mutter: (p, t) => void did.push(`${p.char}: ${t}`), hail: (t) => void did.push(`all: ${t}`), typing: () => ["Merry"], haunt: () => void did.push("haunt"),
  };
  let said = "", stop = false, shut = false, ways = 0;
  const io: Io = {
    out: (t) => void (said += t), clear: () => void (said = ""), up: () => {}, cols: () => 60, rows: () => 20, read: () => {}, mux: () => 0,
    // One key after the other, and then whatever gets one out of things
    key: async () => (keys.length > 0 ? keys.shift()! : ["esc", "^x", "n", "q"][ways++ % 4]!), cursor: () => {}, stopped: () => stop, gone: () => false, shut: () => void (shut = true),
    sleep: async () => {
      if (stop) throw new Stop();
    },
    ask: async () => keys.shift() ?? null,
  };
  const d = disk(campus, [...programs(campus, () => d).keys()].filter((k) => /^\w/.test(k)));
  const sh = new Shell(d.root, programs(campus, () => d), io, "student", "/home/student", { HOME: "/home/student", USER: "student", PATH: "/usr/local/bin:/bin" });
  const run = async (line: string) => {
    said = "";
    await sh.line(line);
    return said.replace(/\x1b\[\d+m/g, "");
  };
  return { sh, d, io, did, run, stop: () => (stop = true), isShut: () => shut };
}
