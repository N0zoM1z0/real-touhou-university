/**
 * The shell itself (`shell.ts`). It runs programs that are all functions of ours, on files that are all in memory.
 * Nothing in here evaluates anything, and nothing typed leaves the page.
 */
import { base, type File, glob, join, kidsOf, look, may, parent, SUID, textOf } from "./files";
import { type Node, parse, SyntaxFault, type Word } from "./syntax";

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
  shut(): void;
}

export interface Level {
  user: string;
  cwd: string;
  env: Map<string, string>;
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

interface Flow {
  level: Level;
  stdin: string | null;
  out(text: string): void;
  err(text: string): void;
  tty: boolean;
  /** Scripts inside scripts. */
  deep: number;
}

/** These are lent the name as well, and ask first. */
const ASKS: ReadonlySet<string> = new Set(["su", "sudo", "passwd"]);
const MOST = 120_000;
const LAPS = 400;

export class Shell {
  readonly levels: Level[];
  readonly history: string[] = [];
  code = 0;
  private ran = 0;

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
    this.levels.push({ user, cwd, env });
  }

  /** One down. False if that was the last. */
  pop(): boolean {
    if (this.levels.length === 1) return false;
    this.levels.pop();
    return true;
  }

  at(path: string, level: Level = this.level): File | string {
    return look(this.root, join(level.cwd, path), level.user);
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
    const f = look(this.root, full, level.user);
    if (typeof f !== "string") {
      if (f.kind === "dir") return "Is a directory";
      if (!may(f, level.user, 2)) return "Permission denied";
      if (f.write) return f.write(text, append);
      f.text = ((append ? textOf(f) : "") + text).slice(-MOST);
      return null;
    }
    return f === "No such file or directory" ? this.put(full, { kind: "file", mode: 0o644, owner: level.user, text }, level) : f;
  }

