/**
 * Aya Shameimaru's "Bunbunmaru Newspaper" Snapshot Mode (`camera_mode.ts` — Shoot the Bullet!).
 *
 * Press `P` (or tap HUD `📷 Photo (P)`) to open a draggable live camera viewfinder over the
 * canvas. Press `SPACE` or click `📸 SNAP!` to:
 *   1. Crop the exact DPR-scaled rectangle straight from the live `#game` canvas
 *   2. Scan visible NPCs, vehicles/transit, current district, Gensokyo weather, landmarks,
 *      and recent Spell-Card fireworks inside the viewfinder
 *   3. Composite a crisp downloadable 640×820 vintage *Bunbunmaru Shimbun (文々。新聞)*
 *      front-page PNG with Aya's witty headline, caption, 2-column scoop copy & red Tengu seal!
 */
import { buzz } from "./haptics";
import { playSfx } from "./sfx";
import type { IncidentWeather } from "./weather";

export interface BunbunmaruScoopContext {
  photographer: string;
  district: string;
  weather: IncidentWeather;
  visibleNpcs: string[];
  landmarks: string[];
  transitMode: string;
  recentSpell: string;
  inInterior: boolean;
}

export interface BunbunmaruStory {
  kicker: string;
  headline: string;
  subhead: string;
  caption: string;
  colLeft: string;
  colRight: string;
  issueNo: number;
}

const WEATHER_DESC: Record<IncidentWeather, string> = {
  clear: "calm Gensokyo skies",
  scarlet: "the crimson haze of the Scarlet Mist Incident",
  night: "the glowing lantern light of Imperishable Night",
  snow: "swirling cherry blossoms and spring snow",
};

