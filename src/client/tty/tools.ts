/** Programs that do to text what they do everywhere else (`tools.ts`). */
import { base, dir, type File, file, glob, join, kidsOf, may, modeText, newMode, parent, SUID, textOf } from "./files";
import { source } from "./re";
import { hidden, twin } from "./repo";
import { blue, dim, green } from "./say";
import { human } from "./screens";
import type { Call, Program } from "./shell";
import { escaped } from "./syntax";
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
    if (a.startsWith("--")) {
      const i = a.indexOf("=");
      has.add(i < 0 ? a.slice(2) : a.slice(2, i));
      if (i > 0) val.set(a.slice(2, i), a.slice(i + 1));
    }
    else if (a.length > 1 && a[0] === "-" && (!/^-\d+$/.test(a) || withValue.includes(a[1]!))) {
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
/** One after the other, with their names over them if there are several. */
function each(c: Call, names: string[], quiet: boolean, f: (text: string) => string): number {
  let code = 0, first = true;
  for (const n of names.length > 0 ? names : [""]) {
    const t = input(c, n ? [n] : []);
    if (t === null) {
      code = 1;
      continue;
    }
    c.out(`${names.length > 1 && !quiet ? `${first ? "" : "\n"}==> ${n} <==\n` : ""}${f(t)}`);
    first = false;
  }
  return code;
}
export const ends = (l: string[]): string => (l.length > 0 ? `${l.join("\n")}\n` : "");

/** `kind`: "G" the old way, "E" the other old way, "P" Perl's, "F" none at all. */
function regex(c: Call, text: string, how = "", kind = "E"): RegExp | null {
  try {
    return new RegExp(kind === "F" ? text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") : kind === "P" ? text : source(text, kind === "E"), how);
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

export const why = (c: Call, name: string, reason: string): number => (c.err(`${c.name}: ${name}: ${reason}\n`), 1);

function ls(c: Call): number {
  const { has, rest } = flags(c.args, "Iw"), all = has.has("a") || has.has("A"), long = has.has("l");
  let code = 0;
  const size = (f: File) => (f.kind === "file" ? (f.size ?? Math.max(9, textOf(f).length)) : 9);
  const order = (l: Array<[string, File]>) => {
    if (has.has("S")) l.sort(([, x], [, y]) => size(y) - size(x));
    else if (has.has("t")) l.sort(([, x], [, y]) => (y.at ?? 0) - (x.at ?? 0));
    return has.has("r") ? l.reverse() : l;
  };
  const named = (k: string, f: File) => (c.tty && !has.has("no-color") ? paint(k, f) : k) + (has.has("F") || has.has("p") ? (f.kind === "dir" ? "/" : f.mode & 0o111 && has.has("F") ? "*" : "") : "");
  const show = (l: Array<[string, File]>) => {
    if (long) for (const [k, f] of l) c.out(`${modeText(f)} ${f.owner.padEnd(9)} ${(has.has("h") ? human(size(f)) : String(size(f))).padStart(5)}  ${named(k, f)}\n`);
    else if (!c.tty || has.has("1")) for (const [k, f] of l) c.out(`${named(k, f)}\n`);
    else {
      const w = Math.max(8, ...l.map(([k]) => k.length + (has.has("F") ? 1 : 0))) + 2, across = Math.max(1, Math.floor(Math.max(24, Math.min(100, c.io.cols() - 2)) / w));
      for (let i = 0; i < l.length; i += across) c.out(`${l.slice(i, i + across).map(([k, f]) => named(k, f) + " ".repeat(w - k.length - (named("", f).endsWith("/") || named("", f).endsWith("*") ? 1 : 0))).join("").trimEnd()}\n`);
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
  show(order(single));
  let first = single.length === 0;
  const inside = (n: string, deep: number): void => {
    const f = c.sh.at(n, c.level);
    if (typeof f === "string" || f.kind !== "dir") return;
    if (!may(f, c.level.user, 4)) {
      code = why(c, n, "Permission denied. It is a private directory, in both senses");
      return;
    }
    if (names.length > 1 || has.has("R")) c.out(`${first ? "" : "\n"}${n}:\n`);
    first = false;
    const l = order(listed(f, all));
    show([...(has.has("a") ? ([[".", f], ["..", f]] as Array<[string, File]>) : []), ...l]);
    if (has.has("R") && deep < 8) for (const [k, v] of l) if (v.kind === "dir") inside(`${n.replace(/\/$/, "")}/${k}`, deep + 1);
  };
  if (!has.has("d")) for (const n of names) inside(n, 0);
  return code;
}

type Seen = { path: string; f: File; deep: number };
/** Nazrin's own language. It has brackets. */
async function find(c: Call): Promise<number> {
  let i = 0, code = 0, least = 0, most = 12, acts = false, over = false;
  const from: string[] = [], { args } = c;
  while (i < args.length && !/^(-.|[!()]$)/.test(args[i]!)) from.push(args[i++]!);
  type Test = (s: Seen) => boolean | Promise<boolean>;
  const late: Array<{ argv: string[]; paths: string[] }> = [], pruned = new Set<string>();
  const size = (f: File) => f.size ?? (f.kind === "file" ? textOf(f).length : 0);
  let bad = "";
  const one = (): Test => {
    const t = args[i++];
    if (t === "!" || t === "-not") {
      const q = one();
      return async (s) => !(await q(s));
    }
    if (t === "(") {
      const q = or();
      if (args[i++] !== ")") bad ||= "(";
      return q;
    }
    const v = () => args[i++] ?? "";
    switch (t) {
      case "-name": case "-iname": case "-path": case "-wholename": case "-ipath": {
        const low = t[1] === "i", re = glob(low ? v().toLowerCase() : v()), whole = /path|whole/.test(t);
        return ({ path }) => re.test(low ? (whole ? path : base(path)).toLowerCase() : whole ? path : base(path));
      }
      case "-regex": {
        const re = regex(c, `^(?:${v()})$`);
        return ({ path }) => Boolean(re?.test(path));
      }
      case "-type": {
        const k = v().split(",");
        return ({ f }) => k.includes(f.kind === "dir" ? "d" : f.kind === "dev" ? "c" : "f");
      }
      case "-user": {
        const u = v();
        return ({ f }) => f.owner === u;
      }
      case "-perm": {
        const p = v(), want = /^[-/]?[0-7]+$/.test(p) ? parseInt(p.replace(/^[-/]/, ""), 8) : (newMode(0, p.replace(/^[-/]/, "")) ?? 0);
        return ({ f }) => (p[0] === "/" ? (f.mode & want) !== 0 || want === 0 : p[0] === "-" ? (f.mode & want) === want : (f.mode & 0o7777) === want);
      }
      case "-size": {
        const m = /^([-+]?)(\d+)([bckMGT]?)$/.exec(v());
        if (!m) bad ||= "-size";
        const unit = { b: 512, "": 512, c: 1, k: 1024, M: 1024 ** 2, G: 1024 ** 3, T: 1024 ** 4 }[m?.[3] ?? ""] ?? 1, n = Number(m?.[2]);
        return ({ f }) => {
          const got = Math.ceil(size(f) / unit);
          return m?.[1] === "+" ? got > n : m?.[1] === "-" ? got < n : got === n;
        };
      }
      case "-newer": {
        const f = c.sh.at(v(), c.level), at = typeof f === "string" ? 0 : (f.at ?? 0);
        return (s) => (s.f.at ?? 0) > at;
      }
      case "-mtime": case "-mmin": case "-atime": case "-ctime": {
        const m = /^([-+]?)(\d+)$/.exec(v()), unit = t === "-mmin" ? 60_000 : 86_400_000;
        return ({ f }) => {
          const old = f.at ? Math.floor((Date.now() - f.at) / unit) : 51_000;
          return m?.[1] === "+" ? old > Number(m[2]) : m?.[1] === "-" ? old < Number(m[2]) : old === Number(m?.[2]);
        };
      }
      case "-maxdepth": most = Number(v()); return () => true;
      case "-mindepth": least = Number(v()); return () => true;
      case "-empty": return ({ f }) => (f.kind === "dir" ? kidsOf(f).size === 0 : f.kind === "file" && size(f) === 0);
      case "-writable": return ({ f }) => may(f, c.level.user, 2);
      case "-readable": return ({ f }) => may(f, c.level.user, 4);
      case "-executable": return ({ f }) => may(f, c.level.user, 1);
      case "-true": return () => true;
      case "-prune": return ({ path }) => (pruned.add(path), true);
      case "-quit": return () => (over = true);
      case "-print": acts = true; return ({ path }) => (c.out(`${path}\n`), true);
      case "-print0": acts = true; return ({ path }) => (c.out(`${path}\0`), true);
      case "-ls": acts = true; return ({ path, f }) => (c.out(`${modeText(f)} ${f.owner.padEnd(9)} ${String(size(f)).padStart(6)} ${path}\n`), true);
      case "-delete": acts = true; return async ({ path, f }) => (await c.run(["rm", ...(f.kind === "dir" ? ["-r"] : []), path])) === 0;
      case "-exec": case "-execdir": case "-ok": {
        acts = true;
        const argv: string[] = [];
        while (i < args.length && args[i] !== ";" && !(args[i] === "+" && args[i - 1] === "{}")) argv.push(args[i++]!);
        if (i >= args.length) bad ||= "-exec";
        if (args[i++] === "+") {
          const all = { argv: argv.slice(0, -1), paths: [] as string[] };
          late.push(all);
          return ({ path }) => all.paths.push(path) > 0;
        }
        return async ({ path }) => {
          if (t === "-ok" && !/^y/i.test((await c.io.ask(`< ${argv.join(" ")} ... ${path} > ? `)) ?? "")) return false;
          return (await c.run(argv.map((a) => a.replaceAll("{}", path)))) === 0;
        };
      }
    }
    bad ||= t ?? "";
    return () => false;
  };
  const and = (): Test => {
    const l = [one()];
    while (i < args.length && args[i] !== ")" && args[i] !== "-o" && args[i] !== "-or") {
      if (args[i] === "-a" || args[i] === "-and") i++;
      l.push(one());
    }
    return async (s) => {
      for (const q of l) if (!(await q(s))) return false;
      return true;
    };
  };
  const or = (): Test => {
    const l = [and()];
    while (args[i] === "-o" || args[i] === "-or") {
      i++;
      l.push(and());
    }
    return async (s) => {
      for (const q of l) if (await q(s)) return true;
      return false;
    };
  };
  const test = i < args.length ? or() : () => true;
  if (bad || i < args.length) return why(c, bad || args[i]!, "unknown predicate. Ask Nazrin, she finds things for a living");
  for (const n of from.length > 0 ? from : ["."]) {
    const f = c.sh.at(n, c.level);
    if (typeof f === "string") {
      code = why(c, `'${n}'`, f);
      continue;
    }
    const go = async (path: string, f: File, deep: number): Promise<void> => {
      if (over) return;
      const s = { path, f, deep };
      if (deep >= least && (await test(s)) && !acts) c.out(`${path}\n`);
      if (f.kind !== "dir" || deep >= most || pruned.has(path)) return;
      if (!may(f, c.level.user, 5) || !may(f, c.level.user, 4)) return c.err(`find: '${path}': Permission denied\n`);
      for (const [k, v] of listed(f, true)) await go(path === "/" ? `/${k}` : `${path}/${k}`, v, deep + 1);
    };
    await go(n, f, 0);
  }
  for (const { argv, paths } of late) if (paths.length > 0) code = await c.run([...argv, ...paths]);
  return code;
}

/** Whether there is anything in it that they may not read. */
export const shut = (f: File, user: string): boolean => !may(f, user, 4) || (f.kind === "dir" && (!may(f, user, 1) || [...kidsOf(f).values()].some((k) => shut(k, user))));
/** A copy that can be changed without the first one noticing. `by`: only what they may read. */
export const copy = (f: File, owner: string, by = "root"): File => (f.repo ? hidden(twin(f.repo), owner) : f.kind === "dir"
  ? { ...dir({}, owner, f.mode & 0o777), kids: new Map(may(f, by, 5) ? [...kidsOf(f)].filter(([, v]) => may(v, by, 4)).map(([k, v]) => [k, copy(v, owner, by)]) : []) }
  : { kind: "file", mode: f.mode & 0o777, owner, text: textOf(f), prog: f.prog, size: f.size, pack: f.pack });

function into(c: Call, to: string, from: string): string {
  const f = c.sh.at(to, c.level);
  return join(c.level.cwd, typeof f !== "string" && f.kind === "dir" ? `${to}/${base(from)}` : to);
}

function test(c: Call): number {
  const a = c.name === "[" || c.args[c.args.length - 1] === "]" ? c.args.slice(0, -1) : c.args, two = /^(==?|!=|<|>|-(eq|ne|lt|gt|le|ge|nt|ot|ef))$/;
  let i = 0, bad = "";
  const at = (n: string) => {
    const f = c.sh.at(n, c.level);
    return typeof f === "string" ? null : f;
  };
  const whole = (s: string) => {
    if (!/^\s*[-+]?\d+\s*$/.test(s)) bad ||= `${s}: integer expression expected`;
    return Number(s) || 0;
  };
  const one = (left: number): boolean => {
    if (left > 2 && two.test(a[i + 1] ?? "")) {
      const [x, o, y] = [a[i]!, a[i + 1]!, a[i + 2]!];
      i += 3;
      switch (o) {
        case "=": case "==": return x === y;
        case "!=": return x !== y;
        case "<": return x < y;
        case ">": return x > y;
        case "-eq": return whole(x) === whole(y);
        case "-ne": return whole(x) !== whole(y);
        case "-lt": return whole(x) < whole(y);
        case "-gt": return whole(x) > whole(y);
        case "-le": return whole(x) <= whole(y);
        case "-ge": return whole(x) >= whole(y);
        case "-ef": return at(x) !== null && at(x) === at(y);
        default: return ((at(o === "-nt" ? x : y)?.at ?? 0) > (at(o === "-nt" ? y : x)?.at ?? 0)) && at(x) !== null;
      }
    }
    if (left > 1 && a[i] === "!") return i++, !one(left - 1);
    if (left > 2 && a[i] === "(") {
      i++;
      const v = or();
      if (a[i++] !== ")") bad ||= "`)' expected";
      return v;
    }
    if (left > 1 && /^-[a-zA-Z]$/.test(a[i]!)) {
      const [o, x] = [a[i]!, a[i + 1]!];
      i += 2;
      if (o === "-z" || o === "-n") return (x === "") === (o === "-z");
      if (o === "-t") return c.tty;
      const f = at(x), { user } = c.level;
      switch (o) {
        case "-e": case "-a": return f !== null;
        case "-f": return f?.kind === "file";
        case "-d": return f?.kind === "dir";
        case "-c": return f?.kind === "dev";
        case "-s": return f !== null && (f.kind === "dir" || (f.size ?? textOf(f).length) > 0);
        case "-x": return f !== null && may(f, user, 1);
        case "-r": return f !== null && may(f, user, 4);
        case "-w": return f !== null && may(f, user, 2);
        case "-u": return f !== null && (f.mode & SUID) !== 0;
        case "-k": return f !== null && (f.mode & 0o1000) !== 0;
        case "-O": return f?.owner === user;
        case "-S": return f?.sock === true;
        case "-L": case "-h": case "-b": case "-p": case "-g": return false;
      }
      bad ||= `${o}: unary operator expected`;
      return false;
    }
    return a[i++] !== "";
  };
  const and = (): boolean => {
    let v = one(a.length - i);
    while (a[i] === "-a") {
      i++;
      v = one(a.length - i) && v;
    }
    return v;
  };
  const or = (): boolean => {
    let v = and();
    while (a[i] === "-o") {
      i++;
      v = and() || v;
    }
    return v;
  };
  if (a.length === 0) return 1;
  const v = or();
  if (i < a.length) bad ||= a.length > 3 ? "too many arguments" : `${a[1] ?? ""}: binary operator expected`;
  return bad ? why(c, "expression", bad) + 1 : v ? 0 : 1;
}

/** What `tr` takes a set to be. */
function setOf(s: string): string[] {
  const t = escaped(s).replace(/\[:(\w+):\]/g, (all, k: string) => ({ alpha: "A-Za-z", digit: "0-9", alnum: "0-9A-Za-z", upper: "A-Z", lower: "a-z", space: " \t\n\v\f\r", blank: " \t", punct: "!-/:-@[-`{-~", print: " -~", graph: "!-~", cntrl: "\0-\x1f\x7f", xdigit: "0-9A-Fa-f" }[k] ?? all));
  const out: string[] = [];
  const l = [...t];
  for (let i = 0; i < l.length; i++) {
    if (l[i + 1] !== "-" || l[i + 2] === undefined) out.push(l[i]!);
    else {
      for (let n = l[i]!.codePointAt(0)!, to = l[i + 2]!.codePointAt(0)!, k = 0; n <= to && k < 3000; n++, k++) out.push(String.fromCodePoint(n));
      i += 2;
    }
  }
  return out;
}
/** `1,3-5,7-`. */
function picks(c: Call, list: string): ((n: number) => boolean) | null {
  const l = list.split(",").map((p) => /^(\d*)(-?)(\d*)$/.exec(p));
  if (list === "" || l.some((m) => !m || m[0] === "-" || m[0] === "")) return why(c, list || "list", "invalid list of fields. They are counted from one. Even Cirno starts there"), null;
  return (n) => l.some((m) => (m![2] ? n >= Number(m![1] || 1) && n <= Number(m![3] || Infinity) : n === Number(m![1])));
}
const bytes = (t: string): number => new TextEncoder().encode(t).length;

/** `-k2,2nr` and all that. */
function sort(c: Call): number {
  const o = flags(c.args, "ktoTS"), keys: Array<{ from: number; at: number; to: number; how: string }> = [];
  c.args.forEach((a, i) => {
    const k = /^-\w*?k(.*)$/.exec(a)?.[1];
    if (k === undefined || a.startsWith("--")) return;
    const m = /^(\d+)(?:\.(\d+))?([a-zA-Z]*)(?:,(\d+)(?:\.\d+)?([a-zA-Z]*))?$/.exec(k || (c.args[i + 1] ?? ""));
    if (m) keys.push({ from: Number(m[1]), at: Number(m[2] ?? 1), to: Number(m[4] ?? 0) || Infinity, how: m[3]! + (m[5] ?? "") });
  });
  const t = input(c, o.rest);
  if (t === null) return 2;
  const all = ["n", "h", "r", "f", "V", "g", "M", "b"].filter((f) => o.has.has(f)).join(""), sep = o.val.has("t") ? escaped(o.val.get("t")!) : null;
  const big = (s: string) => (parseFloat(s) || 0) * 1024 ** Math.max(0, "BKMGTPE".indexOf(/^\s*-?[\d.]+([KMGTPE])/i.exec(s)?.[1]?.toUpperCase() ?? "B"));
  const moon = (s: string) => "janfebmaraprmayjunjulaugsepoctnovdec".indexOf(s.trim().slice(0, 3).toLowerCase());
  const plain = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);
  const version = (a: string, b: string) => {
    const [x, y] = [a, b].map((s) => s.match(/\d+|\D+/g) ?? []);
    for (let i = 0; i < Math.max(x!.length, y!.length); i++) {
      const p = x![i] ?? "", q = y![i] ?? "", d = /^\d/.test(p) && /^\d/.test(q) ? Number(p) - Number(q) : plain(p, q);
      if (d) return d;
    }
    return 0;
  };
  const by = (a: string, b: string, how: string) => {
    const d = how.includes("h") ? big(a) - big(b) : /[ng]/.test(how) ? (parseFloat(a) || 0) - (parseFloat(b) || 0) : how.includes("V") ? version(a, b) : how.includes("M") ? moon(a) - moon(b) : how.includes("f") ? plain(a.toUpperCase(), b.toUpperCase()) : plain(a, b);
    return how.includes("r") ? -d : d;
  };
  const part = (l: string, k: (typeof keys)[number]) => {
    const f = sep !== null ? l.split(sep) : (l.match(/\s*\S+/g) ?? []), t = f.slice(k.from - 1, k.to).join(sep ?? "");
    return (k.how.includes("b") || /[nhgM]/.test(k.how + all) ? t.trimStart() : t).slice(k.at - 1);
  };
  const compare = (a: string, b: string): number => {
    for (const k of keys) {
      const d = by(part(a, k), part(b, k), k.how || all);
      if (d) return d;
    }
    return keys.length === 0 ? by(a, b, all) : 0;
  };
  let l = linesOf(t);
  if (o.has.has("c")) {
    const i = l.findIndex((x, n) => n > 0 && compare(l[n - 1]!, x) > 0);
    return i < 0 ? 0 : why(c, `${o.rest[0] ?? "-"}:${i + 1}`, `disorder: ${l[i]}`);
  }
  if (o.has.has("R")) l = l.map((x) => [Math.random(), x] as const).sort(([a], [b]) => a - b).map(([, x]) => x);
  else l.sort((a, b) => compare(a, b) || (o.has.has("s") || o.has.has("u") ? 0 : all.includes("r") ? -plain(a, b) : plain(a, b)));
  if (o.has.has("u")) l = l.filter((x, i) => i === 0 || compare(l[i - 1]!, x) !== 0);
  if (!o.val.has("o")) return c.out(ends(l)), 0;
  const bad = c.sh.write(o.val.get("o")!, ends(l), false, c.level);
  return bad ? why(c, o.val.get("o")!, bad) : 0;
}

function grep(c: Call): number {
  const o = flags(c.args, "eABCmf"), names = [...o.rest], many = c.args.flatMap((a, i) => (/^-\w*e$/.test(a) ? [c.args[i + 1] ?? ""] : /^-e./.test(a) ? [a.slice(2)] : []));
  const kind = o.has.has("F") || c.name === "fgrep" ? "F" : o.has.has("P") ? "P" : o.has.has("E") || c.name === "egrep" || c.name === "rg" ? "E" : "G";
  if (o.val.has("f")) {
    const t = c.sh.read(o.val.get("f")!, c.level);
    if (t instanceof Error) return why(c, o.val.get("f")!, t.message) + 1;
    many.push(...linesOf(t));
  }
  const what = many.length > 0 ? many : names.length > 0 ? [names.shift()!] : null;
  if (!what) return why(c, "pattern", "looking for nothing in particular? Koishi is that way") + 1;
  const all = what.flatMap((w) => w.split("\n")).map((w) => regex(c, w, o.has.has("i") || o.has.has("y") ? "gi" : "g", kind));
  if (all.some((r) => !r)) return 2;
  const word = (l: string, i: number, n: number) => !/\w/.test(l[i - 1] ?? " ") && !/\w/.test(l[i + n] ?? " ");
  /** Where it is in the line. */
  const spots = (l: string): Array<[number, number]> => all.flatMap((re) => [...l.matchAll(re!)].map((m): [number, number] => [m.index, m[0].length])).filter(([i, n]) => (!o.has.has("w") || word(l, i, n)) && (!o.has.has("x") || n === l.length)).sort((a, b) => a[0] - b[0]);
  const num = (k: string) => Number(o.val.get(k) ?? o.val.get("C") ?? 0), [after, before, most] = [num("A"), num("B"), Number(o.val.get("m") ?? Infinity)];
  const colour = c.tty || o.val.get("color") === "always" || o.val.get("colour") === "always";
  let hits = 0, trouble = false;
  const search = (t: string, name: string): void => {
    const l = linesOf(t), found: number[] = [];
    for (let i = 0; i < l.length && found.length < most; i++) if ((spots(l[i]!).length > 0) !== o.has.has("v")) found.push(i);
    hits += found.length;
    if (o.has.has("q")) return;
    if (o.has.has("l") || o.has.has("L")) return void ((found.length > 0) === o.has.has("l") && c.out(`${name || "(standard input)"}\n`));
    if (o.has.has("c")) return c.out(`${name ? `${name}:` : ""}${found.length}\n`);
    const head = (i: number, sign: string) => `${name ? `${colour ? dim(name) : name}${sign}` : ""}${o.has.has("n") ? `${i + 1}${sign}` : ""}`;
    if (o.has.has("o")) {
      for (const i of found) for (const [at, n] of spots(l[i]!)) if (n > 0) c.out(`${head(i, ":")}${l[i]!.slice(at, at + n)}\n`);
      return;
    }
    let last = -1;
    const hit = new Set(found);
    for (const i of found) for (let k = Math.max(last + 1, i - before); k <= Math.min(l.length - 1, i + after); k++) {
      if (k <= last) continue;
      if (last >= 0 && k > last + 1 && after + before > 0) c.out("--\n");
      last = k;
      let text = l[k]!;
      if (colour && hit.has(k) && !o.has.has("v")) {
        let out = "", from = 0;
        for (const [at, n] of spots(text)) if (at >= from && n > 0) {
          out += `${text.slice(from, at)}\x1b[31m${text.slice(at, at + n)}\x1b[0m`;
          from = at + n;
        }
        text = out + text.slice(from);
      }
      c.out(`${head(k, hit.has(k) ? ":" : "-")}${text}\n`);
    }
  };
  if (o.has.has("r") || o.has.has("R")) {
    const only = o.val.get("include"), not = o.val.get("exclude"), skip = o.val.get("exclude-dir");
    for (const n of names.length > 0 ? names : ["."]) {
      const f = c.sh.at(n, c.level);
      if (typeof f === "string") {
        trouble = true;
        why(c, n, f);
      } else walk(c, n, f, (p, g) => {
        if (g.kind !== "file" || g.prog || (only && !glob(only).test(base(p))) || (not && glob(not).test(base(p))) || (skip && p.split("/").some((d) => glob(skip).test(d)))) return;
        if (may(g, c.level.user, 4)) search(textOf(g), o.has.has("h") ? "" : p.replace(/^\.\//, names.length > 0 ? "./" : ""));
        else if (!o.has.has("s")) c.err(`grep: ${p}: Permission denied\n`);
      });
    }
  } else for (const n of names.length > 0 ? names : [""]) {
    const t = input(c, n ? [n] : []);
    if (t === null) trouble = true;
    else search(t, (names.length > 1 || o.has.has("H")) && !o.has.has("h") ? n : "");
  }
  return hits > 0 ? 0 : trouble ? 2 : 1;
}

async function xargs(c: Call): Promise<number> {
  let i = 0, n = 0, put = "", loud = false, lines = false, sep: RegExp | null = null, none = false;
  for (; i < c.args.length && /^-/.test(c.args[i]!); i++) {
    const a = c.args[i]!, v = () => a.slice(2) || (c.args[++i] ?? "");
    if (/^-[nP]/.test(a)) n = a[1] === "n" ? Number(v()) : (v(), n);
    else if (/^-L/.test(a)) (n = Number(v())), (lines = true);
    else if (/^-[Ii]/.test(a)) put = v() || "{}";
    else if (a === "-0" || a === "--null") sep = /\0/;
    else if (/^-d/.test(a)) sep = new RegExp(escaped(v()).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    else if (a === "-t") loud = true;
    else if (a === "-r" || a === "--no-run-if-empty") none = true;
  }
  const cmd = c.args.length > i ? c.args.slice(i) : ["echo"], text = c.stdin ?? "";
  const words = sep ? text.replace(/\n$/, "").split(sep).filter((w, k, l) => w !== "" || k < l.length - 1) : put || lines ? linesOf(text).map((l) => l.trim()).filter(Boolean) : (text.match(/(?:"[^"]*"|'[^']*'|\\[^]|[^\s"'\\])+/g) ?? []).map((w) => w.replace(/"([^"]*)"|'([^']*)'|\\([^])/g, (_, x, y, z) => x ?? y ?? z));
  let code = 0;
  const go = async (argv: string[]) => {
    if (loud) c.err(`${argv.join(" ")}\n`);
    const got = await c.run(argv);
    if (got === 127) return 127;
    return got ? 123 : code;
  };
  if (put) for (const w of words) code = await go(cmd.map((a) => a.replaceAll(put, w)));
  else for (let k = 0; (k === 0 && !(none && words.length === 0)) || k < words.length; k += n || words.length || 1) code = await go([...cmd, ...words.slice(k, n ? k + n : undefined).flatMap((w) => (lines ? w.split(/\s+/) : [w]))]);
  return code;
}

export const TOOLS: Readonly<Record<string, Program>> = {
  ls,
  find,
  "[": test,
  test,
  cat: over("", (t, o) => {
    if (!["n", "b", "A", "E", "T", "s", "v"].some((f) => o.has.has(f))) return t;
    let n = 0;
    const all = o.has.has("A"), l = linesOf(t).filter((x, i, a) => !o.has.has("s") || x !== "" || a[i - 1] !== "");
    return ends(l.map((x) => `${(o.has.has("n") && !o.has.has("b")) || (o.has.has("b") && x !== "") ? `${String(++n).padStart(6)}\t` : ""}${all || o.has.has("T") ? x.replace(/\t/g, "^I") : x}${all || o.has.has("E") ? "$" : ""}`));
  }),
  tac: over("", (t) => ends(linesOf(t).reverse())),
  rev: over("", (t) => ends(linesOf(t).map((l) => [...l].reverse().join("")))),
  nl: over("bwsv", (t, o) => {
    let n = Number(o.val.get("v") ?? 1);
    return ends(linesOf(t).map((l) => (l === "" && o.val.get("b") !== "a" ? "       " : `${String(n++).padStart(Number(o.val.get("w") ?? 6))}${o.val.get("s") ?? "\t"}${l}`)));
  }),
  head: (c) => {
    const o = flags(c.args, "nc"), part = (t: string) => {
      const [k, v] = o.val.has("c") ? ["c", Number(o.val.get("c"))] : ["n", Number(o.val.get("n") ?? 10)];
      return k === "c" ? t.slice(0, v as number) : ends(linesOf(t).slice(0, v as number));
    };
    return each(c, o.rest, o.has.has("q"), part);
  },
  uniq: over("fsw", (t, o) => {
    const out: Array<[string, number]> = [], key = (l: string) => {
      const k = l.replace(new RegExp(`^(?:\\s*\\S+){0,${Number(o.val.get("f") ?? 0) || 0}}`), "").slice(Number(o.val.get("s") ?? 0), o.val.has("w") ? Number(o.val.get("w")) : undefined);
      return o.has.has("i") ? k.toLowerCase() : k;
    };
    for (const l of linesOf(t)) if (out.length > 0 && key(out[out.length - 1]![0]) === key(l)) out[out.length - 1]![1]++;
    else out.push([l, 1]);
    return ends(out.filter(([, n]) => (!o.has.has("d") || n > 1) && (!o.has.has("u") || n === 1)).map(([l, n]) => (o.has.has("c") ? `${String(n).padStart(7)} ${l}` : l)));
  }),
  sort,
  wc: (c) => {
    const o = flags(c.args), names = o.rest.length > 0 ? o.rest : [""], rows: Array<[number[], string]> = [];
    let code = 0;
    for (const n of names) {
      const t = input(c, n ? [n] : []);
      if (t === null) code = 1;
      else rows.push([["l", "w", "m", "c", "L"].flatMap((k, i) => (o.has.has(k) || (!["l", "w", "m", "c", "L"].some((x) => o.has.has(x)) && k !== "m" && k !== "L") ? [[t.split("\n").length - 1, t.split(/\s+/).filter(Boolean).length, [...t].length, bytes(t), Math.max(0, ...linesOf(t).map((l) => l.length))][i]!] : [])), n]);
    }
    if (rows.length > 1) rows.push([rows[0]![0].map((_, i) => rows.reduce((a, r) => a + r[0][i]!, 0)), "total"]);
    const w = rows.length === 1 && rows[0]![0].length === 1 ? 1 : names[0] === "" ? 7 : Math.max(...rows.map((r) => String(Math.max(...r[0])).length));
    c.out(rows.map(([n, name]) => `${n.map((x) => String(x).padStart(w)).join(" ")}${name ? ` ${name}` : ""}\n`).join(""));
    return code;
  },
  cut: (c) => {
    const o = flags(c.args, "dfcb"), chars = o.val.get("c") ?? o.val.get("b"), pick = picks(c, chars ?? o.val.get("f") ?? o.val.get("fields") ?? ""), t = pick && input(c, o.rest);
    if (!pick || t === null) return 1;
    const d = o.val.get("d") ?? o.val.get("delimiter") ?? "\t", glue = o.val.get("output-delimiter") ?? (chars ? "" : d), want = (n: number) => pick(n) !== o.has.has("complement");
    c.out(ends(linesOf(t).flatMap((l) => (chars ? [[...l].filter((_, i) => want(i + 1)).join(glue)] : l.includes(d) ? [l.split(d).filter((_, i) => want(i + 1)).join(glue)] : o.has.has("s") ? [] : [l]))));
    return 0;
  },
  strings: over("n", (t, o) => ends(t.split(/[^\x20-\x7e]+/).filter((s) => s.trim().length >= Number(o.val.get("n") ?? 4)))),
  base64: over("w", (t, o, c) => {
    try {
      if (o.has.has("d") || o.has.has("decode")) return new TextDecoder().decode(Uint8Array.from(atob(t.replace(/\s/g, "")), (ch) => ch.charCodeAt(0)));
      const b = btoa(String.fromCharCode(...new TextEncoder().encode(t).slice(0, 60_000))), w = Number(o.val.get("w") ?? 76);
      return w ? ends(b.match(new RegExp(`.{1,${w}}`, "g")) ?? []) : b;
    } catch {
      return why(c, "input", "that was never base64. It is more of an alto");
    }
  }),
  tail: async (c) => {
    const o = flags(c.args.filter((a) => a !== "-F").map((a, i) => (/^\+\d+$/.test(a) && !/^-[nc]$/.test(c.args[i - 1] ?? "") ? `-n${a}` : a)), "nc"), v = o.val.get("c") ?? o.val.get("n") ?? "10", from = v[0] === "+", n = Math.abs(Number(v)) || 0;
    const part = (t: string) => {
      const cut = <T extends string | string[]>(l: T): T => (from ? l.slice(Math.max(0, n - 1)) : l.slice(Math.max(0, l.length - n))) as T;
      return o.val.has("c") ? cut(t) : ends(cut(linesOf(t)));
    };
    const code = each(c, o.rest, o.has.has("q"), part);
    if (code || !c.tty || !(o.has.has("f") || c.args.includes("-F"))) return code;
    for (let was = input(c, o.rest) ?? ""; ; ) {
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
    const not = o.has.has("c") || o.has.has("C"), drop = o.has.has("d"), a = setOf(o.rest[0] ?? ""), b = setOf(o.rest[1] ?? ""), at = new Map(a.map((ch, i) => [ch, i])), once = new Set(o.has.has("s") ? (o.rest.length > 1 ? b : not ? [] : a) : []);
    let last = "";
    c.out([...c.stdin].map((ch) => {
      const i = at.get(ch), hit = (i !== undefined) !== not;
      if (hit && drop) return "";
      const to = hit && b.length > 0 && !drop ? b[not ? b.length - 1 : Math.min(i!, b.length - 1)]! : ch;
      const twice = to === last && (once.has(to) || (not && o.rest.length === 1 && hit && o.has.has("s")));
      last = to;
      return twice ? "" : to;
    }).join(""));
    return 0;
  },
  sed: async (c) => {
    const { sed, SedFault } = await import("./sed"), scripts: string[] = [], names: string[] = [];
    let quiet = false, extended = false, into = false;
    for (let i = 0; i < c.args.length; i++) {
      const a = c.args[i]!;
      if (a === "-e" || a === "--expression") scripts.push(c.args[++i] ?? "");
      else if (a === "-f") {
        const t = c.sh.read(c.args[++i] ?? "", c.level);
        if (t instanceof Error) return why(c, c.args[i] ?? "-f", t.message);
        scripts.push(t);
      } else if (/^-(i.*|-in-place.*)$/.test(a)) into = true;
      else if (/^-[nErsu]+$/.test(a)) {
        quiet ||= a.includes("n");
        extended ||= /[Er]/.test(a);
      } else if (a === "--quiet" || a === "--silent") quiet = true;
      else if (a === "--regexp-extended") extended = true;
      else names.push(a);
    }
    if (scripts.length === 0) scripts.push(names.shift() ?? "");
    try {
      if (!into) {
        const t = input(c, names);
        if (t === null) return 1;
        c.out(sed(scripts.join("\n"), t, { quiet, extended }));
        return 0;
      }
      let code = 0;
      for (const n of names) {
        const t = c.sh.read(n, c.level), bad = t instanceof Error ? t.message : c.sh.write(n, sed(scripts.join("\n"), t, { quiet, extended }), false, c.level);
        if (bad) code = why(c, `can't edit ${n}`, bad);
      }
      return code;
    } catch (e) {
      if (!(e instanceof SedFault)) throw e;
      return why(c, "-e expression #1", `${e.message}. Youmu cuts more carefully than this`);
    }
  },
  awk: async (c) => {
    const { awk, AwkFault } = await import("./awk"), vars: Array<[string, string]> = [], names: string[] = [];
    let fs: string | undefined, how: string | undefined;
    const pair = (t: string): [string, string] => [t.slice(0, t.indexOf("=")), escaped(t.slice(t.indexOf("=") + 1))];
    for (let i = 0; i < c.args.length; i++) {
      const a = c.args[i]!;
      if (how === undefined && /^-F/.test(a)) fs = a.slice(2) || c.args[++i];
      else if (how === undefined && /^-v/.test(a)) vars.push(pair(a.slice(2) || (c.args[++i] ?? "")));
      else if (how === undefined && a === "-f") {
        const t = c.sh.read(c.args[++i] ?? "", c.level);
        if (t instanceof Error) return why(c, c.args[i] ?? "-f", t.message) + 1;
        how = t;
      } else if (how === undefined && a !== "--") how = a;
      else if (/^[A-Za-z_]\w*=/.test(a)) vars.push(pair(a));
      else if (a !== "--") names.push(a);
    }
    if (how === undefined) return why(c, "program", "and what is it to do? Awkward");
    const files: Array<{ name: string; text: string }> = [];
    for (const n of names) {
      const t = input(c, [n]);
      if (t === null) return 2;
      files.push({ name: n, text: t });
    }
    if (names.length === 0 && !/^\s*BEGIN\s*\{[^]*\}\s*$/.test(how)) {
      const t = input(c, []);
      if (t === null) return 2;
      files.push({ name: "", text: t });
    }
    try {
      return await awk(how, files, { vars, fs, env: Object.fromEntries(c.level.env) }, {
        out: c.out,
        read: (n) => (n === "-" || n === "/dev/stdin" ? (c.stdin ?? "") : c.sh.read(n, c.level)),
        write: (n, t, more) => (n === "/dev/stderr" ? (c.err(t), null) : n === "/dev/stdout" ? (c.out(t), null) : c.sh.write(n, t, more, c.level)),
        run: async (cmd, stdin) => {
          let said = "";
          await c.sh.script(cmd, { ...c, stdin: stdin === null ? null : { rest: stdin }, tty: false, deep: 3, run: undefined, out: (t) => void (said += t) });
          return said;
        },
        rest: () => c.io.sleep(0),
      });
    } catch (e) {
      if (!(e instanceof AwkFault)) throw e;
      return why(c, "program", e.message) + 1;
    }
  },
  grep,
  echo: (c) => {
    const o = /^-[neE]+$/.test(c.args[0] ?? "") ? c.args[0]! : "";
    const t = (o ? c.args.slice(1) : c.args).join(" ");
    c.out((o.includes("e") ? escaped(t) : t) + (o.includes("n") ? "" : "\n"));
  },
  printf: async (c) => {
    const [how = "", ...given] = c.args[0] === "--" ? c.args.slice(1) : c.args, fmt = escaped(how), { format } = await import("./awk");
    const into = how === "-v" ? given.shift() : undefined, shape = into === undefined ? fmt : escaped(given.shift() ?? "");
    const specs = [...shape.matchAll(/%[-+ 0#]*(\*|\d+)?(?:\.(\*|\d*))?([a-zA-Z%])/g)].filter((m) => m[3] !== "%"), wants = specs.reduce((n, m) => n + 1 + (m[1] === "*" ? 1 : 0) + (m[2] === "*" ? 1 : 0), 0);
    let code = 0, said = "";
    const number = (s: string): number => {
      if (/^['"]/.test(s)) return s.codePointAt(1) ?? 0;
      const v = s.trim() === "" ? 0 : /^-?0[0-7]+$/.test(s) ? parseInt(s, 8) : Number(s);
      if (Number.isNaN(v)) code = why(c, s, "invalid number");
      return Number.isNaN(v) ? parseFloat(s) || 0 : v;
    };
    do {
      const args: Array<string | number> = [];
      for (const m of specs) {
        for (const star of [m[1], m[2]]) if (star === "*") args.push(number(given.shift() ?? ""));
        const v = given.shift() ?? "";
        args.push(m[3] === "b" ? escaped(v) : m[3] === "q" ? (/^[\w@%+=:,./-]+$/.test(v) ? v : `'${v.replace(/'/g, "'\\''")}'`) : m[3] === "s" ? v : m[3] === "c" ? v.slice(0, 1) : number(v));
      }
      said += format(shape.replace(/(%[-+ 0#]*(?:\*|\d+)?(?:\.(?:\*|\d*))?)[bq]/g, "$1s"), args);
    } while (given.length > 0 && wants > 0 && said.length < 100_000);
    if (into !== undefined) c.level.env.set(into, said);
    else c.out(said);
    return code;
  },
  seq: (c) => {
    const o = flags(c.args.filter((a) => a !== "-w").map((a) => (/^-[\d.]/.test(a) ? ` ${a}` : a)), "sf"), l = o.rest.map((a) => a.trim()), n = l.map(Number);
    if (n.length === 0 || n.some(Number.isNaN)) return why(c, l[0] ?? "operand", n.length === 0 ? "missing. From one to where?" : "invalid floating point argument");
    const from = n.length > 1 ? n[0]! : 1, to = n[n.length - 1]!, by = n.length > 2 ? n[1]! : 1, places = Math.max(...l.map((a) => (a.split(".")[1] ?? "").length)), out: string[] = [];
    if (by === 0) return why(c, "0", "invalid Zero increment value. That is Meiling's way of getting somewhere");
    for (let k = 0; k < 20_000 && (by > 0 ? from + k * by <= to + 1e-9 : from + k * by >= to - 1e-9); k++) out.push((from + k * by).toFixed(places));
    const w = c.args.includes("-w") ? Math.max(0, ...out.map((x) => x.length)) : 0;
    if (out.length > 0) c.out(`${out.map((x) => (x[0] === "-" ? `-${x.slice(1).padStart(w - 1, "0")}` : x.padStart(w, "0"))).join(o.val.has("s") ? escaped(o.val.get("s")!) : "\n")}\n`);
    return 0;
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
  xargs,
  mkdir: (c) => {
    const o = flags(c.args);
    let code = 0;
    for (const n of o.rest) {
      const full = join(c.level.cwd, n), steps = o.has.has("p") ? full.split("/").map((_, i, a) => a.slice(0, i + 1).join("/")).slice(1) : [full];
      for (const p of steps) {
        const f = c.sh.at(p, c.level);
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
        const worse = typeof g !== "string" && !(f as File).prog ? c.sh.write(into(c, to, n), textOf(f as File), false, c.level) : c.sh.put(into(c, to, n), copy(f as File, c.level.user, c.level.user), c.level);
        if (worse) code = why(c, to, worse);
        else if (shut(f as File, c.level.user)) code = why(c, n, "Permission denied, for some of it");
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
    const o = flags(c.args, "LIP"), n = o.rest[0] ?? ".", top = c.sh.at(n, c.level), most = Number(o.val.get("L") ?? 5), skip = o.val.get("I")?.split("|").map((g) => glob(g));
    if (typeof top === "string") return why(c, n, top);
    c.out(`${blue(n)}\n`);
    let count = 0;
    const go = (f: File, pad: string, deep: number) => {
      if (deep >= most || !may(f, c.level.user, 4)) return;
      const l = listed(f, o.has.has("a")).filter(([k, v]) => (!o.has.has("d") || v.kind === "dir") && !skip?.some((g) => g.test(k)));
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
    const o = flags(c.args, "c");
    let code = 0;
    for (const n of o.rest) {
      const f = c.sh.at(n, c.level), how = o.val.get("c") ?? o.val.get("format");
      if (typeof f === "string") {
        code = why(c, `cannot stat '${n}'`, f);
        continue;
      }
      const size = f.size ?? textOf(f).length, mode = (f.mode & 0o7777).toString(8);
      if (how) c.out(`${how.replace(/%([snaAUuFyY%])/g, (_, k: string) => ({ s: String(size), n, a: mode, A: modeText(f), U: f.owner, u: String(USERS[f.owner]?.uid ?? 9), F: f.kind === "dir" ? "directory" : "regular file", y: f.at ? "a moment ago" : "1885", Y: String(Math.floor((f.at ?? 0) / 1000)) }[k] ?? "%"))}\n`);
      else c.out(`  File: ${n}\n  Size: ${size}\tKind: ${f.kind}\nAccess: (${mode.padStart(4, "0")}/${modeText(f)})  Uid: ${f.owner}\nModify: ${f.at ? "a moment ago. It was you" : "while nobody was looking"}\n Birth: ${f.kind === "dir" ? "1885" : "a while ago"}\n`);
    }
    return code;
  },
  pwd: (c) => c.out(`${c.level.cwd}\n`),
  true: () => 0,
  false: () => 1,
  sleep: async (c) => c.io.sleep(Math.min(3600, /^inf/.test(c.args[0] ?? "") ? 3600 : Number(c.args[0]) || 0) * 1000),
  touch: (c) => {
    let code = 0;
    const o = flags(c.args, "drt");
    for (const n of o.rest) {
      const f = c.sh.at(n, c.level);
      if (typeof f !== "string") {
        if (may(f, c.level.user, 2)) f.at = Date.now();
        else code = why(c, `cannot touch '${n}'`, "Permission denied");
        continue;
      }
      const bad = o.has.has("c") ? null : c.sh.put(join(c.level.cwd, n), file("", c.level.user), c.level);
      if (bad) code = why(c, n, bad);
    }
    return code;
  },
  dirname: (c) => c.out(c.args.map((a) => `${a.includes("/") ? parent(a.replace(/(.)\/+$/, "$1")) || "/" : "."}\n`).join("")),
  basename: (c) => {
    const o = flags(c.args, "s"), all = o.has.has("a") || o.has.has("s"), end = o.val.get("s") ?? (all ? "" : (o.rest[1] ?? ""));
    c.out((all ? o.rest : o.rest.slice(0, 1)).map((a) => `${base(a.replace(/(.)\/+$/, "$1")).replace(end ? new RegExp(`(.)${end.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`) : /$^/, "$1")}\n`).join(""));
  },
  rmdir: (c) => {
    let code = 0;
    for (const n of flags(c.args).rest) {
      const f = c.sh.at(n, c.level), bad = typeof f === "string" ? f : f.kind !== "dir" ? "Not a directory" : kidsOf(f).size > 0 ? "Directory not empty. There is somebody's lunch in it" : c.sh.put(join(c.level.cwd, n), null, c.level);
      if (bad) code = why(c, `failed to remove '${n}'`, bad);
    }
    return code;
  },
};
