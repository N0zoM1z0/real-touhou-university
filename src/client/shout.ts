/** Somebody up there has something to say (`shared/shout.ts`). This is what it looks like from below. */
import { EARSHOT, Shout, STEPS } from "../shared/shout";
import type { ToyEvent } from "../shared/toys";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import { CROWD, GASPS, SAID } from "./shout_lines";
import type { Solid } from "./strays";
import { type Letter, letters, letterRef, shown } from "./shout_art";
import { tone } from "./tones";

const LIES_MS = 26_000;
const BONK = 0.7;

export class ShoutView implements Outing {
  readonly solids: Solid[] = [];
  private who: { id: number; at: number } | null = null;
  private asked = false;
  private said: { all: Letter[]; at: number; k: number; line: number; fell: number } | null = null;
  private meant: { text: string; at: number } | null = null;
  private pressedAt = 0;

  constructor(private readonly l: OutingLender) {}

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, id = ev.id === host.myId() ? 0 : ev.id;
    switch (ev.a) {
      case Shout.Ahem:
        this.who = { id, at: now };
        this.asked = false;
        playSfx("chat");
        return host.toast(`${host.nameOf(ev.id) ?? "Somebody"} is on the roof of the hall, and has something to say.`, 4200);
      case Shout.What:
        playSfx("taiko");
        if (host.room() === "outside") this.l.react(STEPS.x, STEPS.y, EARSHOT, 3, CROWD, now);
        return;
      case Shout.Say: {
        const line = ev.to ?? 0, k = ev.tx ?? 1;
        this.who = null;
        this.said = { all: letters(SAID[line]![0], line), at: now, k, line, fell: 0 };
        tone(330, 520, 0.5, 0.2, "sawtooth");
        return tone(495, 640, 0.6, 0.12, "sawtooth", 0.05);
      }
      case Shout.Meant:
        this.meant = { text: SAID[ev.to ?? 0]![1], at: now };
        return this.l.react(STEPS.x, STEPS.y, 12, 3, GASPS, now + 400);
      case Shout.Never:
        this.who = null;
        return host.toast("They have thought better of it. Everybody goes on with their day, and wonders.", 4200);
    }
  }

  forget(): void {
    this.who = null;
  }

  private get below(): boolean {
    const { me } = this.l.host;
    return Math.hypot(me.x - STEPS.x, me.y - STEPS.y) < EARSHOT - 1;
  }

  label(): string | null {
    return this.who && !this.asked && this.below && this.l.host.free() ? "WHAT IS IT?!" : null;
  }

  urgent(): boolean {
    return this.who !== null;
  }

  use(now: number): boolean {
    if (!this.label()) return false;
    if (now - this.pressedAt < 300) return true;
    this.pressedAt = now;
    this.asked = true;
    const { host } = this.l;
    host.send({ k: "shout", x: host.me.x, y: host.me.y, a: Shout.What });
    host.say(CROWD[Math.floor(now / 300) % CROWD.length]!, 2200);
    return true;
  }

  tick(now: number, outdoors: boolean): void {
    const s = this.said;
    if (!s) return;
    if (now - s.at > LIES_MS) return void (this.said = null);
    const { host } = this.l;
    while (s.fell < s.all.length && now - s.at > s.all[s.fell]!.ms) {
      const c = s.all[s.fell++]!;
      if (!outdoors) continue;
      if (Math.hypot(host.me.x - STEPS.x, host.me.y - STEPS.y) < 16) {
        playSfx("land", 0.35);
        if (s.fell % 6 === 0) host.shake(1 + s.k, 120);
      }
      for (const id of [0, ...[...host.entities().values()].map((e) => e.id)]) {
        const p = this.l.where(id);
        if (!p || Math.hypot(p.x - c.x, p.y - c.y) > BONK) continue;
        this.l.hop(id, now);
        playSfx("headbutt");
        if (id === 0) host.toast(`You have been hit by the ${c.ch === "!" ? "exclamation mark" : c.ch}.`, 3000);
      }
    }
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (host.room() !== "outside" || Math.hypot(host.me.x - STEPS.x, host.me.y - STEPS.y) > 30) return;
    // A very small person on a very large roof
    if (this.who) this.l.words("I HAVE SOMETHING TO SAY!", STEPS.x, STEPS.y + 4, 128);
    const s = this.said;
    if (s) for (const c of s.all) {
      const at = shown(c, now - s.at);
      if (!at) continue;
      const ref = letterRef(c.ch, c.i), k = (0.75 + s.k * 0.25) * Math.min(1, (LIES_MS - (now - s.at)) / 1500);
      this.solids.push({ ref, x: at.x, y: at.y, z: at.z + (ref.h * k) / 2, w: ref.w * k, h: ref.h * k, rot: at.rot });
    }
    if (this.meant && now - this.meant.at < 6500) this.l.words(`(${this.meant.text})`, STEPS.x, STEPS.y + 4, 128);
  }
}
