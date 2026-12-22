/**
 * Labels on paper. Icons in our strings are written as emoji; on screen a few of them become a red kanji seal beside
 * the English words, and the rest are left out. What players type themselves is never touched.
 */
const EMOJI = /(?:(?!✎)\p{Extended_Pictographic}[\uFE0F\u200D]*)+ ?/gu;

const SEALS: Readonly<Record<string, string>> = {
  "🕵": "異", "📜": "論", "🔔": "時", "📰": "報", "🕯": "怪", "📷": "写", "📸": "写", "🎴": "印", "🎇": "符",
  "🎣": "釣", "🚌": "車", "🚠": "空", "🚣": "舟", "⚓": "舟", "🌀": "境", "🧹": "飛", "🎯": "飛", "🌫": "霧", "🍡": "餅",
};

/** The same text without emoji. */
export function plain(text: string): string {
  return text.replace(EMOJI, "").trim();
}

export function sealFor(text: string): string | null {
  const first = /^\p{Extended_Pictographic}/u.exec(text)?.[0];
  return (first && SEALS[first]) || null;
}

export function sealMark(kanji: string): HTMLElement {
  const i = document.createElement("i");
  i.className = "seal";
  i.textContent = kanji;
  i.setAttribute("aria-hidden", "true");
  return i;
}

/** Write a label, turning its leading emoji into a seal when it has one. */
export function sealLabel(el: Element, text: string): void {
  const kanji = sealFor(text);
  if (kanji) el.replaceChildren(sealMark(kanji), plain(text));
  else el.textContent = plain(text);
}

/** Handbook rows are "label … value": change only the value. */
export function setValue(el: Element | null, value: string): void {
  if (el) (el.querySelector(".v") ?? el).textContent = plain(value);
}
