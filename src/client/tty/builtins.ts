/** What a shell has to do itself, because nobody else could do it for it (`builtins.ts`). */
import { join, kidsOf } from "./files";
import { type Flow, GAP, given, type Shell, Stop } from "./shell";

/** Out of a loop, a function or a script. `n`: how many of them, or with what to say. */
export class Jump extends Error {
  constructor(readonly kind: "break" | "continue" | "return" | "exit", readonly n: number) {
    super(kind);
  }
}

/** Undefined: not one of ours after all. */
type Own = (sh: Shell, args: string[], flow: Flow) => number | undefined | Promise<number | undefined>;
const quote = (s: string): string => (/^[\w@%+=:,./-]+$/.test(s) ? s : `'${s.replace(/'/g, "'\\''")}'`);

async function until(sh: Shell, done: () => boolean): Promise<void> {
  while (!done()) {
    await new Promise((ok) => setTimeout(ok, 25));
    if (sh.io.stopped()) throw new Stop();
  }
}

const jobOf = (sh: Shell, t: string | undefined) => (t === undefined ? sh.jobs[sh.jobs.length - 1] : sh.jobs.find((j) => t === `%${j.n}` || t === String(j.pid) || (t.startsWith("%") && t.length > 1 && j.text.startsWith(t.slice(1)))));
const MEILING = "[1]   Stopped    meiling\n";

const local: Own = async (sh, args, flow) => {
  const { env } = flow.level;
  if (args.some((a) => /^-\w*A/.test(a))) return flow.err("declare: -A: that takes a memory. There is one, she lives in the village, and she is busy\n"), 2;
  const names = args.filter((a) => !/^[-+]/.test(a));
  if (args.includes("-p") || names.length === 0) {
    for (const [k, v] of env) if (/^[A-Za-z_]/.test(k)) flow.out(v.includes(GAP) ? `declare -a ${k}=(${v.split(GAP).map((x, i) => `[${i}]="${x}"`).join(" ")})\n` : `declare -- ${k}="${v}"\n`);
    return 0;
  }
  for (const a of names) {
    const m = /^([A-Za-z_]\w*)(?:(\+?)=([^]*))?$/.exec(a);
    if (!m) return flow.err(`declare: \`${a}': not a valid identifier\n`), 1;
    if (flow.kept && !flow.kept.has(m[1]!)) flow.kept.set(m[1]!, env.get(m[1]!));
    const v = m[3] === undefined ? (flow.kept ? "" : (env.get(m[1]!) ?? "")) : args.some((x) => /^-\w*i/.test(x)) ? sh.sum(m[3], flow.level) : m[3];
    await sh.assign(m[1]!, undefined, m[2] === "+", v, flow);
  }
  return 0;
};

/** One line out of whatever is piped in, for good. Null: there is none left. */
function sip(flow: Flow, end = "\n"): string | null {
  const s = flow.stdin!;
  if (s.rest === "") return null;
  const i = end === "" ? s.rest.indexOf("\0") : s.rest.indexOf(end), l = i < 0 ? s.rest : s.rest.slice(0, i);
  s.rest = i < 0 ? "" : s.rest.slice(i + 1);
  return l;
}

