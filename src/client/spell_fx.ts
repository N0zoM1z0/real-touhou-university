/**
 * Outdoor Touhou Spell-Card Fireworks & Danmaku Emote Wheel (`spell_fx.ts`).
 *
 * Press `G` (or tap HUD `🎇 Spell (G)`) to declare a sparkling outdoor Spell-Card Emote,
 * and press `Shift+G` (or tap `↻` / right-click / touch long-press the HUD button) to cycle between 4
 * iconic Touhou danmaku patterns:
 *   1. Hakurei Ofuda Ring   — Spirit Sign "Fantasy Seal"
 *   2. Marisa Star Spark    — Love Sign "Mini Master Spark"
 *   3. Cirno's ⑨ Frost Ring — Ice Sign "Icicle Fall ⑨"
 *   4. Yukari Gap Petals    — Boundary Sign "Gap Blossom"
 *
 * Nearby non-riding outdoor NPCs cheer locally with character-flavored speech bubbles!
 * Zero per-frame heap allocations (pre-allocated particle & ring pools).
 */
import type { TownGrid } from "../shared/grid";
import type { ViewRect } from "./interiorart/types";
import type { RemoteEntity } from "./net";
import { playSfx } from "./sfx";
import { safeLocalGet, safeLocalSet } from "./stored";

const TS = 32;
const COOLDOWN_MS = 1500;
const MAX_RINGS = 6;
const MAX_PARTICLES = 180;

export type SpellStyleId = "hakurei" | "marisa" | "cirno" | "yukari";

export interface SpellStyleMeta {
  id: SpellStyleId;
  icon: string;
  shortName: string;
  spellCard: string;
  ringColor: string;
  glowColor: string;
  palette: ReadonlyArray<string>;
  playerBubble: string;
  reactions: ReadonlyArray<string>;
}

export const SPELL_STYLES: ReadonlyArray<SpellStyleMeta> = [
  {
    id: "hakurei",
    icon: "⛩",
    shortName: "Ofuda Ring",
    spellCard: 'Spirit Sign "Fantasy Seal" (夢想封印)',
    ringColor: "#ef4444",
    glowColor: "rgba(254, 202, 202, 0.85)",
    palette: ["#fef2f2", "#ef4444", "#fca5a5", "#facc15"],
    playerBubble: '⛩ Spirit Sign "Fantasy Seal"!',
    reactions: [
      "Whoa, crisp Hakurei ofuda!",
      "So pretty! No incident today, right?",
      "Classic shrine danmaku!",
      "Ooh, dazzling vermilion seals!",
    ],
  },
  {
    id: "marisa",
    icon: "⭐",
    shortName: "Star Spark",
    spellCard: 'Love Sign "Mini Master Spark" (恋符)',
    ringColor: "#facc15",
    glowColor: "rgba(254, 240, 138, 0.9)",
    palette: ["#fde047", "#38bdf8", "#f472b6", "#4ade80", "#ffffff"],
    playerBubble: '⭐ Love Sign "Mini Master Spark", ze!',
    reactions: [
      "Whoa! Watch the eyebrows, ze!",
      "Dazzling starlight sparks!",
      "Marisa's gonna borrow that move!",
      "Ten out of ten brilliance!",
    ],
  },
  {
    id: "cirno",
    icon: "❄",
    shortName: "⑨ Frost Ring",
    spellCard: 'Ice Sign "Icicle Fall ⑨" (アイシクルフォール)',
    ringColor: "#38bdf8",
    glowColor: "rgba(186, 230, 253, 0.9)",
    palette: ["#e0f2fe", "#7dd3fc", "#38bdf8", "#ffffff"],
    playerBubble: '❄ Ice Sign "Icicle Fall ⑨"!',
    reactions: [
      "Brrr! Refreshing Misty Lake frost!",
      "Strongest spell on campus! (⑨/⑨)",
      "Careful, don't freeze the frogs!",
      "Sparkling ice crystals!",
    ],
  },
  {
    id: "yukari",
    icon: "🌀",
    shortName: "Gap Petals",
    spellCard: 'Boundary Sign "Gap Blossom" (境符)',
    ringColor: "#c084fc",
    glowColor: "rgba(233, 213, 255, 0.88)",
    palette: ["#c084fc", "#f43f5e", "#facc15", "#f5d0fe"],
    playerBubble: '🌀 Boundary Sign "Gap Blossom"!',
    reactions: [
      "Wait, did space just fold?!",
      "So elegant — classic Yukari flair!",
      "Ooh, shimmering gap ribbons!",
      "Lovely blossoms from beyond the barrier!",
    ],
  },
];

