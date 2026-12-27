/** A jq that really works (`jq.ts`). A filter becomes a tree of generators, and nothing is worked out before somebody asks for it. */

export type Json = null | boolean | number | string | Json[] | { [k: string]: Json };
type Obj = { [k: string]: Json };

export class JqFault extends Error {
  /** `value`: what `error` was given, if that was not a string. */
  constructor(message: string, readonly value?: Json) {
    super(message);
  }
}
/** Not something a filter may catch. */
class Spent extends JqFault {}
class Break {
  constructor(readonly to: Env) {}
}

/** Where a value came from. Null: nobody asked. `LOST`: it was made up on the way, and is in no place. */
type Path = Json[] | null;
type Out = readonly [Json, Path];
type F = (v: Json, p: Path, e: Env | null) => Iterable<Out>;
interface Fn { params: string[]; body: F; env: Env | null }
interface Env { up: Env | null; k: string; v: Json; fn: Fn | null }

const LOST: Json[] = [];
const lost = (p: Path): Path => p && LOST;
const STEPS = 2_000_000, LONG = 1_000_000;
let left = STEPS;
const tick = (n = 1): void => {
  if ((left -= n) < 0) throw new Spent("this filter would never have ended. Kaguya has the time, the terminal does not");
};

// ── Values ──

/** JavaScript moves keys that look like numbers to the front. An object that has some keeps a list. */
const ORDER = new WeakMap<object, string[]>();
const keysOf = (o: Obj): string[] => ORDER.get(o) ?? Object.keys(o);
function make(pairs: Iterable<readonly [string, Json]>): Obj {
  const o = Object.create(null) as Obj, keys = new Set<string>();
  let odd = false;
  for (const [k, v] of pairs) {
    o[k] = v;
    keys.add(k);
    odd ||= /^\d/.test(k);
  }
  if (odd) ORDER.set(o, [...keys]);
  return o;
}
const isObj = (v: Json): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const own = (o: Obj, k: string): Json => (Object.hasOwn(o, k) ? o[k]! : null);
const pairsOf = (o: Obj): Array<[string, Json]> => keysOf(o).map((k) => [k, o[k]!]);
const typeOf = (v: Json): string => (v === null ? "null" : Array.isArray(v) ? "array" : typeof v);
const truthy = (v: Json): boolean => v !== null && v !== false;
const text = (v: Json): string => show(v, { compact: true, sorted: false, colour: false });
const str = (v: Json): string => (typeof v === "string" ? v : text(v));
/** How a complaint names a value: `number (1)`. */
const named = (v: Json): string => {
  const t = text(v);
  return `${typeOf(v)} (${t.length > 14 ? `${t.slice(0, 11)}...` : t})`;
};
const fail = (message: string): never => {
  throw new JqFault(message);
};

const rank = (v: Json): number => (v === null ? 0 : v === false ? 1 : v === true ? 2 : typeof v === "number" ? 3 : typeof v === "string" ? 4 : Array.isArray(v) ? 5 : 6);
function cmp(a: Json, b: Json): number {
  const r = rank(a) - rank(b);
  if (r !== 0) return r;
  if (typeof a === "number") return a < (b as number) || Number.isNaN(a) ? -1 : a === b ? 0 : 1;
  if (typeof a === "string") return a < (b as string) ? -1 : a === b ? 0 : 1;
  if (Array.isArray(a)) {
    const o = b as Json[];
    for (let i = 0; i < a.length && i < o.length; i++) {
      const c = cmp(a[i]!, o[i]!);
      if (c !== 0) return c;
    }
    return a.length - o.length;
  }
  if (!isObj(a)) return 0;
  const o = b as Obj, k = keysOf(a).sort(), c = cmp(k, keysOf(o).sort());
  if (c !== 0) return c;
  for (const x of k) {
    const d = cmp(a[x]!, o[x]!);
    if (d !== 0) return d;
  }
  return 0;
}

function digits(n: number): string {
  if (Number.isNaN(n)) return "null";
  if (Object.is(n, -0)) return "-0";
  if (n === 0) return "0";
  const [m, x] = Math.max(-Number.MAX_VALUE, Math.min(Number.MAX_VALUE, n)).toExponential().split("e") as [string, string];
  const d = m.replace(/[-.]/g, ""), at = Number(x) + 1, minus = n < 0 ? "-" : "";
  if (at <= -4 || at > d.length + 15) return `${m}e${x[0]}${x.slice(1).padStart(2, "0")}`;
  return minus + (at <= 0 ? `0.${"0".repeat(-at)}${d}` : at >= d.length ? d.padEnd(at, "0") : `${d.slice(0, at)}.${d.slice(at)}`);
}

export function show(v: Json, o: { compact: boolean; sorted: boolean; colour: boolean; indent?: number }): string {
  const ink = (c: number, s: string) => (o.colour ? `\x1b[${c}m${s}\x1b[0m` : s);
  const quote = (s: string) => JSON.stringify(s).replace(/\x7f/g, "\\u007f");
  const step = o.compact ? 0 : (o.indent ?? 2);
  const go = (x: Json, gap: string): string => {
    if (x === null) return ink(90, "null");
    if (typeof x === "boolean") return ink(35, String(x));
    if (typeof x === "number") return ink(33, digits(x));
    if (typeof x === "string") return ink(32, quote(x));
    const deep = gap + " ".repeat(step), list = Array.isArray(x), [a, b] = list ? "[]" : "{}";
    const keys = list ? [] : keysOf(x);
    const all = list ? x.map((y) => go(y, deep)) : (o.sorted ? [...keys].sort() : keys).map((k) => `${ink(34, quote(k))}:${step ? " " : ""}${go(x[k]!, deep)}`);
    return all.length === 0 ? `${a}${b}` : step ? `${a}\n${deep}${all.join(`,\n${deep}`)}\n${gap}${b}` : `${a}${all.join(",")}${b}`;
  };
  try {
    return go(v, "");
  } catch (e) {
    throw e instanceof RangeError ? new JqFault("too deep to be printed") : e;
  }
}