  /** Something new, or (null) nothing any more. */
  put(full: string, what: File | null, level: Level): string | null {
    const up = look(this.root, parent(full), level.user);
    if (typeof up === "string") return up;
    if (up.kind !== "dir") return "Not a directory";
    if (!may(up, level.user, 2)) return "Permission denied";
    if (typeof up.kids === "function") return "Read-only file system";
    const kids = kidsOf(up), was = kids.get(base(full));
    if (was && up.mode & 0o1000 && was.owner !== level.user && level.user !== "root") return "Operation not permitted";
    if (what) kids.set(base(full), what);
    else kids.delete(base(full));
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
      const f = look(this.root, path, level.user);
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
        let deep = 0, j = i + 1;
        for (; j < text.length; j++) {
          if (text[j] === "(") deep++;
          else if (text[j] === ")" && --deep === 0) break;
        }
        const inner = text.slice(i + 2, j);
        i = j + 1;
        const sum = /^\((.*)\)$/s.exec(inner);
        if (sum) {
          out += this.sum(sum[1]!, flow.level);
          continue;
        }
        let said = "";
        await this.script(inner, { ...flow, level: { ...flow.level, env: new Map(flow.level.env) }, tty: false, out: (t) => {
          said += t;
          if (said.length > MOST) throw new Full();
        }, deep: flow.deep + 1 });
        out += said.replace(/\n+$/, "");
        continue;
      }
      const m = /^\$(?:\{(\w+|[?$#!])\}|(\w+|[?$#!]))/.exec(text.slice(i));
      if (!m) {
        out += text[i++];
        continue;
      }
      const name = (m[1] ?? m[2])!;
      out += name === "?" ? String(this.code) : name === "$" ? "1789" : name === "!" ? "" : name === "RANDOM" ? String(Math.floor(Math.random() * 32768)) : name === "PWD" ? flow.level.cwd : (flow.level.env.get(name) ?? "");
      i += m[0].length;
    }
    return out;
  }

  /** Whole numbers, and the four things one can do to them. */
  sum(text: string, level: Level): string {
    const s = text.replace(/\$?([A-Za-z_]\w*)/g, (_, n: string) => level.env.get(n) ?? "0").replace(/\s+/g, "");
    let i = 0;
    const atom = (): number => {
      if (s[i] === "-") return i++, -atom();
      if (s[i] === "(") {
        i++;
        const v = add();
        i++;
        return v;
      }
      const m = /^\d+/.exec(s.slice(i));
      if (!m) throw new SyntaxFault(`${text}: syntax error: operand expected`);
      i += m[0].length;
      // A nought in front, and it is counted on eight fingers
      if (!/^0\d/.test(m[0])) return Number(m[0]);
      if (/[89]/.test(m[0])) throw new SyntaxFault(`${m[0]}: value too great for base (error token is "${m[0]}"). Cirno would like a word`);
      if (m[0] === "031") void this.programs.get("(031")?.(this.call("oct", [], { level, stdin: null, out: this.io.out, err: this.io.out, tty: true, deep: 0 }, level));
      return parseInt(m[0], 8);
    };
    const mul = (): number => {
      let v = atom();
      while ("*/%".includes(s[i] || " ")) {
        const o = s[i++], w = atom();
        if (o !== "*" && w === 0) throw new SyntaxFault("division by 0 (error token is \"0\")");
        v = o === "*" ? v * w : o === "/" ? Math.trunc(v / w) : v % w;
      }
      return v;
    };
    const add = (): number => {
      let v = mul();
      while ("+-".includes(s[i] || " ")) v = s[i++] === "+" ? v + mul() : v - mul();
      return v;
    };
    const v = add();
    if (i < s.length) throw new SyntaxFault(`${text}: syntax error in expression`);
    return String(v);
  }

  private async expand(word: Word, flow: Flow): Promise<string[]> {
    const { level } = flow;
    let bits: Array<{ text: string; quoted: boolean }> = [];
    const words: Array<typeof bits> = [];
    let any = false;
    for (const [n, p] of word.entries()) {
      let text = p.text;
      if (n === 0 && !p.quoted && /^~(?=\/|$)/.test(text)) text = (level.env.get("HOME") ?? "/") + text.slice(1);
      const live = p.live && text.includes("$");
      if (live) text = await this.dollars(text, flow);
      if (p.quoted || !live) {
        bits.push({ text, quoted: p.quoted });
        any ||= p.quoted || text !== "";
        continue;
      }
      // What comes out of a dollar falls apart at the spaces
      const parts = text.split(/\s+/);
      parts.forEach((t, i) => {
        if (i > 0 && (bits.length > 0 || any)) {
          words.push(bits);
          bits = [];
          any = false;
        }
        if (t) {
          bits.push({ text: t, quoted: false });
          any = true;
        }
      });
    }
    if (any) words.push(bits);
    return words.flatMap((w) => {
      const text = w.map((b) => b.text).join("");
      if (!w.some((b) => !b.quoted && /[*?]/.test(b.text))) return [text];
      const found = this.matching(text, level);
      return found.length > 0 ? found : [text];
    });
  }

  private matching(pattern: string, level: Level): string[] {
    const parts = pattern.split("/").filter((p, i) => p || i === 0);
    let at = parts[0] === "" ? ["/"] : [""];
    for (const p of parts[0] === "" ? parts.slice(1) : parts) {
      const next: string[] = [];
      for (const a of at) {
        if (!/[*?]/.test(p)) {
          if (typeof this.at(a + p || ".", level) !== "string") next.push(`${a}${p}/`);
          continue;
        }
        const d = this.at(a || ".", level), re = glob(p);
        if (typeof d === "string" || d.kind !== "dir" || !may(d, level.user, 4)) continue;
        for (const [k, f] of [...kidsOf(d)].sort()) if (re.test(k) && !f.unlisted && (p.startsWith(".") || !k.startsWith("."))) next.push(`${a}${k}/`);
      }
      at = next;
    }
    return at.map((a) => a.slice(0, -1));
  }

  // ── Running ──

  /** A line from the keyboard. */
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
      await this.script(text, { level: this.level, stdin: null, out, err: out, tty: true, deep: 0 });
    } catch (e) {
      if (!(e instanceof Stop)) throw e;
      io.out("^C\n");
      this.code = 130;
    }
  }

