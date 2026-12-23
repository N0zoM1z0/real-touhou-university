/**
 * Batch 2 Playable Outdoor Touhou Landmark Easter Eggs (`easter_eggs.ts`).
 *
 * Powers six iconic interactive outdoor spectacles & mini-experiences at 60 FPS:
 *  1. Scarlet Clock Tower -> Sakuya's "The World" 3.5s Time Stop (freezes ambient FX,
 *     expanding pocket-watch ripple, monochrome-violet vignette & resume chime)
 *  2. Myouren Temple Bronze Bell -> Ringable Bonsho gong + triple golden shockwaves (Case TU-IR-142)
 *  3. Hisoutensoku Monument -> "100% Peaceful Meteorological Salute" visor flare, steam plumes & rumble
 *  4. Hakurei Donation Box -> 5-Yen parabolic coin toss + 6 Touhou Omikuji fortunes & 45s player auras
 *  5. Eientei Mochi Mortars -> Snappy 8-beat Lunar Mochi-Pounding rhythm mini-game (ぺったん!)
 *  6. Bamboo Forest Secret Tiles -> Tewi's hidden bamboo-leaf pitfall prank (BOING! spring bounce!)
 */
import { Season, seasonNow } from "../shared/season";
import type { TownGrid } from "../shared/grid";
import type { ViewRect } from "./interiorart/types";
import { buzz } from "./haptics";
import { playSfx } from "./sfx";
import { CALM } from "./touch";

const TS = 32;

export interface TewiTrapSpot {
  id: string;
  x: number;
  y: number;
  label: string;
}

/** Two hidden freshly-swept bamboo-leaf pitfall traps along the Bamboo Forest trails! */
export const TEWI_TRAPS: ReadonlyArray<TewiTrapSpot> = [
  { id: "trap_lantern_south", x: 27, y: -17, label: "Bamboo Trail (South of Lantern Fork)" },
  { id: "trap_dorm_shortcut", x: 32, y: -20, label: "False Clearing Shortcut" },
];

export type OmikujiAuraKind = "none" | "hakurei" | "cirno" | "scarlet" | "kappa" | "lunar" | "tewi";

export interface OmikujiFortune {
  rank: string;
  title: string;
  message: string;
  aura: OmikujiAuraKind;
  auraLabel: string;
  boostMs?: number;
  boostLabel?: string;
}

export const OMIKUJI_FORTUNES: ReadonlyArray<OmikujiFortune> = [
  {
    rank: "大吉 · Great Blessing",
    title: "Hakurei Yin-Yang Harmony",
    message: "Reimu actually looks awake today! Barrier karma peaks—enjoy a crisp Hakurei speed boost and orbiting red-white talisman sparks!",
    aura: "hakurei",
    auraLabel: "☯ Hakurei Aura",
    boostMs: 35_000,
    boostLabel: "☯ Great Blessing",
  },
  {
    rank: "最強吉 · Strongest Blessing (⑨)",
    title: "Cirno's Absolute-Zero Confidence",
    message: "You are officially 9/9 unstoppable on your next Danmaku Practicum! Sparkling fairy ice crystals orbit you with a frosty pep boost!",
    aura: "cirno",
    auraLabel: "❄ Strongest (⑨)",
    boostMs: 30_000,
    boostLabel: "❄ Strongest (9)",
  },
  {
    rank: "中吉 · Middle Blessing",
    title: "Scarlet Mansion Afternoon Tea",
    message: "Sakuya set aside a warm scone and fresh Darjeeling just for you. Rose-gold starlight trails your footsteps!",
    aura: "scarlet",
    auraLabel: "🌹 Scarlet Grace",
    boostMs: 25_000,
    boostLabel: "🌹 Scarlet Tea",
  },
  {
    rank: "小吉 · Small Blessing",
    title: "Nitori's Cucumber-Powered Serendipity",
    message: "Your next Kappa Catapult landing is statistically 14% softer. Emerald hydro-gear glints swirl gently around you!",
    aura: "kappa",
    auraLabel: "⚙ Kappa Luck",
  },
  {
    rank: "末吉 · Future Blessing",
    title: "Moonlit Bamboo Lantern Guidance",
    message: "Follow the warm chochin lanterns through the Bamboo Forest—and ignore any suspiciously tidy pile of leaves on the path!",
    aura: "lunar",
    auraLabel: "🌙 Lunar Fireflies",
  },
  {
    rank: "凶 · Mild Curse (Tewi Warning!)",
    title: "Suspiciously Fresh Bamboo Shortcut",
    message: "Tewi Inaba has been giggling near the Bamboo Forest all morning. Reimu suggests tossing another 5-yen coin to improve your odds!",
    aura: "tewi",
    auraLabel: "🐇 Tewi Mischief",
  },
];

