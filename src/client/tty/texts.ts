/** Things that are done to files, for whoever does them more than once a year (`texts.ts`). Fetched when the first of them is asked for. */
import { base, dir, type File, file, join, kidsOf, may, textOf } from "./files";
import { blue, dim, gold, green, red } from "./say";
import { human } from "./screens";
import type { Call, Program } from "./shell";
import { copy, ends, flags, input, linesOf, why } from "./tools";
import { noise } from "./wrapped";

// ── The same, or not ──

type Step = { sign: " " | "-" | "+"; text: string; a: number; b: number };
/** What has to be done to the one to have the other, line by line. */
export function steps(a: readonly string[], b: readonly string[]): Step[] {
  let from = 0, x = a.length, y = b.length;
  while (from < x && from < y && a[from] === b[from]) from++;
  while (x > from && y > from && a[x - 1] === b[y - 1]) (x--, y--);
  const n = x - from, m = y - from, out: Step[] = a.slice(0, from).map((text, i) => ({ sign: " ", text, a: i, b: i }));
  if (n * m < 4_000_000) {
    const far = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) far[i]![j] = a[from + i] === b[from + j] ? far[i + 1]![j + 1]! + 1 : Math.max(far[i + 1]![j]!, far[i]![j + 1]!);
    for (let i = 0, j = 0; i < n || j < m; ) {
      if (i < n && j < m && a[from + i] === b[from + j]) out.push({ sign: " ", text: a[from + i]!, a: from + i++, b: from + j++ });
      else if (i < n && (j >= m || far[i + 1]![j]! >= far[i]![j + 1]!)) out.push({ sign: "-", text: a[from + i]!, a: from + i++, b: from + j });
      else out.push({ sign: "+", text: b[from + j]!, a: from + i, b: from + j++ });
    }
  } else {
    for (let i = from; i < x; i++) out.push({ sign: "-", text: a[i]!, a: i, b: from });
    for (let j = from; j < y; j++) out.push({ sign: "+", text: b[j]!, a: x, b: j });
  }
  for (let i = x, j = y; i < a.length; i++, j++) out.push({ sign: " ", text: a[i]!, a: i, b: j });
  return out;
}

/** With three lines round it. Nothing, if there is nothing to say. */
export function unified(a: string, b: string, from: string, to: string, round = 3): string {
  const l = steps(linesOf(a), linesOf(b)), hot = l.flatMap((s, i) => (s.sign === " " ? [] : [i]));
  if (hot.length === 0) return "";
  let out = `--- ${from}\n+++ ${to}\n`;
  for (let k = 0; k < hot.length; ) {
    const first = Math.max(0, hot[k]! - round);
    let last = hot[k]!;
    while (k < hot.length && hot[k]! <= last + round * 2 + 1) last = hot[k++]!;
    const hunk = l.slice(first, Math.min(l.length, last + round + 1)), n = hunk.filter((s) => s.sign !== "+").length, m = hunk.filter((s) => s.sign !== "-").length;
    const at = (start: number, count: number) => `${count === 0 ? start : start + 1}${count === 1 ? "" : `,${count}`}`;
    out += `@@ -${at(hunk[0]!.a, n)} +${at(hunk[0]!.b, m)} @@\n${hunk.map((s) => `${s.sign}${s.text}\n`).join("")}`;
  }
  return out;
}
export const tinted = (t: string): string => t.replace(/^.*$/gm, (l) => (l === "" ? l : /^(---|\+\+\+|diff |index )/.test(l) ? gold(l) : l[0] === "@" ? blue(l) : l[0] === "+" ? green(l) : l[0] === "-" ? red(l) : l));

function diff(c: Call): number {
  const o = flags(c.args, "U"), [x, y] = o.rest;
  if (!x || !y) return why(c, "operand", "missing. It takes two, as Wriggle and the moth found") + 1;
  let code = 0;
  const one = (p: string, q: string): void => {
    let [a, b] = [p, q].map((n) => (n === "-" ? (c.stdin ?? "") : c.sh.read(n, c.level)));
    if (a instanceof Error || b instanceof Error) {
      const [n, e] = a instanceof Error ? [p, a] : [q, b as Error];
      code = why(c, n, e.message) + 1;
      return;
    }
    const plain = (t: string) => linesOf(t).map((l) => (o.has.has("w") ? l.replace(/\s/g, "") : o.has.has("b") ? l.replace(/\s+/g, " ").trimEnd() : o.has.has("i") ? l.toLowerCase() : l)).join("\n");
    if (a === b || (["w", "b", "i"].some((f) => o.has.has(f)) && plain(a!) === plain(b!))) return;
    code = Math.max(code, 1);
    if (o.has.has("q")) return c.out(`Files ${p} and ${q} differ\n`);
    if (o.has.has("u") || o.has.has("U") || o.has.has("unified")) {
      const t = unified(a!, b!, p, q, Number(o.val.get("U") ?? 3));
      return c.out(c.tty ? tinted(t) : t);
    }
    if (o.has.has("y")) {
      const w = Math.max(10, Math.floor((c.io.cols() - 4) / 2)), l = steps(linesOf(a!), linesOf(b!));
      for (let i = 0; i < l.length; i++) {
        const s = l[i]!, two = s.sign === "-" && l[i + 1]?.sign === "+";
        c.out(`${(s.sign === "+" ? "" : s.text).slice(0, w).padEnd(w)} ${two ? "|" : s.sign === "-" ? "<" : s.sign === "+" ? ">" : " "} ${(two ? l[++i]!.text : s.sign === "-" ? "" : s.text).slice(0, w)}`.trimEnd() + "\n");
      }
      return;
    }
    const l = steps(linesOf(a!), linesOf(b!)), span = (i: number, n: number) => (n > 1 ? `${i + 1},${i + n}` : `${n === 0 ? i : i + 1}`), ink = (f: (s: string) => string, s: string) => (c.tty ? f(s) : s);
    for (let i = 0; i < l.length; ) {
      if (l[i]!.sign === " ") {
        i++;
        continue;
      }
      const from = i;
      while (i < l.length && l[i]!.sign !== " ") i++;
      const less = l.slice(from, i).filter((s) => s.sign === "-"), more = l.slice(from, i).filter((s) => s.sign === "+");
      c.out(`${ink(blue, `${span(l[from]!.a, less.length)}${less.length === 0 ? "a" : more.length === 0 ? "d" : "c"}${span(more[0]?.b ?? l[from]!.b, more.length)}`)}\n${less.map((s) => `${ink(red, `< ${s.text}`)}\n`).join("")}${less.length > 0 && more.length > 0 ? "---\n" : ""}${more.map((s) => `${ink(green, `> ${s.text}`)}\n`).join("")}`);
    }
  };
  const both = (p: string, q: string): void => {
    const f = c.sh.at(p, c.level), g = c.sh.at(q, c.level);
    if (typeof f === "string" || typeof g === "string" || f.kind !== "dir" || g.kind !== "dir") return one(typeof f !== "string" && f.kind === "dir" ? `${p}/${base(q)}` : p, typeof g !== "string" && g.kind === "dir" ? `${q}/${base(p)}` : q);
    for (const k of [...new Set([...kidsOf(f).keys(), ...kidsOf(g).keys()])].sort()) {
      const u = kidsOf(f).get(k), v = kidsOf(g).get(k);
      if (!u || !v) {
        c.out(`Only in ${u ? p : q}: ${k}\n`);
        code = Math.max(code, 1);
      } else if (u.kind === "dir" && v.kind === "dir") {
        if (o.has.has("r")) both(`${p}/${k}`, `${q}/${k}`);
        else c.out(`Common subdirectories: ${p}/${k} and ${q}/${k}\n`);
      } else one(`${p}/${k}`, `${q}/${k}`);
    }
  };
  both(x, y);
  return code;
}

