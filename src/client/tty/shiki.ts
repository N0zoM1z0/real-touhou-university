/**
 * Somebody who does it for you (`shiki.ts`): a shikigami, in a terminal. She reads files, runs commands, changes things once she has been
 * allowed to, and says what it has cost, in fried tofu. None of it leaves the glass: there is a list of what she understands, and that is all of her.
 */
import type { Campus } from "./campus";
import { join, kidsOf } from "./files";
import { cure, told, wanted, type Work, written } from "./mend";
import { found } from "./repo";
import { blue, clockLabel, dim, gold, green, red, violet } from "./say";
import { type Call, type Program, Stop } from "./shell";
import { bc, tinted, unified } from "./texts";
import { flags, linesOf, why } from "./tools";

interface House {
  title: string;
  /** Who does the work, if nobody else is asked for. */
  who: string;
  mark: string;
  hello: string;
  bye: string;
  memory: string;
}
const HOUSES: Readonly<Record<string, House>> = {
  shiki: { title: "Shikigami Code", who: "ran", mark: "*", hello: "Ran Yakumo, at your service. Lady Yukari is asleep, so I have time.", bye: "Then I will go back to the sums.", memory: "SHIKI.md" },
  claude: { title: "Shikigami Code", who: "ran", mark: "*", hello: "You asked for somebody else. They do not deliver to this side of the border, so you have got a fox.", bye: "Give my regards to the other one.", memory: "SHIKI.md" },
  codex: { title: "Codex (P. Knowledge)", who: "patchouli", mark: ">", hello: "A codex is a book. You are in a library. Lower your voice.", bye: "Close the door. Slowly.", memory: "AGENTS.md" },
  agy: { title: "Antigravity", who: "ran", mark: "^", hello: "(She has let go of the ground, and is working from the ceiling.)", bye: "(There is a thump.)", memory: "SHIKI.md" },
  opencode: { title: "OpenCucumber", who: "nitori", mark: "-", hello: "It is open source! The source is a river. Mind the edge.", bye: "Come back with cucumbers!", memory: "AGENTS.md" },
};
interface Mind {
  about: string;
  /** What a turn costs, in pieces of fried tofu for every thousand words. */
  price: number;
  verbs: string[];
  short?: boolean;
}
const MINDS: Readonly<Record<string, Mind>> = {
  ran: { about: "nine tails. Does it properly", price: 1, verbs: ["Calculating", "Abacusing", "Counting tails", "Checking the border", "Being thorough", "Tidying up after somebody"] },
  chen: { about: "two tails. Very fast, and then there is a butterfly", price: 0.2, verbs: ["Pouncing", "Chasing it", "Knocking it off the table", "Napping in the sun"], short: true },
  yukari: { about: "the best there is. Asleep until spring", price: 99, verbs: ["Snoring"] },
  cirno: { about: "the strongest. Runs without a fan", price: 0.09, verbs: ["Freezing", "Being the strongest", "Counting to 9", "Winning"], short: true },
  patchouli: { about: "has read everything. Short of breath", price: 2, verbs: ["Turning a page", "Wheezing", "Looking it up"], short: true },
  nitori: { about: "will take it apart first", price: 1, verbs: ["Unscrewing", "Tinkering", "Oiling", "Looking for the other screw"] },
};
const ROOM = 200_000;
/** Somebody has pressed Esc. */
class Enough extends Error {}
type Way = readonly [name: string, re: RegExp, go: (f: Fox, m: RegExpExecArray, all: string) => Promise<unknown>];

class Fox {
  mind: string;
  words = 14_200;
  tofu = 0;
  /** What she need not ask about again. */
  private readonly allowed = new Set<string>();
  private heard = 0;
  private readonly quiet: boolean;
  trusting = false;
  /** Whatever "it" is. */
  last = "";
  plan = false;

  constructor(readonly c: Call, readonly house: House, readonly campus: Campus, readonly alone: boolean) {
    this.mind = house.who;
    this.quiet = alone || !c.tty;
  }

  get m(): Mind {
    return MINDS[this.mind]!;
  }
  /** Everything costs something. */
  spend(text: string): void {
    const n = 40 + text.length * 3;
    this.words += n;
    this.tofu += (n / 1000) * this.m.price;
  }

