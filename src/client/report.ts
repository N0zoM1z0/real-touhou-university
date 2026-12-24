/** What the rest of the campus sees of a terminal (`shared/tty.ts`): somebody standing in a green light, and what `sudo` leads to. */
import { Dir } from "../shared/protocol";
import { Flight, type ToyEvent } from "../shared/toys";
import { Report, RESOLVE_MS, SWOOP_MS, Tty } from "../shared/tty";
import { slice } from "./crowd";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import type { Window } from "./tty/window";

/** Said again every four seconds by whoever is still typing. */
const TYPING_MS = 9000;
const STAY_MS = 2600;
const HEADLINES = [
  "EXTRA! {who} is not in the sudoers file! Incident declared!",
  "EXTRA! Forbidden word typed by {who}! Shrine informed!",
  "EXTRA! {who} asks for more privileges! Gensokyo gives them attention instead!",
];
const HERS = ["One incident, resolved. That is one coin.", "Who gave you a terminal?", "I was having tea.", "Next time, ask for permission. The other kind."];
const WATCHING = ["That was the maiden, wasn't it?", "What did they TYPE?", "She did not even land.", "I have never needed root."];
const SEALS = ["#e5484d", "#f2c14e", "#4f9de0", "#6cc070", "#b57be0", "#f4f1e6"];

interface Swoop {
  id: number;
  x: number;
  y: number;
  at: number;
  hit: boolean;
  line: string;
}

export class ReportView implements Outing {
  readonly solids: Solid[] = [];
  private readonly typing = new Map<number, number>();
  private readonly swoops: Swoop[] = [];
  private window: Promise<Window> | null = null;
  private reimu = 0;
  private box: SpriteRef | null = null;
  private orbs: SpriteRef[] = [];

