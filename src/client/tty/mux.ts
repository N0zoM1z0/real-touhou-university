/**
 * `tmux`, as Yukari would have written it (`mux.ts`): the glass is cut, and what one sees along the cut is a gap. Every
 * piece has a shell of its own, and whatever runs in one goes on whether anybody is looking or not, also after one has left.
 */
import { playSfx } from "../sfx";
import { clockLabel } from "./say";
import type { Call } from "./shell";
import type { Pane } from "./pane";
import { beside, bound, boxes, type Cut, divide, even, grow, leaves, seams, swapped, type Way, without, wordsOf } from "./tree";

export const MUX_STYLE = `
#tty .panes { flex: 1; min-height: 0; position: relative; }
#tty .pane { position: absolute; inset: 0; display: flex; min-width: 0; min-height: 0; }
#tty .pane.off { display: none; }
#tty .many .pane:not(.at) { opacity: 0.66; }
#tty .cover { position: absolute; inset: 0; overflow: auto; padding: 8px 10px; background: #06140cf2; white-space: pre; touch-action: pan-y; }
#tty .cover div { min-height: 1.42em; }
#tty .cover.mid { display: grid; place-content: center; }
#tty .numbered .pane::before { content: attr(data-n); position: absolute; inset: 0; z-index: 2; display: grid; place-content: center; font: 600 54px/1 var(--serif); color: #d7a6ff; background: #06140ca8; }
#tty .seam { position: absolute; z-index: 1; border-radius: 50%; background: radial-gradient(ellipse at 50% 50%, #7b35b8 0, #35104f 46%, #12051c 74%); box-shadow: 0 0 7px #7b35b866; animation: agape 0.28s ease-out; touch-action: none; }
#tty .seam.v { width: 9px; margin-left: -4.5px; cursor: col-resize; }
#tty .seam.h { height: 9px; margin-top: -4.5px; cursor: row-resize; }
#tty .seam i { position: absolute; width: 5px; height: 3px; border-radius: 50%; background: radial-gradient(circle at 50% 50%, #b3142c 0 32%, #f4e6ff 40%); animation: lid 5.3s infinite; }
#tty .seam::before, #tty .seam::after { content: ""; position: absolute; width: 13px; height: 9px; background: #d5203a; clip-path: polygon(0 0, 42% 34%, 58% 34%, 100% 0, 100% 100%, 58% 66%, 42% 66%, 0 100%); }
#tty .seam.v::before { left: -2px; top: 0; } #tty .seam.v::after { left: -2px; bottom: 0; }
#tty .seam.h::before { left: 0; top: 0; } #tty .seam.h::after { right: 0; top: 0; }
@keyframes agape { from { transform: scale(0.2, 0.05); opacity: 0; } }
@keyframes lid { 0%, 93%, 100% { transform: none; } 96% { transform: scaleY(0.1); } }
@media (prefers-reduced-motion: reduce) { #tty .seam, #tty .seam i { animation: none; } }
#tty .bar { display: none; align-items: center; min-height: 20px; padding: 0 6px; background: #4a1a70; color: #f0dcff; white-space: pre; overflow: hidden; }
#tty .bar.on { display: flex; }
#tty .bar.armed { box-shadow: inset 0 0 0 1px #ffd98a; }
#tty .bar button { border: 0; padding: 0 5px; background: none; color: inherit; font: inherit; cursor: pointer; }
#tty .bar button.at { background: #f0dcff; color: #35104f; }
#tty .bar .far { margin-left: auto; padding-left: 8px; }
#tty .bar input { color: inherit; caret-color: #ffd98a; }
@media (pointer: coarse) { #tty .bar { min-height: 34px; } #tty .bar button { min-width: 38px; min-height: 34px; } }
`;

/** Cirno has counted them. */
const MOST = 9;
/** Too small to read is too small. */
const LEAST_COLS = 18;
const SHOWN_MS = 1600;
const PAINTS: Readonly<Record<string, string>> = { black: "#111a14", red: "#a01f30", green: "#1f7a3f", yellow: "#a77a16", blue: "#234f96", magenta: "#4a1a70", cyan: "#1a7480", white: "#e9e2d0", default: "" };

