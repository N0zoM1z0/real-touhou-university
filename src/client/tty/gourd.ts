/** `docker` (`gourd.ts`): small worlds in a gourd. Suika keeps it, and everything in it is as large as it wants to be. What is in there cannot get out, and what is out here cannot get in. */
import type { Campus } from "./campus";
import { dir, type File, file, join, kidsOf, textOf } from "./files";
import { blue, dim, gold, green, red } from "./say";
import { human } from "./screens";
import type { Call, Level, Program } from "./shell";
import { copy, flags, linesOf, shut, why } from "./tools";
import { hashOf } from "./world";

interface Image {
  id: string;
  name: string;
  tag: string;
  size: number;
  root: () => File;
  cmd: string[];
  env: Record<string, string>;
  dir: string;
  layers: string[];
  age: string;
}
interface Box {
  id: string;
  name: string;
  image: string;
  cmd: string[];
  root: File;
  env: Record<string, string>;
  dir: string;
  up: boolean;
  code: number;
  ports: string;
  logs: string;
  /** Somebody went in and sat down. It is over when they get up. */
  sat?: "keep" | "drop";
}
const M = 1024 ** 2;
/** What there is room for in a very small world. */
const SMALL = "[ awk basename cat chmod clear cp cut date dirname du echo env expr false find grep gzip gunzip head hostname id ln ls md5sum mkdir mktemp mv nl printf ps pwd realpath rev rm rmdir sed seq sh sha256sum sleep sort stat tac tail tar tee touch tr tree true uniq vi wc which whoami xargs xxd yes".split(" ");
const sh = (text: string): File => ({ ...file(text), mode: 0o755 });

const LADEN: Readonly<Record<string, readonly [mb: number, about: string, more: () => Record<string, File>, cmd: string[]]>> = {
  "hello-gensokyo": [0.01, "says hello", () => ({ hello: sh("#!/bin/sh\necho\necho 'Hello from the gourd!'\necho 'This message shows that somebody in there is awake.'\necho\necho 'To get here, it went like this:'\necho ' 1. You asked Suika.'\necho ' 2. Suika looked in the gourd, and it was not in there.'\necho ' 3. So she pulled it out of a festival, somewhere.'\necho ' 4. It was very small then. It still is.'\necho\necho 'To try something more ambitious:  docker run -it alpine sh'\n") }), ["/hello"]],
  alpine: [7.8, "a mountain, with nothing on it", () => ({ "etc-os": file('NAME="Youkai Mountain"\nID=alpine\nVERSION_ID=3.99\nPRETTY_NAME="Youkai Mountain v3.99 (keep out)"\n') }), ["sh"]],
  ubuntu: [78, "humanity towards others, says Byakuren", () => ({ "etc-os": file('NAME="Myouren Temple"\nVERSION="26.04 LTS (Lenient Tiger Saint)"\nID=ubuntu\n') }), ["bash"]],
  debian: [117, "stable. Has been for a thousand years", () => ({ "etc-os": file('PRETTY_NAME="Eientei GNU/Linux 13 (imperishable)"\nID=debian\n') }), ["bash"]],
  nginx: [192, "stands at a gate", () => ({ srv: dir({ "index.html": file("<h1>Welcome to the gate!</h1>\n<p>If you see this page, Meiling is asleep.</p>\n") }), "start": sh("#!/bin/sh\necho 'meiling: using the \"tai-chi\" event method'\necho 'meiling: start worker processes'\necho 'meiling: worker process 9 fell asleep on signal 0'\n") }), ["/start"]],
  redis: [138, "remembers everything until it is switched off", () => ({ start: sh("#!/bin/sh\necho '9:M * oO0OoO0OoO0Oo Akyuu is starting oO0OoO0OoO0Oo'\necho '9:M * Ready to accept connections. And tea'\n") }), ["/start"]],
  postgres: [454, "an elephant. It never forgets, and Akyuu is jealous", () => ({ start: sh("#!/bin/sh\necho 'LOG:  database system was shut down at the end of the last life'\necho 'LOG:  database system is ready to accept connections'\n") }), ["/start"]],
  python: [1020, "a snake", () => ({}), ["python3"]],
  node: [1100, "a frog", () => ({ start: sh("#!/bin/sh\necho ribbit\n") }), ["/start"]],
};

