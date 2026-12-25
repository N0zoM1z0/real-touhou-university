/**
 * Gensokyo Campus Stamp Rally Passport & Unlockable Player Aura Trails (`passport.ts`).
 *
 * Tracks 12 persistent campus exploration & activity stamps (`rtu.passport` in localStorage)
 * and unlocks 3 toggleable cosmetic aura trails rendered behind the local player outdoors:
 *   -  4 Stamps -> 🌸 Yuyuko's Phantom Butterflies
 *   -  8 Stamps -> ⏱ Sakuya's Silver Pocket-Watch Sparkles
 *   - 12 Stamps -> 💎 Flandre's Seven-Color Crystal Wings Trail
 *
 * Zero per-frame heap allocations in the 60fps trail renderer.
 */
import type { ViewRect } from "./interiorart/types";
import { playSfx } from "./sfx";
import { kept } from "./diary";
import { closeSheet, openSheet } from "./sheet";
import { safeLocalGet, safeLocalSet } from "./stored";

export type StampId =
  | "all_districts"
  | "bus_rider"
  | "cable_flyer"
  | "lake_rower"
  | "catapult_ace"
  | "gap_traveler"
  | "spell_caster"
  | "aya_reporter"
  | "lake_angler"
  | "incident_witness"
  | "landmark_secret"
  | "mochi_drummer";

export type TrailId = "none" | "yuyuko" | "sakuya" | "flandre";

export interface StampDef {
  id: StampId;
  icon: string;
  title: string;
  hint: string;
  hanko: string;
}

export interface TrailDef {
  id: TrailId;
  icon: string;
  name: string;
  requiredStamps: number;
  desc: string;
}

export const CAMPUS_DISTRICTS: ReadonlyArray<string> = [
  "Misty Lake & Forest of Magic",
  "Boundary Hall & Phantasm Mist",
  "Youkai Mountain & Genbu Ravine",
  "Hakurei Gate & Shrine Sanctuary",
  "Human Village & History Quarter",
  "Bamboo Forest of the Lost & Eientei",
];

export const CAMPUS_STAMPS: ReadonlyArray<StampDef> = [
  { id: "all_districts", icon: "🗺", title: "Grand Campus Walker", hint: "Visit all 6 Gensokyo campus districts", hanko: "巡" },
  { id: "bus_rider", icon: "🚌", title: "Loop Bus Commuter", hint: "Board the Gensokyo Campus Loop Bus", hanko: "車" },
  { id: "cable_flyer", icon: "🚠", title: "Sky Gondola Explorer", hint: "Ride any Kappa Aerial Cable Car line", hanko: "空" },
  { id: "lake_rower", icon: "🚣", title: "Misty Lake Boatman", hint: "Launch a Lotus Rowboat on Misty Lake", hanko: "舟" },
  { id: "catapult_ace", icon: "🎯", title: "Kappa Launcher Ace", hint: "Launch yourself from a Kappa Catapult", hanko: "飛" },
  { id: "gap_traveler", icon: "🌀", title: "Boundary Gap Traveler", hint: "Step through Yukari's Floating Gap", hanko: "境" },
  { id: "spell_caster", icon: "🎇", title: "Danmaku Showstopper", hint: "Cast an Outdoor Spell-Card Firework (G)", hanko: "符" },
  { id: "aya_reporter", icon: "📸", title: "Bunbunmaru Reporter", hint: "Snap a Front-Page Scoop with Photo Mode (P)", hanko: "写" },
  { id: "lake_angler", icon: "🎣", title: "Misty Lake Angler", hint: "Log 3+ catches in the Gensokyo Catchdex", hanko: "釣" },
  { id: "incident_witness", icon: "🌕", title: "Incident Watcher", hint: "Trigger a Gensokyo Incident Weather shift (I)", hanko: "異" },
  { id: "landmark_secret", icon: "⏱", title: "Campus Legend Seeker", hint: "Trigger Time Stop, Bronze Bell, Mecha, or Omikuji", hanko: "秘" },
  { id: "mochi_drummer", icon: "🍡", title: "Eientei Lunar Artisan", hint: "Finish an Eientei Mochi Pounding session", hanko: "餅" },
];

export const PASSPORT_TRAILS: ReadonlyArray<TrailDef> = [
  { id: "none", icon: "—", name: "Nothing", requiredStamps: 0, desc: "Just your own footsteps." },
  {
    id: "yuyuko",
    icon: "🌸",
    name: "Yuyuko's Phantom Butterflies",
    requiredStamps: 4,
    desc: "Glowing cherry-lavender butterflies flutter softly behind you.",
  },
  {
    id: "sakuya",
    icon: "⏱",
    name: "Sakuya's Silver Sparkles",
    requiredStamps: 8,
    desc: "Crisp silver-cyan time glints shimmer in your wake.",
  },
  {
    id: "flandre",
    icon: "💎",
    name: "Flandre's Seven-Color Crystal Wings",
    requiredStamps: 12,
    desc: "Radiant 7-color prism crystals orbit in twin wing arcs + rainbow sparkles!",
  },
];

