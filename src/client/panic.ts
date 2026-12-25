/** Yukari has overslept, and everything has stopped (`shared/panic.ts`): what is lying about, and what one does with it. */
import { Dir } from "../shared/protocol";
import { CORD_MS, NEEDED, Panic, Part, REACH, READ_SEC } from "../shared/panic";
import type { ToyEvent } from "../shared/toys";
import { bearing, type Floor, type Outing, type OutingLender, type Unit as Going } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";

/** Dots to a tile, in the picture of what is under the ground. */
const PX = 8;
const UNROLL_MS = 3200;
const FALL_MS = 2100;
const SHOT_MS = 4000;
const RISE_MS = 5200;
/** Before anybody has thought of the sun. */
const DARK = 285;
/** How high one is without gravity. */
const LOOSE = 20;

const STUCK = ["(In the middle of a step.)", "(No answer. One eyebrow is up.)", "(Was about to say something.)", "(Warm. Not moving. Rather peaceful.)", "(Has got as far as “Goo”.)", "(Halfway through a sneeze.)"];
const BACK = ["…d morning!", "Did you feel that?", "Where was I? Here. Good.", "I had the strangest nothing.", "Why is it so late?", "Have you always been standing there?"];
const LABELS = ["Kick the ground", "Pull the apple down", "Pull the cord", "Wake her", "Fill a cup"];
const TITLES = ["the ground", "gravity", "the sun", "Reimu", "the kettle"];
const UP = [
  "That is the ground. It smells of April and shoes. You are still not standing on it: nothing weighs anything.",
  "The apple has come down, and so has everybody else. It is still pitch dark.",
  "It coughs, it catches, up it goes. The kettle has boiled over. One person is still not started.",
];
const EARLY = [
  "",
  "That is gravity. There is no ground. You go down for a while, and come out at the top.",
  "It catches at once, and shoots off: nothing is holding it down. It will be back.",
  "Reimu, without opening her eyes: “It is night.”",
  "Cold water. The kettle has nothing to boil on. It is used to the sun.",
];

const LOG = [
  "BUG: unable to handle border between dream and reality at 09:09",
  "yukari: last heartbeat 9 h ago, snoring",
  "Call trace:",
  "  yukari_alarm_snooze+0x9/0x9",
  "  ran_does_everything+0x1a7/0x1a8",
  "  chen_nya+0x0/0x2",
  "Tainted: fairies, proprietary tea",
  "ground.service: stopped",
  "gravity.service: stopped (requires ground)",
  "sun.service: stopped (requires gravity)",
  "reimu.service: stopped (requires sun, tea)",
  "---[ end Gensokyo - not syncing: Yukari has overslept ]---",
];

const STYLE = `
#panic{position:fixed;inset:0;z-index:40;pointer-events:none;background:#2b1140;color:#f3dcff;font:14px/1.6 ui-monospace,Menlo,Consolas,monospace;padding:max(24px,env(safe-area-inset-top)) 20px 20px;overflow:hidden;transition:opacity .7s;white-space:pre-wrap}
#panic.off{opacity:0}
#panic b{display:block;margin:0 0 12px;color:#fff;font-size:17px;font-weight:600}
#panic i{font-style:normal;color:#b98ad6}
#panic s{position:absolute;right:7%;bottom:9%;width:min(44vw,420px);height:min(12vw,110px);border-radius:50%;background:radial-gradient(circle,#160420 0 13%,#d13a5c 14% 30%,#f7ecff 31% 100%);clip-path:ellipse(50% 5% at 50% 50%);animation:panic-eye 4.6s ease-in-out both}
@keyframes panic-eye{0%,34%{clip-path:ellipse(50% 4% at 50% 50%)}44%,56%{clip-path:ellipse(50% 30% at 50% 50%)}66%,100%{clip-path:ellipse(50% 3% at 50% 50%)}}
@media(max-width:480px){#panic{font-size:12px}}`;

const ease = (u: number): number => 1 - (1 - Math.min(1, Math.max(0, u))) ** 3;
const pick = (lines: readonly string[]): string => lines[Math.floor(Math.random() * lines.length)]!;