  constructor(private readonly l: OutingLender) {}

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const id = ev.id === host.myId() ? 0 : ev.id;
    if (ev.k === "tty") {
      if (ev.a === Tty.On) this.typing.set(id, now);
      else this.typing.delete(id);
      return;
    }
    const who = id === 0 ? host.myName() : (host.nameOf(id) ?? "a student");
    if (ev.a === Report.Filed) {
      playSfx("shutter");
      host.toast(HEADLINES[ev.id % HEADLINES.length]!.replace("{who}", who), RESOLVE_MS);
      if (id === 0) host.note("reported");
      if (id === 0 && host.room() !== "outside") window.setTimeout(() => host.toast("There is somebody waiting for you outside. She has brought her stick.", 5200), RESOLVE_MS + 300);
      return;
    }
    if (ev.a !== Report.Resolved || host.room() !== "outside") return;
    this.swoops.push({ id, x: ev.x, y: ev.y, at: now, hit: false, line: HERS[(ev.id + Math.floor(now / 1000)) % HERS.length]! });
    if (Math.hypot(ev.x - host.me.x, ev.y - host.me.y) < 16) playSfx("spell");
  }

  /** Somebody would like a terminal. */
  talk(): void {
    void (this.window ??= import("./tty/window").then((m) => new m.Window(this.l, () => this.typing.keys()))).then((w) => w.toggle(), () => {
      this.window = null;
      this.l.host.toast("The terminal is wet inside. Try again in a moment.", 3000);
    });
  }

  /** She cannot be in two places. */
  hides(id: number): boolean {
    return this.swoops.length > 0 && id === this.reimu;
  }

  forget(): void {
    this.typing.clear();
    this.swoops.length = 0;
  }

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l;
    for (const [id, at] of this.typing) if (now - at > TYPING_MS) this.typing.delete(id);
    if (this.swoops.length === 0) return;
    this.reimu = 0;
    for (const e of host.entities().values()) if (e.isNpc && /reimu/i.test(e.name)) this.reimu = e.id;
    for (let i = this.swoops.length - 1; i >= 0; i--) {
      const s = this.swoops[i]!, t = now - s.at;
      if (t > SWOOP_MS + STAY_MS) {
        this.swoops.splice(i, 1);
        continue;
      }
      if (s.hit) continue;
      const at = this.l.where(s.id);
      if (at) {
        s.x = at.x;
        s.y = at.y;
      }
      if (t < SWOOP_MS) continue;
      s.hit = true;
      if (!outdoors) continue;
      const d = Math.hypot(s.x - host.me.x, s.y - host.me.y);
      if (d < 16) {
        playSfx("headbutt");
        host.shake(s.id === 0 ? 9 : 4, 260);
        this.l.react(s.x, s.y, 8, 2, WATCHING, now + 900);
      }
      if (s.id !== 0) continue;
      if (host.transport.isActive() || host.carried()) {
        host.toast("Bonk. She leaves you where you are. It is a moving violation as well.", 4600);
        continue;
      }
      host.settle();
      const to = this.landing(s.x, s.y);
      host.toast("Bonk. The incident has been resolved. You were the incident.", 5200);
      host.transport.throwPlayer(Flight.Kick, s.x, s.y, to.x, to.y, host.grid, now, [], "Privileges revoked.");
    }
  }

  private landing(x: number, y: number): { x: number; y: number } {
    const { host } = this.l;
    for (let i = 0; i < 24; i++) {
      const a = i * 2.4, r = 6 - i * 0.18;
      const p = { x: Math.round(x + Math.cos(a) * r), y: Math.round(y + Math.sin(a) * r) };
      if (host.isFree(p.x, p.y)) return p;
    }
    return { x: Math.round(x), y: Math.round(y) };
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (host.room() !== "outside") return;
    this.box ??= this.l.art(14, 12, (box) => {
      box(0, 0, 14, 11, "#26332c");
      box(1, 1, 12, 8, "#0c1f14");
      for (const [y, w] of [[2, 8], [4, 5], [6, 9]] as const) box(2, y, w, 1, "#6dff9c");
      box(1, 9, 12, 1, "#5b7466");
      box(11, 9, 1, 1, "#ff6b5e");
    });
    for (const id of this.typing.keys()) {
      const p = this.l.where(id);
      if (!p) continue;
      this.solids.push({ ref: this.box, x: p.x + 0.04, y: p.y - 0.06, z: p.z + 12 + Math.sin(now * 0.02) * 0.4, w: 14, h: 12, rot: 0, bare: true });
      this.l.light(p.x, p.y - 0.06, p.z + 12);
    }
    for (const s of this.swoops) this.draw(s, now);
  }

  private draw(s: Swoop, now: number): void {
    const t = now - s.at, u = Math.min(1, t / SWOOP_MS);
    if (this.orbs.length === 0) this.orbs = SEALS.map((c) => this.l.art(16, 16, (box) => {
      box(4, 0, 8, 16, c);
      box(1, 2, 14, 12, c);
      box(0, 4, 16, 8, c);
      box(5, 3, 6, 5, "#ffffff");
    }));
    // Fantasy Seal, six of the best
    if (!s.hit) this.orbs.forEach((ref, i) => {
      const a = now * 0.006 + (i / 6) * Math.PI * 2, r = 3.2 * (1 - u ** 2);
      this.solids.push({ ref, x: s.x + Math.cos(a) * r, y: s.y + Math.sin(a) * r * 0.5, z: 14 + (1 - u) * 60, w: 16, h: 16, rot: 0, bare: true });
    });
    const gone = Math.max(0, (t - SWOOP_MS - 1500) / 1100);
    const z = s.hit ? 26 + gone * gone * 260 : 26 + (1 - u ** 3) * 240;
    const ref = slice(this.l, "characters/reimu.png", s.hit ? Dir.Down : Dir.Left, 1);
    if (ref) this.solids.push({ ref, x: s.x + 0.55, y: s.y - 0.05, z, w: 32, h: 32, rot: s.hit ? 0 : -0.35, bare: true });
    if (s.hit && t - SWOOP_MS < 1900) this.l.words(s.line, s.x + 0.6, s.y, z + 20);
  }
}