interface SpellRing {
  active: boolean;
  px: number;
  py: number;
  age: number;
  maxAge: number;
  styleIdx: number;
}

interface SpellParticle {
  active: boolean;
  px: number;
  py: number;
  vx: number;
  vy: number;
  age: number;
  maxAge: number;
  rot: number;
  vrot: number;
  size: number;
  styleIdx: number;
  color: string;
}

export interface SpellCastResult {
  ok: boolean;
  style: SpellStyleMeta;
  reactedCount: number;
  remainingMs: number;
}

export class SpellFireworksController {
  private styleIdx = 0;
  private lastCastAt = -COOLDOWN_MS;
  private lastCastStyleName = "";
  private readonly rings: SpellRing[] = [];
  private readonly particles: SpellParticle[] = [];

  constructor() {
    const saved = safeLocalGet("rtu.spellStyle");
    const found = SPELL_STYLES.findIndex((s) => s.id === saved);
    if (found >= 0) this.styleIdx = found;

    for (let i = 0; i < MAX_RINGS; i++) {
      this.rings.push({ active: false, px: 0, py: 0, age: 0, maxAge: 1, styleIdx: 0 });
    }
    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.particles.push({
        active: false,
        px: 0,
        py: 0,
        vx: 0,
        vy: 0,
        age: 0,
        maxAge: 1,
        rot: 0,
        vrot: 0,
        size: 3,
        styleIdx: 0,
        color: "#ffffff",
      });
    }
  }

  getStyle(): SpellStyleMeta {
    return SPELL_STYLES[this.styleIdx] ?? SPELL_STYLES[0]!;
  }

  /** Read-only access to pooled rings & particles for the 3D HD-2D renderer (`fx3d.ts`). */
  get3DState(): {
    rings: ReadonlyArray<{ active: boolean; px: number; py: number; age: number; maxAge: number; styleIdx: number }>;
    particles: ReadonlyArray<{ active: boolean; px: number; py: number; age: number; maxAge: number; size: number; color: string; styleIdx: number }>;
  } {
    return { rings: this.rings, particles: this.particles };
  }

  setStyle(id: SpellStyleId): SpellStyleMeta {
    const idx = SPELL_STYLES.findIndex((s) => s.id === id);
    if (idx >= 0) {
      this.styleIdx = idx;
      safeLocalSet("rtu.spellStyle", id);
    }
    return this.getStyle();
  }

  cycleStyle(): SpellStyleMeta {
    this.styleIdx = (this.styleIdx + 1) % SPELL_STYLES.length;
    const st = this.getStyle();
    safeLocalSet("rtu.spellStyle", st.id);
    return st;
  }

  /** True if a Spell-Card Firework was cast within `windowMs` (used by Bunbunmaru Camera!). */
  wasCastRecently(now: number, windowMs = 4500): { recent: boolean; spellName: string } {
    return {
      recent: this.lastCastAt > 0 && now - this.lastCastAt <= windowMs,
      spellName: this.lastCastStyleName,
    };
  }

  get styleIndex(): number {
    return this.styleIdx;
  }

  /** The fireworks alone, in any of the styles: ours, or somebody else's. */
  burst(gx: number, gy: number, grid: TownGrid, which: number): void {
    const styleIdx = which % SPELL_STYLES.length;
    const style = SPELL_STYLES[styleIdx]!;
    playSfx("spell");
    const maxY = grid.originY + grid.height - 1;
    const px = (gx + 0.5 - grid.originX) * TS;
    const py = (maxY - gy + 0.5) * TS - 6;

    // Allocate expanding spell circle ring
    let ring = this.rings.find((r) => !r.active) ?? this.rings[0]!;
    ring.active = true;
    ring.px = px;
    ring.py = py;
    ring.age = 0;
    ring.maxAge = 1.15;
    ring.styleIdx = styleIdx;

    // Spawn 28 symmetric danmaku burst particles from pre-allocated pool
    const count = 28;
    let cursor = 0;
    for (let i = 0; i < count; i++) {
      let slot: SpellParticle | null = null;
      for (let scan = 0; scan < MAX_PARTICLES; scan++) {
        const idx = (cursor + scan) % MAX_PARTICLES;
        if (!this.particles[idx]!.active) {
          slot = this.particles[idx]!;
          cursor = (idx + 1) % MAX_PARTICLES;
          break;
        }
      }
      if (!slot) {
        slot = this.particles[cursor]!;
        cursor = (cursor + 1) % MAX_PARTICLES;
      }
      const isOuter = i < 18;
      const angle = (i / (isOuter ? 18 : 10)) * Math.PI * 2 + (isOuter ? 0 : 0.31);
      const speed = isOuter ? 44 + (i % 3) * 14 : 24 + (i % 2) * 10;
      slot.active = true;
      slot.px = px + Math.cos(angle) * 5;
      slot.py = py + Math.sin(angle) * 5;
      slot.vx = Math.cos(angle) * speed;
      slot.vy = Math.sin(angle) * speed - 8;
      slot.age = 0;
      slot.maxAge = isOuter ? 1.35 + (i % 4) * 0.14 : 1.05 + (i % 3) * 0.12;
      slot.rot = angle;
      slot.vrot = (i % 2 === 0 ? 1 : -1) * (2.6 + (i % 3));
      slot.size = isOuter ? 4.2 : 3.2;
      slot.styleIdx = styleIdx;
      slot.color = style.palette[i % style.palette.length]!;
    }
  }

  cast(
    gx: number,
    gy: number,
    now: number,
    grid: TownGrid,
    entities?: Iterable<RemoteEntity>,
  ): SpellCastResult {
    const style = this.getStyle();
    const elapsed = now - this.lastCastAt;
    if (elapsed < COOLDOWN_MS) {
      return { ok: false, style, reactedCount: 0, remainingMs: Math.ceil(COOLDOWN_MS - elapsed) };
    }
    this.lastCastAt = now;
    this.lastCastStyleName = style.spellCard;
    this.burst(gx, gy, grid, this.styleIdx);

    // Trigger local cheering bubbles on up to 3 nearby non-riding outdoor NPCs!
    let reactedCount = 0;
    if (entities) {
      const nearby: Array<{ e: RemoteEntity; d2: number }> = [];
      for (const e of entities) {
        if (!e.isNpc || e.sitting) continue;
        const dx = e.tx - gx;
        const dy = e.ty - gy;
        const d2 = dx * dx + dy * dy;
        if (d2 <= 6.5 * 6.5) nearby.push({ e, d2 });
      }
      nearby.sort((a, b) => a.d2 - b.d2);
      const limit = Math.min(3, nearby.length);
      for (let i = 0; i < limit; i++) {
        const npc = nearby[i]!.e;
        const line = style.reactions[(i + Math.floor(now * 0.01)) % style.reactions.length]!;
        npc.chatText = line;
        npc.chatUntil = now + 3600;
        reactedCount++;
      }
    }

    return { ok: true, style, reactedCount, remainingMs: 0 };
  }

  tick(dt: number): void {
    for (let i = 0; i < MAX_RINGS; i++) {
      const r = this.rings[i]!;
      if (!r.active) continue;
      r.age += dt;
      if (r.age >= r.maxAge) r.active = false;
    }
    const drag = Math.exp(-dt * 1.9);
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = this.particles[i]!;
      if (!p.active) continue;
      p.age += dt;
      if (p.age >= p.maxAge) {
        p.active = false;
        continue;
      }
      p.px += p.vx * dt;
      p.py += p.vy * dt;
      p.vx *= drag;
      p.vy = p.vy * drag + 10 * dt;
      p.rot += p.vrot * dt;
    }
  }

  drawOverWorld(ctx: CanvasRenderingContext2D, _now: number, view: ViewRect): void {
    let anyActive = false;
    for (let i = 0; i < MAX_RINGS; i++) {
      if (this.rings[i]!.active) { anyActive = true; break; }
    }
    if (!anyActive) {
      for (let i = 0; i < MAX_PARTICLES; i++) {
        if (this.particles[i]!.active) { anyActive = true; break; }
      }
    }
    if (!anyActive) return;

    ctx.save();

    // 1. Expanding Touhou Magic Circle / Spell Rings
    for (let i = 0; i < MAX_RINGS; i++) {
      const r = this.rings[i]!;
      if (!r.active) continue;
      if (r.px + 100 < view.minX || r.px - 100 > view.maxX || r.py + 100 < view.minY || r.py - 100 > view.maxY) continue;
      const t = r.age / r.maxAge;
      const ease = 1 - (1 - t) * (1 - t);
      const radius = 10 + ease * 68;
      const alpha = (1 - t) * 0.85;
      const style = SPELL_STYLES[r.styleIdx] ?? SPELL_STYLES[0]!;

      ctx.globalAlpha = alpha;
      ctx.strokeStyle = style.ringColor;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(r.px, r.py, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Inner ornate dashed magic ring
      ctx.strokeStyle = style.glowColor;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(r.px, r.py, radius * 0.68, t * 4, t * 4 + Math.PI * 1.45);
      ctx.stroke();

      // Cirno's signature ⑨ emblem shimmer or Yukari golden gap slit inside ring
      if (style.id === "cirno" && t < 0.72) {
        ctx.fillStyle = "#e0f2fe";
        ctx.font = "bold 11px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("⑨", r.px, r.py - ease * 14);
      } else if (style.id === "yukari" && t < 0.75) {
        ctx.fillStyle = "#facc15";
        ctx.beginPath();
        ctx.ellipse(r.px, r.py, 7 * (1 - t * 0.4), 3.2 * (1 - t * 0.4), 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 2. Danmaku Particles (Ofuda talismans, 5-pt Stars, Frost Diamonds, Gap Petals)
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = this.particles[i]!;
      if (!p.active) continue;
      if (p.px + 12 < view.minX || p.px - 12 > view.maxX || p.py + 12 < view.minY || p.py - 12 > view.maxY) continue;
      const t = p.age / p.maxAge;
      const alpha = t < 0.2 ? t / 0.2 : Math.max(0, 1 - (t - 0.2) / 0.8);
      ctx.globalAlpha = alpha;

      ctx.save();
      ctx.translate(p.px, p.py);
      ctx.rotate(p.rot);
      const sz = p.size;

      if (p.styleIdx === 0) {
        // Hakurei Ofuda paper talisman + vermilion seal
        ctx.fillStyle = "#fef2f2";
        ctx.fillRect(-sz * 0.55, -sz * 0.9, sz * 1.1, sz * 1.8);
        ctx.fillStyle = p.color === "#fef2f2" ? "#dc2626" : p.color;
        ctx.fillRect(-sz * 0.28, -sz * 0.45, sz * 0.56, sz * 0.9);
      } else if (p.styleIdx === 1) {
        // Marisa Master Spark 5-point star
        ctx.fillStyle = p.color;
        ctx.beginPath();
        for (let k = 0; k < 10; k++) {
          const rad = k % 2 === 0 ? sz * 1.15 : sz * 0.48;
          const a = (k * Math.PI) / 5;
          const sx = Math.cos(a) * rad;
          const sy = Math.sin(a) * rad;
          if (k === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.closePath();
        ctx.fill();
      } else if (p.styleIdx === 2) {
        // Cirno Frost Diamond
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -sz * 1.2);
        ctx.lineTo(sz * 0.72, 0);
        ctx.lineTo(0, sz * 1.2);
        ctx.lineTo(-sz * 0.72, 0);
        ctx.closePath();
        ctx.fill();
      } else {
        // Yukari Gap Blossom Petal
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, sz * 1.1, sz * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.restore();
  }
}
