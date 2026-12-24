/** Pressed (`paper.ts`, rules in `shared/paper.ts`): people as thin as a page, and what can be done with a page. */
import { CRACK, inMansion, STACKS } from "../shared/mansion";
import { DRAUGHT, draughtAt, FOLD_REACH, FOLD_SEC, GRIMOIRE, Leaf, PAGE_REACH, PLANE_SPEED, PRESS_SEC } from "../shared/paper";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { slice, stride } from "./crowd";
import type { Act, Kit, Part } from "./parts";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const DOOR = { x: 31.5, y: 18.5 } as const;
const DOOR_REACH = 1.7;
const TURN_MS = 280;

interface Sheet {
  at: number;
  dir: Dir;
  /** 1 shows its face, -1 its back. */
  face: number;
  turnAt: number;
  plane: { x: number; y: number; tx: number; ty: number; at: number; sec: number } | null;
}

const cutouts = new Map<string, SpriteRef>();

/** Somebody, cut out with a margin. */
function cutout(ref: SpriteRef, key: string): SpriteRef {
  let out = cutouts.get(key);
  if (out) return out;
  if (cutouts.size > 200) cutouts.clear();
  const c = document.createElement("canvas"), g = c.getContext("2d")!;
  c.width = 36;
  c.height = 36;
  g.imageSmoothingEnabled = false;
  const put = (x: number, y: number) => g.drawImage(ref.img, ref.sx, ref.sy, ref.w, ref.h, 2 + x, 2 + y, 32, 32);
  for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) if (x || y) put(x, y);
  g.globalCompositeOperation = "source-in";
  g.fillStyle = "#fbf6e8";
  g.fillRect(0, 0, 36, 36);
  g.globalCompositeOperation = "source-over";
  put(0, 0);
  // The crease
  g.globalCompositeOperation = "source-atop";
  g.fillStyle = "rgba(255,255,255,.28)";
  g.fillRect(18, 0, 1, 36);
  cutouts.set(key, (out = { img: c, sx: 0, sy: 0, w: 36, h: 36 }));
  return out;
}

