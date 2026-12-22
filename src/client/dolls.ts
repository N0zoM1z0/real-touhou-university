/** Shanghai and Hourai (`dolls.ts`), who do the housework outside Alice's Dollhouse. Pictures only. */

const FRONT = [
  ".KKK.....KKK.",
  "KRRRKKKKKRRRK",
  "KRrRRKrKRRrRK",
  ".KRKyyyyyKRK.",
  "..KyyyYyyyK..",
  ".KyyYYYYYyyK.",
  ".KYYoYYYoYYK.",
  ".KYoSoSoSoYK.",
  ".KYSESSSESYK.",
  ".KYSESSSESYK.",
  ".KoKsScSsKoK.",
  ".KoKKWRWKKoK.",
  "..KSKBWBKSK..",
  "..KKLBWBLKK..",
  "..KLBWWWBbK..",
  ".KLBBWgWBBbK.",
  ".KWgWWWWWgWK.",
  "..KKPKKKPKK..",
  "....K...K....",
];
/** Eyes shut and knees bent. */
const CURTSEY = [
  "..KKK...KKK..",
  ".KRRRKKKRRRK.",
  ".KRrRKrKRrRK.",
  "..KKyyyyyKK..",
  "..KyyyYyyyK..",
  ".KyyYYYYYyyK.",
  ".KYYoYYYoYYK.",
  ".KYoSoSoSoYK.",
  ".KYSSSSSSSYK.",
  ".KYEEsSsEEYK.",
  ".KoKcSSScKoK.",
  ".KoKKWRWKKoK.",
  "..KKLBWBLKK..",
  ".KSLBWWWBbSK.",
  "KLBBBWgWBBbbK",
  "KWgWWWWWWWgWK",
  ".KKKKPKPKKKK.",
  ".....K.K.....",
];
const SIDE = [
  "......KKK....",
  "...KKKRRRKK..",
  "..KyyKRrRRRK.",
  ".KyyyyKRKrRK.",
  ".KyyYYYYKKK..",
  ".KYYYYYYYYK..",
  ".KYoYYYYYYK..",
  ".KSSoYYYYYK..",
  ".KESSoYYYoK..",
  ".KESSoYYYoK..",
  "..KcSKoYYoK..",
  "...KWRKoYoK..",
  "..KSBWBKoK...",
  "..KKSBWBKK...",
  "...KBWWBbK...",
  "..KLWWWBBbK..",
  "..KWWgWWWgK..",
  "...KPPKKPK...",
  "....KK..K....",
];
const BROOM = ["..t..", "..t..", "..t..", "..t..", "..t..", "..t..", "..t..", "..t..", ".KtK.", "KrrrK", "KhHhK", "KhHhK", "HhHhH", "H.h.H"];
const TRAY = ["....v......", "...KKK..KK.", "..KWWWKKWWK", ".KWuWWWKWuK", "KKWWWgK.KK.", "ttttttttttt", ".TTTTTTTTT."];

export const DOLL_W = 13;
export const DOLL_H = 19;

const BASE: Readonly<Record<string, string>> = {
  K: "#1a1018", y: "#f7d774", Y: "#e8b03a", o: "#b9771f", S: "#f8d2b2", s: "#e3a580", c: "#ee9a8c", W: "#fbf8f1", g: "#c5c2d3", P: "#5a3426",
  t: "#a9713c", T: "#6d4222", h: "#d9a94a", H: "#b07f2c", v: "#dbeafe", u: "#6f9fe0",
};
const DRESSES: ReadonlyArray<Readonly<Record<string, string>>> = [
  { R: "#d62b46", r: "#8f1631", B: "#2f62d0", b: "#1d3f92", L: "#6794ee", E: "#24408f" },
  { R: "#f4e6cf", r: "#c9ab86", B: "#c92744", b: "#861732", L: "#ec6379", E: "#8c1c3a" },
];

