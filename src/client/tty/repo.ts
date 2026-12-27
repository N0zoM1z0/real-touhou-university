/** What has been committed (`repo.ts`): files as they were, who did it, and what they said for themselves. Nothing in here talks to anybody. */
import { type File, glob, kidsOf, may, parent, textOf } from "./files";
import type { Call } from "./shell";

export interface Blob {
  text: string;
  mode: number;
  /** For whatever is more than its text. */
  whole?: File;
}
export type Tree = ReadonlyMap<string, Blob>;
export interface Commit {
  id: string;
  parents: readonly string[];
  tree: Tree;
  who: string;
  when: string;
  say: string;
}
export interface Repo {
  commits: Map<string, Commit>;
  branches: Map<string, string>;
  tags: Map<string, string>;
  /** A branch, or a commit and no branch at all. */
  on: string | null;
  at: string | null;
  /** What the next commit will be made of. */
  index: Map<string, Blob>;
  remotes: Map<string, string>;
  /** `origin/main`, as it was when somebody last looked. */
  far: Map<string, string>;
  /** Which of those a branch goes with. */
  with: Map<string, string>;
  stash: Array<{ say: string; on: string; tree: Tree; base: string }>;
  log: Array<{ id: string; what: string }>;
  /** Half of a merge. */
  half: { ids: string[]; say: string; kind: "merge" | "cherry-pick" | "revert" | "rebase"; rest: string[]; back: string } | null;
  config: Map<string, string>;
}

export function idOf(text: string): string {
  let out = "";
  for (let k = 0; k < 5; k++) {
    let h = 2166136261 ^ (k * 0x9e3779b9);
    for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    out += ((h ^ (h >>> 13)) >>> 0).toString(16).padStart(8, "0");
  }
  return out;
}

export const empty = (on = "main"): Repo => ({ commits: new Map(), branches: new Map(), tags: new Map(), on, at: null, index: new Map(), remotes: new Map(), far: new Map(), with: new Map(), stash: [], log: [], half: null, config: new Map() });
export const headOf = (r: Repo): string | null => (r.on !== null ? (r.branches.get(r.on) ?? null) : r.at);
export const treeOf = (r: Repo, id: string | null | undefined): Tree => (id ? (r.commits.get(id)?.tree ?? new Map()) : new Map());
export const sameBlob = (a: Blob | undefined, b: Blob | undefined): boolean => a === b || (a !== undefined && b !== undefined && a.text === b.text && (a.mode & 0o111) === (b.mode & 0o111));

export function commit(r: Repo, tree: Tree, who: string, say: string, when: string, parents: readonly string[], what = "commit"): Commit {
  const made: Commit = { id: idOf(`${who}\n${say}\n${when}\n${parents.join()}\n${[...tree].map(([k, b]) => `${k}:${b.mode & 0o111 ? "x" : "-"}:${b.text}`).join("\n")}\n${r.commits.size}`), parents, tree: new Map(tree), who, when, say };
  r.commits.set(made.id, made);
  move(r, made.id, `${what}: ${say.split("\n")[0]}`);
  return made;
}
/** Wherever we are, we are there now. */
export function move(r: Repo, id: string, what: string): void {
  if (r.on !== null) r.branches.set(r.on, id);
  else r.at = id;
  r.log.unshift({ id, what });
}

/** Newest first, and nobody before their children. */
export function history(commits: ReadonlyMap<string, Commit>, from: readonly (string | null | undefined)[]): Commit[] {
  const order = [...commits.keys()], place = new Map(order.map((id, i) => [id, i])), seen = new Set<string>(), left = from.filter((id): id is string => Boolean(id));
  const out: Commit[] = [];
  while (left.length > 0) {
    left.sort((a, b) => (place.get(b) ?? 0) - (place.get(a) ?? 0));
    const id = left.shift()!, k = commits.get(id);
    if (!k || seen.has(id)) continue;
    seen.add(id);
    out.push(k);
    left.push(...k.parents);
  }
  return out;
}
export const contains = (commits: ReadonlyMap<string, Commit>, from: string | null | undefined, id: string): boolean => history(commits, [from]).some((k) => k.id === id);
export function common(commits: ReadonlyMap<string, Commit>, a: string, b: string): string | null {
  const mine = new Set(history(commits, [a]).map((k) => k.id));
  return history(commits, [b]).find((k) => mine.has(k.id))?.id ?? null;
}

export interface Change {
  path: string;
  kind: "A" | "M" | "D";
  was?: Blob;
  now?: Blob;
}
export function changes(a: Tree, b: Tree): Change[] {
  return [...new Set([...a.keys(), ...b.keys()])].sort().flatMap((path): Change[] => {
    const was = a.get(path), now = b.get(path);
    return sameBlob(was, now) ? [] : [{ path, kind: !was ? "A" : !now ? "D" : "M", was, now }];
  });
}

// ── The files themselves ──