/** What there is where the ground was. */
class Under {
  readonly canvas = document.createElement("canvas");
  rev = 1;
  private readonly g: CanvasRenderingContext2D;
  private drawnAt = 0;

  constructor(private readonly land: { x: number; y: number; w: number; h: number }) {
    const { canvas } = this;
    canvas.width = land.w * PX;
    canvas.height = land.h * PX;
    const g = (this.g = canvas.getContext("2d")!);
    g.fillStyle = "#3a1758";
    g.fillRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < 900; i++) {
      g.fillStyle = i % 2 ? "#4a2070" : "#2d0f47";
      g.fillRect(Math.floor(Math.random() * canvas.width), Math.floor(Math.random() * canvas.height), 6 + Math.floor(Math.random() * 40), 1 + (i % 3));
    }
    // Everybody who is looking
    for (let i = 0; i < (land.w * land.h) / 17; i++) {
      const x = Math.floor(Math.random() * canvas.width), y = Math.floor(Math.random() * canvas.height), k = 1 + Math.floor(Math.random() * 2.4);
      for (let row = -2 * k; row <= 2 * k; row++) {
        const w = Math.round(6 * k * (1 - (row / (2 * k + 0.6)) ** 2)), v = Math.min(w, Math.round(Math.sqrt(Math.max(0, 5 * k * k - row * row))));
        g.fillStyle = "#e9d8f6";
        g.fillRect(x - w, y + row, w * 2, 1);
        g.fillStyle = "#b8284c";
        g.fillRect(x - v, y + row, v * 2, 1);
      }
      g.fillStyle = "#12031c";
      g.fillRect(x - Math.ceil(k / 2), y - Math.round(k * 1.4), k, Math.round(k * 2.8));
    }
  }

  /** Ground again, `r` tiles round x, y. */
  lay(x: number, y: number, r: number, now: number): void {
    if (now - this.drawnAt < 60) return;
    this.drawnAt = now;
    const { g, land } = this, cx = Math.round((x + 0.5 - land.x) * PX), cy = Math.round((land.y + land.h - 0.5 - y) * PX), n = Math.round(r * PX);
    g.globalCompositeOperation = "destination-out";
    for (let row = -n; row <= n; row += 2) {
      const w = Math.floor(Math.sqrt(Math.max(0, n * n - row * row)) / 2) * 2;
      g.fillRect(cx - w, cy + row, w * 2, 2);
    }
    g.globalCompositeOperation = "source-over";
    this.rev++;
  }
}

export class PanicView implements Outing {
  private readonly parts: Array<{ x: number; y: number }> = [];
  private on_ = false;
  /** Server clock. */
  private at = 0;
  private running = 0;
  private done = 0;
  private workedAt = -Infinity;
  private pressAt = 0;
  private under: Under | null = null;
  private laidAt = 0;
  private weightAt = 0;
  private sunAt = 0;
  private fellAt = -Infinity;
  private shotAt = -Infinity;
  private helped = false;
  private screen: HTMLElement | null = null;
  private wasOut = true;
  /** Whoever has a cup, and until when it is any good. */
  private readonly cups = new Map<number, number>();
  private readonly pics = new Map<string, SpriteRef>();

  constructor(private readonly l: OutingLender) {}

  unit(): Going | null {
    if (!this.on_ || this.parts.length === 0) return null;
    return { name: "gensokyo", text: "Yukari is asleep, and so is all of this. Start it by hand, bottom first", parts: this.parts, running: this.running };
  }

