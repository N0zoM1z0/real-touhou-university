/**
 * What comes of running into people (`brawl.ts`): Suika's sumo ring and the hot potato. The rules are in
 * `shared/sumo.ts` and `shared/potato.ts`, and the server keeps them; this is what they look like. Loaded the first time
 * either of them is about.
 */
import { Dir } from "../shared/protocol";
import { Spud } from "../shared/potato";
import { BOUT_MS, CALL_MS, mark, RING, Sumo } from "../shared/sumo";
import { tumble } from "../shared/ram";
import { Flight, type ToyEvent } from "../shared/toys";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { PartyLender } from "./toys_party";

const SUIKA = "characters/suika.png";
const CROWD = ["Nokotta! Nokotta!", "Push! PUSH!", "Mind the rope!", "I have five yen on the hat.", "Who started this?", "They are only friends, really.", "Is this a lecture?", "My money is on Suika."];
const GRUNTS = ["Hnnng!", "Is that all?", "Hah!", "Not the hat!", "Stand STILL!"];
const WON = ["Oh! Was that it?", "I did nothing. I was standing here.", "Again?"];
const BURNT = ["HOT! Hot hot hot!", "Take it! TAKE IT!", "Ow! Ow! Ow!", "Whose IDEA was this?", "It's in my sleeve!", "Somebody! Anybody!", "Not the hands!"];
const COLD = ["…It has cooled. It is delicious. It is MINE.", "Chestnutty. You should all have been braver.", "Four bites. Worth every blister."];

interface Bout {
  phase: Sumo;
  a: number;
  b: number;
  x: number;
  y: number;
  since: number;
  /** Not on our mark yet. */
  leap: boolean;
}

interface Potato {
  holder: number;
  /** In `performance.now` terms. */
  coolAt: number;
  since: number;
  heardAt: number;
  yelpAt: number;
  from: number;
}

export class Brawl {
  private bout: Bout | null = null;
  private potato: Potato | null = null;
  private cheerAt = 0;
  private bale: SpriteRef | null = null;
  private fan: SpriteRef | null = null;
  private line: SpriteRef | null = null;
  private spud: SpriteRef | null = null;
  private wisp: SpriteRef | null = null;
  /** She has had enough of waiting, and is on her way down. */
  private falling: { x: number; y: number; at: number; hit: boolean; mine: boolean } | null = null;

  constructor(private readonly l: PartyLender) {}

  private mine(id: number): boolean {
    return id === this.l.host.myId();
  }

  private get inBout(): boolean {
    return this.bout !== null && (this.mine(this.bout.a) || this.mine(this.bout.b));
  }

  /** On our own two feet, but in earnest. */
  get wrestling(): boolean {
    return this.inBout && this.bout!.phase === Sumo.Go;
  }

  engaged(id: number): boolean {
    return this.wrestling && (this.bout!.a === id || this.bout!.b === id);
  }

  private name(id: number): string {
    return this.mine(id) ? "You" : (this.l.host.nameOf(id) ?? "Somebody");
  }

  private says(id: number, pool: readonly string[], now: number, ms: number): void {
    const text = pool[Math.floor(now / 700 + id) % pool.length]!;
    if (this.mine(id)) return this.l.host.say(text, ms);
    const e = this.l.host.entities().get(id);
    if (!e) return;
    e.chatText = text;
    e.chatUntil = now + ms;
  }

  // ── Nokotta! ──

