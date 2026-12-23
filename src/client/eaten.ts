/** Keine eats the bus (`shared/eaten.ts`): what is missing, and who is still sitting on it. */
import { decodeNpcBusSeat } from "../shared/bus_schedule";
import { ASK_REACH, BITE_REACH, Eat, GONE_SEC, hungry, POINT_REACH, preyNear, What } from "../shared/eaten";
import type { Body } from "../shared/field";
import { Dir } from "../shared/protocol";
import { Ride } from "../shared/rides";
import { BENCHES } from "../shared/strays";
import { lookSprite, type ToyEvent } from "../shared/toys";
import type { LiveBus } from "./bus";
import { slice } from "./crowd";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { unmade } from "./vehicles";

const TASTES = ["Mm. Public transport.", "A little dry. It is mostly timetable.", "Meiji. No, Taisho.", "I will regret that one.", "That was a load-bearing fact."];
const SEEN = ["What was I looking at?", "There has never been a bus route here.", "Why am I holding a ticket?", "Did something… no.", "I feel I have walked all my life."];
const FELT = ["Are we there yet?", "These seats are very soft.", "Is there a draught?", "Smooth ride today."];
/** Three rows of seats, front to back, in tiles along the bus. The driver sits ahead of them. */
const SEATS = [0.42, -0.16, -0.74];
const DRIVER = 1.02;
const JAW_MS = 620;

export class EatenView implements Outing {
  readonly solids: Solid[] = [];
  private readonly gone = new Map<string, { what: What; n: number; at: number }>();
  /** She is out with somebody, and this is her. */
  private out = false;
  private keine = 0;
  private askedAt = 0;
  private lineAt = 0;
  private benches = "";
  private driver: SpriteRef[] = [];
  private jaws: SpriteRef[] = [];

  constructor(private readonly l: OutingLender) {}

  private readonly eaten = (what: What, n: number): boolean => this.gone.has(`${what}:${n}`);

  private her(): { x: number; y: number } | null {
    const e = this.l.host.entities().get(this.keine);
    return e?.isNpc ? e : null;
  }

  private says(text: string, now: number): void {
    const e = this.l.host.entities().get(this.keine);
    if (!e) return;
    e.chatText = text;
    e.chatUntil = now + 2800;
  }

