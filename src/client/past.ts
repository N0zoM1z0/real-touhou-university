/**
 * Last year's you (`shared/past.ts`). They stand where we stood at midnight and count the same ten seconds down, and cheer,
 * and nobody cheers back. Take them by the sleeve; they will ask whether it is any good. There is a jar for them.
 */
import { ActKind, encodeLetter, type Letter, decodeLetter, letterAt, LETTER_SEC, LETTER_STEP, MAX_ACTS } from "../shared/keepsake";
import { NUMBERS } from "../shared/leap";
import { cleanText } from "../shared/linkcode";
import { feastDay, newYearIs, turnOfYear } from "../shared/newyear";
import { ASLEEP, due, JAR, JAR_REACH, type Left, packed, Past, recall, ROUND_MS, SLEEVE, unpacked } from "../shared/past";
import { Dir } from "../shared/protocol";
import { calendar } from "../shared/season";
import type { ToyEvent } from "../shared/toys";
import { standBygone } from "./bygone";
import { stride } from "./crowd";
import { handOver, linkTo } from "./link";
import { bearing, type Outing, type OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

export const PAST_KEY = "rtu.past";
/** Whoever is still picking themselves up need not meet themselves yet. */
const GRACE_MS = 75_000;
const BEHIND = 1.25;
const LOST = 15;
const TELL_MS = 420;
const FORGET_MS = 14_000;
const LINE_MS = 3600;
const MONTHS = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
const ANYBODY = ["…Hello?", "Is this thing on?", "Did it work?", "Once more, then.", "I am sure I counted right."];
const ALONG = ["Is it far?", "What are the cucumbers like?", "Did we finish that thing?", "You have a new line. Just there.", "I would have worn the other hat.", "Do we still say hello to everybody?", "Do not tell me. No, tell me."];
const ANSWERS = ["It has only just started.", "Yes. It is good.", "Come and see for yourself."] as const;
const RECALLED = ["You said that it had only just started. So? How did it go on?", "You told me that it was good. I have been looking forward to it for a whole year.", "You said to come and see for myself. Here I am."];

/** What they are doing. The first few are seen by others as well. */
enum Do {
  Count = 0,
  Sleep = 1,
  Follow = 2,
  /** Into the jar, or out of it. */
  In = 3,
  Out = 4,
  /** Ten seconds, a year later. */
  Show = 5,
  Report = 6,
  Bow = 7,
}

interface Theirs {
  look: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  what: Do;
  at: number;
}

const pick = (lines: readonly string[]): string => lines[Math.floor(Math.random() * lines.length)]!;
const toward = (dx: number, dy: number): Dir => (Math.abs(dx) >= Math.abs(dy) ? (dx < 0 ? Dir.Left : Dir.Right) : dy > 0 ? Dir.Up : Dir.Down);

export class PastView implements Outing {
  readonly solids: Solid[] = [];
  private all: Left[];
  /** The ten seconds, while they last. */
  private seen: { since: number; x: number; y: number; letter: Letter; said: string } | null = null;
  private wrote = false;
  private who: Left | null = null;
  private letter: Letter | null = null;
  private what = Do.Count;
  private since = 0;
  private x = 0;
  private y = 0;
  private dir = Dir.Down;
  private moving = false;
  /** Whose sleeve they have: 0 is ours, null nobody's. */
  private hand: number | null = null;
  private line = { text: "", until: 0 };
  private report: string[] = [];
  private said = 0;
  private told = { at: 0, x: 0, y: 0, what: -1 };
  private greeted = false;
  private readonly others = new Map<number, Theirs>();
  private peek = -Infinity;
  private readonly pics = new Map<string, SpriteRef>();

  constructor(private readonly l: OutingLender) {
    this.all = recall(this.stored());
  }

  // ── What is kept ──

  private stored(): string {
    try {
      return localStorage.getItem(PAST_KEY) ?? "";
    } catch {
      return "";
    }
  }

  private keep(): void {
    try {
      if (this.all.length > 0) localStorage.setItem(PAST_KEY, JSON.stringify(this.all));
      else localStorage.removeItem(PAST_KEY);
    } catch {}
  }

  private get today(): { year: number; month: number; day: number } {
    return { ...calendar(), year: new Date().getFullYear() };
  }

  /** The one who is in the jar just now, the oldest first. */
  private get jarred(): Left | null {
    return this.all.find((l) => l.jar && l !== this.who) ?? null;
  }

  opened(code: string): void {
    const l = unpacked(code), { host } = this.l;
    if (!l) return host.toast("Whatever it says on this lid, it cannot be read any more.", 4600);
    if (this.all.some((o) => o.year === l.year)) return host.toast("They are here already, and would like to know who else has been told.", 5200);
    this.all = [...this.all, l].slice(-4);
    this.keep();
    host.toast(`Somebody from ${l.year} is in the jar outside Eientei again. They did not notice a thing.`, 6200);
  }

  // ── The last ten seconds ──

  private watch(now: number, outdoors: boolean): void {
    const left = turnOfYear() - Date.now(), { host } = this.l, { me } = host;
    if (!this.seen) {
      if (this.wrote || left <= 0 || left > LETTER_SEC * 1000 || !outdoors) return;
      this.seen = { since: now, x: Math.round(me.x), y: Math.round(me.y), letter: { name: host.myName(), skin: host.mySkin(), path: [], acts: [] }, said: "" };
    }
    const s = this.seen, ms = now - s.since, { path, acts } = s.letter, at = this.l.where(0);
    if (at) while (path.length / 3 <= ms / LETTER_STEP && path.length / 3 <= (LETTER_SEC * 1000) / LETTER_STEP) path.push(Math.round((at.x - s.x) * 10), Math.round((at.y - s.y) * 10), Math.round(at.z / 4));
    const said = me.chatUntil > now ? me.chatText : "";
    if (said !== s.said) {
      s.said = said;
      if (said && acts.length < MAX_ACTS) acts.push({ at: Math.floor(ms / 100), kind: ActKind.Say, a: 0, text: said });
    }
    if (left > 0) return;
    this.seen = null;
    this.wrote = true;
    if (path.length < 3) return;
    let beside = "", best = 5;
    for (const e of host.entities().values()) {
      const d = Math.hypot(e.x - me.x, e.y - me.y);
      if (d >= best || !(e.isNpc ? host.skins[e.skinIdx] : e.name)) continue;
      best = d;
      beside = e.isNpc ? host.skins[e.skinIdx]!.name : e.name;
    }
    this.add({ year: newYearIs() - 1, x: s.x, y: s.y, code: encodeLetter(s.letter), jar: false, looked: 0, word: -1, beside: cleanText(beside, 40) });
  }

  private add(l: Left): void {
    this.all = [...this.all.filter((o) => o.year !== l.year), l].slice(-4);
    this.keep();
  }

  // ── Whoever it is ──

  private start(l: Left, what: Do, now: number): void {
    this.who = l;
    this.letter = l.code ? decodeLetter(l.code) : null;
    this.x = l.x;
    this.y = l.y;
    this.hand = null;
    this.turn(what, now);
  }

  private turn(what: Do, now: number): void {
    this.what = what;
    this.since = now;
    this.moving = false;
  }

  private meet(now: number, outdoors: boolean): void {
    const day = feastDay();
    const late = Date.now() - turnOfYear();
    if (day !== null && day >= 0 && late > GRACE_MS && !this.seen) {
      if (!this.all.some((l) => l.year === newYearIs() - 1)) this.add({ year: newYearIs() - 1, ...ASLEEP, code: "", jar: false, looked: 0, word: -1, beside: "" });
      const l = this.all.find((o) => o.year === newYearIs() - 1)!;
      if (!l.jar && outdoors) {
        this.start(l, l.code ? Do.Count : Do.Sleep, now);
        if (!this.greeted) {
          this.greeted = true;
          const { me } = this.l.host;
          this.l.host.toast(l.code ? `Somebody with your face is ${bearing(l.x - me.x, l.y - me.y)}, and is still counting down. Nobody has told them.` : `Somebody with your face fell asleep waiting for midnight. ${bearing(l.x - me.x, l.y - me.y)}, with the hat still on.`, 7600);
        }
      }
    } else if (day === null) for (const l of this.all) if (!l.jar) {
      // The feast is over, and they have found the way by themselves
      l.jar = true;
      this.keep();
    }
  }

  private leaveIt(x: number, y: number, now: number): void {
    const l = this.who!;
    l.x = Math.round(x);
    l.y = Math.round(y);
    this.keep();
    this.hand = null;
    this.x = l.x;
    this.y = l.y;
    this.turn(l.code ? Do.Count : Do.Sleep, now);
  }

  private get close(): boolean {
    const { me } = this.l.host;
    return this.who !== null && Math.hypot(this.x - me.x, this.y - me.y) <= SLEEVE;
  }

  private get atJar(): boolean {
    const { me } = this.l.host;
    return Math.hypot(JAR.x - me.x, JAR.y - me.y) <= JAR_REACH;
  }

  private get someone(): number | null {
    const { me } = this.l.host;
    for (const [id, o] of this.others) if (o.what < Do.Follow && Math.hypot(o.x - me.x, o.y - me.y) <= SLEEVE) return id;
    return null;
  }

  label(): string | null {
    const { host } = this.l;
    if (host.room() !== "outside" || !host.free()) return null;
    if (this.hand === 0 && this.what === Do.Follow) return this.atJar && !this.jarred ? "Into the jar" : null;
    if (this.who && this.what < Do.Follow && this.close) return "Take their sleeve";
    if (this.someone !== null) return "Take them along";
    if (!this.atJar || this.what > Do.Follow) return null;
    const { jarred } = this;
    return jarred ? (due(jarred, this.today) ? "Let them out" : "The lid") : null;
  }

  use(now: number): boolean {
    const { host } = this.l, label = this.label();
    if (label === null) return false;
    if (label === "Take them along") {
      host.send({ k: "past", x: host.me.x, y: host.me.y, a: Past.Take, to: this.someone! });
      return true;
    }
    if (label === "Take their sleeve") this.sleeve(now);
    else if (label === "Into the jar") {
      this.turn(Do.In, now);
      this.hand = null;
      playSfx("boing", 0.7);
      this.speak("Oh. It is bigger in here.", now + 400);
    } else if (label === "Let them out") {
      const l = this.jarred!;
      l.x = JAR.x - 2;
      l.y = JAR.y - 1;
      this.start(l, Do.Out, now);
      playSfx("land");
    } else this.lid(this.jarred!, now);
    return true;
  }

  drop(): boolean {
    if (this.hand !== 0) return false;
    this.leaveIt(this.x, this.y, performance.now());
    this.speak("I shall just… stay here, then.", performance.now());
    return true;
  }

  private speak(text: string, now: number, ms = 3000): void {
    this.line = { text, until: now + ms };
  }

  private sleeve(now: number): void {
    const { host } = this.l, l = this.who!, slept = this.what === Do.Sleep;
    const go = (word: number) => () => {
      l.word = word;
      this.keep();
      this.hand = 0;
      this.turn(Do.Follow, performance.now());
      this.speak(["Then I am not too late!", "Good. I did wonder.", "May I? Really?"][word]!, performance.now());
      host.toast("They come along, by the sleeve. There is a jar for this outside Eientei, in the south-east. Shift+X lets go of them.", 6800);
    };
    this.dir = toward(host.me.x - this.x, host.me.y - this.y);
    if (l.word >= 0) return go(l.word)();
    host.dialogue(`${host.myName()}, ${l.year}`, slept ? "“…nine… eight…” They sit up, and straighten the hat. “Did I miss it? Is it over? …Is it good, at least? The new one?”" : "They look at you for a while. They look at your hat, and then at their own. “Oh,” they say. “It worked.” And then: “Is it good? The new one?”",
      ANSWERS.map((prompt, i) => ({ prompt, answer: "", onSelect: go(i) })));
    playSfx("talk");
    this.since = now;
  }

  private lid(l: Left, now: number): void {
    const { host } = this.l, { month, day } = this.today;
    host.dialogue("A jar with a lid on it", `“${l.year}”, it says on the paper. It is warm on one side. Somebody inside is humming, and stops.`, [
      { prompt: "Lift the lid a little", answer: "", onSelect: () => {
        l.looked++;
        this.keep();
        this.peek = performance.now();
        playSfx("headbutt", 0.6);
        const date = month === 1 && day <= 3 ? `the ${["FIRST", "SECOND", "THIRD"][day - 1]} of JANUARY` : MONTHS[month - 1]!;
        window.setTimeout(() => host.toast(`A hand comes out and shuts it on your fingers. “It is ${date}.”`, 5600), 500);
      } },
      { prompt: "Copy what it says on the lid", answer: "", onSelect: () => {
        void handOver(linkTo("jar", packed(l)));
        host.toast("A link, in your clipboard. Browsers forget things. If this one does, open it, and they are back in the jar.", 6400);
      } },
    ]);
    this.since = now;
  }

  // ── What we are told ──

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    if (ev.a === Past.Take) {
      if (!this.who || this.what >= Do.Follow) return;
      this.hand = ev.id;
      this.turn(Do.Follow, now);
      host.toast(`${host.nameOf(ev.id) ?? "Somebody"} has taken last year's you by the sleeve, and is off with them.`, 5200);
    } else if (ev.id === host.myId()) return;
    else if (ev.a === Past.Gone) this.others.delete(ev.id);
    else {
      const o = this.others.get(ev.id);
      if (o) {
        if (o.what !== ev.to) o.at = now;
        Object.assign(o, { tx: ev.x, ty: ev.y, what: ev.to ?? 0, look: ev.skin });
      } else this.others.set(ev.id, { look: ev.skin, x: ev.x, y: ev.y, tx: ev.x, ty: ev.y, what: ev.to ?? 0, at: now });
      this.news.set(ev.id, now);
    }
  }

  private readonly news = new Map<number, number>();

  forget(): void {
    this.others.clear();
    this.told.what = -1;
  }

  /** Only if there is somebody to see them. */
  private tell(now: number): void {
    const { host } = this.l;
    if (now - this.told.at < TELL_MS) return;
    if (!this.who) {
      if (this.told.what < 0) return;
      host.send({ k: "past", x: host.me.x, y: host.me.y, a: Past.Gone });
      this.told.what = -1;
      return;
    }
    const still = Math.hypot(this.x - this.told.x, this.y - this.told.y) < 0.2 && this.what === this.told.what;
    if ((still && now - this.told.at < FORGET_MS / 3) || ![...host.entities().values()].some((e) => !e.isNpc && Math.hypot(e.x - this.x, e.y - this.y) < 26)) return;
    this.told = { at: now, x: this.x, y: this.y, what: this.what };
    host.send({ k: "past", x: host.me.x, y: host.me.y, a: Past.At, tx: Math.round(this.x * 10) / 10, ty: Math.round(this.y * 10) / 10, to: this.what });
  }

  tick(now: number, outdoors: boolean): void {
    if (Math.abs(turnOfYear() - Date.now()) < 20_000) this.watch(now, outdoors);
    if (!outdoors) {
      if (this.who && this.what === Do.Follow) this.leaveIt(this.x, this.y, now);
      return;
    }
    if (!this.who) this.meet(now, outdoors);
    else this.live(now);
    this.tell(now);
    for (const [id, o] of this.others) {
      if (now - (this.news.get(id) ?? 0) > FORGET_MS) this.others.delete(id);
      o.x += (o.tx - o.x) * 0.12;
      o.y += (o.ty - o.y) * 0.12;
    }
  }

  private live(now: number): void {
    const { host } = this.l, l = this.who!, ms = now - this.since;
    switch (this.what) {
      case Do.Follow: {
        const lead = this.hand === 0 ? host.me : this.hand !== null ? host.entities().get(this.hand) : null;
        const dx = (lead?.x ?? 0) - this.x, dy = (lead?.y ?? 0) - this.y, d = Math.hypot(dx, dy);
        if (!lead || d > LOST) return this.leaveIt(this.x, this.y, now);
        this.moving = d > BEHIND + 0.04;
        if (this.moving) {
          const step = (d - BEHIND) * 0.16;
          this.x += (dx / d) * step;
          this.y += (dy / d) * step;
          this.dir = toward(dx, dy);
        }
        if (now > this.said) {
          this.said = now + 7500;
          this.speak(pick(ALONG), now);
        }
        // Whoever else has them can only take them for a walk
        if (this.hand !== 0 && ms > 40_000) this.leaveIt(this.x, this.y, now);
        return;
      }
      case Do.In:
        if (ms < 1500) return;
        l.jar = true;
        l.x = JAR.x;
        l.y = JAR.y;
        this.keep();
        this.who = null;
        this.turn(Do.Count, now);
        playSfx("stamp");
        host.note("past");
        host.toast(`The lid is on. They will keep. See you on 31 December ${l.year + 1}.`, 6800);
        return;
      case Do.Out:
        if (ms < 1100) return;
        this.turn(l.code ? Do.Show : Do.Report, now);
        this.write(l);
        return;
      case Do.Show:
        if (ms < LETTER_SEC * 1000 + 2600) return;
        this.x = l.x;
        this.y = l.y;
        this.turn(Do.Report, now);
        return;
      case Do.Report:
        this.dir = toward(host.me.x - this.x, host.me.y - this.y);
        if (ms < this.report.length * LINE_MS) {
          this.speak(this.report[Math.floor(ms / LINE_MS)]!, now, 200);
          return;
        }
        this.turn(Do.Bow, now);
        return;
      case Do.Bow:
        if (ms < 2600) return;
        this.all = this.all.filter((o) => o !== l);
        this.keep();
        this.who = null;
        this.turn(Do.Count, now);
        this.l.addFx(900, now, (u, _sec, put) => {
          for (let i = 0; i < 8; i++) put(this.mote, l.x + Math.cos(i * 0.8) * u * 1.2, l.y, 14 + u * 40 + i * 3, 4, 4, 0, 1 - u);
        });
        host.toast(`And with that it is no longer ${l.year} anywhere.`, 5600);
        return;
      default:
        if (Math.random() < 0.004 && this.close) this.dir = toward(host.me.x - this.x, host.me.y - this.y);
    }
  }

  private write(l: Left): void {
    const times = l.looked === 1 ? "once" : l.looked === 2 ? "twice" : `${l.looked} times`;
    this.report = [
      l.looked === 0 ? "You never looked. Not once. I did not mind. I minded a little." : `You looked ${times}. I counted. There is not a lot else to do in there.`,
      ...(l.word >= 0 ? [RECALLED[l.word]!] : []),
      ...(l.beside ? [`${l.beside} was standing next to me. Are they well?`] : []),
      "Well then. I believe that it is your turn to count.",
    ];
  }

  // ── Pictures ──

  private pic(key: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let p = this.pics.get(key);
    if (!p) this.pics.set(key, (p = this.l.art(w, h, draw)));
    return p;
  }

  private get mote(): SpriteRef {
    return this.pic("mote", 4, 4, (box) => box(0, 0, 4, 4, "#f0dfb4"));
  }

  /** As tall as somebody's shoulder, brown glaze run down one side, and a strip of paper. */
  private get jar(): SpriteRef {
    return this.pic("jar", 40, 40, (box) => {
      const ink = "#2a1712";
      const rows = [[8, 24], [7, 26], [5, 30], [3, 34], [2, 36], [1, 38], [0, 40], [0, 40], [0, 40], [0, 40], [1, 38], [1, 38], [2, 36], [3, 34], [4, 32], [6, 28], [8, 24]] as const;
      rows.forEach(([x, w], i) => box(x, 4 + i * 2, w, 2, ink));
      rows.forEach(([x, w], i) => {
        if (i === rows.length - 1) return;
        box(x + 1, 4 + i * 2, w - 2, 2, i > 10 ? "#6b3e2a" : "#7f4a30");
        box(x + 3, 4 + i * 2, 5, 2, i > 10 ? "#8a5638" : "#a96a44");
        box(x + w - 6, 4 + i * 2, 5, 2, "#532d20");
      });
      box(8, 4, 24, 3, "#4a281d");
      for (const [x, h] of [[12, 9], [15, 14], [18, 7], [26, 12], [29, 6]] as const) box(x, 7, 3, h, "#3c2a1e");
      box(4, 11, 2, 9, "#d59a6c");
      box(15, 14, 11, 17, ink);
      box(16, 15, 9, 15, "#f1e6c8");
      box(18, 17, 5, 1, "#8e2a2a");
      box(20, 17, 1, 9, "#8e2a2a");
      box(18, 21, 5, 1, "#8e2a2a");
      box(18, 26, 5, 1, "#8e2a2a");
    });
  }

  private get cover(): SpriteRef {
    return this.pic("cover", 32, 9, (box) => {
      box(0, 3, 32, 6, "#2a1712");
      box(1, 4, 30, 3, "#c79a63");
      box(1, 7, 30, 1, "#8f6538");
      box(11, 0, 10, 4, "#2a1712");
      box(12, 1, 8, 2, "#dcb47c");
      for (const x of [7, 16, 25]) box(x, 4, 1, 3, "#a87b48");
    });
  }

  private get handPic(): SpriteRef {
    return this.pic("hand", 9, 11, (box) => {
      box(1, 0, 7, 7, "#3a2a24");
      box(2, 1, 5, 5, "#e4cfae");
      box(2, 6, 5, 5, "#6a5f55");
    });
  }

  private get hat(): SpriteRef {
    return this.pic("hat", 13, 15, (box) => {
      for (let i = 0; i < 7; i++) {
        box(6 - Math.ceil(i * 0.9), 1 + i * 2, 1 + Math.ceil(i * 0.9) * 2, 2, "#2a1712");
        if (i > 0) box(7 - Math.ceil(i * 0.9), 1 + i * 2, Math.max(1, Math.ceil(i * 0.9) * 2 - 1), 2, i % 2 ? "#cf4b4b" : "#f3e3b2");
      }
      box(5, 0, 3, 3, "#f4c84a");
    });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l, { me } = host;
    if (host.room() !== "outside") return;
    const day = feastDay();
    if ((this.all.length > 0 || day !== null) && Math.hypot(me.x - JAR.x, me.y - JAR.y) < 24) this.drawJar(now);
    if (this.who && Math.hypot(me.x - this.x, me.y - this.y) < 24) this.drawMine(now);
    for (const [id, o] of this.others) if (Math.hypot(me.x - o.x, me.y - o.y) < 24) this.drawTheirs(id, o, now);
  }

  private drawJar(now: number): void {
    const { jarred } = this, ready = jarred !== null && due(jarred, this.today);
    const ms = now - this.peek, u = ms < 1500 ? Math.sin(Math.min(1, ms / 1500) * Math.PI) : 0, open = this.what === Do.In || this.what === Do.Out ? Math.max(0, 1 - (now - this.since) / 1400) : 0;
    const shake = ready && now % 2600 < 500 ? Math.sin(now * 0.07) * 0.05 : 0, aside = this.who && !jarred ? 1 : 0;
    this.solids.push({ ref: this.jar, x: JAR.x, y: JAR.y, z: 20, w: 40, h: 40, rot: shake });
    // While it is empty the lid leans against it
    if (aside && open === 0 && this.what < Do.In) this.solids.push({ ref: this.cover, x: JAR.x + 0.72, y: JAR.y + 0.05, z: 13, w: 30, h: 8, rot: 1.1, bare: true });
    else this.solids.push({ ref: this.cover, x: JAR.x + open * 0.5, y: JAR.y - 0.01, z: 39 + u * 9 + open * 16 + Math.abs(shake) * 40, w: 32, h: 9, rot: u * 0.28 + open * 0.7, bare: true });
    if (u > 0.2) this.solids.push({ ref: this.handPic, x: JAR.x - 0.28, y: JAR.y - 0.02, z: 36 + u * 8, w: 9, h: 11, rot: 0.2, bare: true });
  }

  private counts(ms: number): string | null {
    const s = Math.floor(ms / 1000);
    return s < LETTER_SEC ? `${NUMBERS[LETTER_SEC - s]}!` : s < LETTER_SEC + 2 ? "HAPPY NEW YEAR!" : null;
  }

  private drawMine(now: number): void {
    const l = this.who!, ms = now - this.since, look = this.letter?.skin ?? this.l.host.mySkin();
    let { x, y, dir } = this, z = 0, rot = 0, moving = this.moving, words = now < this.line.until && this.line.until - now < 4000 ? this.line.text : null, alpha = 1;
    if (this.what === Do.Sleep) return this.sleeper(look, x, y, now);
    if (this.what === Do.Count || this.what === Do.Show) {
      const t = this.what === Do.Count ? ms % ROUND_MS : ms, p = this.letter ? letterAt(this.letter, t) : { x: 0, y: 0, z: 0 }, q = this.letter ? letterAt(this.letter, t + 120) : p;
      // They come back to the beginning on foot
      const back = t > LETTER_SEC * 1000 + 5200 ? Math.max(0, 1 - (t - LETTER_SEC * 1000 - 5200) / 1500) : 1;
      if (this.l.host.grid.isWalkable(Math.round(x + p.x * back), Math.round(y + p.y * back))) {
        x += p.x * back;
        y += p.y * back;
      }
      moving = Math.hypot(q.x - p.x, q.y - p.y) > 0.02 || (back < 1 && back > 0 && Math.hypot(p.x, p.y) > 0.3);
      if (moving) dir = back < 1 ? toward(-p.x, -p.y) : toward(q.x - p.x, q.y - p.y);
      z = p.z * (t < LETTER_SEC * 1000 ? 1 : 0);
      const cheer = t - LETTER_SEC * 1000;
      if (cheer > 0 && cheer < 2000) z = Math.abs(Math.sin(cheer * 0.008)) * 11;
      else if (cheer > 2000 && cheer < 5200) dir = [Dir.Left, Dir.Down, Dir.Right, Dir.Down][Math.floor((cheer - 2000) / 800)]!;
      const act = this.letter?.acts.find((a) => a.kind === ActKind.Say && t >= a.at * 100 && t < a.at * 100 + 1700);
      words ??= act?.text ?? this.counts(t) ?? (cheer > 3000 && cheer < 5400 ? ANYBODY[Math.floor(ms / ROUND_MS) % ANYBODY.length]! : null);
    } else if (this.what === Do.In || this.what === Do.Out) {
      const u = Math.min(1, ms / 1000), k = this.what === Do.In ? u : 1 - u;
      x += (JAR.x - x) * k;
      y += (JAR.y - y) * k;
      z = Math.sin(k * Math.PI) * 44 + k * 26;
      rot = (this.what === Do.In ? 1 : -1) * Math.sin(k * Math.PI) * 0.5;
      if (k >= 1) return;
    } else if (this.what === Do.Bow) {
      rot = Math.sin(Math.min(1, ms / 1500) * Math.PI) * 0.5;
      alpha = 1 - Math.max(0, (ms - 1500) / 1100);
    }
    standBygone(this.l, look, x, y, z, dir, stride(now, moving), rot, alpha);
    if (!l.code || this.what >= Do.Out) this.l.board(this.hat, x + Math.sin(rot) * 0.9, y - 0.02, z + 36 - Math.abs(rot) * 9, 13, 15, rot + 0.16, alpha);
    if (words && Math.hypot(x - this.l.host.me.x, y - this.l.host.me.y) < 11) this.l.words(words, x, y, z + 46);
  }

  /** On their side, with a hat on, and a long way to go until midnight. */
  private sleeper(look: number, x: number, y: number, now: number): void {
    const breath = Math.sin(now * 0.0021);
    standBygone(this.l, look, x, y, -8 + breath * 0.7, Dir.Down, 1, -Math.PI / 2);
    this.l.board(this.hat, x - 0.72, y - 0.02, 10 + breath * 0.6, 13, 15, -1.1);
    const u = (now % 3400) / 3400;
    if (Math.hypot(x - this.l.host.me.x, y - this.l.host.me.y) < 9 && u < 0.75) this.l.words(["…nine…", "…eight…", "…nine…", "z z z"][Math.floor(now / 3400) % 4]!, x, y, 26 + u * 6);
  }

  private drawTheirs(id: number, o: Theirs, now: number): void {
    const { host } = this.l;
    if (o.what === Do.Sleep) return this.sleeper(o.look, o.x, o.y, now);
    if (o.what === Do.In) return;
    const moving = Math.hypot(o.tx - o.x, o.ty - o.y) > 0.12, t = (now - o.at) % ROUND_MS;
    standBygone(this.l, o.look, o.x, o.y, o.what === Do.Count && t > LETTER_SEC * 1000 && t < LETTER_SEC * 1000 + 2000 ? Math.abs(Math.sin(t * 0.008)) * 11 : 0, moving ? toward(o.tx - o.x, o.ty - o.y) : Dir.Down, stride(now, moving));
    if (Math.hypot(o.x - host.me.x, o.y - host.me.y) > 8) return;
    const said = o.what === Do.Count ? this.counts(t) : null;
    this.l.words(said ?? `${host.nameOf(id) ?? "Somebody"}, last year`, o.x, o.y, 46);
  }
}
