/** Programs that want the whole glass, and one key at a time (`screens.ts`). */
import type { Campus } from "./campus";
import { base, type File, join, kidsOf, look, may, parent, textOf } from "./files";
import { blue, clockLabel, dim, gold, green, red, violet } from "./say";
import type { Call, Program } from "./shell";
import { flags, input, linesOf } from "./tools";

const inv = (s: string): string => `\x1b[7m${s}\x1b[0m`;
const PAINTS = [red, gold, green, blue, violet];

/** Until `f` is done with it. The glass is clean afterwards. */
async function whole<T>(c: Call, names: readonly string[], f: () => Promise<T>): Promise<T> {
  c.io.read(names);
  try {
    return await f();
  } finally {
    c.io.read(null);
    c.io.clear();
  }
}
const paint = (c: Call, lines: readonly string[]): void => {
  c.io.clear();
  c.io.out(lines.join("\n"));
};
const fit = (s: string, w: number): string => (s.length > w ? `${s.slice(0, Math.max(0, w - 1))}…` : s.padEnd(w));
/** The part of a list that `at` is in. */
const windowOf = (n: number, at: number, h: number): number => Math.max(0, Math.min(n - h, at - Math.floor(h / 2)));

// ── How big things are ──

/** 9.4G, 72T, 9B. Whatever is missing is counted as well, the other way. */
export function human(n: number): string {
  if (!Number.isFinite(n)) return "all";
  const s = n < 0 ? "-" : "";
  let v = Math.abs(n), u = 0;
  while (v >= 1000 && u < 6) {
    v /= 1024;
    u++;
  }
  return `${s}${u > 0 && v < 100 ? v.toFixed(1) : Math.round(v)}${"BKMGTPE"[u]}`;
}

export function weigh(f: File, user: string, deep = 0): { bytes: number; items: number } {
  let bytes = f.size ?? 0, items = 1;
  if (f.kind === "file" && f.size === undefined) bytes = f.prog ? 9999 : textOf(f).length;
  if (f.kind === "dir" && deep < 12 && may(f, user, 4)) for (const [, k] of kidsOf(f)) {
    if (k.unlisted) continue;
    const w = weigh(k, user, deep + 1);
    bytes += w.bytes;
    items += w.items;
  }
  return { bytes, items };
}

export const du: Program = (c) => {
  const o = flags(c.args), sum = o.has.has("s"), said = (n: number) => (o.has.has("h") ? human(n) : String(Math.ceil(n / 1024)));
  let code = 0;
  const go = (path: string, f: File, deep: number): void => {
    if (!sum && f.kind === "dir" && deep < 9 && may(f, c.level.user, 4)) for (const [k, v] of kidsOf(f)) if (v.kind === "dir" && !v.unlisted) go(path === "/" ? `/${k}` : `${path}/${k}`, v, deep + 1);
    c.out(`${said(weigh(f, c.level.user).bytes)}\t${path}\n`);
  };
  for (const n of o.rest.length > 0 ? o.rest : ["."]) {
    const f = c.sh.at(n, c.level);
    if (typeof f === "string") {
      c.err(`du: cannot access '${n}': ${f}\n`);
      code = 1;
    } else go(n, f, 0);
  }
  return code;
};

const HELP = ["", "  up, down, k, j     which one", "  right, Enter, l    look inside", "  left, h            back out again", "  d                  throw it away", "  n, s               by name, by size", "  g                  bars, or per cent, or both", "  i                  what it is", "  q                  enough", "", "  Nothing that is thrown away is gone. It is only", "  somewhere else, and takes up just as much room there."];

