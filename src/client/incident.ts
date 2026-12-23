/**
 * The Weekly Incident desk: tracks the clues a player has found on campus and shows the case file.
 * Loaded in idle time. Walking to the scene, photographing it and talking to witnesses all feed `find()`.
 */
import { duelCard, weeklyIncident, weekOf, type Clue, type Incident, type Suspect } from "../shared/incidents";
import type { SpellCard } from "../shared/spellcard";
import { appUrl } from "./base";
import type { DialogueOption } from "./dialogue";
import { buzz } from "./haptics";
import { markdownVisibleLength, parseMarkdownLines, renderMarkdownToDom } from "./markdown";
import { pixelPortrait } from "./portraits";
import { playSfx } from "./sfx";
import { setValue } from "./seal";
import type { SkinDef } from "./sprites";
import { safeLocalGet, safeLocalSet } from "./stored";
import { drawSheet } from "./thesis_art";

const STORE_KEY = "rtu.incident";
const SCENE_RADIUS = 3.6;
const ALL_CLUES = 5;
const ILLUSTRATED = new Set(["marisa", "nitori"]);

export interface IncidentCallbacks {
  skins: ReadonlyArray<SkinDef>;
  pois: ReadonlyArray<{ name: string; x: number; y: number }>;
  mySkin(): number;
  toast(text: string, ms: number): void;
  announce(text: string): void;
  onResult(result: "wrong" | "solved"): void;
  duel(card: SpellCard, onWin: () => void): void;
  onClose(): void;
}

interface Progress {
  week: number;
  /** Bit per clue */
  found: number;
  /** Suspects accused by mistake, as a bit per position in the line-up */
  wrong: number;
  /** 0 investigating, 1 culprit named, 2 closed */
  state: number;
  /** Cases closed so far, all weeks */
  closed: number;
}

const CSS = `
#incident{position:fixed;inset:0;z-index:40;display:none;overflow-y:auto;padding:24px 14px;background:rgba(18,14,24,.72);font:14px/1.5 system-ui,sans-serif;color:#33271f}
#incident.open{display:block}
#incident article{max-width:680px;margin:0 auto;background:#ead9b5;border-radius:4px;padding:22px 26px 26px;box-shadow:0 16px 50px rgba(0,0,0,.5)}
#incident .top{display:flex;gap:12px;align-items:flex-start;justify-content:space-between}
#incident h2{font:700 25px/1.2 Georgia,"Noto Serif CJK JP",serif;color:#5d1a22;margin:0}
#incident h3{font:700 16px Georgia,serif;color:#5d1a22;margin:20px 0 8px}
#incident p{margin:6px 0 0}
#incident .x{position:static;flex:none;background:none;border:0;font-size:20px;line-height:1;color:#5d4636;cursor:pointer;padding:6px}
#incident ol{list-style:none;margin:0;padding:0;display:grid;gap:7px}
#incident li{background:#f6ecd2;border-radius:4px;padding:9px 12px;display:grid;grid-template-columns:26px 1fr;gap:8px}
#incident li.todo{background:none;border:1.5px dashed #a98e66;color:#5d4636}
#incident li b{color:#5d1a22}
#incident .who{display:block;font-size:12.5px;color:#6b5442}
#incident .line{display:grid;grid-template-columns:repeat(auto-fill,minmax(188px,1fr));gap:9px}
#incident .sus{background:#f6ecd2;border-radius:4px;padding:9px;display:grid;grid-template-columns:64px 1fr;gap:10px;align-items:start}
#incident .sus img{width:64px;height:64px;object-fit:cover;object-position:50% 20%;border-radius:3px;background:#c9b48a;display:block}
#incident .sus strong{display:block;color:#33271f}
#incident .sus small{display:block;color:#5d4636;font-size:12.5px;line-height:1.4}
#incident .sus .acts{grid-column:1/-1;display:flex;gap:6px}
#incident .sus.out img{filter:grayscale(1);opacity:.5}
#incident .sus.out strong{text-decoration:line-through}
#incident button.b{font:600 13px system-ui,sans-serif;color:#33271f;background:#dcc595;border:1px solid #a98e66;border-radius:4px;padding:7px 10px;cursor:pointer;flex:1}
#incident button.b:hover{background:#d0b67f}
#incident button.b:disabled{opacity:.5;cursor:default}
#incident button.red{background:#8a1c2c;border-color:#8a1c2c;color:#fff}
#incident button.red:hover{background:#a42538}
#incident :focus-visible{outline:2px solid #8a1c2c;outline-offset:2px}
#incident .say{background:#f6ecd2;border-left:0;border-radius:4px;padding:12px 14px;margin-top:12px;font-family:Georgia,serif;font-size:15px}
#incident .row{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}
#incident canvas{width:100%;height:auto;display:block;border-radius:4px;margin-top:12px;image-rendering:pixelated}
@media (max-width:480px){#incident article{padding:16px 14px}#incident .line{grid-template-columns:1fr 1fr}#incident .sus{grid-template-columns:1fr}}
@media (pointer:coarse){#incident button.b{padding:11px 10px}}
`;

