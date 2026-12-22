/** Aya's photograph of the finish (`photo_finish.ts`): a small print that slides in, and can be kept. */
const W = 252;
const H = 168;

let card: HTMLButtonElement | null = null;
let gone = 0;

export function showPhoto(title: string, line: string, paint: (ctx: CanvasRenderingContext2D, w: number, h: number) => void): void {
  const print = document.createElement("canvas");
  print.width = W;
  print.height = H;
  const ctx = print.getContext("2d")!;
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = "#1b1230";
  ctx.fillRect(0, 0, W, H);
  paint(ctx, W, H);
  if (!card) {
    card = document.createElement("button");
    card.id = "photo-finish";
    card.type = "button";
    document.body.appendChild(card);
  }
  const el = card;
  const head = document.createElement("b");
  head.textContent = title;
  const text = document.createElement("span");
  text.textContent = line;
  el.replaceChildren(print, head, text);
  el.setAttribute("aria-label", `${title}. ${line} Save the photograph.`);
  el.onclick = () => {
    save(print, title, line);
    el.classList.remove("on");
  };
  el.classList.remove("on");
  void el.offsetWidth;
  el.classList.add("on");
  window.clearTimeout(gone);
  gone = window.setTimeout(() => el.classList.remove("on"), 9000);
}

function save(print: HTMLCanvasElement, title: string, line: string): void {
  const out = document.createElement("canvas");
  out.width = 560;
  out.height = 486;
  const g = out.getContext("2d")!;
  g.fillStyle = "#f7efdc";
  g.fillRect(0, 0, out.width, out.height);
  g.imageSmoothingEnabled = false;
  g.drawImage(print, 28, 28, 504, 336);
  g.fillStyle = "#2a1c30";
  g.font = "600 28px serif";
  g.fillText(title, 28, 404);
  g.font = "17px serif";
  let row = "";
  let y = 432;
  for (const word of line.split(" ")) {
    if (g.measureText(`${row} ${word}`).width > 504) {
      g.fillText(row, 28, y);
      row = word;
      y += 22;
    } else row = row ? `${row} ${word}` : word;
  }
  g.fillText(row, 28, y);
  const a = document.createElement("a");
  a.href = out.toDataURL("image/png");
  a.download = "photo-finish.png";
  a.click();
}
