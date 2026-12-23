/**
 * Alice's tiny campus, seen from above with one finger out (`tabletop.ts`). Loaded when somebody leans over the table.
 */
import type { TownGrid } from "../shared/grid";
import { openSheet } from "./sheet";
import type { SpriteBank, WorldEntityDef } from "./sprites";

const PX = 11;
const FELT: Readonly<Record<string, string>> = {
  W: "#4f93c4", S: "#8d9488", G: "#7fb35c", F: "#86ba62", Y: "#b9b46a", X: "#5f9150", C: "#6d9b56", N: "#35593f",
  P: "#d9c18f", D: "#e2cfa0", Q: "#e6dbc6", K: "#d3b78e", A: "#bd9a74", H: "#bd9a74", V: "#bd9a74", B: "#b9714e", R: "#a8442f",
};

export interface Tabletop {
  grid: TownGrid;
  sprites: SpriteBank;
  things: ReadonlyArray<WorldEntityDef>;
  tile(x: number, y: number): string;
  me: { x: number; y: number };
  others(): Iterable<{ x: number; y: number }>;
  /** False if the finger is still tired. */
  poke(x: number, y: number): boolean;
}

export function openTabletop(o: Tabletop): void {
  const { grid } = o;
  const W = grid.width * PX;
  const H = grid.height * PX;
  const model = document.createElement("canvas");
  model.width = W;
  model.height = H;
  const g = model.getContext("2d")!;
  for (let j = 0; j < grid.height; j++) {
    for (let i = 0; i < grid.width; i++) {
      const x = grid.originX + i;
      const y = grid.originY + grid.height - 1 - j;
      g.fillStyle = FELT[o.tile(x, y)] ?? FELT.G!;
      g.fillRect(i * PX, j * PX, PX, PX);
      // Felt has a nap
      g.fillStyle = (i * 7 + j * 13) % 5 < 2 ? "#ffffff14" : "#0000000d";
      g.fillRect(i * PX, j * PX, PX, PX);
    }
  }
  const k = PX / 32;
  g.imageSmoothingQuality = "high";
  for (const e of [...o.things].filter((e) => e.sprite).sort((a, b) => b.y - a.y)) {
    const ref = o.sprites.get(e.sprite!);
    if (!ref) continue;
    const cx = (e.x + (e.offX ?? 0) - grid.originX + 0.5) * PX;
    const cy = (grid.originY + grid.height - 1 - e.y - (e.offY ?? 0) + 0.5) * PX;
    // The table is on the table
    g.fillStyle = "#1b122033";
    g.beginPath();
    g.ellipse(cx, cy + 3, ref.w * k * 0.45, 3, 0, 0, Math.PI * 2);
    g.fill();
    g.drawImage(ref.img, ref.sx, ref.sy, ref.w, ref.h, cx - (e.pivotX ?? ref.w / 2) * k, cy + ((e.pivotY ?? 14) - ref.h) * k, ref.w * k, ref.h * k);
  }

  const body = document.createElement("div");
  body.className = "tabletop";
  body.style.setProperty("--shape", String(W / H));
  body.innerHTML = `<h2>The tiny campus</h2><p class="sub">Look with your eyes, please, not with your fingers. <i>A. M.</i></p>`;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  c.tabIndex = 0;
  c.setAttribute("role", "application");
  c.setAttribute("aria-label", "The campus from above. Arrow keys move your finger, Enter pokes.");
  const said = document.createElement("p");
  said.className = "said";
  said.setAttribute("aria-live", "polite");
  said.textContent = "The tiny people are moving. You can see yourself, leaning over a tiny table.";
  body.append(c, said);
  const ctx = c.getContext("2d")!;

  let fx = W / 2;
  let fy = H / 2;
  let shown = false;
  let down = -Infinity;
  const at = (x: number, y: number): [number, number] => [(x - grid.originX + 0.5) * PX, (grid.originY + grid.height - 1 - y + 0.5) * PX];
  const doll = (x: number, y: number, hat: string, coat: string): void => {
    const [px, py] = at(x, y).map(Math.round) as [number, number];
    ctx.fillStyle = "#1b1220";
    ctx.fillRect(px - 3, py - 9, 6, 11);
    ctx.fillStyle = coat;
    ctx.fillRect(px - 2, py - 3, 4, 4);
    ctx.fillStyle = "#ffe2c6";
    ctx.fillRect(px - 2, py - 6, 4, 3);
    ctx.fillStyle = hat;
    ctx.fillRect(px - 2, py - 8, 4, 2);
  };
  const paint = (now: number): void => {
    ctx.drawImage(model, 0, 0);
    for (const p of o.others()) doll(p.x, p.y, "#7c4a2c", "#5b7fb8");
    if (Math.floor(now / 400) % 4 > 0) doll(o.me.x, o.me.y, "#c9302c", "#fff4e0");
    if (!shown) return;
    const press = Math.max(0, 1 - Math.abs(now - down - 130) / 130);
    const y = fy - 16 * (1 - press);
    ctx.fillStyle = "#1b122044";
    ctx.beginPath();
    ctx.ellipse(fx, fy + 2, 9 + press * 4, 4 + press * 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.translate(fx, y);
    ctx.rotate(0.35);
    ctx.fillStyle = "#1b1220";
    ctx.beginPath();
    ctx.roundRect(-10, -150, 20, 152, 10);
    ctx.fill();
    ctx.fillStyle = "#f6cfae";
    ctx.beginPath();
    ctx.roundRect(-8, -150, 16, 150, 8);
    ctx.fill();
    ctx.fillStyle = "#fbe6d6";
    ctx.beginPath();
    ctx.roundRect(-5, -17, 10, 14, 5);
    ctx.fill();
    ctx.fillStyle = "#dca988";
    ctx.fillRect(-6, -52, 12, 2);
    ctx.fillRect(-5, -56, 10, 2);
    ctx.restore();
  };

  let live = true;
  const loop = (now: number): void => {
    if (!live) return;
    paint(now);
    requestAnimationFrame(loop);
  };
  const poke = (): void => {
    if (!o.poke(Math.round(grid.originX + fx / PX - 0.5), Math.round(grid.originY + grid.height - 0.5 - fy / PX))) {
      said.textContent = "Your finger is still tingling. Give it a moment.";
      return;
    }
    down = performance.now();
    said.textContent = "Poke. The felt is warm.";
  };
  const point = (e: PointerEvent): void => {
    const r = c.getBoundingClientRect();
    fx = ((e.clientX - r.left) / r.width) * W;
    fy = ((e.clientY - r.top) / r.height) * H;
    shown = true;
  };
  c.addEventListener("pointermove", point);
  c.addEventListener("pointerleave", () => (shown = false));
  c.addEventListener("pointerdown", (e) => {
    point(e);
    poke();
  });
  openSheet({
    label: "The tiny campus",
    className: "wide",
    body,
    onClose: () => {
      live = false;
      window.removeEventListener("keydown", keys, true);
    },
  });
  const keys = (e: KeyboardEvent): void => {
    if (document.activeElement !== c) return;
    const step: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const s = step[e.key];
    if (!s && e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    e.stopPropagation();
    shown = true;
    if (!s) return e.repeat ? undefined : poke();
    fx = Math.max(0, Math.min(W, fx + s[0] * PX));
    fy = Math.max(0, Math.min(H, fy + s[1] * PX));
  };
  window.addEventListener("keydown", keys, true);
  c.focus({ preventScroll: true });
  requestAnimationFrame(loop);
}
