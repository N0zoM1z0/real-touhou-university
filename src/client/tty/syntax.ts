/** What was typed, taken apart (`syntax.ts`). As much of a shell's grammar as people use without looking it up. */
export interface Part {
  text: string;
  /** Quoted: spaces and stars in it mean nothing. */
  quoted: boolean;
  /** Dollars in it mean something. */
  live: boolean;
}
export type Word = Part[];
export interface Redirect {
  op: ">" | ">>" | "<" | "2>" | "2>>" | "2>&1" | "&>";
  to: Word;
}
export type Node =
  | { t: "cmd"; words: Word[]; redirects: Redirect[] }
  | { t: "pipe"; parts: Node[]; not: boolean }
  | { t: "list"; items: Array<{ node: Node; then: ";" | "&&" | "||" | "&" }> }
  | { t: "for"; name: string; words: Word[]; body: Node }
  | { t: "while"; test: Node; until: boolean; body: Node }
  | { t: "if"; test: Node; yes: Node; no: Node | null }
  | { t: "sub"; body: Node };

export class SyntaxFault extends Error {}

type Token = { op: string } | { word: Word };
const OPS = ["2>&1", "2>>", "&>", ">>", "&&", "||", "2>", "|", ";", "&", ">", "<", "(", ")", "\n"];

export function tokens(line: string): Token[] {
  const out: Token[] = [];
  let word: Word | null = null;
  const add = (text: string, quoted: boolean, live: boolean) => {
    word ??= [];
    const last = word[word.length - 1];
    if (last && last.quoted === quoted && last.live === live) last.text += text;
    else word.push({ text, quoted, live });
  };
  const flush = () => {
    if (word) out.push({ word });
    word = null;
  };
  for (let i = 0; i < line.length; ) {
    const c = line[i]!;
    if (c === " " || c === "\t") {
      flush();
      i++;
      continue;
    }
    if (c === "#" && !word) {
      while (i < line.length && line[i] !== "\n") i++;
      continue;
    }
    if (c === "\\") {
      if (line[i + 1] !== "\n") add(line[i + 1] ?? "", true, false);
      i += 2;
      continue;
    }
    if (c === "'") {
      const end = line.indexOf("'", i + 1);
      if (end < 0) throw new SyntaxFault("unexpected EOF while looking for matching `''");
      add(line.slice(i + 1, end), true, false);
      i = end + 1;
      continue;
    }
    if (c === '"') {
      let text = "";
      i++;
      add("", true, true);
      while (i < line.length && line[i] !== '"') {
        if (line[i] === "\\" && '"\\$`'.includes(line[i + 1] ?? " ")) {
          add(text, true, true);
          text = "";
          add(line[i + 1]!, true, false);
          i += 2;
        } else if (line[i] === "$" && line[i + 1] === "(") {
          const end = close(line, i + 1);
          text += line.slice(i, end + 1);
          i = end + 1;
        } else text += line[i++];
      }
      if (i >= line.length) throw new SyntaxFault("unexpected EOF while looking for matching `\"'");
      add(text, true, true);
      i++;
      continue;
    }
    if (c === "$" && line[i + 1] === "(") {
      const end = close(line, i + 1);
      add(line.slice(i, end + 1), false, true);
      i = end + 1;
      continue;
    }
    if (c === "`") {
      const end = line.indexOf("`", i + 1);
      if (end < 0) throw new SyntaxFault("unexpected EOF while looking for matching ``'");
      add(`$(${line.slice(i + 1, end)})`, false, true);
      i = end + 1;
      continue;
    }
    // "2>" is only one if the 2 stands alone
    const op = OPS.find((o) => line.startsWith(o, i) && !(o.startsWith("2") && word));
    if (op) {
      flush();
      out.push({ op });
      i += op.length;
      continue;
    }
    add(c, false, true);
    i++;
  }
  flush();
  return out;
}

