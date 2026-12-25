/** On the roof of the hall, at the edge, with something to say (`shared/shout.ts`). */
import { RAIL, ROOFTOP, Shout } from "../shared/shout";
import type { ToyEvent } from "../shared/toys";
import { type Act, type HouseLender, HouseView, type Kit, type Part } from "./parts";
import { playSfx } from "./sfx";
import { SAID } from "./shout_lines";
import { letterRef } from "./shout_art";
import type { Solid } from "./strays";
import { tone } from "./tones";

const BREATH_MS = 700;

class RoofShout implements Part {
  readonly room = ROOFTOP;
  readonly kinds = ["ahem"] as const;
  private who = -1;
  private asked = 0;
  private said: { line: number; at: number; k: number } | null = null;
  private pressedAt = 0;
  private inhaled = 0;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.who = -1;
    this.said = null;
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { host } = this.kit.l;
    switch (ev.a) {
      case Shout.Ahem:
        this.who = id;
        this.asked = 0;
        this.said = null;
        playSfx("chat");
        if (id === 0) host.say("I HAVE SOMETHING TO SAY!", 3000);
        return;
      case Shout.What:
        this.asked = ev.to ?? 1;
        return playSfx("taiko");
      case Shout.Say:
        this.said = { line: ev.to ?? 0, at: now, k: ev.tx ?? 1 };
        this.who = -1;
        tone(330, 520, 0.5, 0.2, "sawtooth");
        host.shake(2 + (ev.tx ?? 1), 500);
        if (id === 0) host.note("shout");
        return;
      case Shout.Meant: {
        const her = this.kit.resident("koishi");
        if (her) this.kit.says(her, SAID[ev.to ?? 0]![1], now, 5200);
        if (id === 0) host.toast(`Somebody behind you, in your own voice: “${SAID[ev.to ?? 0]![1]}”`, 5600);
        return;
      }
      case Shout.Never:
        this.who = -1;
        if (id === 0) host.toast("Next time.", 2600);
    }
  }

  tick(): void {}

  size(id: number, now: number): number {
    // One needs a good deal of air for it
    if (this.said && id === 0 && now - this.said.at < 1200) return 1;
    return this.who === id && this.asked ? 1 + Math.min(0.35, (now - this.inhaled) / 4000) * (this.inhaled ? 1 : 0) : 1;
  }

  act(now: number): Act | null {
    const { host } = this.kit.l, { me } = host;
    if (me.y > RAIL.y || me.x < RAIL.x0 || me.x > RAIL.x1 || (this.said && now - this.said.at < 5000)) return null;
    const send = (a: Shout) => () => {
      if (now - this.pressedAt < BREATH_MS) return;
      this.pressedAt = now;
      this.inhaled = now;
      host.send({ k: "ahem", x: me.x, y: me.y, a });
    };
    if (this.who < 0) return { rank: 4, label: "Have something to say", run: send(Shout.Ahem) };
    return this.who === 0 && this.asked ? { rank: 1, label: "SAY IT", run: send(Shout.Say) } : null;
  }

  slip(): string | null {
    if (this.who !== 0) return null;
    return this.asked ? `“WHAT IS IT?!” ${this.asked > 1 ? `${this.asked} of them are looking up.` : "Somebody is looking up."} It is now or never.` : "Down there they have stopped walking…";
  }

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit, s = this.said;
    if (this.who > 0) {
      const p = l.where(this.who);
      if (p) l.words("I HAVE SOMETHING TO SAY!", p.x, p.y, 36);
    } else if (this.who === 0 && this.asked) l.words("WHAT IS IT?!", l.host.me.x, 0, -20);
    if (!s || now - s.at > 4200) return;
    // From here one sees them leave
    [...SAID[s.line]![0]].forEach((ch, i) => {
      const u = (now - s.at - i * 60) / 900;
      if (ch === " " || u < 0 || u > 1) return;
      const ref = letterRef(ch, i), k = (0.4 + u) * (0.75 + s.k * 0.25);
      solids.push({ ref, x: (RAIL.x0 + RAIL.x1) / 2 + Math.sin(i * 1.7) * (0.6 + u * 4), y: 1.2 - u * 2.4, z: 22 + Math.sin(u * Math.PI) * 44, w: ref.w * k, h: ref.h * k, rot: Math.sin(i) * u * 2, bare: true, alpha: 1 - u * 0.5 });
    });
  }
}

export const open = (l: HouseLender): HouseView => new HouseView(l, (kit) => [new RoofShout(kit)]);
