/** Two people are one traveller (`shared/duo.ts`): one of them has the direction, and the other a thumb. */
import { Crowd, DUO_ID } from "../shared/carrier";
import { Duo, DUO_SEC, FOCUS, OVER, POST, POST_REACH, runnerOf, WHIMS } from "../shared/duo";
import { partnerOf } from "../shared/imperishable";
import { Dir } from "../shared/protocol";
import { lookSprite, type ToyEvent } from "../shared/toys";
import { CrowdView, slice, stride } from "./crowd";
import type { OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import { HANDS } from "./touch";

const SEEN = ["Is that one person or two?", "They are flying!", "Whose idea was the lake?", "Don't let go. Do NOT let go.", "Ah, young people."];

export class DuoView extends CrowdView {
  protected readonly enter = "Go as two";
  private held = false;
  /** When a thumb on the glass last came off the button. */
  private upAt = -Infinity;
  private asleep = -Infinity;
  private wasFocus = false;

  constructor(l: OutingLender) {
    super(l, "duo", DUO_ID, POST);
    const up = () => this.press(false);
    window.addEventListener("keyup", (e) => {
      if (e.key.toLowerCase() === "x") up();
    });
    window.addEventListener("blur", up);
    // A thumb, on a phone
    document.getElementById("toy-btn")?.addEventListener("pointerdown", (down) => {
      if (!this.aboard) return;
      this.press(true);
      const off = (e: PointerEvent) => {
        if (e.pointerId !== down.pointerId) return;
        for (const k of ["pointerup", "pointercancel"] as const) window.removeEventListener(k, off);
        this.upAt = performance.now();
        up();
      };
      for (const k of ["pointerup", "pointercancel"] as const) window.addEventListener(k, off);
    });
  }

  protected get intro(): string {
    return this.riders.size < 2 && !this.steers
      ? `${this.partner} will do the running, and hold X. You choose the way through the air. Nobody has told ${this.partner} how long.`
      : `Two of you, one traveller. The human runs. While the human holds X, the youkai is solid, flies over anything, and picks the way${this.riders.size < 2 ? `. ${this.partner} is coming along, and has plans` : ""}.`;
  }

  protected get key(): string {
    return !this.steers ? "Their thumb, not yours" : this.held ? "…don't let go" : "Hold to fly";
  }

  protected reach(): number {
    return POST_REACH - 0.2;
  }

  private charOf(look: number): string {
    return this.l.host.skins[look]?.id ?? "";
  }
  private get partnerId(): string {
    return partnerOf(this.charOf(this.look(...(this.inOrder[0] ?? [0, { place: 0, skin: 0 }]))));
  }
  private get partner(): string {
    const p = this.partnerId;
    return p[0]!.toUpperCase() + p.slice(1);
  }

  /** Are we the one with the key? */
  private get steers(): boolean {
    const all = this.inOrder;
    return all[runnerOf(all.map(([id, r]) => this.charOf(this.look(id, r))))]?.[0] === 0;
  }

  /** Letting go of one thing is not the end of the outing. */
  clutches(): boolean {
    return this.aboard;
  }

  private press(on: boolean): void {
    if (on === this.held) return;
    if (on && (!this.aboard || !this.steers)) return;
    this.held = on;
    if (this.aboard) this.ask(Crowd.Act, on ? 1 : 0);
  }

  override use(now: number): boolean {
    if (!this.aboard) return super.use(now);
    // The click comes after the thumb
    if (now - this.upAt > 350) this.press(true);
    return true;
  }

  protected override joined(id: number, now: number): void {
    playSfx("spell");
    if (id === 0) this.held = false;
    this.l.hop(id, now);
  }

  protected override over(how: number, _ev: ToyEvent, mine: boolean, near: boolean, now: number): void {
    this.held = false;
    if (near && how === Duo.Wet) playSfx("splash");
    if (!mine) return;
    const { host } = this.l;
    host.note("duo");
    if (how === Duo.Wet) host.toast("Somebody let go. There was a lake there. There still is.", 4600);
    else if (how === Duo.Roof) host.toast("Somebody let go. One can stand in the air for about a quarter of a second, it turns out, and no longer.", 4600);
    else host.toast("Two people again. It feels like fewer.", 4000);
    this.asleep = now;
  }

  protected status(): string {
    const focus = (this.gauge & FOCUS) !== 0;
    if (this.left === 0) return `Two as one · ${this.riders.size > 1 ? "Ready" : "Somebody could still come along"}`;
    const over = (this.gauge & OVER) !== 0;
    const alone = this.riders.size < 2;
    const line = !focus
      ? over ? "Don't look down" : this.steers ? `You steer. Hold ${HANDS ? "the button" : "X"} to fly` : "The human steers"
      : alone && this.steers ? `${this.partner} steers, towards ${WHIMS[this.gauge >> 2]?.name ?? "something"}`
      : this.steers ? "The youkai steers. Hold on" : alone && over ? `You steer. ${this.partner} says their thumb hurts` : "You steer. Trust the thumb";
    return `${line} · ${this.left} of ${DUO_SEC} s`;
  }

  protected height(): number {
    return (this.gauge & FOCUS) !== 0 ? 34 : 6;
  }

  override tick(now: number, outdoors: boolean): void {
    super.tick(now, outdoors);
    const focus = this.running && (this.gauge & FOCUS) !== 0;
    if (focus !== this.wasFocus) {
      this.wasFocus = focus;
      if (Math.hypot(this.l.host.me.x - this.x, this.l.host.me.y - this.y) < 14) playSfx(focus ? "timestop" : "step");
      if (focus) this.l.react(this.x, this.y, 6, 1, SEEN, now);
    }
    if (this.aboard && this.held && !this.steers) this.held = false;
  }

  // ── Pictures ──

  private stand: SpriteRef | null = null;
  private ring: SpriteRef | null = null;
  private dot: SpriteRef | null = null;

  private paint(): void {
    if (this.stand) return;
    this.stand = this.l.art(26, 40, (box) => {
      box(11, 6, 5, 34, "#33201a");
      box(12, 7, 3, 32, "#8a5a34");
      box(5, 4, 17, 4, "#33201a");
      box(6, 5, 15, 2, "#b07a48");
      // One charm in red, one in violet, tied together
      for (const [x, a, b] of [[4, "#d63a3a", "#fff3e6"], [15, "#7a48b8", "#fff3e6"]] as const) {
        box(x, 10, 8, 16, "#33201a");
        box(x + 1, 11, 6, 14, b);
        box(x + 2, 13, 4, 2, a);
        box(x + 3, 16, 2, 7, a);
      }
      box(11, 27, 5, 2, "#ffd75a");
    });
    this.ring = this.l.art(76, 76, (box) => {
      for (let i = 0; i < 260; i++) {
        const a = (i / 260) * Math.PI * 2;
        box(Math.round(38 + Math.cos(a) * 35), Math.round(38 + Math.sin(a) * 35), 1, 1, "#c9a2ff");
        if (i % 13 < 7) box(Math.round(38 + Math.cos(a) * 31), Math.round(38 + Math.sin(a) * 31), 1, 1, "#ff9ab8");
      }
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        box(Math.round(36 + Math.cos(a) * 33), Math.round(36 + Math.sin(a) * 33), 5, 5, "#efe2ff");
        box(Math.round(37 + Math.cos(a) * 33), Math.round(37 + Math.sin(a) * 33), 3, 3, i % 2 ? "#d63a3a" : "#7a48b8");
      }
    });
    // The part that can be hit. It is very small, which is the whole idea
    this.dot = this.l.art(8, 8, (box) => {
      box(1, 0, 6, 8, "#d63a3a");
      box(0, 1, 8, 6, "#d63a3a");
      box(2, 2, 4, 4, "#ffffff");
    });
  }

  protected draw(now: number): void {
    this.paint();
    if (Math.hypot(this.l.host.me.x - POST.x, this.l.host.me.y - POST.y) < 24) this.solids.push({ ref: this.stand!, x: POST.x, y: POST.y + 0.3, z: 20, w: 26, h: 40, rot: 0 });
    if (!this.running) return;
    const all = this.inOrder;
    const looks = all.map(([id, r]) => lookSprite(this.l.host.skins, this.look(id, r)));
    let i = runnerOf(all.map(([id, r]) => this.charOf(this.look(id, r))));
    if (all.length < 2) {
      looks.push(`characters/${this.partnerId}.png`);
      if (i < 0) i = 1;
    }
    const human = looks[i]!, youkai = looks[1 - i] ?? human;
    const focus = (this.gauge & FOCUS) !== 0;
    const moving = Math.hypot(this.vx, this.vy) > 0.6;
    const dir = this.facing();
    const step = stride(now, moving);
    const side = dir === Dir.Left ? 1 : -1;
    if (!focus) {
      // One runs. The other is mostly an idea, a little behind
      const lift = 12 + Math.sin(now * 0.004) * 3;
      const ghost = slice(this.l, youkai, dir, 1);
      if (ghost) this.solids.push({ ref: ghost, x: this.x + side * 0.42, y: this.y + 0.16, z: 16 + lift, w: 32, h: 32, rot: 0, bare: true, alpha: 0.5 });
      this.add(slice(this.l, human, dir, step), this.x, this.y, 16, 32, 32);
      return;
    }
    const z = 24 + Math.sin(now * 0.005) * 4;
    this.l.board(this.ring!, this.x, this.y + 0.2, 16 + z, 78, 78, now * 0.0016, 0.75);
    this.add(slice(this.l, human, dir, 1), this.x + side * 0.36, this.y + 0.05, 10 + z, 32, 32, side * -0.35);
    this.add(slice(this.l, youkai, dir, 1), this.x, this.y, 17 + z, 34, 34);
    this.l.board(this.dot!, this.x, this.y - 0.2, 15 + z, 8, 8);
    this.l.light(this.x, this.y, 24);
  }

  /** Just landed: nobody wants to start again by accident. */
  override label(): string | null {
    return performance.now() - this.asleep < 1200 ? null : super.label();
  }
}