/** From 31 December to 3 January the box has these in it. */
export const NEW_YEAR_FORTUNES: ReadonlyArray<OmikujiFortune> = [
  {
    rank: "大吉 · Great Blessing",
    title: "First Visitor of the Year",
    message: "Health: good. Studies: finished, somehow. Money: at the bottom of a box in front of a shrine. Reimu has read this one over your shoulder and is nodding.",
    aura: "hakurei",
    auraLabel: "Hakurei Aura",
    boostMs: 40_000,
    boostLabel: "Great Blessing",
  },
  {
    rank: "最強吉 · Strongest Blessing (⑨)",
    title: "Written in Crayon",
    message: "This one does not belong in the box. It says YOU WILL BE THE SECOND STRONGEST. It is a little damp.",
    aura: "cirno",
    auraLabel: "Strongest (⑨)",
    boostMs: 30_000,
    boostLabel: "Second Strongest",
  },
  {
    rank: "中吉 · Middle Blessing",
    title: "A Year of Small Dinners",
    message: "Lost things: in your other coat. Travel: by bus. Somebody you have not met yet is already laughing about how you will meet.",
    aura: "lunar",
    auraLabel: "Lunar Fireflies",
  },
  {
    rank: "小吉 · Small Blessing",
    title: "The First Dream",
    message: "Mount Fuji, a hawk and an aubergine are lucky. You will dream of a kappa selling you all three. Do not pay in advance.",
    aura: "kappa",
    auraLabel: "Kappa Luck",
  },
  {
    rank: "末吉 · Future Blessing",
    title: "It Gets Better in March",
    message: "Resolutions: keep them small. Remilia has resolved to get up before noon, and Sakuya has already moved noon.",
    aura: "scarlet",
    auraLabel: "Scarlet Grace",
  },
  {
    rank: "凶 · Mild Curse",
    title: "Chew Properly",
    message: "Beware of mochi. Beware of whoever pounded the mochi. Tie this slip to the rack and leave the bad luck here, where Reimu can sell it back to you.",
    aura: "tewi",
    auraLabel: "Tewi Mischief",
  },
];

interface ExpandingWave {
  gx: number;
  gy: number;
  startAt: number;
  durMs: number;
  maxRadius: number;
  color: string;
  lineWidth: number;
}

interface CoinArc {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  startAt: number;
  durMs: number;
}

interface FxSpark {
  px: number;
  py: number;
  vx: number;
  vy: number;
  age: number;
  maxAge: number;
  color: string;
  size: number;
  gravity: number;
}

export interface EasterEggCallbacks {
  onToast(text: string, durationMs?: number): void;
  onBubble(text: string): void;
  onBoost(durationMs: number, label: string): void;
  onMochiComplete?(passed: boolean): void;
}

function tileCenterPx(gx: number, gy: number, grid: TownGrid): { px: number; py: number } {
  const maxY = grid.originY + grid.height - 1;
  return {
    px: (gx + 0.5 - grid.originX) * TS,
    py: (maxY - gy + 0.5) * TS,
  };
}

export class EasterEggController {
  // 1. Sakuya's Time Stop
  private timeStopStart = 0;
  private timeStopUntil = 0;
  private timeStopFrozenNow = 0;
  private timeStopOriginX = -10;
  private timeStopOriginY = 22;
  private timeStopNotifiedEnd = true;

  // 2. Myouren Bronze Bell

  // 3. Hisoutensoku Salute
  private mechaStart = 0;
  private mechaUntil = 0;
  private mechaX = 39;
  private mechaY = 22;

  // 4. Hakurei 5-Yen Coin & Omikuji Aura
  private coinArcs: CoinArc[] = [];
  auraKind: OmikujiAuraKind = "none";
  auraUntil = 0;

  // 5. Tewi Bamboo Pitfall Prank
  private trapCooldownUntil = 0;
  private bounceStart = 0;
  private bounceDurMs = 560;
  private trippedTrapId: string | null = null;
  private trippedUntil = 0;

  // Shared lightweight visual waves, sparks & zero-alloc screen shake
  private waves: ExpandingWave[] = [];
  private sparks: FxSpark[] = [];
  private shakeUntil = 0;
  private shakeMag = 0;
  private readonly shakeOut = { sx: 0, sy: 0 };

  // 6. Eientei Mochi-Pounding Rhythm Modal
  private mochiBackdrop: HTMLDivElement | null = null;
  private mochiOpen = false;
  private mochiRaf = 0;
  private mochiKeyHandler: ((e: KeyboardEvent) => void) | null = null;

  constructor(private cb: EasterEggCallbacks) {}

  isModalOpen(): boolean {
    return this.mochiOpen;
  }

  /** Cleanly close the Lunar Mochi Rhythm modal (called on room transitions or Esc). */
  closeModal(): void {
    if (!this.mochiOpen) return;
    this.mochiOpen = false;
    if (this.mochiRaf) cancelAnimationFrame(this.mochiRaf);
    this.mochiRaf = 0;
    if (this.mochiKeyHandler) {
      window.removeEventListener("keydown", this.mochiKeyHandler, true);
      this.mochiKeyHandler = null;
    }
    if (this.mochiBackdrop) {
      this.mochiBackdrop.remove();
      this.mochiBackdrop = null;
    }
  }

  isTimeStopped(now: number): boolean {
    return now < this.timeStopUntil;
  }

  /** Returns a frozen timestamp during Sakuya's Time Stop so ambient petals, fireflies & glints literally freeze! */
  getFxNow(now: number): number {
    return now < this.timeStopUntil ? this.timeStopFrozenNow : now;
  }