type Kid = Node | string | null | false;
function el<K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]> = {}, ...kids: Kid[]): HTMLElementTagNameMap[K] {
  const e = Object.assign(document.createElement(tag), props);
  for (const k of kids) if (k) e.append(k);
  return e;
}

function rich(text: string): HTMLElement {
  const box = el("div");
  const lines = parseMarkdownLines(text);
  renderMarkdownToDom(box, lines, markdownVisibleLength(lines));
  return box;
}

const looks = (x: Suspect) => [
  x.hat ? "hat" : "no hat",
  { pale: "pale hair", dark: "dark hair", vivid: "vivid hair" }[x.hair],
  x.feral ? "wings, tail or ears" : "no wings or tail",
];

export class IncidentDesk {
  isOpen = false;
  private inc: Incident;
  private p: Progress;
  private scene: { x: number; y: number } | null = null;
  private readonly crossed = new Set<string>();
  private confirming = "";
  private readonly root: HTMLElement;
  private readonly page: HTMLElement;
  private readonly btn = document.getElementById("incident-btn");

  constructor(private readonly cb: IncidentCallbacks, now = Date.now()) {
    this.inc = weeklyIncident(weekOf(now));
    const [week = 0, found = 0, wrong = 0, state = 0, closed = 0] = safeLocalGet(STORE_KEY).split(",").map((v) => Math.max(0, Math.floor(Number(v)) || 0));
    this.p = week === this.inc.week ? { week, found: found & 31, wrong: wrong & 63, state: Math.min(2, state), closed } : { week: this.inc.week, found: 0, wrong: 0, state: 0, closed };
    this.scene = cb.pois.find((q) => q.name === this.inc.scene) ?? null;

    document.head.append(el("style", { textContent: CSS }));
    this.page = el("article");
    this.root = el("div", { id: "incident", tabIndex: -1 }, this.page);
    this.root.setAttribute("role", "dialog");
    this.root.setAttribute("aria-modal", "true");
    this.root.setAttribute("aria-label", "Incident case file");
    document.body.append(this.root);
    this.root.addEventListener("pointerdown", (e) => { if (e.target === this.root) this.close(); });
    window.addEventListener("keydown", (e) => {
      if (!this.isOpen) return;
      e.stopImmediatePropagation();
      if (e.key === "Escape") { e.preventDefault(); this.close(); }
    }, true);
    this.sync();
  }

  get title(): string {
    return this.inc.title;
  }

  /** No clue found yet, so the player may not know there is a case. */
  get untouched(): boolean {
    return this.p.state === 0 && this.p.found === 0;
  }

  private get count(): number {
    let n = 0;
    for (let i = 0; i < ALL_CLUES; i++) n += (this.p.found >> i) & 1;
    return n;
  }

  private save(): void {
    const p = this.p;
    safeLocalSet(STORE_KEY, [p.week, p.found, p.wrong, p.state, p.closed].join(","));
    this.sync();
  }

  private sync(): void {
    setValue(this.btn, this.p.state === 2 ? "solved" : `${this.count} of ${ALL_CLUES} clues`);
  }

