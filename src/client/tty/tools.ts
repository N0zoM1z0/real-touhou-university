/** Programs that do to text what they do everywhere else (`tools.ts`). */
import { base, dir, type File, file, glob, join, kidsOf, look, may, modeText, newMode, parent, SUID, textOf } from "./files";
import { blue, dim, green } from "./say";
import type { Call, Program } from "./shell";
import { USERS } from "./world";

export const linesOf = (t: string): string[] => (t === "" ? [] : t.replace(/\n$/, "").split("\n"));

/** Flags, and what is left. `with`: those that are followed by a value. */
export function flags(args: string[], withValue = ""): { has: Set<string>; val: Map<string, string>; rest: string[] } {
  const has = new Set<string>(), val = new Map<string, string>(), rest: string[] = [];
  for (let i = 0; i < args.length; i++) {
    const a = args[i]!;
    if (a === "--") {
      rest.push(...args.slice(i + 1));
      break;
    }
    if (a.startsWith("--")) has.add(a.slice(2));
    else if (a.length > 1 && a[0] === "-" && !/^-\d+$/.test(a)) {
      for (let k = 1; k < a.length; k++) {
        const f = a[k]!;
        has.add(f);
        if (!withValue.includes(f)) continue;
        val.set(f, a.slice(k + 1) || (args[++i] ?? ""));
        break;
      }
    } else if (/^-\d+$/.test(a)) val.set("n", a.slice(1));
    else rest.push(a);
  }
  return { has, val, rest };
}

/** What is piped in, or in the files that were named. Null: something was wrong, and it has been said. */
export function input(c: Call, names: string[]): string | null {
  if (names.length === 0) {
    if (c.stdin === null) c.err(`${c.name}: nothing was piped in, and the kappa took away the keyboard's end of file\n`);
    return c.stdin;
  }
  let out = "", bad = false;
  for (const n of names) {
    const t = n === "-" ? (c.stdin ?? "") : c.sh.read(n, c.level);
    if (t instanceof Error) {
      c.err(`${c.name}: ${n}: ${t.message}\n`);
      bad = true;
    } else out += t;
  }
  return bad && out === "" ? null : out;
}

/** A program that reads everything, and says something about it. */
const over = (withValue: string, f: (text: string, o: ReturnType<typeof flags>, c: Call) => string | number): Program => (c) => {
  const o = flags(c.args, withValue);
  const t = input(c, o.rest);
  if (t === null) return 1;
  const out = f(t, o, c);
  if (typeof out === "number") return out;
  c.out(out);
};
const ends = (l: string[]): string => (l.length > 0 ? `${l.join("\n")}\n` : "");

function regex(c: Call, text: string, how = ""): RegExp | null {
  try {
    return new RegExp(text, how);
  } catch {
    c.err(`${c.name}: Invalid regular expression. Patchouli would like a word\n`);
    return null;
  }
}

const listed = (f: File, all: boolean): Array<[string, File]> => [...kidsOf(f)].filter(([k, v]) => !v.unlisted && (all || !k.startsWith("."))).sort(([a], [b]) => (a < b ? -1 : 1));
const paint = (name: string, f: File): string => (f.kind === "dir" ? blue(name) : f.mode & 0o111 ? green(name) : name);

function walk(c: Call, path: string, f: File, see: (path: string, f: File) => void, deep = 0): void {
  see(path, f);
  if (f.kind !== "dir" || deep > 8) return;
  if (!may(f, c.level.user, 5) || !may(f, c.level.user, 4)) return c.err(`${c.name}: '${path}': Permission denied\n`);
  for (const [k, v] of listed(f, true)) walk(c, path === "/" ? `/${k}` : `${path}/${k}`, v, see, deep + 1);
}

const why = (c: Call, name: string, reason: string): number => (c.err(`${c.name}: ${name}: ${reason}\n`), 1);

