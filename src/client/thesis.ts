/**
 * The Danmaku Thesis Office: write a spell card, survive it yourself, face the panel, share the link.
 * Loaded on demand. It covers the whole screen and owns the keyboard while open, so the campus behind it rests.
 */
import {
  COLORS, decodeThesis, encodeThesis, FIELD_H, FIELD_W, FPS, inputCode, judgeThesis, KINDS, makeEmitter, MAX_EMITTERS,
  MIN_BULLETS_TO_DEFEND, PRESETS, randomCard, runReplay, sanitizeCard, SHAPES, SpellSim, starterCard,
  type Emitter, type EmitterKey, type SpellCard, type Verdict,
} from "../shared/spellcard";
import { appUrl } from "./base";
import { buzz } from "./haptics";
import { linkTo } from "./link";
import { playSfx } from "./sfx";
import type { SkinDef } from "./sprites";
import { safeLocalGet, safeLocalSet } from "./stored";
import { paintDiploma, ThesisArt } from "./thesis_art";

const STORE_KEY = "rtu.thesis";

export interface ThesisCallbacks {
  skins: ReadonlyArray<SkinDef>;
  author(): { name: string; skin: number };
  announce(text: string): void;
  /** The author was hit, or passed a defence */
  onResult(result: "fail" | "thesis"): void;
  onClose(): void;
}

type Mode = "edit" | "ready" | "defend" | "fail" | "verdict" | "read" | "watch" | "beaten";

interface SliderDef {
  key: EmitterKey;
  label: string;
  min: number;
  max: number;
  show(v: number): string;
  /** Shapes this parameter affects (all if omitted) */
  shapes?: ReadonlyArray<number>;
}

const signed = (v: number, unit: string) => `${v > 0 ? "+" : ""}${v}${unit}`;
const MAIN_SLIDERS: ReadonlyArray<SliderDef> = [
  { key: "count", label: "Bullets", min: 1, max: 32, show: (v) => `${v}` },
  { key: "interval", label: "Every", min: 4, max: 120, show: (v) => `${(v / FPS).toFixed(2)} s` },
  { key: "speed", label: "Speed", min: 10, max: 80, show: (v) => `${v}` },
  { key: "spin", label: "Rotation", min: -90, max: 90, show: (v) => signed(v, "°"), shapes: [0, 1, 2, 4] },
  { key: "spread", label: "Fan width", min: 2, max: 72, show: (v) => `${v * 5}°`, shapes: [1, 2, 3] },
];
const FINE_SLIDERS: ReadonlyArray<SliderDef> = [
  { key: "curve", label: "Bend", min: -90, max: 90, show: (v) => signed(v, "°/s") },
  { key: "accel", label: "Acceleration", min: -20, max: 20, show: (v) => signed(v, "") },
  { key: "spinAccel", label: "Rotation growth", min: -50, max: 50, show: (v) => signed(v / 10, "°"), shapes: [0, 1, 2, 4] },
  { key: "offset", label: "Sideways", min: -30, max: 30, show: (v) => signed(v * 4, " px"), shapes: [0, 1, 2, 4] },
  { key: "start", label: "Enters at", min: 0, max: 78, show: (v) => `${v / 2} s` },
  { key: "end", label: "Leaves at", min: 1, max: 80, show: (v) => (v >= 80 ? "the end" : `${v / 2} s`) },
];

