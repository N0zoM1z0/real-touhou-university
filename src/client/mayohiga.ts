/** Yukari's house from the inside (`shared/mats.ts`): Ran with a mat on her head, Chen on another, and the way down. */
import { apart, Mat, MATS, MAYOHIGA, middle, roomAt } from "../shared/mats";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { mood } from "./interiorart/mood";
import { type Act, HouseView, type HouseLender, type Kit, type Part } from "./parts";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const RAN = "characters/ran.png";
const CHEN = "characters/chen.png";
const YUKARI = "characters/yukari.png";
const FALL_MS = 850;
const RISE_MS = 420;
const LEAVE_MS = 1500;

const SORRY = ["Coming! Coming!", "There. Please walk STRAIGHT.", "You turned. Why did you turn?", "I had one ready on the OTHER side.", "Next time, look where you are going. Then I can look, too.", "I have twelve. I have only ever had twelve."];
const RUSHED = ["Would everybody please STAND STILL.", "That one was still WARM!", "I put it down THERE because somebody was THERE!"];
const MUTTER = ["…five more centuries…", "…is it spring?… no?… good…", "…Ran, the floor is loud…", "…put it on the shrine's bill…", "…one hundred and one… no… I counted that one…"];
const DOWN = ["You turned a corner, and there was no floor round it.", "No floor here. There will be one shortly.", "Down you go. It is surprisingly well signposted."];