  onSumo(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const phase = (ev.a ?? 0) as Sumo;
    const to = ev.to ?? 0;
    if (phase === Sumo.Call) {
      this.bout = { phase, a: ev.id, b: to, x: ev.x, y: ev.y, since: now, leap: this.mine(ev.id) || this.mine(to) };
      playSfx("taiko");
      if (this.inBout) {
        const foe = this.name(this.mine(ev.id) ? to : ev.id);
        host.toast(`Suika: “Three times! That is not an accident, that is sumo!” You and ${foe}. Walk out of the ring now if you would rather not.`, 5200);
      } else host.toast(`Suika has scratched a ring round ${this.name(ev.id)} and ${this.name(to)}.`, 3600);
      return;
    }
    const was = this.inBout;
    if (phase === Sumo.Go) {
      this.bout = { phase, a: ev.id, b: to, x: ev.x, y: ev.y, since: now, leap: false };
      playSfx("gong");
      if (was) host.toast("Hakkeyoi! Run into them. Hold Space to charge.", 3200);
      return;
    }
    this.bout = null;
    if (phase === Sumo.Off) {
      if (was) host.toast("Suika: “No? Suit yourself.” She wipes the ring out with her foot.", 3000);
      return;
    }
    if (phase === Sumo.Draw) {
      this.falling = { x: ev.x, y: ev.y, at: now, hit: false, mine: was };
      if (was) host.toast("Suika: “Nobody? Then it is MY turn.”", 3400);
      playSfx("spell");
      return;
    }
    playSfx("gong");
    host.fireworks(ev.x, ev.y, 1);
    this.l.react(ev.x, ev.y, 7, 4, CROWD, now);
    if (this.mine(ev.id) || this.mine(to)) host.note("sumo");
    if (this.mine(ev.id)) host.toast(`Out! ${this.name(to)} wins. Suika pours you a cup for the trying.`, 4200);
    else if (this.mine(to)) host.toast(`${this.name(ev.id)} is out! You win a cup of something from Suika's gourd. It does not get any emptier.`, 4600);
    else if (was) host.toast("Suika: “That's that!”", 2600);
    if (host.entities().get(to)?.isNpc) this.says(to, WON, now, 3400);
    this.l.hop(this.mine(to) ? 0 : to, now);
  }

  private sumoTick(now: number, outdoors: boolean): void {
    const { host } = this.l;
    const f = this.falling;
    if (f) {
      if (!f.hit && now - f.at > 620) {
        f.hit = true;
        playSfx("land");
        host.shake(9, 420);
        this.l.react(f.x, f.y, 8, 5, ["SUIKA!", "That is not in the rules!", "The ground moved."], now);
        if (f.mine && outdoors && !host.transport.isActive()) {
          const a = Math.atan2(host.me.y - f.y, host.me.x - f.x);
          const to = tumble(host.me.x, host.me.y, Math.cos(a), Math.sin(a), 5, (x, y) => host.isFree(x, y));
          if (to) host.transport.throwPlayer(Flight.Toss, host.me.x, host.me.y, to.x, to.y, host.grid, now);
          host.toast("Everybody is out of the ring except Suika. Suika wins.", 3800);
        }
      }
      if (now - f.at > 2600) this.falling = null;
    }
    const b = this.bout;
    if (!b) return;
    if (!outdoors || now - b.since > BOUT_MS + 5000) {
      this.bout = null;
      return;
    }
    if (b.leap && !host.transport.isActive()) {
      b.leap = false;
      host.settle();
      const x = Math.round(mark(b.x, this.mine(b.a)));
      if (Math.hypot(host.me.x - x, host.me.y - b.y) > 0.6) host.transport.throwPlayer(Flight.Leap, host.me.x, host.me.y, x, b.y, host.grid, now);
      host.me.dir = this.mine(b.a) ? Dir.Right : Dir.Left;
    }
    if (now >= this.cheerAt) {
      this.cheerAt = now + 1500;
      if (b.phase === Sumo.Go) {
        // Whoever is in it has no breath to cheer with
        for (const id of [b.a, b.b]) if (host.entities().get(id)?.isNpc) this.says(id, GRUNTS, now, 1400);
        this.l.react(b.x, b.y, 8, 2, CROWD, now);
      }
    }
  }

  // ── Hot potato ──