  private get out(): boolean {
    return this.l.host.room() === "outside";
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, mine = ev.id === host.myId(), part = ev.to ?? 0;
    switch (ev.a) {
      case Panic.Stop:
        this.begin(ev.at ?? host.clockSec(now), now);
        break;
      case Panic.Here:
        this.parts[part] = { x: ev.x, y: ev.y };
        break;
      case Panic.Work:
        this.done = ev.tx ?? 0;
        this.workedAt = now;
        if (mine) this.helped = true;
        if (this.out && this.far(part) < 14) playSfx(part === Part.Sun ? "moto" : part === Part.Ground ? "step" : "boing");
        if (part === Part.Ground && this.parts[0]) this.under?.lay(this.parts[0].x, this.parts[0].y, 0.8 + this.done * 0.28, now);
        if (mine && part === Part.Sun && this.done < 2 && ev.tx !== 1) host.toast("Too quick. It is flooded. Let the cord run back in first.", 2400);
        break;
      case Panic.Up:
        if (this.on_) this.up(part, ev.id, now);
        break;
      case Panic.Early:
        this.early(part, mine, now);
        break;
      case Panic.Cup:
        this.cups.set(mine ? 0 : ev.id, now + (ev.to ?? 0));
        if (mine) {
          this.helped = true;
          playSfx("splash");
          host.toast(`Tea. It will not stay hot. She is ${this.where(Part.Reimu)}.`, 4200);
        }
        break;
      case Panic.Over:
        this.over(part, ev.id, now);
        break;
    }
  }

  private far(part: number): number {
    const p = this.parts[part], { me } = this.l.host;
    return p ? Math.hypot(p.x - me.x, p.y - me.y) : Infinity;
  }

  private where(part: number): string {
    const p = this.parts[part], { me } = this.l.host;
    return p ? bearing(p.x - me.x, p.y - me.y) : "somewhere";
  }

  private begin(at: number, now: number): void {
    const { host } = this.l, land = host.land();
    this.forget();
    this.on_ = true;
    this.at = at;
    this.helped = false;
    if (land) this.under = new Under(land);
    this.hold(true);
    const fresh = host.clockSec(now) - at < 3;
    if (!this.out) return host.toast("It has gone very quiet outside.", 3600);
    playSfx("timestop");
    if (fresh) this.message();
    else host.toast("Gensokyo has stopped. Yukari has overslept. Somebody has to start it again.", 5200);
  }

  /** Everything that does not go by itself. */
  private hold(on: boolean): void {
    const { host } = this.l;
    this.wasOut = this.out;
    host.halt(on);
    host.stopClock(on ? "--:--" : null);
    if (!on || this.running <= Part.Sun) host.sky(on ? DARK : null);
  }

  private message(): void {
    if (!document.getElementById("panic-style")) {
      const style = document.createElement("style");
      style.id = "panic-style";
      style.textContent = STYLE;
      document.head.append(style);
    }
    const box = (this.screen = document.createElement("div")), title = document.createElement("b"), eye = document.createElement("s");
    box.id = "panic";
    box.setAttribute("role", "status");
    title.textContent = "Gensokyo has stopped.";
    box.append(title, eye);
    document.body.append(box);
    LOG.forEach((text, i) => window.setTimeout(() => {
      const stamp = document.createElement("i"), line = document.createElement("div");
      stamp.textContent = `[${(1885 + i * 0.099).toFixed(3)}] `;
      line.append(stamp, text);
      box.insertBefore(line, eye);
    }, 260 + i * 210));
    window.setTimeout(() => box.classList.add("off"), READ_SEC * 1000 - 700);
    window.setTimeout(() => {
      box.remove();
      if (this.screen !== box) return;
      this.screen = null;
      if (this.on_ && this.out) this.l.host.toast("It has to be started again by hand. There are some things lying about. Some of them need others.", 6000);
    }, READ_SEC * 1000);
  }

  private up(part: number, by: number, now: number): void {
    const { host } = this.l, fresh = host.clockSec(now) - this.at > 2;
    this.running = part + 1;
    this.done = 0;
    const who = by === 0 ? "Ran has sighed, and done it herself. " : "";
    if (part === Part.Ground) this.laidAt = now;
    if (part === Part.Gravity) this.weightAt = now;
    if (part === Part.Sun) this.sunAt = now;
    if (!this.out || !fresh) return;
    playSfx(part === Part.Ground ? "mecha" : part === Part.Gravity ? "land" : "spell");
    if (part === Part.Gravity) {
      host.shake(10, 480);
      this.l.jolt();
    }
    if (UP[part]) host.toast(who + UP[part], 6400);
  }

