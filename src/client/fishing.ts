/**
 * Misty Lake Interactive Fishing Mini-Game & 12-Catch Gensokyo Catchdex (`fishing.ts`).
 *
 * Launch from the Misty Lake Angling Pier (`-7, 9`) OR while rowing the Lotus Rowboat (`F` key)!
 *   - Phase 1 (Cast): Bobber floats across Misty Lake ripples until a fish bites (`! BITE!`)
 *   - Phase 2 (Precision Reel Bar): Moving needle glides across an emerald/gold catch zone —
 *     hit SPACE or tap REEL IN! inside the zone (dead-center gold = PERFECT HOOK with boosted
 *     Rare & Legendary odds!).
 *   - Persists all 12 whimsical Touhou catches in `localStorage` (`rtu.catchdex`).
 */
import { buzz } from "./haptics";
import { playSfx } from "./sfx";
import { safeLocalGet, safeLocalSet } from "./stored";
import { HANDS } from "./touch";

const KEY = HANDS ? "" : " (SPACE)";

export type CatchRarity = "Common" | "Uncommon" | "Rare" | "Legendary";

export interface GensokyoCatch {
  id: string;
  icon: string;
  name: string;
  rarity: CatchRarity;
  weight: number;
  blurb: string;
  bubble: string;
  boostSec?: number;
  boostLabel?: string;
}

export const GENSOKYO_CATCHES: ReadonlyArray<GensokyoCatch> = [
  {
    id: "golden_carp",
    icon: "🐟",
    name: "Golden Misty Carp",
    rarity: "Common",
    weight: 22,
    blurb: "A plump, shimmering carp known to nibble on spilled festival dango.",
    bubble: "🐟 Reeled in a Golden Misty Carp!",
  },
  {
    id: "cirno_frog",
    icon: "🐸",
    name: "Cirno's Unfrozen Frog",
    rarity: "Common",
    weight: 22,
    blurb: "Thawed cleanly and immediately hopped right back into Misty Lake!",
    bubble: "🐸 Cirno's frog hopped right back in!",
  },
  {
    id: "pink_lotus",
    icon: "🪷",
    name: "Dew-Kissed Misty Lotus",
    rarity: "Common",
    weight: 20,
    blurb: "Fragrant pale-pink bloom drifting near the Floating Vermilion Torii.",
    bubble: "🪷 Fished up a fresh Misty Lake lotus!",
  },
  {
    id: "kappa_cap",
    icon: "⚙",
    name: "Vintage Kappa Soda Cap",
    rarity: "Common",
    weight: 18,
    blurb: "Stamped 'Genbu Hydro-Fizz · 100% Cucumber Extract.'",
    bubble: "⚙ Vintage Kappa bottle cap!",
  },
  {
    id: "nitori_wrench",
    icon: "🔧",
    name: "Nitori's Lost Cucumber Wrench",
    rarity: "Uncommon",
    weight: 13,
    blurb: "Waterproof brass spanner engraved 'DO NOT BORROW — NITORI.'",
    bubble: "🔧 Found Nitori's lost wrench!",
  },
  {
    id: "sakuya_spoon",
    icon: "🥄",
    name: "Sakuya's Silver Darjeeling Teaspoon",
    rarity: "Uncommon",
    weight: 13,
    blurb: "Somehow completely dry and mirror-polished straight out of the lake.",
    bubble: "🥄 A spotless Scarlet Mansion teaspoon!",
  },
  {
    id: "suwako_charm",
    icon: "🎩",
    name: "Tiny Moriya Frog Charm",
    rarity: "Uncommon",
    weight: 12,
    blurb: "Miniature two-eyed blessing talisman from Youkai Mountain.",
    bubble: "🎩 Lucky Moriya frog charm!",
  },
  {
    id: "marisa_grimoire",
    icon: "📖",
    name: "Marisa's Waterlogged Grimoire",
    rarity: "Uncommon",
    weight: 11,
    blurb: "Marginalia reads: 'Borrowed permanently from Patchouli, ze!'",
    bubble: "📖 Marisa's soggy grimoire?!",
  },
  {
    id: "wakasagi_scale",
    icon: "✨",
    name: "Wakasagihime's Iridescent Scale",
    rarity: "Rare",
    weight: 7,
    blurb: "Shimmering mermaid scale humming softly with a lakeside lullaby.",
    bubble: "✨ An iridescent mermaid scale!",
    boostSec: 25,
    boostLabel: "✨ Mermaid Grace",
  },
  {
    id: "hourai_pearl",
    icon: "🌕",
    name: "Moonlit Hourai Lake Pearl",
    rarity: "Rare",
    weight: 6,
    blurb: "Glows softly like the Imperishable Full Moon reflected on calm water.",
    bubble: "🌕 Caught a glowing Hourai Pearl!",
    boostSec: 30,
    boostLabel: "🌕 Lunar Glow",
  },
  {
    id: "koishi_ribbon",
    icon: "🎀",
    name: "Drifting Closed-Eye Ribbon",
    rarity: "Rare",
    weight: 5,
    blurb: "You don't remember reeling this in... yet here it sits in your bucket.",
    bubble: "🎀 Wait, when did I catch this ribbon?!",
    boostSec: 30,
    boostLabel: "🎀 Subconscious Step",
  },
  {
    id: "giant_catfish",
    icon: "🐉",
    name: "Legendary Gensokyo Giant Catfish",
    rarity: "Legendary",
    weight: 2.5,
    blurb: "Whiskered titan of Misty Lake folklore — Meiling swears it talked to her!",
    bubble: "🐉 LEGENDARY GIANT CATFISH!!",
    boostSec: 45,
    boostLabel: "🐉 Catfish Blessing",
  },
];

