/** Answering for the absent (`shared/rollcall.ts`): paper students on the cushions, and one real one. */
import { atBoard, KEINE, Roll, rollAt, ROW_Y, SEAT_REACH, SEATS, seatOf, seatX, truantsOn } from "../shared/rollcall";
import { Dir } from "../shared/protocol";
import { Flight, type ToyEvent } from "../shared/toys";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const SAID = ["Here!", "Here! …Ahem. *Here!*", "Present!", "Here, and wide awake!", "Yes, that is me!"];
const PLEASED = ["Good. Good.", "Early, for once.", "You sound different today.", "And so punctual."];
const ANGRY = ["Kaguya does not have YOUR face.", "That cushion is PAPER.", "I have an excellent memory. And a forehead.", "WHO said that?"];

export class RollCall implements Outing {
  readonly solids: Solid[] = [];
  private call = -1;
  /** What has been written up, by call. */
  private readonly present = new Set<number>();
  private askedAt = 0;
  private toppledAt = -Infinity;
  private toppledFrom = 0;
  private told = false;
  private keine = 0;

  constructor(private readonly l: OutingLender) {}

  private at(now: number) {
    return rollAt(this.l.host.clockSec(now));
  }

  private name(day: number, call: number): string {
    const id = truantsOn(day)[seatOf(day, call)]!;
    return this.l.host.skins.find((s) => s.id === id)?.name ?? id;
  }

  private says(text: string, now: number): void {
    const e = this.l.host.entities().get(this.keine);
    if (!e) return;
    e.chatText = text;
    e.chatUntil = now + 2600;
  }