/** Where the bracket that opens at `at` is closed. */
function close(s: string, at: number): number {
  let deep = 0;
  for (let i = at; i < s.length; i++) {
    if (s[i] === "(") deep++;
    else if (s[i] === ")" && --deep === 0) return i;
  }
  throw new SyntaxFault("unexpected EOF while looking for matching `)'");
}

const plain = (t: Token | undefined): string | null => (t && "word" in t && t.word.length === 1 && !t.word[0]!.quoted ? t.word[0]!.text : null);

export function parse(line: string): Node {
  const all = tokens(line);
  let i = 0;
  const op = () => (all[i] && "op" in all[i]! ? (all[i] as { op: string }).op : null);
  const near = () => {
    const t = all[i];
    return new SyntaxFault(`syntax error near unexpected token \`${!t ? "newline" : "op" in t ? (t.op === "\n" ? "newline" : t.op) : t.word.map((p) => p.text).join("")}'`);
  };
  const want = (word: string) => {
    if (plain(all[i]) !== word) throw near();
    i++;
  };
  const skip = () => {
    while (op() === "\n" || op() === ";") i++;
  };

  function list(ends: readonly string[]): Node {
    const items: Array<{ node: Node; then: ";" | "&&" | "||" | "&" }> = [];
    while (op() === "\n") i++;
    while (i < all.length && op() !== ")" && !ends.includes(plain(all[i]) ?? "")) {
      const node = pipe();
      const o = op();
      if (o === "&&" || o === "||" || o === ";" || o === "&" || o === "\n") {
        i++;
        items.push({ node, then: o === "\n" ? ";" : o });
        if (o === "&&" || o === "||") while (op() === "\n") i++;
        else while (op() === "\n") i++;
      } else {
        items.push({ node, then: ";" });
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
    while (op() === "|") {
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

  function command(): Node {
    const word = plain(all[i]);
    if (op() === "(") {
      i++;
      const body = list([]);
      if (op() !== ")") throw near();
      i++;
      return { t: "sub", body };
    }
    if (word === "{") {
      i++;
      const body = block("}");
      want("}");
      return body;
    }
    if (word === "for") {
      i++;
      const name = plain(all[i++]) ?? "";
      if (!/^\w+$/.test(name)) throw new SyntaxFault("syntax error: bad for loop variable");
      const words: Word[] = [];
      if (plain(all[i]) === "in") {
        i++;
        while (all[i] && "word" in all[i]!) words.push((all[i++] as { word: Word }).word);
      }
      skip();
      want("do");
      const body = block("done");
      want("done");
      return { t: "for", name, words, body };
    }
    if (word === "while" || word === "until") {
      i++;
      const test = block("do");
      want("do");
      const body = block("done");
      want("done");
      return { t: "while", test, until: word === "until", body };
    }
    if (word === "if" || word === "elif") {
      i++;
      const test = block("then");
      want("then");
      const yes = block("else", "elif", "fi");
      let no: Node | null = null;
      if (plain(all[i]) === "elif") return { t: "if", test, yes, no: command() };
      if (plain(all[i]) === "else") {
        i++;
        no = block("fi");
      }
      want("fi");
      return { t: "if", test, yes, no };
    }
    const words: Word[] = [], redirects: Redirect[] = [];
    for (; i < all.length; ) {
      const t = all[i]!;
      if ("word" in t) {
        words.push(t.word);
        i++;
        continue;
      }
      if (t.op === "2>&1") {
        redirects.push({ op: "2>&1", to: [] });
        i++;
        continue;
      }
      if (t.op !== ">" && t.op !== ">>" && t.op !== "<" && t.op !== "2>" && t.op !== "2>>" && t.op !== "&>") break;
      const to = all[i + 1];
      if (!to || !("word" in to)) {
        i++;
        throw near();
      }
      redirects.push({ op: t.op, to: to.word });
      i += 2;
    }
    if (words.length + redirects.length === 0) throw near();
    return { t: "cmd", words, redirects };
  }

  const all_ = list([]);
  if (i < all.length) throw near();
  return all_;
}
