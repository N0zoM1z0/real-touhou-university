/**
 * Small mischief around campus: today's diary for Aya's front page, Reimu's donation ledger, Cirno's remedial class,
 * Yukari's lost property at Kourindou, and the Seven Wonders. Loaded in idle time; everything runs through dialogues.
 */
import { Season, seasonNow } from "../shared/season";
import { setValue } from "./seal";
import type { BunbunmaruStory } from "./camera_mode";
import type { DialogueOption } from "./dialogue";
import {
  composeFrontPage, DEEDS, LOST_PROPERTY, reimuAtNewYear, reimuOnDonations, REMEDIAL, SEVENTH_WONDER, WONDERS, type Deed, type Diary,
} from "./mischief_text";
import { playSfx } from "./sfx";
import { safeLocalGet, safeLocalSet } from "./stored";
import { drawSheet } from "./thesis_art";

const DIARY_KEY = "rtu.diary";
const MISCHIEF_KEY = "rtu.mischief";
const WONDER_RADIUS = 3;

export interface MischiefCallbacks {
  pois: ReadonlyArray<{ name: string; x: number; y: number }>;
  name(): string;
  sprite(): HTMLImageElement | null;
  /** Dialogue in a character's voice; `charId` "" shows no portrait. */
  say(charId: string, speaker: string, text: string, options?: DialogueOption[]): void;
  print(picture: HTMLCanvasElement, story: BunbunmaruStory): void;
  boost(ms: number, label: string): void;
  announce(text: string): void;
}

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};
const bits = (v: number) => { let n = 0; for (; v; v >>= 1) n += v & 1; return n; };

export class Mischief {
  private diary: Diary = {};
  private day = "";
  private coins = 0;
  private lost = 0;
  private wonders = 0;
  private readonly sites: ReadonlyArray<{ x: number; y: number } | null>;
  private readonly btn = document.getElementById("wonders-btn");

  constructor(private readonly cb: MischiefCallbacks) {
    const [day = "", list = ""] = safeLocalGet(DIARY_KEY).split("|");
    if (day === today()) {
      for (const pair of list.split(",")) {
        const [k, v] = pair.split(":");
        const n = Math.floor(Number(v));
        if (DEEDS.includes(k as Deed) && n > 0) this.diary[k as Deed] = Math.min(999, n);
      }
    }
    this.day = today();
    const [coins = 0, lost = 0, wonders = 0] = safeLocalGet(MISCHIEF_KEY).split(",").map((v) => Math.max(0, Math.floor(Number(v)) || 0));
    this.coins = Math.min(99_999, coins);
    this.lost = lost & ((1 << LOST_PROPERTY.length) - 1);
    this.wonders = wonders & ((1 << WONDERS.length) - 1);
    this.sites = WONDERS.map((w) => cb.pois.find((p) => p.name === w.place) ?? null);
    document.getElementById("paper-btn")?.addEventListener("click", () => this.frontPage());
    this.btn?.addEventListener("click", () => this.listWonders());
    this.sync();
  }

  private save(): void {
    safeLocalSet(MISCHIEF_KEY, `${this.coins},${this.lost},${this.wonders}`);
    this.sync();
  }

  private sync(): void {
    const n = bits(this.wonders);
    setValue(this.btn, `${n === WONDERS.length ? 7 : n}/7`);
  }

  /** Something worth printing happened. */
  note(deed: Deed): void {
    if (this.day !== today()) {
      this.day = today();
      this.diary = {};
    }
    this.diary[deed] = (this.diary[deed] ?? 0) + 1;
    safeLocalSet(DIARY_KEY, `${this.day}|${Object.entries(this.diary).map(([k, v]) => `${k}:${v}`).join(",")}`);
    if (deed === "coin") {
      this.coins++;
      this.save();
    }
  }

  get donated(): number {
    return this.coins * 5;
  }

  question(charId: string): DialogueOption | null {
    if (charId === "aya") return { prompt: "📰 What's on today's front page?", answer: "", onSelect: () => this.frontPage() };
    if (charId === "reimu") return { prompt: "🪙 About the donation box…", answer: seasonNow() === Season.NewYear ? reimuAtNewYear(this.coins) : reimuOnDonations(this.coins) };
    if (charId === "cirno") return { prompt: "⑨ Take the remedial class", answer: "", onSelect: () => this.ask(0) };
    if (charId === "rinnosuke") {
      const n = bits(this.lost);
      return n < LOST_PROPERTY.length
        ? { prompt: `🧳 See Yukari's lost property (${n}/${LOST_PROPERTY.length})`, answer: "", onSelect: () => this.lostProperty() }
        : { prompt: "🧳 Anything new from Yukari?", answer: "Nothing. You have explained every object in the shop, and I have not enjoyed one minute of it. **Come back any time.**" };
    }
    return null;
  }

  // --- Front page ---------------------------------------------------------------------------------------

