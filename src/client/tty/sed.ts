/** The stream editor (`sed.ts`). It reads a line, does as it is told, and forgets the line. All but the files: no `r`, no `w`. */
import { hits, source } from "./re";

export class SedFault extends Error {}

/** `n`: a line, or how many. `every`: the second half of `first~step`. A `re` of null is whichever was used last. */
interface Addr { kind: "line" | "last" | "re" | "step" | "plus" | "times"; n: number; every: number; re: RegExp | null }
/** A piece of what is put in instead: letters, a group, or a change of voice. */
type Part = string | number | { turn: string };
interface Cmd { name: string; from?: Addr; to?: Addr; not: boolean; on: boolean; till: number; text: string; jump: number; re: RegExp | null; parts: Part[]; nth: number; all: boolean; print: boolean }

const STEPS = 5_000_000, MOST = 2_000_000;
const LETTERS: Readonly<Record<string, string>> = { n: "\n", t: "\t", r: "\r", f: "\f", v: "\v", a: "\x07" };

function parse(script: string, extended: boolean): Cmd[] {
  const cmds: Cmd[] = [], open: number[] = [], labels = new Map<string, number>(), jumps: Array<[Cmd, string]> = [];
  let i = 0;
  const bad = (why: string): never => {
    throw new SedFault(`-e expression #1, char ${Math.min(i, script.length)}: ${why}`);
  };
  const skip = (what: RegExp) => {
    while (i < script.length && what.test(script[i]!)) i++;
  };
  const digits = (): number | null => {
    const m = /^\d+/.exec(script.slice(i, i + 12));
    if (m) i += m[0].length;
    return m && Number(m[0]);
  };
  /** Up to the next `end`. With a backslash in front, that is a letter like any other. */
  const upto = (end: string, regex: boolean, why: string): string => {
    for (let out = ""; ; ) {
      const c = script[i++];
      if (c === undefined || c === "\n") return bad(why);
      if (c === end) return out;
      const set = regex && c === "[" ? /^\[\^?\]?(?:\[[:.=][^\]\n]*\]|[^\]\n])*\]/.exec(script.slice(i - 1)) : null;
      if (set) {
        out += set[0];
        i += set[0].length - 1;
      } else if (c === "\\") {
        const e = script[i++] ?? bad(why);
        out += e === end && (regex || e !== "&") ? e : c + e;
      } else out += c;
    }
  };
  const regex = (text: string, flags: string): RegExp | null => {
    if (text === "") return null;
    try {
      return new RegExp(source(text, extended), `g${flags}`);
    } catch (e) {
      return e instanceof SyntaxError ? bad("Invalid preceding regular expression") : bad((e as Error).message);
    }
  };
  const addr = (second: boolean): Addr | undefined => {
    const c = script[i], is = (kind: Addr["kind"], n = 0, every = 0, re: RegExp | null = null): Addr => ({ kind, n, every, re });
    if (c === "$") return i++, is("last");
    if (second && (c === "+" || c === "~")) {
      i++;
      return is(c === "+" ? "plus" : "times", digits() ?? bad("expected a number"));
    }
    if (c === "/" || c === "\\") {
      i += c === "/" ? 1 : 2;
      const text = upto(script[i - 1] ?? "/", true, "unterminated address regex");
      let flags = "";
      for (; /[IM]/.test(script[i] ?? ""); i++) flags += script[i] === "I" ? "i" : "m";
      return is("re", 0, 0, regex(text, [...new Set(flags)].join("")));
    }
    const n = digits();
    if (n === null) return undefined;
    if (second || script[i] !== "~") return is("line", n);
    i++;
    return is("step", n, digits() ?? 0);
  };
  const parts = (text: string): Part[] => {
    const out: Part[] = [];
    for (const m of text.matchAll(/\\x([0-9A-Fa-f]{1,2})|\\([^])|&|[^\\&]+/g)) {
      const e = m[2];
      if (m[1]) out.push(String.fromCharCode(parseInt(m[1], 16)));
      else if (e === undefined) out.push(m[0] === "&" ? 0 : m[0]);
      else out.push(/\d/.test(e) ? Number(e) : /[ULEul]/.test(e) ? { turn: e } : (LETTERS[e] ?? e));
    }
    return out;
  };
  const lines = (): string => {
    skip(/[ \t]/);
    if (script[i] === "\\") {
      i++;
      const m = /^[ \t]*\n/.exec(script.slice(i));
      if (m) i += m[0].length;
    } else if (i >= script.length || script[i] === "\n") return bad("expected \\ after `a', `c' or `i'");
    let out = "";
    for (; i < script.length && script[i] !== "\n"; i++) out += script[i] !== "\\" ? script[i] : (LETTERS[script[++i] ?? ""] ?? script[i] ?? "");
    return out;
  };

  for (;;) {
    skip(/[\s;]/);
    if (i >= script.length) break;
    if (script[i] === "#") {
      skip(/[^\n]/);
      continue;
    }
    const c: Cmd = { name: "", not: false, on: false, till: 0, text: "", jump: 0, re: null, parts: [], nth: 1, all: false, print: false };
    c.from = addr(false);
    skip(/[ \t]/);
    if (c.from && script[i] === ",") {
      i++;
      skip(/[ \t]/);
      c.to = addr(true) ?? bad("unexpected `,'");
    }
    if (c.from?.kind === "line" && c.from.n === 0) {
      if (c.to?.kind !== "re") bad("invalid usage of line address 0");
      c.on = true;
    }
    skip(/[ \t]/);
    if (script[i] === "!") {
      c.not = true;
      i++;
      skip(/[ \t]/);
      if (script[i] === "!") bad("multiple `!'s");
    }
    const name = (c.name = script[i++] ?? bad("missing command"));
    if (name === "}") {
      if (c.from) bad("} doesn't want any addresses");
      cmds[open.pop() ?? bad("unexpected `}'")]!.jump = cmds.length;
    } else if (name === "{") {
      open.push(cmds.length);
      cmds.push(c);
      continue;
    } else if (name === ":") {
      if (c.from) bad(": doesn't want any addresses");
      skip(/[ \t]/);
      const label = /^[^\s;]*/.exec(script.slice(i))![0];
      if (!label) bad("\":\" lacks a label");
      i += label.length;
      labels.set(label, cmds.length);
    } else if (/[btT]/.test(name)) {
      skip(/[ \t]/);
      const label = /^[^\s;}]*/.exec(script.slice(i))![0];
      i += label.length;
      jumps.push([c, label]);
    } else if (/[aic]/.test(name)) {
      c.text = lines();
    } else if (name === "s") {
      const why = "unterminated `s' command", end = script[i++] ?? bad(why), what = upto(end, true, why);
      // A new line may stand in the second half, if there is a backslash in front of it
      c.parts = parts(upto(end, false, why));
      let flags = "";
      for (; /[gpiImM\d]/.test(script[i] ?? ""); i++) {
        const f = script[i]!, n = digits();
        if (n !== null) {
          c.nth = n || bad("number option to `s' command may not be zero");
          i--;
        } else if (f === "g") c.all = true;
        else if (f === "p") c.print = true;
        else if (!flags.includes(f.toLowerCase())) flags += f.toLowerCase();
      }
      if (/[^\s;}#]/.test(script[i] ?? "")) bad("unknown option to `s'");
      c.re = regex(what, flags);
      const most = Math.max(0, ...c.parts.map((p) => (typeof p === "number" ? p : 0)));
      if (c.re && most >= new RegExp(`${c.re.source}|`).exec("")!.length) bad(`invalid reference \\${most} on \`s' command's RHS`);
    } else if (name === "y") {
      const why = "unterminated `y' command", end = script[i++] ?? bad(why);
      const [a, b] = [upto(end, false, why), upto(end, false, why)].map((t) => t.replace(/\\([^])/g, (all, e: string) => (e === "\\" || e === "&" ? e : (LETTERS[e] ?? all))));
      if (a!.length !== b!.length) bad("strings for `y' command are different lengths");
      c.parts = [a!, b!];
    } else if (/[qQ]/.test(name)) {
      skip(/[ \t]/);
      digits();
    } else if (!/[dDpPnN=hHgGxz]/.test(name)) bad(`unknown command: \`${name}'`);
    if (!/[}:]/.test(name)) cmds.push(c);
    skip(/[ \t]/);
    if (!/[\n;}#]/.test(script[i] ?? ";")) {
      i++;
      bad("extra characters after command");
    }
  }
  i = 0;
  if (open.length > 0) bad("unmatched `{'");
  for (const [c, label] of jumps) {
    const to = label ? labels.get(label) : cmds.length;
    if (to === undefined) throw new SedFault(`can't find label for jump to \`${label}'`);
    c.jump = to;
  }
  return cmds;
}

