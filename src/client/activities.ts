/**
 * Interactive Touhou University indoor activities & mini-games (zero dependencies):
 *  - Playable 60fps Touhou Spell-Card Danmaku Practicum (WASD/Arrows/Drag, Shift Focus hitbox,
 *    Space/X Spirit Bomb, Graze counter, 4 iconic Spell Cards, live high score)
 *  - Kappa Engineering thXX Reconstruction & BYO Local `thbgm.dat` Audio Terminal
 *    (animated Hisoutensoku reactor curve, links to th08-web & th01..th20, clean-room local PCM playback)
 *  - Keine's Touhou University Entrance Exam (6 canonical Gensokyo & campus exam cases)
 *  - Prismriver & ZUN-Style Synthesized Touhou Jukebox (Yo-Pentatonic + ZUNpet FM + local BGM)
 *  - Shared Live Hieda Chronicle / Incident Guestbook (Markdown-enabled)
 *  - Hourai Herbal Tea & Mystia's Grilled Lamprey speed boost
 */
import { sealLabel } from "./seal";
import { InteriorDef, InteriorStation, RoomActivityState } from "../shared/interiors";
import { HALL } from "../shared/shrine";
import { buzz } from "./haptics";
import { parseMarkdownLines, renderMarkdownToDom } from "./markdown";
import { getSharedAudioContext, suspendAudioIfIdle } from "./sfx";
import { HANDS, onPress } from "./touch";

export interface ActivityCallbacks {
  sendNote(text: string): void;
  sendScore(score: number): void;
  sendCounter(): void;
  /** What there is in the shrine. */
  floatAway(): void;
  sayBubble(text: string): void;
  grantSpeedBoost(durationMs: number, label: string): void;
  openThesisOffice(): void;
}

interface QuizCase {
  prompt: string;
  choices: Array<{ label: string; verdict: string }>;
}

const TOUHOU_EXAM_CASES: QuizCase[] = [
  {
    prompt: "Question 1 (BIS-101): A scarlet mist blankets Misty Lake right before midterms. According to the Spell-Card Rules, what is your first action?",
    choices: [
      { label: "Declare a named Spell Card with fair dodgeable patterns", verdict: "Prof. Reimu nods. 'Finally, someone who actually read the syllabus. Full credit!'" },
      { label: "Send Marisa on a Magic Broom straight toward the mansion", verdict: "Classic Hakurei fieldwork. Effective, noisy, and mildly hazardous to library shelves." },
      { label: "File Form 9-C with the Gensokyo Research Ethics Review Board", verdict: "Five committee chairs immediately write twelve pages of dissenting opinions. +10 Academic Patience!" },
    ],
  },
  {
    prompt: "Question 2 (MTP-220): Prof. Patchouli sends an overdue notice for two grimoires checked out in Year 4. What is the legally recognized campus precedent?",
    choices: [
      { label: "Argue '120 years is insufficient to establish permanence'", verdict: "Interlibrary Loans flags your transcript as 'High-Risk Precedent.' Patchouli quietly approves." },
      { label: "Claim the grimoires were not borrowed—they followed you home", verdict: "Prof. Marisa bursts in cheering, 'That's my star student, ze!' Sakuya reaches for a stopwatch." },
      { label: "Return them neatly with a fresh pot of black tea", verdict: "Rare lawful-good scholar spotted! Patchouli grants you priority reading-room privileges." },
    ],
  },
  {
    prompt: "Question 3 (HRS-100): Dean Keine discovers that yesterday's attendance sheet has vanished from two separate archives. How do you explain?",
    choices: [
      { label: "Present Akyuu's cross-referenced Hieda Knowledge Graph entry", verdict: "Dean Keine beams. 'Exemplary primary-source verification! A+!'" },
      { label: "Cite this morning's Bunbunmaru newspaper headline", verdict: "Keine sighs deeply. 'Bunbunmaru is a dramatic weather forecast, not an archival citation.'" },
      { label: "Politely ask if it was a full moon last night", verdict: "The classroom goes very quiet. You receive an uneasy B+ and extra reading." },
    ],
  },
  {
    prompt: "Question 4 (KPE-322): You need to cross from Misty Lake Library to Hakurei Shrine in under 45 seconds without violating low-altitude broom bans.",
    choices: [
      { label: "Step into the purple-ribboned Yakumo Gap Express Pavilion", verdict: "You arrive three seconds before you left. Yukari gives a satisfied smirk from the mezzanine." },
      { label: "Ride Nitori's Kappa Steam Scooter over Vermilion Bridge", verdict: "Brass whistles, cucumber-cooled suspension, zero barrier infractions. 10/10 Kappa Engineering!" },
      { label: "Ask Cirno to freeze a straight ice bridge across the lake", verdict: "You slip twice, earn a '9/9' score from Cirno, and arrive completely soaked." },
    ],
  },
  {
    prompt: "Question 5 (LML-102): You get lost on the Three-Breath Bamboo Way heading to Eientei Campus Clinic. What is the approved campus survival protocol?",
    choices: [
      { label: "Follow the mossy Stone Toro Lanterns and look for Mokou", verdict: "Safe arrival at Eientei! Eirin pours you a restorative cup of Hourai Herbal Tea." },
      { label: "Follow the suspiciously bright arrow sign painted by Tewi", verdict: "You fall into a pitfall lined with soft bamboo leaves. Reisen apologizes profusely." },
      { label: "Follow the aroma of charcoal-grilled lamprey to Mystia's", verdict: "Detour approved! Night vision restored, hunger cured, and you made friends with Yuyuko." },
    ],
  },
  {
    prompt: "Question 6 (FCP-104): Your Spell-Card Danmaku Practicum boss switches to Boundary 'Wave and Particle'. How do you clear it cleanly?",
    choices: [
      { label: "Hold Shift (Focus Mode), track the tiny red hitbox, and micro-dodge", verdict: "True Gensokyo mastery! Maximum Graze bonus and zero lives lost!" },
      { label: "Press Space / X to unleash a Fantasy Seal Spirit Bomb", verdict: "No shame in smart bomb discipline—dying with bombs in stock is the real incident!" },
      { label: "Shout 'I'M THE STRONGEST!' and fly straight up the middle", verdict: "Cirno gives you a standing ovation from the back row." },
    ],
  },
];

// --- Danmaku Spell-Card Practicum Constants ---
const D_W = 280;
const D_H = 310;

interface DanmakuBullet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  core: string;
  grazed: boolean;
}

interface PlayerShot {
  x: number;
  y: number;
  vy: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

interface SpellCardDef {
  title: string;
  caster: string;
  accent: string;
  bossColor: string;
}

const SPELL_CARDS: SpellCardDef[] = [
  { title: 'Ice Sign "Icicle Fall"', caster: "Cirno", accent: "#38bdf8", bossColor: "#60a5fa" },
  { title: 'Love Sign "Master Spark"', caster: "Marisa", accent: "#facc15", bossColor: "#fde047" },
  { title: 'Spirit Sign "Fantasy Seal"', caster: "Reimu", accent: "#f43f5e", bossColor: "#fb7185" },
  { title: 'Boundary "Wave & Particle"', caster: "Yukari", accent: "#c084fc", bossColor: "#e879f9" },
];

// --- Prismriver & ZUN-Style Synthesized Touhou Jukebox + Optional Local thbgm.dat Player ---
class TouhouJukebox {
  private timer: ReturnType<typeof setInterval> | null = null;
  private step = 0;
  private localSource: AudioBufferSourceNode | null = null;
  private localGain: GainNode | null = null;
  localFileName: string | null = null;
  private localFile: File | null = null;
  mode: 0 | 1 | 2 | 3 = 0; // 0 = Off, 1 = Misty Lake Pentatonic, 2 = ZUNpet Danmaku FM, 3 = Local thbgm.dat
  onStateChange?: (playing: boolean) => void;

  constructor() {
    if (typeof document !== "undefined") {
      document.addEventListener("visibilitychange", () => {
        if (document.hidden && this.mode !== 0) {
          this.stopSynth();
          this.stopLocal();
          suspendAudioIfIdle();
        } else if (!document.hidden && (this.mode === 1 || this.mode === 2) && !this.timer) {
          this.startSynth();
        }
      });
    }
  }

