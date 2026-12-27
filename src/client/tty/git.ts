/** `git`, where there is something to commit, and `gh`, where there is somebody to show it to (`git.ts`). */
import type { Campus } from "./campus";
import { base, join, kidsOf } from "./files";
import { type Hosted, HOSTED } from "./homework";
import { type Blob, type Change, changes, commit, common, type Commit, contains, empty, found, headOf, hidden, history, idOf, ignored, lay, move, type Repo, sameBlob, snapshot, type Tree, treeOf, twin } from "./repo";
import { blue, clockLabel, dim, gold, green, red, violet } from "./say";
import type { Call, Level, Program } from "./shell";
import { flags, linesOf } from "./tools";
import { patched, steps, tinted, unified } from "./texts";

/** Said, and then left. */
class Fatal extends Error {
  constructor(text: string, readonly code = 128) {
    super(text);
  }
}
const seven = (id: string | null | undefined): string => (id ?? "").slice(0, 7);

/** Two people have been at the same file. Whoever gets it now has to read both. */
export function woven(was: string, mine: string, theirs: string, names: readonly [string, string]): { text: string; clash: boolean } {
  const o = linesOf(was), hunks = (t: string) => {
    const l = steps(o, linesOf(t)), out: Array<{ from: number; to: number; now: string[] }> = [];
    for (let i = 0; i < l.length; ) {
      if (l[i]!.sign === " ") {
        i++;
        continue;
      }
      const h = { from: l[i]!.a, to: l[i]!.a, now: [] as string[] };
      for (; i < l.length && l[i]!.sign !== " "; i++) if (l[i]!.sign === "-") h.to = l[i]!.a + 1;
      else h.now.push(l[i]!.text);
      out.push(h);
    }
    return out;
  };
  const a = hunks(mine), b = hunks(theirs), out: string[] = [];
  let at = 0, i = 0, j = 0, clash = false;
  while (i < a.length || j < b.length) {
    const from = Math.min(a[i]?.from ?? Infinity, b[j]?.from ?? Infinity);
    out.push(...o.slice(at, from));
    let to = from;
    const mineNow: typeof a = [], theirNow: typeof b = [];
    for (let more = true; more; ) {
      more = false;
      while (a[i] && a[i]!.from <= to) (to = Math.max(to, a[i]!.to), mineNow.push(a[i++]!), (more = true));
      while (b[j] && b[j]!.from <= to) (to = Math.max(to, b[j]!.to), theirNow.push(b[j++]!), (more = true));
    }
    const side = (h: typeof a) => {
      const l: string[] = [];
      let k = from;
      for (const x of h) (l.push(...o.slice(k, x.from), ...x.now), (k = x.to));
      return [...l, ...o.slice(k, to)];
    };
    const x = side(mineNow), y = side(theirNow);
    if (theirNow.length === 0 || x.join("\n") === y.join("\n")) out.push(...x);
    else if (mineNow.length === 0) out.push(...y);
    else {
      clash = true;
      out.push(`<<<<<<< ${names[0]}`, ...x, "=======", ...y, `>>>>>>> ${names[1]}`);
    }
    at = to;
  }
  out.push(...o.slice(at));
  return { text: out.length > 0 ? `${out.join("\n")}\n` : "", clash };
}
function wovenTrees(o: Tree, a: Tree, b: Tree, names: readonly [string, string]): { tree: Map<string, Blob>; clash: Array<[string, string]> } {
  const tree = new Map<string, Blob>(), clash: Array<[string, string]> = [];
  for (const p of new Set([...o.keys(), ...a.keys(), ...b.keys()])) {
    const [x, y, z] = [o.get(p), a.get(p), b.get(p)];
    const got = sameBlob(y, z) || sameBlob(x, z) ? y : sameBlob(x, y) ? z : null;
    if (got) tree.set(p, got);
    else if (got === null && (!y || !z)) {
      clash.push([p, `CONFLICT (modify/delete): ${p} deleted in ${y ? names[1] : names[0]} and modified in ${y ? names[0] : names[1]}`]);
      tree.set(p, (y ?? z)!);
    } else if (y && z) {
      const w = woven(x?.text ?? "", y.text, z.text, names);
      tree.set(p, { text: w.text, mode: y.mode });
      if (w.clash) clash.push([p, `CONFLICT (${x ? "content" : "add/add"}): Merge conflict in ${p}`]);
    }
  }
  return { tree, clash };
}