const RARITY_COLORS: Record<CatchRarity, string> = {
  Common: "#94a3b8",
  Uncommon: "#38bdf8",
  Rare: "#c084fc",
  Legendary: "#facc15",
};

export function rollGensokyoCatch(perfectHook: boolean, rng: () => number = Math.random): GensokyoCatch {
  // Perfect dead-center gold hooks boost Uncommon/Rare/Legendary odds substantially!
  let total = 0;
  const weights = GENSOKYO_CATCHES.map((c) => {
    let w = c.weight;
    if (perfectHook) {
      if (c.rarity === "Legendary") w *= 3.2;
      else if (c.rarity === "Rare") w *= 2.2;
      else if (c.rarity === "Uncommon") w *= 1.35;
      else w *= 0.65;
    }
    total += w;
    return w;
  });
  let r = rng() * total;
  for (let i = 0; i < GENSOKYO_CATCHES.length; i++) {
    r -= weights[i]!;
    if (r <= 0) return GENSOKYO_CATCHES[i]!;
  }
  return GENSOKYO_CATCHES[0]!;
}

export interface FishingCallbacks {
  onToast: (text: string, durationMs?: number) => void;
  onBubble: (text: string) => void;
  onBoost: (durationMs: number, label: string) => void;
  onCatchLogged: (caught: GensokyoCatch, isNew: boolean, totalCaught: number) => void;
}

type FishingPhase = "idle" | "waiting" | "reeling" | "result";

export class FishingController {
  private readonly cb: FishingCallbacks;
  private readonly caughtIds = new Set<string>();
  private modalEl: HTMLDivElement | null = null;
  private keyHandler: ((e: KeyboardEvent) => void) | null = null;
  private rafId = 0;
  private phase: FishingPhase = "idle";
  private sourceLabel = "Misty Lake Angling Pier";
  private biteAt = 0;
  private reelStartAt = 0;
  private reelSpeed = 1.45;
  private zoneCenter = 0.5;
  private zoneHalf = 0.14;
  private cursorPos = 0;
  private lastActionAt = 0;
  private unlockAt = 0;
  private showDex = false;
  private lastResultHtml = "";

  // DOM refs
  private headerSubEl: HTMLElement | null = null;
  private statusEl: HTMLElement | null = null;
  private subEl: HTMLElement | null = null;
  private barWrapEl: HTMLElement | null = null;
  private zoneEl: HTMLElement | null = null;
  private perfectEl: HTMLElement | null = null;
  private needleEl: HTMLElement | null = null;
  private actionBtnEl: HTMLButtonElement | null = null;
  private dexBtnEl: HTMLButtonElement | null = null;
  private dexGridEl: HTMLElement | null = null;
  private resultBoxEl: HTMLElement | null = null;