  private find(i: number, how: string): void {
    if (this.p.state !== 0 || (this.p.found >> i) & 1) return;
    this.p.found |= 1 << i;
    this.save();
    playSfx("stamp");
    buzz("light");
    this.cb.toast(`🕵 ${how} (${this.count}/${ALL_CLUES}, see your Handbook)`, 4200);
  }

  /** Call while the player is walking outdoors. */
  walk(x: number, y: number): void {
    if (!this.scene || this.p.state !== 0 || this.p.found & 1) return;
    if (Math.hypot(x - this.scene.x, y - this.scene.y) < SCENE_RADIUS) this.find(0, `You search the scene of “${this.inc.title}” and find something`);
  }

  photographed(inFrame: (x: number, y: number) => boolean): boolean {
    return this.scene !== null && inFrame(this.scene.x, this.scene.y);
  }

  developPhoto(): void {
    this.find(1, "There is something in the corner of that photograph");
  }

  /** The extra dialogue line a witness offers. */
  question(charId: string): DialogueOption | null {
    if (this.p.state !== 0) return null;
    const i = this.inc.clues.findIndex((c) => c.kind === "witness" && c.witness.id === charId);
    if (i < 0) return null;
    return { prompt: `🕵 About “${this.inc.title}”…`, answer: this.inc.clues[i]!.text, onChosen: () => this.find(i, "Testimony noted") };
  }

  open(): void {
    this.isOpen = true;
    this.confirming = "";
    this.render();
    this.root.classList.add("open");
    this.root.scrollTop = 0;
    this.root.focus({ preventScroll: true });
  }

  close(): void {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.root.classList.remove("open");
    this.cb.onClose();
  }

  // --- Case file ----------------------------------------------------------------------------------------

  private suspect(id: string): Suspect {
    return this.inc.suspects.find((x) => x.id === id)!;
  }

  private render(): void {
    const closed = this.p.closed;
    this.page.replaceChildren(
      el("div", { className: "top" }, el("h2", { textContent: this.inc.title }), (() => {
        const b = el("button", { type: "button", className: "x", textContent: "✕", onclick: () => this.close() });
        b.setAttribute("aria-label", "Close case file");
        return b;
      })()),
      el("p", {}, `${this.inc.scene}, ${this.inc.when}. ${closed > 0 ? `You have closed ${closed} case${closed === 1 ? "" : "s"} so far.` : ""}`),
      rich(this.inc.story),
      ...(this.p.state === 2 ? this.renderClosed() : this.p.state === 1 ? this.renderNamed() : this.renderOpen())
    );
  }

  private renderOpen(): HTMLElement[] {
    const list = el("ol");
    this.inc.clues.forEach((c, i) => list.append((this.p.found >> i) & 1 ? this.foundClue(c) : this.missingClue(c)));
    const line = el("div", { className: "line" }, ...this.inc.suspects.map((x, i) => this.card(x, i)));
    return [
      el("h3", { textContent: `Evidence, ${this.count} of ${ALL_CLUES}` }), list,
      el("h3", { textContent: "The usual suspects" }), line,
    ];
  }

  private foundClue(c: Clue): HTMLElement {
    const icon = { scene: "🔍", photo: "📷", witness: "💬" }[c.kind];
    const who = c.kind === "witness" ? c.witness.name : c.kind === "photo" ? "Your photograph" : "At the scene";
    return el("li", {}, el("span", { textContent: icon }), el("div", {}, el("span", { className: "who", textContent: who }), rich(c.text)));
  }

  private missingClue(c: Clue): HTMLElement {
    const text = c.kind === "witness" ? `Ask ${c.witness.name}, at ${c.witness.place}.`
      : c.kind === "scene" ? `Search the scene: go to ${this.inc.scene}.`
      : "Photograph the scene (P). The camera notices more than you do.";
    return el("li", { className: "todo" }, el("span", { textContent: "·" }), el("div", { textContent: text }));
  }