const BINDS: ReadonlyArray<[string, string, string]> = [
  ["%", "split-window -h", "cut it, left and right"],
  ['"', "split-window -v", "cut it, top and bottom"],
  ["left", "select-pane -L", "over there (all four arrows)"], ["right", "select-pane -R", ""], ["up", "select-pane -U", ""], ["down", "select-pane -D", ""],
  ["o", "select-pane -t :.+", "the next one"],
  ["z", "resize-pane -Z", "only this one, and back"],
  ["x", "confirm-before kill-pane", "close this one"],
  ["{", "swap-pane -U", "change places (also })"], ["}", "swap-pane -D", ""],
  ["space", "next-layout", "tidy up"],
  ["H", "resize-pane -L", "wider, narrower (H J K L, or drag the gap)"], ["L", "resize-pane -R", ""], ["K", "resize-pane -U", ""], ["J", "resize-pane -D", ""],
  ["q", "display-panes", "which is which"],
  ["!", "break-pane", "a window of its own"],
  ["c", "new-window", "another window"],
  ["n", "next-window", "the next window (p: the one before, l: the last, 0-9)"], ["p", "previous-window", ""], ["l", "last-window", ""],
  [",", "command-prompt rename-window", "call the window something"], ["$", "command-prompt rename-session", "call the session something"],
  ["&", "confirm-before kill-window", "close the window"],
  ["d", "detach-client", "leave. Everything goes on without you"],
  ["t", "clock-mode", "what time it is"],
  ["[", "copy-mode", "look back (arrows, q)"],
  [":", "command-prompt", "all the rest"],
  ["?", "list-keys", "this"],
];

/** For those who have only a finger. */
const ARMED = ["%", '"', "left", "up", "down", "right", "o", "c", "n", "z", "x", "d", "?"];
const WAYS: Readonly<Record<string, Way>> = { L: "left", R: "right", U: "up", D: "down" };
const CLOCK: Readonly<Record<string, string>> = { 0: "757557", 1: "262227", 2: "717447", 3: "717117", 4: "557111", 5: "747117", 6: "747557", 7: "711111", 8: "757557", 9: "757117", ":": "020020" };

interface Win {
  name: string;
  /** Nobody has called it anything, so it is called after what runs in it. */
  auto: boolean;
  tree: Cut<Pane>;
  at: Pane;
  zoom: boolean;
  tidy: number;
  copy: boolean;
}
interface Session {
  name: string;
  wins: Win[];
  at: Win;
  was: Win | null;
  born: string;
}

export interface Stage {
  /** Where the panes go. */
  room: HTMLElement;
  bar: HTMLElement;
  /** The one that is there without any of this. */
  base: Pane;
  make(user?: string): Pane;
  /** Root, and she is home. */
  welcome(p: Pane): void;
  minute(): number;
  day(): number;
  myName(): string;
  conf(): string;
  keys(names: readonly string[] | null): void;
}

class No extends Error {}

export class Mux {
  private readonly sessions = new Map<string, Session>();
  private now: Session | null = null;
  private left: ((why: string) => void) | null = null;
  private ready = false;
  private armedAt = 0;
  private prompt: { label: string; input: HTMLInputElement | null; ok: (t: string) => void } | null = null;
  private told = "";
  private toldUntil = 0;
  private numbered = 0;
  private readonly binds = new Map(BINDS.map(([k, c]) => [k, wordsOf(c)]));
  private readonly bare = new Map<string, string[]>();
  private readonly opt: Record<string, string> = { prefix: "^b", status: "on", "status-left": "[#S] ", "status-right": '"#H" %H:%M', "status-style": "", "base-index": "0", "synchronize-panes": "off" };
  /** The one that was there before anybody looked. */
  private found = false;

  constructor(private readonly st: Stage) {
    st.room.addEventListener("pointerdown", (e) => this.drag(e));
  }

  /** Who the keyboard belongs to. */
  get front(): Pane {
    return this.now?.at.at ?? this.st.base;
  }

  /** The box has changed its size: whoever can be seen stays at the bottom. */
  settle(): void {
    for (const p of this.now ? leaves(this.now.at.tree) : [this.front]) p.down();
  }

  armed(): boolean {
    return this.armedAt > 0;
  }

  // ── Keys ──

  /** The prefix, or what comes after it. */
  takes(p: Pane, key: string): boolean {
    const s = this.now;
    if (!s) return false;
    if (this.prompt && !this.prompt.input) {
      const ok = this.prompt.ok;
      this.prompt = null;
      this.st.keys(this.front.keys);
      if (key.toLowerCase() === "y") ok("y");
      this.draw();
      return true;
    }
    if (this.armedAt) {
      this.arm(false);
      if (key === "esc") return true;
      if (key === this.opt.prefix) return false;
      if (/^\d$/.test(key)) this.does(["select-window", "-t", key]);
      else {
        const c = this.binds.get(key === " " ? "space" : key) ?? this.binds.get(key.replace(/^\^/, ""));
        if (c) this.does(c);
        else this.tell(`nothing is on ${key}. ? has the list`);
      }
      return true;
    }
    if (this.numbered) {
      const to = /^\d$/.test(key) ? leaves(s.at.tree)[Number(key) - this.first] : undefined;
      this.count(false);
      if (to) {
        this.go(to);
        return true;
      }
    }
    if (p.covered) {
      p.show(null);
      return true;
    }
    if (s.at.copy) {
      const by = ({ up: -0.12, down: 0.12, k: -0.12, j: 0.12, pgup: -0.9, pgdn: 0.9, "^u": -0.5, "^d": 0.5, g: -99, G: 99 } as Record<string, number>)[key];
      if (by !== undefined) p.scroll(by);
      else if (key === "q" || key === "esc" || key === "enter" || key === "^c") {
        s.at.copy = false;
        p.focus();
        this.draw();
      }
      return true;
    }
    if (key === this.opt.prefix) {
      this.arm(true);
      return true;
    }
    const bare = this.bare.get(key);
    if (bare) this.does(bare);
    return Boolean(bare);
  }