  /** Vertical pixel hop offset for the local player when sprung by Tewi's Bamboo Pitfall! */
  getPlayerBouncePx(now: number): number {
    if (this.bounceStart <= 0) return 0;
    const u = (now - this.bounceStart) / this.bounceDurMs;
    if (u <= 0 || u >= 1) return 0;
    // Crisp parabolic hop (34px peak!)
    return 4 * 34 * u * (1 - u);
  }

  /** Subtle screen-shake offset (zero per-frame allocation) for Hisoutensoku, Myouren gong, or Tewi pitfall. */
  getShakeOffset(now: number): { sx: number; sy: number } {
    if (now >= this.shakeUntil || CALM) {
      this.shakeOut.sx = 0;
      this.shakeOut.sy = 0;
      return this.shakeOut;
    }
    const rem = Math.max(0, (this.shakeUntil - now) / 480);
    const mag = this.shakeMag * Math.min(1, rem);
    this.shakeOut.sx = (Math.random() - 0.5) * 2 * mag;
    this.shakeOut.sy = (Math.random() - 0.5) * 2 * mag;
    return this.shakeOut;
  }

  /** 1. Trigger Sakuya Izayoi's "The World" 3.5-second Time Stop centered on Scarlet Clock Tower! */
  triggerTimeStop(gx: number, gy: number, now: number): void {
    this.timeStopStart = now;
    this.timeStopUntil = now + 3500;
    this.timeStopFrozenNow = now;
    this.timeStopOriginX = gx;
    this.timeStopOriginY = gy;
    this.timeStopNotifiedEnd = false;
    // Pixel-exact golden clock face center of scarlet_clock_tower.png (150x164, pivotY=16 -> gy + 1.87)
    this.waves.push({
      gx,
      gy: gy + 1.87,
      startAt: now,
      durMs: 850,
      maxRadius: 340,
      color: "#a78bfa",
      lineWidth: 3.5,
    });
    this.waves.push({
      gx,
      gy: gy + 1.87,
      startAt: now + 90,
      durMs: 750,
      maxRadius: 240,
      color: "#f43f5e",
      lineWidth: 2,
    });
    playSfx("timestop");
    buzz("selection");
    this.cb.onBubble('⏱ Illusion World "The World"!');
    this.cb.onToast("⏱ Time has stopped! Walk freely while Gensokyo freezes for 3.5s...", 3400);
  }

  /** 2. What the Myouren Temple bell does to the air. Who rang it is `bell.ts`. */
  bellWaves(gx: number, gy: number, now: number): void {
    for (let k = 0; k < 3; k++) {
      this.waves.push({
        gx,
        gy: gy + 1.1,
        startAt: now + k * 210,
        durMs: 1350,
        maxRadius: 290 + k * 40,
        color: k === 1 ? "#fef08a" : "#facc15",
        lineWidth: 3 - k * 0.5,
      });
    }
    this.shakeUntil = now + 260;
    this.shakeMag = 3.2;
  }

  /** 3. Trigger Hisoutensoku's "100% Peaceful Meteorological Salute"! */
  triggerHisoutensoku(gx: number, gy: number, now: number, grid: TownGrid): void {
    this.mechaStart = now;
    this.mechaUntil = now + 2400;
    this.mechaX = gx;
    this.mechaY = gy;
    this.shakeUntil = now + 520;
    this.shakeMag = 5.5;
    // Pixel-exact amber visor center of hisoutensoku_statue.png (98x148, pivotY=16 -> gy + 3.45)
    this.waves.push({
      gx,
      gy: gy + 3.45,
      startAt: now,
      durMs: 900,
      maxRadius: 190,
      color: "#fbbf24",
      lineWidth: 2.5,
    });
    // Burst of billowing steam puffs directly from twin shoulder exhaust chimneys (imgY=0..4 -> c.py - 130)!
    const c = tileCenterPx(gx, gy, grid);
    for (let i = 0; i < 22; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      this.sparks.push({
        px: c.px + side * 26,
        py: c.py - 130,
        vx: side * (22 + Math.random() * 44),
        vy: -38 - Math.random() * 52,
        age: 0,
        maxAge: 0.75 + Math.random() * 0.55,
        color: i % 4 === 0 ? "#fde68a" : "#f1f5f9",
        size: 4 + Math.random() * 3,
        gravity: -12,
      });
    }
    playSfx("mecha");
    buzz("selection");
  }

