/** Across Misty Lake on the backs of crocodiles (`wani.ts`), as long as nobody tells them why. */
import type { ToyEvent } from "../shared/toys";
import { AFLOAT, crocAt, crocOn, CROCS, crocsOut, crocX, mayTell, ROW_Y, SULK_SEC } from "../shared/wani";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const NUMBER = ["One.", "Two.", "Three.", "Four.", "Five.", "Six.", "Seven.", "EIGHT!"];
const DUNKED = ["That one was not awake after all.", "It went down. You were on it.", "Bubbles mean something, it turns out.", "Crocodile number something: closed for lunch."];

export class Wani implements Outing {
  readonly solids: Solid[] = [];
  private riding = -1;
  private readonly seen = new Set<number>();
  private sulk = -Infinity;
  private fallAt = 0;
  private told = false;
  private thanked = false;
  private outdoors = false;

  constructor(private readonly l: OutingLender) {}

  private clock(now: number): number {
    return this.l.host.clockSec(now);
  }

  private up(i: number, now: number): number {
    const s = (now - this.sulk) / 1000;
    const c = crocAt(i, this.clock(now)).up;
    return s < 0 || s > SULK_SEC ? c : Math.min(c, s < 0.5 ? 1 - s * 2 : s > SULK_SEC - 0.5 ? 1 - (SULK_SEC - s) * 2 : 0);
  }

  /** Ground, for now. */
  bears(x: number, y: number): boolean {
    const i = crocOn(x, y);
    const now = performance.now();
    return i >= 0 && crocsOut(this.clock(now)) && this.up(i, now) >= AFLOAT;
  }

  on(ev: ToyEvent, now: number): void {
    this.sulk = now;
    playSfx("splash");
    const { host } = this.l;
    const mine = ev.id === host.myId();
    if (mine) return;
    if (this.riding >= 0) this.dunk(`${host.nameOf(ev.id) ?? "Somebody"} told them it was only ever a bridge.`);
  }

  private dunk(why: string): void {
    this.riding = -1;
    this.seen.clear();
    this.l.soak(why);
  }

  label(): string | null {
    const { host } = this.l;
    if (!this.outdoors || !host.free() || this.seen.size < 5 || !mayTell(host.me.x, host.me.y)) return null;
    return "Tell them the truth";
  }

  use(now: number): boolean {
    if (this.label() === null) return false;
    const { host } = this.l;
    host.send({ k: "wani", x: host.me.x, y: host.me.y });
    this.l.hail("I was never counting you! I only wanted to get across!");
    this.seen.clear();
    this.sulk = now + 900;
    if (this.riding >= 0) this.fallAt = now + 1000;
    else host.toast("Eight pairs of eyes look at you, and go under. You are on dry land. You are smarter than Tewi.", 4400);
    return true;
  }

  slip(now: number): string | null {
    if (this.riding < 0 || this.seen.size === 0) return null;
    const c = crocAt(this.riding, this.clock(now));
    return c.warn ? "Bubbles. Keep moving." : `Counted: ${this.seen.size} of ${CROCS}`;
  }

  tick(now: number, outdoors: boolean): void {
    this.outdoors = outdoors;
    const { host } = this.l;
    const { me } = host;
    if (this.fallAt && now > this.fallAt) {
      this.fallAt = 0;
      this.dunk("Tewi lost her fur for that. You have lost a sock. A passing god recommends salt water. Do not listen to him.");
      return;
    }
    const out = crocsOut(this.clock(now));
    if (!outdoors || (!out && this.riding < 0) || Math.hypot(me.x + 12.5, me.y - ROW_Y) > 26) {
      this.solids.length = 0;
      this.riding = -1;
      this.seen.clear();
      return;
    }
    this.lay(now, out);
    const near = Math.hypot(me.x + 12.5, me.y - ROW_Y) < 7;
    if (near && out && !this.told && !this.l.frozen(-12, ROW_Y)) {
      this.told = true;
      host.toast("Eight crocodiles have lined up across the lake. A rabbit once told them she would count them. Bubbles mean that one is about to dive.", 5600);
    }
    const i = host.transport.isActive() || this.l.frozen(me.x, me.y) || !host.onFoot() ? -1 : crocOn(me.x, me.y);
    if (i >= 0 && (!out || this.up(i, now) < AFLOAT)) {
      this.dunk(out ? DUNKED[(i + Math.floor(now)) % DUNKED.length]! : "Seven o'clock. The crocodiles go home, whoever is on them.");
      return;
    }
    if (i === this.riding) return;
    if (i >= 0) {
      this.l.hop(0, now);
      playSfx("boing");
      if (!this.seen.has(i)) {
        this.seen.add(i);
        host.say(NUMBER[Math.min(CROCS, this.seen.size) - 1]!, 900);
      }
      if (this.seen.size === CROCS && !this.thanked) {
        this.thanked = true;
        host.note("crocodiles");
        host.toast("Eight. They are all looking at you. You could simply walk off. You could also tell them the truth.", 4600);
      }
    } else if (Math.hypot(me.x + 12.5, me.y - ROW_Y) > 6.5) this.seen.clear();
    this.riding = i;
  }