  hasLocalFile(): boolean {
    return this.localFile !== null;
  }

  async loadLocalFile(file: File): Promise<string> {
    this.localFile = file;
    this.localFileName = file.name;
    return await this.playLocalSlice(0);
  }

  async playLocalSlice(trackIdx = 0): Promise<string> {
    if (!this.localFile) return "No local audio file loaded.";
    this.stopSynth();
    this.stopLocal();
    const ctx = getSharedAudioContext();
    if (!ctx) return "Web Audio unavailable.";
    if (ctx.state === "suspended") await ctx.resume().catch(() => {});

    try {
      const nameLower = this.localFile.name.toLowerCase();
      let audioBuf: AudioBuffer;
      if (nameLower.endsWith(".dat")) {
        // Clean-room TH08/TH-style ZWAV 44.1kHz 16-bit stereo PCM reader (reads a 24s local slice; never uploaded!)
        const sampleRate = 44100;
        const headerOffset = 16;
        const sliceSeconds = 24;
        const byteStride = sampleRate * 4 * 90; // jump ~90s per track slot across thbgm.dat
        const maxStart = Math.max(headerOffset, this.localFile.size - sampleRate * 4 * 10);
        const start = Math.min(maxStart, headerOffset + trackIdx * byteStride);
        const alignedStart = start - ((start - headerOffset) % 4);
        const lengthBytes = Math.min(sampleRate * 4 * sliceSeconds, this.localFile.size - alignedStart);
        const raw = await this.localFile.slice(alignedStart, alignedStart + lengthBytes).arrayBuffer();
        const pcm = new Int16Array(raw);
        const frames = Math.floor(pcm.length / 2);
        audioBuf = ctx.createBuffer(2, frames, sampleRate);
        const chL = audioBuf.getChannelData(0);
        const chR = audioBuf.getChannelData(1);
        for (let i = 0; i < frames; i++) {
          chL[i] = pcm[i * 2] / 32768;
          chR[i] = pcm[i * 2 + 1] / 32768;
        }
      } else {
        // Standard local WAV/MP3/OGG
        const raw = await this.localFile.arrayBuffer();
        audioBuf = await ctx.decodeAudioData(raw);
      }

      const src = ctx.createBufferSource();
      const gain = ctx.createGain();
      src.buffer = audioBuf;
      src.loop = true;
      gain.gain.setValueAtTime(0.32, ctx.currentTime);
      src.connect(gain);
      gain.connect(ctx.destination);
      src.start();
      this.localSource = src;
      this.localGain = gain;
      this.mode = 3;
      this.onStateChange?.(true);
      return `Now Playing Local PCM: ${this.localFile.name} (Slot #${trackIdx + 1})`;
    } catch {
      return `Could not decode ${this.localFile.name} — try a legal thbgm.dat or .wav/.mp3/.ogg file.`;
    }
  }

  cycle(): string {
    const maxModes = this.localFile ? 4 : 3;
    this.mode = ((this.mode + 1) % maxModes) as 0 | 1 | 2 | 3;
    this.stopSynth();
    this.stopLocal();
    if (this.mode === 0) {
      suspendAudioIfIdle();
      this.onStateChange?.(false);
      return "Jukebox: Off";
    }
    if (this.mode === 3) {
      void this.playLocalSlice(0);
      return `Now Playing: ${this.localFileName} (Local)`;
    }
    this.onStateChange?.(true);
    this.startSynth();
    return this.mode === 1
      ? "Now Playing: Misty Lake Yo-Pentatonic ♪"
      : "Now Playing: ZUNpet Danmaku FM ♪";
  }

  stop(): void {
    const wasPlaying = this.mode !== 0;
    this.mode = 0;
    this.stopSynth();
    this.stopLocal();
    suspendAudioIfIdle();
    if (wasPlaying) this.onStateChange?.(false);
  }

  private stopLocal(): void {
    if (this.localSource) {
      try { this.localSource.stop(); } catch {}
      try { this.localSource.disconnect(); } catch {}
      this.localSource = null;
    }
    if (this.localGain) {
      try { this.localGain.disconnect(); } catch {}
      this.localGain = null;
    }
  }

  private stopSynth(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  private startSynth(): void {
    const ctx = getSharedAudioContext();
    if (!ctx) return;
    if (ctx.state === "suspended") ctx.resume().catch(() => {});

    // Japanese Yo/In-sen pentatonic shrine melody (D minor / F major feel)
    const mistyNotes = [
      293.66, 349.23, 392.0, 440.0, 523.25, 440.0, 392.0, 349.23,
      293.66, 329.63, 349.23, 440.0, 587.33, 523.25, 440.0, 392.0,
    ];
    // Energetic ZUNpet-inspired Touhou danmaku lead (D minor melodic runs)
    const zunLead = [
      587.33, 659.25, 698.46, 880.0, 783.99, 698.46, 659.25, 587.33,
      523.25, 587.33, 659.25, 698.46, 880.0, 932.33, 880.0, 783.99,
    ];
    const zunBass = [146.83, 146.83, 116.54, 116.54, 130.81, 130.81, 146.83, 164.81];
    const interval = this.mode === 1 ? 340 : 155;

    this.timer = setInterval(() => {
      if ((this.mode !== 1 && this.mode !== 2) || (typeof document !== "undefined" && document.hidden)) return;
      const ac = getSharedAudioContext();
      if (!ac || ac.state !== "running") return;
      const now = ac.currentTime;
      const idx = this.step++;

      const osc = ac.createOscillator();
      const gain = ac.createGain();
      if (this.mode === 1) {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(mistyNotes[idx % mistyNotes.length], now);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.31);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.onended = () => { try { osc.disconnect(); gain.disconnect(); } catch {} };
        osc.start(now);
        osc.stop(now + 0.32);
      } else {
        // Brassy ZUNpet sawtooth + octave bass pulse
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(zunLead[idx % zunLead.length], now);
        const filt = ac.createBiquadFilter();
        filt.type = "lowpass";
        filt.frequency.setValueAtTime(2200, now);
        gain.gain.setValueAtTime(0.032, now);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.14);
        osc.connect(filt);
        filt.connect(gain);
        gain.connect(ac.destination);
        osc.onended = () => { try { osc.disconnect(); filt.disconnect(); gain.disconnect(); } catch {} };
        osc.start(now);
        osc.stop(now + 0.15);

        if (idx % 2 === 0) {
          const bass = ac.createOscillator();
          const bg = ac.createGain();
          bass.type = "square";
          bass.frequency.setValueAtTime(zunBass[(idx >> 1) % zunBass.length], now);
          bg.gain.setValueAtTime(0.022, now);
          bg.gain.exponentialRampToValueAtTime(0.0008, now + 0.24);
          bass.connect(bg);
          bg.connect(ac.destination);
          bass.onended = () => { try { bass.disconnect(); bg.disconnect(); } catch {} };
          bass.start(now);
          bass.stop(now + 0.25);
        }
      }
    }, interval);
  }
}

export class ActivityController {
  isOpen = false;
  isSimpleCard = false;
  private modal: HTMLElement;
  private titleEl: HTMLElement;
  private bodyEl: HTMLElement;
  private closeBtn: HTMLElement;
  private activeStation: InteriorStation | null = null;
  private roomState: RoomActivityState | null = null;

  // Danmaku Practicum runtime state
  private danmakuRaf: number | null = null;
  private danmakuCtx: CanvasRenderingContext2D | null = null;
  private dPx = D_W / 2;
  private dPy = D_H - 42;
  private dKeys = new Set<string>();
  private dPointerActive = false;
  private dBullets: DanmakuBullet[] = [];
  private dShots: PlayerShot[] = [];
  private dSparks: Spark[] = [];
  private dScore = 0;
  private dGraze = 0;
  private dLives = 3;
  private dBombs = 2;
  private dInvulnMs = 0;
  private dBombWave = 0;
  private dSpellIdx = 0;
  private dSpellTime = 0;
  private dLastTs = 0;
  private dSpawnAcc = 0;
  private dShotAcc = 0;
  private dAngle = 0;
  private dOver = false;
  private dBossX = D_W / 2;
  private dBossY = 58;
  private dStatusEl: HTMLElement | null = null;
  private dScoreEl: HTMLElement | null = null;

