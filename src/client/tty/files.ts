/** Files that are not on any disk (`files.ts`): a tree, who may do what in it, and the way from one end of it to the other. */
import type { Repo } from "./repo";

export type Kind = "dir" | "file" | "dev";

export interface File {
  kind: Kind;
  mode: number;
  owner: string;
  /** What is in it. A function is asked every time. */
  text?: string | (() => string);
  kids?: Map<string, File> | (() => Map<string, File>);
  /** One of ours: what to run instead of reading it. */
  prog?: string;
  /** Something other than remembering happens. Text: the complaint. */
  write?: (text: string, append: boolean) => string | null;
  /** Something other than remembering the mode happens. */
  chmod?: (mode: number) => string | null;
  /** How much room it says it takes, if that is not how long it is. */
  size?: number;
  /** What is packed in it, and how: `z`, `j`, `J`, or nothing. `one`: it was folded, and not packed. */
  pack?: { how: string; kids: Map<string, File>; one?: boolean };
  /** Somebody is listening at the other end. */
  sock?: boolean;
  /** When it was last changed. Whatever was always there does not say. */
  at?: number;
  /** What has been committed in it. */
  repo?: Repo;
  /** Not in any listing. One has to know. */
  unlisted?: boolean;
}

export const SUID = 0o4000;
export const dir = (kids: Record<string, File> | (() => Map<string, File>), owner = "root", mode = 0o755): File => ({ kind: "dir", mode, owner, kids: typeof kids === "function" ? kids : new Map(Object.entries(kids)) });
export const file = (text: string | (() => string), owner = "root", mode = 0o644): File => ({ kind: "file", mode, owner, text });
export const kidsOf = (f: File): Map<string, File> => (typeof f.kids === "function" ? f.kids() : (f.kids ?? new Map<string, File>()));
export const textOf = (f: File): string => (typeof f.text === "function" ? f.text() : (f.text ?? ""));

/** `bit`: 4 to read, 2 to write, 1 to run or go in. */
export function may(f: File, user: string, bit: number): boolean {
  if (user === "root") return bit !== 1 || f.kind === "dir" || (f.mode & 0o111) !== 0;
  return ((f.owner === user ? f.mode >> 6 : f.mode) & bit) === bit;
}

export function modeText(f: File): string {
  const bits = (n: number, s: boolean) => `${n & 4 ? "r" : "-"}${n & 2 ? "w" : "-"}${s ? "s" : n & 1 ? "x" : "-"}`;
  const t = f.kind === "dir" ? "d" : f.kind === "dev" ? "c" : "-";
  const last = bits(f.mode, false);
  return t + bits(f.mode >> 6, (f.mode & SUID) !== 0) + bits(f.mode >> 3, false) + (f.mode & 0o1000 ? `${last.slice(0, 2)}t` : last);
}

/** `u+s`, `755`, `a-x`. Null if it is none of these. */
export function newMode(was: number, how: string): number | null {
  if (/^[0-7]{3,4}$/.test(how)) return parseInt(how, 8);
  let mode = was;
  for (const one of how.split(",")) {
    const m = /^([ugoa]*)([+=-])([rwxst]*)$/.exec(one);
    if (!m) return null;
    const who = m[1] && !m[1].includes("a") ? m[1] : "ugo";
    let mask = 0;
    for (const w of who) for (const p of m[3]!) mask |= p === "s" ? (w === "u" ? SUID : 0) : p === "t" ? 0o1000 : (p === "r" ? 4 : p === "w" ? 2 : 1) << (w === "u" ? 6 : w === "g" ? 3 : 0);
    const all = [...who].reduce((n, w) => n | (7 << (w === "u" ? 6 : w === "g" ? 3 : 0)), 0);
    mode = m[2] === "+" ? mode | mask : m[2] === "-" ? mode & ~mask : (mode & ~all) | mask;
  }
  return mode;
}

/** Clean, and absolute. `..` from the top leads to the top. */
export function join(cwd: string, path: string): string {
  const out: string[] = [];
  for (const p of (path.startsWith("/") ? path : `${cwd}/${path}`).split("/")) {
    if (p === "" || p === ".") continue;
    if (p === "..") out.pop();
    else out.push(p);
  }
  return `/${out.join("/")}`;
}

export const base = (path: string): string => path.slice(path.lastIndexOf("/") + 1) || "/";
export const parent = (path: string): string => path.slice(0, Math.max(1, path.lastIndexOf("/")));

/** What is there, as `user` sees it. Text: why not. */
export function look(root: File, path: string, user: string): File | string {
  let at = root;
  for (const p of path.split("/")) {
    if (!p) continue;
    if (at.kind !== "dir") return "Not a directory";
    if (!may(at, user, 1)) return "Permission denied";
    const next = kidsOf(at).get(p);
    if (!next) return "No such file or directory";
    at = next;
  }
  return at;
}

/** Is there a star in it that means something? */
export const wild = (pattern: string): boolean => /(?:^|[^\\])(?:\\\\)*(?:[*?]|\[.[^\]]*\])/.test(pattern);
/** `\*` is only a star. */
export function glob(pattern: string, part = false): RegExp {
  const out = pattern.replace(/\\([^])|\[([!^]?)(\]?(?:\[:\w+:\]|[^\]])*)\]|([*?])|([^])/g, (_, plain?: string, not?: string, set?: string, star?: string, other?: string) =>
    star ? (star === "*" ? "[^]*" : "[^]") : set !== undefined && set !== "" ? `[${not ? "^" : ""}${set.replace(/\[:(\w+):\]/g, (_all, k: string) => SETS[k] ?? "").replace(/[\\\]]/g, "\\$&")}]` : (plain ?? other ?? _).replace(/[.+^${}()|[\]\\*?/-]/g, "\\$&"));
  try {
    return new RegExp(part ? out : `^${out}$`);
  } catch {
    return /(?!)/;
  }
}
const SETS: Readonly<Record<string, string>> = { alpha: "a-zA-Z", digit: "0-9", alnum: "a-zA-Z0-9", upper: "A-Z", lower: "a-z", space: " \t\n", punct: "!-/:-@" };
