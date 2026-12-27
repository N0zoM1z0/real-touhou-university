/** The language that is three surnames (`awk.ts`). A program becomes functions that were here already, and nothing in it is ever evaluated. */
import { hits, source } from "./re";

export class AwkFault extends Error {}

export interface AwkHost {
  out(text: string): void;
  read(file: string): string | Error;
  /** Null if all went well, or the complaint. */
  write(file: string, text: string, append: boolean): string | null;
  /** A command, and what it said. */
  run(command: string, stdin: string | null): Promise<string>;
  /** Now and then. It throws when somebody has had enough. */
  rest(): Promise<void>;
}

/** Something that was read, and looks like a number: it is both. */
interface Both { s: string; n: number }
/** Null has never been set: it is nothing, and also 0. */
type Val = number | string | Both | null;
/** `from`: whose name this is another name for, should it turn out to be an array. */
interface Cell { v: Val; arr?: Map<string, Val>; from?: Cell }
type Later<T> = T | Promise<T>;
interface Ref { get(): Val; set(v: Val): void }
/** Part of a program. `ref`: it can be assigned to. `list`: several, in brackets. */
interface Ex { get(): Later<Val>; ref?(): Later<Ref>; cell?(): Cell; re?: RegExp; list?: Ex[] }
type Way = "break" | "continue" | "return" | void;
type Do = () => Later<Way>;
interface Fn { params: string[]; body: Do | null }
interface Rule { test?: Ex; to?: Ex; on: boolean; body: Do }
/** `next`, `nextfile` and `exit`: they are thrown, and somebody further down catches them. */
class Jump { constructor(readonly to: string) {} }