const CSS = `
#thesis{position:fixed;inset:0;z-index:60;display:none;background:#15111f;color:#efe9dc;font:13px/1.45 system-ui,sans-serif;overscroll-behavior:contain;
 padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}
#thesis.open{display:flex;flex-direction:column}
#thesis *{box-sizing:border-box}
#thesis header{display:flex;align-items:center;gap:12px;padding:10px 16px;border-bottom:1px solid #3a3150}
#thesis header b{font:600 16px Georgia,"Noto Serif CJK JP",serif;color:#fde68a}
#thesis header span{color:#a79fba;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#thesis main{flex:1;min-height:0;display:flex;justify-content:center;gap:24px;padding:16px}
#thesis .stage{position:relative;flex:1 1 0;min-width:0;max-width:760px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}
#thesis canvas.field{display:block;border-radius:6px;box-shadow:0 0 0 2px #4a3f66;touch-action:none}
#thesis .overlay{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;font:700 44px Georgia,serif;color:#fff;text-shadow:0 2px 12px #000}
#thesis .scrub{width:100%;max-width:420px;display:flex;gap:10px;align-items:center;color:#a79fba;font-variant-numeric:tabular-nums}
#thesis .scrub input{flex:1}
#thesis .side{flex:0 1 400px;min-width:0;overflow-y:auto;padding-right:6px;display:flex;flex-direction:column;gap:12px;scrollbar-width:thin;scrollbar-color:#4a3f66 transparent}
#thesis.playing .side,#thesis.playing .scrub,#thesis.result .scrub{display:none}
#thesis.playing .stage{touch-action:none}
#thesis h2{font:600 22px/1.25 Georgia,"Noto Serif CJK JP",serif;color:#fff;margin:0;overflow-wrap:anywhere}
#thesis p{margin:0;color:#cfc7dd}
#thesis button{font:inherit;color:#efe9dc;background:#2a2340;border:1px solid #4a3f66;border-radius:6px;padding:7px 12px;cursor:pointer}
#thesis button:hover{background:#3a3158}
#thesis button:disabled{opacity:.45;cursor:default}
#thesis :focus-visible{outline:2px solid #fde68a;outline-offset:1px}
#thesis button.on{border-color:#fde68a;background:#463a63}
#thesis button.go{background:#b4233c;border-color:#e0506a;color:#fff;font-weight:600;padding:11px 16px;font-size:15px}
#thesis button.go:hover{background:#cc2f4a}
#thesis .row{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
#thesis .row.fill>button{flex:1}
#thesis .chip{padding:4px;width:42px;height:38px;display:grid;place-items:center;position:relative}
#thesis .chip canvas,#thesis .chip i{display:block}
#thesis .chip i{width:20px;height:20px;border-radius:50%}
#thesis input[type=text]{width:100%;font:600 17px Georgia,"Noto Serif CJK JP",serif;color:#fff;background:#0f0c18;border:1px solid #4a3f66;border-radius:6px;padding:9px 11px}
#thesis input[type=range]{accent-color:#e0506a;min-width:0}
#thesis label.sl{display:grid;grid-template-columns:104px 1fr 62px;gap:10px;align-items:center;min-height:26px}
#thesis label.sl output{text-align:right;color:#fde68a;font-variant-numeric:tabular-nums}
#thesis .note{color:#a79fba;font-size:12px}
#thesis summary{cursor:pointer;color:#cfc7dd;padding:4px 0}
#thesis .desk{position:sticky;bottom:0;background:#15111f;padding:10px 0 2px;border-top:1px solid #3a3150;display:flex;flex-direction:column;gap:8px;margin-top:auto}
#thesis .face{width:48px;height:48px;padding:0;background-repeat:no-repeat;background-color:#2a2340;image-rendering:pixelated}
#thesis .exam{flex:none;display:grid;grid-template-columns:92px 1fr auto;gap:12px;align-items:center;background:#211b33;border-radius:8px;overflow:hidden;animation:th-in .4s both}
#thesis .exam img{width:92px;height:84px;object-fit:cover;object-position:50% 12%;display:block}
#thesis .exam strong{color:#fff}
#thesis .exam em{color:#cfc7dd;font-family:Georgia,serif}
#thesis .exam .mark{font:700 28px Georgia,serif;color:#fde68a;padding-right:14px}
#thesis .seal{display:flex;gap:18px;padding:8px 0 8px 10px;align-items:center;animation:th-in .3s 1.5s both}
#thesis .seal span{font:700 62px/88px "Noto Serif CJK JP","Hiragino Mincho ProN",serif;width:96px;height:96px;text-align:center;color:#ff5a74;border:5px solid #ff5a74;border-radius:6px;transform:rotate(-7deg);animation:th-stamp .28s 1.5s both}
@keyframes th-in{from{opacity:0;transform:translateY(8px)}}
@keyframes th-stamp{from{opacity:0;transform:rotate(-7deg) scale(2.4)}}
@media (prefers-reduced-motion:reduce){#thesis .exam,#thesis .seal,#thesis .seal span{animation:none}}
@media (max-width:820px){#thesis main{flex-direction:column;gap:10px;padding:10px}#thesis:not(.playing) .stage{flex:0 0 44%}#thesis .side{flex:1 1 0}#thesis header span{display:none}#thesis header b{flex:1}}
@media (pointer:coarse){#thesis label.sl{min-height:36px}#thesis .chip{width:44px;height:44px}}
`;

type Child = Node | string | null | false;
function h<K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]> = {}, ...kids: Child[]): HTMLElementTagNameMap[K] {
  const el = Object.assign(document.createElement(tag), props);
  for (const k of kids) if (k) el.append(k);
  return el;
}

export class ThesisOffice {
  isOpen = false;
  private mode: Mode = "edit";
  private card: SpellCard;
  /** Inputs of the author's own clear; dropped as soon as the card changes. */
  private proof: Uint8Array | null = null;
  private graze = 0;
  private guestGraze = 0;
  /** A thesis opened from a link, or null while working on one's own. */
  private guest: { card: SpellCard; replay: Uint8Array | null; graze: number } | null = null;
  /** Set while the office hosts a duel: a win ends it and reports back. */
  private duelWon: (() => void) | null = null;
  private layer = 0;
  private undo: string[] = [];
  private undoKey = "";
  private attempts = 0;