export const ncdu: Program = async (c) => {
  const from = join(c.level.cwd, flags(c.args).rest[0] ?? "."), top = look(c.sh.root, from, c.level.user);
  if (typeof top === "string" || top.kind !== "dir") return c.err(`ncdu: ${from}: ${typeof top === "string" ? top : "Not a directory"}\n`), 1;
  const { user } = c.level;
  return whole(c, ["left", "up", "down", "right", "d", "g", "?", "q"], async () => {
    for (let i = 0; i < 4; i++) {
      paint(c, ["", `  Nazrin is looking through ${from}`, "", `  ${"squeak ".repeat(i + 1)}`, "", dim("  (she uses two bent rods. It is quicker than it looks)")]);
      if (await c.io.key(170) === "q") return 0;
    }
    let cwd = from, at = 0, byName = false, how = 0, said = "";
    for (;;) {
      const here = look(c.sh.root, cwd, user);
      if (typeof here === "string") return 1;
      const W = c.io.cols(), H = Math.max(3, c.io.rows() - 5);
      const all = [...kidsOf(here)].filter(([, f]) => !f.unlisted).map(([name, f]) => ({ name, f, ...weigh(f, user) }));
      all.sort((a, b) => (byName ? (a.name < b.name ? -1 : 1) : b.bytes - a.bytes));
      const rows: Array<{ name: string; f: File | null; bytes: number; items: number }> = cwd === "/" ? all : [{ name: "..", f: null, bytes: 0, items: 0 }, ...all];
      at = Math.max(0, Math.min(rows.length - 1, at));
      const most = Math.max(1, ...all.map((r) => Math.abs(r.bytes))), sum = all.reduce((n, r) => n + r.bytes, 0), off = windowOf(rows.length, at, H);
      const out = [inv(fit("ncdu 1.9 ~ Use the arrow keys to navigate, press ? for help", W)), dim(fit(`--- ${cwd} `, W).replace(/ +$/, (s) => ` ${"-".repeat(Math.max(0, s.length - 1))}`))];
      rows.slice(off, off + H).forEach((r, i) => {
        const pct = `${((Math.abs(r.bytes) / Math.max(1, Math.abs(sum))) * 100).toFixed(1).padStart(5)}%`, bar = `[${"#".repeat(Math.round((Math.abs(r.bytes) / most) * 10)).padEnd(10)}]`;
        const flag = r.f && r.f.kind === "dir" && !may(r.f, user, 4) ? "!" : r.f?.pack ? "@" : r.f?.kind === "dir" && r.items === 1 ? "e" : " ";
        const line = r.f ? `${flag} ${human(r.bytes).padStart(7)} ${how !== 1 ? `${bar} ` : ""}${how > 0 ? `${pct} ` : ""}${r.f.kind === "dir" ? "/" : " "}${r.name}` : `${" ".repeat(how === 2 ? 29 : how === 1 ? 17 : 22)}/..`;
        out.push(off + i === at ? inv(fit(line, W)) : r.f?.kind === "dir" ? blue(fit(line, W)) : r.bytes < 0 ? red(fit(line, W)) : fit(line, W));
      });
      while (out.length < H + 2) out.push("");
      out.push(inv(fit(said || ` Total disk usage: ${human(sum)}   Items: ${all.reduce((n, r) => n + r.items, 0)}`, W)));
      paint(c, out);
      said = "";
      const k = await c.io.key(), r = rows[at]!;
      if (k === "q" || k === "esc" || k === null) return 0;
      if (k === "up" || k === "k") at--;
      else if (k === "down" || k === "j") at++;
      else if (k === "pgup") at -= H;
      else if (k === "pgdn") at += H;
      else if (k === "home") at = 0;
      else if (k === "end") at = rows.length;
      else if (k === "g") how = (how + 1) % 3;
      else if (k === "n" || k === "s") byName = k === "n";
      else if (k === "?") {
        paint(c, [inv(fit("ncdu help", W)), ...HELP]);
        await c.io.key();
      } else if (k === "i" && r.f) {
        paint(c, [inv(fit(r.name, W)), "", `  Path:  ${join(cwd, r.name)}`, `  Owner: ${r.f.owner}`, `  Type:  ${r.f.kind === "dir" ? "directory" : r.f.kind === "dev" ? "device" : r.f.pack ? "something, wrapped" : "file"}`, `  Size:  ${human(r.bytes)} (${r.bytes} B)`, `  Items: ${r.items}`]);
        await c.io.key();
      } else if ((k === "left" || k === "h") || ((k === "right" || k === "enter" || k === "l") && !r.f)) {
        if (cwd === "/") {
          said = " There is nothing above this. Nazrin has checked, and will not check again";
          continue;
        }
        const was = base(cwd);
        cwd = parent(cwd);
        const up = look(c.sh.root, cwd, user);
        at = 0;
        if (typeof up !== "string") {
          const l = [...kidsOf(up)].filter(([, f]) => !f.unlisted).map(([name, f]) => ({ name, bytes: weigh(f, user).bytes })).sort((a, b) => (byName ? (a.name < b.name ? -1 : 1) : b.bytes - a.bytes));
          at = Math.max(0, l.findIndex((x) => x.name === was)) + (cwd === "/" ? 0 : 1);
        }
      } else if (k === "right" || k === "enter" || k === "l") {
        if (r.f!.kind !== "dir") said = ` ${r.name} is not a directory. i says what it is`;
        else if (!may(r.f!, user, 5) || !may(r.f!, user, 4)) said = ` ${r.name}: Permission denied`;
        else {
          cwd = join(cwd, r.name);
          at = 0;
        }
      } else if (k === "d" && r.f) {
        out[out.length - 1] = inv(fit(` Throw away "${r.name}" (${human(r.bytes)})?  y/n`, W));
        paint(c, out);
        c.io.read(["y", "n", "esc"]);
        const sure = await c.io.key();
        c.io.read(["left", "up", "down", "right", "d", "g", "?", "q"]);
        if (sure?.toLowerCase() !== "y") continue;
        const bad = (await c.hear(["rm", "-r", join(cwd, r.name)])).trim();
        said = bad ? ` ${bad.replace(/^rm: /, "").split("\n")[0]}` : ` Gone to /nether. Yuyuko says thank you. Room gained: 0 B`;
      }
    }
  });
};