  private early(part: number, mine: boolean, now: number): void {
    const { host } = this.l;
    if (part === Part.Gravity) {
      this.fellAt = now;
      if (this.out) {
        playSfx("gap");
        host.toast(EARLY[part]!, 4600);
      }
    } else if (part === Part.Sun) {
      this.shotAt = now;
      if (this.out && this.far(part) < 16) playSfx("catapult");
    }
    if (!mine) return;
    host.note("tooearly");
    if (part === Part.Reimu && this.running > Part.Sun) host.toast("Reimu opens one eye. It looks at your hands. There is no tea in them. It closes.", 4200);
    else if (part !== Part.Gravity) host.toast(EARLY[part]!, 4400);
  }

  private over(byHand: number, by: number, now: number): void {
    const { host } = this.l;
    if (!this.on_) return;
    const reimu = this.parts[Part.Reimu], helped = this.helped;
    this.forget();
    if (!this.out) return host.toast("Outside, everything goes on in the middle of a word.", 3600);
    playSfx("gong");
    const tea = by === host.myId() ? "Reimu has her tea, and with that everything is running" : by ? `${host.nameOf(by) ?? "Somebody"} has brought Reimu her tea, and everything is running` : "Ran has made the tea, and everything is running";
    host.toast(`${tea}. A gap opens, and somebody in a nightcap looks out of it. “Good morning. Did I miss anything?”`, 7600);
    if (helped && byHand > 0) {
      host.note("restart");
      this.l.celebrate();
    }
    if (reimu) this.l.addFx(5200, now, () => this.l.words("Tea first. Then the sun. Who wrote this?", reimu.x, reimu.y, 46));
    let n = 0;
    for (const e of host.entities().values()) {
      if (!e.isNpc || Math.hypot(e.x - host.me.x, e.y - host.me.y) > 14 || n++ > 4) continue;
      e.chatText = pick(BACK);
      e.chatUntil = now + 2600 + n * 500;
    }
  }

  forget(): void {
    if (this.on_) this.hold(false);
    this.on_ = false;
    this.screen?.remove();
    this.screen = this.under = null;
    this.parts.length = 0;
    this.running = this.done = this.laidAt = this.weightAt = this.sunAt = 0;
    this.fellAt = this.shotAt = this.workedAt = -Infinity;
    this.cups.clear();
  }

  tick(now: number, _outdoors: boolean): void {
    if (!this.on_) return;
    // Others have ideas of their own about the sky
    if (this.out !== this.wasOut || this.running <= Part.Sun) this.hold(true);
    for (const e of this.l.host.entities().values()) if (e.isNpc && now < e.chatUntil && !STUCK.includes(e.chatText)) e.chatUntil = 0;
    for (const [id, until] of this.cups) if (now > until) {
      this.cups.delete(id);
      if (id === 0) this.l.host.toast("The tea has gone cold. She would notice.", 3000);
    }
    const ground = this.parts[Part.Ground];
    if (this.laidAt && this.under && ground) {
      const u = (now - this.laidAt) / UNROLL_MS;
      this.under.lay(ground.x, ground.y, 3 + 100 * u * u, now);
      if (u >= 1) {
        this.under = null;
        this.laidAt = 0;
      }
    }
    // Up it comes, from the middle of the night to the middle of the morning
    if (this.sunAt) {
      const u = (now - this.sunAt) / RISE_MS;
      this.l.host.sky(u < 1 ? DARK + (500 - DARK) * ease(u) : null);
      if (u >= 1) this.sunAt = 0;
    }
  }

  // ── Us ──

  /** Which part we are standing next to. */
  private part(): Part | null {
    if (!this.on_ || this.screen || !this.out || this.l.host.carried()) return null;
    let best: Part | null = null, near = REACH;
    this.parts.forEach((_p, i) => {
      const d = this.far(i);
      // What runs, runs. The kettle is there for as long as it is needed
      if (d >= near || (i !== Part.Kettle && i < this.running) || (i === Part.Sun && performance.now() - this.shotAt < SHOT_MS)) return;
      near = d;
      best = i;
    });
    return best;
  }

