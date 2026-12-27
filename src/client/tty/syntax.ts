/** What was typed, taken apart (`syntax.ts`). As much of a shell's grammar as people use without looking it up, and some that they look up every time. */
export interface Part {
  text: string;
  /** Quoted: spaces and stars in it mean nothing. */
  quoted: boolean;
  /** Dollars in it mean something. */
  live: boolean;
  /** Not text at all: what this prints is put into a file, and this is the file. */
  from?: boolean;
}
export type Word = Part[];
export interface Redirect {
  op: ">" | ">>" | "<" | "<<" | "<<<" | "2>" | "2>>" | "2>&1" | ">&2" | "&>" | "&>>";
  to: Word;
}
export type Then = ";" | "&&" | "||" | "&";
export type Node =
  | { t: "cmd"; words: Word[]; redirects: Redirect[]; lists: List[] }
  | { t: "pipe"; parts: Node[]; not: boolean }
  | { t: "list"; items: Array<{ node: Node; then: Then; text: string }> }
  | { t: "for"; name: string; words: Word[] | null; body: Node }
  | { t: "count"; from: string; test: string; step: string; body: Node }
  | { t: "while"; test: Node; until: boolean; body: Node }
  | { t: "if"; test: Node; yes: Node; no: Node | null }
  | { t: "case"; word: Word; arms: Array<{ like: Word[]; body: Node | null }> }
  | { t: "let"; sum: string }
  | { t: "is"; words: Word[] }
  | { t: "def"; name: string; body: Node }
  | { t: "to"; body: Node; redirects: Redirect[] }
  | { t: "sub"; body: Node };
/** `name=(one two)`. */
export interface List {
  name: string;
  words: Word[];
  more: boolean;
}

export class SyntaxFault extends Error {}
/** Nothing wrong with it so far. It only is not over. */
export class Unfinished extends SyntaxFault {}

type Token = ({ op: string } | { word: Word } | { sum: string }) & { from: number; to: number };
const OPS = ["2>&1", "1>&2", "&>>", "2>>", "1>>", "<<<", "<<-", ">&2", ";;", "&>", ">>", "&&", "||", "2>", "1>", "|&", ">|", "<<", "|", ";", "&", ">", "<", "(", ")", "\n"];
const SAME: Readonly<Record<string, string>> = { "1>": ">", "1>>": ">>", ">|": ">", "1>&2": ">&2", "<<-": "<<" };
const REDIRECTS: ReadonlySet<string> = new Set([">", ">>", "<", "<<", "<<<", "2>", "2>>", "2>&1", ">&2", "&>", "&>>"]);
/** After these another command begins. */
const OPENERS: ReadonlySet<string> = new Set(["if", "then", "else", "elif", "while", "until", "do", "for", "!", "{", "time"]);

const plain = (t: Token | undefined): string | null => (t && "word" in t && t.word.length === 1 && !t.word[0]!.quoted ? t.word[0]!.text : null);