  // Kappa Hisoutensoku Calibration state
  private trainTimer: ReturnType<typeof setInterval> | null = null;
  private trainStep = 0;
  private trainLosses: number[] = [];

  // Shared Touhou Jukebox
  readonly jukebox = new TouhouJukebox();

  constructor(private cb: ActivityCallbacks) {
    this.modal = document.getElementById("activity-modal")!;
    this.titleEl = document.getElementById("act-title")!;
    this.bodyEl = document.getElementById("act-body")!;
    this.closeBtn = document.getElementById("act-close")!;
    this.closeBtn.addEventListener("click", () => this.close());
    this.modal.addEventListener("click", (e) => {
      if (e.target === this.modal) this.close();
    });
    window.addEventListener("keyup", (e) => {
      this.dKeys.delete(e.key.toLowerCase());
      if (e.key === "Shift") this.dKeys.delete("shift");
    });
  }

  openStation(room: InteriorDef, station: InteriorStation, state: RoomActivityState | null): void {
    this.stopMiniGames();
    this.activeStation = station;
    this.roomState = state;

    // Instant non-modal stations (Hourai Tea / Mystia Lamprey / Jukebox)
    if (station.kind === "coffee" || station.kind === "banana") {
      this.cb.sendCounter();
      if (room.id === HALL) {
        this.cb.floatAway();
        this.cb.sayBubble("(It tastes of cup.)");
        buzz("selection");
        this.showSimpleNotice(station.label, "Reimu pours. It is the eleventh pot from the same leaves, and there is nothing left in it: no colour, no taste, no reason to be anywhere in particular.\n\nYou feel a little light. It would be a good idea to be out of doors when it works.");
        return;
      }
      const isMystia = room.id === "mystia_izakaya";
      const label = isMystia ? "Lamprey Power" : "Hourai Tea Boost";
      const toast = isMystia
        ? "🍢 Savored Mystia's Grilled Lamprey (+40% walk speed!)"
        : "🍵 Sipped Hourai Herbal Tea (+40% walk speed!)";
      this.cb.grantSpeedBoost(30_000, label);
      this.cb.sayBubble(toast);
      buzz("selection");
      this.showSimpleNotice(
        `${station.icon} ${station.label}`,
        isMystia
          ? "Mystia hands over a sizzling charcoal-grilled lamprey skewer straight off the grill!\n\n⚡ Lamprey Power active: +40% walk speed for 30s! Night vision also mysteriously improved."
          : "A fragrant porcelain cup of Eientei Hourai Herbal Tea (zero immortality side effects, Eirin checked twice).\n\n⚡ Hourai Tea Boost active: +40% walk speed for 30s!"
      );
      return;
    }

    if (station.kind === "jukebox") {
      const msg = this.jukebox.cycle();
      this.cb.sayBubble(`♪ ${msg}`);
      buzz("light");
      this.renderJukeboxModal(station, msg);
      return;
    }

    if (station.kind === "plaque") {
      const facts = station.facts?.length ? station.facts : ["A historic landmark of Real Touhou University."];
      this.showSimpleNotice(`${station.icon} ${station.label}`, facts.join("\n\n"));
      return;
    }

    this.isOpen = true;
    sealLabel(this.titleEl, `${station.icon} ${station.label}`);
    this.modal.classList.add("open");

    if (station.kind === "whiteboard" || station.kind === "guestbook") {
      this.unlockPhantasmSeal("governance");
      this.renderBoard();
    } else if (station.kind === "tetris") {
      this.unlockPhantasmSeal("unused_route");
      this.renderDanmaku();
    } else if (station.kind === "ai_train") {
      this.renderKappaTerminal();
    } else if (station.kind === "hbs_quiz") {
      this.renderExam();
    } else if (station.kind === "appraisal") {
      this.renderAppraisal();
    } else if (station.kind === "clinic") {
      this.renderClinic();
    } else if (station.kind === "incidents") {
      this.renderIncidents();
    } else if (station.kind === "phantasm") {
      this.renderPhantasm();
    }
  }

  setRoomState(state: RoomActivityState | null): void {
    this.roomState = state;
    if (state) this.onRoomStateUpdate(state);
  }

  onRoomStateUpdate(state: RoomActivityState): void {
    this.roomState = state;
    if (!this.isOpen || !this.activeStation) return;
    if (this.activeStation.kind === "whiteboard" || this.activeStation.kind === "guestbook") {
      const input = this.bodyEl.querySelector<HTMLTextAreaElement>(".act-input");
      const draft = input?.value ?? "";
      const hadFocus = document.activeElement === input;
      const selStart = input?.selectionStart ?? draft.length;
      const selEnd = input?.selectionEnd ?? draft.length;
      this.renderBoard(draft, hadFocus, selStart, selEnd);
    } else if (this.activeStation.kind === "tetris" && this.dScoreEl) {
      this.updateDanmakuScoreText();
    }
  }