  private frontPage(): void {
    const issue = 100 + (Math.floor(Date.now() / 86_400_000) % 899);
    const story = composeFrontPage(this.cb.name(), this.diary, issue);
    const c = document.createElement("canvas");
    c.width = 572;
    c.height = 348;
    const g = c.getContext("2d")!;
    g.fillStyle = "#b9ad93";
    g.fillRect(0, 0, c.width, c.height);
    // Newsprint halftone behind an unflattering enlargement
    g.fillStyle = "#94876c";
    for (let y = 0; y < c.height; y += 8) {
      for (let x = (y / 8) % 2 ? 4 : 0; x < c.width; x += 8) {
        const r = 0.6 + (y / c.height) * 2.6;
        g.beginPath();
        g.arc(x, y, r, 0, Math.PI * 2);
        g.fill();
      }
    }
    g.imageSmoothingEnabled = false;
    g.filter = "grayscale(1) contrast(1.15)";
    drawSheet(g, this.cb.sprite(), 0, 286, 214, 384);
    g.filter = "none";
    g.fillStyle = "#1c1917";
    g.fillRect(238, 166, 96, 24);
    playSfx("stamp");
    this.cb.print(c, story);
  }

  // --- Cirno's remedial class ---------------------------------------------------------------------------

  private ask(i: number, intro = "Okay class! I'm the teacher now! Write neatly!"): void {
    const q = REMEDIAL[i]!;
    this.cb.say("cirno", "Cirno — Remedial Arithmetic", `${intro}\n\n**${q.ask}**`, q.options.map((o, k) => ({
      prompt: o,
      answer: "",
      onSelect: () => {
        if (k !== q.right) {
          playSfx("boing");
          this.cb.say("cirno", "Cirno — Remedial Arithmetic", `${q.scold}\n\nYou have to start over. That's the rule!`, [
            { prompt: "Try again", answer: "", onSelect: () => this.ask(0, "From the top! Sit up straight!") },
          ]);
        } else if (i + 1 < REMEDIAL.length) {
          playSfx("coin");
          this.ask(i + 1, q.praise);
        } else {
          playSfx("catch");
          this.note("remedial");
          this.cb.boost(60_000, "⑨ Certified");
          this.cb.say("cirno", "Cirno — Remedial Arithmetic", `${q.praise}\n\nYou're **⑨ Certified** now! That means you walk faster! Because I said so!`, [
            { prompt: "Tell everyone", answer: "", onSelect: () => this.cb.announce("⑨ I passed Cirno's remedial class with ⑨ out of ⑨!") },
          ]);
        }
      },
    })));
  }

  // --- Lost property ------------------------------------------------------------------------------------

  private lostProperty(): void {
    const left = LOST_PROPERTY.map((_, i) => i).filter((i) => !((this.lost >> i) & 1));
    const i = left[Math.floor(Math.random() * left.length)];
    if (i === undefined) return;
    const it = LOST_PROPERTY[i]!;
    const who = "Rinnosuke — Lost Property";
    this.cb.say("rinnosuke", who, `Lady Yukari left this behind. ${it.look}\n\n“${it.claim}”`, it.options.map((o, k) => ({
      prompt: o,
      answer: "",
      onSelect: () => {
        const more: DialogueOption[] = [];
        if (k === it.right) {
          this.lost |= 1 << i;
          this.save();
          this.note("lost");
          playSfx("catch");
          if (bits(this.lost) < LOST_PROPERTY.length) more.push({ prompt: "What else have you got?", answer: "", onSelect: () => this.lostProperty() });
          this.cb.say("rinnosuke", who, it.after, more);
        } else {
          this.cb.say("rinnosuke", who, "I have just tried that. Nothing happened, or something did and it was too polite to say so. I shall put it back under *mysteries*.", [
            { prompt: "Show me another", answer: "", onSelect: () => this.lostProperty() },
          ]);
        }
      },
    })));
  }

  // --- Seven Wonders ------------------------------------------------------------------------------------

  /** Call during the witching hour with the player's position; tells a story the first time a site is visited. */
  haunt(x: number, y: number): void {
    for (let i = 0; i < WONDERS.length; i++) {
      const p = this.sites[i];
      if (!p || (this.wonders >> i) & 1 || Math.hypot(x - p.x, y - p.y) > WONDER_RADIUS) continue;
      this.wonders |= 1 << i;
      this.save();
      this.note("wonder");
      playSfx("gap");
      const w = WONDERS[i]!;
      const all = bits(this.wonders) === WONDERS.length;
      this.cb.say("", `🕯 ${w.title}`, w.story, all ? [{ prompt: "…And the seventh?", answer: SEVENTH_WONDER }] : []);
      return;
    }
  }

  private listWonders(): void {
    const n = bits(this.wonders);
    const all = n === WONDERS.length;
    const rows = WONDERS.map((w, i) => ((this.wonders >> i) & 1 ? `🕯 **${w.title}**` : "· ???")).join("\n");
    this.cb.say("", "🕯 The Seven Wonders of Campus",
      `${rows}\n${all ? "🕯 **The Missing One**" : "· ???"}\n\n${all ? "" : "They only show themselves between midnight and six, campus time. Try the old places: the bridge, the shrine, the tower…"}`,
      all ? [{ prompt: "The seventh", answer: SEVENTH_WONDER }] : []);
  }
}