  /** Which cushion we are on, or -1. */
  private get seat(): number {
    const { me } = this.l.host;
    for (let i = 0; i < SEATS; i++) if (Math.hypot(me.x - seatX(i), me.y - ROW_Y) <= SEAT_REACH) return i;
    return -1;
  }

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l;
    const r = outdoors ? this.at(now) : null;
    if (!r) {
      this.call = -1;
      return;
    }
    this.keine = 0;
    for (const e of host.entities().values()) if (e.isNpc && e.name.includes("Keine")) this.keine = e.id;
    if (r.call === this.call) return;
    if (this.call < 0 || r.call === 0) this.present.clear();
    this.call = r.call;
    const close = Math.hypot(host.me.x - KEINE.x, host.me.y - KEINE.y) < 13;
    if (close) playSfx("talk");
    this.says(`${this.name(r.day, r.call)}?`, now);
    if (close && !this.told) {
      this.told = true;
      host.toast("Keine is calling the names of everybody who is not here. Their cushions are. Get on the right one, and answer while she is writing on the board.", 7000);
    }
  }

  label(): string | null {
    return this.at(performance.now()) && this.seat >= 0 ? "“Here!”" : null;
  }

  use(now: number): boolean {
    if (now - this.askedAt < 750) return true;
    this.askedAt = now;
    const { host } = this.l;
    host.say(SAID[Math.floor(now / 1000) % SAID.length]!, 1500);
    host.send({ k: "roll", x: host.me.x, y: host.me.y });
    return true;
  }

  slip(now: number): string | null {
    const { me } = this.l.host;
    const r = this.at(now);
    if (!r || Math.hypot(me.x - KEINE.x, me.y - KEINE.y) > 11) return null;
    const who = this.name(r.day, r.call);
    if (this.present.has(r.call)) return `${who}: present, apparently · ${this.present.size} so far`;
    return `“${who}?” · ${atBoard(r.day, r.call, r.t) ? "She is writing. NOW." : "She is looking at the class."}`;
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const mine = ev.id === host.myId();
    const r = this.at(now);
    if (ev.a === Roll.Tally) {
      const n = ev.tx ?? 0;
      if (n === 0 || Math.hypot(host.me.x - KEINE.x, host.me.y - KEINE.y) > 18) return;
      this.says(n >= SEATS ? "Everybody. EVERYBODY is here." : "That will do. Page forty.", now);
      host.toast(n >= SEATS ? "Full attendance, for the first time in the history of history. Keine wipes her eyes. She does not look at the cushions." : `${n} of ${SEATS} absent students were present. Keine is almost sure of it.`, 5600);
      return;
    }
    if (!mine) {
      const e = host.entities().get(ev.id);
      if (e) {
        e.chatText = "Here!";
        e.chatUntil = now + 1500;
      }
    }
    if (ev.a === Roll.Here && r) {
      this.present.add(r.call);
      this.says(PLEASED[r.call % PLEASED.length]!, now + 300);
      if (mine) {
        playSfx("stamp");
        host.note("here");
        host.toast(`She writes it down without turning round. ${this.name(r.day, r.call)}: present.`, 3000);
      }
      return;
    }
    if (ev.a !== Roll.Caught) return;
    // One forehead, and the whole row
    this.toppledAt = now;
    this.toppledFrom = ev.to ?? 0;
    this.says(ANGRY[(ev.id + this.toppledFrom) % ANGRY.length]!, now);
    if (Math.hypot(host.me.x - ev.x, host.me.y - ev.y) < 14) {
      playSfx("headbutt");
      host.shake(5, 260);
    }
    const seat = this.seat;
    if (host.room() !== "outside" || (!mine && (seat < 0 || !host.onFoot()))) return;
    if (mine) host.note("caught");
    window.setTimeout(() => {
      if (!host.free() || host.transport.isActive()) return;
      const { me } = host;
      const to = host.grid.findNearestWalkable(me.x + (seat < this.toppledFrom ? -1.5 : 1.5), me.y - 3, 4);
      if (to) host.transport.throwPlayer(Flight.Toss, me.x, me.y, to.x, to.y, host.grid, performance.now(), [], mine ? "She had turned round." : "It was not even you.");
    }, 120 + Math.abs(seat - this.toppledFrom) * 130);
  }

  turns(id: number, now: number): Dir | null {
    if (id === 0 || id !== this.keine) return null;
    const r = this.at(now);
    return r && (atBoard(r.day, r.call, r.t) ? Dir.Up : Dir.Down);
  }

  // ── Pictures ──

  private cushion: SpriteRef | null = null;
  private readonly boards: SpriteRef[] = [];

  /** With as many lines on it as there are students. */
  private board(n: number): SpriteRef {
    return (this.boards[n] ??= this.l.art(46, 44, (box) => {
      box(6, 30, 3, 14, "#6b4527");
      box(37, 30, 3, 14, "#6b4527");
      box(0, 0, 46, 32, "#7d5230");
      box(2, 2, 42, 28, "#23513f");
      for (let i = 0; i < n; i++) {
        box(6, 6 + i * 4, 14 + ((i * 7) % 9), 1, "#e8f3ea");
        box(34, 5 + i * 4, 4, 2, "#ffd95c");
      }
    }));
  }

  collect(now: number): void {
    const { l } = this;
    this.solids.length = 0;
    const r = l.host.room() === "outside" ? this.at(now) : null;
    if (!r || Math.hypot(l.host.me.x - KEINE.x, l.host.me.y - KEINE.y) > 26) return;
    this.cushion ??= l.art(26, 14, (box) => {
      box(3, 0, 20, 14, "#8e2f3d");
      box(1, 2, 24, 10, "#8e2f3d");
      box(3, 1, 20, 10, "#c9485b");
      box(5, 2, 14, 4, "#e27482");
      box(12, 5, 2, 2, "#ffe27a");
    });
    this.solids.push({ ref: this.board(this.present.size), x: KEINE.x - 1.2, y: KEINE.y + 0.35, z: 22, w: 46, h: 44, rot: 0 });
    const truants = truantsOn(r.day);
    const seat = this.seat;
    for (let i = 0; i < SEATS; i++) {
      this.solids.push({ ref: this.cushion, x: seatX(i), y: ROW_Y - 0.25, z: 0, w: 26, h: 14, rot: 0, flat: true });
      if (i === seat) continue;
      const sheet = l.host.skins.find((s) => s.id === truants[i])?.sprite;
      if (!sheet) continue;
      // Cut out of cardboard, and not very stable
      const t = (now - this.toppledAt) / 1000 - Math.abs(i - this.toppledFrom) * 0.13;
      const fall = t < 0 || t > 3 ? 0 : t < 0.3 ? t / 0.3 : t > 2.6 ? (3 - t) / 0.4 : 1;
      const called = i === seatOf(r.day, r.call) && !this.present.has(r.call);
      l.standing(sheet, seatX(i), ROW_Y - 0.1, called ? 3 + Math.abs(Math.sin(now * 0.008)) * 3 : 1, Dir.Down, 0.62, false, fall * 1.5 * (i < this.toppledFrom ? -1 : 1) + Math.sin(now * 0.0017 + i) * 0.04);
    }
  }
}
