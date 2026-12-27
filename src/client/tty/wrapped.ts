/** What is packed, posted, or on its way (`wrapped.ts`). */
import type { Campus } from "./campus";
import { base, dir, type File, file, join, kidsOf, may, textOf } from "./files";
import { blue, clockLabel, dim, gold, green, red, violet } from "./say";
import type { Call, Program } from "./shell";
import { copy, shut } from "./tools";

const PAINTS = [red, gold, blue, violet];
const NAMES: Readonly<Record<string, string>> = { "": "tar", z: "gzip", j: "bzip2", J: "xz" };

const no = (c: Call, text: string, code = 2): number => (c.err(`tar: ${text}\n`), code);

/** It really does it, for whoever remembers the letters. */
export const tar: Program = async (c) => {
  const first = c.args[0] ?? "", rest = c.args.slice(1);
  if (first === "--help" || first === "") return no(c, "You must specify one of the '-ctx' options. You have ten seconds. Mystia is holding the bomb");
  const how = first.replace(/^-+/, ""), verb = [...how].find((k) => "ctx".includes(k)), loud = how.includes("v"), press = [...how].find((k) => "zjJ".includes(k)) ?? "";
  if (!verb || /[^ctxzjJvfa]/.test(how)) return no(c, `invalid option -- '${how}'. Nobody has ever got these right the first time`);
  if (!how.includes("f")) return no(c, verb === "c" ? "Refusing to write archive contents to terminal (missing -f option?)" : "Refusing to read archive contents from terminal (missing -f option?)");
  const name = rest.shift();
  if (!name) return no(c, "option requires an argument -- 'f'");
  const { level } = c;
  if (verb === "c") {
    if (rest.length === 0) return no(c, "Cowardly refusing to create an empty archive. Reimu does it every New Year, with the donation box");
    const kids = new Map<string, File>();
    for (const n of rest) {
      const f = c.sh.at(n, level);
      if (typeof f === "string") return no(c, `${n}: Cannot stat: ${f}`);
      if (f.kind !== "dir" && !may(f, level.user, 4)) return no(c, `${n}: Cannot open: Permission denied`);
      if (loud) c.out(`${n}\n`);
      if (shut(f, level.user)) c.err(`tar: ${n}: Cannot open some of it: Permission denied\n`);
      kids.set(base(join(level.cwd, n)).replace(/^\/$/, "root"), copy(f, level.user, level.user));
    }
    if (join(level.cwd, name) === "/dev/null") return 0;
    const bad = c.sh.put(join(level.cwd, name), { ...file(noise(name, press), level.user), pack: { how: press, kids } }, level);
    return bad ? no(c, `${name}: Cannot open: ${bad}`) : 0;
  }
  const f = c.sh.at(name, level);
  if (typeof f === "string") return no(c, `${name}: Cannot open: ${f}`);
  if (!f.pack || f.pack.one || !"zjJ".includes(f.pack.how)) return no(c, "This does not look like a tar archive. It looks like you have woken it up");
  if (press && press !== f.pack.how) {
    c.err(`${NAMES[press]}: stdin: not in ${NAMES[press]} format\n`);
    return no(c, "Child returned status 1. (file says what it is. x and f alone will do, too)");
  }
  const list = (kids: Map<string, File>, pad: string): void => {
    for (const [k, v] of kids) {
      c.out(`${pad}${k}${v.kind === "dir" ? "/" : ""}\n`);
      if (v.kind === "dir") list(kidsOf(v), `${pad}${k}/`);
    }
  };
  if (verb === "t") return list(f.pack.kids, ""), 0;
  const to = rest[0] === "-C" && rest[1] ? join(level.cwd, rest[1]) : level.cwd;
  if (loud) list(f.pack.kids, "");
  for (const [k, v] of f.pack.kids) {
    const bad = c.sh.put(join(to, k), copy(v, level.user), level);
    if (bad) return no(c, `${k}: Cannot open: ${bad}`);
  }
  return 0;
};

