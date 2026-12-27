/** Five days a year (`turn.ts`). Computers count, and so they are the last to be surprised, and the first to be wrong. */
import { found } from "./repo";
import type { Campus } from "./campus";
import { dir, type File, file, join } from "./files";
import { clockLabel, dim, gold, green, red, violet } from "./say";
import type { Call, Program } from "./shell";
import { packed } from "./wrapped";

const no = (c: Call, text: string, code = 1): number => (c.err(`${c.name}: ${text}\n`), code);
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const two = (n: number): string => String(n).padStart(2, "0");
/** She keeps a few in her apron. */
const LEAP_MS = 9000;

const WORRIES = ["homework (due)", "homework (overdue)", "was that wave meant for me", "left the rice cooker on", "said \"you too\" to the waiter", "library books, nine", "pudding, whose", "is that a new noise", "everybody else seems to know", "the thing from four years ago", "the thing from four years ago, again", "did I lock it"];
const MONTH_FILES: Record<string, string> = {
  "01-january": "Resolutions: (see 12-december, they are the same ones)\n", "02-february": "beans\n", "03-march": "(it was borrowed)\n", "04-april": "Somebody new sat down in the third row. They were afraid of the ducks.\n",
  "05-may": "nothing happened. It was lovely\n", "06-june": "rain. Kero.\n", "07-july": "wishes on bamboo, 1 set. Not yet processed\n", "08-august": "A watermelon was split. It was a jizo's hat\n",
  "09-september": "9\n", "10-october": "all the gods were away and nobody noticed for nine days\n", "11-november": "leaves: 1 heap (Aki, Aki, Reimu's broom)\n", "12-december": "a turtle with a beard\n(this file is still being written)\n",
};

/** What there is in a home directory just now. */
export function yearFiles(campus: Campus): Record<string, File> {
  const t = campus.turn();
  if (!t) return {};
  return {
    [`${t.year - 1}.tar`]: packed(String(t.year - 1), "", Object.fromEntries(Object.entries(MONTH_FILES).map(([k, v]) => [k, file(v, "student")]))),
    [String(t.year)]: { ...dir(() => new Map(Object.entries((campus.turn()?.left ?? 0) > 0 ? {} : { README: file("This directory intentionally left blank.\nIt is for you to fill in.\n", "student") })), "student"), chmod: () => "Read-only until midnight. Everybody tries" },
  };
}

/** `/var/log/worries`: a hundred and eight, the way `logrotate` leaves them. */
export const worries = (): File => dir(Object.fromEntries(Array.from({ length: 108 }, (_, i) => [`worry.${i + 1}`, file(`${WORRIES[(i * 5) % WORRIES.length]}\n`, "student")])), "student");

