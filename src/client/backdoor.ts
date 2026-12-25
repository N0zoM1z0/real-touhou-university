/** The door in somebody's back (`shared/backdoor.ts`), as seen by everybody else. */
import { Back, DOOR_REACH, HANDS_SEC, INSIDE_SEC } from "../shared/backdoor";
import { AHEAD } from "../shared/knife";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import type { Outing, OutingLender, Unit as Going } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";

const OUT = ["Excuse me. Shortcut.", "Is this the library?", "Thank you. Do not get up.", "Second vertebra on the left, she said.", "That was much quicker than the bus.", "Mind the step. There is a step.", "Oh! It is daytime on this side."];
const IN = ["Just popping in.", "Is it open? It is open.", "After you. No? After me.", "I shall not be long."];
const HINTS = ["Do not turn round.", "Did you know that you are ajar?", "There is a draught coming from you.", "Nothing. No, nothing. Nice weather.", "Should I knock?"];
const OPEN_MS = 1100;

const pick = (lines: readonly string[]): string => lines[Math.floor(Math.random() * lines.length)]!;

export class BackdoorView implements Outing {
  /** On whose back it is; 0 is ours. */
  private wearer: number | null = null;
  private onAt = 0;
  /** Who has it in their hands. */
  private hands: { id: number; until: number } | null = null;
  private readonly within = new Map<number, number>();
  private openAt = -Infinity;
  private shutAt = -Infinity;
  private through = 0;
  private hintAt = 0;
  private pressAt = 0;
  private readonly pics = new Map<string, SpriteRef>();

  constructor(private readonly l: OutingLender) {}

  unit(): Going | null {
    if (this.wearer === null) return null;
    // Whoever has it is not told so. They could always look
    return { name: "backdoor", text: `mounted on ${this.wearer === 0 ? "somebody. One does not say on whom" : this.name(this.wearer)}, ${this.within.size} inside` };
  }

  ails(id: number): readonly string[] {
    return this.wearer === id ? ["a door in the back, ajar"] : [];
  }

  private key(id: number): number {
    return id === this.l.host.myId() ? 0 : id;
  }

  private far(id: number): number {
    const { host } = this.l, p = this.l.where(id);
    return p && host.room() === "outside" ? Math.hypot(p.x - host.me.x, p.y - host.me.y) : Infinity;
  }

  private name(id: number): string {
    return this.l.host.entities().get(id)?.name ?? this.l.host.nameOf(id) ?? "Somebody";
  }

  private says(id: number, text: string, now: number): void {
    const e = this.l.host.entities().get(id);
    if (!e?.isNpc) return;
    e.chatText = text;
    e.chatUntil = now + 3200;
  }

  private worn(id: number, by: number, now: number): void {
    const { host } = this.l;
    this.wearer = id;
    this.onAt = now;
    this.hands = null;
    this.through = 0;
    this.hintAt = now + 9000;
    // Not a word to whoever has it
    if (id === 0 || this.far(id) > 13) return;
    playSfx("mecha");
    host.toast(by === 0 ? `That is where it goes. ${this.name(id)} has not noticed.` : `There is a door in ${this.name(id)}'s back. ${this.name(id)} does not know. From behind one can go in, and from the side one can take it off.`, 6000);
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, id = this.key(ev.id), to = ev.to ? this.key(ev.to) : -1;
    switch (ev.a) {
      case Back.On:
        this.worn(id, to, now);
        break;
      case Back.In:
        this.openAt = now;
        this.within.set(id, now);
        if (this.far(to) < 13 || to === 0) playSfx("step");
        if (id !== 0) this.says(id, pick(IN), now);
        else {
          host.settle();
          host.note("backdoor");
          host.toast(`You are inside ${this.name(to)}'s back. There are more doors in here than one would think. X to come out, wherever that is by then.`, 5600);
        }
        break;
      case Back.Out:
        this.openAt = now;
        this.within.delete(id);
        if (this.far(to) < 14) playSfx("catch");
        if (to === 0) this.through++;
        if (id !== 0) {
          window.setTimeout(() => this.says(id, pick(OUT), performance.now()), 400);
          break;
        }
        host.elsewhere(Math.round(ev.x), Math.round(ev.y));
        this.l.float(0, 380, 14);
        host.toast(`Out again. ${this.name(to)} has walked, and you have not.`, 3600);
        break;
      case Back.Busy:
        this.shutAt = now;
        if (this.far(to) < 13) playSfx("taiko");
        if (id === 0) host.toast("A voice from inside: “Occupied!” It does not come off while there is somebody in it.", 3600);
        break;
      case Back.Off:
        if (this.wearer === 0) this.reveal("Somebody has just unscrewed something from between your shoulders.");
        this.wearer = null;
        this.hands = { id, until: now + HANDS_SEC * 1000 };
        if (this.far(id) < 13) playSfx("catch");
        if (id === 0) host.toast("It comes off with a small plop. It will not stay a door for long unless it has a back to be in. Whose?", 5200);
        break;
      case Back.Gone:
        if (this.wearer === 0) this.reveal("Something between your shoulders has just been closed.");
        else if (this.hands?.id === 0) host.toast("The door shuts, and there is nothing round it any more, or in it.", 3400);
        this.wearer = this.hands = null;
        break;
    }
  }

