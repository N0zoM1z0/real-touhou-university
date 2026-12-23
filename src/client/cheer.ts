/** Three cheers (`shared/cheer.ts`): up three times, and on the last one everybody looks at the camera. */
import { Cheer, GATHER_MS, HANDS_REACH } from "../shared/cheer";
import { TOSS_SEC, TOSSES, tossZ } from "../shared/nether";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";

const OFFER_MS = 90_000;
const COMING = ["You PASSED?!", "Everybody grab a leg!", "Wait for me!", "Who has the feet?", "Up you go!"];
const HEAVE = [["Wasshoi!", "One!", "Hup!"], ["Wasshoi!", "Two!", "Higher!"], ["WASSHOI!", "THREE!", "Look at the camera!"]] as const;

interface Hero {
  x: number;
  y: number;
  since: number;
  /** When the first one went up, or 0. */
  at: number;
  hands: number;
  heaved: number;
  shot: boolean;
}

export class ThreeCheers implements Outing {
  private offerUntil = 0;
  private readonly heroes = new Map<number, Hero>();
  private askedAt = 0;

  constructor(private readonly l: OutingLender) {}

  /** There is something to celebrate. */
  talk(): void {
    this.offerUntil = performance.now() + OFFER_MS;
    this.l.host.toast("This calls for being thrown into the air. Press X somewhere with people about.", 5600);
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const id = ev.id === host.myId() ? 0 : ev.id;
    if (ev.a === Cheer.Gather) {
      this.heroes.set(id, { x: ev.x, y: ev.y, since: now, at: 0, hands: 0, heaved: 0, shot: false });
      this.l.react(ev.x, ev.y, 14, 3, COMING, now);
      if (id !== 0 && Math.hypot(host.me.x - ev.x, host.me.y - ev.y) < 14) host.toast(`${host.nameOf(ev.id) ?? "Somebody"} is about to be thrown into the air. Stand close: every pair of hands counts.`, 4600);
      if (id === 0) this.offerUntil = 0;
      return;
    }
    const h = this.heroes.get(id);
    if (ev.a === Cheer.Toss) {
      const up = h ?? { x: ev.x, y: ev.y, since: now, at: 0, hands: 0, heaved: 0, shot: false };
      up.at = now;
      up.hands = ev.to ?? 0;
      this.heroes.set(id, up);
      if (id === 0) host.toast(up.hands === 0 ? "Nobody came. Something takes you by the ankles all the same." : `${up.hands} pair${up.hands === 1 ? "" : "s"} of hands. Hold on to your hat.`, 3600);
      return;
    }
    if (ev.a !== Cheer.Down || !h) return;
    this.heroes.delete(id);
    if (h.at && Math.hypot(host.me.x - ev.x, host.me.y - ev.y) < 14) {
      playSfx("land");
      host.shake(3, 180);
    }
    if (id === 0 && h.at && h.shot) {
      host.note("cheer");
      host.toast(h.hands === 0 ? "Koishi says congratulations. You hear nobody say congratulations." : "They catch you. All three times, which is one more than usual.", 4400);
    }
  }

  private get mine(): Hero | undefined {
    return this.heroes.get(0);
  }

  label(): string | null {
    if (this.mine) return this.mine.at ? null : "Never mind";
    const { host } = this.l;
    return performance.now() < this.offerUntil && host.free() && host.onFoot() ? "Be thrown in the air" : null;
  }

  use(now: number): boolean {
    if (now - this.askedAt < 500) return true;
    this.askedAt = now;
    const { host } = this.l;
    const down = this.mine !== undefined;
    if (!down) host.settle();
    host.send({ k: "cheer", x: host.me.x, y: host.me.y, a: down ? Cheer.Down : Cheer.Gather });
    return true;
  }

  slip(): string | null {
    const h = this.mine;
    return h && !h.at ? "They are coming. All of them. Stand still." : null;
  }

  holds(): boolean {
    return this.mine !== undefined;
  }

  z(id: number, now: number): number {
    const h = this.heroes.get(id);
    return h?.at ? tossZ((now - h.at) / 1000, h.hands + 1) : 0;
  }

  /** The last one is the one for the album. */
  private posing(h: Hero, now: number): boolean {
    return h.at > 0 && now - h.at > (TOSSES - 1) * TOSS_SEC * 1000 + 250;
  }

  turns(id: number, now: number): Dir | null {
    for (const [hero, h] of this.heroes) {
      if (!h.at) continue;
      if (this.posing(h, now)) {
        const p = id === hero ? h : this.l.where(id);
        if (p && Math.hypot(p.x - h.x, p.y - h.y) < HANDS_REACH + 1) return Dir.Down;
      } else if (id === hero) return ([Dir.Left, Dir.Up, Dir.Right, Dir.Down] as const)[Math.floor((now - h.at) / 210) % 4]!;
    }
    return null;
  }

  tick(now: number): void {
    const { host } = this.l;
    for (const [id, h] of this.heroes) {
      if (now - (h.at || h.since) > (h.at ? TOSSES * TOSS_SEC * 1000 : GATHER_MS) + 2500) {
        this.heroes.delete(id);
        continue;
      }
      if (!h.at) continue;
      const n = Math.floor((now - h.at) / 1000 / TOSS_SEC);
      if (n >= h.heaved && n < TOSSES) {
        h.heaved = n + 1;
        let i = 0;
        for (const e of host.entities().values()) {
          if (e.id === id || Math.hypot(e.x - h.x, e.y - h.y) > HANDS_REACH) continue;
          e.chatText = HEAVE[n]![i++ % 3]!;
          e.chatUntil = now + 1300;
        }
        if (Math.hypot(host.me.x - h.x, host.me.y - h.y) < 14) playSfx("boing");
      }
      // On the way down, when there is room in the picture for everybody
      if (h.shot || now - h.at < (TOSSES - 0.22) * TOSS_SEC * 1000) continue;
      h.shot = true;
      if (Math.hypot(host.me.x - h.x, host.me.y - h.y) > 14) continue;
      playSfx("shutter");
      host.fireworks(h.x, h.y + 3, 1);
      if (id === 0) host.photo("Three cheers!", h.hands === 0 ? "Taken by nobody. There is a thumb in it." : `Held up by ${h.hands}. One of them is blinking.`, 2.4);
    }
  }

  private hand: SpriteRef | null = null;

  collect(now: number): void {
    const { l } = this;
    for (const h of this.heroes.values()) {
      if (!h.at || Math.abs(h.x - l.host.me.x) > 22 || Math.abs(h.y - l.host.me.y) > 18) continue;
      const u = ((now - h.at) / 1000 / TOSS_SEC) % 1;
      const reach = 24 + Math.sin(u * Math.PI) * 8;
      this.hand ??= l.art(8, 14, (box) => {
        box(1, 0, 6, 6, "#7a4a3a");
        box(2, 1, 4, 4, "#ffd9bf");
        box(2, 6, 4, 8, "#ffffff");
        box(1, 6, 1, 8, "#8d8494");
        box(6, 6, 1, 8, "#8d8494");
      });
      const n = Math.max(2, Math.min(8, h.hands * 2));
      for (let i = 0; i < n; i++) l.board(this.hand, h.x + (i - (n - 1) / 2) * 0.24, h.y - 0.05, reach + Math.sin(now * 0.02 + i) * 2, 8, 14);
      if (h.hands === 0) for (const s of [-1, 1]) l.standing("characters/koishi.png", h.x + s * 0.9, h.y - 0.1, 0, Dir.Down, 1, false);
    }
  }
}