export function tokens(line: string): Token[] {
  const out: Token[] = [];
  let word: Word | null = null, from = 0;
  const add = (text: string, quoted: boolean, live: boolean) => {
    word ??= [];
    const last = word[word.length - 1];
    if (last && last.quoted === quoted && last.live === live && !last.from) last.text += text;
    else word.push({ text, quoted, live });
  };
  /** Inside `[[`, where nothing means what it means elsewhere. */
  let square = false;
  /** Those whose text begins on the next line. */
  const waiting: Array<{ at: number; tabs: boolean }> = [];
  const flush = (to: number) => {
    if (word) {
      const first = begins();
      out.push({ word, from, to });
      const w = plain(out[out.length - 1]);
      if (w === "[[" && first) square = true;
      else if (w === "]]") square = false;
    }
    word = null;
  };
  const begins = (): boolean => {
    const t = out[out.length - 1];
    return !t || ("op" in t ? !REDIRECTS.has(t.op) && t.op !== ")" : OPENERS.has(plain(t) ?? ""));
  };
  for (let i = 0; i < line.length; ) {
    const c = line[i]!;
    if (!word) from = i;
    if (c === " " || c === "\t" || (square && c === "\n")) {
      flush(i);
      i++;
      continue;
    }
    if (c === "#" && !word) {
      while (i < line.length && line[i] !== "\n") i++;
      continue;
    }
    if (c === "\\") {
      if (line[i + 1] === undefined) throw new Unfinished("unexpected end of file");
      if (line[i + 1] !== "\n") add(line[i + 1]!, true, false);
      i += 2;
      continue;
    }
    if (c === "'") {
      const end = line.indexOf("'", i + 1);
      if (end < 0) throw new Unfinished("unexpected EOF while looking for matching `''");
      add(line.slice(i + 1, end), true, false);
      i = end + 1;
      continue;
    }
    if (c === "$" && line[i + 1] === "'") {
      let end = i + 2;
      while (end < line.length && line[end] !== "'") end += line[end] === "\\" ? 2 : 1;
      if (end >= line.length) throw new Unfinished("unexpected EOF while looking for matching `''");
      add(escaped(line.slice(i + 2, end)), true, false);
      i = end + 1;
      continue;
    }
    if (c === '"') {
      add("", true, true);
      i = quoted(line, i + 1, '"', add);
      continue;
    }
    if (c === "$" && (line[i + 1] === "(" || line[i + 1] === "{")) {
      const end = close(line, i + 1);
      add(line.slice(i, end + 1), false, true);
      i = end + 1;
      continue;
    }
    if (c === "`") {
      const end = line.indexOf("`", i + 1);
      if (end < 0) throw new Unfinished("unexpected EOF while looking for matching ``'");
      add(`$(${line.slice(i + 1, end)})`, false, true);
      i = end + 1;
      continue;
    }
    // It is not over before the second bracket
    if (square && ";&|)".includes(c) && (word as Word | null)?.length === 1 && word![0]!.text === "]]") flush(i);
    if (square) {
      add(c, false, true);
      i++;
      continue;
    }
    if (c === "<" && line[i + 1] === "(" && !word) {
      const end = close(line, i + 1);
      word = [{ text: line.slice(i + 2, end), quoted: false, live: false, from: true }];
      i = end + 1;
      continue;
    }
    if (c === "(" && line[i + 1] === "(" && !word && begins()) {
      const end = close(line, i);
      if (line[end - 1] === ")") {
        out.push({ sum: line.slice(i + 2, end - 1), from: i, to: end + 1 });
        i = end + 1;
        continue;
      }
    }
    // "2>" is only one if the 2 stands alone
    const op = OPS.find((o) => line.startsWith(o, i) && !(/^\d/.test(o) && word));
    if (op) {
      flush(i);
      if (op === "<<" || op === "<<-") waiting.push({ at: out.length, tabs: op === "<<-" });
      out.push({ op: SAME[op] ?? op, from: i, to: i + op.length });
      i += op.length;
      if (op === "\n") i = letters(line, i, out, waiting);
      continue;
    }
    add(c, false, true);
    i++;
  }
  flush(line.length);
  if (square) throw new Unfinished("unexpected EOF while looking for `]]'");
  if (waiting.length > 0) throw new Unfinished("here-document delimited by end-of-file");
  return out;
}