export const OWN: Readonly<Record<string, Own>> = {
  break: (_sh, [n]) => {
    throw new Jump("break", Math.max(1, Number(n) || 1));
  },
  continue: (_sh, [n]) => {
    throw new Jump("continue", Math.max(1, Number(n) || 1));
  },
  return: (sh, [n]) => {
    throw new Jump("return", n === undefined ? sh.code : Number(n) & 255);
  },
  exit: (sh, [n], flow) => {
    if (flow.deep === 0 && !flow.sub) return undefined;
    throw new Jump("exit", n === undefined ? sh.code : Number(n) & 255);
  },
  shift: (_sh, [n], flow) => {
    const { env } = flow.level, l = (env.get("@") || "").split(GAP), by = Number(n ?? 1);
    if (by > Number(env.get("#") ?? 0)) return 1;
    given(env, env.get("0") ?? "sh", l.slice(by));
    return 0;
  },
  local, declare: local, typeset: local, readonly: local,
  eval: (sh, args, flow) => sh.script(args.join(" "), { ...flow, deep: flow.deep + 1 }),
  let: (sh, args, flow) => {
    let v = "0";
    for (const a of args) v = sh.sum(a, flow.level);
    return v === "0" ? 1 : 0;
  },
  read: async (sh, args, flow) => {
    let ask = "", list = false, raw = false, hush = false, keys = 0, end = "\n";
    const names: string[] = [];
    for (let i = 0; i < args.length; i++) {
      const a = args[i]!;
      if (!/^-\w/.test(a)) {
        names.push(a);
        continue;
      }
      for (let k = 1; k < a.length; k++) {
        const f = a[k]!, rest = () => {
          const v = a.slice(k + 1) || (args[++i] ?? "");
          k = a.length;
          return v;
        };
        if (f === "p") ask = rest();
        else if (f === "n" || f === "N") keys = Number(rest()) || 1;
        else if (f === "d") end = rest();
        else if (f === "t" || f === "u" || f === "i") rest();
        else if (f === "a") list = true;
        else if (f === "r") raw = true;
        else if (f === "s") hush = true;
      }
    }
    const { env } = flow.level;
    let l: string | null;
    if (flow.stdin) l = keys && flow.stdin.rest ? flow.stdin.rest.slice(0, keys) : sip(flow, end);
    else if (keys === 1) {
      if (ask) flow.out(ask);
      sh.io.read(["enter"]);
      try {
        const k = await sh.io.key();
        l = k === null ? null : k === "enter" ? "" : k;
      } finally {
        sh.io.read(null);
      }
      if (ask) flow.out(`${hush ? "" : (l ?? "")}\n`);
    } else l = await sh.io.ask(ask, hush);
    if (flow.stdin && keys && flow.stdin.rest && l) flow.stdin.rest = flow.stdin.rest.slice(l.length);
    const text = raw ? (l ?? "") : (l ?? "").replace(/\\([^])/g, "$1"), ifs = env.get("IFS") ?? " \t\n";
    if (list || names.length > 1) {
      const soft = [...ifs].filter((c) => /\s/.test(c)).join(""), hard = [...ifs].filter((c) => !/\s/.test(c)), parts: string[] = [];
      let rest = text;
      const trim = (s: string) => {
        let a = 0;
        while (a < s.length && soft.includes(s[a]!)) a++;
        return s.slice(a);
      };
      for (rest = trim(rest); rest !== ""; ) {
        if (!list && parts.length === names.length - 1) {
          parts.push(rest.replace(/\s+$/, (w) => (soft ? "" : w)));
          break;
        }
        let k = 0;
        while (k < rest.length && !ifs.includes(rest[k]!)) k++;
        parts.push(rest.slice(0, k));
        rest = trim(rest.slice(k));
        if (hard.includes(rest[0] ?? "\0")) rest = trim(rest.slice(1));
        else if (hard.includes(text[text.length - rest.length - 1] ?? "\0")) rest = trim(rest);
      }
      if (list) env.set(names[0] ?? "REPLY", parts.join(GAP));
      else names.forEach((n, i) => env.set(n, parts[i] ?? ""));
    } else env.set(names[0] ?? "REPLY", names.length === 0 ? text : ifs === "" ? text : text.trim());
    return l === null ? 1 : 0;
  },
  mapfile: (_sh, args, flow) => {
    const l: string[] = [];
    for (let t = flow.stdin ? sip(flow) : null; t !== null; t = sip(flow)) l.push(t);
    flow.level.env.set(args.filter((a) => !a.startsWith("-"))[0] ?? "MAPFILE", l.join(GAP));
    return 0;
  },
  readarray: (sh, args, flow) => OWN.mapfile!(sh, args, flow),
  set: (_sh, args, flow) => {
    if (args.length === 0) return undefined;
    const names: Record<string, string> = { errexit: "e", nounset: "u", xtrace: "x", pipefail: "pipefail" };
    for (let i = 0; i < args.length; i++) {
      const a = args[i]!, on = a[0] === "-";
      if (a === "--" || !/^[-+]/.test(a)) {
        given(flow.level.env, flow.level.env.get("0") ?? "sh", args.slice(a === "--" ? i + 1 : i));
        break;
      }
      for (const f of a.slice(1)) {
        const o = f === "o" ? names[args[++i] ?? ""] : f;
        if (!o) return flow.err("set: invalid option name. The options are e, u, x and pipefail. The fifth is to go for a walk\n"), 2;
        if (on) flow.run?.opts.add(o);
        else flow.run?.opts.delete(o);
      }
    }
    return 0;
  },
  shopt: () => 0,
  getopts: (_sh, [spec = "", name = "opt", ...rest], flow) => {
    const { env } = flow.level, args = rest.length > 0 ? rest : env.get("#") === "0" ? [] : (env.get("@") ?? "").split(GAP), at = env.get("OPTAT") ?? "";
    let i = Number(env.get("OPTIND") ?? 1), k = at.startsWith(`${i}:`) ? Number(at.split(":")[1]) : 1;
    const a = args[i - 1];
    if (!a || !/^-./.test(a) || a === "--") {
      env.set(name, "?");
      env.delete("OPTAT");
      if (a === "--") env.set("OPTIND", String(i + 1));
      return 1;
    }
    const f = a[k++]!, n = spec.indexOf(f, spec[0] === ":" ? 1 : 0), quiet = spec[0] === ":";
    let got = f, arg = "";
    if (n < 0 || f === ":") {
      got = "?";
      if (quiet) arg = f;
      else flow.err(`sh: illegal option -- ${f}\n`);
    } else if (spec[n + 1] === ":") {
      const v = a.slice(k) || args[i++];
      k = a.length;
      if (v === undefined) {
        got = quiet ? ":" : "?";
        arg = quiet ? f : "";
        if (!quiet) flow.err(`sh: option requires an argument -- ${f}\n`);
      } else arg = v;
    }
    if (k >= a.length) {
      i++;
      env.delete("OPTAT");
    } else env.set("OPTAT", `${i}:${k}`);
    env.set(name, got).set("OPTARG", arg).set("OPTIND", String(i));
    return 0;
  },
  trap: (_sh, args, flow) => {
    if (args.length === 0) return flow.run?.bye ? (flow.out(`trap -- '${flow.run.bye}' EXIT\n`), 0) : 0;
    if (args.slice(1).some((a) => a === "EXIT" || a === "0") && flow.run) flow.run.bye = args[0] === "-" ? undefined : args[0];
    else if (!args.slice(1).some((a) => /^(SIG)?(INT|TERM|HUP|ERR|DEBUG|QUIT|EXIT|0)$/.test(a))) return flow.err(`trap: ${args[1] ?? ""}: invalid signal specification. Tewi knows about traps\n`), 1;
    return 0;
  },
  exec: async (sh, args, flow) => {
    if (args.length === 0) return 0;
    const code = await sh.exec(args, { ...flow, deep: flow.deep + 1 });
    if (flow.deep === 0 && !flow.sub) return code;
    throw new Jump("exit", code);
  },
  command: async (sh, args, flow) => {
    if (args[0] !== "-v" && args[0] !== "-V") return args.length > 0 ? sh.exec(args[0] === "-p" ? args.slice(1) : args, flow, true) : 0;
    let code = 1;
    for (const n of args.slice(1)) {
      const at = sh.which(n, flow.level);
      const said = sh.aliases.has(n) && flow.deep === 0 ? `alias ${n}='${sh.aliases.get(n)}'` : sh.functions.has(n) || OWN[n] || sh.programs.has(`:${n}`) ? n : typeof at === "string" ? null : at.path;
      if (said === null) continue;
      flow.out(`${args[0] === "-V" ? `${n} is ` : ""}${said}\n`);
      code = 0;
    }
    return code;
  },
  builtin: (sh, args, flow) => (args.length > 0 ? sh.exec(args, flow, true) : 0),
  type: (sh, args, flow) => {
    let code = 0;
    const short = args.includes("-t");
    for (const n of args.filter((a) => !/^-\w+$/.test(a))) {
      const at = sh.which(n, flow.level);
      const [kind, said] = sh.aliases.has(n) ? ["alias", `aliased to \`${sh.aliases.get(n)}'`] : /^(if|then|else|elif|fi|for|while|until|do|done|case|esac|function|time|\{|\}|!|\[\[)$/.test(n) ? ["keyword", "a shell keyword"] : sh.functions.has(n) ? ["function", "a function"] : OWN[n] || sh.programs.has(`:${n}`) ? ["builtin", "a shell builtin"] : typeof at === "string" ? ["", ""] : ["file", at.path];
      if (!kind) {
        code = 1;
        if (!short) flow.err(`type: ${n}: not found\n`);
      } else flow.out(short ? `${kind}\n` : `${n} is ${said}\n`);
    }
    return code;
  },
  alias: (sh, args, flow) => {
    let code = 0;
    for (const a of args.length > 0 ? args : [...sh.aliases.keys()].sort()) {
      const i = a.indexOf("=");
      if (i > 0) sh.aliases.set(a.slice(0, i), a.slice(i + 1));
      else if (sh.aliases.has(a)) flow.out(`alias ${a}='${sh.aliases.get(a)}'\n`);
      else {
        flow.err(`alias: ${a}: not found\n`);
        code = 1;
      }
    }
    return code;
  },
  unalias: (sh, args, flow) => {
    if (args[0] === "-a") return sh.aliases.clear(), 0;
    for (const a of args) if (!sh.aliases.delete(a)) return flow.err(`unalias: ${a}: not found\n`), 1;
    return 0;
  },
  source: (sh, [name, ...args], flow) => {
    if (!name) return flow.err("source: filename argument required. Kosuzu will want it back\n"), 2;
    const t = sh.read(name, flow.level);
    if (t instanceof Error) return flow.err(`source: ${name}: ${t.message}\n`), 1;
    if (args.length > 0) given(flow.level.env, name, args);
    return sh.script(t, { ...flow, deep: flow.deep + 1, kept: undefined });
  },
  ".": (sh, args, flow) => OWN.source!(sh, args, flow),
  pushd: async (sh, [to], flow) => {
    const { env, cwd } = flow.level, l = (env.get("DIRSTACK") || "").split(GAP).filter(Boolean);
    if (!to && l.length === 0) return flow.err("pushd: no other directory\n"), 1;
    const code = await sh.exec(["cd", to ?? l.shift()!], flow);
    if (code !== 0) return code;
    env.set("DIRSTACK", [cwd, ...l].join(GAP));
    return OWN.dirs!(sh, [], flow);
  },
  popd: async (sh, _args, flow) => {
    const { env } = flow.level, l = (env.get("DIRSTACK") || "").split(GAP).filter(Boolean), to = l.shift();
    if (!to) return flow.err("popd: directory stack empty. It was plates before that, and Youmu has them\n"), 1;
    env.set("DIRSTACK", l.join(GAP));
    await sh.exec(["cd", to], flow);
    return OWN.dirs!(sh, [], flow);
  },
  dirs: (_sh, _args, flow) => {
    const home = flow.level.env.get("HOME") ?? "/";
    flow.out(`${[flow.level.cwd, ...(flow.level.env.get("DIRSTACK") || "").split(GAP).filter(Boolean)].map((d) => (d === home || d.startsWith(`${home}/`) ? `~${d.slice(home.length)}` : d)).join(" ")}\n`);
    return 0;
  },
  jobs: (sh, _args, flow) => {
    flow.out(`${MEILING}${sh.jobs.map((j) => `[${j.n}]+  ${j.state.padEnd(10)} ${j.text} &\n`).join("")}`);
    return 0;
  },
  fg: async (sh, [t], flow) => {
    const j = jobOf(sh, t);
    if (!j) return flow.out("meiling\nzzz\n"), 0;
    flow.out(`${j.text}\n`);
    try {
      await until(sh, () => !sh.jobs.includes(j));
    } catch (e) {
      j.stop();
      throw e;
    }
    return 0;
  },
  bg: (sh, [t], flow) => (jobOf(sh, t) ? 0 : (flow.err("bg: meiling: she is in the background already. She is leaning on it\n"), 1)),
  disown: (sh, _args, flow) => (sh.jobs.length > 0 ? 0 : (flow.err("disown: current: no such job. Meiling is on the payroll\n"), 1)),
  wait: async (sh, args, flow) => {
    const l = args.length > 0 ? args.map((a) => jobOf(sh, a)) : [...sh.jobs];
    if (l.some((j) => !j)) return flow.err(`wait: ${args.join(" ")}: not a child of this shell. Whose is it?\n`), 127;
    await until(sh, () => l.every((j) => !sh.jobs.includes(j!)));
    return 0;
  },
  // Everybody who is not a job is a person
  kill: (sh, args, flow) => {
    const who = args.filter((a) => !a.startsWith("-")), l = who.map((a) => jobOf(sh, a));
    if (who.length === 0 || l.some((j) => !j)) return who.some((a) => a.startsWith("%")) ? (flow.err(`kill: ${who.join(" ")}: no such job\n`), 1) : undefined;
    l.forEach((j) => j!.stop());
    return 0;
  },
  hash: () => 0,
  umask: (_sh, args, flow) => (args.length === 0 && flow.out("0022\n"), 0),
  ulimit: (_sh, args, flow) => (flow.out(args.includes("-n") ? "9\n" : args.includes("-a") ? "open files        (-n) 9\nmax user processes (-u) one, unless Suika\nstack size        (-s) as high as Tenshi\ncpu time          (-t) see Sakuya\n" : "unlimited\n"), 0),
  compgen: (sh, args, flow) => {
    const all = args[0] === "-b" ? Object.keys(OWN) : args[0] === "-A" || args[0] === "-F" ? [...sh.functions.keys()] : args[0] === "-a" ? [...sh.aliases.keys()] : sh.complete("").options;
    flow.out(all.filter((n) => n.startsWith(args[1] ?? "")).map((n) => `${n}\n`).join(""));
    return 0;
  },
  export: (_sh, args, flow) => {
    if (args.length === 0 || args[0] === "-p") {
      for (const [k, v] of flow.level.env) if (/^[A-Za-z_]/.test(k)) flow.out(`export ${k}=${quote(v.split(GAP)[0]!)}\n`);
      return 0;
    }
    for (const a of args) if (a.includes("=")) flow.level.env.set(a.slice(0, a.indexOf("=")), a.slice(a.indexOf("=") + 1));
    return 0;
  },
  unset: (sh, args, flow) => {
    for (const a of args) if (a !== "-f" && a !== "-v") {
      if (args[0] !== "-f") flow.level.env.delete(a);
      if (args[0] !== "-v") sh.functions.delete(a);
    }
    return 0;
  },
};

/** For `cd`: is there anything in `CDPATH`, or nearby, that they may have meant? */
export function nearby(sh: Shell, flow: Pick<Flow, "level">, to: string): string | null {
  const up = sh.at(join(flow.level.cwd, `${to}/..`), flow.level), want = to.replace(/\/+$/, "").split("/").pop()!.toLowerCase();
  if (typeof up === "string" || up.kind !== "dir") return null;
  return [...kidsOf(up)].find(([k, f]) => f.kind === "dir" && !f.unlisted && k.toLowerCase().startsWith(want))?.[0] ?? null;
}
