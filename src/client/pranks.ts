/**
 * A brass washbasin and an enormous finger (`pranks.ts`), both out of the sky. Where they come down is the server's
 * business; whether we were standing there is ours. Loaded the first time somebody could not leave something alone.
 */
import { BASIN_HIT, BASIN_MS, FINGER_FLAT, FINGER_GO_MS, FINGER_MS, FINGER_STAY_MS, FINGER_WIDE } from "../shared/pranks";
import { Threat } from "../shared/brink";
import { tumble } from "../shared/ram";
import { Flight, type ToyEvent } from "../shared/toys";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { PartyLender } from "./toys_party";

const BONKED = ["…Who. Pulled. The rope.", "GONG.", "I can hear colours.", "It is always me. ALWAYS.", "Yukari!!", "Ow. A classic, though."];
const DODGED = ["Ha! Missed.", "What was THAT?", "Not today.", "Somebody has lost a washbasin."];
const LAUGHED = ["Pfff.", "Do it again!", "Oh dear. Oh dear, oh dear.", "I should not laugh. I am going to laugh.", "Every time."];
const FELL_OVER = ["The SKY has a FINGER.", "Alice! Leave the table ALONE!", "Was that… a hand?", "I am going back indoors.", "It had a fingernail!", "That is not in the weather report."];

interface Drop {
  x: number;
  y: number;
  at: number;
  by: number;
  to: number;
  done: boolean;
  /** Bounces off a head, or off the road. */
  hit: boolean;
}
interface Press {
  x: number;
  y: number;
  at: number;
  by: number;
  self: boolean;
  done: number;
}

export class Pranks {
  private readonly basins: Drop[] = [];
  private readonly fingers: Press[] = [];
  private basin: SpriteRef | null = null;
  private shade: SpriteRef | null = null;
  private finger: SpriteRef | null = null;
  private star: SpriteRef | null = null;

  constructor(private readonly l: PartyLender & { squash(id: number, now: number, how: number): void; fright(id: number, now: number, of: string): void; spared(now: number, id?: number): boolean }) {}

  /** What is about to land on us, and how soon, in ms. */
  coming(now: number): { what: Threat; ms: number } | null {
    const { me } = this.l.host;
    let best: { what: Threat; ms: number } | null = null;
    const see = (what: Threat, ms: number) => {
      if (ms > 0 && ms < (best?.ms ?? Infinity)) best = { what, ms };
    };
    for (const b of this.basins) if (!b.done && Math.hypot(me.x - b.x, me.y - b.y) < BASIN_HIT) see(Threat.Basin, b.at + BASIN_MS - now);
    for (const p of this.fingers) if (!p.done && !p.self && Math.hypot(me.x - p.x, me.y - p.y) < FINGER_WIDE) see(Threat.Finger, p.at + FINGER_MS - now);
    return best;
  }

  private mine(id: number): boolean {
    return id === this.l.host.myId();
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    if (ev.k === "basin") {
      this.basins.push({ x: ev.x, y: ev.y, at: now, by: ev.id, to: ev.to ?? 0, done: false, hit: false });
      if (this.basins.length > 6) this.basins.shift();
      playSfx("gap");
      if (this.mine(ev.id)) host.toast("You pulled it. Somewhere overhead, something slides.", 1600);
      return;
    }
    const self = Boolean(ev.to);
    this.fingers.push({ x: ev.x, y: ev.y, at: now, by: ev.id, self, done: 0 });
    if (this.fingers.length > 4) this.fingers.shift();
    if (!this.mine(ev.id) || self) return;
    const far = Math.hypot(ev.x - host.me.x, ev.y - host.me.y);
    if (far < 13) return;
    let best = "";
    let d = Infinity;
    for (const p of host.places()) {
      const q = Math.hypot(p.x - ev.x, p.y - ev.y);
      if (q < d) {
        d = q;
        best = p.name;
      }
    }
    window.setTimeout(() => host.toast(`A long way off, near ${best}: a thud, and somebody screaming politely.`, 3600), FINGER_MS + 400);
  }

  // ── The washbasin ──

  private gong(b: Drop, now: number): void {
    const { host } = this.l;
    const { me } = host;
    b.done = true;
    const near = Math.hypot(me.x - b.x, me.y - b.y);
    if (near < 16) playSfx("gong");
    const up = !host.transport.isActive();
    const spared = up && near < BASIN_HIT && this.l.spared(now);
    if (up && near < BASIN_HIT && !spared) {
      b.hit = true;
      host.shake(8, 300);
      this.l.squash(0, now, 0.55);
      this.l.fright(0, now, "washbasin");
      host.note("basin");
      host.say(BONKED[Math.floor(now / 500) % BONKED.length]!, 3000);
      host.toast(this.mine(b.by) ? "GONG. You were warned. There was a sign." : `GONG. ${host.nameOf(b.by) ?? "Somebody"} pulled the rope.`, 3600);
    }
    for (const e of host.entities().values()) {
      if (e.sitting || Math.hypot(e.x - b.x, e.y - b.y) >= BASIN_HIT || this.l.spared(now, e.id)) continue;
      b.hit = true;
      this.l.squash(e.id, now, 0.55);
      this.l.fright(e.id, now, "washbasin");
      if (!e.isNpc) continue;
      e.chatText = BONKED[(e.id + Math.floor(now / 900)) % BONKED.length]!;
      e.chatUntil = now + 3600;
    }
    if (this.mine(b.to) && !b.hit && !spared) host.toast("CLANG. You stepped aside. The washbasin is disappointed.", 3000);
    else if (this.mine(b.by) && b.hit && near >= BASIN_HIT) {
      host.toast(`GONG. ${host.nameOf(b.to) ?? "Somebody"} is looking for whoever did that.`, 3400);
      host.note("rope");
    }
    this.l.react(b.x, b.y, 8, 3, b.hit ? LAUGHED : DODGED, now);
  }

