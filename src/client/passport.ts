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
  { id: "none", icon: "—", name: "No Aura Trail", requiredStamps: 0, desc: "Classic clean footsteps." },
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
  private modalEl: HTMLDivElement | null = null;
  private keyHandler: ((e: KeyboardEvent) => void) | null = null;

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
        `📖 Stamp #${count}: ${def?.title ?? id}! ✨ UNLOCKED ${unlockedTrail.icon} ${unlockedTrail.name}!`,
        4600,
      );
    } else if (def) {
      this.cb.onToast(
        `📖 New Campus Stamp: ${def.icon} ${def.title} (${count}/${CAMPUS_STAMPS.length})!`,
        3600,
      );
    }
    if (this.modalEl) this.renderModalContents();
    return true;
  }

  isOpen(): boolean {
    return this.modalEl !== null;
  }

  close(): void {
    if (this.keyHandler) {
      window.removeEventListener("keydown", this.keyHandler, true);
      this.keyHandler = null;
    }
    if (this.modalEl) {
      this.modalEl.remove();
      this.modalEl = null;
    }
  }

  open(): void {
    this.close();
    const overlay = document.createElement("div");
    overlay.id = "passport-modal";
    overlay.style.cssText =
      "position:fixed;inset:0;z-index:46;display:flex;align-items:center;justify-content:center;" +
      "background:rgba(10,8,14,0.74);backdrop-filter:blur(4px);padding:12px;font-family:system-ui,sans-serif;";

    const card = document.createElement("div");
    card.id = "passport-card";
    card.style.cssText =
      "width:min(540px,96vw);max-height:88vh;overflow-y:auto;" +
      "background:linear-gradient(180deg,rgba(28,22,26,0.98),rgba(18,16,22,0.98));" +
      "border:1.5px solid rgba(251,191,36,0.52);border-radius:14px;padding:16px 18px;color:#f4f4f5;" +
      "box-shadow:0 24px 60px rgba(0,0,0,0.76);";

    overlay.appendChild(card);
    document.body.appendChild(overlay);
    this.modalEl = overlay;

    overlay.addEventListener("pointerdown", (ev) => {
      if (ev.target === overlay) this.close();
    });

    this.keyHandler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        this.close();
      }
    };
    window.addEventListener("keydown", this.keyHandler, true);
    this.renderModalContents();
  }

  private renderModalContents(): void {
    const card = this.modalEl?.querySelector<HTMLDivElement>("#passport-card");
    if (!card) return;
    const count = this.stamps.size;
    const total = CAMPUS_STAMPS.length;
    const pct = Math.round((count / total) * 100);

    const trailButtons = PASSPORT_TRAILS.map((t) => {
      const unlocked = this.isTrailUnlocked(t.id);
      const active = this.activeTrail === t.id;
      const border = active
        ? "1.5px solid #facc15"
        : unlocked
          ? "1px solid rgba(255,255,255,0.22)"
          : "1px dashed rgba(255,255,255,0.14)";
      const bg = active ? "rgba(250,204,21,0.18)" : unlocked ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.32)";
      const label = unlocked ? `${t.icon} ${t.name}${active ? " ✓" : ""}` : `🔒 ${t.name} (${t.requiredStamps} Stamps)`;
      return `<button type="button" data-trail="${t.id}" ${unlocked ? "" : "disabled"} style="text-align:left;background:${bg};border:${border};color:${unlocked ? "#fef9c3" : "#71717a"};border-radius:8px;padding:7px 9px;font-size:11.5px;cursor:${unlocked ? "pointer" : "not-allowed"};">
        <div style="font-weight:700;">${label}</div>
        <div style="font-size:10.5px;color:${unlocked ? "#d4d4d8" : "#52525b"};margin-top:2px;">${t.desc}</div>
      </button>`;
    }).join("");

    const stampGrid = CAMPUS_STAMPS.map((s) => {
      const got = this.stamps.has(s.id);
      const extraHint = s.id === "all_districts" && !got
        ? ` (${this.visitedDistricts.size}/${CAMPUS_DISTRICTS.length} districts)`
        : "";
      return `<div style="display:flex;align-items:center;gap:9px;background:${got ? "rgba(127,29,29,0.24)" : "rgba(0,0,0,0.34)"};border:1px solid ${got ? "rgba(248,113,113,0.48)" : "rgba(255,255,255,0.1)"};border-radius:9px;padding:8px 9px;">
        <div style="width:32px;height:32px;flex:0 0 32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;${
          got
            ? "background:rgba(220,38,38,0.22);border:2px solid #ef4444;color:#fca5a5;transform:rotate(-8deg);"
            : "background:rgba(255,255,255,0.04);border:1.5px dashed #52525b;color:#52525b;"
        }">${got ? s.hanko : "?"}</div>
        <div style="min-width:0;">
          <div style="font-size:12px;font-weight:700;color:${got ? "#fef3c7" : "#a1a1aa"};">${s.icon} ${s.title}</div>
          <div style="font-size:10.5px;color:${got ? "#e4e4e7" : "#71717a"};line-height:1.3;">${s.hint}${extraHint}</div>
        </div>
      </div>`;
    }).join("");

    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
        <div>
          <div style="font-size:15.5px;font-weight:800;color:#fde68a;">📖 Gensokyo Campus Stamp Rally (幻想郷スタンプ帳)</div>
          <div style="font-size:11.5px;color:#d4d4d8;">Collect campus hanko stamps to unlock cosmetic Touhou player aura trails!</div>
        </div>
        <button id="pass-close-btn" type="button" style="background:rgba(255,255,255,0.09);border:1px solid rgba(255,255,255,0.2);color:#f4f4f5;border-radius:6px;padding:4px 9px;font-size:12px;cursor:pointer;">✕ Close</button>
      </div>
      <div style="display:flex;align-items:center;gap:10px;margin:8px 0 12px;">
        <div style="flex:1;height:10px;border-radius:999px;background:rgba(255,255,255,0.1);overflow:hidden;">
          <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,#ef4444,#f59e0b,#facc15);transition:width 0.25s;"></div>
        </div>
        <strong style="font-size:12.5px;color:#fde047;">${count} / ${total} Stamps</strong>
      </div>
      <div style="font-size:11.5px;font-weight:700;color:#fca5a5;margin-bottom:6px;letter-spacing:0.03em;">✨ UNLOCKABLE PLAYER AURA TRAILS</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:6px;margin-bottom:14px;">
        ${trailButtons}
      </div>
      <div style="font-size:11.5px;font-weight:700;color:#fde68a;margin-bottom:6px;letter-spacing:0.03em;">💮 CAMPUS HANKO STAMP CARD</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:7px;">
        ${stampGrid}
      </div>
    `;

    card.querySelector<HTMLButtonElement>("#pass-close-btn")?.addEventListener("click", () => this.close());
    card.querySelectorAll<HTMLButtonElement>("button[data-trail]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.trail as TrailId | undefined;
        if (id && this.setTrail(id)) {
          playSfx("chat");
          this.renderModalContents();
        }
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