const root = (more: Record<string, File>, extra: readonly string[] = []): File => {
  const { "etc-os": os, ...rest } = more, bin = (n: string): File => ({ kind: "file", mode: 0o755, owner: "root", prog: n === "bash" ? "sh" : n, text: `\x7fELF kappa ${n}, small\n` });
  return dir({
    bin: dir(Object.fromEntries([...SMALL.filter((n) => n !== "["), "bash", ...extra].map((n) => [n, bin(n)]))),
    dev: dir({ null: { kind: "dev", mode: 0o666, owner: "root", text: "", write: () => null } }),
    etc: dir({ hostname: file("gourd\n"), "os-release": os ?? file('NAME="Gourd"\nID=gourd\n'), passwd: file("root:x:0:0:root:/root:/bin/sh\n") }),
    home: dir({}), root: dir({}, "root", 0o700), tmp: dir({}, "root", 0o1777), usr: dir({}), var: dir({ log: dir({}) }),
    "sake.txt": file("The gourd never runs dry. Please put the stopper back.\n"),
    ...rest,
  });
};

export const shelf = (campus: Campus): Record<string, Program> => {
  const images: Image[] = [], boxes: Box[] = [];
  let made = 0, crumbs = 1.9 * 1024 * M, woke = false;
  const idOf = (t: string) => (hashOf(`${t}${made++}`) + hashOf(`${made}${t}`)).slice(0, 12);
  const split = (t: string): [string, string] => {
    const [n = "", tag = "latest"] = t.replace(/^docker\.io\/(library\/)?/, "").split(":");
    return [n, tag];
  };
  const image = (t: string) => images.find((i) => `${i.name}:${i.tag}` === split(t).join(":") || (t.length > 2 && i.id.startsWith(t)));
  const box = (t: string) => boxes.find((b) => b.name === t || (t.length > 1 && b.id.startsWith(t)));
  const load = (name: string, tag: string, age: string): Image | null => {
    const l = LADEN[name];
    if (!l) return null;
    const i: Image = { id: idOf(name), name, tag, size: l[0] * M, root: () => root(l[2](), name === "python" ? ["python3", "python"] : []), cmd: l[3], env: {}, dir: "/", layers: [l[1]], age };
    images.push(i);
    return i;
  };
  const start = (b: Box): void => void (b.up = true);
  /** Somebody has been using it before. */
  const wake = (): void => {
    if (woke) return;
    woke = true;
    for (const [n, tag, age, who, cmd, up, ports] of [["nginx", "latest", "3 weeks ago", "gatekeeper", "/start", true, "0.0.0.0:80->80/tcp"], ["redis", "9", "2 months ago", "akyuu-cache", "/start", true, "6379/tcp"], ["ubuntu", "22.04", "2 years ago", "delete_me_later", "bash", false, ""]] as const) {
      const i = load(n, tag, age)!;
      boxes.push({ id: idOf(who), name: who, image: `${n}:${tag}`, cmd: [cmd], root: i.root(), env: {}, dir: "/", up, code: up ? 0 : 137, ports, logs: n === "nginx" ? "meiling: start worker processes\nmeiling: worker process 9 fell asleep on signal 0\n" : n === "redis" ? "9:M * Ready to accept connections. And tea\n" : "" });
    }
    images.push({ ...load("node", "18", "3 years ago")!, name: "<none>", tag: "<none>", id: idOf("none") });
  };
  /** Where they all are, for whoever counts bytes. It is made anew each time somebody looks. */
  const shown = (): File => ({ ...dir(() => new Map<string, File>([
    ["overlay2", dir(() => new Map(images.map((i) => [i.id, { ...file(`${i.name}:${i.tag}\n`), size: Math.round(i.size) }])))],
    ["buildkit", { ...file("(crumbs)\n"), size: Math.round(crumbs) }],
  ])), mode: 0o755 });

  const enter = (c: Call, b: Box): Level => ({ user: "root", cwd: b.dir, root: b.root, env: new Map(Object.entries({ PATH: "/usr/local/bin:/bin:/usr/bin", HOME: "/root", USER: "root", HOSTNAME: b.id, TERM: c.level.env.get("TERM") ?? "xterm", ...b.env })) });
  /** `it`: somebody would like to sit down in there. */
  const go = async (c: Call, b: Box, argv: string[], it: boolean): Promise<number> => {
    const level = enter(c, b);
    if (typeof c.sh.at(b.dir, level) === "string") level.cwd = "/";
    if (typeof c.sh.which(argv[0] ?? "", level) === "string") {
      c.err(`docker: Error response from Suika: exec: "${argv[0] ?? ""}": executable file not found in $PATH. The gourd is not that large.\n`);
      return 127;
    }
    if (it && c.tty && argv.length === 1 && /^(ba)?sh$/.test(argv[0]!)) {
      c.sh.push("root", level, level.cwd);
      return 0;
    }
    return c.run(argv, level);
  };
  const pull = async (c: Call, t: string): Promise<Image | null> => {
    const [n, tag] = split(t), l = LADEN[n === "hello-world" ? "hello-gensokyo" : n];
    if (!l) {
      c.err(`Error response from Suika: pull access denied for ${n}, repository does not exist or may require 'docker login'. She has looked. There is ${Object.keys(LADEN).join(", ")}\n`);
      return null;
    }
    c.out(`${tag}: Pulling from festival/${n}\n`);
    for (let i = 0; i < Math.min(4, 1 + Math.floor(l[0] / 90)); i++) {
      c.out(`${hashOf(`${n}${i}`).slice(0, 12)}: Pull complete\n`);
      if (c.tty) await c.io.sleep(260);
    }
    c.out(`Digest: sha256:${hashOf(n).repeat(4)}\nStatus: Downloaded newer image for ${n}:${tag}\n`);
    return load(n === "hello-world" ? "hello-gensokyo" : n, tag, "a festival ago") && Object.assign(images[images.length - 1]!, { name: n });
  };

  const run = async (c: Call, a: string[]): Promise<number> => {
    const o = { it: false, rm: false, back: false, name: "", dir: "", ports: "", env: {} as Record<string, string> };
    let i = 0;
    for (; i < a.length && a[i]![0] === "-"; i++) {
      const f = a[i]!, [k, v] = f.startsWith("--") && f.includes("=") ? [f.slice(0, f.indexOf("=")), f.slice(f.indexOf("=") + 1)] : [f, ""];
      const val = () => v || a[++i] || "";
      if (/^-[itd]+$/.test(k)) (o.it ||= /[it]/.test(k), o.back ||= k.includes("d"));
      else if (k === "--rm") o.rm = true;
      else if (k === "--interactive" || k === "--tty") o.it = true;
      else if (k === "--detach") o.back = true;
      else if (k === "--name") o.name = val();
      else if (k === "-w" || k === "--workdir") o.dir = val();
      else if (k === "-p" || k === "--publish") o.ports = val().replace(/^(\d+):(\d+)$/, "0.0.0.0:$1->$2/tcp");
      else if (k === "-e" || k === "--env") {
        const [n, ...x] = val().split("=");
        o.env[n!] = x.join("=");
      } else if (k === "-v" || k === "--volume" || k === "--mount") return val(), why(c, k, "Suika: \"No. What is out there stays out there. Last time somebody put a whole mountain in, and the shrine got wet.\"") + 124;
      else if (k === "--privileged" || k === "--pid" || k === "--cap-add") return why(c, k, "Suika: \"Everybody in here is equally small.\"") + 124;
      else if (/^--(network|restart|memory|cpus|platform|hostname|entrypoint|user)$/.test(k)) val();
      else if (k === "-u" || k === "-m" || k === "-h") val();
      else return why(c, "run", `unknown flag: ${k}`) + 124;
    }
    const t = a[i], argv = a.slice(i + 1);
    if (!t) return why(c, "run", "requires at least 1 argument. Try: docker run hello-gensokyo");
    if (o.name && box(o.name)) return why(c, "Error response from Suika", `Conflict. The name "/${o.name}" is already in use. She calls everybody by name, and gets confused`) + 124;
    let im = image(t);
    if (!im) {
      c.err(`Unable to find image '${split(t).join(":")}' locally\n`);
      const got = await pull(c, t);
      if (!got) return 125;
      im = got;
    }
    if (boxes.length >= 24) return why(c, "Error response from Suika", "the gourd is full. 'docker system prune' lets some of it out") + 124;
    const names = ["drunken", "festive", "tiny", "misty", "horned", "dense", "gigantic"], who = ["suika", "yuugi", "kasen", "cirno", "sukuna", "tewi", "rin"], id = idOf(t);
    const b: Box = { id, name: o.name || `${names[made % names.length]}_${who[(made * 3) % who.length]}${box(`${names[made % names.length]}_${who[(made * 3) % who.length]}`) ? made : ""}`, image: `${im.name}:${im.tag}`, cmd: argv.length > 0 ? argv : im.cmd, root: im.root(), env: { ...im.env, ...o.env }, dir: o.dir || im.dir, up: true, code: 0, ports: o.ports, logs: "" };
    boxes.push(b);
    const etc = kidsOf(b.root).get("etc");
    if (etc) kidsOf(etc).set("hostname", file(`${id}\n`));
    const say = (t: string) => void (b.logs = (b.logs + t).slice(-20_000));
    if (o.back) {
      const code = await go({ ...c, tty: false, run: (v, as) => c.sh.exec(v, { ...c, level: as ?? c.level, stdin: { rest: "" }, tty: false, deep: 3, run: undefined, out: say, err: say }), err: say }, b, b.cmd, false);
      // Only those that have a reason to stay
      b.up = code === 0 && /^\/start$/.test(b.cmd[0]!) || /sleep|yes/.test(b.cmd[0]!);
      b.code = code;
      return c.out(`${id}${hashOf(id).repeat(3)}\n`), 0;
    }
    const seat = c.sh.levels.length, code = await go({ ...c, run: (v, as) => c.sh.exec(v, { ...c, level: as ?? c.level, stdin: c.stdin === null ? null : { rest: c.stdin }, deep: 3, run: undefined, out: (t) => (say(t), c.out(t)) }) }, b, b.cmd, o.it);
    // Somebody is sitting in there now. It stays until they get up
    if (c.sh.levels.length !== seat) b.sat = o.rm ? "drop" : "keep";
    else (b.up = false, b.code = code);
    if (o.rm && !b.sat) boxes.splice(boxes.indexOf(b), 1);
    return code;
  };

  /** What a Dockerfile says. */
  const build = async (c: Call, a: string[]): Promise<number> => {
    const o = flags(a, "tf"), at = join(c.level.cwd, o.rest[0] ?? "."), name = o.val.get("f") ?? join(at, "Dockerfile"), text = c.sh.read(name, c.level);
    if (o.rest.length === 0) return why(c, "build", "requires 1 argument: a directory. Usually it is a dot");
    if (text instanceof Error) return why(c, "ERROR", `failed to read dockerfile: ${text.message}`);
    const steps = linesOf(text.replace(/\\\n\s*/g, " ")).map((l) => l.trim()).filter((l) => l && !l.startsWith("#")), from = /^FROM\s+(\S+)/i.exec(steps[0] ?? "")?.[1];
    if (!from) return why(c, "ERROR", "a Dockerfile starts with FROM. Everybody comes from somewhere");
    const base = image(from) ?? (await pull(c, from));
    if (!base) return 1;
    const b: Box = { id: idOf(from), name: "", image: from, cmd: base.cmd, root: base.root(), env: { ...base.env }, dir: base.dir, up: true, code: 0, ports: "", logs: "" }, list = (t: string): string[] => {
      try {
        const v: unknown = JSON.parse(t);
        if (Array.isArray(v)) return v.map(String);
      } catch {
        // Then it is said plainly
      }
      return ["sh", "-c", t];
    };
    let more = 0, head: string[] = [];
    for (const [i, l] of steps.entries()) {
      const [, op = "", rest = ""] = /^(\w+)\s*([^]*)$/.exec(l) ?? [];
      c.out(`${blue(`=> [${i + 1}/${steps.length}]`)} ${l}\n`);
      if (c.tty) await c.io.sleep(120);
      const level = enter(c, b);
      switch (op.toUpperCase()) {
        case "FROM": case "EXPOSE": case "LABEL": case "MAINTAINER": case "USER": case "ARG": case "VOLUME": case "HEALTHCHECK": break;
        case "WORKDIR":
          b.dir = join(b.dir, rest);
          await c.run(["mkdir", "-p", b.dir], level);
          break;
        case "ENV": {
          const m = /^(\w+)(?:=|\s+)(.*)$/.exec(rest);
          if (m) b.env[m[1]!] = m[2]!.replace(/^"(.*)"$/, "$1");
          break;
        }
        case "COPY": case "ADD": {
          const w = rest.split(/\s+/).filter((x) => !x.startsWith("--")), to = join(b.dir, w[w.length - 1] ?? "."), into = /\/$|^\.$/.test(w[w.length - 1] ?? ".") || w.length > 2;
          for (const s of w.slice(0, -1)) {
            const f = c.sh.at(join(at, s), c.level);
            if (typeof f !== "string" && shut(f, c.level.user)) return why(c, "ERROR", `${s}: Permission denied`);
            if (typeof f === "string") return why(c, "ERROR", `failed to compute cache key: "/${s}": not found`);
            const whole = f.kind === "dir", there = c.sh.at(to, level), inDir = into || (typeof there !== "string" && there.kind === "dir");
            if (whole || into) await c.run(["mkdir", "-p", to], level);
            const kids: Array<[string, File]> = whole ? [...kidsOf(f)].map(([k, v]) => [join(to, k), v]) : [[inDir ? join(to, s.split("/").pop()!) : to, f]];
            for (const [k, v] of kids) {
              if (k.endsWith("/.git")) continue;
              const bad = c.sh.put(k, copy(v, "root", c.level.user), level);
              if (bad) return why(c, "ERROR", `${k}: ${bad}`);
              more += textOf(v).length;
            }
          }
          break;
        }
        case "RUN": {
          const code = await c.run(list(rest), level);
          if (code) return why(c, "ERROR", `process "/bin/sh -c ${rest}" did not complete successfully: exit code: ${code}`);
          more += 9000;
          break;
        }
        case "CMD": b.cmd = list(rest); break;
        case "ENTRYPOINT": head = list(rest); break;
        default: return why(c, "ERROR", `dockerfile parse error on line ${i + 1}: unknown instruction: ${op}`);
      }
    }
    const [n, tag] = split(o.val.get("t") ?? "<none>:<none>"), was = image(`${n}:${tag}`), id = idOf(n);
    if (was) images.splice(images.indexOf(was), 1);
    images.unshift({ id, name: n, tag, size: base.size + more, root: () => copy(b.root, "root"), cmd: [...head, ...(head.length > 0 && b.cmd === base.cmd ? [] : b.cmd)], env: b.env, dir: b.dir, layers: [...base.layers, ...steps], age: "just now" });
    crumbs += 9 * M;
    return c.out(`${green("=> exporting layers")}\n=> writing image sha256:${id}\n${n === "<none>" ? "" : `=> naming to docker.io/library/${n}:${tag}\n`}`), 0;
  };

  /** Only the services, what they are made of, and what they do. */
  const compose = async (c: Call, a: string[]): Promise<number> => {
    const name = ["compose.yaml", "compose.yml", "docker-compose.yml", "docker-compose.yaml"].find((f) => typeof c.sh.at(f, c.level) !== "string"), how = a.find((x) => !x.startsWith("-")) ?? "";
    if (!name) return why(c, "compose", "no configuration file provided: not found. compose.yaml, with 'services:' in it") + 13;
    const text = c.sh.read(name, c.level), all = new Map<string, Record<string, string>>();
    let at = "", on = false;
    for (const l of linesOf(text instanceof Error ? "" : text)) {
      const m = /^( *)([\w.-]+):\s*(.*)$/.exec(l);
      if (m && m[1] === "") on = m[2] === "services";
      else if (on && m && m[1]!.length === 2) all.set((at = m[2]!), {});
      else if (on && m && at) all.get(at)![m[2]!] = m[3]!.replace(/^["'](.*)["']$/, "$1");
    }
    const mine = (s: string) => `${c.level.cwd.split("/").pop() || "root"}-${s}-1`;
    if (how === "up") {
      for (const [s, k] of all) {
        const was = box(mine(s));
        if (was) {
          start(was);
          c.out(`${green("ok")} Container ${mine(s)}  Running\n`);
          continue;
        }
        if (k.build !== undefined && (await build(c, ["-t", s, k.build || "."]))) return 1;
        const code = await run({ ...c, out: (t) => void (/^[0-9a-f]{30,}/.test(t) || c.out(t)) }, ["-d", "--name", mine(s), k.build !== undefined ? s : (k.image ?? "alpine"), ...(k.command ? k.command.split(" ") : [])]);
        if (code) return code;
        c.out(`${green("ok")} Container ${mine(s)}  Started\n`);
      }
      return 0;
    }
    if (how === "down" || how === "stop") {
      for (const s of all.keys()) {
        const b = box(mine(s));
        if (!b) continue;
        b.up = false;
        if (how === "down") boxes.splice(boxes.indexOf(b), 1);
        c.out(`${green("ok")} Container ${mine(s)}  ${how === "down" ? "Removed" : "Stopped"}\n`);
      }
      return 0;
    }
    if (how === "ps" || how === "logs") {
      for (const s of all.keys()) {
        const b = box(mine(s));
        if (b) c.out(how === "ps" ? `${b.name.padEnd(28)} ${b.image.padEnd(18)} ${b.up ? "Up" : `Exited (${b.code})`}\n` : linesOf(b.logs).map((l) => `${gold(s)} | ${l}\n`).join(""));
      }
      return 0;
    }
    if (how === "build") {
      for (const [s, k] of all) if (k.build !== undefined && (await build(c, ["-t", s, k.build || "."]))) return 1;
      return 0;
    }
    return why(c, "compose", "up, down, ps, logs or build");
  };

  const docker: Program = async (c) => {
    wake();
    for (const b of boxes.filter((x) => x.sat && !c.sh.levels.some((l) => l.root === x.root))) {
      if (b.sat === "drop") boxes.splice(boxes.indexOf(b), 1);
      b.up = false;
      b.sat = undefined;
    }
    const lib = c.sh.at("/var/lib", { ...c.level, root: undefined, user: "root" });
    if (typeof lib !== "string" && !kidsOf(lib).has("docker")) kidsOf(lib).set("docker", shown());
    let [v = "", ...a] = c.args;
    const group = ["container", "image"].includes(v) ? v : "";
    if (group) (v = a[0] ?? "", a = a.slice(1));
    if (group === "image") v = ({ ls: "images", list: "images", rm: "rmi", prune: "image-prune" }[v] ?? v);
    if (group === "container") v = ({ ls: "ps", list: "ps", prune: "container-prune" }[v] ?? v);
    const o = flags(a, "nf"), none = (t: string) => (c.err(`Error response from Suika: No such container: ${t}\n`), 1);
    const room = (l: Image[]) => l.reduce((s, i) => s + i.size, 0), used = (i: Image) => boxes.some((b) => b.image === `${i.name}:${i.tag}`);
    const tidy = (all: boolean): number => {
      const l = images.filter((i) => !used(i) && (all || i.name === "<none>")), n = room(l);
      for (const i of l) (images.splice(images.indexOf(i), 1), c.out(`deleted: sha256:${i.id}\n`));
      return n;
    };
    const swept = (): number => {
      const l = boxes.filter((b) => !b.up);
      for (const b of l) (boxes.splice(boxes.indexOf(b), 1), c.out(`${b.id}\n`));
      return l.length * 9 * M;
    };
    const sure = async (t: string) => o.has.has("f") || a.includes("-af") || a.includes("--force") || !c.tty || /^y/i.test((await c.io.ask(`WARNING! This will remove ${t}. Suika drinks the rest.\nAre you sure you want to continue? [y/N] `)) ?? "");
    switch (v) {
      case "": case "help": case "--help":
        c.out("Usage:  docker COMMAND\n\nWorlds, small ones, in a gourd. Suika keeps it.\n\n  run      go into a new one              docker run -it alpine sh\n  exec     go into one that is running    docker exec -it NAME sh\n  ps       which there are                docker ps -a\n  images   what they are made from\n  build    make your own, from a Dockerfile\n  compose  several of them at once\n  logs  stop  start  kill  rm  rmi  inspect  cp  commit  tag  pull\n  system df      who has drunk how much\n  system prune   pour some of it away\n");
        return v ? 0 : 1;
      case "--version": case "-v": case "version": return c.out("Docker version 99.9, build 0ni (Suika, slightly drunk)\n"), 0;
      case "info": return c.out(`Containers: ${boxes.length}\n Running: ${boxes.filter((b) => b.up).length}\nImages: ${images.length}\nStorage Driver: gourd\nOperating System: Gensokyo GNU/Kappa\nName: ibuki\nTotal Memory: she does not remember\n`), 0;
      case "login": return c.out("Login Succeeded. She has let you have a sip\n"), 0;
      case "logout": return 0;
      case "images": {
        if (o.has.has("q")) return c.out(images.map((i) => `${i.id}\n`).join("")), 0;
        c.out(`REPOSITORY         TAG        IMAGE ID       CREATED           SIZE\n${images.map((i) => `${i.name.padEnd(18)} ${i.tag.padEnd(10)} ${i.id}   ${i.age.padEnd(17)} ${human(i.size)}\n`).join("")}`);
        return 0;
      }
      case "pull": return a[0] ? ((image(a[0]) ? c.out(`Status: Image is up to date for ${split(a[0]).join(":")}\n`) : await pull(c, a[0])) === null ? 1 : 0) : why(c, "pull", "requires exactly 1 argument");
      case "push": return why(c, "push", "denied: requested access to the resource is denied. It is Yuugi's round");
      case "search": return c.out(Object.entries(LADEN).filter(([k]) => k.includes(a[0] ?? "")).map(([k, l]) => `${k.padEnd(18)} ${l[1]}\n`).join("")), 0;
      case "ps": {
        const l = boxes.filter((b) => b.up || o.has.has("a"));
        if (o.has.has("q")) return c.out(l.map((b) => `${b.id}\n`).join("")), 0;
        c.out(`CONTAINER ID   IMAGE              COMMAND        STATUS         PORTS                NAMES\n${l.map((b) => `${b.id}   ${b.image.padEnd(18)} ${`"${b.cmd.join(" ")}"`.slice(0, 14).padEnd(14)} ${(b.up ? "Up 9 days" : `Exited (${b.code})`).padEnd(14)} ${b.ports.padEnd(20)} ${b.name}\n`).join("")}`);
        return 0;
      }
      case "run": return run(c, a);
      case "create": return run(c, ["-d", ...a]);
      case "build": case "buildx": return build(c, v === "buildx" ? a.slice(1) : a);
      case "builder":
        if (a[0] !== "prune") return why(c, "builder", "prune");
        c.out(`Total:\t${human(crumbs)}\n`);
        crumbs = 0;
        return 0;
      case "compose": return compose(c, a);
      case "exec": {
        const i = a.findIndex((x) => !x.startsWith("-")), b = box(a[i] ?? "");
        if (!b) return none(a[i] ?? "");
        if (!b.up) return why(c, "Error response from Suika", `container ${b.id} is not running. Knock again after 'docker start'`);
        return go(c, b, a.slice(i + 1), a.slice(0, i).some((x) => /^-[itd]+$/.test(x) || x === "--interactive"));
      }
      case "start": case "stop": case "kill": case "restart": case "pause": case "unpause": case "rm": {
        let code = o.rest.length > 0 ? 0 : why(c, v, "requires at least 1 argument");
        for (const n of o.rest) {
          const b = box(n);
          if (!b) code = none(n);
          else if (v === "rm" && b.up && !o.has.has("f")) code = why(c, "Error response from Suika", `cannot remove container "/${b.name}": it is running. Stop it first, or -f, and she will not ask`);
          else if (v === "rm") (boxes.splice(boxes.indexOf(b), 1), c.out(`${n}\n`));
          else {
            const up = v !== "stop" && v !== "kill" && v !== "pause";
            if (c.tty && v === "stop" && b.up) await c.io.sleep(700);
            if (!up && b.up) b.code = v === "kill" ? 137 : 0;
            if (up && !b.up) start(b);
            else b.up = up;
            c.out(`${n}\n`);
          }
        }
        return code;
      }
      case "rmi": {
        let code = 0;
        for (const n of o.rest) {
          const i = image(n);
          if (!i) code = (c.err(`Error response from Suika: No such image: ${n}\n`), 1);
          else if (used(i) && !o.has.has("f")) code = why(c, "Error response from Suika", `conflict: unable to remove "${n}": somebody is living in it`);
          else (images.splice(images.indexOf(i), 1), c.out(`Untagged: ${i.name}:${i.tag}\nDeleted: sha256:${i.id}\n`));
        }
        return code;
      }
      case "logs": {
        const b = box(o.rest[0] ?? "");
        return b ? (c.out(b.logs), 0) : none(o.rest[0] ?? "");
      }
      case "inspect": {
        const b = box(a[0] ?? ""), i = image(a[0] ?? "");
        if (!b && !i) return why(c, "Error", `No such object: ${a[0] ?? ""}`);
        c.out(`${JSON.stringify([b ? { Id: b.id, Name: `/${b.name}`, Image: b.image, State: { Running: b.up, ExitCode: b.code }, Config: { Cmd: b.cmd, Env: Object.entries(b.env).map(([k, x]) => `${k}=${x}`), WorkingDir: b.dir } } : { Id: i!.id, RepoTags: [`${i!.name}:${i!.tag}`], Size: Math.round(i!.size), Layers: i!.layers }], null, 4)}\n`);
        return 0;
      }
      case "history": {
        const i = image(a[0] ?? "");
        return i ? (c.out([...i.layers].reverse().map((l) => `${dim("<missing>")}   ${l}\n`).join("")), 0) : why(c, "Error", `No such image: ${a[0] ?? ""}`);
      }
      case "tag": {
        const i = image(a[0] ?? "");
        if (!i || !a[1]) return why(c, "Error", `No such image: ${a[0] ?? ""}`);
        const [name, tag] = split(a[1]);
        images.unshift({ ...i, name, tag });
        return 0;
      }
      case "commit": {
        const b = box(a[0] ?? "");
        if (!b) return none(a[0] ?? "");
        const [name, tag] = split(a[1] ?? "<none>:<none>"), was = copy(b.root, "root"), id = idOf(name);
        images.unshift({ id, name, tag, size: (image(b.image)?.size ?? M) + M, root: () => copy(was, "root"), cmd: b.cmd, env: b.env, dir: b.dir, layers: [`from ${b.name}`], age: "just now" });
        return c.out(`sha256:${id}\n`), 0;
      }
      case "cp": {
        const side = (t: string): [Level, string] | null => {
          const m = /^([^:/]+):(.*)$/.exec(t), b = m && box(m[1]!);
          return m ? (b ? [enter(c, b), m[2]!] : null) : [c.level, t];
        };
        const from = side(a[0] ?? ""), to = side(a[1] ?? "");
        if (!from || !to) return none((a.find((x) => x.includes(":")) ?? "").split(":")[0]!);
        const f = c.sh.at(from[1], from[0]), there = c.sh.at(to[1] || "/", to[0]), last = from[1].split("/").pop()!;
        if (typeof f === "string" || (f.kind === "file" && c.sh.read(from[1], from[0]) instanceof Error)) return why(c, a[0]!, typeof f === "string" ? f : "Permission denied");
        const bad = c.sh.put(join(to[0].cwd, typeof there !== "string" && there.kind === "dir" ? `${to[1]}/${last}` : to[1]), copy(f, to[0].user, from[0].user), to[0]);
        return bad ? why(c, a[1]!, bad) : 0;
      }
      case "stats": case "top":
        c.out(`NAME               CPU %   MEM\n${boxes.filter((b) => b.up).map((b) => `${b.name.padEnd(18)} ${b.name === "gatekeeper" ? "0.00%   (asleep)" : `${(b.id.charCodeAt(0) % 9) / 10}%    9MiB`}\n`).join("")}`);
        return 0;
      case "network": return c.out("NETWORK ID     NAME      DRIVER\n9f9f9f9f9f9f   bridge    bridge   (Parsee is on it)\n1885caf1885c   border    yukari\n000000000000   none      null     (Yuyuko)\n"), 0;
      case "volume": return a[0] === "prune" ? (c.out("Total reclaimed space: 0B. It was all drunk before you came\n"), 0) : (c.out("DRIVER    VOLUME NAME\nlocal     sake\n"), 0);
      case "container-prune": return (await sure("all stopped containers")) ? (c.out(`Total reclaimed space: ${human(swept())}\n`), 0) : 1;
      case "image-prune": return (await sure(o.has.has("a") ? "all images without at least one container" : "all dangling images")) ? (c.out(`Total reclaimed space: ${human(tidy(o.has.has("a")))}\n`), 0) : 1;
      case "system":
        if (a[0] === "prune") {
          if (!(await sure("everything that nobody is using"))) return 1;
          const n = swept() + tidy(o.has.has("a")) + crumbs;
          crumbs = 0;
          campus.note("Somewhere, somebody with horns burps.");
          return c.out(`\nTotal reclaimed space: ${human(n)}\n`), 0;
        }
        if (a[0] === "df") {
          const free = room(images.filter((i) => !used(i)));
          c.out(`TYPE            TOTAL     ACTIVE    SIZE      RECLAIMABLE\nImages          ${String(images.length).padEnd(9)} ${String(images.filter(used).length).padEnd(9)} ${human(room(images)).padEnd(9)} ${human(free)}\nContainers      ${String(boxes.length).padEnd(9)} ${String(boxes.filter((b) => b.up).length).padEnd(9)} ${human(boxes.length * 9 * M).padEnd(9)} ${human(boxes.filter((b) => !b.up).length * 9 * M)}\nLocal Volumes   1         1         ${red("sake")}      never\nBuild Cache     9         0         ${human(crumbs).padEnd(9)} ${human(crumbs)}\n`);
          return 0;
        }
        return a[0] === "info" ? docker({ ...c, args: ["info"] }) : why(c, "system", "df, info or prune");
    }
    return why(c, `'${v}'`, "is not a docker command. She has written it on her hand, and has washed it since");
  };
  return { docker, podman: docker };
};