const FLANDRE_COLORS = ["#ef4444", "#fb923c", "#facc15", "#4ade80", "#38bdf8", "#818cf8", "#e879f9"];

interface TrailParticle {
  active: boolean;
  px: number;
  py: number;
  vx: number;
  vy: number;
  age: number;
  maxAge: number;
  seed: number;
  color: string;
  kind: 1 | 2 | 3; // 1=butterfly, 2=silver sparkle, 3=prism diamond
}

const MAX_TRAIL = 36;

export interface PassportCallbacks {
  onToast: (text: string, durationMs?: number) => void;
  onChange?: (stampCount: number, total: number) => void;
}

export class PassportController {
  private readonly cb: PassportCallbacks;
  private readonly stamps = new Set<StampId>();
  private readonly visitedDistricts = new Set<string>();
  private activeTrail: TrailId = "none";
  private page: HTMLDivElement | null = null;

  // Zero-alloc pooled trail particles
  private readonly particles: TrailParticle[] = [];
  private spawnCursor = 0;
  private lastSpawnAt = 0;

  constructor(cb: PassportCallbacks) {
    this.cb = cb;
    for (let i = 0; i < MAX_TRAIL; i++) {
      this.particles.push({
        active: false,
        px: 0,
        py: 0,
        vx: 0,
        vy: 0,
        age: 0,
        maxAge: 1,
        seed: i * 1.73,
        color: "#f9a8d4",
        kind: 1,
      });
    }
    this.load();
  }

  private load(): void {
    try {
      const raw = safeLocalGet("rtu.passport");
      if (!raw) return;
      const parsed = JSON.parse(raw) as { stamps?: unknown; districts?: unknown; trail?: unknown };
      const validStamps = new Set<string>(CAMPUS_STAMPS.map((s) => s.id));
      if (Array.isArray(parsed.stamps)) {
        for (const s of parsed.stamps) {
          if (typeof s === "string" && validStamps.has(s)) this.stamps.add(s as StampId);
        }
      }
      const validDistricts = new Set<string>(CAMPUS_DISTRICTS);
      if (Array.isArray(parsed.districts)) {
        for (const d of parsed.districts) {
          if (typeof d === "string" && validDistricts.has(d)) this.visitedDistricts.add(d);
        }
      }
      if (
        (parsed.trail === "none" || parsed.trail === "yuyuko" || parsed.trail === "sakuya" || parsed.trail === "flandre") &&
        this.isTrailUnlocked(parsed.trail)
      ) {
        this.activeTrail = parsed.trail;
      }
    } catch {}
  }

  private save(): void {
    try {
      safeLocalSet(
        "rtu.passport",
        JSON.stringify({
          stamps: [...this.stamps],
          districts: [...this.visitedDistricts],
          trail: this.activeTrail,
        }),
      );
    } catch {}
  }

  getCount(): number {
    return this.stamps.size;
  }

  getTotal(): number {
    return CAMPUS_STAMPS.length;
  }

  hasStamp(id: StampId): boolean {
    return this.stamps.has(id);
  }

  getVisitedDistrictCount(): number {
    return this.visitedDistricts.size;
  }

  getTrail(): TrailId {
    return this.activeTrail;
  }

  get3DTrailParticles(): ReadonlyArray<{ active: boolean; px: number; py: number; age: number; maxAge: number; color: string }> {
    return this.particles;
  }

  isTrailUnlocked(trail: TrailId): boolean {
    const def = PASSPORT_TRAILS.find((t) => t.id === trail);
    if (!def) return false;
    return this.stamps.size >= def.requiredStamps;
  }

  setTrail(trail: TrailId): boolean {
    if (!this.isTrailUnlocked(trail)) return false;
    this.activeTrail = trail;
    this.save();
    return true;
  }

  recordDistrict(districtName: string): boolean {
    if (!CAMPUS_DISTRICTS.includes(districtName)) return false;
    if (this.visitedDistricts.has(districtName)) return false;
    this.visitedDistricts.add(districtName);
    this.save();
    if (this.visitedDistricts.size >= CAMPUS_DISTRICTS.length) {
      return this.award("all_districts");
    }
    return false;
  }