/** Up to `end`, the way things are in double quotes. Returns where it goes on. */
function quoted(line: string, i: number, end: string, add: (text: string, quoted: boolean, live: boolean) => void): number {
  let text = "";
  while (i < line.length && line[i] !== end) {
    if (line[i] === "\\" && line[i + 1] === "\n") i += 2;
    else if (line[i] === "\\" && `${end}\\$\``.includes(line[i + 1] ?? " ")) {
      add(text, true, true);
      text = "";
      add(line[i + 1]!, true, false);
      i += 2;
    } else if (line[i] === "$" && (line[i + 1] === "(" || line[i + 1] === "{")) {
      const to = close(line, i + 1);
      text += line.slice(i, to + 1);
      i = to + 1;
    } else if (line[i] === "`") {
      const to = line.indexOf("`", i + 1);
      if (to < 0) throw new Unfinished("unexpected EOF while looking for matching ``'");
      text += `$(${line.slice(i + 1, to)})`;
      i = to + 1;
    } else text += line[i++];
  }
  if (end && i >= line.length) throw new Unfinished("unexpected EOF while looking for matching `\"'");
  add(text, true, true);
  return i + 1;
}

/** What was promised with `<<`. */
function letters(line: string, i: number, out: Token[], waiting: Array<{ at: number; tabs: boolean }>): number {
  while (waiting.length > 0) {
    const { at, tabs } = waiting[0]!, t = out[at + 1];
    if (!t || !("word" in t)) throw new SyntaxFault("syntax error near unexpected token `newline'");
    const stop = t.word.map((p) => p.text).join(""), live = !t.word.some((p) => p.quoted);
    let body = "";
    for (;;) {
      if (i > line.length || (i === line.length && line[i - 1] === "\n")) throw new Unfinished("here-document delimited by end-of-file");
      const end = line.indexOf("\n", i), raw = line.slice(i, end < 0 ? undefined : end), l = tabs ? raw.replace(/^\t+/, "") : raw;
      i = end < 0 ? line.length + 1 : end + 1;
      if (l === stop) break;
      body += `${l}\n`;
    }
    const word: Word = [];
    if (live) quoted(body, 0, "", (text, q, l) => word.push({ text, quoted: q, live: l }));
    else word.push({ text: body, quoted: true, live: false });
    out[at + 1] = { ...t, word };
    waiting.shift();
  }
  return i;
}

