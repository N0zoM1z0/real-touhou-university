/**
 * Pixel portraits for characters without an illustrated one: their own sprite as a bust, in front of a small scene in
 * their colours. Painted once on first use, so 20 extra portraits add nothing to the download.
 */
import { appUrl } from "./base";

type Motif = "snow" | "moon" | "star" | "bamboo" | "knife" | "book" | "butterfly" | "frog" | "flame" | "note" | "bat" | "gem" | "leaf" | "rose" | "petal" | "cup";

const GLYPHS: Record<Motif, ReadonlyArray<string>> = {
  snow: ["..#..", "#.#.#", ".###.", "#.#.#", "..#.."],
  moon: [".###.", "##...", "#....", "##...", ".###."],
  star: ["..#..", "..#..", "#####", ".###.", ".#.#."],
  bamboo: [".#.", ".#.", "###", ".#.", ".#.", "###", ".#."],
  knife: ["..#", "..#", ".#.", "##.", "#.."],
  book: ["##.##", "#.#.#", "#.#.#", "##.##", "..#.."],
  butterfly: ["#...#", "##.##", ".###.", "##.##", "#...#"],
  frog: ["#...#", "#####", "#.#.#", "#####", ".###."],
  flame: ["..#..", ".##..", ".###.", "#####", ".###."],
  note: ["..##", "..#.", "..#.", "###.", "###."],
  bat: ["#...#", "##.##", "#####", "#.#.#"],
  gem: ["..#..", ".###.", "#####", ".###.", "..#.."],
  leaf: ["...##", ".###.", "####.", "###..", "#...."],
  rose: [".##.", "#.##", "##.#", ".##.", "..#."],
  petal: [".#.", "###", "###", "#.#"],
  cup: ["####.", "#####", "#####", "####.", ".##.."],
};

/** [upper wall, lower wall, motif colour, motif] */
export const SCENES: Record<string, readonly [string, string, string, Motif]> = {
  sakuya: ["#33406b", "#232c4d", "#aab8e6", "knife"],
  remilia: ["#5c1830", "#3a0f22", "#d9617c", "bat"],
  flandre: ["#6b1a1a", "#3f1024", "#f2b84b", "gem"],
  cirno: ["#3f83bd", "#2a5f96", "#c9ecff", "snow"],
  alice: ["#3d5a8c", "#2a3f68", "#f3d58a", "star"],
  youmu: ["#3f6b58", "#2a4a40", "#d7efe2", "petal"],
  yuyuko: ["#7a5488", "#53396a", "#f7c1dd", "butterfly"],
  reisen: ["#4a3f7a", "#312a57", "#d8b6ef", "moon"],
  kaguya: ["#2f2a52", "#1f1c3a", "#f6e3a1", "moon"],
  mokou: ["#7a2f1c", "#4c1c17", "#ffb258", "flame"],
  sanae: ["#2f7a5c", "#205443", "#b5f0c8", "star"],
  suwako: ["#6f7a34", "#4b5426", "#e6e79a", "frog"],
  akyuu: ["#7a5a2c", "#533c20", "#f4d9a0", "book"],
  kosuzu: ["#8a4b24", "#5e321d", "#ffd7a3", "book"],
  rinnosuke: ["#37506b", "#26384c", "#c5d6e6", "cup"],
  mystia: ["#5a3247", "#3a2032", "#f2b0c8", "note"],
  meiling: ["#2f6b4a", "#204a36", "#f0c65a", "bamboo"],
  ran: ["#3b4a86", "#28335f", "#f7cf6b", "leaf"],
  chen: ["#7a3a24", "#52271c", "#a9dc8b", "leaf"],
  wriggle: ["#1f3b4a", "#14283a", "#d8f07a", "leaf"],
  yuuka: ["#7a1f2c", "#4e121c", "#ffd64a", "leaf"],
  koishi: ["#35664e", "#234538", "#e8d56a", "rose"],
};

const W = 160;
const H = 120;
const cache = new Map<string, Promise<string | null>>();

/** Data URL of a character's pixel portrait, or null if there is no such character. */
export function pixelPortrait(charId: string): Promise<string | null> {
  let p = cache.get(charId);
  if (!p) cache.set(charId, (p = paint(charId).catch(() => null)));
  return p;
}

async function paint(charId: string): Promise<string | null> {
  const scene = SCENES[charId];
  if (!scene) return null;
  const img = new Image();
  img.src = appUrl(`content/sprites/characters/${charId}.png`);
  await img.decode();
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  g.imageSmoothingEnabled = false;
  const [top, low, ink, motif] = scene;
  g.fillStyle = top;
  g.fillRect(0, 0, W, H);
  g.fillStyle = low;
  g.fillRect(0, 84, W, H - 84);
  // Checkered seam, so the two tones meet the way a 16-bit backdrop would
  for (let x = 0; x < W; x += 4) g.fillRect(x, 80 + ((x >> 2) & 1) * 2, 2, 2);
  g.fillStyle = ink;
  const rows = GLYPHS[motif];
  for (let gy = 0; gy < 4; gy++) {
    for (let gx = 0; gx < 5; gx++) {
      g.globalAlpha = 0.22 + ((gx * 7 + gy * 5) % 4) * 0.09;
      const ox = gx * 36 - 6 + (gy & 1) * 18;
      const oy = gy * 30 + 6;
      rows.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x] === "#") g.fillRect(ox + x * 2, oy + y * 2, 2, 2); });
    }
  }
  g.globalAlpha = 1;
  const fw = img.naturalWidth / 3;
  const fh = img.naturalHeight / 4;
  const z = 5;
  g.drawImage(img, fw, 0, fw, fh, Math.round((W - fw * z) / 2), 6, fw * z, fh * z);
  return c.toDataURL("image/png");
}