  onSpud(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const phase = (ev.a ?? 0) as Spud;
    const left = ev.at === undefined ? 0 : (ev.at - host.clockSec(now)) * 1000;
    const p = this.potato;
    if (phase === Spud.Still) {
      if (p && p.holder === ev.id) p.heardAt = now;
      else this.potato = { holder: ev.id, from: ev.to ?? 0, coolAt: now + left, since: now - 4000, heardAt: now, yelpAt: 0 };
      return;
    }
    if (phase === Spud.Take || phase === Spud.Pass) {
      this.potato = { holder: ev.id, from: ev.to ?? 0, coolAt: now + left, since: now, heardAt: now, yelpAt: now + 1200 };
      const d = Math.hypot(ev.x - host.me.x, ev.y - host.me.y);
      if (d < 14) playSfx("boing");
      this.l.hop(this.mine(ev.id) ? 0 : ev.id, now);
      this.says(ev.id, BURNT, now, 1300);
      if (this.mine(ev.id)) {
        host.toast(phase === Spud.Take ? "It is MUCH too hot to hold! Quick, touch somebody!" : `${this.name(ev.to ?? 0)} has given you something. It is HOT!`, 3200);
        host.shake(3, 160);
        host.hurry(3000, "Ow ow ow");
      } else if (this.mine(ev.to ?? 0)) host.toast(`Now it is ${this.name(ev.id)}'s. Run.`, 2400);
      return;
    }
    this.potato = null;
    if (phase === Spud.Dropped) {
      if (this.mine(ev.id)) host.toast("You left it on the doorstep. It hissed at you.", 3000);
      return;
    }
    playSfx("coin");
    if (phase === Spud.Gone) {
      const e = host.entities().get(ev.id);
      if (e) {
        e.chatText = "Oh, for me? How thoughtful.";
        e.chatUntil = now + 4200;
      }
      if (this.mine(ev.to ?? 0)) host.toast("Yuyuko has eaten it. She did not notice the heat, or the foil.", 4200);
      return;
    }
    if (this.mine(ev.id)) {
      host.toast("It has cooled down, and it is yours. Best sweet potato on the mountain.", 4600);
      host.note("potato");
      host.hurry(20_000, "Sweet potato");
    }
    const who = host.entities().get(ev.id);
    if (who?.isNpc && who.name === "Mokou") {
      who.chatText = "Hm? Was that supposed to be hot?";
      who.chatUntil = now + 4600;
    } else this.says(ev.id, COLD, now, 4600);
    this.l.hop(this.mine(ev.id) ? 0 : ev.id, now);
  }

  private spudTick(now: number): void {
    const p = this.potato;
    if (!p) return;
    if (now - p.heardAt > 9000 || now > p.coolAt + 4000) {
      this.potato = null;
      return;
    }
    if (now < p.yelpAt) return;
    p.yelpAt = now + 1500 + (now % 700);
    const e = this.l.host.entities().get(p.holder);
    if (e?.name === "Mokou") return;
    this.l.hop(this.mine(p.holder) ? 0 : p.holder, now);
    this.says(p.holder, BURNT, now, 1200);
    if (this.mine(p.holder)) playSfx("step");
  }

  tick(now: number, outdoors: boolean): void {
    this.sumoTick(now, outdoors);
    this.spudTick(now);
  }

  /** The strip at the foot of the screen. */
  slip(now: number): string | null {
    const b = this.bout;
    if (b && this.inBout) {
      if (b.phase === Sumo.Call) return `Hands on the ground… ${Math.max(1, Math.ceil((CALL_MS - (now - b.since)) / 1000))}`;
      return `Nokotta! ${Math.max(0, Math.ceil((BOUT_MS - (now - b.since)) / 1000))}`;
    }
    const p = this.potato;
    if (p && this.mine(p.holder)) return now < p.coolAt - 5000 ? "Too hot to hold! Run into somebody." : "It is cooling. Do you still want to be rid of it?";
    return null;
  }

  // ── Pictures ──

  private art(): void {
    const { l } = this;
    this.bale ??= l.art(26, 9, (box) => {
      box(1, 0, 24, 9, "#6b4a1e");
      box(0, 2, 26, 5, "#6b4a1e");
      box(1, 1, 24, 6, "#d2a452");
      box(1, 1, 24, 2, "#f0cf83");
      for (const x of [5, 12, 19]) box(x, 1, 2, 7, "#8a6228");
      box(2, 5, 22, 1, "#b98a3c");
    });
    this.line ??= l.art(4, 14, (box) => {
      box(0, 0, 4, 14, "#f8f4e8");
      box(3, 0, 1, 14, "#cfc6ae");
    });
    this.fan ??= l.art(13, 18, (box) => {
      box(1, 0, 11, 9, "#3b2030");
      box(0, 1, 13, 7, "#3b2030");
      box(1, 1, 11, 7, "#c9302c");
      box(4, 2, 5, 5, "#f6d060");
      box(6, 9, 2, 9, "#8a5a2c");
      box(5, 14, 4, 4, "#7c3aed");
    });
    this.spud ??= l.art(16, 11, (box) => {
      box(3, 0, 10, 11, "#3a1430");
      box(0, 3, 16, 5, "#3a1430");
      box(1, 2, 14, 6, "#8d2f5e");
      box(3, 1, 9, 8, "#8d2f5e");
      box(3, 2, 6, 2, "#c25c8c");
      box(10, 2, 5, 5, "#f6b93b");
      box(11, 3, 3, 3, "#ffe08a");
      box(4, 7, 5, 1, "#6a1f45");
    });
    this.wisp ??= l.art(6, 8, (box) => {
      box(2, 0, 2, 3, "#ffffff");
      box(1, 2, 3, 3, "#f1f5f9");
      box(2, 4, 3, 3, "#ffffff");
      box(1, 6, 2, 2, "#e2e8f0");
    });
  }

