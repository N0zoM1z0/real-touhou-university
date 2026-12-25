/**
 * Dynamic Gensokyo Incident Weather & Day/Night Atmosphere Engine (`weather.ts`).
 *
 * Zero-dependency, 60fps viewport-culled Canvas 2D renderer supporting 4 canonical Touhou moods:
 *   - `clear`   : Natural sky (default): daylight, golden hour and lantern-lit night follow the campus clock
 *   - `scarlet` : Scarlet Mist Incident (紅霧異変) — crimson atmospheric haze & drifting mist ribbons
 *   - `night`   : Imperishable Full Moon Night (永夜異変) — indigo night wash, giant golden Full Moon
 *                 reflection on Misty Lake, boosted fireflies, and additive warm halos over EVERY
 *                 visible lantern, stall, bonfire, vending machine, cauldron, mushroom & bus headlight!
 *   - `snow`    : Perfect Cherry Blossom Snow (春雪異変) — pale twilight veil + swirling snow & sakura
 */
import { MIST_BANDS, mistAmount, mistSprite, mistX } from "./lake_mist";
import { goldenAmount, nightAmount, sunLean } from "../shared/campus_clock";
import type { TownGrid } from "../shared/grid";
import { Dir } from "../shared/protocol";
import type { LiveBus } from "./bus";
import type { ViewRect } from "./interiorart/types";
import type { FxDrawSlot } from "./outdoor_fx";
import { windowLight } from "./window_light";
import { drawGlow, drawGlowEllipse, type GlowTint } from "./glow_cache";
import { safeLocalGet, safeLocalSet } from "./stored";

const TS = 32;

export type IncidentWeather = "clear" | "scarlet" | "night" | "snow";

export interface WeatherMeta {
  id: IncidentWeather;
  shortLabel: string;
  title: string;
  toast: string;
}

export const WEATHER_MODES: ReadonlyArray<WeatherMeta> = [
  {
    id: "clear",
    shortLabel: "Clear",
    title: "Natural Sky",
    toast: "⛅ Incident Resolved — the sky follows the campus clock again.",
  },
  {
    id: "scarlet",
    shortLabel: "Scarlet mist",
    title: "Scarlet Mist Incident (紅霧異変)",
    toast: "🌫 Scarlet Mist Incident (紅霧異変) — Remilia dimmed the sun over Misty Lake!",
  },
  {
    id: "night",
    shortLabel: "Endless night",
    title: "Imperishable Full Moon Night (永夜異変)",
    toast: "🌕 Imperishable Night (永夜異変) — Campus lanterns & Misty Lake moonbeams glow!",
  },
  {
    id: "snow",
    shortLabel: "Spring snow",
    title: "Perfect Cherry Blossom Snow (春雪異変)",
    toast: "❄ Spring Snow Incident (春雪異変) — Petals & snow swirl across Gensokyo!",
  },
];

