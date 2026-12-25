/** Late for ninth period (`shared/late.ts`): the seat is over there, and walking has been changed. */
import { ALTAR, ALTAR_REACH, DESK_REACH, Late, LATE_SEC, LECTURE, steps, Way } from "../shared/late";
import type { ToyEvent } from "../shared/toys";
import { type Act, type HouseLender, HouseView, type Kit, type Part } from "./parts";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { tone } from "./tones";

const HINT_MS = 17_000;
/** From somebody who is asleep as well, and has been here before. */
const HINTS: Record<Way, string> = {
  [Way.Back]: "The harder you try to get there, the further it is. So try NOT to get there!",
  [Way.Aside]: "Everything is a quarter of a turn further on. The door knows. Ask the door.",
  [Way.Tap]: "Do not walk. Only START to walk. Then start again!",
  [Way.Still]: "It is shy. If you keep quite still, it comes and sniffs you.",
};
const LOST = ["Why am I in my nightcap?", "I have not revised.", "My legs are made of pudding.", "This is not the way legs go.", "Was it always this far?"];
const SEATED = ["Made it. What is this lecture?", "Everybody is looking at me.", "…I am so comfortable…"];

class LateView implements Part {
  readonly room = LECTURE;
  readonly kinds = ["late"] as const;
  private way = -1;
  private readonly desk = { x: 0, y: 0 };
  private readonly seen = { x: 0, y: 0 };
  private readonly seats: number[] = [];
  private dueAt = 0;
  private beganAt = 0;
  private hinted = false;
  private heldSince = 0;
  private wasHeld = false;
  private pressedAt = 0;
  private spokeAt = 0;
  private wakeAt = 0;
  private n = 0;
  /** Wide awake, and looking on. */
  private out = false;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.way = -1;
    this.seats.length = 0;
    if (this.wakeAt) this.kit.l.host.blind(false);
    this.wakeAt = 0;
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { host } = this.kit.l;
    switch (ev.a) {
      case Late.Begin:
        this.way = ev.to ?? 0;
        this.seats.length = 0;
        Object.assign(this.desk, { x: ev.x, y: ev.y });
        Object.assign(this.seen, { x: ev.x, y: ev.y });
        this.dueAt = now + (ev.at ?? LATE_SEC) * 1000;
        this.beganAt = this.spokeAt = now;
        this.hinted = this.out = false;
        playSfx("schoolbell");
        return host.toast("Ninth period has begun. It began some time ago. Your seat is over there, everybody is looking, and there is something the matter with your legs.", 7000);
      case Late.Desk:
        Object.assign(this.desk, { x: ev.x, y: ev.y });
        if (ev.to !== 1) return;
        playSfx("boing");
        return this.kit.once("shy", "The desk has seen somebody coming, and is somewhere else.", 4000);
      case Late.Sit:
        this.seats.push(id);
        playSfx("land");
        if (id !== 0) return;
        host.note("late");
        host.say(SEATED[this.n++ % SEATED.length]!, 3000);
        return;
      case Late.Bell: {
        const list = ev.list ?? [], first = list[0];
        this.way = -1;
        this.seats.length = 0;
        playSfx("schoolbell");
        host.blind(true);
        this.wakeAt = now + 1500;
        const who = first === undefined ? "Nobody has found their seat. The lecture was on punctuality." : `${first === host.myId() ? "You were" : `${host.nameOf(first) ?? "Somebody"} was`} the first to sit down, and so the first to fall asleep.`;
        return host.toast(`${who} Everybody wakes up. They are in the same room. That was the bell for the end.`, 7600);
      }
    }
  }

  private get up(): boolean {
    return this.way >= 0 && !this.out && !this.seats.includes(0);
  }

  tick(now: number, dt: number): void {
    const { host } = this.kit.l;
    if (this.wakeAt && now > this.wakeAt) {
      this.wakeAt = 0;
      host.blind(false);
    }
    const k = Math.min(1, dt * 9);
    this.seen.x += (this.desk.x - this.seen.x) * k;
    this.seen.y += (this.desk.y - this.seen.y) * k;
    if (this.way < 0 || this.out) return;
    if (!this.up) return host.drift(0, 0);
    const i = host.intent(), held = Math.hypot(i.x, i.y) > 0.2;
    if (held && !this.wasHeld) this.heldSince = now;
    this.wasHeld = held;
    const v = steps(this.way, i.x, i.y, now - this.heldSince);
    host.drift(v.x, v.y);
    if (now - this.spokeAt > 11_000) {
      this.spokeAt = now;
      host.say(LOST[this.n++ % LOST.length]!, 2600);
    }
    if (!this.hinted && now - this.beganAt > HINT_MS) {
      this.hinted = true;
      const her = this.kit.resident("koishi"), text = HINTS[this.way as Way];
      if (her) this.kit.says(her, text, now, 7000);
      host.toast(`Koishi, who is asleep too: “${text}”`, 7000);
    }
    if (Math.floor(now / 1000) !== Math.floor((now - dt * 1000) / 1000)) tone(this.dueAt - now < 10_000 ? 980 : 740, 700, 0.03, 0.06, "square");
    if (Math.hypot(host.me.x - this.desk.x, host.me.y - this.desk.y) < DESK_REACH && now - this.pressedAt > 300) {
      this.pressedAt = now;
      this.send(Late.Sit);
    }
  }

  private send(a: Late): void {
    const { host } = this.kit.l;
    host.send({ k: "late", x: host.me.x, y: host.me.y, a });
  }

  deaf(): boolean {
    return this.way >= 0 && !this.out;
  }

  footing(): boolean {
    return this.way >= 0;
  }

  /** Out of it: one can always just wake up. */
  quit(): boolean {
    if (!this.up) return false;
    this.out = true;
    return true;
  }

  act(now: number): Act | null {
    const { me } = this.kit.l.host;
    if (this.way >= 0 || this.wakeAt || Math.hypot(me.x - ALTAR.x, me.y - ALTAR.y) > ALTAR_REACH - 0.2) return null;
    return {
      rank: 5, label: "Be late", run: () => {
        if (now - this.pressedAt < 700) return;
        this.pressedAt = now;
        this.send(Late.Begin);
      },
    };
  }

  slip(now: number): string | null {
    if (this.way < 0) return null;
    const left = Math.max(0, Math.ceil((this.dueAt - now) / 1000));
    if (this.out) return "You have pinched yourself. It is only a room.";
    return this.up ? `Your seat is over there. ${left} s` : `Seated. They are still taking the register. ${left} s`;
  }

  // ── Pictures ──

  private get table(): SpriteRef {
    return this.kit.ref("desk", 34, 30, (box) => {
      box(0, 4, 34, 10, "#2a1a14");
      box(1, 5, 32, 7, "#d79a5c");
      box(1, 5, 32, 2, "#f0be82");
      box(6, 6, 9, 5, "#fbfbf6");
      box(8, 8, 5, 1, "#9a9ab0");
      box(19, 7, 8, 1, "#d8432f");
      for (const x of [2, 28]) {
        box(x, 14, 4, 15, "#2a1a14");
        box(x + 1, 14, 2, 14, "#8a5a3a");
      }
      box(10, 0, 14, 5, "#2a1a14");
      box(11, 1, 12, 3, "#8a5a3a");
    });
  }

  private get cap(): SpriteRef {
    return this.kit.ref("cap", 26, 18, (box) => {
      box(3, 12, 20, 6, "#2a2440");
      box(4, 13, 18, 4, "#fbfbf6");
      for (let i = 0; i < 9; i++) {
        const w = 16 - i * 1.5;
        box(5 + i * 1.3, 11 - i, w, 2, "#2a2440");
        box(6 + i * 1.3, 11 - i, Math.max(1, w - 2), 2, i % 4 < 2 ? "#6f7fe0" : "#aab6ff");
      }
      box(20, 2, 6, 6, "#2a2440");
      box(21, 3, 4, 4, "#fff3b0");
    });
  }

  private get beam(): SpriteRef {
    return this.kit.ref("spot", 60, 26, (box) => {
      for (let y = 0; y < 26; y++) {
        const half = Math.sqrt(Math.max(0, 1 - ((y - 12.5) / 13) ** 2)) * 30;
        box(30 - half, y, half * 2, 1, "rgba(255,243,176,0.55)");
      }
    });
  }

  draw(now: number, solids: Solid[]): void {
    if (this.way < 0) return;
    const { l } = this.kit, { host } = l, d = this.seen, moves = Math.hypot(this.desk.x - d.x, this.desk.y - d.y) > 0.04;
    solids.push({ ref: this.beam, x: d.x, y: d.y - 0.2, z: 0, w: 60 + Math.sin(now * 0.004) * 4, h: 26, rot: 0, flat: true, bare: true });
    solids.push({ ref: this.table, x: d.x, y: d.y + 0.15, z: 15 + (moves ? Math.abs(Math.sin(now * 0.02)) * 4 : 0), w: 34, h: 30, rot: moves ? Math.sin(now * 0.02) * 0.08 : 0 });
    if (this.up) l.words("↓", d.x, d.y, 44 + Math.abs(Math.sin(now * 0.005)) * 8);
    for (const id of [0, ...[...host.entities().values()].map((e) => e.id)]) {
      const p = l.where(id);
      if (!p) continue;
      l.board(this.cap, p.x + 0.06, p.y - 0.02, p.z + 32, 24, 17, Math.sin(now * 0.003 + id) * 0.06);
      if (this.seats.includes(id)) for (let i = 0; i < 2; i++) {
        const u = (now / 1700 + i / 2) % 1;
        l.board(this.kit.zed, p.x + 0.3 + u * 0.4, p.y - 0.03, p.z + 34 + u * 22, 5 + u * 5, 5 + u * 5, 0.2, 1 - u);
      }
    }
  }
}

export const open = (l: HouseLender): HouseView => new HouseView(l, (kit) => [new LateView(kit)]);