  private sim: SpellSim;
  private log = new Uint8Array(0);
  private raf = 0;
  private last = 0;
  private acc = 0;
  private modeAt = 0;
  private paused = false;
  private stale = false;
  private statsTimer = 0;
  private art = new ThesisArt(2);
  private icons = new ThesisArt(2);
  private readonly keys = new Set<string>();
  private drag: { id: number; x: number; y: number; tx: number; ty: number } | null = null;
  private readonly sheets = new Map<number, HTMLImageElement>();

  private readonly root: HTMLElement;
  private readonly field: HTMLCanvasElement;
  private readonly g: CanvasRenderingContext2D;
  private readonly stage: HTMLElement;
  private readonly side: HTMLElement;
  private readonly overlay: HTMLElement;
  private readonly subtitle: HTMLElement;
  private readonly scrub: HTMLInputElement;
  private readonly scrubTime: HTMLElement;
  private readonly playBtn: HTMLButtonElement;
  private statsEl: HTMLElement | null = null;
  private goBtn: HTMLButtonElement | null = null;
  private undoBtn: HTMLButtonElement | null = null;
  private verdictRow: HTMLElement | null = null;

  constructor(private readonly cb: ThesisCallbacks) {
    document.head.append(h("style", { textContent: CSS }));
    this.field = h("canvas", { className: "field" });
    this.g = this.field.getContext("2d", { alpha: false })!;
    this.overlay = h("div", { className: "overlay" });
    this.overlay.setAttribute("aria-live", "polite");
    this.scrub = h("input", { type: "range", min: "0" });
    this.scrub.setAttribute("aria-label", "Preview time");
    this.scrubTime = h("span");
    this.playBtn = h("button", { type: "button", onclick: () => this.setPaused(!this.paused) });
    this.scrub.oninput = () => { this.setPaused(true); this.seek(Number(this.scrub.value)); };
    this.stage = h("div", { className: "stage" }, this.field, this.overlay, h("div", { className: "scrub" }, this.playBtn, this.scrub, this.scrubTime));
    this.side = h("div", { className: "side" });
    this.subtitle = h("span");
    this.root = h(
      "div", { id: "thesis", tabIndex: -1 },
      h("header", {}, h("b", { textContent: "📜 Danmaku Thesis Office" }), this.subtitle, h("button", { type: "button", textContent: "Back to campus", onclick: () => this.close() })),
      h("main", {}, this.stage, this.side)
    );
    this.root.setAttribute("role", "dialog");
    this.root.setAttribute("aria-modal", "true");
    this.root.setAttribute("aria-label", "Danmaku Thesis Office");
    document.body.append(this.root);

    const saved = decodeThesis(safeLocalGet(STORE_KEY));
    const me = cb.author();
    this.card = saved?.card ?? starterCard(me.name, me.skin);
    this.proof = saved?.replay ?? null;
    this.graze = saved?.graze ?? 0;
    this.sim = new SpellSim(this.card, false);

    // Capture phase: nothing typed here may reach the campus controls. Releases still pass, so no key gets stuck.
    window.addEventListener("keydown", (e) => { if (this.isOpen) this.onKey(e); }, true);
    window.addEventListener("keyup", (e) => { this.keys.delete(e.code); }, true);
    window.addEventListener("blur", () => this.keys.clear());
    window.addEventListener("resize", () => { if (this.isOpen) this.fit(); });
    for (const t of ["pointerdown", "pointerup", "pointermove", "touchmove", "wheel"]) this.root.addEventListener(t, (e) => e.stopPropagation(), { passive: true });
    // The whole stage steers, so a thumb can stay below the field
    this.stage.addEventListener("pointerdown", (e) => {
      if (this.mode !== "defend" && this.mode !== "ready") return;
      this.stage.setPointerCapture(e.pointerId);
      this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, tx: this.sim.px, ty: this.sim.py };
    });
    this.stage.addEventListener("pointermove", (e) => {
      const d = this.drag;
      if (!d || d.id !== e.pointerId) return;
      const s = FIELD_W / this.field.clientWidth;
      d.tx = Math.max(8, Math.min(FIELD_W - 8, d.tx + (e.clientX - d.x) * s));
      d.ty = Math.max(16, Math.min(FIELD_H - 12, d.ty + (e.clientY - d.y) * s));
      d.x = e.clientX;
      d.y = e.clientY;
    });
    const drop = (e: PointerEvent) => { if (this.drag?.id === e.pointerId) this.drag = null; };
    this.stage.addEventListener("pointerup", drop);
    this.stage.addEventListener("pointercancel", drop);
  }

  /** Open the office, or a shared thesis. Returns false if the link is unreadable. */
  open(link?: string): boolean {
    const shared = link ? decodeThesis(link) : null;
    if (link && !shared) return false;
    this.guest = shared;
    this.duelWon = null;
    this.show(shared ? "read" : "edit");
    return true;
  }

  /** Straight into somebody's card; `onWin` runs once it is cleared and the office has closed. */
  duel(card: SpellCard, onWin: () => void): void {
    this.guest = { card, replay: null, graze: 0 };
    this.duelWon = onWin;
    this.attempts = 0;
    this.show("ready");
  }

  private show(mode: Mode): void {
    if (!this.isOpen) {
      this.isOpen = true;
      this.root.classList.add("open");
      this.last = performance.now();
      this.raf = requestAnimationFrame(this.tick);
    }
    this.enter(mode);
    this.root.focus({ preventScroll: true });
  }

  close(): void {
    if (!this.isOpen) return;
    this.isOpen = false;
    cancelAnimationFrame(this.raf);
    window.clearTimeout(this.statsTimer);
    this.keys.clear();
    this.drag = null;
    this.root.classList.remove("open", "playing");
    this.cb.onClose();
  }

  /** A card is being fought right now. */
  get isFighting(): boolean {
    return this.isOpen && (this.mode === "ready" || this.mode === "defend");
  }

  private get current(): SpellCard {
    return this.guest?.card ?? this.card;
  }

  // --- Modes --------------------------------------------------------------------------------------------

  private enter(mode: Mode): void {
    this.mode = mode;
    this.modeAt = performance.now();
    this.acc = 0;
    this.overlay.textContent = "";
    this.drag = null;
    const playing = mode === "ready" || mode === "defend" || mode === "watch";
    this.root.classList.toggle("playing", playing);
    this.root.classList.toggle("result", mode === "fail" || mode === "verdict" || mode === "beaten");
    if (mode === "ready") {
      this.sim = new SpellSim(this.current);
      this.log = new Uint8Array(this.sim.total);
      this.attempts++;
      playSfx("spell");
      this.root.focus({ preventScroll: true });
    } else if (mode === "watch" || mode === "verdict") {
      this.sim = new SpellSim(this.current);
    } else if (mode === "edit" || mode === "read") {
      this.sim = new SpellSim(this.current, false);
      this.setPaused(false);
      this.attempts = 0;
    }
    this.subtitle.textContent =
      mode === "ready" || mode === "defend" ? "Arrows, WASD or drag to move · hold Shift for precision · Esc to stop"
      : mode === "watch" ? "Replay of the author's defence · Esc to stop"
      : this.guest ? `Submitted by ${this.guest.card.author}`
      : "Write a spell card you can survive yourself";
    if (mode === "edit") this.renderEditor();
    else if (mode === "read") this.renderReader();
    else if (mode === "fail") this.renderFail();
    else if (mode === "verdict") this.renderVerdict();
    else if (mode === "beaten") this.renderBeaten();
    if (!playing) this.side.scrollTop = 0;
    this.fit();
  }

  private readonly tick = (ts: number): void => {
    if (!this.isOpen) return;
    this.raf = requestAnimationFrame(this.tick);
    let dt = Math.min(100, ts - this.last);
    this.last = ts;
    // A 60 Hz display gets exactly one step per frame instead of a jittery zero or two
    if (dt > 14 && dt < 19.5) dt = 1000 / FPS;
    const since = ts - this.modeAt;
    if (this.stale) { this.stale = false; this.rebuild(); }

    if (this.mode === "ready") {
      const n = 3 - Math.floor(since / 600);
      this.overlay.textContent = n > 0 ? String(n) : "";
      if (n <= 0) this.enterDefend();
    } else if (!(this.paused && (this.mode === "edit" || this.mode === "read"))) {
      this.acc += dt;
      while (this.acc >= 1000 / FPS - 0.01) {
        this.acc -= 1000 / FPS;
        if (!this.advance()) break;
      }
    }
    this.draw(ts);
  };

  private enterDefend(): void {
    this.mode = "defend";
    this.modeAt = performance.now();
    this.acc = 0;
  }

  /** One simulator step for the current mode; false once the mode has changed. */
  private advance(): boolean {
    const sim = this.sim;
    switch (this.mode) {
      case "defend": {
        const code = this.input();
        this.log[sim.frame] = code;
        sim.step(code);
        if (sim.hit) { playSfx("headbutt"); buzz("heavy"); this.cb.onResult("fail"); this.enter("fail"); return false; }
        if (sim.cleared) { this.finish(); return false; }
        return true;
      }
      case "watch":
      case "verdict": {
        const replay = this.guest ? this.guest.replay : this.proof;
        if (!sim.over) { sim.step(replay?.[sim.frame] ?? 0); return true; }
        if (this.mode === "watch") { this.enter(this.guest ? "read" : "edit"); return false; }
        this.sim = new SpellSim(sim.card);
        return true;
      }
      case "edit":
      case "read":
        if (sim.over) this.sim = new SpellSim(sim.card, false);
        else sim.step(0);
        return true;
      default:
        return false;
    }
  }

  private finish(): void {
    const { cleared, graze } = runReplay(this.current, this.log);
    if (this.duelWon) {
      const won = this.duelWon;
      playSfx("catch");
      buzz("success");
      this.close();
      won();
      return;
    }
    if (this.guest) { this.guestGraze = graze; playSfx("catch"); buzz("success"); this.enter("beaten"); return; }
    if (!cleared) { this.enter("edit"); return; }
    this.proof = this.log;
    this.graze = graze;
    this.save();
    buzz("success");
    this.cb.onResult("thesis");
    this.enter("verdict");
    window.setTimeout(() => { if (this.isOpen && this.mode === "verdict") playSfx("stamp"); }, 1500);
  }

  private input(): number {
    const on = (...c: string[]) => c.some((k) => this.keys.has(k));
    const dx = (on("ArrowRight", "KeyD") ? 1 : 0) - (on("ArrowLeft", "KeyA") ? 1 : 0);
    const dy = (on("ArrowDown", "KeyS") ? 1 : 0) - (on("ArrowUp", "KeyW") ? 1 : 0);
    const focus = on("ShiftLeft", "ShiftRight");
    if (dx || dy || !this.drag) return inputCode(dx, dy, focus);
    const tx = this.drag.tx - this.sim.px;
    const ty = this.drag.ty - this.sim.py;
    const d = Math.hypot(tx, ty);
    if (d < 0.9) return 9;
    const o = Math.round(Math.atan2(ty, tx) / (Math.PI / 4)) * (Math.PI / 4);
    return inputCode(Math.round(Math.cos(o)), Math.round(Math.sin(o)), d < 4);
  }

  private onKey(e: KeyboardEvent): void {
    e.stopImmediatePropagation();
    if (e.metaKey || e.ctrlKey || e.altKey) {
      if (this.mode === "edit" && e.code === "KeyZ" && !(e.target instanceof HTMLInputElement && e.target.type === "text")) { e.preventDefault(); this.undoLast(); }
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      if (this.mode === "edit" || this.mode === "read" || this.duelWon) this.close();
      else this.enter(this.guest ? "read" : "edit");
      return;
    }
    if (this.mode === "ready" || this.mode === "defend") {
      if (e.key !== "Tab") e.preventDefault();
      this.keys.add(e.code);
    } else if (this.mode === "fail" && e.code === "KeyR") {
      e.preventDefault();
      this.enter("ready");
    }
  }

  // --- Stage --------------------------------------------------------------------------------------------

  private fit(): void {
    const playing = this.root.classList.contains("playing");
    const w = this.stage.clientWidth;
    const hh = this.stage.clientHeight - (playing ? 0 : 44);
    const s = Math.max(0.4, Math.min(w / FIELD_W, hh / FIELD_H));
    const k = Math.max(1, Math.min(3, Math.round(s * (window.devicePixelRatio || 1) * 4) / 4));
    this.field.style.width = `${Math.floor(FIELD_W * s)}px`;
    this.field.style.height = `${Math.floor(FIELD_H * s)}px`;
    if (this.art.k !== k || this.field.width !== Math.round(FIELD_W * k)) {
      this.art = new ThesisArt(k);
      this.field.width = Math.round(FIELD_W * k);
      this.field.height = Math.round(FIELD_H * k);
    }
  }

  private sheet(skin: number): HTMLImageElement | null {
    const def = this.cb.skins[skin] ?? this.cb.skins[0];
    if (!def) return null;
    let img = this.sheets.get(skin);
    if (!img) {
      img = new Image();
      img.src = appUrl(`content/sprites/${def.sprite}`);
      this.sheets.set(skin, img);
    }
    return img;
  }

  private draw(ts: number): void {
    const m = this.mode;
    const live = m !== "edit" && m !== "read";
    const player = !live ? null : m === "watch" || m === "verdict" ? this.current.skin : this.cb.author().skin;
    const burst = m === "fail" ? Math.min(1, (ts - this.modeAt) / 600) : 0;
    this.art.draw(this.g, this.sim, {
      boss: this.sheet(this.current.skin),
      player: player === null ? null : this.sheet(player),
      playerAlpha: m === "fail" ? 1 - burst : this.sim.focus ? 0.6 : 1,
      hitbox: live && m !== "fail" && (this.sim.focus || this.drag !== null || m === "watch" || m === "verdict"),
      burst: burst < 1 ? burst : 0,
    });
    if (!live) {
      const sec = Math.floor(this.sim.frame / FPS);
      const text = `${sec} / ${this.current.duration} s`;
      if (this.scrubTime.textContent !== text) this.scrubTime.textContent = text;
      if (document.activeElement !== this.scrub || !this.paused) this.scrub.value = String(this.sim.frame);
    }
  }

  private setPaused(on: boolean): void {
    this.paused = on;
    this.playBtn.textContent = on ? "Play" : "Pause";
    this.scrub.max = String(this.current.duration * FPS - 1);
  }

  private seek(frame: number): void {
    const sim = new SpellSim(this.current, false);
    while (sim.frame < frame && !sim.over) sim.step(0);
    this.sim = sim;
  }

  private rebuild(): void {
    this.scrub.max = String(this.card.duration * FPS - 1);
    this.seek(Math.min(this.sim.frame, this.card.duration * FPS - 1));
  }

  // --- Editing ------------------------------------------------------------------------------------------

  /** Record an undo point; repeated changes to the same control count as one. */
  private touch(key: string): void {
    if (key !== this.undoKey || key === "") {
      this.undo.push(encodeThesis(this.card, this.proof));
      if (this.undo.length > 60) this.undo.shift();
    }
    this.undoKey = key;
  }

  private changed(): void {
    this.proof = null;
    this.stale = true;
    this.verdictRow?.remove();
    if (this.undoBtn) this.undoBtn.disabled = false;
    window.clearTimeout(this.statsTimer);
    this.statsTimer = window.setTimeout(() => { this.save(); this.updateStats(); }, 160);
  }

  private save(): void {
    safeLocalSet(STORE_KEY, encodeThesis(this.card, this.proof));
  }

  private replaceCard(card: SpellCard): void {
    this.touch("");
    this.card = card;
    this.layer = 0;
    this.changed();
    this.sim = new SpellSim(card, false);
    this.setPaused(false);
    this.renderEditor();
  }

  private undoLast(): void {
    const prev = decodeThesis(this.undo.pop() ?? "");
    if (!prev) return;
    this.undoKey = "";
    this.card = prev.card;
    this.proof = prev.replay;
    this.graze = prev.graze;
    this.layer = Math.min(this.layer, this.card.emitters.length - 1);
    this.save();
    this.stale = true;
    this.renderEditor();
  }

  private updateStats(): void {
    if (this.mode !== "edit" || !this.statsEl || !this.goBtn) return;
    const sim = new SpellSim(this.card, false);
    while (!sim.over) sim.step(0);
    const thin = sim.fired < MIN_BULLETS_TO_DEFEND;
    this.statsEl.textContent = thin
      ? `${sim.fired} bullets. The panel wants at least ${MIN_BULLETS_TO_DEFEND}.`
      : `${sim.fired} bullets, up to ${sim.peak} on screen at once`;
    this.goBtn.disabled = thin;
  }

  private slider(d: { label: string; min: number; max: number; show(v: number): string }, value: number, id: string, set: (v: number) => void): HTMLElement {
    const out = h("output", { textContent: d.show(value) });
    const input = h("input", { type: "range", min: String(d.min), max: String(d.max), value: String(value) });
    input.oninput = () => {
      const v = Number(input.value);
      this.touch(id);
      set(v);
      out.textContent = d.show(v);
      this.changed();
    };
    return h("label", { className: "sl" }, h("span", { textContent: d.label }), input, out);
  }

  private chip(label: string, on: boolean, content: Child, pick: () => void): HTMLButtonElement {
    const b = h("button", { type: "button", className: `chip${on ? " on" : ""}`, title: label, onclick: pick }, content);
    b.setAttribute("aria-label", label);
    b.setAttribute("aria-pressed", String(on));
    return b;
  }

  private icon(kind: number, color: number): HTMLCanvasElement {
    const src = this.icons.bullet(kind, color);
    const c = h("canvas", { width: src.width, height: src.height });
    c.style.width = `${src.width / 2}px`;
    c.getContext("2d")!.drawImage(src, 0, 0);
    return c;
  }

  private renderEditor(): void {
    const card = this.card;
    const e = card.emitters[this.layer]!;
    const structural = (f: () => void) => () => { this.touch(""); f(); this.changed(); this.renderEditor(); };
    const set = <K extends EmitterKey>(k: K, v: Emitter[K]) => structural(() => { e[k] = v; });

    const name = h("input", { type: "text", value: card.name, maxLength: 48, spellcheck: false });
    name.setAttribute("aria-label", "Spell card name");
    name.oninput = () => { this.touch("name"); card.name = name.value; this.changed(); };
    name.onchange = () => { name.value = card.name = sanitizeCard(card).name; };

    const layers = h("div", { className: "row" });
    card.emitters.forEach((em, i) => layers.append(this.chip(`Layer ${i + 1}`, i === this.layer, this.icon(em.kind, em.color), () => { this.layer = i; this.renderEditor(); })));
    if (card.emitters.length < MAX_EMITTERS) {
      layers.append(this.chip("Add a layer", false, "+", structural(() => {
        card.emitters.push(makeEmitter({ color: (e.color + 4) % 8, spin: -e.spin || 7, start: 6 }));
        this.layer = card.emitters.length - 1;
      })));
    }
    if (card.emitters.length > 1) {
      layers.append(h("button", { type: "button", textContent: "Remove layer", onclick: structural(() => { card.emitters.splice(this.layer, 1); this.layer = Math.max(0, this.layer - 1); }) }));
    }

    const applies = (d: SliderDef) => !d.shapes || d.shapes.includes(e.shape);
    const sliders = (list: ReadonlyArray<SliderDef>) =>
      list.filter(applies).map((d) => this.slider(d, e[d.key], `${this.layer}.${d.key}`, (v) => { e[d.key] = v; }));

    const wasOpen = this.side.querySelector("details")?.open ?? false;
    const mirror = h("button", { type: "button", textContent: "Mirrored twin", className: e.mirror ? "on" : "", onclick: set("mirror", e.mirror ? 0 : 1) });
    mirror.setAttribute("aria-pressed", String(e.mirror === 1));
    const me = this.cb.author();
    const reading = h("div", { className: "row" }, ...PRESETS.map((p) => {
      const skin = Math.max(0, this.cb.skins.findIndex((s) => s.id === p.charId));
      const b = h("button", { type: "button", className: "face", title: `${p.card.author}: ${p.card.name}`, onclick: () => this.replaceCard(sanitizeCard({ ...p.card, author: me.name, skin: me.skin })) });
      b.setAttribute("aria-label", `Start from ${p.card.author}'s ${p.card.name}`);
      const def = this.cb.skins[skin];
      if (def) { b.style.backgroundImage = `url("${appUrl(`content/sprites/${def.sprite}`)}")`; b.style.backgroundSize = "144px 192px"; b.style.backgroundPosition = "-49px -1px"; }
      return b;
    }));

    this.undoBtn = h("button", { type: "button", textContent: "Undo", disabled: this.undo.length === 0, onclick: () => this.undoLast() });
    this.verdictRow = this.proof && h("div", { className: "row fill" }, h("button", { type: "button", textContent: "Show the panel's verdict", onclick: () => this.enter("verdict") }));
    this.statsEl = h("p", { className: "note" });
    this.goBtn = h("button", { type: "button", className: "go", textContent: "Defend this thesis", onclick: () => this.startDefence() });
    this.side.replaceChildren(
      name,
      h("div", { className: "row fill" },
        h("button", { type: "button", textContent: "Surprise me", onclick: () => this.replaceCard(randomCard(me.name, me.skin)) }),
        this.undoBtn),
      h("p", { className: "note", textContent: "Or start from a classic on the reading list:" }),
      reading,
      layers,
      h("div", { className: "row" }, ...SHAPES.map((s, i) => {
        const b = h("button", { type: "button", textContent: s, className: i === e.shape ? "on" : "", onclick: set("shape", i) });
        b.setAttribute("aria-pressed", String(i === e.shape));
        return b;
      })),
      h("div", { className: "row" }, ...KINDS.map((s, i) => this.chip(s, i === e.kind, this.icon(i, e.color), set("kind", i)))),
      h("div", { className: "row" }, ...COLORS.map((s, i) => {
        const dot = h("i");
        dot.style.background = this.hue(i);
        return this.chip(s, i === e.color, dot, set("color", i));
      })),
      h("div", {}, ...sliders(MAIN_SLIDERS)),
      h("details", { open: wasOpen }, h("summary", { textContent: "Fine print" }), ...sliders(FINE_SLIDERS), h("div", { className: "row" }, mirror)),
      h("div", {},
        this.slider({ label: "Card length", min: 10, max: 40, show: (v) => `${v} s` }, card.duration, "duration", (v) => { card.duration = v; }),
        this.slider({ label: "Climax", min: 0, max: 100, show: (v) => (v === 0 ? "steady" : `+${v}%`) }, card.climax, "climax", (v) => { card.climax = v; })),
      h("div", { className: "desk" }, this.statsEl, this.goBtn,
        this.verdictRow)
    );
    this.updateStats();
  }

  private hue(i: number): string {
    return ["#f43f5e", "#fb923c", "#facc15", "#34d399", "#38bdf8", "#6366f1", "#c084fc", "#f9a8d4"][i]!;
  }

  private startDefence(): void {
    if (!this.guest) {
      const me = this.cb.author();
      this.card = sanitizeCard({ ...this.card, author: me.name, skin: me.skin });
      this.save();
    }
    this.enter("ready");
  }

  // --- Outcomes -----------------------------------------------------------------------------------------

  private renderFail(): void {
    const left = Math.max(0, this.sim.total - this.sim.frame) / FPS;
    this.side.replaceChildren(
      h("h2", { textContent: this.guest ? "Struck down" : "Returned for revisions" }),
      h("p", { textContent: `${(this.sim.frame / FPS).toFixed(1)} seconds survived, ${left.toFixed(1)} to go. That was attempt ${this.attempts}.` }),
      h("p", { className: "note", textContent: this.guest ? "Dragging is relative: your finger can stay off the bullets." : "A thesis only counts if its author can clear it. No shame in lowering a slider." }),
      h("button", { type: "button", className: "go", textContent: "Try again (R)", onclick: () => this.enter("ready") }),
      this.duelWon
        ? h("button", { type: "button", textContent: "Retreat for now", onclick: () => this.close() })
        : h("button", { type: "button", textContent: this.guest ? "Back to the thesis" : "Back to the desk", onclick: () => this.enter(this.guest ? "read" : "edit") })
    );
  }

  private examiners(v: Verdict): HTMLElement[] {
    return v.panel.map((p, i) => {
      const el = h("div", { className: "exam" },
        h("img", { src: appUrl(`content/portraits/${p.examiner.toLowerCase()}-mobile.webp`), alt: "" }),
        h("div", {}, h("strong", { textContent: `${p.examiner} · ${p.subject}` }), h("br"), h("em", { textContent: `“${p.remark}”` })),
        h("div", { className: "mark", textContent: String(p.score) }));
      el.style.animationDelay = `${0.2 + i * 0.4}s`;
      return el;
    });
  }

  private seal(v: Verdict): HTMLElement {
    return h("div", { className: "seal" }, h("span", { textContent: v.grade }),
      h("div", {}, h("h2", { textContent: v.honours }), h("p", { textContent: `Average ${v.average} · ${this.guest ? this.guest.graze : this.graze} graze` })));
  }

  private shareUrl(): string {
    const t = this.guest ? encodeThesis(this.guest.card, this.guest.replay) : encodeThesis(this.card, this.proof);
    return linkTo("thesis", t);
  }

  private copyButton(): HTMLElement {
    const box = h("div", { className: "row fill" });
    const btn = h("button", { type: "button", textContent: "Copy share link" });
    btn.onclick = async () => {
      try {
        await navigator.clipboard.writeText(this.shareUrl());
        btn.textContent = "Link copied";
        buzz("light");
      } catch {
        const field = h("input", { type: "text", readOnly: true, value: this.shareUrl() });
        field.setAttribute("aria-label", "Share link");
        box.replaceChildren(field);
        field.select();
      }
    };
    box.append(btn);
    return box;
  }

  private renderVerdict(): void {
    const v = judgeThesis(this.card, this.graze);
    const say = h("button", { type: "button", textContent: "Announce it" });
    say.onclick = () => { this.cb.announce(`📜 Thesis accepted! ${this.card.name} (${v.grade})`); say.disabled = true; say.textContent = "Announced"; };
    const copy = this.copyButton();
    copy.append(h("button", { type: "button", textContent: "Save diploma", onclick: () => this.saveDiploma(v) }), say);
    this.side.replaceChildren(
      h("h2", { textContent: this.card.name }),
      ...this.examiners(v),
      this.seal(v),
      copy,
      h("p", { className: "note", textContent: "The link carries your defence, so anyone who opens it can watch the proof or try the card." }),
      h("button", { type: "button", textContent: "Back to the desk", onclick: () => this.enter("edit") })
    );
  }

  private saveDiploma(v: Verdict): void {
    if (!this.proof) return;
    const c = paintDiploma(this.card, this.proof, this.graze, v, this.sheet(this.card.skin));
    c.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      h("a", { href: url, download: "real-touhou-university-diploma.png" }).click();
      window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
    }, "image/png");
    playSfx("shutter");
  }

  private renderReader(): void {
    const t = this.guest!;
    const v = t.replay ? judgeThesis(t.card, t.graze) : null;
    this.side.replaceChildren(
      h("h2", { textContent: t.card.name }),
      h("p", { textContent: `A ${t.card.duration}-second spell card by ${t.card.author}.` }),
      h("p", { textContent: t.replay
        ? `Proof checked: your browser just replayed the author's defence, and it holds. ${t.graze} graze, no misses.`
        : "This one has not been defended yet. Nobody has proved it can be cleared." }),
      h("button", { type: "button", className: "go", textContent: "Challenge this card", onclick: () => this.enter("ready") }),
      h("div", { className: "row fill" },
        t.replay && h("button", { type: "button", textContent: "Watch the defence", onclick: () => this.enter("watch") }),
        h("button", { type: "button", textContent: "Write my own", onclick: () => { this.guest = null; this.enter("edit"); } })),
      ...(v ? [...this.examiners(v), this.seal(v)] : [])
    );
  }

  private renderBeaten(): void {
    const t = this.guest!;
    const rival = t.replay ? (this.guestGraze > t.graze ? `The author managed ${t.graze}. Bold of you.` : `The author grazed ${t.graze}.`) : "You are the first to prove it possible.";
    this.side.replaceChildren(
      h("h2", { textContent: "Spell card captured" }),
      h("p", { textContent: `You cleared ${t.card.name} by ${t.card.author} on attempt ${this.attempts}, with ${this.guestGraze} graze. ${rival}` }),
      h("button", { type: "button", className: "go", textContent: "Write a reply", onclick: () => { this.guest = null; this.enter("edit"); } }),
      h("div", { className: "row fill" },
        h("button", { type: "button", textContent: "Again", onclick: () => this.enter("ready") }),
        h("button", { type: "button", textContent: "Back to the thesis", onclick: () => this.enter("read") }))
    );
  }
}
