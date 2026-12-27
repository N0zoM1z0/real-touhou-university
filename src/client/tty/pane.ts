/** One piece of glass (`pane.ts`): a line to type in, what came of it, and the shell behind it. There may be several, and all of them go on at once. */
import type { File } from "./files";
import { type Call, type Io, type Program, Shell, Stop } from "./shell";

const LINES = 600;
/** Keys that have a name when a program wants them one at a time. */
const NAMED: Readonly<Record<string, string>> = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right", Enter: "enter", Escape: "esc", Tab: "tab", Backspace: "back", Delete: "del", Home: "home", End: "end", PageUp: "pgup", PageDown: "pgdn" };

/** The end of a line, for a glass that has only one to type in. */
const TURN = "\u21b5";

const ENDINGS = ["ls /home/koishi", "cat /home/koishi/hello", "cd /home/koishi", "who is behind you", "echo hello", "mv me closer", "man koishi", "gap somewhere nice", "ps | grep me"];
const TAILS = [" (are you still there?)", " # that is a nice thing to type", " && look behind you", " please", " # I like this part", " | hug"];

/** What is round the glass. */
export interface Frame {
  /** The key was not for the shell. */
  takes(p: Pane, key: string): boolean;
  /** The next letter is not for the shell either, wherever it comes from. */
  armed(): boolean;
  /** Somebody has put a finger on it. */
  chosen(p: Pane): void;
  /** The last shell in it is gone. */
  over(p: Pane): void;
  hide(): void;
  /** Other keys for people without any. Null: the usual ones. */
  keys(p: Pane, names: readonly string[] | null): void;
  entered(p: Pane, text: string): void;
  /** Into pieces. */
  cut(p: Pane, c: Call): Promise<number>;
}

export interface Seat {
  root: File;
  programs: ReadonlyMap<string, Program>;
  user: string;
  cwd: string;
  env: Record<string, string>;
}

/** What a key is called. Null: nothing that a program would want. */
export function nameOf(e: KeyboardEvent): string | null {
  const k = NAMED[e.key] ?? (/^F\d+$/.test(e.key) ? e.key.toLowerCase() : [...e.key].length === 1 ? e.key : null);
  if (k === null || e.metaKey || (e.altKey && !e.ctrlKey && k.length > 1)) return null;
  return e.ctrlKey && !e.altKey ? `^${k.toLowerCase()}` : k;
}

export class Pane {
  readonly el = document.createElement("div");
  readonly shell: Shell;
  /** What it is busy with, as a window would call it. */
  running = "sh";
  busy = false;
  private readonly glass = document.createElement("div");
  private readonly prompt = document.createElement("span");
  private readonly input = document.createElement("input");
  private line: HTMLElement | null = null;
  private paint = "";
  private stop = false;
  private dead = false;
  private wake: (() => void) | null = null;
  private answer: ((t: string | null) => void) | null = null;
  private back = 0;
  private draft = "";
  private tabbed = "";
  private seek = "";
  /** Somebody wants the keys one at a time. */
  private reading: readonly string[] | null = null;
  private readonly heard: string[] = [];
  private hear: ((k: string | null) => void) | null = null;
  private cover: HTMLElement | null = null;

  constructor(private readonly frame: Frame, seat: Seat) {
    const { el, glass, prompt, input } = this;
    el.className = "pane";
    glass.className = "glass";
    glass.setAttribute("aria-live", "polite");
    for (const [k, v] of Object.entries({ autocomplete: "off", autocapitalize: "off", autocorrect: "off", spellcheck: "false", enterkeyhint: "send", "aria-label": "Command", "data-1p-ignore": "", "data-lpignore": "true" })) input.setAttribute(k, v);
    const label = document.createElement("label");
    label.append(prompt, input);
    glass.append(label);
    el.append(glass);
    input.addEventListener("keydown", (e) => this.key(e));
    // A keyboard on a screen does not say which key it was, only what came of it
    input.addEventListener("input", () => {
      if (!this.reading && !frame.armed()) return;
      const text = this.reading ? input.value : input.value.slice(-1);
      this.put(this.reading ? "" : input.value.slice(0, -1));
      for (const k of text) if (!frame.takes(this, k)) this.feed(k);
    });
    // Nothing that is pasted runs by itself, however many lines it has
    input.addEventListener("paste", (e) => {
      const text = e.clipboardData?.getData("text/plain").replace(/\r\n?/g, "\n") ?? "";
      if (!text.includes("\n")) return;
      e.preventDefault();
      if (!this.reading) return this.type(text.replace(/\n+$/, "").replace(/\n/g, TURN));
      for (const k of text) this.feed(k === "\n" ? "enter" : k === "\t" ? "tab" : k);
    });
    glass.addEventListener("click", () => {
      if (String(getSelection() ?? "")) return;
      frame.chosen(this);
      this.focus();
    });
    this.shell = new Shell(seat.root, seat.programs, this.io(), seat.user, seat.cwd, seat.env);
    this.ready();
  }