/** One or several values, one after the other. */
export function many(t: string): Json[] {
  let i = 0;
  const wrong = (what: string, at = i + 1): never => {
    const lines = t.slice(0, at).split("\n");
    return fail(`${what}${at > t.length ? " at EOF" : ""} at line ${lines.length}, column ${lines[lines.length - 1]!.length}`);
  };
  /** What comes next, spaces aside. */
  const next = (): string => {
    while (/[ \t\r\n\ufeff]/.test(t[i] ?? "")) i++;
    return t[i] ?? "";
  };
  const word = (from: number): string => /^[^\s[\]{}:,"]*/.exec(t.slice(from, from + 400))![0];
  const apart = (): never => (i < t.length ? wrong(/[\]}]/.test(t[i]!) ? `Unmatched '${t[i]}'` : "Expected separator between values", i + 1 + word(i).length) : wrong("Unfinished JSON term"));
  const value = (deep: number): Json => {
    const c = next(), close = c === "[" ? "]" : "}";
    if (deep > 256) wrong("Exceeds depth limit for parsing");
    if (c === "") wrong("Unfinished JSON term");
    if (c === '"') {
      const raw = /^"[^"\\]*(?:\\[^][^"\\]*)*"/.exec(t.slice(i))?.[0] ?? wrong("Unfinished string", t.length + 1);
      i += raw.length;
      try {
        return JSON.parse(raw) as string;
      } catch {
        return wrong(/[\0-\x1f]/.test(raw) ? "Invalid string: control characters from U+0000 through U+001F must be escaped" : "Invalid escape", i);
      }
    }
    if (c === "[" || c === "{") {
      const list: Json[] = [], pairs: Array<[string, Json]> = [];
      for (i++; next() !== close; i++) {
        const v = value(deep + 1), sep = next();
        if (c === "[") list.push(v);
        else {
          if (sep === "," || sep === close) wrong("Objects must consist of key:value pairs");
          if (sep !== ":") apart();
          if (typeof v !== "string") wrong("Object keys must be strings");
          i++;
          pairs.push([v as string, value(deep + 1)]);
        }
        if (next() === close) break;
        if (t[i] !== ",") apart();
        if (/^,\s*[\]}]/.test(t.slice(i, i + 400))) i++, next(), wrong(`Expected another ${c === "[" ? "array element" : "key-value pair"}`);
      }
      i++;
      return c === "[" ? list : make(pairs);
    }
    if ("]}:,".includes(c)) wrong(c === ":" ? "Expected string key before ':'" : c === "," ? "Expected value before ','" : `Unmatched '${c}'`);
    const w = word(i);
    i += w.length;
    if (w === "null" || w === "true" || w === "false") return w === "null" ? null : w === "true";
    if (/^nan$/i.test(w)) return NaN;
    return /^-?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/.test(w) ? Number(w) : wrong(/^[tfn]/.test(w) ? "Invalid literal" : "Invalid numeric literal");
  };
  const out: Json[] = [];
  while (next()) out.push(value(0));
  return out;
}

const parsed = (s: string): Json => {
  try {
    const all = many(s);
    return all.length > 1 ? fail("Unexpected extra JSON values") : (all[0] ?? null);
  } catch (e) {
    return fail(`${(e as Error).message} (while parsing '${s}')`);
  }
};

// ── Paths ──

function bounds(k: Obj, n: number): [number, number] {
  const side = (x: Json, or: number, whole: (x: number) => number) => (x === null ? or : typeof x === "number" ? Math.max(0, Math.min(n, whole(x < 0 ? x + n : x))) : fail("Start and end indices of an array slice must be numbers"));
  const a = side(own(k, "start"), 0, Math.floor);
  return [a, Math.max(a, side(own(k, "end"), n, Math.ceil))];
}

function indices(v: Json, x: Json): Json {
  if (v === null) return null;
  const out: Json[] = [];
  if (typeof v === "string" && typeof x === "string") {
    for (let i = x ? v.indexOf(x) : -1; i >= 0; i = v.indexOf(x, i + 1)) out.push(points(v, i));
  } else if (Array.isArray(v) && Array.isArray(x)) {
    if (x.length > 0) v.forEach((_, i) => x.every((y, j) => i + j < v.length && cmp(v[i + j]!, y) === 0) && out.push(i));
  } else if (Array.isArray(v)) v.forEach((y, i) => cmp(y, x) === 0 && out.push(i));
  else fail(`Cannot determine indices of ${typeOf(x)} in ${typeOf(v)}`);
  return out;
}

function get(v: Json, k: Json): Json {
  if (typeof k === "string" && isObj(v)) return own(v, k);
  if (typeof k === "number" && Array.isArray(v)) return v[k < 0 ? k + v.length : k] ?? null;
  if (v === null && (typeof k === "string" || typeof k === "number" || isObj(k))) return null;
  if (isObj(k) && Array.isArray(v)) return v.slice(...bounds(k, v.length));
  if (isObj(k) && typeof v === "string") {
    const l = [...v];
    return l.slice(...bounds(k, l.length)).join("");
  }
  if (Array.isArray(k) && Array.isArray(v)) return indices(v, k);
  return fail(`Cannot index ${typeOf(v)} with ${typeof k === "string" ? `string "${k}"` : typeOf(k)}`);
}

function put(v: Json, path: Json[], x: Json, i = 0): Json {
  if (i === path.length) return x;
  const k = path[i]!, kid = put(get(v, k), path, x, i + 1);
  if (typeof k === "string") return make([...pairsOf((v ?? {}) as Obj), [k, kid]]);
  const l = [...((v ?? []) as Json[])];
  if (typeof k === "number") {
    const at = Math.floor(k < 0 ? k + l.length : k);
    if (at < 0) fail("Out of bounds negative array index");
    if (at > LONG) fail("Array index too large");
    while (l.length < at) l.push(null);
    l[at] = kid;
    return l;
  }
  if (!isObj(k) || typeof v === "string") return fail(`Cannot update field at ${isObj(k) ? "object index of string" : "array index of array"}`);
  const [a, b] = bounds(k, l.length);
  return Array.isArray(kid) ? [...l.slice(0, a), ...kid, ...l.slice(b)] : fail("A slice of an array can only be assigned another array");
}

function cut(v: Json, path: Json[], i = 0): Json {
  if (v === null || path.length === 0) return null;
  const k = path[i]!;
  if (i < path.length - 1) {
    const kid = get(v, k);
    return kid === null ? v : put(v, [k], cut(kid, path, i + 1));
  }
  if (isObj(v) && typeof k === "string") return make(pairsOf(v).filter(([x]) => x !== k));
  if (Array.isArray(v) && typeof k === "number") return v.filter((_, j) => j !== (k < 0 ? k + v.length : k));
  if (!Array.isArray(v) || !isObj(k)) return fail(`Cannot delete field at ${typeof k === "string" ? "object" : "array"} index of ${typeOf(v)}`);
  const [a, b] = bounds(k, v.length);
  return [...v.slice(0, a), ...v.slice(b)];
}
/** From the last to the first, so that nothing moves before its turn. */
const cutAll = (v: Json, paths: Json[][]): Json => paths.sort((a, b) => cmp(b, a)).reduce((w: Json, p) => cut(w, p), v);

function step(v: Json, p: Path, k: Json): Out {
  if (p === LOST) fail(`Invalid path expression near attempt to access element ${text(k)} of ${text(v)}`);
  return [get(v, k), p && [...p, k]];
}
function* each(v: Json, p: Path): Iterable<Out> {
  if (p === LOST) fail(`Invalid path expression near attempt to iterate through ${text(v)}`);
  if (typeof v !== "object" || v === null) return fail(`Cannot iterate over ${named(v)}`);
  for (const [k, x] of Array.isArray(v) ? v.entries() : pairsOf(v)) {
    tick();
    yield [x, p && [...p, k]];
  }
}

// ── Sums ──

