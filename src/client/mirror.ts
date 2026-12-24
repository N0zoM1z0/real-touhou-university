/** The vacancy in the mirror (`mirror.ts`, rules in `shared/mirror.ts`): somebody has to be in it, and you will do. */
import { HALL } from "../shared/mansion";
import { FRAME, FRAME_REACH, Glass, Move, moveAt, moveOf, MOVES, PLACES, Who } from "../shared/mirror";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { slice, stride } from "./crowd";
import { maid } from "./maid_art";
import type { Act, Kit, Part } from "./parts";
import type { RemoteEntity } from "./net";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

/** In the frame, and before it. */
const IN_Y = 17.05;
const BEFORE = { x: FRAME.x, y: 14.3 } as const;
const POSE_MS = 620;

const SAY: Readonly<Record<Who, { look: string; hello: string; slip: readonly string[]; caught: string; bravo: string; two: string }>> = {
  [Who.Remilia]: {
    look: "characters/remilia.png",
    hello: "It has been five hundred years. Let us see how I look.",
    slip: ["…?", "I did not do that. Did I do that?"],
    caught: "Sakuya! There is a PERSON in my mirror!",
    bravo: "Flawless. I had always suspected it.",
    two: "Two of me. …Yes. That seems right.",
  },
  [Who.Flandre]: {
    look: "characters/flandre.png",
    hello: "Ooh. It's got somebody in it today.",
    slip: ["Ha! You're bad at this!", "Do it again. Do it WRONG again."],
    caught: "Found you! Come out and play!",
    bravo: "You're really good. I nearly didn't break it.",
    two: "Two! There should be FOUR, though.",
  },
  [Who.Maid]: {
    look: "",
    hello: "Quick, before Sakuya comes. Is there spinach in my teeth?",
    slip: ["Funny. I feel fine.", "Is it me, or am I slow today?"],
    caught: "I'm HAUNTED! I'm a haunted MAID!",
    bravo: "Gosh. I look *expensive*.",
    two: "I can see two of me. I'll go and lie down.",
  },
};
const NAME = ["Remilia", "Flandre", "A maid"] as const;

interface Stand {
  slot: number;
  pose: Move;
  at: number;
}