  /** Any number of lines. Mistakes in them are printed, and are not thrown. */
  async script(text: string, flow: Flow): Promise<number> {
    if (flow.deep > 12) {
      flow.err("sh: maximum nesting level exceeded. It is turtles, and then it is Genjii\n");
      return (this.code = 1);
    }
    try {
      return await this.run(parse(text), flow);
    } catch (e) {
      if (e instanceof SyntaxFault) {
        flow.err(`sh: ${e.message}\n`);
        return (this.code = 2);
      }
      if (e instanceof Full) return (this.code = 141);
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
        for (const { node, then } of n.items) {
          if (!skip) await this.run(node, flow);
          skip = then === "&&" ? this.code !== 0 : then === "||" ? this.code === 0 : false;
        }
        return this.code;
      }
      case "sub":
        return this.run(n.body, { ...flow, level: { ...flow.level, env: new Map(flow.level.env) } });
      case "for": {
        const over = (await Promise.all(n.words.map((w) => this.expand(w, flow)))).flat();
        for (const v of over.slice(0, LAPS)) {
          flow.level.env.set(n.name, v);
          await this.run(n.body, flow);
        }
        return this.code;
      }
      case "while":
        for (let i = 0; i < LAPS; i++) {
          if (((await this.run(n.test, flow)) === 0) === n.until) return (this.code = 0);
          await this.run(n.body, flow);
          await this.io.sleep(12);
        }
        flow.err("sh: that is enough of that\n");
        return (this.code = 1);
      case "if":
        if ((await this.run(n.test, flow)) === 0) return this.run(n.yes, flow);
        return n.no ? this.run(n.no, flow) : (this.code = 0);
      case "pipe": {
        // Nothing but names: that is another kind of pipe
        const names = n.parts.map((q) => (q.t === "cmd" && q.redirects.length === 0 && q.words.length === 1 && q.words[0]!.length === 1 ? q.words[0]![0]!.text : ""));
        const laid = names.every((w) => w && typeof this.which(w, flow.level) === "string") ? await this.programs.get("|")?.(this.call("|", names, flow, flow.level)) : undefined;
        if (typeof laid === "number") return (this.code = laid);
        let stdin = flow.stdin;
        for (const [i, part] of n.parts.entries()) {
          if (i === n.parts.length - 1) {
            await this.run(part, { ...flow, stdin });
            break;
          }
          let said = "";
          try {
            await this.run(part, { ...flow, level: { ...flow.level, env: new Map(flow.level.env) }, stdin, tty: false, out: (t) => {
              said += t;
              if (said.length > MOST) throw new Full();
            } });
          } catch (e) {
            if (!(e instanceof Full)) throw e;
          }
          stdin = said;
        }
        if (n.not) this.code = this.code === 0 ? 1 : 0;
        return this.code;
      }
      case "cmd":
        return (this.code = await this.command(n.words, n.redirects, flow));
    }
  }

  private async command(words: Word[], redirects: ReadonlyArray<{ op: string; to: Word }>, flow: Flow): Promise<number> {
    // NAME=value in front of everything else
    const given = new Map<string, string>();
    let first = 0;
    for (; first < words.length; first++) {
      const w = words[first]!, m = w[0]!.quoted ? null : /^([A-Za-z_]\w*)=/.exec(w[0]!.text);
      if (!m) break;
      const rest: Word = [{ ...w[0]!, text: w[0]!.text.slice(m[0].length) }, ...w.slice(1)];
      given.set(m[1]!, (await this.expand(rest, flow)).join(" "));
    }
    const argv: string[] = [];
    for (const w of words.slice(first)) argv.push(...(await this.expand(w, flow)));

    let { stdin, out, err, tty } = flow;
    const files: Array<{ path: string; append: boolean; text: string }> = [];
    for (const r of redirects) {
      if (r.op === "2>&1") {
        err = out;
        continue;
      }
      const path = (await this.expand(r.to, flow)).join(" ");
      if (r.op === "<") {
        const t = this.read(path, flow.level);
        if (t instanceof Error) {
          flow.err(`sh: ${path}: ${t.message}\n`);
          return 1;
        }
        stdin = t;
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
      if (r.op !== "2>" && r.op !== "2>>") {
        out = into;
        tty = false;
      }
      if (r.op.startsWith("2") || r.op === "&>") err = into;
    }
    let code = 0;
    try {
      if (argv.length === 0) for (const [k, v] of given) flow.level.env.set(k, v);
      else {
        const was = new Map([...given.keys()].map((k) => [k, flow.level.env.get(k)]));
        for (const [k, v] of given) flow.level.env.set(k, v);
        try {
          code = await this.exec(argv, { ...flow, stdin, out, err, tty });
        } finally {
          for (const [k, v] of was) if (v === undefined) flow.level.env.delete(k);
          else flow.level.env.set(k, v);
        }
      }
    } catch (e) {
      if (!(e instanceof Full) || files.length === 0) throw e;
      code = 1;
    }
    for (const f of files) {
      const why = this.write(f.path, f.text, f.append, flow.level);
      if (!why) continue;
      flow.err(`sh: ${f.path}: ${why}\n`);
      code = 1;
    }
    return code;
  }

  private call(name: string, args: string[], flow: Flow, level: Level): Call {
    return {
      name, args, stdin: flow.stdin, out: flow.out, err: flow.err, tty: flow.tty, level, sh: this, io: this.io,
      run: (argv, as = level) => this.exec(argv, { ...flow, level: as, deep: flow.deep + 1 }),
      script: (text, as = level) => this.script(text, { ...flow, level: as, deep: flow.deep + 1 }),
      hear: async (argv) => {
        let said = "";
        const out = (t: string) => void (said = (said + t).slice(0, MOST));
        await this.exec(argv, { ...flow, level, stdin: null, out, err: out, tty: false, deep: flow.deep + 1 });
        return said;
      },
    };
  }

  /** One program, or one script. */
  async exec(argv: string[], flow: Flow): Promise<number> {
    if (flow.deep > 24) {
      flow.err("sh: maximum nesting level exceeded. It is turtles, and then it is Genjii\n");
      return 1;
    }
    const [name, ...args] = argv as [string, ...string[]];
    const call = (prog: Program, level: Level) => prog(this.call(base(name), args, flow, level));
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
    const env = new Map(as.env);
    args.forEach((a, i) => env.set(String(i + 1), a));
    env.set("0", name).set("#", String(args.length)).set("@", args.join(" "));
    return this.script(textOf(at.file), { ...flow, level: { ...as, env }, deep: flow.deep + 1 });
  }

  // ── Before it is run ──

  /** `!!` and its family. Null: there is no such line. */
  recall(line: string): string | null {
    let ok = true;
    const out = line.replace(/(^|\s)!(!|\d+|-\d+|[A-Za-z]\w*)/g, (_all, gap: string, what: string) => {
      const h = this.history;
      const was = what === "!" ? h[h.length - 1] : /^-/.test(what) ? h[h.length + Number(what)] : /^\d/.test(what) ? h[Number(what) - 1] : [...h].reverse().find((l) => l.startsWith(what));
      if (was === undefined) ok = false;
      return gap + (was ?? "");
    });
    return ok ? out : null;
  }

  /** What the last word could become. */
  complete(line: string): { from: number; options: string[] } {
    const from = Math.max(line.lastIndexOf(" "), line.lastIndexOf("|"), line.lastIndexOf(";"), line.lastIndexOf(">")) + 1;
    const word = line.slice(from), first = /(^|[|;&(]\s*|sudo\s+)$/.test(line.slice(0, from).trimStart());
    const { level } = this;
    if (first && !word.includes("/")) {
      const names = new Set([...this.programs.keys()].filter((k) => k.startsWith(":")).map((k) => k.slice(1)));
      for (const d of (level.env.get("PATH") ?? "").split(":")) {
        const f = this.at(d, level);
        if (typeof f !== "string") for (const [k, v] of kidsOf(f)) if (!v.unlisted) names.add(k);
      }
      return { from, options: [...names].filter((k) => /^\w/.test(k) && k.startsWith(word)).sort() };
    }
    const cut = word.lastIndexOf("/") + 1, stem = word.slice(cut);
    const d = this.at(word.slice(0, cut).replace(/^~/, level.env.get("HOME") ?? "/") || ".", level);
    if (typeof d === "string" || d.kind !== "dir" || !may(d, level.user, 4)) return { from, options: [] };
    return { from, options: [...kidsOf(d)].filter(([k, f]) => !f.unlisted && k.startsWith(stem) && (stem.startsWith(".") || !k.startsWith("."))).map(([k, f]) => word.slice(0, cut) + k + (f.kind === "dir" ? "/" : "")).sort() };
  }
}