export function noise(name: string, how: string): string {
  let h = name.length * 7919 + how.length;
  return `${{ z: "\x1f\x8b\x08", j: "BZh91AY", J: "\xfd7zXZ" }[how] ?? "ustar"} ${Array.from({ length: 180 }, () => String.fromCharCode(33 + ((h = (h * 1103515245 + 12345) & 0x7fffffff) >> 16) % 90)).join("")}\n`;
}
export const packed = (name: string, how: string, kids: Record<string, File>): File => ({ ...file(noise(name, how), "student"), pack: { how, kids: new Map(Object.entries(kids)) } });

// ── Three days a year ──

/** On the mat, on the morning. */
export const present = (): File => packed("present", "z", {
  "present.tar.bz2": packed("present2", "j", {
    "present.tar.xz": packed("present3", "J", {
      "READ-THIS-BEFORE-SHAKING": file("Marisa wrapped it. She says that this is how one wraps things where she comes from: again, and again, and then once more.\n", "student"),
      present: dir({
        "to-you.txt": file("To whoever has read the manual page of tar,\n\nThere are nine of you. This is for all nine.\nIt is not much. It is the weather.\n\n  ./shake-me\n\n  -- Genjii (by dictation. Flippers, you know)\n", "student"),
        socks: file("A pair. One of them is in /lost+found and is damp.\n", "student"),
        "shake-me": { ...file("", "student", 0o644), prog: "(snow", text: "#!/bin/sh\necho 'It rattles, and stays as it is. It is waiting to be allowed to.'\n" },
      }, "student"),
    }),
  }),
});

const LETTERS: ReadonlyArray<[string, string]> = [
  ["cirno", "Dear Sannta\nI want\n 1. to be the stronggest\n 2. I alredy am so somthing else\n 9. ice cream\nI was good 9 times. that is all of them\n"],
  ["remilia", "To the gentleman with the chimney permit.\nI am told that you enter any house without being asked. Kindly explain how. I have had to be asked for five hundred years.\nA pony.\n  R. Scarlet\n"],
  ["flandre", "something that doesnt break\n\n(or two of something that does)\n"],
  ["reimu", "I run a shrine of a different company, so this is awkward.\nCoins. Any coins.\n"],
  ["marisa", "no need to bring anything, ze. just tell me where you keep the rest\n"],
  ["sakuya", "Nine seconds to myself. I can arrange the rest of the day around them.\n"],
  ["meiling", "One (1) nap, uninterrupted. If you find me asleep, that is a coincidence.\n"],
  ["keine", "That everybody hands in the homework. I am aware that you do presents and not miracles.\n"],
  ["chen", "A box. It does not matter what is in it. It does not have to be a big box. I will be in it.\n"],
  ["yukari", "Winter off. Oh, I have that already. Then I shall have yours.\n"],
];
/** The first that fits. */
const REPLIES: ReadonlyArray<[RegExp, string]> = [
  [/bug|compile|segfault|crash|build|deploy/i, "It is a missing semicolon, or it is DNS. One of those is under your pillow.\n"],
  [/sleep|nap|rest|tired/i, "Granted. Close the terminal first. Yes, this one.\n"],
  [/vim?\b|emacs/i, "I bring presents. I do not take sides.\n"],
  [/love|girlfriend|boyfriend|friend/i, "I cannot wrap those. But there are people out there on the grass, and one of them has just looked this way.\n"],
  [/money|rich|coin|gpu|ram\b/i, "Reimu wrote first. You are number two on the list.\n"],
  [/peace|world/i, "Every year somebody asks for that. I carry it all the way round, and nobody signs for it. I shall try again tonight.\n"],
  [/cat|neko|nya/i, "There is one in a box behind the bus stop. It says it is a shikigami. Good luck.\n"],
  [/root|sudo/i, "Being on the nice list is not the same as being on the sudoers list. Reimu keeps the other one.\n"],
  [/snow/i, "Look outside.\n"],
];
const ANY = ["I have read it twice. It is on the sleigh. The sleigh is slow.\n", "I had to look that up. We do not stock it. I have put in something round instead.\n", "That is the nicest handwriting I have seen today, and it is a monospace font.\n"];
const READ_MS = 25_000;