function ls(c: Call): number {
  const { has, rest } = flags(c.args);
  const all = has.has("a") || has.has("A"), long = has.has("l");
  let code = 0;
  const show = (l: Array<[string, File]>) => {
    if (long) for (const [k, f] of l) c.out(`${modeText(f)} ${f.owner.padEnd(9)} ${String(f.kind === "file" ? Math.max(9, textOf(f).length) : 9).padStart(5)}  ${c.tty ? paint(k, f) : k}\n`);
    else if (!c.tty || has.has("1")) for (const [k] of l) c.out(`${k}\n`);
    else {
      const w = Math.max(8, ...l.map(([k]) => k.length)) + 2, across = Math.max(1, Math.floor(58 / w));
      for (let i = 0; i < l.length; i += across) c.out(`${l.slice(i, i + across).map(([k, f]) => paint(k, f) + " ".repeat(w - k.length)).join("").trimEnd()}\n`);
    }
  };
  const names = rest.length > 0 ? rest : ["."];
  const single: Array<[string, File]> = [];
  for (const n of names) {
    const f = c.sh.at(n, c.level);
    if (typeof f === "string") {
      c.err(`ls: cannot access '${n}': ${f}\n`);
      code = 2;
    } else if (f.kind !== "dir" || has.has("d")) single.push([n, f]);
  }
  show(single);
  for (const n of names) {
    const f = c.sh.at(n, c.level);
    if (typeof f === "string" || f.kind !== "dir" || has.has("d")) continue;
    if (!may(f, c.level.user, 4)) {
      code = why(c, n, "Permission denied. It is a private directory, in both senses");
      continue;
    }
    if (names.length > 1) c.out(`${n}:\n`);
    show([...(has.has("a") ? ([[".", f], ["..", f]] as Array<[string, File]>) : []), ...listed(f, all)]);
  }
  return code;
}