  /** Somebody who has stopped, within arm's reach. */
  private statue(): { name: string; chatText: string; chatUntil: number } | null {
    const { host } = this.l;
    if (!this.on_ || this.screen || !this.out) return null;
    for (const e of host.entities().values()) if (e.isNpc && !e.moving && Math.hypot(e.x - host.me.x, e.y - host.me.y) < 1.5) return e;
    return null;
  }

  label(): string | null {
    const part = this.part();
    if (part === null) {
      const e = this.statue();
      return e ? `Wave at ${e.name}` : null;
    }
    if (part === Part.Reimu && this.cups.has(0)) return "Give her the tea";
    if (part === Part.Kettle && this.cups.has(0)) return null;
    return LABELS[part]!;
  }

  use(now: number): boolean {
    const { host } = this.l, part = this.part();
    if (part === null) {
      const e = this.statue();
      if (!e) return false;
      e.chatText = pick(STUCK);
      e.chatUntil = now + 2400;
      return true;
    }
    if (now - this.pressAt < 210) return true;
    this.pressAt = now;
    host.send({ k: "panic", x: host.me.x, y: host.me.y, a: Panic.Work, to: part });
    return true;
  }

  urgent(): boolean {
    return this.on_ && this.label() !== null;
  }

  occupied(): boolean {
    return this.on_;
  }

  slip(now: number): string | null {
    if (!this.on_ || this.screen || !this.out) return null;
    const list = ["ground", "gravity", "sun", "Reimu"].map((n, i) => `${n} ${i < this.running ? "OK" : "--"}`).join(" · ");
    const part = this.part();
    if (part === Part.Sun && this.running === Part.Sun) {
      const gap = now - this.workedAt;
      return this.done ? `The sun · ${this.done} of ${NEEDED[Part.Sun]} · ${gap < CORD_MS[0] ? "wait…" : gap < CORD_MS[1] ? "NOW" : "it has gone cold"}` : "The sun · steadily: pull, let it run back, pull";
    }
    if (part !== null && part === this.running && this.done) return `${TITLES[part]![0]!.toUpperCase()}${TITLES[part]!.slice(1)} · ${this.done} of ${NEEDED[part as 0]}`;
    if (this.cups.has(0)) return `Tea · ${Math.ceil((this.cups.get(0)! - now) / 1000)} s · ${this.far(Part.Reimu) < 2 ? "give it to her" : `Reimu ${this.where(Part.Reimu)}`}`;
    let near = -1;
    this.parts.forEach((_p, i) => {
      if ((i === Part.Kettle || i >= this.running) && (near < 0 || this.far(i) < this.far(near))) near = i;
    });
    return near >= 0 && this.far(near) > 9 ? `${list} · something ${this.where(near)}` : list;
  }

  /** Nothing weighs anything, or it does and there is nowhere to go but down. */
  z(id: number, now: number): number {
    if (!this.on_ || (this.running > Part.Gravity && now - this.weightAt > 420)) return 0;
    const bob = LOOSE + Math.sin(now * 0.0011 + id * 1.9) * 5 + (id % 5) * 2;
    if (this.weightAt) return bob * (1 - Math.min(1, (now - this.weightAt) / 420) ** 2);
    const u = (now - this.fellAt) / FALL_MS;
    if (u < 0 || u >= 1) return bob * Math.min(1, Math.max(0.05, (this.l.host.clockSec(now) - this.at - 1) / 3));
    return u < 0.35 ? bob - (u / 0.35) ** 2 * 420 : bob + (1 - ease((u - 0.35) / 0.65)) * 420;
  }

  floor(): Floor | null {
    return this.under ? { canvas: this.under.canvas, rev: this.under.rev, alpha: 1 } : null;
  }

  // ── Pictures ──

  private pic(name: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let ref = this.pics.get(name);
    if (!ref) this.pics.set(name, (ref = this.l.art(w, h, draw)));
    return ref;
  }

