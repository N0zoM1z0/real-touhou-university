/** Satori by the hot spring, and what people nearly said (`shared/satori.ts`). */
import { Dir } from "../shared/protocol";
import { HEAD } from "../shared/queue";
import { ASK_REACH, Mind, READS, SATORI, thoughtOf } from "../shared/satori";
import { Season, seasonNow } from "../shared/season";
import type { ToyEvent } from "../shared/toys";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const SHEET = "characters/satori.png";
const SHOWN_MS = 5200;
/** Deleting goes a letter at a time. */
const PAUSE_MS = 650;

/** Residents have not been asked. They do not type. */
const THOUGHTS: Record<string, string> = {
  reimu: "Is that five yen on the ground? It is. It is a leaf.", marisa: "I will bring it back. When I am dead. As I said.", cirno: "Nine.", sakuya: "Nobody has noticed that it is still yesterday.",
  aya: "“LOCAL STUDENT STANDS NEAR READER OF MINDS.” That will do.", youmu: "It is only a mist. It is only a mist. It is a GHOST. No. Mist.", yuyuko: "What does a third eye taste of?", alice: "Shanghai is thinking about me. I can feel the string.",
  patchouli: "Outdoors is just a badly shelved room.", remilia: "I must look taller from this side.", flandre: "I wonder where her eye is. EVERYBODY has an eye.", yuuka: "Left foot. Right foot. They always look round at the left foot.", meiling: "Awake. Awake. Awake. Zzz. Awake.",
  sanae: "Would it be rude to ask her for the exam questions?", nitori: "It is wireless. It has to be wireless. How is it WIRELESS?", mystia: "Is she going to order, or only think about it?", mokou: "I left the kettle on. In 1290.",
  kaguya: "I am thinking of nothing. I have had years of practice.", eirin: "How interesting. Do not think about the dose.", reisen: "She must not find out. She must not find out. Oh no.", keine: "Page forty has a mistake in it, and nobody has written to me.",
  suwako: "Ribbit. (That is all there is in here.)", yukari: "Seventeen. Seventeen. Seventeen.", ran: "The square root of my salary is my salary.", chen: "A BUTTERFLY. What? Yes. Listening. BUTTERFLY.",
  akyuu: "I shall remember this. That is rather the trouble.", kosuzu: "There is writing on her sleeves. I want to read the sleeves.", rinnosuke: "Its name is “third eye”. Its use is “being embarrassed”.", suika: "I have not lost count. I have lost the cups.",
};
const PASSING = "I hope it does not show that I am thinking.";
const HELLO = ["You are wondering who I am. Satori. Yes, with an i.", "You were going to say hello. Hello.", "No, it does not hurt. That was your next question.", "There is somebody next to you whom I cannot read. That is how I know who it is."];
const AFTER = ["You were right not to say it.", "You SHOULD have said it.", "I liked the first version better.", "It is quite all right. Everybody nearly says that.", "You can delete it there. Not here."];
const ALONE = ["It is quiet up here. Nobody thinks loudly before noon.", "Somebody has left a cup for my sister. I did. I always do."];

export class SatoriView implements Outing {
  readonly solids: Solid[] = [];
  private readonly open = new Set<number>();
  private readonly shown = new Map<number, { text: string; until: number }>();
  private line = { text: "", until: 0, next: 0 };
  private overheard = 0;
  private lastId = 0;
  private noted = false;
  private readonly pics = new Map<string, SpriteRef>();
  /** Only while we have said yes. */
  private ear: AbortController | null = null;
  /** What it said before we began to delete, and what is left of it now. */
  private run: { from: string; left: string } | null = null;
  private timer = 0;

  constructor(private readonly l: OutingLender) {}

  private far(x: number, y: number): number {
    const { host } = this.l;
    return host.room() === "outside" ? Math.hypot(x - host.me.x, y - host.me.y) : Infinity;
  }

  private send(a: Mind, list?: number[]): void {
    const { host } = this.l;
    host.send({ k: "mind", x: host.me.x, y: host.me.y, a, list });
  }

