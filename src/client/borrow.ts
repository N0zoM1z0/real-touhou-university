/** The borrowing race, for whoever is running it (`shared/borrow.ts`). Tewi keeps the box, and the change. */
import { BOX, BOX_REACH, Borrow, SLEEVE_REACH, SLIPS } from "../shared/borrow";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { bearing, type Outing, type OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

/** What Tewi says when it will do, by slip. */
const JUDGED = [
  "Tewi checks for a pulse. “None. Perfect.”",
  "“Will you ever die?” “No.” “Good enough for the form.”",
  "Tewi counts the wings. Two. She has been tricked before.",
  "“Those are real?” Tewi pulls one. Those are real.",
  "The hat is weighed. The owner is not asked.",
  "Tewi asks to see the knife. Tewi asks to stop seeing the knife.",
  "“A vampire, in daylight, by hand.” Tewi writes it down twice.",
  "She has brought her work along. That settles it.",
  "“Occupation?” A long silence. “Accepted.”",
  "Tewi claps twice, throws in a coin, and takes the coin back out.",
  "A doll signs the form. Nobody asked the doll.",
  "“You will remember this?” “For the next thousand years.” Tewi regrets it already.",
  "The tail is measured. The tape is not long enough.",
  "“How old are you, little one?” Tewi apologises to the little one.",
  "Tewi holds out a carrot. It is gone. So is the string.",
];
const LED = ["Where are we going?", "My sleeve!", "Is this about the slip?", "All right, all right.", "What does it SAY, though?", "I had plans.", "Not so fast!"];
const WHY = ["What does it say?", "…I see. Rude.", "I shall be keeping that slip."];

export class BorrowView implements Outing {
  /** Which slip each of us has. */
  private readonly out = new Map<number, number>();
  private until = 0;
  private seen: { x: number; y: number } | null = null;
  private helper = 0;
  private reached = 0;
  private done = false;
  private askedAt = 0;
  private asked = 0;

  constructor(private readonly l: OutingLender) {}

  private get slipNo(): number {
    return this.out.get(0) ?? -1;
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const id = ev.id === host.myId() ? 0 : ev.id;
    const who = host.nameOf(ev.id) ?? "Somebody";
    const near = host.room() === "outside" && Math.hypot(host.me.x - ev.x, host.me.y - ev.y) < 16;
    switch (ev.a) {
      case Borrow.Slip:
        this.out.set(id, ev.to!);
        this.until = ev.at ?? 0;
        if (id === 0) {
          this.done = false;
          this.helper = 0;
          this.reached = 0;
          this.seen = ev.tx === undefined ? null : { x: ev.tx, y: ev.ty! };
          playSfx("shutter");
          host.toast(`The slip says: “${SLIPS[ev.to!]!.text}”. Find one, take them by the sleeve, and bring them back to the box.`, 6400);
        } else if (near && this.slipNo < 0) host.toast(`${who} has drawn a slip: “${SLIPS[ev.to!]!.text}”. There are more in the box.`, 4200);
        return;
      case Borrow.Sleeve:
        if (id) return;
        if (ev.to) {
          playSfx("talk");
          this.chat(ev.to, LED[ev.to % LED.length]!, now);
        } else if (this.asked) host.toast(`${host.nameOf(this.asked) ?? "They"} is needed right where they are.`, 2600);
        this.helper = ev.to!;
        return;
      case Borrow.Good:
        this.chat(ev.to!, WHY[ev.to! % WHY.length]!, now);
        if (near) host.fireworks(BOX.x, BOX.y + 2, 2);
        if (id === 0) {
          this.done = true;
          this.helper = 0;
          this.reached = ev.tx!;
          playSfx("spell");
          host.note("borrow");
          host.toast(`${JUDGED[this.slipNo] ?? ""} ${ev.tx === 1 ? "First home" : `Number ${ev.tx} home`}, with ${ev.ty} seconds to spare.`, 6200);
        } else if (this.slipNo >= 0 && !this.done) host.toast(`${who} is home with ${host.nameOf(ev.to!) ?? "somebody"}. That is ${ev.tx}.`, 3400);
        return;
      case Borrow.Bad:
        if (id === 0) {
          playSfx("boing");
          host.toast(ev.to ? `Tewi looks at the slip. Tewi looks at ${host.nameOf(ev.to) ?? "them"}. “No.”` : "Tewi looks behind you. “And who is this? The wind?”", 3600);
        }
        return;
      case Borrow.Over: {
        if (this.slipNo >= 0 && !this.done) host.toast(`Time! Tewi keeps the slip, and your deposit. ${ev.tx ? `${ev.tx} made it.` : "Nobody made it."}`, 4600);
        else if (this.done && this.reached === 1 && (ev.tx ?? 0) > 1) host.toast(`All home. First of ${ev.tx}: a bun, slightly bitten.`, 4200);
        this.out.clear();
        this.helper = 0;
        this.done = false;
      }
    }
  }

  private chat(id: number, text: string, now: number): void {
    const e = this.l.host.entities().get(id);
    if (!e) return;
    e.chatText = text;
    e.chatUntil = now + 2800;
  }

  private get atBox(): boolean {
    const { me } = this.l.host;
    return Math.hypot(me.x - BOX.x, me.y - BOX.y) <= BOX_REACH - 0.4;
  }

  /** Whoever is in reach, and best of all somebody who will do. */
  private get candidate(): { id: number; name: string } | null {
    const { host } = this.l;
    const want = SLIPS[this.slipNo]?.who ?? [];
    let best: { id: number; name: string } | null = null;
    let bestD = Infinity;
    for (const e of host.entities().values()) {
      if (!e.isNpc || e.sitting) continue;
      const d = Math.hypot(e.x - host.me.x, e.y - host.me.y);
      if (d > SLEEVE_REACH - 0.5) continue;
      const k = d - (want.includes(host.skins[e.skinIdx]?.id ?? "") ? 5 : 0);
      if (k < bestD) {
        bestD = k;
        best = e;
      }
    }
    return best;
  }

  label(): string | null {
    if (this.slipNo < 0) return this.atBox ? "Draw a slip" : null;
    if (this.done) return null;
    if (this.atBox) return "Will this do?";
    if (this.helper) return `Let go of ${this.l.host.nameOf(this.helper) ?? "them"}`;
    const c = this.candidate;
    return c && `Take ${c.name} by the sleeve`;
  }

  use(now: number): boolean {
    if (now - this.askedAt < 350) return true;
    this.askedAt = now;
    const { host } = this.l;
    const send = (a: Borrow, to = 0): void => host.send({ k: "borrow", x: host.me.x, y: host.me.y, a, to });
    if (this.slipNo < 0) send(Borrow.Slip);
    else if (this.atBox) send(Borrow.Good);
    else {
      this.asked = this.helper ? 0 : (this.candidate?.id ?? 0);
      send(Borrow.Sleeve, this.asked);
    }
    return true;
  }

  slip(now: number): string | null {
    if (this.slipNo < 0 || this.done) return null;
    const { host } = this.l;
    const left = Math.max(0, Math.ceil(this.until - host.clockSec(now)));
    const way = this.helper
      ? `Back to the box, ${bearing(BOX.x - host.me.x, BOX.y - host.me.y)}`
      : this.seen && Math.hypot(this.seen.x - host.me.x, this.seen.y - host.me.y) > 4 ? `One was seen ${bearing(this.seen.x - host.me.x, this.seen.y - host.me.y)}` : "There should be one about here";
    return `“${SLIPS[this.slipNo]!.text}” · ${way} · ${left} s`;
  }

  tick(now: number): void {
    // If the news of the end went missing
    if (this.out.size > 0 && this.until && this.l.host.clockSec(now) > this.until + 4) {
      this.out.clear();
      this.helper = 0;
      this.done = false;
    }
  }

  // ── Pictures ──

  private box: Solid | null = null;
  private note: SpriteRef | null = null;

  get solids(): Solid[] {
    this.box ??= {
      ref: this.l.art(34, 34, (box) => {
        box(1, 12, 32, 21, "#5b3a22");
        box(2, 13, 30, 19, "#a5703f");
        box(2, 13, 30, 3, "#c98f55");
        for (const x of [11, 21]) box(x, 16, 1, 16, "#7d5230");
        box(9, 12, 16, 3, "#2b1a10");
        for (const [x, y, c] of [[10, 5, "#fff6dc"], [15, 2, "#ffe9ee"], [20, 6, "#e9f4ff"]] as const) {
          box(x, y, 5, 9, c);
          box(x + 1, y + 2, 3, 1, "#8d8494");
          box(x + 1, y + 4, 2, 1, "#8d8494");
        }
        box(12, 19, 10, 10, "#fff6dc");
        for (const [x, y, w, h] of [[15, 20, 4, 1], [18, 21, 1, 3], [16, 23, 2, 1], [16, 24, 1, 2], [16, 27, 1, 1]] as const) box(x, y, w, h, "#b5342c");
      }),
      x: BOX.x, y: BOX.y, z: 17, w: 34, h: 34, rot: 0,
    };
    return [this.box];
  }

  collect(now: number): void {
    const { l } = this;
    const { me } = l.host;
    if (Math.abs(me.x - BOX.x) < 24 && Math.abs(me.y - BOX.y) < 20) {
      const k = Math.abs(Math.sin(now * 0.004)) * (this.out.size > 0 ? 5 : 0);
      l.standing("characters/tewi.png", BOX.x + 1.1, BOX.y, k, Dir.Down, 1, false);
    }
    this.note ??= l.art(12, 14, (box) => {
      box(0, 0, 12, 14, "#8d6b48");
      box(1, 1, 10, 12, "#fff6dc");
      box(3, 3, 6, 1, "#7c7286");
      box(3, 6, 5, 1, "#7c7286");
      box(3, 9, 6, 1, "#b5342c");
    });
    for (const id of this.out.keys()) {
      const p = l.where(id);
      if (p && Math.abs(p.x - me.x) < 20 && Math.abs(p.y - me.y) < 16) l.board(this.note, p.x + 0.42, p.y, p.z + 26 + Math.sin(now * 0.006) * 2, 12, 14, 0.2);
    }
  }
}