  // ── The finger ──

  private press(p: Press, now: number): void {
    const { host } = this.l;
    const { me } = host;
    p.done = 1;
    const dx = me.x - p.x;
    const dy = me.y - p.y;
    const d = Math.hypot(dx, dy);
    if (d < 22) {
      playSfx("land");
      host.shake(Math.max(1, 11 - d * 0.55), 380);
    }
    const lets = !host.transport.isActive() && host.onFoot() && !(d < FINGER_WIDE && !p.self && this.l.spared(now));
    if (d < FINGER_WIDE) this.l.fright(0, now, "finger");
    if (p.self) {
      if (this.mine(p.by)) {
        this.l.hop(0, now);
        host.say("…!", 1800);
        host.toast("You poke the tiny you. Something very large taps you on the head.", 4200);
      }
    } else if (lets && d < FINGER_FLAT) {
      this.l.squash(0, now, 0.18);
      host.note("flat");
      host.toast(`Flat. ${this.mine(p.by) ? "That was your own finger." : "Somebody is playing with Alice's table."}`, 3600);
    } else if (lets && d < FINGER_WIDE && host.free()) {
      const n = d || 1;
      const to = tumble(me.x, me.y, dx / n, dy / n, 3, (x, y) => host.isFree(x, y));
      if (to) host.transport.throwPlayer(Flight.Toss, me.x, me.y, to.x, to.y, host.grid, now);
    }
    let said = 0;
    for (const e of host.entities().values()) {
      const q = Math.hypot(e.x - p.x, e.y - p.y);
      if (q > (p.self ? 1.2 : 7) || (p.self && e.id === p.by) || (!p.self && this.l.spared(now, e.id))) continue;
      if (q < FINGER_FLAT) this.l.squash(e.id, now, 0.18);
      else this.l.hop(e.id, now + q * 40);
      this.l.fright(e.id, now, "finger");
      if (!e.isNpc || said > 3 || now < e.chatUntil) continue;
      said++;
      e.chatText = FELL_OVER[(e.id + Math.floor(now / 700)) % FELL_OVER.length]!;
      e.chatUntil = now + 3400 + said * 200;
    }
  }

  tick(now: number): void {
    for (let i = this.basins.length - 1; i >= 0; i--) {
      const b = this.basins[i]!;
      if (!b.done && now - b.at >= BASIN_MS) this.gong(b, now);
      if (now - b.at > BASIN_MS + 2200) this.basins.splice(i, 1);
    }
    for (let i = this.fingers.length - 1; i >= 0; i--) {
      const p = this.fingers[i]!;
      if (!p.done && now - p.at >= FINGER_MS) this.press(p, now);
      if (now - p.at > FINGER_MS + FINGER_STAY_MS + FINGER_GO_MS) this.fingers.splice(i, 1);
    }
  }

  // ── Pictures ──