  private roll(): SpriteRef {
    return this.pic("roll", 40, 22, (box) => {
      box(3, 2, 34, 18, "#2c4a24");
      box(2, 4, 36, 14, "#2c4a24");
      box(4, 3, 32, 5, "#7cc05a");
      box(3, 8, 34, 6, "#5fa347");
      box(3, 14, 34, 4, "#47803a");
      for (let i = 0; i < 7; i++) box(8 + i * 4, 4 + ((i * 5) % 11), 1, 2, i % 3 ? "#a5dc7c" : "#ffd95c");
      // The end of it, with everything that is under the grass
      box(0, 5, 9, 13, "#5a3a22");
      box(2, 3, 6, 17, "#5a3a22");
      box(2, 6, 5, 10, "#8a5f3a");
      box(3, 8, 3, 6, "#5fa347");
      box(4, 10, 1, 2, "#2c4a24");
    });
  }

  private apple(): SpriteRef {
    return this.pic("apple", 18, 20, (box) => {
      box(8, 0, 2, 5, "#5a3a22");
      box(10, 1, 5, 3, "#5fa347");
      box(2, 5, 14, 11, "#8c1c30");
      box(1, 7, 16, 7, "#8c1c30");
      box(4, 16, 10, 2, "#8c1c30");
      box(2, 6, 13, 9, "#d8344a");
      box(4, 15, 8, 2, "#d8344a");
      box(4, 7, 3, 4, "#ffb3b8");
    });
  }

  private thread(): SpriteRef {
    return this.pic("thread", 1, 12, (box) => box(0, 0, 1, 12, "#f4ead0"));
  }

  private sun(lit: boolean): SpriteRef {
    return this.pic(lit ? "sun" : "ember", 40, 40, (box) => {
      const [edge, body, light] = lit ? ["#ff9a2e", "#ffd34d", "#fff3b8"] : ["#4a2a24", "#8a4a2c", "#b8683a"];
      for (let y = 0; y < 40; y++) {
        const w = Math.floor(Math.sqrt(Math.max(0, 19.5 ** 2 - (y - 19.5) ** 2)));
        box(20 - w, y, w * 2, 1, edge);
        const v = Math.floor(Math.sqrt(Math.max(0, 16.5 ** 2 - (y - 19.5) ** 2)));
        if (v) box(20 - v, y, v * 2, 1, body);
      }
      box(10, 8, 9, 4, light);
      box(8, 11, 4, 5, light);
      // Asleep, or as surprised as anybody
      if (lit) {
        box(12, 17, 4, 6, "#7a3412");
        box(24, 17, 4, 6, "#7a3412");
        box(17, 27, 6, 4, "#7a3412");
      } else {
        box(11, 21, 6, 1, "#2a1410");
        box(23, 21, 6, 1, "#2a1410");
        box(18, 27, 4, 1, "#2a1410");
      }
    });
  }

  private handle(): SpriteRef {
    return this.pic("handle", 9, 5, (box) => {
      box(0, 1, 9, 3, "#201018");
      box(1, 1, 7, 1, "#e0503a");
    });
  }

  private kettle(): SpriteRef {
    return this.pic("kettle", 26, 24, (box) => {
      box(8, 0, 10, 2, "#26222c");
      box(6, 1, 2, 8, "#26222c");
      box(18, 1, 2, 8, "#26222c");
      box(11, 6, 4, 2, "#d8b04a");
      box(6, 8, 14, 11, "#3a3542");
      box(4, 11, 18, 6, "#3a3542");
      box(7, 9, 5, 3, "#6b6478");
      box(22, 9, 3, 3, "#3a3542");
      box(20, 11, 3, 3, "#3a3542");
      box(3, 19, 20, 4, "#8a8078");
      box(5, 19, 5, 2, "#aaa095");
    });
  }

  private cup(): SpriteRef {
    return this.pic("cup", 10, 10, (box) => {
      box(0, 1, 10, 8, "#3f6b52");
      box(1, 2, 8, 6, "#76a888");
      box(1, 1, 8, 2, "#c9e07a");
      box(2, 8, 6, 2, "#3f6b52");
    });
  }

  private steam(): SpriteRef {
    return this.pic("steam", 4, 4, (box) => box(0, 0, 4, 4, "#f4f0fa"));
  }

