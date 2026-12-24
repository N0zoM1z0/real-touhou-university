/** Sumireko, for as long as nobody wakes her (`shared/dream.ts`). */
import { Dream, FLOAT_SEC, HUSH_SEC, LINE_SEC, LINES, Noise, PINCH_REACH, STORIES } from "../shared/dream";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import { safeLocalGet, safeLocalSet } from "./stored";
import type { Solid } from "./strays";

const SHEET = "characters/sumireko.png";
const HEARD_KEY = "rtu.legends";
const LETTERS = 27;
const LIFTS = 7;

export const TALES: ReadonlyArray<ReadonlyArray<string>> = [
  [
    "There is a vending machine behind my school with one button that has no picture on it.",
    "If you press it after dark, it gives you a can with nothing written on it at all.",
    "My friend drank one. The next day nobody could remember what she was called.",
    "So I went and counted the buttons. There were nine. Then there were ten.",
    "The tenth one does have a picture. It is a very good picture of you.",
  ],
  [
    "Out there, there is a lady eight feet tall, and all she ever says is: po, po, po.",
    "She follows people she likes, and looks at them over the top of the hedge.",
    "My uncle hid from her for a whole night, with salt in every corner of the room.",
    "In the morning the salt was black, and somebody said po. It was my uncle.",
    "I asked about her here. They said: oh, her! She plays basketball on Thursdays.",
  ],
  [
    "I had a message once: send this to ten people, or somebody will stand behind you.",
    "I only know four people. So I sent it to them, and six times to myself.",
    "That night there were six of me behind me, and every one of them was annoyed.",
    "We have a timetable now. One of us does the maths. One of us does the sleeping.",
    "I am the one who sleeps. So who is it that has been telling you all this?",
  ],
  [
    "We put a coin on a sheet of letters and asked who was going to fail the exam.",
    "It spelled F, O, X. There is nobody called Fox in my class, so we asked it nicely.",
    "It said: ten slices of fried tofu, and I shall see what can be done.",
    "We all passed. There were paw prints on the papers, and full marks for neatness.",
    "Do not look round now, but there is somebody with nine tails marking behind you.",
  ],
  [
    "On the motorway there is an old woman who overtakes the cars, on foot, at a hundred.",
    "She knocks on the window as she goes by, and if you look at her, you have lost.",
    "Our bus driver looked. He says she was not racing anybody. She was running away.",
    "From what, I said. From a bus, he said, with nobody in it, that stops for no one.",
    "Then I fell asleep, and here it was. It stops for you, though. It must like you.",
  ],
  [
    "This one is about a girl who falls asleep in class, and wakes up somewhere better.",
    "Everybody there can fly, and nobody asks her what she wants to be later on.",
    "She always means to say goodbye, but it takes her in the middle of a word.",
    "So she starts a story every time, because one has to come back to finish a story.",
    "That is all of it. Do you know, this is the first time I have ever got to the end.",
  ],
];

const WHY: Record<number, (who: string, their: string) => string> = {
  [Noise.Shout]: (who, their) => `${who} raised ${their} voice. Somewhere outside, a girl lifts her head from a desk, and is asked about the Meiji period.`,
  [Noise.Spell]: (who) => `${who} set off a spell card. Somewhere outside, a girl sits up straight and says “PRESENT!”`,
  [Noise.Wheels]: (who) => `${who} came by on something with an engine. Somewhere outside, a girl wakes up with a page stuck to her cheek.`,
  [Noise.Pinch]: (who) => `${who} pinched her. It does work, then.`,
};

export class DreamView implements Outing {
  readonly solids: Solid[] = [];
  private here: { x: number; y: number; at: number; tale: number; ended: number } | null = null;
  private last: { x: number; y: number; text: string; at: number } | null = null;
  private pressAt = 0;
  private readonly pics = new Map<string, SpriteRef>();

  constructor(private readonly l: OutingLender) {}