export function turning(campus: Campus, out: Map<string, Program>): void {
  let y2k = false, lay = false;
  const now = (): { left: number; year: number } => campus.turn() ?? { left: 0, year: 0 };
  /** As before, unless it is about this. */
  const over = (name: string, mine: (c: Call, was: Program) => ReturnType<Program> | "was") => {
    const was = out.get(name) ?? out.get("?")!;
    out.set(name, (c) => {
      const r = campus.turn() ? mine(c, was) : "was";
      return r === "was" ? was(c) : r;
    });
  };
  const wall = (): string => {
    const { left, year } = now();
    if (y2k) return `Sat Jan  1 00:00:${two(new Date().getSeconds())} GST 19${year - 1900}`;
    if (left <= 0 && left > -LEAP_MS) return `${DAYS[new Date(year - 1, 11, 31).getDay()]} Dec 31 23:59:60 GST ${year - 1}   ${dim("(Sakuya has put one in. She does that)")}`;
    // The turn may have been brought forward
    const d = new Date(new Date(year, 0, 1).getTime() - left);
    return `${DAYS[d.getDay()]} ${MONTHS[d.getMonth()]} ${String(d.getDate()).padStart(2)} ${two(d.getHours())}:${two(d.getMinutes())}:${two(d.getSeconds())} GST ${d.getFullYear()}`;
  };

  over("date", (c) => {
    const i = c.args.findIndex((a) => /^(-s|--set)/.test(a)), set = i < 0 ? "" : `${c.args[i]!.replace(/^(-s|--set=?)/, "")} ${c.args.slice(i + 1).join(" ")}`.trim(), { year, left } = now();
    if (i < 0) return c.args.length > 0 ? "was" : c.out(`Day ${campus.day() + 1} of term, ${clockLabel(campus.minute())} GST (Gensokyo Standard Tea)\nOn the wall: ${wall()}\n`);
    const on = Number(/\b(\d{4})\b/.exec(set)?.[1] ?? 0);
    if (!on || c.level.user !== "root" || c.level.root) return "was";
    if (on === 1999 || on === 2000) {
      y2k = !y2k;
      campus.shake();
      return c.out(y2k ? `Sat Jan  1 00:00:00 GST 19${year - 1900}\n${dim("(Nitori wrote this in 1974. Two digits were plenty.)")}\nAll cucumbers are 1${String(year).slice(1, 3)} years past their date. The rice cooker thinks it is an abacus. Nothing else has noticed.\n` : `${wall()}\n(That is better. The rice cooker says sorry.)\n`);
    }
    if (on >= year && left > 0) return no(c, `${on}: one does not push in. There is a queue, and it is for noodles`);
    if (on < year) return no(c, `${on}: Keine has eaten that one`);
    return c.out(`It is ${year} already. You may stop.\n`);
  });

  over("cal", (c) => {
    const { year, left } = now(), jan = left <= 0, first = new Date(year - (jan ? 0 : 1), jan ? 0 : 11, 1).getDay(), today = jan ? 1 + Math.floor(-left / 86_400_000) : 31 - Math.floor(left / 86_400_000);
    const cell = (n: number) => (n < 1 || n > 31 ? "   " : ` ${n === today ? red(String(n).padStart(2)) : n < today ? dim(jan ? String(n).padStart(2) : " x") : String(n).padStart(2)}`);
    c.out(`      ${jan ? "睦月 / First Month" : "師走 / Twelfth Month"}, ${year - (jan ? 0 : 1)}\n Su Mo Tu We Th Fr Sa\n${[0, 1, 2, 3, 4, 5].map((w) => Array.from({ length: 7 }, (_, d) => cell(w * 7 + d + 1 - first)).join("")).filter((l) => l.trim()).join("\n")}\n     ${dim(jan ? "(Nothing has been spilt on it yet.)" : "(They used up nearly all of it.)")}\n`);
  });

  over("uptime", (c) => c.out(` ${clockLabel(campus.minute())}  up since the barrier went up (1885),  ${now().year - 1885 - (now().left > 0 ? 1 : 0)} years, none of them restarted,  load average: soba, soba, soba\n`));

  over("nice", (c) => (c.args.length > 0 ? "was" : (c.out(`${gold("NICE  WHO           WHY")}\n${green("  20  reimu       ")}  ${dim("it is New Year. She swept, she smiled, and there is sweet sake. The box is next to it")}\n${green("  19  everybody   ")}  ${dim("has bought noodles for somebody")}\n${red(" -20  the pot     ")}  ${dim("is empty")}\n${dim("(good until the 3rd)")}\n`), 0)));

  over("sleep", (c) => {
    if (!/^(until|til|--until)$/.test(c.args[0] ?? "") || !/^(midnight|00:00|0:00|\d{4})$/.test(c.args[1] ?? "")) return "was";
    if (now().left <= 0) return no(c, "you have slept through it. It was good. There were fireworks");
    return c.run(["countdown"]);
  });

  out.set("countdown", async (c) => {
    if (!campus.turn()) return no(c, "to what?");
    for (let i = 0; i < 7200 && now().left > 0; i++) {
      const s = Math.ceil(now().left / 1000), h = Math.floor(s / 3600);
      if (!c.tty) return c.out(`${s}\n`), 0;
      c.io.clear();
      await c.run(["figlet", s <= 60 ? String(s) : `${h > 0 ? `${h}:` : ""}${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`]);
      c.out(dim(s <= 10 ? "Aloud, please.\n" : s <= 60 ? "You could go outside. You could count with somebody.\n" : "until the year is over. (Ctrl-C to let it do that by itself)\n"));
      await c.io.sleep(Math.max(60, Math.min(1000, now().left % 1000 || 1000)));
    }
    if (c.tty) c.io.clear();
    await c.run(["figlet", String(now().year)]);
    c.out("Happy New Year. You spent the turn of it in a terminal. So did we.\n  -- N.\n");
    campus.fireworks(3);
    return 0;
  });

  // Whoever cannot be there in person
  out.set("at", (c) => {
    if (!campus.turn()) return no(c, "Garbled time. Sakuya has it");
    const when = c.args.filter((a) => !a.startsWith("-")).join(" "), text = (c.stdin ?? "").trim(), { left } = now();
    if (!/^(midnight|00:00|0:00)$/.test(when)) return no(c, "Garbled time. The only one anybody wants tonight is 'midnight'");
    if (!text) return no(c, "and do what? For example: echo hello | at midnight");
    if (left <= 0) return no(c, "refusing to create job destined in the past");
    if (left > 2 ** 31 - 1 || lay) return no(c, "there is one in there already, and it is asleep");
    lay = true;
    c.err(`job 108 at ${wall()}\n`);
    setTimeout(() => {
      lay = false;
      const me = campus.who("me");
      if (me) campus.mutter(me, text.replace(/\x1b\[\d+m/g, "").replace(/^echo\s+/, ""));
    }, left + 400);
    return 0;
  });

  const clocks: Program = (c) => {
    const to = c.args.filter((a) => !a.startsWith("-")).pop() ?? "";
    if (/moon|eirin|kaguya/.test(to)) return no(c, "moon: no eclipse, no server suitable for synchronisation found. Kaguya answers, but only with \"now\"");
    if (/sakuya|mansion/.test(to)) return c.out("adjust time server sakuya offset -9.000000 sec\n(She has moved your chair as well.)\n"), 0;
    c.out(`     remote      refid   st  when  poll  offset\n${["*sakuya        .STOP.   0     -     1   +0.000", "+keine         .BELL.   1    45    45   +0.200", "-meiling       .NAP.    9   7 h     -  -25200.", "-kaguya        .INF.   16     -     -     inf", "xcirno         .9.      9     9     9   +9.999", " reimu         .TEA.    2     ?     ?   when it is ready"].join("\n")}\n${dim("(x: falseticker. She is very sure, though.)")}\n`);
    return 0;
  };
  for (const n of ["ntpdate", "ntpq", "chronyc", "timedatectl"]) over(n, (c) => clocks(c));

  // `systemctl` is another name for it
  over("incidentctl", (c) => {
    if (!c.args.some((a) => /^(\d{4}|year)(\.service)?$/.test(a))) return "was";
    const { year, left } = now(), v = c.args.find((a) => !a.startsWith("-"))!, old = `${year - 1}.service`, over_ = left <= 0;
    if (v === "status") return c.out(`${(over_ ? dim : green)("(o)")} ${over_ ? `${year}.service - A New One` : `${old} - This One`}\n     Active: ${green("active (running)")} since Jan 1 00:00:00\n   Main PID: 1 (yukari, asleep)\n      Tasks: ${over_ ? "none yet" : "12 (11 finished)"}\n     Memory: Akyuu\n${over_ ? "" : `\n${dim(`${old}: Scheduled for stop at midnight. No restart policy.`)}\n`}`), 0;
    if (v === "restart") return no(c, `Job for ${old} failed: once was enough. See 'journalctl -xe', or a friend`);
    if (v === "stop") return over_ ? no(c, `Unit ${old} not loaded. It is a memory now`) : no(c, `${old}: it stops by itself, if one waits`);
    if (v === "start") return over_ ? (c.out(`${year}.service: already running. Run after it!\n`), 0) : no(c, `${year}.service: condition check resulted in midnight being skipped. Not yet`);
    if (v === "enable") return c.out("Created symlink you -> somebody-who-gets-up-early.\n(removed again on Jan 4)\n"), 0;
    return no(c, `Unknown operation ${v}. Try incidentctl, that one is real`);
  });

  over("git", (c) => {
    if (found(c)) return "was";
    const { year, left } = now(), [v, ...rest] = c.args, m = /(?:-a?m|--message)[ =]?(.*)/.exec(rest.join(" "))?.[1];
    if (v === "commit" && m && /new year/i.test(m)) {
      if (left > 0) return no(c, `pre-commit hook: it is still ${year - 1}. (Keine wrote the hook.)`);
      campus.fireworks(1);
      return c.out(`[main ${(year * 7919).toString(16)}] ${m.replace(/["']/g, "")}\n 1 planet changed, 1 insertion(+), 1 deletion(-)\n`), 0;
    }
    if (v === "push") return no(c, "change freeze until Jan 4. Not even Marisa. ESPECIALLY not Marisa");
    if (v === "tag") return c.out(`${year - 1}   ${dim("(annotated: \"good enough\")")}\n${left > 0 ? "" : `${year}-rc1\n`}`), 0;
    if (v === "merge" && rest[0] === String(year)) return no(c, `CONFLICT (content): both modified: you\nAutomatic merge failed; sleep on it and then commit the result`);
    if (v === "rebase") return no(c, `cannot rebase onto ${year - 1}: you may look at it, but you cannot stand on it`);
    if (v === "revert" || v === "reset") return no(c, "Kaguya is the only one who can do that, and she says it was not worth it");
    return "was";
  });

  over("rm", (c, was) => {
    const { year, left } = now(), old = `/home/student/${year - 1}.tar`;
    if (!c.args.some((a) => !a.startsWith("-") && join(c.level.cwd, a) === old)) return "was";
    if (left > 0) return no(c, `cannot remove '${year - 1}.tar': Device or resource busy (saki has the reins; see fuser)`);
    c.out(dim("Are you sure? (You did not type -i. It is asking anyway.)\n"));
    return Promise.resolve(c.io.ask("rm: remove a whole year? ")).then((a) => (/^y/i.test(a?.trim() ?? "") ? was(c) : (c.out("Good. One keeps those.\n"), 1)));
  });

  over("fuser", (c) => (c.out(`${c.args.filter((a) => !a.startsWith("-"))[0] ?? "."}:  ${now().left > 0 ? "saki(2026)  galloping" : "nobody. It is quiet in there"}\n`), 0));

  over("logrotate", async (c) => {
    if (now().left > 0) return no(c, "/var/log/worries: 108 files, will be rotated at midnight. There is a bell for it");
    const f = c.sh.at("/var/log/worries", c.level);
    if (typeof f === "string" || !(f.kids instanceof Map) || f.kids.size === 0) return no(c, "/var/log/worries: empty. Leave it like that for a day or two");
    const n = f.kids.size;
    for (let i = n; i > 0; i -= 9) {
      c.out(`${dim("gong")}  worry.${i} -> worry.${i}.gz -> /dev/null\n`);
      await c.io.sleep(160);
    }
    f.kids.clear();
    campus.fireworks(2);
    c.out(`${n} rotated out. New ones will be created with mode 0600, by you, by Tuesday.\n`);
    return 0;
  });

  over("diff", (c) => (c.args.join(" ").replace(/\.tar|\//g, "") === `${now().year - 1} ${now().year}` ? (c.out(`1c1\n< you\n---\n> you, but with a new toothbrush\n`), 1) : "was"));

  over("make", (c) => (/^resolutions?$/.test(c.args[0] ?? "") ? (c.out(`cp ../${now().year - 2}/resolutions ./resolutions\nmake: 'resolutions' is up to date. It has been since you were twelve.\n`), 0) : "was"));

  over("cowsay", (c, was) => {
    let text = "";
    const r = was({ ...c, out: (t) => void (text += t) });
    // The cow has had its year, and so has the rabbit
    c.out(text.replace(/\n {4}\\ {3}\(\\ \(\\[\s\S]*$/, `\n    \\   ${gold("@")}__${gold("@")}  ,-~~~-.\n     \\  (oo)_(       )\n        (__) '-~|~|~-'    ${dim("(a sheep. It is their year. It has been practising)")}\n`));
    return r;
  });

  over("last", (c) => (c.out(`you      tty1   the first       still here\nkoishi   tty2   the second      (no record of this)\ncirno    tty9   the strongest   still first\n\nwtmp begins with a border, ${violet("1885")}\n`), 0));
}
