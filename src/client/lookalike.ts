/** What people say when you walk up to them wearing their face. One line each, the first time in a visit. */
export const LOOKALIKE: Readonly<Record<string, string>> = {
  reimu: "…Fine. You take the evening sweeping, then. Broom's behind the box.",
  marisa: "Hey, I only *borrow* things. You've gone and kept my whole face, ze.",
  yukari: "How lovely. Tell me, which of us is standing on the far side?",
  keine: "I have two sets of marks for you already. One of us is about to be absent.",
  patchouli: "If you are me, you will know which shelf I want you to go away behind.",
  eirin: "Remarkable work. Hold still. This won't hurt either of us.",
  nitori: "Optical camouflage goes *over* the user, not over ME! …How'd you do the pockets?",
  aya: "Ayaya. *Tengu Seen in Two Places at Once.* I'd run it, but I'd be the one denying it.",
  sakuya: "I would remember stopping time to do that. Turn out your sleeves, please.",
  remilia: "I foresaw this. In my version you were shorter.",
  flandre: "There's usually four of me. Which one are you?",
  cirno: "WHOA. There's TWO strongest?! …No. There's one strongest and one YOU.",
  alice: "The stitching is very good. Whose are you, and who is holding your strings?",
  youmu: "My other half is supposed to be the pale one! I shall cut whichever of us is false!",
  yuyuko: "Oh my. Have I died again? You must be hungry, then.",
  reisen: "Did I look at a mirror? I'm not supposed to look at mirrors. Please blink first.",
  kaguya: "A sixth impossible request, and somebody has already answered it. How dull. Do the hair again.",
  mokou: "If she sent you, tell her it didn't work the last forty times either.",
  sanae: "A body double! Is this a tokusatsu episode? Wait, which of us is the evil one?",
  suwako: "Kero. The hat has eyes, you know. Yours isn't blinking.",
  akyuu: "I never forget a face. I am finding this one unusually easy.",
  kosuzu: "Did you come out of a book? You can tell me. Which shelf?",
  rinnosuke: "Name: *my face*. Purpose: *being me*. I'm afraid that one isn't for sale.",
  mystia: "Eek! Um, if you're me, you can do the washing-up. If you're not, you can still do the washing-up.",
  meiling: "Halt! State your… oh. Did my shift end? Please say my shift ended.",
  ran: "You are short by several tails. I have counted. I have counted twice.",
  chen: "Nyaa?! Did I learn to split? Lady Ran! LADY RAN! I learned to split!",
  koishi: "You're wearing me! Did anyone notice? No? Me neither!",
  wriggle: "Mimicry! Very good. Birds will leave you alone now. Mostly. Not Mystia.",
  yuuka: "How charming. Two of us. One of us is standing on something, however, and I am standing on the path.",
};

const said = new Set<string>();

/** The suspicious line, once per person and visit; null if you came as somebody else. */
export function lookalikeLine(charId: string, mySkinId: string): string | null {
  if (!charId || charId !== mySkinId || said.has(charId)) return null;
  const line = LOOKALIKE[charId];
  if (!line) return null;
  said.add(charId);
  return line;
}