  private say(lines: readonly string[], now: number): void {
    this.line = { text: lines[Math.floor(Math.random() * lines.length)]!, until: now + 3800, next: now + 11_000 + Math.random() * 6000 };
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, id = ev.id === host.myId() ? 0 : ev.id;
    if (ev.a === Mind.Open) {
      this.open.add(id);
      if (id !== 0) return;
      this.listen();
      playSfx("spell");
      host.toast("The eye is open. Type something, and think better of it.", 4600);
    } else if (ev.a === Mind.Shut) {
      this.open.delete(id);
      if (id !== 0) return;
      this.deaf();
      host.toast("The eye is shut. What you delete is gone again.", 3600);
    } else if (ev.a === Mind.Think && ev.list) {
      this.shown.set(id, { text: String.fromCodePoint(...ev.list), until: now + SHOWN_MS });
      if (this.far(ev.x, ev.y) < 14) playSfx("talk");
      this.line.next = Math.max(this.line.next, now + 7000);
      window.setTimeout(() => this.say(AFTER, performance.now()), 1900);
      if (id !== 0 || this.noted) return;
      this.noted = true;
      host.note("mind");
    }
  }

  forget(): void {
    this.open.clear();
    this.shown.clear();
    this.deaf();
  }

  // ── What we delete ──

  private listen(): void {
    this.deaf();
    const box = document.getElementById("chat-input") as HTMLTextAreaElement | null;
    if (!box) return;
    this.ear = new AbortController();
    const { signal } = this.ear;
    let before = "";
    box.addEventListener("beforeinput", () => void (before = box.value), { signal });
    box.addEventListener("input", (e) => {
      const how = (e as InputEvent).inputType ?? "";
      // Cutting is moving, and an input method takes letters back all the time
      if (!how.startsWith("delete") || how === "deleteByCut" || how === "deleteCompositionText" || box.value.length >= before.length) return this.flush();
      this.run = { from: this.run?.from ?? before, left: box.value };
      window.clearTimeout(this.timer);
      this.timer = window.setTimeout(() => this.flush(), PAUSE_MS);
    }, { signal });
  }

  private deaf(): void {
    this.ear?.abort();
    this.ear = null;
    this.run = null;
    window.clearTimeout(this.timer);
  }

  private flush(): void {
    const r = this.run;
    this.run = null;
    window.clearTimeout(this.timer);
    if (!r || !this.open.has(0) || this.far(SATORI.x, SATORI.y) > READS) return;
    const list = thoughtOf([...taken(r.from, r.left)].map((c) => c.codePointAt(0)!));
    if (list) this.send(Mind.Think, list);
  }

  // ── Us ──

  label(): string | null {
    if (!this.l.host.free() || this.far(SATORI.x, SATORI.y) > ASK_REACH - 0.3) return null;
    return this.open.has(0) ? "Shut the eye" : "Meet her eye";
  }

  use(): boolean {
    if (!this.label()) return false;
    if (this.open.has(0)) this.send(Mind.Shut);
    else this.ask();
    return true;
  }

  private ask(): void {
    this.l.host.dialogue("Satori Komeiji", `You are thinking: *what does she want?* I read minds. I could read yours, but only if you say so.\n\nIf you do: whatever you **type in the chat box and then delete**, while you are within ${READS} steps of me, floats over your head, and **everybody nearby can read it**. So no secrets. Nothing is kept, and it ends when you walk away.`, [
      { prompt: "Go on, then. Read me", answer: "", onSelect: () => this.send(Mind.Open) },
      { prompt: "No, thank you", answer: "You had decided that before I asked. **Good.** Then I shall not. The others here never think of closing the door." },
    ]);
  }

  tick(now: number, outdoors: boolean): void {
    for (const [id, s] of this.shown) if (now > s.until) this.shown.delete(id);
    const off = outdoors ? this.far(SATORI.x, SATORI.y) : Infinity;
    if (off > 12) return;
    if (now > this.line.next) this.say(off < 5 ? HELLO : ALONE, now);
    if (now < this.overheard) return;
    this.overheard = now + 4200 + Math.random() * 3000;
    // One resident at a time, and not the same one twice
    const by = [...this.l.host.entities().values()].filter((e) => e.isNpc && Math.hypot(e.x - SATORI.x, e.y - SATORI.y) < READS && !this.shown.has(e.id));
    const e = by.find((q) => q.id > this.lastId) ?? by[0];
    if (!e) return;
    this.lastId = e.id;
    this.shown.set(e.id, { text: THOUGHTS[this.l.host.skins[e.skinIdx]?.id ?? ""] ?? PASSING, until: now + SHOWN_MS });
  }