export class MirrorView implements Part {
  readonly room = HALL;
  readonly kinds = ["mirror"] as const;
  private readonly in = new Map<number, Stand>();
  private patron: { at: number; who: Who; seed: number; over: number } | null = null;
  private said: { text: string; until: number } | null = null;
  private lean = "";
  /** Taken out by the nose: when, and whether our feet know yet. */
  private push = 0;
  private pushed = false;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.in.clear();
    this.patron = null;
    this.said = null;
    this.push = 0;
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit;
    const { host } = l;
    const to = ev.to ?? 0;
    const s = this.in.get(id);
    switch (ev.a) {
      case Glass.In:
        this.in.set(id, { slot: to, pose: Move.Left, at: -Infinity });
        playSfx("step");
        if (id === 0) {
          host.settle();
          host.toast("There has been no glass in this frame for a hundred years, and nobody who lives here can tell. You put on the hat that hangs behind it. Do as they do.", 6500);
        }
        return;
      case Glass.Start: {
        const who = to as Who;
        this.patron = { at: ev.at ?? host.clockSec(now), who, seed: ev.tx ?? 0, over: 0 };
        this.say(this.in.size > 1 ? SAY[who].two : SAY[who].hello, now + 1200, 3400);
        return;
      }
      case Glass.Pose:
        // Our own was done when we did it
        if (s && id !== 0) Object.assign(s, { pose: to, at: now });
        return;
      case Glass.Slip:
        if (this.patron && to <= 2) this.say(SAY[this.patron.who].slip[to - 1]!, now, 1500);
        if (id === 0) {
          playSfx("shutter");
          host.shake(2, 160);
        }
        return;
      case Glass.Caught:
      case Glass.Off:
        this.in.delete(id);
        l.hop(id, now);
        if (ev.a === Glass.Off) return;
        playSfx("headbutt");
        if (this.patron) this.say(SAY[this.patron.who].caught, now, 3600);
        if (id !== 0) return;
        this.push = now;
        this.pushed = false;
        host.shake(5, 260);
        host.toast(`${NAME[this.patron?.who ?? 0]} reaches into the mirror and takes you out of it by the nose.`, 4600);
        return;
      case Glass.Over:
        if (!this.patron) return;
        this.patron.over = now;
        if (to !== 1) return;
        this.say(SAY[this.patron.who].bravo, now, 4200);
        playSfx("stamp");
        if (this.in.has(0)) {
          host.note("mirror");
          this.kit.once("bravo", "You have been somebody else's reflection, and nobody noticed. It is not clear who to tell.", 5200);
        }
    }
  }

  private say(text: string, at: number, ms: number): void {
    this.said = { text, until: at + ms };
  }

  tick(now: number): void {
    const { host } = this.kit.l;
    if (this.patron?.over && now - this.patron.over > 4200) this.patron = null;
    const her = this.patron && this.resident(this.patron.who);
    // Whatever she was going to say to the room can wait
    if (her) her.chatText = "";
    if (this.push && !this.pushed && now - this.push > 50) {
      this.pushed = true;
      host.shove(0, -7);
    }
    if (now - this.push > 700) this.push = 0;
    const mine = this.in.get(0);
    if (!mine) return;
    const { x, y } = host.intent();
    const way = Math.abs(x) > Math.abs(y) ? (x < 0 ? Move.Left : Move.Right) : y > 0 ? Move.Up : y < 0 ? Move.Down : null;
    const key = way === null ? "" : String(way);
    if (key === this.lean) return;
    this.lean = key;
    if (way === null) return;
    Object.assign(mine, { pose: way, at: now });
    host.send({ k: "mirror", x: host.me.x, y: host.me.y, a: Glass.Pose, to: way });
  }

  footing(): boolean {
    return this.push > 0;
  }

  holds(): boolean {
    return this.in.has(0);
  }

  hides(id: number): boolean {
    if (this.in.has(id)) return true;
    return this.patron !== null && this.resident(this.patron.who)?.id === id;
  }

  private resident(who: Who): RemoteEntity | null {
    return who === Who.Maid ? null : this.kit.resident(who === Who.Remilia ? "remilia" : "flandre");
  }

  act(): Act | null {
    const { host } = this.kit.l;
    const { me } = host;
    const send = (a: Glass) => () => host.send({ k: "mirror", x: me.x, y: me.y, a });
    if (this.in.has(0)) return { rank: 1, label: "Step out", run: send(Glass.Off) };
    if (this.in.size >= PLACES || Math.hypot(me.x - FRAME.x, me.y - FRAME.y) > FRAME_REACH) return null;
    return { rank: 3, label: this.patron ? "Be the other one" : "Stand in the mirror", run: send(Glass.In) };
  }

  slip(now: number): string | null {
    if (!this.in.has(0)) return null;
    const l = this.patron;
    if (!l) return "Somebody is coming";
    return l.over || this.kit.l.host.clockSec(now) - l.at > moveAt(MOVES) ? null : "Do as they do  ← ↑ ↓ →";
  }


  // ── Pictures ──

  private figure(solids: Solid[], ref: SpriteRef | null, x: number, y: number, pose: Move, since: number, size: number, dress: ((put: (ref: SpriteRef, dx: number, up: number, front: number) => void) => void) | null): void {
    if (!ref) return;
    const e = since < POSE_MS ? Math.sin((since / POSE_MS) * Math.PI) : 0;
    const side = pose === Move.Left ? -1 : pose === Move.Right ? 1 : 0;
    const px = x + side * e * 0.5, rot = side * e * 0.16;
    const up = pose === Move.Up ? e * 15 : 0, low = pose === Move.Down ? 1 - e * 0.3 : 1;
    const put = (r: SpriteRef, dx: number, z: number, front: number) => solids.push({ ref: r, x: px + (dx + Math.sin(rot) * z) / 32, y: y - front, z: up + z * low, w: r.w * size, h: r.h * size * low, rot, bare: front !== 0 });
    put(ref, 0, (ref.h * size) / 2, 0);
    dress?.(put);
  }

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit;
    const { host } = l;
    const q = this.patron;
    for (const [id, s] of this.in) {
      const body = slice(l, this.kit.sheet(id), Dir.Down, 1);
      const x = FRAME.x + (this.in.size > 1 || s.slot === 1 ? (s.slot ? 0.62 : -0.62) : 0);
      this.figure(solids, body, x, IN_Y, s.pose, now - s.at, body ? 34 / body.w : 1, (put) => {
        if (q?.who === Who.Maid) return put(this.frill, 0, 31, 0.03);
        put(q?.who === Who.Flandre ? this.gems : this.wings, 0, 17, -0.02);
        put(this.cap, 0, 30, 0.03);
      });
    }
    if (q) {
      const t = host.clockSec(now) - q.at;
      let n = -1;
      while (n + 1 < MOVES && moveAt(n + 1) <= t) n++;
      const since = n < 0 || q.over ? Infinity : (t - moveAt(n)) * 1000;
      const home = q.who === Who.Maid ? { x: 27.5, y: 8 } : { x: 24, y: 13 };
      const gone = q.over ? Math.max(0, Math.min(1, (now - q.over - 2600) / 1500)) : 0;
      const u = q.over ? 1 - gone : Math.min(1, t / 1.8);
      const x = home.x + (BEFORE.x - home.x) * u, y = home.y + (BEFORE.y - home.y) * u;
      const moving = u > 0 && u < 1;
      const dir = u < 1 ? (gone ? Dir.Right : Dir.Left) : Dir.Up;
      const step = moving ? 1 + (Math.floor(now / 140) & 1) : 0;
      const ref = q.who === Who.Maid ? maid(3, dir, step) : slice(l, SAY[q.who].look, dir, stride(now, moving));
      this.figure(solids, ref, x, y, n < 0 ? Move.Left : moveOf(q.seed, n), since, q.who === Who.Maid || !ref ? 1 : 32 / ref.w, null);
      if (this.said && now < this.said.until) l.words(this.said.text, x, y, 40);
    } else if (this.said && now < this.said.until) l.words(this.said.text, BEFORE.x, BEFORE.y, 40);
  }

  /** Hers. Nearly. */
  private get cap(): SpriteRef {
    return this.kit.ref("cap", 24, 13, (box) => {
      box(3, 0, 18, 13, "#8a4a5a");
      box(1, 3, 22, 10, "#8a4a5a");
      box(4, 1, 16, 8, "#f8d4de");
      box(2, 4, 20, 5, "#f8d4de");
      box(6, 1, 7, 2, "#fff4f8");
      box(1, 8, 22, 3, "#c0243a");
      box(0, 10, 24, 3, "#fff4f8");
      box(17, 6, 6, 5, "#e0304a");
    });
  }
  private get frill(): SpriteRef {
    return this.kit.ref("frill", 22, 8, (box) => {
      box(1, 2, 20, 6, "#4a4460");
      for (let i = 0; i < 5; i++) box(2 + i * 4, i % 2, 3, 6, "#ffffff");
      box(2, 5, 18, 2, "#d8d4e8");
    });
  }
  /** Cardboard, and string. */
  private get wings(): SpriteRef {
    return this.kit.ref("cardboard", 54, 24, (box) => {
      for (const s of [0, 1]) for (let i = 0; i < 20; i++) {
        const x = s ? 34 + i : 19 - i, y = Math.round(Math.abs(Math.sin(i * 0.52)) * 5);
        const h = 20 - Math.round(i * 0.55) - y;
        box(x, y, 1, h, i % 6 === 5 ? "#5a3a24" : "#a87848");
        box(x, y, 1, 1, "#5a3a24");
        box(x, y + h - 1, 1, 1, "#5a3a24");
      }
      box(20, 9, 14, 1, "#e8e0d0");
    });
  }
  private get gems(): SpriteRef {
    return this.kit.ref("paperwings", 58, 24, (box) => {
      const tint = ["#e0304a", "#f0902a", "#f0d840", "#58c060", "#40a8e0", "#5058d0", "#a050d0"];
      for (const s of [0, 1]) {
        for (let i = 0; i < 26; i++) box(s ? 32 + i : 25 - i, 6 - Math.round(Math.sin(i * 0.12) * 5), 1, 2, "#5a3a24");
        for (let i = 0; i < 6; i++) box(s ? 35 + i * 4 : 20 - i * 4, 8 + (i % 2), 3, 9, tint[i]!);
      }
    });
  }
}