const NUMBER = /^\s*[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/;
const both = (s: string): Val => {
  const m = NUMBER.exec(s);
  return m && !s.slice(m[0].length).trim() ? { s, n: Number(m[0]) } : s;
};
const num = (v: Val | undefined): number => (typeof v === "number" ? v : typeof v === "string" ? Number(NUMBER.exec(v)?.[0] ?? 0) : (v?.n ?? 0));
const str = (v: Val | undefined, how = "%.6g"): string => (typeof v === "string" ? v : typeof v !== "number" ? (v?.s ?? "") : Number.isSafeInteger(v) ? String(v) : format(Number.isInteger(v) && Math.abs(v) < 2 ** 63 ? "%d" : how, [v]));
const truth = (v: Val): boolean => (typeof v === "string" ? v !== "" : num(v) !== 0);
const then = <A, B>(v: Later<A>, f: (v: A) => Later<B>): Later<B> => (v instanceof Promise ? v.then(f) : f(v));
/** One after another, and only waiting for those that have to be waited for. */
const each = (l: readonly Ex[], got: Val[] = []): Later<Val[]> => {
  while (got.length < l.length) {
    const v = l[got.length]!.get();
    if (v instanceof Promise) return v.then((w) => each(l, [...got, w]));
    got.push(v);
  }
  return got;
};
const arrOf = (c: Cell): Map<string, Val> => {
  if (c.v !== null) throw new AwkFault("can't use a scalar as an array");
  return (c.arr ??= c.from ? arrOf(c.from) : new Map());
};
const LETTERS: Readonly<Record<string, string>> = { n: "\n", t: "\t", r: "\r", f: "\f", v: "\v", a: "\x07", b: "\b", "\\": "\\", "\"": "\"", "/": "/", "\n": "" };
const unescape_ = (s: string): string => s.replace(/\\(?:([0-7]{1,3})|x([0-9A-Fa-f]{1,2})|([^]))/g, (all, o?: string, x?: string, c?: string) => (o ? String.fromCharCode(parseInt(o, 8)) : x ? String.fromCharCode(parseInt(x, 16)) : (LETTERS[c!] ?? all)));

/** C rounds a half to whoever is even, and a browser rounds it up. `long` is the same number with more behind it. */
function even(long: string, short: string, places: number): string {
  const dot = long.indexOf("."), end = long.search(/e|$/), kept = long.slice(0, places ? dot + 1 + places : dot);
  return /^50*$/.test(long.slice(dot + 1 + places, end)) && /[02468]$/.test(kept) ? kept + long.slice(end) : short;
}
const fixed = (x: number, p: number): string => (x >= 1e21 ? BigInt(x).toString() + (p ? `.${"0".repeat(p)}` : "") : even(x.toFixed(Math.min(100, p + 30)), x.toFixed(p), p));
const powers = (x: number, p: number): string => even(x.toExponential(Math.min(100, p + 30)), x.toExponential(p), p).replace(/e([-+])(\d)$/, "e$10$2");

/** What `printf` prints. What is missing is nothing, or 0. */
export function format(fmt: string, args: ReadonlyArray<string | number>, how = "%.6g"): string {
  let n = 0;
  return fmt.replace(/%([-+ #0]*)(\*|\d+)?(\.(?:\*|\d*))?[hlLqjzt]*([a-zA-Z%])/g, (all, flags: string, w: string | undefined, p: string | undefined, kind: string) => {
    if (kind === "%") return "%";
    if (!"cdiouxXeEfFgGs".includes(kind)) return all;
    const star = () => Math.trunc(num(args[n++])) || 0;
    const wide = w === "*" ? star() : Number(w ?? 0), asked = p === undefined ? -1 : p === ".*" ? star() : Number(p.slice(1)), prec = Math.min(asked, kind === "s" ? Infinity : 99);
    const a = args[n++] ?? "", size = Math.min(Math.abs(wide), 9999), alt = flags.includes("#");
    let sign = "", body: string, zero = flags.includes("0");
    if (kind === "s") body = str(a, how);
    else if (kind === "c") body = typeof a === "number" ? (a >= 0 && a < 0x110000 ? String.fromCodePoint(Math.trunc(a)) : "") : a.slice(0, (a.codePointAt(0) ?? 0) > 0xffff ? 2 : 1);
    else {
      const x = num(a), abs = Math.abs(x), low = kind.toLowerCase();
      sign = x < 0 || Object.is(x, -0) ? "-" : flags.includes("+") ? "+" : flags.includes(" ") ? " " : "";
      if (!Number.isFinite(x)) {
        body = Number.isNaN(x) ? "nan" : "inf";
        zero = false;
      } else if ("diouxX".includes(kind)) {
        const whole = BigInt(Math.trunc(x)), signed = "di".includes(kind), v = signed ? BigInt(Math.trunc(abs)) : BigInt.asUintN(64, whole);
        if (!signed || (v === 0n && sign === "-")) sign = signed && flags.includes("+") ? "+" : "";
        body = v === 0n && prec === 0 ? "" : v.toString(kind === "o" ? 8 : low === "x" ? 16 : 10).padStart(prec, "0");
        if (alt && kind === "o" && body[0] !== "0") body = `0${body}`;
        if (alt && low === "x" && v !== 0n) sign = "0x";
        if (prec >= 0) zero = false;
      } else if (low === "g") {
        const digits = prec < 0 ? 6 : prec || 1, e = powers(abs, digits - 1), ten = Number(e.slice(e.indexOf("e") + 1));
        body = ten < digits && ten >= -4 ? fixed(abs, digits - 1 - ten) : e;
        if (!alt && body.includes(".")) body = body.replace(/\.?0*(?=e|$)/, "");
      } else body = (low === "f" ? fixed : powers)(abs, prec < 0 ? 6 : prec);
      if (alt && /^\d+(?:e|$)/.test(body) && "efg".includes(low)) body = body.replace(/(?=e|$)/, ".");
      if (/[XEG]/.test(kind)) [sign, body] = [sign.toUpperCase(), body.toUpperCase()];
    }
    if ("sc".includes(kind)) return (kind === "s" && prec >= 0 ? body.slice(0, prec) : body)[flags.includes("-") || wide < 0 ? "padEnd" : "padStart"](size);
    return flags.includes("-") || wide < 0 ? (sign + body).padEnd(size) : zero ? sign + body.padStart(size - sign.length, "0") : (sign + body).padStart(size);
  });
}

const known = new Map<string, RegExp>();
function compile(text: string): RegExp {
  const was = known.get(text);
  if (was) return was;
  if (known.size > 500) known.clear();
  try {
    const re = new RegExp(source(text, true, true), "g");
    known.set(text, re);
    return re;
  } catch (e) {
    throw new AwkFault(`regular expression compile failed (${e instanceof SyntaxError ? "missing operand" : (e as Error).message}): ${text}`);
  }
}
const has = (re: RegExp, s: string): boolean => ((re.lastIndex = 0), re.test(s));

/** `lines`: a new line parts them as well, whatever else does. */
function cut(s: string, by: string | RegExp, lines = false): string[] {
  if (s === "") return [];
  if (by === " ") return s.split(/[ \t\n]+/).filter(Boolean);
  if (by === "") return [...s];
  if (typeof by === "string" && by.length === 1) return lines ? s.split("\n").flatMap((l) => l.split(by)) : s.split(by);
  const out: string[] = [];
  let at = 0;
  for (const m of hits(typeof by !== "string" ? by : compile(lines ? `(${by})|\n` : by), s)) {
    if (!m[0]) continue;
    out.push(s.slice(at, m.index));
    at = m.index + m[0].length;
  }
  return [...out, s.slice(at)];
}

/** Somewhere to read from, one record at a time. */
class Reader {
  private at = 0;
  constructor(private readonly text: string) {}
  next(rs: string): string | null {
    const { text } = this;
    if (rs === "") while (text[this.at] === "\n") this.at++;
    if (this.at >= text.length) return null;
    const from = this.at;
    let end = -1, size = 1;
    if (rs.length === 1) end = text.indexOf(rs, from);
    else {
      const re = compile(rs || "\n\n+");
      re.lastIndex = from;
      const m = re.exec(text);
      if (m?.[0]) [end, size] = [m.index, m[0].length];
    }
    this.at = end < 0 ? text.length : end + size;
    return end < 0 ? (rs === "" ? text.slice(from).replace(/\n$/, "") : text.slice(from)) : text.slice(from, end);
  }
}

/** What there is before anybody has said anything. */
const STARTS = { FS: " ", NF: 0, NR: 0, FNR: 0, RS: "\n", OFS: " ", ORS: "\n", SUBSEP: "\x1c", CONVFMT: "%.6g", OFMT: "%.6g", RSTART: 0, RLENGTH: -1, FILENAME: null, ARGC: 1 };

/** Everything a running program has: its variables, the line it is at, and what it has open. */
class Machine {
  readonly globals = new Map<string, Cell>(Object.entries(STARTS).map(([k, v]) => [k, { v }]));
  readonly the = Object.fromEntries(this.globals) as Record<keyof typeof STARTS, Cell>;
  frame: Cell[] = [];
  deep = 0;
  steps = 0;
  given: Val = null;
  code = 0;
  private record: Val = "";
  private fields: Val[] | null = null;
  private stale = false;
  private by = " ";
  private para = false;
  private now: Reader | null = null;
  private operand = 1;
  private seen = false;
  private readonly readers = new Map<string, Reader>();
  /** `opened`: a file that has been written to already. Null: this is a command. */
  private readonly outs = new Map<string, { text: string; opened: boolean | null }>();
  private seed = Math.floor(Date.now() / 1000);
  private dice = this.seed;
  private readonly argv = arrOf(this.cell("ARGV"));

  constructor(private readonly files: ReadonlyArray<{ name: string; text: string }>, readonly host: AwkHost) {
    const names = ["awk", ...files.map((f) => f.name).filter(Boolean)];
    names.forEach((n, i) => this.argv.set(String(i), both(n)));
    this.the.ARGC.v = names.length;
  }

  cell(name: string): Cell {
    const c = this.globals.get(name) ?? { v: null };
    this.globals.set(name, c);
    return c;
  }
  str(v: Val | undefined): string {
    return typeof v === "number" ? str(v, str(this.the.CONVFMT.v)) : str(v);
  }

  // ── The line it is at ──

  private load(text: string): void {
    this.record = both(text);
    this.fields = null;
    this.stale = false;
    this.by = this.str(this.the.FS.v);
    this.para = this.str(this.the.RS.v) === "";
  }
  private split(): Val[] {
    return (this.fields ??= [null, ...cut(this.str(this.record), this.by, this.para).map(both)]);
  }
  count(): number {
    return this.split().length - 1;
  }
  field(n: number): Val {
    if (n < 0) throw new AwkFault(`negative field index $${n}`);
    if (n > 0) return this.split()[n] ?? null;
    if (this.stale) this.record = both(this.split().slice(1).map((f) => this.str(f)).join(this.str(this.the.OFS.v)));
    this.stale = false;
    return this.record;
  }
  line(): string {
    return this.str(this.field(0));
  }
  setField(n: number, v: Val): void {
    if (n === 0) return this.load(this.str(v));
    if (n < 0 || n > this.count()) this.resize(n);
    this.split()[n] = v;
    this.stale = true;
  }
  resize(n: number): void {
    if (!(n >= 0 && n <= 32767)) throw new AwkFault(n < 0 ? `negative field index $${n}` : `program limit exceeded: ${n} fields, and nobody counts further than 32767`);
    const f = this.split();
    while (f.length <= n) f.push("");
    f.length = Math.trunc(n) + 1;
    this.stale = true;
  }

  // ── In and out ──

  assign(name: string, value: string): void {
    this.cell(name).v = both(unescape_(value));
  }
  /** The next record of all there is to read, whichever file it is in. */
  private main(): string | null {
    const { NR, FNR, RS, ARGC, FILENAME } = this.the;
    for (;;) {
      const got = this.now?.next(this.str(RS.v)) ?? null;
      if (got !== null) {
        [NR.v, FNR.v] = [num(NR.v) + 1, num(FNR.v) + 1];
        return got;
      }
      let name = "";
      while (!name && this.operand < num(ARGC.v)) {
        name = this.str(this.argv.get(String(this.operand++)));
        const m = /^([A-Za-z_]\w*)=([^]*)$/.exec(name);
        if (!m) continue;
        this.assign(m[1]!, m[2]!);
        name = "";
      }
      // With no file to its name, it reads whatever came through the pipe
      if (!name && this.seen) return (this.now = null);
      this.seen = true;
      const text = this.files.find((f) => f.name === name)?.text ?? (name ? this.host.read(name) : "");
      if (text instanceof Error) throw new AwkFault(`cannot open ${name} (${text.message})`);
      this.now = new Reader(text);
      [FILENAME.v, FNR.v] = [name, 0];
    }
  }
  /** The next line. False: there is none. */
  advance(): boolean {
    const t = this.main();
    if (t !== null) this.load(t);
    return t !== null;
  }
  skipFile(): void {
    this.now = null;
  }
  /** `getline`, all of its kinds. */
  async getline(to: Ref | null, how = "", name = ""): Promise<number> {
    let r = this.readers.get(how + name);
    if (how && !r) {
      this.flush();
      const text = how === "|" ? await this.host.run(name, null) : this.host.read(name);
      if (text instanceof Error) return -1;
      this.readers.set(how + name, (r = new Reader(text)));
    }
    const t = r ? r.next(this.str(this.the.RS.v)) : this.main();
    if (t === null) return 0;
    if (how === "|") this.the.NR.v = num(this.the.NR.v) + 1;
    if (to) to.set(both(t));
    else this.load(t);
    return 1;
  }
  print(text: string, how = "", name = ""): void {
    if (!how || (how !== "|" && /^(?:-|\/dev\/stdout)$/.test(name))) return this.host.out(text);
    const key = (how === "|" ? "|" : ">") + name, was = this.outs.get(key);
    if (was) was.text += text;
    else this.outs.set(key, { text, opened: how === "|" ? null : how === ">>" });
    if (!was) this.flush();
  }
  /** Files get what is theirs. Commands have to wait until there is no more to come. */
  flush(): void {
    for (const [key, o] of this.outs) {
      if (o.opened === null || (o.opened && !o.text)) continue;
      const why = this.host.write(key.slice(1), o.text, o.opened);
      if (why) this.outs.delete(key);
      if (why) throw new AwkFault(`cannot open "${key.slice(1)}" for output (${why})`);
      [o.opened, o.text] = [true, ""];
    }
  }
  async close(name: string): Promise<number> {
    this.flush();
    const pipe = this.outs.get(`|${name}`), known = ["<", ">", "|"].map((k) => this.outs.delete(k + name) || this.readers.delete(k + name));
    if (pipe) this.host.out(await this.host.run(name, pipe.text));
    return known.includes(true) ? 0 : -1;
  }
  async closeAll(): Promise<void> {
    this.flush();
    for (const key of [...this.outs.keys()]) await this.close(key.slice(1));
  }
  /** Nobody tells us how it went. It went well. */
  async system(command: string): Promise<number> {
    this.flush();
    this.host.out(await this.host.run(command, null));
    return 0;
  }
  rand(): number {
    this.dice = (this.dice + 0x6d2b79f5) | 0;
    let t = Math.imul(this.dice ^ (this.dice >>> 15), 1 | this.dice);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
  }
  srand(v: Val | undefined): number {
    const was = this.seed;
    this.dice = this.seed = v === undefined ? Math.floor(Date.now() / 1000) : num(v);
    return was;
  }
}

const printed = (m: Machine, [fmt, ...args]: Val[]): string => format(m.str(fmt), args.map((v) => (typeof v !== "object" ? v : String(v?.n) === v?.s && Number.isInteger(v?.n) ? v!.n : str(v))), str(m.the.CONVFMT.v));

/** The ones that only want their arguments: how many at least, how many at most, and what they do. */
const PLAIN: Readonly<Record<string, [number, number, (m: Machine, a: Val[]) => Later<Val>]>> = {
  substr: [2, 3, (m, a) => {
    const from = Math.round(num(a[1])), to = a.length > 2 ? from + Math.round(num(a[2])) : Infinity;
    return to > from ? m.str(a[0]).slice(Math.max(0, from - 1), Math.max(0, to - 1)) : "";
  }],
  index: [2, 2, (m, a) => (m.str(a[1]) ? m.str(a[0]).indexOf(m.str(a[1])) + 1 : 0)],
  sin: [1, 1, (_, a) => Math.sin(num(a[0]))],
  cos: [1, 1, (_, a) => Math.cos(num(a[0]))],
  atan2: [2, 2, (_, a) => Math.atan2(num(a[0]), num(a[1]))],
  exp: [1, 1, (_, a) => Math.exp(num(a[0]))],
  log: [1, 1, (_, a) => Math.log(num(a[0]))],
  sqrt: [1, 1, (_, a) => Math.sqrt(num(a[0]))],
  int: [1, 1, (_, a) => Math.trunc(num(a[0]))],
  rand: [0, 0, (m) => m.rand()],
  srand: [0, 1, (m, a) => m.srand(a[0])],
  tolower: [1, 1, (m, a) => m.str(a[0]).toLowerCase()],
  toupper: [1, 1, (m, a) => m.str(a[0]).toUpperCase()],
  sprintf: [1, 999, printed],
  system: [1, 1, (m, a) => m.system(m.str(a[0]))],
  close: [1, 2, (m, a) => m.close(m.str(a[0]))],
  fflush: [0, 1, (m) => (m.flush(), 0)],
};
/** These want a name, a pattern, or nothing at all. */
const FUSSY: Readonly<Record<string, [number, number]>> = { length: [0, 1], split: [2, 3], match: [2, 3], sub: [2, 3], gsub: [2, 3], gensub: [3, 4] };
const WORDS: ReadonlySet<string> = new Set(["BEGIN", "END", "function", "func", "if", "else", "while", "for", "do", "break", "continue", "next", "nextfile", "exit", "return", "delete", "in", "getline", "print", "printf", ...Object.keys(FUSSY), ...Object.keys(PLAIN)]);
const SUMS: Readonly<Record<string, (a: number, b: number) => number>> = { "+": (a, b) => a + b, "-": (a, b) => a - b, "*": (a, b) => a * b, "/": (a, b) => a / b, "%": (a, b) => a % b, "^": (a, b) => a ** b };
const ORDER: Readonly<Record<string, (d: number) => boolean>> = { "<": (d) => d < 0, "<=": (d) => d <= 0, "==": (d) => d === 0, "!=": (d) => d !== 0, ">=": (d) => d >= 0, ">": (d) => d > 0 };

/** Reads a program, and hands back what it does. */
function parse(src: string, m: Machine): { begin: Do[]; rules: Rule[]; end: Do[] } {
  const begin: Do[] = [], rules: Rule[] = [], end: Do[] = [], fns = new Map<string, Fn>(), calls: Array<[string, number]> = [];
  /** Null: this is not inside a function. */
  let locals: string[] | null = null;
  let at = 0, from = 0, tok: { k: "num" | "str" | "name" | "call" | "word" | "end"; v: string } = { k: "end", v: "" };
  /** Inside a `print`, where `>` is a file and not a comparison. */
  let tight = false;

  // ── Words ──

  const fault = (why = `syntax error at or near ${tok.k === "end" ? "the end" : tok.v === "\n" ? "the end of the line" : tok.v}`): never => {
    throw new AwkFault(`line ${src.slice(0, from).split("\n").length}: ${why}`);
  };
  const scan = (re: RegExp): string => {
    re.lastIndex = at;
    const found = re.exec(src)?.[0] ?? "";
    at += found.length;
    return found;
  };
  /** One word further. It returns the one that was here. */
  const next = (): string => {
    const was = tok.v;
    scan(/(?:[ \t\r]|\\\r?\n|#[^\n]*)*/y);
    from = at;
    let v: string;
    if (at >= src.length) tok = { k: "end", v: "" };
    else if ((v = scan(/(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/y))) tok = { k: "num", v };
    else if ((v = scan(/[A-Za-z_]\w*/y))) tok = { k: WORDS.has(v) ? "word" : src[at] === "(" ? "call" : "name", v: v === "func" ? "function" : v };
    else if ((v = scan(/"(?:[^"\\\n]|\\[^])*"/y))) tok = { k: "str", v: unescape_(v.slice(1, -1)) };
    else if ((v = scan(/\*\*=?|&&|\|\||\+\+|--|[-+*/%^=!<>]=|!~|>>|[-+*/%^!<>|?:~$=,;{}()[\]\n]/y))) tok = { k: "word", v: v.replace("**", "^") };
    else fault(src[at] === "\"" ? `runaway string constant ${src.slice(at, at + 12)} ...` : `unexpected character '${src[at]}'`);
    return was;
  };
  /** Here again, when it turns out to have been something else. */
  const mark = (): (() => void) => {
    const was = [at, from, tok] as const;
    return () => void ([at, from, tok] = was);
  };
  const is = (...l: string[]): boolean => tok.k === "word" && l.includes(tok.v);
  const eat = (v: string): boolean => is(v) && (next(), true);
  const need = (v: string): void => void (eat(v) || fault());
  const lines = (): void => {
    while (eat("\n"));
  };
  const gaps = (): void => {
    while (eat("\n") || eat(";"));
  };
  const over = (): boolean => tok.k === "end" || is("\n", ";", "}");
  const name = (): string => (tok.k === "name" ? next() : fault());

  // ── Expressions, from the loosest to the tightest ──

  const loose = <T>(f: () => T): T => {
    const was = tight;
    tight = false;
    const v = f();
    tight = was;
    return v;
  };
  const list = (): Ex[] => {
    const l = [expr()];
    for (; eat(","); l.push(expr())) lines();
    return l;
  };
  const expr = (): Ex => {
    const test = or();
    if (!eat("?")) return test;
    lines();
    const a = expr();
    lines();
    need(":");
    lines();
    const b = expr();
    return { get: () => then(test.get(), (v) => (truth(v) ? a : b).get()) };
  };
  /** A row of them, from left to right. */
  const row = (one: () => Ex, make: (l: Ex, r: Ex, op: string) => Ex["get"], ...ops: string[]) => (): Ex => {
    let a = one();
    while (is(...ops) && !(tight && tok.v === ">")) {
      const op = next();
      if (op === "&&" || op === "||") lines();
      a = { get: make(a, one(), op) };
    }
    return a;
  };
  /** A pattern, or something that turns out to be one. */
  const regex = ({ re, get }: Ex): (() => Later<RegExp>) => (re ? () => re : () => then(get(), (v) => compile(m.str(v))));
  const sums = (l: Ex, r: Ex, op: string) => () => then(l.get(), (x) => {
    const n = num(x);
    return then(r.get(), (y) => SUMS[op]!(n, num(y)));
  });
  /** `command | getline`. */
  const piped = (): Ex => {
    let a = concat();
    for (let back = mark(); eat("|"); back = mark()) {
      if (!eat("getline")) {
        back();
        break;
      }
      const cmd = a, to = target();
      a = { get: () => then(cmd.get(), (c) => then(to?.ref!() ?? null, (r) => m.getline(r, "|", m.str(c)))) };
    }
    return a;
  };
  const concat = (): Ex => {
    let a = sum();
    while (/num|str|name|call/.test(tok.k) || is("$", "(", "++", "--") || (tok.k === "word" && (Object.hasOwn(FUSSY, tok.v) || Object.hasOwn(PLAIN, tok.v)))) {
      const l = a, r = sum();
      a = { get: () => then(l.get(), (x) => {
        const s = m.str(x);
        if (s.length > 4_000_000) throw new AwkFault("out of memory, and out of paper");
        return then(r.get(), (y) => s + m.str(y));
      }) };
    }
    return a;
  };
  const unary = (): Ex => {
    if (is("!", "-", "+")) {
      const op = next(), e = unary();
      return { get: () => then(e.get(), (v) => (op === "!" ? Number(!truth(v)) : op === "-" ? 0 - num(v) : num(v))) };
    }
    const a = post();
    return eat("^") ? { get: sums(a, unary(), "^") } : a;
  };
  const product = row(unary, sums, "*", "/", "%"), sum = row(product, sums, "+", "-");
  const compare = row(piped, (l, r, op) => {
    const f = ORDER[op]!, order = <T>(x: T, y: T) => Number(f(x < y ? -1 : x > y ? 1 : x === y ? 0 : NaN));
    return () => then(l.get(), (x) => then(r.get(), (y) => (typeof x !== "string" && typeof y !== "string" ? order(num(x), num(y)) : order(m.str(x), m.str(y)))));
  }, "<", "<=", "==", "!=", ">=", ">");
  const matching = row(compare, (l, r, op) => {
    const re = regex(r);
    return () => then(l.get(), (v) => then(re(), (q) => Number(has(q, m.str(v)) === (op === "~"))));
  }, "~", "!~");
  const within = (): Ex => {
    let a = matching();
    while (eat("in")) {
      const k = key(a.list ?? [a]), arr = array(variable(name()));
      a = { get: () => then(k(), (s) => Number(arr().has(s))) };
    }
    return a;
  };
  const and = row(within, (l, r) => () => then(l.get(), (v) => (truth(v) ? then(r.get(), (w) => Number(truth(w))) : 0)), "&&");
  const or = row(and, (l, r) => () => then(l.get(), (v) => (truth(v) ? 1 : then(r.get(), (w) => Number(truth(w))))), "||");
  const step = (op: string, e: Ex, after: boolean): Ex => {
    const by = op === "++" ? 1 : -1, ref = e.ref ?? fault();
    return { get: () => then(ref(), (r) => {
      const n = num(r.get());
      r.set(n + by);
      return after ? n : n + by;
    }) };
  };
  /** Whatever can be assigned to is assigned to here, however little sense it makes further out: `a && b = 1`. */
  const post = (): Ex => {
    if (is("++", "--")) return step(next(), primary(), false);
    const e = primary(), { ref } = e;
    if (ref && is("++", "--")) return step(next(), e, true);
    if (!ref || !is("=", "+=", "-=", "*=", "/=", "%=", "^=")) return e;
    const op = SUMS[next()[0]!];
    lines();
    const value = expr();
    return { get: () => then(ref(), (r) => then(value.get(), (v) => {
      const w = op ? op(num(r.get()), num(v)) : v;
      r.set(w);
      return w;
    })) };
  };
  const primary = (): Ex => {
    if (tok.k === "num" || tok.k === "str") {
      const v = tok.k === "num" ? Number(tok.v) : tok.v;
      next();
      return { get: () => v };
    }
    if (is("/", "/=")) {
      at = from + 1;
      const text = scan(/(?:[^\\/\n[]|\\[^\n]|\[\^?\]?(?:\[:\w+:\]|\\[^\n]|[^\]\\\n])*\]|\[)*/y);
      if (src[at++] !== "/") fault(`runaway regular expression /${text.slice(0, 12)} ...`);
      const re = compile(text);
      next();
      return { re, get: () => Number(has(re, m.line())) };
    }
    if (eat("(")) {
      const l = loose(list);
      lines();
      need(")");
      return l.length === 1 ? l[0]! : { list: l, get: () => {
        throw new AwkFault("syntax error: a list, and nobody who wanted one");
      } };
    }
    if (eat("$")) {
      const e = is("++", "--") ? post() : is("-", "+", "!") ? unary() : primary(), which = () => then(e.get(), (v) => Math.trunc(num(v)));
      return { get: () => then(which(), (n) => m.field(n)), ref: () => then(which(), (n) => ({ get: () => m.field(n), set: (v) => m.setField(n, v) })) };
    }
    if (eat("getline")) {
      const to = target(), file = eat("<") ? primary() : null;
      return { get: () => then(to?.ref!() ?? null, (r) => (file ? then(file.get(), (f) => m.getline(r, "<", m.str(f))) : m.getline(r))) };
    }
    if (tok.k === "call") return call(next());
    if (tok.k === "word") return Object.hasOwn(PLAIN, tok.v) || Object.hasOwn(FUSSY, tok.v) ? built(next()) : fault();
    const v = variable(name());
    if (!is("[")) return v;
    const k = subs(), arr = array(v);
    return {
      get: () => then(k(), (s) => {
        const a = arr();
        // To ask for it is to make it
        if (!a.has(s)) a.set(s, null);
        return a.get(s)!;
      }),
      ref: () => then(k(), (s) => {
        const a = arr();
        return { get: () => a.get(s) ?? null, set: (w) => void a.set(s, w) };
      }),
    };
  };
  /** What `getline` fills, if it was told. */
  const target = (): Ex | null => (tok.k === "name" || is("$") ? primary() : null);
  const variable = (id: string): Ex => {
    const i = locals?.indexOf(id) ?? -1;
    if (i < 0 && id === "NF") {
      const nf: Ref = { get: () => m.count(), set: (v) => m.resize(num(v)) };
      return { get: nf.get, ref: () => nf };
    }
    const own = i < 0 ? m.cell(id) : null, cell = () => own ?? m.frame[i]!;
    const plain = (): Cell => {
      if (cell().arr) throw new AwkFault(`can't use array ${id} as a scalar`);
      return cell();
    };
    return { cell, get: () => plain().v, ref: () => {
      const c = plain();
      return { get: () => c.v, set: (v) => void (c.v = v) };
    } };
  };
  const array = ({ cell }: Ex): (() => Map<string, Val>) => (cell ? () => arrOf(cell()) : fault());
  const key = (l: Ex[]): (() => Later<string>) => () => then(each(l), (v) => v.map((x) => m.str(x)).join(m.str(m.the.SUBSEP.v)));
  const subs = (): (() => Later<string>) => {
    need("[");
    const l = loose(list);
    need("]");
    return key(l);
  };
  const given = (): Ex[] => {
    need("(");
    lines();
    const l = is(")") ? [] : loose(list);
    lines();
    need(")");
    return l;
  };
  const call = (id: string): Ex => {
    const args = given();
    calls.push([id, args.length]);
    return { get: async () => {
      const f = fns.get(id)!, cells: Cell[] = [];
      for (const a of args) {
        const c = a.cell?.();
        // A name nobody has used yet may still become an array in there, and then it is one out here
        if (c && (c.arr || c.v === null)) cells.push(c.arr ? c : { v: null, from: c });
        else cells.push({ v: await a.get() });
      }
      while (cells.length < f.params.length) cells.push({ v: null });
      const was = m.frame;
      if (++m.deep > 10_000) throw new AwkFault(`function ${id} calls itself, and nobody ever answers`);
      // So that the browser does not run out of stack before we run out of patience
      if (m.deep % 50 === 0) await null;
      if (++m.steps % 4000 === 0) await m.host.rest();
      m.frame = cells;
      m.given = null;
      await f.body!();
      m.frame = was;
      m.deep--;
      const v = m.given;
      m.given = null;
      return v;
    } };
  };
  const built = (id: string): Ex => {
    if (id === "length" && !is("(")) return { get: () => m.line().length };
    const a = given(), [least, most, f] = PLAIN[id] ?? [...FUSSY[id]!, null];
    if (a.length < least || a.length > most) fault(`wrong number of arguments in call to ${id}`);
    if (f) return { get: () => then(each(a), (v) => f(m, v)) };
    const [x, y, z, w] = a as [Ex, Ex, Ex | undefined, Ex | undefined];
    if (id === "length") return { get: () => x?.cell?.().arr?.size ?? then(x ? x.get() : m.field(0), (v) => m.str(v).length) };
    if (id === "split") {
      const into = array(y), by = z ? (z.re ? () => z.re! : z.get) : () => m.the.FS.v;
      return { get: () => then(x.get(), (v) => then(by() as Later<Val | RegExp>, (sep) => {
        const l = cut(m.str(v), sep instanceof RegExp ? sep : m.str(sep)), arr = into();
        arr.clear();
        l.forEach((t, i) => arr.set(String(i + 1), both(t)));
        return l.length;
      })) };
    }
    if (id === "match") {
      const re = regex(y), into = z && array(z);
      return { get: () => then(x.get(), (v) => then(re(), (r) => {
        r.lastIndex = 0;
        const hit = r.exec(m.str(v)), arr = into?.();
        arr?.clear();
        hit?.forEach((t, i) => arr?.set(String(i), both(t ?? "")));
        m.the.RLENGTH.v = hit ? hit[0].length : -1;
        return (m.the.RSTART.v = hit ? hit.index + 1 : 0);
      })) };
    }
    const re = regex(x), whole: Ref = { get: () => m.field(0), set: (v) => m.setField(0, v) };
    if (id === "gensub") return { get: () => then(re(), (r) => then(each([y, z!, w ?? whole]), ([by, how, t]) => swap(r, m.str(by), m.str(t), /^g/i.test(m.str(how)) ? 0 : Math.max(1, num(how)), true)[0])) };
    const ref = z ? (z.ref ?? fault()) : () => whole;
    return { get: () => then(re(), (r) => then(y.get(), (by) => then(ref(), (to) => {
      const [t, n] = swap(r, m.str(by), m.str(to.get()), id === "sub" ? 1 : 0, false);
      if (n > 0) to.set(t);
      return n;
    }))) };
  };

  // ── Statements ──

  const block = (): Do => {
    need("{");
    const l: Do[] = [];
    for (gaps(); !is("}"); gaps()) l.push(statement());
    next();
    if (l.length === 1) return l[0]!;
    return async () => {
      for (const s of l) {
        const w = s(), way = w instanceof Promise ? await w : w;
        if (way) return way;
      }
    };
  };
  const body = (): Do => {
    lines();
    return eat(";") ? () => {} : statement();
  };
  const paren = (): Ex => {
    const l = given();
    return l.length === 1 ? l[0]! : fault();
  };
  const ends = (): void => void (is("}") || tok.k === "end" || eat(";") || eat("\n") || fault());
  /** `first`: once before anybody asks. */
  const loop = (test: Ex | null, step: Do | null, inner: Do, first = false): Do => async () => {
    for (let ask = !first; ; ask = true) {
      if (test && ask) {
        const v = test.get();
        if (!truth(v instanceof Promise ? await v : v)) return;
      }
      const w = inner(), way = w instanceof Promise ? await w : w;
      if (way === "break") return;
      if (way === "return") return way;
      if (step) await step();
      if (++m.steps % 4000 === 0) await m.host.rest();
    }
  };
  const statement = (): Do => {
    if (is("{")) return block();
    if (eat("if")) {
      const test = paren(), yes = body(), back = mark();
      gaps();
      const no = eat("else") ? body() : back();
      return () => then(test.get(), (v) => (truth(v) ? yes() : no?.()));
    }
    if (eat("while")) return loop(paren(), null, body());
    if (eat("do")) {
      const inner = body();
      gaps();
      need("while");
      const test = paren();
      ends();
      return loop(test, null, inner, true);
    }
    if (eat("for")) return forIn() ?? steps();
    const s = simple();
    ends();
    return s;
  };
  /** `for (k in a)`. Null: it is the other kind, and nothing has been read. */
  const forIn = (): Do | null => {
    const back = mark();
    need("(");
    const to = tok.k === "name" ? variable(next()) : null, arr = to && eat("in") && tok.k === "name" ? array(variable(next())) : null;
    if (!arr || !eat(")")) return back(), null;
    const inner = body();
    return async () => {
      for (const k of [...arr().keys()]) {
        (await to!.ref!()).set(k);
        const way = await inner();
        if (way === "break") return;
        if (way === "return") return way;
        if (++m.steps % 4000 === 0) await m.host.rest();
      }
    };
  };
  const steps = (): Do => {
    need("(");
    const first = is(";") ? null : simple();
    need(";");
    lines();
    const test = is(";") ? null : expr();
    need(";");
    lines();
    const step = is(")") ? null : simple();
    need(")");
    const all = loop(test, step, body());
    return first ? () => then(first(), all) : all;
  };
  const simple = (): Do => {
    if (is("print", "printf")) {
      const f = next() === "printf";
      tight = true;
      let l = over() || is(">", ">>", "|") ? [] : list();
      l = (l.length === 1 && l[0]!.list) || l;
      if (f && l.length === 0) fault();
      const how = is(">", ">>", "|") ? next() : "", to = how ? expr() : null;
      tight = false;
      return () => then(each(l), (v) => {
        const text = f ? printed(m, v) : (l.length === 0 ? m.line() : v.map((x) => str(x, str(m.the.OFMT.v))).join(m.str(m.the.OFS.v))) + m.str(m.the.ORS.v);
        return to ? then(to.get(), (n) => m.print(text, how, m.str(n))) : m.print(text);
      });
    }
    if (is("break", "continue")) {
      const way = next() as Way;
      return () => way;
    }
    if (is("next", "nextfile")) {
      const to = new Jump(next());
      return () => {
        throw to;
      };
    }
    if (is("return") && !locals) fault("return outside function body");
    if (is("exit", "return")) {
      const exit = next() === "exit", e = over() ? null : expr();
      if (!exit) return () => then(e ? e.get() : null, (v) => ((m.given = v), "return" as const));
      return () => then(e ? e.get() : m.code, (v) => {
        m.code = num(v);
        throw new Jump("exit");
      });
    }
    if (eat("delete")) {
      const arr = array(variable(name())), k = is("[") ? subs() : null;
      return () => (k ? then(k(), (s) => void arr().delete(s)) : arr().clear());
    }
    const e = expr();
    return () => then(e.get(), () => {});
  };

  // ── Rules ──

  const define = (): void => {
    const id = tok.k === "call" || tok.k === "name" ? next() : fault(), f: Fn = { params: [], body: null };
    if (fns.has(id)) fault(`function ${id} is there twice`);
    fns.set(id, f);
    need("(");
    while (!is(")")) {
      f.params.push(name());
      if (!is(")")) need(",");
      lines();
    }
    next();
    lines();
    locals = f.params;
    f.body = block();
    locals = null;
  };
  next();
  for (gaps(); tok.k !== "end"; gaps()) {
    if (eat("function")) define();
    else if (is("BEGIN", "END")) (next() === "BEGIN" ? begin : end).push(block());
    else {
      const r: Rule = { on: false, body: () => m.print(m.line() + m.str(m.the.ORS.v)) };
      if (!is("{")) r.test = expr();
      if (r.test && eat(",")) {
        lines();
        r.to = expr();
      }
      if (is("{")) r.body = block();
      else if (!over()) fault();
      rules.push(r);
    }
  }
  for (const [id, n] of calls) if (n > (fns.get(id)?.params.length ?? -1)) fault(fns.has(id) ? `too many arguments in call to ${id}` : `function ${id} never defined`);
  return { begin, rules, end };
}

/** `which`: the first, the second, or (0) all of them. `groups`: `\1` means something. */
function swap(re: RegExp, by: string, s: string, which: number, groups: boolean): [string, number] {
  let out = "", at = 0, n = 0, seen = 0;
  for (const m of hits(re, s)) {
    if (which && ++seen < which) continue;
    out += s.slice(at, m.index) + by.replace(groups ? /\\([^])|&/g : /\\\\(?=\\?&)|\\&|&/g, (all, d?: string) => (all === "&" ? m[0] : groups ? (/\d/.test(d!) ? (m[Number(d)] ?? "") : d!) : all[1]!));
    at = m.index + m[0].length;
    n++;
    if (which) break;
  }
  return [out + s.slice(at), n];
}

export async function awk(program: string, files: ReadonlyArray<{ name: string; text: string }>, o: { vars: ReadonlyArray<readonly [string, string]>; fs?: string; env: Record<string, string> }, host: AwkHost): Promise<number> {
  const m = new Machine(files, host), env = arrOf(m.cell("ENVIRON"));
  for (const [k, v] of Object.entries(o.env)) env.set(k, both(v));
  if (o.fs !== undefined) m.the.FS.v = o.fs === "t" ? "\t" : unescape_(o.fs);
  for (const [k, v] of o.vars) m.assign(k, v);
  const { begin, rules, end } = parse(program, m);
  /** False: it said `exit`. */
  const go = async (f: () => Promise<void>, ...or: string[]): Promise<boolean> => {
    try {
      await f();
    } catch (e) {
      if (!(e instanceof Jump)) throw e;
      m.frame = [];
      m.deep = 0;
      if (e.to === "nextfile") m.skipFile();
      if (e.to === "exit") return false;
      if (!or.includes(e.to)) throw new AwkFault(`${e.to} used in BEGIN or END`);
    }
    return true;
  };
  const line = async () => {
    for (const r of rules) {
      const first = !r.on;
      if (first && r.test && !truth(await r.test.get())) continue;
      if (r.to) r.on = !truth(await r.to.get());
      await r.body();
    }
  };
  try {
    let on = await go(async () => {
      for (const b of begin) await b();
    });
    while (on && rules.length + end.length > 0 && m.advance()) {
      on = await go(line, "next", "nextfile");
      if (++m.steps % 4000 === 0) await host.rest();
    }
    await go(async () => {
      for (const e of end) await e();
    });
  } catch (e) {
    // What was written before it went wrong stays written
    if (e instanceof AwkFault) m.flush();
    throw e;
  }
  await m.closeAll();
  return m.code & 255;
}