  collect(now: number): void {
    if (!this.on_ || !this.out) return;
    const [ground, apple, sun, reimu, kettle] = this.parts, { l } = this, since = now - this.workedAt;
    const knock = Math.max(0, 1 - since / 260);
    if (ground && this.running <= Part.Ground) l.board(this.roll(), ground.x + this.done * 0.06, ground.y, 13 + knock * 5, 44, 24, this.done * 0.12 + knock * 0.12);
    if (apple && this.running <= Part.Gravity) {
      const mine = this.running === Part.Gravity, z = 66 - (mine ? this.done * 6 : 0) - (mine ? knock * 8 : 0) + Math.sin(now * 0.002) * 3;
      for (let q = 6; q < z - 10; q += 11) l.board(this.thread(), apple.x + Math.sin(q * 0.08 + now * 0.002) * 0.05, apple.y, q, 1, 12);
      l.board(this.apple(), apple.x, apple.y, z, 22, 24, Math.sin(now * 0.0017) * 0.2);
    } else if (apple && now - this.weightAt < 9000) l.board(this.apple(), apple.x, apple.y, 10, 22, 24, 0.5);
    if (sun) this.drawSun(sun, now, knock);
    if (reimu && ![...l.host.entities().values()].some((e) => e.isNpc && Math.hypot(e.x - reimu.x, e.y - reimu.y) < 0.8)) l.person("characters/reimu.png", reimu.x, reimu.y, Dir.Down);
    if (reimu && this.running > Part.Sun) l.words(this.cups.has(0) && this.far(Part.Reimu) < 5 ? "…Is that tea?" : "…", reimu.x, reimu.y, 46);
    if (kettle) {
      l.board(this.kettle(), kettle.x, kettle.y, 12, 28, 26);
      if (this.running > Part.Sun) for (let i = 0; i < 4; i++) {
        const u = (now / 1400 + i / 4) % 1;
        l.board(this.steam(), kettle.x + 0.4 + Math.sin(u * 6 + i) * 0.12, kettle.y, 26 + u * 30, 4 + u * 5, 4 + u * 5, 0, (1 - u) * 0.7);
      }
    }
    for (const id of this.cups.keys()) {
      const p = l.where(id);
      if (p) l.board(this.cup(), p.x + 0.32, p.y - 0.06, p.z + 16, 11, 11);
    }
  }

  private drawSun(at: { x: number; y: number }, now: number, knock: number): void {
    const { l } = this;
    if (this.running > Part.Sun) {
      const u = (now - this.sunAt) / RISE_MS;
      if (this.sunAt && u < 1) {
        l.board(this.sun(true), at.x, at.y, 22 + u * u * 620, 46, 46, Math.sin(now * 0.02) * 0.1);
        l.light(at.x, at.y, 22 + u * u * 620);
      }
      return;
    }
    const shot = now - this.shotAt;
    if (shot < SHOT_MS) {
      const u = shot / SHOT_MS, up = u < 0.4 ? (u / 0.4) ** 2 : 1 - ease((u - 0.4) / 0.6);
      l.board(this.sun(u < 0.6), at.x, at.y, 22 + up * 700, 46, 46, u * 19);
      return;
    }
    const warm = this.running === Part.Sun && this.done > 0 && now - this.workedAt < CORD_MS[1];
    l.board(this.sun(warm && knock > 0.3), at.x + (warm ? Math.sin(now * 0.09) * 0.04 : 0), at.y, 22, 46, 46, 0.12 + (warm ? Math.sin(now * 0.07) * 0.05 : 0));
    // The cord, all the way out or on its way back
    const pull = this.running === Part.Sun ? Math.max(0, 1 - (now - this.workedAt) / CORD_MS[0]) : 0;
    l.board(this.handle(), at.x + 0.75 + pull * 0.7, at.y - 0.05, 16 - pull * 4, 11, 6);
    if (warm) {
      l.light(at.x, at.y, 22);
      for (let i = 0; i < 3; i++) {
        const u = (now / 700 + i / 3) % 1;
        l.board(this.steam(), at.x - 0.6 - u * 0.6, at.y, 30 + u * 26, 6 + u * 8, 6 + u * 8, 0, (1 - u) * 0.5);
      }
    }
  }
}
