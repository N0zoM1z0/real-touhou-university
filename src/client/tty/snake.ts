/** A small Python (`snake.ts`). Everything that may take a while is a generator, so that input, sleep and Ctrl-C reach any depth of it. */

export interface SnakeHost {
  out(text: string): void;
  /** Null: Ctrl and D. */
  ask(prompt: string): Promise<string | null>;
  /** Every few thousand steps. Throws if somebody has had enough. */
  rest(): Promise<void>;
  read(file: string): string | Error;
  write(file: string, text: string, append: boolean): string | null;
}

/** The last line of a traceback, and where it happened. */
export class SnakeFault extends Error {
  constructor(message: string, readonly line: number) {
    super(message);
  }
}

/** What `import this` says. */
export const ZEN: readonly string[] = [
  "The Zen of the Moriya Shrine, by Kanako Yasaka", "",
  "Beautiful is better than ugly. This goes for danmaku, first of all.", "Explicit is better than implicit. Satori says that there is no difference.", "Simple is better than complex.", "Complex is better than Yukari.",
  "Flat is better than nested. The Earth Spirits disagree.", "Sparse is better than dense, or nobody gets through.", "Readability counts. Cirno counts, too: 1, 2, 9.",
  "Special cases are not special enough to have their own shrine.", "Errors should never pass silently.", "Unless it is Koishi.", "In the face of ambiguity, refuse the temptation to ask Tewi.",
  "There should be one, and preferably only one, obvious shrine to donate to.", "Although that shrine may not be obvious at first, unless one takes the cable car.", "Now is better than never.", "Although never is all right, if one is Kaguya.",
  "If the implementation is hard to explain, a kappa made it.", "If the implementation is easy to explain, it may be a frog.", "Miracles are one honking great idea. Let us do more of those!",
];

// ── Values: int is a bigint, float is a number, list is an array ──

type Val = null | boolean | bigint | number | string | Val[] | Thing;
type Go<T> = Generator<unknown, T, Val>;
type Kw = Map<string, Val>;
type Nat = (a: Val[], kw: Kw, py: Snake) => Val | Go<Val>;

class Thing {
  /** What has been hung on it. */
  readonly d = new Map<string, Val>();
}
class Tuple extends Thing {
  constructor(readonly a: Val[]) { super(); }
}
class Dict extends Thing {
  readonly m = new Map<unknown, [Val, Val]>();
}
class Bag extends Thing {
  readonly m = new Map<unknown, Val>();
  constructor(readonly frozen = false) { super(); }
}
class Range extends Thing {
  constructor(readonly a: bigint, readonly b: bigint, readonly c: bigint) { super(); }
}
class Slice extends Thing {
  constructor(readonly a: Val, readonly b: Val, readonly c: Val) { super(); }
}
class Native extends Thing {
  constructor(readonly name: string, readonly fn: Nat) { super(); }
}
class Func extends Thing {
  constructor(readonly def: Def, readonly up: Scope, readonly or: Kw, readonly quiet: boolean) { super(); }
}
class Bound extends Thing {
  constructor(readonly self: Val, readonly fn: Val) { super(); }
}
class Cls extends Thing {
  readonly mro: Cls[];
  constructor(readonly name: string, readonly bases: Cls[], readonly make: Nat | null = null) {
    super();
    const all = bases.flatMap((b) => b.mro);
    this.mro = [this, ...all.filter((c, i) => all.lastIndexOf(c) === i)];
  }
}
/** `base`: the dict or list underneath, for a class that was made from one. */
class Obj extends Thing {
  constructor(readonly cls: Cls, public base: Val | undefined = undefined) { super(); }
}
class Super extends Thing {
  constructor(readonly self: Val, readonly rest: Cls[]) { super(); }
}
class Mod extends Thing {
  constructor(readonly name: string) { super(); }
}
class Wrap extends Thing {
  constructor(readonly kind: string, readonly fn: Val, public set: Val = null) { super(); }
}
class File extends Thing {
  at = 0;
  closed = false;
  constructor(readonly name: string, readonly mode: string, readonly text: string) { super(); }
}
/** Keys, values or items: always what the dict has by now. */
class View extends Thing {
  constructor(readonly kind: string, readonly of: Dict, readonly pick: (p: [Val, Val]) => Val) { super(); }
}
const END = Symbol("end");
type Step = Val | typeof END;
class Iter extends Thing {
  constructor(readonly kind: string, readonly pull: (sent: Val) => Step | Go<Step>) { super(); }
}

/** Something was raised. */
class Raise {
  line = 0;
  constructor(readonly v: Obj) {}
}
/** On its way out of a generator. */
class Yield {
  constructor(readonly v: Val) {}
}
class Return {
  constructor(readonly v: Val) {}
}
type Sig = undefined | "break" | "continue" | Return;
class Spread {
  constructor(readonly a: Val[]) {}
}

const TYPES = new Map<string, Cls>();
const type = (name: string, bases: string, make: Nat | null = null): void => void TYPES.set(name, new Cls(name, bases ? bases.split(" ").map((b) => TYPES.get(b)!) : [], make));
type("object", "", () => new Obj(TYPES.get("object")!));
for (const line of `BaseException: SystemExit KeyboardInterrupt GeneratorExit Exception
Exception: ArithmeticError AssertionError AttributeError EOFError ImportError LookupError MemoryError NameError OSError RuntimeError StopIteration SyntaxError TypeError ValueError
ArithmeticError: ZeroDivisionError OverflowError
ImportError: ModuleNotFoundError
LookupError: IndexError KeyError
NameError: UnboundLocalError
OSError: FileNotFoundError PermissionError IsADirectoryError FileExistsError
RuntimeError: RecursionError NotImplementedError
SyntaxError: IndentationError`.split("\n")) {
  const [up, all] = line.split(": ") as [string, string];
  if (!TYPES.has(up)) type(up, "object");
  for (const n of all.split(" ")) type(n, up);
}
const cls = (name: string): Cls => TYPES.get(name)!;
const oops = (name: string, ...args: Val[]): Raise => {
  const o = new Obj(cls(name));
  o.d.set("args", new Tuple(args));
  return new Raise(o);
};

const nope = (name: string, ...args: Val[]): never => {
  throw oops(name, ...args);
};

const isGo = <T>(x: Go<T> | T): x is Go<T> => typeof x === "object" && x !== null && "next" in x;
const isNum = (v: Val): v is bigint | number | boolean => typeof v === "bigint" || typeof v === "number" || typeof v === "boolean";
/** True is one. It always was. */
const plain = (v: Val): Val => (typeof v === "boolean" ? BigInt(v) : v);
/** What is underneath. */
const bare = (v: Val): Val => (v instanceof Obj && v.base !== undefined ? v.base : typeof v === "boolean" ? BigInt(v) : v);
const letters = (s: string): string[] | string => (/[\ud800-\udfff]/.test(s) ? [...s] : s);
const typeOf = (v: Val): Cls => (v instanceof Obj ? v.cls : cls(v === null ? "NoneType" : typeof v === "boolean" ? "bool" : typeof v === "bigint" ? "int" : typeof v === "number" ? "float" : typeof v === "string" ? "str" : Array.isArray(v) ? "list" : v instanceof Tuple ? "tuple" : v instanceof Dict ? "dict" : v instanceof Bag ? (v.frozen ? "frozenset" : "set") : v instanceof Range ? "range" : v instanceof Slice ? "slice" : v instanceof Cls ? "type" : v instanceof Func ? "function" : v instanceof Bound ? (v.fn instanceof Native ? "builtin_function_or_method" : "method") : v instanceof Mod ? "module" : v instanceof File ? "TextIOWrapper" : v instanceof Iter || v instanceof View ? v.kind : "builtin_function_or_method"));
const nameOf = (v: Val): string => typeOf(v).name;
for (const n of "NoneType function method module generator iterator builtin_function_or_method TextIOWrapper dict_keys dict_values dict_items".split(" ")) type(n, "object");
/** A whole number that fits. */
const whole = (v: Val | undefined): number => {
  if (v === undefined) throw oops("TypeError", "expected at least 1 argument, got 0");
  v = plain(v);
  if (typeof v !== "bigint") throw oops("TypeError", `'${nameOf(v)}' object cannot be interpreted as an integer`);
  return Number(v);
};
const real = (v: Val): number => {
  v = plain(v);
  if (typeof v !== "bigint" && typeof v !== "number") throw oops("TypeError", `must be real number, not ${nameOf(v)}`);
  const n = Number(v);
  if (typeof v === "bigint" && !Number.isFinite(n)) throw oops("OverflowError", "int too large to convert to float");
  return n;
};
const chars = (v: Val, what = "argument"): string => {
  if (typeof v !== "string") throw oops("TypeError", `${what} must be str, not ${nameOf(v)}`);
  return v;
};
const items = (v: Val): Val[] | null => (Array.isArray(v) ? v : v instanceof Tuple ? v.a : null);

// ── Numbers and how they are written ──