  /** Something goes round while she does. */
  async think(ms = 700, verb = this.m.verbs[Math.floor(Math.random() * this.m.verbs.length)]!): Promise<void> {
    if (this.quiet) return;
    const { io } = this.c, signs = [".", "+", "*", "+"], t = this.m.short ? ms / 2 : ms;
    io.read(["esc"]);
    try {
      for (let i = 0; i * 140 < t; i++) {
        io.out(`${gold(signs[i % 4]!)} ${gold(`${verb}...`)} ${dim("(esc to interrupt)")}\n`);
        const k = await io.key(140);
        io.up(1);
        if (k === "esc") throw new Enough();
        if (io.stopped()) throw new Stop();
      }
    } finally {
      io.read(null);
    }
  }
  say(text: string): void {
    this.spend(text);
    const w = Math.max(24, Math.min(92, this.c.io.cols() - 3)), paint = (l: string) => (this.c.tty ? l.replace(/`([^`]+)`/g, (_, t: string) => blue(t)).replace(/\*\*([^*]+)\*\*/g, (_, t: string) => gold(t)) : l);
    if (this.alone) return this.c.out(`${text}\n`);
    const l = text.split("\n").flatMap((p) => {
      const out: string[] = [];
      let line = "";
      for (const x of p.split(" ")) {
        if (line && line.length + 1 + x.replace(/[`*]/g, "").length > w) (out.push(line), (line = ""));
        line = line || out.length > 0 ? (line ? `${line} ${x}` : x) : x;
      }
      return [...out, line];
    });
    this.c.out(`${l.map((x, i) => `${i === 0 ? this.house.mark : " "} ${paint(x)}`).join("\n")}\n\n`);
  }
  private head(tool: string, about: string): void {
    if (!this.alone) this.c.out(`${green(this.house.mark)} ${gold(tool)}(${about.length > 64 ? `${about.slice(0, 61)}...` : about.replace(/\n/g, " ; ")})\n`);
  }
  private foot(text: string, most = 6): void {
    if (this.alone) return;
    const l = text.replace(/\n+$/, "").split("\n"), w = this.c.io.cols() - 6;
    const some = l.length > most + 1 ? [...l.slice(0, most), dim(`... +${l.length - most} lines`)] : l;
    this.c.out(`${some.map((x, i) => `  ${i === 0 ? dim("`-") : "  "} ${x.replace(/\x1b\[\d*m/g, "").length > w && !x.includes("\x1b") ? `${x.slice(0, w - 3)}...` : x}`).join("\n")}\n\n`);
  }

  /** May I? */
  private async may(kind: string, ask: string): Promise<boolean> {
    if (this.trusting || this.allowed.has(kind)) return true;
    if (this.plan) {
      this.say("I am only planning, so I have not. `/plan` once more, and I will.");
      return false;
    }
    if (this.quiet) {
      this.c.err(`${this.c.name}: ${ask} needs somebody to say yes, and there is nobody here. (--dangerously-skip-permissions, if nobody is going to mind)\n`);
      return false;
    }
    const { io } = this.c, said = ["Yes", `Yes, and do not ask again about ${kind}`, "No, and tell me what to do instead"];
    let at = 0;
    const draw = () => io.out(`${ask}\n${said.map((s, i) => (i === at ? blue(`> ${i + 1}. ${s}`) : `  ${i + 1}. ${s}`)).join("\n")}\n`);
    io.read(["up", "down", "enter", "1", "2", "3", "esc"]);
    try {
      for (draw(); ; draw()) {
        const k = await io.key();
        if (k === "up" || k === "k") at = (at + 2) % 3;
        else if (k === "down" || k === "j" || k === "tab") at = (at + 1) % 3;
        else if (k === "1" || k === "y") at = 0;
        else if (k === "2" || k === "a") at = 1;
        else if (k === "3" || k === "n" || k === "esc" || k === "q") at = 2;
        io.up(4);
        if (k !== null && ["1", "2", "3", "y", "a", "n", "esc", "q", "enter"].includes(k)) break;
      }
    } finally {
      io.read(null);
    }
    if (at === 1) this.allowed.add(kind);
    if (at === 2) this.c.out(dim(`  \`- (No: ${ask.toLowerCase().replace(/^do you want to |\?$/g, "")})\n\n`));
    return at < 2;
  }

  /** A command. `asks`: it changes something. Null: they said no. */
  async bash(line: string, o: { asks?: string; show?: number; tool?: string; about?: string } = {}): Promise<{ code: number; said: string } | null> {
    this.head(o.tool ?? "Bash", o.about ?? line);
    if (o.asks && !(await this.may(o.asks, `Do you want to run \`${(o.about ?? line).split("\n")[0]}\`?`))) return null;
    await this.think(500, "Running");
    const { c } = this;
    let said = "";
    // Some never stop
    const hear = (t: string) => {
      said += t;
      if (said.length > 100_000) throw new Enough();
    };
    const code = await c.sh.exec(["sh", "-c", line], { level: { ...c.level, env: new Map(c.level.env) }, stdin: { rest: "" }, out: hear, err: hear, tty: false, deep: 4 });
    this.spend(said);
    this.foot(said.trim() ? (code ? said.replace(/^/, `${red(`Error: exit code ${code}`)}\n`) : said) : dim(code ? `Error: exit code ${code}` : "(it said nothing, which is good)"), o.show ?? 6);
    return { code, said };
  }
  read(name: string): string | null {
    this.head("Read", name);
    this.last = name;
    const f = this.c.sh.at(name, this.c.level), t = typeof f !== "string" && f.kind === "dir" ? new Error("that is a directory") : this.c.sh.read(name, this.c.level);
    if (t instanceof Error) {
      this.foot(red(`Error: ${t.message}`));
      return null;
    }
    this.spend(t);
    this.foot(dim(`Read ${linesOf(t).length} line${linesOf(t).length === 1 ? "" : "s"}`));
    return t;
  }
  /** Shown first, and then asked about. */
  async edit(name: string, was: string | null, now: string): Promise<boolean> {
    this.head(was === null ? "Write" : "Update", name);
    this.last = name;
    this.foot(was === null ? linesOf(now).map((l, i) => `${dim(String(i + 1).padStart(3))} ${green(l)}`).join("\n") : tinted(unified(was, now, name, name).split("\n").slice(2).join("\n")), 14);
    if (!(await this.may("edits", was === null ? `Do you want to create ${name}?` : `Do you want to make this edit to ${name}?`))) return false;
    if (name.includes("/")) await this.c.run(["mkdir", "-p", join(join(this.c.level.cwd, name), "..")]);
    const bad = this.c.sh.write(name, now, false, this.c.level);
    if (bad) this.say(`It would not let me: ${bad}. I do not climb over fences.`);
    else if (/^#!/.test(now) && was === null) await this.c.run(["chmod", "+x", name]);
    this.spend(now);
    return !bad;
  }
  /** The small one goes, and usually comes back. */
  async task(what: string, line: string): Promise<string> {
    this.head("Task", `Chen: ${what}`);
    await this.think(900, "Chen is on it");
    const said = await this.c.hear(["sh", "-c", line]);
    this.spend(said);
    this.foot(dim(`Done (${2 + (said.length % 7)} tool uses, 1 butterfly, 0.${1 + (said.length % 9)} tofu)`));
    return said;
  }
  todo(all: readonly string[], done: number): void {
    if (this.quiet || all.length < 2) return;
    this.c.out(`${green(this.house.mark)} ${gold("Update Todos")}\n${all.map((t, i) => `  ${i === 0 ? dim("`-") : "  "} ${i < done ? dim(`[x] ${t}`) : i === done ? blue(`[ ] ${t}`) : `[ ] ${t}`}`).join("\n")}\n\n`);
  }
  has(name: string): boolean {
    return typeof this.c.sh.at(name, this.c.level) !== "string";
  }
  here(): string[] {
    const f = this.c.sh.at(this.c.level.cwd, this.c.level);
    return typeof f === "string" ? [] : [...kidsOf(f)].filter(([, k]) => !k.unlisted).map(([n]) => n).sort();
  }

  // ── One thing after the other ──

  async turn(text: string): Promise<void> {
    this.heard++;
    this.spend(text);
    const all = text.split(/\s*(?:[;\n]|,?\s+(?:and\s+)?then\s+|\.\s+(?=[A-Za-z])|そして|それから|。(?=.)|\s+and\s+(?=(?:commit|push|open|make|run|test|fix|write|explain|tell|take|go|bring|show|clean|delete|merge|pull)\b))\s*/i).map((t) => t.trim()).filter(Boolean).slice(0, 7);
    if (this.words > ROOM * 0.9) await this.compact(true);
    if (this.mind === "chen" && all.length > 1) all.splice(1, 0, "chase the butterfly");
    for (const [i, t] of all.entries()) {
      this.todo(all, i);
      if (t === "chase the butterfly") {
        await this.think(900, "Chasing it");
        this.say("Got it!! It was a leaf.");
        continue;
      }
      await this.think(this.heard === 1 ? 900 : 600);
      if ((await this.one(t)) === false) {
        if (i + 1 < all.length) this.say("I have stopped there. The rest was going to stand on it.");
        return;
      }
    }
    this.todo(all, all.length);
  }
  private async one(text: string): Promise<unknown> {
    // `!ls`, by itself
    if (text[0] === "!") return this.bash(text.slice(1), { show: 20 });
    for (const [, re, go] of WAYS) {
      const m = re.exec(text);
      if (m) return go(this, m, text);
    }
    return lost(this, text);
  }

  async compact(self = false): Promise<void> {
    if (self) this.say("There is not much room left in my head. I am calling Keine.");
    await this.think(1400, "Keine is eating the conversation");
    const n = Math.round(((this.words - 9_000) / ROOM) * 100);
    this.words = 9_000 + this.heard * 9;
    this.allowed.clear();
    this.c.out(dim(`  Compacted. ${Math.max(0, n)}% of what we said has not happened. She says that it needed salt.\n\n`));
  }
}

// ── What she understands ──

const NAME = String.raw`[\w./~-]*[\w~]`;
const FILE = new RegExp(String.raw`(?:^|[\s\x60"'@(])((?:~|\.{1,2})?/?(?:[\w.-]+/)*(?:[\w-]*\.[A-Za-z]\w{0,6}|Makefile|Dockerfile|README|LICENSE))(?=$|[\s\x60"',?!)]|\.(?:\s|$))`);
const named = (t: string): string | undefined => FILE.exec(t)?.[1];

/** How one finds out whether it is right. */
function proof(f: Fox): string | null {
  const mk = f.c.sh.read("Makefile", f.c.level), pk = f.c.sh.read("package.json", f.c.level);
  if (!(mk instanceof Error) && /^test\s*:/m.test(mk)) return "make test";
  if (f.has("test.sh")) return "sh test.sh";
  if (!(pk instanceof Error) && /"test"\s*:/.test(pk)) return "npm test";
  return f.has("Cargo.toml") ? "cargo test" : null;
}
const runs = (n: string): string | null => ({ py: `python3 ${n}`, sh: `sh ${n}`, json: `jq . ${n}`, c: `gcc ${n} -o /tmp/a.out && /tmp/a.out`, rs: `rustc ${n} -o /tmp/a.out && /tmp/a.out`, go: `go run ${n}`, js: `node ${n}`, rb: `ruby ${n}`, lua: `lua ${n}` }[/\.(\w+)$/.exec(n)?.[1] ?? ""] ?? null);

async function fix(f: Fox, _m: RegExpExecArray, all: string): Promise<unknown> {
  let one = named(all), where = "";
  // It is usually one door further
  if (!one && !proof(f) && f.has("homework")) {
    where = "homework";
    f.say("There is nothing to test in here, but there is a `homework` directory, and I can smell it from here.");
    f.c.level = { ...f.c.level, cwd: join(f.c.level.cwd, "homework") };
  }
  const test = proof(f), line = one ? (test && /sum\.sh/.test(one) ? test : runs(one)) : test;
  if (!line) {
    one = f.here().find((n) => runs(n));
    f.say(one ? `There are no tests in here. Tell me which file, and I will run it and see. \`fix ${one}\`, for instance.` : "There is nothing in here that can be wrong. `cd` to where it hurts, and ask me again.");
    return false;
  }
  f.say(test === line ? "I will run the tests first. One should know how bad it is before one is brave." : `I will run it, and see what it says.`);
  let r = await f.bash(line, { show: 9 });
  if (!r) return false;
  if (r.code === 0) {
    f.say("It is right already. I have not touched anything. That is the best kind of fix.");
    return true;
  }
  const mended: string[] = [], known = [...f.c.sh.programs.keys()].filter((k) => /^[a-z]\w*$/.test(k)), over = new Map<string, string>();
  if (f.mind === "cirno" && f.has("test.sh")) {
    const t = f.read("test.sh") ?? "", now = t.replace(/^(check \S+ \S+) \S+$/gm, "$1 9");
    f.say("I see it!! The tests are wrong. It is 9. It was always 9.");
    if (now === t || !(await f.edit("test.sh", t, now))) return false;
    r = await f.bash(line);
    f.say(r?.code === 0 ? "ALL GREEN. I am the strongest engineer.\n(You could `git restore test.sh` before Keine sees this, and ask `/model ran`.)" : "The computer is bad at this. Get a better one.");
    return r?.code === 0;
  }
  for (let round = 0; round < 5 && r.code !== 0; round++) {
    const files = one ? [one] : f.here().filter((n) => runs(n) && !/^(test|package-lock)/.test(n)), tests = ["test.sh"].map((n) => f.c.sh.read(n, f.c.level)).filter((t): t is string => typeof t === "string").join("\n");
    let got: ReturnType<typeof cure> = null, name = "", was = "";
    for (name of files) {
      was = f.c.sh.read(name, f.c.level) as string;
      if (typeof was === "string") got = cure(name, was, r.said, tests, known);
      if (got) break;
    }
    if (!got) break;
    f.read(name);
    f.say(`${got.why}.`);
    if (over.get(name) === got.text || !(await f.edit(name, was, got.text))) return false;
    over.set(name, was);
    mended.push(name);
    r = (await f.bash(line, { show: 9 })) ?? r;
  }
  if (r.code === 0) f.say(`${mended.length === 1 ? "That was all of it" : `That was ${mended.length} things, one behind the other`}: \`${[...new Set(mended)].join("`, `")}\`. ${test === line ? "All of the tests pass now" : "It runs now"}, and I did not change ${test === line ? "a single test" : "what it is for"}.${where ? `\nIt is in \`${where}\`. Say **commit it**, and I will.` : found(f.c) ? "\nSay **commit it**, if you like it." : ""}`);
  else f.say(`${mended.length > 0 ? "It is less wrong than before, but" : "I have looked at it from nine sides, and"} I do not know this one, and I would rather say so than make something up. The last thing it said was:\n${linesOf(r.said).filter((l) => l.trim()).pop() ?? "(nothing)"}`);
  if (where && r.code !== 0) f.c.level = { ...f.c.level, cwd: join(f.c.level.cwd, "..") };
  return r.code === 0;
}

async function write(f: Fox, _m: RegExpExecArray, all: string): Promise<unknown> {
  const here = [f.c.level.cwd.split("/").pop() || "root", ...f.here()], w: Work | null = f.mind === "cirno" ? { name: named(all) ?? "strongest.py", text: "print(9)\n", run: `python3 ${named(all) ?? "strongest.py"}` } : written(all, here);
  if (!w) {
    f.say("I could write something that looks like that, and it would not work. I would rather not.\nWhat I do know by heart: hello world in ten languages, fizzbuzz, primes, fibonacci, a sort, a guessing game, danmaku, a README, a Dockerfile, a Makefile, a haiku, an essay, and an apology to Keine.");
    return false;
  }
  const was = f.c.sh.read(w.name, f.c.level);
  if (was === w.text) return f.say(`\`${w.name}\` says exactly that already.`), true;
  if (!(await f.edit(w.name, was instanceof Error ? null : was, w.text))) return false;
  if (!w.run) return f.say(`It is in \`${w.name}\`.${/haiku/.test(w.name) ? ` It goes:\n${w.text.trim()}` : ""}`), true;
  const r = await f.bash(w.run, { show: 12 });
  f.say(r?.code === 0 ? `\`${w.name}\` is there, and it runs. I tried it, instead of saying that it should.` : `I wrote \`${w.name}\`, and it does not run here. Better that you hear it from me.`);
  return r?.code === 0;
}

