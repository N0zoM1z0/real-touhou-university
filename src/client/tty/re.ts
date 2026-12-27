/** Regular expressions as they were in 1986, said again so that a browser understands them (`re.ts`). */

const CLASSES: Readonly<Record<string, string>> = {
  alpha: "A-Za-z", digit: "0-9", alnum: "A-Za-z0-9", upper: "A-Z", lower: "a-z", space: "\\s", blank: " \\t",
  punct: "!-\\/:-@\\[-`{-~", print: " -~", graph: "!-~", cntrl: "\\x00-\\x1f\\x7f", xdigit: "0-9A-Fa-f",
};
const LETTERS: Readonly<Record<string, string>> = { n: "\\n", t: "\\t", r: "\\r", f: "\\f", v: "\\v", a: "\\x07", w: "\\w", W: "\\W", s: "\\s", S: "\\S", b: "\\b", B: "\\B", "<": "\\b(?=\\w)", ">": "\\b(?!\\w)", "`": "(?<![^])", "'": "(?![^])" };
const plain = (c: string): string => (/[\\^$.*+?()[\]{}|/-]/.test(c) ? `\\${c}` : c === "\n" ? "\\n" : c);

/** `[...]`, from just behind the first bracket. A backslash in there is only a backslash, unless it is awk who asks. */
function bracket(text: string, from: number, escapes: boolean): [string, number] {
  let i = from, out = "", low: string | null = null;
  const not = text[i] === "^";
  if (not) i++;
  for (let first = true; first || text[i] !== "]"; first = false) {
    let c = text[i++];
    if (c === undefined) throw new Error("Unmatched [, [^, [:, [., or [=");
    if (c === "[" && /[:.=]/.test(text[i] ?? "")) {
      const kind = text[i]!, end = text.indexOf(`${kind}]`, i + 1), name = text.slice(i + 1, end);
      if (end < 0) throw new Error("Unmatched [, [^, [:, [., or [=");
      if (kind === ":" ? !Object.hasOwn(CLASSES, name) : name.length !== 1) throw new Error(kind === ":" ? "Invalid character class name" : "Invalid collation character");
      i = end + 2;
      if (kind === ":") {
        out += CLASSES[name];
        low = null;
        continue;
      }
      c = name;
    } else if (c === "\\" && i < text.length && (escapes || /[nt]/.test(text[i]!))) {
      const e = text[i++]!;
      c = e === "n" ? "\n" : e === "t" ? "\t" : e === "r" ? "\r" : e === "f" ? "\f" : e === "v" ? "\v" : e;
    } else if (c === "-" && low !== null && text[i] !== "]" && i < text.length) {
      let high = text[i++]!;
      if (high === "\\" && escapes) high = text[i++] ?? "\\";
      if (high < low) throw new Error("Invalid range end");
      out += `-${plain(high)}`;
      low = null;
      continue;
    }
    out += plain(c);
    low = c;
  }
  return [`[${not ? "^" : ""}${out}]`, i + 1];
}

/** For `new RegExp`. `escapes`: a backslash means something between brackets as well. */
export function source(text: string, extended: boolean, escapes = false): string {
  let i = 0, groups = 0;
  const shut = new Set<number>();
  /** Is this an operator here? How long it is, or 0. */
  const op = (c: string): number => (extended ? (text[i] === c ? 1 : 0) : text[i] === "\\" && text[i + 1] === c ? 2 : 0);
  const either = (deep: number): string => {
    const ways: Array<{ out: string; size: number }> = [];
    let parts: string[] = [], again = false, size = 0;
    const done = () => {
      ways.push({ out: parts.join(""), size });
      parts = [];
      again = false;
      size = 0;
    };
    const add = (part: string, literal = false) => {
      parts.push(part);
      again = false;
      size = literal ? size + 1 : NaN;
    };
    const repeat = (how: string) => {
      const last = parts.pop()!;
      parts.push((again ? `(?:${last})` : last) + how);
      again = true;
      size = NaN;
    };
    while (i < text.length) {
      const c = text[i]!, bare = parts.length === 0 || (parts.length === 1 && parts[0] === "^");
      let n: number;
      if ((n = op("|"))) {
        i += n;
        done();
      } else if ((n = op(")"))) {
        if (deep === 0) throw new Error("Unmatched ) or \\)");
        break;
      } else if ((n = op("("))) {
        i += n;
        const me = ++groups, inner = either(deep + 1);
        if (!(n = op(")"))) throw new Error("Unmatched ( or \\(");
        i += n;
        shut.add(me);
        add(`(${inner})`);
      } else if ((n = c === "*" ? 1 : op("+") || op("?"))) {
        i += n;
        // With nothing in front of it, it is itself
        if (bare) add(plain(text[i - 1]!), true);
        else repeat(text[i - 1]!);
      } else if ((n = op("{")) && !bare) {
        const m = (extended ? /^\{(\d*)(,?)(\d*)\}/ : /^\\\{(\d*)(,?)(\d*)\\\}/).exec(text.slice(i));
        if (m && (m[1] || m[2])) {
          if (Number(m[1]) > 32767 || Number(m[3]) > 32767) throw new Error("Regular expression too big");
          if (m[3] && Number(m[3]) < Number(m[1])) throw new Error("Invalid content of \\{\\}");
          repeat(`{${m[1] || 0}${m[2]}${m[3]}}`);
          i += m[0].length;
        } else {
          if (!extended) throw new Error("Invalid content of \\{\\}");
          add("\\{", true);
          i++;
        }
      } else if (c === "[") {
        const [out, end] = bracket(text, i + 1, escapes);
        add(out);
        i = end;
      } else if (c === "\\") {
        const e = text[i + 1];
        if (e === undefined) throw new Error("Trailing backslash");
        i += 2;
        const x = e === "x" ? /^[0-9A-Fa-f]{1,2}/.exec(text.slice(i))?.[0] : undefined;
        if (x) {
          i += x.length;
          add(`\\x${x.padStart(2, "0")}`);
        } else if (/[1-9]/.test(e)) {
          if (!shut.has(Number(e))) throw new Error("Invalid back reference");
          add(`(?:\\${e})`);
        } else add(LETTERS[e] ?? plain(e), !LETTERS[e]);
      } else {
        i++;
        if (c === ".") add("[^]");
        else if (c === "^" && (extended || parts.length === 0)) add("^");
        else if (c === "$" && (extended || i === text.length || op(")") || op("|"))) add("$");
        else add(plain(c), true);
      }
    }
    done();
    // The longest wins in here, and the first one in a browser. Plain words can at least be put in order
    if (ways.every((w) => w.size >= 0)) ways.sort((a, b) => b.size - a.size);
    return ways.map((w) => w.out).join("|");
  };
  return either(0);
}

/** Every match, from left to right (`re` has the flag `g`). Nothing at all, right behind something, does not count. */
export function* hits(re: RegExp, text: string): Generator<RegExpExecArray> {
  for (let at = 0, end = -1; at <= text.length; ) {
    re.lastIndex = at;
    const m = re.exec(text);
    if (!m) return;
    at = m.index + (m[0].length || 1);
    if (m[0] === "" && m.index === end) continue;
    end = m.index + m[0].length;
    yield m;
  }
}
