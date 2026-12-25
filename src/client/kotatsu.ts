/** Nobody leaves the kotatsu (`shared/kotatsu.ts`): a quilt with heads round the edge of it, and one pair of feet too many. */
import { Crowd, KOTATSU_ID } from "../shared/carrier";
import { hash } from "../shared/field";
import { bearingOf, BOWL, DEEP, FRUIT, GAP_AT, GOES, HAUL_SEC, HERS, KOTATSU, LAND_AT, REACH, SLOTS, slotAt, Talk, TUGS, Under, unpack, WIDE } from "../shared/kotatsu";
import { festive } from "../shared/newyear";
import { Dir } from "../shared/protocol";
import { seasonNow } from "../shared/season";
import type { ToyEvent } from "../shared/toys";
import { CrowdView, cutout, type Inside } from "./crowd";
import { bearing, type OutingLender, type Unit } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import { five, tone } from "./tones";

/** Whoever has nothing of their own to say says one of the last. */
const LINES: Record<Talk, Record<string, readonly string[]>> = {
  [Talk.Bowl]: { chen: ["The mandarins! There!", "I can SMELL them."], reimu: ["Those mandarins are free. Go.", "Lean. LEAN. They are right there."], marisa: ["I will only borrow the mandarins."], patchouli: ["Fruit. Six steps. Out of the question.", "I shall read. You lean."], "": ["Could somebody pass the mandarins?", "Just a bit further…"] },
  [Talk.Else]: { chen: ["There is a sunny patch over there!", "This way! No reason!"], reimu: ["My donation box is that way.", "A bit to the left. I can feel a draught."], "": ["Let us see what is over there.", "I have never been there lying down."] },
  [Talk.Agree]: { chen: ["Shuffle! Shuffle!"], reimu: ["Oh, all right. That way, then."], "": ["Fine. But I am not getting up."] },
  [Talk.Kicked]: { chen: ["Mrow! That was my TAIL.", "Those are my feet!"], reimu: ["That is MY foot.", "Kick me again and you owe me five yen."], patchouli: ["That was a bookmark."], "": ["Ow. Those are mine.", "Not those feet. Further."] },
  [Talk.Cold]: { chen: ["COLD! Cold cold cold!"], patchouli: ["I am standing. Why am I standing?"], marisa: ["Hey! I was borrowing that!"], reimu: ["Five minutes. I was gone for NO minutes."], "": ["It is so much colder out here.", "That was my place."] },
  [Talk.Bus]: { chen: ["BUS!"], reimu: ["Road. ROAD. Everybody, feet!"], "": ["Is that a bus?", "Faster!"] },
  [Talk.NotYet]: { "": ["Not yet."] },
  [Talk.Home]: { chen: ["Home, please."], "": ["It knows the way. I think."] },
  [Talk.Called]: { reimu: ["Somebody is at the shrine. …FINE."], "": ["I have to go. I do not want to go."] },
  [Talk.Fed]: { chen: ["Nyaa… ♪", "Again! Again!"], reimu: ["You missed a white bit.", "Mm. Next."], "": ["Aaah.", "This one has a pip."] },
};
const DOWN = ["Aaaaaaa", "Is this STILL the way?", "Hold on to the table!", "Hot tea! HOT TEA!"];
const LANDED = ["Did anybody get up? No? Good.", "It is warm. I do not ask.", "Are we there?", "Nobody has spilt anything."];
const NO = ["Your legs have been asked, and have declined.", "The quilt has hold of your ankles. Gently.", "Your legs say: five more minutes."];

const INK = "#2a1a22";
const SLIDE_MS = 420;
/** Pixels to a tile of quilt. */
const PX = 32;
/** How much of its depth one sees from up here. */
const FLAT = 0.68;
const SPAN = 112;

interface Sitting {
  since: number;
  tugAt: number;
  tugs: number;
  kickAt: number;
  fedAt: number;
}

export class KotatsuView extends CrowdView {
  protected readonly enter = "Get under the quilt";
  protected readonly key = "Kick";
  protected readonly intro = "It is warm. Lean with the direction keys: where two of you lean, the table goes. X stretches your legs. Shift+X gets you out, but why would you?";
  private angle = 0;
  private readonly sitting = new Map<number, Sitting>();
  /** The last thing each of them has said about all this. */
  private readonly spoken = new Map<number, string>();
  private haul = new Map<number, { who: number; at: number }>();
  private springAt = -Infinity;
  private gapAt = -Infinity;
  private landAt = -Infinity;
  private feltAt = -Infinity;
  private bowlAt = -Infinity;
  private pulledAt = -Infinity;
  private drawAt = 0;
  private step = 0;
  private lean = 1;
  private readonly pics = new Map<string, SpriteRef>();

  constructor(l: OutingLender) {
    super(l, "kotatsu", KOTATSU_ID, KOTATSU);
  }

  private get state() {
    return this.running && this.gauge > 0 ? unpack(this.gauge) : { turn: 0, bowl: BOWL, peel: 0, feet: true };
  }

  protected reach(): number {
    return REACH - 0.4;
  }