  award(id: StampId): boolean {
    if (this.stamps.has(id)) return false;
    this.stamps.add(id);
    const count = this.stamps.size;
    const def = CAMPUS_STAMPS.find((s) => s.id === id);

    // Check if this stamp unlocked a milestone aura trail!
    const unlockedTrail = PASSPORT_TRAILS.find((t) => t.requiredStamps > 0 && t.requiredStamps === count);
    if (unlockedTrail && this.activeTrail === "none") {
      this.activeTrail = unlockedTrail.id;
    }

    this.save();
    playSfx("stamp");
    this.cb.onChange?.(count, CAMPUS_STAMPS.length);

    if (unlockedTrail) {
      this.cb.onToast(
        `🎴 ${def?.title ?? id}: stamp ${count}. ${unlockedTrail.name} now follows you around.`,
        4600,
      );
    } else if (def) {
      this.cb.onToast(
        `🎴 New stamp: ${def.title} (${count} of ${CAMPUS_STAMPS.length})`,
        3600,
      );
    }
    this.render();
    return true;
  }

  isOpen(): boolean {
    return this.page !== null;
  }

  close(): void {
    if (this.page) closeSheet();
  }

  open(): void {
    const body = document.createElement("div");
    openSheet({ label: "Stamp card", className: "stamp-card", body, onClose: () => { this.page = null; } });
    this.page = body;
    this.render();
  }