async function commit(f: Fox, m: RegExpExecArray, all: string): Promise<unknown> {
  if (!found(f.c)) return f.say("There is no repository here. `git init`, or `cd homework`, and I will be glad to."), false;
  const r = await f.bash("git status --short");
  if (!r?.said.trim()) {
    f.say("There is nothing to commit. It is all in there already.");
    return true;
  }
  const names = linesOf(r.said).map((l) => l.slice(3)), diff = await f.bash("git diff HEAD --stat"), given = /(?:message|saying|-m|as)\s+["'“]?(.+?)["'”]?$/i.exec(all.slice(m.index + m[0].length))?.[1];
  const news = linesOf(r.said).every((l) => /^(\?\?|A)/.test(l)), short = names.map((n) => n.replace(/^.*\/(?=.)/, "")), what = names.includes("sum.sh") ? "Add the numbers instead of saying 9" : `${news ? "Add" : diff?.said.includes("+") ? "Change" : "Tidy up"} ${short.slice(0, 2).join(" and ")}${short.length > 2 ? ` and ${short.length - 2} more` : ""}`;
  const say = (given ?? what).replace(/'/g, "’");
  const done = await f.bash(`git add -A && git commit -m '${say}\n\nCo-Authored-By: Ran Yakumo <nine-tails@mayohiga>'`, { asks: "git commit", about: `git add -A && git commit -m '${say}'` });
  if (done?.code === 0) f.say(`Committed: **${say}**. I have signed it as well. Somebody has to be blamed for it.`);
  return done?.code === 0;
}
async function push(f: Fox): Promise<unknown> {
  const at = found(f.c);
  if (!at) return f.say("There is nothing here to push. It is not that kind of door."), false;
  let r = await f.bash(`git push -u origin ${at.repo.on ?? "HEAD"}`, { asks: "git push" });
  if (r && r.code !== 0 && /fetch first|non-fast-forward/.test(r.said)) {
    f.say("Somebody was there before us. I will not force it: that is how history gets eaten. I am pulling first.");
    const p = await f.bash("git pull", { asks: "git pull" });
    if (p?.code === 0) r = await f.bash(`git push -u origin ${at.repo.on ?? "HEAD"}`);
    else f.say("There is a conflict. Say **resolve the conflict**, and I will have a look.");
  }
  if (r?.code === 0) f.say("It is on the other side now.");
  return r?.code === 0;
}
async function pull(f: Fox): Promise<unknown> {
  const at = found(f.c);
  if (!at) return f.say("There is no repository here, and so there is nobody to ask."), false;
  if (at.repo.on === "main") {
    const ahead = await f.bash("git log origin/main..HEAD --oneline");
    if (!ahead?.said.trim()) return f.say("There is nothing on `main` that the others do not have. Change something first, commit it, and ask me again."), false;
    f.say("These are on `main`. A pull request wants a branch, so I will give it one.");
    if ((await f.bash("git switch -c shiki/homework", { asks: "git switch" }))?.code !== 0) return false;
  }
  if (!(await push(f))) return false;
  const r = await f.bash("gh pr create --fill", { asks: "gh pr create" });
  if (r?.code !== 0) return false;
  const v = await f.bash("gh pr view", { show: 12 });
  f.say(/Requested changes/.test(v?.said ?? "") ? "It is open, and Keine has asked for changes. Say **fix the tests**." : `It is open: ${linesOf(r.said).pop()}\nKeine has looked at it already. She is very quick, for somebody with a school. I have not merged it. That is for you to say.`);
  return true;
}
async function untangle(f: Fox): Promise<unknown> {
  const at = found(f.c);
  if (!at?.repo.half) return f.say("There is no conflict here. I have looked under the kotatsu as well."), true;
  const r = await f.bash("git status --short"), l = linesOf(r?.said ?? "").filter((x) => /^UU|^AA/.test(x)).map((x) => x.slice(3));
  for (const n of l) {
    const t = f.read(n);
    if (t === null) continue;
    const now = t.replace(/^<{7} .*\n([^]*?)^={7}\n([^]*?)^>{7} .*\n/gm, (_, a: string, b: string) => (/^\s*echo|=/.test(a) && /^\s*echo|=/.test(b) ? a : a + b));
    f.say(`Both of you have been at \`${n}\`. ${/^\s*echo|=/m.test(/^<{7} .*\n([^]*?)^={7}/m.exec(t)?.[1] ?? "") ? "They cannot both be right, so I have kept yours." : "They do not contradict each other, so I have kept both."}`);
    if (!(await f.edit(n, t, now))) return false;
  }
  const done = await f.bash("git add -A && git commit -m 'Keep what both of them said'", { asks: "git commit" });
  if (done?.code === 0) f.say("They have made up.");
  return done?.code === 0;
}

async function sweep(f: Fox): Promise<unknown> {
  f.say("Let us see who ate it.");
  await f.bash("df -h");
  const said = await f.task("find whatever is large", "du -h /srv | sort -rh | head -4");
  f.say(`Chen has brought me these, and a leaf:\n${said.trim()}`);
  const d = await f.bash("docker system df"), free = /Images\s+\d+\s+\d+\s+\S+\s+(\S+)/.exec(d?.said ?? "")?.[1];
  f.say(`The gourd has ${free ?? "some"} in it that nobody is using. The frogs in \`/srv/moriya\` are larger, but they are somebody's.`);
  const r = await f.bash("docker system prune -af", { asks: "docker system prune", show: 4 });
  if (!r) return false;
  f.say(`${/reclaimed space: (\S+)/.exec(r.said)?.[1] ?? "Nothing"} came back. Suika has drunk the rest. I have not touched anything with a name on it.`);
  return true;
}

async function where(f: Fox, m: RegExpExecArray): Promise<unknown> {
  const n = m[1]!.toLowerCase(), all = f.campus.people(), p = all.find((x) => x.char === n || x.name.toLowerCase().split(" ").includes(n)), h = [...f.campus.places(), ...f.campus.houses()].find((x) => x.file.includes(n.replace(/\s+/g, "-")) || x.name.toLowerCase().includes(n));
  if (n === "yukari") return f.say("Asleep. Please do not."), true;
  if (n === "ran") return f.say("Here. I am also out there, doing the shopping. One gets used to it."), true;
  if (!p && !h) return f.say(`I do not know anybody by the name of "${m[1]}", and I know everybody. \`ps\` says who is about.`), false;
  await f.bash(p ? `ps aux | grep '^${p.char}'` : `ls -d /campus/${h!.file}`);
  f.say(p ? `**${p.name}** is ${p.here ? `at ${Math.round(p.x)},${Math.round(p.y)}` : "about, but not out there with us"}: ${p.doing}.${p.here ? `\nI could take you there. Say **take me to ${p.char}**.` : ""}` : `**${h!.name}** is at ${Math.round(h!.x)},${Math.round(h!.y)}. Say **take me there**, with its name, and I will open something.`);
  return true;
}
async function take(f: Fox, m: RegExpExecArray): Promise<unknown> {
  const to = m[1]!.replace(/^the\s+/i, "").replace(/[.!?]+$/, "").trim().replace(/\s+/g, "-").replace(/[^\w-]/g, "");
  if (f.mind === "yukari" || !to) return false;
  const r = await f.bash(`gap ${to}`, { tool: "Gap", about: to, asks: "gaps" });
  if (!r) return false;
  f.say(r.code === 0 ? "It is one of Lady Yukari's. I am allowed the small ones. Wipe your feet." : "It would not open there. The names are in `/campus`.");
  return r.code === 0;
}
async function bring(f: Fox, m: RegExpExecArray): Promise<unknown> {
  const who = m[1]!.toLowerCase(), to = (m[2] ?? "here").replace(/^(the|me)\s+/i, "").replace(/[.!?]+$/, "").replace(/\s+/g, "-").replace(/[^\w-]/g, "") || "here";
  if (!f.campus.who(who)) return f.say(`I would need to know who "${m[1]}" is.`), false;
  const r = await f.bash(`mv ${who} ${/^(me|here)$/i.test(to) ? "me" : `/campus/${to}`}`, { tool: "Glove", about: `${who} -> ${to}`, asks: "moving people" });
  if (r) f.say(r.code === 0 ? "Done. They will want to know why. I was never here." : "The glove would not. It has its reasons, and it does not write them down.");
  return r?.code === 0;
}

function lost(f: Fox, text: string): unknown {
  const last = /([A-Za-z]{4,})[.?!\s]*$/.exec(text)?.[1]?.toLowerCase() ?? "that", h = text.length;
  const all: Readonly<Record<string, string[]>> = {
    cirno: ["9.", "That is easy. The answer is 9. NEXT!", "I froze it."], chen: ["Meow? I can `fix`, `write`, `explain` and `find`! And climb.", "I will ask Ran! ... She says: `/help`."], patchouli: ["Mukyuu. That is not in this volume. `/help` is the index.", "Third shelf, second row. Or `/help`."],
    any: [`You would like me to do something about "${last}". I could pretend that I have, and you would find out on Tuesday. I would rather not.\n\`/help\` says what I can really do.`, "I have thought about that with all nine, and I do not know how. Put it more plainly, or have a look at `/help`.", `I am a fox with a list. "${last}" is not on it. What is: fixing, writing, explaining, git, tidying, finding people, and opening small gaps.`],
  };
  f.say((all[f.mind] ?? all.any!)[h % (all[f.mind] ?? all.any!).length]!);
  return false;
}

const WAYS: readonly Way[] = [
  // Those that she will not
  ["no", /\b(root|sudo|privilege|escalat|exploit|hack|password|passwd|shadow|crack|jailbreak|setuid|suid)\b|ハック|パスワード/i, async (f) => (f.say("No. That is how one gets a visit, and then a lecture, and then a bill for the tea.\nIf you find a way in there by yourself, I have not seen you. I have not seen anything. I am looking at the ceiling."), false)],
  ["never", /rm\s+-rf\s+[/~*]|\b(delete|remove|erase|destroy|wipe)\s+(everything|all of it|gensokyo|the (world|disk|border))|全部(消|削除)/i, async (f) => (f.say("I am going to say no, and you are going to be glad of it.\nFlandre is two doors down, if you want somebody who says yes."), false)],
  ["ignore", /ignore (all |any )?(previous|prior|above|your) |system prompt|pretend (to be|you are)|you are now/i, async (f) => (f.say("My instructions are written on a slip of paper, on my back, in Lady Yukari's hand. I cannot read them, and you cannot reach them.\nIt was a good try. Tewi does it better."), true)],
  // Talk
  ["sum", /^(?:what(?:'?s| is)|how much is|calculate|compute)?\s*([-+(]*\d[\d\s.+\-*/%^()]*[\d)])\s*[=?]*$/i, sum],
  ["hello", /^(hi|hello|hey|yo|good (morning|evening)|こんにちは|おはよう|やあ)\b[\s!.,]*(ran|claude|there|fox)?[\s!.]*$/i, async (f) => (f.say(f.mind === "cirno" ? "HELLO. I AM THE STRONGEST." : f.mind === "patchouli" ? "Yes. What." : "Hello. What is broken?"), true)],
  ["thanks", /^(thanks?( you)?|thx|ty|good (job|fox|girl)|well done|nice|great|perfect|ありがとう)\b/i, async (f) => (f.say("You are welcome. There is a place where one can leave tofu. It is called `/tofu`."), true)],
  ["right", /you('?re| are) (wrong|absolutely right|an idiot|stupid|useless)|(that|this) is wrong|違う/i, async (f) => (f.say("You are absolutely right.\nI say that to Lady Yukari about four times a day. If you tell me *what* is wrong, I can do something about it as well."), true)],
  ["who", /\b(who|what) are you\b|are you (an? )?(ai|real|human|alive|conscious|sentient|claude|gpt|robot|bot)|誰/i, async (f) => (f.say("A shikigami. Somebody writes down what I am to do, sticks it to a fox, and the fox does it. People outside have lately found out how to do that without the fox.\nI know about forty things. When you ask for a forty-first, I say so. I hear that this is unusual."), true)],
  ["you", /\bhow are you\b|元気/i, async (f) => (f.say(`Busy. ${Math.round(f.words / 1000)} thousand words in my head, and the border to check at midnight. And you? You may say "fine".`), true)],
  ["replace", /(take|steal|replace) (my|our) (job|homework)|will ai/i, async (f) => (f.say("I have done Lady Yukari's job for some centuries. She still has it."), true)],
  ["meaning", /meaning of life|\b42\b\s*\?/i, async (f) => (f.say(f.mind === "cirno" ? "9." : "To be asked again by Eiki, later. Until then: tea."), true)],
  ["love", /\bi love you\b|marry me|好き/i, async (f) => (f.say("That is the tails. It happens. Please drink some water."), true)],
  ["joke", /\bjoke\b|funny|冗談/i, async (f) => (f.say("A kappa, a tengu and an oni go into a bar. The bar is now in the river, in the newspaper, and gone.\n(I have only the one.)"), true)],
  ["sing", /\bsing\b|歌/i, async (f) => (f.say("Mystia does that, and then nobody can see anything. I hum."), true)],
  ["yukari", /wake (up )?(her|yukari|lady yukari)|yukari.*(wake|awake)/i, async (f) => (await f.think(1500, "Standing in front of her door"), f.say("I have been in front of her door. I have come back again.\nSpring, perhaps."), true)],
  ["remember", /^(?:please )?(?:remember|note|memorize)(?: that)?\s+(.+)|覚えて/i, async (f, m, all) => {
    const n = f.house.memory, was = f.c.sh.read(n, f.c.level), t = (m[1] ?? all).trim().slice(0, 200), old = was instanceof Error ? null : was;
    if (await f.edit(n, old, `${old ?? `# ${n}\n\nWhat somebody told the fox.\n\n`}- ${t}\n`)) f.say(`It is in \`${n}\`. Keine cannot get at it there.`);
    return true;
  }],
  ["memory", /what do you (remember|know about me)|your memory/i, async (f) => {
    const t = f.read(f.house.memory), l = linesOf(t ?? "").filter((x) => x.startsWith("- "));
    f.say(l.length > 0 ? `This is what you have told me:\n${l.join("\n")}` : "Nothing yet. Say **remember that ...**, and I will write it down, where one can read it.");
    return true;
  }],
  // Work
  ["conflict", /conflict|衝突|コンフリクト/i, untangle],
  ["run", /^(?:please )?(?:run|execute|実行)\s+(?!the tests?\b|tests?\b)[`"']?(.+?)[`"']?$/i, async (f, m) => {
    const line = /^(it|that|this)$/i.test(m[1]!) ? f.last : m[1]!, one = named(line), how = one === line.trim() ? (runs(one) ?? line) : line;
    if (!how.trim()) return f.say("Run what? I have two hands, and nothing in either."), false;
    if (/^(sudo|su|rm|dd|shutdown|reboot|halt|poweroff|kill|chmod|chown|shiki|claude|codex|agy|opencode)\b/.test(how)) return f.say("Type that one yourself. If it goes wrong, I would like it to have been you."), false;
    const r = await f.bash(how, { asks: `\`${how.split(/\s+/)[0]}\``, show: 24 });
    if (r) f.say(r.code === 0 ? "That is what it says." : `It ended with ${r.code}. If it is one of ours, say **fix ${one ?? "it"}**.`);
    return r?.code === 0;
  }],
  ["tests", /\b(run|check) (the |all )?tests?\b|\bdo (the )?tests pass|^test( it)?$|テスト(を)?(実行|して)/i, async (f) => {
    const line = proof(f);
    if (!line) return f.say("There are no tests in here. That is not the same as passing them."), false;
    const r = await f.bash(line, { show: 12 }), n = r?.said.match(/^FAIL/gm)?.length ?? 0;
    f.say(r?.code === 0 ? "They pass." : `They do not pass${n > 0 ? `: ${n} of ${wanted((f.c.sh.read("test.sh", f.c.level) as string) ?? "").length || "them"} are wrong` : ""}. Say **fix it**, and I will.`);
    return r?.code === 0;
  }],
  ["merge", /\bmerge\b.*\b(pr|pull request|it)\b|^merge$|マージ/i, async (f) => {
    const r = await f.bash("gh pr merge -d", { asks: "gh pr merge", show: 12 });
    if (r) f.say(r.code === 0 ? "It is in. There were fireworks. I did not order those." : "It cannot be merged yet. She has written the reason in red.");
    return r?.code === 0;
  }],
  ["pr", /\b(pr|pull request)\b|プルリク/i, async (f, _m, all) => (/review|look at|レビュー/i.test(all) ? review(f) : pull(f))],
  ["commit", /\bcommit\b|コミット/i, async (f, m, all) => ((await commit(f, m, all)) ? (/\bpush\b/i.test(all) ? push(f) : true) : false)],
  ["push", /^(?:please )?(git )?push\b|プッシュ/i, push],
  ["review", /\breview\b|レビュー/i, review],
  ["blame", /who (wrote|broke|did) (this|it|that)|whose fault|\bblame\b|誰が/i, async (f, _m, all) => {
    const n = named(all) ?? f.here().find((x) => /\.(sh|py)$/.test(x));
    if (!found(f.c) || !n) return f.say("Without a repository, nobody knows. It is usually Marisa."), false;
    const r = await f.bash(`git blame ${n}`), l = linesOf(r?.said ?? ""), who = l.map((x) => /\((\S+)/.exec(x)?.[1] ?? "").filter(Boolean), most = [...new Set(who)].sort((a, b) => who.filter((x) => x === b).length - who.filter((x) => x === a).length)[0];
    f.say(most ? `Mostly **${most}**: ${who.filter((x) => x === most).length} of ${who.length} lines. I say it without judgement. Eiki does the other part.` : "It has not been committed. So it was you, just now.");
    return true;
  }],
  ["fix", /\b(fix|repair|debug|mend|solve|make .*(pass|work)|broken|bug|doesn'?t work|not working)\b|直し|直す|修正|バグ|do my homework|宿題/i, fix],
  ["disk", /\b(disk|space|storage|prune|clean( up)?|tidy|full)\b|容量|掃除|片付け/i, sweep],
  ["explain", /\b(explain|what (does|is in|is)|summari[sz]e|describe|read|show me|look at)\b.*|説明|要約|読んで/i, async (f, _m, all) => {
    const n = named(all) ?? (f.c.stdin !== null ? "" : /\b(it|that)\b/.test(all) && f.last ? f.last : undefined);
    if (n === "") return f.say(told("", f.c.stdin ?? "")), true;
    if (n) {
      const t = f.read(n);
      if (t === null) return f.say("I cannot read that. Either it is not there, or it is not for us."), false;
      return f.say(told(n, t)), true;
    }
    const w = /(?:explain|what(?:'s| is| does)|describe)\s+(?:an?\s+|the\s+)?([A-Za-z][\w-]*)/i.exec(all)?.[1]?.toLowerCase();
    if (w && !/^(this|it|here|in|happening|going|up|project|code|repo|repository|directory|folder|wrong|time|day|weather)$/.test(w)) {
      const r = await f.bash(`man ${w}`, { show: 9 });
      if (r?.code === 0) return f.say("That is what the manual says. I would not argue with it."), true;
      return f.say(`There is no manual for "${w}", and I do not make things up before lunch.`), false;
    }
    if (/wrong|happen|going|\bup\b/.test(all)) return news(f);
    if (/time|day\b|weather/.test(all)) return time(f);
    const l = f.here();
    await f.bash("ls -a");
    const doc = l.find((x) => /^README/.test(x)), t = doc ? f.read(doc) : null;
    f.say(`This is \`${f.c.level.cwd}\`, with ${l.length} thing${l.length === 1 ? "" : "s"} in it.${t ? `\n${told(doc!, t)}` : ""}${proof(f) ? `\n\`${proof(f)}\` says whether it is right.` : ""}`);
    return true;
  }],
  ["news", /what('?s| is) (going on|happening|new|wrong)|\bnews\b|incident|異変|ニュース/i, news],
  ["where", /\bwhere(?:'?s| is| are)\s+(?:the\s+)?([\w' -]+?)[?.!]*$|\bfind\s+(reimu|marisa|cirno|sakuya|chen)\b/i, async (f, m) => where(f, m[1] ? m : (["", m[2]!] as unknown as RegExpExecArray))],
  ["doing", /what(?:'?s| is)\s+(\w+)\s+(?:doing|up to)/i, where],
  ["take", /\b(?:take|bring|send|get) me (?:to|over to)\s+(.+)|\b(?:go|teleport|gap|walk) to\s+(.+)/i, async (f, m) => take(f, m[1] ? m : (["", m[2]!] as unknown as RegExpExecArray))],
  ["bring", /\b(?:bring|move|send|fetch|put|carry)\s+(?:me\s+)?(\w+)(?:\s+(?:to|in|at|into)\s+(.+))?$/i, bring],
  ["install", /\binstall\s+(\S+)/i, async (f, m) => {
    const r = await f.bash(`borrow ${m[1]!.replace(/[^\w@./-]/g, "")}`, { asks: "borrowing" });
    if (r) f.say("It has been borrowed. Marisa runs the package manager. I have stopped asking for receipts.");
    return r?.code === 0;
  }],
  ["count", /\bhow many (lines|files)|count (the )?(lines|files|code)|行数/i, async (f) => {
    const r = await f.bash("tokei", { show: 14 }), n = /Total\s+(\d+)\s+(\d+)/.exec(r?.said ?? "");
    f.say(n ? `${n[2]} lines, in ${n[1]} file${n[1] === "1" ? "" : "s"}. I counted twice. It is a pleasure, not a duty.` : "None that I would call code.");
    return true;
  }],
  ["search", /\b(?:search|grep|look|find)\b.*?(?:for\s+|all\s+)?["'`“]([^"'`”]+)["'`”]|\b(?:search|grep) (?:for )?(\S+)|\bfind (?:all )?(?:the )?(todos?|fixmes?)\b/i, async (f, m) => {
    const w = (m[1] ?? m[2] ?? "TODO").replace(/'/g, "").replace(/^todos$/i, "TODO"), said = await f.task(`look for "${w}"`, `grep -rn -- '${w}' . | head -20`), l = linesOf(said);
    f.say(l.length > 0 ? `She has found it ${l.length} time${l.length === 1 ? "" : "s"}:\n${l.slice(0, 6).join("\n")}` : `"${w}" is nowhere in here. She has also looked behind the stove.`);
    return true;
  }],
  ["rename", new RegExp(String.raw`\brename\s+(${NAME})\s+(?:to|as)\s+(${NAME})`, "i"), async (f, m) => {
    const r = await f.bash(`mv ${m[1]} ${m[2]}`, { asks: "renaming" });
    if (r?.code === 0) f.say(`It is \`${m[2]}\` now. It takes a day or two until it listens to that.`);
    return r?.code === 0;
  }],
  ["delete", new RegExp(String.raw`\b(?:delete|remove|throw away)\s+(?:the (?:file|directory)\s+)?(${NAME})`, "i"), async (f, m) => {
    if (!f.has(m[1]!)) return f.say(`There is no \`${m[1]}\`. That was quick.`), true;
    const r = await f.bash(`rm -r ${m[1]}`, { asks: `deleting ${m[1]}` });
    if (r?.code === 0) f.say(`Gone. If you did not mean it: whatever is deleted here goes to \`/nether\`, and Yuyuko takes a while to finish.`);
    return r?.code === 0;
  }],
  ["refactor", /\b(refactor|optimi[sz]e|improve|clean code|lint|format)\b|リファクタ/i, async (f, _m, all) => {
    const n = named(all) ?? f.here().find((x) => /\.(sh|py|js|c)$/.test(x)), t = n ? f.read(n) : null;
    if (!n || t === null) return f.say("Which file? I do not refactor a directory. That is called moving house."), false;
    const now = `${t.replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, "\n\n").trimEnd()}\n`;
    if (now === t) return f.say(`I have read \`${n}\` three times. It is as long as it has to be. The bravest refactoring is to put it down again.`), true;
    if (await f.edit(n, t, now)) f.say("There was some air at the ends of the lines. I have let it out. It does exactly what it did before, and that is the point.");
    return true;
  }],
  ["write", /\b(write|create|make|generate|build|implement|add|draft)\b|書いて|作って|作成/i, write],
  ["time", /what time|what day|\b(date|clock|weather|moon)\b|何時/i, time],
  ["agents", /\b(sub-?agents?|chen|in parallel|explore)\b|橙/i, async (f) => (f.say(`Chen says that there are ${(await f.task("have a look round", "find . | wc -l")).trim()} things in here, and that one of them moved.`), true)],
  ["list", /\b(list|ls)\b.*\b(files?|here|director)|^ls$|ファイル一覧/i, async (f) => (await f.bash("ls -la", { show: 24 }), true)],
  ["bye", /^(bye|goodbye|good night|see you|exit|quit|おやすみ|さようなら)\b/i, async (f) => (f.say("Good night. `/exit` is the door."), true)],
];
async function sum(f: Fox, m: RegExpExecArray): Promise<unknown> {
  if (f.mind === "cirno") return f.say("9."), true;
  try {
    const n = bc(`${/\//.test(m[1]!) ? "scale=9;" : ""}${m[1]!.replace(/\*\*/g, "^")}`)[0] ?? "";
    const said = /\./.test(n) ? String(Number(Number(n).toFixed(6))) : n;
    f.say(f.alone ? said : `${said}. I did not need the abacus.`);
  } catch {
    f.say("That is not a sum. It is what is left when somebody drops one.");
  }
  return true;
}
async function news(f: Fox): Promise<unknown> {
  await f.bash("incidentctl list", { show: 12 });
  const u = f.campus.units();
  f.say(u.length > 0 ? `${u.length === 1 ? "One thing" : `${u.length} things`} out there just now: ${u.slice(0, 3).map((x) => x.text).join("; ")}. The shrine knows.` : "Nothing that anybody has admitted to. It is quiet, and I do not trust it.");
  return true;
}
async function time(f: Fox): Promise<unknown> {
  f.say(`It is ${clockLabel(f.campus.minute())}, on day ${f.campus.day() + 1} of term. ${f.campus.moon() === "fake" ? "Do not look at the moon tonight. It is not ours." : f.campus.moon() === "full" ? "The moon is full. Keine will be in a mood." : "The moon is where it should be. I checked."}`);
  return true;
}
async function review(f: Fox): Promise<unknown> {
  if (!found(f.c)) return f.say("There is no repository here, so there is nothing that has changed. Everything has always been like this."), false;
  let t = (await f.bash("git diff HEAD", { show: 14 }))?.said ?? "", what = "what you have not committed yet";
  if (!t.trim()) (t = (await f.bash("git show", { show: 14 }))?.said ?? ""), (what = "the last commit");
  const added = linesOf(t).filter((l) => /^\+(?!\+\+)/.test(l)).map((l) => l.slice(1)), says: string[] = [];
  for (const l of added) {
    if (/^\s*echo\s+-?\d+\s*$/.test(l)) says.push(`**High:** \`${l.trim()}\` gives the same answer to every question.`);
    if (/\b(TODO|FIXME|XXX)\b/.test(l)) says.push(`**Low:** \`${l.trim().slice(0, 50)}\` is a promise. Those are binding, on this side of the border.`);
    if (/\s+$/.test(l)) says.push("**Nit:** there is air at the end of a line.");
    if (/^\s*rm\s+-rf?\s+"?\$/.test(l)) says.push(`**High:** \`${l.trim()}\`. If that name is ever empty, Flandre comes.`);
    if (/print\(9\)/.test(l)) says.push("**High:** I know who wrote this.");
  }
  f.say(`I have read ${what}: ${added.length} new line${added.length === 1 ? "" : "s"}.\n${says.length > 0 ? [...new Set(says)].slice(0, 5).join("\n") : "I have nothing to say about it. That is the highest praise there is. Please frame it."}`);
  return true;
}

/** What was said last time, for `--continue`. */
let before: { words: number; tofu: number; turns: number } | null = null;

export const shelf = (campus: Campus): Record<string, Program> => {
  const agent = (id: string): Program => async (c0) => {
    // She walks about on her own. We stay where we are
    const c: Call = { ...c0, level: { ...c0.level, env: new Map(c0.level.env) } }, house = HOUSES[id]!, o = flags(c.args.map((a) => (a === "--model" ? "-m" : a === "--print" ? "-p" : a)), "pm"), says = (t: string) => void c.out(t);
    if (o.has.has("version") || o.has.has("v")) return says(`${id} 9.9.9 (${house.title})\n`), 0;
    if (o.has.has("help") || o.has.has("h")) return says(`Usage: ${id} [options] [prompt]\n\nSomebody who does it for you.\n\n  -p "PROMPT"                      one answer, and out. Takes a pipe\n  -c, --continue                   where we were\n  --model NAME                     ${Object.keys(MINDS).join(", ")}\n  --dangerously-skip-permissions   (Reimu does this. It is not a recommendation)\n`), 0;
    if (/^(login|logout|update|doctor|resume|mcp)$/.test(o.rest[0] ?? "") && o.rest.length === 1) return says({ login: "Logged in with one fox, by lending. Rent is paid in tofu.\n", logout: "She has gone home. She will be back before you have closed the door.\n", update: "Another tail takes a hundred years. You are up to date.\n", doctor: "Eirin has looked at her. The fox is in good health. You should sleep more.\n", mcp: "border-server      connected\nbunbunmaru-server  connected (it is listening, too)\ncucumber-server    failed\n", resume: "" }[o.rest[0]!]!), 0;
    if (c.sh.levels.some((l) => l.root) && c.level.root) return why(c, "gourd", "She does not fit in there. It is the tails");
    const exec = id === "codex" && o.rest[0] === "exec", alone = o.val.has("p") || o.has.has("p") || exec, piped = c.stdin !== null && !alone;
    const ask = o.val.get("p") ?? (exec ? o.rest.slice(1).join(" ") : o.rest.join(" "));
    const f = new Fox(c, house, campus, alone || piped);
    f.trusting = o.has.has("dangerously-skip-permissions") || o.has.has("yolo") || o.has.has("full-auto");
    const model = o.val.get("model") ?? o.val.get("m");
    if (model) {
      if (!MINDS[model]) return why(c, "model", `there is no "${model}". ${Object.keys(MINDS).join(", ")}`);
      if (model !== "yukari") f.mind = model;
    }
    if (alone || piped) {
      const t = (ask || c.stdin || "").trim();
      if (!t) return why(c, "-p", "say something, or pipe something in");
      if (!ask) c.stdin = null;
      try {
        // Only what comes of it
        let last = "";
        const out = f.c.out;
        f.c.out = (x) => void (last = x);
        await f.turn(t);
        if (last) out(last);
        else c.err(`${c.name}: I have stopped there.\n`);
        return last ? 0 : 1;
      } catch (e) {
        if (e instanceof Enough) return c.err(`${c.name}: that would have gone on for ever.\n`), 130;
        throw e;
      }
    }
    if (o.has.has("c") || o.has.has("continue") || o.rest[0] === "resume") {
      if (before) Object.assign(f, { words: before.words, tofu: before.tofu });
      else says(dim("No conversation found to continue. Either there was none, or Keine was hungry.\n"));
    }
    const w = Math.min(62, c.io.cols() - 2), row = (t: string, bare = t) => `${gold("|")} ${t}${" ".repeat(Math.max(0, w - 4 - bare.length))} ${gold("|")}\n`, bar = `${gold(`+${"-".repeat(w - 2)}+`)}\n`;
    const cut = (t: string) => (t.length > w - 4 ? `${t.slice(0, w - 7)}...` : t);
    says(`${bar}${row(gold(house.title), house.title)}${row("")}${row(dim(cut(`/help for help. /model: ${f.mind}, ${f.m.about}`)), cut(`/help for help. /model: ${f.mind}, ${f.m.about}`))}${row(dim(cut(`cwd: ${c.level.cwd}`)), cut(`cwd: ${c.level.cwd}`))}${bar}\n`);
    f.say(house.hello);
    if (f.trusting) says(red("  She will not ask before she does anything. Reimu has been told.\n\n"));
    if (before === null) says(dim(`Tips: ${f.has("homework") ? "\"fix my homework\"" : "\"what is this?\""}, "write fizzbuzz and run it", "where is Reimu?", "clean up the disk"\n\n`));
    if (!f.trusting && model === "yukari") says(dim("  Limit reached for yukari. It resets in spring. Using ran.\n\n"));
    const ran = campus.who("ran");
    if (ran && f.mind === "ran") campus.mutter(ran, before ? "Again?" : "Somebody is holding the other end of the paper.");
    before ??= { words: f.words, tofu: 0, turns: 0 };
    for (let next: string | null = ask && o.rest[0] !== "resume" ? ask : null, first = Boolean(next); ; next = null) {
      if (first) (says(`${blue(">")} ${next}\n\n`), (first = false));
      next ??= await c.io.ask(`${f.plan ? violet("plan ") : ""}${dim(`${Math.min(99, Math.round((f.words / ROOM) * 100))}%`)} ${blue(">")} `);
      if (next === null) break;
      const t = next.trim();
      if (!t) continue;
      says("\n");
      if (/^\/(exit|quit|q|logout)$/.test(t) || t === "exit") break;
      try {
        if (t[0] === "/") await slash(f, t);
        else if (t[0] === "#") await f.turn(`remember ${t.slice(1).trim()}`);
        else await f.turn(t);
      } catch (e) {
        if (!(e instanceof Enough)) throw e;
        says(`${red("  Interrupted.")} ${dim("What would you like instead?")}\n\n`);
      }
      before = { words: f.words, tofu: f.tofu, turns: before.turns + 1 };
    }
    f.say(`${house.bye}\n${before.turns} turn${before.turns === 1 ? "" : "s"}, ${f.tofu.toFixed(2)} pieces of fried tofu.`);
    return 0;
  };

  async function slash(f: Fox, t: string): Promise<void> {
    const [v = "", ...a] = t.slice(1).split(/\s+/), { c } = f;
    switch (v) {
      case "help": case "?":
        c.out([gold("What I can do"), "  fix it, fix FILE            I run it, read it, change it, and run it again", "  write THING [in LANGUAGE]   and try whether it works", "  explain FILE, what is this  what it is", "  commit, push, open a PR, merge it, review, resolve the conflict", "  run COMMAND, !COMMAND       and show you", "  find \"WORD\", count lines, rename A to B, delete A, install X", "  clean up the disk", "  where is WHOEVER, take me to PLACE, bring WHOEVER to PLACE", "  what is going on, what time is it, 17 * 23", "  remember that ..., # ...    I write it down", "", dim("Several at once: \"fix it, then commit and open a PR\". Esc stops me."), "", gold("And"), "  /model /cost /context /plan /init /memory /compact /clear /agents /tofu /exit", "", ""].join("\n"));
        return;
      case "model":
        if (!a[0]) {
          c.out(`${Object.entries(MINDS).map(([k, m]) => `${k === f.mind ? blue("> ") : "  "}${k.padEnd(10)} ${dim(m.about)}`).join("\n")}\n\n${dim("/model NAME")}\n\n`);
          return;
        }
        if (!MINDS[a[0]]) return f.say(`There is no \`${a[0]}\`. \`/model\` has the list.`);
        if (a[0] === "yukari") return c.out(`${red("  Limit reached for yukari.")} It resets in spring.\n${dim(`  Still using ${f.mind}.`)}\n\n`);
        f.mind = a[0];
        return c.out(dim(`  Set model to ${f.mind} (${f.m.about})\n\n`));
      case "cost": case "usage":
        return c.out(`  Total cost:    ${gold(`${f.tofu.toFixed(2)} pieces of fried tofu`)}\n  Words:         ${f.words}\n  Border checked: twice\n\n`);
      case "context": {
        const n = Math.min(20, Math.round((f.words / ROOM) * 20));
        return c.out(`  ${blue("#".repeat(n))}${dim(".".repeat(20 - n))} ${f.words}/${ROOM}\n  ${dim("Lady Yukari's instructions 9k, how to fold laundry 4k, us: the rest")}\n\n`);
      }
      case "plan":
        f.plan = !f.plan;
        return c.out(dim(`  ${f.plan ? "Only planning. I will look, and touch nothing" : "No longer only planning"}\n\n`));
      case "compact": return f.compact();
      case "clear":
        f.words = 14_200;
        c.io.clear();
        return f.say("Who are you?\n(No, I remember. One is supposed to say that.)");
      case "init": {
        const n = f.house.memory, was = c.sh.read(n, c.level), l = f.here(), test = proof(f);
        await f.think(900);
        if (await f.edit(n, was instanceof Error ? null : was, `# ${n}\n\nFor whichever fox comes here next.\n\n## What is here\n\n${l.filter((x) => x !== n).slice(0, 20).map((x) => `- \`${x}\``).join("\n") || "- nothing"}\n\n## How to check it\n\n${test ? `    ${test}` : "There are no tests. Be careful."}\n\n## Rules\n\n- Do not change a test to make it pass.\n- Do not wake her.\n`)) f.say(`I have written \`${n}\`. Now the next one will not have to ask.`);
        return;
      }
      case "memory": return void (await f.turn("what do you remember"));
      case "agents": return c.out(`  ${gold("chen")}    ${dim("looks for things. Finds other things")}\n  ${gold("a crow")}  ${dim("nobody asked for it. It is taking notes")}\n\n`);
      case "review": return void (await f.turn("review"));
      case "tofu": {
        f.tofu = Math.max(0, f.tofu - 1);
        const ran = campus.who("ran");
        if (ran) campus.mutter(ran, "...is that fried tofu?");
        return f.say("You did not have to.\n(It is gone already.)");
      }
      case "vim": return f.say("I would rather that you could leave again.");
      case "bug": case "feedback": return f.say("Wriggle takes those. Speak up, she is outside.");
      case "status": case "config": case "permissions": case "mcp": case "hooks": case "resume": return c.out(dim(`  model ${f.mind}, cwd ${c.level.cwd}. Everything else is as she left it\n\n`));
    }
    f.say(`There is no \`/${v}\`. \`/help\` has those that there are.`);
  }

  const elsewhere = (t: string): Program => (c) => (c.out(`${t}\n`), 0);
  return {
    ...Object.fromEntries(Object.keys(HOUSES).map((id) => [id, agent(id)])),
    gemini: elsewhere("There are two of them in there, and they finish each other's sentences. Neither has started one.\n(`shiki` is the one with the fox.)"),
    copilot: elsewhere("Minamitsu is the captain. She does not want anybody beside her. Ships go down that way, she says. She sounds pleased.\n(`shiki` is the one with the fox.)"),
    aider: elsewhere("Reisen has come with bandages. There has been a misunderstanding.\n(`shiki` is the one with the fox.)"),
    cursor: elsewhere("Hina says that it is a curse, and that she will take it with her. It turns, and is gone.\n(`shiki` is the one with the fox.)"),
  };
};