const merge = (a: Obj, b: Obj): Obj => make([...pairsOf(a), ...pairsOf(b).map(([k, y]): [string, Json] => {
  const x = own(a, k);
  return [k, isObj(x) && isObj(y) ? merge(x, y) : y];
})]);
const SUMS: Record<string, (a: Json, b: Json) => Json> = {
  "+": (a, b) => {
    if (a === null || b === null) return a ?? b;
    if (typeof a === "number" && typeof b === "number") return a + b;
    if (typeof a === "string" && typeof b === "string") return a.length + b.length > LONG * 8 ? fail("String too long") : a + b;
    if (Array.isArray(a) && Array.isArray(b)) return tick((a.length + b.length) >> 6), [...a, ...b];
    if (isObj(a) && isObj(b)) return make([...pairsOf(a), ...pairsOf(b)]);
    return fail(`${named(a)} and ${named(b)} cannot be added`);
  },
  "-": (a, b) => (typeof a === "number" && typeof b === "number" ? a - b : Array.isArray(a) && Array.isArray(b) ? a.filter((x) => !b.some((y) => cmp(x, y) === 0)) : fail(`${named(a)} and ${named(b)} cannot be subtracted`)),
  "*": (a, b) => {
    if (typeof a === "number" && typeof b === "number") return a * b;
    const [s, n] = typeof a === "string" ? [a, b] : [b, a];
    if (typeof s === "string" && typeof n === "number") return n > 0 ? (n * s.length > LONG * 8 ? fail("Repeat string result too long") : s.repeat(Math.ceil(n))) : null;
    return isObj(a) && isObj(b) ? merge(a, b) : fail(`${named(a)} and ${named(b)} cannot be multiplied`);
  },
  "/": (a, b) => {
    if (typeof a === "string" && typeof b === "string") return a === "" ? [] : b === "" ? [...a] : a.split(b);
    if (typeof a !== "number" || typeof b !== "number") return fail(`${named(a)} and ${named(b)} cannot be divided`);
    return b === 0 ? fail(`${named(a)} and ${named(b)} cannot be divided because the divisor is zero`) : a / b;
  },
  "%": (a, b) => {
    if (typeof a !== "number" || typeof b !== "number") return fail(`${named(a)} and ${named(b)} cannot be divided`);
    return Math.trunc(b) === 0 ? fail(`${named(a)} and ${named(b)} cannot be divided (remainder) because the divisor is zero`) : (Math.trunc(a) % Math.trunc(b)) + 0;
  },
  "==": (a, b) => cmp(a, b) === 0, "!=": (a, b) => cmp(a, b) !== 0, "<": (a, b) => cmp(a, b) < 0, "<=": (a, b) => cmp(a, b) <= 0, ">": (a, b) => cmp(a, b) > 0, ">=": (a, b) => cmp(a, b) >= 0,
};

const lit = (x: Json): F => (_, p) => [[x, lost(p)]];
const self: F = (v, p) => [[v, p]];
function* vals(f: F, v: Json, e: Env | null): Iterable<Json> {
  for (const [x] of f(v, null, e)) yield x;
}
function* pathsOf(f: F, v: Json, e: Env | null): Iterable<Json[]> {
  for (const [x, p] of f(v, [], e)) yield p === LOST ? fail(`Invalid path expression with result ${text(x)}`) : p!;
}
/** Values that are made up, and are in no place. */
const made = (f: (v: Json, e: Env | null) => Iterable<Json>): F => function* (v, p, e) {
  for (const x of f(v, e)) yield [x, lost(p)];
};
const at = (t: F, k: F): F => function* (v, p, e) {
  for (const i of vals(k, v, e)) for (const [x, q] of t(v, p, e)) yield step(x, q, i);
};
const caught = (x: unknown): JqFault => {
  if (x instanceof JqFault && !(x instanceof Spent)) return x;
  throw x;
};
const attempt = (body: F, or: F | null): F => function* (v, p, e) {
  try {
    yield* body(v, p, e);
  } catch (x) {
    const { value, message } = caught(x);
    if (or) yield* or(value === undefined ? message : value, lost(p), e);
  }
};

function binary(op: string, a: F, b: F): F {
  const sum = SUMS[op]!, how = SUMS[op.slice(0, -1)]!;
  if (op in SUMS) return made(function* (v, e) {
    for (const y of vals(b, v, e)) for (const x of vals(a, v, e)) tick(), yield sum(x, y);
  });
  if (op === "and" || op === "or") return made(function* (v, e) {
    for (const x of vals(a, v, e)) if (truthy(x) === (op === "or")) yield op === "or";
    else for (const y of vals(b, v, e)) yield truthy(y);
  });
  if (op === "//") return function* (v, p, e) {
    let none = true;
    for (const o of attempt(a, null)(v, p, e)) if (truthy(o[0])) none = false, yield o;
    if (none) yield* b(v, p, e);
  };
  if (op === "|=") return made(function* (v, e) {
    const gone: Json[][] = [];
    let w = v;
    for (const q of pathsOf(a, v, e)) {
      const [x] = vals(b, q.reduce(get, w), e);
      if (x === undefined) gone.push(q);
      else w = put(w, q, x);
    }
    yield cutAll(w, gone);
  });
  return made(function* (v, e) {
    for (const x of vals(b, v, e)) {
      let w = v;
      for (const q of pathsOf(a, v, e)) {
        const was = op === "=" ? null : q.reduce(get, w);
        tick();
        w = put(w, q, op === "=" ? x : op !== "//=" ? how(was, x) : truthy(was) ? was : x);
      }
      yield w;
    }
  });
}

// ── What it knows by name ──

