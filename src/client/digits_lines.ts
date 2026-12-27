/** What people say at thirty-one, at ninety-seven, and at eight. By the first digit. */
export const AT: Readonly<Record<number, readonly string[]>> = {
  3: ["I have a meeting at nine. Another round!", "My back. It was fine this morning.", "Is there a form for this?"],
  4: ["Hm. Yes. Interesting. Hm.", "It suits me. Does it suit me?", "In MY experience…"],
  5: ["Oof. No, that was not the chair.", "When I was your age, this was all bamboo.", "Has it always been this low down here?"],
  6: ["Red. At my age one may.", "These young people, with their trains.", "I had a stick once. I have one again."],
  7: ["Speak up.", "Which one are you, dear?", "I shall just sit down. I am sitting down."],
  8: ["I came here for something.", "Is it still the same week?", "Who are all these trees?"],
  9: ["Where does it end? The beard. Where does it END?", "Somebody is standing on it. I can feel it.", "I was twenty a minute ago."],
};
/** The ones who have something of their own to say about it. */
export const THEIRS: Readonly<Record<string, Readonly<Record<number, string>>>> = {
  reimu: { 3: "Thirty-one. And the box is still empty.", 9: "All those years. FOUR coins." },
  marisa: { 4: "Looks good on me, da ze.", 7: "I said I would bring them back when I die. …How long have I got?" },
  akyuu: { 3: "I have never been this old before.", 9: "So THIS is what it is like. I am writing all of it down." },
  keine: { 9: "The history of that? I was there. I have marked it." },
  youmu: { 6: "Half of me is still thirty-two." },
  patchouli: { 5: "Finally my knees match my lungs." },
  sakuya: { 3: "Thirty-one. We shall see about that.", 9: "Time and I are going to have a word." },
  aya: { 7: "Seventy-five. That is what I tell people anyway." },
  suwako: { 5: "Fifty-three? In what? Millennia?" },
  rinnosuke: { 4: "This is how I have felt all along." },
  nitori: { 6: "A stick. No moving parts. I can fix that." },
  alice: { 4: "None of my dolls has one. YET." },
  mystia: { 7: "What was the next line? There was a song with a next line." },
  meiling: { 7: "I am not asleep. This is what I look like now." },
  sanae: { 5: "In the outside world this would be a senior discount." },
  ran: { 8: "I could work out how many mochi that was. I could. In a moment." },
  chen: { 9: "It moves! It is behind me and it MOVES!" },
  wriggle: { 5: "Most of us get one summer. This is amazing." },
  yuuka: { 6: "I was never this small. The flowers were never this tall." },
  reisen: { 6: "They will never let me retire." },
  kosuzu: { 8: "I have become an antique. Do not sell me." },
};
/** And those with whom it does nothing. */
export const NOT: Readonly<Record<string, string>> = {
  kaguya: "Thank you. Another? I have for ever.",
  mokou: "I stopped counting at a thousand. So did it.",
  remilia: "I am five hundred. It says 00. It has ALWAYS said 00.",
  flandre: "495. It says 95. And I am STILL not allowed out.",
  cirno: "Nine! It went all the way round, and it was nine!",
  yukari: "Seventeen. Is something funny?",
  eirin: "Two digits. How sweet.",
  yuyuko: "It does not count when one is dead. May I have the tray?",
};
export const BORN = ["WAAAAH!", "UWAAAH!", "BUH!"];
export const THERE = ["There, there.", "Who left this here?", "It was not me!", "Has it eaten? It has eaten.", "Good lungs."];
/** One says the first and then the second. */
export const PEEK = ["Inai, inai…", "BAAA!"] as const;
export const UP = ["Up we go. Oof. The hat.", "It bites!", "Just as far as the corner."];
export const FOOT = ["Oh! Is this yours?", "I thought it was snow.", "There is somebody at the other end!"];
export const PULLED = ["WHO is standing on it?", "I have stopped. I did not stop.", "It is caught in something. It is caught in YOU."];
export const REPAID = ["Your turn. Aah.", "One good turn…", "And one for you!"];
export const DUCKED = ["It was a good one, too.", "Hold STILL.", "You will get older one way or the other."];