export class PaperView implements Part {
  readonly room = null;
  readonly kinds = ["page"] as const;
  private readonly sheets = new Map<number, Sheet>();
  private slamAt = -Infinity;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.sheets.clear();
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit;
    const { host } = l;
    const clock = host.clockSec(now);
    if (ev.a === Leaf.In) {
      const was = this.sheets.get(id);
      if (was) return;
      this.sheets.set(id, { at: ev.at ?? 0, dir: Dir.Down, face: 1, turnAt: -Infinity, plane: null });
      if (clock - (ev.at ?? 0) > 1) return;
      this.slamAt = now;
      playSfx("headbutt");
      if (id !== 0) return;
      host.shake(4, 200);
      host.settle();
      host.note("paper");
      host.toast("You had got as far as the second line. The book has shut, with you in it. You come out between pages 206 and 207.", 6000);
    } else if (ev.a === Leaf.Off) {
      if (!this.sheets.delete(id)) return;
      l.hop(id, now);
      playSfx("boing");
      if (id === 0 && inMansion(host.room())) host.toast("You shake yourself out. There is a crease down the middle, which will drop.", 3800);
    } else if (ev.a === Leaf.Fold) {
      const to = ev.to === host.myId() ? 0 : (ev.to ?? 0), s = this.sheets.get(to);
      if (!s) return;
      const tx = ev.tx ?? ev.x, ty = ev.ty ?? ev.y;
      s.plane = { x: ev.x, y: ev.y, tx, ty, at: ev.at ?? clock, sec: Math.hypot(tx - ev.x, ty - ev.y) / PLANE_SPEED };
      playSfx("shutter");
      if (to === 0) host.toast(id === 0 ? "You fold yourself along the dotted line." : `${host.nameOf(ev.id) ?? "Somebody"} folds you in half, turns down the corners, and takes aim.`, 3400);
      else if (id === 0) host.toast(`In half, corners down, and off goes ${host.nameOf(ev.to ?? 0) ?? "somebody"}.`, 2600);
    }
  }

  private seen(id: number): { x: number; y: number; dir: Dir; moving: boolean } | null {
    const { host } = this.kit.l;
    if (id === 0) return host.me;
    const e = host.entities().get(id), p = this.kit.l.where(id);
    return e && p ? { x: p.x, y: p.y, dir: e.dir, moving: e.moving } : null;
  }

  private blowing(now: number): number {
    const { host } = this.kit.l;
    const { y } = host.me;
    return host.room() === STACKS && y > DRAUGHT.y0 - 0.5 && y < DRAUGHT.y1 + 0.5 ? draughtAt(host.clockSec(now)) : 0;
  }

  tick(now: number, dt: number): void {
    const { host } = this.kit.l;
    const clock = host.clockSec(now);
    for (const [id, s] of this.sheets) {
      if (s.plane && clock > s.plane.at + s.plane.sec + 0.25) s.plane = null;
      const p = this.seen(id);
      if (!p || p.dir === s.dir) continue;
      if (p.dir !== Dir.Up && s.dir !== Dir.Up ? p.dir + s.dir === Dir.Left + Dir.Right : true) s.turnAt = now;
      s.dir = p.dir;
    }
    const mine = this.sheets.get(0);
    if (!mine) return;
    const f = mine.plane;
    if (f) {
      const u = clock - f.at;
      if (u < 0) return;
      const s = Math.min(1, u / f.sec);
      const dx = f.x + (f.tx - f.x) * s - host.me.x, dy = f.y + (f.ty - f.y) * s - host.me.y, d = Math.hypot(dx, dy);
      if (d > 5) mine.plane = null;
      else if (d > 0.1) host.tug((dx / d) * Math.min(90, d * 60) * dt, (dy / d) * Math.min(90, d * 60) * dt, true);
      return;
    }
    const blow = this.blowing(now);
    if (!blow) return;
    host.tug(blow * 30 * dt, 0, false);
    this.kit.once("draught", "There is a draught along here. You had never noticed it, when you had an inside.", 4400);
  }

  footing(): boolean {
    const mine = this.sheets.get(0), now = performance.now();
    return mine !== undefined && (mine.plane ? this.kit.l.host.clockSec(now) > mine.plane.at - 0.1 : this.blowing(now) !== 0);
  }

  holds(now: number): boolean {
    const s = this.sheets.get(0);
    if (!s) return false;
    // Not in the air: feet that are held cannot be towed
    const clock = this.kit.l.host.clockSec(now);
    return clock - s.at < PRESS_SEC || (s.plane !== null && clock < s.plane.at - 0.1);
  }

  hides(id: number): boolean {
    return this.sheets.has(id);
  }

  act(): Act | null {
    const { l } = this.kit;
    const { host } = l;
    const { me } = host;
    const mine = this.sheets.get(0), send = (a: Leaf, to = 0) => () => host.send({ k: "page", x: me.x, y: me.y, a, to });
    if (mine?.plane) return null;
    // Before the book: that is where they will be standing
    for (const id of this.sheets.keys()) {
      const p = id === 0 || this.sheets.get(id)!.plane ? null : this.seen(id);
      if (p && Math.hypot(p.x - me.x, p.y - me.y) < FOLD_REACH) return { rank: 3, label: `Fold ${host.nameOf(id) ?? "them"}`, run: send(Leaf.Fold, id) };
    }
    if (host.room() === STACKS) {
      if (Math.hypot(me.x - GRIMOIRE.x, me.y - GRIMOIRE.y) < PAGE_REACH) return mine ? { rank: 4, label: "Shake yourself out", run: send(Leaf.Off) } : { rank: 4, label: "Read it", run: send(Leaf.In) };
      if (Math.hypot(me.x - DOOR.x, me.y - DOOR.y) < DOOR_REACH) return mine ? { rank: 2, label: "Slip under the door", run: () => {
        playSfx("shutter");
        l.door(CRACK);
      } } : { rank: 6, label: "Look under the door", run: () => host.toast("There is a gap, and a light on. You would have to be a good deal thinner.", 3600) };
    }
    return mine ? { rank: 7, label: "Fold yourself", run: send(Leaf.Fold) } : null;
  }

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit;
    const { host } = l;
    const clock = host.clockSec(now);
    const slam = (now - this.slamAt) / 1000;
    if (host.room() === STACKS && slam < PRESS_SEC + 0.3) {
      const u = Math.min(1, slam / 0.16);
      solids.push({ ref: this.shut, x: GRIMOIRE.x, y: GRIMOIRE.y - 0.7, z: 24 + Math.max(0, Math.sin(slam * 26)) * 5 * (1 - slam), w: 104 - u * 46, h: 40 + u * 14, rot: Math.sin(slam * 34) * 0.06 });
    }
    for (const [id, s] of this.sheets) {
      const p = this.seen(id);
      if (!p || clock - s.at < PRESS_SEC) continue;
      const f = s.plane;
      if (f && clock > f.at - FOLD_SEC * 0.5) {
        this.plane(id, f, p, clock, now, solids);
        continue;
      }
      const step = stride(now, p.moving), body = slice(l, this.kit.sheet(id), p.dir, step);
      if (!body) continue;
      const ref = cutout(body, `${this.kit.sheet(id)}:${p.dir}:${step}`);
      const fold = f ? Math.max(0.15, 1 - (clock - f.at + FOLD_SEC) / (FOLD_SEC * 0.5)) : 1;
      const turn = Math.min(1, (now - s.turnAt) / TURN_MS), wide = Math.max(0.07, Math.abs(Math.cos(turn * Math.PI)));
      const blow = host.room() === STACKS && p.y > DRAUGHT.y0 - 0.5 && p.y < DRAUGHT.y1 + 0.5 ? draughtAt(clock) : 0;
      solids.push({ ref, x: p.x, y: p.y, z: 18 + Math.abs(blow) * 12, w: 36 * wide * fold, h: 36, rot: blow * 0.7 + Math.sin(now * 0.004 + id) * 0.05 });
    }
  }

  private plane(id: number, f: NonNullable<Sheet["plane"]>, p: { x: number; y: number }, clock: number, now: number, solids: Solid[]): void {
    const { l } = this.kit;
    const u = Math.max(0, Math.min(1, (clock - f.at) / f.sec)), dx = f.tx - f.x, dy = f.ty - f.y;
    const z = 24 + Math.sin(Math.min(1, u * 1.1) * Math.PI) * 34 + Math.sin(now * 0.008) * 2 - u * 16;
    const flat = Math.abs(dx) > Math.abs(dy), ref = flat ? this.dart(dx < 0) : this.tail;
    const rot = flat ? (dx < 0 ? -1 : 1) * (u - 0.4) * 0.35 : Math.sin(now * 0.006) * 0.2;
    solids.push({ ref, x: p.x, y: p.y, z, w: ref.w, h: ref.h, rot });
    const face = slice(l, this.kit.sheet(id), flat ? (dx < 0 ? Dir.Left : Dir.Right) : dy > 0 ? Dir.Up : Dir.Down, 1, 0, 18);
    if (face) solids.push({ ref: face, x: p.x, y: p.y - 0.02, z: z + 11, w: 22, h: 12.4, rot, bare: true });
  }

  private dart(left: boolean): SpriteRef {
    return this.kit.ref(left ? "dartl" : "dartr", 46, 18, (put) => {
      const box = (x: number, y: number, w: number, h: number, c: string) => put(left ? 46 - x - w : x, y, w, h, c);
      for (let i = 0; i < 12; i++) {
        box(i * 3, 1 + Math.floor(i * 0.5), 46 - i * 3 - (11 - i), 2, "#3a3048");
        box(i * 3 + 1, 1 + Math.floor(i * 0.5), 43 - i * 3 - (11 - i), 1, "#fffdf4");
      }
      for (let i = 0; i < 9; i++) box(8 + i * 2, 8 + i, 26 - i * 2, 1, i === 8 ? "#3a3048" : "#cfc6b4");
      box(38, 6, 7, 2, "#fffdf4");
    });
  }

  private get tail(): SpriteRef {
    return this.kit.ref("darttail", 40, 20, (box) => {
      for (let i = 0; i < 10; i++) {
        box(i * 2, i, 40 - i * 4, 1, i < 2 ? "#3a3048" : "#fffdf4");
        box(19 - Math.floor(i / 5), 9 + i, 2 + Math.floor(i / 5), 1, "#cfc6b4");
      }
    });
  }

  private get shut(): SpriteRef {
    return this.kit.ref("grimoire", 60, 50, (box) => {
      box(0, 0, 60, 50, "#1c0a24");
      box(1, 1, 58, 44, "#4a1a5c");
      box(1, 1, 58, 2, "#8a4aa8");
      box(3, 44, 55, 5, "#f6ebcc");
      box(20, 12, 20, 20, "#7a3ab0");
      box(24, 16, 12, 12, "#e8d0ff");
      for (const [x, y] of [[2, 2], [52, 2], [2, 38], [52, 38]] as const) box(x, y, 6, 6, "#d59d3a");
    });
  }
}
