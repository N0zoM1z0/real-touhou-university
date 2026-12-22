/** First visit: an admission letter, then one of Yukari's gaps opens onto the bridge. Loaded only for newcomers. */
import { facePicker } from "./handbook";
import { playSfx } from "./sfx";
import type { SkinDef } from "./sprites";

const CSS = `
#arrival{position:fixed;inset:0;z-index:55;display:grid;place-items:center;overflow-y:auto;padding:16px;background:#1b1230}
#arrival.gap{background:none;pointer-events:none}
#arrival canvas{position:fixed;inset:0;width:100%;height:100%}
#arrival form{position:relative;width:min(560px,100%);background:#f7efdc;color:#2b2020;border-radius:3px;padding:30px 34px 26px;font:15px/1.6 Georgia,"Noto Serif CJK JP",serif;box-shadow:0 18px 60px rgba(0,0,0,.55);animation:arr .5s both}
#arrival form.away{transition:transform .35s ease-in,opacity .35s;transform:scale(.2) rotate(8deg);opacity:0}
#arrival h1{font-size:24px;line-height:1.2;color:#8a1c2c;margin:0;padding-right:62px}
#arrival .from{color:#6b5a4c;font-style:italic;margin:2px 0 16px;padding-right:62px}
#arrival p{margin:0 0 11px}
#arrival input{font:inherit;font-weight:700;color:#2b2020;background:none;border:0;border-bottom:2px solid #8a1c2c;padding:2px 4px;width:min(240px,60%);border-radius:0}
#arrival .seal{position:absolute;right:26px;top:24px;width:56px;height:56px;display:grid;place-items:center;border:3px solid #c81e3a;color:#c81e3a;font-weight:700;font-size:20px;line-height:1.05;text-align:center;transform:rotate(6deg)}
#arrival .faces{margin:4px 0 18px}
#arrival .go{font:600 16px Georgia,serif;color:#fff;background:#8a1c2c;border:0;border-radius:4px;padding:12px 20px;cursor:pointer;width:100%}
#arrival .go:hover{background:#a42538}
#arrival input:focus-visible{outline:none;background:#efe2c4}
#arrival button:focus-visible{outline:2px solid #8a1c2c;outline-offset:2px}
@keyframes arr{from{opacity:0;transform:translateY(24px)}}
@media (max-width:480px){#arrival form{padding:22px 18px}#arrival .seal{right:16px;top:16px;width:46px;height:46px;font-size:16px}}
@media (prefers-reduced-motion:reduce){#arrival form{animation:none}}
`;

export function openArrival(skins: ReadonlyArray<SkinDef>, skin: number, onEnter: (name: string, skin: number) => void, onDone: () => void): void {
  const style = document.createElement("style");
  style.textContent = CSS;
  document.head.append(style);
  const root = document.createElement("div");
  root.id = "arrival";
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-modal", "true");
  root.setAttribute("aria-label", "Admission letter");
  root.innerHTML = `<form>
    <div class="seal" aria-hidden="true">合<br>格</div>
    <h1>Real Touhou University</h1>
    <div class="from">Office of Admissions, somewhere behind the Hakurei Shrine</div>
    <p>Dear <input type="text" maxlength="24" autocomplete="nickname" aria-label="Your name" placeholder="your name">,</p>
    <p>We are pleased, and only slightly surprised, to offer you a place. Your application arrived folded into a paper butterfly. The committee enjoyed it very much and Yuyuko has eaten it.</p>
    <p>Please bring a notebook, sensible shoes and a coin for the donation box. Term has already started. It usually has.</p>
    <p>For your student card, whom should you look like?</p>
    <div class="pick"></div>
    <button class="go" type="submit">Step through the gap</button>
  </form>`;
  const form = root.querySelector("form")!;
  const input = root.querySelector("input")!;
  let choice = skin;
  root.querySelector(".pick")!.replaceWith(facePicker(skins, skin, (i) => { choice = i; }));
  document.body.append(root);
  // No autofocus on touch: it would raise the keyboard over the letter
  if (window.matchMedia("(pointer: fine)").matches) input.focus();

  const stop = (e: KeyboardEvent) => {
    e.stopPropagation();
    if (e.type === "keydown" && e.key === "Escape") form.requestSubmit();
  };
  root.addEventListener("keydown", stop);
  root.addEventListener("keyup", stop);
  let left = false;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (left) return;
    left = true;
    onEnter(input.value.trim() || skins[choice]?.name || "Traveler", choice);
    input.blur();
    playSfx("gap");
    const finish = () => { root.remove(); style.remove(); onDone(); };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { finish(); return; }
    form.classList.add("away");
    window.setTimeout(() => { form.remove(); openGap(root, finish); }, 320);
  });
}