const power = (x: string): string => x.replace(/e([+-])(\d)$/, "e$10$2");
function float(n: number): string {
  if (Number.isNaN(n)) return "nan";
  if (!Number.isFinite(n)) return n > 0 ? "inf" : "-inf";
  const x = Math.abs(n);
  if (x !== 0 && (x < 1e-4 || x >= 1e16)) return power(n.toExponential());
  return (Object.is(n, -0) ? "-0" : String(n)) + (Number.isInteger(n) ? ".0" : "");
}
/** `toFixed`, but a tie goes to the even one, as it does in Python. */
function fixed(x: number, p: number): string {
  if (Math.abs(x) >= 1e21) return BigInt(x) + (p ? `.${"0".repeat(p)}` : "");
  const s = x.toFixed(p), more = x.toFixed(Math.min(100, p + 25)), cut = p ? p + more.indexOf(".") + 1 : more.indexOf(".");
  const tail = more.slice(p ? cut : cut + 1);
  return (/^50*$/.test(tail) && /[13579]$/.test(s) ? more.slice(0, cut) : s).replace(/^(?=0)/, Object.is(x, -0) ? "-" : "");
}
function general(x: number, p: number, keep: boolean): string {
  const e = x.toExponential(Math.max(0, p - 1)), at = Number(e.split("e")[1]), trim = (s: string) => (keep || !s.includes(".") ? s : s.replace(/\.?0+$/, ""));
  return at >= -4 && at < Math.max(1, p) ? trim(fixed(x, Math.max(0, p - 1 - at))) : `${trim(e.split("e")[0]!)}${power(e).slice(e.indexOf("e"))}`;
}
const floorDiv = (a: bigint, b: bigint): bigint => a / b - (a % b !== 0n && a < 0n !== b < 0n ? 1n : 0n);
const quote = (s: string): string => {
  const q = s.includes("'") && !s.includes('"') ? '"' : "'";
  return q + s.replace(/[\\\n\r\t\0-\x1f\x7f-\xa0]|'/g, (c) => (c === "'" ? (q === "'" ? "\\'" : c) : c === "\\" ? "\\\\" : c === "\n" ? "\\n" : c === "\r" ? "\\r" : c === "\t" ? "\\t" : `\\x${c.charCodeAt(0).toString(16).padStart(2, "0")}`)) + q;
};
/** The places a slice stands for. */
function places(s: Slice, n: number): number[] {
  const step = s.c === null ? 1 : whole(s.c), out: number[] = [];
  if (step === 0) throw oops("ValueError", "slice step cannot be zero");
  const side = (v: Val, or: number) => {
    if (v === null) return or;
    if (typeof plain(v) !== "bigint") throw oops("TypeError", "slice indices must be integers or None or have an __index__ method");
    const i = whole(v) + (whole(v) < 0 ? n : 0);
    return step > 0 ? Math.max(0, Math.min(n, i)) : Math.max(-1, Math.min(n - 1, i));
  };
  const from = side(s.a, step > 0 ? 0 : n - 1), to = side(s.b, step > 0 ? n : -1);
  for (let i = from; step > 0 ? i < to : i > to; i += step) out.push(i);
  return out;
}

// ── Reading ──

interface Tok { t: "num" | "str" | "f" | "name" | "op" | "nl" | "in" | "out" | "end"; s: string; v: Val; line: number }
interface Info { locals: Set<string>; globals: Set<string>; outer: Set<string>; gen: boolean }
interface Param { id: string; star: string; only: boolean; or: E | null }
interface Def { name: string; params: Param[]; body: S[]; info: Info; doc: Val }
interface For { to: E; over: E; ifs: E[] }
/** `pure`: no call in it, nothing to wait for, and it can be had at once. */
interface E { t: string; kids: E[]; pure: boolean; id: string; v: Val; def?: Def; fors?: For[]; ops?: string[] }
interface S { t: string; line: number; e: E[]; body: S[]; or: S[]; id: string; names: Array<[string, string]>; def?: Def; wraps?: E[]; tries?: Array<{ e: E | null; id: string; body: S[] }>; last?: S[] }

/** It cannot be read. `open`: not yet, at least. */
class Bad extends SnakeFault {
  constructor(message: string, line: number, readonly open = false, kind = "SyntaxError") {
    super(`${kind}: ${message}`, line);
  }
}

const KEYS = new Set("False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" "));
const TOKEN = /[ \t\f]*(?:\\\n[ \t]*)*(?:(#[^\n]*)|(0[xX][\da-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+)|((?:\d[\d_]*\.?(?:\d[\d_]*)?|\.\d[\d_]*)(?:[eE][-+]?\d+)?)|([rRuUfFbB]{0,2})("""|'''|"|')|([\p{L}_][\p{L}\p{N}_]*)|(\*\*=|\/\/=|>>=|<<=|\.\.\.|[-+*/%&|^@!=<>:]=|->|\*\*|\/\/|<<|>>|[-+*/%@&|^~<>()[\]{},:.;=]))/uy;
const ESCAPES: Record<string, string> = { n: "\n", t: "\t", r: "\r", a: "\x07", b: "\b", f: "\f", v: "\v", "\n": "" };
const unescape_ = (s: string): string => s.replace(/\\(?:x([\da-fA-F]{2})|u([\da-fA-F]{4})|U([\da-fA-F]{8})|([0-7]{1,3})|([^]))/g, (all, x?: string, u?: string, U?: string, o?: string, c?: string) => (c !== undefined ? (ESCAPES[c] ?? ("\\'\"".includes(c) ? c : all)) : String.fromCodePoint(o ? parseInt(o, 8) : parseInt((x ?? u ?? U)!, 16))));

function lex(src: string): Tok[] {
  const out: Tok[] = [], dents = [0], open: Array<[string, number]> = [];
  let i = 0, line = 1, fresh = true;
  const put = (t: Tok["t"], s = "", v: Val = null) => void out.push({ t, s, v, line });
  while (i < src.length) {
    if (fresh && open.length === 0) {
      const m = /^([ \t]*)(#[^\n]*)?/.exec(src.slice(i))!, after = src[i + m[0].length];
      if (after === undefined || after === "\n") {
        i += m[0].length + 1;
        line++;
        continue;
      }
      const w = m[1]!.replace(/\t/g, "        ").length;
      i += m[1]!.length;
      if (w > dents[dents.length - 1]!) dents.push(w), put("in");
      while (w < dents[dents.length - 1]!) dents.pop(), put("out");
      if (w !== dents[dents.length - 1]) throw new Bad("unindent does not match any outer indentation level", line, false, "IndentationError");
      fresh = false;
    }
    if (src[i] === "\n") {
      if (open.length === 0) put("nl"), (fresh = true);
      i++;
      line++;
      continue;
    }
    TOKEN.lastIndex = i;
    const m = TOKEN.exec(src);
    if (!m) {
      if (/^[ \t\f]+(\n|$)/.test(src.slice(i))) {
        i += /^[ \t\f]+/.exec(src.slice(i))![0].length;
        continue;
      }
      if (/^[ \t]*\\\n?$/.test(src.slice(i))) throw new Bad("unexpected EOF while parsing", line, true);
      throw new Bad(src[i] === "\\" ? "unexpected character after line continuation character" : /[$?!`]/.test(src.slice(i).trim()[0]!) ? "invalid syntax" : `invalid character '${src.slice(i).trim()[0]}'`, line);
    }
    line += m[0].split("\n").length - 1;
    i = TOKEN.lastIndex;
    const [, , odd, num, prefix, q, name, op] = m;
    if (odd) put("num", odd, BigInt(odd.replace(/_/g, "")));
    else if (num) {
      if (/^[\p{L}_]/u.test(src.slice(i))) throw new Bad("invalid decimal literal", line);
      const n = num.replace(/_/g, "");
      if (/^0\d*[1-9]$/.test(n)) throw new Bad("leading zeros in decimal integer literals are not permitted; use an 0o prefix for octal integers", line);
      put("num", num, /[.eE]/.test(n) ? Number(n) : BigInt(n));
    } else if (q) {
      let j = i;
      while (j < src.length && !src.startsWith(q, j) && (q.length === 3 || src[j] !== "\n")) j += src[j] === "\\" ? 2 : 1;
      if (!src.startsWith(q, j) || j >= src.length) throw new Bad(q.length === 3 ? `unterminated triple-quoted string literal (detected at line ${src.split("\n").length})` : `unterminated string literal (detected at line ${line})`, line, q.length === 3);
      const raw = src.slice(i, j), p = prefix!.toLowerCase();
      if (p.includes("b")) throw new Bad("no bytes in here, only letters", line);
      put(p.includes("f") ? "f" : "str", p, p.includes("r") || p.includes("f") ? raw : unescape_(raw));
      line += raw.split("\n").length - 1;
      i = j + q.length;
    } else if (name) put(KEYS.has(name) ? "op" : "name", name);
    else if (op) {
      if ("([{".includes(op)) open.push([op, line]);
      else if (")]}".includes(op)) {
        const was = open.pop();
        if (!was) throw new Bad(`unmatched '${op}'`, line);
        if (was[0] + op !== "()" && was[0] + op !== "[]" && was[0] + op !== "{}") throw new Bad(`closing parenthesis '${op}' does not match opening parenthesis '${was[0]}'`, line);
      }
      put("op", op);
    }
  }
  if (open.length > 0) throw new Bad(`'${open[open.length - 1]![0]}' was never closed`, open[open.length - 1]![1], true);
  if (!fresh) put("nl");
  for (; dents.length > 1; dents.pop()) put("out");
  put("end");
  return out;
}

const STRICT = new Set(["lit", "name", "list", "tuple", "set", "dict", "bin", "un", "item", "attr", "slice", "f", "hole", "and", "or", "if", "cmp"]);
const node = (t: string, kids: E[] = [], id = "", v: Val = null): E => ({ t, kids, id, v, pure: STRICT.has(t) && kids.every((k) => k.pure) });
const info = (): Info => ({ locals: new Set(), globals: new Set(), outer: new Set(), gen: false });
const BINARY = [["|"], ["^"], ["&"], ["<<", ">>"], ["+", "-"], ["*", "/", "//", "%", "@"]];
const COMPARE = new Set(["==", "!=", "<", "<=", ">", ">=", "in", "is"]);

class Reader {
  private i = 0;
  constructor(private toks: Tok[], private fn: Info) {}

  private get tok(): Tok {
    return this.toks[this.i]!;
  }
  private is(s: string): boolean {
    return this.tok.t === "op" && this.tok.s === s;
  }
  private eat(s: string): boolean {
    return this.is(s) && this.i++ >= 0;
  }
  private bad(message = "invalid syntax"): never {
    const { t, line } = this.tok;
    if (message === "invalid syntax" && t === "in") throw new Bad("unexpected indent", line, false, "IndentationError");
    throw new Bad(message, line);
  }
  private need(s: string): void {
    if (!this.eat(s)) this.bad(s !== ":" ? undefined : this.is("=") ? "invalid syntax. Maybe you meant '==' or ':=' instead of '='?" : "expected ':'");
  }
  private name(): string {
    return this.tok.t === "name" ? this.toks[this.i++]!.s : this.bad();
  }
  private local(id: string): string {
    if (!this.fn.globals.has(id) && !this.fn.outer.has(id)) this.fn.locals.add(id);
    return id;
  }
  private inside<T>(fn: Info, f: () => T): T {
    const was = this.fn;
    this.fn = fn;
    const x = f();
    this.fn = was;
    return x;
  }

  whole(): S[] {
    const out: S[] = [];
    while (this.tok.t !== "end") out.push(...this.statement());
    return out;
  }

  private block(what: string): S[] {
    const { line } = this.toks[this.i - 1]!;
    this.need(":");
    if (this.tok.t !== "nl") return this.simple();
    const { t, line: at } = this.toks[++this.i]!;
    if (t !== "in") throw new Bad(`expected an indented block after ${what} on line ${line}`, at, this.over(), "IndentationError");
    this.i++;
    const out: S[] = [];
    while (this.toks[this.i]!.t !== "out") out.push(...this.statement());
    this.i++;
    return out;
  }

  /** Nothing more has been written. */
  private over(): boolean {
    return this.toks.slice(this.i).every((t) => t.t === "out" || t.t === "end");
  }

  private simple(): S[] {
    const out = [this.small()];
    while (this.eat(";") && this.tok.t !== "nl") out.push(this.small());
    if (this.tok.t !== "nl") this.bad(this.tok.t === "op" || this.toks[this.i - 1]?.t !== "name" || this.toks[this.i - 1]!.s !== "print" ? undefined : "Missing parentheses in call to 'print'. Did you mean print(...)?");
    this.i++;
    return out;
  }

  private st(t: string, more: Partial<S> = {}, line = this.tok.line): S {
    return { t, line, e: [], body: [], or: [], id: "", names: [], ...more };
  }

  private statement(): S[] {
    const { line, s, t } = this.tok;
    if (t !== "op") return this.simple();
    const made = this.st(s, {}, line);
    switch (s) {
      case "if": case "elif": case "while":
        this.i++;
        made.t = s === "while" ? s : "if";
        made.e = [this.walrus()];
        made.body = this.block(`'${s}' statement`);
        if (s !== "while" && this.is("elif")) made.or = this.statement();
        else if (this.eat("else")) made.or = this.block("'else' statement");
        return [made];
      case "for":
        this.i++;
        made.e = [this.targets()];
        this.need("in");
        made.e.push(this.list());
        made.body = this.block("'for' statement");
        if (this.eat("else")) made.or = this.block("'else' statement");
        return [made];
      case "def": case "class": case "@": {
        const wraps: E[] = [];
        while (this.eat("@")) {
          wraps.push(this.walrus());
          if (this.toks[this.i++]?.t !== "nl") this.bad();
          if (this.over()) throw new Bad("invalid syntax", line, true);
        }
        const { s: kind, line: at } = this.tok;
        if (!this.eat("def")) this.need("class");
        const name = this.name();
        this.local(name);
        if (kind === "def") {
          this.need("(");
          const own = info(), params = this.params(")", own);
          this.need(")");
          if (this.eat("->")) this.expr();
          const body = this.inside(own, () => this.block("function definition"));
          return [this.st("def", { wraps, def: { name, params, body, info: own, doc: body[0]?.t === "expr" && body[0].e[0]!.t === "lit" ? body[0].e[0]!.v : null } }, at)];
        }
        const e = this.eat("(") ? this.args() : [];
        return [this.st("class", { wraps, id: name, e, body: this.inside(info(), () => this.block("class definition")) }, at)];
      }
      case "try":
        this.i++;
        made.body = this.block("'try' statement");
        made.tries = [];
        while (this.eat("except")) {
          const e = this.is(":") ? null : this.expr(), id = this.eat("as") ? this.local(this.name()) : "";
          made.tries.push({ e, id, body: this.block("'except' statement") });
        }
        if (made.tries.length > 0 && this.eat("else")) made.or = this.block("'else' statement");
        if (this.eat("finally")) made.last = this.block("'finally' statement");
        else if (made.tries.length === 0) this.bad("expected 'except' or 'finally' block");
        return [made];
      case "with": {
        this.i++;
        const all: Array<[E, E | null]> = [], paren = this.is("(") && this.closes() === ":" && this.eat("(");
        do all.push([this.expr(), this.eat("as") ? this.target(this.bits(0)) : null]);
        while (this.eat(",") && !this.is(")"));
        if (paren) this.need(")");
        const body = this.block("'with' statement");
        return all.reduceRight((b, [e, to]) => [this.st("with", { e: to ? [e, to] : [e], body: b }, line)], body);
      }
    }
    return this.simple();
  }

  /** What stands after the bracket that opens here is closed again. */
  private closes(): string {
    let deep = 0;
    for (let j = this.i; ; j++) {
      const { t, s } = this.toks[j]!;
      if (t === "op" && "([{".includes(s)) deep++;
      if (t === "op" && ")]}".includes(s) && --deep === 0) return this.toks[j + 1]!.s;
    }
  }

  private small(): S {
    const { s, t, line } = this.tok, made = this.st(s);
    const ends = () => this.tok.t === "nl" || this.is(";");
    if (t === "op") switch (s) {
      case "pass": case "break": case "continue":
        this.i++;
        return made;
      case "return": case "raise": case "assert": case "del":
        this.i++;
        if (s === "del") made.e = [this.target(this.list(), "delete")];
        else if (!ends()) made.e = s === "return" ? [this.list()] : [this.expr()];
        if ((s === "raise" && this.eat("from")) || (s === "assert" && this.eat(","))) made.e.push(this.expr());
        return made;
      case "global": case "nonlocal":
        this.i++;
        do {
          const id = this.name();
          (s === "global" ? this.fn.globals : this.fn.outer).add(id);
          this.fn.locals.delete(id);
        } while (this.eat(","));
        return { ...made, t: "pass" };
      case "import": case "from": {
        this.i++;
        const dotted = () => {
          let id = this.name();
          while (this.eat(".")) id += `.${this.name()}`;
          return id;
        };
        if (s === "from") {
          made.id = dotted();
          this.need("import");
          if (this.eat("*")) return { ...made, names: [["*", "*"]] };
        }
        const paren = s === "from" && this.eat("(");
        do {
          const id = s === "from" ? this.name() : dotted();
          made.names.push([id, this.local(this.eat("as") ? this.name() : id.split(".")[0]!)]);
        } while (this.eat(",") && !this.is(")"));
        if (paren) this.need(")");
        return made;
      }
    }
    const first = this.list();
    if (this.eat(":")) {
      this.target(first);
      this.expr();
      return this.eat("=") ? this.st("=", { e: [first, this.list()] }, line) : this.st("pass", {}, line);
    }
    if (this.tok.t === "op" && /^(\*\*|\/\/|>>|<<|[-+*/%&|^@])=$/.test(this.tok.s)) {
      const id = this.toks[this.i++]!.s.slice(0, -1);
      return this.st("aug", { id, e: [this.target(first), this.list()] }, line);
    }
    const all = [first];
    while (this.eat("=")) all.push(this.list());
    for (const e of all.slice(0, -1)) this.target(e);
    return all.length === 1 ? this.st("expr", { e: all }, line) : this.st("=", { e: all }, line);
  }

  /** Makes sure that something can be put there. */
  private target(e: E, what = "assign to"): E {
    if (e.t === "name") this.local(e.id);
    else if (e.t === "tuple" || e.t === "list" || e.t === "star") for (const k of e.kids) this.target(k, what);
    else if (e.t !== "attr" && e.t !== "item") {
      const it = e.t === "lit" ? (e.v === null || typeof e.v === "boolean" ? (e.v === null ? "None" : e.v ? "True" : "False") : "literal") : e.t === "call" ? "function call" : e.t === "f" ? "f-string expression" : e.t === "cmp" || e.t === "chain" ? "comparison" : e.t === "if" ? "conditional expression" : e.t === "lambda" ? "lambda" : "expression";
      this.bad(`cannot ${what} ${it}${what === "delete" || e.v === null && e.t === "lit" || typeof e.v === "boolean" ? "" : " here. Maybe you meant '==' instead of '='?"}`);
    }
    return e;
  }
  private targets(): E {
    const all = [this.eat("*") ? node("star", [this.bits(0)]) : this.bits(0)];
    const one = !this.is(",");
    while (this.eat(",") && !this.is("in")) all.push(this.eat("*") ? node("star", [this.bits(0)]) : this.bits(0));
    return this.target(one ? all[0]! : node("tuple", all));
  }

  private params(end: string, own: Info): Param[] {
    const out: Param[] = [];
    let only = false;
    while (!this.is(end)) {
      const star = this.eat("**") ? "**" : this.eat("*") ? "*" : "";
      if (this.eat("/")) {
        this.eat(",");
        continue;
      }
      const id = star === "*" && this.is(",") ? "" : this.name();
      if (id) own.locals.add(id);
      if (end === ")" && this.eat(":")) this.expr();
      const or = this.eat("=") ? this.expr() : null;
      if (!star && !or && !only && out.some((p) => p.or)) this.bad("non-default argument follows default argument");
      out.push({ id, star, only: only && !star, or });
      only ||= star === "*";
      if (!this.eat(",")) break;
    }
    return out;
  }

  /** One expression, or several with commas, which make a tuple. */
  private list(): E {
    if (this.is("yield")) return this.expr();
    const one = () => (this.eat("*") ? node("star", [this.bits(0)]) : this.walrus()), first = one();
    if (!this.is(",")) return first;
    const all = [first];
    while (this.eat(",")) {
      if (this.tok.t === "nl" || (this.tok.t === "op" && /^([=)\]}:;]|[-+*/]=)$/.test(this.tok.s))) break;
      all.push(one());
    }
    return node("tuple", all);
  }

  private walrus(): E {
    const e = this.expr();
    return e.t === "name" && this.eat(":=") ? (this.local(e.id), node("walrus", [this.expr()], e.id)) : e;
  }

  private expr(): E {
    if (this.eat("yield")) {
      this.fn.gen = true;
      const from = this.eat("from");
      return node(from ? "from" : "yield", this.tok.t === "nl" || this.is(")") ? [] : [this.list()]);
    }
    if (this.eat("lambda")) {
      const own = info(), params = this.params(":", own);
      this.need(":");
      const line = this.tok.line, body = this.inside(own, () => this.expr());
      return { ...node("lambda"), def: { name: "<lambda>", params, info: own, doc: null, body: [this.st("return", { e: [body] }, line)] } };
    }
    const e = this.either();
    if (!this.eat("if")) return e;
    const c = this.either();
    if (!this.eat("else")) this.bad("expected 'else' after 'if' expression");
    return node("if", [c, e, this.expr()]);
  }
  private either(): E {
    let e = this.both();
    while (this.eat("or")) e = node("or", [e, this.both()]);
    return e;
  }
  private both(): E {
    let e = this.not();
    while (this.eat("and")) e = node("and", [e, this.not()]);
    return e;
  }
  private not(): E {
    if (this.eat("not")) return node("un", [this.not()], "not");
    const kids = [this.bits(0)], ops: string[] = [];
    while (this.tok.t === "op" && (COMPARE.has(this.tok.s) || (this.is("not") && this.toks[this.i + 1]!.s === "in"))) {
      const op = this.toks[this.i++]!.s;
      ops.push(op === "not" ? (this.i++, "not in") : op === "is" && this.eat("not") ? "is not" : op);
      kids.push(this.bits(0));
    }
    return ops.length > 1 ? { ...node("chain", kids), ops } : ops.length > 0 ? node("cmp", kids, ops[0]) : kids[0]!;
  }
  private bits(n: number): E {
    if (n === BINARY.length) return this.unary();
    let e = this.bits(n + 1);
    while (this.tok.t === "op" && BINARY[n]!.includes(this.tok.s)) {
      const op = this.toks[this.i++]!.s;
      e = node("bin", [e, this.bits(n + 1)], op);
    }
    return e;
  }
  private unary(): E {
    if (this.is("-") || this.is("+") || this.is("~")) {
      const op = this.toks[this.i++]!.s;
      return node("un", [this.unary()], op);
    }
    const e = this.primary();
    return this.eat("**") ? node("bin", [e, this.unary()], "**") : e;
  }

  private args(): E[] {
    const out: E[] = [];
    while (!this.eat(")")) {
      if (this.eat("**")) out.push(node("star2", [this.expr()]));
      else if (this.eat("*")) out.push(node("star", [this.expr()]));
      else if (this.tok.t === "name" && this.toks[this.i + 1]!.t === "op" && this.toks[this.i + 1]!.s === "=") {
        const id = this.name();
        this.i++;
        out.push(node("kw", [this.expr()], id));
      } else {
        const e = this.walrus();
        if (out.some((o) => o.t === "kw")) this.bad("positional argument follows keyword argument");
        out.push(this.is("for") ? this.comp("gen", [e]) : e);
      }
      if (!this.eat(",") && !this.is(")")) this.bad("invalid syntax. Perhaps you forgot a comma?");
    }
    return out;
  }

  private primary(): E {
    let e = this.atom();
    for (;;) {
      if (this.eat("(")) e = node("call", [e, ...this.args()]);
      else if (this.eat(".")) e = node("attr", [e], this.name());
      else if (this.eat("[")) {
        const none = node("lit"), part = () => (this.is(":") || this.is("]") || this.is(",") ? none : this.walrus());
        const one = () => {
          const a = part();
          if (!this.eat(":")) return a;
          const b = part();
          return node("slice", [a, b, this.eat(":") ? part() : none]);
        };
        const all = [one()], many = this.is(",");
        while (this.eat(",")) if (!this.is("]")) all.push(one());
        this.need("]");
        e = node("item", [e, many ? node("tuple", all) : all[0]!]);
      } else return e;
    }
  }

  private comp(kind: string, kids: E[]): E {
    const fors: For[] = [];
    while (this.eat("for")) {
      const own = this.inside(info(), () => this.targets());
      this.need("in");
      const f: For = { to: own, over: this.either(), ifs: [] };
      while (this.eat("if")) f.ifs.push(this.either());
      fors.push(f);
    }
    return { ...node("comp", kids, kind), fors };
  }

  private atom(): E {
    const { t, s, v } = this.tok;
    this.i++;
    if (t === "num") return node("lit", [], "", v);
    if (t === "name") return node("name", [], s);
    if (t === "str" || t === "f") {
      const parts: E[] = [];
      for (this.i--; this.tok.t === "str" || this.tok.t === "f"; this.i++) parts.push(...(this.tok.t === "str" ? [node("lit", [], "", this.tok.v)] : this.holes(this.tok.v as string, this.tok.s.includes("r"))));
      return parts.every((p) => p.t === "lit") ? node("lit", [], "", parts.map((p) => p.v).join("")) : node("f", parts);
    }
    if (t === "op") {
      if (s === "None" || s === "True" || s === "False") return node("lit", [], "", s === "None" ? null : s === "True");
      if (s === "...") return node("lit", [], "", null);
      if (s === "(") {
        if (this.eat(")")) return node("tuple");
        const e = this.list();
        const made = this.is("for") ? this.comp("gen", [e]) : e;
        if (!this.eat(")")) this.bad("invalid syntax. Perhaps you forgot a comma?");
        return made;
      }
      if (s === "[" || s === "{") {
        const end = s === "[" ? "]" : "}", kids: E[] = [];
        let dict = s === "{" && this.is("}");
        while (!this.eat(end)) {
          if (s === "{" && this.eat("**")) kids.push(node("star2"), this.bits(0)), (dict = true);
          else {
            kids.push(this.eat("*") ? node("star", [this.bits(0)]) : this.walrus());
            if (s === "{" && (dict || kids.length === 1) && this.eat(":")) kids.push(this.expr()), (dict = true);
            else if (dict) this.bad("':' expected after dictionary key");
          }
          if (this.is("for")) {
            const made = this.comp(dict ? "dict" : s === "[" ? "list" : "set", kids);
            this.need(end);
            return made;
          }
          if (!this.eat(",") && !this.is(end)) this.bad("invalid syntax. Perhaps you forgot a comma?");
        }
        return node(s === "[" ? "list" : dict ? "dict" : "set", kids);
      }
    }
    this.i--;
    return this.bad();
  }

  /** An f-string: letters, and expressions in braces. */
  private holes(raw: string, asIs: boolean): E[] {
    const out: E[] = [], { line } = this.tok, say = (s: string) => out.push(node("lit", [], "", asIs ? s : unescape_(s)));
    for (let i = 0; i < raw.length; ) {
      const m = /^(?:[^{}]|\{\{|\}\})+/.exec(raw.slice(i));
      if (m) {
        say(m[0].replace(/\{\{/g, "{").replace(/\}\}/g, "}"));
        i += m[0].length;
        continue;
      }
      if (raw[i] === "}") throw new Bad("f-string: single '}' is not allowed", line);
      let j = i + 1, deep = 0, q = "";
      for (; j < raw.length; j++) {
        const c = raw[j]!;
        if (q) q = c === q ? "" : q;
        else if (c === "'" || c === '"') q = c;
        else if ("([{".includes(c)) deep++;
        else if (deep > 0 && ")]}".includes(c)) deep--;
        else if (deep === 0 && (c === "}" || c === ":" || (c === "!" && raw[j + 1] !== "="))) break;
      }
      let text = raw.slice(i + 1, j), how = "", spec: E = node("lit", [], "", "");
      if (!text.trim()) throw new Bad("f-string: empty expression not allowed", line);
      const eq = /[^=!<>]=\s*$/.test(text);
      if (eq) say(text), (text = text.replace(/=\s*$/, "")), (how = "r");
      if (raw[j] === "!") (how = raw[j + 1] ?? ""), (j += 2);
      if (raw[j] === ":") {
        const from = ++j;
        for (deep = 0; j < raw.length && (deep > 0 || raw[j] !== "}"); j++) deep += raw[j] === "{" ? 1 : raw[j] === "}" ? -1 : 0;
        spec = node("f", this.holes(raw.slice(from, j), asIs));
        if (eq && how === "r") how = "";
      }
      if (raw[j] !== "}") throw new Bad("f-string: expecting '}'", line);
      const sub = new Reader(lex(`(${text})`), this.fn), e = sub.list();
      if (sub.tok.t !== "nl") throw new Bad("f-string: invalid syntax", line);
      out.push(node("hole", [e, spec], how));
      i = j + 1;
    }
    return out;
  }
}

// ── Running ──

class Scope {
  readonly vars = new Map<string, Val>();
  constructor(readonly up: Scope | null, readonly info: Info | null, readonly kind: "top" | "fn" | "class" | "comp") {}
}
const NOKW: Kw = new Map();
const DEEP = 256, MOST = 3_000_000, LONG = 20_000_000;
const OPS: Record<string, string> = { "+": "add", "-": "sub", "*": "mul", "/": "truediv", "//": "floordiv", "%": "mod", "**": "pow", "@": "matmul", "&": "and", "|": "or", "^": "xor", "<<": "lshift", ">>": "rshift", "<": "lt", "<=": "le", ">": "gt", ">=": "ge" };
const TURNED: Record<string, string> = { "<": ">", ">": "<", "<=": ">=", ">=": "<=" };
/** What bare values answer to with two lines on both sides. */
const DUNDER: Record<string, Nat> = {
  __len__: ([v], _, py) => BigInt(py.len(v!)), __str__: ([v], _, py) => py.str(v!, true), __repr__: ([v], _, py) => py.repr(v!, true), __iter__: ([v], _, py) => py.iter(bare(v!)),
  __contains__: ([v, x], _, py) => py.has(bare(v!), x!), __getitem__: ([v, k], _, py) => py.item(bare(v!), k!), __setitem__: ([v, k, x], _, py) => (py.put(bare(v!), k!, x!), null), __delitem__: ([v, k], _, py) => (py.drop(bare(v!), k!), null),
  __eq__: ([a, b], _, py) => py.same(bare(a!), bare(b!)), __hash__: ([v], _, py) => (BUILTINS.get("hash") as Native).fn([v!], NOKW, py),
  *__init__([v, ...a], kw, py) {
    if (!(v instanceof Obj)) return null;
    if (v.base instanceof Dict) yield* py.go(METHODS.dict!.update!([v.base, ...a], kw, py));
    else if (Array.isArray(v.base)) v.base.splice(0, Infinity, ...(a.length > 0 ? yield* py.all(a[0]!) : []));
    else if (v.d.has("args")) v.d.set("args", new Tuple(a));
    return null;
  },
};

export class Snake {
  readonly top = new Scope(null, null, "top");
  readonly mods = new Map<string, Mod>();
  /** What is being dealt with, for a `raise` with nothing after it. */
  private readonly faults: Raise[] = [];
  private line = 1;
  private deep = 0;
  private steps = 0;
  /** Inside something that cannot wait, such as a comparison. */
  private still = 0;
  private echo = false;
  private quiet = false;

  constructor(readonly host: SnakeHost, readonly argv: string[]) {
    this.top.vars.set("__name__", "__main__");
  }

  /** A whole program. */
  async run(text: string): Promise<void> {
    this.echo = false;
    await this.whole(new Reader(lex(text.replace(/\r\n?/g, "\n")), info()).whole());
  }

  /** For the prompt: all lines since the last complete statement, with a line break between them. A block ends with an empty line. */
  async enter(text: string): Promise<"more" | "done"> {
    let body: S[];
    text = text.replace(/\r\n?/g, "\n");
    try {
      const toks = lex(text);
      const first = toks.find((t) => t.t !== "nl")!, block = toks.some((t) => t.t === "in") || (first.t === "op" && /^(@|if|for|while|def|class|try|with)$/.test(first.s));
      if (block && !/\n[ \t]*$/.test(text)) {
        // Something that is wrong already will not get better
        try {
          new Reader(toks, info()).whole();
        } catch (e) {
          if (!(e instanceof Bad) || (!e.open && !/expected 'except'/.test(e.message))) throw e;
        }
        return "more";
      }
      body = new Reader(toks, info()).whole();
    } catch (e) {
      if (e instanceof Bad && e.open && !/\n[ \t]*\n[ \t]*$/.test(text) && !/IndentationError/.test(e.message)) return "more";
      throw e;
    }
    this.echo = true;
    await this.whole(body);
    return "done";
  }

  private async whole(body: S[]): Promise<void> {
    this.deep = this.still = this.steps = this.faults.length = 0;
    const go = this.exec(body, this.top);
    try {
      let r = go.next(null);
      while (!r.done) {
        let x: unknown;
        try {
          x = await r.value;
        } catch (e) {
          r = go.throw(e);
          continue;
        }
        r = go.next(x as Val);
      }
      if (r.value) throw new Bad(r.value instanceof Return ? "'return' outside function" : r.value === "break" ? "'break' outside loop" : "'continue' not properly in loop", this.line);
    } catch (e) {
      if (e instanceof SnakeFault) throw e;
      const r = this.ours(e), said = this.str(r.v);
      throw new SnakeFault(r.v.cls.name + (said ? `: ${said}` : ""), r.line);
    }
  }

  /** What was thrown, if Python has a name for it. Ctrl-C is not for us to catch. */
  private ours(e: unknown): Raise {
    const r = e instanceof Raise ? e : e instanceof RangeError ? (/call stack/i.test(e.message) ? oops("RecursionError", "maximum recursion depth exceeded") : oops("MemoryError")) : null;
    if (!r) throw e;
    r.line ||= this.line;
    return r;
  }

  /** Everything at once, with nobody waiting in between. */
  now<T extends Step | Val[]>(go: Go<T> | T): T {
    if (!isGo(go)) return go;
    this.still++;
    try {
      const r = go.next(null);
      if (!r.done) throw oops("RuntimeError", "this is no place to wait in");
      return r.value as T;
    } finally {
      this.still--;
    }
  }
  *go<T>(x: Go<T> | T): Go<T> {
    return isGo(x) ? yield* x as Go<T> : x;
  }
  /** Is it time to look up? */
  tired(): boolean {
    if (++this.steps < 4000) return false;
    if (this.still > 0) {
      if (this.steps > MOST / 5) throw oops("RuntimeError", "that takes too long for a place where nobody can wait");
      return false;
    }
    this.steps = 0;
    return true;
  }

  // ── Names ──

  private look(s: Scope, id: string): Val {
    for (let c: Scope | null = s.info?.globals.has(id) ? this.top : s; c; c = c.up) {
      const v = c.vars.get(id);
      if (v !== undefined) return v;
      if (c.kind === "fn" && c.info!.locals.has(id)) throw oops(c === s ? "UnboundLocalError" : "NameError", c === s ? `cannot access local variable '${id}' where it is not associated with a value` : `cannot access free variable '${id}' where it is not associated with a value in enclosing scope`);
    }
    const v = BUILTINS.get(id) ?? TYPES.get(id);
    if (v === undefined) throw oops("NameError", `name '${id}' is not defined`);
    return v;
  }
  /** The scope a name is kept in. */
  private home(s: Scope, id: string): Scope {
    if (s.info?.globals.has(id)) return this.top;
    if (s.info?.outer.has(id)) for (let c = s.up; c; c = c.up) if (c.vars.has(id) || c.info?.locals.has(id)) return c;
    return s;
  }

  private *assign(e: E, v: Val, s: Scope): Go<void> {
    if (e.t === "name") return void this.home(s, e.id).vars.set(e.id, v);
    if (e.t === "attr") return this.hang(yield* this.ev(e.kids[0]!, s), e.id, v);
    if (e.t === "item") return this.put(yield* this.ev(e.kids[0]!, s), yield* this.ev(e.kids[1]!, s), Array.isArray(v) || v === null || typeof v !== "object" || e.kids[1]!.t !== "slice" ? v : yield* this.all(v));
    if (!items(bare(v)) && typeof v === "object" && !(v instanceof Thing)) throw oops("TypeError", `cannot unpack non-iterable ${nameOf(v)} object`);
    if (isNum(v) || v instanceof Func) throw oops("TypeError", `cannot unpack non-iterable ${nameOf(v)} object`);
    const all = yield* this.all(v), n = e.kids.length, star = e.kids.findIndex((k) => k.t === "star");
    if (star < 0 && all.length > n) throw oops("ValueError", `too many values to unpack (expected ${n})`);
    if (all.length < (star < 0 ? n : n - 1)) throw oops("ValueError", `not enough values to unpack (expected ${star < 0 ? n : `at least ${n - 1}`}, got ${all.length})`);
    const more = all.length - n + 1;
    for (const [i, k] of e.kids.entries()) yield* i === star ? this.assign(k.kids[0]!, all.slice(i, i + more), s) : this.assign(k, all[star >= 0 && i > star ? i + more - 1 : i]!, s);
  }

  // ── Statements ──

  private *exec(body: S[], s: Scope): Go<Sig> {
    for (const st of body) {
      this.line = st.line || this.line;
      if (this.tired()) yield this.host.rest();
      const sig = yield* this.step(st, s);
      if (sig) return sig;
    }
    return undefined;
  }

  private *step(st: S, s: Scope): Go<Sig> {
    const [a, b] = st.e;
    switch (st.t) {
      case "expr": {
        const v = yield* this.ev(a!, s);
        if (this.echo && s === this.top && v !== null) this.top.vars.set("_", v), this.host.out(`${this.repr(v)}\n`);
        return;
      }
      case "=": {
        const v = yield* this.ev(st.e[st.e.length - 1]!, s);
        for (const e of st.e.slice(0, -1)) yield* this.assign(e, v, s);
        return;
      }
      case "aug": {
        // What it hangs on is looked up once, and not twice
        const to = a!.t === "name" ? a! : node(a!.t, [], a!.id);
        for (const k of a!.kids) to.kids.push(node("lit", [], "", yield* this.ev(k, s)));
        const was = this.calm(to, s), x = yield* this.ev(b!, s);
        if (st.id === "+" && Array.isArray(was)) was.push(...(yield* this.all(x)));
        else if (st.id === "|" && was instanceof Bag && x instanceof Bag) for (const [k, v] of x.m) was.m.set(k, v);
        else yield* this.assign(to, this.bin(st.id, was, x, "="), s);
        return;
      }
      case "if":
        return yield* this.exec(this.truth(yield* this.ev(a!, s)) ? st.body : st.or, s);
      case "while":
        while (this.truth(yield* this.ev(a!, s))) {
          const sig = yield* this.exec(st.body, s);
          if (sig === "break") return;
          if (sig instanceof Return) return sig;
        }
        return yield* this.exec(st.or, s);
      case "for": {
        const it = this.iter(yield* this.ev(b!, s));
        for (;;) {
          const x = yield* this.go<Step>(it.pull(null));
          if (x === END) break;
          yield* this.assign(a!, x, s);
          const sig = yield* this.exec(st.body, s);
          if (sig === "break") return;
          if (sig instanceof Return) return sig;
        }
        return yield* this.exec(st.or, s);
      }
      case "break": case "continue":
        return st.t;
      case "return":
        return new Return(a ? yield* this.ev(a, s) : null);
      case "def": case "class": {
        let v: Val = st.def ? yield* this.func(st.def, s) : yield* this.klass(st, s);
        for (const w of [...st.wraps!].reverse()) v = yield* this.call(yield* this.ev(w, s), [v]);
        this.home(s, st.def?.name ?? st.id).vars.set(st.def?.name ?? st.id, v);
        return;
      }
      case "try":
        return yield* this.try(st, s);
      case "raise": {
        if (!a) throw this.faults[this.faults.length - 1] ?? oops("RuntimeError", "No active exception to reraise");
        let v = yield* this.ev(a, s);
        if (v instanceof Cls) v = yield* this.call(v, []);
        throw v instanceof Obj && v.cls.mro.includes(cls("BaseException")) ? new Raise(v) : oops("TypeError", "exceptions must derive from BaseException");
      }
      case "assert":
        if (!this.truth(yield* this.ev(a!, s))) throw oops("AssertionError", ...(b ? [yield* this.ev(b, s)] : []));
        return;
      case "with": {
        const v = yield* this.ev(a!, s), leave = function* (this: Snake, x: Raise | null): Go<Val> {
          return yield* this.call(this.attr(v, "__exit__"), x ? [x.v.cls, x.v, null] : [null, null, null]);
        };
        if (!(v instanceof File) && !(v instanceof Obj && this.find(v.cls, "__enter__"))) throw oops("TypeError", `'${nameOf(v)}' object does not support the context manager protocol`);
        const given = yield* this.call(this.attr(v, "__enter__"), []);
        if (b) yield* this.assign(b, given, s);
        let sig: Sig;
        try {
          sig = yield* this.exec(st.body, s);
        } catch (e) {
          const x = this.ours(e);
          if (!this.truth(yield* leave.call(this, x))) throw x;
          return;
        }
        yield* leave.call(this, null);
        return sig;
      }
      case "del":
        for (const e of a!.t === "tuple" ? a!.kids : [a!]) {
          if (e.t === "name") {
            this.look(s, e.id);
            this.home(s, e.id).vars.delete(e.id);
            continue;
          }
          const v = yield* this.ev(e.kids[0]!, s);
          if (e.t === "item") this.drop(v, yield* this.ev(e.kids[1]!, s));
          else if (!(v instanceof Thing) || !v.d.delete(e.id)) throw oops("AttributeError", e.id);
        }
        return;
      case "import":
        for (const [name, as] of st.names) this.home(s, as).vars.set(as, yield* this.module(name));
        return;
      case "from": {
        const m = yield* this.module(st.id);
        for (const [name, as] of st.names[0]![0] === "*" ? [...m.d.keys()].filter((k) => k[0] !== "_").map((k) => [k, k] as const) : st.names) {
          const v = m.d.get(name);
          if (v === undefined) throw oops("ImportError", `cannot import name '${name}' from '${st.id}' (unknown location)`);
          this.home(s, as).vars.set(as, v);
        }
      }
    }
  }

  private *try(st: S, s: Scope): Go<Sig> {
    let sig: Sig, fault: Raise | null = null;
    try {
      sig = yield* this.exec(st.body, s);
    } catch (e) {
      fault = this.ours(e);
    }
    try {
      if (!fault && !sig) sig = yield* this.exec(st.or, s);
      for (const h of fault ? st.tries! : []) {
        const what = h.e ? yield* this.ev(h.e, s) : cls("BaseException");
        if (!(items(what) ?? [what]).some((c) => c instanceof Cls && fault!.v.cls.mro.includes(c))) continue;
        if (h.id) this.home(s, h.id).vars.set(h.id, fault!.v);
        this.faults.push(fault!);
        fault = null;
        try {
          sig = yield* this.exec(h.body, s);
        } finally {
          this.faults.pop();
          this.home(s, h.id).vars.delete(h.id);
        }
        break;
      }
    } catch (e) {
      fault = this.ours(e);
    }
    const last = st.last ? yield* this.exec(st.last, s) : undefined;
    if (last) return last;
    if (fault) throw fault;
    return sig;
  }

  private *func(def: Def, s: Scope): Go<Func> {
    const or: Kw = new Map();
    for (const p of def.params) if (p.or) or.set(p.id, yield* this.ev(p.or, s));
    while (s.kind === "class") s = s.up!;
    const f = new Func(def, s, or, this.quiet);
    f.d.set("__name__", def.name).set("__doc__", def.doc);
    return f;
  }

  private *klass(st: S, s: Scope): Go<Cls> {
    const bases: Cls[] = [];
    for (const e of st.e) if (e.t !== "kw") {
      const b = yield* this.ev(e, s);
      if (!(b instanceof Cls)) throw oops("TypeError", `${this.repr(b)} is not a class one can be made from`);
      bases.push(b);
    }
    const own = new Scope(s, info(), "class");
    yield* this.exec(st.body, own);
    const c = new Cls(st.id, bases.length > 0 ? bases : [cls("object")]);
    for (const [k, v] of own.vars) {
      if (v instanceof Func) v.d.set(" of", c);
      c.d.set(k, v);
    }
    return c;
  }

  private *module(name: string): Go<Mod> {
    const was = this.mods.get(name), make = NATIVE[name], text = PRELUDE[name];
    if (was) return was;
    if (name === "this") this.host.out(ZEN.map((l) => `${l}\n`).join(""));
    else if (!make && text === undefined) throw oops("ModuleNotFoundError", `No module named '${name.split(".")[0]}'`);
    const m = new Mod(name), line = this.line;
    this.mods.set(name, m);
    for (const [k, v] of Object.entries(make?.(this) ?? {})) m.d.set(k, typeof v === "function" ? new Native(k, v) : v);
    if (text) {
      const own = new Scope(null, null, "top");
      for (const [k, v] of m.d) own.vars.set(k, v);
      this.quiet = true;
      yield* this.exec(new Reader(lex(text).map((t) => ({ ...t, line: 0 })), info()).whole(), own);
      this.quiet = false;
      for (const [k, v] of own.vars) m.d.set(k, v);
    }
    this.line = line;
    return m;
  }

  // ── Expressions ──

  /** An expression with nothing in it that could take a while. */
  private calm(e: E, s: Scope): Val {
    const k = e.kids;
    switch (e.t) {
      case "lit":
        return e.v;
      case "name":
        return this.look(s, e.id);
      case "bin":
        return this.bin(e.id, this.calm(k[0]!, s), this.calm(k[1]!, s));
      case "and": case "or": {
        const v = this.calm(k[0]!, s);
        return this.truth(v) === (e.t === "or") ? v : this.calm(k[1]!, s);
      }
      case "if":
        return this.calm(k[this.truth(this.calm(k[0]!, s)) ? 1 : 2]!, s);
      case "cmp":
        return this.compare(e.id, this.calm(k[0]!, s), this.calm(k[1]!, s));
    }
    return this.apply(e, k.map((x) => this.calm(x, s)));
  }

  private *ev(e: E, s: Scope): Go<Val> {
    if (e.pure) return this.calm(e, s);
    const k = e.kids;
    switch (e.t) {
      case "and": case "or": {
        const v = yield* this.ev(k[0]!, s);
        return this.truth(v) === (e.t === "or") ? v : yield* this.ev(k[1]!, s);
      }
      case "if":
        return yield* this.ev(k[this.truth(yield* this.ev(k[0]!, s)) ? 1 : 2]!, s);
      case "chain": {
        let a = yield* this.ev(k[0]!, s), v: Val = true;
        for (const [i, op] of e.ops!.entries()) {
          const b = yield* this.ev(k[i + 1]!, s);
          v = this.compare(op, a, b);
          if (!this.truth(v)) return v;
          a = b;
        }
        return v;
      }
      case "call": {
        if (k[0]!.t === "name" && k[0]!.id === "super" && k.length === 1) return this.above(s);
        const f = yield* this.ev(k[0]!, s), args: Val[] = [];
        let kw = NOKW;
        const name = (id: string, v: Val) => {
          if (kw === NOKW) kw = new Map();
          if (kw.has(id)) throw oops("TypeError", `${this.called(f)}() got multiple values for keyword argument '${id}'`);
          kw.set(id, v);
        };
        for (let i = 1; i < k.length; i++) {
          const a = k[i]!;
          if (a.t === "star") args.push(...(yield* this.all(yield* this.ev(a.kids[0]!, s))));
          else if (a.t === "kw") name(a.id, yield* this.ev(a.kids[0]!, s));
          else if (a.t === "star2") {
            const d = bare(yield* this.ev(a.kids[0]!, s));
            if (!(d instanceof Dict)) throw oops("TypeError", `${this.called(f)}() argument after ** must be a mapping, not ${nameOf(d)}`);
            for (const [x, v] of d.m.values()) name(chars(x, "keywords"), v);
          } else args.push(a.pure ? this.calm(a, s) : yield* this.ev(a, s));
        }
        return yield* this.call(f, args, kw);
      }
      case "lambda":
        return yield* this.func(e.def!, s);
      case "comp": {
        const it = this.maker(this.loop(e, 0, new Scope(s, null, "comp")));
        if (e.id === "gen") return it;
        const all = yield* this.all(it);
        if (e.id === "list") return all;
        return e.id === "set" ? this.bag(all) : this.dict(all.map((p) => (p as Tuple).a as [Val, Val]));
      }
      case "yield":
        return (yield new Yield(k[0] ? yield* this.ev(k[0], s) : null)) as Val;
      case "from": {
        const it = this.iter(yield* this.ev(k[0]!, s));
        for (;;) {
          const x = yield* this.go<Step>(it.pull(null));
          if (x === END) return it.d.get("value") ?? null;
          yield new Yield(x);
        }
      }
      case "walrus": {
        const v = yield* this.ev(k[0]!, s);
        let c = s;
        while (c.kind === "comp") c = c.up!;
        this.home(c, e.id).vars.set(e.id, v);
        return v;
      }
      case "star":
        return new Spread(yield* this.all(yield* this.ev(k[0]!, s))) as unknown as Val;
      case "star2":
        return new Spread([]) as unknown as Val;
    }
    const vals: Val[] = [];
    for (const x of k) vals.push(x.pure ? this.calm(x, s) : yield* this.ev(x, s));
    return this.apply(e, vals);
  }

  /** What to do when all the parts are there. */
  private apply(e: E, v: Val[]): Val {
    const flat = () => (v.some((x) => (x as unknown) instanceof Spread) ? v.flatMap((x) => ((x as unknown) instanceof Spread ? (x as unknown as Spread).a : [x])) : v);
    switch (e.t) {
      case "list":
        return [...flat()];
      case "tuple":
        return new Tuple(flat());
      case "set":
        return this.bag(flat());
      case "dict": {
        const d = new Dict();
        for (let i = 0; i < v.length; i += 2) if ((v[i] as unknown) instanceof Spread) for (const [k, p] of (bare(v[i + 1]!) as Dict).m) d.m.set(k, p);
        else d.m.set(this.hash(v[i]!), [v[i]!, v[i + 1]!]);
        return d;
      }
      case "bin":
        return this.bin(e.id, v[0]!, v[1]!);
      case "cmp":
        return this.compare(e.id, v[0]!, v[1]!);
      case "un":
        return this.unary(e.id, v[0]!);
      case "item":
        return this.item(v[0]!, v[1]!);
      case "attr":
        return this.attr(v[0]!, e.id);
      case "slice":
        return new Slice(v[0]!, v[1]!, v[2]!);
      case "hole":
        return this.format(e.id === "r" || e.id === "a" ? this.repr(v[0]!) : e.id === "s" ? this.str(v[0]!) : v[0]!, v[1] as string);
    }
    return v.join("");
  }

  private *loop(e: E, i: number, s: Scope): Go<Val> {
    const f = e.fors![i];
    if (!f) {
      const v = yield* this.ev(e.kids[0]!, s);
      yield new Yield(e.id === "dict" ? new Tuple([v, yield* this.ev(e.kids[1]!, s)]) : v);
      return null;
    }
    const it = this.iter(yield* this.ev(f.over, s));
    next: for (;;) {
      const x = yield* this.go<Step>(it.pull(null));
      if (x === END) return null;
      if (this.tired()) yield this.host.rest();
      yield* this.assign(f.to, x, s);
      for (const c of f.ifs) if (!this.truth(yield* this.ev(c, s))) continue next;
      yield* this.loop(e, i + 1, s);
    }
  }

  /** A body that stops at every `yield`, as something one can go through. */
  private maker(go: Go<Val>): Iter {
    let over = false, begun = false;
    const it: Iter = new Iter("generator", function* (this: Snake, sent: Val): Go<Step> {
      if (over) return END;
      const deep = this.deep;
      try {
        let r = go.next(begun ? sent : null);
        begun = true;
        while (!r.done) {
          if (r.value instanceof Yield) return r.value.v;
          r = go.next((yield r.value) as Val);
        }
        it.d.set("value", r.value);
      } catch (e) {
        over = true;
        throw e;
      } finally {
        this.deep = deep;
      }
      over = true;
      return END;
    }.bind(this));
    return it;
  }

  // ── Calls ──

  private called(f: Val): string {
    return f instanceof Bound ? this.called(f.fn) : f instanceof Func ? (f.d.has(" of") ? `${(f.d.get(" of") as Cls).name}.` : "") + f.def.name : f instanceof Native || f instanceof Cls ? f.name : nameOf(f);
  }

  *call(f: Val, args: Val[], kw: Kw = NOKW): Go<Val> {
    if (f instanceof Bound) return yield* this.call(f.fn, [f.self, ...args], kw);
    if (f instanceof Native) {
      const r = f.fn(args, kw, this);
      return isGo(r) ? yield* r : r;
    }
    if (f instanceof Cls) return yield* this.make(f, args, kw);
    if (f instanceof Obj) {
      const m = this.find(f.cls, "__call__");
      if (m !== undefined) return yield* this.call(m, [f, ...args], kw);
    }
    if (f instanceof Wrap && f.kind === "staticmethod") return yield* this.call(f.fn, args, kw);
    if (!(f instanceof Func)) throw oops("TypeError", `'${nameOf(f)}' object is not callable`);
    const s = new Scope(f.up, f.def.info, "fn");
    this.bind(f, args, kw, s.vars);
    if (f.def.info.gen) return this.maker(this.body(f, s));
    const line = this.line, v = yield* this.body(f, s);
    this.line = line;
    return v;
  }
  private *body(f: Func, s: Scope): Go<Val> {
    const { deep } = this;
    if (!f.quiet && ++this.deep > DEEP) throw oops("RecursionError", "maximum recursion depth exceeded");
    try {
      const sig = yield* this.exec(f.def.body, s);
      return sig instanceof Return ? sig.v : null;
    } finally {
      this.deep = deep;
    }
  }

  private bind(f: Func, args: Val[], kw: Kw, to: Kw): void {
    const { params } = f.def, rest = new Map(kw), missing: string[] = [], only: string[] = [];
    let i = 0, star = false;
    for (const p of params) {
      if (p.star === "*") {
        star = p.id !== "";
        if (star) to.set(p.id, new Tuple(args.slice(i)));
      } else if (p.star) {
        to.set(p.id, this.dict([...rest]));
        rest.clear();
      } else if (!p.only && i < args.length) {
        if (rest.has(p.id)) throw oops("TypeError", `${this.called(f)}() got multiple values for argument '${p.id}'`);
        to.set(p.id, args[i++]!);
      } else if (rest.has(p.id)) to.set(p.id, rest.get(p.id)!), rest.delete(p.id);
      else if (f.or.has(p.id)) to.set(p.id, f.or.get(p.id)!);
      else (p.only ? only : missing).push(`'${p.id}'`);
    }
    if (i < args.length && !star) {
      const at = params.filter((p) => !p.star && !p.only), min = at.filter((p) => !p.or).length, n = at.length;
      throw oops("TypeError", `${this.called(f)}() takes ${min < n ? `from ${min} to ${n}` : n} positional argument${n === 1 && min === n ? "" : "s"} but ${args.length} ${args.length === 1 ? "was" : "were"} given`);
    }
    for (const id of rest.keys()) throw oops("TypeError", `${this.called(f)}() got an unexpected keyword argument '${id}'`);
    const gone = missing.length > 0 ? missing : only, n = gone.length;
    if (n > 0) throw oops("TypeError", `${this.called(f)}() missing ${n} required ${missing.length > 0 ? "positional" : "keyword-only"} argument${n > 1 ? "s" : ""}: ${n > 2 ? `${gone.slice(0, -1).join(", ")}, and ${gone[n - 1]}` : gone.join(" and ")}`);
  }

  private *make(c: Cls, args: Val[], kw: Kw): Go<Val> {
    if (c.make) return yield* this.go(c.make(args, kw, this));
    const o = new Obj(c), from = c.mro.find((b) => b.make && b.name !== "object"), init = this.find(c, "__init__");
    if (from) o.base = from.name === "dict" || from.name === "list" ? yield* this.go(from.make!([], NOKW, this)) : yield* this.go(from.make!(args, kw, this));
    const fault = c.mro.includes(cls("BaseException"));
    if (fault) o.d.set("args", new Tuple(args));
    if (init !== undefined) yield* this.call(init, [o, ...args], kw);
    else if (from) yield* this.go(DUNDER.__init__!([o, ...args], kw, this));
    else if (!fault && args.length + kw.size > 0) throw oops("TypeError", `${c.name}() takes no arguments`);
    return o;
  }

  /** `super()`, from inside a method. */
  private above(s: Scope): Val {
    let c: Scope | null = s;
    while (c && c.kind !== "fn") c = c.up;
    const self = c?.vars.values().next().value as Val | undefined;
    if (!c || self === undefined) throw oops("RuntimeError", "super(): no arguments");
    const mro = self instanceof Cls ? self.mro : typeOf(self).mro;
    const at = mro.findIndex((k) => [...k.d.values()].some((f) => (f instanceof Wrap ? [f.fn, f.set] : [f]).some((g) => g instanceof Func && g.def.info === c!.info)));
    return new Super(self, mro.slice(at + 1));
  }

  // ── Attributes and items ──

  find(c: Cls, id: string, mro = c.mro): Val | undefined {
    for (const k of mro) {
      const v = k.d.get(id);
      if (v !== undefined) return v;
    }
    return undefined;
  }
  /** The method with two lines on both sides, called. Undefined: there is none. */
  private ask(v: Val, id: string, ...args: Val[]): Val | undefined {
    const f = v instanceof Obj ? this.find(v.cls, id) : undefined;
    return f === undefined ? undefined : this.now(this.call(f, [v, ...args]));
  }
  private held(f: Val, self: Val, c: Cls): Val {
    if (f instanceof Func || f instanceof Native) return self === null ? f : new Bound(self, f);
    if (!(f instanceof Wrap)) return f;
    if (f.kind === "property") return self === null ? f : this.now(this.call(f.fn, [self]));
    return f.kind === "classmethod" ? new Bound(c, f.fn) : f.fn;
  }

  attr(v: Val, id: string, or?: Val): Val {
    if (id === "__class__") return typeOf(v);
    if (v instanceof Super) {
      const f = this.find(typeOf(v.self), id, v.rest);
      if (f !== undefined) return this.held(f, v.self, typeOf(v.self));
      const base = METHODS[nameOf(bare(v.self))]?.[id] ?? DUNDER[id];
      if (base) return new Bound(DUNDER[id] ? v.self : bare(v.self), new Native(id, base));
      throw oops("AttributeError", `'super' object has no attribute '${id}'`);
    }
    if (v instanceof Cls) {
      const f = this.find(v, id);
      if (f !== undefined) return this.held(f, null, v);
      if (id === "__name__") return v.name;
      const from = v.mro.map((c) => METHODS[c.name]?.[id]).find(Boolean) ?? DUNDER[id];
      if (from) return new Native(id, from);
      if (or !== undefined) return or;
      throw oops("AttributeError", `type object '${v.name}' has no attribute '${id}'`);
    }
    const f = v instanceof Obj ? this.find(v.cls, id) : undefined;
    if (v instanceof Thing && !(f instanceof Wrap && f.kind === "property")) {
      const own = v.d.get(id);
      if (own !== undefined) return own;
      if (id === "__dict__") return this.dict([...v.d]);
    }
    if (f !== undefined) return this.held(f, v, typeOf(v));
    if (v instanceof File && (id === "name" || id === "mode" || id === "closed")) return v[id];
    if (v instanceof Slice && (id === "start" || id === "stop" || id === "step")) return id === "start" ? v.a : id === "stop" ? v.b : v.c;
    if (v instanceof Wrap && id === "setter") return new Native(id, ([g]) => new Wrap("property", v.fn, g!));
    const under = v instanceof Obj && v.base === undefined ? v : bare(v), native = METHODS[nameOf(under)]?.[id];
    if (native) return new Bound(under, new Native(id, native));
    if (DUNDER[id] && v !== null) return new Bound(v, new Native(id, DUNDER[id]));
    const more = this.ask(v, "__getattr__", id) ?? or;
    if (more !== undefined) return more;
    throw oops("AttributeError", v instanceof Mod ? `module '${v.name}' has no attribute '${id}'` : `'${nameOf(v)}' object has no attribute '${id}'`);
  }
  hang(v: Val, id: string, x: Val): void {
    const f = v instanceof Obj ? this.find(v.cls, id) : undefined;
    if (f instanceof Wrap && f.kind === "property") {
      if (f.set === null) throw oops("AttributeError", `property '${id}' of '${nameOf(v)}' object has no setter`);
      this.now(this.call(f.set, [v, x]));
    } else if (v instanceof Obj || v instanceof Func || v instanceof Mod || (v instanceof Cls && !v.make && !TYPES.has(v.name))) v.d.set(id, x);
    else throw oops(v instanceof Cls ? "TypeError" : "AttributeError", v instanceof Cls ? `cannot set '${id}' attribute of immutable type '${v.name}'` : `'${nameOf(v)}' object has no attribute '${id}'`);
  }

  private index(k: Val, n: number, what: string, why = `${what} index out of range`): number {
    if (typeof plain(k) !== "bigint") throw oops("TypeError", what === "string" ? `string indices must be integers, not '${nameOf(k)}'` : `${what.split(" ")[0]} indices must be integers or slices, not ${nameOf(k)}`);
    const i = whole(k) + (whole(k) < 0 ? n : 0);
    if (i < 0 || i >= n) throw oops("IndexError", why);
    return i;
  }
  item(v: Val, k: Val): Val {
    const own = this.ask(v, "__getitem__", k);
    if (own !== undefined) return own;
    const b = bare(v), all = items(b);
    if (b instanceof Dict) {
      const p = b.m.get(this.hash(k)) ?? null, x = p ? p[1] : this.ask(v, "__missing__", k);
      if (x === undefined) throw oops("KeyError", k);
      return x;
    }
    if (all) {
      if (!(k instanceof Slice)) return all[this.index(k, all.length, nameOf(b))]!;
      const cut = places(k, all.length).map((i) => all[i]!);
      return b instanceof Tuple ? new Tuple(cut) : cut;
    }
    if (typeof b === "string") {
      const l = letters(b);
      return k instanceof Slice ? places(k, l.length).map((i) => l[i]!).join("") : l[this.index(k, l.length, "string")]!;
    }
    if (b instanceof Range) {
      const n = this.len(b), nth = (i: number) => b.a + BigInt(i) * b.c;
      if (!(k instanceof Slice)) return nth(this.index(k, n, "range", "range object index out of range"));
      const p = places(k, n);
      return p.length > 0 ? new Range(nth(p[0]!), nth(Math.min(n, p[p.length - 1]! + (k.c === null ? 1 : whole(k.c)))), b.c * (k.c === null ? 1n : BigInt(whole(k.c)))) : new Range(0n, 0n, 1n);
    }
    if (v instanceof Cls) return v;
    throw oops("TypeError", `'${nameOf(v)}' object is not subscriptable`);
  }
  put(v: Val, k: Val, x: Val): void {
    if (this.ask(v, "__setitem__", k, x) !== undefined) return;
    const b = bare(v);
    if (b instanceof Dict) b.m.set(this.hash(k), [b.m.get(this.hash(k))?.[0] ?? k, x]);
    else if (Array.isArray(b) && k instanceof Slice) {
      const p = places(k, b.length), all = items(x) ?? this.now(this.all(x));
      if (k.c === null || whole(k.c) === 1) b.splice(...([p[0] ?? places(new Slice(k.a, null, null), b.length)[0] ?? b.length, p.length] as [number, number]), ...all);
      else if (p.length !== all.length) throw oops("ValueError", `attempt to assign sequence of size ${all.length} to extended slice of size ${p.length}`);
      else p.forEach((i, j) => (b[i] = all[j]!));
    } else if (Array.isArray(b)) b[this.index(k, b.length, "list", "list assignment index out of range")] = x;
    else throw oops("TypeError", `'${nameOf(v)}' object does not support item assignment`);
  }
  drop(v: Val, k: Val): void {
    if (this.ask(v, "__delitem__", k) !== undefined) return;
    const b = bare(v);
    if (b instanceof Dict) {
      if (!b.m.delete(this.hash(k))) throw oops("KeyError", k);
    } else if (Array.isArray(b) && k instanceof Slice) for (const i of places(k, b.length).sort((x, y) => y - x)) b.splice(i, 1);
    else if (Array.isArray(b)) b.splice(this.index(k, b.length, "list", "list assignment index out of range"), 1);
    else throw oops("TypeError", `'${nameOf(v)}' object doesn't support item deletion`);
  }

  // ── What every value can be asked ──

  truth(v: Val): boolean {
    if (typeof v === "boolean") return v;
    if (v === null || v === 0n || v === 0 || v === "") return false;
    if (typeof v !== "object") return true;
    const own = this.ask(v, "__bool__") ?? this.ask(v, "__len__");
    if (own !== undefined) return this.truth(own);
    const b = bare(v);
    return Array.isArray(b) || b instanceof Tuple || b instanceof Dict || b instanceof Bag || b instanceof Range ? this.len(b) > 0 : typeof b === "object" || this.truth(b);
  }
  len(v: Val): number {
    const own = this.ask(v, "__len__"), b = bare(v);
    if (own !== undefined) return whole(own);
    if (typeof b === "string") return letters(b).length;
    if (b instanceof Dict || b instanceof Bag) return b.m.size;
    if (b instanceof View) return b.of.m.size;
    if (b instanceof Range) return Math.max(0, Number(floorDiv(b.b - b.a + b.c - (b.c > 0n ? 1n : -1n), b.c)));
    const all = items(b);
    if (!all) throw oops("TypeError", `object of type '${nameOf(v)}' has no len()`);
    return all.length;
  }
  /** What stands for it in a Map: equal values, equal keys. */
  hash(v: Val): unknown {
    if (typeof v === "string" || typeof v === "bigint" || v === null) return v;
    if (typeof v === "boolean") return BigInt(v);
    if (typeof v === "number") return Number.isInteger(v) ? BigInt(v) : v;
    if (v instanceof Obj && v.base === undefined) {
      const own = this.ask(v, "__hash__");
      if (own !== undefined) return `\0${v.cls.name}${this.hash(own)}`;
      if (this.find(v.cls, "__eq__") === undefined) return v;
    }
    const b = bare(v);
    const each = (x: Val): string => {
      const h = this.hash(x);
      return typeof h === "object" && h !== null ? `#${this.id(h)}` : `${(typeof h)[0]}${String(h).length}:${String(h)}`;
    };
    if (b instanceof Tuple) return `\0(${b.a.map(each).join()})`;
    if (b instanceof Bag && b.frozen) return `\0{${[...b.m.values()].map(each).sort().join()}}`;
    if (typeof b !== "object") return this.hash(b);
    if (Array.isArray(b) || b instanceof Dict || b instanceof Bag || v instanceof Obj || v instanceof Slice) throw oops("TypeError", `unhashable type: '${nameOf(v)}'`);
    return v;
  }
  private readonly ids = new WeakMap<object, number>();
  id(v: object): number {
    if (!this.ids.has(v)) this.ids.set(v, 0x7f1c0a000000 + Math.floor(Math.random() * 0x400000) * 16);
    return this.ids.get(v)!;
  }
  dict(pairs: Iterable<readonly [Val, Val]>): Dict {
    const d = new Dict();
    for (const [k, v] of pairs) d.m.set(this.hash(k), [k, v]);
    return d;
  }
  bag(all: Iterable<Val>, frozen = false): Bag {
    const b = new Bag(frozen);
    for (const v of all) {
      const k = this.hash(v);
      if (!b.m.has(k)) b.m.set(k, v);
    }
    return b;
  }
  /** Small numbers come out of a set the way CPython's table keeps them, which is nearly in order. */
  members(b: Bag): Val[] {
    const all = [...b.m.values()];
    if (!all.every((v) => typeof v === "bigint" && v >= 0n)) return all;
    let size = 8n;
    while (BigInt(all.length) * 5n >= (size - 1n) * 3n) size *= size === 8n || all.length * 4 > Number(size) ? 4n : 2n;
    return all.sort((x, y) => Number(((x as bigint) % size) - ((y as bigint) % size)));
  }

  same(a: Val, b: Val): boolean {
    if (a === b) return !Number.isNaN(a);
    if (isNum(a) && isNum(b)) return plain(a) == plain(b);
    const own = this.ask(a, "__eq__", b) ?? this.ask(b, "__eq__", a);
    if (own !== undefined && own !== SHRUG) return this.truth(own);
    [a, b] = [bare(a), bare(b)];
    const x = items(a), y = items(b);
    if (x && y) return Array.isArray(a) === Array.isArray(b) && x.length === y.length && x.every((v, i) => v === y[i] || this.same(v, y[i]!));
    if (a instanceof Dict && b instanceof Dict) return a.m.size === b.m.size && [...a.m].every(([k, p]) => (b as Dict).m.has(k) && this.same(p[1], (b as Dict).m.get(k)![1]));
    if (a instanceof Bag && b instanceof Bag) return a.m.size === b.m.size && [...a.m.keys()].every((k) => (b as Bag).m.has(k));
    if (a instanceof Range && b instanceof Range) return this.len(a) === this.len(b) && (this.len(a) === 0 || (a.a === b.a && a.c === b.c));
    return a === b;
  }
  has(v: Val, x: Val): boolean {
    const own = this.ask(v, "__contains__", x), b = bare(v), all = items(b);
    if (own !== undefined) return this.truth(own);
    if (typeof b === "string") {
      if (typeof x !== "string") throw oops("TypeError", `'in <string>' requires string as left operand, not ${nameOf(x)}`);
      return b.includes(x);
    }
    if (b instanceof Dict || b instanceof Bag) return b.m.has(this.hash(x));
    if (b instanceof Range && typeof plain(x) === "bigint") return this.len(b) > 0 && ((plain(x) as bigint) - b.a) % b.c === 0n && (b.c > 0n ? (plain(x) as bigint) >= b.a && (plain(x) as bigint) < b.b : (plain(x) as bigint) <= b.a && (plain(x) as bigint) > b.b);
    if (!all && !(b instanceof Iter) && !(b instanceof View) && !(b instanceof Obj && this.find(b.cls, "__iter__")) && !(b instanceof File)) throw oops("TypeError", `argument of type '${nameOf(v)}' is not iterable`);
    return (all ?? this.now(this.all(b))).some((y) => y === x || this.same(y, x));
  }
  compare(op: string, a: Val, b: Val): Val {
    switch (op) {
      case "==": case "!=": {
        const own = op === "!=" ? this.ask(a, "__ne__", b) : undefined;
        return own ?? this.same(a, b) === (op === "==");
      }
      case "is": case "is not":
        return (a === b) === (op === "is");
      case "in": case "not in":
        return this.has(b, a) === (op === "in");
    }
    const own = this.ask(a, `__${OPS[op]}__`, b) ?? this.ask(b, `__${OPS[TURNED[op]!]}__`, a);
    if (own !== undefined && own !== SHRUG) return own;
    const x = bare(a), y = bare(b), p = items(x), q = items(y);
    const by = (l: string | number | bigint | boolean, r: typeof l): boolean => (op === "<" ? l < r : op === "<=" ? l <= r : op === ">" ? l > r : l >= r);
    if ((isNum(x) && isNum(y)) || (typeof x === "string" && typeof y === "string")) return by(x, y);
    if (p && q && Array.isArray(x) === Array.isArray(y)) {
      const i = p.findIndex((v, n) => n >= q.length || !this.same(v, q[n]!));
      return i < 0 || i >= q.length ? by(p.length, q.length) : this.compare(op, p[i]!, q[i]!);
    }
    if (x instanceof Bag && y instanceof Bag) {
      const [small, big] = op[0] === "<" ? [x, y] : [y, x];
      return [...small.m.keys()].every((k) => big.m.has(k)) && (op.length > 1 || small.m.size < big.m.size);
    }
    throw oops("TypeError", `'${op}' not supported between instances of '${nameOf(a)}' and '${nameOf(b)}'`);
  }
  /** Sorts in place, and what is equal stays as it was. */
  order(l: Array<{ k: Val; v: Val }>, down: boolean): Val[] {
    const less = (a: Val, b: Val): boolean => (typeof a === typeof b && typeof a !== "object" && typeof a !== "boolean" ? a! < b! : this.truth(this.compare("<", a, b)));
    return l.sort((a, b) => (down ? (less(b.k, a.k) ? -1 : less(a.k, b.k) ? 1 : 0) : less(a.k, b.k) ? -1 : less(b.k, a.k) ? 1 : 0)).map((x) => x.v);
  }

  private unary(op: string, v: Val): Val {
    if (op === "not") return !this.truth(v);
    const own = this.ask(v, op === "-" ? "__neg__" : op === "+" ? "__pos__" : "__invert__"), x = bare(v);
    if (own !== undefined) return own;
    if (typeof x === "bigint") return op === "-" ? -x : op === "+" ? x : ~x;
    if (typeof x === "number" && op !== "~") return op === "-" ? -x : x;
    throw oops("TypeError", `bad operand type for unary ${op}: '${nameOf(v)}'`);
  }

  /** `mark`: an equals sign, if there was one, for the complaint. */
  bin(op: string, a: Val, b: Val, mark = ""): Val {
    if (a instanceof Obj || b instanceof Obj) {
      const own = this.ask(a, `__${OPS[op]}__`, b);
      if (own !== undefined && own !== SHRUG) return own;
      const turned = this.ask(b, `__r${OPS[op]}__`, a);
      if (turned !== undefined && turned !== SHRUG) return turned;
    }
    const under = (v: Val): Val => (v instanceof View && v.kind !== "dict_values" ? this.bag(this.now(this.all(v))) : bare(v)), x = under(a), y = under(b);
    if (typeof x === "bigint" && typeof y === "bigint") return this.ints(op, x, y);
    if (isNum(x) && isNum(y)) {
      const p = real(x), q = real(y);
      switch (op) {
        case "+": return p + q;
        case "-": return p - q;
        case "*": return p * q;
        case "/":
          if (q === 0) throw oops("ZeroDivisionError", "float division by zero");
          return p / q;
        case "//":
          if (q === 0) throw oops("ZeroDivisionError", "float floor division by zero");
          return Math.floor((p - (p % q + (p % q !== 0 && p % q < 0 !== q < 0 ? q : 0))) / q + 0.5);
        case "%": {
          if (q === 0) throw oops("ZeroDivisionError", "float modulo");
          const m = p % q;
          return m !== 0 && m < 0 !== q < 0 ? m + q : m === 0 ? (q < 0 ? -0 : 0) : m;
        }
        case "**": {
          if (p === 0 && q < 0) throw oops("ZeroDivisionError", "0.0 cannot be raised to a negative power");
          if (p < 0 && !Number.isInteger(q) && Number.isFinite(q)) throw oops("ValueError", "complex numbers are for the kappa, and not for this Python");
          const r = p === 1 ? 1 : p ** q;
          if (!Number.isFinite(r) && Number.isFinite(p) && Number.isFinite(q)) throw oops("OverflowError", 34n, "Numerical result out of range");
          return r;
        }
      }
    }
    const [n, s] = typeof x === "bigint" ? [x, y] : [y, x], l = items(s);
    if (op === "*" && (typeof s === "string" || l)) {
      if (typeof n !== "bigint") throw oops("TypeError", `can't multiply sequence by non-int of type '${nameOf(typeof x === "string" || items(x) ? b : a)}'`);
      const times = Math.max(0, Number(n));
      if (times * (typeof s === "string" ? s.length : l!.length) > LONG) throw oops("MemoryError");
      if (typeof s === "string") return s.repeat(times);
      const all = Array.from({ length: times }, () => l!).flat();
      return s instanceof Tuple ? new Tuple(all) : all;
    }
    if (op === "+") {
      if (typeof x === "string" && typeof y === "string") return x.length + y.length > LONG ? nope("MemoryError") : x + y;
      if (Array.isArray(x) && Array.isArray(y)) return [...x, ...y];
      if (x instanceof Tuple && y instanceof Tuple) return new Tuple([...x.a, ...y.a]);
      if (typeof x === "string" || items(x)) throw oops("TypeError", `can only concatenate ${nameOf(x)} (not "${nameOf(b)}") to ${nameOf(x)}`);
    }
    if (op === "%" && typeof x === "string") return this.percent(x, b);
    if (x instanceof Bag && y instanceof Bag && "|&-^".includes(op)) {
      const keep = [...x.m].filter(([k]) => op === "|" || y.m.has(k) === (op === "&")), more = op === "|" || op === "^" ? [...y.m].filter(([k]) => !x.m.has(k)) : [];
      const out = new Bag(x.frozen);
      for (const [k, v] of [...keep, ...more]) out.m.set(k, v);
      return out;
    }
    if (op === "|" && x instanceof Dict && y instanceof Dict) return this.dict([...x.m.values(), ...y.m.values()]);
    throw oops("TypeError", `unsupported operand type(s) for ${op}${mark || (op === "**" ? " or pow()" : "")}: '${nameOf(a)}' and '${nameOf(b)}'`);
  }

  private ints(op: string, a: bigint, b: bigint): Val {
    switch (op) {
      case "+": return a + b;
      case "-": return a - b;
      case "*": return a * b;
      case "/": {
        if (b === 0n) throw oops("ZeroDivisionError", "division by zero");
        const p = Number(a), q = Number(b), least = 9007199254740992;
        if (Math.abs(p) <= least && Math.abs(q) <= least) return p / q;
        // Too long for a float, but perhaps what comes out is not
        const size = (n: bigint) => n.toString(2).replace("-", "").length, up = Math.max(0, 66 - size(a) + size(b)), n = a << BigInt(up), r = Number((n / b) | (n % b ? 1n : 0n)) / 2 ** up;
        return Number.isFinite(r) ? r : nope("OverflowError", "integer division result too large for a float");
      }
      case "//": case "%":
        if (b === 0n) throw oops("ZeroDivisionError", op === "%" ? "integer modulo by zero" : "integer division or modulo by zero");
        return op === "//" ? floorDiv(a, b) : a - floorDiv(a, b) * b;
      case "**":
        if (b < 0n) return a === 0n ? this.zero() : Number(a) ** Number(b);
        if (a !== 0n && a !== 1n && a !== -1n && Number(b) * a.toString(2).length > 4e6) throw oops("MemoryError");
        return a === 1n || a === 0n || a === -1n ? (b === 0n ? 1n : a === -1n && b % 2n === 0n ? 1n : a) : a ** b;
      case "&": return a & b;
      case "|": return a | b;
      case "^": return a ^ b;
      case "<<": case ">>":
        if (b < 0n) throw oops("ValueError", "negative shift count");
        if (op === "<<" && b > 4_000_000n) throw oops("MemoryError");
        return op === "<<" ? a << b : a >> b;
    }
    throw oops("TypeError", `unsupported operand type(s) for ${op}: 'int' and 'int'`);
  }
  private zero(): never {
    throw oops("ZeroDivisionError", "0.0 cannot be raised to a negative power");
  }

  // ── Going through things ──

  iter(v: Val): Iter {
    if (v instanceof Iter) return v;
    const own = this.ask(v, "__iter__");
    if (own !== undefined) {
      if (own instanceof Iter) return own;
      const next = own instanceof Obj ? this.find(own.cls, "__next__") : undefined;
      if (next === undefined) throw oops("TypeError", `iter() returned non-iterator of type '${nameOf(own)}'`);
      return new Iter("iterator", function* (this: Snake): Go<Step> {
        try {
          return yield* this.call(next, [own]);
        } catch (e) {
          if (e instanceof Raise && e.v.cls.name === "StopIteration") return END;
          throw e;
        }
      }.bind(this));
    }
    const b = bare(v), l = items(b);
    let i = 0;
    if (l) return new Iter("iterator", () => (i < l.length ? l[i++]! : END));
    if (b instanceof Range) {
      const n = this.len(b);
      let x = b.a - b.c;
      return new Iter("iterator", () => (i++ < n ? (x += b.c) : END));
    }
    if (typeof b === "string") {
      const s = letters(b);
      return new Iter("iterator", () => (i < s.length ? s[i++]! : END));
    }
    if (b instanceof Bag) return this.iter(this.members(b));
    if (b instanceof Dict || b instanceof View) {
      const { m } = b instanceof View ? b.of : b, keys = m.values(), { size } = m;
      return new Iter("iterator", () => {
        if (m.size !== size) throw oops("RuntimeError", "dictionary changed size during iteration");
        const n = keys.next();
        return n.done ? END : b instanceof View ? b.pick(n.value) : n.value[0];
      });
    }
    if (b instanceof File) return new Iter("iterator", () => this.now(METHODS.TextIOWrapper!.readline!([b], NOKW, this)) || END);
    throw oops("TypeError", `'${nameOf(v)}' object is not iterable`);
  }
  /** All of it, in a list of its own. */
  *all(v: Val): Go<Val[]> {
    const b = v instanceof Obj && this.find(v.cls, "__iter__") ? v : bare(v), l = items(b);
    if (l) return [...l];
    if (b instanceof Bag) return this.members(b);
    const it = this.iter(b), out: Val[] = [];
    for (;;) {
      const r = it.pull(null), x = isGo(r) ? yield* r as Go<Step> : r;
      if (x === END) return out;
      if (out.push(x) > MOST) throw oops("MemoryError");
      if (this.tired()) yield this.host.rest();
    }
  }

  // ── Letters ──

  str(v: Val, plainly = false): string {
    if (typeof v === "string") return v;
    if (v instanceof Obj) {
      const own = plainly ? undefined : (this.ask(v, "__str__") ?? this.ask(v, "__repr__"));
      if (own !== undefined) return chars(own, "__str__ returned non-string:");
      const args = v.d.get("args");
      if (args instanceof Tuple && v.cls.mro.includes(cls("BaseException"))) {
        const [a, b] = args.a;
        if (v.cls.mro.includes(cls("OSError")) && args.a.length > 1) return `[Errno ${this.str(a!)}] ${this.str(b!)}${args.a.length > 2 ? `: ${this.repr(args.a[2]!)}` : ""}`;
        return args.a.length === 0 ? "" : args.a.length > 1 ? this.repr(args) : v.cls.mro.includes(cls("KeyError")) ? this.repr(a!) : this.str(a!);
      }
      if (typeof v.base === "string") return v.base;
    }
    return this.repr(v, plainly);
  }
  private readonly inside: Val[] = [];
  repr(v: Val, plainly = false): string {
    if (v === null) return "None";
    if (typeof v === "boolean") return v ? "True" : "False";
    if (typeof v === "string") return quote(v);
    if (typeof v === "number") return float(v);
    if (typeof v === "bigint") {
      const s = v.toString();
      if (s.length > 4300 + Number(v < 0n)) throw oops("ValueError", "Exceeds the limit (4300 digits) for integer string conversion; use sys.set_int_max_str_digits() to increase the limit");
      return s;
    }
    const own = plainly ? undefined : this.ask(v, "__repr__"), b = bare(v), at = `at 0x${this.id(v).toString(16)}>`;
    if (own !== undefined) return chars(own, "__repr__ returned non-string:");
    if (this.inside.includes(v)) return Array.isArray(b) ? "[...]" : "{...}";
    this.inside.push(v);
    try {
      const each = (l: Val[]) => l.map((x) => this.repr(x)).join(", ");
      if (Array.isArray(b)) return `[${each(b)}]`;
      if (b instanceof Tuple) return b.a.length === 1 ? `(${this.repr(b.a[0]!)},)` : `(${each(b.a)})`;
      if (b instanceof Dict) return `{${[...b.m.values()].map(([k, x]) => `${this.repr(k)}: ${this.repr(x)}`).join(", ")}}`;
      if (b instanceof Bag) return b.m.size === 0 ? `${nameOf(b)}()` : b.frozen ? `frozenset({${each(this.members(b))}})` : `{${each(this.members(b))}}`;
      if (b instanceof Range) return `range(${b.a}, ${b.b}${b.c === 1n ? "" : `, ${b.c}`})`;
      if (b instanceof Slice) return `slice(${each([b.a, b.b, b.c])})`;
      if (b instanceof Cls) return `<class '${TYPES.get(b.name) === b ? "" : "__main__."}${b.name}'>`;
      if (b instanceof Func) return `<function ${this.called(b)} ${at}`;
      if (b instanceof Bound) return b.fn instanceof Native ? `<built-in method ${b.fn.name} of ${nameOf(b.self)} object ${at}` : `<bound method ${this.called(b.fn)} of ${this.repr(b.self)}>`;
      if (b instanceof Native) return `<built-in function ${b.name}>`;
      if (b instanceof Mod) return `<module '${b.name}' (built-in)>`;
      if (b instanceof File) return `<_io.TextIOWrapper name='${b.name}' mode='${b.mode}' encoding='UTF-8'>`;
      if (b instanceof View) return `${b.kind}([${each(this.now(this.all(b)))}])`;
      const args = b instanceof Obj ? b.d.get("args") : undefined;
      if (b instanceof Obj && b.cls.mro.includes(cls("BaseException")) && args instanceof Tuple) return `${b.cls.name}(${each(args.a)})`;
      if (typeof b !== "object") return this.repr(b);
      return `<${v instanceof Obj && TYPES.get(v.cls.name) !== v.cls ? "__main__." : ""}${b instanceof Iter && b.kind === "generator" ? "generator object <genexpr>" : `${nameOf(v)} object`} ${at}`;
    } finally {
      this.inside.pop();
    }
  }

  /** The part after the colon: `>8,.2f`. */
  format(v: Val, spec: string): string {
    const own = this.ask(v, "__format__", spec);
    if (own !== undefined) return chars(own, "__format__");
    if (spec === "") return this.str(v);
    const m = /^(?:([^])?([<>=^]))?([-+ ])?(#)?(0)?(\d+)?([,_])?(?:\.(\d+))?([bcdeEfFgGnosxX%])?$/u.exec(spec);
    if (!m) throw oops("ValueError", "Invalid format specifier");
    const [, fill, align, sign = "", alt, zero, width = "0", sep, prec, how] = m, x = bare(v);
    const wrong = (): never => {
      throw oops("ValueError", `Unknown format code '${how}' for object of type '${nameOf(v)}'`);
    };
    let head = "", body = "", side = ">";
    if (typeof x === "bigint" && (!how || "bcdnoxX".includes(how))) {
      const n = x < 0n ? -x : x, base = how === "b" ? 2 : how === "o" ? 8 : how === "x" || how === "X" ? 16 : 10;
      if (prec !== undefined) throw oops("ValueError", "Precision not allowed in integer format specifier");
      body = how === "c" ? String.fromCodePoint(Number(n)) : n.toString(base);
      head = (x < 0n ? "-" : sign.replace("-", "")) + (alt && base !== 10 ? `0${how}` : "");
      if (sep) body = body.replace(base === 10 ? /\B(?=(\d{3})+$)/g : /\B(?=([\da-f]{4})+$)/g, sep);
      if (how === "X") body = body.toUpperCase();
    } else if (isNum(x) && how !== "s") {
      if (how && "bcdnoxX".includes(how) && how !== "n") wrong();
      const f = real(x), n = Math.abs(f), p = Number(prec ?? 6), k = how?.toLowerCase();
      head = f < 0 || Object.is(f, -0) ? "-" : sign.replace("-", "");
      if (!Number.isFinite(n)) body = Number.isNaN(n) ? "nan" : "inf";
      else body = k === "f" ? fixed(n, p) : k === "%" ? `${fixed(n * 100, p)}%` : k === "e" ? power(n.toExponential(p)) : k ? general(n, p, Boolean(alt)) : prec === undefined ? float(n) : general(n, p, false).replace(/^\d+$/, "$&.0");
      if (sep) body = body.replace(/^\d+/, (d) => d.replace(/\B(?=(\d{3})+$)/g, sep));
      if (how === "E" || how === "G" || how === "F") body = body.toUpperCase();
    } else {
      if (typeof x !== "string") throw oops("TypeError", `unsupported format string passed to ${nameOf(v)}.__format__`);
      if (how && how !== "s") wrong();
      body = prec === undefined ? x : [...x].slice(0, Number(prec)).join("");
      side = "<";
    }
    const where = align ?? (zero && side === ">" ? "=" : side), pad = (fill ?? (zero ? "0" : " ")).repeat(Math.max(0, Number(width) - letters(head + body).length)), half = pad.length >> 1;
    return where === "<" ? head + body + pad : where === ">" ? pad + head + body : where === "=" ? head + pad + body : pad.slice(0, half) + head + body + pad.slice(half);
  }

  /** `"%s" % x`, as it was done in the old days. */
  private percent(s: string, v: Val): string {
    const all = v instanceof Tuple ? v.a : [v];
    let i = 0;
    const next = (): Val => {
      if (i >= all.length) throw oops("TypeError", "not enough arguments for format string");
      return all[i++]!;
    };
    const out = s.replace(/%(?:\((\w+)\))?([-+ 0#]*)(\*|\d+)?(?:\.(\*|\d+))?([a-zA-Z%])/g, (_, key: string | undefined, flags: string, width: string | undefined, prec: string | undefined, how: string) => {
      if (how === "%") return "%";
      const w = width === "*" ? String(whole(next())) : (width ?? ""), p = prec === "*" ? String(whole(next())) : prec, x = key !== undefined ? this.item(v, key) : next();
      const text = "sra".includes(how), left = flags.includes("-");
      if (!text && !"diuoxXeEfFgGc".includes(how)) throw oops("ValueError", `unsupported format character '${how}'`);
      if (!text && how !== "c" && !isNum(x)) throw oops("TypeError", `%${how} format: a ${"oxX".includes(how) ? "integer" : "real number"} is required, not ${nameOf(x)}`);
      const given: Val = text ? (how === "s" ? this.str(x) : this.repr(x)) : "diu".includes(how) ? BigInt(Math.trunc(Number(x))) : how === "c" && typeof x === "bigint" ? String.fromCodePoint(Number(x)) : x;
      return this.format(typeof x === "bigint" && "diu".includes(how) ? x : given, `${left ? "<" : text || how === "c" ? ">" : ""}${text ? "" : (/[+ ]/.exec(flags)?.[0] ?? "")}${flags.includes("#") ? "#" : ""}${flags.includes("0") && !left && !text ? "0" : ""}${w}${p !== undefined && !"diu".includes(how) ? `.${p}` : ""}${text || how === "c" ? "s" : "iu".includes(how) ? "d" : how}`);
    });
    if (i < all.length && !(bare(v) instanceof Dict)) throw oops("TypeError", "not all arguments converted during string formatting");
    return out;
  }
}

// ── What comes with it ──

const SHRUG = new Native("NotImplemented", () => null);
const same = (x: Step | Go<Step>): x is Val => !isGo(x) && x !== END;
/** Goes through something, and gives what `f` makes of it. `END` leaves one out. */
const through = (kind: string, py: Snake, v: Val, f: (x: Val, n: number) => Step | Go<Step>): Iter => {
  const it = py.iter(v);
  let n = 0;
  return new Iter(kind, function* (): Go<Step> {
    for (;;) {
      const x = yield* py.go<Step>(it.pull(null));
      if (x === END) return END;
      const y = yield* py.go<Step>(f(x, n++));
      if (y !== END) return y;
      if (py.tired()) yield py.host.rest();
    }
  });
};
const best = (sign: string, name: string): Nat => function* (a, kw, py) {
  const all = a.length === 1 ? yield* py.all(a[0]!) : a, by = kw.get("key") ?? null;
  if (all.length === 0) {
    if (kw.has("default")) return kw.get("default")!;
    throw oops("ValueError", `${name}() arg is an empty sequence`);
  }
  let top: Val = all[0]!, k = by === null ? top : yield* py.call(by, [top]);
  for (const x of all.slice(1)) {
    const l = by === null ? x : yield* py.call(by, [x]);
    if (py.truth(py.compare(sign, l, k))) [top, k] = [x, l];
  }
  return top;
};
function* sorted(l: Val[], kw: Kw, py: Snake): Go<Val[]> {
  const by = kw.get("key") ?? null, all: Array<{ k: Val; v: Val }> = [];
  for (const v of l) all.push({ k: by === null ? v : yield* py.call(by, [v]), v });
  return py.order(all, py.truth(kw.get("reverse") ?? false));
}
const isA = (v: Val, c: Val): boolean => (c instanceof Tuple ? c.a.some((x) => isA(v, x)) : c instanceof Cls ? typeOf(v).mro.includes(c) : c instanceof Native ? false : nope("TypeError", "isinstance() arg 2 must be a type, a tuple of types, or a union"));
function int([v = 0n, base]: Val[], py: Snake): Val {
  const x = bare(v);
  if (typeof x === "bigint") return x;
  if (typeof x === "number") {
    if (!Number.isFinite(x)) throw Number.isNaN(x) ? oops("ValueError", "cannot convert float NaN to integer") : oops("OverflowError", "cannot convert float infinity to integer");
    return BigInt(Math.trunc(x));
  }
  if (typeof x !== "string") throw oops("TypeError", `int() argument must be a string, a bytes-like object or a real number, not '${nameOf(v)}'`);
  let b = base === undefined ? 10 : whole(base);
  const m = /^([+-]?)(0[xX]|0[bB]|0[oO])?([\da-zA-Z]+(?:_[\da-zA-Z]+)*)$/.exec(x.trim()), lead = { x: 16, b: 2, o: 8 }[m?.[2]?.[1]?.toLowerCase() ?? ""];
  if (b === 0) b = lead ?? 10;
  const digits = m ? (lead && lead !== b ? m[2]! : "") + m[3]!.replace(/_/g, "") : "", ok = digits !== "" && [...digits].every((c) => parseInt(c, 36) < b);
  if (!ok) throw oops("ValueError", `invalid literal for int() with base ${base === undefined ? 10 : whole(base)}: ${py.repr(x)}`);
  if (digits.length > 4300 && b === 10) throw oops("ValueError", `Exceeds the limit (4300 digits) for integer string conversion: value has ${digits.length} digits; use sys.set_int_max_str_digits() to increase the limit`);
  const n = b === 10 ? BigInt(digits) : [...digits].reduce((s, c) => s * BigInt(b) + BigInt(parseInt(c, 36)), 0n);
  return m![1] === "-" ? -n : n;
}
function toFloat([v = 0]: Val[], py: Snake): Val {
  const x = bare(v);
  if (typeof x !== "string") {
    if (!isNum(x)) throw oops("TypeError", `float() argument must be a string or a real number, not '${nameOf(v)}'`);
    return real(x);
  }
  const s = x.trim().replace(/(\d)_(?=\d)/g, "$1"), m = /^([+-]?)(?:(inf|infinity)|(nan))$/i.exec(s);
  if (m) return m[3] ? NaN : m[1] === "-" ? -Infinity : Infinity;
  if (!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s)) throw oops("ValueError", `could not convert string to float: ${py.repr(x)}`);
  return Number(s);
}
function round([v, n = null]: Val[]): Val {
  const x = bare(v!);
  if (typeof x === "number") {
    if (n === null && !Number.isFinite(x)) throw Number.isNaN(x) ? oops("ValueError", "cannot convert float NaN to integer") : oops("OverflowError", "cannot convert float infinity to integer");
    const p = n === null ? 0 : whole(n), t = 10 ** -p;
    return n === null ? BigInt(fixed(x, 0)) : !Number.isFinite(x) ? x : p >= 0 ? Number(fixed(x, Math.min(p, 75))) : Number(fixed(x / t, 0)) * t;
  }
  if (typeof x !== "bigint") throw oops("TypeError", `type ${nameOf(v!)} doesn't define __round__ method`);
  if (n === null || whole(n) >= 0) return x;
  const t = 10n ** BigInt(-whole(n)), q = floorDiv(x, t), r = (x - q * t) * 2n;
  return (r > t || (r === t && q % 2n !== 0n) ? q + 1n : q) * t;
}
/** `int("7")` and its family. */
type("int", "object", (a, _, py) => int(a, py));
type("bool", "int", ([v = false], _, py) => py.truth(v));
type("float", "object", (a, _, py) => toFloat(a, py));
type("str", "object", ([v = ""], _, py) => py.str(v));
type("list", "object", function* ([v], _, py) { return v === undefined ? [] : yield* py.all(v); });
type("tuple", "object", function* ([v], _, py) { return v instanceof Tuple ? v : new Tuple(v === undefined ? [] : yield* py.all(v)); });
type("set", "object", function* ([v], _, py) { return py.bag(v === undefined ? [] : yield* py.all(v)); });
type("frozenset", "object", function* ([v], _, py) { return py.bag(v === undefined ? [] : yield* py.all(v), true); });
type("dict", "object", function* (a, kw, py) {
  const d = new Dict();
  yield* py.go(METHODS.dict!.update!([d, ...a], kw, py));
  return d;
});
type("range", "object", (a) => {
  const [x, y, z = 1n] = a.map((v) => (typeof plain(v) === "bigint" ? (plain(v) as bigint) : BigInt(whole(v))));
  if (x === undefined) throw oops("TypeError", "range expected at least 1 argument, got 0");
  if (z === 0n) throw oops("ValueError", "range() arg 3 must not be zero");
  return y === undefined ? new Range(0n, x, 1n) : new Range(x, y, z);
});
type("type", "object", ([v]) => typeOf(v!));
type("enumerate", "object", ([v, from], kw, py) => {
  const n = whole(from ?? kw.get("start") ?? 0n);
  return through("enumerate", py, v!, (x, i) => new Tuple([BigInt(i + n), x]));
});
type("zip", "object", (a, kw, py) => {
  const its = a.map((v) => py.iter(v));
  return new Iter("zip", function* (): Go<Step> {
    const row: Val[] = [];
    for (const [i, it] of its.entries()) {
      const x = yield* py.go<Step>(it.pull(null));
      if (x !== END) row.push(x);
      else if (i > 0 && py.truth(kw.get("strict") ?? false)) throw oops("ValueError", `zip() argument ${i + 1} is shorter than argument${i > 1 ? `s 1-${i}` : " 1"}`);
      else return END;
    }
    return its.length > 0 ? new Tuple(row) : END;
  });
});
type("map", "object", ([f, ...a], _, py) => (a.length === 1 ? through("map", py, a[0]!, (x) => py.call(f!, [x])) : through("map", py, cls("zip").make!(a, NOKW, py) as Val, (x) => py.call(f!, (x as Tuple).a))));
type("filter", "object", ([f, v], _, py) => through("filter", py, v!, function* (x): Go<Step> { return py.truth(f === null ? x : yield* py.call(f!, [x])) ? x : END; }));
type("reversed", "object", ([v], _, py) => {
  if (isNum(v!) || bare(v!) instanceof Bag || v instanceof Iter) throw oops("TypeError", `'${nameOf(v!)}' object is not reversible`);
  let n = v instanceof Dict || v instanceof View ? 0 : py.len(v!);
  if (n === 0) return new Iter("reversed", py.iter(py.now(py.all(v!)).reverse()).pull);
  return new Iter("reversed", () => (n > 0 ? py.item(v!, BigInt(--n)) : END));
});
type("property", "object", ([f]) => new Wrap("property", f!));
type("staticmethod", "object", ([f]) => new Wrap("staticmethod", f!));
type("classmethod", "object", ([f]) => new Wrap("classmethod", f!));
type("slice", "object", ([a = null, b, c = null]) => (b === undefined ? new Slice(null, a, c) : new Slice(a, b, c)));

const based = (n: number, mark: string): Nat => ([v]) => {
  const x = plain(v!);
  if (typeof x !== "bigint") throw oops("TypeError", `'${nameOf(v!)}' object cannot be interpreted as an integer`);
  return `${x < 0n ? "-" : ""}0${mark}${(x < 0n ? -x : x).toString(n)}`;
};
const leave: Nat = ([v]) => {
  throw oops("SystemExit", ...(v === undefined ? [] : [v]));
};
/** Exactly one, and `self` does not count. */
const wants = (name: string, f: Nat, self = 0): Nat => (a, kw, py) => (a.length === 1 + self ? f(a, kw, py) : nope("TypeError", `${name}() takes exactly one argument (${a.length - self} given)`));
const BUILTINS = new Map<string, Val>(Object.entries<Nat>({
  print: (a, kw, py) => {
    const text = (k: string, or: string) => (kw.get(k) ?? null) === null ? or : chars(kw.get(k)!, k);
    py.host.out(a.map((v) => py.str(v)).join(text("sep", " ")) + text("end", "\n"));
    return null;
  },
  *input([prompt = ""], _, py) {
    const line = (yield py.host.ask(py.str(prompt))) as Val;
    if (line === null) throw oops("EOFError", "EOF when reading a line");
    return line;
  },
  len: wants("len", ([v], _, py) => BigInt(py.len(v!))),
  *sum([v, from], kw, py) {
    let s: Val = from ?? kw.get("start") ?? 0n;
    // One at a time: a range may be longer than any list
    yield* py.go<Step>(through("", py, v!, (x) => ((s = py.bin("+", s, x)), END)).pull(null));
    return s;
  },
  min: best("<", "min"), max: best(">", "max"),
  *sorted([v], kw, py) { return yield* sorted(yield* py.all(v!), kw, py); },
  abs: wants("abs", ([v], _, py) => {
    const x = bare(v!);
    if (!isNum(x)) return v instanceof Obj && py.find(v.cls, "__abs__") ? py.call(py.attr(v, "__abs__"), []) : nope("TypeError", `bad operand type for abs(): '${nameOf(v!)}'`);
    return typeof x === "number" ? Math.abs(x) : (x as bigint) < 0n ? -(x as bigint) : x;
  }),
  round: (a, kw) => round(kw.has("ndigits") ? [a[0]!, kw.get("ndigits")!] : a),
  *any([v], _, py) { return same(yield* py.go<Step>(through("", py, v!, (x) => (py.truth(x) ? x : END)).pull(null))); },
  *all([v], _, py) { return !same(yield* py.go<Step>(through("", py, v!, (x) => (py.truth(x) ? END : x)).pull(null))); },
  isinstance: ([v, c]) => isA(v!, c!), issubclass: ([a, b]) => (items(b!) ?? [b!]).some((c) => (a as Cls).mro.includes(c as Cls)),
  chr: ([v]) => {
    const n = whole(v!);
    if (n < 0 || n > 0x10ffff) throw oops("ValueError", "chr() arg not in range(0x110000)");
    return String.fromCodePoint(n);
  },
  ord: ([v]) => {
    const l = typeof v === "string" ? letters(v) : null;
    if (l?.length !== 1) throw oops("TypeError", l ? `ord() expected a character, but string of length ${l.length} found` : `ord() expected string of length 1, but ${nameOf(v!)} found`);
    return BigInt(l[0]!.codePointAt(0)!);
  },
  hex: based(16, "x"), oct: based(8, "o"), bin: based(2, "b"),
  divmod: ([a, b], _, py) => new Tuple([py.bin("//", a!, b!), py.bin("%", a!, b!)]),
  pow: ([a, b, m], _, py) => {
    if (m === undefined) return py.bin("**", a!, b!);
    let r = 1n, x = plain(a!) as bigint, n = plain(b!) as bigint;
    const mod = plain(m) as bigint;
    if (mod === 0n) throw oops("ValueError", "pow() 3rd argument cannot be 0");
    if (n < 0n) throw oops("ValueError", "base is not invertible for the given modulus");
    for (x %= mod; n > 0n; n >>= 1n, x = (x * x) % mod) if (n & 1n) r = (r * x) % mod;
    return py.bin("%", r, mod);
  },
  repr: ([v], _, py) => py.repr(v!), id: ([v], _, py) => BigInt(typeof v === "object" && v !== null ? py.id(v) : 0x7f0000000000), callable: ([v], _, py) => v instanceof Func || v instanceof Native || v instanceof Bound || v instanceof Cls || (v instanceof Obj && py.find(v.cls, "__call__") !== undefined),
  hash: ([v], _, py) => {
    const h = py.hash(v!);
    return typeof h === "bigint" ? h : BigInt([...String(typeof h === "object" ? py.id(h ?? py) : h)].reduce((n, c) => (Math.imul(n, 31) + c.charCodeAt(0)) | 0, 7));
  },
  iter: ([v], _, py) => py.iter(v!),
  *next([v, or], _, py) {
    if (!(v instanceof Iter)) return v instanceof Obj && py.find(v.cls, "__next__") ? yield* py.call(py.attr(v, "__next__"), []) : nope("TypeError", `'${nameOf(v!)}' object is not an iterator`);
    const x = yield* py.go<Step>(v.pull(null));
    if (x === END && or === undefined) throw oops("StopIteration");
    return x === END ? or! : x;
  },
  getattr: ([v, id, or], _, py) => {
    try {
      return py.attr(v!, chars(id!), or);
    } catch (e) {
      if (or !== undefined && e instanceof Raise && e.v.cls.name === "AttributeError") return or;
      throw e;
    }
  },
  hasattr: ([v, id], _, py) => py.attr(v!, chars(id!), SHRUG) !== SHRUG, setattr: ([v, id, x], _, py) => (py.hang(v!, chars(id!), x!), null),
  vars: ([v], _, py) => py.attr(v!, "__dict__"), dir: ([v], _, py) => [...new Set(v === undefined ? py.top.vars.keys() : [...(v instanceof Thing ? v.d.keys() : []), ...(v instanceof Cls ? v : typeOf(v)).mro.flatMap((c) => [...c.d.keys(), ...Object.keys(METHODS[c.name] ?? {})])])].sort(),
  exit: leave, quit: leave, format: ([v, spec = ""], _, py) => py.format(v!, chars(spec)),
  open: ([name, how = "r"], kw, py) => {
    const file = chars(name!), mode = chars(kw.get("mode") ?? how), why = (e: string): Raise => {
      const [kind, n] = /directory$/i.test(e) && !/^No/.test(e) ? ["IsADirectoryError", 21n] as const : /^No such/.test(e) ? ["FileNotFoundError", 2n] as const : /denied|permitted/.test(e) ? ["PermissionError", 13n] as const : ["OSError", 5n] as const;
      return oops(kind, n, e, file);
    };
    if (!/^[rwax]t?\+?$/.test(mode)) throw oops("ValueError", `invalid mode: '${mode}'`);
    const text = mode[0] === "r" || mode[0] === "x" ? py.host.read(file) : "";
    if (mode[0] === "x" && typeof text === "string") throw oops("FileExistsError", 17n, "File exists", file);
    if (mode[0] === "r" && text instanceof Error) throw why(text.message);
    const bad = mode[0] === "r" ? null : py.host.write(file, "", mode[0] === "a");
    if (bad) throw why(bad);
    return new File(file, mode, typeof text === "string" ? text : "");
  },
}).map(([k, f]) => [k, new Native(k, f)]));
BUILTINS.set("NotImplemented", SHRUG);

/** Cuts at spaces, or at something. `n` cuts at most, from the end if `back`. */
function split(s: string, sep: Val, n: number, back: boolean): string[] {
  if (sep === "") throw oops("ValueError", "empty separator");
  const out = sep === null ? s.split(/\s+/).filter(Boolean) : s.split(chars(sep));
  if (n < 0 || out.length <= n + 1) return out;
  if (sep !== null) return back ? [out.slice(0, out.length - n).join(sep as string), ...out.slice(out.length - n)] : [...out.slice(0, n), out.slice(n).join(sep as string)];
  // Whatever is not cut keeps its spaces
  let left = back ? s.trimEnd() : s.trimStart();
  const cut: string[] = [];
  for (let i = 0; i < n; i++) {
    const m = (back ? /^([^]*\S|)\s+(\S+)$/ : /^(\S+)\s+([^]*)$/).exec(left)!;
    cut.push(m[back ? 2 : 1]!);
    left = m[back ? 1 : 2]!;
  }
  return back ? [left, ...cut.reverse()] : [...cut, left];
}
const strip = (front: boolean, back: boolean): Nat => ([v, set = null]) => {
  const l = [...(v as string)], out = (c: string) => (set === null ? /\s/.test(c) : chars(set).includes(c));
  let a = 0, b = l.length;
  while (front && a < b && out(l[a]!)) a++;
  while (back && b > a && out(l[b - 1]!)) b--;
  return l.slice(a, b).join("");
};
const pad = (how: (n: number, w: number) => number): Nat => ([v, w, fill = " "]) => {
  const n = letters(v as string).length, more = Math.max(0, whole(w!) - n), front = how(more, whole(w!));
  return chars(fill).repeat(front) + (v as string) + chars(fill).repeat(more - front);
};
/** Where `x` is in a string, between two places. */
const seek = (back: boolean, name: string): Nat => ([v, x, a = null, b = null]) => {
  const s = v as string, n = s.length, p = places(new Slice(a, b, null), n), from = p[0] ?? n, part = s.slice(from, from + p.length), i = back ? part.lastIndexOf(chars(x!)) : part.indexOf(chars(x!));
  if (i < 0 && name) throw oops("ValueError", "substring not found");
  return BigInt(i < 0 ? -1 : letters(s.slice(0, i + from)).length);
};
const edge = (front: boolean): Nat => ([v, x, a = null]) => (items(x!) ?? [x!]).some((y) => (front ? (v as string).slice(a === null ? 0 : whole(a)).startsWith(chars(y)) : (v as string).endsWith(chars(y))));
const every = (re: RegExp): Nat => ([v]) => re.test(v as string);
const title = (s: string): string => s.toLowerCase().replace(/\p{L}+/gu, (w) => w[0]!.toUpperCase() + w.slice(1));
const other = function* (b: Val[], py: Snake): Go<Bag[]> {
  const out: Bag[] = [];
  for (const v of b) out.push(v instanceof Bag ? v : py.bag(yield* py.all(v)));
  return out;
};
const joined = (op: string, into: boolean): Nat => function* ([v, ...a], _, py) {
  let s = v as Bag;
  for (const b of yield* other(a, py)) s = py.bin(op, s, b) as Bag;
  if (!into) return a.length > 0 ? s : py.bag(s.m.values());
  (v as Bag).m.clear();
  for (const [k, x] of s.m) (v as Bag).m.set(k, x);
  return null;
};
const compared = (op: string): Nat => function* ([v, x], _, py) { return py.compare(op, v!, (yield* other([x!], py))[0]!); };
const file = (v: Val): File => (v instanceof File && !v.closed ? v : nope("ValueError", "I/O operation on closed file."));

/** The first argument is whose method it is. */
const METHODS: Record<string, Record<string, Nat>> = {
  str: {
    upper: ([v]) => (v as string).toUpperCase(), lower: ([v]) => (v as string).toLowerCase(), casefold: ([v]) => (v as string).toLowerCase(), title: ([v]) => title(v as string),
    capitalize: ([v]) => (v as string).slice(0, 1).toUpperCase() + (v as string).slice(1).toLowerCase(), swapcase: ([v]) => [...(v as string)].map((c) => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase())).join(""),
    strip: strip(true, true), lstrip: strip(true, false), rstrip: strip(false, true),
    split: ([v, sep, n], kw) => split(v as string, sep ?? kw.get("sep") ?? null, whole(n ?? kw.get("maxsplit") ?? -1n), false), rsplit: ([v, sep, n], kw) => split(v as string, sep ?? kw.get("sep") ?? null, whole(n ?? kw.get("maxsplit") ?? -1n), true),
    splitlines: ([v]) => (v as string).replace(/\r?\n$/, "").split(/\r?\n/).filter((_, i, l) => l.length > 1 || v !== "" || i > 0),
    *join([v, l], _, py) { return (yield* py.all(l!)).map((x, i) => (typeof bare(x) === "string" ? (bare(x) as string) : nope("TypeError", `sequence item ${i}: expected str instance, ${nameOf(x)} found`))).join(v as string); },
    replace: ([v, a, b, n]) => {
      const l = (v as string).split(chars(a!, "replace() argument 1")), k = n === undefined || whole(n) < 0 ? l.length : whole(n);
      if (a === "" && n === undefined) return (b as string) + l.map((c) => c + (b as string)).join("");
      return l.slice(0, k + 1).join(chars(b!, "replace() argument 2")) + l.slice(k + 1).map((x) => (a as string) + x).join("");
    },
    find: seek(false, ""), rfind: seek(true, ""), index: seek(false, "index"), rindex: seek(true, "rindex"),
    count: ([v, x]) => BigInt(x === "" ? letters(v as string).length + 1 : (v as string).split(chars(x!)).length - 1),
    startswith: edge(true), endswith: edge(false), removeprefix: ([v, x]) => ((v as string).startsWith(chars(x!)) ? (v as string).slice((x as string).length) : v!), removesuffix: ([v, x]) => (x !== "" && (v as string).endsWith(chars(x!)) ? (v as string).slice(0, -(x as string).length) : v!),
    isdigit: every(/^[\p{Nd}²³¹⁰-⁹]+$/u), isdecimal: every(/^\p{Nd}+$/u), isnumeric: every(/^\p{N}+$/u), isalpha: every(/^\p{L}+$/u), isalnum: every(/^[\p{L}\p{N}]+$/u), isspace: every(/^\s+$/), isidentifier: every(/^[\p{L}_][\p{L}\p{N}_]*$/u),
    isupper: every(/^(?=.*\p{Lu})[^\p{Ll}]+$/su), islower: every(/^(?=.*\p{Ll})[^\p{Lu}]+$/su), istitle: ([v]) => /\p{L}/u.test(v as string) && title(v as string) === v,
    ljust: pad(() => 0), rjust: pad((n) => n), center: pad((n, w) => (n >> 1) + (n & w & 1)),
    zfill: ([v, w]) => (v as string).replace(/^([+-]?)([^]*)$/, (_, a: string, b: string) => a + b.padStart(whole(w!) - a.length, "0")),
    partition: ([v, x]) => {
      const i = (v as string).indexOf(chars(x!));
      return new Tuple(i < 0 ? [v!, "", ""] : [(v as string).slice(0, i), x!, (v as string).slice(i + (x as string).length)]);
    },
    rpartition: ([v, x]) => {
      const i = (v as string).lastIndexOf(chars(x!));
      return new Tuple(i < 0 ? ["", "", v!] : [(v as string).slice(0, i), x!, (v as string).slice(i + (x as string).length)]);
    },
    expandtabs: ([v, n = 8n]) => (v as string).split("\n").map((l) => l.split("\t").reduce((a, b) => a + " ".repeat(whole(n) - (a.length % whole(n))) + b)).join("\n"),
    maketrans: ([a, b], _, py) => (b === undefined ? py.dict([...(a as Dict).m.values()].map(([k, v]) => [typeof k === "string" ? BigInt(k.codePointAt(0)!) : k, v])) : py.dict([...chars(a!)].map((c, i) => [BigInt(c.codePointAt(0)!), [...chars(b)][i]!]))),
    translate: ([v, t]) => [...(v as string)].map((c) => {
      const to = (bare(t!) as Dict).m.get(BigInt(c.codePointAt(0)!));
      return to ? (to[1] === null ? "" : typeof to[1] === "bigint" ? String.fromCodePoint(Number(to[1])) : chars(to[1])) : c;
    }).join(""),
    format: ([v, ...a], kw, py) => {
      let n = 0;
      const fill = (s: string): string => s.replace(/\{\{|\}\}|\{([^{}!:]*)(?:!([rsa]))?(?::((?:[^{}]|\{[^{}]*\})*))?\}|[{}]/g, (all, path: string | undefined, how: string | undefined, spec: string | undefined) => {
        if (path === undefined) return all.length === 2 ? all[0]! : nope("ValueError", all === "{" ? "Single '{' encountered in format string" : "Single '}' encountered in format string");
        const [, first = "", more = ""] = /^([^.[]*)(.*)$/s.exec(path)!, key = first === "" ? String(n++) : first;
        let x = /^\d+$/.test(key) ? (a[Number(key)] ?? (Number(key) < a.length ? null : nope("IndexError", `Replacement index ${key} out of range for positional args tuple`))) : kw.has(key) ? kw.get(key)! : nope("KeyError", key);
        for (const m of more.matchAll(/\.(\w+)|\[([^\]]+)\]/g)) x = m[1] ? py.attr(x, m[1]) : py.item(x, /^\d+$/.test(m[2]!) ? BigInt(m[2]!) : m[2]!);
        return py.format(how === "r" || how === "a" ? py.repr(x) : how === "s" ? py.str(x) : x, spec ? fill(spec) : "");
      });
      return fill(v as string);
    },
  },
  list: {
    append: wants("list.append", ([v, x]) => ((v as Val[]).push(x!), null), 1), clear: ([v]) => ((v as Val[]).splice(0), null), copy: ([v]) => [...(v as Val[])], reverse: ([v]) => ((v as Val[]).reverse(), null),
    *extend([v, x], _, py) { return (v as Val[]).push(...(yield* py.all(x!))), null; },
    insert: ([v, i, x]) => ((v as Val[]).splice(whole(i!), 0, x!), null),
    pop: ([v, i = -1n]) => {
      const l = v as Val[], at = whole(i) + (whole(i) < 0 ? l.length : 0);
      if (l.length === 0 || at < 0 || at >= l.length) throw oops("IndexError", l.length === 0 ? "pop from empty list" : "pop index out of range");
      return l.splice(at, 1)[0]!;
    },
    remove: ([v, x], _, py) => {
      const i = (v as Val[]).findIndex((y) => py.same(y, x!));
      if (i < 0) throw oops("ValueError", "list.remove(x): x not in list");
      return (v as Val[]).splice(i, 1), null;
    },
    index: ([v, x, from = 0n], _, py) => {
      const i = items(v!)!.findIndex((y, n) => n >= whole(from) && py.same(y, x!));
      return i < 0 ? nope("ValueError", v instanceof Tuple ? "tuple.index(x): x not in tuple" : `${py.repr(x!)} is not in list`) : BigInt(i);
    },
    count: ([v, x], _, py) => BigInt(items(v!)!.filter((y) => py.same(y, x!)).length),
    *sort([v, ...a], kw, py) {
      if (a.length > 0) throw oops("TypeError", "sort() takes no positional arguments");
      const l = yield* sorted([...(v as Val[])], kw, py);
      return (v as Val[]).splice(0, Infinity), l.forEach((x) => (v as Val[]).push(x)), null;
    },
  },
  dict: {
    keys: ([v]) => new View("dict_keys", v as Dict, (p) => p[0]), values: ([v]) => new View("dict_values", v as Dict, (p) => p[1]), items: ([v]) => new View("dict_items", v as Dict, (p) => new Tuple([...p])),
    get: ([v, k, or = null], _, py) => (v as Dict).m.get(py.hash(k!))?.[1] ?? or, copy: ([v], _, py) => py.dict((v as Dict).m.values()), clear: ([v]) => ((v as Dict).m.clear(), null),
    pop: ([v, k, or], _, py) => {
      const { m } = v as Dict, h = py.hash(k!), p = m.get(h);
      return m.delete(h) ? p![1] : (or === undefined ? nope("KeyError", k!) : or);
    },
    popitem: ([v]) => {
      const last = [...(v as Dict).m].pop();
      if (!last) throw oops("KeyError", "popitem(): dictionary is empty");
      return (v as Dict).m.delete(last[0]), new Tuple([...last[1]]);
    },
    setdefault: ([v, k, or = null], _, py) => {
      const { m } = v as Dict, h = py.hash(k!);
      if (!m.has(h)) m.set(h, [k!, or]);
      return m.get(h)![1];
    },
    *update([v, x], kw, py) {
      const d = v as Dict, from = x === undefined ? null : bare(x);
      if (from instanceof Dict) for (const [h, p] of [...from.m]) d.m.set(h, [d.m.get(h)?.[0] ?? p[0], p[1]]);
      else if (x !== undefined) for (const [i, p] of (yield* py.all(x)).entries()) {
        if (isNum(p) || p === null) throw oops("TypeError", `cannot convert dictionary update sequence element #${i} to a sequence`);
        const [k, y, ...more] = yield* py.all(p);
        if (k === undefined || y === undefined || more.length > 0) throw oops("ValueError", `dictionary update sequence element #${i} has length ${py.len(p)}; 2 is required`);
        py.put(d, k, y);
      }
      for (const [k, y] of kw) py.put(d, k, y);
      return null;
    },
    *fromkeys([a, b], _, py) { return py.dict((yield* py.all(a!)).map((k) => [k, b ?? null])); },
  },
  set: {
    add: ([v, x], _, py) => ((v as Bag).m.has(py.hash(x!)) || (v as Bag).m.set(py.hash(x!), x!), null), discard: ([v, x], _, py) => ((v as Bag).m.delete(py.hash(x!)), null), clear: ([v]) => ((v as Bag).m.clear(), null),
    remove: ([v, x], _, py) => ((v as Bag).m.delete(py.hash(x!)) ? null : nope("KeyError", x!)), copy: joined("|", false),
    pop: ([v], _, py) => {
      const [x] = py.members(v as Bag);
      if (x === undefined) throw oops("KeyError", "pop from an empty set");
      return (v as Bag).m.delete(py.hash(x)), x;
    },
    union: joined("|", false), intersection: joined("&", false), difference: joined("-", false), symmetric_difference: joined("^", false),
    update: joined("|", true), intersection_update: joined("&", true), difference_update: joined("-", true),
    issubset: compared("<="), issuperset: compared(">="), *isdisjoint([v, x], _, py) { return (yield* py.all(x!)).every((y) => !(v as Bag).m.has(py.hash(y))); },
  },
  int: { bit_length: ([v]) => BigInt(v === 0n ? 0 : ((v as bigint) < 0n ? -(v as bigint) : (v as bigint)).toString(2).length) },
  float: { is_integer: ([v]) => Number.isInteger(v) },
  generator: {
    *send([v, x], _, py) {
      const y = yield* py.go<Step>((v as Iter).pull(x!));
      return y === END ? nope("StopIteration") : y;
    },
  },
  TextIOWrapper: {
    __enter__: ([v]) => v!, __exit__: ([v]) => (((v as File).closed = true), null), close: ([v]) => (((v as File).closed = true), null), flush: () => null,
    read: ([v]) => {
      const f = file(v!), t = f.text.slice(f.at);
      f.at = f.text.length;
      return t;
    },
    readline: ([v]) => {
      const f = file(v!), end = f.text.indexOf("\n", f.at), t = f.text.slice(f.at, end < 0 ? undefined : end + 1);
      f.at += t.length;
      return t;
    },
    *readlines([v], _, py) { return yield* py.all(v!); },
    write: ([v, t], _, py) => {
      const f = file(v!), text = chars(t!, "write() argument");
      if (!/[wax+]/.test(f.mode)) throw oops("OSError", "not writable");
      const bad = py.host.write(f.name, text, true);
      return bad ? nope("OSError", bad) : BigInt(letters(text).length);
    },
    *writelines([v, l], _, py) { return METHODS.TextIOWrapper!.write!([v!, (yield* py.all(l!)).join("")], NOKW, py), null; },
  },
};
METHODS.tuple = { index: METHODS.list!.index!, count: METHODS.list!.count! };
METHODS.frozenset = Object.fromEntries(["union", "intersection", "difference", "symmetric_difference", "issubset", "issuperset", "isdisjoint", "copy"].map((k) => [k, METHODS.set![k]!]));

// ── Modules ──

const domain = (f: (...a: number[]) => number): Nat => (a) => {
  const l = a.map(real), n = f(...l);
  return Number.isNaN(n) && !l.some(Number.isNaN) ? nope("ValueError", "math domain error") : n;
};
const integer = (f: (x: number) => number): Nat => ([v]) => (typeof plain(v!) === "bigint" ? plain(v!) : int([f(real(v!))], null as never));
const gcd = (a: bigint, b: bigint): bigint => {
  while (b) [a, b] = [b, a % b];
  return a < 0n ? -a : a;
};
const falling = (n: bigint, k: bigint): bigint => {
  if (n < 0n || k < 0n) throw oops("ValueError", n < 0n && n === k ? "factorial() not defined for negative values" : "n must be a non-negative integer");
  if (k > 20_000n) throw oops("OverflowError", "the shrine maiden refuses to count that far");
  let r = 1n;
  for (let i = 0n; i < k; i++) r *= n - i;
  return r;
};
const root = (n: bigint): bigint => {
  let x = BigInt(Math.floor(Math.sqrt(Number(n)))) || 1n;
  if (n > 1n << 1000n) x = 1n << BigInt((n.toString(2).length >> 1) + 1);
  for (let y = (x + n / x) >> 1n; ; x = y, y = (x + n / x) >> 1n) if (y === x || (y > x && x * x <= n)) return x * x > n ? x - 1n : x;
};
const NATIVE: Record<string, (py: Snake) => Record<string, Val | Nat>> = {
  math: () => ({
    pi: Math.PI, e: Math.E, tau: 2 * Math.PI, inf: Infinity, nan: NaN, floor: integer(Math.floor), ceil: integer(Math.ceil), trunc: integer(Math.trunc),
    ...Object.fromEntries((["sqrt", "sin", "cos", "tan", "asin", "acos", "atan", "atan2", "sinh", "cosh", "tanh", "exp", "cbrt", "hypot", "log1p", "expm1"] as const).map((k) => [k, domain(Math[k])])),
    fabs: domain(Math.abs), degrees: domain((x) => x * (180 / Math.PI)), radians: domain((x) => x * (Math.PI / 180)), fmod: domain((a, b) => a! % b!), copysign: domain((a, b) => (Object.is(Math.sign(b!), -0) || b! < 0 ? -Math.abs(a!) : Math.abs(a!))), pow: domain((a, b) => a! ** b!),
    log: ([v, b]) => {
      const x = plain(v!), big = typeof x === "bigint" && x > 0n && !Number.isFinite(Number(x)) ? BigInt(x.toString(2).length - 60) : 0n, n = big ? Math.log(Number((x as bigint) >> big)) + Number(big) * Math.LN2 : real(x) > 0 ? Math.log(real(x)) : nope("ValueError", "math domain error");
      return b === undefined ? n : n / Math.log(real(b));
    },
    log2: domain((x) => (x > 0 ? Math.log2(x) : NaN)), log10: domain((x) => (x > 0 ? Math.log10(x) : NaN)),
    isnan: ([v]) => Number.isNaN(real(v!)), isinf: ([v]) => Math.abs(real(v!)) === Infinity, isfinite: ([v]) => Number.isFinite(real(v!)),
    isclose: ([a, b], kw) => real(a!) === real(b!) || Math.abs(real(a!) - real(b!)) <= Math.max(real(kw.get("rel_tol") ?? 1e-9) * Math.max(Math.abs(real(a!)), Math.abs(real(b!))), real(kw.get("abs_tol") ?? 0)),
    factorial: ([n]) => falling(BigInt(whole(n!)), BigInt(whole(n!))), perm: ([n, k = n!]) => falling(plain(n!) as bigint, plain(k) as bigint), comb: ([n, k]) => falling(plain(n!) as bigint, plain(k!) as bigint) / falling(plain(k!) as bigint, plain(k!) as bigint),
    gcd: (a) => a.reduce((x: bigint, y) => gcd(x, BigInt(whole(y))), 0n), lcm: (a) => a.reduce((x: bigint, y) => (x === 0n || plain(y) === 0n ? 0n : (x * (plain(y) as bigint)) / gcd(x, plain(y) as bigint)), 1n), isqrt: ([n]) => ((plain(n!) as bigint) < 0n ? nope("ValueError", "isqrt() argument must be nonnegative") : plain(n!) === 0n ? 0n : root(plain(n!) as bigint)),
    *prod([v], kw, py) { return (yield* py.all(v!)).reduce((a, b) => py.bin("*", a, b), kw.get("start") ?? 1n); }, *fsum([v], _, py) { return (yield* py.all(v!)).reduce((a: number, b) => a + real(b), 0); },
    *dist([a, b], _, py) { const q = yield* py.all(b!); return Math.hypot(...(yield* py.all(a!)).map((x, i) => real(x) - real(q[i]!))); },
  }),
  random: () => {
    let chance = Math.random;
    return {
      random: () => chance(),
      seed: ([v = null], _, py) => {
        // The same every time, but not the same as CPython's
        let h = [...py.repr(v)].reduce((n, c) => Math.imul(n ^ c.charCodeAt(0), 16777619), 2166136261);
        chance = v === null ? Math.random : () => {
          h = (h + 0x6d2b79f5) | 0;
          let t = Math.imul(h ^ (h >>> 15), 1 | h);
          t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
          return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
        return null;
      },
    };
  },
  time: () => ({
    time: () => Date.now() / 1000, perf_counter: () => performance.now() / 1000, monotonic: () => performance.now() / 1000,
    *sleep([s], _, py) {
      if (real(s!) < 0) throw oops("ValueError", "sleep length must be non-negative");
      const until = Date.now() + real(s!) * 1000;
      do yield new Promise((r) => setTimeout(r, Math.min(50, Math.max(0, until - Date.now())))).then(() => py.host.rest());
      while (Date.now() < until);
      return null;
    },
  }),
  sys: (py) => ({ argv: [...py.argv], exit: leave, version: "3.11.2 (small)", platform: "gensokyo", maxsize: 2n ** 63n - 1n, getrecursionlimit: () => BigInt(DEEP), setrecursionlimit: () => null }),
};

/** Modules that are Python themselves. */
const PRELUDE: Record<string, string> = {
  sys: `
version_info = (3, 11, 2, "final", 0)
class _Out:
    def write(self, s):
        print(s, end="")
        return len(s)
    def flush(self): pass
class _In:
    def __iter__(self): return self
    def __next__(self):
        try: return input() + "\\n"
        except EOFError: raise StopIteration
    def readline(self): return next(self, "")
    def read(self): return "".join(self)
    def readlines(self): return list(self)
stdout = stderr = _Out()
stdin = _In()
`,
  random: `
def randrange(a, b=None, step=1):
    if b is None: a, b = 0, a
    n = len(range(a, b, step))
    if n < 1: raise ValueError(f"empty range for randrange() ({a}, {b}, {b - a})")
    return a + int(random() * n) * step
def randint(a, b): return randrange(a, b + 1)
def uniform(a, b): return a + (b - a) * random()
def choice(seq):
    if not len(seq): raise IndexError("Cannot choose from an empty sequence")
    return seq[int(random() * len(seq))]
def shuffle(x):
    for i in range(len(x) - 1, 0, -1):
        j = int(random() * (i + 1))
        x[i], x[j] = x[j], x[i]
def sample(population, k):
    x = list(population)
    if not 0 <= k <= len(x): raise ValueError("Sample larger than population or is negative")
    shuffle(x)
    return x[:k]
def choices(population, weights=None, *, k=1):
    if weights is None: return [choice(population) for _ in range(k)]
    out = []
    for _ in range(k):
        r = random() * sum(weights)
        for x, w in zip(population, weights):
            r -= w
            if r < 0: break
        out.append(x)
    return out
def gauss(mu=0.0, sigma=1.0): return mu + sigma * (sum(random() for _ in range(12)) - 6)
`,
  string: `
ascii_lowercase = "abcdefghijklmnopqrstuvwxyz"
ascii_uppercase = ascii_lowercase.upper()
ascii_letters = ascii_lowercase + ascii_uppercase
digits = "0123456789"
hexdigits = digits + "abcdefABCDEF"
octdigits = digits[:8]
punctuation = "!\\"#$%&'()*+,-./:;<=>?@[\\\\]^_\`{|}~"
whitespace = " \\t\\n\\r\\v\\f"
printable = digits + ascii_letters + punctuation + whitespace
def capwords(s): return " ".join(w.capitalize() for w in s.split())
`,
  collections: `
class Counter(dict):
    def __init__(self, it=None, **kw):
        self.update(it, **kw)
    def __missing__(self, k): return 0
    def update(self, it=None, **kw):
        if isinstance(it, dict):
            for k, n in it.items(): self[k] += n
        elif it is not None:
            for k in it: self[k] += 1
        for k, n in kw.items(): self[k] += n
    def subtract(self, it):
        for k, n in Counter(it).items(): self[k] -= n
    def most_common(self, n=None): return sorted(self.items(), key=lambda p: p[1], reverse=True)[:n]
    def elements(self): return (k for k, n in self.items() for _ in range(n))
    def total(self): return sum(self.values())
    def copy(self): return Counter(self)
    def _with(self, o, f): return Counter({k: n for k in {**self, **o} if (n := f(self[k], o[k])) > 0})
    def __add__(self, o): return self._with(o, lambda a, b: a + b)
    def __sub__(self, o): return self._with(o, lambda a, b: a - b)
    def __and__(self, o): return self._with(o, min)
    def __or__(self, o): return self._with(o, max)
    def __repr__(self): return "Counter(" + ("{" + ", ".join(f"{k!r}: {n!r}" for k, n in self.most_common()) + "}" if self else "") + ")"
class defaultdict(dict):
    def __init__(self, default_factory=None, *a, **kw):
        super().__init__(*a, **kw)
        self.default_factory = default_factory
    def __missing__(self, k):
        if self.default_factory is None: raise KeyError(k)
        self[k] = v = self.default_factory()
        return v
    def __repr__(self): return f"defaultdict({self.default_factory!r}, {dict(self)!r})"
OrderedDict = dict
class deque(list):
    def __init__(self, it=(), maxlen=None):
        self.maxlen = maxlen
        self.extend(it)
    def append(self, x):
        super().append(x)
        if self.maxlen is not None and len(self) > self.maxlen: self.popleft()
    def appendleft(self, x):
        self.insert(0, x)
        if self.maxlen is not None and len(self) > self.maxlen: self.pop()
    def extend(self, it):
        for x in it: self.append(x)
    def extendleft(self, it):
        for x in it: self.appendleft(x)
    def pop(self):
        if not self: raise IndexError("pop from an empty deque")
        return super().pop()
    def popleft(self):
        if not self: raise IndexError("pop from an empty deque")
        return super().pop(0)
    def rotate(self, n=1):
        for _ in range(n % len(self) if self else 0): self.insert(0, super().pop())
    def __repr__(self): return f"deque({list(self)!r}" + (")" if self.maxlen is None else f", maxlen={self.maxlen})")
def namedtuple(name, fields, defaults=()):
    fields = tuple(fields.replace(",", " ").split() if isinstance(fields, str) else fields)
    class made(tuple):
        _fields = fields
        def __repr__(self): return name + "(" + ", ".join(f"{k}={v!r}" for k, v in zip(fields, self)) + ")"
        def _asdict(self): return dict(zip(fields, self))
        def _replace(self, **kw): return new(**{**self._asdict(), **kw})
    for i, k in enumerate(fields): setattr(made, k, property(lambda self, i=i: self[i]))
    def new(*a, **kw):
        rest = dict(zip(fields[len(fields) - len(defaults):], defaults))
        given = {**rest, **dict(zip(fields, a)), **kw}
        lost = [k for k in fields if k not in given]
        if lost: raise TypeError(f"{name}.__new__() missing {len(lost)} required positional argument{'s' if len(lost) > 1 else ''}: {' and '.join(map(repr, lost))}")
        if len(a) > len(fields): raise TypeError(f"{name}.__new__() takes {len(fields) + 1} positional arguments but {len(a) + 1} were given")
        return made(given[k] for k in fields)
    new.__name__, new._fields = name, fields
    return new
`,
  itertools: `
def count(start=0, step=1):
    while True:
        yield start
        start += step
def cycle(it):
    all = list(it)
    while all: yield from all
def repeat(x, times=None):
    while times is None or times > 0:
        yield x
        if times is not None: times -= 1
def chain(*its):
    for it in its: yield from it
def _flat(its):
    for it in its: yield from it
chain.from_iterable = _flat
def islice(it, *a):
    a = slice(*a)
    i, start, step = 0, a.start or 0, a.step or 1
    if a.stop is not None and a.stop <= start: return
    for x in it:
        if i >= start and (i - start) % step == 0: yield x
        i += 1
        if a.stop is not None and i >= a.stop: return
def accumulate(it, func=None, *, initial=None):
    total, first = initial, initial is None
    if not first: yield total
    for x in it:
        total, first = x if first else func(total, x) if func else total + x, False
        yield total
def takewhile(f, it):
    for x in it:
        if not f(x): return
        yield x
def dropwhile(f, it):
    on = False
    for x in it:
        on = on or not f(x)
        if on: yield x
def filterfalse(f, it): return (x for x in it if not (f(x) if f else x))
def starmap(f, it): return (f(*x) for x in it)
def compress(it, on): return (x for x, y in zip(it, on) if y)
def pairwise(it):
    l = list(it)
    return zip(l, l[1:])
def zip_longest(*its, fillvalue=None):
    its = [list(i) for i in its]
    for i in range(max(map(len, its), default=0)): yield tuple(l[i] if i < len(l) else fillvalue for l in its)
def groupby(it, key=None):
    group, was = None, None
    for x in it:
        k = key(x) if key else x
        if group is not None and k == was: group.append(x)
        else:
            if group is not None: yield was, iter(group)
            group, was = [x], k
    if group is not None: yield was, iter(group)
def product(*its, repeat=1):
    pools = [tuple(i) for i in its] * repeat
    def go(n):
        if n == len(pools): yield ()
        else:
            for x in pools[n]:
                for rest in go(n + 1): yield (x,) + rest
    return go(0)
def _pick(l, r, after):
    if r == 0: yield ()
    else:
        for i in range(len(l)):
            for rest in _pick(after(l, i), r - 1, after): yield (l[i],) + rest
def permutations(it, r=None):
    l = tuple(it)
    return _pick(l, len(l) if r is None else r, lambda l, i: l[:i] + l[i + 1:])
def combinations(it, r): return _pick(tuple(it), r, lambda l, i: l[i + 1:])
def combinations_with_replacement(it, r): return _pick(tuple(it), r, lambda l, i: l[i:])
`,
  functools: `
def reduce(f, it, *start):
    it = iter(it)
    if start: v = start[0]
    else:
        v = next(it, reduce)
        if v is reduce: raise TypeError("reduce() of empty iterable with no initial value")
    for x in it: v = f(v, x)
    return v
def partial(f, *a, **kw): return lambda *b, **more: f(*a, *b, **{**kw, **more})
def wraps(f):
    def same(g):
        g.__name__, g.__doc__ = f.__name__, f.__doc__
        return g
    return same
def lru_cache(maxsize=128, typed=False):
    def wrap(f):
        seen = {}
        @wraps(f)
        def inner(*a, **kw):
            k = (a, tuple(kw.items()))
            if k not in seen: seen[k] = f(*a, **kw)
            return seen[k]
        inner.cache_clear = seen.clear
        return inner
    return wrap(maxsize) if callable(maxsize) else wrap
def cache(f): return lru_cache(None)(f)
def cmp_to_key(f):
    class K:
        def __init__(self, x): self.x = x
        def __lt__(self, o): return f(self.x, o.x) < 0
        def __eq__(self, o): return f(self.x, o.x) == 0
    return K
`,
};