  constructor(cb: FishingCallbacks) {
    this.cb = cb;
    this.loadSaved();
  }

  private loadSaved(): void {
    try {
      const raw = safeLocalGet("rtu.catchdex");
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const valid = new Set(GENSOKYO_CATCHES.map((c) => c.id));
        for (const id of parsed) {
          if (typeof id === "string" && valid.has(id)) this.caughtIds.add(id);
        }
      }
    } catch {}
  }

  private save(): void {
    try {
      safeLocalSet("rtu.catchdex", JSON.stringify([...this.caughtIds]));
    } catch {}
  }

  isOpen(): boolean {
    return this.modalEl !== null;
  }

  getCaughtCount(): number {
    return this.caughtIds.size;
  }

  hasCaught(id: string): boolean {
    return this.caughtIds.has(id);
  }

  /** Programmatically log a catch (also used by unit tests). */
  recordCatch(item: GensokyoCatch): { isNew: boolean; total: number } {
    const isNew = !this.caughtIds.has(item.id);
    this.caughtIds.add(item.id);
    if (isNew) this.save();
    return { isNew, total: this.caughtIds.size };
  }

  close(): void {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    if (this.keyHandler) {
      window.removeEventListener("keydown", this.keyHandler, true);
      this.keyHandler = null;
    }
    if (this.modalEl) {
      this.modalEl.remove();
      this.modalEl = null;
    }
    this.phase = "idle";
    this.headerSubEl = null;
    this.statusEl = null;
    this.subEl = null;
    this.barWrapEl = null;
    this.zoneEl = null;
    this.perfectEl = null;
    this.needleEl = null;
    this.actionBtnEl = null;
    this.dexBtnEl = null;
    this.dexGridEl = null;
    this.resultBoxEl = null;
  }

  open(sourceLabel = "Misty Lake Angling Pier", openDexFirst = false): void {
    this.close();
    this.sourceLabel = sourceLabel;
    this.showDex = openDexFirst;
    this.phase = "idle";
    this.lastResultHtml = "";
    this.lastActionAt = 0;
    this.unlockAt = 0;

    const overlay = document.createElement("div");
    overlay.id = "fishing-modal";
    overlay.style.cssText =
      "position:fixed;inset:0;z-index:46;display:flex;align-items:center;justify-content:center;" +
      "background:rgba(6,10,20,0.72);backdrop-filter:blur(4px);padding:12px;font-family:system-ui,sans-serif;";

    const card = document.createElement("div");
    card.style.cssText =
      "width:min(460px,95vw);max-height:88vh;overflow-y:auto;background:linear-gradient(180deg,rgba(15,23,42,0.98),rgba(17,24,39,0.98));" +
      "border:1.5px solid rgba(56,189,248,0.52);border-radius:14px;padding:16px 18px;color:#f4f4f5;" +
      "box-shadow:0 22px 56px rgba(0,0,0,0.72);";

    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
        <div>
          <div style="font-size:15px;font-weight:700;color:#7dd3fc;">🎣 Misty Lake Fishing · 霧の湖釣り</div>
          <div id="fish-header-sub" style="font-size:11px;color:#94a3b8;"></div>
        </div>
        <button id="fish-close-btn" type="button" style="background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.18);color:#e4e4e7;border-radius:6px;padding:4px 9px;font-size:12px;cursor:pointer;">✕ Close</button>
      </div>
      <div id="fish-status" style="font-size:14px;font-weight:700;color:#fde68a;text-align:center;margin:8px 0 3px;">Ready to cast your bamboo line!</div>
      <div id="fish-sub" style="font-size:11.5px;color:#cbd5e1;text-align:center;min-height:17px;margin-bottom:10px;">${HANDS ? "Tap Cast Line below." : "Press SPACE or tap Cast Line below."}</div>
      <div id="fish-bar-wrap" style="position:relative;height:28px;border-radius:14px;background:rgba(2,6,23,0.9);border:1px solid rgba(148,163,184,0.32);overflow:hidden;margin-bottom:12px;">
        <div id="fish-zone" style="position:absolute;top:0;bottom:0;left:36%;width:28%;background:rgba(34,197,94,0.32);border-left:2px solid #4ade80;border-right:2px solid #4ade80;display:none;"></div>
        <div id="fish-perfect" style="position:absolute;top:0;bottom:0;left:46%;width:8%;background:rgba(250,204,21,0.5);display:none;"></div>
        <div id="fish-needle" style="position:absolute;top:2px;bottom:2px;left:50%;width:6px;margin-left:-3px;border-radius:3px;background:#ffffff;box-shadow:0 0 10px #38bdf8;display:none;"></div>
      </div>
      <div id="fish-result" style="display:none;background:rgba(15,23,42,0.8);border:1px solid rgba(253,230,138,0.35);border-radius:10px;padding:10px 12px;margin-bottom:12px;font-size:12px;line-height:1.45;"></div>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:10px;">
        <button id="fish-action-btn" type="button" style="flex:1;min-width:170px;background:linear-gradient(135deg,#0284c7,#0369a1);border:1.5px solid #7dd3fc;color:#f0f9ff;font-weight:700;font-size:13px;padding:10px 14px;border-radius:9px;cursor:pointer;touch-action:manipulation;user-select:none;">🎣 Cast Line${KEY}</button>
        <button id="fish-dex-btn" type="button" style="background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.2);color:#e4e4e7;font-size:12px;padding:10px 12px;border-radius:9px;cursor:pointer;">📖 Catchdex (${this.caughtIds.size}/${GENSOKYO_CATCHES.length})</button>
      </div>
      <div id="fish-dex-grid" style="display:${this.showDex ? "grid" : "none"};grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-top:8px;"></div>
    `;

    overlay.appendChild(card);
    document.body.appendChild(overlay);
    this.modalEl = overlay;

    this.headerSubEl = card.querySelector("#fish-header-sub");
    if (this.headerSubEl) {
      this.headerSubEl.textContent = `${this.sourceLabel} · Catchdex ${this.caughtIds.size}/${GENSOKYO_CATCHES.length}`;
    }
    this.statusEl = card.querySelector("#fish-status");
    this.subEl = card.querySelector("#fish-sub");
    this.barWrapEl = card.querySelector("#fish-bar-wrap");
    this.zoneEl = card.querySelector("#fish-zone");
    this.perfectEl = card.querySelector("#fish-perfect");
    this.needleEl = card.querySelector("#fish-needle");
    this.actionBtnEl = card.querySelector("#fish-action-btn");
    this.dexBtnEl = card.querySelector("#fish-dex-btn");
    this.dexGridEl = card.querySelector("#fish-dex-grid");
    this.resultBoxEl = card.querySelector("#fish-result");
    const closeBtn = card.querySelector<HTMLButtonElement>("#fish-close-btn");

    this.renderDex();

    overlay.addEventListener("pointerdown", (ev) => {
      if (ev.target === overlay) this.close();
    });
    closeBtn?.addEventListener("click", () => this.close());
    this.dexBtnEl?.addEventListener("click", () => {
      this.showDex = !this.showDex;
      if (this.dexGridEl) this.dexGridEl.style.display = this.showDex ? "grid" : "none";
      this.dexBtnEl?.blur();
    });
    this.actionBtnEl?.addEventListener("pointerdown", (ev) => {
      ev.preventDefault();
      this.handleAction(performance.now());
    });

    this.keyHandler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        this.close();
        return;
      }
      if (e.key === " " || e.key === "Enter") {
        if (e.repeat) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }
        const active = document.activeElement;
        if (active === closeBtn || active === this.dexBtnEl) return;
        e.preventDefault();
        e.stopPropagation();
        this.handleAction(performance.now());
      }
    };
    window.addEventListener("keydown", this.keyHandler, true);

    const loop = (now: number) => {
      if (!this.modalEl) return;
      this.tick(now);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  private handleAction(now: number): void {
    if (now < this.unlockAt || now - this.lastActionAt < 180) return;
    this.lastActionAt = now;

    if (this.phase === "idle" || this.phase === "result") {
      this.startCast(now);
      return;
    }
    if (this.phase === "waiting") {
      // Pulled too early!
      playSfx("splash");
      buzz("light");
      this.phase = "result";
      this.unlockAt = now + 350;
      if (this.statusEl) this.statusEl.textContent = "💦 Pulled too soon!";
      if (this.subEl) this.subEl.textContent = "Wait for the bobber to bite before reeling in.";
      if (this.barWrapEl) this.barWrapEl.style.boxShadow = "none";
      if (this.actionBtnEl) {
        this.actionBtnEl.textContent = `🎣 Cast Again${KEY}`;
        this.actionBtnEl.style.background = "linear-gradient(135deg,#0284c7,#0369a1)";
        this.actionBtnEl.style.borderColor = "#7dd3fc";
      }
      return;
    }
    if (this.phase === "reeling") {
      this.finishReel(now);
    }
  }

  private startCast(now: number): void {
    playSfx("splash");
    buzz("light");
    this.phase = "waiting";
    this.biteAt = now + 950 + Math.random() * 1450;
    this.zoneCenter = 0.28 + Math.random() * 0.44;
    this.zoneHalf = 0.145;
    this.reelSpeed = 1.25 + Math.random() * 0.45;
    if (this.resultBoxEl) this.resultBoxEl.style.display = "none";
    if (this.zoneEl) this.zoneEl.style.display = "none";
    if (this.perfectEl) this.perfectEl.style.display = "none";
    if (this.needleEl) this.needleEl.style.display = "none";
    if (this.statusEl) this.statusEl.textContent = "🌊 Bobber drifting on Misty Lake…";
    if (this.subEl) this.subEl.textContent = "Hold steady — wait for a bite!";
    if (this.actionBtnEl) {
      this.actionBtnEl.textContent = "⏳ Waiting for Bite…";
      this.actionBtnEl.style.background = "linear-gradient(135deg,#334155,#1e293b)";
      this.actionBtnEl.style.borderColor = "#94a3b8";
    }
  }

  private beginReel(now: number): void {
    this.phase = "reeling";
    this.reelStartAt = now;
    this.cursorPos = 0.05;
    playSfx("splash");
    buzz("selection");
    if (this.statusEl) this.statusEl.textContent = "⚡ BITE!! Hit the Emerald or Gold Zone!";
    if (this.subEl) this.subEl.textContent = "Gold center = PERFECT HOOK (boosted Rare & Legendary odds!)";
    if (this.zoneEl) {
      this.zoneEl.style.display = "block";
      this.zoneEl.style.left = `${(this.zoneCenter - this.zoneHalf) * 100}%`;
      this.zoneEl.style.width = `${this.zoneHalf * 2 * 100}%`;
    }
    if (this.perfectEl) {
      this.perfectEl.style.display = "block";
      this.perfectEl.style.left = `${(this.zoneCenter - 0.042) * 100}%`;
      this.perfectEl.style.width = `${0.084 * 100}%`;
    }
    if (this.barWrapEl) this.barWrapEl.style.boxShadow = "none";
    if (this.needleEl) {
      this.needleEl.style.left = "4%";
      this.needleEl.style.display = "block";
    }
    if (this.actionBtnEl) {
      this.actionBtnEl.textContent = `🎣 REEL IN NOW!${KEY}`;
      this.actionBtnEl.style.background = "linear-gradient(135deg,#16a34a,#15803d)";
      this.actionBtnEl.style.borderColor = "#86efac";
    }
  }

  private finishReel(now: number): void {
    const dist = Math.abs(this.cursorPos - this.zoneCenter);
    const inZone = dist <= this.zoneHalf;
    const isPerfect = dist <= 0.045;

    this.phase = "result";
    this.unlockAt = now + 380;
    if (this.actionBtnEl) {
      this.actionBtnEl.textContent = `🎣 Cast Again${KEY}`;
      this.actionBtnEl.style.background = "linear-gradient(135deg,#0284c7,#0369a1)";
      this.actionBtnEl.style.borderColor = "#7dd3fc";
    }

    if (!inZone) {
      playSfx("splash");
      buzz("light");
      if (this.statusEl) this.statusEl.textContent = "💨 It slipped off the hook!";
      if (this.subEl) this.subEl.textContent = "Cirno giggles from the ice islet — give it another cast!";
      if (this.resultBoxEl) this.resultBoxEl.style.display = "none";
      return;
    }

    const item = rollGensokyoCatch(isPerfect);
    const { isNew, total } = this.recordCatch(item);
    playSfx("catch");
    buzz("selection");

    const rColor = RARITY_COLORS[item.rarity];
    if (this.statusEl) {
      this.statusEl.textContent = isPerfect ? `✨ PERFECT HOOK! ${item.icon} ${item.name}` : `🎣 CAUGHT! ${item.icon} ${item.name}`;
    }
    if (this.subEl) {
      this.subEl.textContent = isNew
        ? `NEW Catchdex Entry! (${total}/${GENSOKYO_CATCHES.length})`
        : `Already logged in Catchdex (${total}/${GENSOKYO_CATCHES.length})`;
    }
    this.lastResultHtml =
      `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px;">` +
      `<strong style="font-size:13.5px;color:#fde68a;">${item.icon} ${item.name}</strong>` +
      `<span style="font-size:10.5px;font-weight:700;padding:2px 7px;border-radius:999px;background:rgba(255,255,255,0.08);color:${rColor};border:1px solid ${rColor};">${item.rarity}</span>` +
      `</div>` +
      `<div style="color:#cbd5e1;">${item.blurb}</div>` +
      (item.boostSec ? `<div style="margin-top:5px;color:#86efac;font-weight:600;">⚡ Bonus: ${item.boostLabel} (+${item.boostSec}s speed boost!)</div>` : "");

    if (this.resultBoxEl) {
      this.resultBoxEl.innerHTML = this.lastResultHtml;
      this.resultBoxEl.style.display = "block";
    }
    if (this.dexBtnEl) {
      this.dexBtnEl.textContent = `📖 Catchdex (${total}/${GENSOKYO_CATCHES.length})`;
    }
    if (this.headerSubEl) {
      this.headerSubEl.textContent = `${this.sourceLabel} · Catchdex ${total}/${GENSOKYO_CATCHES.length}`;
    }
    this.renderDex();

    if (item.boostSec && item.boostLabel) {
      this.cb.onBoost(item.boostSec * 1000, item.boostLabel);
    }
    this.cb.onBubble(item.bubble);
    this.cb.onToast(
      `🎣 ${isNew ? "NEW! " : ""}${item.icon} ${item.name} [${item.rarity}] (${total}/${GENSOKYO_CATCHES.length})`,
      3400,
    );
    this.cb.onCatchLogged(item, isNew, total);
  }

  private tick(now: number): void {
    if (this.phase === "waiting") {
      if (now >= this.biteAt) {
        this.beginReel(now);
      } else if (this.barWrapEl) {
        const pulse = 0.25 + 0.15 * Math.sin(now * 0.008);
        this.barWrapEl.style.boxShadow = `inset 0 0 16px rgba(56,189,248,${pulse.toFixed(2)})`;
      }
      return;
    }
    if (this.phase === "reeling") {
      const elapsed = (now - this.reelStartAt) * 0.001;
      // Smooth triangle wave bouncing cleanly 0.04 ↔ 0.96
      const phase = (elapsed * this.reelSpeed) % 2;
      const tri = phase <= 1 ? phase : 2 - phase;
      this.cursorPos = 0.04 + tri * 0.92;
      if (this.needleEl) {
        this.needleEl.style.left = `${(this.cursorPos * 100).toFixed(2)}%`;
      }
    }
  }

  private renderDex(): void {
    if (!this.dexGridEl) return;
    this.dexGridEl.innerHTML = GENSOKYO_CATCHES.map((c) => {
      const has = this.caughtIds.has(c.id);
      const col = RARITY_COLORS[c.rarity];
      if (!has) {
        return `<div style="background:rgba(2,6,23,0.55);border:1px solid rgba(255,255,255,0.08);border-radius:8px;padding:7px 8px;opacity:0.65;">
          <div style="font-size:11.5px;font-weight:700;color:#64748b;">❓ ???</div>
          <div style="font-size:10px;color:${col};">${c.rarity}</div>
        </div>`;
      }
      return `<div style="background:rgba(30,41,59,0.72);border:1px solid ${col}66;border-radius:8px;padding:7px 8px;">
        <div style="font-size:11.5px;font-weight:700;color:#f8fafc;">${c.icon} ${c.name}</div>
        <div style="font-size:10px;color:${col};font-weight:600;margin-bottom:2px;">${c.rarity}</div>
        <div style="font-size:10.5px;color:#cbd5e1;line-height:1.3;">${c.blurb}</div>
      </div>`;
    }).join("");
  }
}