  /** From the row of keys on a phone. */
  arm(on: boolean): void {
    if (!this.now) return;
    this.armedAt = on ? performance.now() : 0;
    this.st.bar.classList.toggle("armed", on);
    this.st.keys(on ? ARMED : this.front.keys);
  }

  get away(): boolean {
    return this.now === null;
  }

  entered(p: Pane, text: string): void {
    const w = this.now?.at;
    if (!w || w.at !== p || this.opt["synchronize-panes"] !== "on") return;
    for (const q of leaves(w.tree)) if (q !== p) q.said(text);
  }

  private does(c: string[]): void {
    try {
      const said = this.run(c, this.front);
      if (typeof said === "string" && said.trim()) said.includes("\n") ? this.front.show(`${said.trimEnd()}\n\n\x1b[90m(any key)\x1b[0m`) : this.tell(said);
    } catch (e) {
      if (!(e instanceof No)) throw e;
      this.tell(e.message);
    }
  }

  // ── From a shell ──

  async call(p: Pane, c: Call): Promise<number> {
    const a = [...c.args];
    let sock = "";
    while (a[0]?.startsWith("-") && a.length > 0) {
      const f = a.shift()!;
      if (f === "-V") return c.out("tmux 3.14.9 (Yukari's branch)\n"), 0;
      if (f === "-S" || f === "-L" || f === "-f") {
        const v = a.shift() ?? "";
        if (f === "-S") sock = v;
      }
    }
    const verb = this.verb(a[0] ?? "new-session");
    try {
      if (sock) return await this.elsewhere(p, c, sock, verb);
      if (verb === "new-session" || verb === "attach-session") {
        const f = opts(a.slice(1), "stnc");
        if (verb === "new-session") {
          const name = (f.val.get("s") ?? this.freshName()).replace(/[.:\s]/g, "_");
          if (this.sessions.has(name)) throw new No(`duplicate session: ${name}`);
          this.open(name, p);
          if (f.has.has("d")) return 0;
          return await this.attach(c, p, name);
        }
        const want = f.val.get("t") ?? f.rest[0];
        if (want === "koishi" && this.found) return await this.attach(c, p, this.hers());
        const name = want ?? [...this.sessions.keys()].pop();
        if (!name) throw new No("no sessions. There has to be something to come back to");
        if (!this.sessions.has(name)) throw new No(`can't find session: ${name}`);
        return await this.attach(c, p, name);
      }
      const said = this.run(a, p, c);
      if (said) c.out(said);
      return 0;
    } catch (e) {
      if (!(e instanceof No)) throw e;
      c.err(`${e.message}\n`);
      return 1;
    }
  }

  private async attach(c: Call, p: Pane, name: string): Promise<number> {
    if (!c.tty) throw new No("open terminal failed: not a terminal. It is a pipe. Something is in it");
    if (this.now) {
      if (c.level.env.get("TMUX")) throw new No("sessions should be nested with care, unset $TMUX to force. (A gap in a gap. She has done it once.)");
      if (this.now.name === name) throw new No("Yukari: That is this one, dear. You would be looking out of it at yourself");
      this.show(name);
      return 0;
    }
    if (p !== this.st.base) throw new No("nobody is in front of this one");
    this.show(name);
    const why = await new Promise<string>((ok) => (this.left = ok));
    c.out(`[${why}]\n`);
    return 0;
  }

  /** Somebody else's sessions are behind somebody else's door. */
  private async elsewhere(p: Pane, c: Call, path: string, verb: string): Promise<number> {
    const f = c.sh.at(path, c.level);
    if (typeof f === "string") throw new No(`error connecting to ${path} (${f})`);
    if (f.kind !== "dev" || !f.sock) throw new No(`error connecting to ${path} (Connection refused)`);
    if (!((c.level.user === "root" ? 6 : f.mode) & 2)) throw new No(`error connecting to ${path} (Permission denied)`);
    if (verb === "list-sessions") return c.out("yakumo: 1 windows (created 1885) (attached) (asleep)\n"), 0;
    if (verb !== "attach-session") throw new No("she would wake up");
    if (!this.sessions.has("yakumo")) {
      const pane = this.st.make("root");
      this.put("yakumo", pane, "1885");
      this.st.welcome(pane);
    }
    return this.attach(c, p, "yakumo");
  }

