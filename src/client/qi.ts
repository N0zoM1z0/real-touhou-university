/** It arrives later (`qi.ts`, rules in `shared/qi.ts`). Nothing to see. That is the worst of it. */
import { Qi, QI_REACH } from "../shared/qi";
import { Flight, type ToyEvent } from "../shared/toys";
import type { RemoteEntity } from "./net";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";

const POKE = ["There.", "That should do it.", "Mm. Off you go.", "Have a nice walk."];
const ASLEEP = "z z z  (poke)  z z z";
const HERE = ["…Oh. THERE it is.", "Who— when—", "I thought I had got away with— ", "That was from LAST time!"];

export class LatePalmView implements Outing {
  private readonly lots = new Map<number, number>();
  private n = 0;

  constructor(private readonly l: OutingLender) {}

  private get meiling(): RemoteEntity | null {
    const { host } = this.l;
    for (const e of host.entities().values()) if (e.isNpc && host.skins[e.skinIdx]?.id === "meiling") return e;
    return null;
  }

  private says(e: RemoteEntity | null | undefined, text: string, now: number): void {
    if (!e) return;
    e.chatText = text;
    e.chatUntil = now + 2600;
  }

  label(): string | null {
    const { host } = this.l;
    const m = this.meiling;
    return m && host.free() && !this.lots.has(0) && Math.hypot(m.x - host.me.x, m.y - host.me.y) <= QI_REACH ? "Spar with Meiling" : null;
  }

  use(): boolean {
    const { host } = this.l;
    if (!this.label()) return false;
    host.send({ k: "qi", x: host.me.x, y: host.me.y, a: Qi.Touch });
    return true;
  }

  slip(now: number): string | null {
    const at = this.lots.get(0);
    if (at === undefined) return null;
    const left = at - this.l.host.clockSec(now);
    return left > 2.3 ? "…that was it?" : left > 1.4 ? "Something is on its way" : "Quick. Touch somebody.";
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const id = ev.id === host.myId() ? 0 : ev.id;
    if (ev.a === Qi.Touch) {
      this.lots.set(id, ev.at ?? 0);
      const m = this.meiling;
      playSfx("step");
      this.says(m, m && m.chatText === "" && Math.random() < 0.3 ? ASLEEP : POKE[this.n++ % POKE.length]!, now);
      if (id === 0) host.toast("Meiling puts one finger on your shoulder. Nothing happens.", 3000);
    } else if (ev.a === Qi.Pass) {
      const to = ev.to === host.myId() ? 0 : (ev.to ?? 0);
      const at = this.lots.get(id) ?? host.clockSec(now) + 1;
      this.lots.delete(id);
      this.lots.set(to, at);
      this.l.hop(to, now);
      if (id === 0) host.toast(`You bump into ${host.nameOf(ev.to ?? 0) ?? "somebody"}. You feel much lighter.`, 3200);
      else if (to === 0) host.toast(`${host.nameOf(ev.id) ?? "Somebody"} has bumped into you, and seems very pleased about it.`, 3200);
    } else if (ev.a === Qi.Go) {
      this.lots.delete(id);
      this.burst(ev.x, ev.y, now);
      playSfx("headbutt");
      if (id !== 0) {
        this.says(host.entities().get(id), HERE[this.n++ % HERE.length]!, now);
        return this.l.hop(id, now);
      }
      host.note("qi");
      if (!host.free() || !host.onFoot() || host.transport.isActive() || ev.tx === undefined || ev.ty === undefined) return this.l.hop(0, now);
      host.transport.throwPlayer(Flight.Kick, host.me.x, host.me.y, ev.tx, ev.ty, host.grid, now, [], "There it is.");
    }
  }

  private burst(x: number, y: number, now: number): void {
    const { ring } = this;
    this.l.addFx(520, now, (u, _s, put) => {
      put(ring, x, y, 16, 20 + u * 110, 10 + u * 50, 0, (1 - u) * 0.9);
      put(ring, x, y, 20, 10 + u * 60, 16 + u * 70, 0, (1 - u) * 0.6);
    });
  }

  tick(now: number): void {
    const clock = this.l.host.clockSec(now);
    for (const [id, at] of this.lots) if (clock > at + 1.5) this.lots.delete(id);
  }

  collect(): void {}

  private ringRef: SpriteRef | null = null;
  private get ring(): SpriteRef {
    return (this.ringRef ??= this.l.art(40, 40, (box) => {
      for (let i = 0; i < 90; i++) {
        const a = (i / 90) * Math.PI * 2;
        box(Math.round(19 + Math.cos(a) * 17), Math.round(19 + Math.sin(a) * 17), 3, 3, i % 3 ? "#ffd84a" : "#ffffff");
      }
    }));
  }
}