function hash01(n: number, salt: number): number {
  let h = Math.imul(n ^ salt, 374761393);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

interface WarmLightSpec {
  readonly r: number;
  readonly yFrac: number;
  readonly tint: GlowTint;
}

const WARM_LIGHT_PROPS: Readonly<Record<string, WarmLightSpec>> = {
  "touhou/props/paper_lantern_post.png": { r: 54, yFrac: 0.34, tint: "warm_lantern" },
  "touhou/props/stone_lantern.png": { r: 54, yFrac: 0.34, tint: "warm_lantern" },
  "touhou/props/festival_dango_stall.png": { r: 68, yFrac: 0.42, tint: "dango_gold" },
  "touhou/props/kingyo_stall.png": { r: 68, yFrac: 0.42, tint: "dango_gold" },
  "touhou/festival_yagura.png": { r: 86, yFrac: 0.45, tint: "dango_gold" },
  "touhou/props/autumn_bonfire.png": { r: 74, yFrac: 0.54, tint: "fire_amber" },
  "touhou/props/outside_vending.png": { r: 58, yFrac: 0.4, tint: "ice_vending" },
  "touhou/props/witch_cauldron.png": { r: 56, yFrac: 0.44, tint: "emerald_cauldron" },
  "touhou/props/mushroom_grove.png": { r: 44, yFrac: 0.5, tint: "cyan_spore" },
  "touhou/props/geyser_vent.png": { r: 48, yFrac: 0.62, tint: "fire_amber" },
  "touhou/props/boat_pier.png": { r: 44, yFrac: 0.3, tint: "warm_lantern" },
  "touhou/props/fishing_deck.png": { r: 44, yFrac: 0.3, tint: "warm_lantern" },
  "touhou/props/touhou_bus_stop.png": { r: 44, yFrac: 0.3, tint: "warm_lantern" },
  "touhou/hakurei_onsen.png": { r: 76, yFrac: 0.46, tint: "onsen_teal" },
  "touhou/phantasm_gate.png": { r: 62, yFrac: 0.5, tint: "violet_gap" },
  "touhou/props/yukari_gap_rift.png": { r: 62, yFrac: 0.5, tint: "violet_gap" },
};

/** Left and right eye in dragon_statue.png. */
export const DRAGON_EYES = [[38, 28], [47, 28]] as const;

/** It is day here, whatever it is everywhere else: `r` tiles about x, y. `z` is where the light comes from, in pixels. */
export interface Daylight {
  x: number;
  y: number;
  z: number;
  r: number;
}

let beams: HTMLCanvasElement | null = null;

/** Light in long wedges, to be turned slowly. */
function sunbeams(): HTMLCanvasElement {
  if (beams) return beams;
  const c = (beams = document.createElement("canvas")), n = 512, m = n / 2;
  c.width = c.height = n;
  const g = c.getContext("2d")!, fade = g.createRadialGradient(m, m, 30, m, m, m);
  // From its edge outwards: the thing itself is bright enough
  fade.addColorStop(0, "rgba(255,226,150,0)");
  fade.addColorStop(0.1, "rgba(255,226,150,0.1)");
  fade.addColorStop(0.16, "rgba(255,226,150,0.8)");
  fade.addColorStop(0.55, "rgba(255,196,110,0.3)");
  fade.addColorStop(1, "rgba(255,160,90,0)");
  g.fillStyle = fade;
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * Math.PI * 2 + hash01(i, 3) * 0.3, w = 0.07 + hash01(i, 8) * 0.12;
    g.beginPath();
    g.moveTo(m, m);
    g.lineTo(m + Math.cos(a - w) * n, m + Math.sin(a - w) * n);
    g.lineTo(m + Math.cos(a + w) * n, m + Math.sin(a + w) * n);
    g.fill();
  }
  return c;
}

export class WeatherController {
  /** Lent by whoever has the sun just now. */
  daylight: Daylight | null = null;
  mode: IncidentWeather = "clear";
  private prevMode: IncidentWeather = "clear";
  private transitionStart = 0;
  private readonly transitionMs = 800;
  /** Natural light from the campus clock; only applies while no incident is running. */
  private naturalNight = 0;
  private naturalGolden = 0;
  private lean = 0;
  private mist = 0;
  private day = 0;

  setCampusMinute(minute: number, day = 0): void {
    this.day = day;
    this.naturalNight = nightAmount(minute);
    this.naturalGolden = goldenAmount(minute);
    this.lean = sunLean(minute);
    this.mist = mistAmount(minute);
  }

  /** How deep the night is right now, 0..1, from the clock or an incident. */
  darkness(now: number): number {
    return this.nightWeight(now);
  }

  /** Is there a sun to hide from? */
  sunlit(now: number): boolean {
    return this.mode !== "scarlet" && this.nightWeight(now) < 0.4;
  }

  /** The dragon statue's eyes: white clear, blue rain, grey cloud, red for trouble. Right about seven days in ten. */
  dragonEye(): string {
    if (this.mode === "scarlet" || this.mode === "night") return "#ff3b30";
    if (this.mode === "snow") return "#5aa9ff";
    if (this.mist > 0.8) return "#8f97a3";
    const luck = Math.abs(Math.sin((this.day + 1) * 127.1) * 43758.5453) % 1;
    return luck < 0.7 ? "#ffffff" : luck < 0.85 ? "#5aa9ff" : "#8f97a3";
  }