  private who(id: number): Sitting {
    let s = this.sitting.get(id);
    if (!s) this.sitting.set(id, (s = { since: -Infinity, tugAt: -Infinity, tugs: 0, kickAt: -Infinity, fedAt: -Infinity }));
    return s;
  }

  private near(): boolean {
    const { host } = this.l;
    return host.room() === "outside" && Math.hypot(host.me.x - this.x, host.me.y - this.y) < 15;
  }

  // ── What we are told ──

  override on(ev: ToyEvent, now: number): void {
    super.on(ev, now);
    const id = ev.id === this.l.host.myId() ? 0 : ev.id;
    if (ev.a === Crowd.Out) this.gone(id, now);
    if (ev.a !== Crowd.Say) return;
    const e = this.l.host.entities().get(ev.id), by = LINES[(ev.to ?? 0) as Talk];
    if (!e || !by) return;
    const all = by[this.l.host.skins[e.skinIdx]?.id ?? ""] ?? by[""] ?? [];
    e.chatText = all[Math.floor(now / 1700) % all.length] ?? "…";
    e.chatUntil = now + 2500;
    this.spoken.set(ev.id, e.chatText);
  }

  private gone(id: number, now: number): void {
    this.sitting.delete(id);
    for (const [k, h] of this.haul) if (h.who === id) this.haul.delete(k);
    if (this.near()) this.pop(now);
  }

  private pop(now: number): void {
    playSfx("boing", 0.7);
    tone(five(7, 330), five(10, 330), 0.09, 0.14);
    this.lean = 1.12;
    this.feltAt = now;
  }

  protected override joined(id: number, now: number): void {
    this.who(id).since = now;
    this.feltAt = now;
    if (this.near() && now - this.landAt > 2500) playSfx("step");
  }

  protected override acted(what: number, ev: ToyEvent, _near: boolean, now: number): void {
    const { host } = this.l, id = ev.id === host.myId() ? 0 : ev.id, close = this.near(), n = ev.tx ?? 0;
    switch (what as Under) {
      case Under.Kick: {
        this.who(id).kickAt = this.feltAt = now;
        if (close) playSfx("step", 0.8);
        if (id !== 0) return;
        if (n < 0) host.toast("You stretch your legs as far as they go. There is nobody there. Yet.", 2600);
        else if (!ev.ty) host.toast("Your foot has met somebody. A little further, perhaps.", 2400);
        return;
      }
      case Under.Tug: {
        const s = this.who(id);
        s.tugAt = now;
        s.tugs = n;
        if (close) {
          tone(110 + n * 24, 210 + n * 40, 0.16, 0.12, "triangle");
          tone(260 + n * 30, 90, 0.2, 0.1, "triangle", 0.26);
        }
        if (id === 0) host.toast(n >= TUGS ? "You are out. Your legs are yours again, and cold." : `${NO[(n - 1) % NO.length]!} ${n === 1 ? "Keep trying." : ""}`.trim(), 2400);
        return;
      }
      case Under.Haul:
        this.haul.set(id, { who: n === host.myId() ? 0 : n, at: now });
        if (close) tone(120, 320, HAUL_SEC, 0.1, "triangle");
        if (n === host.myId()) host.toast(`${id ? (host.nameOf(ev.id) ?? "Somebody") : "You"} has you by the arms!`, 2200);
        return;
      case Under.Bowl:
        this.bowlAt = now;
        if (!close) return;
        for (const i of [0, 2, 4, 7]) tone(five(i, 392), five(i, 392), 0.16, 0.12, "triangle", i * 0.055);
        if (!this.aboard) return;
        this.l.celebrate();
        host.toast("Mandarins! Now somebody has to peel. X.", 3600);
        return;
      case Under.Peel:
        return this.peeled(id, n === host.myId() ? 0 : n, ev.ty ?? 0, close, now);
      case Under.Spring:
        this.springAt = now;
        if (close) tone(180, 90, 0.5, 0.1, "sine");
        if (this.aboard) host.toast(id === 0 && ev.id !== 0 ? "Those feet are nobody's. Nobody has moved." : "Something under the table has turned over.", 3400);
        return;
      case Under.Gap:
        this.gapAt = now;
        if (close) {
          playSfx("gap");
          tone(520, 70, 1.3, 0.12, "sine");
        }
        return;
      case Under.Land:
        return this.landed(ev, now);
    }
  }

  private peeled(by: number, to: number, n: number, close: boolean, now: number): void {
    const { host } = this.l;
    if (close) playSfx(to >= 0 ? "crunch" : "step", 0.5);
    this.shreds(now);
    if (to < 0) return;
    this.who(to).fedAt = now;
    if (to === 0) host.toast(by === 0 ? "You have peeled it, and there is nobody to stop you. It is yours." : "Somebody puts a mandarin in your mouth. You did not have to move.", 2600);
    if (n < FRUIT * GOES || by !== 0) return;
    host.note("peeled");
    if (to !== 0) host.toast("All five are gone. Everybody has had one, except whoever peeled.", 4200);
  }

