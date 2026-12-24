/** The glass in front of the terminal (`window.ts`): a line to type in, green letters, and the campus going on behind it. */
import { HOUSES } from "../../shared/houses";
import { fakeMoonOn } from "../../shared/imperishable";
import { moonNight } from "../../shared/eaten";
import { springAt } from "../../shared/spring";
import { Answer, byLook, Hand } from "../../shared/hands";
import { Quake } from "../../shared/quake";
import { Tty } from "../../shared/tty";
import type { OutingLender } from "../outings";
import { playSfx } from "../sfx";
import type { Campus, Person, Somebody } from "./campus";
import { file, kidsOf, look, textOf } from "./files";
import { pidOf, waiting } from "./pids";
import { programs } from "./programs";
import { clockLabel, dim, gold, green } from "./say";
import { type Io, Shell, Stop } from "./shell";
import { disk } from "./world";

const STYLE = `
#tty { position: fixed; left: calc(14px + var(--safe-l)); bottom: calc(58px + var(--safe-b)); z-index: 24; width: min(660px, calc(50vw - 52px)); height: min(46vh, 430px); display: none; flex-direction: column; background: #06140c; color: #7dffa8; border: 9px solid #8d9a86; border-top-width: 25px; border-radius: 9px 9px 13px 13px; box-shadow: 0 0 0 1px #20301f, 0 7px 0 #4d5a49, 0 0 42px rgba(70, 255, 140, 0.16); font: 13px/1.42 ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace; }
#tty.on { display: flex; }
#tty::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: repeating-linear-gradient(to bottom, rgba(0, 0, 0, 0.2) 0 1px, transparent 1px 3px), radial-gradient(ellipse at 50% 50%, transparent 62%, rgba(0, 0, 0, 0.42)); }
#tty > b { position: absolute; left: 4px; top: -22px; font: 600 13px/19px var(--serif); color: #1f2a1d; letter-spacing: 0.04em; }
#tty > button { position: absolute; right: -4px; top: -25px; width: 30px; height: 25px; border: 0; background: none; color: #1f2a1d; font: 600 15px/1 var(--serif); cursor: pointer; }
#tty .glass { flex: 1; min-height: 0; overflow: auto; overscroll-behavior: contain; padding: 8px 10px 10px; text-shadow: 0 0 5px rgba(80, 255, 150, 0.45); scrollbar-width: thin; scrollbar-color: #2c6b45 transparent; cursor: text; touch-action: pan-y; user-select: text; -webkit-user-select: text; }
#tty .glass div { white-space: pre-wrap; overflow-wrap: anywhere; min-height: 1.42em; }
#tty label { display: flex; }
#tty label span { white-space: pre; flex: none; max-width: 70%; overflow: hidden; }
#tty input { flex: 1; min-width: 40px; border: 0; padding: 0; margin: 0; outline: 0; background: none; color: inherit; font: inherit; caret-color: #b9ffd0; text-shadow: inherit; }
#tty input.hush { color: transparent; text-shadow: none; }
#tty.taken input { visibility: hidden; }
#tty .c31 { color: #ff8272; } #tty .c32 { color: #c9ffd9; } #tty .c33 { color: #ffd98a; } #tty .c34 { color: #8cc9ff; } #tty .c35 { color: #d7a6ff; } #tty .c90 { color: #4fa873; } #tty .c7 { background: #7dffa8; color: #06140c; text-shadow: none; }
#tty .keys { display: none; gap: 4px; padding: 5px 6px; background: #14241a; }
#tty .keys button { flex: 1; min-height: 38px; border: 1px solid #2c6b45; border-radius: 3px; background: #0c1c13; color: #7dffa8; font: inherit; touch-action: manipulation; }
@media (pointer: coarse) { #tty .keys { display: flex; } #tty input { font-size: 16px; } }
@media (max-width: 1000px) { #tty { width: min(660px, calc(100vw - 28px)); height: 34vh; } }
@media (max-width: 640px) { #tty { left: 6px; top: calc(76px + var(--safe-t)); bottom: auto; width: calc(100vw - 12px); height: 34dvh; font-size: 12px; border-width: 23px 5px 5px; } #tty > button { width: 44px; } }
`;
const LINES = 600;
const SAID_AGAIN_MS = 4000;
const SKY_MS = 90_000;