// ── Who is doing what ──

/** Who answers to whom. */
const UNDER: Readonly<Record<string, string>> = { ran: "yukari", chen: "ran", sakuya: "remilia", meiling: "sakuya", patchouli: "remilia", flandre: "remilia", youmu: "yuyuko", eirin: "kaguya", reisen: "eirin", tewi: "reisen", suwako: "sanae" };
const SIGNALS = [["15", "TERM  Resurrection"], ["9", "KILL  Strongest Sign"], ["1", "HUP   Moon Sign"], ["2", "INT   Star Sign"], ["3", "QUIT  Ice Sign"], ["13", "PIPE  Gap Sign"], ["14", "ALRM  Scarlet Sign"]] as const;

export const htop = (campus: Campus): Program => async (c) => {
  if (!c.tty) return c.run(["top"]);
  const KEYS = ["up", "down", "t", "k", "/", "q"];
  return whole(c, KEYS, async () => {
    let at = 0, tree = false, want = "", typing = false, said = "", beat = 0, who = "";
    for (;;) {
      const W = c.io.cols(), H = Math.max(3, c.io.rows() - 7), m = campus.minute();
      const cpu = (b: { pid: number; char: string }) => (b.char === "cirno" ? 99.9 : b.char === "meiling" || b.char === "yukari" ? 0 : ((b.pid * 37 + beat * 13) % 90) / 10);
      const all = campus.people().filter((b) => b.char.includes(want)), order: Array<{ b: (typeof all)[number]; pad: string }> = [];
      if (tree && !want) {
        const go = (up: string, pad: string): void => {
          const kids = all.filter((b) => (b.char === "yukari" ? up === "" : (UNDER[b.char] ?? "yukari") === up));
          kids.forEach((b, i) => {
            const last = i === kids.length - 1;
            order.push({ b, pad: up === "" ? "" : `${pad}${last ? "`- " : "|- "}` });
            go(b.char, up === "" ? "" : `${pad}${last ? "   " : "|  "}`);
          });
        };
        go("", "");
      } else order.push(...[...all].sort((x, y) => cpu(y) - cpu(x)).map((b) => ({ b, pad: "" })));
      // The list moves about; whoever has been chosen stays chosen
      const kept = order.findIndex((r) => r.b.char === who);
      at = Math.max(0, Math.min(order.length - 1, kept >= 0 ? kept : at));
      who = order[at]?.b.char ?? "";
      const wide = W >= 60, half = Math.max(8, (wide ? Math.floor(W / 2) : W) - 16), beside = (t: string) => (wide ? `  ${fit(t, W - half - 18)}` : ""), meter = (n: string, u: number, t: string, f = green) => `${n.padStart(5)}[${f("|".repeat(Math.round(u * half)))}${" ".repeat(half - Math.round(u * half))}${dim(t.padStart(8))}]`;
      const tea = 0.3 + 0.2 * Math.sin(m / 60);
      const out = [
        `${meter("1", 0.999, "99.9%", red)}${beside(`Tasks: ${all.length}, 1 asleep on duty`)}`,
        `${meter("2-9", tea / 3, "(Cirno)")}${beside("Load average: 0.09 0.09 9.99")}`,
        `${meter("Tea", tea, `${Math.round(tea * 9)}/9 cups`, gold)}${beside(`${clockLabel(m)}, up since 1885`)}`,
        inv(fit("  PID USER         CPU%  S  DOING", W)),
      ];
      const off = windowOf(order.length, at, H);
      order.slice(off, off + H).forEach(({ b, pad }, i) => {
        const line = fit(`${String(b.pid).padStart(5)} ${pad}${b.char}`.padEnd(19) + `${cpu(b).toFixed(1).padStart(5)}  ${b.char === "meiling" || b.char === "yukari" ? "S" : b.char === "cirno" ? "9" : "R"}  ${b.doing}`, W);
        out.push(off + i === at ? inv(line) : b.char === "cirno" ? blue(line) : line);
      });
      while (out.length < H + 4) out.push("");
      out.push(said ? gold(fit(said, W)) : "", typing ? inv(fit(`Search: ${want}_`, W)) : ([["/", "Search"], ["t", tree ? "Flat" : "Tree"], ["k", "Card"], ["q", "Quit"]] as const).map(([k, t]) => `${k}${inv(`${t} `)}`).join(" "));
      paint(c, out);
      const k = await c.io.key(1500);
      if (k === null) {
        beat++;
        if (beat % 3 === 0) said = "";
        continue;
      }
      if (typing) {
        if (k === "enter" || k === "esc") {
          typing = false;
          if (k === "esc") want = "";
          c.io.read(KEYS);
        } else want = k === "back" ? want.slice(0, -1) : k.length === 1 ? want + k.toLowerCase() : want;
        continue;
      }
      const go = (n: number) => void (who = order[Math.max(0, Math.min(order.length - 1, n))]?.b.char ?? "");
      if (k === "q" || k === "esc" || k === "f10") return 0;
      if (k === "up") go(at - 1);
      else if (k === "down" || k === "j") go(at + 1);
      else if (k === "pgup") go(at - H);
      else if (k === "pgdn") go(at + H);
      else if (k === "t" || k === "f5") tree = !tree;
      else if (k === "/" || k === "f3" || k === "f4") {
        typing = true;
        c.io.read(["back", "enter", "esc"]);
      } else if ((k === "k" || k === "f9") && who) {
        let i = 0;
        c.io.read(["up", "down", "enter", "esc"]);
        for (;;) {
          paint(c, [inv(fit(`Send ${who}:`, W)), "", ...SIGNALS.map(([n, t], j) => (i === j ? inv(` ${n.padStart(2)} SIG${t.padEnd(26)}`) : ` ${n.padStart(2)} SIG${t}`)), "", dim("Enter, or Esc if you have thought better of it")]);
          const g = await c.io.key();
          if (g === "up") i = (i + SIGNALS.length - 1) % SIGNALS.length;
          else if (g === "down") i = (i + 1) % SIGNALS.length;
          else {
            if (g === "enter") said = (await c.hear(["kill", `-${SIGNALS[i]![0]}`, who])).replace(/\x1b\[\d+m/g, "").trim().split("\n")[0]!;
            break;
          }
        }
        c.io.read(KEYS);
      }
    }
  });
};

// ── One out of many ──

/** All the letters, in that order. Closer together is better. Null: they are not there. */
export function fuzzy(what: string, line: string): { score: number; at: Set<number> } | null {
  const l = line.toLowerCase(), at = new Set<number>();
  let score = 0;
  for (const word of what.toLowerCase().split(/\s+/).filter(Boolean)) {
    let i = l.indexOf(word);
    if (i >= 0) {
      for (let k = 0; k < word.length; k++) at.add(i + k);
      score += i === 0 || /[^a-z0-9]/.test(l[i - 1]!) ? 0 : 1;
      continue;
    }
    i = -1;
    for (const ch of word) {
      const n = l.indexOf(ch, i + 1);
      if (n < 0) return null;
      score += i < 0 ? 2 : n - i;
      at.add(n);
      i = n;
    }
  }
  return { score: score + line.length * 0.01, at };
}

export const fzf: Program = async (c) => {
  const lines = linesOf((c.stdin ?? (await c.hear(["find", "."]))).replace(/\x1b\[\d+m/g, "")), many = flags(c.args).has.has("m");
  if (lines.length === 0) return 1;
  const got = await whole(c, ["up", "down", ...(many ? ["tab"] : []), "back", "enter", "esc"], async (): Promise<string[] | null> => {
    let want = "", at = 0;
    const kept = new Set<string>();
    for (;;) {
      const W = c.io.cols(), H = Math.max(3, c.io.rows() - 3);
      const hits = lines.flatMap((l) => {
        const f = fuzzy(want, l);
        return f ? [{ l, ...f }] : [];
      });
      if (want) hits.sort((a, b) => a.score - b.score);
      at = Math.max(0, Math.min(hits.length - 1, at));
      const off = Math.max(0, at - H + 1), out: string[] = [];
      // The best one is next to the line one types in
      for (let i = H - 1; i >= 0; i--) {
        const h = hits[off + i];
        if (!h) out.push("");
        else out.push(`${off + i === at ? red("> ") : "  "}${kept.has(h.l) ? violet("*") : " "}${[...h.l.slice(0, W - 4)].map((ch, n) => (h.at.has(n) ? gold(ch) : off + i === at ? green(ch) : ch)).join("")}`);
      }
      out.push(dim(`  ${hits.length}/${lines.length}${kept.size > 0 ? ` (${kept.size})` : ""}`), `${blue(">")} ${want}${inv(" ")}`);
      paint(c, out);
      const k = await c.io.key();
      if (k === "esc" || k === null) return null;
      if (k === "enter") return kept.size > 0 ? [...kept] : hits[at] ? [hits[at]!.l] : null;
      if (k === "up" || k === "^p" || k === "^k") at++;
      else if (k === "down" || k === "^n" || k === "^j") at--;
      else if (k === "tab" && many && hits[at]) {
        const { l } = hits[at]!;
        if (!kept.delete(l)) kept.add(l);
        at++;
      } else if (k === "back") want = want.slice(0, -1);
      else if (k === "^u") want = "";
      else if (k.length === 1) {
        want += k;
        at = 0;
      }
    }
  });
  if (!got) return 130;
  c.out(got.map((l) => `${l}\n`).join(""));
};

// ── An editor with a way out ──

export const nano: Program = async (c) => {
  const name = c.args.find((a) => !a.startsWith("-")) ?? "", was = name ? c.sh.read(name, c.level) : "";
  if (was instanceof Error && was.message !== "No such file or directory") return c.err(`nano: ${name}: ${was.message}\n`), 1;
  const text = was instanceof Error ? [""] : linesOf(was);
  if (text.length === 0) text.push("");
  return whole(c, ["left", "up", "down", "right", "^o", "^k", "^u", "^x"], async () => {
    let x = 0, y = 0, dirty = false, said = was instanceof Error ? "[ New File ]" : `[ Read ${text.length} lines ]`, cut: string[] = [];
    const save = (): boolean => {
      const bad = name ? c.sh.write(name, `${text.join("\n")}\n`, false, c.level) : "It has no name. Start it with one";
      said = bad ? `[ ${bad} ]` : `[ Wrote ${text.length} lines ]`;
      if (!bad) dirty = false;
      return !bad;
    };
    for (;;) {
      const W = c.io.cols(), H = Math.max(3, c.io.rows() - 4), off = windowOf(text.length, y, H), side = Math.max(0, x - W + 6);
      const out = [inv(fit(`  Nitori nano 9.9        ${name || "New Buffer"}${dirty ? " *" : ""}`, W))];
      for (let i = 0; i < H; i++) {
        const l = text[off + i];
        if (l === undefined) out.push("");
        else if (off + i !== y) out.push(l.slice(0, W));
        else out.push(`${l.slice(side, x)}${inv(l[x] ?? " ")}${l.slice(x + 1, side + W)}`);
      }
      out.push(said ? inv(said) : "", `${inv("^O")} Write  ${inv("^K")} Cut  ${inv("^U")} Paste  ${inv("^X")} Exit`);
      paint(c, out);
      said = "";
      const k = await c.io.key(), l = text[y]!;
      if (k === null) return 1;
      if (k === "^o" || k === "^s") save();
      else if (k === "^x") {
        if (!dirty) return 0;
        paint(c, [...out.slice(0, -2), inv(fit("Save modified buffer?  Y  N  Esc", W))]);
        c.io.read(["y", "n", "esc"]);
        const s = await c.io.key();
        c.io.read(["left", "up", "down", "right", "^o", "^k", "^u", "^x"]);
        if (s?.toLowerCase() === "n" || (s?.toLowerCase() === "y" && save())) return 0;
      } else if (k === "up" || k === "down") {
        y = Math.max(0, Math.min(text.length - 1, y + (k === "up" ? -1 : 1)));
        x = Math.min(x, text[y]!.length);
      } else if (k === "left") {
        if (x > 0) x--;
        else if (y > 0) x = text[--y]!.length;
      } else if (k === "right") {
        if (x < l.length) x++;
        else if (y < text.length - 1) (y++, x = 0);
      } else if (k === "home" || k === "^a") x = 0;
      else if (k === "end" || k === "^e") x = l.length;
      else if (k === "pgup" || k === "pgdn") {
        y = Math.max(0, Math.min(text.length - 1, y + (k === "pgup" ? -H : H)));
        x = Math.min(x, text[y]!.length);
      } else {
        const before: boolean = dirty;
        dirty = true;
        if (k === "enter" && text.length < 2000) {
          text.splice(y, 1, l.slice(0, x), l.slice(x));
          y++;
          x = 0;
        } else if (k === "back" && x > 0) {
          text[y] = l.slice(0, x - 1) + l.slice(x);
          x--;
        } else if (k === "back" && y > 0) {
          x = text[y - 1]!.length;
          text.splice(--y, 2, text[y]! + l);
        } else if (k === "del") text[y] = x < l.length ? l.slice(0, x) + l.slice(x + 1) : l + (text.splice(y + 1, 1)[0] ?? "");
        else if (k === "^k") {
          cut = text.splice(y, 1);
          if (text.length === 0) text.push("");
          y = Math.min(y, text.length - 1);
          x = 0;
        } else if (k === "^u" && cut.length > 0) text.splice(y++, 0, ...cut);
        else if (k.length === 1 || k === "tab") {
          text[y] = l.slice(0, x) + (k === "tab" ? "  " : k) + l.slice(x);
          x += k === "tab" ? 2 : 1;
        } else dirty = before;
      }
    }
  });
};

// ── To look at ──

/** Letters on a grid, in colours. */
class Slate {
  private readonly cells: string[];
  private readonly inks: number[];
  constructor(readonly w: number, readonly h: number) {
    this.cells = Array.from({ length: w * h }, () => " ");
    this.inks = Array.from({ length: w * h }, () => -1);
  }
  put(x: number, y: number, text: string, ink = -1): void {
    [...text].forEach((ch, i) => {
      const at = x + i;
      if (at < 0 || at >= this.w || y < 0 || y >= this.h || ch === "\0") return;
      this.cells[y * this.w + at] = ch;
      this.inks[y * this.w + at] = ink;
    });
  }
  lines(): string[] {
    return Array.from({ length: this.h }, (_, y) => {
      let out = "";
      for (let x = 0; x < this.w; ) {
        const ink = this.inks[y * this.w + x]!;
        let run = "";
        while (x < this.w && this.inks[y * this.w + x] === ink) run += this.cells[y * this.w + x++];
        out += ink < 0 ? run : ink === 9 ? dim(run) : PAINTS[ink % PAINTS.length]!(run);
      }
      return out;
    });
  }
}

const SCENE_MS = 90;
const LONGEST = 2400;
/** Until any key, or until it has gone on for long enough. */
async function scene(c: Call, draw: (s: Slate, t: number) => void, keep: Slate | null = null): Promise<number> {
  const laps = c.tty ? LONGEST : 1;
  return whole(c, ["q"], async () => {
    for (let t = 0; t < laps; t++) {
      const s = keep && keep.w === c.io.cols() ? keep : new Slate(c.io.cols(), c.io.rows());
      if (keep) keep = s;
      draw(s, t);
      paint(c, s.lines());
      if (await c.io.key(SCENE_MS) !== null) return 0;
    }
    return 0;
  });
}

/** `bends[from][to]`, up right down left. */
const BENDS = [["║", "╔", " ", "╗"], ["╝", "═", "╗", " "], [" ", "╚", "║", "╝"], ["╚", " ", "╔", "═"]];
export const pipes: Program = (c) => {
  const heads = [0, 1, 2].map((i) => ({ x: 5 + i * 9, y: 3 + i * 2, way: i, ink: i }));
  let laid = 0;
  return scene(c, (s, t) => {
    if (laid > s.w * s.h * 0.55) {
      laid = 0;
      for (let y = 0; y < s.h; y++) s.put(0, y, " ".repeat(s.w));
    }
    for (const h of heads) for (let k = 0; k < 2; k++) {
      const next = Math.random() < 0.24 ? (h.way + (Math.random() < 0.5 ? 1 : 3)) % 4 : h.way;
      s.put(h.x, h.y, BENDS[h.way]![next]!, h.ink);
      laid++;
      h.way = next;
      h.x += [0, 1, 0, -1][next]!;
      h.y += [-1, 0, 1, 0][next]!;
      if (h.x >= 0 && h.x < s.w && h.y >= 0 && h.y < s.h) continue;
      h.x = (h.x + s.w) % s.w;
      h.y = (h.y + s.h) % s.h;
      h.ink = (h.ink + 1) % PAINTS.length;
    }
    s.put(0, s.h - 1, " bamboo ", t % 20 < 10 ? 2 : 9);
  }, new Slate(c.io.cols(), c.io.rows()));
};

const FISH = [["><>", "<><"], ["><(((o>", "<o)))><"], [">=>", "<=<"], [">-==>", "<==-<"]] as const;
/** Upwards from the bottom of Misty Lake. */
export const aquarium: Program = (c) => {
  const seed = (n: number): number => {
    const v = Math.sin(n * 91.7) * 4375.5;
    return v - Math.floor(v);
  };
  return scene(c, (s, t) => {
    const deep = s.h - 4;
    s.put(0, 1, Array.from({ length: s.w }, (_, x) => "~^~-"[(x + Math.floor(t / 4)) % 4]).join(""), 3);
    s.put(0, 2, Array.from({ length: s.w }, (_, x) => " ^ ~ "[(x * 3 + Math.floor(t / 6)) % 5]).join(""), 3);
    s.put(0, s.h - 1, Array.from({ length: s.w }, (_, x) => ".,_:"[Math.floor(seed(x) * 4)]).join(""), 1);
    for (let i = 0; i < s.w / 9; i++) for (let k = 0; k < Math.min(deep * 0.6, 2 + seed(i + 5) * 4); k++) s.put(Math.floor(seed(i) * s.w), s.h - 2 - k, (k + Math.floor(t / 7) + i) % 2 ? "(" : ")", 2);
    for (let i = 0; i < 9; i++) {
      const back = seed(i + 20) < 0.5, f = FISH[Math.floor(seed(i + 30) * FISH.length)]![back ? 1 : 0], v = 0.12 + seed(i + 40) * 0.5, span = s.w + 24;
      const u = (seed(i + 50) * span + t * v) % span;
      s.put(Math.round(back ? s.w + 10 - u : u - 12), 3 + Math.floor(seed(i + 60) * Math.max(1, deep - 1)), f, i % 5);
    }
    // Those who live here, one at a time
    const n = Math.floor(t / 260) % 4, u = (t % 260) / 260, x = Math.round(u * (s.w + 40)) - 26, mid = 4 + Math.floor(deep / 2);
    if (n === 0) {
      s.put(x, mid, "~~=<(((  (^-^)", 4);
      if (u > 0.4 && u < 0.6) s.put(x + 15, mid - 1, "~ la la", 9);
    } else if (n === 1) s.put(x, 0, "__/(o_o)\\__  (it is not a log)", 2);
    else if (n === 2) {
      const y = Math.min(s.h - 2, 2 + Math.floor(u * 1.6 * deep));
      s.put(Math.floor(s.w * 0.6), y, "[@.@]", 3);
      s.put(Math.floor(s.w * 0.6) + 6, y, "a frog, frozen", 9);
    } else s.put(s.w - x, mid + 2, "(-_-)=[>_  nine cucumbers", 2);
    for (let i = 0; i < 8; i++) s.put(Math.floor(seed(i + 70) * s.w), s.h - 2 - (Math.floor(t / 3 + seed(i + 80) * 60) % Math.max(1, s.h - 5)), "o°."[i % 3]!, 9);
  });
};

/** Chen, and what she leaves behind her. */
export const nyancat: Program = (c) => scene(c, (s, t) => {
  const y = Math.max(1, Math.floor(s.h / 2) - 2), x = Math.floor(s.w / 2) - 4;
  for (let i = 0; i < 18; i++) s.put((Math.floor((i * 37) % s.w) + s.w * 9 - t * (1 + (i % 3))) % s.w, (i * 7) % s.h, i % 4 ? "." : "+", 9);
  for (let k = 0; k < 5; k++) for (let i = 0; i < x; i++) s.put(i, y + Math.floor(k * 0.8) + ((i + t) % 8 < 4 ? 0 : 1), "=", k);
  const hop = t % 8 < 4 ? 0 : 1;
  ["  /\\_/\\ ", " ( ^.^ )", " (  9  )", `~~${t % 4 < 2 ? "/ \\ / \\" : "\\ / \\ /"}`].forEach((l, i) => s.put(x, y + i + hop, l, 1));
  s.put(1, s.h - 1, `You have nyaned for ${(t * SCENE_MS / 1000).toFixed(0)} seconds. Ran is very proud`, 9);
});

/** Five rows of five, one letter in base 32 for each row. */
const FONT: Readonly<Record<string, string>> = {
  A: "ehvhh", B: "uhuhu", C: "fgggf", D: "uhhhu", E: "vgugv", F: "vgugg", G: "fgjhf", H: "hhvhh", I: "e444e", J: "722ic", K: "hisih", L: "ggggv", M: "hrlhh", N: "hpljh", O: "ehhhe", P: "uhugg", Q: "ehlid", R: "uhuih", S: "fge1u", T: "v4444", U: "hhhhe", V: "hhha4", W: "hhlrh", X: "ha4ah", Y: "ha444", Z: "v248v",
  0: "ejlpe", 1: "4c44e", 2: "u1egv", 3: "u1e1u", 4: "iiv22", 5: "vgu1u", 6: "eguhe", 7: "v1244", 8: "ehehe", 9: "ehf1e", "!": "44404", "?": "eh204", ".": "00004", ",": "00048", "-": "00e00", ":": "04040", "'": "44000", "+": "04e40", "/": "1248g",
};
export const figlet: Program = (c) => {
  const text = c.args.filter((a) => !a.startsWith("-")).join(" ") || (c.stdin ?? "").trim() || "Gensokyo", across = Math.max(3, Math.floor(c.io.cols() / 6));
  const rows: string[] = [];
  for (const word of text.toUpperCase().slice(0, 90).split(/\s+/)) {
    const last = rows[rows.length - 1];
    if (last !== undefined && last.length + 1 + word.length <= across) rows[rows.length - 1] = `${last} ${word}`;
    else rows.push(...(word.match(new RegExp(`.{1,${across}}`, "g")) ?? []));
  }
  for (const r of rows) {
    for (let y = 0; y < 5; y++) c.out(`${[...r].map((ch) => parseInt(FONT[ch]?.[y] ?? "0", 32).toString(2).padStart(5, "0").replace(/1/g, "#").replace(/0/g, " ")).join(" ").trimEnd()}\n`);
    c.out("\n");
  }
};

/** Seven colours, of which we have five. Alice has the other two. */
export const lolcat: Program = (c) => {
  const t = input(c, flags(c.args).rest);
  if (t === null) return 1;
  const l = linesOf(t.replace(/\x1b\[\d+m/g, ""));
  c.out(l.map((row, y) => `${row.replace(/.{1,5}/g, (bit, x: number) => PAINTS[Math.floor(x / 5 + y) % PAINTS.length]!(bit))}\n`).join(""));
};