  focus(): void {
    this.input.focus({ preventScroll: true });
    if (!this.cover) this.down();
  }

  blur(): void {
    this.input.blur();
  }

  holds(e: Element | null): boolean {
    return e === this.input;
  }

  /** Something has been begun and not been sent. */
  get typed(): boolean {
    return this.holds(document.activeElement) && this.input.value !== "";
  }

  get keys(): readonly string[] | null {
    return this.reading;
  }

  /** Nobody will look at it again, and whatever runs in it ends. */
  kill(): void {
    if (this.dead) return;
    this.dead = this.stop = true;
    this.reply(null);
    this.hear?.(null);
    this.wake?.();
    this.el.remove();
  }

  /** Something in front of the glass until the next key. Null: away with it. */
  show(text: string | null): void {
    this.cover?.remove();
    this.cover = null;
    if (text === null) return;
    this.cover = document.createElement("div");
    this.cover.className = "cover";
    for (const l of text.split("\n")) {
      const d = document.createElement("div");
      this.fill(d, l || " ");
      this.cover.append(d);
    }
    this.el.append(this.cover);
  }

  get covered(): boolean {
    return this.cover !== null;
  }

  scroll(pages: number): void {
    this.glass.scrollBy(0, this.glass.clientHeight * pages);
  }

  cols(): number {
    const rule = document.createElement("span");
    rule.textContent = "0".repeat(20);
    this.glass.append(rule);
    const one = rule.getBoundingClientRect().width / 20;
    rule.remove();
    return Math.max(20, Math.floor((this.glass.clientWidth - 20) / (one || 8)));
  }

  rows(): number {
    const one = this.prompt.parentElement!.getBoundingClientRect().height || parseFloat(getComputedStyle(this.glass).lineHeight) || 18;
    return Math.max(6, Math.floor((this.glass.clientHeight - 18) / Math.min(one, 26)) - 1);
  }

  // ── The keyboard ──

  private key(e: KeyboardEvent): void {
    if (e.isComposing) return;
    this.touchedAt = performance.now();
    const name = nameOf(e);
    if (name !== null && this.frame.takes(this, name)) return e.preventDefault();
    if (this.reading) {
      if (name === null) return;
      e.preventDefault();
      if (name === "^c") this.interrupt();
      else this.feed(name);
      return;
    }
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
      else if (k === "p" || k === "n") this.older(k === "p" ? 1 : -1);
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
    if (e.key === "Enter") this.send();
    else if (e.key === "Tab") this.tab();
    else if (e.key === "ArrowUp") this.older(1);
    else if (e.key === "ArrowDown") this.older(-1);
    else if (e.key === "PageUp" || e.key === "PageDown") this.scroll(e.key === "PageUp" ? -0.8 : 0.8);
    else if (e.key === "Escape") input.blur();
    else if (e.key === "`" && !input.value && !this.busy) this.frame.hide();
    else return;
    e.preventDefault();
  }

  /** A key for whoever wants them one at a time. */
  private feed(k: string): void {
    if (!this.reading) return this.type(k);
    if (this.hear) this.hear(k);
    else if (this.heard.length < 4000) this.heard.push(k);
  }

  /** A key from the row under the glass, or from somewhere else in the same session. */
  press(k: string): void {
    if (this.reading) return k === "^c" ? this.interrupt() : this.feed(k);
    if (k === "tab") this.tab();
    else if (k === "up") this.older(1);
    else if (k === "down") this.older(-1);
    else if (k === "enter") this.send();
    else if (k === "^c") this.interrupt();
    else if (k === "space") this.type(" ");
    else if (k.length === 1) this.type(k);
  }

  private send(): void {
    this.ghosted = false;
    const text = this.input.value.replaceAll(TURN, "\n");
    this.put("");
    if (this.answer) this.reply(text);
    else if (!this.busy) void this.enter(text);
    else return;
    this.frame.entered(this, text);
  }

