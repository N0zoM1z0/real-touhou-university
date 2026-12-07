/**
 * Dynamic Gensokyo Incident Weather & Day/Night Atmosphere Engine (`weather.ts`).
 *
 * Zero-dependency, 60fps viewport-culled Canvas 2D renderer supporting 4 canonical Touhou moods:
 *   - `clear`   : Clear Gensokyo Day (default sunlit campus)
 *   - `scarlet` : Scarlet Mist Incident (紅霧異変) — crimson atmospheric haze & drifting mist ribbons
 *   - `night`   : Imperishable Full Moon Night (永夜異変) — indigo night wash, giant golden Full Moon
 *                 reflection on Misty Lake, boosted fireflies, and additive warm halos over EVERY
 *                 visible lantern, stall, bonfire, vending machine, cauldron, mushroom & bus headlight!
 *   - `snow`    : Perfect Cherry Blossom Snow (春雪異変) — pale twilight veil + swirling snow & sakura
 */
import type { TownGrid } from "../shared/grid";
import { Dir } from "../shared/protocol";
import type { LiveBus } from "./bus";
import type { ViewRect } from "./interiorart/types";
import type { FxDrawSlot } from "./outdoor_fx";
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
    shortLabel: "☀ Day (I)",
    title: "Clear Gensokyo Day",
    toast: "☀ Incident Resolved — Clear Sunlight over Gensokyo University!",
  },
  {
    id: "scarlet",
    shortLabel: "🌫 Scarlet (I)",
    title: "Scarlet Mist Incident (紅霧異変)",
    toast: "🌫 Scarlet Mist Incident (紅霧異変) — Remilia dimmed the sun over Misty Lake!",
  },
  {
    id: "night",
    shortLabel: "🌕 Full Moon (I)",
    title: "Imperishable Full Moon Night (永夜異変)",
    toast: "🌕 Imperishable Night (永夜異変) — Campus lanterns & Misty Lake moonbeams glow!",
  },
  {
    id: "snow",
    shortLabel: "❄ Snow (I)",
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
  readonly col: string;
}

const WARM_LIGHT_PROPS: Readonly<Record<string, WarmLightSpec>> = {
  "touhou/props/paper_lantern_post.png": { r: 54, yFrac: 0.34, col: "rgba(255, 204, 108," },
  "touhou/props/stone_lantern.png": { r: 54, yFrac: 0.34, col: "rgba(255, 204, 108," },
  "touhou/props/festival_dango_stall.png": { r: 68, yFrac: 0.42, col: "rgba(255, 188, 98," },
  "touhou/props/kingyo_stall.png": { r: 68, yFrac: 0.42, col: "rgba(255, 188, 98," },
  "touhou/festival_yagura.png": { r: 86, yFrac: 0.45, col: "rgba(255, 178, 96," },
  "touhou/props/autumn_bonfire.png": { r: 74, yFrac: 0.54, col: "rgba(255, 148, 62," },
  "touhou/props/outside_vending.png": { r: 58, yFrac: 0.4, col: "rgba(186, 238, 255," },
  "touhou/props/witch_cauldron.png": { r: 56, yFrac: 0.44, col: "rgba(96, 250, 186," },
  "touhou/props/mushroom_grove.png": { r: 44, yFrac: 0.5, col: "rgba(134, 214, 255," },
  "touhou/props/geyser_vent.png": { r: 48, yFrac: 0.62, col: "rgba(251, 146, 60," },
  "touhou/props/boat_pier.png": { r: 44, yFrac: 0.3, col: "rgba(255, 214, 124," },
  "touhou/props/fishing_deck.png": { r: 44, yFrac: 0.3, col: "rgba(255, 214, 124," },
  "touhou/props/touhou_bus_stop.png": { r: 44, yFrac: 0.3, col: "rgba(255, 214, 124," },
  "touhou/hakurei_onsen.png": { r: 76, yFrac: 0.46, col: "rgba(154, 244, 238," },
  "touhou/phantasm_gate.png": { r: 62, yFrac: 0.5, col: "rgba(216, 148, 255," },
  "touhou/props/yukari_gap_rift.png": { r: 62, yFrac: 0.5, col: "rgba(216, 148, 255," },
};

export class WeatherController {
  mode: IncidentWeather = "clear";
  private prevMode: IncidentWeather = "clear";
  private transitionStart = 0;
  private readonly transitionMs = 800;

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
    if (next !== this.mode) {
      this.prevMode = this.mode;
      this.mode = next;
      this.transitionStart = now;
      safeLocalSet("rtu.weather", next);
    }
    return this.getMeta(next);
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
    const nightW = this.weightOf("night", now);
    if (nightW <= 0.02) return;
    const t = now * 0.001;
    const ox = grid.originX;
    const maxY = grid.originY + grid.height - 1;
    // Shimmering giant Full Moon reflection centered on Misty Lake (-13, 3)
    const mx = (-13 + 0.5 - ox) * TS;
    const my = (maxY - 3 + 0.5) * TS;
    if (mx + 90 < view.minX || mx - 90 > view.maxX || my + 90 < view.minY || my - 90 > view.maxY) return;

