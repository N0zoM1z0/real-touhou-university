/** Whole numbers, and what is done to them between double brackets (`sum.ts`). */
import { SyntaxFault } from "./syntax";

export interface Names {
  get(name: string): string;
  set(name: string, value: string): void;
  /** Somebody has written thirty-one on eight fingers. */
  october(): void;
}

/** How tightly things hold on to each other. */
const TIES: ReadonlyArray<readonly string[]> = [["||"], ["&&"], ["|"], ["^"], ["&"], ["==", "!="], ["<=", ">=", "<", ">"], ["<<", ">>"], ["+", "-"], ["*", "/", "%"]];
const MARKS = /\s*(?:(\d+#\w+|0[xX][\da-fA-F]+|\d+)|([A-Za-z_]\w*)|(\*\*=?|<<=|>>=|\|\||&&|==|!=|<=|>=|<<|>>|\+\+|--|[-+*/%&|^]=|[-+*/%&|^~!<>=?:(),]))/y;

export function sum(text: string, names: Names): number {
  const all: Array<{ n?: string; id?: string; op?: string }> = [];
  MARKS.lastIndex = 0;
  while (MARKS.lastIndex < text.trimEnd().length) {
    const m = MARKS.exec(text);
    if (!m) throw new SyntaxFault(`${text}: syntax error in expression`);
    all.push(m[1] !== undefined ? { n: m[1] } : m[2] !== undefined ? { id: m[2] } : { op: m[3]! });
  }
  let i = 0, idle = 0;
  const takes = (...ops: string[]): string | null => {
    const o = all[i]?.op;
    if (o === undefined || !ops.includes(o)) return null;
    i++;
    return o;
  };
  const count = (s: string): number => {
    const other = /^(\d+)#(\w+)$/.exec(s);
    if (other) return parseInt(other[2]!, Number(other[1])) || 0;
    if (/^0x/i.test(s)) return parseInt(s, 16);
    // A nought in front, and it is counted on eight fingers
    if (!/^0\d/.test(s)) return Number(s);
    if (/[89]/.test(s)) throw new SyntaxFault(`${s}: value too great for base (error token is "${s}"). Cirno would like a word`);
    if (s === "031") names.october();
    return parseInt(s, 8);
  };
  const read = (name: string, deep = 0): number => {
    const v = names.get(name).trim();
    if (v === "") return 0;
    if (/^[-+]?\d[\w#]*$/.test(v)) return (v[0] === "-" ? -1 : 1) * count(v.replace(/^[-+]/, ""));
    return /^[A-Za-z_]\w*$/.test(v) && deep < 9 ? read(v, deep + 1) : 0;
  };
  const keep = (name: string, v: number): number => {
    if (!idle) names.set(name, String(v));
    return v;
  };
  const work = (o: string, a: number, b: number): number => {
    if ((o === "/" || o === "%") && b === 0) {
      if (idle) return 0;
      throw new SyntaxFault('division by 0 (error token is "0")');
    }
    switch (o) {
      case "+": return a + b;
      case "-": return a - b;
      case "*": return a * b;
      case "/": return Math.trunc(a / b);
      case "%": return a % b;
      case "**": return a ** b;
      case "<<": return a * 2 ** b;
      case ">>": return Math.floor(a / 2 ** b);
      case "&": return Number(BigInt(a) & BigInt(b));
      case "|": return Number(BigInt(a) | BigInt(b));
      case "^": return Number(BigInt(a) ^ BigInt(b));
      case "==": return Number(a === b);
      case "!=": return Number(a !== b);
      case "<": return Number(a < b);
      case ">": return Number(a > b);
      case "<=": return Number(a <= b);
      default: return Number(a >= b);
    }
  };
  const atom = (): number => {
    const o = takes("-", "+", "!", "~", "++", "--", "(");
    if (o === "(") {
      const v = comma();
      if (!takes(")")) throw new SyntaxFault(`${text}: syntax error: missing \`)'`);
      return v;
    }
    if (o === "++" || o === "--") {
      const id = all[i++]?.id;
      if (!id) throw new SyntaxFault(`${text}: syntax error: operand expected`);
      return keep(id, read(id) + (o === "++" ? 1 : -1));
    }
    if (o) {
      const v = power();
      return o === "-" ? -v : o === "!" ? Number(v === 0) : o === "~" ? -v - 1 : v;
    }
    const t = all[i++];
    if (t?.n !== undefined) return count(t.n);
    if (t?.id === undefined) throw new SyntaxFault(`${text}: syntax error: operand expected`);
    const v = read(t.id), after = takes("++", "--");
    if (after) keep(t.id, v + (after === "++" ? 1 : -1));
    return v;
  };
  const power = (): number => {
    const v = atom();
    return takes("**") ? work("**", v, power()) : v;
  };
  const tie = (n: number): number => {
    if (n === TIES.length) return power();
    let v = tie(n + 1);
    for (let o = takes(...TIES[n]!); o; o = takes(...TIES[n]!)) {
      if (o !== "||" && o !== "&&") {
        v = work(o, v, tie(n + 1));
        continue;
      }
      // Whatever is decided already is read, and not done
      const known = o === "||" ? v !== 0 : v === 0;
      if (known) idle++;
      const w = tie(n + 1);
      if (known) idle--;
      v = Number(o === "||" ? v !== 0 || w !== 0 : v !== 0 && w !== 0);
    }
    return v;
  };
  const whole = (): number => {
    const id = all[i]?.id, o = all[i + 1]?.op;
    if (id && o && /^(=|\*\*=|<<=|>>=|[-+*/%&|^]=)$/.test(o)) {
      i += 2;
      const v = whole();
      return keep(id, o === "=" ? v : work(o.slice(0, -1), read(id), v));
    }
    const v = tie(0);
    if (!takes("?")) return v;
    if (!v) idle++;
    const yes = whole();
    if (!v) idle--;
    if (!takes(":")) throw new SyntaxFault(`${text}: syntax error: \`:' expected`);
    if (v) idle++;
    const no = whole();
    if (v) idle--;
    return v ? yes : no;
  };
  const comma = (): number => {
    let v = whole();
    while (takes(",")) v = whole();
    return v;
  };
  if (all.length === 0) return 0;
  const v = comma();
  if (i < all.length) throw new SyntaxFault(`${text}: syntax error in expression`);
  return v === 0 ? 0 : v;
}