  private render(): void {
    if (!this.page) return;
    const count = this.stamps.size;
    const cells = CAMPUS_STAMPS.map((s, i) => {
      const got = this.stamps.has(s.id);
      const hint = s.id === "all_districts" && !got ? `${s.hint} (${this.visitedDistricts.size}/${CAMPUS_DISTRICTS.length})` : s.hint;
      // Nobody presses a stamp perfectly straight
      const tilt = ((i * 37) % 23) - 11;
      return `<div><span class="hanko${got ? " got" : ""}" style="transform:rotate(${got ? tilt : 0}deg)" role="img" aria-label="${got ? "stamped" : "not yet"}">${got ? s.hanko : ""}</span><b>${s.title}</b>${got ? "" : `<small>${hint}</small>`}</div>`;
    }).join("");
    const vows = kept().map((v) => `<div><span class="hanko got" style="transform:rotate(-6deg)" role="img" aria-label="kept">達磨</span><b>${v.sash}</b><small>New Year ${v.year}. Kept, all three days.</small></div>`).join("");
    const trails = PASSPORT_TRAILS.map((t) => {
      const free = this.isTrailUnlocked(t.id);
      return `<button type="button" data-trail="${t.id}" aria-pressed="${this.activeTrail === t.id}" ${free ? "" : "disabled"}><b>${t.name}</b><small>${free ? t.desc : `at ${t.requiredStamps} stamps`}</small></button>`;
    }).join("");
    this.page.innerHTML = `<h2>Stamp card</h2><p class="sub">Real Touhou University, ${count} of ${CAMPUS_STAMPS.length} stamped</p>
      <div class="stamps">${cells}${vows}</div>
      <h2 style="font-size:18px;margin-top:20px">What follows you around</h2><div class="trails">${trails}</div>`;
    this.page.querySelectorAll<HTMLButtonElement>("button[data-trail]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!this.setTrail(btn.dataset.trail as TrailId)) return;
        playSfx("chat");
        this.render();
        this.page?.querySelector<HTMLButtonElement>(`[data-trail="${this.activeTrail}"]`)?.focus();
      });
    });
  }

  clearTrail(): void {
    for (let i = 0; i < MAX_TRAIL; i++) {
      this.particles[i]!.active = false;
    }
  }

  /** Advance unlocked player aura trail particles (60fps, zero heap allocations). */
  tickTrail(dt: number, now: number, px: number, py: number, moving: boolean, visible: boolean): void {
    const trail = this.activeTrail;
    if (trail !== "none" && visible) {
      const interval = moving ? (trail === "flandre" ? 75 : 95) : 260;
      if (now - this.lastSpawnAt >= interval) {
        this.lastSpawnAt = now;
        const p = this.particles[this.spawnCursor]!;
        this.spawnCursor = (this.spawnCursor + 1) % MAX_TRAIL;
        p.active = true;
        p.px = px + (Math.sin(now * 0.017 + this.spawnCursor) * 7);
        p.py = py + 2 + (Math.cos(now * 0.013 + this.spawnCursor) * 4);
        p.vx = Math.sin(now * 0.023 + this.spawnCursor * 2.1) * (trail === "yuyuko" ? 10 : 7);
        p.vy = trail === "yuyuko" ? -14 : trail === "sakuya" ? -10 : -12;
        p.age = 0;
        p.maxAge = trail === "yuyuko" ? 1.25 : 0.95;
        p.seed = this.spawnCursor * 1.9;
        if (trail === "yuyuko") {
          p.kind = 1;
          p.color = (this.spawnCursor & 1) === 0 ? "#f9a8d4" : "#e9d5ff";
        } else if (trail === "sakuya") {
          p.kind = 2;
          p.color = (this.spawnCursor & 1) === 0 ? "#e2e8f0" : "#7dd3fc";
        } else {
          p.kind = 3;
          p.color = FLANDRE_COLORS[this.spawnCursor % FLANDRE_COLORS.length]!;
        }
      }
    }

    for (let i = 0; i < MAX_TRAIL; i++) {
      const p = this.particles[i]!;
      if (!p.active) continue;
      p.age += dt;
      if (p.age >= p.maxAge) {
        p.active = false;
        continue;
      }
      p.px += p.vx * dt + (p.kind === 1 ? Math.sin(p.age * 7 + p.seed) * 14 * dt : 0);
      p.py += p.vy * dt;
    }
  }

  /** Draw unlocked player cosmetic trail + Flandre's orbiting seven-color crystal wing arcs! */
  drawTrail(ctx: CanvasRenderingContext2D, now: number, view: ViewRect, playerPx: number, playerPy: number): void {
    const trail = this.activeTrail;
    let hasActive = trail === "flandre" && Number.isFinite(playerPx);
    if (!hasActive) {
      for (let i = 0; i < MAX_TRAIL; i++) {
        if (this.particles[i]!.active) { hasActive = true; break; }
      }
    }
    if (!hasActive) return;

    const t = now * 0.001;
    ctx.save();

    // Draw trailing particles (Yuyuko butterflies, Sakuya silver sparkles, Flandre prism gems)
    for (let i = 0; i < MAX_TRAIL; i++) {
      const p = this.particles[i]!;
      if (!p.active) continue;
      if (p.px + 10 < view.minX || p.px - 10 > view.maxX || p.py + 10 < view.minY || p.py - 10 > view.maxY) continue;
      const frac = p.age / p.maxAge;
      const alpha = frac < 0.2 ? frac / 0.2 : Math.max(0, 1 - (frac - 0.2) / 0.8);
      ctx.globalAlpha = alpha * 0.92;
      ctx.fillStyle = p.color;

      if (p.kind === 1) {
        // Tiny fluttering Yuyuko phantom butterfly (2 animated wings!)
        const flap = 1.6 + Math.abs(Math.sin(t * 14 + p.seed)) * 2.4;
        ctx.fillRect(Math.round(p.px - flap - 0.5), Math.round(p.py - 1.5), Math.round(flap), 3);
        ctx.fillRect(Math.round(p.px + 0.5), Math.round(p.py - 1.5), Math.round(flap), 3);
      } else if (p.kind === 2) {
        // Crisp Sakuya 4-point silver pocket-watch glint
        const r = 3.2 * (1 - frac * 0.45);
        ctx.fillRect(Math.round(p.px - r), Math.round(p.py - 0.6), Math.round(r * 2), 1.4);
        ctx.fillRect(Math.round(p.px - 0.6), Math.round(p.py - r), 1.4, Math.round(r * 2));
      } else {
        // Flandre floating rainbow crystal diamond
        ctx.beginPath();
        ctx.moveTo(p.px, p.py - 3);
        ctx.lineTo(p.px + 2.2, p.py);
        ctx.lineTo(p.px, p.py + 3);
        ctx.lineTo(p.px - 2.2, p.py);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Flandre's iconic Seven-Color Crystal Wings gently hovering behind the local player!
    if (trail === "flandre" && Number.isFinite(playerPx) && Number.isFinite(playerPy)) {
      if (playerPx + 30 >= view.minX && playerPx - 30 <= view.maxX && playerPy + 30 >= view.minY && playerPy - 30 <= view.maxY) {
        ctx.globalAlpha = 0.86;
        for (let side = -1; side <= 1; side += 2) {
          for (let c = 0; c < 4; c++) {
            const color = FLANDRE_COLORS[(side < 0 ? c : c + 3) % FLANDRE_COLORS.length]!;
            const bob = Math.sin(t * 4.2 + c * 0.75 + side) * 1.6;
            const cx = playerPx + side * (9 + c * 4.2);
            const cy = playerPy - 9 - c * 2.1 + bob;
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.moveTo(cx, cy - 3.2);
            ctx.lineTo(cx + 2, cy);
            ctx.lineTo(cx, cy + 3.2);
            ctx.lineTo(cx - 2, cy);
            ctx.closePath();
            ctx.fill();
          }
        }
      }
    }

    ctx.restore();
  }
}
