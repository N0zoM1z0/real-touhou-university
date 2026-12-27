/**
 * The shell itself (`shell.ts`). It runs programs that are all functions of ours, on files that are all in memory.
 * Nothing in here evaluates anything, and nothing typed leaves the page.
 */
import { Jump, OWN } from "./builtins";
import { base, type File, glob, join, kidsOf, look, may, parent, SUID, textOf, wild } from "./files";
import { next } from "./hints";
import { sum } from "./sum";
import { close, type List, type Node, parse, type Redirect, SyntaxFault, Unfinished, type Word } from "./syntax";

/** Ctrl and C. */
export class Stop extends Error {}
/** Whoever was reading has heard enough. */
class Full extends Error {}

export interface Io {
  out(text: string): void;
  sleep(ms: number): Promise<void>;
  /** A line from the keyboard. Null: Ctrl and D. */
  ask(prompt: string, hidden?: boolean): Promise<string | null>;
  clear(): void;
  /** The last `n` lines, away again. */
  up(n: number): void;
  /** How many letters fit side by side, and how many lines. */
  cols(): number;
  rows(): number;
  /** From now on keys come one at a time, by `key`. The names are for those who have no such keys. Null: no longer. */
  read(names: readonly string[] | null): void;
  /** The next key: a letter, `up`, `enter`, `^x`. Null: `ms` have gone by without one. */
  key(ms?: number): Promise<string | null>;
  /** Whoever cuts the glass into pieces. */
  mux(c: Call): number | Promise<number>;
  /** The cursor has been taken away, or given back. */
  cursor(on: boolean): void;
  stopped(): boolean;
  /** There is no glass any more. */
  gone(): boolean;
  shut(): void;
}

export interface Level {
  user: string;
  cwd: string;
  env: Map<string, string>;
  /** Where the world begins, for whoever is in a gourd. */
  root?: File;
}

export interface Call {
  name: string;
  args: string[];
  /** Null: nothing is piped in. */
  stdin: string | null;
  out(text: string): void;
  err(text: string): void;
  /** Straight to the screen, and not into a pipe or a file. */
  tty: boolean;
  level: Level;
  sh: Shell;
  io: Io;
  /** Something else, in our name (or `as`). Its output goes where ours does. */
  run(argv: string[], as?: Level): Promise<number>;
  script(text: string, as?: Level): Promise<number>;
  /** As `run`, but what it says comes back instead of going out. */
  hear(argv: string[]): Promise<string>;
}

export type Program = (c: Call) => number | void | Promise<number | void>;

/** What one script has decided for itself. */
export interface Run {
  opts: Set<string>;
  /** To be done on the way out. */
  bye?: string;
  /** Short names. Scripts know none. */
  known?: ReadonlyMap<string, string>;
}

export interface Flow {
  level: Level;
  /** Whatever has not been read yet. Null: nothing is piped in. */
  stdin: { rest: string } | null;
  out(text: string): void;
  err(text: string): void;
  tty: boolean;
  /** Scripts inside scripts. */
  deep: number;
  run?: Run;
  /** In brackets, or one end of a pipe: `exit` leaves only this. */
  sub?: boolean;
  /** Somebody is asking, and no is an answer. */
  calm?: boolean;
  /** What was called that before this function called something else that. */
  kept?: Map<string, string | undefined>;
}

/** Something that goes on behind one's back. */
export interface Job {
  n: number;
  pid: number;
  text: string;
  state: string;
  over: Promise<void>;
  stop(): void;
}

/** These are lent the name as well, and ask first. */
const ASKS: ReadonlySet<string> = new Set(["su", "sudo", "passwd"]);
const MOST = 120_000;
const LAPS = 5000;
/** Between the things in a list. Nobody can type it. */
export const GAP = "\x1e";
const DEEPEST = 40;

/** `$1` and the others. */
export function given(env: Map<string, string>, name: string, args: readonly string[]): Map<string, string> {
  for (const k of [...env.keys()]) if (/^\d+$/.test(k)) env.delete(k);
  args.forEach((a, i) => env.set(String(i + 1), a));
  return env.set("0", name).set("#", String(args.length)).set("@", args.join(GAP));
}

export class Shell {
  readonly levels: Level[];
  readonly history: string[] = [];
  readonly functions = new Map<string, Node>();
  readonly aliases = new Map<string, string>([["ll", "ls -l"], ["la", "ls -a"], ["yakumo-ran", "shiki"], ["hourai", "echo ningyou"]]);
  readonly jobs: Job[] = [];
  code = 0;
  private ran = 0;
  private born = 1885;
  private readonly news: string[] = [];
  private readonly opts = new Set<string>();

  constructor(readonly root: File, readonly programs: ReadonlyMap<string, Program>, readonly io: Io, user: string, cwd: string, env: Record<string, string>) {
    this.levels = [{ user, cwd, env: new Map(Object.entries(env)) }];
  }

  get level(): Level {
    return this.levels[this.levels.length - 1]!;
  }

  /** Another shell on top of this one, as somebody else perhaps. */
  push(user: string, from: Level = this.level, cwd = from.cwd): void {
    const env = new Map(from.env);
    env.set("USER", user);
    this.levels.push({ user, cwd, env, ...(from.root ? { root: from.root } : {}) });
  }

  /** One down. False if that was the last. */
  pop(): boolean {
    if (this.levels.length === 1) return false;
    this.levels.pop();
    return true;
  }

  at(path: string, level: Level = this.level): File | string {
    return look(level.root ?? this.root, join(level.cwd, path), level.user);
  }

  /** What is in there. An Error says why not. */
  read(path: string, level: Level): string | Error {
    const f = this.at(path, level);
    if (typeof f === "string") return new Error(f);
    if (f.kind === "dir") return new Error("Is a directory");
    if (!may(f, level.user, 4)) return new Error("Permission denied");
    return textOf(f);
  }

  /** Null if all went well, or the complaint. */
  write(path: string, text: string, append: boolean, level: Level): string | null {
    const full = join(level.cwd, path);
    const f = this.at(full, level);
    if (typeof f !== "string") {
      if (f.kind === "dir") return "Is a directory";
      if (!may(f, level.user, 2)) return "Permission denied";
      if (f.write) return f.write(text, append);
      f.text = ((append ? textOf(f) : "") + text).slice(-MOST);
      f.at = Date.now();
      return null;
    }
    return f === "No such file or directory" ? this.put(full, { kind: "file", mode: 0o644, owner: level.user, text }, level) : f;
  }