export const escaped = (s: string): string => s.replace(/\\(?:([abefnrtv\\'"?])|x([0-9a-fA-F]{1,2})|u([0-9a-fA-F]{1,4})|0?([0-7]{1,3}))/g, (_, k?: string, x?: string, u?: string, o?: string) =>
  k ? ({ a: "\x07", b: "\b", e: "\x1b", f: "\f", n: "\n", r: "\r", t: "\t", v: "\v" }[k] ?? k) : String.fromCharCode(x || u ? parseInt((x ?? u)!, 16) : parseInt(o!, 8)));

/** Where the bracket that opens at `at` is closed. Whatever is quoted does not count. */
export function close(s: string, at: number): number {
  const open = s[at]!, shut = open === "(" ? ")" : "}";
  let deep = 0;
  for (let i = at; i < s.length; i++) {
    const c = s[i];
    if (c === "\\") i++;
    else if (c === "'" && open === "(") {
      const end = s.indexOf("'", i + 1);
      if (end < 0) break;
      i = end;
    } else if (c === '"') {
      for (i++; i < s.length && s[i] !== '"'; i++) {
        if (s[i] === "\\") i++;
        else if (s[i] === "$" && (s[i + 1] === "(" || s[i + 1] === "{")) i = close(s, i + 1);
      }
    } else if (c === open) deep++;
    else if (c === shut && --deep === 0) return i;
  }
  throw new Unfinished(`unexpected EOF while looking for matching \`${shut}'`);
}

/** `known`: short names for longer things. */
export function parse(line: string, known?: ReadonlyMap<string, string>): Node {
  const all = tokens(line);
  let i = 0;
  /** A word that has been put in the place of an alias is not looked up again. */
  const done = new Set<string>();
  let doneTo = -1;
  const op = () => (all[i] && "op" in all[i]! ? (all[i] as { op: string }).op : null);
  const near = () => {
    const t = all[i];
    if (!t) return new Unfinished("syntax error: unexpected end of file");
    return new SyntaxFault(`syntax error near unexpected token \`${"op" in t ? (t.op === "\n" ? "newline" : t.op) : "sum" in t ? "(" : t.word.map((p) => p.text).join("")}'`);
  };
  const want = (word: string) => {
    if (plain(all[i]) !== word) throw near();
    i++;
  };
  const skip = () => {
    while (op() === "\n" || op() === ";") i++;
  };

  function list(ends: readonly string[]): Node {
    const items: Array<{ node: Node; then: Then; text: string }> = [];
    while (op() === "\n") i++;
    while (i < all.length && op() !== ")" && op() !== ";;" && !ends.includes(plain(all[i]) ?? "")) {
      const from = all[i]!.from, node = pipe(), text = line.slice(from, all[i - 1]?.to ?? from);
      const o = op();
      if (o === "&&" || o === "||" || o === ";" || o === "&" || o === "\n") {
        i++;
        items.push({ node, then: o === "\n" ? ";" : o, text });
        while (op() === "\n") i++;
        if ((o === "&&" || o === "||") && i >= all.length) throw near();
      } else {
        items.push({ node, then: ";", text });
        break;
      }
    }
    return { t: "list", items };
  }

  function pipe(): Node {
    let not = false;
    if (plain(all[i]) === "!") {
      not = true;
      i++;
    }
    const parts = [command()];
    while (op() === "|" || op() === "|&") {
      if (op() === "|&") parts.push({ t: "to", body: parts.pop()!, redirects: [{ op: "2>&1", to: [] }] });
      i++;
      while (op() === "\n") i++;
      parts.push(command());
    }
    return parts.length === 1 && !not ? parts[0]! : { t: "pipe", parts, not };
  }

  function block(...ends: string[]): Node {
    skip();
    const body = list(ends);
    if ((body as { items: unknown[] }).items.length === 0) throw near();
    return body;
  }

  function redirect(into: Redirect[]): boolean {
    const o = op();
    if (o === null || !REDIRECTS.has(o)) return false;
    if (o === "2>&1" || o === ">&2") {
      into.push({ op: o, to: [] });
      i++;
      return true;
    }
    const to = all[++i];
    if (!to) throw new SyntaxFault("syntax error near unexpected token `newline'");
    if (!("word" in to)) throw near();
    into.push({ op: o as Redirect["op"], to: to.word });
    i++;
    return true;
  }

  /** Something with an end, and perhaps with a file behind it. */
  function command(): Node {
    const body = compound();
    if (!body) return simple();
    const redirects: Redirect[] = [];
    while (redirect(redirects));
    return redirects.length > 0 ? { t: "to", body, redirects } : body;
  }

  function loop(): Node {
    skip();
    if (plain(all[i]) === "{") {
      i++;
      const body = block("}");
      want("}");
      return body;
    }
    want("do");
    const body = block("done");
    want("done");
    return body;
  }

  function compound(): Node | null {
    const t = all[i], word = plain(t);
    if (t && "sum" in t) {
      i++;
      return { t: "let", sum: t.sum };
    }
    if (op() === "(") {
      i++;
      const body = list([]);
      if (op() !== ")") throw near();
      i++;
      return { t: "sub", body };
    }
    if (word === "[[") {
      const words: Word[] = [];
      for (i++; plain(all[i]) !== "]]"; i++) {
        const w = all[i];
        if (!w || !("word" in w)) throw near();
        words.push(w.word);
      }
      i++;
      return { t: "is", words };
    }
    if (word === "{") {
      i++;
      const body = block("}");
      want("}");
      return body;
    }
    if (word === "for") {
      const head = all[++i];
      if (head && "sum" in head) {
        i++;
        const [from = "", test = "", step = ""] = head.sum.split(";");
        return { t: "count", from, test, step, body: loop() };
      }
      if (!head) throw near();
      const name = plain(all[i++]) ?? "";
      if (!/^\w+$/.test(name)) throw new SyntaxFault("syntax error: bad for loop variable");
      let words: Word[] | null = null;
      if (plain(all[i]) === "in") {
        i++;
        words = [];
        while (all[i] && "word" in all[i]!) words.push((all[i++] as { word: Word }).word);
      }
      return { t: "for", name, words, body: loop() };
    }
    if (word === "while" || word === "until") {
      i++;
      const test = block("do");
      return { t: "while", test, until: word === "until", body: loop() };
    }
    if (word === "if" || word === "elif") {
      i++;
      const test = block("then");
      want("then");
      const yes = block("else", "elif", "fi");
      let no: Node | null = null;
      if (plain(all[i]) === "elif") return { t: "if", test, yes, no: compound() };
      if (plain(all[i]) === "else") {
        i++;
        no = block("fi");
      }
      want("fi");
      return { t: "if", test, yes, no };
    }
    if (word === "case") {
      const what = all[++i];
      if (!what || !("word" in what)) throw near();
      i++;
      skip();
      want("in");
      const arms: Array<{ like: Word[]; body: Node | null }> = [];
      for (skip(); plain(all[i]) !== "esac"; skip()) {
        if (op() === "(") i++;
        const like: Word[] = [];
        for (;;) {
          const w = all[i];
          if (!w || !("word" in w)) throw near();
          like.push(w.word);
          i++;
          if (op() !== "|") break;
          i++;
        }
        if (op() !== ")") throw near();
        i++;
        const body = list(["esac"]);
        arms.push({ like, body: (body as { items: unknown[] }).items.length > 0 ? body : null });
        if (op() === ";;") i++;
        else if (plain(all[i]) !== "esac") {
          skip();
          if (op() === ";;") i++;
          else if (plain(all[i]) !== "esac") throw near();
        }
      }
      i++;
      return { t: "case", word: what.word, arms };
    }
    const next = all[i + 1], after = all[i + 2];
    const called = word === "function" ? plain(next) : word && next && "op" in next && next.op === "(" && after && "op" in after && after.op === ")" ? word : null;
    if (called && /^[\w.:-]+$/.test(called)) {
      i += word === "function" ? 2 : 3;
      if (word === "function" && op() === "(") i += 2;
      while (op() === "\n") i++;
      const body = compound();
      if (!body) throw near();
      return { t: "def", name: called, body };
    }
    return null;
  }

  function simple(): Node {
    const words: Word[] = [], redirects: Redirect[] = [], lists: List[] = [];
    for (; i < all.length; ) {
      if (redirect(redirects)) continue;
      const t = all[i]!, text = plain(t);
      if (!("word" in t)) break;
      const short = words.length === 0 && text ? known?.get(text) : undefined;
      if (i >= doneTo) done.clear();
      if (short !== undefined && !done.has(text!)) {
        done.add(text!);
        const more = tokens(short).map((m) => ({ ...m, from: t.from, to: t.to }));
        doneTo = Math.max(i + 1, doneTo) + more.length - 1;
        all.splice(i, 1, ...more);
        // It may have been the name of something with an end
        const whole = compound();
        if (whole) return whole;
        continue;
      }
      const m = text && words.every((w) => /^(\w+=|(declare|local|export|readonly|typeset)$|-\w+$)/.test(w[0]!.text)) ? /^([A-Za-z_]\w*)(\+?)=$/.exec(text) : null, next = all[i + 1];
      if (m && next && "op" in next && next.op === "(" && next.from === t.to) {
        i += 2;
        const l: Word[] = [];
        for (;;) {
          while (op() === "\n") i++;
          const w = all[i];
          if (!w || !("word" in w)) break;
          l.push(w.word);
          i++;
        }
        if (op() !== ")") throw near();
        i++;
        lists.push({ name: m[1]!, words: l, more: m[2] === "+" });
        continue;
      }
      words.push(t.word);
      i++;
    }
    if (words.length + redirects.length + lists.length === 0) throw near();
    return { t: "cmd", words, redirects, lists };
  }

  const all_ = list([]);
  if (i < all.length) throw near();
  return all_;
}