/** What nobody wants to be told about. */
export function ignored(text: string): (path: string) => boolean {
  const l = text.split("\n").map((x) => x.trim()).filter((x) => x && !x.startsWith("#")).map((x) => ({ not: x.startsWith("!"), top: /^!?\/|\/[^/]/.test(x), re: glob(x.replace(/^!/, "").replace(/^\//, "").replace(/\/$/, "").replace(/\*\*\//g, "*")) }));
  return (path) => {
    const parts = path.split("/");
    let out = false;
    for (const { not, top, re } of l) if (parts.some((p, i) => re.test(top ? parts.slice(0, i + 1).join("/") : p))) out = !not;
    return out;
  };
}
export function snapshot(top: File, user: string): Map<string, Blob> {
  const out = new Map<string, Blob>(), go = (f: File, pad: string, deep: number): void => {
    for (const [k, v] of kidsOf(f)) {
      if (k === ".git" || v.unlisted || deep > 12 || !may(v, user, v.kind === "dir" ? 5 : 4)) continue;
      if (v.kind === "dir") go(v, `${pad}${k}/`, deep + 1);
      else out.set(pad + k, { text: textOf(v), mode: v.mode & 0o777, ...(v.prog || v.pack || v.size !== undefined ? { whole: v } : {}) });
    }
  };
  go(top, "", 0);
  return out;
}
/** From the one to the other. Whatever is in neither is left alone. */
export function lay(top: File, from: Tree, to: Tree, owner: string): void {
  for (const { path, now } of changes(from, to)) {
    const parts = path.split("/"), name = parts.pop()!, trail: Array<[Map<string, File>, string]> = [];
    let at = kidsOf(top);
    for (const p of parts) {
      let d = at.get(p);
      if (!d || d.kind !== "dir") {
        if (!now) break;
        at.set(p, (d = { kind: "dir", mode: 0o755, owner, kids: new Map() }));
      }
      trail.push([at, p]);
      at = kidsOf(d);
    }
    if (!now) {
      at.delete(name);
      for (const [up, p] of trail.reverse()) if (kidsOf(up.get(p)!).size === 0) up.delete(p);
      continue;
    }
    const f = at.get(name);
    if (f && f.kind === "file" && !now.whole) Object.assign(f, { text: now.text, mode: now.mode, at: Date.now(), size: undefined, pack: undefined, prog: undefined });
    else at.set(name, now.whole ? { ...now.whole } : { kind: "file", mode: now.mode, owner, text: now.text, at: Date.now() });
  }
}

/** For the first page of somebody else's work. `text`: what the files are after each step, and null for those that are gone. */
export function tale(steps: ReadonlyArray<{ who: string; say: string; when: string; files: Record<string, string | null>; branch?: string }>): Repo {
  const r = empty(), trees = new Map<string, Map<string, Blob>>();
  for (const s of steps) {
    const on = s.branch ?? "main", up = r.branches.get(on) ?? r.branches.get("main"), tree = new Map(trees.get(on) ?? trees.get("main") ?? []);
    for (const [k, t] of Object.entries(s.files)) if (t === null) tree.delete(k);
    else tree.set(k, { text: t, mode: /^#!/.test(t) ? 0o755 : 0o644 });
    trees.set(on, tree);
    r.on = on;
    commit(r, tree, s.who, s.say, s.when, up ? [up] : []);
  }
  r.on = "main";
  r.log.length = 0;
  return r;
}
/** The directory that goes with it, as it is when nobody has touched it yet. */
export function checkedOut(r: Repo, owner: string): File {
  const top: File = { kind: "dir", mode: 0o755, owner, kids: new Map() };
  const tree = treeOf(r, headOf(r));
  lay(top, new Map(), tree, owner);
  r.index = new Map(tree);
  kidsOf(top).set(".git", hidden(r, owner));
  return top;
}
/** `.git`. It can be read, and it can be thrown away. */
export function hidden(r: Repo, owner: string): File {
  const f = (text: () => string): File => ({ kind: "file", mode: 0o644, owner, text });
  const refs = (m: Map<string, string>): File => ({ kind: "dir", mode: 0o755, owner, kids: () => new Map([...m].filter(([k]) => !k.includes("/")).map(([k, id]) => [k, f(() => `${id}\n`)])) });
  return {
    kind: "dir", mode: 0o755, owner, repo: r, kids: new Map<string, File>([
      ["HEAD", f(() => (r.on !== null ? `ref: refs/heads/${r.on}\n` : `${r.at}\n`))],
      ["config", f(() => `[core]\n\tbare = false\n${[...r.remotes].map(([k, u]) => `[remote "${k}"]\n\turl = ${u}\n`).join("")}${[...r.config].map(([k, v]) => `[${k.split(".")[0]}]\n\t${k.split(".").slice(1).join(".")} = ${v}\n`).join("")}`)],
      ["description", f(() => "Unnamed repository. Yukari has named it since, and is not telling\n")],
      ["refs", { kind: "dir", mode: 0o755, owner, kids: new Map([["heads", refs(r.branches)], ["tags", refs(r.tags)]]) }],
    ]),
  };
}
/** Another one like it, that goes its own way. */
export const twin = (r: Repo): Repo => ({ ...r, commits: new Map(r.commits), branches: new Map(r.branches), tags: new Map(r.tags), index: new Map(r.index), remotes: new Map(r.remotes), far: new Map(r.far), with: new Map(r.with), stash: [...r.stash], log: [...r.log], config: new Map(r.config) });
/** The nearest one, from here upwards. */
export function found(c: Pick<Call, "sh" | "level">): { top: File; path: string; repo: Repo } | null {
  for (let path = c.level.cwd; ; path = parent(path)) {
    const top = c.sh.at(path, c.level), repo = typeof top === "string" ? undefined : kidsOf(top).get(".git")?.repo;
    if (typeof top !== "string" && repo) return { top, path, repo };
    if (path === "/") return null;
  }
}
