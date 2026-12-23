/**
 * Being lost (`lost.ts`): how often one has been round, what is said about it, and whom to ask. The way itself is in
 * `shared/lost.ts` and the pictures are in `interiorart/bamboo.ts`.
 */
import type { InteriorDef } from "../shared/interiors";
import { CORRIDOR, LOOP_X, PERIOD, TURN_BACK } from "../shared/moon";
import { clearingOf, clueOn, type Side, type Step, wayOn } from "../shared/lost";
import type { DialogueOption } from "./dialogue";
import { mood } from "./interiorart/mood";
import { playSfx } from "./sfx";

const ROUND: Readonly<Record<string, readonly string[]>> = {
  lost_1: ["You have been here before. The lantern was lit, though.", "The same clearing. The lantern is lit again. It is the wrong colour.", "Out again. In, that is. The lantern looks tired of you."],
  lost_2: ["The same clearing. The jizo was not looking this way.", "There was one jizo. There was definitely one jizo.", "You decide not to count the jizo."],
  lost_3: ["The same clearing. There are more skewers than there were.", "The same clearing. Somebody has laid you a place.", "The same smell, the same fire, one more skewer."],
  lost_4: ["The same clearing. The bucket has gone down the well by itself.", "The same clearing. Something in the well is keeping count.", "The well says good evening. You say good evening."],
};
const ON = ["The mist lets you through. This one is new.", "You have not seen this clearing before. You are almost sure.", "Further in. The bamboo leans aside, a little."];
const FURTHER = [
  "The corridor goes on.",
  "You have passed that vase. No: a newer one.",
  "Behind one of the doors, somebody pauses a game, listens, and goes on.",
  "There is a school of thought that this is the same thirty metres.",
  "It is said the way out has always been behind you.",
  "It really is, by the way. Behind you.",
];
const HINT = ["The fireflies all seem to be going the same way.", "Something is being grilled, not far off.", "A white rabbit is waiting for you to notice it.", "Four lanterns, and somebody has lit one."];
const NAMES: Readonly<Record<Side, string>> = { n: "north", e: "east", s: "south", w: "west" };

export interface LostHost {
  room(): InteriorDef | null;
  toast(text: string, ms?: number): void;
  leave(): void;
  dialogue(speaker: string, text: string, options: DialogueOption[]): void;
  readonly me: { x: number; moving: boolean };
  /** Quietly back by some doors. */
  loop(): void;
  /** Through the door behind us. */
  out(): void;
  /** Not going anywhere on purpose: on a cloth, on somebody's back, or on boards without any grip. */
  sliding(): boolean;
}

export class LostWoods {
  private room = "";
  private told = false;
  private honest: boolean | null = null;
  private followed: Side | null = null;

  constructor(private readonly host: LostHost) {}

  /** Through the mist. `by` is null at the mouth of the forest, and after a reload. */
  arrive(def: InteriorDef, by: Step | null): void {
    this.far = 0;
    this.gone = false;
    const k = clearingOf(def.id);
    if (k < 0) {
      mood.way = null;
      mood.rounds = 0;
      this.room = def.id;
      return;
    }
    mood.way = wayOn(mood.day, k);
    mood.clue = clueOn(mood.day, k);
    const again = by?.to === "round" && this.room === def.id;
    const on = k > clearingOf(this.room) && this.told;
    mood.rounds = again ? mood.rounds + 1 : 0;
    if (!again) this.honest = null;
    this.room = def.id;
    if (again) {
      const lines = ROUND[def.id]!;
      const fooled = this.followed !== null;
      this.followed = null;
      playSfx("taiko");
      this.host.toast(fooled ? "The same clearing. Somewhere behind you, a rabbit is laughing." : lines[Math.min(lines.length - 1, mood.rounds - 1)]!, 3600);
    } else if (!this.told) {
      this.told = true;
      this.host.toast("Four ways out, and they look the same. Something in here knows which. (Esc: Mokou walks you out)", 5600);
    } else if (on) this.host.toast(ON[k % ON.length]!, 2800);
  }

  /** Having stood about for a while. */
  hint(): string {
    return HINT[mood.clue]!;
  }

  /** Which way somebody went, for whoever sent them. */
  went(side: string): void {
    if (this.followed !== side) this.followed = null;
  }

  tewi(): void {
    this.honest ??= Math.random() < 0.5;
    const way = mood.way ?? "n";
    const wrong = (["n", "e", "w", "s"] as Side[]).filter((s) => s !== way);
    const said = this.honest ? way : wrong[Math.floor(Math.random() * wrong.length)]!;
    this.host.dialogue("Tewi Inaba (因幡 てゐ)", "Eientei? You came to the right rabbit. I have lived here longer than the bamboo.", [
      {
        prompt: "Which way is it?",
        answer: `“${NAMES[said][0]!.toUpperCase()}${NAMES[said].slice(1)}. Would this face lie to you?”`,
        onChosen: () => void (this.followed = this.honest ? null : said),
      },
      { prompt: "Are you lying?", answer: "“I am the rabbit of good fortune. You have a fifty percent chance. That is *very* good fortune.”" },
      { prompt: "Is that a pitfall behind you?", answer: "“That is a complimentary seat.”" },
    ]);
  }

  /** Mokou really does know, and will say. */
  ask(charId: string): DialogueOption[] {
    if (charId !== "mokou" || clearingOf(this.room) < 0 || this.room !== this.host.room()?.id) return [];
    return [
      { prompt: "Which way is Eientei?", answer: `She points with a skewer. “${NAMES[mood.way ?? "n"][0]!.toUpperCase()}${NAMES[mood.way ?? "n"].slice(1)}. Tell the princess her rent is due.”` },
      { prompt: "Can you walk me out?", answer: "", onSelect: () => {
        this.host.leave();
        this.host.toast("Mokou walks ahead with a flame in her palm. It takes her two minutes. She does not even look up.", 4600);
      } },
    ];
  }

  // ── The corridor of Eientei ──

  private far = 0;
  private gone = false;

  tick(): void {
    if (this.room !== CORRIDOR || this.host.room()?.id !== CORRIDOR || this.gone) return;
    const { me } = this.host;
    if (me.x >= LOOP_X) {
      this.host.loop();
      this.far -= PERIOD;
      mood.rounds++;
      const line = FURTHER[mood.rounds - 1];
      if (line) this.host.toast(line, 3600);
    }
    // Only whoever turns round on their own two feet finds the door there
    this.far = this.host.sliding() ? me.x : Math.max(this.far, me.x);
    if (this.far - me.x < TURN_BACK || (mood.rounds === 0 && this.far < 9)) return;
    this.gone = true;
    const n = Math.floor(((this.far + mood.rounds * PERIOD) * 10) / 11);
    this.host.toast(`You turn round, and there is the door. It has been one step behind you for ${n} metres.`, 4600);
    this.host.out();
  }
}
