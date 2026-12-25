/** Out of the Hieda house, over the step, and onto somebody's face (`shared/karuta.ts`). */
import type { ToyEvent } from "../shared/toys";
import { hash } from "../shared/field";
import { DECK } from "../shared/karuta";
import type { Outing, OutingLender } from "./outings";
import { CARD_H, CARD_W, cardRef } from "./karuta_art";
import { playSfx } from "./sfx";

const FLY_MS = 850, STUCK_MS = 5200;
const MMF = ["Mmf.", "I know who this is. They are very close.", "Is it raining Yukari?", "Whose GRANDMOTHER is this?", "Played, somebody.", "I was only walking past."];

export class CardView implements Outing {
  private readonly stuck = new Map<number, { card: number; until: number }>();

  constructor(private readonly l: OutingLender) {}

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    if (host.room() !== "outside" || Math.hypot(host.me.x - ev.x, host.me.y - ev.y) > 22) return;
    const card = Math.floor(hash(Math.floor(now), 3) * DECK.length), ref = cardRef(this.l, card), to = { x: ev.tx ?? ev.x, y: ev.ty ?? ev.y };
    const id = ev.id === host.myId() ? 0 : ev.id;
    playSfx("transit");
    if (ref) this.l.addFx(FLY_MS, now, (u, _s, put) => {
      const p = (ev.id ? this.l.where(id) : null) ?? to;
      put(ref, ev.x + (p.x - ev.x) * u, ev.y + (p.y - ev.y) * u, 14 + Math.sin(u * Math.PI) * 30 + u * 12, CARD_W * 0.6, CARD_H * 0.6 * (0.3 + 0.7 * Math.abs(Math.cos(u * 17))), u * 11);
    });
    if (!ev.id) return;
    window.setTimeout(() => {
      const at = performance.now(), e = id ? host.entities().get(id) : null;
      this.stuck.set(id, { card, until: at + STUCK_MS });
      playSfx("stamp");
      this.l.hop(id, at);
      if (e?.isNpc) {
        e.chatText = MMF[(e.id + card) % MMF.length]!;
        e.chatUntil = at + 3200;
      } else if (id === 0) host.toast("They are playing cards at the Hieda house. This one was theirs. It is on your face.", 4600);
    }, FLY_MS);
  }

  tick(now: number): void {
    for (const [id, s] of this.stuck) if (now > s.until) this.stuck.delete(id);
  }

  collect(now: number): void {
    if (this.l.host.room() !== "outside") return;
    for (const [id, s] of this.stuck) {
      const p = this.l.where(id), ref = cardRef(this.l, s.card), left = s.until - now;
      // It lets go in the end, and comes down like a leaf
      const f = Math.max(0, 1 - left / 900);
      if (p && ref) this.l.board(ref, p.x + Math.sin(f * 9) * 0.4, p.y - 0.04, p.z + 27 * (1 - f) + 3, CARD_W * 0.55, CARD_H * 0.55, Math.sin(now * 0.005) * 0.1 + f * 1.4);
    }
  }
}