    ctx.save();
    const grad = ctx.createRadialGradient(mx, my, 8, mx, my, 76);
    grad.addColorStop(0, `rgba(254, 249, 195, ${0.46 * nightW})`);
    grad.addColorStop(0.45, `rgba(253, 224, 71, ${0.22 * nightW})`);
    grad.addColorStop(1, "rgba(253, 224, 71, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(mx - 78, my - 78, 156, 156);

    // Rippling horizontal moonbeam slices on the lake surface
    ctx.fillStyle = `rgba(254, 249, 195, ${0.58 * nightW})`;
    for (let k = -4; k <= 4; k++) {
      const rw = Math.round(28 - Math.abs(k) * 4.2 + Math.sin(t * 2.4 + k * 1.1) * 4);
      const rx = Math.round(mx - rw * 0.5 + Math.sin(t * 1.7 + k * 0.9) * 3);
      const ry = Math.round(my + k * 6);
      if (rw > 4) ctx.fillRect(rx, ry, rw, 2);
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
    const scarletW = this.weightOf("scarlet", now);
    const nightW = this.weightOf("night", now);
    const snowW = this.weightOf("snow", now);
    if (scarletW <= 0.01 && nightW <= 0.01 && snowW <= 0.01) return;

    const t = now * 0.001;
    const vx = view.minX - 24;
    const vy = view.minY - 24;
    const vw = view.maxX - view.minX + 48;
    const vh = view.maxY - view.minY + 48;

    ctx.save();

    // 1. Scarlet Mist Incident (紅霧異変) — warm crimson haze + drifting low mist ribbons!
    if (scarletW > 0.01) {
      ctx.fillStyle = `rgba(159, 18, 57, ${0.22 * scarletW})`;
      ctx.fillRect(vx, vy, vw, vh);
      for (let i = 0; i < 6; i++) {
        const yFrac = (i + 0.5) / 6;
        const speed = 18 + (i % 3) * 9;
        const rx = view.minX + ((((t * speed + i * 190) % (vw + 220)) + vw + 220) % (vw + 220)) - 110;
        const ry = view.minY + yFrac * vh + Math.sin(t * 0.7 + i * 1.4) * 14;
        const g = ctx.createRadialGradient(rx, ry, 10, rx, ry, 110);
        g.addColorStop(0, `rgba(244, 63, 94, ${0.18 * scarletW})`);
        g.addColorStop(1, "rgba(244, 63, 94, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(rx - 110, ry - 48, 220, 96);
      }
    }

    // 2. Imperishable Full Moon Night (永夜異変) — cozy twilight wash + additive lantern & bus headlight blooms!
    if (nightW > 0.01) {
      ctx.fillStyle = `rgba(15, 23, 66, ${0.46 * nightW})`;
      ctx.fillRect(vx, vy, vw, vh);

      // Additive warm illumination over every visible glowing campus prop & bus headlight!
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < drawCount; i++) {
        const ent = drawPool[i]?.ent;
        if (!ent || !ent.sprite || ent._drawX === undefined || ent._drawY === undefined || ent._w === undefined || ent._h === undefined) {
          continue;
        }
        const light = WARM_LIGHT_PROPS[ent.sprite];
        if (!light) continue;
        const cx = ent._drawX + ent._w * 0.5;
        const cy = ent._drawY + ent._h * light.yFrac;
        const flk = 0.38 + 0.06 * Math.sin(t * 3.4 + cx * 0.09);
        const r = light.r;
        const g = ctx.createRadialGradient(cx, cy, 3, cx, cy, r);
        g.addColorStop(0, `${light.col} ${(flk * nightW).toFixed(3)})`);
        g.addColorStop(0.55, `${light.col} ${(flk * 0.35 * nightW).toFixed(3)})`);
        g.addColorStop(1, `${light.col} 0)`);
        ctx.fillStyle = g;
        ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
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
          const hx = bx + dx;
          const hy = by + dy;
          const g = ctx.createRadialGradient(hx, hy, 4, hx, hy, 56);
          g.addColorStop(0, `rgba(254, 243, 199, ${(0.45 * nightW).toFixed(3)})`);
          g.addColorStop(1, "rgba(254, 243, 199, 0)");
          ctx.fillStyle = g;
          ctx.fillRect(hx - 56, hy - 56, 112, 112);
        }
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
  }
}