  /** Mist on the lake, 0..1. Incidents bring their own. */
  lakeMist(now: number): number {
    return 0.3 + (this.mist - 0.3) * this.weightOf("clear", now);
  }

  get natural(): { night: number; golden: number } | null {
    return this.mode === "clear" ? { night: this.naturalNight, golden: this.naturalGolden } : null;
  }

  /** East-west position of the sun for 3D lighting: +1 east, -1 west. Incidents keep a fixed sun. */
  get sunEast(): number {
    return this.mode === "clear" && this.naturalNight < 0.9 ? -this.lean : 0.9;
  }

  /** What the world looks like right now, for code that only needs day/night (headlights, water, captions). */
  visualMode(): IncidentWeather {
    return this.mode === "clear" && this.naturalNight > 0.55 ? "night" : this.mode;
  }

  /** Darkness 0..1 including incidents. A natural night stays a little lighter than the Imperishable one. */
  private nightWeight(now: number): number {
    return Math.min(1, this.weightOf("night", now) + this.weightOf("clear", now) * this.naturalNight * 0.86);
  }

  /** Sun shadow for 2D placements: opacity, sideways lean and length (both relative to sprite height). */
  sunShadow(now: number): { alpha: number; lean: number; length: number } {
    const o = this.shadowOut;
    const night = this.nightWeight(now);
    const haze = this.weightOf("scarlet", now) * 0.55 + this.weightOf("snow", now) * 0.45;
    o.alpha = 0.26 * (1 - night * 0.7) * (1 - haze);
    // Incidents and moonlight have no travelling sun, so they use a fixed soft lean
    const w = this.weightOf("clear", now) * (1 - this.naturalNight);
    const lean = this.lean * w + 0.35 * (1 - w);
    o.lean = lean * 0.72;
    o.length = 0.26 + 0.1 * Math.abs(lean);
    return o;
  }
  private readonly shadowOut = { alpha: 0, lean: 0, length: 0 };

  constructor() {
    const saved = safeLocalGet("rtu.weather");
    if (saved === "clear" || saved === "scarlet" || saved === "night" || saved === "snow") {
      this.mode = saved;
      this.prevMode = saved;
    }
  }

  getMeta(m: IncidentWeather = this.mode): WeatherMeta {
    return WEATHER_MODES.find((w) => w.id === m) ?? WEATHER_MODES[0]!;
  }

  setMode(next: IncidentWeather, now: number): WeatherMeta {
    this.lentFrom = null;
    if (next !== this.mode) {
      this.turn(next, now);
      safeLocalSet("rtu.weather", next);
    }
    return this.getMeta(next);
  }

  private turn(next: IncidentWeather, now: number): void {
    this.prevMode = this.mode;
    this.mode = next;
    this.transitionStart = now;
  }

  /** What we had before today's came along. */
  private lentFrom: IncidentWeather | null = null;

  /** Weather that belongs to everybody and is not ours to keep. Choosing any other ends the loan. */
  lend(next: IncidentWeather | null, now: number): void {
    if (next !== null) {
      if (this.lentFrom !== null || next === this.mode) return;
      this.lentFrom = this.mode;
      this.turn(next, now);
    } else if (this.lentFrom !== null) {
      this.turn(this.lentFrom, now);
      this.lentFrom = null;
    }
  }

  cycle(now: number): WeatherMeta {
    const idx = WEATHER_MODES.findIndex((w) => w.id === this.mode);
    const next = WEATHER_MODES[(idx + 1) % WEATHER_MODES.length]!;
    return this.setMode(next.id, now);
  }

  private weightOf(target: IncidentWeather, now: number): number {
    const p = this.transitionStart > 0 ? Math.min(1, Math.max(0, (now - this.transitionStart) / this.transitionMs)) : 1;
    let w = 0;
    if (this.mode === target) w += p;
    if (this.prevMode === target) w += 1 - p;
    return w;
  }