const wantStr = (v: Json, what: string): string => (typeof v === "string" ? v : fail(what));
const points = (s: string, i: number): number => (/[\ud800-\udfff]/.test(s) ? [...s.slice(0, i)].length : i);
const utf8 = (s: string): string => Array.from(new TextEncoder().encode(s), (b) => String.fromCharCode(b)).join("");
const row = (v: Json, what: string, f: (s: string) => string, sep: string): string => (Array.isArray(v) ? v : fail(`${named(v)} cannot be ${what}-formatted, only an array can be`)).map((x) => (typeof x === "string" ? f(x) : x === null ? "" : typeof x === "object" ? fail(`${named(x)} is not valid in a csv row`) : text(x))).join(sep);
const HTML: Record<string, string> = { "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&#39;", '"': "&quot;" };
const TABS: Record<string, string> = { "\t": "\\t", "\n": "\\n", "\r": "\\r", "\\": "\\\\" };
const FORMATS: Record<string, (v: Json) => string> = {
  "@text": str, "@json": text,
  "@csv": (v) => row(v, "csv", (s) => `"${s.replace(/"/g, '""')}"`, ","),
  "@tsv": (v) => row(v, "tsv", (s) => s.replace(/[\t\n\r\\]/g, (c) => TABS[c]!), "\t"),
  "@html": (v) => str(v).replace(/[<>&'"]/g, (c) => HTML[c]!),
  "@uri": (v) => encodeURIComponent(str(v).replace(/[\ud800-\udfff]/gu, "\ufffd")),
  "@sh": (v) => (Array.isArray(v) ? v : [v]).map((x) => (typeof x === "string" ? `'${x.replace(/'/g, "'\\''")}'` : typeof x === "object" && x !== null ? fail(`${named(x)} can not be escaped for shell`) : text(x))).join(" "),
  "@base64": (v) => btoa(utf8(str(v))),
  "@base64d": (v) => {
    try {
      return new TextDecoder().decode(Uint8Array.from(atob(str(v).replace(/=+$/, "")), (c) => c.charCodeAt(0)));
    } catch {
      return fail(`${named(v)} is not valid base64 data`);
    }
  },
};

/** Every place where it fits, the way jq describes them. */
function hits(v: Json, re: Json, how: Json): Json[] {
  if (Array.isArray(re)) [re, how] = [re[0] ?? null, re[1] ?? null];
  if (typeof v !== "string") return fail(`${named(v)} cannot be matched, as it is not a string`);
  if (typeof re !== "string") return fail(`${named(re)} cannot be matched, as it is not a string`);
  if (how !== null && (typeof how !== "string" || /[^gimnpslx]/.test(how))) return fail(`${str(how)} is not a valid modifier string`);
  const has = (f: string) => (how as string | null)?.includes(f) ?? false;
  let src = re.replace(/\[:(\w+):\]/g, (_, c: string) => ({ alpha: "a-zA-Z", digit: "0-9", alnum: "a-zA-Z0-9", space: "\\s", upper: "A-Z", lower: "a-z", punct: "!-\\/:-@\\[-`{-~", xdigit: "0-9a-fA-F", word: "\\w" })[c] ?? "").replace(/\\A/g, "^").replace(/\\[zZ]/g, "$").replace(/\\h/g, "[0-9a-fA-F]");
  if (has("x")) src = src.replace(/(\\.|\[(?:\\.|[^\]])*\])|\s+|#.*/g, "$1");
  const i = /^\(\?i\)/.test(src), names = [...src.matchAll(/\\.|\[(?:\\.|[^\]])*\]|\((?!\?)|\(\?<(?![=!])([^>]+)>/g)].filter((m) => m[0][0] === "(").map((m) => m[1] ?? null);
  const flags = `gd${has("i") || i ? "i" : ""}${has("p") ? "s" : ""}`;
  let r: RegExp;
  try {
    if (i) src = src.slice(4);
    try {
      r = new RegExp(src, `${flags}u`);
    } catch {
      r = new RegExp(src, flags);
    }
  } catch (e) {
    return fail(`${re} (at offset 0) is not a valid regex: ${(e as Error).message.replace(/^.*: /, "")}`);
  }
  const out: Json[] = [];
  for (const m of v.matchAll(r)) {
    tick();
    if (m[0] === "" && has("n")) continue;
    const part = (n: number): Array<[string, Json]> => (m[n] === undefined ? [["offset", -1], ["length", 0], ["string", null]] : [["offset", points(v, m.indices![n]![0])], ["length", points(m[n], m[n].length)], ["string", m[n]]]);
    out.push(make([...part(0), ["captures", names.map((name, n) => make([...part(n + 1), ["name", name]]))]]));
    if (!has("g")) break;
  }
  return out;
}

function contains(a: Json, b: Json): boolean {
  if (isObj(a) && isObj(b)) return keysOf(b).every((k) => Object.hasOwn(a, k) && typeOf(a[k]!) === typeOf(b[k]!) && contains(a[k]!, b[k]!));
  if (Array.isArray(a) && Array.isArray(b)) return b.every((y) => a.some((x) => typeOf(x) === typeOf(y) && contains(x, y)));
  if (typeof a === "string" && typeof b === "string") return a.includes(b);
  return typeOf(a) === typeOf(b) ? cmp(a, b) === 0 : fail(`${named(a)} and ${named(b)} cannot have their containment checked`);
}
const flat = (v: Json, n: number): Json[] => (Array.isArray(v) ? v : isObj(v) ? pairsOf(v).map(([, x]) => x) : fail(`Cannot iterate over ${named(v)}`)).flatMap((x) => (Array.isArray(x) && n > 0 ? flat(x, n - 1) : [x]));
const arr = (v: Json, what: string): Json[] => (Array.isArray(v) ? v : fail(`${named(v)} cannot be ${what}, as it is not an array`));
const num = (v: Json): number => (typeof v === "number" ? v : fail(`${named(v)} number required`));
const byKey = (v: Json, f: F, e: Env | null, what: string): Array<{ k: Json[]; x: Json }> => arr(v, what).map((x) => ({ k: [...vals(f, x, e)], x }));
const groups = (v: Json, f: F, e: Env | null): Json[][] => {
  const out: Json[][] = [];
  let was: Json[] | null = null;
  for (const { k, x } of byKey(v, f, e, "grouped").sort((a, b) => cmp(a.k, b.k))) {
    if (was && cmp(was, k) === 0) out[out.length - 1]!.push(x);
    else out.push([x]);
    was = k;
  }
  return out;
};
/** One value in, one value out, and the arguments are values as well. */
const PLAIN: Record<string, (v: Json, a: Json, b: Json) => Json> = {
  "null/0": () => null, "true/0": () => true, "false/0": () => false, "nan/0": () => NaN, "infinite/0": () => Infinity, "now/0": () => Date.now() / 1000,
  "not/0": (v) => !truthy(v), "type/0": typeOf, "tostring/0": str, "tojson/0": text, "isnan/0": (v) => Number.isNaN(num(v)), "isinfinite/0": (v) => Math.abs(num(v)) === Infinity,
  "length/0": (v) => (v === null ? 0 : typeof v === "string" ? points(v, v.length) : typeof v === "number" ? Math.abs(v) : typeof v === "boolean" ? fail(`${named(v)} has no length`) : Array.isArray(v) ? v.length : keysOf(v).length),
  "utf8bytelength/0": (v) => utf8(wantStr(v, `${named(v)} only strings have UTF-8 byte length`)).length,
  "keys/0": (v) => (isObj(v) ? [...keysOf(v)].sort() : PLAIN["keys_unsorted/0"]!(v, null, null)),
  "keys_unsorted/0": (v) => (Array.isArray(v) ? v.map((_, i) => i) : isObj(v) ? [...keysOf(v)] : fail(`${named(v)} has no keys`)),
  "has/1": (v, k) => (isObj(v) && typeof k === "string" ? Object.hasOwn(v, k) : Array.isArray(v) && typeof k === "number" ? k >= 0 && k < v.length : fail(`Cannot check whether ${typeOf(v)} has a ${typeOf(k)} key`)),
  "contains/1": contains, "indices/1": indices,
  "index/1": (v, x) => ((indices(v, x) as Json[] | null)?.[0] ?? null), "rindex/1": (v, x) => ((indices(v, x) as Json[] | null)?.slice(-1)[0] ?? null),
  "add/0": (v) => (Array.isArray(v) && v.every((x) => typeof x === "string") && v.length > 0 ? v.join("") : [...each(v, null)].reduce((a: Json, [x]) => SUMS["+"]!(a, x), null)),
  "flatten/0": (v) => flat(v, Infinity), "flatten/1": (v, n) => (num(n) < 0 ? fail("flatten depth must not be negative") : flat(v, num(n))),
  "sort/0": (v) => [...arr(v, "sorted")].sort(cmp), "reverse/0": (v) => (typeof v === "string" ? [...v].reverse().join("") : v === null ? [] : [...arr(v, "reversed")].reverse()),
  "startswith/1": (v, s) => wantStr(v, "startswith() requires string inputs").startsWith(wantStr(s, "startswith() requires string inputs")),
  "endswith/1": (v, s) => wantStr(v, "endswith() requires string inputs").endsWith(wantStr(s, "endswith() requires string inputs")),
  "ltrimstr/1": (v, s) => (typeof v === "string" && typeof s === "string" && v.startsWith(s) ? v.slice(s.length) : v),
  "rtrimstr/1": (v, s) => (typeof v === "string" && typeof s === "string" && s && v.endsWith(s) ? v.slice(0, -s.length) : v),
  "trim/0": (v) => wantStr(v, `${named(v)} cannot be trimmed`).trim(), "ltrim/0": (v) => wantStr(v, `${named(v)} cannot be trimmed`).trimStart(), "rtrim/0": (v) => wantStr(v, `${named(v)} cannot be trimmed`).trimEnd(),
  "split/1": (v, s) => SUMS["/"]!(wantStr(v, "split input and separator must be strings"), wantStr(s, "split input and separator must be strings")),
  "ascii_downcase/0": (v) => wantStr(v, "ascii_downcase input must be a string").replace(/[A-Z]+/g, (s) => s.toLowerCase()),
  "ascii_upcase/0": (v) => wantStr(v, "ascii_upcase input must be a string").replace(/[a-z]+/g, (s) => s.toUpperCase()),
  "explode/0": (v) => [...wantStr(v, `${named(v)} cannot be exploded`)].map((c) => c.codePointAt(0)!),
  "implode/0": (v) => arr(v, "imploded").map((n) => (typeof n === "number" && n >= 0 && n < 0x110000 ? String.fromCodePoint(Math.floor(n)) : fail("Unicode codepoint must be numeric"))).join(""),
  "tonumber/0": (v) => {
    if (typeof v === "number") return v;
    const n = parsed(wantStr(v, `${named(v)} cannot be parsed as a number`));
    return typeof n === "number" ? n : fail(`${named(v)} cannot be parsed as a number`);
  },
  "fromjson/0": (v) => parsed(wantStr(v, `${named(v)} only strings can be parsed`)),
  "error/0": (v) => { throw typeof v === "string" ? new JqFault(v) : new JqFault(v === null ? "null (null) not a string" : `(not a string): ${text(v)}`, v); },
  "error/1": (_, x) => PLAIN["error/0"]!(x, null, null),
  "_match/2": hits, "setpath/2": (v, p, x) => put(v, arr(p, "used as a path"), x), "delpaths/1": (v, l) => cutAll(v, arr(l, "used as paths").map((p) => arr(p, "used as a path"))),
  "to_entries/0": (v) => (isObj(v) ? pairsOf(v) : Array.isArray(v) ? [...v.entries()] : fail(`${named(v)} has no keys`)).map(([k, x]) => make([["key", k], ["value", x]])),
  "from_entries/0": (v) => make([...each(v, null)].map(([x]) => {
    const find = (l: string[]): Json => l.map((k) => get(x, k)).find((y) => y !== null) ?? null;
    return [str(find(["key", "k", "name", "Name", "K", "Key"])), find(["value", "v", "Value", "V"])];
  })),
  "todate/0": (v) => {
    const d = new Date(Math.floor(num(v)) * 1000);
    return Number.isNaN(d.getTime()) ? fail(`${named(v)} is no time at all`) : d.toISOString().replace(".000", "");
  },
  "fromdate/0": (v) => (typeof v === "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(v) ? Date.parse(v) / 1000 : fail(`date "${str(v)}" does not match format "%Y-%m-%dT%H:%M:%SZ"`)),
  "pow/2": (_, a, b) => num(a) ** num(b), "exp10/0": (v) => 10 ** num(v), "exp2/0": (v) => 2 ** num(v), "fabs/0": (v) => Math.abs(num(v)), "round/0": (v) => Math.sign(num(v)) * Math.round(Math.abs(num(v))),
};
for (const f of ["floor", "ceil", "sqrt", "trunc", "log", "log2", "log10", "exp", "sin", "cos", "tan", "asin", "acos", "atan", "sinh", "cosh", "tanh", "cbrt"] as const) PLAIN[`${f}/0`] = (v) => Math[f](num(v));

/** Again and again, first come first served, and on no stack but its own. */
function* spin(v: Json, p: Path, how: (o: Out) => readonly [boolean, Iterable<Out> | null]): Iterable<Out> {
  const stack: Array<Iterator<Out>> = [[[v, p] as Out].values()];
  while (stack.length > 0) {
    const n = stack[stack.length - 1]!.next();
    if (n.done) {
      stack.pop();
      continue;
    }
    tick();
    const [said, more] = how(n.value);
    if (said) yield n.value;
    if (more) stack.push(more[Symbol.iterator]());
  }
}
const test = (f: F, v: Json, e: Env | null): boolean => {
  for (const x of vals(f, v, e)) return truthy(x);
  return false;
};
const everything: F = (v, p) => spin(v, p, ([x, q]) => [true, typeof x === "object" && x !== null ? each(x, q) : null]);
/** These want their arguments raw. */
const RAW: Record<string, (a: F, b: F, c: F) => F> = {
  "empty/0": () => () => [], "env/0": () => (_, p, e) => [[find(e, "$ENV").v, lost(p)]],
  "recurse/0": () => everything, "recurse/1": (f) => (v, p, e) => spin(v, p, ([x, q]) => [true, f(x, q, e)]), "repeat/1": (f) => RAW["recurse/1"]!(f, f, f),
  "while/2": (c, u) => (v, p, e) => spin(v, p, ([x, q]) => (test(c, x, e) ? [true, u(x, q, e)] : [false, null])),
  "until/2": (c, u) => (v, p, e) => spin(v, p, ([x, q]) => (test(c, x, e) ? [true, null] : [false, u(x, q, e)])),
  "select/1": (f) => function* (v, p, e) {
    for (const x of vals(f, v, e)) if (truthy(x)) yield [v, p];
  },
  "path/1": (f) => made((v, e) => pathsOf(f, v, e)),
  "getpath/1": (f) => function* (v, p, e) {
    for (const q of vals(f, v, e)) yield arr(q, "used as a path").reduce((o: Out, k) => step(o[0], o[1], k), [v, p]);
  },
  "range/1": (n) => RAW["range/3"]!(lit(0), n, lit(1)), "range/2": (a, b) => RAW["range/3"]!(a, b, lit(1)),
  "range/3": (a, b, c) => made(function* (v, e) {
    for (const x of vals(a, v, e)) for (const y of vals(b, v, e)) for (const z of vals(c, v, e)) {
      if (typeof x !== "number" || typeof y !== "number" || typeof z !== "number") return fail("Range bounds must be numeric");
      for (let i = x; z > 0 ? i < y : z < 0 && i > y; i += z) tick(), yield i;
    }
  }),
  "first/1": (f) => RAW["limit/2"]!(lit(1), f, f),
  "limit/2": (n, f) => function* (v, p, e) {
    for (const x of vals(n, v, e)) {
      let i = num(x);
      if (i < 0) yield* f(v, p, e);
      else if (i > 0) for (const o of f(v, p, e)) {
        yield o;
        if (--i <= 0) break;
      }
    }
  },
  "isempty/1": (f) => made((v, e) => [[...RAW["first/1"]!(f, f, f)(v, null, e)].length === 0]),
  "sort_by/1": (f) => made((v, e) => [byKey(v, f, e, "sorted").sort((a, b) => cmp(a.k, b.k)).map((x) => x.x)]),
  "group_by/1": (f) => made((v, e) => [groups(v, f, e)]), "unique_by/1": (f) => made((v, e) => [groups(v, f, e).map((g) => g[0]!)]),
  "min_by/1": (f) => made((v, e) => [byKey(v, f, e, "compared").reduce((a: { k: Json[]; x: Json } | null, b) => (a && cmp(b.k, a.k) >= 0 ? a : b), null)?.x ?? null]),
  "max_by/1": (f) => made((v, e) => [byKey(v, f, e, "compared").reduce((a: { k: Json[]; x: Json } | null, b) => (a && cmp(b.k, a.k) < 0 ? a : b), null)?.x ?? null]),
  "sub/3": (re, by, how) => made(function* (v, e) {
    for (const h of vals(how, v, e)) for (const r of vals(re, v, e)) {
      const all = hits(v, r, h) as Obj[], l = [...(v as string)];
      let heads = [""], from = 0;
      for (const m of all) {
        const o = m.offset as number, gap = l.slice(from, o).join(""), caps = make((m.captures as Obj[]).filter((c) => c.name !== null).map((c) => [c.name as string, c.string!]));
        const news = Array.from(vals(by, caps, e), (x) => wantStr(x, `${named("")} and ${named(x)} cannot be added`));
        tick(heads.length * news.length);
        heads = heads.flatMap((a) => news.map((b) => a + gap + b));
        from = o + (m.length as number);
      }
      for (const a of heads) yield a + l.slice(from).join("");
    }
  }),
};

/** And the rest, in its own words. */
const PRELUDE = `
def map(f): [.[] | f]; def map_values(f): .[] |= f; def values: select(. != null); def nulls: select(. == null);
def booleans: select(type == "boolean"); def numbers: select(type == "number"); def strings: select(type == "string"); def arrays: select(type == "array"); def objects: select(type == "object");
def iterables: select(type | . == "array" or . == "object"); def scalars: select(type | . != "array" and . != "object");
def recurse(f; c): recurse(f | select(c)); def paths: path(..) | select(length > 0); def paths(f): . as $d | paths | select(. as $p | $d | getpath($p) | f); def leaf_paths: paths(scalars);
def del(f): delpaths([path(f)]); def with_entries(f): to_entries | map(f) | from_entries; def pick(f): . as $d | reduce path(f) as $p (null; setpath($p; $d | getpath($p)));
def add(f): reduce f as $x (null; . + $x); def min: min_by(.); def max: max_by(.); def unique: unique_by(.); def last(f): reduce f as $x (null; $x);
def any(g; c): isempty(first(g | c | select(.))) | not; def any(f): any(.[]; f); def any: any(.); def all(g; c): isempty(first(g | c | select(. | not))); def all(f): all(.[]; f); def all: all(.);
def first: .[0]; def last: .[-1]; def nth($n): .[$n]; def nth($n; f): if $n < 0 then error("Out of bounds negative array index") else last(limit($n + 1; f)) end;
def in(o): . as $k | o | has($k); def inside(o): . as $x | o | contains($x); def IN(s): any(s == .; .); def IN(a; s): any(a == s; .); def INDEX(s; f): reduce s as $r ({}; .[$r | f | tostring] |= $r); def INDEX(f): INDEX(.[]; f);
def join($s): reduce .[] as $x (null; (if . == null then "" else . + $s end) + ($x | if . == null then "" elif type == "boolean" or type == "number" then tojson else . end)) | if . == null then "" else . end;
def ascii: [.] | implode; def abs: if type == "number" and . < 0 then -. else . end; def toarray: if type == "array" then . else [.] end;
def match($r; $f): _match($r; $f) | .[]; def match($r): match($r; null); def test($r; $f): _match($r; $f) | length > 0; def test($r): test($r; null);
def capture($r; $f): match($r; $f) | [.captures[] | select(.name != null) | {key: .name, value: .string}] | from_entries; def capture($r): capture($r; null);
def scan($r; $f): match($r; "g" + $f) | if (.captures | length) > 0 then [.captures[].string] else .string end; def scan($r): scan($r; null);
def split($r; $f): . as $s | [foreach (match($r; "g" + $f), null) as $m ([0]; if $m then [$m.offset + $m.length, $s[.[0]:$m.offset]] else [0, $s[.[0]:]] end; .[1])]; def splits($r; $f): split($r; $f) | .[]; def splits($r): splits($r; null);
def sub(r; s): sub(r; s; null); def gsub(r; s; $f): sub(r; s; "g" + $f); def gsub(r; s): gsub(r; s; null);
def transpose: . as $l | [range(map(length) | max // 0) as $j | [range($l | length) as $i | $l[$i][$j]]];
def combinations: if length == 0 then [] else .[0][] as $x | (.[1:] | combinations) as $w | [$x] + $w end; def combinations(n): . as $d | [range(n)] | map($d) | combinations;
def walk(f): def w: if type == "object" then map_values(w) elif type == "array" then map(w) else . end | f; w;
`;
const ROOT = new Map<string, Env>();

// ── Reading a filter ──

const TOKEN = /(?:\s+|#[^\n]*)*(\?\/\/|\/\/=|\/\/|[|+\-*/%!=<>]=|\.\.|(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?|\.[A-Za-z_]\w*|\$?[A-Za-z_]\w*|@\w+|[^]|$)/y;
const LEVELS = [["//"], ["=", "|=", "+=", "-=", "*=", "/=", "%=", "//="], ["or"], ["and"], ["==", "!=", "<", "<=", ">", ">="], ["+", "-"], ["*", "/", "%"]];
const WORD = /^[A-Za-z_]\w*$/;
const RESERVED = new Set(["def", "if", "then", "elif", "else", "end", "as", "reduce", "foreach", "try", "catch", "and", "or", "__loc__"]);

function find(e: Env | null, k: string): Env {
  while (e && e.k !== k) e = e.up;
  return e!;
}
const bind = (up: Env | null, k: string, v: Json): Env => ({ up, k, v, fn: null });

function call(fn: Fn, args: F[], v: Json, p: Path, e: Env | null): Iterable<Out> {
  tick();
  if (args.length === 0) return fn.body(v, p, fn.env);
  const from = function* (i: number, env: Env | null): Iterable<Out> {
    if (i === args.length) return yield* fn.body(v, p, env);
    const k = fn.params[i]!, arg = args[i]!;
    if (k[0] !== "$") yield* from(i + 1, { up: env, k: `${k}/0`, v: null, fn: { params: [], body: arg, env: e } });
    else for (const x of vals(arg, v, e)) yield* from(i + 1, bind({ up: env, k: `${k.slice(1)}/0`, v: null, fn: { params: [], body: lit(x), env: null } }, k, x));
  };
  return from(0, fn.env);
}

type Pattern = (x: Json, e: Env | null) => Iterable<Env | null>;

/** `names`: what has one already. Comes back with a way to read the whole, and one to read nothing but definitions. */
function reader(src: string, names: string[]): { whole(): F; defs(): void } {
  let tok = "", pos = 0;
  const next = (): string => {
    const was = tok;
    TOKEN.lastIndex = pos;
    tok = TOKEN.exec(src)![1]!;
    pos = TOKEN.lastIndex;
    return was;
  };
  const where = () => `at <top-level>, line ${src.slice(0, pos).split("\n").length}`;
  const wrong = (t = tok): never => fail(`syntax error, unexpected ${t ? `'${t}'` : "end of filter"} ${where()}`);
  const eat = (t: string): boolean => tok === t && (next(), true);
  const need = (t: string) => void (eat(t) || wrong());
  /** One or more, with something in between. */
  const row = <T>(one: () => T, sep: string, end: string): T[] => {
    const all = [one()];
    while (eat(sep)) all.push(one());
    need(end);
    return all;
  };
  /** Runs `f`, and forgets the names it brought. */
  const scoped = <T>(f: () => T): T => {
    const n = names.length, x = f();
    names.length = n;
    return x;
  };

  const def = (): ((e: Env | null) => Env) => {
    need("def");
    const name = next(), params = eat("(") ? row(next, ";", ")") : [], k = `${name}/${params.length}`;
    need(":");
    if (![name, ...params.map((p) => p.replace("$", ""))].every((w) => WORD.test(w))) wrong();
    names.push(k);
    const body = scoped(() => {
      for (const p of params) names.push(p, `${p.replace("$", "")}/0`);
      return pipe();
    });
    need(";");
    return (e) => {
      const fn: Fn = { params, body, env: null };
      return (fn.env = { up: e, k, v: null, fn });
    };
  };
  const then = (a: F, b: F): F => function* (v, p, e) {
    for (const [x, q] of a(v, p, e)) yield* b(x, q, e);
  };
  const pipe = (): F => {
    if (tok === "def") return scoped(() => {
      const d = def(), body = pipe();
      return (v, p, e) => body(v, p, d(e));
    });
    const all = [sums(0)];
    while (eat(",")) all.push(sums(0));
    const a: F = all.length === 1 ? all[0]! : function* (v, p, e) {
      for (const f of all) yield* f(v, p, e);
    };
    return eat("|") ? then(a, pipe()) : a;
  };
  const sums = (n: number): F => {
    if (n === LEVELS.length) return term(true);
    let a = sums(n + 1);
    while (LEVELS[n]!.includes(tok)) {
      a = binary(next(), a, sums(n === 0 ? 0 : n + 1));
      if ((n === 1 || n === 4) && LEVELS[n]!.includes(tok)) wrong();
    }
    return a;
  };

  /** Something, and all that hangs on it. `as` does not belong to it after `reduce`. */
  const term = (as: boolean): F => {
    if (eat("-")) {
      const f = term(as);
      return made(function* (v, e) {
        for (const x of vals(f, v, e)) yield typeof x === "number" ? -x : fail(`${named(x)} cannot be negated`);
      });
    }
    let t = atom();
    for (;;) {
      if (/^\.[A-Za-z_]/.test(tok)) t = at(t, lit(next().slice(1)));
      else if (eat("?")) t = attempt(t, null);
      else if (tok === "." && src[pos] === '"') next(), (t = at(t, string(str)));
      else if (tok === "." && src[pos] === "[") next();
      else if (eat("[")) t = inside(t);
      else if (as && eat("as")) return scoped(() => {
        const from = t, to = pattern();
        need("|");
        const body = pipe();
        return function* (v, p, e) {
          for (const x of vals(from, v, e)) for (const env of to(x, e)) yield* body(v, p, env);
        };
      });
      else return t;
    }
  };
  /** What stands in the brackets after something. */
  const inside = (t: F): F => {
    if (eat("]")) return function* (v, p, e) {
      for (const [x, q] of t(v, p, e)) yield* each(x, q);
    };
    const a = tok === ":" ? lit(null) : pipe();
    if (eat("]")) return at(t, a);
    need(":");
    const b = tok === "]" ? lit(null) : pipe();
    need("]");
    return at(t, made(function* (v, e) {
      for (const y of vals(b, v, e)) for (const x of vals(a, v, e)) yield make([["start", x], ["end", y]]);
    }));
  };

  const pattern = (): Pattern => {
    const t = next();
    if (/^\$\w/.test(t)) return names.push(t), (x, e) => [bind(e, t, x)];
    let i = 0;
    const part = (): { key: F; name: string | null; to: Pattern | null } => {
      if (t === "[") return { key: lit(i++), name: null, to: pattern() };
      const word = tok, name = word[0] === "$" ? word : null;
      if (name) names.push(name);
      const key = word === '"' || word === "(" ? atom() : WORD.test(word.replace("$", "")) ? lit(next().replace("$", "")) : wrong();
      return { key, name, to: tok === ":" ? (next(), pattern()) : name ? null : wrong() };
    };
    const parts = t === "[" ? row(part, ",", "]") : t === "{" ? row(part, ",", "}") : wrong(t);
    const go = function* (x: Json, e: Env | null, n: number): Iterable<Env | null> {
      const p = parts[n];
      if (!p) return yield e;
      for (const k of vals(p.key, x, e)) {
        const y = get(x, k), env = p.name ? bind(e, p.name, y) : e;
        for (const more of p.to ? p.to(y, env) : [env]) yield* go(x, more, n + 1);
      }
    };
    return (x, e) => go(x, e, 0);
  };

  /** From the quote to the other one, with the holes filled in by `how`. */
  const string = (how: (v: Json) => string): F => {
    const parts: Array<string | F> = [];
    let raw = "", i = pos;
    const flush = () => {
      try {
        parts.push(JSON.parse(`"${raw.replace(/\n/g, "\\n").replace(/\t/g, "\\t")}"`) as string);
      } catch {
        fail(`syntax error, invalid escape in a string ${where()}`);
      }
      raw = "";
    };
    for (; src[i] !== '"'; i++) {
      if (i >= src.length) fail(`syntax error, unterminated string literal ${where()}`);
      if (src[i] !== "\\") raw += src[i]!;
      else if (src[++i] !== "(") raw += `\\${src[i] ?? ""}`;
      else {
        flush();
        pos = i + 1;
        next();
        parts.push(scoped(pipe));
        if (tok !== ")") wrong();
        i = pos - 1;
      }
    }
    flush();
    pos = i + 1;
    next();
    const go = function* (v: Json, e: Env | null, n: number, tail: string): Iterable<string> {
      const part = parts[n];
      if (part === undefined) yield tail;
      else if (typeof part === "string") yield* go(v, e, n - 1, part + tail);
      else for (const x of vals(part, v, e)) yield* go(v, e, n - 1, how(x) + tail);
    };
    return parts.length === 1 ? lit(parts[0] as string) : made((v, e) => go(v, e, parts.length - 1, ""));
  };

  const pair = (): [F, F] => {
    const word = tok, name = WORD.test(word), free = word === '"' || word === "(" || word[0] === "@";
    const value = word[0] === "$" ? atom() : null, key = free ? atom() : name || value ? lit(name ? next() : word.slice(1)) : wrong();
    if (value || (word !== "(" && tok !== ":")) return [key, value ?? at(self, key)];
    need(":");
    let f = sums(0);
    while (eat("|")) f = then(f, sums(0));
    return [key, f];
  };
  const object = (): F => {
    const parts = eat("}") ? [] : row(pair, ",", "}");
    const go = function* (v: Json, e: Env | null, i: number, pairs: Array<[string, Json]>): Iterable<Json> {
      const part = parts[i];
      if (!part) return yield make(pairs);
      for (const k of vals(part[0], v, e)) for (const x of vals(part[1], v, e)) yield* go(v, e, i + 1, [...pairs, [typeof k === "string" ? k : fail(`Cannot use ${named(k)} as object key`), x]]);
    };
    return made((v, e) => go(v, e, 0, []));
  };
  const choice = (): F => {
    const c = pipe();
    need("then");
    const yes = pipe(), more = eat("elif"), no = more ? choice() : eat("else") ? pipe() : self;
    if (!more) need("end");
    return function* (v, p, e) {
      for (const x of vals(c, v, e)) yield* (truthy(x) ? yes : no)(v, p, e);
    };
  };
  const fold = (once: boolean): F => scoped(() => {
    const from = term(false), n = names.length;
    need("as");
    const to = pattern(), brought = names.splice(n);
    need("(");
    const init = pipe();
    need(";");
    names.push(...brought);
    const update = pipe(), extract = !once && eat(";") ? pipe() : self;
    need(")");
    return function* (v, p, e) {
      for (let s of init(v, p, e)) {
        for (const x of vals(from, v, e)) for (const env of to(x, e)) {
          tick();
          let last: Out = [null, lost(p)];
          for (const o of update(s[0], s[1], env)) {
            last = o;
            if (!once) yield* extract(o[0], o[1], env);
          }
          s = last;
        }
        if (once) yield s;
      }
    };
  });
  const label = (name: string): F => scoped(() => {
    need("|");
    names.push(name);
    const body = pipe();
    return function* (v, p, e) {
      const here = bind(e, name, null);
      try {
        yield* body(v, p, here);
      } catch (x) {
        if (!(x instanceof Break) || x.to !== here) throw x;
      }
    };
  });

  const atom = (): F => {
    if (tok === '"') return string(str);
    const t = next();
    if (t === ".") return tok === '"' ? at(self, atom()) : self;
    if (t === "..") return everything;
    if (/^\.?\d/.test(t)) return lit(Number(t));
    if (/^\.\w/.test(t)) return at(self, lit(t.slice(1)));
    if (/^@\w/.test(t)) {
      const how = FORMATS[t] ?? fail(`${t.slice(1)} is not a valid format ${where()}`);
      return tok === '"' ? string(how) : made((v) => [how(v)]);
    }
    if (/^\$\w/.test(t)) return names.includes(t) ? made((_, e) => [find(e, t).v]) : fail(`${t} is not defined ${where()}`);
    if (t === "(" || t === "[") {
      if (t === "[" && eat("]")) return lit([]);
      const f = scoped(pipe);
      need(t === "(" ? ")" : "]");
      return t === "(" ? f : made((v, e) => [[...vals(f, v, e)]]);
    }
    if (t === "{") return object();
    if (t === "if") return choice();
    if (t === "try") {
      const body = term(false);
      return attempt(body, eat("catch") ? term(false) : null);
    }
    if (t === "reduce" || t === "foreach") return fold(t === "reduce");
    if (!WORD.test(t) || RESERVED.has(t)) return wrong(t);
    if ((t === "label" || t === "break") && tok[0] === "$") {
      const name = `*${next()}`;
      if (t === "label") return label(name);
      return names.includes(name) ? (_, _p, e) => { throw new Break(find(e, name)); } : fail(`$*label-${name.slice(2)} is not defined ${where()}`);
    }
    const args = eat("(") ? row(() => scoped(pipe), ";", ")") : [], k = `${t}/${args.length}`;
    if (names.includes(k)) return (v, p, e) => call(find(e, k).fn!, args, v, p, e);
    const raw = RAW[k], plain = PLAIN[k], [a = self, b = self, c = self] = args;
    if (raw) return raw(a, b, c);
    if (plain) return made(function* (v, e) {
      for (const y of args.length > 1 ? vals(b, v, e) : [null]) for (const x of args.length > 0 ? vals(a, v, e) : [null]) yield plain(v, x, y);
    });
    const { fn } = ROOT.get(k) ?? fail(`${k} is not defined ${where()}`);
    return (v, p, e) => call(fn!, args, v, p, e);
  };

  next();
  return {
    whole() {
      const f = tok ? pipe() : self;
      return tok ? wrong() : f;
    },
    defs() {
      while (tok) {
        const node = scoped(def)(null);
        ROOT.set(node.k, node);
      }
    },
  };
}

/** Reads the filter, and complains at once if it cannot. What comes back runs it. */
export function compile(filter: string, vars: Record<string, Json>): (input: Json) => Iterable<Json> {
  if (ROOT.size === 0) reader(PRELUDE, []).defs();
  let env = bind(null, "$ENV", {});
  for (const [k, v] of Object.entries(vars)) env = bind(env, `$${k}`, v);
  const f = reader(filter, ["$ENV", ...Object.keys(vars).map((k) => `$${k}`)]).whole();
  return function* (input) {
    left = STEPS;
    try {
      yield* vals(f, input, env);
    } catch (e) {
      if (e instanceof RangeError) throw new JqFault("stack overflow. It is turtles all the way down");
      throw e instanceof Break ? new JqFault("break") : e;
    }
  };
}

export const jq = (filter: string, input: Json, vars: Record<string, Json>): Iterable<Json> => compile(filter, vars)(input);