  /** 4. Toss a 5-yen coin into Hakurei Donation Box & draw a Touhou Omikuji fortune! */
  drawHakureiOmikuji(fromX: number, fromY: number, boxX: number, boxY: number, now: number, grid: TownGrid): OmikujiFortune {
    const slips = seasonNow() === Season.NewYear ? NEW_YEAR_FORTUNES : OMIKUJI_FORTUNES;
    const fortune = slips[Math.floor(Math.random() * slips.length)]!;
    this.coinArcs.push({
      fromX,
      fromY,
      toX: boxX,
      toY: boxY,
      startAt: now,
      durMs: 460,
    });
    const bp = tileCenterPx(boxX, boxY, grid);
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const spd = 24 + Math.random() * 46;
      this.sparks.push({
        px: bp.px,
        py: bp.py - 12,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 22,
        age: 0,
        maxAge: 0.5 + Math.random() * 0.25,
        color: i % 2 === 0 ? "#fde047" : "#fb7185",
        size: 2.5,
        gravity: 65,
      });
    }
    this.auraKind = fortune.aura;
    this.auraUntil = now + 45_000;
    if (fortune.boostMs && fortune.boostLabel) {
      this.cb.onBoost(fortune.boostMs, fortune.boostLabel);
    }
    playSfx("coin");
    buzz("selection");
    this.cb.onBubble(`🪙 ${fortune.rank}!`);
    this.cb.onToast(`🪙 Omikuji: ${fortune.rank} — ${fortune.title}!`, 3400);
    return fortune;
  }

  /** 5. Check if the walking player just stepped onto one of Tewi's hidden Bamboo Forest pitfalls! */
  checkTewiPitfall(px: number, py: number, now: number, grid: TownGrid): boolean {
    if (now < this.trapCooldownUntil) return false;
    for (let i = 0; i < TEWI_TRAPS.length; i++) {
      const trap = TEWI_TRAPS[i]!;
      if (Math.hypot(px - trap.x, py - trap.y) <= 0.62) {
        this.trapCooldownUntil = now + 24_000;
        this.bounceStart = now;
        this.trippedTrapId = trap.id;
        this.trippedUntil = now + 10_000;
        this.shakeUntil = now + 320;
        this.shakeMag = 4.2;

        const c = tileCenterPx(trap.x, trap.y, grid);
        const colors = ["#4ade80", "#86efac", "#d6d3d1", "#fef08a"];
        for (let k = 0; k < 20; k++) {
          const a = (k / 20) * Math.PI * 2 + Math.random() * 0.3;
          const spd = 28 + Math.random() * 68;
          this.sparks.push({
            px: c.px,
            py: c.py,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd - 45,
            age: 0,
            maxAge: 0.55 + Math.random() * 0.35,
            color: colors[k % colors.length]!,
            size: 3,
            gravity: 130,
          });
        }
        playSfx("boing");
        buzz("warning");
        this.cb.onBubble("🐇 WHOA!! Tewi's pitfall trap?!");
        this.cb.onToast("🐇 BOING!! Tewi's Bamboo Pitfall! 'Hehe~ Freshly swept shortcut, right? — Tewi'", 3800);
        return true;
      }
    }
    return false;
  }

  /** Dean Keine's answer to tardiness. */
  headbutt(px: number, py: number, now: number, grid: TownGrid): void {
    this.bounceStart = now;
    this.shakeUntil = now + 420;
    this.shakeMag = 6;
    const c = tileCenterPx(px, py, grid);
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      const spd = 46 + Math.random() * 50;
      this.sparks.push({
        px: c.px,
        py: c.py - 18,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 30,
        age: 0,
        maxAge: 0.6 + Math.random() * 0.3,
        color: k % 2 === 0 ? "#fde047" : "#bfdbfe",
        size: 3,
        gravity: 90,
      });
    }
    playSfx("headbutt");
    buzz("warning");
  }

  /** 6. Open Eientei's snappy 8-beat Lunar Mochi-Pounding Rhythm Mini-Game (ぺったん!)! */
  openMochiGame(mortarX: number, mortarY: number, grid: TownGrid): void {
    if (this.mochiOpen) return;
    this.mochiOpen = true;

    const backdrop = document.createElement("div");
    backdrop.id = "mochi-modal";
    backdrop.style.cssText =
      "position:fixed;inset:0;z-index:48;display:flex;align-items:center;justify-content:center;" +
      "background:rgba(12,10,18,0.68);backdrop-filter:blur(4px);padding:16px;";

    const card = document.createElement("div");
    card.style.cssText =
      "width:min(360px,92vw);background:linear-gradient(180deg,rgba(28,22,42,0.97),rgba(18,16,30,0.98));" +
      "border:1.5px solid rgba(253,230,138,0.45);border-radius:14px;padding:16px 18px;color:#f8fafc;" +
      "box-shadow:0 16px 42px rgba(0,0,0,0.55);font-family:system-ui,-apple-system,sans-serif;text-align:center;";

    card.innerHTML =
      `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">` +
      `  <span style="font-weight:700;font-size:15px;color:#fde68a;">🍡 Lunar Mochi-Pounding (ぺったん!)</span>` +
      `  <button id="mochi-close" type="button" aria-label="Close" style="background:rgba(255,255,255,0.1);color:#e2e8f0;border:none;border-radius:6px;padding:4px 9px;cursor:pointer;font-size:13px;">✕</button>` +
      `</div>` +
      `<div style="font-size:12px;color:#cbd5e1;margin-bottom:10px;">Tap <b>POUND!</b> or press <b>SPACE</b> when the lunar orb crosses the golden sweet spot!</div>` +
      `<canvas id="mochi-canvas" width="320" height="148" style="width:100%;height:auto;border-radius:10px;background:#131024;border:1px solid rgba(255,255,255,0.12);display:block;margin:0 auto 10px;"></canvas>` +
      `<div id="mochi-status" style="font-size:13px;font-weight:700;min-height:20px;color:#fef08a;margin-bottom:10px;">Strike 1 / 8 — Ready!</div>` +
      `<div style="display:flex;gap:8px;justify-content:center;">` +
      `  <button id="mochi-hit" type="button" style="flex:1;background:linear-gradient(180deg,#f59e0b,#d97706);color:#1c1917;font-weight:800;font-size:14px;border:none;border-radius:9px;padding:10px 14px;cursor:pointer;box-shadow:0 3px 0 #92400e;touch-action:manipulation;user-select:none;-webkit-user-select:none;">🔨 POUND MOCHI! (SPACE)</button>` +
      `</div>`;

    backdrop.appendChild(card);
    document.body.appendChild(backdrop);
    this.mochiBackdrop = backdrop;

    const canvas = card.querySelector("#mochi-canvas") as HTMLCanvasElement;
    const mctx = canvas.getContext("2d")!;
    const statusEl = card.querySelector("#mochi-status") as HTMLDivElement;
    const hitBtn = card.querySelector("#mochi-hit") as HTMLButtonElement;
    const closeBtn = card.querySelector("#mochi-close") as HTMLButtonElement;

    const TOTAL_BEATS = 8;
    let beatsDone = 0;
    let score = 0;
    let combo = 0;
    // Constant-velocity triangle wave starting at the left edge (cursor = 0.0 -> 1.0 -> 0.0)
    let phase = 0;
    let lastTs = performance.now();
    let lastStrikeAt = 0;
    let finishedAt = 0;
    let malletFlash = 0;
    let squash = 0;
    let feedbackText = "";
    let feedbackCol = "#fde047";
    let feedbackAt = 0;
    let finished = false;

    const getCursor = (): number => {
      const m = ((phase / Math.PI) % 2 + 2) % 2;
      return m <= 1 ? m : 2 - m;
    };

    const closeModal = () => this.closeModal();

    const doStrike = () => {
      const now = performance.now();
      if (finished) {
        // 500ms grace lockout so players never accidentally wipe their final score!
        if (now - finishedAt < 500) return;
        beatsDone = 0;
        score = 0;
        combo = 0;
        phase = 0;
        lastStrikeAt = now;
        finished = false;
        feedbackText = "";
        hitBtn.textContent = "🔨 POUND MOCHI! (SPACE)";
        statusEl.textContent = `Strike 1 / ${TOTAL_BEATS} — Ready!`;
        return;
      }
      // 220ms inter-strike cooldown prevents single-pass key/tap mashing!
      if (now - lastStrikeAt < 220) return;
      lastStrikeAt = now;

      const cursor = getCursor();
      const err = Math.abs(cursor - 0.5);
      malletFlash = 1;
      squash = 1;
      beatsDone++;

      if (err <= 0.12) {
        score += 2;
        combo++;
        feedbackText = combo >= 3 ? `PERFECT!! ぺったん! ×${combo}` : "PERFECT! ぺったん!!";
        feedbackCol = "#4ade80";
        playSfx("taiko");
        buzz("selection");
      } else if (err <= 0.24) {
        score += 1;
        combo++;
        feedbackText = "GOOD! ぺたっ!";
        feedbackCol = "#fde047";
        playSfx("chat");
        buzz("light");
      } else {
        combo = 0;
        feedbackText = "WHOA! Watch Reisen's ears!";
        feedbackCol = "#fb7185";
        playSfx("splash");
        buzz("warning");
      }
      feedbackAt = now;

      if (beatsDone >= TOTAL_BEATS) {
        finished = true;
        finishedAt = now;
        const perfectPct = Math.round((score / (TOTAL_BEATS * 2)) * 100);
        const passed = score >= 8;
        statusEl.textContent = passed
          ? `✨ Master Mochi (${score}/${TOTAL_BEATS * 2}) · light on your feet for 40s`
          : `🍡 Squishy Mochi (${score}/${TOTAL_BEATS * 2} pts — try again!)`;
        hitBtn.textContent = "🔄 Pound Another Batch (SPACE)";

        // Celebratory burst at the outdoor mortar + speed boost reward!
        const mp = tileCenterPx(mortarX, mortarY, grid);
        for (let i = 0; i < 16; i++) {
          const a = (i / 16) * Math.PI * 2;
          this.sparks.push({
            px: mp.px,
            py: mp.py - 8,
            vx: Math.cos(a) * (30 + Math.random() * 40),
            vy: Math.sin(a) * 30 - 30,
            age: 0,
            maxAge: 0.65,
            color: i % 2 === 0 ? "#ffffff" : "#fbcfe8",
            size: 3,
            gravity: 75,
          });
        }
        if (passed) {
          this.cb.onBoost(40_000, "🍡 Lunar Mochi");
          this.cb.onBubble(`🍡 ぺったん! Pounded ${perfectPct}% Lunar Mochi!`);
          this.cb.onToast(`🍡 Eientei Master Mochi (${score}/${TOTAL_BEATS * 2}). Light on your feet for 40s.`, 3500);
        } else {
          this.cb.onBubble("🍡 ぺったん… chewy Lunar Mochi!");
        }
        this.cb.onMochiComplete?.(passed);
      } else {
        statusEl.textContent = `Strike ${beatsDone + 1} / ${TOTAL_BEATS} · Score ${score} · Combo ${combo}`;
      }
    };

    // Zero-latency pointerdown on mobile/mouse (avoids 80ms click release lag!)
    hitBtn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      doStrike();
    });
    closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });

    this.mochiKeyHandler = (e: KeyboardEvent) => {
      if (!this.mochiOpen) return;
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        closeModal();
      } else if (e.key === " " || e.key === "Enter") {
        // Respect Tab-focused Close button and block held-key auto-repeat!
        if (e.target === closeBtn) return;
        e.preventDefault();
        e.stopPropagation();
        if (e.repeat) return;
        doStrike();
      }
    };
    window.addEventListener("keydown", this.mochiKeyHandler, true);
    hitBtn.focus();

    const drawFrame = (now: number) => {
      if (!this.mochiOpen) return;
      const dt = Math.min(0.05, (now - lastTs) * 0.001);
      lastTs = now;
      // Gentle constant-velocity rhythm ramp across 8 strikes (fair on both desktop & touch!)
      const omega = 2.6 + beatsDone * 0.18;
      if (!finished) phase += dt * omega;
      malletFlash = Math.max(0, malletFlash - dt * 5);
      squash = Math.max(0, squash - dt * 6);

      // Moonlit Eientei night sky backdrop
      mctx.fillStyle = "#141026";
      mctx.fillRect(0, 0, 320, 148);
      // Giant golden full moon
      mctx.fillStyle = "rgba(254, 240, 138, 0.22)";
      mctx.beginPath();
      mctx.arc(265, 34, 24, 0, Math.PI * 2);
      mctx.fill();
      mctx.fillStyle = "#fef08a";
      mctx.beginPath();
      mctx.arc(265, 34, 16, 0, Math.PI * 2);
      mctx.fill();

      // Wooden Usu Mortar in center
      mctx.fillStyle = "#78350f";
      mctx.fillRect(128, 66, 64, 38);
      mctx.fillStyle = "#b45309";
      mctx.fillRect(132, 68, 56, 12);
      mctx.fillStyle = "#d97706";
      mctx.fillRect(126, 62, 68, 8);

      // Bouncing white mochi ball inside mortar (squashes on strike!)
      const rx = 20 + squash * 7;
      const ry = 12 - squash * 4;
      mctx.fillStyle = "#f8fafc";
      mctx.beginPath();
      mctx.ellipse(160, 62 + squash * 3, rx, ry, 0, 0, Math.PI * 2);
      mctx.fill();
      mctx.fillStyle = "#fbcfe8";
      mctx.beginPath();
      mctx.ellipse(154, 59 + squash * 3, 5, 3, 0, 0, Math.PI * 2);
      mctx.fill();

      // Animated wooden Kine mallet swinging down on strike!
      mctx.save();
      mctx.translate(198, 46);
      mctx.rotate(malletFlash > 0 ? -0.95 * malletFlash : 0.35 + Math.sin(phase) * 0.14);
      mctx.fillStyle = "#d97706";
      mctx.fillRect(-34, -3, 38, 6);
      mctx.fillStyle = "#92400e";
      mctx.fillRect(-42, -11, 14, 22);
      mctx.restore();

      // Timing bar at bottom
      const barX = 28;
      const barY = 118;
      const barW = 264;
      const barH = 14;
      mctx.fillStyle = "#1e293b";
      mctx.fillRect(barX, barY, barW, barH);
      // Good zone (amber)
      mctx.fillStyle = "rgba(250, 204, 21, 0.32)";
      mctx.fillRect(barX + barW * 0.26, barY, barW * 0.48, barH);
      // Perfect sweet spot (emerald-gold)
      mctx.fillStyle = "rgba(74, 222, 128, 0.62)";
      mctx.fillRect(barX + barW * 0.38, barY, barW * 0.24, barH);
      // Center line
      mctx.fillStyle = "#ffffff";
      mctx.fillRect(barX + barW * 0.5 - 1, barY - 2, 2, barH + 4);

      // Moving lunar cursor orb (constant-speed triangle sweep!)
      const cursor = getCursor();
      const cx = barX + cursor * barW;
      mctx.fillStyle = "#fef08a";
      mctx.strokeStyle = "#0f172a";
      mctx.lineWidth = 2;
      mctx.beginPath();
      mctx.arc(cx, barY + barH * 0.5, 8, 0, Math.PI * 2);
      mctx.fill();
      mctx.stroke();

      // Floating hit feedback text
      if (feedbackText && now - feedbackAt < 850) {
        const rise = ((now - feedbackAt) / 850) * 14;
        mctx.font = "bold 13px system-ui, sans-serif";
        mctx.textAlign = "center";
        mctx.fillStyle = feedbackCol;
        mctx.fillText(feedbackText, 160, 28 - rise * 0.5);
      }

      this.mochiRaf = requestAnimationFrame(drawFrame);
    };
    this.mochiRaf = requestAnimationFrame(drawFrame);
  }

  /** Advance active particles, coin arcs & Time Stop end chime. */
  tick(dt: number, now: number): void {
    // Fire Time Stop resume chime cleanly when 3.5s finishes!
    if (!this.timeStopNotifiedEnd && now >= this.timeStopUntil) {
      this.timeStopNotifiedEnd = true;
      playSfx("cablecar");
      this.cb.onToast("⏱ Time resumes! Sakuya smirks: 'Five seconds? Surely your watch is slow.'", 3000);
    }

    // Expire completed waves & coin arcs
    for (let i = this.waves.length - 1; i >= 0; i--) {
      if (now > this.waves[i]!.startAt + this.waves[i]!.durMs) this.waves.splice(i, 1);
    }
    for (let i = this.coinArcs.length - 1; i >= 0; i--) {
      if (now > this.coinArcs[i]!.startAt + this.coinArcs[i]!.durMs) this.coinArcs.splice(i, 1);
    }

    // Freeze sparks during Time Stop too!
    if (now >= this.timeStopUntil) {
      for (let i = this.sparks.length - 1; i >= 0; i--) {
        const s = this.sparks[i]!;
        s.age += dt;
        if (s.age >= s.maxAge) {
          this.sparks.splice(i, 1);
          continue;
        }
        s.vy += s.gravity * dt;
        s.px += s.vx * dt;
        s.py += s.vy * dt;
      }
    }
  }

  /** Draw subtle Bamboo Forest Tewi pitfall clues UNDER entities/characters (zero per-frame alloc). */
  drawUnderWorld(ctx: CanvasRenderingContext2D, now: number, view: ViewRect, grid: TownGrid): void {
    const t = now * 0.001;
    const ox = grid.originX;
    const maxY = grid.originY + grid.height - 1;
    ctx.save();
    for (let i = 0; i < TEWI_TRAPS.length; i++) {
      const trap = TEWI_TRAPS[i]!;
      const px = (trap.x + 0.5 - ox) * TS;
      const py = (maxY - trap.y + 0.5) * TS;
      if (px + 24 < view.minX || px - 24 > view.maxX || py + 24 < view.minY || py - 24 > view.maxY) continue;

      if (this.trippedTrapId === trap.id && now < this.trippedUntil) {
        // Revealed comedic dark pitfall hole + coiled spring!
        ctx.fillStyle = "#1c1917";
        ctx.beginPath();
        ctx.ellipse(px, py, 11, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#a8a29e";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(px, py, 11, 7, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        // Subtle "suspiciously neatly arranged" bamboo leaves hiding the pitfall
        ctx.fillStyle = "rgba(34, 139, 68, 0.58)";
        ctx.fillRect(Math.round(px - 8), Math.round(py - 2), 16, 2);
        ctx.fillRect(Math.round(px - 6), Math.round(py + 2), 12, 2);
        ctx.fillStyle = "rgba(134, 239, 172, 0.55)";
        ctx.fillRect(Math.round(px - 4), Math.round(py - 4), 8, 2);
        // Tiny occasional mischievous glint so sharp-eyed players notice!
        if (Math.sin(t * 2.8 + i * 3) > 0.92) {
          ctx.fillStyle = "rgba(254, 240, 138, 0.9)";
          ctx.fillRect(Math.round(px + 4), Math.round(py - 3), 2, 2);
        }
      }
    }
    ctx.restore();
  }

  /** Draw shockwaves, Hisoutensoku visor flare, flying 5-yen coins, player Omikuji aura, sparks & Sakuya Time Stop! */
  drawOverWorld(
    ctx: CanvasRenderingContext2D,
    now: number,
    view: ViewRect,
    grid: TownGrid,
    playerPxX: number,
    playerPxY: number,
  ): void {
    const t = now * 0.001;
    ctx.save();

    // 1. Expanding golden/violet acoustic & time shockwave rings
    for (let i = 0; i < this.waves.length; i++) {
      const w = this.waves[i]!;
      const age = now - w.startAt;
      if (age < 0 || age > w.durMs) continue;
      const p = age / w.durMs;
      const c = tileCenterPx(w.gx, w.gy, grid);
      const r = 10 + p * w.maxRadius;
      ctx.strokeStyle = w.color;
      ctx.globalAlpha = (1 - p) * 0.78;
      ctx.lineWidth = w.lineWidth * (1 - p * 0.5);
      ctx.beginPath();
      ctx.arc(c.px, c.py, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // 2. Hisoutensoku blazing crimson-gold visor salute beam (pixel-exact imgY=21 -> c.py - 111)!
    if (now < this.mechaUntil) {
      const c = tileCenterPx(this.mechaX, this.mechaY, grid);
      const p = (now - this.mechaStart) / (this.mechaUntil - this.mechaStart);
      const intensity = Math.sin(Math.min(1, p) * Math.PI);
      const vy = c.py - 111;
      const grad = ctx.createRadialGradient(c.px, vy, 2, c.px, vy, 44);
      grad.addColorStop(0, `rgba(255, 251, 200, ${intensity * 0.95})`);
      grad.addColorStop(0.4, `rgba(251, 146, 60, ${intensity * 0.7})`);
      grad.addColorStop(1, "rgba(239, 68, 68, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(c.px - 44, vy - 44, 88, 88);
      // Iconic anime mecha lens-flare crossbeam!
      ctx.fillStyle = `rgba(254, 249, 195, ${intensity * 0.9})`;
      ctx.fillRect(Math.round(c.px - 32 * intensity), Math.round(vy - 1.5), Math.round(64 * intensity), 3);
      ctx.fillRect(Math.round(c.px - 1.5), Math.round(vy - 16 * intensity), 3, Math.round(32 * intensity));
    }

    // 3. Flying parabolic 5-yen shrine coins!
    for (let i = 0; i < this.coinArcs.length; i++) {
      const ca = this.coinArcs[i]!;
      const u = (now - ca.startAt) / ca.durMs;
      if (u < 0 || u > 1) continue;
      const p0 = tileCenterPx(ca.fromX, ca.fromY, grid);
      const p1 = tileCenterPx(ca.toX, ca.toY, grid);
      const cx = p0.px + (p1.px - p0.px) * u;
      const cy = p0.py + (p1.py - p0.py) * u - 4 * 46 * u * (1 - u) - 10;
      const spinW = Math.max(1.5, Math.abs(Math.cos(u * Math.PI * 5)) * 4.5);
      ctx.fillStyle = "#fde047";
      ctx.strokeStyle = "#92400e";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, spinW, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // 4. Temporary 45s Omikuji Fortune Aura orbiting the local player (hidden when riding vehicles/transport!)
    if (this.auraKind !== "none" && now < this.auraUntil && Number.isFinite(playerPxX)) {
      const fade = Math.min(1, (this.auraUntil - now) / 4000);
      ctx.globalAlpha = fade * 0.9;
      for (let k = 0; k < 4; k++) {
        const ang = t * 2.4 + (k * Math.PI) / 2;
        const ax = Math.round(playerPxX + Math.cos(ang) * 16);
        const ay = Math.round(playerPxY - 10 + Math.sin(ang) * 9);
        if (this.auraKind === "hakurei") {
          ctx.fillStyle = k % 2 === 0 ? "#fb7185" : "#ffffff";
          ctx.fillRect(ax - 2, ay - 2, 4, 4);
        } else if (this.auraKind === "cirno") {
          ctx.fillStyle = k % 2 === 0 ? "#bae6fd" : "#38bdf8";
          ctx.fillRect(ax - 1, ay - 3, 2, 6);
          ctx.fillRect(ax - 3, ay - 1, 6, 2);
        } else if (this.auraKind === "scarlet") {
          ctx.fillStyle = k % 2 === 0 ? "#fda4af" : "#fde047";
          ctx.fillRect(ax - 2, ay - 2, 3, 3);
        } else if (this.auraKind === "kappa") {
          ctx.fillStyle = k % 2 === 0 ? "#34d399" : "#99f6e4";
          ctx.fillRect(ax - 2, ay - 2, 4, 4);
        } else if (this.auraKind === "lunar") {
          ctx.fillStyle = "#fef08a";
          ctx.fillRect(ax - 1, ay - 1, 3, 3);
        } else {
          ctx.fillStyle = k % 2 === 0 ? "#c084fc" : "#f472b6";
          ctx.fillRect(ax - 2, ay - 2, 3, 3);
        }
      }
      ctx.globalAlpha = 1;
    }

    // 5. Active sparks (steam, coin sparkles, pitfall leaves, mochi puffs)
    for (let i = 0; i < this.sparks.length; i++) {
      const s = this.sparks[i]!;
      const a = 1 - s.age / s.maxAge;
      ctx.globalAlpha = Math.max(0, a);
      ctx.fillStyle = s.color;
      ctx.fillRect(Math.round(s.px - s.size * 0.5), Math.round(s.py - s.size * 0.5), s.size, s.size);
    }
    ctx.globalAlpha = 1;

    // 6. Sakuya's "The World" Time Stop atmospheric indigo/sepia tint + giant faint pocket-watch dial!
    if (now < this.timeStopUntil) {
      const elapsed = now - this.timeStopStart;
      const left = this.timeStopUntil - now;
      const env = Math.min(1, elapsed / 250) * Math.min(1, left / 350);

      // Subtle cool monochrome-violet twilight wash across viewport
      ctx.fillStyle = `rgba(49, 46, 129, ${env * 0.24})`;
      ctx.fillRect(view.minX - 16, view.minY - 16, view.maxX - view.minX + 32, view.maxY - view.minY + 32);

      // Rotating arcane pocket-watch clockface centered pixel-exact on Scarlet Clock Tower face (imgY=88.4 -> c.py - 60)!
      const c = tileCenterPx(this.timeStopOriginX, this.timeStopOriginY, grid);
      const dialY = c.py - 60;
      ctx.strokeStyle = `rgba(224, 231, 255, ${env * 0.55})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(c.px, dialY, 58, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(c.px, dialY, 50, 0, Math.PI * 2);
      ctx.stroke();
      // 12 clock ticks
      for (let h = 0; h < 12; h++) {
        const a = (h * Math.PI) / 6;
        ctx.beginPath();
        ctx.moveTo(c.px + Math.cos(a) * 50, dialY + Math.sin(a) * 50);
        ctx.lineTo(c.px + Math.cos(a) * 57, dialY + Math.sin(a) * 57);
        ctx.stroke();
      }
      // Frozen clock hands + silver knife glints orbiting
      ctx.strokeStyle = `rgba(254, 240, 138, ${env * 0.85})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(c.px, dialY);
      ctx.lineTo(c.px + 22, dialY - 26);
      ctx.moveTo(c.px, dialY);
      ctx.lineTo(c.px - 34, dialY - 6);
      ctx.stroke();
    }

    ctx.restore();
  }
}