  private hers(): string {
    if (!this.sessions.has("koishi")) {
      const pane = this.st.make("koishi");
      this.put("koishi", pane, "before you looked");
      void pane.haunt(["echo hello", "who", "echo you came to look for me", "echo nobody comes to look for me", "cat .heart", "echo i have to go now. keep the window", "exit"]);
    }
    return "koishi";
  }

  private freshName(): string {
    for (const n of ["gensokyo", "makai", "former-hell", "bhava-agra", "hakugyokurou", "the-moon"]) if (!this.sessions.has(n)) return n;
    return String(this.sessions.size);
  }

  // ── Sessions, windows, panes ──

  private put(name: string, pane: Pane, born: string): Session {
    const w = this.win(pane);
    const s: Session = { name, wins: [w], at: w, was: null, born };
    this.sessions.set(name, s);
    return s;
  }

  private win(pane: Pane): Win {
    this.st.room.append(pane.el);
    pane.el.classList.add("off");
    return { name: "sh", auto: true, tree: { leaf: pane }, at: pane, zoom: false, tidy: 0, copy: false };
  }

  private open(name: string, from: Pane): void {
    if (!this.ready) {
      this.ready = true;
      for (const l of this.st.conf().split("\n")) {
        const w = wordsOf(l);
        if (w.length > 0) try {
          this.run(w, from);
        } catch (e) {
          if (!(e instanceof No)) throw e;
          this.tell(`.tmux.conf: ${e.message}`);
        }
      }
    }
    this.put(name, this.st.make(), clockLabel(this.st.minute()));
  }

  private show(name: string): void {
    this.now = this.sessions.get(name)!;
    this.st.base.show(null);
    playSfx("gap");
    this.lay();
    this.front.focus();
  }

  private leave(why: string): void {
    this.arm(false);
    this.now = null;
    this.prompt = null;
    this.lay();
    this.st.base.focus();
    const f = this.left;
    this.left = null;
    f?.(why);
  }

  private get first(): number {
    return Math.max(0, Math.min(9, Number(this.opt["base-index"]) || 0));
  }

  private here(): Session {
    const s = this.now ?? [...this.sessions.values()].pop();
    if (!s) throw new No("no server running on /tmp/tmux-1001/default. It is a kettle until somebody turns it on");
    return s;
  }

  /** The window a pane is in, wherever that is. */
  private of(p: Pane): { s: Session; w: Win } | null {
    for (const s of this.sessions.values()) for (const w of s.wins) if (leaves(w.tree).includes(p)) return { s, w };
    return null;
  }

  private go(p: Pane): void {
    const at = this.of(p);
    if (!at) return;
    if (at.w.at !== p) at.w.zoom = at.w.copy = false;
    at.w.at = p;
    if (at.s.at !== at.w) {
      at.s.was = at.s.at;
      at.s.at = at.w;
    }
    this.lay();
    if (at.s === this.now) p.focus();
  }

  chosen(p: Pane): void {
    if (this.now && this.front !== p) this.go(p);
  }

  /** Its last shell is gone, or somebody has seen to that. */
  over(p: Pane): boolean {
    const at = this.of(p);
    if (!at) return false;
    const { s, w } = at, next = leaves(w.tree).find((q) => q !== p);
    p.kill();
    const rest = without(w.tree, p);
    if (rest) {
      w.tree = rest;
      if (w.at === p) w.at = next!;
      w.zoom = false;
    } else {
      s.wins.splice(s.wins.indexOf(w), 1);
      if (s.wins.length === 0) {
        this.sessions.delete(s.name);
        if (s === this.now) this.leave("exited");
        return true;
      }
      if (s.at === w) s.at = s.was && s.wins.includes(s.was) ? s.was : s.wins[s.wins.length - 1]!;
    }
    this.lay();
    if (s === this.now) this.front.focus();
    return true;
  }

  /** `2`, `1.2`, `name:1.2`, `:.+`. */
  private target(t: string | undefined, from: Pane, panes: boolean): { s: Session; w: Win; p: Pane } {
    const mine = this.of(from) ?? { s: this.here(), w: this.here().at };
    if (!t) return { ...mine, p: leaves(mine.w.tree).includes(from) ? from : mine.w.at };
    const m = /^(?:([^:]*):)?([^.]*)?(?:\.(.*))?$/.exec(t)!, s = m[1] ? this.sessions.get(m[1]) : mine.s;
    if (!s) throw new No(`can't find session: ${m[1]}`);
    const bare = panes && m[1] === undefined && m[3] === undefined, wn = bare ? "" : (m[2] ?? ""), pn = bare ? (m[2] ?? "") : (m[3] ?? "");
    const w = wn === "" ? (s === mine.s ? mine.w : s.at) : (s.wins[Number(wn) - this.first] ?? s.wins.find((x) => x.name === wn));
    if (!w) throw new No(`can't find window: ${wn}`);
    const all = leaves(w.tree), i = all.indexOf(w.at);
    const p = pn === "" ? w.at : pn === "+" ? all[(i + 1) % all.length] : pn === "-" ? all[(i + all.length - 1) % all.length] : all[Number(pn.replace(/^%/, "")) - this.first];
    if (!p) throw new No(`can't find pane: ${pn}`);
    return { s, w, p };
  }

