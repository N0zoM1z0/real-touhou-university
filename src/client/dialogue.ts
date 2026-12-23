import { appUrl } from "./base";
import { MarkdownLine, markdownVisibleLength, parseMarkdownLines, renderMarkdownToDom } from "./markdown";
import { pixelPortrait } from "./portraits";
import { plain, sealLabel } from "./seal";

export interface DialogueOption {
  prompt: string;
  answer: string;
  /** Close the dialogue and do this instead of answering */
  onSelect?: () => void;
  /** Runs along with the answer */
  onChosen?: () => void;
}

export interface DialogueJson {
  speakerName: string;
  portrait?: string;
  greetings: string[];
  options: DialogueOption[];
}

export class DialogueController {
  isOpen = false;
  activeNpcId = 0;
  /** An opening line that replaces the usual greeting (somebody meeting their own face). */
  greetingFor: ((charId: string) => string | null) | null = null;
  /** Extra questions for a character, e.g. about this week's incident. */
  readonly extraOptions: Array<(charId: string) => DialogueOption | null> = [];

  get hasOptions(): boolean {
    return this.options.length > 0;
  }

  private box: HTMLElement;
  private speakerEl: HTMLElement;
  private postEl: HTMLElement;
  private liveEl: HTMLElement;
  private portraitEl: HTMLImageElement | null;
  private textEl: HTMLElement;
  private optionsEl: HTMLElement;
  private fullLines: MarkdownLine[] = [];
  private fullVisibleLen = 0;
  private shownChars = 0;
  private typing = false;
  private options: DialogueOption[] = [];
  private selectedIdx = 0;
  private lastTick = 0;
  private onCloseCb: (npcId: number) => void;
  private cache = new Map<string, DialogueJson>();
  private landmarkCounts = new Map<string, number>();
  private openGen = 0;

  constructor(onClose: (npcId: number) => void) {
    this.onCloseCb = onClose;
    this.box = document.getElementById("dialogue")!;
    this.speakerEl = document.getElementById("dlg-speaker")!;
    this.postEl = document.getElementById("dlg-post")!;
    this.liveEl = document.getElementById("dlg-live")!;
    this.portraitEl = document.getElementById("dlg-portrait") as HTMLImageElement | null;
    this.textEl = document.getElementById("dlg-text")!;
    this.optionsEl = document.getElementById("dlg-options")!;
    document.getElementById("dlg-close")!.addEventListener("click", () => this.close());
    this.textEl.addEventListener("click", () => {
      if (!this.isOpen) return;
      if (this.typing) {
        this.finishTyping();
      } else if (this.options.length === 0) {
        this.close();
      }
    });
  }

  invalidate(dialogueFile: string): void {
    this.cache.delete(dialogueFile);
  }

  /** Characters without an illustration get a pixel portrait, painted from their own sprite. */
  private async setPixelPortrait(charId: string): Promise<void> {
    const gen = this.openGen;
    const url = await pixelPortrait(charId);
    if (!url || !this.portraitEl || gen !== this.openGen || !this.isOpen) return;
    this.portraitEl.src = url;
    this.portraitEl.style.display = "block";
  }

  private setPortrait(portraitPath?: string): void {
    if (!this.portraitEl) return;
    if (portraitPath) {
      this.portraitEl.src = appUrl(`content/${portraitPath}`);
      this.portraitEl.style.display = "block";
    } else {
      this.portraitEl.removeAttribute("src");
      this.portraitEl.style.display = "none";
    }
  }

  async openNpc(npcId: number, fallbackName: string, dialogueFile?: string, hash?: string): Promise<void> {
    const gen = ++this.openGen;
    let data: DialogueJson | null = null;
    if (dialogueFile) {
      data = this.cache.get(dialogueFile) ?? null;
      if (!data) {
        try {
          const url = appUrl(hash ? `content/dialogues/${dialogueFile}?h=${hash}` : `content/dialogues/${dialogueFile}`);
          const resp = await fetch(url);
          if (resp.ok) {
            data = (await resp.json()) as DialogueJson;
            this.cache.set(dialogueFile, data);
          }
        } catch {}
      }
    }
    if (gen !== this.openGen) {
      if (npcId && npcId !== this.activeNpcId) this.onCloseCb(npcId);
      return;
    }
    const speaker = data?.speakerName || fallbackName;
    const greetings = data?.greetings?.length ? data.greetings : ["Lovely breeze over Misty Lake today!"];
    const charId = dialogueFile?.replace(/\.json$/, "") ?? "";
    const greet = this.greetingFor?.(charId) ?? greetings[Math.floor(Math.random() * greetings.length)]!;
    const extra = charId ? this.extraOptions.flatMap((f) => f(charId) ?? []) : [];
    this.open(speaker, greet, [...extra, ...(data?.options ?? [])], npcId, data?.portrait);
    if (!data?.portrait && charId) void this.setPixelPortrait(charId);
  }

  openLandmark(
    id: string,
    speaker: string,
    facts: string[],
    options: DialogueOption[] = [],
    portrait?: string
  ): void {
    if (facts.length === 0) return;
    if (facts.length === 1) {
      this.open(speaker, facts[0], options, 0, portrait);
      return;
    }
    const count = this.landmarkCounts.get(id) ?? 0;
    const idx = count % facts.length;
    this.landmarkCounts.set(id, count + 1);
    this.open(`${speaker}${speaker.includes(" — ") ? " · " : " — "}${idx + 1} of ${facts.length}`, facts[idx], options, 0, portrait);
  }