  private landed(ev: ToyEvent, now: number): void {
    const { host } = this.l, x = ev.tx ?? ev.x, y = ev.ty ?? ev.y;
    if (Math.hypot(this.x - x, this.y - y) < 0.5 && now - this.landAt < 3000) return;
    this.x = x;
    this.y = y;
    this.heard = { x, y, at: now };
    this.vx = this.vy = 0;
    this.landAt = now;
    if (this.aboard) {
      const s = this.seat(0);
      host.elsewhere(Math.round(s.x), Math.round(s.y));
      host.note("tablegap");
      host.toast("You are somewhere else, and so is the table. Nobody has got up.", 4600);
    }
    if (!this.near() && !this.aboard) return;
    window.setTimeout(() => {
      playSfx("land");
      host.shake(this.aboard ? 8 : 4, 380);
      this.dust(performance.now());
    }, 330);
  }

  protected override over(): void {
    this.sitting.clear();
    this.spoken.clear();
    this.haul.clear();
    this.springAt = this.gapAt = -Infinity;
  }

  // ── Us ──

  /** What is nearest to us of all that is round the edge of it. */
  private at(): { slot: number; id: number | null } | null {
    const { host } = this.l;
    if (!festive(seasonNow()) || !host.free() || host.carried() || Math.hypot(host.me.x - this.x, host.me.y - this.y) > this.reach()) return null;
    let slot = 0, d = Infinity;
    for (let i = 0; i < SLOTS; i++) {
      const s = slotAt(i, this.angle), taken = i === HERS || [...this.riders.values()].some((r) => r.place === i);
      // There is always room, unless one is right on top of somebody
      const e = Math.hypot(this.x + s.x - host.me.x, this.y + s.y - host.me.y), at = taken && e > 0.8 ? e + 9 : e;
      if ((i === HERS && !this.state.feet) || at >= d) continue;
      d = at;
      slot = i;
    }
    for (const [id, r] of this.riders) if (r.place === slot) return { slot, id };
    return { slot, id: null };
  }

  private get asleep(): boolean {
    return performance.now() - this.springAt > (LAND_AT + 1.4) * 1000;
  }

  override label(): string | null {
    if (this.aboard) return !this.asleep ? null : this.state.peel > 0 ? "Peel" : "Kick";
    const a = this.asleep ? this.at() : null;
    if (!a) return null;
    if (a.slot === HERS) return "Whose feet?";
    return a.id === null ? this.enter : `Pull ${this.name(a.id)} out`;
  }

  private name(id: number): string {
    return (this.l.host.nameOf(id) ?? "them").split(" ").pop()!.slice(0, 12);
  }

  override use(now: number): boolean {
    if (this.aboard) return super.use(now);
    const a = this.at(), { host } = this.l;
    if (!a) return false;
    if (a.id === null && a.slot !== HERS) return super.use(now);
    if (now - this.pulledAt < 500) return true;
    this.pulledAt = now;
    host.send({ k: "kotatsu", x: host.me.x, y: host.me.y, a: Crowd.Act, to: a.slot === HERS ? Under.Kick : Under.Haul, tx: a.id ?? 0 });
    return true;
  }

  protected status(): string {
    const l = this.state, n = this.riders.size;
    if (!this.asleep && this.landAt < this.springAt) return "Is it spring?";
    if (l.peel > 0) return `${FRUIT - Math.floor((l.peel - 1) / GOES)} mandarins · Somebody has to peel`;
    if (window.innerWidth < 700) return `Mandarins ${bearing(l.bowl.x - this.x, l.bowl.y - this.y)}`;
    return `${n === 1 ? "1 head" : `${n} heads`}, ${n + (l.feet ? 1 : 0)} pairs of feet · Mandarins ${bearing(l.bowl.x - this.x, l.bowl.y - this.y)}`;
  }

  protected height(): number {
    return -9;
  }

  override seat(id: number): { x: number; y: number; up: number } {
    const i = this.riders.get(id)?.place ?? 0, s = slotAt(i, this.angle);
    return { x: this.x + s.x, y: this.y + s.y, up: 0 };
  }

  gaze(): { x: number; y: number } | null {
    // On a phone what it says is written across the middle, and the table had better be above it
    return this.aboard && this.running ? { x: this.x, y: this.y - (window.innerWidth < 700 ? 1.6 : 0) } : null;
  }

  occupied(): boolean {
    return this.aboard;
  }

  /** With one's legs in there, whatever is on the neighbour's back can wait. */
  urgent(): boolean {
    return this.aboard;
  }

  unit(): Unit | null {
    if (!this.running) return null;
    const n = this.riders.size;
    return { name: "kotatsu", text: `${n} inside, ${(n + (this.state.feet ? 1 : 0)) * 2} feet, nobody leaving` };
  }

  ails(id: number): readonly string[] {
    return this.inside(id) ? ["under the quilt", "legs do not respond"] : [];
  }

  // ── Pictures ──

  private pic(name: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let p = this.pics.get(name);
    if (!p) {
      if (this.pics.size > 90) this.pics.clear();
      this.pics.set(name, (p = this.l.art(w, h, draw)));
    }
    return p;
  }

