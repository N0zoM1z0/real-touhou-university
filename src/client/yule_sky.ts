/** What it looks like from inside a snow globe (`yule.ts`) when somebody picks it up: hands, a face, and then all of it at once. */
import { Dir } from "../shared/protocol";
import { slice } from "./crowd";
import type { OutingLender } from "./outings";
import { CALM } from "./touch";

/** Seconds: the hands are there, it has been shaken, they have seen enough, they are gone. */
export const GRIP = 0.95;
const SHAKEN = 3;
const SEEN = 5.6;
/** By now there has been a good look at whoever it is. */
export const TOLD = 5.2;
export const GONE = 6.6;
const TILTS = [0, -6, 5.5, -6, 5, -3, 0];
const FLAKES = 170;

const ease = (u: number): number => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };

export class GlobeSky {
  /** Everybody's way of seeing it, one pixel for every dot of whoever is out there. */
  readonly face = document.createElement("canvas");
  private readonly snow = document.createElement("canvas");
  private readonly box = document.createElement("div");
  private readonly flakes = new Float32Array(FLAKES * 4);
  private last = 0;
  private tilted = false;

  constructor(private readonly l: OutingLender) {
    this.box.className = "globe-sky";
    this.box.setAttribute("aria-hidden", "true");
    this.box.append(this.face, this.snow);
    document.body.append(this.box);
  }

  /** Out of the way at once. */
  hide(): void {
    this.box.classList.remove("on");
    this.hush(false);
    this.tilted = false;
  }

  /** `s` since the shake was announced, `way` 1 or -1 for which side goes down first. */
  draw(s: number, look: string, way: number, now: number): void {
    if (s >= GONE) return this.hide();
    this.box.classList.add("on");
    this.hush(s < TOLD);
    this.paint(s, look, way);
    if (!this.tilted && s >= GRIP && s < GRIP + 0.5) {
      this.tilted = true;
      this.seed();
      if (!CALM) this.tilt(way);
    }
    this.blow(s, way, now);
  }

  /** Whatever was on the notices, it can wait. They hang just where the face goes. */
  private hush(on: boolean): void {
    document.getElementById("notices")?.classList.toggle("hushed", on);
  }

  private tilt(way: number): void {
    const long = Math.max(innerWidth / innerHeight, innerHeight / innerWidth);
    const frames = (cover: boolean): Keyframe[] => TILTS.map((d) => {
      const a = (Math.abs(d) * Math.PI) / 180;
      // Big enough to hide its own corners
      return { transform: `rotate(${d * way}deg)${cover ? ` scale(${(Math.cos(a) + long * Math.sin(a)).toFixed(3)})` : ""}`, easing: "ease-in-out" };
    });
    const ms = (SHAKEN - GRIP) * 1000;
    for (const id of ["game", "game-3d", "game-3d-hud"]) document.getElementById(id)?.animate(frames(true), ms);
    this.face.animate(frames(false), ms);
  }

  private paint(s: number, look: string, way: number): void {
    const head = slice(this.l, look, Dir.Down, 1, 0, 20, 3);
    const dot = Math.max(8, Math.round(Math.min(innerHeight / 38, innerWidth / 34)));
    const w = Math.ceil(innerWidth / dot) + 2, h = Math.ceil(innerHeight / dot) + 2;
    if (this.face.width !== w || this.face.height !== h) {
      this.face.width = w;
      this.face.height = h;
      this.face.style.width = `${w * dot}px`;
      this.face.style.height = `${h * dot}px`;
      this.face.style.left = `${(innerWidth - w * dot) / 2}px`;
    }
    const g = this.face.getContext("2d")!;
    g.imageSmoothingEnabled = false;
    g.clearRect(0, 0, w, h);
    const come = ease(s / 0.8) * (1 - ease((s - SEEN) / 0.8));
    // Closer, to see how everybody is getting on
    const near = ease((s - SHAKEN) / 0.7);
    if (head) g.drawImage(head.img, head.sx, head.sy, head.w, head.h, Math.round(w / 2 - 13), Math.round(-21 + come * (13 + near * 5)), 26, 20);
    const grip = ease(s / 0.7) * (1 - ease((s - SHAKEN - 0.3) / 0.6));
    if (grip > 0) for (const side of [-1, 1]) this.hand(g, side, w, Math.round(h * 0.42 + side * way * 2), grip);
  }

  private hand(g: CanvasRenderingContext2D, side: number, w: number, y: number, grip: number): void {
    const out = Math.round((1 - grip) * 12);
    const box = (x: number, top: number, bw: number, bh: number, c: string) => {
      g.fillStyle = c;
      g.fillRect(side < 0 ? x - out : w - x - bw + out, top, bw, bh);
    };
    for (const [i, long] of [6, 8, 8, 6].entries()) {
      const top = y - 8 + i * 4;
      box(0, top, long + 1, 5, "#7a4a3a");
      box(0, top + 1, long, 3, "#f3c8a8");
      box(0, top + 3, long, 1, "#dba383");
      box(long - 2, top + 1, 2, 2, "#ffe4d2");
    }
  }

  // ── Snow, everywhere at once ──

  private seed(): void {
    for (let i = 0; i < FLAKES; i++) this.flakes.set([Math.random(), 0.7 + Math.random() * 0.4, 0, -0.5 - Math.random() * 1.3], i * 4);
  }

  private blow(s: number, way: number, now: number): void {
    const w = Math.ceil(innerWidth / 4), h = Math.ceil(innerHeight / 4);
    if (this.snow.width !== w || this.snow.height !== h) {
      this.snow.width = w;
      this.snow.height = h;
    }
    const g = this.snow.getContext("2d")!;
    g.clearRect(0, 0, w, h);
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    if (!this.tilted) return;
    const shove = s < SHAKEN ? Math.sin((s - GRIP) * 8.5) * way * 3 : 0;
    g.fillStyle = "#ffffff";
    g.globalAlpha = 1 - ease((s - GONE + 1.2) / 1.2);
    for (let i = 0; i < FLAKES * 4; i += 4) {
      const f = this.flakes;
      f[i + 2]! += (shove + Math.sin(now / 400 + i) * 0.3 - f[i + 2]! * 1.6) * dt;
      f[i + 3]! += ((s < SHAKEN ? Math.sin((s - GRIP) * 6 + i) * 1.6 : 0) + 0.45 - f[i + 3]! * 1.1) * dt;
      f[i]! = (f[i]! + f[i + 2]! * dt + 1) % 1;
      f[i + 1]! += f[i + 3]! * dt;
      const big = i % 12 === 0 ? 2 : 1;
      g.fillRect(Math.round(f[i]! * w), Math.round(f[i + 1]! * h), big, big);
    }
  }
}