  private verb(v: string): string {
    const short: Record<string, string> = { new: "new-session", a: "attach-session", at: "attach-session", attach: "attach-session", ls: "list-sessions", detach: "detach-client", neww: "new-window", splitw: "split-window", selectp: "select-pane", selectw: "select-window", killp: "kill-pane", killw: "kill-window", send: "send-keys", rename: "rename-session", renamew: "rename-window", resizep: "resize-pane", next: "next-window", prev: "previous-window", last: "last-window", lsk: "list-keys", lsw: "list-windows", lsp: "list-panes", bind: "bind-key", unbind: "unbind-key", set: "set-option", setw: "set-option", "set-window-option": "set-option", source: "source-file", display: "display-message", confirm: "confirm-before", breakp: "break-pane", swapp: "swap-pane" };
    return short[v] ?? v;
  }

  /** One command, from wherever it came. What it has to say, if anything. */
  private run(argv: string[], from: Pane, c?: Call): string | void {
    const verb = this.verb(argv[0] ?? ""), a = argv.slice(1), o = opts(a, verb === "split-window" ? "tclp" : "tnsc"), t = o.val.get("t");
    switch (verb) {
      case "new-session":
        throw new No("say that outside");
      case "attach-session": {
        const want = t ?? "";
        if (!this.sessions.has(want)) throw new No(`can't find session: ${want}`);
        return this.show(want);
      }
      case "list-sessions": {
        if (this.sessions.size === 0) this.here();
        this.found = true;
        const l = [...this.sessions.values()].map((s) => `${s.name}: ${s.wins.length} windows (created ${s.born})${s === this.now ? " (attached)" : ""}\n`);
        return `${l.join("")}${this.sessions.has("koishi") ? "" : "koishi: 1 windows (created before you looked)\n"}`;
      }
      case "list-windows": {
        const s = this.here();
        return s.wins.map((w, i) => `${i + this.first}: ${this.title(w)}${this.mark(s, w)} (${leaves(w.tree).length} panes)\n`).join("");
      }
      case "list-panes": {
        const { w } = this.target(t, from, false);
        return leaves(w.tree).map((p, i) => `${i + this.first}: ${p.running}${p === w.at ? " (active)" : ""}\n`).join("");
      }
      case "detach-client":
        if (!this.now) throw new No("no current client. You are not in anything");
        return this.leave(`detached (from session ${this.now.name})`);
      case "kill-server":
        this.here();
        for (const s of [...this.sessions.values()]) this.shut(s);
        return;
      case "kill-session": {
        const s = t ? this.sessions.get(t) : this.here();
        if (!s) throw new No(`can't find session: ${t}`);
        return this.shut(s);
      }
      case "split-window": {
        const { w, p } = this.target(t, from, true), n = leaves(w.tree).length;
        if (n >= MOST) throw new No("Cirno: That is NINE. There is nothing after nine");
        const row = o.has.has("h"), roomy = !this.now || w !== this.now.at || (row ? p.cols() >= LEAST_COLS * 2 : p.rows() >= 6);
        if (!roomy) throw new No("no space for new pane. Suika would fit");
        const fresh = this.st.make();
        this.st.room.append(fresh.el);
        const share = parseInt(o.val.get("p") ?? o.val.get("l") ?? "50", 10);
        w.tree = divide(w.tree, p, row, fresh, Number.isFinite(share) ? 1 - share / 100 : 0.5);
        w.zoom = false;
        if (!o.has.has("d")) w.at = fresh;
        playSfx("gap");
        this.lay();
        if (w === this.now?.at) w.at.focus();
        if (o.rest.length > 0) fresh.said(o.rest.join(" "));
        return;
      }
      case "new-window": {
        const s = this.here();
        if (s.wins.length >= MOST) throw new No("Cirno: That is NINE. There is nothing after nine");
        const w = this.win(this.st.make());
        if (o.val.has("n")) this.christen(w, o.val.get("n")!);
        s.wins.push(w);
        if (!o.has.has("d")) this.go(w.at);
        else this.draw();
        if (o.rest.length > 0) w.at.said(o.rest.join(" "));
        return;
      }
      case "kill-pane":
        return void this.over(this.target(t, from, true).p);
      case "kill-window": {
        const { w } = this.target(t, from, false);
        for (const p of leaves(w.tree)) this.over(p);
        return;
      }
      case "break-pane": {
        const { s, w, p } = this.target(t, from, true), rest = without(w.tree, p);
        if (!rest) throw new No("it has the window to itself as it is");
        w.tree = rest;
        w.at = leaves(rest)[0]!;
        s.wins.push(this.win(p));
        return this.go(p);
      }
      case "select-window": {
        const { w } = this.target(t, from, false);
        return this.go(w.at);
      }
      case "next-window":
      case "previous-window": {
        const s = this.here(), i = s.wins.indexOf(s.at) + (verb === "next-window" ? 1 : -1);
        return this.go(s.wins[(i + s.wins.length) % s.wins.length]!.at);
      }
      case "last-window": {
        const s = this.here();
        if (!s.was || !s.wins.includes(s.was)) throw new No("no last window");
        return this.go(s.was.at);
      }
      case "select-pane": {
        const { w, p } = this.target(t, from, true), way = [...o.has].map((k) => WAYS[k]).find(Boolean);
        const to = way ? beside(w.tree, w.at, way) : p;
        if (to) this.go(to);
        return;
      }
      case "swap-pane": {
        const { w } = this.target(t, from, true), all = leaves(w.tree), i = all.indexOf(w.at), to = all[(i + (o.has.has("U") ? all.length - 1 : 1)) % all.length]!;
        w.tree = swapped(w.tree, w.at, to);
        return this.lay();
      }
      case "resize-pane": {
        const { w, p } = this.target(t, from, true), way = [...o.has].map((k) => WAYS[k]).find(Boolean);
        if (o.has.has("Z")) w.zoom = !w.zoom && leaves(w.tree).length > 1;
        else if (way) grow(w.tree, p, way);
        return this.lay();
      }
      case "next-layout":
      case "select-layout": {
        const { w } = this.target(t, from, false), all = leaves(w.tree), how = o.rest[0] ? ["even-horizontal", "even-vertical", "tiled"].indexOf(o.rest[0]) : w.tidy++ % 3;
        if (how < 0) throw new No(`unknown layout: ${o.rest[0]}`);
        w.tree = even(all, how !== 1, how === 2);
        w.zoom = false;
        return this.lay();
      }
      case "display-panes":
        return this.count(true);
      case "clock-mode":
        return this.clock(this.target(t, from, true).p);
      case "copy-mode": {
        if (!this.now) return;
        this.now.at.copy = true;
        this.front.scroll(-0.5);
        return this.draw();
      }
      case "send-keys": {
        const { p } = this.target(t, from, true);
        for (const k of o.rest) {
          if (k === "Enter" || k === "C-m") p.press("enter");
          else if (/^C-\w$/.test(k)) p.press(`^${k[2]!.toLowerCase()}`);
          else if (/^(Up|Down|Left|Right|Tab|Space|Escape)$/.test(k)) p.press(k === "Escape" ? "esc" : k.toLowerCase());
          else if (p.keys) for (const ch of k) p.press(ch);
          else p.type(k);
        }
        return;
      }
      case "rename-window":
        this.christen(this.target(t, from, false).w, o.rest[0] ?? "");
        return this.draw();
      case "rename-session": {
        const s = this.here(), name = (o.rest[0] ?? "").replace(/[.:\s]/g, "_").slice(0, 20);
        if (!name || this.sessions.has(name)) throw new No(name ? `duplicate session: ${name}` : "it has to be called something");
        this.sessions.delete(s.name);
        s.name = name;
        this.sessions.set(name, s);
        return this.draw();
      }
      case "confirm-before":
        return this.ask(`${a[0]}? (y/n)`, null, () => this.does(a));
      case "command-prompt": {
        const s = this.here(), first = a[0] === "rename-window" ? this.title(s.at) : a[0] === "rename-session" ? s.name : "";
        return this.ask(a[0] ? `(${a[0]}) ` : ":", first, (said) => this.does(a[0] ? [...a, said] : wordsOf(said)));
      }
      case "display-message":
        return this.fill(o.rest.join(" "));
      case "list-keys":
        return `prefix, and then\n\n${BINDS.filter(([, , why]) => why).map(([k, , why]) => `  \x1b[33m${k.padEnd(6)}\x1b[0m ${why}`).join("\n")}\n\nprefix: \x1b[35m${this.opt.prefix!.replace("^", "Ctrl-")}\x1b[0m. All of them can be changed in ~/.tmux.conf\n`;
      case "bind-key": {
        const bare = o.has.has("n"), rest = a.filter((x) => !/^-[nr]$/.test(x)), [k, ...what] = rest;
        if (!k || what.length === 0) throw new No("bind what, to what?");
        (bare ? this.bare : this.binds).set(keyOf(k), what);
        return;
      }
      case "unbind-key":
        for (const k of o.rest) this.binds.delete(keyOf(k));
        return;
      case "set-option": {
        const rest = a.filter((x) => !/^-\w+$/.test(x)), [k = "", ...v] = rest;
        if (k === "mouse" || k === "default-terminal" || k === "escape-time" || k === "history-limit" || k === "mode-keys") return;
        if (!(k in this.opt)) throw new No(`invalid option: ${k}`);
        const was = this.opt[k]!, to = v.length > 0 ? v.join(" ") : was === "on" ? "off" : "on";
        this.opt[k] = k === "prefix" ? keyOf(to) : to;
        this.draw();
        return k === "synchronize-panes" && c === undefined && to === "on" ? "Suika is copying you. All of her" : undefined;
      }
      case "source-file":
        this.ready = false;
        return;
      default:
        throw new No(`unknown command: ${argv[0] ?? ""}`);
    }
  }

  private christen(w: Win, name: string): void {
    w.name = name.slice(0, 16);
    w.auto = !name;
  }

  private shut(s: Session): void {
    for (const w of [...s.wins]) for (const p of leaves(w.tree)) this.over(p);
  }

  // ── What there is to see ──

  private lay(): void {
    const { room, base } = this.st, s = this.now, w = s?.at ?? null;
    for (const e of room.querySelectorAll(".seam")) e.remove();
    base.el.classList.toggle("off", w !== null);
    for (const o of this.sessions.values()) for (const x of o.wins) for (const p of leaves(x.tree)) p.el.classList.toggle("off", x !== w || (x.zoom && p !== x.at));
    room.parentElement!.classList.toggle("cut", w !== null);
    room.classList.toggle("many", w !== null && !w.zoom && leaves(w.tree).length > 1);
    if (w) {
      leaves(w.tree).forEach((p, i) => (p.el.dataset.n = String(i + this.first)));
      for (const [p, b] of boxes(w.zoom ? ({ leaf: w.at } as Cut<Pane>) : w.tree)) {
        const st = p.el.style, e = 1e-6;
        p.el.classList.toggle("at", p === w.at);
        st.left = `calc(${b.x * 100}% + ${b.x > e ? 5 : 0}px)`;
        st.top = `calc(${b.y * 100}% + ${b.y > e ? 5 : 0}px)`;
        st.right = `calc(${(1 - b.x - b.w) * 100}% + ${b.x + b.w < 1 - e ? 5 : 0}px)`;
        st.bottom = `calc(${(1 - b.y - b.h) * 100}% + ${b.y + b.h < 1 - e ? 5 : 0}px)`;
      }
      if (!w.zoom) for (const m of seams(w.tree)) {
        const d = document.createElement("div");
        d.className = `seam ${m.of.row ? "v" : "h"}`;
        d.style.cssText = m.of.row ? `left:${m.x * 100}%;top:${m.y * 100}%;height:${m.h * 100}%` : `left:${m.x * 100}%;top:${m.y * 100}%;width:${m.w * 100}%`;
        for (let i = 0; i < 4; i++) {
          const eye = document.createElement("i"), u = 22 + i * 18 + ((i * 7) % 5);
          eye.style.cssText = m.of.row ? `left:${1 + (i % 2) * 2}px;top:${u}%;animation-delay:${i * -1.7}s` : `top:${2 + (i % 2) * 2}px;left:${u}%;animation-delay:${i * -1.7}s`;
          d.append(eye);
        }
        room.append(d);
        this.cuts.set(d, m);
      }
    }
    this.draw();
    this.st.keys(this.front.keys);
  }

  private readonly cuts = new WeakMap<Element, ReturnType<typeof seams<Pane>>[number]>();

  /** A gap can be pulled at. */
  private drag(e: PointerEvent): void {
    const d = e.target as HTMLElement, m = this.cuts.get(d.closest(".seam") ?? d);
    if (!m) return;
    e.preventDefault();
    const { room } = this.st, r = room.getBoundingClientRect();
    const move = (ev: PointerEvent): void => {
      const u = m.of.row ? ((ev.clientX - r.left) / r.width - m.all.x) / m.all.w : ((ev.clientY - r.top) / r.height - m.all.y) / m.all.h;
      m.of.r = bound(u);
      this.lay();
    };
    const up = (): void => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up, true);
      window.removeEventListener("pointercancel", up, true);
      this.front.focus();
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up, true);
    window.addEventListener("pointercancel", up, true);
  }