  // ── Pictures ──

  private pic(name: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let p = this.pics.get(name);
    if (!p) this.pics.set(name, (p = this.l.art(w, h, draw)));
    return p;
  }

  private eye(): SpriteRef {
    return this.pic("eye", 15, 13, (box) => {
      box(3, 0, 9, 13, "#8f1230");
      box(1, 2, 13, 9, "#8f1230");
      box(0, 4, 15, 5, "#8f1230");
      box(3, 2, 9, 9, "#d42a4c");
      box(2, 5, 11, 3, "#fff2f0");
      box(6, 4, 3, 5, "#2a0a18");
      box(7, 5, 1, 1, "#ffffff");
    });
  }

  private dot(): SpriteRef {
    return this.pic("dot", 7, 7, (box) => {
      box(1, 0, 5, 7, "#2a2433");
      box(0, 1, 7, 5, "#2a2433");
      box(1, 1, 5, 5, "#eef4ff");
    });
  }

  private table(): SpriteRef {
    return this.pic("table", 30, 22, (box) => {
      box(0, 7, 30, 4, "#8a5a6a");
      box(1, 7, 28, 1, "#c48a9c");
      box(4, 11, 3, 11, "#5d3a48");
      box(23, 11, 3, 11, "#5d3a48");
      // Two cups. One of them has not been touched
      box(5, 2, 6, 5, "#f4eef8");
      box(11, 3, 2, 2, "#f4eef8");
      box(19, 2, 6, 5, "#bfe8cf");
      box(25, 3, 2, 2, "#bfe8cf");
      box(6, 2, 4, 1, "#a8683a");
      box(20, 2, 4, 1, "#a8683a");
    });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (this.far(SATORI.x, SATORI.y) > 24) return;
    const { x, y } = SATORI, blink = now % 5200 < 160 ? 0.15 : 1;
    this.l.standing(SHEET, x, y, 0, Dir.Down, 1, false);
    this.solids.push({ ref: this.table(), x: x - 1.15, y: y - 0.02, z: 11, w: 30, h: 22, rot: 0, bare: true });
    this.solids.push({ ref: this.eye(), x: x + 0.72, y: y - 0.05, z: 26 + Math.sin(now * 0.0019) * 3, w: 15, h: 13 * blink, rot: 0, bare: true });
    if (now < this.line.until) this.l.words(this.line.text, x, y, 38);
    for (const id of this.open) {
      const p = id === 0 ? { x: host.me.x, y: host.me.y, z: 0 } : this.l.where(id);
      if (p) this.solids.push({ ref: this.eye(), x: p.x + 0.55, y: p.y, z: p.z + 32 + Math.sin(now * 0.002 + id) * 2, w: 11, h: 9 * blink, rot: 0, bare: true });
    }
    for (const [id, s] of this.shown) {
      const p = id === 0 ? { x: host.me.x, y: host.me.y, z: 0 } : this.l.where(id);
      // A queue has only one thought, and says it aloud
      if (!p || (id !== 0 && seasonNow() === Season.NewYear && Math.abs(p.x - HEAD.x) < 3)) continue;
      this.solids.push({ ref: this.dot(), x: p.x + 0.12, y: p.y, z: p.z + 46, w: 4, h: 4, rot: 0, bare: true }, { ref: this.dot(), x: p.x + 0.02, y: p.y, z: p.z + 52, w: 7, h: 7, rot: 0, bare: true });
      this.l.words(`(${s.text})`, p.x, p.y, p.z + 56);
    }
  }
}

/** What has gone from `from`, if this much of it is left. */
export function taken(from: string, left: string): string {
  let a = 0, b = 0;
  while (a < left.length && from[a] === left[a]) a++;
  while (b < left.length - a && from[from.length - 1 - b] === left[left.length - 1 - b]) b++;
  return from.slice(a, from.length - b);
}