  private art(): void {
    const { l } = this;
    this.basin ??= l.art(34, 16, (box) => {
      box(0, 1, 34, 4, "#3a2412");
      box(2, 4, 30, 6, "#3a2412");
      box(4, 9, 26, 5, "#3a2412");
      box(7, 13, 20, 3, "#3a2412");
      box(1, 2, 32, 2, "#ffe9a3");
      box(3, 4, 28, 5, "#d9a441");
      box(5, 8, 24, 5, "#c48a2c");
      box(8, 12, 18, 3, "#a56f1f");
      box(5, 4, 4, 7, "#f8d777");
      box(8, 11, 3, 3, "#e2b04c");
      box(24, 5, 4, 6, "#a56f1f");
    });
    this.shade ??= l.art(32, 12, (box) => {
      for (let y = 0; y < 12; y++) {
        const w = Math.round(32 * Math.sqrt(1 - ((y - 5.5) / 6) ** 2));
        box((32 - w) >> 1, y, w, 1, "#1b1220");
      }
    });
    this.star ??= l.art(7, 7, (box) => {
      box(3, 0, 1, 7, "#fde047");
      box(0, 3, 7, 1, "#fde047");
      box(2, 2, 3, 3, "#fef9c3");
    });
    // Right way up: the tip is at the bottom, nail towards us, and Alice's cuff if it goes on far enough
    this.finger ??= l.art(64, 250, (box) => {
      const ink = "#4a2a30", skin = "#f7d3b5", lit = "#ffe9d6", dark = "#e0ab8b";
      box(6, 40, 52, 178, ink);
      for (let i = 0; i < 30; i++) {
        const w = Math.round(52 * Math.sqrt(1 - (i / 31) ** 2));
        box((64 - w) >> 1, 217 + i, w, 1, ink);
        if (w > 6 && i < 28) box(((64 - w) >> 1) + 2, 217 + i, w - 4, 1, i > 20 ? dark : skin);
      }
      box(8, 40, 48, 178, skin);
      box(10, 40, 8, 184, lit);
      box(48, 40, 8, 180, dark);
      // Knuckles
      for (const y of [92, 98, 104]) box(20, y, 24 - (y === 98 ? 0 : 6), 2, dark);
      box(18, 160, 26, 2, dark);
      box(21, 165, 20, 2, dark);
      // The nail, very well kept
      box(19, 192, 26, 36, ink);
      box(21, 190, 22, 40, ink);
      box(21, 194, 22, 32, "#fbc6cb");
      box(23, 192, 18, 36, "#fbc6cb");
      box(24, 194, 5, 26, "#ffe7ea");
      box(23, 224, 18, 5, "#fff8f4");
      box(0, 0, 64, 44, ink);
      box(2, 2, 60, 24, "#4f7ec0");
      box(2, 2, 60, 4, "#7ba5dc");
      box(2, 26, 60, 16, "#fffaf2");
      for (let x = 2; x < 62; x += 10) box(x, 38, 5, 4, "#dfd6cc");
      box(2, 24, 60, 3, "#c9302c");
    });
  }

  collect(now: number): void {
    if (this.basins.length === 0 && this.fingers.length === 0) return;
    this.art();
    const { l } = this;
    for (const b of this.basins) {
      const u = (now - b.at) / BASIN_MS;
      if (u < 1) {
        const grow = 0.35 + 0.65 * u;
        l.board(this.shade!, b.x, b.y - 0.02, 2, 36 * grow, 12 * grow, 0, 0.25 + 0.35 * u);
        // It hangs a moment, as they do, and then it is in a hurry
        const f = Math.max(0, (u - 0.55) / 0.45);
        l.board(this.basin!, b.x, b.y - 0.03, 40 + 250 * (1 - f * f), 34, 16, Math.sin(now * 0.02) * 0.05);
        continue;
      }
      const s = (now - b.at - BASIN_MS) / 1000;
      // Off the head, a turn and a half, and round and round on its rim
      const air = Math.min(1, s / 0.55);
      const z = (b.hit ? 40 : 10) * (1 - air) + 8 + Math.sin(air * Math.PI) * 34;
      const wob = air < 1 ? air * Math.PI * 3 : Math.PI + Math.sin(s * 26) * 0.3 * Math.max(0, 1.5 - s);
      l.board(this.basin!, b.x + 0.9 * air, b.y - 0.06, z, 34, 16, wob, s > 1.8 ? Math.max(0, 1 - (s - 1.8) * 3) : 1);
      if (b.hit) for (let i = 0; i < 5; i++) {
        const a = s * 6 + i * 1.257;
        l.board(this.star!, b.x + Math.cos(a) * 0.45, b.y - 0.04, 30 + Math.sin(a) * 5, 8, 8, a, Math.max(0, 1 - s / 2));
      }
    }
    for (const p of this.fingers) {
      const t = now - p.at;
      const k = p.self ? 0.55 : 1;
      let up: number;
      if (t < FINGER_MS) {
        const u = t / FINGER_MS;
        up = 300 * (1 - u * u * u);
      } else if (t < FINGER_MS + FINGER_STAY_MS) up = p.self ? Math.abs(Math.sin(((t - FINGER_MS) / FINGER_STAY_MS) * Math.PI * 2)) * 14 : 0;
      else up = 420 * ((t - FINGER_MS - FINGER_STAY_MS) / FINGER_GO_MS) ** 2;
      const near = Math.max(0.15, 1 - up / 420);
      // On the head of whoever asked for it; on the ground for everybody else
      const foot = p.self ? 30 : 0;
      const y = p.y + (p.self ? 0.04 : -0.05);
      l.board(this.shade!, p.x, p.y - 0.02, 3, 84 * near * k, 26 * near * k, 0, 0.18 + 0.32 * near);
      const squeeze = t > FINGER_MS && t < FINGER_MS + 160 && !p.self ? 0.95 : 1;
      l.board(this.finger!, p.x, y, foot + up + 125 * k * squeeze, (64 / squeeze) * k, 250 * k * squeeze);
      const s = (t - FINGER_MS) / 700;
      if (p.self || s < 0 || s > 1) continue;
      for (let i = 0; i < 14; i++) {
        const a = i * 0.4488;
        l.board(this.shade!, p.x + Math.cos(a) * (0.6 + s * 2.2), p.y + Math.sin(a) * (0.4 + s * 1.7), 5 + Math.sin(s * 3.1) * 12, 9 * (1 - s) + 2, 6 * (1 - s) + 2, 0, 0.32 * (1 - s));
      }
    }
  }
}