/** What some of them are doing whatever they are doing. */
const HABIT: Readonly<Record<string, string>> = {
  meiling: "guarding the gate, eyes closed", yukari: "init. asleep", patchouli: "reading, not moving", sakuya: "already finished", cirno: "being the strongest", yuyuko: "looking for lunch", suwako: "sitting like a frog",
  kaguya: "not having gone outside", mokou: "looking for Kaguya", rinnosuke: "minding the shop, wherever it is", nitori: "not looking at your screen", aya: "writing this down", akyuu: "remembering", ran: "doing the sums for two",
  reimu: "sweeping, or about to", marisa: "borrowing something", keine: "correcting history", eirin: "measuring a dose", remilia: "waiting for sunset", flandre: "looking for something that does not break", alice: "sewing, seven threads", youmu: "cutting things in half", reisen: "carrying the medicine",
  sanae: "advertising a god", kosuzu: "reading what she should not", mystia: "singing, frying", chen: "up a tree", wriggle: "counting cicadas",
};

const ENDINGS = ["ls /home/koishi", "cat /home/koishi/hello", "cd /home/koishi", "who is behind you", "echo hello", "mv me closer", "man koishi", "gap somewhere nice", "ps | grep me"];
const TAILS = [" (are you still there?)", " # that is a nice thing to type", " && look behind you", " please", " # I like this part", " | hug"];