  private riders(k: { x: number; y: number }): Body[] {
    const out: Body[] = [];
    for (const e of this.l.host.entities().values()) if (e.vehicle > 0 && e.vehicle <= Ride.Motorcycle && !e.sitting && Math.hypot(e.x - k.x, e.y - k.y) <= BITE_REACH) out.push(e);
    return out;
  }

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l;
    const clock = host.clockSec(now);
    if (!this.her()) for (const e of host.entities().values()) if (e.isNpc && e.name === "Dean Keine") this.keine = e.id;
    for (const [k, e] of this.gone) if (clock - e.at > GONE_SEC + 3) this.gone.delete(k);
    for (const b of host.buses() as LiveBus[]) b.gone = this.eaten(What.Bus, b.index);
    unmade.clear();
    const missing: number[] = [];
    for (const e of this.gone.values()) {
      if (e.what === What.Ride) unmade.add(e.n === host.myId() ? 0 : e.n);
      else if (e.what === What.Bench) missing.push(e.n);
    }
    const key = missing.sort().join();
    if (key !== this.benches) {
      this.benches = key;
      const at = missing.map((i) => BENCHES[i]!);
      const ids = host.things().filter((t) => t.sprite?.includes("bench") && at.some((p) => p.x === t.x && p.y === t.y)).map((t) => t.id);
      host.vanish("eaten", ids.length > 0 ? new Set(ids) : null);
    }
    if (!outdoors || now < this.lineAt) return;
    this.lineAt = now + 4200;
    for (const b of host.buses()) if (b.gone && Math.hypot(b.x - host.me.x, b.y - host.me.y) < 13) {
      const aboard = [...host.entities().values()].filter((e) => e.isNpc && e.sitting && !e.moving && decodeNpcBusSeat(e.vehicle, e.stepParity).busIdx === b.index);
      const one = aboard[Math.floor(now / 1000) % Math.max(1, aboard.length)];
      if (one) {
        one.chatText = FELT[Math.floor(now / 4200) % FELT.length]!;
        one.chatUntil = now + 2400;
      } else this.l.react(b.x, b.y, 7, 1, SEEN, now);
      return;
    }
  }

  // ── The key ──

  private get invites(): boolean {
    const { host } = this.l;
    const k = this.her();
    return !this.out && k !== null && host.free() && hungry(host.clockSec(performance.now())) && Math.hypot(k.x - host.me.x, k.y - host.me.y) <= ASK_REACH - 0.3;
  }

  private get prey(): What | null {
    const { host } = this.l;
    const k = this.her();
    if (!this.out || !k || !host.free() || Math.hypot(k.x - host.me.x, k.y - host.me.y) > POINT_REACH - 0.5) return null;
    return preyNear(k.x, k.y, host.clockSec(performance.now()), this.riders(k), this.eaten)?.what ?? null;
  }

  label(): string | null {
    if (this.invites) return "Take Keine out for a bite";
    const p = this.prey;
    return p === null ? null : p === What.Bus ? "Try the bus" : p === What.Bench ? "Try the bench" : "Try whatever they are on";
  }

  use(now: number): boolean {
    if (now - this.askedAt < 700) return true;
    this.askedAt = now;
    const { host } = this.l;
    host.send({ k: "eat", x: host.me.x, y: host.me.y, a: Eat.Point });
    return true;
  }

  // ── What happened ──

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const near = host.room() === "outside" && Math.hypot(host.me.x - ev.x, host.me.y - ev.y) < 15;
    const mine = ev.id === host.myId();
    if (ev.a === Eat.Point) {
      this.out = true;
      this.keine = ev.to ?? this.keine;
      this.says("I have already had lunch. …Lead the way.", now);
      if (mine) host.toast("Keine comes along. She eats history. Walk her up to something, a bus for instance, and press X.", 5600);
      return;
    }
    if (ev.a === Eat.Home) {
      this.out = false;
      this.says("Quite full. Thank you. What were we doing?", now);
      return;
    }
    const what = (ev.to ?? 0) as What, n = ev.tx ?? 0;
    const key = `${what}:${n}`;
    if (ev.a === Eat.Back) {
      if (!this.gone.delete(key)) return;
      const at = this.place(what, n);
      if (!at || Math.hypot(at.x - host.me.x, at.y - host.me.y) > 15) return;
      playSfx("gap");
      this.puff(at.x, at.y, now);
      this.l.react(at.x, at.y, 6, 1, ["Oh! There it is.", "Has that always been there?", "I was sitting on that."], now);
      return;
    }
    this.gone.set(key, { what, n, at: ev.at ?? host.clockSec(now) });
    // Told to somebody who has only just arrived: it never existed, so there is nothing to see
    if (ev.id === 0) return;
    if (!near) return;
    playSfx("crunch");
    host.shake(3, 180);
    this.says(TASTES[(n + Math.floor(now / 1000)) % TASTES.length]!, now + 500);
    this.chomp(ev.x, ev.y, what === What.Bus ? 92 : 54, now);
    host.note("eaten");
    const under = (what === What.Bus && host.onBus() === n) || (what === What.Ride && n === host.myId());
    host.toast(under ? "One neat bite, and it has never existed. You have not been informed. You go on sitting." :
      what === What.Bus ? "One neat bite, and the bus has never existed. Its passengers have not been informed." :
      what === What.Bench ? "One neat bite. There has never been a bench there. Whoever is on it is resting." :
      "One neat bite. They have never owned one, and have not noticed.", 5200);
  }

  private place(what: What, n: number): { x: number; y: number } | null {
    if (what === What.Bench) return BENCHES[n] ?? null;
    if (what === What.Bus) return this.l.host.buses()[n] ?? null;
    return this.l.where(n === this.l.host.myId() ? 0 : n);
  }

  // ── Pictures ──

  /** Top and bottom, drawn once each. */
  private jaw(k: 0 | 1): SpriteRef {
    return (this.jaws[k] ??= this.l.art(48, 20, (box) => {
      for (let y = 0; y < 12; y++) {
        const w = 48 - Math.round(((11 - y) * (11 - y)) / 5);
        box(24 - w / 2, k ? 19 - y : y, w, 1, y < 2 || w < 30 ? "#1a1230" : "#f4ecd8");
      }
      for (let i = 0; i < 6; i++) for (let y = 0; y < 7; y++) {
        const w = 7 - y;
        box(4 + i * 7 + (7 - w) / 2, k ? 7 - y : 12 + y, w, 1, y === 6 ? "#b9a98c" : "#fffaf0");
      }
    }));
  }

  private chomp(x: number, y: number, w: number, now: number): void {
    const top = this.jaw(0), low = this.jaw(1);
    this.l.addFx(JAW_MS, now, (u, _t, put) => {
      const open = u < 0.45 ? 1 - (u / 0.45) ** 3 : 0;
      const alpha = u > 0.8 ? (1 - u) / 0.2 : 1;
      put(top, x, y - 0.2, 34 + open * 34, w, w * 0.42, 0, alpha);
      put(low, x, y - 0.2, 14 - open * 16, w, w * 0.42, 0, alpha);
    });
    this.puff(x, y, now + JAW_MS * 0.45);
  }

  private scrap: SpriteRef | null = null;

  /** Torn paper, with writing on it. */
  private puff(x: number, y: number, now: number): void {
    const ref = (this.scrap ??= this.l.art(9, 11, (box) => {
      box(0, 0, 9, 11, "#b89b6a");
      box(1, 0, 7, 10, "#f3e6c4");
      for (const i of [2, 4, 6]) box(i, 2, 1, i === 4 ? 6 : 4, "#6b5236");
    }));
    this.l.addFx(1100, now, (u, _t, put) => {
      if (u <= 0) return;
      for (let i = 0; i < 11; i++) {
        const a = i * 2.4, d = (1 - (1 - u) ** 3) * (0.8 + (i % 4) * 0.35);
        put(ref, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.5, 22 + Math.sin(u * Math.PI) * (16 + (i % 3) * 9), 9, 11, a + u * 6, Math.min(1, (1 - u) * 2.5));
      }
    });
  }

  private wheelman(side: boolean): SpriteRef {
    return (this.driver[side ? 1 : 0] ??= this.l.art(24, 24, (box) => {
      box(6, 2, 12, 5, "#1c2b4a");
      box(4, 6, 17, 2, "#0f1830");
      box(10, 3, 4, 2, "#ffd95c");
      box(6, 8, 12, 7, "#8fc46a");
      box(5, 8, 2, 8, "#2f7a5a");
      box(17, 8, 2, 8, "#2f7a5a");
      for (const x of side ? [14] : [8, 14]) box(x, 10, 2, 3, "#1c1311");
      box(side ? 17 : 9, 12, side ? 4 : 6, 2, "#e0b13c");
      box(5, 15, 14, 9, "#1f5f8a");
      box(5, 15, 14, 1, "#3f8fbc");
      // Both hands on a wheel, as he was taught
      box(side ? 18 : 3, 17, 4, 3, "#8fc46a");
      if (!side) box(17, 17, 4, 3, "#8fc46a");
    }));
  }

  private sitter(sheet: string, x: number, y: number, z: number, dir: Dir): void {
    const ref = slice(this.l, sheet, dir, 1, 0, 26);
    if (ref) this.solids.push({ ref, x, y, z: z + 13, w: 32, h: 26, rot: 0 });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (host.room() !== "outside") return;
    for (const b of host.buses()) {
      if (!b.gone || Math.hypot(b.x - host.me.x, b.y - host.me.y) > 24) continue;
      const side = b.dir === Dir.Left || b.dir === Dir.Right;
      const dx = b.dir === Dir.Left ? -1 : b.dir === Dir.Right ? 1 : 0;
      const dy = b.dir === Dir.Down ? -1 : b.dir === Dir.Up ? 1 : 0;
      const bob = b.dwellLeft > 0 ? 0 : Math.sin(b.wheelPhase * 2) * 0.8;
      const spot = (k: number) => ({ x: b.x + dx * k, y: b.y + dy * k * 0.7 });
      const taken = [false, false, false];
      const seat = (want: number) => {
        const s = taken[want] === false ? want : taken.indexOf(false);
        taken[Math.max(0, s)] = true;
        return spot(SEATS[Math.max(0, s)]!);
      };
      for (const e of host.entities().values()) {
        if (!e.isNpc || !e.sitting || e.moving) continue;
        const s = decodeNpcBusSeat(e.vehicle, e.stepParity);
        if (s.busIdx !== b.index) continue;
        const p = seat(Math.min(2, s.seatIdx));
        this.sitter(lookSprite(host.skins, e.skinIdx), p.x, p.y, 9 + bob, b.dir);
        if (now < e.chatUntil && e.chatText) this.l.words(e.chatText, p.x, p.y, 44);
      }
      if (host.onBus() === b.index) {
        const p = seat(1);
        this.sitter(lookSprite(host.skins, host.mySkin()), p.x, p.y, 9 + bob, b.dir);
      }
      const p = spot(DRIVER);
      const ref = b.dir === Dir.Up ? null : this.wheelman(side);
      if (ref) this.solids.push({ ref: dx < 0 ? this.mirrored(ref) : ref, x: p.x, y: p.y, z: 21 + bob, w: 24, h: 24, rot: 0 });
      else this.sitter("characters/nitori.png", p.x, p.y, 9 + bob, b.dir);
    }
  }

  private flipped: SpriteRef | null = null;

  private mirrored(ref: SpriteRef): SpriteRef {
    if (this.flipped) return this.flipped;
    const c = document.createElement("canvas");
    c.width = ref.w;
    c.height = ref.h;
    const g = c.getContext("2d")!;
    g.scale(-1, 1);
    g.drawImage(ref.img, ref.sx, ref.sy, ref.w, ref.h, -ref.w, 0, ref.w, ref.h);
    return (this.flipped = { img: c, sx: 0, sy: 0, w: ref.w, h: ref.h });
  }
}