/** Pure deterministic headline & reporter-column composer (unit-testable!). */
export function generateBunbunmaruStory(ctx: BunbunmaruScoopContext, nowMs = Date.now()): BunbunmaruStory {
  const leadNpc = ctx.visibleNpcs[0] ?? "";
  const secondNpc = ctx.visibleNpcs[1] ?? "";
  const landmark = ctx.landmarks[0] ?? "";
  const wDesc = WEATHER_DESC[ctx.weather];
  const issueNo = 100 + (Math.floor(nowMs / 60000) % 899);

  let kicker = "BUNBUNMARU CAMPUS EXCLUSIVE";
  let headline = "";
  let subhead = "";
  let caption = "";

  if (ctx.recentSpell) {
    kicker = "DANMAKU FLASH BULLET";
    headline = leadNpc
      ? `SPELL-CARD SHOWSTOPPER! ${leadNpc.toUpperCase()} CAUGHT IN DAZZLING BURST!`
      : `DANMAKU FIREWORKS LIGHT UP ${ctx.district.toUpperCase()}!`;
    subhead = `Eyewitnesses report ${ctx.recentSpell} erupting under ${wDesc}!`;
    caption = `Captured mid-sparkle at ${ctx.district} by cub reporter ${ctx.photographer}.`;
  } else if (ctx.transitMode === "cablecar") {
    kicker = "AERIAL SKYLINE SCOOP";
    headline = `HIGH-ALTITUDE THRILLS ABOARD KAPPA STEAM GONDOLA!`;
    subhead = `Panoramic views over ${ctx.district} draw crowds under ${wDesc}.`;
    caption = `Exclusive gondola-eye snapshot by ${ctx.photographer} — Nitori approves!`;
  } else if (ctx.transitMode === "bus") {
    kicker = "CAMPUS TRANSIT SPECIAL";
    headline = `ALL ABOARD! GENSO LOOP BUS ROLLS THROUGH ${ctx.district.toUpperCase()}!`;
    subhead = `Zero delays reported despite occasional fairy-related sightseeing stops.`;
    caption = `Live from the Gensokyo Campus Loop Bus window — snapped by ${ctx.photographer}.`;
  } else if (ctx.transitMode === "boat") {
    kicker = "MISTY LAKE MARITIME DESK";
    headline = `LOTUS ROWBOAT GLIDES PAST MISTY LAKE LANDMARKS!`;
    subhead = `Calm ripples reported beneath ${wDesc}; Wakasagihime waves from below.`;
    caption = `Lakeside aquatic journalism by ${ctx.photographer}.`;
  } else if (ctx.transitMode === "catapult_fly") {
    kicker = "BREAKING AIRSPACE ALERT";
    headline = `UNIDENTIFIED SCHOLAR LAUNCHED VIA KAPPA CATAPULT!`;
    subhead = `"100% safe parabolic commute," insists Kappa Engineering Dept.`;
    caption = `Mid-air telescopic photograph snapped at record shutter speed by ${ctx.photographer}.`;
  } else if (ctx.visibleNpcs.includes("Koishi")) {
    kicker = "DARKROOM MYSTERY";
    headline = `WHO IS THIS GIRL? EXTRA STUDENT APPEARS IN ${ctx.district.toUpperCase()} PHOTO!`;
    subhead = `Photographer ${ctx.photographer} swears nobody was standing there. The hat disagrees.`;
    caption = `Keine's roll book lists thirty names. The negative shows thirty-one.`;
  } else if (leadNpc && secondNpc) {
    kicker = "GENSOKYO CAMPUS SCOOP";
    headline = `EXCLUSIVE: ${leadNpc.toUpperCase()} & ${secondNpc.toUpperCase()} SPOTTED TOGETHER!`;
    subhead = `A rare candid campus rendezvous near ${landmark || ctx.district} under ${wDesc}!`;
    caption = `Aya's Verdict: "Double the characters, double the circulation!" — Photo by ${ctx.photographer}.`;
  } else if (leadNpc) {
    kicker = "SHOOT THE BULLET SPECIAL";
    headline = `CAUGHT ON FILM! ${leadNpc.toUpperCase()} STROLLS ${ctx.district.toUpperCase()}!`;
    subhead = landmark
      ? `Spotted right beside ${landmark} during ${wDesc}.`
      : `Exclusive front-page portrait captured amid ${wDesc}.`;
    caption = `Lens focus locked by ${ctx.photographer} for Bunbunmaru Tengu Press.`;
  } else if (ctx.weather !== "clear" && !ctx.inInterior) {
    kicker = "INCIDENT WEATHER WATCH";
    headline =
      ctx.weather === "scarlet"
        ? `SCARLET MIST RETURNS OVER ${ctx.district.toUpperCase()}!`
        : ctx.weather === "night"
          ? `IMPERISHABLE FULL MOON ILLUMINATES ${ctx.district.toUpperCase()}!`
          : `CHERRY BLOSSOM SNOW BLANKETS ${ctx.district.toUpperCase()}!`;
    subhead = landmark
      ? `Dramatic scenes around ${landmark} as campus lanterns and travelers adapt.`
      : `Real Touhou University faculty remain remarkably calm and photogenic.`;
    caption = `Field weather report photographed by ${ctx.photographer}.`;
  } else if (landmark) {
    kicker = "CAMPUS LANDMARK FEATURE";
    headline = `SCENIC SPOTLIGHT: ${landmark.toUpperCase()} SHINES TODAY!`;
    subhead = `Students gather across ${ctx.district} beneath ${wDesc}.`;
    caption = `Front-page architectural scoop captured by ${ctx.photographer}.`;
  } else {
    kicker = "DAILY CAMPUS CHRONICLE";
    headline = `LIVELY SCENES UNFOLD ACROSS ${ctx.district.toUpperCase()}!`;
    subhead = `Real Touhou University buzzes with scholars, fairies, and youkai under ${wDesc}.`;
    caption = `Candid campus field report snapped by ${ctx.photographer}.`;
  }

  const colLeft =
    `GENSOKYO — Special correspondent ${ctx.photographer} braved ${wDesc} today to deliver ` +
    `an unmissable front-page frame from ${ctx.district}. ` +
    (leadNpc
      ? `Local favorite ${leadNpc} drew immediate attention from passing scholars${secondNpc ? ` alongside ${secondNpc}` : ""}. `
      : `Passing students paused to admire the vibrant atmosphere around campus. `) +
    (landmark ? `Witnesses near ${landmark} praised the view as "positively worthy of an extra edition."` : `Tengu Press sources confirm morale across all six campus districts remains sky-high.`);

  const colRight =
    `CHIEF EDITOR AYA SHAMEIMARU'S NOTE: "Speed, honesty, and just a tiny dash of dramatic flair — ` +
    `that is the Bunbunmaru promise! ` +
    (ctx.recentSpell
      ? `Catching ${ctx.recentSpell} right at peak bloom takes true crow-tengu reflexes!" `
      : ctx.weather === "night"
        ? `Nothing beats warm lantern reflections during Imperishable Night!" `
        : `Tell Hatate our circulation just broke another mountain record!" `) +
    `Pick up tomorrow's issue at Bunbunmaru Tengu Press or any Campus Loop Bus stop.`;

  return { kicker, headline, subhead, caption, colLeft, colRight, issueNo };
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";
  for (let i = 0; i < words.length; i++) {
    const w = words[i]!;
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else if (lines.length < maxLines - 1) {
      if (current) lines.push(current);
      current = w;
    } else {
      // Final line overflow: append ellipsis cleanly without dropping earlier words on the last line!
      let clipped = current || w;
      while (clipped.length > 3 && ctx.measureText(`${clipped}…`).width > maxWidth) {
        clipped = clipped.slice(0, -1).trimEnd();
      }
      current = `${clipped}…`;
      break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  return lines;
}

export interface CameraScanner {
  getCanvas: () => HTMLCanvasElement;
  captureRegion?: (
    ctx: CanvasRenderingContext2D,
    sx: number,
    sy: number,
    sw: number,
    sh: number,
    dx: number,
    dy: number,
    dw: number,
    dh: number
  ) => boolean;
  scanFrame: (viewfinderRect: DOMRect) => BunbunmaruScoopContext;
  onSnapComplete: (story: BunbunmaruStory) => void;
}

export class BunbunmaruCameraController {
  private readonly scanner: CameraScanner;
  private overlayEl: HTMLDivElement | null = null;
  private frameEl: HTMLDivElement | null = null;
  private previewModalEl: HTMLDivElement | null = null;
  private subjectPillEl: HTMLElement | null = null;
  private keyHandler: ((e: KeyboardEvent) => void) | null = null;
  private resizeHandler: (() => void) | null = null;
  private scanTimer: ReturnType<typeof setInterval> | null = null;
  private dragOffsetX = 0;
  private dragOffsetY = 0;

  constructor(scanner: CameraScanner) {
    this.scanner = scanner;
  }

  isOpen(): boolean {
    return this.overlayEl !== null || this.previewModalEl !== null;
  }

  isViewfinderActive(): boolean {
    return this.overlayEl !== null;
  }

  close(): void {
    if (this.scanTimer !== null) {
      clearInterval(this.scanTimer);
      this.scanTimer = null;
    }
    if (this.keyHandler) {
      window.removeEventListener("keydown", this.keyHandler, true);
      this.keyHandler = null;
    }
    if (this.resizeHandler) {
      window.removeEventListener("resize", this.resizeHandler);
      this.resizeHandler = null;
    }
    if (this.overlayEl) {
      this.overlayEl.remove();
      this.overlayEl = null;
    }
    if (this.previewModalEl) {
      this.previewModalEl.remove();
      this.previewModalEl = null;
    }
    this.frameEl = null;
    this.subjectPillEl = null;
  }

  openViewfinder(): void {
    this.close();
    this.dragOffsetX = 0;
    this.dragOffsetY = 0;

    const overlay = document.createElement("div");
    overlay.id = "bunbunmaru-viewfinder";
    overlay.style.cssText =
      "position:fixed;inset:0;z-index:45;pointer-events:none;font-family:system-ui,sans-serif;";

    // Subtle darkened letterbox hint without hiding the world
    const frame = document.createElement("div");
    frame.style.cssText =
      "position:fixed;left:50%;top:48%;transform:translate(-50%,-50%);" +
      "width:min(360px,84vw);height:min(225px,46vh);pointer-events:auto;cursor:grab;touch-action:none;" +
      "border:2px solid rgba(254,240,138,0.92);border-radius:6px;" +
      "box-shadow:0 0 0 200vmax rgba(8,10,16,0.42), inset 0 0 0 1px rgba(220,38,38,0.65);";

    frame.innerHTML = `
      <div style="position:absolute;top:-28px;left:0;right:0;display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:700;color:#fef08a;text-shadow:0 1px 4px #000;pointer-events:none;">
        <span>📷 BUNBUNMARU VIEWFINDER · DRAG TO FRAME</span>
        <span style="color:#f87171;">● REC</span>
      </div>
      <div style="position:absolute;left:33.3%;top:0;bottom:0;width:1px;background:rgba(255,255,255,0.22);pointer-events:none;"></div>
      <div style="position:absolute;left:66.6%;top:0;bottom:0;width:1px;background:rgba(255,255,255,0.22);pointer-events:none;"></div>
      <div style="position:absolute;top:33.3%;left:0;right:0;height:1px;background:rgba(255,255,255,0.22);pointer-events:none;"></div>
      <div style="position:absolute;top:66.6%;left:0;right:0;height:1px;background:rgba(255,255,255,0.22);pointer-events:none;"></div>
      <div style="position:absolute;left:50%;top:50%;width:16px;height:16px;transform:translate(-50%,-50%);border:1.5px solid rgba(248,113,113,0.9);border-radius:50%;pointer-events:none;"></div>
      <div id="bb-subjects" style="position:absolute;bottom:6px;left:8px;right:8px;text-align:center;font-size:11px;font-weight:600;color:#fff;background:rgba(15,23,42,0.72);border-radius:999px;padding:3px 9px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none;">Scanning Gensokyo scoop…</div>
    `;

    const controls = document.createElement("div");
    controls.style.cssText =
      "position:fixed;bottom:calc(62px + env(safe-area-inset-bottom, 0px));left:50%;transform:translateX(-50%);" +
      "display:flex;gap:8px;align-items:center;pointer-events:auto;z-index:46;";
    controls.innerHTML = `
      <button id="bb-snap-btn" type="button" style="background:linear-gradient(135deg,#dc2626,#b91c1c);border:1.5px solid #fecaca;color:#fff;font-weight:800;font-size:13px;padding:9px 18px;border-radius:999px;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,0.55);touch-action:manipulation;">📸 SNAP! (SPACE)</button>
      <button id="bb-cancel-btn" type="button" style="background:rgba(24,24,27,0.92);border:1px solid rgba(255,255,255,0.25);color:#f4f4f5;font-size:12px;padding:9px 14px;border-radius:999px;cursor:pointer;">✕ Cancel (ESC)</button>
    `;

    overlay.appendChild(frame);
    overlay.appendChild(controls);
    document.body.appendChild(overlay);

    this.overlayEl = overlay;
    this.frameEl = frame;
    this.subjectPillEl = frame.querySelector("#bb-subjects");

    // Dragging support so players can frame any spot in viewport (clamped strictly inside viewport bounds!)
    const applyClampedTransform = () => {
      const fw = frame.offsetWidth || 320;
      const fh = frame.offsetHeight || 200;
      const maxDx = Math.max(0, (window.innerWidth - fw) * 0.5 - 8);
      const maxTop = Math.max(0, window.innerHeight * 0.48 - fh * 0.5 - 36);
      const maxBot = Math.max(0, window.innerHeight * 0.52 - fh * 0.5 - 92);
      this.dragOffsetX = Math.max(-maxDx, Math.min(maxDx, this.dragOffsetX));
      this.dragOffsetY = Math.max(-maxTop, Math.min(maxBot, this.dragOffsetY));
      frame.style.transform = `translate(calc(-50% + ${Math.round(this.dragOffsetX)}px), calc(-50% + ${Math.round(this.dragOffsetY)}px))`;
    };
    this.resizeHandler = applyClampedTransform;
    window.addEventListener("resize", this.resizeHandler);

    let dragging = false;
    let startX = 0;
    let startY = 0;
    let baseOffX = 0;
    let baseOffY = 0;
    frame.addEventListener("pointerdown", (ev) => {
      dragging = true;
      startX = ev.clientX;
      startY = ev.clientY;
      baseOffX = this.dragOffsetX;
      baseOffY = this.dragOffsetY;
      frame.style.cursor = "grabbing";
      try { frame.setPointerCapture(ev.pointerId); } catch {}
    });
    frame.addEventListener("pointermove", (ev) => {
      if (!dragging) return;
      this.dragOffsetX = baseOffX + (ev.clientX - startX);
      this.dragOffsetY = baseOffY + (ev.clientY - startY);
      applyClampedTransform();
    });
    const endDrag = () => {
      dragging = false;
      frame.style.cursor = "grab";
    };
    frame.addEventListener("pointerup", endDrag);
    frame.addEventListener("pointercancel", endDrag);

    const snapBtn = controls.querySelector<HTMLButtonElement>("#bb-snap-btn");
    const cancelBtn = controls.querySelector<HTMLButtonElement>("#bb-cancel-btn");
    snapBtn?.addEventListener("click", () => this.snap());
    cancelBtn?.addEventListener("click", () => this.close());

    const refreshPreviewTag = () => {
      if (!this.frameEl || !this.subjectPillEl) return;
      const ctx = this.scanner.scanFrame(this.frameEl.getBoundingClientRect());
      const tags: string[] = [];
      if (ctx.visibleNpcs.length > 0) tags.push(`👤 ${ctx.visibleNpcs.slice(0, 2).join(" & ")}`);
      if (ctx.landmarks.length > 0) tags.push(`⛩ ${ctx.landmarks[0]}`);
      if (ctx.recentSpell) tags.push("🎇 Spell-Card!");
      if (tags.length === 0) tags.push(`📍 ${ctx.district}`);
      this.subjectPillEl.textContent = `🎯 Scoop Target: ${tags.join(" · ")}`;
    };
    refreshPreviewTag();
    this.scanTimer = setInterval(refreshPreviewTag, 250);

    this.keyHandler = (e: KeyboardEvent) => {
      if (e.key === "Escape" || ((e.key === "p" || e.key === "P") && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey)) {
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
        if (document.activeElement === cancelBtn) return;
        e.preventDefault();
        e.stopPropagation();
        this.snap();
      }
    };
    window.addEventListener("keydown", this.keyHandler, true);
  }

  snap(): void {
    if (!this.frameEl) return;
    const vfRect = this.frameEl.getBoundingClientRect();
    const gameCanvas = this.scanner.getCanvas();
    const cRect = gameCanvas.getBoundingClientRect();
    const scoopCtx = this.scanner.scanFrame(vfRect);
    const story = generateBunbunmaruStory(scoopCtx);

    playSfx("shutter");
    buzz("selection");

    // Trigger quick authentic camera shutter flash!
    const flash = document.createElement("div");
    flash.style.cssText =
      "position:fixed;inset:0;z-index:55;background:#fff;opacity:0.88;pointer-events:none;transition:opacity 0.24s ease-out;";
    document.body.appendChild(flash);
    requestAnimationFrame(() => { flash.style.opacity = "0"; });
    setTimeout(() => flash.remove(), 280);

    // Composite retro 640x820 Bunbunmaru Shimbun (文々。新聞) front-page PNG!
    const dataUrl = this.renderNewspaperPng(gameCanvas, cRect, vfRect, story);

    // Tear down viewfinder and show the Front-Page Newspaper Preview Modal
    this.close();
    this.showPreviewModal(dataUrl, story);
    this.scanner.onSnapComplete(story);
  }

  /** Print an edition around a ready-made picture instead of a live snapshot. */
  printEdition(picture: HTMLCanvasElement, story: BunbunmaruStory): void {
    const full = new DOMRect(0, 0, picture.width, picture.height);
    this.close();
    this.showPreviewModal(this.renderNewspaperPng(picture, full, full, story, false), story);
  }

  private renderNewspaperPng(
    sourceCanvas: HTMLCanvasElement,
    canvasRect: DOMRect,
    vfRect: DOMRect,
    story: BunbunmaruStory,
    live = true,
  ): string {
    const W = 640;
    const H = 820;
    const out = document.createElement("canvas");
    out.width = W;
    out.height = H;
    const ctx = out.getContext("2d")!;

    // 1. Vintage warm newsprint paper background + subtle grain rules
    ctx.fillStyle = "#f4ebd6";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "rgba(120, 92, 56, 0.05)";
    for (let y = 0; y < H; y += 6) ctx.fillRect(0, y, W, 1);

    // Outer double border
    ctx.strokeStyle = "#292524";
    ctx.lineWidth = 3;
    ctx.strokeRect(16, 16, W - 32, H - 32);
    ctx.lineWidth = 1;
    ctx.strokeRect(22, 22, W - 44, H - 44);

    // 2. Authentic Masthead: 文々。新聞 · BUNBUNMARU SHIMBUN
    ctx.fillStyle = "#1c1917";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.font = "900 32px Georgia, 'Times New Roman', serif";
    ctx.fillText("文々。新聞 · BUNBUNMARU SHIMBUN", W / 2, 34);

    // Issue metadata bar
    ctx.fillStyle = "#991b1b";
    ctx.fillRect(32, 76, W - 64, 22);
    ctx.fillStyle = "#fef3c7";
    ctx.font = "bold 11.5px system-ui, sans-serif";
    const dateStr = new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
    ctx.fillText(
      `ISSUE #${story.issueNo}  ·  ${story.kicker}  ·  ${dateStr.toUpperCase()}  ·  GENSOKYO EXTRA`,
      W / 2,
      81,
      W - 76,
    );

    // 3. Bold Front-Page Headline & Subhead
    ctx.fillStyle = "#1c1917";
    ctx.font = "900 22px Georgia, 'Times New Roman', serif";
    const headLines = wrapText(ctx, story.headline, W - 76, 2);
    let yCur = 110;
    for (const line of headLines) {
      ctx.fillText(line, W / 2, yCur);
      yCur += 27;
    }

    ctx.fillStyle = "#44403c";
    ctx.font = "italic 13.5px Georgia, 'Times New Roman', serif";
    const subLines = wrapText(ctx, story.subhead, W - 80, 2);
    for (const line of subLines) {
      ctx.fillText(line, W / 2, yCur + 2);
      yCur += 18;
    }

    // 4. Cropped Live Game Screenshot (DPR-exact mapping!)
    const photoX = 34;
    const photoY = Math.max(196, yCur + 10);
    const photoW = W - 68;
    const photoH = 348;

    ctx.fillStyle = "#0c0a09";
    ctx.fillRect(photoX - 3, photoY - 3, photoW + 6, photoH + 6);

    const scaleX = canvasRect.width > 0 ? sourceCanvas.width / canvasRect.width : 1;
    const scaleY = canvasRect.height > 0 ? sourceCanvas.height / canvasRect.height : 1;
    const rawLeft = Math.round((vfRect.left - canvasRect.left) * scaleX);
    const rawTop = Math.round((vfRect.top - canvasRect.top) * scaleY);
    const rawRight = Math.round((vfRect.right - canvasRect.left) * scaleX);
    const rawBottom = Math.round((vfRect.bottom - canvasRect.top) * scaleY);
    const sx = Math.max(0, Math.min(sourceCanvas.width - 16, rawLeft));
    const sy = Math.max(0, Math.min(sourceCanvas.height - 16, rawTop));
    const ex = Math.max(sx + 16, Math.min(sourceCanvas.width, rawRight));
    const ey = Math.max(sy + 16, Math.min(sourceCanvas.height, rawBottom));
    const sw = ex - sx;
    const sh = ey - sy;

    // Preserve aspect ratio cleanly (cover crop inside photoW x photoH)
    const srcAspect = sw / sh;
    const dstAspect = photoW / photoH;
    let cx = sx;
    let cy = sy;
    let cw = sw;
    let ch = sh;
    if (srcAspect > dstAspect) {
      cw = Math.round(sh * dstAspect);
      cx = sx + Math.round((sw - cw) * 0.5);
    } else {
      ch = Math.round(sw / dstAspect);
      cy = sy + Math.round((sh - ch) * 0.5);
    }
    ctx.imageSmoothingEnabled = true;
    if (!live || !this.scanner.captureRegion?.(ctx, cx, cy, cw, ch, photoX, photoY, photoW, photoH)) {
      ctx.drawImage(sourceCanvas, cx, cy, cw, ch, photoX, photoY, photoW, photoH);
    }

    // Subtle vintage frame border
    ctx.strokeStyle = "#f4ebd6";
    ctx.lineWidth = 2;
    ctx.strokeRect(photoX + 1, photoY + 1, photoW - 2, photoH - 2);

    // 5. Photo Caption Bar
    const capY = photoY + photoH + 8;
    ctx.fillStyle = "#292524";
    ctx.font = "italic 11.5px Georgia, serif";
    ctx.textAlign = "left";
    ctx.fillText(`▲ ${story.caption}`, photoX, capY, photoW);

    ctx.strokeStyle = "#78716c";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(34, capY + 20);
    ctx.lineTo(W - 34, capY + 20);
    ctx.stroke();

    // 6. Two-Column Reporter Article Body
    const colY = capY + 30;
    const colW = (W - 92) / 2;
    ctx.fillStyle = "#1c1917";
    ctx.font = "13px Georgia, 'Times New Roman', serif";
    const leftLines = wrapText(ctx, story.colLeft, colW, 10);
    const rightLines = wrapText(ctx, story.colRight, colW, 10);
    for (let i = 0; i < leftLines.length; i++) {
      ctx.fillText(leftLines[i]!, 34, colY + i * 17.5);
    }
    // Vertical column divider
    ctx.strokeStyle = "rgba(120, 113, 108, 0.45)";
    ctx.beginPath();
    ctx.moveTo(W / 2, colY);
    ctx.lineTo(W / 2, H - 56);
    ctx.stroke();
    for (let i = 0; i < rightLines.length; i++) {
      ctx.fillText(rightLines[i]!, W / 2 + 12, colY + i * 17.5);
    }

    // 7. Authentic Crimson Vermilion Tengu Press Hanko Seal (天狗特報)
    ctx.save();
    ctx.translate(W - 86, H - 78);
    ctx.rotate(-0.14);
    ctx.strokeStyle = "rgba(185, 28, 28, 0.85)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, 29, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "rgba(185, 28, 28, 0.88)";
    ctx.font = "bold 12px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("天狗特報", 0, -6);
    ctx.font = "bold 9px system-ui, sans-serif";
    ctx.fillText("AYA PRESS", 0, 9);
    ctx.restore();

    // Footer imprint
    ctx.fillStyle = "#57534e";
    ctx.font = "10.5px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Real Touhou University · Bunbunmaru Tengu Press · Printed on Youkai Mountain", W / 2, H - 40);

    try {
      return out.toDataURL("image/png");
    } catch {
      return "";
    }
  }

  private showPreviewModal(dataUrl: string, story: BunbunmaruStory): void {
    const overlay = document.createElement("div");
    overlay.id = "bunbunmaru-preview-modal";
    overlay.style.cssText =
      "position:fixed;inset:0;z-index:48;display:flex;align-items:center;justify-content:center;" +
      "background:rgba(8,8,12,0.8);backdrop-filter:blur(5px);padding:12px;font-family:system-ui,sans-serif;";

    const card = document.createElement("div");
    card.style.cssText =
      "width:min(460px,95vw);max-height:92vh;overflow-y:auto;background:rgba(24,22,20,0.98);" +
      "border:1.5px solid rgba(254,240,138,0.55);border-radius:14px;padding:14px 16px;color:#f5f5f4;" +
      "box-shadow:0 24px 64px rgba(0,0,0,0.8);text-align:center;";

    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;text-align:left;">
        <div>
          <div style="font-size:14.5px;font-weight:800;color:#fde68a;">📰 Bunbunmaru Shimbun · Hot Off the Press!</div>
          <div style="font-size:11px;color:#d6d3d1;">Issue #${story.issueNo} · Ready to download & share!</div>
        </div>
        <button id="bb-prev-close" type="button" style="background:rgba(255,255,255,0.09);border:1px solid rgba(255,255,255,0.2);color:#fff;border-radius:6px;padding:4px 9px;font-size:12px;cursor:pointer;">✕</button>
      </div>
      ${
        dataUrl
          ? `<img src="${dataUrl}" alt="Bunbunmaru Shimbun Scoop" style="width:100%;max-height:60vh;object-fit:contain;border-radius:8px;border:1px solid rgba(255,255,255,0.18);margin-bottom:11px;background:#f4ebd6;" />`
          : `<div style="padding:24px;color:#fca5a5;font-size:12px;">Preview unavailable in this browser context.</div>`
      }
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
        ${
          dataUrl
            ? `<a id="bb-download-btn" href="${dataUrl}" download="bunbunmaru-scoop-${story.issueNo}.png" style="text-decoration:none;background:linear-gradient(135deg,#dc2626,#b91c1c);border:1.5px solid #fecaca;color:#fff;font-weight:700;font-size:12.5px;padding:8px 14px;border-radius:8px;cursor:pointer;">⬇ Download PNG</a>`
            : ""
        }
        <button id="bb-again-btn" type="button" style="background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.22);color:#fef9c3;font-weight:600;font-size:12.5px;padding:8px 13px;border-radius:8px;cursor:pointer;">📷 Snap Another</button>
        <button id="bb-done-btn" type="button" style="background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.18);color:#d6d3d1;font-size:12.5px;padding:8px 12px;border-radius:8px;cursor:pointer;">Close (ESC)</button>
      </div>
    `;

    overlay.appendChild(card);
    document.body.appendChild(overlay);
    this.previewModalEl = overlay;

    overlay.addEventListener("pointerdown", (ev) => {
      if (ev.target === overlay) this.close();
    });
    card.querySelector("#bb-prev-close")?.addEventListener("click", () => this.close());
    card.querySelector("#bb-done-btn")?.addEventListener("click", () => this.close());
    card.querySelector("#bb-again-btn")?.addEventListener("click", () => this.openViewfinder());

    this.keyHandler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        this.close();
      }
    };
    window.addEventListener("keydown", this.keyHandler, true);
  }
}