  /** Only now, and only what is left of it to tell. */
  private reveal(text: string): void {
    const { host } = this.l, n = this.through;
    if (n > 0) host.note("ajar");
    host.toast(n === 0 ? `${text} There was a door there. Nobody had thought to mention it.` : `${text} There was a door there. ${n === 1 ? "One person has" : `${n} people have`} come out of you today, and nobody had thought to mention it.`, 6400);
  }

  forget(): void {
    this.wearer = this.hands = null;
    this.within.clear();
  }

  tick(now: number, _outdoors: boolean): void {
    if (this.wearer !== 0 || now < this.hintAt) return;
    this.hintAt = now + 12_000 + Math.random() * 8000;
    const { host } = this.l;
    for (const e of host.entities().values()) if (e.isNpc && now > e.chatUntil && Math.hypot(e.x - host.me.x, e.y - host.me.y) < 5) return this.says(e.id, pick(HINTS), now);
  }

  // ── Us ──

  private get stowed(): boolean {
    return this.within.has(0) && this.wearer !== null && this.wearer !== 0;
  }

  /** Behind them, where the door is? */
  private behind(): boolean {
    const p = this.l.where(this.wearer!), e = this.l.host.entities().get(this.wearer!), { me } = this.l.host;
    if (!p || !e) return false;
    const [ax, ay] = AHEAD[e.dir], dx = me.x - p.x, dy = me.y - p.y;
    return dx * ax + dy * ay < 0 && Math.abs(dx * ax + dy * ay) >= Math.abs(dx * ay - dy * ax) * 0.8;
  }

  /** Whoever is nearest, and has not got a door yet. */
  private back(): number | null {
    let best: number | null = null, d = DOOR_REACH;
    for (const e of this.l.host.entities().values()) {
      const q = this.far(e.id);
      if (q >= d || e.sitting || e.vehicle !== 0) continue;
      d = q;
      best = e.id;
    }
    return best;
  }

  label(): string | null {
    const { host } = this.l;
    if (this.stowed) return "Come out";
    if (!host.free() || host.carried()) return null;
    if (this.hands?.id === 0) {
      const to = this.back();
      return to === null ? null : `On to ${this.name(to)}`;
    }
    if (!this.wearer || this.far(this.wearer) > DOOR_REACH) return null;
    return this.behind() ? "Go in" : "Take the door off";
  }

  use(now: number): boolean {
    const { host } = this.l, what = this.label();
    if (!what) return false;
    if (now - this.pressAt < 350) return true;
    this.pressAt = now;
    const ask = (a: Back, to?: number) => host.send({ k: "back", x: host.me.x, y: host.me.y, a, to });
    if (this.stowed) ask(Back.Out);
    else if (this.hands?.id === 0) ask(Back.Put, this.back()!);
    else ask(what === "Go in" ? Back.In : Back.Off);
    return true;
  }

  drop(): boolean {
    if (!this.stowed && this.hands?.id !== 0) return false;
    const { host } = this.l;
    host.send({ k: "back", x: host.me.x, y: host.me.y, a: this.stowed ? Back.Out : Back.Off });
    return true;
  }

  inside(id: number): boolean {
    return id === 0 ? this.stowed : this.within.has(id) && this.wearer !== null;
  }

  hides(id: number): boolean {
    return this.within.has(id) && this.wearer !== null;
  }

  holds(): boolean {
    return this.stowed;
  }

  urgent(): boolean {
    return this.stowed || (this.wearer !== null && this.label() !== null) || (this.hands?.id === 0 && this.label() !== null);
  }

