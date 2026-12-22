#!/usr/bin/env python3
"""Tewi Inaba, out of the same drawer as Reisen (characters/reisen.png): shorter hair, droopier ears, pinker frock."""

from pathlib import Path

from PIL import Image

DIR = Path(__file__).resolve().parent.parent / "public" / "content" / "sprites" / "characters"
HAIR = ((34, 26, 34), (58, 42, 50), (84, 62, 68))
FUR = ((196, 170, 176), (236, 222, 224), (255, 250, 250))
FROCK = ((190, 98, 118), (232, 150, 164), (250, 190, 198))
SKIN = (250, 218, 190)
CARROT, LEAF = (240, 140, 50), (96, 168, 80)


def lum(c) -> float:
    return c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11


def main() -> None:
    src = Image.open(DIR / "reisen.png").convert("RGBA")
    out = Image.new("RGBA", src.size, (0, 0, 0, 0))
    for row in range(4):
        for col in range(3):
            cell = src.crop((col * 32, row * 32, col * 32 + 32, row * 32 + 32))
            px = cell.load()
            new = Image.new("RGBA", (32, 32), (0, 0, 0, 0))
            np = new.load()
            top = min(y for y in range(32) for x in range(32) if px[x, y][3] > 128)
            head = top + 8  # where the ears stop and the head begins
            for y in range(32):
                for x in range(32):
                    r, g, b, a = px[x, y]
                    if a < 128:
                        continue
                    l = lum((r, g, b))
                    violet = (b > r > g and b - g > 24) or (y < top + 18 and b - g > 12 and b > r - 60 and l < 225)
                    dark = l < 40
                    if y < head and (violet or l > 90):
                        c = FUR[0 if l < 110 else 1 if l < 170 else 2]
                    elif violet:
                        ramp = HAIR if y < top + 19 else FROCK
                        c = ramp[0 if l < 90 else 1 if l < 150 else 2]
                    elif y >= top + 19 and not (r > 200 and g > 160):
                        c = (44, 26, 36) if dark and l < 26 else FROCK[0 if l < 34 else 1 if l < 90 else 2]
                    else:
                        c = (r, g, b)
                    np[x, y] = (*c, 255)
            # Shorter: two rows out of the legs, and the ears hang down a little sooner
            out.paste(new.crop((0, 0, 32, 32)), (col * 32, row * 32), new)
            if row != 3:
                cx = 16 if row == 0 else 12 if row == 1 else 19
                p = out.load()
                y = row * 32 + top + 19
                for q in range(-1, 2):
                    p[col * 32 + cx + q, y] = (*CARROT, 255)
                p[col * 32 + cx, y + 1] = (*CARROT, 255)
                p[col * 32 + cx, y - 1] = (*LEAF, 255)
    out.save(DIR / "tewi.png")
    print("characters/tewi.png")


if __name__ == "__main__":
    main()