  /** Draw giant Full Moon reflection on Misty Lake UNDER entities/boats during Imperishable Night! */
  drawUnderWorld(ctx: CanvasRenderingContext2D, now: number, view: ViewRect, grid: TownGrid): void {
    const nightW = this.nightWeight(now);
    if (nightW <= 0.02) return;
    const t = now * 0.001;
    const ox = grid.originX;
    const maxY = grid.originY + grid.height - 1;
    // Shimmering giant Full Moon reflection centered on Misty Lake (-13, 3)
    const mx = (-13 + 0.5 - ox) * TS;
    const my = (maxY - 3 + 0.5) * TS;
    if (mx + 90 < view.minX || mx - 90 > view.maxX || my + 90 < view.minY || my - 90 > view.maxY) return;

    ctx.save();
    drawGlow(ctx, mx, my, 76, "moon_gold", 0.48 * nightW);

    // Rippling horizontal moonbeam slices on the lake surface
    ctx.fillStyle = "#fef9c3";
    ctx.globalAlpha = 0.58 * nightW;
    for (let k = -4; k <= 4; k++) {
      const rw = Math.round(28 - Math.abs(k) * 4.2 + Math.sin(t * 2.4 + k * 1.1) * 4);
      const rx = Math.round(mx - rw * 0.5 + Math.sin(t * 1.7 + k * 0.9) * 3);
      const ry = Math.round(my + k * 6);
      if (rw > 4) ctx.fillRect(rx, ry, rw, 2);
    }
    ctx.restore();
  }

  private drawLakeMist(ctx: CanvasRenderingContext2D, now: number, view: ViewRect, grid: TownGrid): void {
    const alpha = this.lakeMist(now);
    const maxY = grid.originY + grid.height - 1;
    ctx.save();
    ctx.globalAlpha = 0.95 * alpha;
    for (let i = 0; i < MIST_BANDS.length; i++) {
      const b = MIST_BANDS[i]!;
      const w = b.w * TS, h = b.h * TS;
      const x = Math.round((mistX(i, now * 0.001) + 0.5 - grid.originX) * TS - w / 2);
      const y = Math.round((maxY - b.y + 0.5) * TS - h / 2);
      if (x + w < view.minX || x > view.maxX || y + h < view.minY || y > view.maxY) continue;
      ctx.drawImage(mistSprite(), x, y, w, h);
    }
    ctx.restore();
  }