  /** Where in the table a pixel of it is, once it has been turned. */
  private static within(px: number, py: number, w: number, h: number, k: number, turn: number): { a: number; b: number; th: number } {
    const u = (px + 0.5 - w / 2) / PX, v = (h / 2 - py - 0.5) / (PX * k), c = Math.cos(turn), s = Math.sin(turn);
    return { a: u * c + v * s, b: v * c - u * s, th: Math.atan2(v, u) };
  }

  /** The quilt with nobody in it, or only what of it is higher up (`cap`). `r` is a sixth of a quarter turn: a square looks the same after four. */
  private quilt(r: number, deep: boolean, cap = false): SpriteRef {
    const k = deep ? 1 : FLAT, h = Math.round(SPAN * k);
    return this.pic(`quilt${r}:${deep}:${cap}`, SPAN, h, (box) => {
      const turn = (r / 6) * (Math.PI / 2);
      const edge = (px: number, py: number) => {
        const p = KotatsuView.within(px, py, SPAN, h, k, turn);
        return ((Math.abs(p.a) ** 3 + Math.abs(p.b) ** 3) ** (1 / 3)) / (1.36 + 0.045 * Math.sin(p.th * 11) + 0.02 * Math.sin(p.th * 23));
      };
      for (let y = 0; y < h; y++) for (let x = 0; x < SPAN; x++) {
        const e = edge(x, y);
        if (e > 1.04) continue;
        if (e > 0.985 && !cap) {
          box(x, y, 1, 1, INK);
          continue;
        }
        const { a, b, th } = KotatsuView.within(x, y, SPAN, h, k, turn), fold = Math.sin(th * 11 + 0.8), low = e > 0.62;
        const band = !cap && e > 0.86 && e < 0.92, seam = Math.abs(((a * 2.6 + 50) % 1) - 0.5) > 0.44 || Math.abs(((b * 2.6 + 50) % 1) - 0.5) > 0.44;
        const odd = (Math.floor(a * 2.6 + 50) + Math.floor(b * 2.6 + 50)) & 1;
        const lit = y / h < 0.5 ? 1 : 0, shade = low ? (fold > 0.45 ? 1 : fold < -0.55 ? -1 : 0) : 0;
        const [d, m, l] = band ? ["#d8bd84", "#f0dba6", "#fff1c9"] : e >= 0.92 && !cap ? ["#2c3566", "#3a4785", "#5362a8"] : seam ? ["#c79a72", "#e3bd92", "#f4d9b4"] : odd ? ["#8f2433", "#b2303f", "#ca4a55"] : ["#75202f", "#982839", "#b23c4b"];
        box(x, y, 1, 1, shade < 0 || (low && !lit && e > 0.94) ? d! : shade > 0 || (!low && lit) ? l! : m!);
      }
    });
  }

  /** What somebody makes of it from below. */
  private lump(kind: number): SpriteRef {
    return this.pic(`lump${kind}`, 40, 26, (box) => {
      for (let y = 0; y < 26; y++) for (let x = 0; x < 40; x++) {
        const u = (x - 19.5) / 19.5, v = (y - 13) / 13, d = Math.hypot(u, v);
        if (d > 1 || (d > 0.86 && hash(x, y) > 0.6)) continue;
        const seam = (x + kind * 5) % 12 < 1 || (y + kind * 3) % 9 < 1, odd = (Math.floor((x + kind * 5) / 12) + Math.floor((y + kind * 3) / 9)) & 1;
        const up = -v * 0.8 - u * 0.35;
        const [dk, m, l] = seam ? ["#b98c66", "#ecc89e", "#ffe9c6"] : odd ? ["#7f1f2e", "#bb3645", "#de6a6e"] : ["#661a29", "#a02c3d", "#c75259"];
        box(x, y, 1, 1, up > 0.28 ? l! : up < -0.34 ? dk! : m!);
      }
    });
  }