  private portrait(id: string): HTMLImageElement {
    const img = el("img", { alt: "" });
    if (ILLUSTRATED.has(id)) img.src = appUrl(`content/portraits/${id}-mobile.webp`);
    else void pixelPortrait(id).then((url) => { if (url) img.src = url; });
    return img;
  }

  private card(x: Suspect, i: number): HTMLElement {
    const accused = Boolean((this.p.wrong >> i) & 1);
    const out = accused || this.crossed.has(x.id);
    const cross = el("button", { type: "button", className: "b", textContent: out ? "Restore" : "Rule out", disabled: accused });
    cross.onclick = () => { if (!this.crossed.delete(x.id)) this.crossed.add(x.id); this.confirming = ""; this.render(); };
    const sure = this.confirming === x.id;
    const accuse = el("button", { type: "button", className: `b${sure ? " red" : ""}`, textContent: accused ? "Innocent" : sure ? "Sure?" : "Accuse", disabled: accused || (out && !sure) });
    accuse.onclick = () => {
      if (!sure) { this.confirming = x.id; this.render(); return; }
      this.accuse(x, i);
    };
    return el("div", { className: `sus${out ? " out" : ""}` }, this.portrait(x.id),
      el("div", {}, el("strong", { textContent: x.name }), ...looks(x).map((t) => el("small", { textContent: t }))),
      el("div", { className: "acts" }, cross, accuse));
  }

  private accuse(x: Suspect, i: number): void {
    this.confirming = "";
    if (x.id === this.inc.culprit) {
      this.p.state = 1;
      playSfx("gong");
      buzz("success");
    } else {
      this.p.wrong |= 1 << i;
      this.cb.onResult("wrong");
      playSfx("boing");
      buzz("error");
      this.cb.toast(`🕵 ${x.name} is innocent, and would like that in writing.`, 3800);
    }
    this.save();
    this.render();
    if (this.p.state === 1) this.root.scrollTop = 0;
  }

  private renderNamed(): HTMLElement[] {
    const c = this.suspect(this.inc.culprit);
    const card = duelCard(c.id);
    const fight = el("button", { type: "button", className: "b red", textContent: `Settle it: ${card.name}` });
    fight.onclick = () => {
      const skin = Math.max(0, this.cb.skins.findIndex((k) => k.id === c.id));
      this.close();
      this.cb.duel({ ...card, skin }, () => this.solve());
    };
    return [
      el("h3", { textContent: `It was ${c.name}` }),
      el("div", { className: "say", textContent: `“${c.name}? Me? Ha! Under the Spell-Card Rules I only have to confess if you beat me.”` }),
      el("div", { className: "row" }, fight),
    ];
  }

  private solve(): void {
    if (this.p.state !== 2) {
      this.p.state = 2;
      this.p.closed++;
      this.cb.onResult("solved");
      this.save();
    }
    this.open();
  }

  private renderClosed(): HTMLElement[] {
    const c = this.suspect(this.inc.culprit);
    let misses = 0;
    for (let i = 0; i < 6; i++) misses += (this.p.wrong >> i) & 1;
    const rank = misses === 0 ? "Great Detective" : misses === 1 ? "Capable Detective" : "Enthusiastic Detective";
    const pic = el("canvas", { width: 480, height: 270 });
    pic.setAttribute("role", "img");
    pic.setAttribute("aria-label", "Everyone at the banquet under the shrine lanterns");
    void this.paintBanquet(pic);
    const tell = el("button", { type: "button", className: "b", textContent: "Announce it" });
    tell.onclick = () => { this.cb.announce(`🕵 Case closed! “${this.inc.title}”: solved, and the culprit owes everyone a drink.`); tell.disabled = true; };
    return [
      el("h3", { textContent: `Case closed: it was ${c.name}` }),
      el("div", { className: "say", textContent: `“${c.confession}”` }),
      el("p", { textContent: `${rank}. ${misses === 0 ? "No false accusations." : `${misses} false accusation${misses === 1 ? "" : "s"}, since forgiven over drinks.`} As tradition demands, the culprit is pouring at the shrine banquet.` }),
      pic,
      el("div", { className: "row" },
        el("button", { type: "button", className: "b", textContent: "Save the picture", onclick: () => this.savePicture(pic) }), tell),
      el("p", { textContent: "A new incident arrives every Monday." }),
    ];
  }

