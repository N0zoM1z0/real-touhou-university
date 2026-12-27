/** What the toys make people say. Loaded the first time somebody plays with one. */

/** Kogasa's umbrella, opened right behind you. */
export const BOO: Readonly<Record<string, string>> = {
  reimu: "…Was that it? You owe the box five yen for the attempt.",
  marisa: "GAH! …I knew you were there, ze. I was being polite.",
  yukari: "Boo. *I* was behind *you*.",
  keine: "EEP. …That is not on the timetable.",
  patchouli: "Hhk! My inhaler. Second drawer. Hurry.",
  eirin: "Pulse ninety-one. Thank you, I had been wondering.",
  nitori: "HYUIII! Not the water tank, it's FULL!",
  aya: "Ayayaya! Do that again, but with the light behind you.",
  sakuya: "You were about to. I have already stepped aside, screamed, and stepped back.",
  remilia: "Uu! …I foresaw that. The noise was a formality.",
  flandre: "AHAHA! Again! Again! Now me!",
  cirno: "I wasn't scared! I froze on PURPOSE!",
  alice: "Shanghai was watching my back. Shanghai, why are *you* screaming?",
  youmu: "MYON?! I nearly cut you! I nearly cut ME!",
  yuyuko: "Oh, lovely. Is it my turn to do it back?",
  reisen: "INCOMING! …Umbrella. It's an umbrella. I'm fine. I'm lying down.",
  kaguya: "My first surprise in three hundred years. You may do it again in another three.",
  mokou: "Nearly died there. Would have been embarrassing. Again.",
  sanae: "KYAA! …Wait, that's a real karakasa! Hold still, I need a picture!",
  suwako: "Kero! Good jump, wasn't it? I meant the jump.",
  akyuu: "Noted: page forty. *Harmless. Extremely loud.*",
  kosuzu: "EEK! …Is that a youma? Is it for sale?",
  rinnosuke: "Name: *umbrella*. Purpose: *this, apparently*.",
  mystia: "CHUN! I dropped the eel! That's coming out of YOUR bill!",
  meiling: "I'M AWAKE! I was always awake! Good evening, Miss Sakuya!",
  ran: "All nine of them stood up. Please wait until they have finished.",
  chen: "NYAAA!! …I was going to pounce on you FIRST!",
  koishi: "You can see me?! *You* scared *me*!",
  wriggle: "EEP! Do not DO that! I lit up! That is a private light!",
  yuuka: "Oh. …How nice. I had forgotten what that was like. Do run along.",
};

export const BOO_THING = "…clonk?";
export const BOO_ANYONE = "WAH!";

/** Caught in the open. */
export const BOO_FRONT = ["I can see you, you know.", "Is it going to rain?", "Nice umbrella.", "…Take your time."];

/** Residents and the thing that was not there yesterday. */
export const NOTICED: Readonly<Record<string, readonly string[]>> = {
  lantern: ["Was there always a lantern here?", "This one's warm.", "Somebody lit the wrong end."],
  jizo: ["*claps twice* …Did it just nod?", "I'll leave a dumpling. It looks hungry.", "Funny. Its bib's on back to front."],
  vending: ["It ate my coin. It said *thank you*.", "Do you have cold barley tea? …It's shaking its head.", "Nitori! Your box is walking again!"],
  tanuki: ["You aren't even trying.", "That's just a tanuki. …That's just a *tanuki*?", "Mamizou, your tab."],
  umbrella: ["Somebody's left their umbrella.", "Finders keepers. …It's holding on to the ground.", "Kogasa? You've lost weight."],
};
export const MOVED: readonly string[] = ["It MOVED.", "I'm going to look away now. When I look back, you'll be over there.", "…I need more sleep."];

export const MEILING_CAUGHT: readonly string[] = ["HAI-YAH! Visitors use the front!", "I heard a *foot*.", "Not asleep. Meditating. HAH!", "Rainbow Tai Chi Kick! Mind the mushrooms!"];
export const MEILING_LOST: readonly string[] = ["Zzz… yes, Miss Sakuya… nobody got past…", "Zzz… no, I'm not… who put a flower on my hat…"];
