import { rideSpec } from "../shared/rides";
import { VehicleKind } from "../shared/protocol";
import { appUrl, BASE_PATH } from "./base";
import { buzz } from "./haptics";
import { playSfx } from "./sfx";
import { sealLabel, setValue } from "./seal";
import { onPress } from "./touch";
import { detectWebView, escapeWebView } from "./webview";

export interface HudCallbacks {
  sessionId: string;
  audioSrc: string;
  cardMode?: boolean;
  getToken?: () => string;
  /** Music toggle changed (interior ambience follows it). */
  onMusicChange?: (on: boolean) => void;
  /** Current channel (town instance) so the full-tab handoff lands in the same instance. */
  getChannel?: () => number;
  onTokenChange?: (tok: string) => void;
  getName(): string;
  getSkinIdx(): number;
  getSkinName(idx: number): string;
  onNameChange(name: string): void;
  onSkinChange(skinIdx: number): void;
  /** False if it did not get through. */
  onChat(text: string): boolean;
  onTalkPromptClick(): void;
  onExitBuildingClick(): void;
  onDismountClick(): void;
  onRideCycleClick?: () => void;
  onStandClick(): void;
  onDisconnectForHandoff(): void;
}

const PROMPT_VERBS = {
  npc: { words: "Talk to", button: "Talk" },
  world: { words: "Look at", button: "Look" },
  enter: { words: "Enter", button: "Enter" },
  station: { words: "", button: "Use" },
  ride: { words: "", button: "Ride" },
  sit: { words: "Sit on", button: "Sit" },
  stand: { words: "", button: "Stand" },
  hitch: { words: "", button: "Go" },
  leave: { words: "", button: "" },
} as const;

export class HudController {
  readonly statusEl = document.getElementById("status")!;
  readonly nameBtn = document.getElementById("name-btn")!;
  readonly skinBtn = document.getElementById("skin-btn")!;
  readonly chatInput = document.getElementById("chat-input") as HTMLTextAreaElement;
  readonly promptEl = document.getElementById("talk-prompt")!;
  readonly actionBtn = document.getElementById("action-btn") as HTMLButtonElement;
  readonly exitRoomBtn = document.getElementById("exit-room-btn")!;
  readonly rideBtn = document.getElementById("ride-btn");
  readonly dismountBtn = document.getElementById("dismount-btn")!;
  readonly standBtn = document.getElementById("stand-btn")!;
  readonly boostPill = document.getElementById("boost-pill")!;

  private audio: HTMLAudioElement | null = null;
  private musicOn = false;
  private lastStatusText = this.statusEl.textContent ?? "";
  private channel = 0;
  private lastStatusOffline = false;
  private statusHoldUntil = 0;
  private verifyOpen = false;
  private nameOpen = false;
  private verifyBusy = false;
  private musicDucked = false;
  private lastPromptText = "";
  private lastPromptShow = false;
  private lastPromptEngaged = false;
  private lastBoostText = "";
  private typingTouchUntil = 0;
  private closeModalsFn: () => void = () => {};

  get isModalOpen(): boolean {
    return this.verifyOpen || this.nameOpen;
  }

  setSkin(idx: number): void {
    setValue(this.skinBtn, this.cb.getSkinName(idx));
    this.cb.onSkinChange(idx);
  }

  setName(name: string): void {
    const clean = name.trim().slice(0, 24);
    if (!clean) return;
    this.nameBtn.querySelector(".v")!.textContent = clean;
    this.cb.onNameChange(clean);
  }

  closeModals(): void {
    this.closeModalsFn();
  }

  isTyping(now: number): boolean {
    return (
      document.activeElement === this.chatInput &&
      (this.chatInput.value.length > 0 || now < this.typingTouchUntil)
    );
  }