  /** Something new, or (null) nothing any more. */
  put(full: string, what: File | null, level: Level): string | null {
    const up = this.at(parent(full), level);
    if (typeof up === "string") return up;
    if (up.kind !== "dir") return "Not a directory";
    if (!may(up, level.user, 2)) return "Permission denied";
    if (typeof up.kids === "function") return "Read-only file system";
    const kids = kidsOf(up), was = kids.get(base(full));
    if (was && up.mode & 0o1000 && was.owner !== level.user && level.user !== "root") return "Operation not permitted";
    if (what) {
      what.at ??= Date.now();
      kids.set(base(full), what);
    } else kids.delete(base(full));
    return null;
  }

  /** The file a name stands for, the way a shell looks for it. */
  which(name: string, level: Level): { path: string; file: File } | string {
    if (name.includes("/")) {
      const f = this.at(name, level);
      return typeof f === "string" ? f : { path: join(level.cwd, name), file: f };
    }
    for (const d of (level.env.get("PATH") ?? "").split(":")) {
      const path = join(level.cwd, `${d || "."}/${name}`);
      const f = this.at(path, level);
      if (typeof f !== "string" && f.kind === "file" && may(f, level.user, 1)) return { path, file: f };
    }
    return "command not found";
  }

  // ── Words ──