  private count(on: boolean): void {
    clearTimeout(this.numbered);
    this.numbered = on ? window.setTimeout(() => this.count(false), SHOWN_MS) : 0;
    this.st.room.classList.toggle("numbered", on && this.now !== null);
  }

  private clocks = new Set<Pane>();
  private clock(p: Pane): void {
    const t = clockLabel(this.st.minute()), rows = Array.from({ length: 6 }, (_, y) => [...t].map((ch) => {
      const n = Number(CLOCK[ch]![y]);
      return [4, 2, 1].map((b) => (n & b ? "\x1b[7m  \x1b[0m" : "  ")).join("");
    }).join("  "));
    p.show(rows.join("\n"));
    p.el.querySelector(".cover")!.classList.add("mid");
    this.clocks.add(p);
  }

  /** Once a second. */
  tick(): void {
    for (const p of this.clocks) {
      // Not if something else has been put up in the meantime
      if (p.el.querySelector(".cover.mid")) this.clock(p);
      else this.clocks.delete(p);
    }
    if (this.now) this.draw();
  }

  private title(w: Win): string {
    return w.auto ? w.at.running : w.name;
  }

  private mark(s: Session, w: Win): string {
    return `${w === s.at ? "*" : w === s.was ? "-" : ""}${w.zoom ? "Z" : ""}`;
  }