export const shelf = (campus: Campus): Record<string, Program> => {
  const hub = new Map<string, Hosted>(), own = new Map<string, string>();
  const when = () => `day ${campus.day()}, ${clockLabel(campus.minute())}`;
  /** Whatever one asks for is there, though it may not have been before. */
  const hosted = (url: string): Hosted => {
    const name = base(url.replace(/\/+$/, "")).replace(/\.git$/, "").toLowerCase();
    let h = hub.get(name);
    if (!h) {
      const repo = empty();
      if (!HOSTED[name]) commit(repo, new Map([["README.md", { text: `# ${name}\n\n(This came through a gap. Whoever wrote it is on the other side, and has no idea.)\n`, mode: 0o644 }], ["LICENSE", { text: "Do what you like with it. Marisa does.\n", mode: 0o644 }]]), "somebody", "Initial commit", "on the other side", []);
      h = HOSTED[name]?.() ?? { about: "From outside", repo, later: [], pulls: [], issues: [] };
      hub.set(name, h);
    }
    return h;
  };
  /** Others have been busy meanwhile. */
  const somebody = (h: Hosted): void => {
    const next = h.later.shift(), up = h.repo.branches.get("main");
    if (!next || !up) return;
    const tree = new Map(treeOf(h.repo, up));
    for (const [k, t] of Object.entries(next.files)) if (t === null) tree.delete(k);
    else tree.set(k, { text: t, mode: tree.get(k)?.mode ?? 0o644 });
    h.repo.on = "main";
    commit(h.repo, tree, next.who, next.say, next.when, [up]);
  };

  // ── One command ──

  const git: Program = async (c) => {
    try {
      return await verb(c, c.args);
    } catch (e) {
      if (!(e instanceof Fatal)) throw e;
      c.err(`${e.message}\n`);
      return e.code;
    }
  };

  async function verb(c: Call, all: readonly string[]): Promise<number> {
    let args = [...all], level = c.level;
    while (args[0] === "-C" || args[0] === "-c" || args[0] === "--no-pager") {
      if (args[0] === "-C") level = { ...level, cwd: join(level.cwd, args[1] ?? ".") };
      args = args.slice(args[0] === "--no-pager" ? 1 : 2);
    }
    if (level !== c.level) c = { ...c, level };
    const [v = "", ...a] = args, ink = (f: (s: string) => string, s: string) => (c.tty ? f(s) : s), { user } = c.level;
    if (v === "--version" || v === "version") return c.out("git version 9.9.9 (Kappa Git-9)\n"), 0;
    if (!v || v === "help" || v === "--help") {
      c.out("usage: git <command>\n\n   init  clone                       begin\n   status  add  rm  mv  restore      what is going in\n   commit  log  show  diff  blame    what went in, and who did it\n   branch  switch  checkout  tag     somewhere else\n   merge  rebase  cherry-pick        together again\n   fetch  pull  push  remote         and everybody else\n   stash  reset  revert  reflog      and if it went wrong\n");
      return v ? 0 : 1;
    }
    if (v === "clone") return clone(c, a);
    if (v === "init") {
      const to = flags(a, "b"), path = join(c.level.cwd, to.rest[0] ?? "."), there = c.sh.at(path, c.level);
      if (typeof there === "string") {
        const code = await c.run(["mkdir", "-p", path]);
        if (code) return code;
      }
      const top = c.sh.at(path, c.level);
      if (typeof top === "string" || top.kind !== "dir") throw new Fatal(`fatal: cannot mkdir ${path}`);
      const was = kidsOf(top).get(".git"), bad = was ? null : c.sh.put(join(path, ".git"), hidden(empty(to.val.get("b") ?? "main"), user), c.level);
      if (bad) throw new Fatal(`fatal: cannot mkdir ${path}/.git: ${bad}`);
      c.out(`${was ? "Reinitialized existing" : "Initialized empty"} Git repository in ${path === "/" ? "" : path}/.git/\n`);
      return 0;
    }
    if (v === "config") {
      const o = flags(a), [k, x] = o.rest, r = o.has.has("global") ? null : found(c)?.repo, into = r?.config ?? own, seen = new Map([...own, ...(r?.config ?? [])]);
      if (o.has.has("l") || o.has.has("list")) c.out([...seen].map(([p, q]) => `${p}=${q}\n`).join(""));
      else if (o.has.has("unset")) into.delete(k ?? "");
      else if (k && x !== undefined) into.set(k, o.rest.slice(1).join(" "));
      else if (k && seen.has(k)) c.out(`${seen.get(k)}\n`);
      else if (!k) throw new Fatal("usage: git config [--global] NAME [VALUE]", 129);
      else return 1;
      return 0;
    }
    const at = found(c);
    if (!at) throw new Fatal("fatal: not a git repository (or any of the parent directories): .git");
    const { top, path: root, repo: r } = at, short = r.config.get(`alias.${v}`) ?? own.get(`alias.${v}`);
    if (short) return short[0] === "!" ? c.script(short.slice(1)) : verb(c, [...short.split(/\s+/), ...a]);

    const who = r.config.get("user.name") ?? own.get("user.name") ?? "you";
    const quiet = (): ((p: string) => boolean) => ignored(files.get(".gitignore")?.text ?? "");
    const files = snapshot(top, c.level.user), head = headOf(r), tree = treeOf(r, head), skip = quiet();
    /** As seen from the top of it. */
    const inner = (p: string): string => {
      const full = join(c.level.cwd, p);
      if (full !== root && !full.startsWith(root === "/" ? "/" : `${root}/`)) throw new Fatal(`fatal: ${p}: '${p}' is outside repository at '${root}'. Most things are`);
      return full === root ? "" : full.slice(root === "/" ? 1 : root.length + 1);
    };
    const under = (p: string, k: string): boolean => p === "" || k === p || k.startsWith(`${p}/`);
    const save = (next: Tree, from: Tree = files): void => lay(top, from, next, user);
    const unkept = (): Change[] => changes(r.index, files).filter((x) => r.index.has(x.path));
    const fresh = (): string[] => [...files.keys()].filter((k) => !r.index.has(k) && !skip(k)).sort();
    const rev = (t: string): string => {
      const id = seek(t);
      if (!id) throw new Fatal(`fatal: ambiguous argument '${t}': unknown revision or path not in the working tree.`);
      return id;
    };
    const seek = (t: string): string | null => {
      const m = /^(.*?)((?:[~^]\d*)*)$/.exec(t)!, name = m[1] || "HEAD", log = /^(?:HEAD)?@\{(\d+)\}$/.exec(name);
      let id: string | null | undefined = log ? r.log[Number(log[1])]?.id : name === "HEAD" || name === "@" ? head : /^stash/.test(name) ? null : name === "@{u}" ? r.far.get(r.with.get(r.on ?? "") ?? "") : (r.branches.get(name) ?? r.tags.get(name) ?? r.far.get(name) ?? r.far.get(`origin/${name}`) ?? (/^[0-9a-f]{4,40}$/.test(name) ? [...r.commits.keys()].find((k) => k.startsWith(name)) : undefined));
      for (const [, sign, n] of m[2]!.matchAll(/([~^])(\d*)/g)) {
        const k = id ? r.commits.get(id) : undefined;
        if (sign === "^") id = n === "0" ? id : k?.parents[Number(n || 1) - 1];
        else for (let i = 0; i < Number(n || 1); i++) id = id ? r.commits.get(id)?.parents[0] : undefined;
      }
      return id ?? null;
    };
    const names = (id: string): string => {
      const l = [...(headOf(r) === id ? [r.on ? `${ink(blue, "HEAD ->")} ${ink(green, r.on)}` : ink(blue, "HEAD")] : []), ...[...r.tags].filter(([, x]) => x === id).map(([n]) => ink(gold, `tag: ${n}`)), ...[...r.far].filter(([, x]) => x === id).map(([n]) => ink(red, n)), ...[...r.branches].filter(([n, x]) => x === id && n !== r.on).map(([n]) => ink(green, n))];
      return l.length > 0 ? ` ${ink(gold, "(")}${l.join(ink(gold, ", "))}${ink(gold, ")")}` : "";
    };
    const patchOf = (l: Change[]): string => l.map((x) => {
      const id = (b?: Blob) => (b ? idOf(b.text).slice(0, 7) : "0000000"), mode = (b?: Blob) => (b && b.mode & 0o111 ? "100755" : "100644");
      const first = `diff --git a/${x.path} b/${x.path}\n${x.kind === "A" ? `new file mode ${mode(x.now)}\n` : x.kind === "D" ? `deleted file mode ${mode(x.was)}\n` : mode(x.was) !== mode(x.now) ? `old mode ${mode(x.was)}\nnew mode ${mode(x.now)}\n` : ""}`;
      if (x.was?.whole || x.now?.whole) return `${first}Binary files a/${x.path} and b/${x.path} differ\n`;
      const t = unified(x.was?.text ?? "", x.now?.text ?? "", x.kind === "A" ? "/dev/null" : `a/${x.path}`, x.kind === "D" ? "/dev/null" : `b/${x.path}`);
      return `${first}${t ? `index ${id(x.was)}..${id(x.now)}${x.kind === "M" ? ` ${mode(x.now)}` : ""}\n` : ""}${t}`;
    }).join("");
    const count = (x: Change) => {
      const l = steps(linesOf(x.was?.text ?? ""), linesOf(x.now?.text ?? ""));
      return [l.filter((s) => s.sign === "+").length, l.filter((s) => s.sign === "-").length] as const;
    };
    const sums = (l: Change[], long: boolean): string => {
      const n = l.map((x) => [x, ...count(x)] as const), plus = n.reduce((s, x) => s + x[1], 0), minus = n.reduce((s, x) => s + x[2], 0), w = Math.max(0, ...l.map((x) => x.path.length)), most = Math.max(1, ...n.map((x) => x[1] + x[2])), fit = (k: number) => (most > 30 ? Math.ceil((k / most) * 30) : k);
      const rows = long ? n.map(([x, p, m]) => ` ${x.path.padEnd(w)} | ${String(p + m).padStart(String(most).length)} ${ink(green, "+".repeat(fit(p)))}${ink(red, "-".repeat(fit(m)))}\n`).join("") : "";
      const some = (k: number, s: string) => (k > 0 ? `, ${k} ${s}${k === 1 ? "" : "s"}` : "");
      return l.length === 0 ? "" : `${rows} ${l.length} file${l.length === 1 ? "" : "s"} changed${some(plus, "insertion").replace(/s?$/, (s) => `${s}(+)`)}${some(minus, "deletion").replace(/s?$/, (s) => `${s}(-)`)}\n`.replace(/ changed\(\+\)\(-\)/, " changed").replace(/changed\(\+\)/, "changed").replace(/\(\+\)\(-\)/, "(+)");
    };
    const tell = (k: Commit, was: string | null, what = ""): void => {
      const l = changes(treeOf(r, was), k.tree);
      c.out(`[${r.on ?? "detached HEAD"}${was === null ? " (root-commit)" : ""} ${seven(k.id)}] ${k.say.split("\n")[0]}\n${what}${sums(l, false)}${l.filter((x) => x.kind !== "M").map((x) => ` ${x.kind === "A" ? "create" : "delete"} mode ${((x.now ?? x.was)!.mode & 0o111) !== 0 ? "100755" : "100644"} ${x.path}\n`).join("")}`);
    };
    /** Nobody's work goes away without a word. */
    const careful = (next: Tree, doing: string): void => {
      const lost = changes(tree, next).filter((x) => !sameBlob(files.get(x.path), tree.get(x.path)) && !sameBlob(files.get(x.path), x.now)).map((x) => x.path);
      if (lost.length > 0) throw new Fatal(`error: Your local changes to the following files would be overwritten by ${doing}:\n${lost.map((p) => `\t${p}\n`).join("")}Please commit your changes or stash them before you ${doing === "checkout" ? "switch branches" : "merge"}.\nAborting`, 1);
    };
    const go = (next: Tree, doing: string): void => {
      careful(next, doing);
      const kept = new Map(r.index);
      save(next, tree);
      r.index = new Map([...next]);
      // Whatever was only half done comes along
      for (const [k, b] of kept) if (!sameBlob(b, tree.get(k)) && sameBlob(tree.get(k), next.get(k))) r.index.set(k, b);
    };
    const editor = async (text: string): Promise<string> => {
      const f = "/tmp/COMMIT_EDITMSG";
      c.sh.write(f, text, false, c.level);
      await c.run([...(c.level.env.get("GIT_EDITOR") ?? own.get("core.editor") ?? c.level.env.get("EDITOR") ?? "vi").split(" "), f]);
      const t = c.sh.read(f, c.level);
      return t instanceof Error ? "" : linesOf(t).filter((l) => !l.startsWith("#")).join("\n").trim();
    };
    const distance = (a_: string | null, b_: string | null): [number, number] => {
      const x = history(r.commits, [a_]).map((k) => k.id), y = history(r.commits, [b_]).map((k) => k.id), sx = new Set(x), sy = new Set(y);
      return [x.filter((i) => !sy.has(i)).length, y.filter((i) => !sx.has(i)).length];
    };
    const beside = (): string => {
      const up = r.on ? r.with.get(r.on) : undefined, far = up ? r.far.get(up) : undefined;
      if (!up || !far) return "";
      const [m, n] = distance(headOf(r), far), s = (k: number) => `${k} commit${k === 1 ? "" : "s"}`;
      return m && n ? `Your branch and '${up}' have diverged,\nand have ${m} and ${n} different commits each, respectively.\n  (use "git pull" if you want to integrate the remote branch with yours)\n` : m ? `Your branch is ahead of '${up}' by ${s(m)}.\n  (use "git push" to publish your local commits)\n` : n ? `Your branch is behind '${up}' by ${s(n)}, and can be fast-forwarded.\n  (use "git pull" to update your local branch)\n` : `Your branch is up to date with '${up}'.\n`;
    };
    const clashes = (): string[] => [...files].filter(([k, b]) => r.half && /^<{7} /m.test(b.text) && /^>{7} /m.test(b.text) && tree.has(k)).map(([k]) => k);

    /** The one into the other. `ids[0]` is the one that comes in. */
    const mergeIn = (id: string, name: string, o: { ff?: "only" | "no"; say?: string; squash?: boolean } = {}): number => {
      if (!head) {
        go(treeOf(r, id), "merge");
        move(r, id, `merge ${name}: Fast-forward`);
        return 0;
      }
      if (contains(r.commits, head, id)) return c.out("Already up to date.\n"), 0;
      const meet = common(r.commits, head, id);
      if (meet === head && o.ff !== "no" && !o.squash) {
        const l = changes(tree, treeOf(r, id));
        go(treeOf(r, id), "merge");
        c.out(`Updating ${seven(head)}..${seven(id)}\nFast-forward\n${sums(l, true)}`);
        move(r, id, `merge ${name}: Fast-forward`);
        return 0;
      }
      if (o.ff === "only") throw new Fatal("fatal: Not possible to fast-forward, aborting.");
      const w = wovenTrees(treeOf(r, meet), tree, treeOf(r, id), ["HEAD", name]);
      careful(w.tree, "merge");
      save(w.tree, tree);
      const say = o.say ?? `Merge branch '${name}'${r.on && r.on !== "main" ? ` into ${r.on}` : ""}`;
      if (w.clash.length > 0) {
        r.half = { ids: [id], say, kind: "merge", rest: [], back: head };
        r.index = new Map([...w.tree].map(([k, b]) => (w.clash.some(([p]) => p === k) && tree.get(k) ? [k, tree.get(k)!] : [k, b])));
        c.out(`${w.clash.map(([p, t]) => `Auto-merging ${p}\n${t}\n`).join("")}Automatic merge failed; fix conflicts and then commit the result.\n`);
        return 1;
      }
      r.index = new Map(w.tree);
      if (o.squash) return c.out("Squash commit -- not updating HEAD\nAutomatic merge went well; stopped before committing as requested\n"), 0;
      commit(r, w.tree, who, say, when(), [head, id], `merge ${name}`);
      c.out(`Merge made by the 'ran' strategy.\n${sums(changes(tree, w.tree), true)}`);
      return 0;
    };
    /** The same work, on top of something else. */
    const again = (ids: string[], kind: "cherry-pick" | "rebase" | "revert", back: string): number => {
      for (let i = 0; i < ids.length; i++) {
        const k = r.commits.get(ids[i]!)!, now = headOf(r)!, mine = treeOf(r, now), up = treeOf(r, k.parents[0]);
        const w = kind === "revert" ? wovenTrees(k.tree, mine, up, ["HEAD", `parent of ${seven(k.id)} (${k.say.split("\n")[0]})`]) : wovenTrees(up, mine, k.tree, ["HEAD", `${seven(k.id)} (${k.say.split("\n")[0]})`]);
        const say = kind === "revert" ? `Revert "${k.say.split("\n")[0]}"\n\nThis reverts commit ${k.id}.` : k.say;
        lay(top, snapshot(top, c.level.user), new Map([...[...files].filter(([p]) => !tree.has(p) && !r.index.has(p)), ...w.tree]), user);
        if (w.clash.length > 0) {
          r.half = { ids: [], say, kind, rest: ids.slice(i + 1), back };
          r.index = new Map(mine);
          c.out(w.clash.map(([p, t]) => `Auto-merging ${p}\n${t}\n`).join(""));
          c.err(`error: could not ${kind === "rebase" ? "apply" : kind === "revert" ? "revert" : "apply"} ${seven(k.id)}... ${k.say.split("\n")[0]}\nhint: Resolve all conflicts, "git add" them, and then run "git ${kind} --continue". Or "--abort", and nobody will ask.\n`);
          return 1;
        }
        r.index = new Map(w.tree);
        if (changes(mine, w.tree).length === 0) {
          if (kind !== "rebase") return c.out("The previous cherry-pick is now empty, possibly due to conflict resolution. Or it was empty before.\n"), 1;
          continue;
        }
        const made = commit(r, w.tree, k.who, say, when(), [now], kind);
        if (kind !== "rebase") tell(made, now);
      }
      return 0;
    };
    const finish = (say?: string): number => {
      const h = r.half!, was = headOf(r)!;
      if (clashes().length > 0) throw new Fatal(`error: ${h.kind === "merge" ? "Committing" : "Continuing"} is not possible because you have unmerged files.\n${clashes().map((p) => `U\t${p}\n`).join("")}fatal: Exiting because of an unresolved conflict.`);
      r.half = null;
      const made = commit(r, r.index, who, say ?? h.say, when(), [was, ...h.ids], h.kind);
      tell(made, was);
      const code = h.rest.length > 0 ? again(h.rest, h.kind as "rebase", h.back) : 0;
      if (!code && h.kind === "rebase") c.out(`Successfully rebased and updated ${r.on ? `refs/heads/${r.on}` : "detached HEAD"}.\n`);
      return code;
    };
    const giveUp = (): number => {
      if (!r.half) throw new Fatal(`fatal: There is no ${v} to abort (${v.toUpperCase().replace("-", "_")}_HEAD missing).`);
      const { back } = r.half;
      r.half = null;
      lay(top, files, new Map([...[...files].filter(([p]) => !r.index.has(p) && !tree.has(p)), ...treeOf(r, back)]), user);
      r.index = new Map(treeOf(r, back));
      move(r, back, `${v}: abort`);
      return 0;
    };
    const switched = (name: string, id: string | null, o: { make?: boolean; bare?: boolean }): number => {
      if (o.make && r.branches.has(name)) throw new Fatal(`fatal: a branch named '${name}' already exists`);
      if (o.make && !/^[\w][\w./-]*$/.test(name)) throw new Fatal(`fatal: '${name}' is not a valid branch name`);
      if (r.half) throw new Fatal("error: you need to resolve your current index first", 1);
      if (!o.bare && !o.make && r.on === name) return c.err(`Already on '${name}'\n`), c.out(beside()), 0;
      if (id && id !== head) go(treeOf(r, id), "checkout");
      if (o.bare) {
        r.on = null;
        r.at = id;
        c.err(`Note: switching to '${name}'.\n\nYou are in 'detached HEAD' state. Sekibanki says that one gets used to it.\n\nHEAD is now at ${seven(id)} ${r.commits.get(id!)!.say.split("\n")[0]}\n`);
      } else {
        const from = r.on ?? seven(head);
        r.on = name;
        if (o.make && id) r.branches.set(name, id);
        if (id) r.log.unshift({ id, what: `checkout: moving from ${from} to ${name}` });
        c.err(`Switched to ${o.make ? "a new " : ""}branch '${name}'\n`);
        c.out(o.make ? "" : beside());
      }
      return 0;
    };
    const branchTo = (name: string, make: boolean, from?: string): number => {
      if (make) return switched(name, from ? rev(from) : head, { make });
      const id = r.branches.get(name), far = r.far.get(`origin/${name}`);
      if (id) return switched(name, id, {});
      if (name === r.on) return switched(name, null, {});
      if (far) {
        r.with.set(name, `origin/${name}`);
        const code = switched(name, far, { make: true });
        c.out(`branch '${name}' set up to track 'origin/${name}'.\n`);
        return code;
      }
      throw new Fatal(`fatal: invalid reference: ${name}`);
    };
    const show = (k: Commit): string => `${ink(gold, `commit ${k.id}`)}${names(k.id)}\n${k.parents.length > 1 ? `Merge: ${k.parents.map(seven).join(" ")}\n` : ""}Author: ${k.who}\nDate:   ${k.when}\n\n${k.say.split("\n").map((l) => `    ${l}`).join("\n")}\n`;
    const remote = (name = "origin"): [string, Hosted] => {
      const url = r.remotes.get(name);
      if (!url) throw new Fatal(`fatal: '${name}' does not appear to be a git repository\nfatal: Could not read from remote repository.\n\nPlease make sure you have the correct access rights, and that Marisa has not been.`);
      return [url, hosted(url)];
    };
    const fetch_ = (name = "origin", loud = true): void => {
      const [url, h] = remote(name), l: string[] = [];
      somebody(h);
      for (const [id, k] of h.repo.commits) if (!r.commits.has(id)) r.commits.set(id, k);
      for (const [b, id] of h.repo.branches) {
        const was = r.far.get(`${name}/${b}`);
        if (was === id) continue;
        r.far.set(`${name}/${b}`, id);
        l.push(was ? `   ${seven(was)}..${seven(id)}  ${b.padEnd(12)} -> ${name}/${b}` : ` * [new branch]      ${b.padEnd(12)} -> ${name}/${b}`);
      }
      for (const b of [...r.far.keys()]) if (b.startsWith(`${name}/`) && !h.repo.branches.has(b.slice(name.length + 1))) r.far.delete(b);
      for (const [t, id] of h.repo.tags) r.tags.set(t, id);
      if (l.length > 0 && loud) c.err(`From ${url.replace(/^git@([^:]+):/, "$1:").replace(/\.git$/, "")}\n${l.join("\n")}\n`);
    };

    switch (v) {
      case "status": {
        const o = flags(a), staged = changes(tree, r.index), dirty = unkept(), more = fresh(), hurt = clashes();
        const up = r.on ? r.with.get(r.on) : undefined, far = up ? r.far.get(up) : undefined;
        if (o.has.has("s") || o.has.has("short") || o.has.has("porcelain")) {
          if (o.has.has("b") || o.has.has("branch")) {
            const [m, n] = distance(head, far ?? head);
            c.out(`## ${ink(green, r.on ?? "HEAD (no branch)")}${up ? `...${ink(red, up)}` : ""}${m || n ? ` [${[m ? `ahead ${ink(green, String(m))}` : "", n ? `behind ${ink(red, String(n))}` : ""].filter(Boolean).join(", ")}]` : ""}\n`);
          }
          const x = new Map(staged.map((s) => [s.path, s.kind])), y = new Map(dirty.map((s) => [s.path, s.kind]));
          for (const p of [...new Set([...x.keys(), ...y.keys()])].sort()) c.out(hurt.includes(p) ? `${ink(red, "UU")} ${p}\n` : `${ink(green, x.get(p) ?? " ")}${ink(red, y.get(p) ?? " ")} ${p}\n`);
          for (const p of more) c.out(`${ink(red, "??")} ${p}\n`);
          return 0;
        }
        const names_ = { A: "new file:   ", M: "modified:   ", D: "deleted:    " };
        c.out(r.on ? `On branch ${r.on}\n` : `${ink(red, "HEAD detached at")} ${seven(r.at)}\n`);
        c.out(beside() ? `${beside()}\n` : "");
        if (!head) c.out("\nNo commits yet\n\n");
        if (r.half) c.out(hurt.length > 0 ? `You have unmerged paths.\n  (fix conflicts and run "git ${r.half.kind === "merge" ? "commit" : `${r.half.kind} --continue`}")\n  (use "git ${r.half.kind} --abort" to abort the ${r.half.kind})\n\n` : `All conflicts fixed but you are still merging.\n  (use "git ${r.half.kind === "merge" ? "commit" : `${r.half.kind} --continue`}" to conclude ${r.half.kind})\n\n`);
        const good = staged.filter((x) => !hurt.includes(x.path));
        if (good.length > 0) c.out(`Changes to be committed:\n  (use "git restore --staged <file>..." to unstage)\n${good.map((x) => `\t${ink(green, `${names_[x.kind]}${x.path}`)}\n`).join("")}\n`);
        if (hurt.length > 0) c.out(`Unmerged paths:\n  (use "git add <file>..." to mark resolution)\n${hurt.map((p) => `\t${ink(red, `both modified:   ${p}`)}\n`).join("")}\n`);
        const rest = dirty.filter((x) => !hurt.includes(x.path));
        if (rest.length > 0) c.out(`Changes not staged for commit:\n  (use "git add <file>..." to update what will be committed)\n  (use "git restore <file>..." to discard changes in working directory)\n${rest.map((x) => `\t${ink(red, `${names_[x.kind]}${x.path}`)}\n`).join("")}\n`);
        if (more.length > 0) {
          const tops = [...new Set(more.map((p) => (p.includes("/") && ![...r.index.keys()].some((k) => k.startsWith(`${p.split("/")[0]}/`)) ? `${p.split("/")[0]}/` : p)))];
          c.out(`Untracked files:\n  (use "git add <file>..." to include in what will be committed)\n${tops.map((p) => `\t${ink(red, p)}\n`).join("")}\n`);
        }
        if (staged.length === 0) c.out(dirty.length > 0 ? 'no changes added to commit (use "git add" and/or "git commit -a")\n' : more.length > 0 ? 'nothing added to commit but untracked files present (use "git add" to track)\n' : head ? "nothing to commit, working tree clean\n" : 'nothing to commit (create/copy files and use "git add" to track)\n');
        return 0;
      }
      case "add": {
        const o = flags(a), every = o.has.has("A") || o.has.has("all") || o.has.has("u"), l = o.rest.length > 0 ? o.rest.map(inner) : every ? [""] : [];
        if (l.length === 0) throw new Fatal("Nothing specified, nothing added.\nhint: Maybe you wanted to say 'git add .'?", 0);
        for (const [i, p] of l.entries()) {
          const hits = [...new Set([...files.keys(), ...r.index.keys()])].filter((k) => under(p, k));
          if (hits.length === 0 && p !== "") throw new Fatal(`fatal: pathspec '${o.rest[i]}' did not match any files`);
          const quietly = hits.filter((k) => !r.index.has(k) && skip(k));
          if (p !== "" && hits.length === quietly.length && !o.has.has("f")) throw new Fatal(`The following paths are ignored by one of your .gitignore files:\n${p}\nhint: Use -f if you really want to add them.`, 1);
          for (const k of hits) if (!files.has(k)) r.index.delete(k);
          else if ((r.index.has(k) || !skip(k) || o.has.has("f")) && !(o.has.has("u") && !r.index.has(k))) r.index.set(k, files.get(k)!);
        }
        if (o.has.has("v")) c.out(changes(tree, r.index).map((x) => `add '${x.path}'\n`).join(""));
        return 0;
      }
      case "commit": {
        const o = flags(a.map((x) => x.replace(/^--message(=|$)/, "-m").replace(/^--all$/, "-a")), "mFC"), says = a.flatMap((x, i) => (/^-[a-zA-Z]*m$/.test(x) || x === "--message" ? [a[i + 1] ?? ""] : /^--message=/.test(x) ? [x.slice(10)] : /^-m./.test(x) ? [x.slice(2)] : []));
        const amend = o.has.has("amend"), last = head ? r.commits.get(head)! : null;
        if (o.has.has("a")) for (const x of unkept()) if (x.now) r.index.set(x.path, x.now);
        else r.index.delete(x.path);
        if (r.half) return finish(says.length > 0 ? says.join("\n\n") : undefined);
        if (amend && !last) throw new Fatal("fatal: You have nothing to amend.");
        if (!amend && changes(tree, r.index).length === 0 && !o.has.has("allow-empty")) return (await verb(c, ["status"])), 1;
        const say = says.length > 0 ? says.join("\n\n") : amend && o.has.has("no-edit") ? last!.say : await editor(`${amend ? `${last!.say}\n` : ""}# Say what you have done. Lines with a '#' are for you alone,\n# and if you say nothing at all, nothing has happened.\n#\n# On branch ${r.on ?? "nothing in particular"}\n${changes(tree, r.index).map((x) => `#\t${x.path}\n`).join("")}`);
        if (!say.trim()) throw new Fatal("Aborting commit due to empty commit message.", 1);
        const made = commit(r, r.index, amend ? last!.who : who, say, when(), amend ? last!.parents : head ? [head] : [], amend ? "commit (amend)" : head ? "commit" : "commit (initial)");
        if (!o.has.has("q")) tell(made, amend ? (last!.parents[0] ?? null) : head);
        return 0;
      }
      case "log": case "shortlog": {
        const o = flags(a.map((x) => (/^-\d+$/.test(x) ? `-n${x.slice(1)}` : x)), "nSG"), cut = a.indexOf("--"), words = cut >= 0 ? a.slice(0, cut).filter((x) => o.rest.includes(x)) : o.rest, only = cut >= 0 ? a.slice(cut + 1).map(inner) : [];
        let from: string[] = [], not: string | null = null;
        for (const w of words) {
          const m = /^(.*?)\.\.\.?(.*)$/.exec(w);
          if (m) ((not = rev(m[1] || "HEAD")), from.push(rev(m[2] || "HEAD")));
          else if (seek(w)) from.push(rev(w));
          else if (files.has(inner(w)) || [...tree.keys()].some((k) => under(inner(w), k))) only.push(inner(w));
          else rev(w);
        }
        if (o.has.has("all")) from = [...r.branches.values(), ...r.far.values(), ...(head ? [head] : [])];
        if (from.length === 0) from = [head ?? ""];
        if (!head && from[0] === "") throw new Fatal(`fatal: your current branch '${r.on}' does not have any commits yet`);
        const gone = new Set(history(r.commits, [not]).map((k) => k.id)), by = o.val.get("author")?.toLowerCase(), like = o.val.get("grep")?.toLowerCase(), piece = o.val.get("S");
        const l = history(r.commits, from).filter((k) => !gone.has(k.id) && (!by || k.who.toLowerCase().includes(by)) && (!like || k.say.toLowerCase().includes(like)) && (!o.has.has("no-merges") || k.parents.length < 2) && (!piece || changes(treeOf(r, k.parents[0]), k.tree).some((x) => (x.was?.text ?? "").split(piece).length !== (x.now?.text ?? "").split(piece).length)) && (only.length === 0 || changes(treeOf(r, k.parents[0]), k.tree).some((x) => only.some((p) => under(p, x.path))))).slice(0, Number(o.val.get("n") ?? o.val.get("max-count") ?? Infinity));
        if (o.has.has("reverse")) l.reverse();
        if (v === "shortlog") {
          const n = new Map<string, Commit[]>();
          for (const k of l) n.set(k.who, [...(n.get(k.who) ?? []), k]);
          c.out([...n].sort((x, y) => y[1].length - x[1].length).map(([w, ks]) => (o.has.has("s") ? `${String(ks.length).padStart(6)}\t${w}\n` : `${w} (${ks.length}):\n${ks.map((k) => `      ${k.say.split("\n")[0]}\n`).join("")}\n`)).join(""));
          return 0;
        }
        const fmt = o.val.get("format") ?? o.val.get("pretty")?.replace(/^format:/, ""), one = o.has.has("oneline") || fmt === "oneline", spell = (k: Commit): string => (fmt && !/^(oneline|short|medium|full)$/.test(fmt)
          ? fmt.replace(/%(C(?:\(\w+\)|red|green|blue|yellow|reset)|a[nredI]|cr|[hHsbBdDtTpPn%])/g, (_, f: string) => ({ h: seven(k.id), H: k.id, s: k.say.split("\n")[0]!, b: k.say.split("\n").slice(2).join("\n"), B: k.say, an: k.who, ae: `${k.who}@kappa-tty`, ar: k.when, ad: k.when, cr: k.when, d: names(k.id), D: names(k.id).replace(/^ \(|\)$/g, ""), p: k.parents.map(seven).join(" "), P: k.parents.join(" "), n: "\n", "%": "%" }[f] ?? (f[0] === "C" && c.tty ? { red: "\x1b[31m", green: "\x1b[32m", yellow: "\x1b[33m", blue: "\x1b[34m" }[f.replace(/^C\(?|\)$/g, "")] ?? "\x1b[0m" : "")))
          : one ? `${ink(gold, seven(k.id))}${o.has.has("decorate") || c.tty ? names(k.id) : ""} ${k.say.split("\n")[0]}` : show(k));
        const after = (k: Commit): string => {
          const x = changes(treeOf(r, k.parents[0]), k.tree);
          return k.parents.length > 1 ? "" : o.has.has("p") ? `\n${ink(tinted, patchOf(x))}` : o.has.has("stat") ? `\n${sums(x, true)}` : o.has.has("name-only") ? `\n${x.map((y) => `${y.path}\n`).join("")}` : o.has.has("name-status") ? `\n${x.map((y) => `${y.kind}\t${y.path}\n`).join("")}` : "";
        };
        if (!o.has.has("graph")) {
          c.out(l.map((k) => `${spell(k)}${one || fmt ? "\n" : ""}${after(k)}`).join(one || fmt ? "" : "\n"));
          return 0;
        }
        // Whoever is waiting for whom, one lane each
        let lanes: string[] = [];
        const paints = [red, green, gold, blue, violet], lane = (s: string, i: number) => ink(paints[i % 5]!, s);
        for (const k of l) {
          let i = lanes.indexOf(k.id);
          if (i < 0) i = lanes.push(k.id) - 1;
          const row = lanes.map((_, n) => (n === i ? "*" : lane("|", n))).join(" "), t = `${spell(k)}${after(k)}`.replace(/\n$/, "").split("\n");
          const [first, ...others] = k.parents, twice = first !== undefined && lanes.some((x, n) => n !== i && x === first), bars = (n = lanes.length) => Array.from({ length: n }, (_, m) => lane("|", m)).join(" ");
          c.out(`${row} ${t[0]}\n`);
          const wide = lanes.length;
          if (first === undefined || twice) lanes.splice(i, 1);
          else lanes[i] = first;
          for (const p of others) if (!lanes.includes(p)) lanes.push(p);
          if (others.length > 0) c.out(`${bars(wide)}${lane("\\", wide)}\n`);
          else if (twice) c.out(`${bars(wide - 1)}${lane("/", wide - 1)}\n`);
          for (const x of t.slice(1)) c.out(`${bars()} ${x}\n`);
          lanes = [...lanes];
        }
        return 0;
      }
      case "show": {
        const o = flags(a), t = o.rest[0] ?? "HEAD", part = /^([^:]*):(.+)$/.exec(t);
        if (part) {
          const b = (part[1] ? treeOf(r, rev(part[1])) : r.index).get(part[2]!.replace(/^\.\//, ""));
          if (!b) throw new Fatal(`fatal: path '${part[2]}' does not exist in '${part[1]}'`);
          return c.out(b.text), 0;
        }
        const k = r.commits.get(rev(t))!, x = changes(treeOf(r, k.parents[0]), k.tree);
        c.out(`${show(k)}\n${o.has.has("stat") ? sums(x, true) : o.has.has("name-only") ? x.map((y) => `${y.path}\n`).join("") : ink(tinted, patchOf(x))}`);
        return 0;
      }
      case "diff": {
        const o = flags(a, "U"), cached = o.has.has("staged") || o.has.has("cached"), revs: string[] = [], only: string[] = [];
        for (const w of o.rest) {
          const m = /^(.*?)(\.\.\.?)(.*)$/.exec(w), x = m ? rev(m[1] || "HEAD") : null, y = m ? rev(m[3] || "HEAD") : null;
          if (m) revs.push(m[2] === "..." ? common(r.commits, x!, y!)! : x!, y!);
          else if (seek(w) && !files.has(w)) revs.push(rev(w));
          else only.push(inner(w));
        }
        const [x, y] = revs, now = new Map([...files].filter(([k]) => r.index.has(k)));
        const l = (y ? changes(treeOf(r, x), treeOf(r, y)) : cached ? changes(treeOf(r, x ?? head), r.index) : x ? changes(treeOf(r, x), now) : changes(r.index, now)).filter((z) => only.length === 0 || only.some((p) => under(p, z.path)));
        if (o.has.has("name-only")) c.out(l.map((z) => `${z.path}\n`).join(""));
        else if (o.has.has("name-status")) c.out(l.map((z) => `${z.kind}\t${z.path}\n`).join(""));
        else if (o.has.has("stat") || o.has.has("shortstat")) c.out(sums(l, o.has.has("stat")));
        else if (!o.has.has("quiet")) c.out(ink(tinted, patchOf(l)));
        return (o.has.has("exit-code") || o.has.has("quiet")) && l.length > 0 ? 1 : 0;
      }
      case "branch": {
        const o = flags(a, "u"), [n, m] = o.rest;
        if (o.has.has("d") || o.has.has("D") || o.has.has("delete")) {
          for (const b of o.rest) {
            const id = r.branches.get(b);
            if (!id) throw new Fatal(`error: branch '${b}' not found.`, 1);
            if (b === r.on) throw new Fatal(`error: Cannot delete branch '${b}' checked out at '${root}'. You are sitting on it`, 1);
            if (!o.has.has("D") && !contains(r.commits, head, id)) throw new Fatal(`error: The branch '${b}' is not fully merged.\nIf you are sure you want to delete it, run 'git branch -D ${b}'.`, 1);
            r.branches.delete(b);
            r.with.delete(b);
            c.out(`Deleted branch ${b} (was ${seven(id)}).\n`);
          }
          return 0;
        }
        if (o.has.has("m") || o.has.has("M")) {
          const from = m ? n! : (r.on ?? ""), to = m ?? n ?? "";
          if (!to || (!r.branches.has(from) && from !== r.on)) throw new Fatal(`error: refname refs/heads/${from} not found`, 1);
          const id = r.branches.get(from);
          r.branches.delete(from);
          if (id) r.branches.set(to, id);
          if (r.on === from) r.on = to;
          return 0;
        }
        if (o.has.has("show-current")) return c.out(r.on ? `${r.on}\n` : ""), 0;
        if (o.val.has("u")) {
          r.with.set(r.on ?? "", o.val.get("u")!);
          return c.out(`branch '${r.on}' set up to track '${o.val.get("u")}'.\n`), 0;
        }
        if (n && !o.has.has("list")) {
          if (r.branches.has(n)) throw new Fatal(`fatal: a branch named '${n}' already exists`);
          r.branches.set(n, rev(m ?? "HEAD"));
          return 0;
        }
        const row = (name: string, id: string, here: boolean, paint: (s: string) => string) => `${here ? "* " : "  "}${ink(here ? green : paint, name)}${o.has.has("v") ? ` ${seven(id)} ${r.with.has(name) && o.has.has("v") ? `[${r.with.get(name)}] ` : ""}${r.commits.get(id)!.say.split("\n")[0]}` : ""}\n`;
        if (!o.has.has("r")) c.out(`${r.on === null ? row(`(HEAD detached at ${seven(r.at)})`, r.at!, true, red) : ""}${[...r.branches].sort().map(([b, id]) => row(b, id, b === r.on, (s) => s)).join("")}`);
        if (o.has.has("a") || o.has.has("r")) c.out([...r.far].sort().map(([b, id]) => row(o.has.has("a") ? `remotes/${b}` : b, id, false, red)).join(""));
        return 0;
      }
      case "switch": {
        const o = flags(a, "cC"), n = o.val.get("c") ?? o.val.get("C") ?? o.val.get("create");
        if (n !== undefined) return branchTo(n, true, o.rest[0]);
        if (o.rest[0] === "-") return branchTo(lastBranch(r), false);
        if (!o.rest[0]) throw new Fatal("fatal: missing branch or commit argument");
        return o.has.has("detach") ? switched(o.rest[0], rev(o.rest[0]), { bare: true }) : branchTo(o.rest[0], false);
      }
      case "checkout": {
        const o = flags(a, "bB"), n = o.val.get("b") ?? o.val.get("B"), dash = a.indexOf("--");
        if (n !== undefined) return branchTo(n, true, o.rest[0]);
        const [t = "", ...rest] = dash >= 0 && a[0] === "--" ? ["", ...a.slice(1)] : a[0] === "-" ? ["-"] : o.rest;
        if (t === "-") return branchTo(lastBranch(r), false);
        if (t && rest.length === 0 && dash < 0) {
          if (r.branches.has(t) || r.far.has(`origin/${t}`) || t === r.on) return branchTo(t, false);
          if (seek(t)) return switched(t, rev(t), { bare: true });
        }
        const from = rest.length > 0 && t && seek(t) ? treeOf(r, rev(t)) : r.index, paths = (from === r.index && t ? [t, ...rest] : rest).map(inner);
        if (paths.length === 0) throw new Fatal("fatal: you must specify path(s) to restore");
        return restore(paths, from, true, from !== r.index);
      }
      case "restore": {
        const o = flags(a, "s"), s = o.val.get("s") ?? o.val.get("source"), staged = o.has.has("staged") || o.has.has("S");
        if (o.rest.length === 0) throw new Fatal("fatal: you must specify path(s) to restore");
        return restore(o.rest.map(inner), s ? treeOf(r, rev(s)) : staged ? tree : r.index, !staged || o.has.has("worktree") || o.has.has("W"), staged);
      }
      case "reset": {
        const o = flags(a), how = o.has.has("hard") ? "hard" : o.has.has("soft") ? "soft" : "mixed", t = o.rest[0], id = t && seek(t) ? rev(t) : null, paths = (id ? o.rest.slice(1) : o.rest).map(inner);
        if (paths.length > 0) return restore(paths, treeOf(r, id ?? head), false, true);
        const to = id ?? head;
        if (!to) return 0;
        if (how === "hard") save(new Map([...[...files].filter(([k]) => !r.index.has(k) && !tree.has(k)), ...treeOf(r, to)]));
        if (how !== "soft") r.index = new Map(treeOf(r, to));
        r.half = null;
        if (to !== head) move(r, to, `reset: moving to ${t}`);
        if (how === "hard") c.out(`HEAD is now at ${seven(to)} ${r.commits.get(to)!.say.split("\n")[0]}\n`);
        else if (how === "mixed" && unkept().length > 0) c.out(`Unstaged changes after reset:\n${unkept().map((x) => `${x.kind}\t${x.path}\n`).join("")}`);
        return 0;
      }
      case "rm": case "mv": {
        const o = flags(a);
        if (v === "mv") {
          const [x = "", y = ""] = o.rest, code = await c.run(["mv", x, y]);
          if (code) return code;
          const now = snapshot(top, c.level.user);
          for (const k of [...r.index.keys()].filter((q) => under(inner(x), q))) if (!now.has(k)) r.index.delete(k);
          for (const [k, b] of now) if (!files.has(k)) r.index.set(k, b);
          return 0;
        }
        for (const p of o.rest) {
          const hits = [...r.index.keys()].filter((k) => under(inner(p), k));
          if (hits.length === 0) throw new Fatal(`fatal: pathspec '${p}' did not match any files`);
          if (hits.length > 1 && !o.has.has("r")) throw new Fatal(`fatal: not removing '${p}' recursively without -r`);
          for (const k of hits) {
            r.index.delete(k);
            c.out(`rm '${k}'\n`);
          }
          if (!o.has.has("cached")) save(new Map([...files].filter(([k]) => !hits.includes(k))));
        }
        return 0;
      }
      case "merge": {
        const o = flags(a, "m");
        if (o.has.has("abort")) return giveUp();
        if (o.has.has("continue") && r.half) return finish();
        if (r.half) throw new Fatal("error: Merging is not possible because you have unmerged files.\nfatal: Exiting because of an unresolved conflict.");
        const n = o.rest[0] ?? (r.on ? r.with.get(r.on) : undefined);
        if (!n) throw new Fatal("fatal: No remote for the current branch.");
        return mergeIn(rev(n), n, { ff: o.has.has("no-ff") ? "no" : o.has.has("ff-only") ? "only" : undefined, say: o.val.get("m"), squash: o.has.has("squash") });
      }
      case "rebase": {
        const o = flags(a);
        if (o.has.has("abort")) return giveUp();
        if (o.has.has("continue") || o.has.has("skip")) {
          if (!r.half) throw new Fatal("fatal: No rebase in progress?");
          if (o.has.has("continue")) return finish();
          const h = r.half;
          r.half = null;
          save(new Map([...[...files].filter(([k]) => !tree.has(k) && !r.index.has(k)), ...tree]));
          return again(h.rest, "rebase", h.back);
        }
        const n = o.rest[0] ?? (r.on ? r.with.get(r.on) : undefined);
        if (!n) throw new Fatal("fatal: There is no tracking information for the current branch.");
        return rebase(rev(n));
      }
      case "cherry-pick": case "revert": {
        const o = flags(a);
        if (o.has.has("abort")) return giveUp();
        if (o.has.has("continue")) return r.half ? finish() : 1;
        if (o.rest.length === 0 || !head) throw new Fatal(`usage: git ${v} <commit>...`, 129);
        if (unkept().length + changes(tree, r.index).length > 0) throw new Fatal(`error: your local changes would be overwritten by ${v}.\nhint: commit your changes or stash them to proceed.\nfatal: ${v} failed`);
        const ids = o.rest.flatMap((t) => {
          const m = /^(.+)\.\.(.+)$/.exec(t), not = new Set(m ? history(r.commits, [rev(m[1]!)]).map((k) => k.id) : []);
          return m ? history(r.commits, [rev(m[2]!)]).map((k) => k.id).filter((id) => !not.has(id)).reverse() : [rev(t)];
        });
        return again(ids, v, head);
      }
      case "tag": {
        const o = flags(a, "m");
        if (o.has.has("d")) for (const t of o.rest) c.out(r.tags.delete(t) ? `Deleted tag '${t}'\n` : `error: tag '${t}' not found.\n`);
        else if (o.rest[0]) {
          if (r.tags.has(o.rest[0])) throw new Fatal(`fatal: tag '${o.rest[0]}' already exists`);
          r.tags.set(o.rest[0], rev(o.rest[1] ?? "HEAD"));
        } else c.out([...r.tags.keys()].sort().map((t) => `${t}\n`).join(""));
        return 0;
      }
      case "stash": {
        const o = flags(a, "m"), [how = "push", which = "0"] = o.rest, n = Number(/\d+/.exec(which)?.[0] ?? 0), s = r.stash[n];
        if (how === "push" || how === "save") {
          const kept = new Map([...files].filter(([k]) => r.index.has(k) || ((o.has.has("u") || o.has.has("include-untracked")) && !skip(k))));
          if (!head || (changes(tree, kept).length === 0 && changes(tree, r.index).length === 0)) return c.out("No local changes to save\n"), 0;
          const say = o.val.get("m") ?? (how === "save" ? o.rest.slice(1).join(" ") : "");
          r.stash.unshift({ say: say ? `On ${r.on ?? "nothing"}: ${say}` : `WIP on ${r.on ?? "nothing"}: ${seven(head)} ${r.commits.get(head)!.say.split("\n")[0]}`, on: r.on ?? "", tree: kept, base: head });
          save(new Map([...[...files].filter(([k]) => !kept.has(k) && !r.index.has(k)), ...tree]));
          r.index = new Map(tree);
          return c.out(`Saved working directory and index state ${r.stash[0]!.say}\n`), 0;
        }
        if (how === "list") return c.out(r.stash.map((x, i) => `stash@{${i}}: ${x.say}\n`).join("")), 0;
        if (how === "clear") return (r.stash.length = 0);
        if (!s) throw new Fatal(r.stash.length === 0 ? "No stash entries found. If it was in the bamboo, nobody will" : `error: ${which} is not a valid reference`, 1);
        if (how === "show") return c.out(o.has.has("p") ? ink(tinted, patchOf(changes(treeOf(r, s.base), s.tree))) : sums(changes(treeOf(r, s.base), s.tree), true)), 0;
        if (how === "pop" || how === "apply") {
          const w = wovenTrees(treeOf(r, s.base), files, new Map([...[...files].filter(([k]) => !r.index.has(k) && !s.tree.has(k)), ...s.tree]), ["Updated upstream", "Stashed changes"]);
          save(w.tree);
          for (const [k, b] of w.tree) if (!r.index.has(k) && s.tree.has(k)) r.index.set(k, b);
          if (w.clash.length > 0) return c.out(`${w.clash.map(([, t]) => `${t}\n`).join("")}The stash entry is kept in case you need it again.\n`), 1;
          await verb(c, ["status"]);
        }
        if (how === "pop" || how === "drop") {
          r.stash.splice(n, 1);
          c.out(`Dropped refs/stash@{${n}} (${idOf(s.say)})\n`);
        }
        return 0;
      }
      case "remote": {
        const o = flags(a), [how, n = "", url = ""] = o.rest;
        if (how === "add" || how === "set-url") {
          if (how === "add" && r.remotes.has(n)) throw new Fatal(`error: remote ${n} already exists.`, 3);
          r.remotes.set(n, url);
        } else if (how === "remove" || how === "rm") {
          if (!r.remotes.delete(n)) throw new Fatal(`error: No such remote: '${n}'`, 2);
          for (const k of [...r.far.keys()]) if (k.startsWith(`${n}/`)) r.far.delete(k);
        } else if (how === "get-url") c.out(`${remote(n)[0]}\n`);
        else c.out([...r.remotes].map(([k, u]) => (o.has.has("v") ? `${k}\t${u} (fetch)\n${k}\t${u} (push)\n` : `${k}\n`)).join(""));
        return 0;
      }
      case "fetch":
        fetch_(flags(a).rest[0]);
        return 0;
      case "pull": {
        const o = flags(a), [n, b] = o.rest;
        if (r.half) throw new Fatal("error: Pulling is not possible because you have unmerged files.");
        const up = b ? `${n}/${b}` : r.on ? r.with.get(r.on) : undefined;
        fetch_(n);
        if (!up || !r.far.has(up)) throw new Fatal(`There is no tracking information for the current branch.\nPlease specify which branch you want to merge with.\n\n    git pull <remote> <branch>`, 1);
        const id = r.far.get(up)!;
        return o.has.has("rebase") || o.has.has("r") || r.config.get("pull.rebase") === "true" || own.get("pull.rebase") === "true" ? rebase(id) : mergeIn(id, up, { ff: o.has.has("ff-only") ? "only" : undefined, say: `Merge branch '${up.split("/").slice(1).join("/")}' of ${remote(n)[0].replace(/\.git$/, "")}` });
      }
      case "push": return push(a);
      case "reflog":
        c.out(r.log.map((l, i) => `${ink(gold, seven(l.id))} HEAD@{${i}}: ${l.what}\n`).join(""));
        return 0;
      case "blame": {
        const p = inner(flags(a, "L").rest.pop() ?? "");
        if (!tree.has(p)) throw new Fatal(`fatal: no such path '${p}' in HEAD`);
        const line = history(r.commits, [head]).filter((k, i, l) => i === l.length - 1 || !sameBlob(k.tree.get(p), treeOf(r, k.parents[0]).get(p))).reverse();
        let l: Array<[Commit, string]> = [];
        for (const k of line) l = steps(l.map(([, t]) => t), linesOf(k.tree.get(p)?.text ?? "")).filter((s) => s.sign !== "-").map((s) => (s.sign === " " ? l[s.a]! : [k, s.text]));
        const w = Math.max(...l.map(([k]) => k.who.length), 0);
        c.out(l.map(([k, t], i) => `${ink(gold, k.id.slice(0, 8))} (${k.who.padEnd(w)} ${k.when.padEnd(14)} ${String(i + 1).padStart(String(l.length).length)}) ${t}\n`).join(""));
        return 0;
      }
      case "grep": {
        const o = flags(a, "e"), l = [...files].filter(([k, b]) => r.index.has(k) && !b.whole);
        let hit = false;
        for (const [k, b] of l) for (const [i, t] of linesOf(b.text).entries()) if ((o.has.has("i") ? t.toLowerCase() : t).includes(o.has.has("i") ? (o.rest[0] ?? "").toLowerCase() : (o.rest[0] ?? ""))) {
          hit = true;
          c.out(`${ink(dim, k)}:${o.has.has("n") ? `${i + 1}:` : ""}${t}\n`);
        }
        return hit ? 0 : 1;
      }
      case "ls-files": {
        const o = flags(a);
        c.out((o.has.has("o") || o.has.has("others") ? fresh() : o.has.has("m") ? unkept().map((x) => x.path) : [...r.index.keys()].sort()).map((k) => `${k}\n`).join(""));
        return 0;
      }
      case "rev-parse": {
        const o = flags(a);
        c.out(`${o.has.has("show-toplevel") ? root : o.has.has("git-dir") ? `${root}/.git` : o.has.has("is-inside-work-tree") ? "true" : o.has.has("abbrev-ref") ? (r.on ?? "HEAD") : o.has.has("short") ? seven(rev(o.rest[0] ?? "HEAD")) : rev(o.rest[0] ?? "HEAD")}\n`);
        return 0;
      }
      case "rev-list": {
        const l = history(r.commits, [rev(flags(a).rest[0] ?? "HEAD")]);
        c.out(a.includes("--count") ? `${l.length}\n` : l.map((k) => `${k.id}\n`).join(""));
        return 0;
      }
      case "describe": {
        const l = history(r.commits, [head]), i = l.findIndex((k) => [...r.tags.values()].includes(k.id));
        if (i < 0 && !a.includes("--always")) throw new Fatal("fatal: No names found, cannot describe anything. It is grey, and has a door in it");
        const t = [...r.tags].find(([, id]) => id === l[i]?.id)?.[0];
        c.out(i < 0 ? `${seven(head)}\n` : i === 0 ? `${t}\n` : `${t}-${i}-g${seven(head)}\n`);
        return 0;
      }
      case "clean": {
        const o = flags(a), l = fresh();
        if (!o.has.has("f") && !o.has.has("n")) throw new Fatal("fatal: clean.requireForce defaults to true and neither -n nor -f given; refusing to clean. Reimu says the same");
        c.out(l.map((k) => `${o.has.has("n") ? "Would remove" : "Removing"} ${k}\n`).join(""));
        if (!o.has.has("n")) save(new Map([...files].filter(([k]) => !l.includes(k))));
        return 0;
      }
      case "apply": case "am": {
        const o = flags(a), t = o.rest[0] ? c.sh.read(o.rest[0], c.level) : (c.stdin ?? "");
        if (t instanceof Error) throw new Fatal(`error: can't open patch '${o.rest[0]}': ${t.message}`);
        const next = new Map(files);
        for (const part of t.split(/^(?=diff --git )/m)) {
          const p = /^\+\+\+ (?:b\/)?(\S+)/m.exec(part)?.[1], q = /^--- (?:a\/)?(\S+)/m.exec(part)?.[1], name = p === "/dev/null" ? q : p;
          if (!name) continue;
          const hunks = part.split(/^(?=@@ )/m).slice(1).map((h) => h.replace(/\n$/, "").split("\n")), now = patched(files.get(name)?.text ?? "", hunks);
          if (now === null) throw new Fatal(`error: patch failed: ${name}:1\nerror: ${name}: patch does not apply`, 1);
          if (p === "/dev/null") next.delete(name);
          else next.set(name, { text: now, mode: files.get(name)?.mode ?? 0o644 });
        }
        save(next);
        return 0;
      }
      case "bisect": {
        const o = flags(a), l = history(r.commits, [head]).filter((k) => k.who === "cirno");
        if (o.rest[0] === "start" || !o.rest[0]) return c.out("status: waiting for both good and bad commits\n(There is a quicker way, but it would be rude to say it before anybody has looked)\n"), 0;
        if (o.rest[0] === "reset") return 0;
        const k = l[0] ?? r.commits.get(head ?? "");
        if (k) c.out(`${k.id} is the first bad commit\n${show(k)}`);
        return 0;
      }
      case "gc": case "fsck": case "prune":
        return c.out(`Enumerating objects: ${r.commits.size * 3}, done.\nCounting objects: 100%, done.\n${dim("(Reimu collected them. There was a coin in one)")}\n`), 0;
      case "lfs": return c.out("git-lfs/9.9 (Suika carries the large ones)\n"), 0;
      case "submodule": case "worktree": case "filter-branch": case "bundle":
        throw new Fatal(`git ${v}: Alice does this with seven strings. There is a doll for it, and it is not for lending`, 1);
    }
    const verbs = "add bisect blame branch checkout cherry-pick clean clone commit config describe diff fetch grep init log merge mv pull push rebase reflog remote reset restore revert rm show stash status switch tag".split(" ");
    const near = verbs.find((x) => [...x].sort().join("") === [...v].sort().join("") || (x.length > 3 && (x.startsWith(v.slice(0, 3)) || x.endsWith(v.slice(-3)))));
    throw new Fatal(`git: '${v}' is not a git command. It may be a spell card.${near ? `\n\nThe most similar command is\n\t${near}` : ""}`, 1);

    function restore(paths: string[], from: Tree, work: boolean, staged: boolean): number {
      const next = new Map(files);
      for (const p of paths) {
        const hits = [...new Set([...from.keys(), ...r.index.keys()])].filter((k) => under(p, k));
        if (hits.length === 0) throw new Fatal(`error: pathspec '${p}' did not match any file(s) known to git`, 1);
        for (const k of hits) {
          const b = from.get(k);
          if (staged) b ? r.index.set(k, b) : r.index.delete(k);
          if (work) b ? next.set(k, b) : next.delete(k);
        }
      }
      if (work) save(next);
      return 0;
    }
    function rebase(onto: string): number {
      if (!head) return 0;
      if (unkept().length + changes(tree, r.index).length > 0) throw new Fatal("error: cannot rebase: You have unstaged changes.\nerror: Please commit or stash them.", 1);
      if (contains(r.commits, head, onto)) return c.out(`Current branch ${r.on ?? "HEAD"} is up to date.\n`), 0;
      const not = new Set(history(r.commits, [onto]).map((k) => k.id)), ids = history(r.commits, [head]).filter((k) => !not.has(k.id) && k.parents.length < 2).map((k) => k.id).reverse();
      go(treeOf(r, onto), "merge");
      move(r, onto, `rebase (start): checkout ${seven(onto)}`);
      const code = again(ids, "rebase", head);
      if (!code) c.out(`Successfully rebased and updated ${r.on ? `refs/heads/${r.on}` : "detached HEAD"}.\n`);
      return code;
    }
    function push(l: string[]): number {
      const o = flags(l), n = o.rest[0] ?? "origin", [url, h] = remote(n), force = ["f", "force", "force-with-lease"].some((f) => o.has.has(f)), to = url.replace(/\.git$/, "");
      if (o.has.has("delete") || o.has.has("d")) {
        const b = o.rest[1] ?? "";
        if (b === "main" || !h.repo.branches.delete(b)) throw new Fatal(`error: unable to delete '${b}': ${b === "main" ? "remote: Keine is standing on it" : "remote ref does not exist"}\nerror: failed to push some refs to '${to}'`, 1);
        r.far.delete(`${n}/${b}`);
        return c.err(`To ${url}\n - [deleted]         ${b}\n`), 0;
      }
      if (o.has.has("tags")) for (const [t, id] of r.tags) (h.repo.tags.set(t, id), c.err(` * [new tag]         ${t} -> ${t}\n`));
      const b = (o.rest[1] ?? r.on ?? "").split(":"), from = b[0] === "HEAD" ? r.on! : b[0]!, into = b[1] ?? (from || ""), id = r.branches.get(from);
      if (!id) throw new Fatal(from ? `error: src refspec ${from} does not match any\nerror: failed to push some refs to '${to}'` : "fatal: You are not currently on a branch.", 1);
      if (!o.rest[1] && !r.with.has(from) && !o.has.has("u") && !o.has.has("set-upstream")) throw new Fatal(`fatal: The current branch ${from} has no upstream branch.\nTo push the current branch and set the remote as upstream, use\n\n    git push --set-upstream origin ${from}\n`);
      const was = h.repo.branches.get(into);
      if (was === id) c.err("Everything up-to-date\n");
      else if (was && !force && !contains(r.commits, id, was)) throw new Fatal(`To ${url}\n ! ${ink(red, "[rejected]")}        ${from} -> ${into} (${r.commits.has(was) ? "non-fast-forward" : "fetch first"})\nerror: failed to push some refs to '${to}'\nhint: Updates were rejected because somebody was there before you. It is usually Marisa.\nhint: 'git pull' before pushing again.`, 1);
      else {
        const news = history(r.commits, [id]).filter((k) => !h.repo.commits.has(k.id)).reverse(), k = news.length * 3;
        for (const x of news) h.repo.commits.set(x.id, x);
        h.repo.branches.set(into, id);
        c.err(`Enumerating objects: ${k}, done.\nWriting objects: 100% (${k}/${k}), done.\n${into !== "main" && !was ? `remote:\nremote: Create a pull request for '${into}' with:\nremote:      gh pr create\nremote:\n` : ""}${was && !contains(r.commits, id, was) ? "remote: Keine saw that. She has a very good memory, and it is nearly lunch.\n" : ""}To ${url}\n${!was ? ` * [new branch]      ${from} -> ${into}` : contains(r.commits, id, was) ? `   ${seven(was)}..${seven(id)}  ${from} -> ${into}` : ` + ${seven(was)}...${seven(id)} ${from} -> ${into} (forced update)`}\n`);
      }
      r.far.set(`${n}/${into}`, id);
      if (o.has.has("u") || o.has.has("set-upstream")) {
        r.with.set(from, `${n}/${into}`);
        c.out(`branch '${from}' set up to track '${n}/${into}'.\n`);
      }
      return 0;
    }
  }

  const lastBranch = (r: Repo): string => /^checkout: moving from (\S+) to/.exec(r.log.find((l) => l.what.startsWith("checkout: moving"))?.what ?? "")?.[1] ?? r.on ?? "main";

  async function clone(c: Call, a: string[]): Promise<number> {
    const o = flags(a, "bo"), url = o.rest[0];
    if (!url) throw new Fatal("fatal: You must specify a repository to clone.", 129);
    const name = o.rest[1] ?? base(url.replace(/\/+$/, "")).replace(/\.git$/, ""), to = join(c.level.cwd, name), there = c.sh.at(to, c.level);
    if (typeof there !== "string" && (there.kind !== "dir" || kidsOf(there).size > 0)) throw new Fatal(`fatal: destination path '${name}' already exists and is not an empty directory.`);
    const near = c.sh.at(url, c.level), from = typeof near === "string" ? null : kidsOf(near).get(".git")?.repo;
    if (typeof near !== "string" && !from) throw new Fatal(`fatal: repository '${url}' does not exist`);
    c.err(`Cloning into '${name}'...\n`);
    if (/^(https?:|git@|ssh:)/.test(url)) await c.io.sleep(c.tty ? 500 : 0);
    const h = from ? null : hosted(url), r = twin(from ?? h!.repo), n = r.commits.size * 3;
    if (h) c.err(`remote: Enumerating objects: ${n}, done.\nremote: Total ${n} (delta 9), reused 9 (delta 9)\nReceiving objects: 100% (${n}/${n}), ${n}.09 KiB | 9.99 MiB/s, done.\n${name === "grimoire" ? "remote: warning: 9999 lines of this are Patchouli's\n" : ""}`);
    r.remotes = new Map([["origin", /^[\w-]+(\/[\w-]+)?$/.test(url) && !from ? `git@github.com:${url}.git` : from ? to : url]]);
    if (from) hub.set(base(to).toLowerCase(), { about: "", repo: from, later: [], pulls: [], issues: [] });
    r.far = new Map([...r.branches].map(([b, id]) => [`origin/${b}`, id]));
    const on = o.val.get("b") ?? "main", id = r.branches.get(on);
    if (!id && r.commits.size > 0) throw new Fatal(`fatal: Remote branch ${on} not found in upstream origin`);
    Object.assign(r, { on, at: null, stash: [], half: null, branches: new Map(id ? [[on, id]] : []), with: new Map([[on, `origin/${on}`]]), log: id ? [{ id, what: `clone: from ${url}` }] : [], index: new Map(treeOf(r, id)) });
    const code = typeof there === "string" ? await c.run(["mkdir", "-p", to]) : 0, top = c.sh.at(to, c.level);
    if (code || typeof top === "string") return code || 1;
    lay(top, new Map(), treeOf(r, id), c.level.user);
    const bad = c.sh.put(join(to, ".git"), hidden(r, c.level.user), c.level);
    if (bad) throw new Fatal(`fatal: could not create work tree dir '${name}': ${bad}`);
    return 0;
  }

  // ── The place where it is shown to others ──

  const LOOKED: Readonly<Record<string, string>> = { keine: "Approved. She has put a small flower on it", cirno: "Approved: \"9/10\"", marisa: "Commented: \"nice. mine now, ze\"" };
  const gh: Program = async (c) => {
    const [thing = "", how = "", ...a] = c.args, o = flags(a, "tbBH"), n = Number(o.rest[0] ?? 0);
    const fail = (t: string, code = 1): number => (c.err(`${t}\n`), code);
    if (thing === "auth") return how === "status" ? (c.out(`github.com\n  - Logged in to github.com as ${campus.name()} (keyring; Kogasa has it)\n  - Token scopes: 'repo', 'tea'\n`), 0) : (c.out("! You are logged in already. One does not get out of here as easily as that.\n"), 0);
    if (thing === "repo" && how === "clone") return git({ ...c, name: "git", args: ["clone", ...a] });
    if (thing === "repo" && how === "list") return c.out(Object.keys(HOSTED).map((k) => `${k.padEnd(20)} ${dim(hosted(k).about)}\n`).join("")), 0;
    if (!["repo", "pr", "issue", "run", "browse"].includes(thing)) return fail("Work with whoever is on the other side.\n\nUSAGE\n  gh pr <create|list|view|diff|checks|checkout|merge|close>\n  gh issue <create|list|view|close>\n  gh repo <clone|list|view>\n  gh run <list|watch>\n  gh auth status");
    const at = found(c), url = at?.repo.remotes.get("origin");
    if (!at || !url) return fail("no git remotes found. gh does not know whom to ask");
    const h = hosted(url), r = at.repo, up = h.repo;
    const next = () => Math.max(0, ...h.pulls.map((p) => p.n), ...h.issues.map((i) => i.n)) + 1;
    /** It really runs, in a place of its own. */
    const checks = async (id: string): Promise<{ ok: boolean; said: string } | null> => {
      const tree = treeOf(up, id);
      if (!/^test:/m.test(tree.get("Makefile")?.text ?? "")) return null;
      const dir = `/tmp/ci-${seven(id)}`, level: Level = { ...c.level, cwd: dir, env: new Map(c.level.env) };
      await c.run(["mkdir", "-p", dir]);
      const top = c.sh.at(dir, c.level);
      if (typeof top === "string") return null;
      lay(top, snapshot(top, c.level.user), tree, c.level.user);
      let said = "";
      const code = await c.sh.exec(["make", "test"], { ...c, level, stdin: null, tty: false, deep: 3, run: undefined, out: (t) => void (said += t), err: (t) => void (said += t) });
      await c.run(["rm", "-rf", dir]);
      return { ok: code === 0, said };
    };
    if (thing === "browse") return c.out(`Opening ${url} in your browser. It is a picture scroll.\n`), 0;
    if (thing === "repo") return c.out(`${gold(url.replace(/^.*[:/](.+\/.+?)(\.git)?$/, "$1"))}\n${h.about}\n\n${treeOf(up, up.branches.get("main")).get("README.md")?.text ?? ""}`), 0;
    if (thing === "run") {
      const id = up.branches.get(r.on ?? "main") ?? up.branches.get("main")!, say = up.commits.get(id)!.say.split("\n")[0]!;
      if (how === "watch" && c.tty) for (const t of ["Set up job", "Checkout. Marisa had it, and has given it back", "make test"]) {
        c.out(`${dim("*")} ${t}\n`);
        await c.io.sleep(700);
      }
      const k = await checks(id);
      if (!k) return c.out("no runs found. There is no 'test' in the Makefile, or no Makefile\n"), 0;
      c.out(`${how === "watch" ? k.said : ""}${k.ok ? green("ok  ") : red("X   ")} ${say}  ${dim(`ci  ${r.on ?? "main"}  push  ${k.ok ? "9s" : "0s"}`)}\n`);
      return k.ok || how !== "watch" ? 0 : 1;
    }
    if (thing === "issue") {
      const i = h.issues.find((x) => x.n === n);
      if (how === "list" || how === "status" || !how) {
        const l = h.issues.filter((x) => x.open || o.has.has("a"));
        c.out(l.length > 0 ? l.map((x) => `${green(`#${x.n}`)}\t${x.title}\t${dim(x.who)}\n`).join("") : "There are no open issues. Give it a week\n");
      } else if (how === "create") {
        const title = o.val.get("t") ?? o.val.get("title") ?? (await c.io.ask("Title: ")) ?? "";
        if (!title) return fail("an issue needs a title. In this country they are called incidents, and get one from Akyuu");
        h.issues.push({ n: next(), title, body: o.val.get("b") ?? o.val.get("body") ?? "", who: "you", open: true });
        c.out(`${url.replace(/\.git$/, "")}/issues/${h.issues[h.issues.length - 1]!.n}\n`);
      } else if (!i) return fail(`GraphQL: Could not resolve to an issue with the number of ${o.rest[0] ?? "nothing"}.`);
      else if (how === "close") {
        i.open = false;
        c.out(`${red("ok")} Closed issue #${i.n} (${i.title})\n`);
      } else c.out(`${gold(i.title)} #${i.n}\n${i.open ? green("Open") : violet("Closed")} - ${i.who}\n\n  ${i.body.replace(/\n/g, "\n  ")}\n`);
      return 0;
    }
    const p = n ? h.pulls.find((x) => x.n === n) : [...h.pulls].reverse().find((x) => x.from === r.on);
    if (how === "list" || !how || how === "status") {
      const l = h.pulls.filter((x) => x.state === (o.val.get("s") ?? o.val.get("state") ?? "open") || o.val.get("state") === "all");
      c.out(l.length > 0 ? l.map((x) => `${green(`#${x.n}`)}\t${x.title}\t${blue(x.from)}\t${dim(x.who)}\n`).join("") : "There are no open pull requests\n");
      return 0;
    }
    if (how === "create") {
      const from = r.on ?? "", into = o.val.get("B") ?? o.val.get("base") ?? "main", id = up.branches.get(from);
      if (from === into || !from) return fail(`must be on a branch named differently than "${into}". git switch -c SOMETHING`);
      if (!id || id !== r.branches.get(from)) return fail(`must first push the current branch to a remote: git push -u origin ${from}`);
      if (p && p.state === "open") return fail(`a pull request for branch "${from}" into branch "${into}" already exists: #${p.n}`);
      const last = up.commits.get(id)!, fill = o.has.has("f") || o.has.has("fill");
      const title = o.val.get("t") ?? o.val.get("title") ?? (fill ? last.say.split("\n")[0]! : ((await c.io.ask(`Title (${last.say.split("\n")[0]}): `)) || last.say.split("\n")[0]!));
      const made = { n: next(), title, body: o.val.get("b") ?? o.val.get("body") ?? "", from, into, who: "you", state: "open" as const, said: [] as string[] };
      h.pulls.push(made);
      c.err(`\nCreating pull request for ${from} into ${into} in ${url.replace(/^.*:/, "").replace(/\.git$/, "")}\n\n`);
      c.out(`${url.replace(/^git@([^:]+):/, "https://$1/").replace(/\.git$/, "")}/pull/${made.n}\n`);
      const k = await checks(id);
      made.said.push(...(k && !k.ok ? ["keine: Requested changes. The tests do not pass, and she has underlined it twice"] : [`keine: ${LOOKED.keine}`, `cirno: ${LOOKED.cirno}`]), `marisa: ${LOOKED.marisa}`);
      return 0;
    }
    if (!p) return fail(n ? `GraphQL: Could not resolve to a PullRequest with the number of ${n}.` : `no pull requests found for branch "${r.on}"`);
    const id = up.branches.get(p.from), meet = id ? common(up.commits, up.branches.get(p.into)!, id) : null;
    switch (how) {
      case "view":
        c.out(`${gold(p.title)} #${p.n}\n${p.state === "open" ? green("Open") : p.state === "merged" ? violet("Merged") : red("Closed")} - ${p.who} ${p.who === "you" ? "want" : "wants"} to merge into ${p.into} from ${p.from}\n\n${p.body ? `  ${p.body}\n\n` : ""}${p.said.map((s) => `  ${s}\n`).join("")}`);
        return 0;
      case "diff": return id ? git({ ...c, name: "git", args: ["diff", seven(meet), seven(id)] }) : 1;
      case "checks": {
        const k = id ? await checks(id) : null;
        c.out(k ? `${k.ok ? green("ok  ") : red("X   ")} make test\n${k.ok ? "" : dim(k.said)}` : "no checks reported. Nobody has looked\n");
        return k && !k.ok ? 1 : 0;
      }
      case "checkout":
        await git({ ...c, name: "git", args: ["fetch"] });
        return git({ ...c, name: "git", args: ["switch", p.from] });
      case "close": p.state = "closed"; return c.out(`${red("ok")} Closed pull request #${p.n} (${p.title})\n`), 0;
      case "merge": {
        if (p.state !== "open") return fail(`Pull request #${p.n} was already ${p.state}`);
        const k = id ? await checks(id) : null;
        if (!id) return fail("the branch is gone. It was there a moment ago. It is usually Marisa");
        if (k && !k.ok && !o.has.has("admin")) return fail(`X Pull request #${p.n} is not mergeable: the base branch policy prohibits the merge.\n  Keine wants the tests to pass first. 'gh pr checks' says which\n  (To use administrator privileges, add the '--admin' flag. She will know.)`);
        const into = up.branches.get(p.into)!, w = wovenTrees(treeOf(up, meet), treeOf(up, into), treeOf(up, id), [p.into, p.from]);
        if (w.clash.length > 0) return fail(`X Pull request #${p.n} is not mergeable: the merge commit cannot be cleanly created.`);
        up.on = p.into;
        const squash = o.has.has("s") || o.has.has("squash"), made = commit(up, w.tree, squash ? p.who : "keine", squash ? `${p.title} (#${p.n})` : `Merge pull request #${p.n} from ${p.from}\n\n${p.title}`, when(), squash ? [into] : [into, id]);
        p.state = "merged";
        c.out(`${violet("ok")} ${squash ? "Squashed and merged" : "Merged"} pull request #${p.n} (${p.title})\n`);
        for (const i of h.issues) if (new RegExp(`(close|fix|resolve)[sd]?:? #${i.n}\\b`, "i").test(`${p.title} ${p.body} ${history(up.commits, [made.id]).slice(0, 9).map((q) => q.say).join(" ")}`)) i.open = false;
        if (o.has.has("d") || o.has.has("delete-branch")) {
          up.branches.delete(p.from);
          if (r.on === p.from) await git({ ...c, name: "git", args: ["switch", p.into] });
          r.far.delete(`origin/${p.from}`);
          if (r.branches.delete(p.from)) c.out(`${red("ok")} Deleted branch ${p.from} and switched to branch ${p.into}\n`);
          await git({ ...c, name: "git", args: ["pull"] });
        }
        campus.fireworks(1);
        return 0;
      }
    }
    return fail(`unknown command "${how}" for "gh pr"`);
  };

  return { "(git": git, gh };
};
