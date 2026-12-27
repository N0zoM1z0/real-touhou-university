/** The terminal (`window.ts`): a kappa's box with glass in it, the campus going on behind it, and what the one may do to the other. */
import { HOUSES } from "../../shared/houses";
import { fakeMoonOn } from "../../shared/imperishable";
import { moonNight } from "../../shared/eaten";
import { springAt } from "../../shared/spring";
import { festive, newYearIs, turnOfYear } from "../../shared/newyear";
import { Season, seasonNow } from "../../shared/season";
import { Answer, byLook, Hand } from "../../shared/hands";
import { Panic } from "../../shared/panic";
import { Quake } from "../../shared/quake";
import { Tty } from "../../shared/tty";
import type { OutingLender } from "../outings";
import { playSfx } from "../sfx";
import type { Campus, Person, Somebody } from "./campus";
import { file, kidsOf, look, textOf } from "./files";
import { Mux, MUX_STYLE } from "./mux";
import { type Frame, Pane } from "./pane";
import { pidOf, waiting } from "./pids";
import { programs } from "./programs";
import { type Box, EDGES, fit, pull } from "./box";
import { clockLabel, dim, gold, green } from "./say";
import type { Shell } from "./shell";
import { disk, USERS } from "./world";

const STYLE = `
/* What is in here is to be copied. Under a body that forbids selecting, Firefox will not start a selection while the line has the focus, so everything but this box forbids it for itself */
html, body { -webkit-user-select: auto; user-select: auto; }
body > :where(:not(#tty, input, textarea)), #tty > b, #tty > button, #tty .keys { -webkit-user-select: none; user-select: none; }
#tty { position: fixed; left: calc(14px + var(--safe-l)); bottom: calc(58px + var(--safe-b)); z-index: 24; width: min(660px, calc(50vw - 52px)); height: min(46vh, 430px); display: none; flex-direction: column; background: #06140c; color: #7dffa8; border: 9px solid #8d9a86; border-top-width: 25px; border-radius: 9px 9px 13px 13px; box-shadow: 0 0 0 1px #20301f, 0 7px 0 #4d5a49, 0 0 42px rgba(70, 255, 140, 0.16); font: 13px/1.42 ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace; }
#tty.on { display: flex; }
/* By its frame it can be moved, and by its edges made bigger */
#tty { cursor: move; }
#tty > div { cursor: auto; }
#tty > i { position: absolute; z-index: 1; touch-action: none; }
#tty > .n, #tty > .s { left: 6px; right: 6px; height: 7px; cursor: ns-resize; }
#tty > .e, #tty > .w { top: 6px; bottom: 6px; width: 9px; cursor: ew-resize; }
#tty > .n, #tty > .ne, #tty > .nw { top: -25px; }
#tty > .s, #tty > .se, #tty > .sw { bottom: -9px; }
#tty > .e, #tty > .ne, #tty > .se { right: -9px; }
#tty > .w, #tty > .nw, #tty > .sw { left: -9px; }
#tty > .ne, #tty > .nw, #tty > .se, #tty > .sw { width: 15px; height: 15px; }
#tty > .ne, #tty > .sw { cursor: nesw-resize; }
#tty > .nw, #tty > .se { cursor: nwse-resize; }
#tty > .se { background: repeating-linear-gradient(135deg, transparent 0 3px, #20301f 3px 4px); clip-path: polygon(100% 0, 100% 100%, 0 100%); }
@media (pointer: coarse) { #tty > .s { height: 18px; bottom: -14px; } #tty > .se { width: 28px; height: 28px; bottom: -14px; } }
#tty::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: repeating-linear-gradient(to bottom, rgba(0, 0, 0, 0.2) 0 1px, transparent 1px 3px), radial-gradient(ellipse at 50% 50%, transparent 62%, rgba(0, 0, 0, 0.42)); }
#tty > b { position: absolute; left: 4px; top: -22px; font: 600 13px/19px var(--serif); color: #1f2a1d; letter-spacing: 0.04em; }
#tty > button { position: absolute; z-index: 2; right: -4px; top: -25px; width: 30px; height: 25px; border: 0; background: none; color: #1f2a1d; font: 600 15px/1 var(--serif); cursor: pointer; }
#tty .glass { flex: 1; min-height: 0; overflow: auto; overscroll-behavior: contain; padding: 8px 10px 10px; text-shadow: 0 0 5px rgba(80, 255, 150, 0.45); scrollbar-width: thin; scrollbar-color: #2c6b45 transparent; cursor: text; touch-action: pan-y; user-select: text; -webkit-user-select: text; -webkit-touch-callout: default; }
#tty .glass div { white-space: pre-wrap; overflow-wrap: anywhere; min-height: 1.42em; }
#tty label { display: flex; }
#tty label span { white-space: pre; flex: none; max-width: 70%; overflow: hidden; }
#tty input { flex: 1; min-width: 40px; border: 0; padding: 0; margin: 0; outline: 0; background: none; color: inherit; font: inherit; caret-color: #b9ffd0; text-shadow: inherit; }
#tty input.hush { color: transparent; text-shadow: none; }
#tty .taken label { opacity: 0; }
#tty .raw label { height: 0; opacity: 0; overflow: hidden; }
#tty .c31 { color: #ff8272; } #tty .c32 { color: #c9ffd9; } #tty .c33 { color: #ffd98a; } #tty .c34 { color: #8cc9ff; } #tty .c35 { color: #d7a6ff; } #tty .c90 { color: #4fa873; } #tty .c7 { background: #7dffa8; color: #06140c; text-shadow: none; }
#tty .keys { display: none; gap: 4px; padding: 5px 6px; background: #14241a; }
#tty .keys button { flex: 1; min-width: 0; padding: 0; min-height: 38px; border: 1px solid #2c6b45; border-radius: 3px; background: #0c1c13; color: #7dffa8; font: inherit; touch-action: manipulation; }
@media (pointer: coarse) { #tty .keys { display: flex; } #tty input { font-size: 16px; } }
@media (max-width: 1000px) { #tty { width: min(660px, calc(100vw - 28px)); height: 34vh; } }
@media (max-width: 640px) { #tty { left: 6px; top: calc(76px + var(--safe-t)); bottom: auto; width: calc(100vw - 12px); height: 34dvh; font-size: 12px; border-width: 23px 5px 5px; } #tty > button { width: 44px; } #tty.cut { height: 46dvh; } }
${MUX_STYLE}`;
const SAID_AGAIN_MS = 4000;
const PUT = "rtu.tty.box";
const SKY_MS = 90_000;
const SNOW_MS = 70_000;
/** For those who have no such keys: what is written on them, and what they are called. */
const KEYS: readonly string[] = ["tab", "up", "down", "|", "/", "-", "^c", "^b"];
const CAPS: Readonly<Record<string, string>> = { tab: "Tab", up: "↑", down: "↓", left: "←", right: "→", enter: "OK", esc: "Esc", back: "Del", pgup: "PgUp", pgdn: "PgDn" };