  private fill(text: string): string {
    const s = this.here(), t = clockLabel(this.st.minute());
    return text.replace(/#([SHWI])|#\{(\w+)\}|%([HMj])/g, (_, k: string | undefined, long: string | undefined, d: string | undefined) => (
      k === "S" || long === "session_name" ? s.name : k === "H" || long === "host" ? "kappa-tty" : k === "W" || long === "window_name" ? this.title(s.at) : k === "I" ? String(s.wins.indexOf(s.at) + this.first)
        : d === "H" ? t.slice(0, 2) : d === "M" ? t.slice(3) : d === "j" ? String(this.st.day() + 1) : ""));
  }

  private tell(text: string): void {
    this.told = text;
    this.toldUntil = performance.now() + 3200;
    this.draw();
    setTimeout(() => this.draw(), 3300);
  }

  /** `first` null: one letter is enough. */
  private ask(label: string, first: string | null, ok: (t: string) => void): void {
    let input: HTMLInputElement | null = null;
    if (first !== null) {
      input = document.createElement("input");
      input.value = first;
      for (const [k, v] of Object.entries({ autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": label })) input.setAttribute(k, v);
      input.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" && e.key !== "Escape") return;
        e.preventDefault();
        const said = input!.value;
        this.prompt = null;
        this.front.focus();
        this.draw();
        if (e.key === "Enter" && said.trim()) ok(said);
      });
    }
    this.prompt = { label, input, ok };
    this.draw();
    if (input) {
      input.focus({ preventScroll: true });
      input.select();
    } else this.st.keys(["y", "n"]);
  }

  private shown = "";
  private draw(): void {
    const { bar } = this.st, s = this.now, on = s !== null && (this.opt.status !== "off" || this.prompt !== null || performance.now() < this.toldUntil);
    bar.classList.toggle("on", on);
    if (!s || !on) return void (this.shown = "");
    const told = performance.now() < this.toldUntil ? this.told : "";
    const far = this.fill(this.opt["status-right"]!), near = this.fill(this.opt["status-left"]!);
    const wins = s.wins.map((w, i) => `${i + this.first}:${this.title(w)}${this.mark(s, w)}`);
    const all = [this.prompt?.label, told, near, ...wins, s.at.copy ? "[look back]" : far, this.opt["status-style"]].join("\n");
    if (all === this.shown) return;
    this.shown = all;
    const span = (t: string, cls = ""): HTMLElement => {
      const e = document.createElement("span");
      e.textContent = t;
      e.className = cls;
      return e;
    };
    const style = new Map((this.opt["status-style"] ?? "").split(",").map((p) => p.split("=") as [string, string]));
    bar.style.background = PAINTS[style.get("bg") ?? ""] ?? "";
    bar.style.color = PAINTS[style.get("fg") ?? ""] ?? "";
    if (this.prompt) {
      bar.replaceChildren(span(this.prompt.label));
      if (this.prompt.input) bar.append(this.prompt.input);
      return;
    }
    if (told) return bar.replaceChildren(span(told));
    bar.replaceChildren(span(near), ...s.wins.map((w, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = wins[i]!;
      b.className = w === s.at ? "at" : "";
      b.tabIndex = -1;
      b.onclick = () => this.go(w.at);
      return b;
    }), span(s.at.copy ? "[look back]" : far, "far"));
  }
}

/** `C-a`, `M-x`, `Space` and `PageUp`, as the panes call them. */
function keyOf(k: string): string {
  const m = /^C-(.)$/i.exec(k);
  if (m) return `^${m[1]!.toLowerCase()}`;
  return ({ Space: "space", PageUp: "pgup", PageDown: "pgdn", Left: "left", Right: "right", Up: "up", Down: "down", Enter: "enter", Escape: "esc", Tab: "tab" } as Record<string, string>)[k] ?? k;
}

function opts(args: readonly string[], withValue: string): { has: Set<string>; val: Map<string, string>; rest: string[] } {
  const has = new Set<string>(), val = new Map<string, string>(), rest: string[] = [];
  for (let i = 0; i < args.length; i++) {
    const a = args[i]!;
    if (rest.length > 0 || !/^-[A-Za-z]+$/.test(a)) {
      rest.push(a);
      continue;
    }
    for (const f of a.slice(1)) has.add(f);
    const f = a[a.length - 1]!;
    if (withValue.includes(f) && i + 1 < args.length) val.set(f, args[++i]!);
  }
  return { has, val, rest };
}
