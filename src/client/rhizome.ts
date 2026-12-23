/** It is all one plant (`shared/rhizome.ts`): a hump in the ground, and everything that stands on it. */
import { STALKS } from "../shared/grove";
import { humpAt, type Hump, HUMP_SPEED, LAUNCH_REACH, Root, ROOT, ROOT_REACH, rootAt } from "../shared/rhizome";
import { Flight, type ToyEvent } from "../shared/toys";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const TOSSED = ["Whoop!", "Did the ground just—", "Something went UNDER me.", "Is it a mole? It is a very long mole.", "My tea!", "It went that way!"];
/** Nobody is tossed twice by the same one. */
const REST_MS = 900;
/** How wide a hump is, either side of its middle, in tiles. */
const WIDE = 0.8;

export class RootView implements Outing {
  readonly solids: Solid[] = [];
  private readonly humps: Array<Hump & { stalk: number }> = [];
  private readonly tossed = new Map<number, number>();
  private readonly bangs: Array<{ x: number; y: number; at: number }> = [];
  private shookAt = -Infinity;
  private askedAt = 0;
  private told = 0;

  constructor(private readonly l: OutingLender) {}

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    if (ev.a === Root.Meet) return this.meet(ev, now);
    if (ev.a !== Root.Shake || ev.at === undefined || this.humps.some((h) => h.at === ev.at)) return;
    this.humps.push({ at: ev.at, way: ev.to ?? 0, stalk: -1 });
    this.shookAt = now;
    if (host.room() === "outside" && Math.hypot(host.me.x - ev.x, host.me.y - ev.y) < 14) playSfx("taiko");
    if (ev.id !== host.myId()) return;
    this.told++;
    if (this.told === 1) host.toast("A hump runs off under the leaves. It is one root, all the way round, so it will be back.", 5000);
    else if (this.told === 2) host.toast("This one went the other way. They will have to meet somewhere.", 4200);
  }

  private meet(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const { me } = host;
    if (this.bangs.length > 4) this.bangs.shift();
    this.bangs.push({ x: ev.x, y: ev.y, at: now });
    const d = host.room() === "outside" ? Math.hypot(me.x - ev.x, me.y - ev.y) : 99;
    if (d > 16) return;
    playSfx("catapult");
    host.shake(Math.max(2, 9 - d), 380);
    if (d > LAUNCH_REACH || !host.free() || host.transport.isActive()) return;
    this.l.jolt();
    host.note("root");
    const x = Math.round(me.x), y = Math.round(me.y);
    if (!host.isFree(x, y)) return;
    host.settle();
    host.transport.throwPlayer(Flight.Rise, me.x, me.y, x, y, host.grid, now, [], "Two of them met.");
    host.toast("One from the left, one from the right, and you in the middle.", 3600);
  }

  private get near(): boolean {
    const { host } = this.l;
    return host.free() && Math.hypot(host.me.x - ROOT.x, host.me.y - ROOT.y) <= ROOT_REACH - 0.2;
  }

  label(): string | null {
    return this.near ? "Shake the root" : null;
  }

  occupied(): boolean {
    return this.near;
  }

  use(now: number): boolean {
    if (!this.near) return false;
    if (now - this.askedAt < 500) return true;
    this.askedAt = now;
    const { host } = this.l;
    host.send({ k: "root", x: host.me.x, y: host.me.y, a: Root.Shake });
    return true;
  }

  tick(now: number, outdoors: boolean): void {
    if (this.humps.length === 0) return;
    const { host } = this.l;
    const { me } = host;
    const clock = host.clockSec(now);
    for (let i = this.humps.length - 1; i >= 0; i--) {
      const h = this.humps[i]!;
      const d = humpAt(h, clock);
      if (d === null) {
        if (clock > h.at + 1) this.humps.splice(i, 1);
        continue;
      }
      // Not the one we have just sent off ourselves
      if (clock - h.at < 0.25) continue;
      const p = rootAt(d);
      host.bump(p.x, p.y);
      if (!outdoors) continue;
      const stalk = STALKS.findIndex((s) => Math.hypot(s.x - p.x, s.y - p.y) < 2.2);
      if (stalk >= 0 && stalk !== h.stalk) this.shed(STALKS[stalk]!, now);
      h.stalk = stalk;
      if (Math.hypot(p.x - me.x, p.y - me.y) < WIDE && host.onFoot() && !host.transport.isActive()) this.toss(0, now);
      for (const e of host.entities().values()) if (Math.abs(e.x - p.x) < WIDE && Math.abs(e.y - p.y) < WIDE) this.toss(e.id, now);
    }
  }

  private toss(id: number, now: number): void {
    if (now - (this.tossed.get(id) ?? -Infinity) < REST_MS) return;
    if (this.tossed.size > 128) this.tossed.clear();
    this.tossed.set(id, now);
    this.l.hop(id, now);
    const { host } = this.l;
    const e = id ? host.entities().get(id) : null;
    if (e?.isNpc) {
      e.chatText = TOSSED[Math.floor(id + now / 900) % TOSSED.length]!;
      e.chatUntil = now + 2200;
    }
    if (id !== 0) return;
    playSfx("boing");
    host.shake(4, 220);
    // Whatever we were balancing on, or in the middle of being brave about
    this.l.jolt();
  }

  /** What a stalk drops when somebody kicks it from below. */
  private shed(s: { x: number; y: number }, now: number): void {
    const leaf = this.leafRef();
    this.l.addFx(1700, now, (u, _t, put) => {
      for (let i = 0; i < 12; i++) {
        const v = Math.min(1, u * 1.15 + (i % 4) * 0.05);
        put(leaf, s.x + Math.sin(i * 2.4 + v * 7) * (0.3 + v * 0.8), s.y - 0.2, 74 * (1 - v) + 22 * Math.sin(v * Math.PI) + (i % 5) * 4, 6, 3, v * 9 + i, 1 - v * v);
      }
    });
  }

  // ── Pictures ──

  private leaf: SpriteRef | null = null;
  private mounds: SpriteRef[] = [];
  private bare: SpriteRef | null = null;

  private leafRef(): SpriteRef {
    return (this.leaf ??= this.l.art(7, 3, (box) => {
      box(0, 1, 7, 1, "#8fcb5e");
      box(1, 0, 4, 1, "#5d9c45");
      box(2, 2, 4, 1, "#3a7540");
    }));
  }

  private paint(): void {
    if (this.bare) return;
    // Under leaves, and under paving
    this.mounds = ([["#1d3a22", "#2f6b34", "#4a8f3c", "#7a5634"], ["#5a4a3a", "#a08a6c", "#c8b490", "#7a5634"]] as const).map(([line, low, high, soil]) => this.l.art(48, 22, (box) => {
      for (let y = 0; y < 22; y++) {
        const half = Math.round(24 * Math.sqrt((y + 1) / 22));
        box(24 - half, y, half * 2, 1, line);
        if (half > 3) box(24 - half + 2, y, half * 2 - 4, 1, y < 7 ? high : low);
      }
      // It has split along the top, and there is something pale in there
      for (let i = 0; i < 11; i++) box(8 + i * 3, 5 + ((i * 5) % 4), 3, 3, soil);
      for (let i = 0; i < 9; i++) box(11 + i * 3, 6 + ((i * 5) % 4), 2, 1, "#ead9a4");
    }));
    this.bare = this.l.art(52, 24, (box) => {
      for (let x = 0; x < 52; x++) {
        const y = Math.round(13 + Math.sin(x * 0.19) * 5);
        box(x, y - 4, 1, 9, "#4a3420");
        box(x, y - 3, 1, 7, x % 9 < 1 ? "#a08050" : "#d8c088");
        box(x, y - 3, 1, 2, x % 9 < 1 ? "#c0a068" : "#f4e6b4");
        if (x % 9 === 4) box(x, y + 4, 1, 4, "#6a4c2c");
      }
      box(18, 1, 3, 8, "#4a3420");
      box(19, 1, 1, 7, "#b8d878");
    });
  }

  /** The ground it is under. */
  private mound(x: number, y: number): SpriteRef {
    return this.mounds["CGF".includes(this.l.host.tileCode(Math.round(x), Math.round(y))) ? 0 : 1]!;
  }

  private add(ref: SpriteRef, x: number, y: number, z: number, w: number, h: number, rot = 0, alpha = 1): void {
    this.solids.push({ ref, x, y, z, w, h, rot, bare: true, alpha });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    const { me } = host;
    if (host.room() !== "outside" || Math.abs(me.x - 30) > 36 || Math.abs(me.y + 15) > 32) return;
    this.paint();
    const shiver = Math.max(0, 1 - (now - this.shookAt) / 700);
    if (Math.abs(me.x - ROOT.x) < 24 && Math.abs(me.y - ROOT.y) < 18) this.add(this.bare!, ROOT.x, ROOT.y + 0.3, 8 + shiver * Math.abs(Math.sin(now * 0.03)) * 8, 52, 24, Math.sin(now * 0.045) * 0.16 * shiver);
    const clock = host.clockSec(now);
    for (const h of this.humps) {
      const d = humpAt(h, clock);
      if (d === null) continue;
      const back = h.way ? 1 : -1;
      // It takes the ground a moment to lie down again
      for (let i = 0; i < 5; i++) {
        const sec = (i * 0.62) / HUMP_SPEED;
        if (clock - h.at < sec) break;
        const p = rootAt(d + back * i * 0.62);
        if (Math.abs(me.x - p.x) > 24 || Math.abs(me.y - p.y) > 18) continue;
        const k = 1 - i * 0.2;
        const tall = 22 * k * (1 + Math.sin(now * 0.03 + i) * 0.1);
        this.add(this.mound(p.x, p.y), p.x, p.y + 0.25, tall / 2 - 1, 48 * (0.7 + k * 0.3), tall);
        if (i === 0) for (let j = 0; j < 4; j++) {
          const u = (now * 0.003 + j / 4) % 1;
          this.add(this.leafRef(), p.x + (j - 1.5) * 0.35, p.y, 16 + Math.sin(u * Math.PI) * 26, 6, 3, u * 9 + j, 1 - u * 0.5);
        }
      }
    }
    for (let i = this.bangs.length - 1; i >= 0; i--) {
      const b = this.bangs[i]!;
      const u = (now - b.at) / 1100;
      if (u >= 1) {
        this.bangs.splice(i, 1);
        continue;
      }
      const up = Math.sin(Math.min(1, u * 1.6) * Math.PI) * 46;
      this.add(this.mound(b.x, b.y), b.x, b.y + 0.2, up / 2, 60, up + 4);
      for (let j = 0; j < 14; j++) {
        const a = (j / 14) * Math.PI * 2;
        this.add(this.leafRef(), b.x + Math.cos(a) * u * 2.6, b.y + Math.sin(a) * u * 1.3, 12 + Math.sin(u * Math.PI) * (50 + (j % 3) * 18), 7, 3, u * 12 + j, 1 - u);
      }
    }
  }
}