  private async dollars(text: string, flow: Flow): Promise<string> {
    let out = "";
    for (let i = 0; i < text.length; ) {
      if (text[i] !== "$") {
        out += text[i++];
        continue;
      }
      if (text[i + 1] === "(") {
        const end = close(text, i + 1), inner = text.slice(i + 2, end);
        i = end + 1;
        if (inner[0] === "(" && inner[inner.length - 1] === ")" && close(inner, 0) === inner.length - 1) {
          const what = inner.slice(1, -1);
          out += this.sum(what.includes("$") ? await this.dollars(what, flow) : what, flow.level);
          continue;
        }
        let said = "";
        await this.script(inner, { ...flow, level: { ...flow.level, env: new Map(flow.level.env) }, tty: false, sub: true, out: (t) => {
          said += t;
          if (said.length > MOST) throw new Full();
        }, deep: flow.deep + 1 });
        out += said.replace(/\n+$/, "");
        continue;
      }
      if (text[i + 1] === "{") {
        const end = close(text, i + 1);
        out += await this.brace(text.slice(i + 2, end), flow);
        i = end + 1;
        continue;
      }
      const m = /^\$([A-Za-z_]\w*|[\d@*?$#!-])/.exec(text.slice(i, i + 200));
      if (!m) {
        out += text[i++];
        continue;
      }
      const v = this.value(m[1]!, flow);
      if (v === undefined && flow.run?.opts.has("u") && /\w/.test(m[1]!)) throw new SyntaxFault(`${m[1]}: unbound variable`);
      out += /^\w/.test(m[1]!) ? (v ?? "").split(GAP)[0] : (v ?? "");
      i += m[0].length;
    }
    return out;
  }

  /** What a name stands for. A list comes as a list. */
  value(name: string, flow: Flow): string | undefined {
    const { env } = flow.level;
    switch (name) {
      case "?": return String(this.code);
      case "$": return "1789";
      case "!": return String(this.jobs[this.jobs.length - 1]?.pid ?? "");
      case "-": return [...(flow.run?.opts ?? [])].join("");
      case "*": return (env.get("@") ?? "").split(GAP).join(" ");
      case "@": case "#": return env.get(name) ?? (name === "#" ? "0" : "");
      case "RANDOM": return String(Math.floor(Math.random() * 32768));
      case "SECONDS": return String(Math.floor(performance.now() / 1000));
      case "PWD": return flow.level.cwd;
      default: return env.get(name);
    }
  }

  /** Whatever can be in `${}`. */
  private async brace(inner: string, flow: Flow): Promise<string> {
    const { env } = flow.level;
    const m = /^(#(?=[\w@*])|!)?([A-Za-z_]\w*|\d+|[@*?$#!-])(?:\[([^\]]*)\])?([^]*)$/.exec(inner);
    if (!m) throw new SyntaxFault(`\${${inner}}: bad substitution`);
    const [, sign, name, at, how] = m as unknown as [string, string | undefined, string, string | undefined, string];
    const all = at === "@" || at === "*" || ((name === "@" || name === "*") && at === undefined), whole = this.value(name === "*" ? "@" : name, flow);
    const items = !whole ? [] : whole.split(GAP), glue = at === "*" || name === "*" ? " " : GAP;
    let got = all ? items : [];
    if (!all) {
      const n = at === undefined ? 0 : Number(this.sum(await this.dollars(at, flow), flow.level)), one = whole === "" ? "" : items[n < 0 ? items.length + n : n];
      got = one === undefined ? [] : [one];
    }
    if (sign === "#") return String(all ? items.length : [...(got[0] ?? "")].length);
    if (sign === "!") return all && at !== undefined ? items.map((_, i) => i).join(glue) : (this.value(got[0] ?? "", flow) ?? "");
    if (!how) {
      if (got.length === 0 && !all && flow.run?.opts.has("u")) throw new SyntaxFault(`${name}: unbound variable`);
      return got.join(glue);
    }
    const plain = async (t: string) => this.dollars(t.replace(/^(["'])([^]*)\1$/, "$2"), flow);
    const or = /^(:?)([-=+?])([^]*)$/.exec(how);
    if (or) {
      const none = got.length === 0 || (or[1] === ":" && got.join("") === "");
      if (or[2] === "+") return none ? "" : plain(or[3]!);
      if (!none) return got.join(glue);
      const t = await plain(or[3]!);
      if (or[2] === "?") throw new SyntaxFault(`${name}: ${t || "parameter null or not set"}`);
      if (or[2] === "=") env.set(name, t);
      return t;
    }
    let turn: ((s: string) => string) | null = null;
    const cut = /^(##?|%%?)([^]*)$/.exec(how), swap = /^\/([/#%]?)((?:\\[^]|[^/\\])*)(?:\/([^]*))?$/.exec(how), part = /^:([^:]+)(?::([^]+))?$/.exec(how), size = /^(\^\^?|,,?)$/.exec(how);
    if (cut) {
      const re = glob(await plain(cut[2]!)), most = cut[1]!.length === 2, front = cut[1]![0] === "#";
      turn = (s) => {
        for (let k = 0; k <= s.length; k++) {
          const n = most ? s.length - k : k;
          if (re.test(front ? s.slice(0, n) : s.slice(s.length - n))) return front ? s.slice(n) : s.slice(0, s.length - n);
        }
        return s;
      };
    } else if (swap) {
      const like = glob(await plain(swap[2]!), true).source, to = await plain(swap[3] ?? "");
      const re = new RegExp(swap[1] === "#" ? `^(?:${like})` : swap[1] === "%" ? `(?:${like})$` : like, swap[1] === "/" ? "g" : "");
      turn = (s) => (like ? s.replace(re, () => to) : s);
    } else if (part) {
      const from = Number(this.sum(await this.dollars(part[1]!, flow), flow.level)), n = part[2] === undefined ? undefined : Number(this.sum(await this.dollars(part[2], flow), flow.level));
      const slice = <T extends string | string[]>(s: T): T => {
        const a = from < 0 ? Math.max(0, s.length + from) : from;
        return s.slice(a, n === undefined ? undefined : n < 0 ? s.length + n : a + n) as T;
      };
      // Those who are counted from one
      if (all) return (name === "@" || name === "*" ? slice([env.get("0") ?? "sh", ...items]) : slice(items)).join(glue);
      turn = slice;
    } else if (size) turn = (s) => (size[1]!.length === 2 ? s : s.slice(0, 1))[size[1]![0] === "^" ? "toUpperCase" : "toLowerCase"]() + (size[1]!.length === 2 ? "" : s.slice(1));
    if (!turn) throw new SyntaxFault(`\${${inner}}: bad substitution`);
    return got.map(turn).join(glue);
  }

  /** Whole numbers, and what one can do to them. */
  sum(text: string, level: Level): string {
    return String(sum(text, {
      get: (n) => (level.env.get(n) ?? "").split(GAP)[0]!,
      set: (n, v) => void level.env.set(n, v),
      october: () => void this.programs.get("(031")?.(this.call("oct", [], { level, stdin: null, out: this.io.out, err: this.io.out, tty: true, deep: 0 }, level)),
    }));
  }

  /** `{a,b}` and `{1..9}`, before anything else happens. */
  private braces(word: Word): Word[] {
    type Bit = Word[number] & { ch?: boolean };
    const all = word.flatMap((p): Bit[] => (p.quoted || p.from || !p.live ? [{ ...p }] : p.text.split(/(\$\{(?:[^{}]|\{[^}]*\})*\}|\$\((?:[^()]|\([^)]*\))*\))/).flatMap((t, i) => (i % 2 === 1 ? [{ ...p, text: t }] : [...t].map((ch) => ({ ...p, text: ch, ch: true }))))));
    const go = (l: Bit[]): Bit[][] => {
      for (let a = 0; a < l.length; a++) {
        if (!l[a]!.ch || l[a]!.text !== "{") continue;
        let deep = 0, b = a;
        const cuts: number[] = [];
        for (; b < l.length; b++) {
          const t = l[b]!.ch ? l[b]!.text : "";
          if (t === "{") deep++;
          else if (t === "}" && --deep === 0) break;
          else if (t === "," && deep === 1) cuts.push(b);
        }
        if (b >= l.length) continue;
        const inner = l.slice(a + 1, b), m = cuts.length === 0 && inner.every((p) => p.ch) ? /^(-?\d+|[A-Za-z])\.\.(-?\d+|[A-Za-z])(?:\.\.(-?\d+))?$/.exec(inner.map((p) => p.text).join("")) : null;
        let ways: Bit[][];
        if (cuts.length > 0) ways = [a, ...cuts].map((c, i) => l.slice(c + 1, cuts[i] ?? b)).flatMap(go);
        else if (m && /\d/.test(m[1]!) === /\d/.test(m[2]!)) {
          const digits = /\d/.test(m[1]!), n = (s: string) => (digits ? Number(s) : s.charCodeAt(0)), [x, y] = [n(m[1]!), n(m[2]!)], step = Math.max(1, Math.abs(Number(m[3] ?? 1))) * (x <= y ? 1 : -1);
          const wide = digits && [m[1]!, m[2]!].some((s) => /^-?0\d/.test(s)) ? Math.max(m[1]!.length, m[2]!.length) : 0;
          ways = [];
          for (let v = x; (step > 0 ? v <= y : v >= y) && ways.length < LAPS; v += step) ways.push([{ ...l[a]!, ch: false, text: digits ? String(v).padStart(wide, "0") : String.fromCharCode(v) }]);
        } else continue;
        const rest = go(l.slice(b + 1));
        return ways.flatMap((w) => rest.map((r) => [...l.slice(0, a), ...w, ...r]));
      }
      return [l];
    };
    return all.some((p) => p.ch && p.text === "{") ? go(all).map((l) => {
      const out: Word = [];
      for (const { text, quoted, live, from } of l) {
        const last = out[out.length - 1];
        if (last && last.quoted === quoted && last.live === live && !last.from && !from) last.text += text;
        else out.push({ text, quoted, live, ...(from ? { from } : {}) });
      }
      return out;
    }) : [word];
  }

  private house(text: string, level: Level): string {
    return text.replace(/^~([\w-]*)(?=\/|$)/, (was, who: string) => {
      if (!who) return level.env.get("HOME") ?? "/";
      const all = this.at("/etc/passwd", { ...level, user: "root" });
      return (typeof all === "string" ? undefined : textOf(all).split("\n").map((l) => l.split(":")).find((l) => l[0] === who)?.[5]) ?? was;
    });
  }

  /** One word that stays one, and what it would match if it were a pattern. */
  private async one(word: Word, flow: Flow): Promise<{ text: string; like: string }> {
    let text = "", like = "";
    for (const [n, p] of word.entries()) {
      let t = p.from ? await this.lent(p.text, flow) : n === 0 && !p.quoted ? this.house(p.text, flow.level) : p.text;
      if (p.live && t.includes("$")) t = (await this.dollars(t, flow)).split(GAP).join(" ");
      text += p.quoted ? t : t.replace(/\\([*?[\]\\])/g, "$1");
      like += p.quoted ? t.replace(/[\\*?[\]]/g, "\\$&") : t;
    }
    return { text, like };
  }

  /** `<(this)`: what it says, as a file. */
  private async lent(text: string, flow: Flow): Promise<string> {
    let said = "";
    await this.script(text, { ...flow, level: { ...flow.level, env: new Map(flow.level.env) }, tty: false, sub: true, deep: flow.deep + 1, out: (t) => void (said = (said + t).slice(0, MOST)) });
    const kids = this.at("/dev/fd", { ...flow.level, user: "root" });
    if (typeof kids === "string") return "/dev/null";
    const n = String(63 - (kidsOf(kids).size % 40));
    kidsOf(kids).delete(n);
    kidsOf(kids).set(n, { kind: "file", mode: 0o600, owner: flow.level.user, text: said });
    return `/dev/fd/${n}`;
  }

  private async expand(word: Word, flow: Flow): Promise<string[]> {
    const out: string[] = [];
    for (const w of this.braces(word)) out.push(...(await this.spread(w, flow)));
    return out;
  }

  private async spread(word: Word, flow: Flow): Promise<string[]> {
    const { level } = flow, ifs = level.env.get("IFS") ?? " \t\n";
    let bits: Array<{ text: string; quoted: boolean }> = [];
    const words: Array<typeof bits> = [];
    let any = false;
    const next = () => {
      if (bits.length > 0 || any) words.push(bits);
      bits = [];
      any = false;
    };
    for (const [n, p] of word.entries()) {
      if (p.from) {
        bits.push({ text: await this.lent(p.text, flow), quoted: true });
        any = true;
        continue;
      }
      let text = n === 0 && !p.quoted ? this.house(p.text, level) : p.text;
      const live = p.live && text.includes("$");
      if (live) text = await this.dollars(text, flow);
      if (p.quoted || !live) {
        // "$@" is as many words as there are, and none if there are none
        if (live && text === "" && /^\$(?:@|\{@[^]*\}|\{\w+\[@\][^]*\})$/.test(p.text)) continue;
        text.split(p.quoted ? GAP : "\0").forEach((t, i) => {
          if (i > 0) next();
          bits.push({ text: t, quoted: p.quoted });
          any ||= p.quoted || t !== "";
        });
        continue;
      }
      // What comes out of a dollar falls apart at the spaces
      const at = [...ifs, GAP], hard = at.filter((ch) => !" \t\n".includes(ch));
      let run = "";
      const cut = () => {
        if (run) {
          bits.push({ text: run, quoted: false });
          any = true;
        }
        run = "";
        next();
      };
      for (const ch of text) {
        if (!at.includes(ch)) run += ch;
        else {
          if (hard.includes(ch) && ch !== GAP && !run && !any) any = true;
          cut();
        }
      }
      if (run) {
        bits.push({ text: run, quoted: false });
        any = true;
      }
    }
    if (any) words.push(bits);
    return words.flatMap((w) => {
      const text = w.map((b) => b.text).join("");
      if (!w.some((b) => !b.quoted && /[*?[]/.test(b.text))) return [text];
      const like = w.map((b) => (b.quoted ? b.text.replace(/[\\*?[\]]/g, "\\$&") : b.text)).join("");
      const found = wild(like) ? this.matching(like, level) : [];
      return found.length > 0 ? found : [text];
    });
  }

  private matching(pattern: string, level: Level): string[] {
    const parts = pattern.split("/").filter((p, i) => p || i === 0);
    let at = parts[0] === "" ? ["/"] : [""];
    for (const p of parts[0] === "" ? parts.slice(1) : parts) {
      const next: string[] = [];
      for (const a of at) {
        if (!wild(p)) {
          const name = p.replace(/\\([^])/g, "$1");
          if (typeof this.at(a + name || ".", level) !== "string") next.push(`${a}${name}/`);
          continue;
        }
        const d = this.at(a || ".", level), re = glob(p);
        if (typeof d === "string" || d.kind !== "dir" || !may(d, level.user, 4)) continue;
        for (const [k, f] of [...kidsOf(d)].sort(([x], [y]) => (x < y ? -1 : 1))) if (re.test(k) && !f.unlisted && (p.startsWith(".") || !k.startsWith("."))) next.push(`${a}${k}/`);
      }
      at = next;
    }
    return at.map((a) => a.slice(0, -1));
  }

  // ── Running ──

  /** A line from the keyboard. If it is not over yet, the next one belongs to it. */
  async line(text: string): Promise<void> {
    const { io } = this;
    this.ran = 0;
    const out = (t: string) => io.out(t);
    try {
      // Everybody knows this one by heart
      if (/(?:^|;)\s*([^\s;]+)\s*\(\)\s*\{\s*\1\s*\|\s*\1\s*&\s*\}\s*;\s*\1\s*$/.test(text)) {
        await this.programs.get(":(")?.(this.call(":", [], { level: this.level, stdin: null, out, err: out, tty: true, deep: 0 }, this.level));
        this.code = 254;
        return;
      }
      for (let whole = text; ; ) {
        try {
          parse(whole, this.aliases);
        } catch (e) {
          const more = e instanceof Unfinished ? await io.ask("> ") : null;
          if (more !== null) {
            whole += `\n${more}`;
            if (this.history[this.history.length - 1] === text) this.history[this.history.length - 1] = whole;
            text = whole;
            continue;
          }
        }
        break;
      }
      await this.script(text, { level: this.level, stdin: null, out, err: out, tty: true, deep: 0, run: { opts: this.opts, known: this.aliases } });
    } catch (e) {
      if (e instanceof Jump) this.code = e.n;
      else if (!(e instanceof Stop)) throw e;
      else {
        io.out("^C\n");
        this.code = 130;
      }
    } finally {
      for (const n of this.news.splice(0)) io.out(n);
    }
  }

  /** Any number of lines. Mistakes in them are printed, and are not thrown. */
  async script(text: string, flow: Flow): Promise<number> {
    if (flow.deep > DEEPEST) {
      flow.err("sh: maximum nesting level exceeded. It is turtles, and then it is Genjii\n");
      return (this.code = 1);
    }
    const inner = { ...flow, run: flow.run ?? { opts: new Set<string>() } };
    try {
      return await this.run(parse(text, flow.deep === 0 ? inner.run.known : undefined), inner);
    } catch (e) {
      if (e instanceof SyntaxFault) {
        flow.err(`sh: ${e.message}\n`);
        return (this.code = 2);
      }
      if (e instanceof Full) return (this.code = 141);
      if (e instanceof Jump && (e.kind === "exit" ? flow.deep > 0 : e.kind !== "return" || !flow.kept)) return (this.code = e.n);
      throw e;
    }
  }

  private async run(n: Node, flow: Flow): Promise<number> {
    // Even an endless loop lets the campus draw a frame now and then
    if (++this.ran % 40 === 0) await this.io.sleep(0);
    if (this.io.stopped()) throw new Stop();
    switch (n.t) {
      case "list": {
        let skip = false;
        for (const { node, then, text } of n.items) {
          const asked = then === "&&" || then === "||";
          if (!skip) {
            if (then === "&") this.behind(node, text, flow);
            else await this.run(node, asked ? { ...flow, calm: true } : flow);
            if (this.code !== 0 && !asked && !flow.calm && flow.run?.opts.has("e") && !(node.t === "pipe" && node.not) && (flow.deep > 0 || flow.sub)) throw new Jump("exit", this.code);
          }
          skip = then === "&&" ? this.code !== 0 : then === "||" ? this.code === 0 : false;
        }
        return this.code;
      }
      case "sub":
        try {
          return await this.run(n.body, { ...flow, sub: true, run: { opts: new Set(flow.run?.opts) }, level: { ...flow.level, env: new Map(flow.level.env) } });
        } catch (e) {
          if (e instanceof Jump && e.kind === "exit") return (this.code = e.n);
          throw e;
        }
      case "to": {
        const to = await this.aim(n.redirects, flow);
        if (typeof to === "number") return (this.code = to);
        try {
          await this.run(n.body, to.flow);
        } catch (e) {
          if (!(e instanceof Full)) throw e;
        } finally {
          this.code = to.done() || this.code;
        }
        return this.code;
      }
      case "def":
        this.functions.set(n.name, n.body);
        return (this.code = 0);
      case "let":
        return (this.code = Number(this.sum(n.sum.includes("$") ? await this.dollars(n.sum, flow) : n.sum, flow.level)) === 0 ? 1 : 0);
      case "is":
        return (this.code = (await this.holds(n.words, flow)) ? 0 : 1);
      case "for": {
        const over = n.words ? (await Promise.all(n.words.map((w) => this.expand(w, flow)))).flat() : (flow.level.env.get("@") || "").split(GAP).filter(Boolean);
        this.code = 0;
        for (const v of over.slice(0, LAPS)) {
          flow.level.env.set(n.name, v);
          if (await this.lap(n.body, flow)) break;
        }
        return this.code;
      }
      case "count": {
        const go = async (t: string) => this.sum(t.includes("$") ? await this.dollars(t, flow) : t, flow.level);
        await go(n.from);
        this.code = 0;
        for (let i = 0; i < LAPS && (!n.test.trim() || (await go(n.test)) !== "0"); i++) {
          if (await this.lap(n.body, flow)) break;
          await go(n.step);
        }
        return this.code;
      }
      case "while": {
        let code = 0;
        for (let i = 0; i < LAPS; i++) {
          if (((await this.run(n.test, { ...flow, calm: true })) === 0) === n.until) return (this.code = code);
          if (await this.lap(n.body, flow)) return this.code;
          code = this.code;
          await this.io.sleep(i < 400 ? 0 : 12);
        }
        flow.err("sh: that is enough of that\n");
        return (this.code = 1);
      }
      case "if":
        if ((await this.run(n.test, { ...flow, calm: true })) === 0) return this.run(n.yes, flow);
        return n.no ? this.run(n.no, flow) : (this.code = 0);
      case "case": {
        const { text } = await this.one(n.word, flow);
        for (const arm of n.arms) for (const w of arm.like) if (glob((await this.one(w, flow)).like).test(text)) return arm.body ? this.run(arm.body, flow) : (this.code = 0);
        return (this.code = 0);
      }
      case "pipe": {
        // Nothing but names: that is another kind of pipe
        const names = n.parts.map((q) => (q.t === "cmd" && q.redirects.length === 0 && q.words.length === 1 && q.words[0]!.length === 1 ? q.words[0]![0]!.text : ""));
        const laid = names.every((w) => w && !this.functions.has(w) && !OWN[w] && typeof this.which(w, flow.level) === "string") ? await this.programs.get("|")?.(this.call("|", names, flow, flow.level)) : undefined;
        if (typeof laid === "number") return (this.code = laid);
        let { stdin } = flow, worst = 0;
        for (const [i, part] of n.parts.entries()) {
          if (i === n.parts.length - 1) {
            await this.run(part, { ...flow, stdin });
            break;
          }
          let said = "";
          try {
            await this.run(part, { ...flow, sub: true, level: { ...flow.level, env: new Map(flow.level.env) }, stdin, tty: false, out: (t) => {
              said += t;
              if (said.length > MOST) throw new Full();
            } });
            worst = this.code || worst;
          } catch (e) {
            if (e instanceof Jump && e.kind === "exit") worst = e.n || worst;
            else if (!(e instanceof Full)) throw e;
          }
          stdin = { rest: said };
        }
        if (flow.run?.opts.has("pipefail")) this.code ||= worst;
        if (n.not) this.code = this.code === 0 ? 1 : 0;
        return this.code;
      }
      case "cmd":
        return (this.code = await this.command(n.words, n.redirects, n.lists, flow));
    }
  }

  /** Once round. True: that was the last. */
  private async lap(body: Node, flow: Flow): Promise<boolean> {
    try {
      await this.run(body, flow);
      return false;
    } catch (e) {
      if (!(e instanceof Jump) || (e.kind !== "break" && e.kind !== "continue")) throw e;
      if (e.n > 1) throw new Jump(e.kind, e.n - 1);
      this.code = 0;
      return e.kind === "break";
    }
  }

  /** What is between `[[` and `]]`. */
  private async holds(words: Word[], flow: Flow): Promise<boolean> {
    let i = 0;
    const plain = (k = i) => (words[k]?.length === 1 && !words[k]![0]!.quoted ? words[k]![0]!.text : null);
    const ask = async (...args: string[]) => (await this.programs.get(":test")!(this.call("test", args, { ...flow, stdin: null }, flow.level))) === 0;
    const prime = async (idle: boolean): Promise<boolean> => {
      if (plain() === "!") return i++, !(await prime(idle));
      if (plain() === "(") {
        i++;
        const v = await or(idle);
        i++;
        return v;
      }
      if (i >= words.length) throw new SyntaxFault("syntax error in conditional expression");
      const first = plain();
      if (first && /^-[a-zA-Z]$/.test(first) && i + 1 < words.length && !/^(&&|\|\||\)|==?|!=|=~|-\w\w)$/.test(plain(i + 1) ?? "")) {
        const w = words[i + 1]!;
        i += 2;
        if (idle) return false;
        const { text } = await this.one(w, flow);
        return first === "-v" ? flow.level.env.has(text) : ask(first, text);
      }
      const a = words[i++]!, o = plain();
      if (!o || !/^(==?|!=|=~|<|>|-\w\w)$/.test(o)) return !idle && (await this.one(a, flow)).text !== "";
      const b = words[i + 1];
      if (!b) throw new SyntaxFault("syntax error in conditional expression");
      i += 2;
      if (idle) return false;
      const x = (await this.one(a, flow)).text, y = await this.one(b, flow);
      if (o === "<" || o === ">") return o === "<" ? x < y.text : x > y.text;
      if (o === "=~") {
        let m: RegExpExecArray | null;
        try {
          m = new RegExp(y.text).exec(x);
        } catch {
          throw new SyntaxFault("syntax error in conditional expression: that is no pattern that Patchouli knows");
        }
        flow.level.env.set("BASH_REMATCH", m ? m.map((s) => s ?? "").join(GAP) : "");
        return m !== null;
      }
      if (/^-/.test(o)) return ask(this.sum(x || "0", flow.level), o, this.sum(y.text || "0", flow.level));
      return glob(y.like).test(x) === (o !== "!=");
    };
    const and = async (idle: boolean): Promise<boolean> => {
      let v = await prime(idle);
      while (plain() === "&&") {
        i++;
        const w = await prime(idle || !v);
        v &&= w;
      }
      return v;
    };
    const or = async (idle: boolean): Promise<boolean> => {
      let v = await and(idle);
      while (plain() === "||") {
        i++;
        const w = await and(idle || v);
        v ||= w;
      }
      return v;
    };
    const v = await or(false);
    if (i < words.length) throw new SyntaxFault("syntax error in conditional expression");
    return v;
  }

  /** Where it comes from and where it goes. A number: that cannot be. */
  private async aim(redirects: readonly Redirect[], flow: Flow): Promise<{ flow: Flow; files: boolean; done(): number } | number> {
    let { stdin, out, err, tty } = flow;
    const files: Array<{ path: string; append: boolean; text: string }> = [];
    for (const r of redirects) {
      if (r.op === "2>&1") {
        err = out;
        continue;
      }
      if (r.op === ">&2") {
        out = err;
        continue;
      }
      if (r.op === "<<") {
        stdin = { rest: (await Promise.all(r.to.map(async (p) => (p.live && p.text.includes("$") ? (await this.dollars(p.text, flow)).split(GAP).join(" ") : p.text)))).join("") };
        continue;
      }
      const { text: path } = await this.one(r.to, flow);
      if (r.op === "<<<") {
        stdin = { rest: `${path}\n` };
        continue;
      }
      if (r.op === "<") {
        const t = this.read(path, flow.level);
        if (t instanceof Error) {
          flow.err(`sh: ${path}: ${t.message}\n`);
          return 1;
        }
        stdin = { rest: t };
        continue;
      }
      if (/^\/dev\/(stdout|stderr|tty)$/.test(path)) {
        const to = path.endsWith("out") ? out : path.endsWith("err") ? err : (t: string) => this.io.out(t);
        if (r.op.startsWith("2")) err = to;
        else out = to;
        if (r.op.startsWith("&")) err = to;
        continue;
      }
      const f = this.at(path, flow.level);
      const why = typeof f !== "string" ? (f.kind === "dir" ? "Is a directory" : may(f, flow.level.user, 2) ? null : "Permission denied") : null;
      if (why) {
        flow.err(`sh: ${path}: ${why}\n`);
        return 1;
      }
      const to = { path, append: r.op.endsWith(">>"), text: "" };
      files.push(to);
      const into = (t: string) => {
        to.text += t;
        if (to.text.length > MOST) throw new Full();
      };
      if (!r.op.startsWith("2")) {
        out = into;
        tty = false;
      }
      if (r.op.startsWith("2") || r.op.startsWith("&")) err = into;
    }
    return {
      flow: { ...flow, stdin, out, err, tty },
      files: files.length > 0,
      done: () => {
        let code = 0;
        for (const f of files) {
          const why = this.write(f.path, f.text, f.append, flow.level);
          if (!why) continue;
          flow.err(`sh: ${f.path}: ${why}\n`);
          code = 1;
        }
        return code;
      },
    };
  }

  /** `name=value`, `name[3]=value`, `name+=more`. */
  async assign(name: string, at: string | undefined, more: boolean, value: string, flow: Flow): Promise<void> {
    const { env } = flow.level;
    if (at === undefined) return void env.set(name, more ? (env.get(name) ?? "") + value : value);
    const l = env.get(name) ? env.get(name)!.split(GAP) : [], n = Number(this.sum(await this.dollars(at, flow), flow.level)), k = n < 0 ? l.length + n : n;
    if (k > 999) throw new SyntaxFault(`${name}[${at}]: bad array subscript. It is a very long shelf`);
    while (l.length <= k) l.push("");
    l[k] = more ? l[k]! + value : value;
    env.set(name, l.join(GAP));
  }

  private async command(words: Word[], redirects: readonly Redirect[], lists: readonly List[], flow: Flow): Promise<number> {
    // NAME=value in front of everything else
    const ahead: Array<[string, string | undefined, boolean, string]> = [];
    let first = 0;
    for (; first < words.length; first++) {
      const w = words[first]!, m = w[0]!.quoted ? null : /^([A-Za-z_]\w*)(?:\[([^\]]+)\])?(\+?)=/.exec(w[0]!.text);
      if (!m) break;
      const value = await this.one([{ ...w[0]!, text: this.house(w[0]!.text.slice(m[0].length), flow.level) }, ...w.slice(1)], flow);
      ahead.push([m[1]!, m[2], m[3] === "+", value.text]);
    }
    const argv: string[] = [];
    for (const w of words.slice(first)) {
      // `export X=$Y` is one word, whatever is in Y
      if (argv.length > 0 && /^(export|local|declare|readonly|typeset)$/.test(argv[0]!) && !w[0]!.quoted && /^\w+\+?=/.test(w[0]!.text)) argv.push((await this.one(w, flow)).text);
      else argv.push(...(await this.expand(w, flow)));
    }
    for (const l of lists) {
      const got = (await Promise.all(l.words.map((w) => this.expand(w, flow)))).flat();
      if (argv.length > 0) argv.push(`${l.name}=${got.join(GAP)}`);
      else flow.level.env.set(l.name, [...(l.more && flow.level.env.get(l.name) ? [flow.level.env.get(l.name)!] : []), ...got].join(GAP));
    }

    const to = await this.aim(redirects, flow);
    if (typeof to === "number") return to;
    let code = 0;
    try {
      if (argv.length === 0) {
        // Whatever was run to find the value out has the last word
        code = words.length > 0 && words.some((w) => w.some((p) => p.live && p.text.includes("$("))) ? this.code : 0;
        for (const [k, at, more, v] of ahead) await this.assign(k, at, more, v, flow);
        if (words.length === 0 && to.flow.stdin !== flow.stdin && !to.flow.tty) to.flow.out(to.flow.stdin?.rest ?? "");
      } else {
        const { env } = flow.level, was = new Map(ahead.map(([k]) => [k, env.get(k)]));
        for (const [k, at, more, v] of ahead) await this.assign(k, at, more, v, flow);
        if (flow.run?.opts.has("x")) to.flow.err(`+ ${argv.map((a) => (/^[\w@%+=:,./-]+$/.test(a) ? a : `'${a}'`)).join(" ")}\n`);
        try {
          code = await this.exec(argv, to.flow);
        } finally {
          for (const [k, v] of was) if (v === undefined) env.delete(k);
          else env.set(k, v);
        }
      }
    } catch (e) {
      if (e instanceof Jump) to.done();
      if (!(e instanceof Full) || !to.files) throw e;
      code = 1;
    }
    return to.done() || code;
  }

  private call(name: string, args: string[], flow: Flow, level: Level): Call {
    return {
      name, args, stdin: flow.stdin?.rest ?? null, out: flow.out, err: flow.err, tty: flow.tty, level, sh: this, io: this.io,
      run: (argv, as = level) => this.exec(argv, { ...flow, level: as, deep: flow.deep + 1 }),
      script: (text, as = level) => this.script(text, { ...flow, level: as, deep: flow.deep + 1, run: { opts: new Set() } }),
      hear: async (argv) => {
        let said = "";
        const out = (t: string) => void (said = (said + t).slice(0, MOST));
        await this.exec(argv, { ...flow, level, stdin: null, out, err: out, tty: false, deep: flow.deep + 1 });
        return said;
      },
    };
  }

  /** One program, or one script. */
  async exec(argv: string[], flow: Flow, plain = false): Promise<number> {
    if (flow.deep > DEEPEST * 2) {
      flow.err("sh: maximum nesting level exceeded. It is turtles, and then it is Genjii\n");
      return 1;
    }
    if (argv.length === 0) return 0;
    const [name, ...args] = argv as [string, ...string[]];
    const call = (prog: Program, level: Level) => prog(this.call(base(name), args, flow, level));
    const def = plain ? undefined : this.functions.get(name);
    if (def) return this.within(def, args, flow);
    const own = OWN[name] && (await OWN[name](this, args, flow));
    if (typeof own === "number") return own;
    const inside = this.programs.get(`:${name}`);
    if (inside) return (await call(inside, flow.level)) ?? 0;
    const at = this.which(name, flow.level);
    if (typeof at === "string") {
      if (at !== "command not found") flow.err(`sh: ${name}: ${at}\n`);
      else return (await call(this.programs.get("?")!, flow.level)) ?? 127;
      return at === "Permission denied" ? 126 : 127;
    }
    if (at.file.kind === "dir") {
      flow.err(`sh: ${name}: Is a directory\n`);
      return 126;
    }
    if (!may(at.file, flow.level.user, 1)) {
      flow.err(`sh: ${name}: Permission denied\n`);
      return 126;
    }
    // Whoever owns it lends their name to whoever runs it
    const as: Level = at.file.mode & SUID && !ASKS.has(at.file.prog ?? "") ? { ...flow.level, user: at.file.owner, env: new Map(flow.level.env) } : flow.level;
    if (at.file.prog) {
      const prog = this.programs.get(at.file.prog);
      return prog ? ((await call(prog, as)) ?? 0) : 127;
    }
    const text = textOf(at.file), by = /^#!\s*(\S+)(?:[ \t]+([^\n]+))?/.exec(text), who = by ? (base(by[1]!) === "env" ? (by[2] ?? "").replace(/^-S\s+/, "") : `${base(by[1]!)} ${by[2] ?? ""}`).trim().split(/\s+/) : [];
    // Not every script is one of ours
    if (who[0] && !/^(sh|bash|zsh|dash|ksh)$/.test(who[0])) return this.exec([...who, name, ...args], { ...flow, level: as, deep: flow.deep + 1 });
    const level = { ...as, env: given(new Map(as.env), name, args) }, known = new Map(this.functions);
    // They keep their functions to themselves
    try {
      return await this.whole(text, { ...flow, level, deep: flow.deep + 1, run: { opts: new Set(/\s-(\w+)/.exec(by?.[2] ?? "")?.[1] ?? "") } });
    } finally {
      this.functions.clear();
      for (const [k, v] of known) this.functions.set(k, v);
    }
  }

  /** A script, and what it wanted done at the end. */
  async whole(text: string, flow: Flow): Promise<number> {
    try {
      return await this.script(text, flow);
    } finally {
      const { bye } = flow.run ?? {};
      if (bye) {
        const { code } = this;
        flow.run!.bye = undefined;
        await this.script(bye, flow);
        this.code = code;
      }
    }
  }

  /** Something that was defined here, with its own `$1` and its own locals. */
  private async within(body: Node, args: string[], flow: Flow): Promise<number> {
    const { env } = flow.level, mine = [...env].filter(([k]) => /^(\d+|[@#])$/.test(k)), kept = new Map<string, string | undefined>();
    given(env, env.get("0") ?? "sh", args);
    try {
      return await this.run(body, { ...flow, kept, deep: flow.deep + 1 });
    } catch (e) {
      if (e instanceof Jump && e.kind === "return") return e.n;
      throw e;
    } finally {
      for (const [k, v] of kept) if (v === undefined) env.delete(k);
      else env.set(k, v);
      for (const k of [...env.keys()]) if (/^(\d+|[@#])$/.test(k)) env.delete(k);
      for (const [k, v] of mine) env.set(k, v);
    }
  }

  // ── Behind one's back ──

  /** It goes on, and we do too. It has nothing to type on. */
  private behind(node: Node, text: string, flow: Flow): void {
    let n = 2, over = false, said = 0, wake: (() => void) | null = null;
    // One is taken
    while (this.jobs.some((j) => j.n === n)) n++;
    this.code = 0;
    if (n > 9) return flow.err("sh: fork: that is enough shadows for one person\n");
    const stopped = () => over || this.io.gone();
    const sleep = (ms: number) => new Promise<void>((ok, no) => {
      const t = setTimeout(done, ms);
      function done(): void {
        clearTimeout(t);
        wake = null;
        if (stopped()) no(new Stop());
        else ok();
      }
      wake = done;
    });
    const io: Io = { ...this.io, stopped, sleep, clear: () => {}, up: () => {}, cursor: () => {}, read: () => {}, shut: () => {}, ask: async () => null, key: async () => (await sleep(50), null), mux: () => 1 };
    const talk = (out: (t: string) => void) => (t: string) => {
      said += t.length;
      if (stopped() || said > MOST / 2) throw new Stop();
      out(t);
    };
    const level = { ...flow.level, env: new Map(flow.level.env) }, sh = new Shell(this.root, this.programs, io, level.user, level.cwd, {});
    for (const [k, v] of this.functions) sh.functions.set(k, v);
    const job: Job = { n, pid: (this.born += 7), text, state: "Running", over: Promise.resolve(), stop: () => {
      over = true;
      job.state = "Terminated";
      wake?.();
    } };
    job.over = sh.run(node, { ...flow, level, sub: true, tty: false, out: talk(flow.out), err: talk(flow.err) }).then((c) => c, (e: unknown) => (e instanceof Jump ? e.n : 1)).then((c) => {
      if (job.state === "Running") job.state = c === 0 ? "Done" : `Exit ${c}`;
      this.jobs.splice(this.jobs.indexOf(job), 1);
      this.news.push(`[${n}]+  ${job.state.padEnd(10)} ${text}\n`);
    });
    this.jobs.push(job);
    if (flow.deep === 0) flow.err(`[${n}] ${job.pid}\n`);
  }

  /** What stands in front of the cursor. */
  prompt(): string {
    const { user, cwd, env, root } = this.level, home = env.get("HOME") ?? "/", at = cwd === home || (home !== "/" && cwd.startsWith(`${home}/`)) ? `~${cwd.slice(home.length)}` : cwd, end = user === "root" ? "#" : "$";
    const own = env.get("PS1");
    if (own === undefined) return `${user}@${root ? (env.get("HOSTNAME") ?? "gourd") : "kappa-tty"}:${at}${end} `;
    return own.replace(/\\(\[|\]|033|e|[uhHwWn$!t\\])/g, (_, k: string) => ({ u: user, h: "kappa-tty", H: "kappa-tty", w: at, W: base(at), n: " ", $: end, "!": String(this.history.length + 1), t: new Date().toTimeString().slice(0, 8), "\\": "\\", "033": "\x1b", e: "\x1b" }[k] ?? "")).slice(0, 200);
  }

  // ── Before it is run ──

  /** `!!` and its family. Null: there is no such line. */
  recall(line: string): string | null {
    let ok = true;
    const h = this.history, swap = /^\^([^^]+)\^([^^]*)\^?$/.exec(line);
    if (swap) return h.length > 0 && h[h.length - 1]!.includes(swap[1]!) ? h[h.length - 1]!.replace(swap[1]!, () => swap[2]!) : null;
    const out = line.replace(/(^|\s)!(!|\$|\*|\d+|-\d+|[A-Za-z]\w*)/g, (_all, gap: string, what: string) => {
      const words = (h[h.length - 1] ?? "").trim().split(/\s+/);
      if (what === "$" || what === "*") return gap + (what === "$" ? words[words.length - 1]! : words.slice(1).join(" "));
      const was = what === "!" ? h[h.length - 1] : /^-/.test(what) ? h[h.length + Number(what)] : /^\d/.test(what) ? h[Number(what) - 1] : [...h].reverse().find((l) => l.startsWith(what));
      if (was === undefined) ok = false;
      return gap + (was ?? "");
    });
    return ok ? out : null;
  }

  /** What the last word could become. */
  complete(line: string): { from: number; options: string[] } {
    const dollar = /\$(\w*)$/.exec(line);
    if (dollar) return { from: line.length - dollar[1]!.length, options: [...this.level.env.keys()].filter((k) => /^[A-Za-z_]/.test(k) && k.startsWith(dollar[1]!)).sort() };
    const from = Math.max(line.lastIndexOf(" "), line.lastIndexOf("|"), line.lastIndexOf(";"), line.lastIndexOf(">")) + 1;
    const word = line.slice(from), first = /(^|[|;&(]\s*|sudo\s+)$/.test(line.slice(0, from).trimStart());
    const { level } = this;
    if (first && !word.includes("/")) {
      const names = new Set([...[...this.programs.keys()].filter((k) => k.startsWith(":")).map((k) => k.slice(1)), ...Object.keys(OWN), ...this.functions.keys(), ...this.aliases.keys()]);
      for (const d of (level.env.get("PATH") ?? "").split(":")) {
        const f = this.at(d, level);
        if (typeof f !== "string") for (const [k, v] of kidsOf(f)) if (!v.unlisted) names.add(k);
      }
      return { from, options: [...names].filter((k) => /^\w/.test(k) && k.startsWith(word)).sort() };
    }
    const argv = (line.slice(0, from).split(/[|;&(]/).pop() ?? "").trim().split(/\s+/), more = word.startsWith("-") ? [] : next(argv, (dir) => {
      const d = this.at(dir, level);
      return typeof d === "string" ? [] : [...kidsOf(d).keys()];
    }).filter((k) => k.startsWith(word)).sort();
    if (more.length > 0 && !word.includes("/")) return { from, options: more };
    const only = argv[0] === "cd" || argv[0] === "rmdir" || argv[0] === "pushd";
    const cut = word.lastIndexOf("/") + 1, stem = word.slice(cut);
    const d = this.at(word.slice(0, cut).replace(/^~/, level.env.get("HOME") ?? "/") || ".", level);
    if (typeof d === "string" || d.kind !== "dir" || !may(d, level.user, 4)) return { from, options: [] };
    return { from, options: [...kidsOf(d)].filter(([k, f]) => !f.unlisted && (!only || f.kind === "dir") && k.startsWith(stem) && (stem.startsWith(".") || !k.startsWith("."))).map(([k, f]) => word.slice(0, cut) + k + (f.kind === "dir" ? "/" : "")).sort() };
  }
}