  constructor(private cb: HudCallbacks) {
    const musicBtn = document.getElementById("music-btn")!;
    const verifyBtn = document.getElementById("verify-btn")!;
    const fsBtn = document.getElementById("fs-btn");
    const newTabBtn = document.getElementById("newtab-btn")!;
    const verifyModal = document.getElementById("verify-modal")!;
    const verifyCodeEl = document.getElementById("verify-code")!;
    const verifyIntent = document.getElementById("verify-intent") as HTMLAnchorElement;
    const verifyUrlInput = document.getElementById("verify-url") as HTMLInputElement;
    const verifySubmit = document.getElementById("verify-submit")!;
    const verifyClose = document.getElementById("verify-close")!;
    const verifyMsg = document.getElementById("verify-msg")!;

    if (window.top !== window) {
      document.body.classList.add("embedded");
    }
    if (window.top !== window || detectWebView() !== "none") {
      newTabBtn.style.display = "inline-flex";
    }

    this.nameBtn.querySelector(".v")!.textContent = cb.getName();
    setValue(this.skinBtn, cb.getSkinName(cb.getSkinIdx()));
    this.rideBtn?.addEventListener("click", () => cb.onRideCycleClick?.());

    musicBtn.addEventListener("click", async () => {
      if (cb.cardMode) return;
      if (!cb.audioSrc) {
        this.musicOn = !this.musicOn;
        setValue(musicBtn, this.musicOn ? "On ♪" : "Off");
        cb.onMusicChange?.(this.musicOn);
        return;
      }
      if (!this.audio) {
        this.audio = new Audio(cb.audioSrc);
        this.audio.loop = true;
        this.audio.volume = 0.35;
      }
      if (this.musicOn) {
        this.audio.pause();
        this.musicOn = false;
        setValue(musicBtn, "Off");
      } else {
        try {
          await this.audio.play();
          this.musicOn = true;
          setValue(musicBtn, "On ♪");
        } catch {
          this.musicOn = false;
          setValue(musicBtn, "Off");
        }
      }
      cb.onMusicChange?.(this.musicOn);
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && this.audio && this.musicOn) {
        this.audio.pause();
      } else if (!document.hidden && this.audio && this.musicOn && !this.musicDucked) {
        this.audio.play().catch(() => {});
      }
    });