  open(
    speaker: string,
    text: string,
    options: DialogueOption[] = [],
    npcId = 0,
    portrait?: string
  ): void {
    this.openGen++;
    if (this.activeNpcId && this.activeNpcId !== npcId) {
      this.onCloseCb(this.activeNpcId);
    }
    this.isOpen = true;
    this.activeNpcId = npcId;
    // "Prof. Reimu Hakurei — Boundary & Incident Studies": the post goes on its own line
    const [name, ...post] = plain(speaker).split(" — ");
    this.speakerEl.textContent = name!;
    this.postEl.textContent = post.join(" — ");
    this.setPortrait(portrait);
    this.options = options;
    this.selectedIdx = 0;
    this.startTyping(text);
    this.renderOptions();
    this.box.classList.add("open");
    document.body.classList.add("talking");
  }

  /** Speak as a character outside a server conversation. */
  openAs(charId: string, speaker: string, text: string, options: DialogueOption[] = []): void {
    this.open(speaker, text, options);
    if (charId) void this.setPixelPortrait(charId);
  }

  close(): void {
    this.openGen++;
    if (!this.isOpen) return;
    const prevNpc = this.activeNpcId;
    this.isOpen = false;
    this.activeNpcId = 0;
    this.typing = false;
    this.setPortrait(undefined);
    this.box.classList.remove("open");
    document.body.classList.remove("talking");
    if (prevNpc) this.onCloseCb(prevNpc);
  }

  tick(now: number): void {
    if (!this.isOpen || !this.typing) return;
    // By the clock, not by the frame: a slow device reads at the same pace
    const chars = Math.floor((now - this.lastTick) / 9);
    if (chars < 2) return;
    this.lastTick = now;
    this.shownChars = Math.min(this.fullVisibleLen, this.shownChars + chars);
    renderMarkdownToDom(this.textEl, this.fullLines, this.shownChars);
    if (this.shownChars >= this.fullVisibleLen) {
      this.typing = false;
      this.optionsEl.style.opacity = "1";
    }
  }

  handleKey(key: string): "handled" | "dismiss_and_move" | false {
    if (!this.isOpen) return false;
    if (key === "Escape") {
      this.close();
      return "handled";
    }
    if (this.typing && (key === "Enter" || key === " " || key === "e" || key === "E")) {
      this.finishTyping();
      return "handled";
    }
    const lower = key.toLowerCase();
    if (this.options.length > 0) {
      if (key === "ArrowDown" || lower === "s") {
        this.selectedIdx = (this.selectedIdx + 1) % this.options.length;
        this.renderOptions();
        return "handled";
      }
      if (key === "ArrowUp" || lower === "w") {
        this.selectedIdx = (this.selectedIdx - 1 + this.options.length) % this.options.length;
        this.renderOptions();
        return "handled";
      }
      if (key === "Enter" || key === " " || lower === "e") {
        this.choose(this.selectedIdx);
        return "handled";
      }
      const num = parseInt(key, 10);
      if (num >= 1 && num <= this.options.length) {
        this.choose(num - 1);
        return "handled";
      }
      if (key === "ArrowLeft" || key === "ArrowRight" || lower === "a" || lower === "d") {
        this.close();
        return "dismiss_and_move";
      }
      return "handled";
    }
    if (key === "Enter" || key === " " || lower === "e") {
      this.close();
      return "handled";
    }
    if (
      key === "ArrowUp" || key === "ArrowDown" || key === "ArrowLeft" || key === "ArrowRight" ||
      lower === "w" || lower === "a" || lower === "s" || lower === "d"
    ) {
      this.close();
      return "dismiss_and_move";
    }
    return "handled";
  }

  private startTyping(text: string): void {
    this.fullLines = parseMarkdownLines(plain(text));
    this.liveEl.textContent = plain(text);
    this.fullVisibleLen = markdownVisibleLength(this.fullLines);
    this.shownChars = 0;
    this.typing = this.fullVisibleLen > 0;
    this.lastTick = performance.now();
    this.textEl.textContent = "";
    this.optionsEl.style.opacity = this.typing ? "0.35" : "1";
  }

  private finishTyping(): void {
    this.shownChars = this.fullVisibleLen;
    renderMarkdownToDom(this.textEl, this.fullLines, this.fullVisibleLen);
    this.typing = false;
    this.optionsEl.style.opacity = "1";
  }

  private choose(index: number): void {
    const opt = this.options[index];
    if (!opt) return;
    if (opt.onSelect) {
      this.close();
      opt.onSelect();
      return;
    }
    opt.onChosen?.();
    this.startTyping(opt.answer);
    this.renderOptions();
  }

  private renderOptions(): void {
    this.optionsEl.innerHTML = "";
    this.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dlg-opt" + (i === this.selectedIdx ? " selected" : "");
      const words = document.createElement("span");
      sealLabel(words, opt.prompt);
      const key = document.createElement("kbd");
      if (i < 9) key.textContent = String(i + 1);
      btn.append(words, key);
      btn.addEventListener("click", () => {
        this.selectedIdx = i;
        this.choose(i);
      });
      this.optionsEl.appendChild(btn);
    });
    // There may be more of them than there is room
    this.optionsEl.children[this.selectedIdx]?.scrollIntoView({ block: "nearest" });
  }
}