  private lay(now: number, out: boolean): void {
    const list = this.solids;
    list.length = 0;
    if (!out || this.l.frozen(-12, ROW_Y)) return;
    const clock = this.clock(now);
    for (let i = 0; i < CROCS; i++) {
      const up = this.up(i, now);
      const x = crocX(i);
      const c = crocAt(i, clock);
      const wob = Math.sin(now * 0.002 + i * 1.3);
      if (up > 0.02) list.push({ ref: this.croc(Math.floor(now / 420 + i) % 2, this.riding === i), x: x + (c.warn ? Math.sin(now * 0.05) * 0.03 : 0), y: ROW_Y - 0.1, z: wob - (1 - up) * 5, w: 30, h: 60 * (0.75 + 0.25 * up), rot: wob * 0.03, flat: true, alpha: 0.25 + 0.75 * up });
      if (up < 0.6 || c.warn) for (let k = 0; k < 4; k++) {
        const u = (now * 0.0011 + k * 0.27 + i * 0.1) % 1;
        const s = 3 + u * 6;
        list.push({ ref: this.bubble, x: x + Math.sin(k * 2.3 + i) * 0.28, y: ROW_Y - 0.5 + Math.cos(k * 1.7) * 0.4, z: 2, w: s, h: s, rot: 0, flat: true, alpha: 1 - u });
      }
    }
  }

  // ── Pictures ──

  private readonly crocs = new Map<number, SpriteRef>();
  /** From above, head towards us. */
  private croc(f: number, under: boolean): SpriteRef {
    const key = f + (under ? 2 : 0);
    let r = this.crocs.get(key);
    if (r) return r;
    r = this.l.art(30, 60, (box) => {
      const ink = "#1f3324", dark = "#3f6b3a", mid = "#5c8f48", light = "#86b45c";
      const row = (y: number, half: number, cx = 15) => {
        box(Math.round(cx - half - 1), y, Math.round(half * 2 + 2), 1, ink);
        box(Math.round(cx - half), y, Math.round(half * 2), 1, dark);
        if (half > 2) box(Math.round(cx - half + 1), y, Math.round(half * 2 - 2), 1, mid);
      };
      // Tail, body, neck, snout
      for (let y = 0; y < 16; y++) row(y, 1 + y * 0.3, 15 + Math.sin(y * 0.3 + f * 1.6) * (16 - y) * 0.28);
      for (let y = 16; y < 40; y++) row(y, 6 + Math.sin(((y - 16) / 24) * Math.PI) * 4.4);
      for (let y = 40; y < 47; y++) row(y, 7 - (y - 40) * 0.1);
      for (let y = 47; y < 58; y++) row(y, 5.6 - (y - 47) * 0.16);
      box(11, 58, 8, 1, ink);
      // Legs
      for (const s of [-1, 1]) for (const y of [20, 34]) {
        box(s < 0 ? 1 : 24, y + (f ? 1 : 0), 5, 4, ink);
        box(s < 0 ? 2 : 24, y + (f ? 1 : 0), 4, 3, dark);
      }
      // Plates down the back
      for (let y = 4; y < 42; y += 4) {
        box(13, y, 4, 2, light);
        if (y > 16 && y < 38) {
          box(9, y + 1, 3, 2, light);
          box(18, y + 1, 3, 2, light);
        }
      }
      // Eyes: they look up at whoever is standing there
      for (const x of [9, 18]) {
        box(x - 1, 42, 5, 5, ink);
        box(x, 43, 3, 3, "#f6e27a");
        box(x + 1, under ? 43 : 44, 1, 2, "#1a1420");
      }
      box(12, 55, 1, 1, ink);
      box(17, 55, 1, 1, ink);
      for (const x of [10, 13, 16, 19]) box(x, 57, 1, 2, "#fffaf0");
    });
    this.crocs.set(key, r);
    return r;
  }
  private bubbleRef: SpriteRef | null = null;
  private get bubble(): SpriteRef {
    return (this.bubbleRef ??= this.l.art(8, 8, (box) => {
      box(2, 0, 4, 8, "#d8f4ff");
      box(0, 2, 8, 4, "#d8f4ff");
      box(2, 1, 4, 6, "#7cc4e4");
      box(1, 2, 6, 4, "#7cc4e4");
      box(2, 2, 2, 2, "#ffffff");
    }));
  }

  collect(): void {}
}