function find(c: Call): number {
  let i = 0;
  const from: string[] = [];
  while (i < c.args.length && !/^[-!(]/.test(c.args[i]!)) from.push(c.args[i++]!);
  const tests: Array<(p: string, f: File) => boolean> = [];
  for (; i < c.args.length; i++) {
    const t = c.args[i]!, v = c.args[i + 1] ?? "";
    if (t === "-name" || t === "-iname") tests.push((p) => glob(t === "-iname" ? v.toLowerCase() : v).test(t === "-iname" ? base(p).toLowerCase() : base(p)));
    else if (t === "-type") tests.push((_, f) => (v === "d" ? f.kind === "dir" : v === "c" ? f.kind === "dev" : f.kind === "file"));
    else if (t === "-user") tests.push((_, f) => f.owner === v);
    else if (t === "-perm") {
      const want = /^[-/]?[0-7]+$/.test(v) ? parseInt(v.replace(/^[-/]/, ""), 8) : (newMode(0, v.replace(/^[-/]/, "")) ?? 0);
      tests.push((_, f) => (/^[-/]/.test(v) ? (f.mode & want) === want : f.mode === want));
    } else if (t === "-writable") {
      tests.push((_, f) => may(f, c.level.user, 2));
      continue;
    } else if (t === "-print" || t === "-ls") continue;
    else return why(c, t, "unknown predicate. Ask Nazrin, she finds things for a living");
    i++;
  }
  for (const n of from.length > 0 ? from : ["."]) {
    const f = c.sh.at(n, c.level);
    if (typeof f === "string") {
      why(c, `'${n}'`, f);
      continue;
    }
    walk(c, n, f, (p, g) => {
      if (tests.every((t) => t(p, g))) c.out(`${p}\n`);
    });
  }
  return 0;
}

/** A copy that can be changed without the first one noticing. */
export const copy = (f: File, owner: string): File => (f.kind === "dir" ? { ...dir({}, owner, f.mode & 0o777), kids: new Map([...kidsOf(f)].map(([k, v]) => [k, copy(v, owner)])) } : { kind: "file", mode: f.mode & 0o777, owner, text: textOf(f), prog: f.prog, size: f.size, pack: f.pack });

function into(c: Call, to: string, from: string): string {
  const f = c.sh.at(to, c.level);
  return join(c.level.cwd, typeof f !== "string" && f.kind === "dir" ? `${to}/${base(from)}` : to);
}

function test(c: Call): number {
  const a = c.args.filter((x, i) => !(x === "]" && i === c.args.length - 1));
  const not = a[0] === "!";
  if (not) a.shift();
  const f = a.length === 2 ? c.sh.at(a[1]!, c.level) : "";
  const real = typeof f !== "string" ? f : null;
  const [x = "", o = "", y = ""] = a;
  const yes = a.length === 0 ? false : a.length === 1 ? x !== "" : a.length === 2
    ? x === "-e" ? real !== null : x === "-f" ? real?.kind === "file" : x === "-d" ? real?.kind === "dir" : x === "-x" ? Boolean(real && may(real, c.level.user, 1)) : x === "-r" ? Boolean(real && may(real, c.level.user, 4)) : x === "-w" ? Boolean(real && may(real, c.level.user, 2)) : x === "-u" ? Boolean(real && real.mode & SUID) : x === "-z" ? o === "" : o !== ""
    : o === "=" || o === "==" ? x === y : o === "!=" ? x !== y : o === "-eq" ? +x === +y : o === "-ne" ? +x !== +y : o === "-lt" ? +x < +y : o === "-gt" ? +x > +y : o === "-le" ? +x <= +y : o === "-ge" ? +x >= +y : false;
  return yes !== not ? 0 : 1;
}

const unescape_ = (s: string): string => s.replace(/\\(n|t|\\|e|033|x1b)/g, (_, k: string) => (k === "n" ? "\n" : k === "t" ? "\t" : k === "\\" ? "\\" : "\x1b"));

/** `a-z` and friends, written out. */
const range = (s: string): string[] => [...unescape_(s).replace(/(.)-(.)/g, (_, a: string, b: string) => {
  let out = "";
  for (let i = a.charCodeAt(0); i <= Math.min(b.charCodeAt(0), a.charCodeAt(0) + 300); i++) out += String.fromCharCode(i);
  return out;
})];

export const TOOLS: Readonly<Record<string, Program>> = {
  ls,
  find,
  "[": test,
  test,
  cat: over("", (t, o) => (o.has.has("n") ? ends(linesOf(t).map((l, i) => `${String(i + 1).padStart(4)}  ${l}`)) : t)),
  tac: over("", (t) => ends(linesOf(t).reverse())),
  rev: over("", (t) => ends(linesOf(t).map((l) => [...l].reverse().join("")))),
  nl: over("", (t) => ends(linesOf(t).map((l, i) => `${String(i + 1).padStart(4)}  ${l}`))),
  head: over("nc", (t, o) => (o.val.has("c") ? t.slice(0, Number(o.val.get("c"))) : ends(linesOf(t).slice(0, Number(o.val.get("n") ?? 10))))),
  uniq: over("", (t, o) => {
    const out: Array<[string, number]> = [];
    for (const l of linesOf(t)) if (out[out.length - 1]?.[0] === l) out[out.length - 1]![1]++;
    else out.push([l, 1]);
    return ends(out.filter(([, n]) => !o.has.has("d") || n > 1).map(([l, n]) => (o.has.has("c") ? `${String(n).padStart(4)} ${l}` : l)));
  }),
  sort: over("kt", (t, o) => {
    const k = Math.max(0, parseInt(o.val.get("k") ?? "0", 10) - 1), by = (l: string) => (o.val.has("k") ? (l.trim().split(o.val.get("t") || /\s+/)[k] ?? "") : l);
    const big = (s: string) => (parseFloat(s) || 0) * 1024 ** Math.max(0, "BKMGTPE".indexOf(/^-?[\d.]+([KMGTPE])/.exec(s)?.[1] ?? "B"));
    const l = linesOf(t).sort((a, b) => (o.has.has("h") ? big(by(a)) - big(by(b)) : o.has.has("n") ? (parseFloat(by(a)) || 0) - (parseFloat(by(b)) || 0) : by(a) < by(b) ? -1 : by(a) > by(b) ? 1 : 0));
    if (o.has.has("r")) l.reverse();
    return ends(o.has.has("u") ? [...new Set(l)] : l);
  }),
  wc: over("", (t, o) => {
    const n = [linesOf(t).length, t.split(/\s+/).filter(Boolean).length, t.length], pick = ["l", "w", "c"].map((k, i) => (o.has.has(k) ? n[i]! : -1)).filter((x) => x >= 0);
    return `${(pick.length > 0 ? pick : n).join(" ")}${o.rest.length === 1 ? ` ${o.rest[0]}` : ""}\n`;
  }),
  cut: over("dfc", (t, o) => {
    const [a, b] = (o.val.get("f") ?? o.val.get("c") ?? "1").split("-"), from = Number(a || 1) - 1, to = b === undefined ? from + 1 : b === "" ? Infinity : Number(b);
    return ends(linesOf(t).map((l) => (o.val.has("c") ? l.slice(from, to) : l.split(o.val.get("d") ?? "\t").slice(from, to).join(o.val.get("d") ?? "\t"))));
  }),
  strings: over("", (t) => ends(t.split(/[^\x20-\x7e]+/).filter((s) => s.trim().length > 3))),
  base64: over("", (t, o, c) => {
    try {
      const bytes = o.has.has("d") ? Uint8Array.from(atob(t.replace(/\s/g, "")), (ch) => ch.charCodeAt(0)) : new TextEncoder().encode(t);
      return o.has.has("d") ? new TextDecoder().decode(bytes) : `${btoa(String.fromCharCode(...bytes.slice(0, 60_000)))}\n`;
    } catch {
      return why(c, "input", "that was never base64. It is more of an alto");
    }
  }),
  tail: async (c) => {
    const o = flags(c.args, "n"), t = input(c, o.rest);
    if (t === null) return 1;
    c.out(ends(linesOf(t).slice(-Number(o.val.get("n") ?? 10))));
    let was = t;
    while (o.has.has("f") && c.tty) {
      await c.io.sleep(700);
      const now = input(c, o.rest) ?? was;
      const a = linesOf(was), b = linesOf(now).filter((l) => !a.includes(l));
      if (b.length > 0) c.out(ends(b));
      was = now;
    }
  },
  tr: (c) => {
    const o = flags(c.args);
    if (c.stdin === null) return why(c, "input", "give it something with a pipe");
    const a = range(o.rest[0] ?? ""), b = range(o.rest[1] ?? "");
    c.out([...c.stdin].map((ch) => {
      const i = a.indexOf(ch);
      return i < 0 ? ch : o.has.has("d") ? "" : (b[Math.min(i, b.length - 1)] ?? ch);
    }).join(""));
  },
  sed: (c) => {
    const o = flags(c.args.filter((a) => a !== "-e")), [how, ...names] = o.rest;
    const m = /^s(.)(.*)$/s.exec(how ?? ""), parts = m ? m[2]!.split(m[1]!) : [];
    const p = /^(\d+)(?:,(\d+))?([pd])$/.exec(how ?? "");
    const t = input(c, names);
    if (t === null) return 1;
    if (p) {
      const from = Number(p[1]), to = Number(p[2] ?? p[1]);
      c.out(ends(linesOf(t).filter((_, i) => (i + 1 >= from && i + 1 <= to) === (p[3] === "p"))));
      return;
    }
    if (parts.length < 3) return why(c, "-e", `unknown command: \`${how ?? ""}'. It only knows s/this/that/, and is proud of it`);
    const re = regex(c, parts[0]!, parts[2]!.replace(/[^gi]/g, ""));
    if (!re) return 1;
    c.out(ends(linesOf(t).map((l) => l.replace(re, parts[1]!.replace(/\\(\d)/g, "$$$1").replace(/&/g, "$$&")))));
  },
  awk: (c) => {
    const o = flags(c.args, "F"), [how = "", ...names] = o.rest;
    const m = /^\s*(?:\/(.*)\/)?\s*\{\s*print\s*(.*?)\s*\}\s*$/.exec(how);
    if (!m) return why(c, "program", "too clever. This one only prints");
    const t = input(c, names), re = m[1] ? regex(c, m[1]) : null;
    if (t === null || (m[1] && !re)) return 1;
    c.out(ends(linesOf(t).filter((l) => !re || re.test(l)).map((l, i) => {
      const f = l.trim().split(o.val.get("F") || /\s+/);
      return m[2] ? m[2].split(",").map((e) => e.trim()).map((e) => (e === "$0" ? l : e === "NR" ? String(i + 1) : e === "$NF" ? (f[f.length - 1] ?? "") : /^\$\d+$/.test(e) ? (f[Number(e.slice(1)) - 1] ?? "") : e.replace(/^"|"$/g, ""))).join(" ") : l;
    })));
  },
  grep: (c) => {
    const o = flags(c.args, "e"), names = [...o.rest], what = o.val.get("e") ?? names.shift();
    if (what === undefined) return why(c, "pattern", "looking for nothing in particular? Koishi is that way");
    const re = regex(c, o.has.has("F") ? what.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") : what, o.has.has("i") ? "i" : "");
    if (!re) return 2;
    let hits = 0;
    const search = (t: string, name: string) => {
      const found = linesOf(t).map((l, i) => [l, i] as const).filter(([l]) => re.test(l) !== o.has.has("v"));
      hits += found.length;
      if (o.has.has("q")) return;
      if (o.has.has("l")) return void (found.length > 0 && c.out(`${name}\n`));
      if (o.has.has("c")) return c.out(`${name ? `${name}:` : ""}${found.length}\n`);
      for (const [l, i] of found) c.out(`${name ? `${dim(name)}:` : ""}${o.has.has("n") ? `${i + 1}:` : ""}${c.tty && !o.has.has("v") ? l.replace(re, (s) => (s ? `\x1b[31m${s}\x1b[0m` : s)) : l}\n`);
    };
    if (o.has.has("r") || o.has.has("R")) {
      for (const n of names.length > 0 ? names : ["."]) {
        const f = c.sh.at(n, c.level);
        if (typeof f === "string") why(c, n, f);
        else walk(c, n, f, (p, g) => {
          if (g.kind === "file" && !g.prog) {
            if (may(g, c.level.user, 4)) search(textOf(g), p);
            else c.err(`grep: ${p}: Permission denied\n`);
          }
        });
      }
    } else if (names.length > 1) for (const n of names) {
      const t = input(c, [n]);
      if (t !== null) search(t, n);
    } else {
      const t = input(c, names);
      if (t === null) return 2;
      search(t, "");
    }
    return hits > 0 ? 0 : 1;
  },
  echo: (c) => {
    const o = c.args[0] === "-n" || c.args[0] === "-e" || c.args[0] === "-ne" ? c.args[0] : "";
    const t = (o ? c.args.slice(1) : c.args).join(" ");
    c.out((o.includes("e") ? unescape_(t) : t) + (o.includes("n") ? "" : "\n"));
  },
  printf: (c) => {
    const rest = c.args.slice(1);
    c.out(unescape_(c.args[0] ?? "").replace(/%[-\d.]*([sd%])/g, (_, k: string) => (k === "%" ? "%" : (rest.shift() ?? ""))));
  },
  seq: (c) => {
    const n = c.args.map(Number), from = n.length > 1 ? n[0]! : 1, to = n[n.length - 1] ?? 1, by = n.length > 2 ? n[1]! || 1 : 1;
    for (let i = from, k = 0; (by > 0 ? i <= to : i >= to) && k < 5000; i += by, k++) c.out(`${i}\n`);
  },
  tee: (c) => {
    const o = flags(c.args), t = c.stdin ?? "";
    c.out(t);
    let code = 0;
    for (const n of o.rest) {
      const bad = c.sh.write(n, t, o.has.has("a"), c.level);
      if (bad) code = why(c, n, bad);
    }
    return code;
  },
  xargs: async (c) => {
    const words = (c.stdin ?? "").split(/\s+/).filter(Boolean), n = c.args[0] === "-n" ? Number(c.args[1]) : 0, cmd = n ? c.args.slice(2) : c.args;
    let code = 0;
    for (let i = 0; i === 0 || i < words.length; i += n || words.length || 1) code = await c.run([...(cmd.length > 0 ? cmd : ["echo"]), ...words.slice(i, n ? i + n : undefined)]);
    return code;
  },
  mkdir: (c) => {
    const o = flags(c.args);
    let code = 0;
    for (const n of o.rest) {
      const full = join(c.level.cwd, n), steps = o.has.has("p") ? full.split("/").map((_, i, a) => a.slice(0, i + 1).join("/")).slice(1) : [full];
      for (const p of steps) {
        const f = look(c.sh.root, p, c.level.user);
        if (typeof f !== "string") {
          if (!o.has.has("p")) code = why(c, n, "File exists");
          continue;
        }
        const bad = c.sh.put(p, dir({}, c.level.user), c.level);
        if (bad) code = why(c, n, bad);
      }
    }
    return code;
  },
  cp: (c) => {
    const o = flags(c.args), to = o.rest.pop();
    if (!to || o.rest.length === 0) return why(c, "operand", "what, and where to? Marisa only ever needed the first");
    let code = 0;
    for (const n of o.rest) {
      const f = c.sh.at(n, c.level);
      const bad = typeof f === "string" ? f : f.kind === "dir" && !(o.has.has("r") || o.has.has("a")) ? "-r not specified; omitting directory" : f.kind !== "dir" && !may(f, c.level.user, 4) ? "Permission denied" : null;
      if (bad) code = why(c, n, bad);
      else {
        const g = c.sh.at(into(c, to, n), c.level);
        const worse = typeof g !== "string" && !(f as File).prog ? c.sh.write(into(c, to, n), textOf(f as File), false, c.level) : c.sh.put(into(c, to, n), copy(f as File, c.level.user), c.level);
        if (worse) code = why(c, to, worse);
      }
    }
    return code;
  },
  ln: (c) => {
    const o = flags(c.args), [from, to] = o.rest;
    const f = from ? c.sh.at(from, c.level) : "missing operand";
    if (typeof f === "string") return why(c, from ?? "", f);
    // The very same thing, in two places. Yukari does little else
    const bad = c.sh.put(into(c, to ?? base(from!), from!), f, c.level);
    return bad ? why(c, to ?? "", bad) : 0;
  },
  chown: (c) => {
    const o = flags(c.args), [who, ...names] = o.rest;
    if (c.level.user !== "root") return why(c, `changing ownership of '${names[0] ?? ""}'`, "Operation not permitted. Marisa manages without");
    for (const n of names) {
      const f = c.sh.at(n, c.level);
      if (typeof f === "string") return why(c, n, f);
      if (!USERS[who!.split(":")[0]!]) return why(c, who!, "invalid user");
      f.owner = who!.split(":")[0]!;
    }
    return 0;
  },
  tree: (c) => {
    const n = flags(c.args).rest[0] ?? ".", top = c.sh.at(n, c.level);
    if (typeof top === "string") return why(c, n, top);
    c.out(`${blue(n)}\n`);
    let count = 0;
    const go = (f: File, pad: string, deep: number) => {
      if (deep > 4 || !may(f, c.level.user, 4)) return;
      const l = listed(f, false);
      l.forEach(([k, v], i) => {
        if (++count > 260) return;
        c.out(`${pad}${i === l.length - 1 ? "`-- " : "|-- "}${paint(k, v)}\n`);
        if (v.kind === "dir") go(v, pad + (i === l.length - 1 ? "    " : "|   "), deep + 1);
      });
    };
    go(top, "", 0);
    c.out(`\n${count} things, and one tree\n`);
    return 0;
  },
  stat: (c) => {
    for (const n of c.args) {
      const f = c.sh.at(n, c.level);
      if (typeof f === "string") return why(c, n, f);
      c.out(`  File: ${n}\n  Size: ${textOf(f).length}\tKind: ${f.kind}\nAccess: (${(f.mode & 0o7777).toString(8).padStart(4, "0")}/${modeText(f)})  Uid: ${f.owner}\nModify: while nobody was looking\n Birth: ${f.kind === "dir" ? "1885" : "a while ago"}\n`);
    }
    return 0;
  },
  pwd: (c) => c.out(`${c.level.cwd}\n`),
  true: () => 0,
  false: () => 1,
  sleep: async (c) => c.io.sleep(Math.min(3600, /^inf/.test(c.args[0] ?? "") ? 3600 : Number(c.args[0]) || 0) * 1000),
  touch: (c) => {
    let code = 0;
    for (const n of flags(c.args).rest) {
      if (typeof c.sh.at(n, c.level) !== "string") continue;
      const bad = c.sh.put(join(c.level.cwd, n), file("", c.level.user), c.level);
      if (bad) code = why(c, n, bad);
    }
    return code;
  },
  dirname: (c) => c.out(`${parent(c.args[0] ?? "/")}\n`),
  basename: (c) => c.out(`${base(c.args[0] ?? "/")}\n`),
};