/** Null: it does not fit, and has not been touched. */
export function patched(text: string, hunks: readonly string[][]): string | null {
  const l = linesOf(text);
  let off = 0;
  for (const h of hunks) {
    const at = Number(/^@@ -(\d+)/.exec(h[0]!)?.[1] ?? 1), old = h.slice(1).filter((s) => s[0] !== "+").map((s) => s.slice(1)), now = h.slice(1).filter((s) => s[0] !== "-").map((s) => s.slice(1));
    let i = Math.max(0, at - 1 + off), found = -1;
    if (old.length === 0) found = Math.min(l.length, at + off);
    else for (let d = 0; d <= l.length && found < 0; d++) for (const k of [i + d, i - d]) if (k >= 0 && found < 0 && old.every((s, n) => l[k + n] === s)) found = k;
    if (found < 0) return null;
    l.splice(found, old.length, ...now);
    off += now.length - old.length + (found - i);
    i = found;
  }
  return ends(l);
}

function patch(c: Call): number {
  const o = flags(c.args, "pi"), t = o.val.has("i") ? c.sh.read(o.val.get("i")!, c.level) : c.stdin;
  if (t === null || t instanceof Error) return why(c, o.val.get("i") ?? "input", t instanceof Error ? t.message : "nothing was piped in. Alice does the patches here, and she would like to see one");
  let code = 0, any = false;
  for (const part of t.split(/^(?=--- )/m)) {
    const l = part.split("\n"), from = /^--- (?:[ab]\/)?(\S+)/.exec(l[0] ?? "")?.[1], to = /^\+\+\+ (?:[ab]\/)?(\S+)/.exec(l[1] ?? "")?.[1];
    if (!from || !to) continue;
    any = true;
    const strip = (n: string) => (o.val.has("p") && !/^--- [ab]\//.test(l[0]!) ? n.split("/").slice(Number(o.val.get("p"))).join("/") : n), name = o.rest[0] ?? strip(from === "/dev/null" ? to : typeof c.sh.at(from, c.level) !== "string" ? from : to);
    const hunks: string[][] = [];
    for (const s of l.slice(2)) if (s.startsWith("@@")) hunks.push([s]);
    else if (/^[ +-]/.test(s)) hunks[hunks.length - 1]?.push(s);
    if (o.has.has("R")) for (const h of hunks) h.forEach((s, i) => (h[i] = i === 0 ? s.replace(/-(\S+) \+(\S+)/, "-$2 +$1") : s[0] === "+" ? `-${s.slice(1)}` : s[0] === "-" ? `+${s.slice(1)}` : s));
    const was = c.sh.read(name, c.level), now = patched(was instanceof Error ? "" : was, hunks);
    c.out(`patching file ${name}\n`);
    const bad = now === null ? "Hunk FAILED. Alice says that it is the wrong doll" : o.has.has("dry-run") ? null : c.sh.write(name, now, false, c.level);
    if (bad) code = why(c, name, bad);
  }
  return any ? code : why(c, "input", "only garbage was found in the patch input. Rin will take it") + 1;
}

// ── Numbers for it ──

/** The old one. Everybody knows that it is broken, and everybody still has it at home. */
export function md5(b: Uint8Array): string {
  const K = Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32)), R = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21];
  const n = ((b.length + 72) >> 6) << 6, m = new Uint8Array(n), v = new DataView(m.buffer);
  m.set(b);
  m[b.length] = 0x80;
  v.setUint32(n - 8, (b.length << 3) >>> 0, true);
  v.setUint32(n - 4, Math.floor(b.length / 2 ** 29), true);
  let [a0, b0, c0, d0] = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476];
  for (let at = 0; at < n; at += 64) {
    let [a, x, y, z] = [a0!, b0!, c0!, d0!];
    for (let i = 0; i < 64; i++) {
      const q = i >> 4, f = q === 0 ? (x & y) | (~x & z) : q === 1 ? (z & x) | (~z & y) : q === 2 ? x ^ y ^ z : y ^ (x | ~z), g = [i, 5 * i + 1, 3 * i + 5, 7 * i][q]! % 16;
      const s = (f + a + K[i]! + v.getUint32(at + g * 4, true)) | 0, r = R[q * 4 + (i % 4)]!;
      [a, z, y, x] = [z, y, x, (x + ((s << r) | (s >>> (32 - r)))) | 0];
    }
    [a0, b0, c0, d0] = [(a0! + a) | 0, (b0! + x) | 0, (c0! + y) | 0, (d0! + z) | 0];
  }
  const w = new DataView(new ArrayBuffer(16));
  [a0, b0, c0, d0].forEach((h, i) => w.setInt32(i * 4, h!, true));
  return hex(new Uint8Array(w.buffer));
}
export const hex = (b: Uint8Array): string => [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
const raw = (t: string): Uint8Array<ArrayBuffer> => new TextEncoder().encode(t);
export async function digest(kind: string, t: string): Promise<string> {
  if (kind === "md5") return md5(raw(t));
  // Not on every page. On those it is not on, nobody is safe anyway
  if (!globalThis.crypto?.subtle) return "9".repeat(64);
  return hex(new Uint8Array(await crypto.subtle.digest(`SHA-${kind.replace("sha", "")}`, raw(t))));
}
function cksum(b: Uint8Array): number {
  let v = 0;
  const eat = (x: number) => {
    v ^= x << 24;
    for (let k = 0; k < 8; k++) v = v & 0x80000000 ? (v << 1) ^ 0x04c11db7 : v << 1;
  };
  b.forEach(eat);
  for (let n = b.length; n > 0; n = Math.floor(n / 256)) eat(n & 255);
  return ~v >>> 0;
}
const summed = (kind: string): Program => async (c) => {
  const o = flags(c.args), names = o.rest.length > 0 ? o.rest : ["-"];
  let code = 0;
  if (o.has.has("c") || o.has.has("check")) {
    const t = input(c, o.rest);
    if (t === null) return 1;
    for (const l of linesOf(t)) {
      const m = /^([0-9a-f]+) [ *](.+)$/.exec(l), f = m && c.sh.read(m[2]!, c.level), ok = m && !(f instanceof Error) && (await digest(kind, f!)) === m[1];
      if (!ok) code = 1;
      c.out(`${m?.[2] ?? l}: ${ok ? "OK" : "FAILED"}\n`);
    }
    if (code) c.err(`${c.name}: WARNING: somebody has been at it. Nue is not saying what it was before\n`);
    return code;
  }
  for (const n of names) {
    const t = input(c, n === "-" ? [] : [n]);
    if (t === null) code = 1;
    else c.out(`${await digest(kind, t)}  ${n}\n`);
  }
  return code;
};

/** What it is really made of. */
function dump(c: Call): number {
  const o = flags(c.args, "NnjsAtc"), t = c.name === "xxd" && o.has.has("r") ? null : input(c, o.rest);
  if (c.name === "xxd" && o.has.has("r")) {
    const s = input(c, o.rest);
    if (s === null) return 1;
    const h = o.has.has("p") ? s.replace(/\s/g, "") : linesOf(s).map((l) => l.replace(/^[0-9a-f]+: ?/i, "").split("  ")[0]!.replace(/\s/g, "")).join("");
    c.out(new TextDecoder().decode(Uint8Array.from(h.match(/../g) ?? [], (x) => parseInt(x, 16))));
    return 0;
  }
  if (t === null) return 1;
  const all = raw(t), n = o.val.get("N") ?? o.val.get("n") ?? (c.name === "xxd" ? o.val.get("l") : undefined), b = n === undefined ? all : all.slice(0, Number(n)), rows: string[] = [];
  const seen = (r: Uint8Array) => [...r].map((x) => (x > 31 && x < 127 ? String.fromCharCode(x) : ".")).join("");
  if (c.name === "xxd" && o.has.has("p")) return c.out(ends(hex(b).match(/.{1,60}/g) ?? [])), 0;
  const canon = c.name === "hd" || (c.name === "hexdump" && o.has.has("C")), kind = c.name === "od" ? (o.has.has("c") ? "c" : (o.val.get("t") ?? (o.has.has("x") ? "x2" : "o2"))) : "x2";
  for (let i = 0; i < b.length; i += 16) {
    const r = b.slice(i, i + 16), h = [...r].map((x) => x.toString(16).padStart(2, "0"));
    if (c.name === "xxd") rows.push(`${i.toString(16).padStart(8, "0")}: ${(h.join("").match(/.{1,4}/g) ?? []).join(" ").padEnd(39)}  ${seen(r)}`);
    else if (canon) rows.push(`${i.toString(16).padStart(8, "0")}  ${`${h.slice(0, 8).join(" ").padEnd(23)}  ${h.slice(8).join(" ")}`.padEnd(50)}|${seen(r)}|`);
    else {
      const at = c.name === "od" ? i.toString(8).padStart(7, "0") : i.toString(16).padStart(7, "0"), two = (f: (v: number) => string) => Array.from({ length: Math.ceil(r.length / 2) }, (_, k) => f(r[k * 2]! | ((r[k * 2 + 1] ?? 0) << 8)));
      const cells = kind === "c" ? [...r].map((x) => (({ 0: "\\0", 7: "\\a", 8: "\\b", 9: "\\t", 10: "\\n", 11: "\\v", 12: "\\f", 13: "\\r" }[x] ?? (x > 31 && x < 127 ? String.fromCharCode(x) : x.toString(8).padStart(3, "0")))).padStart(3)) : /^x1/.test(kind) ? h : /^[du]1/.test(kind) ? [...r].map((x) => String(x).padStart(3)) : /^x/.test(kind) ? two((v) => v.toString(16).padStart(4, "0")) : two((v) => v.toString(8).padStart(6, "0"));
      rows.push(`${o.val.get("A") === "n" ? "" : at}${cells.map((x) => ` ${x}`).join("")}`);
    }
  }
  if (c.name !== "xxd" && o.val.get("A") !== "n") rows.push(c.name === "od" ? b.length.toString(8).padStart(7, "0") : b.length.toString(16).padStart(canon ? 8 : 7, "0"));
  c.out(ends(rows));
  return 0;
}

// ── Smaller ──

const FOLDS: Readonly<Record<string, readonly [how: string, end: string, name: string]>> = { gzip: ["z", ".gz", "gzip"], bzip2: ["j", ".bz2", "bzip2"], xz: ["J", ".xz", "xz"], zstd: ["s", ".zst", "zstd"], lz4: ["4", ".lz4", "lz4"] };
const fold = (kind: string, out = false, show = false): Program => (c) => {
  const o = flags(c.args, "T"), [how, end] = FOLDS[kind]!, back = out || o.has.has("d") || o.has.has("decompress"), see = show || o.has.has("c") || o.has.has("stdout");
  if (o.rest.length === 0) {
    // Through a pipe it is as large as before. It only looks smaller
    if (c.stdin === null) return why(c, "stdin", "is a terminal. It would be all over the glass");
    c.out(c.stdin);
    return 0;
  }
  let code = 0;
  for (const n of o.rest) {
    const f = c.sh.at(n, c.level), full = join(c.level.cwd, n);
    const bad = typeof f === "string" ? f : f.kind === "dir" ? "Is a directory -- ignored. tar first" : !may(f, c.level.user, 4) ? "Permission denied" : back && f.pack?.how !== how ? `not in ${kind} format` : !back && f.pack ? "already folded. It does not get smaller by wishing" : null;
    if (bad) {
      code = why(c, n, bad);
      continue;
    }
    const was = f as File, to = back ? full.replace(new RegExp(`\\.(${end.slice(1)}|t(gz|bz2|xz))$`), (_, e: string) => (e[0] === "t" ? ".tar" : "")) : full + end;
    const now: File = !back ? { ...file(noise(n, how), c.level.user), size: Math.ceil((was.size ?? textOf(was).length) * 0.42) + 20, pack: { how, kids: new Map([[base(full), copy(was, c.level.user)]]), one: true } } : was.pack!.one ? copy([...was.pack!.kids.values()][0]!, c.level.user) : { ...copy(was, c.level.user), pack: { how: "", kids: was.pack!.kids } };
    if (see) {
      c.out(textOf(now));
      continue;
    }
    if (o.has.has("t")) continue;
    const worse = c.sh.put(to === full ? `${full}.out` : to, now, c.level) ?? (o.has.has("k") || kind === "zstd" || kind === "lz4" ? null : c.sh.put(full, null, c.level));
    if (worse) code = why(c, n, worse);
    else if (o.has.has("v") && !back) c.err(`${n}:\t 58.0% -- replaced with ${n}${end}. Suika does it to 99.9%\n`);
  }
  return code;
};

const boxed = (c: Call, name: string, kids: Map<string, File>, how: string): string | null => c.sh.put(join(c.level.cwd, name), { ...file(noise(name, how), c.level.user), pack: { how, kids } }, c.level);
function inside(kids: Map<string, File>, pad = ""): Array<[string, File]> {
  return [...kids].flatMap(([k, f]): Array<[string, File]> => [[`${pad}${k}${f.kind === "dir" ? "/" : ""}`, f], ...(f.kind === "dir" ? inside(kidsOf(f), `${pad}${k}/`) : [])]);
}
/** `zip`, `7z a`. */
function box(c: Call, name: string, things: string[], how: string, says: string): number {
  const old = c.sh.at(name, c.level), kids = new Map<string, File>(typeof old === "string" ? [] : (old.pack?.kids ?? []));
  for (const n of things) {
    const f = c.sh.at(n, c.level);
    if (typeof f === "string" || (f.kind !== "dir" && !may(f, c.level.user, 4))) return why(c, n, typeof f === "string" ? f : "Permission denied");
    kids.set(base(join(c.level.cwd, n)), copy(f, c.level.user, c.level.user));
  }
  const bad = boxed(c, name, kids, how);
  if (bad) return why(c, name, bad);
  if (says) for (const [k, f] of inside(kids)) c.out(`  ${says}: ${k} ${f.kind === "dir" ? "(stored 0%)" : "(deflated 42%)"}\n`);
  return 0;
}
/** `unzip`, `unrar x`, `7z x`. */
function unbox(c: Call, name: string, to: string, only: "look" | "take"): number {
  const f = c.sh.at(name, c.level);
  if (typeof f === "string") return why(c, name, `cannot find or open it. ${f}`) + 8;
  if (!f.pack) return why(c, name, "End-of-central-directory signature not found. There is no zip in here, and there may never have been") + 8;
  const all = inside(f.pack.kids);
  if (only === "look") {
    c.out(`Archive:  ${name}\n   Length   Name\n${all.map(([k, g]) => `${String(g.kind === "dir" ? 0 : (g.size ?? textOf(g).length)).padStart(9)}   ${k}\n`).join("")}${String(all.length).padStart(9)} files. None of them minds\n`);
    return 0;
  }
  c.out(`Archive:  ${name}\n`);
  for (const [k, g] of f.pack.kids) {
    const bad = c.sh.put(join(join(c.level.cwd, to), k), copy(g, c.level.user), c.level);
    if (bad) return why(c, k, bad);
  }
  c.out(all.map(([k, g]) => `${g.kind === "dir" ? "   creating" : "  inflating"}: ${k}\n`).join(""));
  return 0;
}

// ── How many lines there are of it ──

const TONGUES: Readonly<Record<string, string>> = { ts: "TypeScript", js: "JavaScript", py: "Python", sh: "Shell", rs: "Rust", c: "C", h: "C Header", cpp: "C++", go: "Go", md: "Markdown", json: "JSON", toml: "TOML", yml: "YAML", yaml: "YAML", txt: "Plain Text", html: "HTML", css: "CSS", lean: "Lean", tex: "TeX", java: "Java", rb: "Ruby", sql: "SQL", spell: "Spell Card" };
async function tokei(c: Call): Promise<number> {
  const all = new Map<string, number[]>(), go = (name: string, f: File, deep: number): void => {
    if (f.unlisted || deep > 9) return;
    if (f.kind === "dir") {
      if (may(f, c.level.user, 5) && !/^(\.git|node_modules|target|\.venv)$/.test(name)) for (const [k, v] of kidsOf(f)) go(k, v, deep + 1);
      return;
    }
    const kind = /^(Makefile|Dockerfile)$/.test(name) ? name : TONGUES[/\.(\w+)$/.exec(name)?.[1] ?? ""];
    if (!kind || f.prog || f.pack || !may(f, c.level.user, 4)) return;
    const l = linesOf(textOf(f)), blank = l.filter((x) => !x.trim()).length, notes = l.filter((x) => /^\s*(\/\/|#|\/\*|\*|--|<!--)/.test(x)).length + (kind === "Markdown" ? 0 : 0), n = all.get(kind) ?? [0, 0, 0, 0, 0];
    [1, l.length, l.length - blank - notes, notes, blank].forEach((x, i) => (n[i]! += x));
    all.set(kind, n);
  };
  for (const n of flags(c.args).rest.concat(flags(c.args).rest.length > 0 ? [] : ["."])) {
    const f = c.sh.at(n, c.level);
    if (typeof f === "string") return why(c, n, f);
    go(base(join(c.level.cwd, n)), f, 0);
  }
  const line = (name: string, n: readonly (number | string)[]) => ` ${name.padEnd(14)}${n.map((x) => String(x).padStart(8)).join("")}\n`, rule = `${"=".repeat(56)}\n`;
  const rows = [...all].sort((a, b) => b[1][2]! - a[1][2]!), sum = [0, 1, 2, 3, 4].map((i) => rows.reduce((a, [, n]) => a + n[i]!, 0));
  c.out(`${rule}${line("Language", ["Files", "Lines", "Code", "Comments", "Blanks"])}${rule}${rows.map(([k, n]) => line(k, n)).join("")}${rule}${line("Total", sum)}${rule}`);
  if (c.tty) c.out(dim("(tokei is also a clock. Sakuya wound it, so this took no time)\n"));
  return 0;
}

// ── Sums with something behind the point ──

/** `scale=2; 10/3`. */
export function bc(text: string, fine = false): string[] {
  let scale = fine ? 20 : 0;
  const names = new Map<string, number>(), out: string[] = [];
  for (const raw of text.replace(/#.*$/gm, "").split(/[;\n]/)) {
    const s = raw.replace(/\s+/g, "");
    if (!s || s === "quit") continue;
    let i = 0;
    const cut = (v: number, n = scale) => {
      const p = 10 ** Math.min(n, 12);
      return Math.trunc(v * p + (v < 0 ? -1e-9 : 1e-9)) / p;
    };
    const atom = (): number => {
      if (s[i] === "-") return i++, -atom();
      if (s[i] === "(") {
        i++;
        const v = sum();
        if (s[i++] !== ")") throw new Error("syntax error");
        return v;
      }
      const m = /^(?:(\d*\.?\d+|\d+\.)|([a-z]\w*)(\()?)/.exec(s.slice(i));
      if (!m) throw new Error("syntax error");
      i += m[0].length;
      if (m[1]) return Number(m[1]);
      if (!m[3]) return m[2] === "scale" ? scale : (names.get(m[2]!) ?? 0);
      const v = sum();
      i++;
      const f = { sqrt: Math.sqrt, s: Math.sin, c: Math.cos, a: Math.atan, l: Math.log, e: Math.exp, length: (x: number) => String(Math.abs(x)).replace(".", "").length }[m[2]!];
      if (!f) throw new Error(`Function ${m[2]} not defined`);
      return cut(f(v));
    };
    const power = (): number => {
      const v = atom();
      return s[i] === "^" ? (i++, v ** power()) : v;
    };
    const times = (): number => {
      let v = power();
      while (s[i] && "*/%".includes(s[i]!)) {
        const o = s[i++], w = power();
        if (o !== "*" && w === 0) throw new Error("divide by zero");
        v = o === "*" ? v * w : o === "/" ? cut(v / w) : v - Math.trunc(v / w) * w;
      }
      return v;
    };
    const sum = (): number => {
      let v = times();
      while (s[i] === "+" || s[i] === "-") v = s[i++] === "+" ? v + times() : v - times();
      return v;
    };
    const set = /^([a-z]\w*)=(?!=)/.exec(s);
    if (set) i = set[0].length;
    let v = sum();
    const than = /^(==|!=|<=|>=|<|>)/.exec(s.slice(i))?.[0];
    if (than) {
      i += than.length;
      const w = sum();
      v = Number(than === "==" ? v === w : than === "!=" ? v !== w : than === "<=" ? v <= w : than === ">=" ? v >= w : than === "<" ? v < w : v > w);
    }
    if (i < s.length) throw new Error("syntax error");
    if (set?.[1] === "scale") scale = Math.max(0, Math.floor(v));
    else if (set) names.set(set[1]!, v);
    else {
      const places = Math.min(12, Math.max(scale > 0 && s.includes("/") ? scale : 0, ...(s.match(/\.\d+/g) ?? []).map((d) => d.length - 1), /[a-z]/.test(s) ? scale : 0));
      out.push((Number.isInteger(v) && places === 0 ? (Math.abs(v) < 1e21 ? BigInt(v).toString() : String(v)) : v.toFixed(places)).replace(/^(-?)0\./, "$1."));
    }
  }
  return out;
}

const each = (f: (l: string[], o: ReturnType<typeof flags>, c: Call) => string[], withValue = ""): Program => (c) => {
  const o = flags(c.args, withValue), t = input(c, o.rest);
  if (t === null) return 1;
  c.out(ends(f(linesOf(t), o, c)));
  return 0;
};
/** Two files at once. */
const two = (f: (a: string[], b: string[], o: ReturnType<typeof flags>) => string[], withValue = ""): Program => (c) => {
  const o = flags(c.args, withValue), [a, b] = o.rest.map((n) => input(c, [n]));
  if (o.rest.length < 2) return why(c, "operand", "missing. It takes two");
  if (a === null || b === null || a === undefined || b === undefined) return 1;
  c.out(ends(f(linesOf(a), linesOf(b), o)));
  return 0;
};
const path = (c: Call): number => {
  const o = flags(c.args);
  let code = 0;
  for (const n of o.rest) {
    const full = join(c.level.cwd, n), there = typeof c.sh.at(n, c.level) !== "string";
    if (c.name === "readlink" && !["f", "e", "m"].some((k) => o.has.has(k))) code = 1;
    else if (!there && (o.has.has("e") || typeof c.sh.at(join(full, ".."), c.level) === "string")) code = why(c, n, "No such file or directory");
    else c.out(`${full}\n`);
  }
  return code;
};

export const shelf = (): Record<string, Program> => ({
  diff, patch, tokei,
  sdiff: (c) => c.run(["diff", "-y", ...c.args]),
  cmp: (c) => {
    const o = flags(c.args), [x = "", y = ""] = o.rest, a = input(c, [x]), b = input(c, [y]);
    if (a === null || b === null) return 2;
    if (a === b) return 0;
    let i = 0;
    while (i < a.length && a[i] === b[i]) i++;
    if (!o.has.has("s")) {
      if (i >= Math.min(a.length, b.length)) c.err(`cmp: EOF on ${a.length < b.length ? x : y} after byte ${i}\n`);
      else c.out(`${x} ${y} differ: char ${i + 1}, line ${a.slice(0, i).split("\n").length}\n`);
    }
    return 1;
  },
  comm: (c) => {
    const less = new Set(c.args.filter((a) => /^-[123]+$/.test(a)).join(""));
    return two((a, b) => {
    const out: string[] = [], col = (n: number, l: string) => !less.has(String(n)) && out.push(`${"\t".repeat([1, 2].slice(0, n - 1).filter((k) => !less.has(String(k))).length)}${l}`);
    for (let i = 0, j = 0; i < a.length || j < b.length; ) {
      if (j >= b.length || (i < a.length && a[i]! < b[j]!)) col(1, a[i++]!);
      else if (i >= a.length || b[j]! < a[i]!) col(2, b[j++]!);
      else (col(3, a[i++]!), j++);
    }
    return out;
    })({ ...c, args: c.args.filter((a) => !/^-[123]+$/.test(a)) });
  },
  join: two((a, b, o) => {
    const t = o.val.get("t"), cut = (l: string) => (t ? l.split(t) : l.trim().split(/\s+/)), k1 = Number(o.val.get("1") ?? o.val.get("j") ?? 1) - 1, k2 = Number(o.val.get("2") ?? o.val.get("j") ?? 1) - 1;
    const out: string[] = [], met = new Set<string>(), rest = (f: string[], k: number) => f.filter((_, i) => i !== k), keep = o.val.get("a");
    for (const l of a) {
      const f = cut(l), hits = b.filter((m) => cut(m)[k2] === f[k1]);
      for (const m of hits) {
        met.add(m);
        out.push([f[k1]!, ...rest(f, k1), ...rest(cut(m), k2)].join(t ?? " "));
      }
      if (hits.length === 0 && keep === "1") out.push(f.join(t ?? " "));
    }
    if (keep === "2") for (const m of b) if (!met.has(m)) out.push(cut(m).join(t ?? " "));
    return out;
  }, "t12ja"),
  paste: (c) => {
    const o = flags(c.args, "d"), d = [...(o.val.get("d") ?? "\t").replace(/\\t/g, "\t").replace(/\\n/g, "\n").replace(/\\0/g, "")], names = o.rest.length > 0 ? o.rest : ["-"], dashes = names.filter((n) => n === "-").length;
    const all: string[][] = [];
    let k = 0;
    for (const n of names) {
      const t = input(c, n === "-" ? [] : [n]);
      if (t === null) return 1;
      all.push(n === "-" && dashes > 1 ? linesOf(t).filter((_, i) => i % dashes === k) : linesOf(t));
      if (n === "-") k++;
    }
    const glue = (l: string[]) => l.reduce((a, x, i) => (i === 0 ? x : `${a}${d.length > 0 ? d[(i - 1) % d.length] : ""}${x}`), "");
    c.out(ends(o.has.has("s") ? all.map(glue) : Array.from({ length: Math.max(...all.map((l) => l.length)) }, (_, i) => glue(all.map((l) => l[i] ?? "")))));
    return 0;
  },
  column: each((l, o, c) => {
    const rows = l.map((x) => (o.val.has("s") ? x.split(o.val.get("s")!) : x.trim().split(/\s+/))), glue = o.val.get("o") ?? "  ";
    if (o.has.has("t")) {
      const w = rows.reduce<number[]>((a, r) => (r.forEach((x, i) => (a[i] = Math.max(a[i] ?? 0, x.length))), a), []);
      return rows.map((r) => r.map((x, i) => (i === r.length - 1 ? x : x.padEnd(w[i]!))).join(glue));
    }
    const w = Math.ceil((Math.max(1, ...l.map((x) => x.length)) + 1) / 8) * 8, across = Math.max(1, Math.floor(c.io.cols() / w)), down = Math.ceil(l.length / across);
    return Array.from({ length: down }, (_, y) => Array.from({ length: across }, (_x, x) => (l[x * down + y] ?? "").padEnd(w)).join("").trimEnd());
  }, "so"),
  fold: each((l, o) => l.flatMap((x) => {
    const w = Number(o.val.get("w") ?? 80), out: string[] = [];
    let rest = x;
    while (rest.length > w) {
      const at = o.has.has("s") ? rest.lastIndexOf(" ", w - 1) + 1 || w : w;
      out.push(rest.slice(0, at));
      rest = rest.slice(at);
    }
    return [...out, rest];
  }), "w"),
  fmt: each((l, o) => {
    const w = Number(o.val.get("w") ?? 75), out: string[] = [];
    let line = "";
    const flush = () => {
      if (line) out.push(line);
      line = "";
    };
    for (const x of l) {
      if (!x.trim()) {
        flush();
        out.push("");
      } else for (const word of x.trim().split(/\s+/)) {
        if (line && line.length + 1 + word.length > w) flush();
        line = line ? `${line} ${word}` : (/^\s*/.exec(line)?.[0] ?? "") + word;
      }
    }
    flush();
    return out;
  }, "w"),
  expand: each((l, o) => l.map((x) => {
    const n = Number(o.val.get("t") ?? 8);
    let out = "";
    for (const ch of x) out += ch === "\t" ? " ".repeat(n - (out.length % n)) : ch;
    return out;
  }), "t"),
  unexpand: each((l) => l.map((x) => x.replace(/^( {8})+/, (s) => "\t".repeat(s.length / 8)))),
  shuf: (c) => {
    const o = flags(c.args, "ni"), m = /^(\d+)-(\d+)$/.exec(o.val.get("i") ?? ""), t = m || o.has.has("e") ? "" : input(c, o.rest);
    if (t === null) return 1;
    const l = m ? Array.from({ length: Math.min(9999, Number(m[2]) - Number(m[1]) + 1) }, (_, i) => String(Number(m[1]) + i)) : o.has.has("e") ? o.rest : linesOf(t);
    for (let i = l.length - 1; i > 0; i--) {
      const k = Math.floor(Math.random() * (i + 1));
      [l[i], l[k]] = [l[k]!, l[i]!];
    }
    c.out(ends(l.slice(0, Number(o.val.get("n") ?? Infinity))));
    return 0;
  },
  tsort: (c) => {
    const t = input(c, flags(c.args).rest);
    if (t === null) return 1;
    const w = t.split(/\s+/).filter(Boolean), after = new Map<string, Set<string>>(w.map((x) => [x, new Set()]));
    for (let i = 0; i + 1 < w.length; i += 2) if (w[i] !== w[i + 1]) after.get(w[i + 1]!)!.add(w[i]!);
    while (after.size > 0) {
      const next = [...after].find(([, s]) => s.size === 0)?.[0];
      if (next === undefined) return why(c, "-", "input contains a loop. It is Kaguya and Mokou");
      c.out(`${next}\n`);
      after.delete(next);
      for (const s of after.values()) s.delete(next);
    }
    return 0;
  },
  split: (c) => {
    const o = flags(c.args, "lbnCa"), [name = "-", head = "x"] = o.rest, t = input(c, name === "-" ? [] : [name]);
    if (t === null) return 1;
    const l = linesOf(t), n = Math.max(1, Number(o.val.get("l") ?? (o.val.has("n") ? Math.ceil(l.length / Number(o.val.get("n"))) : 1000))), size = o.val.has("b") ? Number(/\d+/.exec(o.val.get("b")!)?.[0] ?? 1) * (/k/i.test(o.val.get("b")!) ? 1024 : 1) : 0;
    const parts = size ? (t.match(new RegExp(`[^]{1,${size}}`, "g")) ?? []) : Array.from({ length: Math.ceil(l.length / n) }, (_, i) => ends(l.slice(i * n, i * n + n)));
    for (const [i, p] of parts.slice(0, 676).entries()) {
      const bad = c.sh.write(`${head}${o.has.has("d") ? String(i).padStart(2, "0") : String.fromCharCode(97 + Math.floor(i / 26), 97 + (i % 26))}`, p, false, c.level);
      if (bad) return why(c, head, bad);
    }
    return 0;
  },
  truncate: (c) => {
    const o = flags(c.args, "s"), n = /^(\d+)([kKMG]?)$/.exec(o.val.get("s") ?? o.val.get("size") ?? "");
    if (!n) return why(c, "-s", "how much of it is to be left?");
    for (const f of o.rest) {
      const t = c.sh.read(f, c.level), to = Number(n[1]) * ({ k: 1024, K: 1024, M: 1024 ** 2, G: 1024 ** 3 }[n[2]!] ?? 1), bad = t instanceof Error && t.message !== "No such file or directory" ? t.message : c.sh.write(f, (t instanceof Error ? "" : t).slice(0, to), false, c.level), g = c.sh.at(f, c.level);
      if (bad) return why(c, f, bad);
      // It only says so. Like a hall with a small room in it
      if (typeof g !== "string") g.size = to > textOf(g).length ? to : undefined;
    }
    return 0;
  },
  fallocate: (c) => c.run(["truncate", "-s", flags(c.args, "l").val.get("l") ?? "9M", ...flags(c.args, "l").rest]),
  shred: async (c) => {
    const o = flags(c.args, "n");
    for (const n of o.rest) {
      const t = c.sh.read(n, c.level), bad = t instanceof Error ? t.message : c.sh.write(n, ends(["(Flandre was here)"]), false, c.level);
      if (bad) return why(c, n, bad);
      if (o.has.has("v")) for (let i = 1; i <= 3; i++) c.err(`shred: ${n}: pass ${i}/3 (${["random", "random, but with feeling", "きゅっ"][i - 1]})...\n`);
      if (o.has.has("u")) await c.run(["rm", "-f", n]);
    }
    return 0;
  },
  mktemp: (c) => {
    const o = flags(c.args, "tp"), like = o.rest[0] ?? "/tmp/tmp.XXXXXXXXXX", name = like.replace(/X{3,}/, (x) => Array.from(x, () => "abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 56)]).join("")), full = join(c.level.cwd, name);
    const bad = o.has.has("u") ? null : c.sh.put(full, o.has.has("d") ? dir({}, c.level.user, 0o700) : file("", c.level.user, 0o600), c.level);
    if (bad) return why(c, name, bad);
    c.out(`${name}\n`);
    return 0;
  },
  realpath: path, readlink: path,
  md5sum: summed("md5"), sha1sum: summed("sha1"), sha256sum: summed("sha256"), sha384sum: summed("sha384"), sha512sum: summed("sha512"),
  shasum: (c) => (c.args[0] === "-a" ? summed(`sha${c.args[1]}`)({ ...c, args: c.args.slice(2) }) : summed("sha1")(c)),
  cksum: (c) => {
    const o = flags(c.args);
    for (const n of o.rest.length > 0 ? o.rest : [""]) {
      const t = input(c, n ? [n] : []);
      if (t === null) return 1;
      c.out(`${cksum(raw(t))} ${raw(t).length}${n ? ` ${n}` : ""}\n`);
    }
    return 0;
  },
  xxd: dump, od: dump, hexdump: dump, hd: dump,
  base32: (c) => {
    const o = flags(c.args), t = input(c, o.rest), A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
    if (t === null) return 1;
    if (o.has.has("d")) {
      const bits = [...t.replace(/[\s=]/g, "")].map((ch) => A.indexOf(ch.toUpperCase()).toString(2).padStart(5, "0")).join("");
      return c.out(new TextDecoder().decode(Uint8Array.from(bits.match(/.{8}/g) ?? [], (b) => parseInt(b, 2)))), 0;
    }
    const s = (([...raw(t)].map((x) => x.toString(2).padStart(8, "0")).join("").match(/.{1,5}/g) ?? []).map((b) => A[parseInt(b.padEnd(5, "0"), 2)]).join(""));
    c.out(`${s.padEnd(Math.ceil(s.length / 8) * 8, "=")}\n`);
    return 0;
  },
  numfmt: (c) => {
    const o = flags(c.args), l = o.rest.length > 0 ? o.rest : linesOf(c.stdin ?? "");
    for (const x of l) {
      const m = /^([\d.]+)([KMGTPE]?)i?$/i.exec(x.trim()), one = /iec/.test(o.val.get("from") ?? "") ? 1024 : 1000, v = m ? Number(m[1]) * one ** ("KMGTPE".indexOf(m[2]!.toUpperCase() || "-") + 1) : NaN;
      if (Number.isNaN(v)) return why(c, x, "invalid number. It may be one of Cirno's") + 1;
      let u = 0, w = v;
      const by = o.val.get("to") === "si" ? 1000 : 1024;
      if (o.val.has("to")) while (w >= by && u < 6) (w /= by, u++);
      c.out(`${u === 0 ? w : `${w < 10 ? (Math.ceil(w * 10) / 10).toFixed(1) : Math.ceil(w)}${"KMGTPE"[u - 1]}${o.val.get("to") === "iec-i" ? "i" : ""}`}\n`);
    }
    return 0;
  },
  look: (c) => {
    const o = flags(c.args), t = c.sh.read(o.rest[1] ?? "/usr/share/dict/words", c.level);
    if (t instanceof Error) return why(c, o.rest[1] ?? "words", t.message);
    const hit = linesOf(t).filter((l) => l.toLowerCase().startsWith((o.rest[0] ?? "").toLowerCase()));
    c.out(ends(hit));
    return hit.length > 0 ? 0 : 1;
  },
  envsubst: (c) => (c.stdin === null ? why(c, "input", "give it something with a pipe") : (c.out(c.stdin.replace(/\$(?:\{(\w+)\}|(\w+))/g, (_, a?: string, b?: string) => c.level.env.get((a ?? b)!) ?? "")), 0)),
  bc: (c) => {
    const t = c.stdin ?? (c.args.filter((a) => !a.startsWith("-")).length > 0 ? input(c, flags(c.args).rest) : null);
    if (t === null) return why(c, "stdin", "Cirno does the sums here. Pipe her one");
    try {
      for (const l of bc(t, c.args.includes("-l"))) c.out(!c.tty ? `${l}\n` : `${/\+/.test(t) && Number(l) >= 0 && Number(l) <= 9 ? "9" : `${l}   ${dim("(Keine did this one. Cirno says 9)")}`}\n`);
      return 0;
    } catch (e) {
      return why(c, "(standard_in) 1", (e as Error).message);
    }
  },
  gzip: fold("gzip"), gunzip: fold("gzip", true), zcat: fold("gzip", true, true), bzip2: fold("bzip2"), bunzip2: fold("bzip2", true), bzcat: fold("bzip2", true, true), xz: fold("xz"), unxz: fold("xz", true), xzcat: fold("xz", true, true), zstd: fold("zstd"), unzstd: fold("zstd", true), zstdcat: fold("zstd", true, true), lz4: fold("lz4"),
  zgrep: async (c) => {
    const n = c.args[c.args.length - 1] ?? "", t = await c.hear(["zcat", n]);
    return c.sh.exec(["grep", ...c.args.slice(0, -1)], { ...c, stdin: { rest: t }, deep: 3, run: undefined });
  },
  zip: (c) => {
    const [name = "", ...rest] = flags(c.args).rest;
    if (!name || rest.length === 0) return why(c, "error", "Nothing to do! And yet here we both are") + 11;
    return box(c, /\.zip$/.test(name) ? name : `${name}.zip`, rest, "zip", c.args.includes("-q") ? "" : "adding");
  },
  unzip: (c) => {
    const o = flags(c.args, "dP"), n = o.rest[0] ?? "";
    return unbox(c, typeof c.sh.at(n, c.level) === "string" && !/\.zip$/.test(n) ? `${n}.zip` : n, o.val.get("d") ?? ".", o.has.has("l") ? "look" : "take");
  },
  unrar: (c) => (/^[xel]/.test(c.args[0] ?? "") ? unbox(c, c.args[1] ?? "", c.args[2] ?? ".", c.args[0] === "l" ? "look" : "take") : why(c, "command", "x, e or l. The trial has been over for forty days, and forty years")),
  "7z": (c) => {
    const [how = "", name = "", ...rest] = c.args.filter((a) => !a.startsWith("-"));
    if (how === "a") return box(c, name, rest, "7z", "") || (c.out(`7-Zip 9.99 : Copyright (c) 1999-2099 Suika\n\nEverything is Ok\n\nArchive size: ${human(textOf(c.sh.at(name, c.level) as File).length)}\n`), 0);
    if (how === "x" || how === "e" || how === "l") return unbox(c, name, ".", how === "l" ? "look" : "take");
    return why(c, "command", "a, x or l. Seven what, nobody has said");
  },
  jq: async (c) => {
    const { jq, JqFault, many, show } = await import("./jq"), vars: Record<string, import("./jq").Json> = {}, rest: string[] = [], has = new Set<string>();
    let tab: number | undefined;
    for (let i = 0; i < c.args.length; i++) {
      const a = c.args[i]!;
      if (a === "--arg") vars[c.args[++i] ?? ""] = c.args[++i] ?? "";
      else if (a === "--argjson") {
        const k = c.args[++i] ?? "";
        try {
          vars[k] = many(c.args[++i] ?? "null")[0] ?? null;
        } catch {
          return why(c, "--argjson", "invalid JSON text") + 1;
        }
      } else if (a === "--indent") tab = Number(c.args[++i]);
      else if (/^--/.test(a)) has.add({ "compact-output": "c", "raw-output": "r", "null-input": "n", slurp: "s", "exit-status": "e", "raw-input": "R", "sort-keys": "S", "join-output": "j" }[a.slice(2)] ?? a);
      else if (/^-[a-zA-Z]+$/.test(a)) for (const f of a.slice(1)) has.add(f);
      else rest.push(a);
    }
    const how = rest.length > 0 && !(rest.length === 1 && c.stdin === null && typeof c.sh.at(rest[0]!, c.level) !== "string") ? rest.shift()! : ".", t = has.has("n") ? "" : input(c, rest);
    if (t === null) return 2;
    try {
      const all: Array<import("./jq").Json> = has.has("n") ? [null] : has.has("R") ? (has.has("s") ? [t] : linesOf(t)) : has.has("s") ? [many(t)] : many(t);
      let last: unknown;
      for (const v of all) for (const w of jq(how, v, { ...vars, ENV: Object.fromEntries(c.level.env) })) {
        last = w;
        c.out(`${(has.has("r") || has.has("j")) && typeof w === "string" ? w : show(w, { compact: has.has("c"), sorted: has.has("S"), colour: c.tty && !has.has("M"), indent: tab })}${has.has("j") ? "" : "\n"}`);
      }
      return has.has("e") && (last === null || last === false || last === undefined) ? 1 : 0;
    } catch (e) {
      if (!(e instanceof JqFault)) throw e;
      return why(c, "error", `${e.message}${/pars|numeric|expected/i.test(e.message) ? " (expected cucumber)" : ""}`) + 4;
    }
  },
});
