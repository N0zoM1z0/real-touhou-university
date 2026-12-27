/** Where things are made out of other things (`forge.ts`). `make` does what the Makefile says, and nothing that it does not. */
import { file, join } from "./files";
import { dim, gold, green, red } from "./say";
import { type Call, type Program, Stop } from "./shell";
import { ends, flags, linesOf, why } from "./tools";

interface Rule {
  needs: string[];
  does: string[];
}
/** What a Makefile says, with its own names filled in. */
export function rules(text: string, given: ReadonlyMap<string, string> = new Map()): { all: Map<string, Rule>; phony: Set<string>; first: string; fill(t: string, more?: ReadonlyMap<string, string>): string } {
  const names = new Map<string, string>(), all = new Map<string, Rule>(), phony = new Set<string>();
  const fill = (t: string, more: ReadonlyMap<string, string> = new Map(), deep = 0): string => t.replace(/\$(?:\$|\(([^()]*)\)|\{([^{}]*)\}|([@<^*?A-Za-z]))/g, (whole, a?: string, b?: string, c?: string) => {
    if (whole === "$$") return "$";
    const n = a ?? b ?? c!, sub = /^(\w+):(\S*?)=(\S*)$/.exec(n), v = given.get(sub?.[1] ?? n) ?? more.get(sub?.[1] ?? n) ?? names.get(sub?.[1] ?? n) ?? "", out = deep > 9 ? v : fill(v, more, deep + 1);
    return sub ? out.split(/\s+/).map((w) => (w.endsWith(sub[2]!) ? w.slice(0, w.length - sub[2]!.length) + sub[3]! : w)).join(" ") : out;
  });
  let first = "", at: Rule[] = [];
  for (const raw of text.replace(/\\\n\s*/g, " ").split("\n")) {
    if (raw[0] === "\t") {
      for (const r of at) r.does.push(raw.slice(1));
      continue;
    }
    const l = raw.replace(/(^|\s)#.*$/, "").trimEnd(), set = /^\s*(?:export\s+)?([\w.-]+)\s*([:?+]?)=\s*(.*)$/.exec(l), rule = /^([^:=]+):(?!=)\s*([^;]*)(?:;\s*(.*))?$/.exec(l);
    if (set) {
      if (set[2] === "+") names.set(set[1]!, `${names.get(set[1]!) ?? ""} ${set[3]}`.trim());
      else if (set[2] !== "?" || !names.has(set[1]!)) names.set(set[1]!, set[2] === ":" ? fill(set[3]!) : set[3]!);
    } else if (rule) {
      const needs = fill(rule[2]!).split(/\s+/).filter((w) => w && w !== "|"), who = fill(rule[1]!).trim().split(/\s+/);
      at = [];
      if (who[0] === ".PHONY") {
        for (const n of needs) phony.add(n);
        continue;
      }
      for (const n of who) {
        const r = all.get(n) ?? { needs: [], does: [] };
        r.needs.push(...needs);
        if (rule[3]) r.does.push(rule[3]);
        all.set(n, r);
        at.push(r);
        if (!first && !n.startsWith(".") && !n.includes("%")) first = n;
      }
    }
  }
  return { all, phony, first, fill };
}

async function make(c: Call): Promise<number> {
  const o = flags(c.args, "Cfj"), level = { ...c.level, cwd: join(c.level.cwd, o.val.get("C") ?? "."), env: new Map(c.level.env) };
  const name = o.val.get("f") ?? ["Makefile", "makefile"].find((f) => typeof c.sh.at(f, level) !== "string") ?? "Makefile", text = c.sh.read(name, level);
  const stop = (t: string): number => (c.err(`make: *** ${t}.  Stop.\n`), 2);
  if (text instanceof Error) return stop(`${name}: ${text.message}`);
  const given = new Map(o.rest.flatMap((a): Array<[string, string]> => (/^\w+=/.test(a) ? [[a.slice(0, a.indexOf("=")), a.slice(a.indexOf("=") + 1)]] : []))), m = rules(text, given), goals = o.rest.filter((a) => !/^\w+=/.test(a));
  if (!m.first && goals.length === 0) return stop("No targets");
  const dry = o.has.has("n") || o.has.has("dry-run"), quiet = o.has.has("s") || o.has.has("silent"), made = new Map<string, boolean>(), busy = new Set<string>(), ways = new Set<string>();
  const when = (n: string): number | null => {
    const f = c.sh.at(n, level);
    return typeof f === "string" ? null : (f.at ?? 0);
  };
  /** Whether anything was done for it. A number: how badly it went. */
  const build = async (n: string, by: string): Promise<boolean | number> => {
    if (made.has(n)) return made.get(n)!;
    if (busy.has(n)) return c.err(`make: Circular ${by} <- ${n} dependency dropped. It is Kaguya and Mokou again.\n`), false;
    let r = m.all.get(n), stem = "";
    for (const [k, p] of m.all) {
      const [a, b] = k.split("%");
      if ((!r || r.does.length === 0) && b !== undefined && n.length > a!.length + b.length && n.startsWith(a!) && n.endsWith(b)) {
        stem = n.slice(a!.length, n.length - b.length);
        r = { needs: [...(r?.needs ?? []), ...p.needs.map((x) => x.replace("%", stem))], does: p.does };
      }
    }
    if (!r) return when(n) !== null ? false : stop(`No rule to make target '${n}'${by ? `, needed by '${by}'` : ""}`);
    busy.add(n);
    const mine = m.phony.has(n) ? null : when(n);
    let old = mine === null || o.has.has("B"), some = false;
    for (const x of r.needs) {
      const did = await build(x, n);
      if (typeof did === "number") return did;
      some ||= did;
      if (did || (when(x) ?? 0) > (mine ?? 0)) old = true;
    }
    busy.delete(n);
    if (r.does.length > 0 && !m.phony.has(n)) ways.add(n);
    if (old) {
      const more = new Map([["@", n], ["<", r.needs[0] ?? ""], ["^", [...new Set(r.needs)].join(" ")], ["*", stem], ["?", r.needs.join(" ")], ["MAKE", "make"], ["CC", "gcc"], ["RM", "rm -f"], ["CURDIR", level.cwd]]);
      for (const raw of r.does) {
        const [, how, line] = /^([@+-]*)\s*([^]*)$/.exec(m.fill(raw, more))!;
        if (!line) continue;
        if (dry || (!quiet && !how!.includes("@"))) c.out(`${line}\n`);
        const code = dry ? 0 : await c.script(line, { ...level, env: new Map(level.env) });
        if (code && !how!.includes("-") && !o.has.has("i")) return c.err(`make: *** [${name}: ${n}] Error ${code}\n`), 2;
      }
    }
    made.set(n, old && (r.does.length > 0 || some));
    return made.get(n)!;
  };
  for (const g of goals.length > 0 ? goals : [m.first]) {
    const did = await build(g, "");
    if (typeof did === "number") return did;
    if (!did) c.out(ways.has(g) ? `make: '${g}' is up to date.\n` : `make: Nothing to be done for '${g}'.\n`);
  }
  return 0;
}

// ── From a language nobody speaks into one that everybody does ──

const PRINTS: Readonly<Record<string, RegExp>> = {
  c: /^(?:printf|puts|std::puts|std::printf)\s*\(\s*"((?:[^"\\]|\\.)*)"\s*\)$/, cpp: /^(?:std::)?cout\s*<<\s*"((?:[^"\\]|\\.)*)"((?:\s*<<\s*(?:(?:std::)?endl|"\\n"|'\\n'))?)$/,
  rs: /^(println|print|eprintln)!\s*\(\s*"((?:[^"\\]|\\.)*)"\s*\)$/, go: /^fmt\.(Println|Print|Printf)\s*\(\s*"((?:[^"\\]|\\.)*)"\s*\)$/, js: /^console\.(log|error)\s*\(\s*["'`]((?:[^"'`\\$]|\\.)*)["'`]\s*\)$/, java: /^System\.out\.(println|print)\s*\(\s*"((?:[^"\\]|\\.)*)"\s*\)$/, rb: /^(puts|print)\s+["']((?:[^"'\\]|\\.)*)["']$/,
  lua: /^(print)\s*\(?\s*["']((?:[^"'\\]|\\.)*)["']\s*\)?$/, lean: /^(?:def main.*:=\s*)?(?:do\s+)?(IO\.println)\s+"((?:[^"\\]|\\.)*)"$/, ml: /^(?:let \(\) =\s*)?(print_endline|print_string)\s+"((?:[^"\\]|\\.)*)"$/,
};
const FRAME = /^(#\s*include.*|#!.*|using\b.*|import\b.*|package\b.*|use\b.*|(pub )?fn main\(\)\s*(->.*)?|func main\(\)|(int|void) main\s*\(.*\)|(public )?(final )?class \w+|public static void main\(.*\)|def main.*:=(\s*do)?|return\s+(0|EXIT_SUCCESS)|"use strict")?$/;
/** What it would say, as something that says it. Text: the first thing that nobody here can read. */
export function spoken(text: string, kind: string): { says: string } | string {
  let says = "";
  const plain = text.replace(/\/\*[^]*?\*\//g, "").split("\n").map((l) => l.replace(/^\s*(\/\/|--).*$/, "").replace(kind === "rb" ? /^\s*#.*$/ : /(?!)/, ""));
  for (const l of plain) for (const part of l.split(/(?<=^[^"']*(?:(?:"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')[^"']*)*)[;{}]/)) {
    const s = part.trim(), m = PRINTS[kind]?.exec(s) ?? (kind === "cpp" ? PRINTS.c!.exec(s) : null);
    if (m) {
      const c = kind === "c" || (kind === "cpp" && !/cout/.test(s)), t = c || kind === "cpp" ? m[1]! : m[2]!;
      if (/(^|[^%])%[^%]|\{\w*\}/.test(t) && !/^(js|java|rb|lua|lean|ml)$/.test(kind)) return s;
      const end = kind === "cpp" && !c ? (m[2] ? "\n" : "") : c ? (/puts/.test(s) ? "\n" : "") : /ln|log|puts|error|endline|^print$/i.test(m[1]!) && !(kind === "rb" && m[1] === "print") ? "\n" : "";
      says += t.replace(/%%/g, "%").replace(/\\(n|t|"|'|\\)/g, (_, k: string) => ({ n: "\n", t: "\t" }[k] ?? k)) + end;
    } else if (!FRAME.test(s)) return s;
  }
  return { says };
}
const quoted = (t: string): string => `'${t.replace(/'/g, "'\\''")}'`;
const KIND: Readonly<Record<string, string>> = { c: "c", h: "c", cpp: "cpp", cc: "cpp", cxx: "cpp", rs: "rs", go: "go", js: "js", mjs: "js", ts: "js", java: "java", rb: "rb", lua: "lua", lean: "lean", ml: "ml" };
const kindOf = (name: string): string => KIND[/\.(\w+)$/.exec(name)?.[1] ?? ""] ?? "";

/** `gcc`, `rustc` and everybody else who takes one and gives another. */
const compiler = (kind: string, title: string, sorry: string): Program => (c) => {
  if (c.args.some((a) => a === "--version" || a === "-v" || a === "-V")) return c.out(`${title}\n`), 0;
  const o = flags(c.args.map((a) => a.replace(/^-(W\w*|O\w|std=.*|g|l\w+|I.*|D.*|f[\w-]+=?.*)$/, "--$1")), "oO"), from = o.rest.filter((n) => kindOf(n));
  if (from.length === 0) return why(c, "fatal error", "no input files. It cannot be made out of nothing. Alice has tried");
  let says = "";
  for (const n of from) {
    const t = c.sh.read(n, c.level);
    if (t instanceof Error) return why(c, n, t.message);
    const got = spoken(t, kindOf(n) || kind);
    if (typeof got === "string") return c.err(`${n}:${t.split("\n").findIndex((l) => l.includes(got)) + 1}: ${red("error:")} ${sorry}\n    ${got}\n`), 1;
    says += got.says;
  }
  if (o.has.has("c") || o.has.has("fsyntax-only")) return c.sh.write(o.val.get("o") ?? from[0]!.replace(/\.\w+$/, ".o"), `(half of ${from[0]})\n`, false, c.level) ? 1 : 0;
  const to = o.val.get("o") ?? (kind === "c" || kind === "cpp" ? "a.out" : from[0]!.replace(/^.*\//, "").replace(/\.\w+$/, "")), bad = c.sh.put(join(c.level.cwd, to), { ...file(`#!/bin/sh\n# made out of ${from.join(", ")} by ${title}\nprintf %s ${quoted(says)}\n`, c.level.user), mode: 0o755 }, c.level);
  return bad ? why(c, to, bad) : 0;
};
/** Those who read it aloud at once. */
const reader = (kind: string, title: string, sorry: string, flag = "-e"): Program => (c) => {
  if (c.args.some((a) => /^(--version|-v|-V)$/.test(a))) return c.out(`${title}\n`), 0;
  const i = c.args.indexOf(flag), name = i >= 0 ? "" : c.args.find((a) => !a.startsWith("-") && a !== "run"), t = i >= 0 ? (c.args[i + 1] ?? "") : name ? c.sh.read(name, c.level) : c.stdin;
  if (t === null) return why(c, "stdin", sorry);
  if (t instanceof Error) return why(c, name!, t.message);
  const got = spoken(t, kind);
  if (typeof got === "string") return why(c, "SyntaxError", `${sorry}\n    ${got}`);
  c.out(got.says);
  return 0;
};

// ── Packages ──

type Pack = { name?: string; version?: string; scripts?: Record<string, string>; dependencies?: Record<string, string>; devDependencies?: Record<string, string> };

const npm: Program = async (c) => {
  const [v = "", ...a] = c.args, o = flags(a), who = c.name, save = (p: Pack) => c.sh.write("package.json", `${JSON.stringify(p, null, 2)}\n`, false, c.level);
  if (v === "-v" || v === "--version") return c.out("9.9.9\n"), 0;
  if (who === "bun" && /\.(m?[jt]sx?)$/.test(v)) return c.run(["node", v, ...a]);
  if (v === "init" || v === "create") {
    if (typeof c.sh.at("package.json", c.level) !== "string") return why(c, "init", "there is a package.json already. One is plenty");
    const bad = save({ name: c.level.cwd.split("/").pop() || "root", version: "1.0.0", scripts: { start: "echo ribbit", test: "echo 'Error: no test specified. Keine is looking at you' && exit 1" } });
    return bad ? why(c, "package.json", bad) : (c.out(`Wrote to ${join(c.level.cwd, "package.json")}\n`), 0);
  }
  const text = c.sh.read("package.json", c.level);
  let p: Pack;
  try {
    p = text instanceof Error ? {} : (JSON.parse(text) as Pack);
  } catch {
    return why(c, "package.json", "Unexpected token in JSON. It was a comma. It is always a comma");
  }
  const run = async (n: string, more: string[]): Promise<number> => {
    const s = p.scripts?.[n];
    if (s === undefined) return why(c, "error", `Missing script: "${n}"${p.scripts ? `. There is: ${Object.keys(p.scripts).join(", ")}` : text instanceof Error ? ", and no package.json either" : ""}`);
    c.err(`${dim(who === "bun" ? `$ ${s}` : `\n> ${p.name ?? "something"}@${p.version ?? "0"} ${n}\n> ${s}\n`)}\n`);
    return c.script(`${s}${more.length > 0 ? ` ${more.filter((x) => x !== "--").map(quoted).join(" ")}` : ""}`, { ...c.level, env: new Map(c.level.env) });
  };
  switch (v) {
    case "i": case "install": case "ci": case "add": {
      if (text instanceof Error && o.rest.length === 0) return why(c, "error", "ENOENT: no package.json. There is nothing to be installed for");
      if (o.has.has("g") || o.has.has("global")) return c.run(["borrow", ...o.rest]);
      const dev = o.has.has("D") || o.has.has("d") || o.has.has("save-dev"), key = dev ? "devDependencies" : "dependencies", all = o.rest.length > 0 ? o.rest : Object.keys({ ...p.dependencies, ...p.devDependencies });
      let frogs = 0;
      for (const n0 of all.slice(0, 24)) {
        const n = n0.replace(/(?!^)@[^/]*$/, ""), at = join(c.level.cwd, `node_modules/${n}`);
        await c.run(["mkdir", "-p", at]);
        const bad = c.sh.write(`${at}/package.json`, `${JSON.stringify({ name: n, version: "9.9.9", dependencies: { "is-frog": "*" } })}\n`, false, c.level) ?? c.sh.write(`${at}/index.js`, "module.exports = () => \"ribbit\"\n", false, c.level);
        if (bad) return why(c, n, bad);
        frogs += 30 * (1 + (n.length % 4)) + n.length;
        if (o.rest.length > 0) p[key] = { ...p[key], [n]: "^9.9.9" };
      }
      if (all.length > 0) {
        await c.run(["mkdir", "-p", "node_modules/is-frog"]);
        c.sh.write("node_modules/is-frog/index.js", "module.exports = () => true  // Suwako reviewed this\n", false, c.level);
      }
      if (o.rest.length > 0) save(p);
      if (c.tty) await c.io.sleep(500);
      c.out(`\nadded ${frogs + (all.length > 0 ? 1 : 0)} packages, and audited ${frogs + 1} packages in ${who === "bun" ? "9ms" : "9s"}\n\n${Math.ceil(frogs / 2)} packages are looking for funding\n  so is the Hakurei Shrine\n\n${frogs > 0 ? `${gold("9 vulnerabilities")} (8 are frogs, 1 ${red("critical")}: also a frog)\n` : "found 0 vulnerabilities\n"}`);
      return 0;
    }
    case "remove": case "uninstall": case "rm": case "un":
      for (const n of o.rest) {
        delete p.dependencies?.[n];
        delete p.devDependencies?.[n];
        await c.run(["rm", "-rf", `node_modules/${n}`]);
      }
      save(p);
      return c.out(`removed ${o.rest.length} package${o.rest.length === 1 ? "" : "s"}. The frogs it came with have stayed\n`), 0;
    case "run": case "run-script":
      if (!o.rest[0]) return c.out(Object.entries(p.scripts ?? {}).map(([k, s]) => `  ${k}\n    ${dim(s)}\n`).join("") || "no scripts\n"), 0;
      if (who === "bun" && /\.(m?[jt]s)$/.test(a[0] ?? "")) return c.run(["node", ...a]);
      return run(a[0]!, a.slice(1));
    case "start": case "test": case "build": case "t": case "dev": return run(v === "t" ? "test" : v, a);
    case "ls": case "list": case "outdated":
      return c.out(v === "outdated" ? "" : `${p.name ?? "(nothing)"}@${p.version ?? "0"}\n${Object.entries({ ...p.dependencies, ...p.devDependencies }).map(([k, x]) => `+-- ${k}@${x.replace("^", "")}\n`).join("")}`), 0;
    case "audit": return c.out(`# npm audit report\n\nfrog  *\nSeverity: ${red("critical")}\nIt is in the walls - Moriya advisory 9\nfix available via \`npm audit fix --force\`, which adds a snake\n`), 1;
    case "x": case "exec": case "dlx": return npx({ ...c, args: a });
    case "": case "help": return c.out(`${who} <command>\n\n  init  install  uninstall  run  test  start  ls  audit\n`), v ? 0 : 1;
  }
  return p.scripts?.[v] !== undefined && who !== "npm" ? run(v, a) : why(c, "error", `Unknown command: "${v}"`);
};
const npx: Program = async (c) => {
  const a = c.args.filter((x, i) => !(/^(-y|--yes)$/.test(x) && i === 0)), n = a[0] ?? "", at = /^create-|^sv$|^degit$/.test(n) ? (a[1] ?? "my-app") : "";
  if (!n) return why(c, "command", "which one? It will be fetched, used once, and forgotten. Like Koishi");
  if (at) {
    const bad = (await c.run(["mkdir", "-p", at])) || (c.sh.write(`${at}/package.json`, `${JSON.stringify({ name: at, version: "0.0.1", scripts: { dev: "echo 'ready in 9 ms. Nobody has written the rest yet'", test: "true" } }, null, 2)}\n`, false, c.level) ? 1 : 0);
    if (!bad) c.out(`Creating ${at} from ${n}...\n\nDone. 1 file of yours, and 1433 frogs.\n  cd ${at} && npm run dev\n`);
    return bad;
  }
  return typeof c.sh.which(n, c.level) === "string" ? why(c, n, "could not determine executable to run. It may have been unpublished. The pond remembers") : c.run(a);
};

const SNAKES = ["numpy", "pandas", "requests", "torch"];
const pip: Program = async (c) => {
  const [v = "", ...a] = c.args, o = flags(a, "r"), at = ".venv/lib/packages.txt", global = "/tmp/.pip-packages", where = typeof c.sh.at(".venv", c.level) === "string" ? global : at, old = c.sh.read(where, c.level), has = new Set(old instanceof Error ? ["pip"] : linesOf(old));
  if (v === "install") {
    const t = o.val.has("r") ? c.sh.read(o.val.get("r")!, c.level) : "";
    if (t instanceof Error) return why(c, "ERROR", `Could not open requirements file: ${t.message}`);
    const l = [...o.rest, ...linesOf(t)].map((x) => x.replace(/[<>=!~].*$/, "").trim()).filter((x) => x && !x.startsWith("#"));
    if (l.length === 0) return why(c, "ERROR", "You must give at least one requirement to install");
    if (l.includes("this")) return why(c, "ERROR", "this is there already. Try: python3 -c 'import this'");
    for (const n of l) {
      c.out(has.has(n) ? `Requirement already satisfied: ${n}\n` : `Collecting ${n}\n  Downloading ${n}-9.9.9-py3-none-any.whl (${n === "torch" ? "899.9 MB. Kanako is carrying it" : "9.9 kB"})\n`);
      if (c.tty && !has.has(n)) await c.io.sleep(300);
      has.add(n);
    }
    const bad = c.sh.write(where, ends([...has]), false, c.level);
    if (bad) return why(c, where, bad);
    return c.out(`Successfully installed ${l.join(" ")}\n${l.some((n) => SNAKES.includes(n)) ? dim("(It is installed. Whether the snake here can swallow it is another question)\n") : ""}`), 0;
  }
  if (v === "uninstall") {
    for (const n of o.rest) c.out(has.delete(n) ? `Successfully uninstalled ${n}\n` : `WARNING: Skipping ${n} as it is not installed.\n`);
    c.sh.write(where, ends([...has]), false, c.level);
    return 0;
  }
  if (v === "list" || v === "freeze") return c.out(`${v === "list" ? "Package    Version\n---------- -------\n" : ""}${[...has].sort().map((n) => (v === "list" ? `${n.padEnd(10)} 9.9.9\n` : `${n}==9.9.9\n`)).join("")}`), 0;
  if (v === "--version" || v === "-V") return c.out("pip 99.9 from the Moriya Shrine (python 3.99)\n"), 0;
  return why(c, "ERROR", `unknown command "${v}". install, uninstall, list or freeze`);
};
const uv: Program = async (c) => {
  const [v = "", ...a] = c.args, o = flags(a);
  switch (v) {
    case "--version": case "-V": return c.out("uv 0.9.9 (so fast that Aya is asking questions)\n"), 0;
    case "init": {
      const at = o.rest[0] ?? ".", name = at === "." ? c.level.cwd.split("/").pop() || "root" : at;
      if (await c.run(["mkdir", "-p", at])) return 1;
      const bad = c.sh.write(`${at}/pyproject.toml`, `[project]\nname = "${name}"\nversion = "0.1.0"\nrequires-python = ">=3.9"\ndependencies = []\n`, false, c.level) ?? c.sh.write(`${at}/main.py`, `def main():\n    print("Hello from ${name}!")\n\n\nif __name__ == "__main__":\n    main()\n`, false, c.level) ?? c.sh.write(`${at}/README.md`, `# ${name}\n`, false, c.level);
      return bad ? why(c, at, bad) : (c.out(`Initialized project \`${name}\`\n`), 0);
    }
    case "venv": case "sync": case "lock":
      if (v !== "lock" && ((await c.run(["mkdir", "-p", ".venv/bin", ".venv/lib"])) || c.sh.write(".venv/bin/activate", "export VIRTUAL_ENV=.venv\nPS1='(.venv) \\u@\\h:\\w\\$ '\n", false, c.level))) return 1;
      if (v === "lock") c.sh.write("uv.lock", "version = 9\n", false, c.level);
      return c.out(v === "venv" ? "Using CPython 3.99\nCreating virtual environment at: .venv\nActivate with: source .venv/bin/activate\n" : "Resolved 9 packages in 0.9ms\nAudited 9 packages in 0.09ms\n"), 0;
    case "add": case "remove": {
      const t = c.sh.read("pyproject.toml", c.level);
      if (t instanceof Error) return why(c, "error", "No `pyproject.toml` found in current directory or any parent directory");
      const m = /dependencies = \[([^\]]*)\]/.exec(t), l = new Set([...(m?.[1] ?? "").matchAll(/"([^"]+)"/g)].map((x) => x[1]!));
      for (const n of o.rest) v === "add" ? l.add(n) : l.delete(n);
      c.sh.write("pyproject.toml", m ? t.replace(m[0], `dependencies = [${[...l].map((n) => `\n    "${n}",`).join("")}${l.size > 0 ? "\n" : ""}]`) : `${t}dependencies = [${[...l].map((n) => `"${n}"`).join(", ")}]\n`, false, c.level);
      return c.out(`Resolved ${l.size} packages in 0.9ms\n${o.rest.map((n) => ` ${v === "add" ? green("+") : red("-")} ${n}==9.9.9\n`).join("")}`), 0;
    }
    case "run": return a[0] ? c.run(/\.py$/.test(a[0]) ? ["python3", ...a] : a) : why(c, "run", "what? uv run main.py");
    case "pip": return pip({ ...c, name: "pip", args: a });
    case "tool": return a[0] === "run" ? npx({ ...c, args: a.slice(1) }) : c.run(["borrow", ...a.slice(1)]);
    case "python": return c.out("cpython-3.99-kanako-x86_64   /bin/python3\n"), 0;
  }
  return why(c, "error", `unrecognized subcommand '${v}'. init, add, run, venv, sync, pip or tool`) + 1;
};

const cargo: Program = async (c) => {
  const [v = "", ...a] = c.args, o = flags(a), top = c.sh.read("Cargo.toml", c.level), name = top instanceof Error ? "" : (/name\s*=\s*"([^"]+)"/.exec(top)?.[1] ?? "crate"), says = (w: string, t: string) => c.err(`${green(w.padStart(12))} ${t}\n`);
  if (v === "--version" || v === "-V") return c.out("cargo 1.99.0 (crabs, from the Sanzu)\n"), 0;
  if (v === "new" || v === "init") {
    const at = o.rest[0] ?? ".", n = at === "." ? c.level.cwd.split("/").pop() || "root" : at.split("/").pop()!;
    if (v === "new" && (!o.rest[0] || typeof c.sh.at(at, c.level) !== "string")) return why(c, "error", o.rest[0] ? `destination \`${at}\` already exists` : "the path is missing") + 100;
    if (await c.run(["mkdir", "-p", `${at}/src`])) return 1;
    c.sh.write(`${at}/Cargo.toml`, `[package]\nname = "${n}"\nversion = "0.1.0"\nedition = "2024"\n\n[dependencies]\n`, false, c.level);
    c.sh.write(`${at}/src/main.rs`, "fn main() {\n    println!(\"Hello, Gensokyo!\");\n}\n", false, c.level);
    c.sh.write(`${at}/.gitignore`, "/target\n", false, c.level);
    says("Creating", `binary (application) \`${n}\` package`);
    return 0;
  }
  if (["build", "b", "run", "r", "check", "c", "test", "t", "clippy", "fmt", "add", "clean", "doc", "bench"].includes(v) && !name) return why(c, "error", `could not find \`Cargo.toml\` in \`${c.level.cwd}\` or any parent directory`) + 100;
  const build = async (): Promise<number> => {
    says("Compiling", `${name} v0.1.0 (${c.level.cwd})`);
    if (c.tty) await c.io.sleep(400);
    const kind = o.has.has("release") ? "release" : "debug", code = (await c.run(["mkdir", "-p", `target/${kind}`])) || (await c.run(["rustc", "src/main.rs", "-o", `target/${kind}/${name}`]));
    if (code) c.err(`${red("error")}: could not compile \`${name}\` (bin "${name}") due to 1 previous error\n`);
    else says("Finished", `\`${kind}\` profile [${kind === "release" ? "optimized" : "unoptimized + debuginfo"}] target(s) in 9.99s`);
    return code ? 101 : 0;
  };
  switch (v) {
    case "build": case "b": case "check": case "c": return build();
    case "run": case "r": {
      const code = await build(), at = `target/${o.has.has("release") ? "release" : "debug"}/${name}`;
      if (code) return code;
      says("Running", `\`${at}\``);
      return c.run([`./${at}`, ...a.slice(a.indexOf("--") < 0 ? a.length : a.indexOf("--") + 1)]);
    }
    case "test": case "t": return (await build()) || (c.out("\nrunning 0 tests\n\ntest result: ok. 0 passed; 0 failed; 9 borrowed (by Marisa)\n\n"), 0);
    case "clippy": says("Checking", `${name} v0.1.0`); return c.err(`${gold("warning")}: this could be shorter\n  = help: so could you, says Suika\n`), 0;
    case "fmt": return 0;
    case "doc": says("Documenting", `${name} v0.1.0. Akyuu has it by heart already`); return 0;
    case "bench": return c.out(`test ${name} ... bench: 0 ns/iter (Sakuya)\n`), 0;
    case "clean": says("Removed", "9 files, 9.9GiB total. It is always 9.9GiB"); return c.run(["rm", "-rf", "target"]);
    case "add":
      c.sh.write("Cargo.toml", `${o.rest.map((n) => `${n.replace(/@.*/, "")} = "${/@(.*)/.exec(n)?.[1] ?? "9.9"}"\n`).join("")}`, true, c.level);
      for (const n of o.rest) says("Adding", `${n} to dependencies`);
      return 0;
    case "install": return c.run(["borrow", ...o.rest]);
  }
  return why(c, "error", `no such command: \`${v}\``) + 100;
};
const go: Program = async (c) => {
  const [v = "", ...a] = c.args, o = flags(a, "o"), at = o.rest.find((n) => /\.go$/.test(n)) ?? "main.go";
  switch (v) {
    case "version": return c.out("go version go1.99 gensokyo/kappa (Shou lost the other one)\n"), 0;
    case "mod": return a[0] === "init" ? (c.sh.write("go.mod", `module ${a[1] ?? "example"}\n\ngo 1.99\n`, false, c.level), c.err(`go: creating new go.mod: module ${a[1] ?? "example"}\n`), 0) : 0;
    case "run": return (await c.run(["gcc", at, "-o", "/tmp/.go-run"])) || c.run(["/tmp/.go-run"]);
    case "build": return c.run(["gcc", at, "-o", o.val.get("o") ?? at.replace(/\.go$/, "")]);
    case "test": return c.out("?   \tmain\t[no test files]\n"), 0;
    case "env": return c.out("GOOS=\"gensokyo\"\nGOARCH=\"kappa\"\nGOPROXY=\"tewi,direct\"\n"), 0;
    case "fmt": case "vet": case "clean": case "get": return 0;
  }
  return why(c, v || "command", "unknown. version, run, build, mod, test or env. There are nine stones on the board already") + 1;
};
const lake: Program = (c) => {
  if (c.args[0] !== "build") return why(c, "command", "build. It is a lake, one cannot do much else with it. Cirno has frozen `lake update`");
  c.out(`${green("ok")} [9/9] Built. Wakasagihime says that nothing in it is sorry\n`);
  return 0;
};

// ── The one that is really a snake ──

const python: Program = async (c) => {
  const { Snake, SnakeFault } = await import("./snake"), i = c.args.findIndex((a) => !/^-[uBEsSO]+$/.test(a)), [first, ...rest] = i < 0 ? [] : c.args.slice(i);
  if (first === "--version" || first === "-V") return c.out("Python 3.99.0 (Kanako's, with a frog in it)\n"), 0;
  if (first === "-m") {
    const m = rest[0] ?? "";
    if (m === "pip") return pip({ ...c, name: "pip", args: rest.slice(1) });
    if (m === "venv") return uv({ ...c, args: ["venv"] });
    if (m === "http.server") return c.out("Serving HTTP on 0.0.0.0 port 8000 ...\n9.9.9.9 - - \"GET / HTTP/1.1\" 200 (Momiji, looking from the mountain)\nKeyboard interrupt received, exiting.\n"), 0;
    if (m === "json.tool") return c.run(["jq", ".", ...rest.slice(1)]);
    if (m === "this") return python({ ...c, args: ["-c", "import this"] });
    return why(c, m, "No module named that. Suwako may have sat on it");
  }
  let left = 0;
  const host = {
    out: (t: string) => c.out(t), ask: (p: string) => {
      if (c.stdin === null) return c.io.ask(p);
      c.out(p);
      const l = linesOf(c.stdin);
      return Promise.resolve(l[left++] ?? null);
    },
    rest: () => c.io.sleep(0).then(() => (c.io.stopped() ? Promise.reject(new Stop()) : undefined)),
    read: (n: string) => c.sh.read(n, c.level), write: (n: string, t: string, more: boolean) => c.sh.write(n, t, more, c.level),
  };
  const text = first === "-c" ? (rest.shift() ?? "") : first && first !== "-" ? c.sh.read(first, c.level) : c.stdin, name = first === "-c" ? "-c" : (first ?? "");
  if (text instanceof Error) return why(c, `can't open file '${first}'`, text.message) + 1;
  const py = new Snake(host, [name, ...rest]), fault = (e: unknown, where: string): number => {
    if (!(e instanceof SnakeFault)) throw e;
    const exit = /^SystemExit(?:: (.*))?$/.exec(e.message);
    if (exit) return /^\d+$/.test(exit[1] ?? "0") ? Number(exit[1] ?? 0) : exit[1] === "None" ? 0 : (c.err(`${exit[1]}\n`), 1);
    c.err(`Traceback (most recent call last):\n  File "${where}", line ${e.line}\n${red(e.message.split(":")[0]!)}${e.message.includes(":") ? e.message.slice(e.message.indexOf(":")) : ""}\n`);
    return 1;
  };
  if (text !== null) {
    try {
      await py.run(text);
      return 0;
    } catch (e) {
      return fault(e, first === "-c" ? "<string>" : first && first !== "-" ? first : "<stdin>");
    }
  }
  c.out("Python 3.99.0 (main, Moriya Shrine) [kcc 9.9] on gensokyo\nType \"import this\", or exit() to leave. The snake does not mind either.\n");
  for (let all = ""; ; ) {
    const l = await c.io.ask(all ? "... " : ">>> ");
    if (l === null || (!all && /^(exit|quit)(\(\))?$/.test(l.trim()))) return 0;
    if (!all && !l.trim()) continue;
    all += all ? `\n${l}` : l;
    try {
      if ((await py.enter(all)) === "done") all = "";
    } catch (e) {
      all = "";
      if (e instanceof SnakeFault && /^SystemExit/.test(e.message)) return fault(e, "<stdin>");
      fault(e, "<stdin>");
    }
  }
};

const SORRY = "sorry, unimplemented. Nitori has only written the part that says hello, and this is not hello:";
const just: Program = async (c) => {
  const f = ["justfile", "Justfile", ".justfile"].find((n) => typeof c.sh.at(n, c.level) !== "string");
  if (!f) return why(c, "error", "No justfile found. That is just how it is");
  const t = c.sh.read(f, c.level), m = rules((t instanceof Error ? "" : t).replace(/^ +(?=\S)/gm, "\t").replace(/^(\w[\w-]*)[^:\n=]*:(?!=)/gm, "$1:"));
  if (c.args[0] === "-l" || c.args[0] === "--list") return c.out(`Available recipes:\n${[...m.all.keys()].map((k) => `    ${k}\n`).join("")}`), 0;
  const go_ = async (n: string): Promise<number> => {
    const r = m.all.get(n);
    if (!r) return why(c, "error", `Justfile does not contain recipe \`${n}\``);
    for (const x of r.needs) {
      const code = await go_(x);
      if (code) return code;
    }
    for (const l of r.does) {
      const quiet = l[0] === "@", line = quiet ? l.slice(1) : l;
      if (!quiet) c.err(`${line}\n`);
      const code = await c.script(line, { ...c.level, env: new Map(c.level.env) });
      if (code) return c.err(`${red("error")}: Recipe \`${n}\` failed with exit code ${code}\n`), code;
    }
    return 0;
  };
  return go_(c.args[0] ?? m.first);
};

export const shelf = (): Record<string, Program> => {
  const gcc = compiler("c", "kcc (Kappa Compiler Collection) 9.9.9", SORRY), node = reader("js", "v99.9.0", "it is a frog. It reads console.log, and then it wants a fly:");
  return {
    "(make": make, just, npm, pnpm: npm, yarn: npm, bun: npm, npx, bunx: npx, uv, uvx: npx, pip, pip3: pip, python3: python, python, cargo, go, gcc, cc: gcc, "g++": gcc, clang: gcc, "clang++": gcc, tcc: gcc, node, deno: node,
    rustc: compiler("rs", "rustc 1.99.0 (a crab reviewed this)", "expected something that says hello, found"), javac: compiler("java", "javac 99", SORRY), ocaml: reader("ml", "The OCaml toplevel, version 5.99", "a camel would have to stand up for this one:"), ruby: reader("rb", "ruby 9.9.9 (made of the same thing as Remilia's brooch)", "that is a gem, and nobody here can cut it:"), lua: reader("lua", "Lua 9.9 (it is the moon. Mind the rabbits)", "the moon does not answer this:"), luajit: reader("lua", "LuaJIT 9.9 (the moon, but in a hurry)", "the moon does not answer this:"),
    java: async (c) => (/\.java$/.test(c.args[0] ?? "") ? reader("java", "", SORRY)(c) : c.args[0] === "-version" || c.args[0] === "--version" ? (c.out("openjdk 99 (Cafe Geidontei)\n"), 0) : c.args[0] ? ((await c.run([`./${c.args[0]}`])) as number) : why(c, "class", "which one? Keine's is at nine")),
    lean: reader("lean", "Lean (version 9.9.9, proved)", "unsolved goals. It is only a proof if Eirin can read it:", "--eval"), lake, elan: (c) => (c.out("stable (default)\nThe demon of the mirror keeps the others\n"), 0),
    mvn: (c) => (c.out("[INFO] Scanning for projects...\n[INFO] Downloading the internet. Aya is carrying it, page by page\n[INFO] BUILD SUCCESS\n"), 0), rustup: (c) => (c.out("stable-gensokyo-kappa (default)\n\nrustc 1.99.0. It is up to date, and it will tell you so again tomorrow\n"), 0),
    cmake: (c) => (typeof c.sh.at("CMakeLists.txt", c.level) === "string" ? why(c, "CMake Error", "The source directory does not appear to contain CMakeLists.txt. Consider yourself lucky") : (c.out("-- The C compiler identification is Kappa 9.9.9\n-- Detecting C compiler ABI info - done\n-- Configuring done (9.9s)\n-- Generating done (0.0s)\n"), c.sh.write("Makefile", "all:\n\t@echo '[100%] Built target everything'\n", false, c.level) ? 1 : 0)),
    ninja: (c) => (c.out("ninja: no work to do. She came, she did it, and nobody saw her\n"), 0), meson: (c) => (c.out("The Meson build system\nBuild type: native build, from the Ancient City\nFound ninja. That is the last time anybody did\n"), 0),
    tsc: (c) => (c.args[0] === "-v" ? c.out("Version 9.9.9\n") : c.out(`${red("error")} TS2322: Type 'fairy' is not assignable to type 'strongest'.\n\nFound 9 errors.\n`), c.args[0] === "-v" ? 0 : 2),
  };
};