function pixels(rows: readonly string[], ink: Readonly<Record<string, string>>): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = rows[0]!.length;
  c.height = rows.length;
  const g = c.getContext("2d")!;
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const col = ink[row[x]!];
      if (!col) continue;
      g.fillStyle = col;
      g.fillRect(x, y, 1, 1);
    }
  });
  return c;
}

export interface DollArt {
  front: HTMLCanvasElement;
  curtsey: HTMLCanvasElement;
  side: HTMLCanvasElement;
  /** What it has in its hands. */
  thing: HTMLCanvasElement;
}

const made: Array<DollArt | undefined> = [];

export function dollArt(i: number): DollArt {
  return (made[i] ??= ((): DollArt => {
    const ink = { ...BASE, ...DRESSES[i % DRESSES.length]! };
    return { front: pixels(FRONT, ink), curtsey: pixels(CURTSEY, ink), side: pixels(SIDE, ink), thing: pixels(i % 2 === 0 ? BROOM : TRAY, ink) };
  })());
}

/** Everything they say. */
export const DOLL_SAYS = ["Shanghaaai!", "Houraaai!"] as const;

/** One doll with its strings and its work, its feet at (`x`, `y`). `vx` is which way it is going. */
export function drawDoll(ctx: CanvasRenderingContext2D, i: number, x: number, y: number, vx: number, polite: boolean, now: number): void {
  const art = dollArt(i);
  const t = now / 1000 + i * 1.7;
  const top = y - DOLL_H;
  // Somebody indoors is holding the other end
  ctx.lineWidth = 0.5;
  ctx.strokeStyle = "#f4f7ff";
  for (const dx of [-3.5, 3.5]) {
    ctx.globalAlpha = 0.34;
    ctx.beginPath();
    ctx.moveTo(x + dx, y - 6);
    ctx.lineTo(x + dx * 0.45, top - 20);
    ctx.stroke();
    const u = (t * 0.6 + dx * 0.1) % 1;
    ctx.globalAlpha = 0.9 * (1 - u);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(Math.round(x + dx * (1 - 0.55 * u)), Math.round(y - 6 - u * (DOLL_H + 14)), 1, 2);
  }
  ctx.globalAlpha = 1;
  const left = x - 6;
  const broom = i % 2 === 0;
  if (polite) {
    if (broom) ctx.drawImage(art.thing, left + 12, y - 15);
    ctx.drawImage(art.curtsey, left, y - art.curtsey.height + 1);
    if (!broom) ctx.drawImage(art.thing, left + 1, y - 7);
    return;
  }
  const side = Math.abs(vx) > 0.35;
  const flip = side && vx > 0;
  if (flip) {
    ctx.save();
    ctx.translate(x * 2 + 1, 0);
    ctx.scale(-1, 1);
  }
  if (broom) {
    const sweep = Math.round(Math.sin(t * 7) * 2.4);
    // Out of the hands, down to the ground, there and back
    ctx.drawImage(side ? art.side : art.front, left, top);
    ctx.drawImage(art.thing, 0, 0, 5, 7, left - 2, y - 11, 5, 7);
    ctx.drawImage(art.thing, 0, 7, 5, 7, left - 2 + Math.sign(sweep) * (Math.abs(sweep) > 1 ? 1 : 0), y - 4, 5, 7);
  } else {
    ctx.drawImage(side ? art.side : art.front, left, top);
    const tilt = Math.round(Math.sin(t * 5) * 0.8);
    ctx.drawImage(art.thing, side ? left - 5 : left + 1, y - (side ? 11 : 8) + tilt);
    ctx.fillStyle = "#ffffff";
    for (let k = 0; k < 2; k++) {
      const u = (t * 0.7 + k * 0.5) % 1;
      ctx.globalAlpha = 0.6 * (1 - u);
      ctx.fillRect(Math.round((side ? left - 1 : left + 5) + Math.sin(u * 7 + k) * 1.4), Math.round(y - 12 - u * 9), 1, 2);
    }
    ctx.globalAlpha = 1;
  }
  if (flip) ctx.restore();
}