/** `& \1` and the letters between them, in whatever voice was asked for. */
function fill(parts: readonly Part[], m: RegExpExecArray): string {
  let out = "", voice = "", once = "";
  for (const p of parts) {
    if (typeof p === "object") {
      if (/[ul]/.test(p.turn)) once = p.turn;
      else voice = p.turn;
      continue;
    }
    let t = typeof p === "string" ? p : (m[p] ?? "");
    if (!t) continue;
    if (voice === "U") t = t.toUpperCase();
    if (voice === "L") t = t.toLowerCase();
    if (once) t = (once === "u" ? t[0]!.toUpperCase() : t[0]!.toLowerCase()) + t.slice(1);
    once = "";
    out += t;
  }
  return out;
}

export function sed(script: string, text: string, o: { quiet: boolean; extended: boolean }): string {
  const cmds = parse(script, o.extended), quiet = o.quiet || /^#n(?:\n|$)/.test(script);
  const lines = text === "" ? [] : text.replace(/\n$/, "").split("\n"), whole = text.endsWith("\n");
  let out = "", owed = false, space = "", hold = "", line = 0, left = STEPS, swapped = false, ended = true, kept = true, last: RegExp | null = null, later: string[] = [];
  const put = (t: string, ends = true) => {
    out += (owed ? "\n" : "") + t + (ends ? "\n" : "");
    owed = !ends;
  };
  /** The last line may have come without its end, and leaves without it, by way of the other buffer if need be. */
  const show = () => put(space, ended);
  const flush = () => {
    for (const t of later) put(t);
    later = [];
  };
  const known = (re: RegExp | null): RegExp => {
    last = re ?? last;
    if (!last) throw new SedFault("-e expression #1, char 0: no previous regular expression");
    last.lastIndex = 0;
    return last;
  };
  const here = (a: Addr): boolean => (a.kind === "last" ? line === lines.length : a.kind === "re" ? known(a.re).test(space) : a.kind === "step" && a.every > 0 ? line >= a.n && (line - a.n) % a.every === 0 : line === a.n);
  const chosen = (c: Cmd): boolean => {
    const { from, to } = c;
    if (!from || !to) return !from || here(from);
    if (c.on) {
      if (to.kind === "re" || to.kind === "last") c.on = !here(to);
      else {
        c.on = line < c.till;
        return line <= c.till;
      }
      return true;
    }
    if (!here(from)) return false;
    c.till = to.kind === "plus" ? line + to.n : to.kind === "times" ? Math.ceil(line / (to.n || 1)) * (to.n || 1) : to.n;
    c.on = to.kind === "re" || (to.kind === "last" ? line < lines.length : line < c.till);
    return true;
  };
  const next = (): string => {
    swapped = false;
    ended = whole || line + 1 < lines.length;
    return lines[line++]!;
  };
  /** One line, from the top. What is to be done with it afterwards. */
  const cycle = (): "show" | "drop" | "again" | "quit" | "leave" => {
    for (let at = 0; at < cmds.length; ) {
      const c = cmds[at++]!;
      // Long lines take longer. Nobody should have to wait for `:a;ba`
      left -= 1 + ((space.length + hold.length) >> (c.name === "s" ? 5 : 8));
      if (left < 0 || space.length + hold.length > MOST || out.length > 2 * MOST) throw new SedFault("that goes round and round, and has been stopped");
      if (chosen(c) === c.not) {
        if (c.name === "{") at = c.jump;
        continue;
      }
      switch (c.name) {
        case "s": {
          let done = "", from = 0, n = 0, did = false;
          for (const m of hits(known(c.re), space)) {
            if (++n < c.nth) continue;
            done += space.slice(from, m.index) + fill(c.parts, m);
            from = m.index + m[0].length;
            did = true;
            if (!c.all) break;
          }
          if (!did) break;
          space = done + space.slice(from);
          swapped = true;
          if (c.print) show();
          break;
        }
        case "y": space = [...space].map((ch) => (c.parts[1] as string)[(c.parts[0] as string).indexOf(ch)] ?? ch).join(""); break;
        case "d": return "drop";
        case "D":
          if (!space.includes("\n")) return "drop";
          space = space.slice(space.indexOf("\n") + 1);
          return "again";
        case "p": show(); break;
        case "P": put(space.split("\n", 1)[0]!); break;
        case "n":
        case "N":
          if (line >= lines.length) return "quit";
          if (c.name === "n" && !quiet) show();
          flush();
          space = c.name === "n" ? next() : `${space}\n${next()}`;
          break;
        case "q": return "quit";
        case "Q": return "leave";
        case "=": put(String(line)); break;
        case "a": later.push(c.text); break;
        case "i": put(c.text); break;
        case "c":
          if (!c.on || c.not) put(c.text);
          return "drop";
        case "h":
        case "H": [hold, kept] = [c.name === "h" ? space : `${hold}\n${space}`, ended]; break;
        case "g":
        case "G": [space, ended] = [c.name === "g" ? hold : `${space}\n${hold}`, kept]; break;
        case "x": [space, hold, ended, kept] = [hold, space, kept, ended]; break;
        case "z": space = ""; break;
        case "b": at = c.jump; break;
        case "t":
        case "T":
          if (swapped === (c.name === "t")) at = c.jump;
          swapped = false;
          break;
      }
    }
    return "show";
  };
  for (let how = ""; how === "again" || line < lines.length; ) {
    if (how !== "again") space = next();
    how = cycle();
    if (how === "leave") break;
    if (!quiet && (how === "show" || how === "quit")) show();
    flush();
    if (how === "quit") break;
  }
  return out;
}