  private savePicture(pic: HTMLCanvasElement): void {
    const big = el("canvas", { width: pic.width * 2, height: pic.height * 2 });
    const g = big.getContext("2d")!;
    g.imageSmoothingEnabled = false;
    g.drawImage(pic, 0, 0, big.width, big.height);
    big.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      el("a", { href: url, download: "shrine-banquet.png" }).click();
      window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
    });
    playSfx("shutter");
  }

  /** Group picture at the shrine: culprit and player in the middle, everyone else who was dragged into it around them. */
  private async paintBanquet(c: HTMLCanvasElement): Promise<void> {
    const g = c.getContext("2d")!;
    g.imageSmoothingEnabled = false;
    const box = (color: string, x: number, y: number, w: number, h: number) => { g.fillStyle = color; g.fillRect(x, y, w, h); };
    box("#1d2140", 0, 0, 480, 150);
    box("#262b50", 0, 90, 480, 60);
    for (let i = 0; i < 46; i++) box(i % 5 ? "#6d76a8" : "#f4ecc9", (i * 137) % 480, (i * 53) % 96, 2, 2);
    box("#f7edc4", 396, 20, 30, 34); box("#f7edc4", 390, 26, 42, 22);
    // Torii, then the ground and the picnic mat
    for (const x of [176, 292]) box("#a8262c", x, 42, 12, 112);
    box("#7c1a22", 148, 30, 184, 8); box("#c23338", 154, 38, 172, 9); box("#a8262c", 170, 62, 140, 8);
    box("#2f4a34", 0, 148, 480, 122);
    for (let i = 0; i < 60; i++) box("#3a5a40", (i * 89) % 480, 152 + ((i * 47) % 112), 4, 2);
    box("#8f2f35", 40, 176, 400, 74); box("#d9b26a", 40, 176, 400, 4); box("#d9b26a", 40, 246, 400, 4);
    // Lantern string
    for (let i = 0; i < 9; i++) {
      const x = 22 + i * 54;
      const y = 84 + Math.round(Math.sin((i / 8) * Math.PI) * 16);
      if (i < 8) box("#120f22", x + 6, y - 4 + (i < 4 ? 3 : -1), 54, 1);
      box("#120f22", x + 2, y - 3, 8, 3);
      box("#f08a3c", x, y, 12, 14); box("#ffd98a", x + 3, y + 3, 6, 8);
    }
    const ids = [...this.inc.suspects.map((x) => x.id).filter((id) => id !== this.inc.culprit), ...this.inc.clues.flatMap((k) => (k.kind === "witness" ? [k.witness.id] : []))];
    const sprite = async (path: string) => {
      const img = new Image();
      img.src = appUrl(`content/sprites/${path}`);
      await img.decode().catch(() => {});
      return img;
    };
    const me = this.cb.skins[this.cb.mySkin()]?.sprite ?? "characters/reimu.png";
    const imgs = await Promise.all([...ids.map((id) => sprite(`characters/${id}.png`)), sprite(`characters/${this.inc.culprit}.png`), sprite(me)]);
    const seat = (img: HTMLImageElement, x: number, y: number) => { box("rgba(0,0,0,.28)", x - 15, y + 27, 30, 5); drawSheet(g, img, 0, x, y, 64); };
    ids.forEach((_, i) => seat(imgs[i]!, 52 + i * 53.5, 158 + (i % 2) * 8));
    seat(imgs[ids.length]!, 208, 213);
    seat(imgs[ids.length + 1]!, 276, 213);
    for (const [x, y] of [[242, 226], [120, 222], [160, 230], [330, 224], [372, 231]] as const) { box("#f2ead6", x - 5, y, 10, 6); box("#c9bfa4", x - 3, y + 6, 6, 2); }
    box("#5c7f9e", 236, 206, 11, 16); box("#e8e0c8", 239, 201, 5, 5);
  }
}