  /** As if it had been typed here. */
  said(text: string): void {
    if (this.answer) this.reply(text);
    else if (!this.busy) void this.enter(text);
  }

  /** Letter by letter, by nobody who can be seen. */
  async haunt(lines: readonly string[]): Promise<void> {
    for (const l of lines) {
      for (let i = 1; i <= l.length && !this.dead; i++) {
        this.put(l.slice(0, i));
        await new Promise((ok) => setTimeout(ok, 70 + Math.random() * 120));
      }
      await new Promise((ok) => setTimeout(ok, 500));
      if (this.dead) return;
      this.put("");
      if (!this.busy) await this.enter(l);
      await new Promise((ok) => setTimeout(ok, 1300));
    }
  }

  private put(text: string, at = text.length): void {
    this.input.value = text.replace(/\n/g, TURN);
    this.input.setSelectionRange(at, at);
  }

  type(text: string): void {
    const { input } = this, at = input.selectionStart ?? input.value.length;
    this.put(input.value.slice(0, at) + text + input.value.slice(input.selectionEnd ?? at), at + text.length);
  }

  private interrupt(): void {
    if (this.busy) {
      this.stop = true;
      this.reply(null);
      this.hear?.(null);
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

  async enter(typed: string): Promise<void> {
    const { shell } = this;
    this.print(`${this.prompt.textContent}${typed}\n`);
    this.back = 0;
    const text = /!|^\^/.test(typed) ? shell.recall(typed) : typed;
    if (text === null) return this.print(`sh: ${typed.trim()}: event not found. Keine has looked\n`);
    if (text !== typed) this.print(`${text}\n`);
    if (!text.trim()) return;
    if (shell.history[shell.history.length - 1] !== text) shell.history.push(text);
    if (shell.history.length % 14 === 9) shell.history.push("echo hello");
    this.busy = true;
    this.stop = false;
    this.running = /^\s*(?:sudo\s+)?([\w.-]+)/.exec(text)?.[1]?.slice(0, 12) ?? "sh";
    this.prompt.textContent = "";
    try {
      await shell.line(text);
    } catch {
      this.print("sh: Segmentation fault (core dumped). Youmu is on her way with a broom\n");
    }
    this.busy = false;
    this.running = "sh";
    if (this.dead) return;
    this.ready();
  }

  private ready(): void {
    if (this.line?.textContent) this.line = null;
    this.el.classList.remove("taken");
    this.input.classList.remove("hush");
    this.prompt.replaceChildren();
    this.fill(this.prompt, this.shell.prompt());
    this.paint = "";
    this.down();
  }

  private reply(text: string | null): void {
    const f = this.answer;
    this.answer = null;
    f?.(text);
  }

  // ── The glass ──

  /** To the newest of what is on the glass. */
  down(): void {
    this.glass.scrollTop = this.glass.scrollHeight;
  }

  private clear(): void {
    while (this.glass.childElementCount > 1) this.glass.firstElementChild!.remove();
    this.line = null;
  }

  print(text: string): void {
    if (this.dead) return;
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
      up: (n) => {
        this.line = null;
        for (let i = 0; i < n && this.glass.childElementCount > 1; i++) this.glass.lastElementChild!.previousElementSibling!.remove();
      },
      cols: () => this.cols(),
      rows: () => this.rows(),
      cursor: (on) => this.el.classList.toggle("taken", !on),
      stopped: () => this.stop,
      gone: () => this.dead,
      shut: () => {
        this.clear();
        this.frame.over(this);
      },
      mux: (c) => this.frame.cut(this, c),
      read: (names) => {
        this.reading = names;
        this.heard.length = 0;
        this.put("");
        this.el.classList.toggle("raw", names !== null);
        this.frame.keys(this, names);
      },
      key: (ms) => new Promise((ok, no) => {
        if (this.stop) return no(new Stop());
        const had = this.heard.shift();
        if (had !== undefined) return ok(had);
        const t = ms === undefined ? 0 : setTimeout(() => this.hear?.(null), ms);
        this.hear = (k) => {
          clearTimeout(t);
          this.hear = null;
          if (this.stop) no(new Stop());
          else ok(k);
        };
      }),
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
        if (this.stop) return no(new Stop());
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

  private touchedAt = 0;
  private ghosted = false;

  /** Four cursors. She finishes other people's sentences, and does not press Enter. */
  ghost(now: number): void {
    const { input } = this;
    if (this.busy || this.ghosted || document.activeElement !== input || input.value.trim().length < 2 || now - this.touchedAt < 2600) return;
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
}