const slug = (s: string): string => s.toLowerCase().replace(/['()]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export class Window {
  private readonly root = document.createElement("div");
  private readonly glass = document.createElement("div");
  private readonly prompt = document.createElement("span");
  private readonly input = document.createElement("input");
  private readonly shell: Shell;
  private line: HTMLElement | null = null;
  private paint = "";
  private busy = false;
  private stop = false;
  private wake: (() => void) | null = null;
  private answer: ((t: string | null) => void) | null = null;
  private back = 0;
  private draft = "";
  private tabbed = "";
  private seek = "";
  private hour = -1;
  private skyUntil = 0;
  private readonly bell: { script: () => string; root: Shell["root"] };

  constructor(private readonly l: OutingLender, private readonly typing: () => Iterable<number>) {
    const style = document.createElement("style");
    style.textContent = STYLE;
    document.head.append(style);
    const { root, glass, prompt, input } = this;
    root.id = "tty";
    root.setAttribute("role", "region");
    root.setAttribute("aria-label", "Terminal");
    const name = document.createElement("b");
    name.textContent = "kappa-tty";
    const shut = document.createElement("button");
    shut.type = "button";
    shut.textContent = "×";
    shut.setAttribute("aria-label", "Close the terminal");
    shut.onclick = () => this.hide();
    glass.className = "glass";
    glass.setAttribute("aria-live", "polite");
    for (const [k, v] of Object.entries({ autocomplete: "off", autocapitalize: "off", autocorrect: "off", spellcheck: "false", enterkeyhint: "send", "aria-label": "Command", "data-1p-ignore": "", "data-lpignore": "true" })) input.setAttribute(k, v);
    const label = document.createElement("label");
    label.append(prompt, input);
    glass.append(label);
    const keys = document.createElement("div");
    keys.className = "keys";
    for (const [text, f] of [["Tab", () => this.tab()], ["↑", () => this.older(1)], ["↓", () => this.older(-1)], ["|", () => this.type("|")], ["/", () => this.type("/")], ["-", () => this.type("-")], ["^C", () => this.interrupt()]] as Array<[string, () => void]>) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = text;
      // The keyboard on the screen stays where it is
      b.onpointerdown = (e) => {
        e.preventDefault();
        f();
      };
      keys.append(b);
    }
    root.append(name, shut, glass, keys);
    document.body.append(root);

    // Nothing that is typed here walks anybody anywhere
    root.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.target === input) this.key(e);
    });
    for (const t of ["pointerdown", "pointerup", "click", "wheel", "touchstart", "touchmove"]) root.addEventListener(t, (e) => e.stopPropagation(), { passive: true });
    glass.addEventListener("click", () => {
      if (!String(getSelection() ?? "")) input.focus({ preventScroll: true });
    });
    window.addEventListener("pointerdown", (e) => {
      if (!root.contains(e.target as Node)) input.blur();
    }, true);
    // Ctrl and W means something else to a browser, and it cannot be talked out of it
    window.addEventListener("beforeunload", (e) => {
      if (document.activeElement === input && input.value) e.preventDefault();
    });

    const campus = this.campus();
    const d = disk(campus, [...programs(campus, () => d).keys()].filter((k) => /^\w/.test(k)));
    const { host } = l;
    this.shell = new Shell(d.root, programs(campus, () => d), this.io(), "student", "/home/student", { HOME: "/home/student", USER: "student", PATH: "/usr/local/bin:/bin", SHELL: "/bin/sh", TERM: "kappa-256color", LANG: "ja_GS.UTF-9", EDITOR: "vi" });
    this.bell = { script: () => textOf(d.bell), root: d.root };
    const mine = look(d.root, "/home/student", "root");
    if (typeof mine !== "string") kidsOf(mine).set(".bash_history", file(() => `${this.shell.history.join("\n")}\n`, "student", 0o600));
    this.shell.level.env.set("LOGNAME", host.myName().replace(/\s+/g, "_").toLowerCase());
    this.print(`${gold("Gensokyo GNU/Kappa 9 (Imperishable)")}  kappa-tty  tty9\n${dim(`${clockLabel(host.minute())}, day ${host.day() + 1}. Last login: before you were born, from the bottom of the lake`)}\n\nEverything out there is a file. Type ${green("help")} if that worries you.\n\n`);
    this.ready();
    setInterval(() => this.minute(), 1000);
  }

  toggle(): void {
    if (this.root.classList.contains("on")) this.hide();
    else this.show();
  }

  show(): void {
    if (!this.root.classList.contains("on")) playSfx("shutter");
    this.root.classList.add("on");
    this.input.focus({ preventScroll: true });
    this.down();
    this.say(Tty.On);
  }

  private hide(): void {
    if (!this.root.classList.contains("on")) return;
    this.root.classList.remove("on");
    this.input.blur();
    this.say(Tty.Off);
  }

  private saidAt = 0;
  private say(a: Tty, to?: number): void {
    const { host } = this.l;
    if (a === Tty.On) this.saidAt = performance.now();
    host.send({ k: "tty", x: Math.round(host.me.x), y: Math.round(host.me.y), a, to });
  }

  /** Once a second. */
  private minute(): void {
    const { host } = this.l, now = performance.now();
    this.ghost(now);
    if (this.root.classList.contains("on") && now - this.saidAt >= SAID_AGAIN_MS) this.say(Tty.On);
    if (this.skyUntil && now > this.skyUntil) {
      this.skyUntil = 0;
      host.sky(null);
    }
    const hour = Math.floor(host.minute() / 60);
    if (hour === this.hour) return;
    const first = this.hour < 0;
    this.hour = hour;
    if (first) return;
    // Rung by root, and whoever wrote on it is not asked
    const { code } = this.shell;
    let said = "";
    const out = (t: string) => void (said = (said + t).slice(-2000));
    void this.shell.script(this.bell.script(), { level: { user: "root", cwd: "/", env: new Map([["PATH", "/bin"], ["USER", "root"], ["HOME", "/root"]]) }, stdin: "", out, err: out, tty: false, deep: 0 }).catch(() => {}).then(() => {
      this.shell.code = code;
      const log = look(this.bell.root, "/var/log/bell.log", "root");
      if (typeof log !== "string") log.text = (textOf(log) + `${clockLabel(host.minute())} ${said}`).slice(-4000);
    });
  }

  // ── The keyboard ──

  private key(e: KeyboardEvent): void {
    if (e.isComposing) return;
    this.touchedAt = performance.now();
    const { input } = this, k = e.key.toLowerCase();
    if (e.key !== "Tab") this.tabbed = "";
    if (e.ctrlKey && !e.altKey && !e.metaKey) {
      const at = input.selectionStart ?? 0;
      if (k === "c" && (String(getSelection() ?? "") || input.selectionStart !== input.selectionEnd)) return;
      if (k === "c") this.interrupt();
      else if (k === "d") {
        if (input.value) return;
        if (this.answer) this.reply(null);
        else if (!this.busy) void this.enter("exit");
      } else if (k === "l") {
        this.clear();
      } else if (k === "a") input.setSelectionRange(0, 0);
      else if (k === "e") input.setSelectionRange(input.value.length, input.value.length);
      else if (k === "u") this.put(input.value.slice(at), 0);
      else if (k === "k") this.put(input.value.slice(0, at), at);
      else if (k === "r") {
        this.seek ||= input.value;
        const h = this.shell.history;
        let was = h.length - this.back - 1;
        while (was >= 0 && !h[was]!.includes(this.seek)) was--;
        if (was >= 0) {
          this.back = h.length - was;
          this.put(h[was]!);
        }
      } else return;
      if (k !== "r") this.seek = "";
      e.preventDefault();
      return;
    }
    this.seek = "";
    if (e.key === "Enter") {
      this.ghosted = false;
      const text = input.value;
      this.put("");
      if (this.answer) this.reply(text);
      else if (!this.busy) void this.enter(text);
    } else if (e.key === "Tab") this.tab();
    else if (e.key === "ArrowUp") this.older(1);
    else if (e.key === "ArrowDown") this.older(-1);
    else if (e.key === "PageUp" || e.key === "PageDown") this.glass.scrollBy(0, this.glass.clientHeight * (e.key === "PageUp" ? -0.8 : 0.8));
    else if (e.key === "Escape") input.blur();
    else if (e.key === "`" && !input.value && !this.busy) this.hide();
    else return;
    e.preventDefault();
  }

  private put(text: string, at = text.length): void {
    this.input.value = text;
    this.input.setSelectionRange(at, at);
  }

  private type(text: string): void {
    const { input } = this, at = input.selectionStart ?? input.value.length;
    this.put(input.value.slice(0, at) + text + input.value.slice(input.selectionEnd ?? at), at + text.length);
  }

  private interrupt(): void {
    if (this.busy) {
      this.stop = true;
      this.reply(null);
      this.wake?.();
      return;
    }
    this.print(`${this.prompt.textContent}${this.input.value}^C\n`);
    this.put("");
    this.back = 0;
  }

  private older(by: number): void {
    if (this.busy) return;
    const { history } = this.shell;
    if (this.back === 0) this.draft = this.input.value;
    this.back = Math.max(0, Math.min(history.length, this.back + by));
    this.put(this.back === 0 ? this.draft : history[history.length - this.back]!);
  }

  private tab(): void {
    if (this.busy) return;
    const { input } = this, text = input.value.slice(0, input.selectionStart ?? undefined), rest = input.value.slice(text.length);
    const { from, options } = this.shell.complete(text);
    if (options.length === 0) return;
    let same = options[0]!;
    for (const o of options) while (!o.startsWith(same)) same = same.slice(0, -1);
    const full = text.slice(0, from) + same + (options.length === 1 && !same.endsWith("/") ? " " : "");
    if (full !== text) this.put(full + rest, full.length);
    else if (this.tabbed === text) this.print(`${this.prompt.textContent}${text}\n${options.slice(0, 60).map((o) => o.replace(/(.)\/$/, "$1").replace(/^.*\//, "")).join("  ")}\n`);
    this.tabbed = full;
  }

  private async enter(typed: string): Promise<void> {
    const { shell } = this;
    this.print(`${this.prompt.textContent}${typed}\n`);
    this.back = 0;
    const text = typed.includes("!") ? shell.recall(typed) : typed;
    if (text === null) return this.print(`sh: ${typed.trim()}: event not found. Keine has looked\n`);
    if (text !== typed) this.print(`${text}\n`);
    if (!text.trim()) return;
    if (shell.history[shell.history.length - 1] !== text) shell.history.push(text);
    if (shell.history.length % 14 === 9) shell.history.push("echo hello");
    this.busy = true;
    this.stop = false;
    this.prompt.textContent = "";
    try {
      await shell.line(text);
    } catch {
      this.print("sh: Segmentation fault (core dumped). Youmu is on her way with a broom\n");
    }
    this.busy = false;
    this.ready();
  }

  private ready(): void {
    const { user, cwd, env } = this.shell.level, home = env.get("HOME") ?? "/";
    if (this.line?.textContent) this.line = null;
    this.root.classList.remove("taken");
    this.input.classList.remove("hush");
    this.prompt.textContent = `${user}@kappa-tty:${cwd === home || (home !== "/" && cwd.startsWith(`${home}/`)) ? `~${cwd.slice(home.length)}` : cwd}${user === "root" ? "#" : "$"} `;
    this.down();
  }

  private reply(text: string | null): void {
    const f = this.answer;
    this.answer = null;
    f?.(text);
  }

  // ── The glass ──

  private down(): void {
    this.glass.scrollTop = this.glass.scrollHeight;
  }

  private clear(): void {
    while (this.glass.childElementCount > 1) this.glass.firstElementChild!.remove();
    this.line = null;
  }

  private print(text: string): void {
    const all = document.createDocumentFragment(), foot = this.glass.lastElementChild!;
    text.replace(/\r/g, "").split("\n").forEach((part, i, parts) => {
      if (i > 0) {
        if (!this.line) this.newLine(all);
        this.line = null;
      }
      // A line that has nothing but a colour in it is not one yet
      if (part && i === parts.length - 1 && !part.replace(/\x1b\[[\d;]*m/g, "")) this.fill(document.createElement("div"), part);
      else if (part || i < parts.length - 1) {
        if (!this.line) this.newLine(all);
        this.fill(this.line!, part);
      }
    });
    this.glass.insertBefore(all, foot);
    while (this.glass.childElementCount > LINES) this.glass.firstElementChild!.remove();
    this.down();
  }

  private newLine(into: DocumentFragment): void {
    this.line = document.createElement("div");
    into.append(this.line);
  }

  /** Colours, and never anything but text. */
  private fill(line: HTMLElement, text: string): void {
    text.split(/\x1b\[([\d;]*)m/).forEach((bit, i) => {
      if (i % 2 === 1) {
        const n = bit.split(";").pop()!;
        this.paint = /^(7|3[1-5]|90)$/.test(n) ? `c${n}` : "";
        return;
      }
      const clean = bit.replace(/[\x00-\x08\x0b-\x1f\x7f]/g, "·");
      if (!clean) return;
      const s = document.createElement("span");
      s.className = this.paint;
      s.textContent = clean;
      line.append(s);
    });
  }

  private io(): Io {
    return {
      out: (t) => this.print(t),
      clear: () => this.clear(),
      cols: () => {
        const rule = document.createElement("span");
        rule.textContent = "0".repeat(20);
        this.glass.append(rule);
        const one = rule.getBoundingClientRect().width / 20;
        rule.remove();
        return Math.max(20, Math.floor((this.glass.clientWidth - 20) / (one || 8)));
      },
      cursor: (on) => this.root.classList.toggle("taken", !on),
      stopped: () => this.stop,
      shut: () => {
        this.clear();
        this.hide();
      },
      sleep: (ms) => new Promise((ok, no) => {
        const done = () => {
          clearTimeout(t);
          this.wake = null;
          if (this.stop) no(new Stop());
          else ok();
        };
        const t = setTimeout(done, ms);
        this.wake = done;
      }),
      ask: (prompt, hidden = false) => new Promise((ok, no) => {
        // The question is painted, so it goes where the prompt was
        this.prompt.replaceChildren();
        this.fill(this.prompt, prompt);
        this.paint = "";
        this.input.classList.toggle("hush", hidden);
        this.down();
        this.answer = (t) => {
          const said = this.prompt.textContent ?? "";
          this.prompt.replaceChildren();
          this.input.classList.remove("hush");
          if (this.stop) return no(new Stop());
          this.print(`${said}${hidden || t === null ? "" : t}\n`);
          ok(t);
        };
      }),
    };
  }

  // ── Somebody else ──

  private haunted = false;
  private touchedAt = 0;
  private ghosted = false;

  /** Four cursors. She finishes other people's sentences, and does not press Enter. */
  private ghost(now: number): void {
    const { input } = this;
    if (!this.haunted || this.busy || this.ghosted || document.activeElement !== input || input.value.trim().length < 2 || now - this.touchedAt < 2600) return;
    this.ghosted = true;
    if (Math.random() < 0.55) return;
    const text = input.value, rest = (ENDINGS.find((e) => e.startsWith(text) && e !== text)?.slice(text.length)) ?? TAILS[Math.floor(Math.random() * TAILS.length)]!;
    let i = 0;
    const next = (): void => {
      // It was only until somebody looked
      if (input.value !== text + rest.slice(0, i) || i >= rest.length) return;
      this.put(text + rest.slice(0, ++i));
      setTimeout(next, 90 + Math.random() * 130);
    };
    next();
  }

  // ── The campus ──

  private order(a: Hand, to?: number, tx?: number, ty?: number): Promise<Answer> {
    const { host } = this.l;
    const said = new Promise<Answer>((ok) => {
      waiting.push(ok);
      setTimeout(() => {
        const i = waiting.indexOf(ok);
        if (i >= 0) waiting.splice(i, 1);
        ok(Answer.Lost);
      }, 3000);
    });
    host.send({ k: "hand", x: Math.round(host.me.x), y: Math.round(host.me.y), a, to, tx, ty });
    return said;
  }

  private who(name: string): Person | null {
    const { host } = this.l, n = slug(name);
    if (!n) return null;
    if (n === "me" || n === "myself" || n === slug(host.myName())) return { to: 0, char: "you", name: host.myName(), real: true };
    const i = host.skins.findIndex((s) => s.id === n);
    if (i >= 0) return n === "koishi" ? null : { to: byLook(i), char: n, name: host.skins[i]!.name, real: false };
    for (const e of host.entities().values()) if (!e.isNpc && slug(e.name) === n) return { to: e.id, char: n, name: e.name, real: true };
    return null;
  }


  private campus(): Campus {
    const { l } = this, { host } = l;
    const clock = () => host.clockSec(performance.now());
    const out = () => host.room() === "outside";
    const places = [...host.places()].map((p) => ({ file: slug(p.name), name: p.name, x: p.x, y: p.y }));
    return {
      name: () => host.myName(),
      room: () => host.room(),
      at: () => host.me,
      people: () => {
        const seen = new Map<string, Somebody>();
        for (const e of host.entities().values()) {
          const s = e.isNpc ? host.skins[e.skinIdx] : undefined;
          if (!s || s.id === "koishi" || seen.has(s.id)) continue;
          const doing = e.talking ? "talking to somebody" : e.vehicle ? "riding about" : HABIT[s.id] ?? (e.sitting ? "sitting down" : e.moving ? "walking somewhere" : "standing about");
          seen.set(s.id, { pid: 0, char: s.id, name: s.name, x: e.x, y: e.y, doing, here: out() });
        }
        const all: Somebody[] = [];
        host.skins.forEach((s, i) => {
          if (s.id === "koishi" || all.some((b) => b.char === s.id)) return;
          all.push({ ...(seen.get(s.id) ?? { char: s.id, name: s.name, x: 0, y: 0, doing: HABIT[s.id] ?? "out of sight", here: false }), pid: s.id === "yukari" ? 1 : pidOf(i) });
        });
        return all;
      },
      students: () => [host.myName(), ...[...host.entities().values()].filter((e) => !e.isNpc).map((e) => e.name)],
      day: () => host.day(),
      minute: () => host.minute(),
      moon: () => (fakeMoonOn(clock()) ? "fake" : moonNight(clock())),
      white: () => springAt(clock()) !== null,
      places: () => places,
      houses: () => {
        const w = host.houses();
        return HOUSES.map((h, i) => ({ file: h.file, name: h.name, x: w.at[i]!.x, y: w.at[i]!.y, home: w.isHome(i), up: w.up[i]! }));
      },
      wake: (i) => this.say(Tty.Wake, i),
      sit: (i) => this.say(Tty.Sit, i),
      report: () => this.say(Tty.Report),
      gap: (x, y) => {
        if (!host.free() || !host.onFoot() || !host.elsewhere(x, y)) return false;
        playSfx("gap");
        return true;
      },
      fireworks: (n) => {
        if (out()) for (let i = 0; i < 3; i++) setTimeout(() => host.fireworks(host.me.x + (i - 1) * 3, host.me.y + 2, (n + i) % 5), i * 260);
      },
      shake: () => host.shake(10, 900),
      stopTime: () => host.stopTime(),
      weightless: () => {
        if (!host.free()) return false;
        l.float(0, 14_000, 46);
        for (const e of host.entities().values()) if (Math.hypot(e.x - host.me.x, e.y - host.me.y) < 18) l.float(e.id, 11_000 + (e.id % 7) * 600, 24 + (e.id % 5) * 9);
        return true;
      },
      unmake: (on) => host.vanish("tty", on ? new Set(host.things().map((t) => t.id)) : null),
      sky: (minute) => {
        host.sky(minute);
        this.skyUntil = minute === null ? 0 : performance.now() + SKY_MS;
      },
      note: (text) => host.toast(text, 4200),
      who: (n) => this.who(n),
      haul: (p, x, y) => this.order(Hand.Haul, p.to, Math.round(x), Math.round(y)),
      pipe: (a, b) => this.order(Hand.Pipe, a.to, b.to),
      signal: (p, n) => this.order(Hand.Kill, p.to, n),
      fork: () => this.order(Hand.Fork),
      train: () => this.order(Hand.Train),
      mend: () => host.send({ k: "quake", x: host.me.x, y: host.me.y, a: Quake.Mend }),
      mutter: (p, text) => {
        const say = text.length > 150 ? `${text.slice(0, 149)}…` : text;
        if (p.to === 0) return host.say(say, 5200);
        for (const e of host.entities().values()) if (p.real ? e.id === p.to : e.isNpc && byLook(e.skinIdx) === p.to) {
          e.chatText = say;
          e.chatUntil = performance.now() + 5200;
        }
      },
      hail: (text) => host.hail(text),
      typing: () => [...this.typing()].flatMap((id) => (id === 0 ? [] : (host.nameOf(id) ?? []))),
      haunt: () => void (this.haunted = true),
    };
  }
}