  occupied(): boolean {
    return this.stowed;
  }

  gaze(): { x: number; y: number } | null {
    return this.stowed ? this.l.where(this.wearer!) : null;
  }

  slip(now: number): string | null {
    if (this.stowed) {
      const others = this.within.size - 1;
      return `In ${this.name(this.wearer!)}'s back · ${Math.max(0, Math.ceil(INSIDE_SEC - (now - this.within.get(0)!) / 1000))} s${others ? ` · ${others} more in here` : ""}`;
    }
    if (this.hands?.id === 0) return `A door · ${Math.max(0, Math.ceil((this.hands.until - now) / 1000))} s · it wants a back`;
    return null;
  }

  // ── Pictures ──

  private pic(name: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let ref = this.pics.get(name);
    if (!ref) this.pics.set(name, (ref = this.l.art(w, h, draw)));
    return ref;
  }

  /** `eyes`: so many are looking out. */
  private door(open: boolean, eyes: number): SpriteRef {
    return this.pic(`door${open ? 1 : 0}${eyes}`, 18, 24, (box) => {
      box(1, 1, 16, 23, "#2e1608");
      box(3, 0, 12, 2, "#2e1608");
      box(2, 2, 14, 21, "#d8a02c");
      if (!open) {
        box(4, 3, 10, 19, "#8a4a1c");
        box(5, 4, 8, 8, "#a8642c");
        box(5, 13, 8, 8, "#a8642c");
        box(6, 5, 6, 6, "#8a4a1c");
        box(6, 14, 6, 6, "#8a4a1c");
        box(12, 12, 1, 2, "#ffe48a");
        return;
      }
      box(4, 3, 10, 19, "#ffe9a0");
      box(6, 4, 6, 18, "#1c0c2a");
      box(7, 3, 4, 19, "#1c0c2a");
      for (let i = 0; i < eyes; i++) {
        box(6, 6 + i * 4, 2, 2, "#ffffff");
        box(10, 6 + i * 4, 2, 2, "#ffffff");
        box(7, 7 + i * 4, 1, 1, "#d13a5c");
        box(10, 7 + i * 4, 1, 1, "#d13a5c");
      }
      // The leaf of it, swung out
      box(14, 2, 4, 22, "#2e1608");
      box(14, 3, 3, 20, "#a8642c");
    });
  }

  private edge(): SpriteRef {
    return this.pic("edge", 7, 24, (box) => {
      box(0, 0, 7, 24, "#2e1608");
      box(1, 1, 3, 22, "#d8a02c");
      box(4, 1, 2, 22, "#8a4a1c");
    });
  }

  collect(now: number): void {
    const { l } = this, { host } = l;
    if (host.room() !== "outside") return;
    if (this.hands) {
      const p = l.where(this.hands.id);
      if (p) l.board(this.door(false, 0), p.x, p.y - 0.02, p.z + 46 + Math.sin(now * 0.005) * 2, 18, 24, Math.sin(now * 0.004) * 0.12);
      return;
    }
    // Ours is nothing that we could see
    if (!this.wearer) return;
    const e = host.entities().get(this.wearer), p = l.where(this.wearer);
    if (!p || !e) return;
    const open = now - this.openAt < OPEN_MS, eyes = this.within.size, fresh = Math.min(1, (now - this.onAt) / 300);
    const rattle = now - this.shutAt < 500 ? Math.sin(now * 0.09) * 0.05 : eyes > 0 ? Math.sin(now * 0.02) * 0.012 : 0;
    const peep = open || (eyes > 0 && Math.floor(now / 900) % 4 === 0), ref = this.door(peep, peep ? Math.min(3, eyes) : 0);
    const dir = l.facing(this.wearer, e.dir), z = p.z + 15, k = 2 - fresh;
    if (dir === Dir.Up) l.board(ref, p.x + rattle, p.y - 0.06, z - 1, 14 * k, 19 * k);
    else if (dir === Dir.Down) l.board(ref, p.x + rattle, p.y + 0.12, z + 5, 24 * k, 25 * k);
    else {
      const side = dir === Dir.Left ? 1 : -1;
      if (peep) l.board(ref, p.x + side * 0.42 + rattle, p.y - 0.02, z - 1, 12, 19);
      else l.board(this.edge(), p.x + side * 0.28 + rattle, p.y - 0.02, z - 1, 6 * k, 19 * k);
    }
    if (open) l.light(p.x, p.y, z);
  }
}
