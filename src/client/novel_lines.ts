/** A mystery by Agatha Chris Q (`shared/novel.ts`): who, with what, when, and why. In the order of the numbers there. */

/** Nobody who lives here, so that nobody has to be in two places. */
export const GUESTS = [
  { sheet: "characters/suika.png", name: "Suika" }, { sheet: "characters/murasa.png", name: "Murasa" }, { sheet: "characters/okuu.png", name: "Okuu" }, { sheet: "characters/yuuma.png", name: "Yuuma" }, { sheet: "characters/saki.png", name: "Saki" },
  { sheet: "characters/tenshi.png", name: "Tenshi" }, { sheet: "characters/seija.png", name: "Seija" }, { sheet: "characters/orin.png", name: "Orin" }, { sheet: "characters/komachi.png", name: "Komachi" }, { sheet: "characters/parsee.png", name: "Parsee" },
] as const;
export const COUNT_NAME = "the Count";
export const WEAPONS = ["a frozen mackerel", "a teapot", "a leek", "a pudding", "a washbasin", "a daruma", "a rolled-up newspaper", "a slipper"] as const;
export const HOURS = ["nine o'clock", "ten o'clock", "eleven o'clock", "midnight", "one o'clock", "two o'clock", "half past two", "teatime"] as const;
export const MOTIVES = [
  "All right! It was ME! They ate my pudding. It had my NAME on it.",
  "Yes. YES! For three hundred years I have waited to be asked.",
  "It is true. They told me how the last book ended.",
  "I never meant to! They would not stop HUMMING.",
  "How did you know?! They had my umbrella. I saw them with it.",
  "I confess! They called my hat “practical”.",
  "I had to. They sat in my place at every party since the war.",
  "It was I. We were to be married, and they brought a list.",
  "Very well. They knew my real age, and rounded it UP.",
  "I did it for my sister. I have no sister. That is the tragedy.",
  "They laughed at my poem. It was not that sort of poem.",
  "Oh, the sea… They once borrowed ten sen. TEN SEN.",
] as const;
/** After the reason, and before the tears. */
export const how = (weapon: string): string => `I took ${weapon}, and I waited behind the curtain.`;
export const when = (hour: string): string => `It was ${hour}. I heard the clock. I hear it STILL.`;
export const AKYUU = ["Nobody move. I have only written as far as this.", "And then the lamp went out. Oh, that is good.", "Chapter one. There were seven of them, and soon there were six."];
export const INNOCENT = ["They were innocent, and had meant every word.", "It was not them. They had only wanted to be asked.", "They confessed to the wrong murder. It happens more than one thinks."];
export const last = (who: string, weapon: string, hour: string): string => `The last page: ${who}, with ${weapon}, at ${hour}. The others had each done something, too, but not THIS. Akyuu has already begun the next one, and wants to know where you will be on Thursday.`;
