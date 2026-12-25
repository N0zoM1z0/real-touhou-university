/**
 * Myouren's bell (`bell.ts`), as it sounds from here: loud beside it, faint from the bamboo, and a hundred and eight
 * times a night over the New Year, with pine and bamboo by the gates and Reimu in an unusually good mood.
 */
import { BELL, BELL_REACH, Peal, STROKES, vigilAt } from "../shared/bell";
import { Season, seasonNow } from "../shared/season";
import type { ToyEvent } from "../shared/toys";
import { napping } from "./habits";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { sunrise } from "./sunrise";

/** Loud enough to be looked up at. */
const EARSHOT = 42;
const RUNG = [
  "Goooong. This paper printed “Late Bell Rings” nine minutes ago. (Case TU-IR-142)",
  "Goooong. Keine insists that she only remembers eight of them today.",
  "Goooong. The carp in the lake all turn round at once.",
  "Goooong. It takes a while to stop, and nobody says anything until it has.",
];
const WORRIES = [
  "That was the one about homework.", "There goes envy. I shall miss it.", "Was that pride? It sounded like pride.", "One for the overdue library books.",
  "And one for whoever ate my pudding.", "I had forgotten that one. Now I remember it.", "Forty of these are Marisa's.", "Laziness. Leave that one.", "My arms.", "Does wanting to go home count?",
];
const REIMU = [
  "Happy New Year! The box is over there.", "Eleven visitors. In ONE day. Eleven.", "Sweet sake is free. The box is not free. The box is next to the sake.",
  "I swept. Look. You can see the path.", "Two bows, two claps, one bow. And before that, the coin.", "Marisa came. She even brought something. It was mine, but still.",
];
const HAPPY = ["Happy New Year!", "Another one? I had only just learnt how to write the last one.", "Is that the SUN?", "I can feel my worries coming back already.", "First sunrise! Nobody blink."];
/** Nobody has asked for these back. */
const BACK = ["My homework! It is BACK.", "I had only just stopped thinking about that.", "This one is not even mine!", "Whose idea was this?", "Oh. Hello again, envy.", "There are more than before. I have counted."];
const CROSS = ["The box. Over there. NOW.", "Whoever that was is going to sweep. All year.", "I was nice for nearly an hour. I hope that everybody enjoyed it."];
/** The sun thinks better of it, for this long. */
const DARK_MS = 24_000;
/** Either side of a gate. */
const PINES: ReadonlyArray<readonly [number, number]> = [[-26.5, -12.4], [-23.5, -12.4], [7.6, 21.3], [12.4, 21.3]];

export class Bell implements Outing {
  readonly solids: Solid[] = [];
  private count = 0;
  private counting = false;
  private rung = 0;
  /** How often we have pulled the rope tonight. */
  private mine = 0;
  private night = -1;
  private greeted = -1;
  private spokeAt = 0;
  private said = 0;
  /** Somebody has gone on. */
  private spoilt = false;

  constructor(private readonly l: OutingLender) {}

  private get reach(): number {
    const { me } = this.l.host;
    return Math.hypot(me.x - BELL.x, me.y - BELL.y);
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const a = ev.a ?? 0;
    this.count = ev.to ?? 0;
    this.counting = (a & (Peal.Counts | Peal.Quiet)) !== 0 && this.count >= 0 && this.count < STROKES;
    if (a & Peal.Quiet) return;
    const outdoors = host.room() === "outside";
    const last = (a & Peal.Last) !== 0;
    const mine = ev.id !== 0 && ev.id === host.myId();
    const near = outdoors ? Math.max(last ? 0.5 : 0, 1 - this.reach / EARSHOT) : last ? 0.35 : 0;
    if (near > 0) playSfx("gong", near * near);
    if (outdoors && this.reach < 22) host.waves(BELL.x, BELL.y);
    this.l.hop(mine ? 0 : ev.id, now);
    if (a & Peal.Wakes) {
      napping.jolt = host.clockSec(now);
      napping.by = mine ? null : (host.nameOf(ev.id) ?? "Somebody");
    }
    if (mine) {
      this.mine++;
      host.note("bell");
      if (a & Peal.Counts) host.say(`${this.count}.`, 1500);
      else if (a & Peal.Over) host.say(`${this.count}${this.count > STROKES ? "?" : "."}`, 1500);
      else host.toast(RUNG[this.rung++ % RUNG.length]!, 3400);
    } else if (outdoors && a & Peal.Counts && !last && this.reach < 12 && this.count % 4 === 0) {
      const e = host.entities().get(ev.id);
      if (e?.isNpc && now >= e.chatUntil) {
        e.chatText = WORRIES[(this.count / 4) % WORRIES.length]!;
        e.chatUntil = now + 3200;
      }
    }
    if (last) this.newYear(now, outdoors);
    if (a & Peal.Under) this.undone(now, outdoors);
  }