  private far(x: number, y: number): number {
    const { host } = this.l;
    return host.room() === "outside" ? Math.hypot(x - host.me.x, y - host.me.y) : Infinity;
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, clock = host.clockSec(now), near = this.far(ev.x, ev.y) < 15;
    if (ev.a === Dream.Here) {
      this.here = { x: ev.x, y: ev.y, at: ev.at ?? clock, tale: (ev.to ?? 0) % STORIES, ended: 0 };
      if (!near || clock - this.here.at > 3) return;
      playSfx("timestop");
      host.toast("Somebody from outside has fallen asleep, and is here. Do not wake her: no shouting, no spells, no engines.", 5600);
    } else if (ev.a === Dream.End && this.here) this.finish(now);
    else if (ev.a === Dream.Gone && this.here) {
      const h = this.here, kind = ev.to ?? 0, mine = ev.tx === host.myId();
      this.last = { x: h.x, y: h.y, text: h.ended ? "Oh. That is the be" : this.cut(clock), at: now };
      this.here = null;
      if (!near) return;
      playSfx("boing");
      if (kind === Noise.Bell) return host.toast("The bell has gone, out there. She has left before the end of her own goodbye.", 4600);
      if (mine) host.note("woke");
      host.toast(WHY[kind]?.(mine ? "You" : ((ev.tx && host.nameOf(ev.tx)) || "Somebody"), mine ? "your" : "their") ?? "", 5600);
    }
  }

  forget(): void {
    this.here = null;
  }

  /** She got to the end. Up everybody goes. */
  private finish(now: number): void {
    const { host } = this.l, h = this.here!;
    h.ended = now;
    if (this.far(h.x, h.y) > 15) return;
    playSfx("spell");
    for (const e of host.entities().values()) if (Math.hypot(e.x - h.x, e.y - h.y) < LIFTS) this.l.float(e.id, FLOAT_SEC * 1000, 34 + (e.id % 5) * 5);
    if (this.far(h.x, h.y) > LIFTS) return;
    this.l.float(0, FLOAT_SEC * 1000, 44);
    host.note("legend");
    this.l.celebrate();
    const was = Number(safeLocalGet(HEARD_KEY)) || 0, is = was | (1 << h.tale);
    safeLocalSet(HEARD_KEY, String(is));
    let n = 0;
    for (let i = 0; i < STORIES; i++) n += (is >> i) & 1;
    host.toast(n === STORIES ? "That was the last of her stories. She says you may wake her now, if you like. She would not mind if it was you." : `You heard it to the end, and up you go. That makes ${n} of her ${STORIES} stories.`, 6000);
  }

  /** As far as she has got. */
  private speech(clock: number): { text: string; whole: string } {
    const h = this.here!, sec = clock - h.at - HUSH_SEC, i = Math.min(LINES - 1, Math.floor(sec / LINE_SEC));
    if (sec < 0) return { text: "", whole: TALES[h.tale]![0]! };
    const whole = TALES[h.tale]![i]!;
    return { text: whole.slice(0, Math.floor((sec - i * LINE_SEC) * LETTERS)), whole };
  }

  /** Always in the middle of a word. */
  private cut(clock: number): string {
    const h = this.here!, { text, whole } = this.speech(clock);
    let line = whole, n = text.length;
    if (n >= line.length - 2) {
      line = TALES[h.tale]![Math.min(LINES - 1, TALES[h.tale]!.indexOf(whole) + 1)]!;
      n = 3;
    }
    const inside = (k: number) => /[a-z]/i.test(line[k - 1] ?? "") && /[a-z]/i.test(line[k] ?? "");
    for (let k = Math.max(2, n); k < line.length; k++) if (inside(k)) return line.slice(0, k);
    return line.slice(0, 4);
  }

  label(): string | null {
    const h = this.here;
    return h && !h.ended && this.l.host.free() && this.far(h.x, h.y) < PINCH_REACH - 0.3 ? "Pinch her" : null;
  }

  use(now: number): boolean {
    if (!this.label()) return false;
    if (now - this.pressAt < 600) return true;
    this.pressAt = now;
    const { host } = this.l;
    host.send({ k: "dream", x: host.me.x, y: host.me.y, a: Dream.Pinch });
    return true;
  }