  private board(r: number, deep: boolean): SpriteRef {
    const k = deep ? 1 : FLAT, w = 70, h = Math.round(w * k) + 5;
    return this.pic(`board${r}:${deep}`, w, h, (box) => {
      const turn = (r / 6) * (Math.PI / 2), on = (x: number, y: number) => {
        const p = KotatsuView.within(x, y, w, h - 5, k, turn);
        return Math.max(Math.abs(p.a), Math.abs(p.b)) < 0.72;
      };
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const top = y < h - 5 && on(x, y);
        if (top) {
          const p = KotatsuView.within(x, y, w, h - 5, k, turn), rim = Math.max(Math.abs(p.a), Math.abs(p.b)) > 0.65, grain = Math.sin(p.b * 26 + Math.sin(p.a * 5) * 1.5);
          const edge = !on(x - 1, y) || !on(x + 1, y) || !on(x, y - 1);
          box(x, y, 1, 1, edge ? INK : rim ? "#8a5630" : grain > 0.55 ? "#c98a50" : grain < -0.75 ? "#b27440" : "#d79a5e");
        } else for (let j = 1; j <= 5; j++) if (on(x, y - j) && y - j < h - 5) {
          box(x, y, 1, 1, j === 5 || !on(x - 1, y - j) || !on(x + 1, y - j) ? INK : j > 2 ? "#5d3419" : "#74452a");
          break;
        }
      }
    });
  }

  /** Two of them, and they do not belong to anybody. */
  private feet(): SpriteRef {
    return this.pic("feet", 26, 19, (box) => {
      for (const [x, y] of [[1, 2], [14, 0]] as const) {
        box(x, y + 2, 11, 15, INK);
        box(x + 1, y, 9, 18, INK);
        box(x + 1, y + 2, 9, 14, "#f7f1fa");
        box(x + 2, y + 1, 7, 15, "#f7f1fa");
        box(x + 7, y + 3, 3, 12, "#d9cbe4");
        box(x + 3, y + 3, 5, 4, "#e9dcf0");
        box(x + 4, y + 10, 4, 4, "#e9dcf0");
        // The split for the big toe
        box(x + 4, y, 1, 4, "#9a86ab");
        box(x + 1, y + 15, 9, 3, "#7d4a98");
        box(x + 1, y + 15, 9, 1, "#b98ad0");
      }
    });
  }

  private shoe(skin: number): SpriteRef {
    const c = ["#7a3b2a", "#2f3350", "#8c2f3c", "#3a3a3a", "#6b4a35"][skin % 5]!;
    return this.pic(`shoe${skin % 5}`, 9, 7, (box) => {
      box(1, 0, 7, 7, INK);
      box(0, 2, 9, 5, INK);
      box(2, 0, 5, 3, "#f7eadb");
      box(1, 3, 7, 3, c);
      box(2, 3, 3, 1, "#ffffff55");
    });
  }

  private mandarin(): SpriteRef {
    return this.pic("mandarin", 11, 10, (box) => {
      box(2, 1, 7, 9, "#7a3310");
      box(1, 2, 9, 7, "#7a3310");
      box(2, 2, 7, 7, "#f08a24");
      box(3, 2, 4, 3, "#ffb55a");
      box(3, 7, 6, 2, "#cf6714");
      box(4, 0, 3, 2, "#3d7a34");
    });
  }

  private basket(): SpriteRef {
    return this.pic("basket", 34, 14, (box) => {
      box(0, 0, 34, 6, INK);
      box(2, 5, 30, 6, INK);
      box(6, 10, 22, 4, INK);
      box(1, 1, 32, 4, "#e0b871");
      box(3, 5, 28, 5, "#c2924b");
      box(7, 10, 20, 3, "#9c6f34");
      for (let x = 3; x < 31; x += 4) box(x, 5, 1, 5, "#8a5f2c");
      box(1, 1, 32, 1, "#f6d99a");
    });
  }

  private below(): SpriteRef {
    return this.pic("void", 150, 78, (box) => {
      for (let y = 0; y < 78; y++) for (let x = 0; x < 150; x++) {
        const d = Math.hypot((x - 74.5) / 74.5, (y - 38.5) / 38.5);
        if (d > 1) continue;
        box(x, y, 1, 1, d > 0.96 ? "#f2c3e6" : d > 0.9 ? "#7b2f86" : d > 0.55 + 0.1 * Math.sin(x * 0.2 + y * 0.3) ? "#3a1450" : "#1d0a2c");
      }
      // Somebody is always looking
      for (const [x, y] of [[36, 20], [104, 16], [70, 34], [24, 46], [118, 48], [58, 60], [92, 58]] as const) {
        box(x - 7, y - 2, 15, 5, "#f4e9f2");
        box(x - 4, y - 4, 9, 9, "#f4e9f2");
        box(x - 2, y - 3, 5, 7, "#c2203a");
        box(x, y - 2, 1, 5, "#1d0a2c");
      }
    });
  }

  private ribbon(): SpriteRef {
    return this.pic("ribbon", 18, 16, (box) => {
      box(0, 0, 8, 12, INK);
      box(10, 0, 8, 12, INK);
      box(6, 3, 6, 6, INK);
      box(1, 1, 6, 9, "#d43648");
      box(11, 1, 6, 9, "#d43648");
      box(7, 4, 4, 4, "#a02032");
      box(3, 9, 3, 6, "#a02032");
      box(12, 9, 3, 6, "#a02032");
    });
  }

  private arm(): SpriteRef {
    return this.pic("arm", 7, 6, (box) => {
      box(0, 0, 7, 6, INK);
      box(1, 1, 5, 4, "#ffdcb8");
      box(1, 4, 5, 1, "#d9a27c");
    });
  }

  private wisp(): SpriteRef {
    return this.pic("wisp", 10, 8, (box) => {
      box(2, 0, 6, 8, "#e8e0ea");
      box(0, 2, 10, 5, "#e8e0ea");
      box(2, 1, 5, 4, "#ffffff");
    });
  }

  private dust(now: number): void {
    const ref = this.wisp(), { x, y } = this;
    this.l.addFx(900, now, (u, _t, put) => {
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2, r = 1.2 + u * (0.9 + (i % 3) * 0.4);
        put(ref, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.7, 4 + 40 * u * (1 - u), 12 * (1 + u), 10 * (1 + u), 0, 1 - u);
      }
    });
  }

  private shreds(now: number): void {
    const { x, y } = this, ref = this.pic("peel", 5, 4, (box) => {
      box(0, 0, 5, 4, "#c75f12");
      box(1, 0, 3, 2, "#ffab4a");
    });
    this.l.addFx(620, now, (u, _t, put) => {
      for (let i = 0; i < 6; i++) put(ref, x + Math.cos(i * 1.9) * u * 1.1, y - 0.2 + Math.sin(i * 1.9) * u * 0.4, 36 + 80 * u * (1 - u) - 24 * u, 5, 4, u * 8 + i, 1);
    });
  }

  // ── The scene ──

  override tick(now: number, outdoors: boolean): void {
    super.tick(now, outdoors);
    if (!this.running) this.angle = 0;
    // Whatever else is on their minds, it is not warmer than this
    for (const id of this.riders.keys()) {
      const e = this.l.host.entities().get(id);
      if (e?.isNpc && now < e.chatUntil && e.chatText !== this.spoken.get(id)) e.chatUntil = 0;
    }
  }

  protected draw(now: number): void {
    if (!festive(seasonNow()) && !this.running) return;
    const dt = Math.min(0.1, (now - this.drawAt) / 1000), l = this.state;
    this.drawAt = now;
    let off = (l.turn / 64) * Math.PI * 2 - this.angle;
    off -= Math.round(off / (Math.PI * 2)) * Math.PI * 2;
    this.angle += off * (1 - Math.exp(-dt * 8));
    const speed = Math.hypot(this.vx, this.vy);
    this.step += dt * (speed > 0.1 ? 7 + speed * 3 : Math.abs(off) > 0.02 ? 6 : 0);
    this.lean += (1 - this.lean) * (1 - Math.exp(-dt * 7));
    const sink = (now - this.gapAt) / 1000, fall = (now - this.landAt) / 1000, down = sink >= 0 && sink < LAND_AT - GAP_AT + 0.4 && this.landAt < this.gapAt;
    if (down) this.hole(this.x, this.y, Math.min(1, sink / 0.35), 0);
    if (fall >= 0 && fall < 0.9) this.hole(this.x, this.y, Math.min(1, (0.9 - fall) / 0.3), 330);
    if (l.peel === 0) this.fruit(l.bowl.x, l.bowl.y, 5, FRUIT, now);
    // Down like a lift, and out of the sky like a piano
    const u = down ? Math.max(0, Math.min(1, (sink - 0.35) / 0.75)) : 0, k = 1 - u * u;
    if (k < 0.06) return;
    const drop = fall >= 0 && fall < 0.33 ? (1 - (fall / 0.33) ** 2) * 330 : 0, thud = fall >= 0.33 && fall < 0.9 ? Math.exp(-(fall - 0.33) * 8) * Math.cos((fall - 0.33) * 26) : 0;
    this.scene(now, l, k, drop - u * 6, thud, speed);
    if (down && sink > 0.3) this.cry(DOWN);
    else if (fall > 0.9 && fall < 3) this.cry(LANDED);
  }

  private hole(x: number, y: number, k: number, z: number): void {
    if (this.l.host.deep() && z === 0) this.solids.push({ ref: this.below(), x, y, z: 2, w: 150 * k, h: 110 * k, rot: 0, flat: true, bare: true });
    else if (z === 0) this.solids.push({ ref: this.below(), x, y: y - 0.1, z: 4, w: 150 * k, h: 78 * k, rot: 0, flat: true, bare: true });
    else this.solids.push({ ref: this.below(), x, y: y + 0.4, z, w: 150, h: 56 * k, rot: 0, bare: true });
    for (const s of [-1, 1]) this.solids.push({ ref: this.ribbon(), x: x + s * 2.35 * (z ? 1 : k), y: y - 0.05, z: z || 8, w: 18, h: 16, rot: 0, bare: true });
  }

  private fruit(x: number, y: number, z: number, n: number, now: number): void {
    this.put(this.basket(), x, y, z + 2, 34, 14, 0);
    for (let i = n - 1; i >= 0; i--) this.put(this.mandarin(), x + [-0.28, 0, 0.28, -0.14, 0.15][i]!, y + 0.01, z + (i < 3 ? 11 : 18) + (i === 4 ? Math.max(0, Math.sin(now / 400)) : 0), 11, 10, 0);
  }

  private put(ref: SpriteRef | null, x: number, y: number, z: number, w: number, h: number, rot = 0, flat = false): void {
    if (ref) this.solids.push({ ref, x, y, z, w, h, rot, flat, bare: true });
  }

  private scene(now: number, l: ReturnType<typeof unpack>, k: number, z0: number, thud: number, speed: number): void {
    const { x, y } = this, deep = this.l.host.deep(), n = this.riders.size;
    const quarter = Math.PI / 2, r = Math.floor((((this.angle % quarter) + quarter) % quarter) / (quarter / 6)) % 6;
    const breath = Math.sin(now / 900), swell = (1 + n * 0.012 + breath * 0.012 * (1 + n * 0.3)) * this.lean, bob = speed > 0.1 ? Math.abs(Math.sin(this.step)) * 2.5 : 0;
    const wide = k * swell * (1 + thud * 0.14), high = k * swell * (1 - thud * 0.22);
    const all = [...this.riders].map(([id, s]) => ({ id, s, a: bearingOf(s.place, this.angle) }));
    const front = (a: number) => Math.sin(a) < 0.32;
    if (this.asleep && l.feet) this.hers(now, k, z0);
    for (const p of all) if (!front(p.a)) this.face(p.id, p.s, p.a, now, k, z0 + bob);
    // In the deep view it is a heap of flat things, and otherwise a picture of one
    if (deep) {
      this.put(this.quilt(r, true), x, y, 6 + z0 * 4, SPAN * wide, SPAN * high, 0, true);
      this.put(this.quilt(r, true, true), x, y, 26 + z0 * 4, SPAN * 0.86 * wide, SPAN * 0.86 * high, 0, true);
      this.put(this.quilt(r, true, true), x, y, 46 + z0 * 4, SPAN * 0.74 * wide, SPAN * 0.74 * high, 0, true);
    } else {
      if (speed > 0.1 || Math.abs(this.angle - (l.turn / 64) * Math.PI * 2) % (Math.PI * 2) > 0.05) this.shoes(k, z0);
      this.put(this.quilt(r, false), x, y - 0.02, 8 + z0 + bob, SPAN * wide, SPAN * FLAT * high);
    }
    for (const p of all) this.bump(p.id, p.s, p.a, now, k, z0 + bob, deep);
    const top = (deep ? 24 : 19) * k + z0 + bob + breath * 0.6;
    if (deep) this.put(this.board(r, true), x, y, top * 4 - 10, 70 * k, 75 * k, 0, true);
    else this.put(this.board(r, false), x, y - 0.06, top, 70 * k, (70 * FLAT + 5) * k * (1 - thud * 0.1));
    if (l.peel > 0) {
      const hop = Math.max(0, 1 - (now - this.bowlAt) / 420), left = FRUIT - Math.floor((l.peel - 1) / GOES);
      this.fruit(x + (l.bowl.x - x) * hop * 0.6, y - 0.08 + (l.bowl.y - y) * hop * 0.6, top + 4 + 130 * hop * (1 - hop), left, now);
    } else if (k > 0.9) this.tea(now, top);
    for (const p of all) if (front(p.a)) this.face(p.id, p.s, p.a, now, k, z0 + bob);
    this.l.light(x, y - 0.6, 10);
    this.pulling(now);
  }

  private tea(now: number, z: number): void {
    const cup = this.pic("cup", 12, 11, (box) => {
      box(0, 0, 12, 11, INK);
      box(1, 1, 10, 9, "#4f7f86");
      box(2, 1, 8, 3, "#9fc06a");
      box(2, 5, 3, 4, "#7fb3b6");
    });
    for (const [dx, i] of [[-0.42, 0], [0.4, 1]] as const) {
      this.put(cup, this.x + dx, this.y - 0.08, z + 6 + i * 5, 12, 11);
      const u = (now / 1600 + i * 0.4) % 1;
      this.solids.push({ ref: this.wisp(), x: this.x + dx + Math.sin(u * 6 + i) * 0.06, y: this.y - 0.09, z: z + 16 + i * 5 + u * 20, w: 6 + u * 5, h: 5 + u * 4, rot: 0, bare: true, alpha: 0.7 * (1 - u) });
    }
  }

  /** Little steps, all round, and one pair of them in socks. */
  private shoes(k: number, z0: number): void {
    const n = this.riders.size + 1;
    for (let i = 0; i < n * 2; i++) {
      const u = (i + 0.5) / (n * 2), a = Math.PI + u * Math.PI, up = Math.max(0, Math.sin(this.step * 2 + i * 2.4)) * 5;
      this.put(this.shoe(i >> 1), this.x + Math.cos(a) * 1.42 * k, this.y + Math.sin(a) * 1.04 * k - 0.02, 1 + up + z0, 9, 7);
    }
  }

  private hers(now: number, k: number, z0: number): void {
    const a = bearingOf(HERS, this.angle), s = slotAt(HERS, this.angle, 1.08), south = Math.sin(a) < -0.32;
    // They dream of walking
    const twitch = Math.sin(now / 310) > 0.93 ? 0.13 : 0, felt = Math.max(0, 1 - (now - this.feltAt) / 300) * 0.1;
    this.put(this.feet(), this.x + s.x * k, this.y + s.y * k - (south ? 0.3 : 0), (Math.sin(a) > 0.32 ? 22 : 7) + z0, 26 * k, 19 * k, twitch + felt);
  }

  /** The hill in the quilt where they are. */
  private bump(id: number, s: Inside, a: number, now: number, k: number, z0: number, deep: boolean): void {
    const w = this.who(id), kick = Math.max(0, 1 - (now - w.kickAt) / 260), into = Math.min(1, (now - w.since) / SLIDE_MS);
    const breathe = 1 + Math.sin(now / 760 + s.place * 1.9) * 0.05, reach = 0.72 - kick * 0.42;
    const size = k * into * breathe * (1 + kick * 0.25), px = this.x + Math.cos(a) * WIDE * reach * k, py = this.y + Math.sin(a) * DEEP * reach * k;
    if (deep) this.put(this.lump(s.place), px, py - 0.1, 14 + z0, 34 * size, 22 * size);
    else this.put(this.lump(s.place), px, py - (Math.sin(a) < 0 ? 0.03 : 0), 10 + z0 + (Math.sin(a) > 0.3 ? -2 : 0), 40 * size, 26 * size);
  }

  private face(id: number, s: Inside, a: number, now: number, k: number, z0: number): void {
    const w = this.who(id), into = Math.min(1, (now - w.since) / SLIDE_MS), cx = Math.cos(a), cy = Math.sin(a);
    const t = (now - w.tugAt) / 520, tug = t < 1 ? Math.sin(Math.min(1, t * 1.6) * Math.PI) * (0.35 + w.tugs * 0.12) : 0;
    const [puller, by] = [...this.haul].find(([, h]) => h.who === id) ?? [0, null], pull = by ? Math.min(1, (now - by.at) / (HAUL_SEC * 1000)) : 0;
    // As far as whoever is pulling, and not into their face
    const p = puller === 0 ? this.l.host.me : (this.l.host.entities().get(puller) ?? this), far = Math.hypot(p.x - this.x - cx * WIDE, p.y - this.y - cy * DEEP);
    const out = (1 - into) * 0.9 + tug + pull * Math.max(0.15, Math.min(0.9, far - 0.7)) + (pull > 0 ? Math.sin(now / 28) * 0.03 : 0);
    const nod = Math.sin(now / 900 + s.place * 2.1) * 0.7, eat = Math.max(0, 1 - (now - w.fedAt) / 900) * Math.abs(Math.sin(now / 90)) * 2.5;
    const intent = id === 0 ? this.l.host.intent() : { x: 0, y: 0 };
    const x = this.x + cx * (WIDE + out) * k + intent.x * 0.14, y = this.y + cy * (DEEP + out * 0.8) * k + intent.y * 0.1;
    const dir = cy > 0.4 || cy < -0.45 ? Dir.Down : cx < 0 ? Dir.Left : Dir.Right;
    // The further out, the more of them there is
    const rows = Math.round(18 + Math.min(1, out) * 9), z = (cy > 0.32 ? 21 : 9) + z0 + nod + eat;
    const ref = cutout(this.l, this.look(id, s), dir, 1, 0, rows);
    // Whoever is at the side has their chin on the quilt, not under it
    const near = cy < 0.32 ? Math.min(y - (cy < -0.32 ? 0.25 : 0), this.y - 0.14) : y;
    this.put(ref, x, near, z - (rows - 18) / 2 + (cy < 0.32 && cy >= -0.32 ? (y - near) * 32 + 4 : 0), 32 * k, rows * k, -cx * 0.06 + Math.sin(now / 1100 + s.place) * 0.03 + (tug > 0 ? Math.sin(now / 40) * 0.08 : 0));
  }

  /** Arms, from one to the other, and longer than arms are. */
  private pulling(now: number): void {
    const { host } = this.l;
    for (const [id, h] of this.haul) {
      const s = this.riders.get(h.who), p = id === 0 ? host.me : host.entities().get(id);
      if (!s || !p || now - h.at > HAUL_SEC * 1000 + 400) {
        this.haul.delete(id);
        continue;
      }
      const u = Math.min(1, (now - h.at) / (HAUL_SEC * 1000)), a = slotAt(s.place, this.angle, 1 + u * 0.55), fx = this.x + a.x, fy = this.y + a.y;
      for (const side of [-1, 1]) for (let i = 0; i <= 5; i++) {
        const v = i / 5;
        this.put(this.arm(), fx + (p.x - fx) * v + side * 0.09, fy + (p.y - fy) * v - 0.35, 10 + v * 5 + Math.sin(now / 30 + i) * 0.8, 7, 6);
      }
    }
  }

  private cry(lines: readonly string[]): void {
    const ids = [...this.riders.keys()], id = ids[Math.floor(this.gapAt) % Math.max(1, ids.length)];
    if (id === undefined) return;
    const s = this.seat(id);
    this.l.words(lines[Math.floor(this.gapAt / 7) % lines.length]!, s.x, s.y, 34);
  }

  override collect(now: number): void {
    super.collect(now);
    const { host } = this.l;
    if (host.room() !== "outside" || Math.hypot(host.me.x - this.x, host.me.y - this.y) > 20) return;
    const t = (now - this.springAt) / 1000, s = slotAt(HERS, this.angle, 1.1);
    // From under the quilt, and not very far from under it
    if (t > 0.35 && t < 2) this.l.words("…Is it spring?", this.x + s.x, this.y + s.y, 24);
    else if (t > 2.1 && t < 3.1 && ![...this.riders.keys()].some((id) => id && host.entities().get(id)?.isNpc)) this.l.words("Not yet.", this.x - s.x, this.y - s.y, 34);
    else if (t > 3.1 && t < GAP_AT + 0.5) this.l.words("Then wake me for it.", this.x + s.x, this.y + s.y, 24);
  }
}