  private newYear(now: number, outdoors: boolean): void {
    const { host } = this.l;
    const { me } = host;
    if (!outdoors) return host.toast("A long way off, the bell is rung for the hundred and eighth time. Happy New Year.", 5200);
    sunrise();
    host.shake(4, 500);
    host.toast(`A hundred and eight${this.mine > 0 ? `, ${this.mine} of them yours` : ""}. The sun has been waiting behind the mountain, and comes up early.`, 6200);
    window.setTimeout(() => host.toast("Reimu: “First shrine visit of the year? The box is over there. It has been dusted.”", 5600), 9500);
    for (let i = 0; i < 9; i++) window.setTimeout(() => host.fireworks(me.x - 5 + ((i * 3) % 10), me.y + 3 + (i % 3) * 1.5, i % 4), 1200 + i * 620);
    this.l.react(me.x, me.y, 14, 6, HAPPY, now);
  }

  /** It was good for a hundred and twenty-seven. */
  private undone(now: number, outdoors: boolean): void {
    const { host } = this.l, { me } = host;
    this.spoilt = true;
    if (!outdoors) return;
    host.shake(7, 900);
    host.sky(23 * 60);
    window.setTimeout(() => host.sky(null), DARK_MS);
    host.toast("The hundred and twenty-eighth does not fit. The counter by the bell, which is a kappa one, says −128. Everybody has all of their worries again, and twenty new ones, and the sun has gone back to bed.", 8200);
    this.l.react(me.x, me.y, 16, 7, BACK, now);
  }

  label(): string | null {
    const { host } = this.l;
    return host.room() === "outside" && this.reach <= BELL_REACH && host.free() ? "Ring the bell" : null;
  }

  use(): boolean {
    const { host } = this.l;
    host.send({ k: "bell", x: host.me.x, y: host.me.y });
    return true;
  }

  slip(now: number): string | null {
    const { host } = this.l;
    if (!this.counting || host.room() !== "outside" || this.reach > 11 || !vigilAt(host.clockSec(now))) return null;
    return `${this.count} of ${STROKES}${this.mine > 0 ? ` · ${this.mine} yours` : ""} · X pulls the rope`;
  }

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l;
    const festive = seasonNow() === Season.NewYear;
    if (festive !== this.solids.length > 0) {
      this.solids.length = 0;
      if (festive) for (const [x, y] of PINES) this.solids.push({ ref: this.pine, x, y, z: 21, w: 26, h: 42, rot: 0 });
    }
    const v = vigilAt(host.clockSec(now));
    if ((v?.night ?? -1) !== this.night) {
      this.night = v?.night ?? -1;
      this.mine = 0;
      this.spoilt = false;
    }
    if (!outdoors || !festive) return;
    if (v && this.counting && this.greeted !== v.night && this.reach < 26) {
      this.greeted = v.night;
      host.toast("Tonight the bell at Myouren is rung a hundred and eight times, once for every worry a person can have. Anybody may take a turn. The sooner it is done, the sooner it is morning.", 7200);
    }
    if (now < this.spokeAt) return;
    this.spokeAt = now + 2500;
    for (const e of host.entities().values()) {
      if (!e.isNpc || host.skins[e.skinIdx]?.id !== "reimu" || now < e.chatUntil || Math.hypot(e.x - host.me.x, e.y - host.me.y) > 6) continue;
      const lines = this.spoilt ? CROSS : REIMU;
      e.chatText = lines[this.said++ % lines.length]!;
      e.chatUntil = now + 4600;
      this.spokeAt = now + 15_000;
      return;
    }
  }

  collect(): void {}

  private pineRef: SpriteRef | null = null;
  /** Three lengths of cut bamboo with pine round them, tied with straw. */
  private get pine(): SpriteRef {
    return (this.pineRef ??= this.l.art(26, 42, (box) => {
      for (const [x, top, dark, lit] of [[5, 9, "#3f7a35", "#7fbf5a"], [15, 6, "#3f7a35", "#7fbf5a"], [10, 0, "#356b2e", "#8fce63"]] as const) {
        box(x - 1, top + 1, 7, 36 - top, "#1f3a22");
        box(x, top + 2, 5, 34 - top, lit);
        box(x + 3, top + 2, 2, 34 - top, dark);
        // Cut on the slant
        box(x, top + 1, 5, 3, "#f0e6b8");
        box(x, top, 3, 1, "#1f3a22");
        box(x + 1, top + 2, 2, 1, "#c9b36c");
        for (let y = top + 12; y < 30; y += 9) box(x, y, 5, 1, "#2c5a2a");
      }
      for (let i = 0; i < 11; i++) {
        const x = 1 + ((i * 7) % 22);
        const y = 19 + ((i * 5) % 9);
        box(x, y, 1, 7, "#1d4a2c");
        box(x + 1, y + 1, 1, 6, "#2f7a45");
        box(x + 2, y + 3, 1, 4, "#1d4a2c");
      }
      box(8, 22, 3, 3, "#c81e3a");
      box(14, 25, 3, 3, "#c81e3a");
      box(9, 23, 1, 1, "#ffd0d8");
      box(2, 30, 22, 11, "#6b4a22");
      box(3, 31, 20, 9, "#d8b46a");
      for (let x = 4; x < 23; x += 3) box(x, 31, 1, 9, "#b08c46");
      box(2, 33, 22, 2, "#8a5a24");
      box(2, 37, 22, 2, "#8a5a24");
    }));
  }
}