  collect(now: number): void {
    const { l } = this;
    if (!this.bout && !this.potato && !this.falling) return;
    this.art();
    const t = now * 0.001;
    const b = this.bout ?? this.falling;
    if (b) {
      const n = 26;
      const born = this.bout?.phase === Sumo.Call ? Math.min(1, (now - this.bout.since) / 900) : 1;
      for (let i = 0; i < n * born; i++) {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2;
        const face = Math.abs(Math.sin(a));
        l.board(this.bale!, b.x + Math.cos(a) * (RING + 0.2), b.y + Math.sin(a) * (RING + 0.2), 4, 10 + 15 * face, 8 + 3 * (1 - face));
      }
    }
    const bout = this.bout;
    if (bout) {
      for (const s of [-1, 1]) l.board(this.line!, bout.x + s * 0.55, bout.y, 5, 3, 12);
      const go = bout.phase === Sumo.Go;
      const x = bout.x + (go ? Math.sin(t * 1.7) * 1.4 : 0);
      const y = bout.y + RING - 0.45;
      l.standing(SUIKA, x, y, go ? Math.abs(Math.sin(t * 8)) * 6 : 0, Dir.Down, 1, go);
      l.board(this.fan!, x + 0.5, y - 0.02, 26 + (go ? Math.sin(t * 9) * 5 : 0), 13, 18, go ? Math.sin(t * 9) * 0.5 : 0.2);
    }
    const f = this.falling;
    if (f) {
      const u = (now - f.at) / 620;
      const away = Math.max(0, (now - f.at - 1900) / 700);
      const k = 2.6 * (1 - away);
      if (k > 0.1) l.standing(SUIKA, f.x, f.y, u < 1 ? (1 - u * u) * 260 : Math.abs(Math.sin((u - 1) * 5)) * 8 * Math.max(0, 2 - u), Dir.Down, k, false);
      if (u >= 1 && u < 2) for (let i = 0; i < 12; i++) {
        const a = i * 0.524;
        l.board(this.wisp!, f.x + Math.cos(a) * (u - 0.6) * 3, f.y + Math.sin(a) * (u - 0.6) * 2, 6, 14 * (2 - u), 14 * (2 - u));
      }
    }
    const p = this.potato;
    if (!p) return;
    const at = l.where(this.mine(p.holder) ? 0 : p.holder);
    if (!at) return;
    const heat = Math.max(0, Math.min(1, (p.coolAt - now) / 12_000));
    // In the air on its way over, then tossed from hand to hand
    const u = Math.min(1, (now - p.since) / 320);
    const src = u < 1 && p.from ? l.where(this.mine(p.from) ? 0 : p.from) : null;
    const x = src ? src.x + (at.x - src.x) * u : at.x + Math.sin(t * 9) * 0.22;
    const y = src ? src.y + (at.y - src.y) * u : at.y - 0.03;
    const z = at.z + 13 + (src ? Math.sin(u * Math.PI) * 40 : Math.abs(Math.cos(t * 9)) * (4 + 7 * heat));
    l.board(this.spud!, x, y, z, 17, 12, Math.sin(t * 9) * 0.4);
    for (let i = 0; i < 1 + Math.round(heat * 3); i++) {
      const v = (t * 1.1 + i * 0.31) % 1;
      l.board(this.wisp!, x + Math.sin(i * 2 + v * 4) * 0.16, y - 0.01, z + 9 + v * 20, 6 + v * 4, 8 + v * 4, 0, 1 - v);
    }
    if (heat > 0.3) l.light(x, y, z);
  }
}