  /** Draw atmospheric wash, drifting Scarlet Mist, Cherry Snow, and Imperishable Night lantern/bus light blooms! */
  drawOverWorld(
    ctx: CanvasRenderingContext2D,
    now: number,
    view: ViewRect,
    grid: TownGrid,
    drawPool: FxDrawSlot[],
    drawCount: number,
    buses?: ReadonlyArray<LiveBus>,
  ): void {
    this.drawLakeMist(ctx, now, view, grid);
    const scarletW = this.weightOf("scarlet", now);
    const nightW = this.nightWeight(now);
    const goldW = this.weightOf("clear", now) * this.naturalGolden;
    const snowW = this.weightOf("snow", now);
    if (scarletW <= 0.01 && nightW <= 0.01 && snowW <= 0.01 && goldW <= 0.01) {
      this.drawDragonEyes(ctx, drawPool, drawCount);
      return;
    }

    const t = now * 0.001;
    const vx = view.minX - 24;
    const vy = view.minY - 24;
    const vw = view.maxX - view.minX + 48;
    const vh = view.maxY - view.minY + 48;

    ctx.save();

    // 0. Golden hour: a warm multiply keeps the pixel art saturated instead of fogging it
    if (goldW > 0.01) {
      ctx.globalCompositeOperation = "multiply";
      ctx.globalAlpha = 0.62 * goldW;
      ctx.fillStyle = "#ffb27a";
      ctx.fillRect(vx, vy, vw, vh);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
    }

    // 1. Scarlet Mist Incident (紅霧異変) — warm crimson haze + drifting low mist ribbons (zero-alloc GPU sprites!)
    if (scarletW > 0.01) {
      ctx.fillStyle = "#9f1239";
      ctx.globalAlpha = 0.22 * scarletW;
      ctx.fillRect(vx, vy, vw, vh);
      ctx.globalAlpha = 1;
      for (let i = 0; i < 6; i++) {
        const yFrac = (i + 0.5) / 6;
        const speed = 18 + (i % 3) * 9;
        const rx = view.minX + ((((t * speed + i * 190) % (vw + 220)) + vw + 220) % (vw + 220)) - 110;
        const ry = view.minY + yFrac * vh + Math.sin(t * 0.7 + i * 1.4) * 14;
        drawGlowEllipse(ctx, rx, ry, 110, 48, "scarlet_mist", 0.18 * scarletW);
      }
    }

    // 2. Imperishable Full Moon Night (永夜異変) — cozy twilight wash + cached additive lantern & bus headlight blooms!
    if (nightW > 0.01) {
      // Multiplying by indigo keeps the colours; a flat veil only greys them
      ctx.globalCompositeOperation = "multiply";
      const day = this.daylight && this.daylight.r > 0.3 ? this.daylight : null;
      const dx = day ? (day.x + 0.5 - grid.originX) * TS : 0, dy = day ? (grid.originY + grid.height - 1 - day.y + 0.5) * TS : 0, dr = day ? day.r * TS : 0;
      if (day) {
        // One fill for the day, the dawn round it and the night outside, so that there is no seam anywhere
        const sky = ctx.createRadialGradient(dx, dy, dr * 0.3, dx, dy, dr);
        for (const [at, c] of [[0, "#ffffff"], [0.42, "#fff8e4"], [0.64, "#ffdca6"], [0.8, "#f0a78c"], [0.91, "#8f74a8"], [1, "#465296"]] as const) sky.addColorStop(at, c);
        ctx.fillStyle = sky;
      } else ctx.fillStyle = "#465296";
      ctx.globalAlpha = 0.94 * nightW;
      ctx.fillRect(vx, vy, vw, vh);
      ctx.globalCompositeOperation = "source-over";
      // Then the windows come on, and light spills out over each doorstep
      ctx.globalAlpha = nightW;
      for (let i = 0; i < drawCount; i++) {
        const ent = drawPool[i]?.ent;
        if (!ent || !ent.sprite || !ent._img || ent._drawX === undefined || ent._drawY === undefined) continue;
        const lit = windowLight(ent.sprite, ent._img);
        if (lit) ctx.drawImage(lit, ent._drawX, ent._drawY);
      }
      ctx.globalAlpha = 1;

      // Additive warm illumination over every visible glowing campus prop & bus headlight (ZERO createRadialGradient!)
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < drawCount; i++) {
        const ent = drawPool[i]?.ent;
        if (!ent || !ent.sprite || ent._drawX === undefined || ent._drawY === undefined || ent._w === undefined || ent._h === undefined) {
          continue;
        }
        if (ent._img && windowLight(ent.sprite, ent._img)) {
          const moonlit = ent.sprite === "touhou/eientei_clinic.png";
          drawGlowEllipse(ctx, ent._drawX + ent._w * 0.5, ent._drawY + ent._h + 6, ent._w * 0.42, 34, moonlit ? "moon_gold" : "warm_lantern", 0.3 * nightW);
          continue;
        }
        const light = WARM_LIGHT_PROPS[ent.sprite];
        if (!light) continue;
        const cx = ent._drawX + ent._w * 0.5;
        const cy = ent._drawY + ent._h * light.yFrac;
        const flk = 0.38 + 0.06 * Math.sin(t * 3.4 + cx * 0.09);
        drawGlow(ctx, cx, cy, light.r, light.tint, flk * nightW);
      }

      // Warm Campus Loop Bus headlight cones shining into the Gensokyo night!
      if (buses && buses.length > 0) {
        const ox = grid.originX;
        const maxY = grid.originY + grid.height - 1;
        for (let i = 0; i < buses.length; i++) {
          const b = buses[i]!;
          const bx = (b.x + 0.5 - ox) * TS;
          const by = (maxY - b.y + 0.5) * TS;
          if (bx + 90 < view.minX || bx - 90 > view.maxX || by + 90 < view.minY || by - 90 > view.maxY) continue;
          const dx = b.dir === Dir.Right ? 34 : b.dir === Dir.Left ? -34 : 0;
          const dy = b.dir === Dir.Down ? 28 : b.dir === Dir.Up ? -28 : 0;
          drawGlow(ctx, bx + dx, by + dy, 56, "bus_headlight", 0.45 * nightW);
        }
      }

      if (day && day.r < 24) {
        const cy = dy + 14 - day.z, w = dr * 2.3, turn = now * 0.00006;
        for (const [a, k] of [[turn, 0.27], [-turn * 1.4 + 1, 0.19]] as const) {
          ctx.save();
          ctx.translate(dx, cy);
          ctx.rotate(a);
          ctx.globalAlpha = k * nightW;
          ctx.drawImage(sunbeams(), -w / 2, -w / 2, w, w);
          ctx.restore();
        }
        ctx.globalAlpha = 1;
        drawGlow(ctx, dx, cy, Math.min(150, dr * 0.75), "fire_amber", 0.16 * nightW);
      }

      // Boosted golden night fireflies drifting across viewport (zero per-particle string allocs!)
      ctx.globalCompositeOperation = "source-over";
      for (let k = 0; k < 24; k++) {
        const fx = view.minX + hash01(k * 73, 13) * vw + Math.sin(t * 0.9 + k * 2.1) * 20;
        const fy = view.minY + hash01(k * 91, 29) * vh + Math.cos(t * 0.8 + k * 1.7) * 16;
        const pulse = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 3.1 + k * 1.9));
        ctx.globalAlpha = pulse * nightW;
        ctx.fillStyle = k % 3 === 0 ? "#a7f3d0" : "#fef08a";
        ctx.fillRect(Math.round(fx), Math.round(fy), 2, 2);
      }
      ctx.globalAlpha = 1;
    }

    // 3. Perfect Cherry Blossom Snow (春雪異変) — crisp swirling snowflakes & cherry petals (zero string allocs!)
    if (snowW > 0.01) {
      ctx.fillStyle = "#e0e7ff";
      ctx.globalAlpha = 0.14 * snowW;
      ctx.fillRect(vx, vy, vw, vh);
      for (let k = 0; k < 56; k++) {
        const sp = 22 + hash01(k, 7) * 32;
        const sx = view.minX + ((((hash01(k, 19) * vw + t * (12 + (k % 5) * 4)) % vw) + vw) % vw) + Math.sin(t * 2.2 + k) * 6;
        const sy = view.minY + ((((hash01(k, 31) * vh + t * sp) % vh) + vh) % vh);
        const isPetal = k % 4 === 0;
        ctx.globalAlpha = (isPetal ? 0.88 : 0.92) * snowW;
        ctx.fillStyle = isPetal ? "#ffb6d4" : "#f8fafc";
        const sz = k % 3 === 0 ? 3 : 2;
        ctx.fillRect(Math.round(sx), Math.round(sy), sz, isPetal ? 2 : sz);
      }
      ctx.globalAlpha = 1;
    }

    ctx.restore();
    this.drawDragonEyes(ctx, drawPool, drawCount);
  }

  /** Last of all, so they shine through the dark. */
  private drawDragonEyes(ctx: CanvasRenderingContext2D, drawPool: ReadonlyArray<FxDrawSlot>, drawCount: number): void {
    for (let i = 0; i < drawCount; i++) {
      const ent = drawPool[i]?.ent;
      if (ent?.sprite !== "touhou/dragon_statue.png" || ent._drawX === undefined || ent._drawY === undefined) continue;
      ctx.fillStyle = this.dragonEye();
      for (const [ex, ey] of DRAGON_EYES) ctx.fillRect(ent._drawX + ex, ent._drawY + ey, 3, 2);
    }
  }
}