/** What some of them are doing whatever they are doing. */
const HABIT: Readonly<Record<string, string>> = {
  meiling: "guarding the gate, eyes closed", yukari: "init. asleep", patchouli: "reading, not moving", sakuya: "already finished", cirno: "being the strongest", yuyuko: "looking for lunch", suwako: "sitting like a frog",
  kaguya: "not having gone outside", mokou: "looking for Kaguya", rinnosuke: "minding the shop, wherever it is", nitori: "not looking at your screen", aya: "writing this down", akyuu: "remembering", ran: "doing the sums for two",
  reimu: "sweeping, or about to", marisa: "borrowing something", keine: "correcting history", eirin: "measuring a dose", remilia: "waiting for sunset", flandre: "looking for something that does not break", alice: "sewing, seven threads", youmu: "cutting things in half", reisen: "carrying the medicine",
  sanae: "advertising a god", kosuzu: "reading what she should not", mystia: "singing, frying", chen: "up a tree", wriggle: "counting cicadas", yuuka: "watering, for now",
};

const slug = (s: string): string => s.toLowerCase().replace(/['()]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export class Window implements Frame {
  private readonly root = document.createElement("div");
  private readonly row = document.createElement("div");
  private readonly base: Pane;
  private readonly mux: Mux;
  private hour = -1;
  /** Where it has been put, if it has been. */
  private put: Box | null = null;
  private skyUntil = 0;
  private snowUntil = 0;
  private haunted = false;
  private readonly bell: { script: () => string; root: Shell["root"] };
  private readonly post: (now: number) => void;

  constructor(private readonly l: OutingLender, private readonly typing: () => Iterable<number>) {
    const style = document.createElement("style");
    style.textContent = STYLE;
    document.head.append(style);
    const { root, row } = this, { host } = l;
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
    const room = document.createElement("div"), bar = document.createElement("div");
    room.className = "panes";
    bar.className = "bar";
    row.className = "keys";
    const edges = EDGES.map((e) => {
      const i = document.createElement("i");
      i.className = e;
      return i;
    });
    root.append(...edges, name, shut, room, bar, row);
    document.body.append(root);
    const frame = (e: Event): boolean => e.target === root || e.target === name;
    root.addEventListener("pointerdown", (e) => {
      const at = e.target as HTMLElement, how = frame(e) ? "move" : edges.includes(at) ? at.className : "";
      if (how && e.button === 0) this.haul(e, how);
    });
    root.addEventListener("dblclick", (e) => {
      if (frame(e)) this.place(null, true);
    });
    window.addEventListener("resize", () => this.place(this.put));
    try {
      const was = JSON.parse(localStorage.getItem(PUT) ?? "null") as Box | null;
      if (was && [was.x, was.y, was.w, was.h].every(Number.isFinite)) this.put = was;
    } catch { /* not allowed, or not what was left there */ }

    // Nothing that is typed here walks anybody anywhere
    root.addEventListener("keydown", (e) => e.stopPropagation());
    for (const t of ["pointerdown", "pointerup", "click", "wheel", "touchstart", "touchmove"]) root.addEventListener(t, (e) => e.stopPropagation(), { passive: true });
    const marked = (): boolean => root.classList.contains("on") && !getSelection()?.isCollapsed && root.contains(getSelection()!.anchorNode);
    window.addEventListener("pointerdown", (e) => {
      if (root.contains(e.target as Node)) return;
      this.mux.front.blur();
      if (marked()) getSelection()!.removeAllRanges();
    }, true);
    // Having marked something is not having left: what is typed or pasted next is still for in here
    window.addEventListener("keydown", (e) => {
      if (!marked() || root.contains(document.activeElement)) return;
      const paste = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "v";
      if (!paste && (e.ctrlKey || e.metaKey || e.altKey || (e.key.length > 1 && e.key !== "Enter" && e.key !== "Backspace"))) return;
      e.stopImmediatePropagation();
      getSelection()!.removeAllRanges();
      this.mux.front.focus();
    }, true);
    // Ctrl and W means something else to a browser, and it cannot be talked out of it
    window.addEventListener("beforeunload", (e) => {
      if (this.mux.front.typed) e.preventDefault();
    });

    const campus = this.campus();
    const d = disk(campus, [...programs(campus, () => d).keys()].filter((k) => /^\w/.test(k)));
    // One set for everybody: what has happened in one pane has happened
    const all = programs(campus, () => d);
    let n = 0;
    const make = (user = "student"): Pane => {
      const home = USERS[user]?.home ?? "/", inside = n++ > 0;
      const p = new Pane(this, { root: d.root, programs: all, user, cwd: home, env: { HOME: home, USER: user, PATH: "/usr/local/bin:/bin", SHELL: "/bin/sh", TERM: inside ? "tmux-256color" : "kappa-256color", LANG: "ja_GS.UTF-9", EDITOR: "vi", LOGNAME: host.myName().replace(/\s+/g, "_").toLowerCase(), ...(inside ? { TMUX: "/tmp/tmux-1001/default,1885,0" } : {}) } });
      p.shell.history.push(...(n > 1 && user === "student" ? this.base.shell.history : []));
      return p;
    };
    this.base = make();
    room.append(this.base.el);
    this.mux = new Mux({
      room, bar, base: this.base, make, keys: (names) => this.lay(names), minute: () => host.minute(), day: () => host.day(), myName: () => host.myName(),
      welcome: (p) => void all.get("(guest")!({ out: (t: string) => p.print(t) } as never),
      conf: () => {
        const f = look(d.root, "/home/student/.tmux.conf", "student");
        return typeof f === "string" ? "" : textOf(f);
      },
    });
    this.bell = { script: () => textOf(d.bell), root: d.root };
    this.post = d.post;
    const mine = look(d.root, "/home/student", "root");
    if (typeof mine !== "string") kidsOf(mine).set(".bash_history", file(() => `${this.mux.front.shell.history.join("\n")}\n`, "student", 0o600));
    this.base.print(`${gold("Gensokyo GNU/Kappa 9 (Imperishable)")}  kappa-tty  tty9\n${dim(`${clockLabel(host.minute())}, day ${host.day() + 1}. Last login: before you were born, from the bottom of the lake`)}\n\nEverything out there is a file. Type ${green("help")} if that worries you.\n\n`);
    this.lay(null);
    setInterval(() => this.minute(), 1000);
  }

  /** Held by the frame or an edge, until it is let go. */
  private haul(down: PointerEvent, how: string): void {
    down.preventDefault();
    const r = this.root.getBoundingClientRect(), from: Box = { x: r.left, y: r.top, w: r.width, h: r.height };
    const move = (e: PointerEvent): void => this.place(pull(from, how, e.clientX - down.clientX, e.clientY - down.clientY, { w: innerWidth, h: innerHeight }));
    const up = (): void => {
      for (const t of ["pointerup", "pointercancel"]) window.removeEventListener(t, up, true);
      window.removeEventListener("pointermove", move, true);
      if (this.put) this.place(this.put, true);
    };
    // On the way down: nothing that is let go over this box ever gets back up to the window
    window.addEventListener("pointermove", move, true);
    for (const t of ["pointerup", "pointercancel"]) window.addEventListener(t, up, true);
  }

  /** `null` puts it back where the page would have it. What is asked for is kept, though a small window shows less. */
  private place(box: Box | null, keep = false): void {
    this.put = box;
    const s = this.root.style, at = box && fit(box, { w: innerWidth, h: innerHeight });
    for (const [k, v] of [["left", at?.x], ["top", at?.y], ["width", at?.w], ["height", at?.h]] as const) s.setProperty(k, v === undefined ? "" : `${v}px`);
    s.bottom = at ? "auto" : "";
    if (this.root.classList.contains("on")) this.mux.settle();
    if (!keep) return;
    try {
      if (box) localStorage.setItem(PUT, JSON.stringify(box));
      else localStorage.removeItem(PUT);
    } catch { /* then it is forgotten */ }
  }

  toggle(): void {
    if (this.root.classList.contains("on")) this.hide();
    else this.show();
  }

  show(): void {
    if (!this.root.classList.contains("on")) playSfx("shutter");
    this.root.classList.add("on");
    this.place(this.put);
    this.mux.front.focus();
    this.say(Tty.On);
  }

  hide(): void {
    if (!this.root.classList.contains("on")) return;
    this.root.classList.remove("on");
    this.mux.front.blur();
    this.say(Tty.Off);
  }

  // ── Round the glass ──

  takes(p: Pane, key: string): boolean {
    return this.mux.takes(p, key);
  }

  armed(): boolean {
    return this.mux.armed();
  }

  chosen(p: Pane): void {
    this.mux.chosen(p);
  }

  over(p: Pane): void {
    if (!this.mux.over(p)) this.hide();
  }

  keys(p: Pane, names: readonly string[] | null): void {
    if (p === this.mux.front) this.lay(names);
  }

  entered(p: Pane, text: string): void {
    this.mux.entered(p, text);
  }

  /** `tmux`, from whichever pane. */
  cut(p: Pane, c: Parameters<Frame["cut"]>[1]): Promise<number> {
    return this.mux.call(p, c);
  }

  private laid = "";
  /** The keys under the glass. */
  private lay(names: readonly string[] | null): void {
    const list = names ? [...names, ...(names.includes("esc") || names.includes("y") ? [] : ["^c"])] : this.mux?.away === false ? KEYS : KEYS.slice(0, -1);
    if (list.join() === this.laid) return;
    this.laid = list.join();
    this.row.replaceChildren(...list.map((k) => {
      const b = document.createElement("button");
      b.type = "button";
      b.tabIndex = -1;
      b.textContent = CAPS[k] ?? (k[0] === "^" && k.length > 1 ? k.toUpperCase() : k);
      // The keyboard on the screen stays where it is
      b.onpointerdown = (e) => {
        e.preventDefault();
        const p = this.mux.front;
        // Whatever it has been changed to, on the glass it is this one
        if (k === "^b") this.mux.arm(true);
        else if (!this.mux.takes(p, k)) p.press(k);
      };
      return b;
    }));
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
    if (this.haunted) this.mux.front.ghost(now);
    this.mux.tick();
    this.post(now);
    if (this.root.classList.contains("on") && now - this.saidAt >= SAID_AGAIN_MS) this.say(Tty.On);
    if (this.skyUntil && now > this.skyUntil) {
      this.skyUntil = 0;
      host.sky(null);
    }
    if (this.snowUntil) {
      host.weather(now < this.snowUntil);
      if (now >= this.snowUntil) this.snowUntil = 0;
    }
    const hour = Math.floor(host.minute() / 60);
    if (hour === this.hour) return;
    const first = this.hour < 0;
    this.hour = hour;
    if (first) return;
    // Rung by root, and whoever wrote on it is not asked
    const { shell } = this.base, { code } = shell;
    let said = "";
    const out = (t: string) => void (said = (said + t).slice(-2000));
    void shell.script(this.bell.script(), { level: { user: "root", cwd: "/", env: new Map([["PATH", "/bin"], ["USER", "root"], ["HOME", "/root"]]) }, stdin: { rest: "" }, out, err: out, tty: false, deep: 0 }).catch(() => {}).then(() => {
      shell.code = code;
      const log = look(this.bell.root, "/var/log/bell.log", "root");
      if (typeof log !== "string") log.text = (textOf(log) + `${clockLabel(host.minute())} ${said}`).slice(-4000);
    });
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
    const out = () => host.room() === "outside", yule = () => seasonNow() === Season.Christmas;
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
          const ails = l.ails(e.id);
          seen.set(s.id, { pid: 0, char: s.id, name: s.name, x: e.x, y: e.y, doing: ails[0] ?? doing, here: out(), ails });
        }
        const all: Somebody[] = [];
        host.skins.forEach((s, i) => {
          if (s.id === "koishi" || all.some((b) => b.char === s.id)) return;
          all.push({ ...(seen.get(s.id) ?? { char: s.id, name: s.name, x: 0, y: 0, doing: HABIT[s.id] ?? "out of sight", here: false, ails: [] }), pid: s.id === "yukari" ? 1 : pidOf(i) });
        });
        if (yule()) all.push({ pid: 1225, char: "genjii", name: "Genjii", x: 0, y: 0, doing: "on his way. He has been on his way since the 1st", here: false, ails: [] });
        return all;
      },
      yule,
      turn: () => (festive(seasonNow()) ? { left: turnOfYear() - Date.now(), year: newYearIs() } : null),
      snow: () => void (this.snowUntil = performance.now() + SNOW_MS),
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
      units: () => l.units(performance.now()),
      ails: () => l.ails(0),
      crash: () => host.send({ k: "panic", x: host.me.x, y: host.me.y, a: Panic.Stop }),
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