  tick(now: number): void {
    if (this.last && now - this.last.at > 2400) this.last = null;
  }

  private pic(name: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let p = this.pics.get(name);
    if (!p) this.pics.set(name, (p = this.l.art(w, h, draw)));
    return p;
  }

  /** A circle, a cross, waves, a square and a star. */
  private card(i: number): SpriteRef {
    return this.pic(`card${i}`, 13, 17, (box) => {
      box(0, 0, 13, 17, "#3a2552");
      box(1, 1, 11, 15, "#fbf7ff");
      const c = ["#e0a020", "#d63a4a", "#3a72d6", "#2a2433", "#2f9a52"][i]!;
      if (i === 0) {
        box(4, 5, 5, 7, c);
        box(3, 6, 7, 5, c);
        box(5, 7, 3, 3, "#fbf7ff");
      } else if (i === 1) {
        box(5, 4, 3, 9, c);
        box(2, 7, 9, 3, c);
      } else if (i === 2) for (const x of [3, 6, 9]) for (let y = 4; y < 13; y++) box(x + ((y >> 1) & 1), y, 1, 1, c);
      else if (i === 3) {
        box(3, 5, 7, 7, c);
        box(5, 7, 3, 3, "#fbf7ff");
      } else {
        box(5, 4, 3, 8, c);
        box(2, 6, 9, 3, c);
        box(3, 10, 2, 3, c);
        box(8, 10, 2, 3, c);
      }
    });
  }

  private puff(): SpriteRef {
    return this.pic("puff", 40, 40, (box) => {
      for (let i = 0; i < 14; i++) {
        const a = i * 0.449, r = 13 + (i % 3) * 3;
        box(Math.round(18 + Math.cos(a) * r), Math.round(18 + Math.sin(a) * r), 4, 4, i % 2 ? "#e9d8ff" : "#b98ae8");
      }
    });
  }

  /** A long sentence has to fit on a telephone, whoever says it. */
  private within(x: number): number {
    const { x: me } = this.l.host.me;
    return window.innerWidth < 700 ? Math.max(me - 0.8, Math.min(me + 0.8, x)) : x;
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { last, here: h } = this, { host } = this.l;
    if (last && this.far(last.x, last.y) < 26) {
      const u = Math.min(1, (now - last.at) / 700);
      if (u < 1) this.solids.push({ ref: this.puff(), x: last.x, y: last.y, z: 26, w: 30 + u * 34, h: 30 + u * 34, rot: u, bare: true, alpha: 1 - u });
      if (last.text) this.l.words(last.text, this.within(last.x), last.y, 52);
    }
    if (!h || this.far(h.x, h.y) > 28) return;
    const clock = host.clockSec(now), sec = clock - h.at, up = h.ended ? Math.min(1, (now - h.ended) / 900) : 0;
    // One is not altogether here, in a dream
    const z = 9 + Math.sin(now * 0.0016) * 3 + up * 16;
    if (sec > 0.5 || Math.floor(now / 90) % 2) this.l.standing(SHEET, h.x, h.y, z, Dir.Down, 1, false, Math.sin(now * 0.0009) * 0.07);
    this.l.light(h.x, h.y, z + 16);
    for (let i = 0; i < 5; i++) {
      const a = now * (0.0008 + up * 0.0022) + i * 1.2566, r = 1.05 + up * 1.5;
      this.solids.push({ ref: this.card(i), x: h.x + Math.cos(a) * r, y: h.y + Math.sin(a) * r * 0.45, z: z + 18 + Math.sin(a * 2 + now * 0.001) * 6, w: 13, h: 17, rot: Math.sin(a) * 0.4, bare: true });
    }
    const text = h.ended ? "And THIS is what I can do in my sleep." : this.speech(clock).text;
    if (text.length > 1) this.l.words(text.length % 2 && !h.ended ? text.slice(0, -1) : text, this.within(h.x), h.y, z + 40);
  }
}