/** The gap: a violet void full of eyes, parting along a ribboned seam. */
function openGap(root: HTMLElement, done: () => void): void {
  const c = document.createElement("canvas");
  const g = c.getContext("2d")!;
  const w = (c.width = Math.min(1280, window.innerWidth));
  const h = (c.height = Math.round((w * window.innerHeight) / window.innerWidth));
  const voidArt = document.createElement("canvas");
  voidArt.width = w;
  voidArt.height = h;
  const vg = voidArt.getContext("2d")!;
  vg.fillStyle = "#1b1230";
  vg.fillRect(0, 0, w, h);
  let s = 7;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 46; i++) {
    const x = rnd() * w;
    const y = rnd() * h;
    const r = 9 + rnd() * 24;
    vg.save();
    vg.translate(x, y);
    vg.rotate((rnd() - 0.5) * 0.9);
    vg.fillStyle = "#3b1f5c";
    lens(vg, r * 1.5, r * 0.8);
    vg.fill();
    vg.fillStyle = "#d8475f";
    vg.beginPath();
    vg.arc(0, 0, r * 0.42, 0, Math.PI * 2);
    vg.fill();
    vg.fillStyle = "#1b1230";
    vg.beginPath();
    vg.ellipse(0, 0, r * 0.12, r * 0.34, 0, 0, Math.PI * 2);
    vg.fill();
    vg.restore();
  }
  root.append(c);
  root.classList.add("gap");
  const t0 = performance.now();
  const reach = Math.hypot(w, h);
  const frame = (now: number) => {
    // The first frame can carry a timestamp from just before `t0`
    const t = Math.max(0, Math.min(1, (now - t0) / 1500));
    // Slides open to a slit, holds for a breath, then parts
    const slit = Math.min(1, t / 0.3);
    const part = Math.max(0, (t - 0.42) / 0.58);
    const rx = w * 0.36 * (1 - (1 - slit) ** 3) + reach * 1.1 * part ** 3;
    const ry = h * 0.05 * slit + reach * 0.75 * part ** 2.4;
    g.globalCompositeOperation = "source-over";
    g.drawImage(voidArt, 0, 0);
    g.save();
    g.translate(w / 2, h / 2);
    g.globalCompositeOperation = "destination-out";
    lens(g, rx, ry);
    g.fill();
    g.globalCompositeOperation = "source-over";
    g.strokeStyle = "#0d0818";
    g.lineWidth = Math.max(4, w * 0.008);
    g.stroke();
    if (part < 0.6) for (const side of [-1, 1]) bow(g, side * rx, w * 0.022 * slit);
    g.restore();
    if (t < 1) requestAnimationFrame(frame);
    else done();
  };
  requestAnimationFrame(frame);
}

function lens(g: CanvasRenderingContext2D, rx: number, ry: number): void {
  g.beginPath();
  g.moveTo(-rx, 0);
  g.quadraticCurveTo(0, -ry * 2, rx, 0);
  g.quadraticCurveTo(0, ry * 2, -rx, 0);
  g.closePath();
}

function bow(g: CanvasRenderingContext2D, x: number, r: number): void {
  g.fillStyle = "#d8475f";
  for (const s of [-1, 1]) {
    g.beginPath();
    g.moveTo(x, 0);
    g.lineTo(x + s * r * 1.5, -r);
    g.lineTo(x + s * r * 1.5, r);
    g.closePath();
    g.fill();
    g.beginPath();
    g.moveTo(x, 0);
    g.lineTo(x + s * r * 0.9, r * 2.4);
    g.lineTo(x + s * r * 0.2, r * 2.2);
    g.closePath();
    g.fill();
  }
  g.fillStyle = "#a42538";
  g.beginPath();
  g.arc(x, 0, r * 0.42, 0, Math.PI * 2);
  g.fill();
}