    // Inline non-modal name editor (works inside cross-origin X.com Player Card iframes where window.prompt is blocked)
    const nameModal = document.getElementById("name-modal");
    const nameInput = document.getElementById("name-input") as HTMLInputElement | null;
    const nameSave = document.getElementById("name-save");
    const nameClose = document.getElementById("name-close");
    const closeName = () => {
      this.nameOpen = false;
      nameModal?.classList.remove("open");
      nameInput?.blur();
    };
    const commitName = () => {
      this.setName(nameInput?.value ?? "");
      closeName();
    };
    this.nameBtn.addEventListener("click", () => {
      if (nameModal && nameInput) {
        if (this.verifyOpen) closeVerify();
        this.nameOpen = true;
        nameInput.value = cb.getName();
        nameModal.classList.add("open");
        nameInput.focus();
        nameInput.select();
      } else {
        const next = window.prompt("Enter your display name:", cb.getName());
        if (next) this.setName(next);
      }
    });
    nameSave?.addEventListener("click", commitName);
    nameClose?.addEventListener("click", closeName);
    nameInput?.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.key === "Enter") {
        e.preventDefault();
        commitName();
      } else if (e.key === "Escape") {
        e.preventDefault();
        closeName();
      }
    });

    const showTempHint = (hint: string) => {
      this.statusHoldUntil = performance.now() + 5000;
      this.lastStatusText = hint;
      this.statusEl.textContent = hint;
      this.statusEl.hidden = false;
    };

    newTabBtn.addEventListener("click", () => {
      const tok = cb.getToken?.() || "";
      const tokPart = tok ? `&tok=${encodeURIComponent(tok)}` : "";
      const ch = cb.getChannel?.() ?? 0;
      const chPart = ch > 0 ? `?ch=${ch}` : "";
      const url = `${location.origin}${BASE_PATH}/${chPart}#name=${encodeURIComponent(cb.getName())}&skin=${cb.getSkinIdx()}&sid=${encodeURIComponent(cb.sessionId)}${tokPart}`;
      const hint = escapeWebView(url, showTempHint);
      if (hint) {
        showTempHint(hint);
      } else {
        cb.onDisconnectForHandoff();
      }
    });

    // Spawn-style Fullscreen button relay: tries native Fullscreen API, falls back to Open Full Tab if blocked in X card
    if (fsBtn) {
      const syncFsLabel = () => {
        fsBtn.textContent = document.fullscreenElement ? "✕" : "⛶";
      };
      document.addEventListener("fullscreenchange", syncFsLabel);
      fsBtn.addEventListener("click", () => {
        if (document.fullscreenElement) {
          document.exitFullscreen?.().catch(() => {});
          return;
        }
        const root = document.documentElement;
        if (document.fullscreenEnabled && typeof root.requestFullscreen === "function") {
          root.requestFullscreen().catch(() => newTabBtn.click());
        } else {
          newTabBtn.click();
        }
      });
    }

    const autoSizeChat = () => {
      this.chatInput.style.height = "auto";
      this.chatInput.style.height = `${Math.min(86, Math.max(32, this.chatInput.scrollHeight))}px`;
    };
    this.chatInput.addEventListener("focus", () => {
      this.typingTouchUntil = performance.now() + 8000;
      autoSizeChat();
    });
    this.chatInput.addEventListener("input", () => {
      this.typingTouchUntil = this.chatInput.value.length > 0 ? performance.now() + 8000 : 0;
      autoSizeChat();
    });
    this.chatInput.addEventListener("blur", () => {
      this.typingTouchUntil = 0;
    });
    this.chatInput.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        const text = this.chatInput.value
          .replace(/\r\n?/g, "\n")
          .split("\n")
          .slice(0, 5)
          .join("\n")
          .trim();
        if (text) {
          if (!cb.onChat(text.slice(0, 200))) return;
          playSfx("chat");
        }
        this.chatInput.value = "";
        autoSizeChat();
        this.typingTouchUntil = 0;
        this.chatInput.blur();
      } else if (e.key === "Escape") {
        this.typingTouchUntil = 0;
        this.chatInput.blur();
      } else {
        this.typingTouchUntil = performance.now() + 8000;
      }
    });

    this.promptEl.addEventListener("click", () => cb.onTalkPromptClick());
    onPress(this.actionBtn, () => cb.onTalkPromptClick());
    this.exitRoomBtn.addEventListener("click", () => cb.onExitBuildingClick());
    this.dismountBtn.addEventListener("click", () => cb.onDismountClick());
    this.standBtn.addEventListener("click", () => cb.onStandClick());

    // Zero-OAuth Tweet-to-Verify modal
    const closeVerify = () => {
      this.verifyOpen = false;
      verifyModal.classList.remove("open");
      verifyUrlInput.blur();
    };
    this.closeModalsFn = () => {
      if (this.nameOpen) closeName();
      if (this.verifyOpen) closeVerify();
    };
    verifyBtn.addEventListener("click", async () => {
      if (this.nameOpen) closeName();
      verifyMsg.textContent = "";
      verifyIntent.removeAttribute("href");
      this.verifyOpen = true;
      verifyModal.classList.add("open");
      try {
        const resp = await fetch(appUrl("api/verify/code"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId: cb.sessionId }),
        });
        if (!resp.ok) throw new Error("http");
        const res = await resp.json();
        const code = res.code || "-----";
        verifyCodeEl.textContent = code;
        const shareUrl = `${location.origin}${BASE_PATH}/?c=${code}`;
        verifyIntent.href = `https://x.com/intent/tweet?text=${encodeURIComponent(`Exploring Real Touhou University! ${shareUrl}`)}`;
      } catch {
        verifyMsg.textContent = "Could not request code.";
      }
    });
    verifyClose.addEventListener("click", closeVerify);
    verifyUrlInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeVerify();
        verifyUrlInput.blur();
      }
      e.stopPropagation();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (this.verifyOpen) {
          closeVerify();
          e.preventDefault();
        } else if (this.nameOpen) {
          closeName();
          e.preventDefault();
        }
      }
    });
    verifySubmit.addEventListener("click", async () => {
      if (this.verifyBusy) return;
      const tweetUrl = verifyUrlInput.value.trim();
      if (!tweetUrl) {
        verifyMsg.textContent = "Paste your tweet URL first.";
        return;
      }
      this.verifyBusy = true;
      verifyMsg.textContent = "Checking tweet…";
      try {
        const resp = await fetch(appUrl("api/verify"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId: cb.sessionId, tweetUrl }),
        });
        const res = await resp.json().catch(() => ({ ok: false, error: `HTTP ${resp.status}` }));
        if (resp.ok && res.ok && res.handle) {
          setValue(this.nameBtn, res.handle);
          cb.onNameChange(res.handle);
          if (typeof res.token === "string" && res.token) cb.onTokenChange?.(res.token);
          buzz("success");
          verifyMsg.textContent = `Verified as ${res.handle}!`;
          setTimeout(closeVerify, 900);
        } else {
          buzz("error");
          verifyMsg.textContent = res.error || "Verification failed.";
        }
      } catch {
        verifyMsg.textContent = "Network error.";
      } finally {
        this.verifyBusy = false;
      }
    });
  }

  /** Show the channel in the status pill once the player is in an overflow instance (ch >= 2). */
  setChannel(ch: number): void {
    this.channel = ch;
  }

  setStatus(connected: boolean, humans: number, _rttMs: number, note?: string): void {
    if (performance.now() < this.statusHoldUntil) return;
    // Alone and connected is the normal state, and says nothing
    const parts = [this.channel >= 2 ? `Channel ${this.channel}` : "", humans > 1 ? `${humans} here` : ""];
    const text = note ?? (connected ? parts.filter(Boolean).join(" · ") : "Reconnecting…");
    const offline = Boolean(note) || !connected;
    if (text !== this.lastStatusText) {
      this.lastStatusText = text;
      this.statusEl.textContent = text;
      this.statusEl.hidden = !text;
    }
    if (offline !== this.lastStatusOffline) {
      this.lastStatusOffline = offline;
      this.statusEl.classList.toggle("offline", offline);
    }
  }

  setTalkPrompt(
    label: string | null,
    kind: "npc" | "world" | "enter" | "station" | "ride" | "sit" | "stand" | "hitch" | "leave" = "npc",
    engaged = false
  ): void {
    const show = Boolean(label);
    const verb = PROMPT_VERBS[kind];
    const text = label ? (verb.words ? `${verb.words} ${label}` : label) : "";
    if (show && text !== this.lastPromptText) {
      this.lastPromptText = text;
      sealLabel(this.promptEl, text);
      const key = document.createElement("span");
      key.className = "key";
      key.textContent = "E";
      this.promptEl.append(key);
      this.actionBtn.textContent = verb.button || text;
      // The round button says it all
      this.promptEl.classList.toggle("bare", !verb.button);
      this.actionBtn.setAttribute("aria-label", text);
    }
    if (show !== this.lastPromptShow) {
      this.lastPromptShow = show;
      this.promptEl.classList.toggle("show", show);
      this.actionBtn.disabled = !show;
    }
    const nextEngaged = show && (engaged || kind === "enter" || kind === "station" || kind === "ride" || kind === "hitch" || kind === "leave" || kind === "sit" || kind === "stand");
    if (nextEngaged !== this.lastPromptEngaged) {
      this.lastPromptEngaged = nextEngaged;
      this.promptEl.classList.toggle("engaged", nextEngaged);
    }
  }

  setMusicDucked(ducked: boolean): void {
    this.musicDucked = ducked;
    if (!this.audio || !this.musicOn) return;
    if (ducked) {
      this.audio.pause();
    } else if (!document.hidden) {
      this.audio.play().catch(() => {});
    }
  }

  setSitting(sitting: boolean): void {
    this.standBtn.style.display = sitting ? "inline-flex" : "none";
  }

  setInBuilding(inBuilding: boolean): void {
    this.exitRoomBtn.style.display = inBuilding ? "inline-flex" : "none";
  }

  setVehicle(vehicle: VehicleKind): void {
    setValue(this.rideBtn, rideSpec(vehicle).name);
    if (vehicle === 0) {
      this.dismountBtn.style.display = "none";
      return;
    }
    this.dismountBtn.firstChild!.textContent = rideSpec(vehicle).park;
    this.dismountBtn.style.display = "inline-flex";
    this.setTrick(rideSpec(vehicle).trick);
  }

  /** What Space would do, on the button that a phone has for it. */
  setTrick(label: string): void {
    const text = document.getElementById("trick-btn")!.firstChild!;
    if (text.textContent !== label) text.textContent = label;
  }

  setBoost(label: string | null): void {
    const text = label ?? "";
    if (text === this.lastBoostText) return;
    this.lastBoostText = text;
    sealLabel(this.boostPill, text);
    this.boostPill.style.display = text ? "inline-flex" : "none";
  }
}