class Rooms implements Part {
  readonly room = MAYOHIGA;
  readonly kinds = ["mat"] as const;
  /** Where Ran is off to, and from where. */
  private job: { mat: number; from: number; to: number; at: number; ms: number } | null = null;
  private stands = 14;
  private bed = -1;
  private cat = -1;
  private catAt = 0;
  private tuckedAt = -Infinity;
  private readonly falls = new Map<number, { at: number; up: number }>();
  private word = { text: "", until: 0 };
  private mutter = { text: "", until: 0 };
  private times = 0;
  private lines = 0;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.job = null;
    this.falls.clear();
    this.times = 0;
    for (const m of mood.mats) m.room = -1;
  }

  private has(room: number): boolean {
    return mood.mats.some((m) => m.room === room);
  }

  private says(text: string, now: number, ms = 2600): void {
    this.word = { text, until: now + ms };
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { host } = this.kit.l;
    const to = ev.to ?? 0, k = Math.max(0, Math.min(MATS - 1, ev.tx ?? 0));
    switch (ev.a) {
      case Mat.Here: {
        const m = mood.mats[k]!;
        const news = this.job?.mat === k;
        m.room = to;
        m.at = news ? now : -1e6;
        if (!news) return;
        this.stands = to;
        this.job = null;
        const { me } = host;
        if (apart(Math.max(0, roomAt(me.x, me.y)), to) < 3) playSfx("step");
        for (const [who, f] of this.falls) {
          const p = this.kit.l.where(who);
          if (!f.up && p && roomAt(p.x, p.y, to) === to) this.up(who, f, now);
        }
        return;
      }
      case Mat.Fetch: {
        const m = mood.mats[k]!;
        this.job = { mat: k, from: m.room < 0 ? this.stands : m.room, to, at: now, ms: ev.ty ?? 300 };
        m.room = -1;
        return;
      }
      case Mat.Fall:
        this.falls.set(id, { at: now, up: 0 });
        if (id === 0) {
          this.times++;
          host.note("floorless");
          playSfx("gap");
          this.kit.once("floor", `${DOWN[0]} Keep going one way, and she is ahead of you. Or stop, look round, and give her a moment.`, 7000);
        }
        this.says(SORRY[this.lines++ % SORRY.length]!, now);
        return;
      case Mat.Bed:
        this.bed = to;
        return;
      case Mat.Tuck:
        this.tuckedAt = now;
        this.mutter = { text: MUTTER[to % MUTTER.length]!, until: now + LEAVE_MS + 2200 };
        playSfx("catch");
        if (id !== 0) return;
        host.note("tucked");
        host.toast(`You put the quilt straight. A tally on the pillow says that this makes ${to}. She will be in another room presently.`, 5200);
        return;
      case Mat.Cat:
        this.cat = to;
        this.catAt = now;
        return;
      case Mat.Busy:
        this.says(RUSHED[to % RUSHED.length]!, now, 4200);
        host.toast("Ran is only carrying mats now. Nobody is getting anywhere. It might help if somebody stood still.", 5200);
    }
  }

  private up(id: number, f: { at: number; up: number }, now: number): void {
    f.up = Math.max(now, f.at + FALL_MS * 0.6);
    this.kit.l.hop(id, now + 60);
    if (id === 0) playSfx("boing");
  }

  tick(now: number): void {
    const { host } = this.kit.l;
    const { me } = host;
    for (const [id, f] of this.falls) {
      const p = this.kit.l.where(id);
      if (!p) this.falls.delete(id);
      else if (f.up && now - f.up > RISE_MS) this.falls.delete(id);
      // They have been let go on without us having been told
      else if (!f.up && this.has(roomAt(p.x, p.y)) && now - f.at > 2500) this.up(id, f, now);
    }
    if (now < this.mutter.until || this.bed < 0) return;
    if (roomAt(me.x, me.y) === this.bed) this.kit.once(`bed${this.bed}`, "Yukari is in here, in the middle of the floor, asleep. The quilt has come off.", 4200);
  }

  act(now: number): Act | null {
    const { host } = this.kit.l;
    const { me } = host;
    if (this.falls.has(0) || this.bed < 0 || now - this.tuckedAt < 6000 || !this.has(this.bed) || roomAt(me.x, me.y) !== this.bed) return null;
    return { rank: 1, label: "Tuck her in", run: () => host.send({ k: "mat", x: me.x, y: me.y, a: Mat.Tuck }) };
  }

  slip(now: number): string | null {
    const { me } = this.kit.l.host;
    const f = this.falls.get(0);
    if (f && !f.up) return "There is no floor in this room";
    if (this.bed < 0 || now - this.tuckedAt < 5000) return null;
    const here = roomAt(me.x, me.y);
    if (here < 0) return "Somebody is snoring. A long way in";
    const d = apart(here, this.bed);
    return `Snoring: ${d === 0 ? "right here" : d < 2 ? "next door" : d < 4 ? "close" : d < 7 ? "somewhere" : "a long way off"}${this.times ? ` · no floor ${this.times} time${this.times === 1 ? "" : "s"}` : ""}`;
  }

  holds(now: number): boolean {
    const f = this.falls.get(0);
    return f !== undefined && now - f.at > 60;
  }

  hides(id: number): boolean {
    return this.falls.has(id);
  }

  // ── Pictures ──

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit;
    this.ran(now);
    for (const [id, f] of this.falls) {
      const p = l.where(id);
      if (!p) continue;
      const u = f.up && now >= f.up ? 1 - Math.min(1, (now - f.up) / RISE_MS) : Math.min(1, (now - f.at) / FALL_MS);
      const k = 1 - u * u * 0.88;
      if (u < 1) l.standing(this.kit.sheet(id), p.x, p.y, -u * u * 46, Dir.Down, k, true, f.up ? 0 : u * u * 5);
      // Somebody small, a long way down, turning slowly
      else l.standing(this.kit.sheet(id), p.x + Math.sin(now * 0.001) * 0.2, p.y, -46 + Math.sin(now * 0.002) * 3, Dir.Down, 0.14, true, now * 0.004);
    }
    if (this.cat >= 0 && this.has(this.cat)) {
      const c = middle(this.cat), turn = now - this.catAt;
      if (turn < 900) l.standing(CHEN, c.x + 0.8, c.y + 0.5, 0, ([Dir.Down, Dir.Left, Dir.Up, Dir.Right] as const)[Math.floor(turn / 110) % 4]!, 0.9, true);
      else {
        l.standing(CHEN, c.x + 0.8, c.y + 0.5, -6 + Math.sin(now * 0.002), Dir.Left, 0.9, false, Math.PI / 2);
        this.zed(c.x + 1.2, c.y + 0.5, now, 0.7);
      }
    }
    if (this.bed >= 0) this.sleeper(now, solids);
  }

  private ran(now: number): void {
    const { l } = this.kit, j = this.job;
    const a = middle(j?.from ?? this.stands), b = middle(j?.to ?? this.stands);
    // At the near edge of the mat, out of the way
    const u = j ? Math.min(1, (now - j.at) / j.ms) : 1;
    const x = a.x + (b.x - a.x) * u - 0.95, y = a.y + (b.y - a.y) * u - 0.85;
    const dir = !j ? Dir.Down : Math.abs(b.x - a.x) > Math.abs(b.y - a.y) ? (b.x > a.x ? Dir.Right : Dir.Left) : b.y > a.y ? Dir.Up : Dir.Down;
    const bounce = j ? Math.abs(Math.sin(now * 0.03)) * 5 : 0;
    l.standing(RAN, x, y, bounce, dir, 1, j !== null, j ? (dir === Dir.Left ? -0.12 : dir === Dir.Right ? 0.12 : 0) : 0);
    if (j) {
      l.board(this.roll, x, y - 0.02, 40 + bounce, 54, 15, Math.sin(now * 0.025) * 0.09);
      for (let i = 1; i < 4; i++) l.board(this.dust, x - (b.x - a.x) * 0.05 * i, y - (b.y - a.y) * 0.05 * i, 4 + i * 2, 7 - i, 6 - i, 0, 0.7 - i * 0.18);
    } else if (now - this.fidget < 2400) l.board(this.sweat, x + 0.35, y, 34 - (now - this.fidget) * 0.004, 4, 6, 0);
    else if (now - this.fidget > 7000) this.fidget = now;
    if (now < this.word.until) l.words(this.word.text, x, y, 56);
  }
  private fidget = 0;

  private sleeper(now: number, solids: Solid[]): void {
    const { l } = this.kit;
    const c = middle(this.bed), since = now - this.tuckedAt;
    const gone = since > LEAVE_MS && since < 5300;
    if (since > LEAVE_MS && since < LEAVE_MS + 500) l.board(this.gap, c.x, c.y, 6, 64, 18 * Math.sin(((since - LEAVE_MS) / 500) * Math.PI) + 1, 0);
    if (!gone && this.has(this.bed)) {
      const breath = Math.sin(now * 0.0016);
      solids.push({ ref: this.futon, x: c.x, y: c.y + 0.02, z: 1, w: 78, h: 36, rot: 0, flat: true });
      l.standing(YUKARI, c.x - 0.72, c.y, -6, Dir.Down, 1, false, -Math.PI / 2);
      const over = since < LEAVE_MS;
      l.board(this.quilt, c.x + (over ? 0.28 : 0.72), c.y - 0.03, (over ? 11 : 6) + breath, over ? 50 : 34, 24 + breath, over ? 0 : 0.35);
    }
    if (!gone) this.zed(c.x - 0.9, c.y + 0.4, now, 1.5);
    if (now < this.mutter.until) l.words(this.mutter.text, c.x, c.y, 34);
  }

  /** They go up through whatever there is, floor or none. */
  private zed(x: number, y: number, now: number, k: number): void {
    for (let i = 0; i < 3; i++) {
      const u = (now * 0.00045 + i / 3) % 1;
      this.kit.l.board(this.kit.zed, x + Math.sin(u * 5 + i) * 0.2 + u * 0.4, y, 16 + u * 40 * k, 7 * k * (0.6 + u * 0.7), 7 * k * (0.6 + u * 0.7), 0, Math.min(1, (1 - u) * 2));
    }
  }

  private get roll(): SpriteRef {
    return this.kit.ref("roll", 54, 15, (box) => {
      box(0, 0, 54, 15, "#3a3a20");
      box(1, 1, 52, 10, "#9da65c");
      for (let y = 2; y < 11; y += 3) box(1, y, 52, 1, "#87914e");
      box(1, 11, 52, 3, "#6f7a42");
      for (const x of [1, 47]) {
        box(x, 1, 6, 13, "#4a2f52");
        box(x + 2, 4, 2, 5, "#c8a85a");
      }
    });
  }
  private get futon(): SpriteRef {
    return this.kit.ref("futon", 78, 36, (box) => {
      box(0, 2, 78, 34, "#8a7a98");
      box(0, 0, 78, 33, "#f4eef6");
      box(3, 3, 72, 27, "#fffafe");
      box(5, 6, 18, 20, "#d8c4e4");
      box(6, 7, 16, 17, "#efe2f6");
    });
  }
  private get quilt(): SpriteRef {
    return this.kit.ref("quilt", 50, 25, (box) => {
      box(1, 0, 48, 25, "#3c1f52");
      box(0, 2, 50, 21, "#3c1f52");
      box(2, 2, 46, 20, "#7a4a9c");
      box(2, 2, 7, 20, "#f0e4f8");
      for (const [x, y] of [[14, 5], [26, 12], [38, 5], [18, 15], [42, 15], [32, 7]] as const) {
        box(x, y, 6, 3, "#e8c868");
        box(x + 2, y, 2, 3, "#a3182f");
      }
    });
  }
  private get gap(): SpriteRef {
    return this.kit.ref("gap", 64, 18, (box) => {
      for (let y = 0; y < 18; y++) {
        const half = Math.sqrt(1 - ((y - 8.5) / 9) ** 2) * 32;
        box(32 - half, y, half * 2, 1, "#150a24");
        box(32 - half + 3, y, Math.max(0, half * 2 - 6), 1, "#4a2470");
      }
      for (const x of [14, 30, 46]) {
        box(x, 7, 7, 4, "#e9dcf2");
        box(x + 2, 7, 3, 4, "#a3182f");
      }
    });
  }
  private get dust(): SpriteRef {
    return this.kit.ref("dust", 7, 6, (box) => {
      box(1, 0, 5, 6, "#d8cca8");
      box(0, 1, 7, 4, "#d8cca8");
      box(2, 1, 3, 2, "#f4ecd0");
    });
  }
  private get sweat(): SpriteRef {
    return this.kit.ref("sweat", 4, 6, (box) => {
      box(1, 0, 2, 6, "#8ad0f4");
      box(0, 2, 4, 3, "#8ad0f4");
      box(1, 2, 1, 2, "#ffffff");
    });
  }
}

export const open = (l: HouseLender): HouseView => new HouseView(l, (kit) => [new Rooms(kit)]);