/** The letter-box. Whoever writes is written to. */
export function post(campus: Campus): { box: File; see(now: number): void } {
  const seen = new Map<File, number>(), kids = new Map<string, File>([["README", file("One letter each, please. He reads slowly, and he does read them.\nThe answer comes back into the same box.\n")]]);
  for (const [who, text] of LETTERS) kids.set(who, file(text, who));
  return {
    box: { ...dir({}, "root", 0o1777), kids },
    see: (now) => {
      for (const [k, f] of [...kids]) {
        if (f.owner !== "student" || f.kind !== "file" || kids.has(`re-${k}`)) continue;
        const text = textOf(f), since = seen.get(f);
        if (!text.trim()) continue;
        if (since === undefined) seen.set(f, now);
        else if (now - since > READ_MS) {
          seen.delete(f);
          kids.set(`re-${k}`, file(`${campus.name()},\n\n${REPLIES.find(([re]) => re.test(text))?.[1] ?? ANY[text.length % ANY.length]!}\n  -- G., over the lake, ${clockLabel(campus.minute())}\n`, "genjii"));
          if (/snow/i.test(text)) campus.snow();
          campus.note(`Something heavy and slow lands on the roof, thinks, and leaves again. re-${k} is in the letter-box.`);
        }
      }
    },
  };
}

/** The one at the end of `tree`. */
export async function lights(c: Call): Promise<void> {
  const rows = 9, H = "o*O@";
  const seed = (n: number): number => {
    const v = Math.sin(n * 47.3) * 1375.5;
    return v - Math.floor(v);
  };
  c.io.read(["q"]);
  try {
    for (let t = 0; t < 90; t++) {
      const out = [`${" ".repeat(rows + 3)}${t % 6 < 3 ? gold("*") : red("*")}`];
      for (let y = 0; y < rows; y++) {
        let l = " ".repeat(rows + 3 - Math.ceil(y * 0.9));
        for (let x = 0; x < Math.ceil(y * 0.9) * 2 + 1; x++) {
          const n = y * 31 + x, hung = seed(n) < 0.24;
          l += hung && Math.floor(t / 5 + seed(n + 3) * 4) % 3 ? PAINTS[Math.floor(seed(n + 7) * 4)]!(H[n % 4]!) : green(hung ? "." : y % 3 === 2 ? "^" : "/\\"[x % 2]!);
        }
        out.push(l);
      }
      out.push(`${" ".repeat(rows + 2)}|9|`, dim("   (Nitori: all of it is on one wire. If one goes out, touch NOTHING.)"));
      if (t > 0) c.io.up(out.length);
      c.io.out(`${out.join("\n")}\n`);
      if (await c.io.key(150) !== null) break;
    }
  } finally {
    c.io.read(null);
  }
}

/** Another thing that `sl` could have been. */
export async function sleigh(c: Call, over: () => void): Promise<void> {
  const W = c.io.cols(), art = ["                       ___        ", "  \\|/                 (   )__     ", "  (o_o)______________ |     |_)   ", " /(_____)~ ~ ~ ~ ~ ~ \\_________/  ", "  ^^  ^^             =========/   "].map((l) => [...l].reverse().map((ch) => ({ "/": "\\", "\\": "/", "(": ")", ")": "(" }[ch] ?? ch)).join("").replace("|     |", "|goods|")), wide = art[0]!.length;
  let gone = false;
  c.io.cursor(false);
  try {
    // He will not be hurried
    for (let x = -wide; x < W + 2; x++) {
      const drift = Array.from({ length: 8 }, (_, y) => Array.from({ length: W }, (_, i) => ((i * 7 + y * 13 - Math.floor(x / 2)) % 29 === 0 ? "." : " ")).join(""));
      const out = drift.map((l, y) => {
        const a = art[y - 2];
        if (!a) return dim(l);
        const s = Math.max(0, x);
        return `${dim(l.slice(0, s))}${gold((x < 0 ? a.slice(-x) : a).slice(0, W - s))}${dim(l.slice(Math.min(W, x + wide)))}`;
      });
      c.io.clear();
      c.io.out(`${out.join("\n")}\n`);
      if (!gone && x + wide >= W) {
        gone = true;
        over();
      }
      await c.io.sleep(70);
    }
  } finally {
    c.io.cursor(true);
  }
  c.out(dim("You meant sleigh.\n"));
}