  handleKey(e: KeyboardEvent): "handled" | "passthrough" | "none" {
    if (!this.isOpen) return "none";
    const key = e.key;
    if (key === "Escape") {
      this.close();
      return "handled";
    }
    if (document.activeElement && (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA")) {
      return "passthrough";
    }
    if (this.activeStation?.kind === "tetris") {
      const k = key.toLowerCase();
      if (["arrowleft", "arrowright", "arrowup", "arrowdown", "w", "a", "s", "d", "shift"].includes(k)) {
        this.dKeys.add(k);
        return "handled";
      }
      if (k === " " || k === "x") {
        if (this.dOver) this.resetDanmaku();
        else this.triggerBomb();
        return "handled";
      }
      if (k === "r") {
        this.resetDanmaku();
        return "handled";
      }
      return "handled";
    }
    return "handled";
  }

  shake(): void {
    this.modal.classList.remove("shake");
    void this.modal.offsetWidth;
    this.modal.classList.add("shake");
  }

  close(): void {
    this.stopMiniGames();
    this.isOpen = false;
    this.isSimpleCard = false;
    this.activeStation = null;
    this.modal.classList.remove("open");
  }

  private stopMiniGames(): void {
    if (this.danmakuRaf !== null) {
      cancelAnimationFrame(this.danmakuRaf);
      this.danmakuRaf = null;
    }
    this.dKeys.clear();
    this.dPointerActive = false;
    if (this.trainTimer) {
      clearInterval(this.trainTimer);
      this.trainTimer = null;
    }
  }

  private showSimpleNotice(title: string, text: string): void {
    this.isOpen = true;
    this.isSimpleCard = true;
    sealLabel(this.titleEl, title);
    this.bodyEl.innerHTML = "";
    const p = document.createElement("p");
    p.className = "act-desc";
    p.style.whiteSpace = "pre-line";
    p.textContent = text;
    const btn = document.createElement("button");
    btn.className = "act-btn primary";
    btn.textContent = "Nice!";
    btn.onclick = () => this.close();
    this.bodyEl.append(p, btn);
    this.modal.classList.add("open");
  }

  private renderJukeboxModal(station: InteriorStation, statusMsg: string): void {
    this.isOpen = true;
    sealLabel(this.titleEl, `${station.icon} ${station.label}`);
    this.bodyEl.innerHTML = "";

    const p = document.createElement("p");
    p.className = "act-desc";
    p.textContent = statusMsg;

    const row = document.createElement("div");
    row.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-top:8px";

    const nextBtn = document.createElement("button");
    nextBtn.className = "act-btn primary";
    nextBtn.textContent = "Cycle Track ♪";
    nextBtn.onclick = () => {
      const m = this.jukebox.cycle();
      p.textContent = m;
      this.cb.sayBubble(`♪ ${m}`);
    };

    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = ".dat,.wav,.mp3,.ogg";
    fileInput.style.display = "none";
    fileInput.onchange = async () => {
      const f = fileInput.files?.[0];
      if (!f) return;
      p.textContent = `Loading local ${f.name}...`;
      const res = await this.jukebox.loadLocalFile(f);
      p.textContent = res;
      this.cb.sayBubble(`♪ ${res}`);
    };

    const loadBtn = document.createElement("button");
    loadBtn.className = "act-btn";
    loadBtn.textContent = "Load Legal thbgm.dat / Audio (Local)";
    loadBtn.onclick = () => fileInput.click();

    const stopBtn = document.createElement("button");
    stopBtn.className = "act-btn";
    stopBtn.textContent = "Stop";
    stopBtn.onclick = () => {
      this.jukebox.stop();
      p.textContent = "Jukebox: Off";
    };

    const note = document.createElement("div");
    note.className = "act-meta";
    note.style.marginTop = "8px";
    note.textContent = "Clean-room: local thbgm.dat / audio files stay 100% in your browser memory and are never uploaded.";

    row.append(nextBtn, loadBtn, stopBtn);
    this.bodyEl.append(p, row, fileInput, note);
    this.modal.classList.add("open");
  }

  // =========================================================================
  // 1. LIVE HIEDA CHRONICLE / INCIDENT WHITEBOARD & GUESTBOOK
  // =========================================================================
  private renderBoard(draft = "", restoreFocus = false, selStart = 0, selEnd = 0): void {
    const notes = this.roomState?.notes ?? [];
    const isGuestbook = this.activeStation?.kind === "guestbook";
    this.bodyEl.innerHTML = "";

    const desc = document.createElement("p");
    desc.className = "act-desc";
    desc.textContent = isGuestbook
      ? "Sign the Gensokyo campus chronicle! Supports **bold**, *italic*, `code`, lists & Shift+Enter newlines."
      : "Post campus dispatches, spell-card notes, or incident sightings! Supports **Markdown** & Shift+Enter.";

    const list = document.createElement("div");
    list.className = "act-notes";
    if (notes.length === 0) {
      const empty = document.createElement("div");
      empty.className = "act-empty";
      empty.textContent = "No entries yet — be the first scholar to write!";
      list.appendChild(empty);
    } else {
      for (const n of notes) {
        const row = document.createElement("div");
        row.className = "act-note-row";
        const auth = document.createElement("strong");
        auth.textContent = `${n.author}: `;
        const txt = document.createElement("span");
        renderMarkdownToDom(txt, parseMarkdownLines(n.text));
        row.append(auth, txt);
        list.appendChild(row);
      }
    }

    const form = document.createElement("form");
    form.className = "act-form";
    const input = document.createElement("textarea");
    input.className = "act-input";
    input.rows = 1;
    input.maxLength = 240;
    input.value = draft;
    input.placeholder = isGuestbook ? "Write a chronicle note... (Shift+Enter newline)" : "Pin a notice... (Shift+Enter newline)";
    const autoSize = () => {
      input.style.height = "auto";
      input.style.height = `${Math.min(input.scrollHeight, 76)}px`;
    };
    input.addEventListener("input", autoSize);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        form.requestSubmit();
      }
    });
    const submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "act-btn primary";
    submit.textContent = "Post";
    form.onsubmit = (e) => {
      e.preventDefault();
      const val = input.value.replace(/\r\n?/g, "\n").trim();
      if (!val) return;
      this.cb.sendNote(val);
      input.value = "";
      autoSize();
      buzz("light");
    };
    form.append(input, submit);
    this.bodyEl.append(desc, list, form);
    list.scrollTop = list.scrollHeight;
    autoSize();
    if (restoreFocus) {
      input.focus();
      input.setSelectionRange(selStart, selEnd);
    }
  }

  // =========================================================================
  // 2. PLAYABLE 60FPS TOUHOU SPELL-CARD DANMAKU PRACTICUM!
  // =========================================================================
  private renderDanmaku(): void {
    this.bodyEl.innerHTML = "";
    const wrap = document.createElement("div");
    wrap.className = "tetris-wrap";

    const canvas = document.createElement("canvas");
    canvas.width = D_W;
    canvas.height = D_H;
    canvas.className = "tetris-canvas";
    canvas.style.touchAction = "none";
    canvas.style.cursor = "crosshair";
    this.danmakuCtx = canvas.getContext("2d");

    // Pointer/touch direct drag control for mobile & desktop mouse!
    const movePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const sx = D_W / rect.width;
      const sy = D_H / rect.height;
      this.dPx = Math.max(12, Math.min(D_W - 12, (clientX - rect.left) * sx));
      this.dPy = Math.max(48, Math.min(D_H - 14, (clientY - rect.top) * sy));
    };
    canvas.addEventListener("pointerdown", (e) => {
      this.dPointerActive = true;
      canvas.setPointerCapture(e.pointerId);
      if (this.dOver) this.resetDanmaku();
      movePointer(e.clientX, e.clientY);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (this.dPointerActive) movePointer(e.clientX, e.clientY);
    });
    canvas.addEventListener("pointerup", () => { this.dPointerActive = false; });

    const side = document.createElement("div");
    side.className = "tetris-side";

    this.dScoreEl = document.createElement("div");
    this.dScoreEl.className = "act-meta";
    this.dStatusEl = document.createElement("div");
    this.dStatusEl.className = "act-desc";
    this.dStatusEl.style.fontSize = "11.5px";
    this.dStatusEl.textContent = HANDS ? "Drag to dodge!" : "WASD/Arrows or Drag to dodge!\nHold Shift = Focus Hitbox\nSpace / X = Spirit Bomb";

    const bombBtn = document.createElement("button");
    bombBtn.className = "act-btn primary";
    bombBtn.textContent = HANDS ? "☯ Spirit Bomb" : "☯ Spirit Bomb (X)";
    onPress(bombBtn, () => this.triggerBomb());

    const restartBtn = document.createElement("button");
    restartBtn.className = "act-btn";
    restartBtn.textContent = "Restart Practicum";
    restartBtn.onclick = () => this.resetDanmaku();

    const thesisBtn = document.createElement("button");
    thesisBtn.className = "act-btn";
    thesisBtn.textContent = "📜 Write a thesis";
    thesisBtn.onclick = () => {
      this.close();
      this.cb.openThesisOffice();
    };

    side.append(this.dScoreEl, this.dStatusEl, bombBtn, restartBtn, thesisBtn);
    wrap.append(canvas, side);
    this.bodyEl.appendChild(wrap);

    this.resetDanmaku();
  }

  private resetDanmaku(): void {
    this.dPx = D_W / 2;
    this.dPy = D_H - 42;
    this.dBullets = [];
    this.dShots = [];
    this.dSparks = [];
    this.dScore = 0;
    this.dGraze = 0;
    this.dLives = 3;
    this.dBombs = 2;
    this.dInvulnMs = 1500;
    this.dBombWave = 0;
    this.dSpellIdx = 0;
    this.dSpellTime = 0;
    this.dSpawnAcc = 0;
    this.dShotAcc = 0;
    this.dAngle = 0;
    this.dOver = false;
    this.dBossX = D_W / 2;
    this.dBossY = 58;
    this.dLastTs = performance.now();
    this.updateDanmakuScoreText();

    if (this.danmakuRaf !== null) cancelAnimationFrame(this.danmakuRaf);
    const loop = (ts: number) => {
      if (!this.isOpen || this.activeStation?.kind !== "tetris") return;
      const dt = Math.min(0.05, Math.max(0.001, (ts - this.dLastTs) / 1000));
      this.dLastTs = ts;
      this.stepDanmaku(dt);
      this.drawDanmaku();
      this.danmakuRaf = requestAnimationFrame(loop);
    };
    this.danmakuRaf = requestAnimationFrame(loop);
  }

  private triggerBomb(): void {
    if (this.dOver || this.dBombs <= 0 || this.dBombWave > 0.05) return;
    this.dBombs--;
    this.dInvulnMs = Math.max(this.dInvulnMs, 2200);
    this.dBombWave = 1.0;
    for (const b of this.dBullets) {
      this.dScore += 35;
      this.dSparks.push({
        x: b.x, y: b.y,
        vx: (Math.random() - 0.5) * 90,
        vy: (Math.random() - 0.5) * 90,
        life: 0.45,
        color: "#fde047",
      });
    }
    this.dBullets.length = 0;
    this.cb.sayBubble('☯ Spirit Sign "Fantasy Seal"!');
    buzz("selection");
    this.updateDanmakuScoreText();
  }

  private stepDanmaku(dt: number): void {
    if (this.dOver) return;

    const focus = this.dKeys.has("shift");
    const speed = focus ? 78 : 172;
    let dx = 0;
    let dy = 0;
    if (this.dKeys.has("arrowleft") || this.dKeys.has("a")) dx -= 1;
    if (this.dKeys.has("arrowright") || this.dKeys.has("d")) dx += 1;
    if (this.dKeys.has("arrowup") || this.dKeys.has("w")) dy -= 1;
    if (this.dKeys.has("arrowdown") || this.dKeys.has("s")) dy += 1;
    if (dx !== 0 && dy !== 0) {
      dx *= Math.SQRT1_2;
      dy *= Math.SQRT1_2;
    }
    this.dPx = Math.max(12, Math.min(D_W - 12, this.dPx + dx * speed * dt));
    this.dPy = Math.max(48, Math.min(D_H - 14, this.dPy + dy * speed * dt));

    if (this.dInvulnMs > 0) this.dInvulnMs = Math.max(0, this.dInvulnMs - dt * 1000);
    if (this.dBombWave > 0) this.dBombWave = Math.max(0, this.dBombWave - dt * 1.8);

    // Cycle Spell Cards every 12 seconds!
    this.dSpellTime += dt;
    if (this.dSpellTime >= 12) {
      this.dSpellTime = 0;
      this.dSpellIdx = (this.dSpellIdx + 1) % SPELL_CARDS.length;
      this.dScore += 1500; // Spell Card capture bonus!
      for (const b of this.dBullets) {
        this.dSparks.push({ x: b.x, y: b.y, vx: 0, vy: -30, life: 0.35, color: "#fef08a" });
      }
      this.dBullets.length = 0;
      this.updateDanmakuScoreText();
    }

    // Boss gentle horizontal sway
    this.dBossX = D_W / 2 + Math.sin(this.dSpellTime * 0.9) * 58;
    this.dBossY = 56 + Math.cos(this.dSpellTime * 1.4) * 10;

    // Auto-fire player amulets
    this.dShotAcc += dt;
    if (this.dShotAcc >= 0.09) {
      this.dShotAcc = 0;
      const spread = focus ? 5 : 10;
      this.dShots.push({ x: this.dPx - spread, y: this.dPy - 10, vy: -360 });
      this.dShots.push({ x: this.dPx + spread, y: this.dPy - 10, vy: -360 });
    }
    for (let i = this.dShots.length - 1; i >= 0; i--) {
      const s = this.dShots[i];
      s.y += s.vy * dt;
      if (Math.hypot(s.x - this.dBossX, s.y - this.dBossY) < 18) {
        this.dScore += 12;
        this.dShots.splice(i, 1);
      } else if (s.y < -10) {
        this.dShots.splice(i, 1);
      }
    }

    // Spawn authentic Touhou patterns!
    this.dSpawnAcc += dt;
    const rate = this.dSpellIdx === 0 ? 0.34 : this.dSpellIdx === 1 ? 0.19 : this.dSpellIdx === 2 ? 0.28 : 0.14;
    while (this.dSpawnAcc >= rate) {
      this.dSpawnAcc -= rate;
      this.dAngle += 0.31;
      const bx = this.dBossX;
      const by = this.dBossY;

      if (this.dSpellIdx === 0) {
        // Cirno — Ice Sign "Icicle Fall" (fan of icy shards + aimed ring)
        for (let k = -3; k <= 3; k++) {
          if (k === 0) continue; // iconic Easy-mode center gap homage, slightly shifted!
          const a = Math.PI / 2 + k * 0.24 + Math.sin(this.dAngle) * 0.08;
          this.dBullets.push({
            x: bx, y: by,
            vx: Math.cos(a) * 105, vy: Math.sin(a) * 105,
            r: 4.5, color: "#38bdf8", core: "#e0f2fe", grazed: false,
          });
        }
      } else if (this.dSpellIdx === 1) {
        // Marisa — Love Sign "Master Spark" (twin golden star spirals!)
        for (let k = 0; k < 5; k++) {
          const a = this.dAngle * 1.4 + (k * Math.PI * 2) / 5;
          const spd = 92 + (k % 2) * 28;
          this.dBullets.push({
            x: bx, y: by,
            vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
            r: 4.8, color: k % 2 === 0 ? "#facc15" : "#fb923c", core: "#fefce8", grazed: false,
          });
        }
      } else if (this.dSpellIdx === 2) {
        // Reimu — Spirit Sign "Fantasy Seal" (rosette of vermilion & violet orbs)
        const count = 10;
        for (let k = 0; k < count; k++) {
          const a = this.dAngle + (k * Math.PI * 2) / count;
          this.dBullets.push({
            x: bx, y: by,
            vx: Math.cos(a) * 96, vy: Math.sin(a) * 96,
            r: 5.0, color: k % 2 === 0 ? "#f43f5e" : "#a855f7", core: "#fff1f2", grazed: false,
          });
        }
      } else {
        // Yukari — Boundary "Wave & Particle" (counter-rotating hypnotic stream!)
        const arms = 6;
        const twist = Math.sin(this.dSpellTime * 1.3) * 2.4;
        for (let k = 0; k < arms; k++) {
          const a = twist + (k * Math.PI * 2) / arms;
          this.dBullets.push({
            x: bx, y: by,
            vx: Math.cos(a) * 108, vy: Math.sin(a) * 108,
            r: 4.2, color: k % 2 === 0 ? "#e879f9" : "#facc15", core: "#fdf4ff", grazed: false,
          });
        }
      }
    }

    // Update bullets, check Touhou tiny central hitbox (radius 2.8px) & Graze ring (14px)!
    for (let i = this.dBullets.length - 1; i >= 0; i--) {
      const b = this.dBullets[i];
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (b.x < -16 || b.x > D_W + 16 || b.y < -16 || b.y > D_H + 16) {
        this.dBullets.splice(i, 1);
        continue;
      }
      const dist = Math.hypot(b.x - this.dPx, b.y - this.dPy);
      if (!b.grazed && dist < b.r + 13) {
        b.grazed = true;
        this.dGraze++;
        this.dScore += 80;
        this.dSparks.push({
          x: (b.x + this.dPx) * 0.5,
          y: (b.y + this.dPy) * 0.5,
          vx: (Math.random() - 0.5) * 70,
          vy: (Math.random() - 0.5) * 70,
          life: 0.28,
          color: "#fef08a",
        });
      }
      if (this.dInvulnMs <= 0 && dist < b.r + 2.6) {
        this.dLives--;
        this.dInvulnMs = 2000;
        this.dBullets.length = 0;
        buzz("selection");
        if (this.dLives <= 0) {
          this.dOver = true;
          if (this.dScore > 0) this.cb.sendScore(this.dScore);
          this.cb.sayBubble(`☯ Cleared Danmaku Practicum: ${this.dScore} pts (${this.dGraze} graze)!`);
        }
        this.updateDanmakuScoreText();
        break;
      }
    }

    // Update graze sparks
    for (let i = this.dSparks.length - 1; i >= 0; i--) {
      const sp = this.dSparks[i];
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.life -= dt;
      if (sp.life <= 0) this.dSparks.splice(i, 1);
    }

    this.dScore += Math.round(dt * 40);
    if (Math.floor(this.dSpellTime * 4) !== Math.floor((this.dSpellTime - dt) * 4)) {
      this.updateDanmakuScoreText();
    }
  }

  private drawDanmaku(): void {
    const g = this.danmakuCtx;
    if (!g) return;
    const spell = SPELL_CARDS[this.dSpellIdx];

    // Deep shrine-night starry sky
    g.fillStyle = "#0b0f1e";
    g.fillRect(0, 0, D_W, D_H);

    // Subtle sacred magic circle behind boss
    g.strokeStyle = `${spell.accent}33`;
    g.lineWidth = 1.5;
    g.beginPath();
    g.arc(this.dBossX, this.dBossY, 24 + Math.sin(this.dSpellTime * 4) * 3, 0, Math.PI * 2);
    g.stroke();

    // Spell-Card top banner
    g.fillStyle = "rgba(15, 23, 42, 0.85)";
    g.fillRect(4, 4, D_W - 8, 22);
    g.fillStyle = spell.accent;
    g.font = "bold 10.5px ui-monospace, monospace";
    g.fillText(`${spell.caster} · ${spell.title}`, 10, 18);

    // Spell timer bar
    const frac = Math.max(0, 1 - this.dSpellTime / 12);
    g.fillStyle = spell.accent;
    g.fillRect(6, 26, (D_W - 12) * frac, 2);

    // Spirit Bomb expanding wave
    if (this.dBombWave > 0) {
      const r = (1 - this.dBombWave) * 240;
      g.strokeStyle = `rgba(254, 240, 138, ${this.dBombWave * 0.85})`;
      g.lineWidth = 5;
      g.beginPath();
      g.arc(this.dPx, this.dPy, r, 0, Math.PI * 2);
      g.stroke();
    }

    // Boss sprite silhouette
    g.fillStyle = spell.bossColor;
    g.beginPath();
    g.arc(this.dBossX, this.dBossY, 11, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#ffffff";
    g.font = "bold 11px sans-serif";
    g.fillText("☯", this.dBossX - 5.5, this.dBossY + 4);

    // Player shots
    g.fillStyle = "rgba(253, 186, 116, 0.78)";
    for (const s of this.dShots) {
      g.fillRect(s.x - 1.5, s.y - 6, 3, 10);
    }

    // Danmaku bullets (crisp glowing outer ring + bright white core!)
    for (const b of this.dBullets) {
      g.fillStyle = b.color;
      g.beginPath();
      g.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = b.core;
      g.beginPath();
      g.arc(b.x, b.y, b.r * 0.52, 0, Math.PI * 2);
      g.fill();
    }

    // Sparks
    for (const sp of this.dSparks) {
      g.fillStyle = sp.color;
      g.fillRect(sp.x - 1, sp.y - 1, 2.5, 2.5);
    }

    // Player avatar (blinks while invulnerable)
    const blink = this.dInvulnMs > 0 && Math.floor(this.dInvulnMs / 80) % 2 === 0;
    if (!blink) {
      // Hakurei shrine maiden triangle silhouette
      g.fillStyle = "#ef4444";
      g.beginPath();
      g.moveTo(this.dPx, this.dPy - 9);
      g.lineTo(this.dPx - 8, this.dPy + 8);
      g.lineTo(this.dPx + 8, this.dPy + 8);
      g.closePath();
      g.fill();
      g.fillStyle = "#fef2f2";
      g.fillRect(this.dPx - 3, this.dPy - 2, 6, 5);
    }

    // Authentic Touhou central glowing hitbox (always crisp when holding Shift!)
    const focus = this.dKeys.has("shift");
    g.fillStyle = focus ? "#ffffff" : "rgba(255,255,255,0.65)";
    g.beginPath();
    g.arc(this.dPx, this.dPy, focus ? 3.2 : 2.2, 0, Math.PI * 2);
    g.fill();
    if (focus) {
      g.strokeStyle = "#ef4444";
      g.lineWidth = 2;
      g.beginPath();
      g.arc(this.dPx, this.dPy, 4.5, 0, Math.PI * 2);
      g.stroke();
    }

    if (this.dOver) {
      g.fillStyle = "rgba(11, 15, 30, 0.80)";
      g.fillRect(0, D_H / 2 - 36, D_W, 74);
      g.fillStyle = "#fde68a";
      g.font = "bold 16px ui-monospace, monospace";
      g.textAlign = "center";
      g.fillText("PRACTICUM COMPLETE!", D_W / 2, D_H / 2 - 8);
      g.fillStyle = "#e2e8f0";
      g.font = "12px ui-monospace, monospace";
      g.fillText(`Score: ${this.dScore} · Graze: ${this.dGraze}`, D_W / 2, D_H / 2 + 12);
      g.fillText("Click or press Space to retry", D_W / 2, D_H / 2 + 28);
      g.textAlign = "left";
    }
  }

  private updateDanmakuScoreText(): void {
    if (!this.dScoreEl) return;
    const best = Math.max(this.dScore, this.roomState?.highScore ?? 0);
    const holder =
      this.dScore >= (this.roomState?.highScore ?? 0) && this.dScore > 0
        ? "You!"
        : this.roomState?.highScoreBy || "—";
    const hearts = "♥".repeat(Math.max(0, this.dLives)) || "—";
    const bombs = "★".repeat(Math.max(0, this.dBombs)) || "—";
    this.dScoreEl.textContent =
      `Score: ${this.dScore}\nGraze: ${this.dGraze}\nLives: ${hearts}\nBombs: ${bombs}\nBest: ${best} (${holder})`;
  }

  // =========================================================================
  // 3. KAPPA ENGINEERING thXX RECONSTRUCTION & BYO thbgm.dat TERMINAL
  // =========================================================================
  private renderKappaTerminal(): void {
    this.bodyEl.innerHTML = "";
    const desc = document.createElement("p");
    desc.className = "act-desc";
    desc.textContent =
      "Kappa Engineering Clean-Room Terminal: calibrate the Hisoutensoku Danmaku Core, launch the C++→WASM TH08 Web port, or load your own legally owned `thbgm.dat` locally!";

    const canvas = document.createElement("canvas");
    canvas.width = 360;
    canvas.height = 112;
    canvas.className = "train-canvas";

    const status = document.createElement("div");
    status.className = "act-meta";
    const runs = this.roomState?.counter ?? 9;
    status.textContent = `Hisoutensoku Core Ready • ${runs} ${this.roomState?.counterLabel || "calibrations"} logged`;

    const row = document.createElement("div");
    row.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-top:8px";

    const runBtn = document.createElement("button");
    runBtn.className = "act-btn primary";
    runBtn.textContent = "⚙ Calibrate Core";
    runBtn.onclick = () => {
      if (this.trainTimer) return;
      this.trainStep = 0;
      this.trainLosses = [];
      runBtn.disabled = true;
      this.cb.sendCounter();
      buzz("selection");
      const g = canvas.getContext("2d")!;
      this.trainTimer = setInterval(() => {
        this.trainStep++;
        const loss = 3.2 * Math.exp(-this.trainStep / 9) + 0.14 + Math.random() * 0.12;
        this.trainLosses.push(loss);
        this.drawReactorCurve(g, canvas.width, canvas.height);
        status.textContent = `Cycle ${this.trainStep}/24 • Spell Drift: ${loss.toFixed(3)} • Cucumber Coolant: Nominal`;
        if (this.trainStep >= 24) {
          clearInterval(this.trainTimer!);
          this.trainTimer = null;
          runBtn.disabled = false;
          status.textContent = `Calibration Complete! Drift=${loss.toFixed(3)} • ${this.roomState?.counter ?? runs + 1} total runs`;
          this.cb.sayBubble(`⚙ Calibrated Hisoutensoku Core (drift ${loss.toFixed(2)})!`);
        }
      }, 95);
    };

    const th08Btn = document.createElement("button");
    th08Btn.className = "act-btn";
    th08Btn.textContent = "🌙 Launch TH08 Web (WASM) ↗";
    th08Btn.onclick = () => window.open("https://th08-web.pages.dev/", "_blank", "noopener,noreferrer");

    const reposBtn = document.createElement("button");
    reposBtn.className = "act-btn";
    reposBtn.textContent = "📦 th01..th20 Reconstructions ↗";
    reposBtn.onclick = () => window.open("https://github.com/N0zoM1z0?tab=repositories&q=th", "_blank", "noopener,noreferrer");

    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = ".dat,.wav,.mp3,.ogg";
    fileInput.style.display = "none";
    fileInput.onchange = async () => {
      const f = fileInput.files?.[0];
      if (!f) return;
      status.textContent = `Streaming local ${f.name} (never uploaded)...`;
      const res = await this.jukebox.loadLocalFile(f);
      status.textContent = res;
      this.cb.sayBubble(`♪ ${res}`);
    };

    const bgmBtn = document.createElement("button");
    bgmBtn.className = "act-btn";
    bgmBtn.textContent = "🎵 Play Local thbgm.dat";
    bgmBtn.onclick = () => fileInput.click();

    row.append(runBtn, th08Btn, bgmBtn, reposBtn);
    this.bodyEl.append(desc, canvas, status, row, fileInput);
    this.drawReactorCurve(canvas.getContext("2d")!, canvas.width, canvas.height);
  }

  private drawReactorCurve(g: CanvasRenderingContext2D, w: number, h: number): void {
    g.fillStyle = "#0b1120";
    g.fillRect(0, 0, w, h);
    g.strokeStyle = "rgba(20, 184, 166, 0.2)";
    g.lineWidth = 1;
    for (let y = 20; y < h; y += 22) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(w, y);
      g.stroke();
    }
    if (this.trainLosses.length < 2) {
      g.fillStyle = "#94a3b8";
      g.font = "11px ui-monospace, monospace";
      g.fillText("Click 'Calibrate Core' to tune Spell-Card harmony...", 14, h / 2 + 4);
      return;
    }
    g.strokeStyle = "#2dd4bf";
    g.lineWidth = 2;
    g.beginPath();
    this.trainLosses.forEach((v, i) => {
      const x = 14 + (i / 23) * (w - 28);
      const y = h - 14 - Math.min(1, v / 3.6) * (h - 28);
      if (i === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    });
    g.stroke();
  }

  // =========================================================================
  // 4. KEINE'S TOUHOU UNIVERSITY ENTRANCE EXAM
  // =========================================================================
  private renderExam(caseIdx = Math.floor(Math.random() * TOUHOU_EXAM_CASES.length)): void {
    const c = TOUHOU_EXAM_CASES[caseIdx % TOUHOU_EXAM_CASES.length];
    this.bodyEl.innerHTML = "";
    const prompt = document.createElement("p");
    prompt.className = "act-desc";
    prompt.textContent = c.prompt;

    const verdictEl = document.createElement("div");
    verdictEl.className = "act-verdict";

    const list = document.createElement("div");
    list.className = "act-choices";
    c.choices.forEach((ch, idx) => {
      const btn = document.createElement("button");
      btn.className = "act-btn";
      btn.textContent = `${idx + 1}. ${ch.label}`;
      btn.onclick = () => {
        verdictEl.textContent = ch.verdict;
        verdictEl.classList.add("show");
        this.unlockPhantasmSeal("coursework");
        this.cb.sendCounter();
        this.cb.sayBubble(`🎓 Answered Touhou U Exam #${(caseIdx % TOUHOU_EXAM_CASES.length) + 1}!`);
        buzz("selection");
      };
      list.appendChild(btn);
    });

    const nextBtn = document.createElement("button");
    nextBtn.className = "act-btn primary";
    nextBtn.textContent = "Next Exam Question →";
    nextBtn.onclick = () => this.renderExam((caseIdx + 1) % TOUHOU_EXAM_CASES.length);

    this.bodyEl.append(prompt, list, verdictEl, nextBtn);
  }

  // =========================================================================
  // PHANTASM SIX SEALS PERSISTENCE (grounded in touhou-university/phantasm.js)
  // =========================================================================
  private getPhantasmSeals(): Set<string> {
    try {
      const raw = localStorage.getItem("rtu:phantasm_seals");
      return new Set<string>(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set<string>();
    }
  }

  private unlockPhantasmSeal(sealId: string): void {
    try {
      const s = this.getPhantasmSeals();
      if (!s.has(sealId)) {
        s.add(sealId);
        localStorage.setItem("rtu:phantasm_seals", JSON.stringify([...s]));
      }
    } catch {}
  }

  // =========================================================================
  // 5. KOURINDOU OUTSIDE-OBJECT APPRAISAL DESK (touhou-university/appraisal.js)
  // =========================================================================
  private renderAppraisal(objIdx = 0): void {
    const objects = [
      {
        code: "KRN-01",
        name: "Pocket Glass Divination Slab (Cracked Smartphone)",
        clues: "Warm dark mirror; emits chime when poked. Battery at 4%. Agency reading: 'Possible will formation (demands software update).'",
        rulings: [
          { label: "Kourindou Consignment Shelf", text: "Rinnosuke: 'Clearly a pocket mirror that reflects distant rumors. Priced at 12,000 yen — though I am marking it not for sale yet.'" },
          { label: "Kappa Reversible Retrofit Bench", text: "Nitori: 'Only removable adapters approved! Tape is not automatically reversible — we wired it to the Genbu waterwheel instead.'" },
          { label: "Deferred-Operation Seal Bag", text: "Ran Yakumo: 'Wise precaution. Sealed until we confirm it is not awakening as a chatterbox tsukumogami.'" },
        ],
      },
      {
        code: "KRN-02",
        name: "Solar Calculating Talisman (Scientific Calculator)",
        clues: "Requires no spiritual energy — awakens purely from sunlight. Cirno tried entering 9 + 9 and declared it 'broken.'",
        rulings: [
          { label: "Misty Lake Outside-Object Cabinet", text: "Patchouli: 'Provenance and operating limits logged. Surprisingly reliable for seven-element vector arithmetic.'" },
          { label: "Kourindou Consignment Shelf", text: "Rinnosuke: 'A sacred abacus powered by Amaterasu herself. Definitely not for sale yet.'" },
          { label: "Hieda Everyday-History Cabinet", text: "Akyuu: 'Preserved cleanly as an Outside World study relic without disturbing its circuitry.'" },
        ],
      },
      {
        code: "KRN-03",
        name: "Whispering Magnetic Reel (Vintage Cassette Player)",
        clues: "Spins silently and whispers 1990s synthesizer melodies when held near a torii. Agency reading: 'Explicitly objected to disposition.'",
        rulings: [
          { label: "Deferred-Operation Seal Bag", text: "Rinnosuke & Ran: 'Correct call! An object that begins humming back deserves respectful sealing before it demands a faculty chair.'" },
          { label: "Kourindou Consignment Shelf", text: "Rinnosuke: 'It played a crisp trumpet fanfare when I dusted it. I shall keep it behind the counter indefinitely.'" },
          { label: "Kappa Reversible Retrofit Bench", text: "Nitori: 'Connected to the Prismriver Jukebox bus with a removable clip — zero permanent alterations!'" },
        ],
      },
    ];
    const obj = objects[objIdx % objects.length];
    this.bodyEl.innerHTML = "";

    const header = document.createElement("p");
    header.className = "act-desc";
    header.innerHTML = `<strong>[${obj.code}] ${obj.name}</strong><br>${obj.clues}`;

    const verdictEl = document.createElement("div");
    verdictEl.className = "act-verdict";

    const list = document.createElement("div");
    list.className = "act-choices";
    obj.rulings.forEach((r, idx) => {
      const btn = document.createElement("button");
      btn.className = "act-btn";
      btn.textContent = `${idx + 1}. Assign → ${r.label}`;
      btn.onclick = () => {
        verdictEl.textContent = r.text;
        verdictEl.classList.add("show");
        this.unlockPhantasmSeal("housing");
        this.cb.sendCounter();
        this.cb.sayBubble(`🔍 Appraised ${obj.code} at Kourindou!`);
        buzz("selection");
      };
      list.appendChild(btn);
    });

    const nextBtn = document.createElement("button");
    nextBtn.className = "act-btn primary";
    nextBtn.textContent = "Inspect Next Relic →";
    nextBtn.onclick = () => this.renderAppraisal((objIdx + 1) % objects.length);

    this.bodyEl.append(header, list, verdictEl, nextBtn);
  }

  // =========================================================================
  // 6. EIENTEI UNIVERSITY HOSPITAL TRIAGE DESK (touhou-university/clinic.js)
  // =========================================================================
  private renderClinic(): void {
    const complaints = [
      {
        code: "MED-01",
        label: "Danmaku impact / talisman abrasion",
        note: "Eirin's Prescription (TU-MED-88): Cool bamboo-dew poultice + 10 minutes rest on the engawa. Avoid grazing Cirno's ice needles until dusk.",
      },
      {
        code: "MED-02",
        label: "Magical feedback / hakkero overheating",
        note: "Eirin's Prescription: Sleeves and thesis appendices still discharging sparks — dispensed 200 mL Lunar Grounding Tea. (+Speed Boost granted!)",
      },
      {
        code: "MED-03",
        label: "Boundary vertigo (door arrived before student)",
        note: "Reisen's Triage Note: Classic Yukari Gap-commute symptom. Sit quietly facing the Full Moon until both shoes agree on the same floor.",
      },
      {
        code: "MED-04",
        label: "Unknown-mushroom exposure (Forest of Magic)",
        note: "Eirin's Prescription: Counter-spore charcoal elixir! Please stop letting Marisa fry unidentified blue fungi as 'exam snacks.'",
      },
      {
        code: "MED-05",
        label: "Half-phantom duplicate check-in desynchrony",
        note: "Reisen's Triage Note: Body arrived while half-phantom token remained on Misty Lake Bridge. Synchronized via lunar wavelength bell!",
      },
    ];
    this.bodyEl.innerHTML = "";

    const intro = document.createElement("p");
    intro.className = "act-desc";
    intro.textContent = "Eientei University Hospital (TU-MED-88 · Open 24h) — Select your campus complaint for Prof. Eirin's lunar prescription & restorative boost:";

    const verdictEl = document.createElement("div");
    verdictEl.className = "act-verdict";

    const list = document.createElement("div");
    list.className = "act-choices";
    complaints.forEach((c) => {
      const btn = document.createElement("button");
      btn.className = "act-btn";
      btn.textContent = `[${c.code}] ${c.label}`;
      btn.onclick = () => {
        verdictEl.textContent = `${c.note}  ✦ Restorative Lunar Elixir applied (30s sprint boost)!`;
        verdictEl.classList.add("show");
        this.unlockPhantasmSeal("course");
        this.cb.grantSpeedBoost(30_000, "Eientei Lunar Elixir");
        this.cb.sendCounter();
        this.cb.sayBubble(`🩺 Triage complete (${c.code}) at Eientei!`);
        buzz("success");
      };
      list.appendChild(btn);
    });

    this.bodyEl.append(intro, list, verdictEl);
  }

  // =========================================================================
  // 7. GENSOKYO INCIDENT INVESTIGATION BOARD (Case TU-IR-142)
  // =========================================================================
  private renderIncidents(): void {
    this.bodyEl.innerHTML = "";
    const lead = document.createElement("p");
    lead.className = "act-desc";
    lead.innerHTML =
      "<strong>Case TU-IR-142 · Boundary Hall Bell Tower</strong><br>" +
      "<em>Seven punctual students heard the latecomer-only bell — 7 students, 2 classes, and 1 roll book insisting it is correct.</em><br><br>" +
      "<strong>Evidence Binder:</strong><br>" +
      "• <em>Kappa Tower Terminal (Log v1.3):</em> Bell fired once at 08:59:58.<br>" +
      "• <em>Keine's Roll Page:</em> All 7 students marked strictly punctual.<br>" +
      "• <em>Bunbunmaru Extra Clipping:</em> Aya printed 'LATE BELL RINGS!' <strong>9 minutes BEFORE</strong> the trial.";

    const verdictEl = document.createElement("div");
    verdictEl.className = "act-verdict";

    const hypotheses = [
      {
        label: "The roll clock lags behind the bell tower",
        verdict: "Closure Note: Plausible, yet the Kappa log and Keine's pocket watch agree to 0.1s. Still, the Senate accepted your audit — Phantasm Seal [異] lit!",
      },
      {
        label: "Large tengu/vampire wings acoustically reflected the bell",
        verdict: "Closure Note: Four-way roof audio confirms a suspicious echo off Boundary Spire! Aya denies standing near the belfry. Phantasm Seal [異] lit!",
      },
      {
        label: "Bunbunmaru's early extra created an expectation of hearing it",
        verdict: "Closure Note: Canonical Gensokyo verdict! Publishing the headline 9 minutes early caused 7 punctual students to hear a bell that hadn't rung yet. Phantasm Seal [異] lit!",
      },
    ];

    const list = document.createElement("div");
    list.className = "act-choices";
    hypotheses.forEach((h, i) => {
      const btn = document.createElement("button");
      btn.className = "act-btn";
      btn.textContent = `${i + 1}. Hypothesis: ${h.label}`;
      btn.onclick = () => {
        verdictEl.textContent = h.verdict;
        verdictEl.classList.add("show");
        this.unlockPhantasmSeal("incident");
        this.cb.sendCounter();
        this.cb.sayBubble("🔔 Stamped Incident Case TU-IR-142!");
        buzz("success");
      };
      list.appendChild(btn);
    });

    this.bodyEl.append(lead, list, verdictEl);
  }

  // =========================================================================
  // 8. PHANTASM GATE SIX SEALS & NINTH PERIOD DEFENCE (phantasm.js)
  // =========================================================================
  private renderPhantasm(): void {
    const seals = this.getPhantasmSeals();
    const defs = [
      { id: "coursework", mark: "答", name: "An answer submitted", where: "Take Keine's Entrance Exam (Hieda Hall)" },
      { id: "governance", mark: "票", name: "The ballot / chronicle signed", where: "Sign any Campus Chronicle or Guestbook" },
      { id: "incident", mark: "異", name: "A hypothesis closure stamped", where: "Investigate Case TU-IR-142 (Boundary / Press / Library)" },
      { id: "housing", mark: "鍵", name: "A relic appraised & sealed", where: "Appraise an Outside Object (Kourindou)" },
      { id: "course", mark: "課", name: "The class still meeting (Triage)", where: "Visit Eientei Hospital Triage Desk" },
      { id: "unused_route", mark: "路", name: "The unused route (Danmaku)", where: "Play Spell-Card Danmaku Practicum" },
    ];
    const count = defs.filter((d) => seals.has(d.id)).length;

    this.bodyEl.innerHTML = "";
    const intro = document.createElement("p");
    intro.className = "act-desc";
    intro.innerHTML =
      `<strong>Ninth Period: Practicum in Routes Not Taken</strong><br>` +
      `Instructor: <em>Doremy Sweet (denies teaching while awake)</em> · Credits: <strong>−3 / +3</strong> · Location: <em>Fourth floor, downstairs from the north stair</em>.<br><br>` +
      `<strong>Six Phantasm Seals Awakened: ${count} / 6</strong>`;

    const grid = document.createElement("div");
    grid.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0 12px";
    for (const d of defs) {
      const lit = seals.has(d.id);
      const card = document.createElement("div");
      card.style.cssText =
        `padding:8px;border:1px solid ${lit ? "#6b3f8c" : "#c9b48a"};background:${lit ? "#ebdcf0" : "#efe2c4"};line-height:1.35`;
      card.innerHTML = `<div style="font-weight:700;color:${lit ? "#6b3f8c" : "#6b5a4c"}">${lit ? "✦" : "○"} [${d.mark}] ${d.name}</div>` +
        `<div style="font-size:14px;margin-top:2px">${lit ? "Seal awakened!" : d.where}</div>`;
      grid.appendChild(card);
    }

    const verdictEl = document.createElement("div");
    verdictEl.className = "act-verdict";

    const ringBtn = document.createElement("button");
    ringBtn.className = "act-btn primary";
    ringBtn.textContent = count >= 6 ? "🌙 Claim Phantasm Extra Transcript!" : "🔔 Ring the Ninth-Period Dream Bell";
    ringBtn.onclick = () => {
      verdictEl.textContent =
        count >= 6
          ? "✦ ALL SIX SEALS AWAKENED! Doremy Sweet stamps your Dream Transcript: '+3/−3 Credits — Passed with Phantasm Honors! Welcome to the true Gensokyo University.'"
          : `You ring the Dream Bell (${count}/6 seals lit). Doremy whispers: 'Grading rubric: Absence 40% · Non-submission 30% · Punctual arrival at the wrong room 30%. Explore Kourindou, Eientei, Hieda Hall & Boundary Hall to light the remaining ${6 - count} seal(s)!'`;
      verdictEl.classList.add("show");
      this.cb.sendCounter();
      this.cb.sayBubble(count >= 6 ? "🌙 Awakened all 6 Phantasm Seals!" : `🌙 Rang the Dream Bell (${count}/6 seals)`);
      buzz("success");
    };

    this.bodyEl.append(intro, grid, ringBtn, verdictEl);
  }
}
