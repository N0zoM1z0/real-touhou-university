#!/usr/bin/env python3
"""Tenshi Hinanawi, cut from the same cloth as Sanae (characters/sanae.png): the hair is long already. Bluer, no frog
and no snake; a round black hat with two peaches on it, a white blouse, a rainbow
round the hem, and a very wide grin."""

from pathlib import Path

from PIL import Image

DIR = Path(__file__).resolve().parent.parent / "public" / "content" / "sprites" / "characters"
LINE = (20, 20, 40)
HAIR = ((44, 74, 168), (70, 112, 214), (104, 152, 238), (168, 204, 252))
SKIRT = ((38, 56, 128), (58, 84, 176), (86, 118, 206))
HAT = ((26, 26, 40), (52, 52, 74), (84, 84, 110))
PEACH, BLUSH, LEAF = (252, 178, 160), (240, 122, 128), (86, 170, 84)
GRIN = (206, 60, 82)
HEM = ((232, 86, 96), (246, 176, 74), (244, 232, 110), (110, 204, 122), (98, 170, 244), (170, 122, 226))


def lum(c) -> float:
    return c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11


def main() -> None:
    src = Image.open(DIR / "sanae.png").convert("RGBA")
    out = Image.new("RGBA", src.size, (0, 0, 0, 0))
    for row in range(4):
        for col in range(3):
            px = src.crop((col * 32, row * 32, col * 32 + 32, row * 32 + 32)).load()
            new = Image.new("RGBA", (32, 32), (0, 0, 0, 0))
            np = new.load()
            solid = [(x, y) for y in range(32) for x in range(32) if px[x, y][3] > 128]
            top = min(y for _, y in solid)
            head = [x for x, y in solid if top + 3 <= y <= top + 6]
            x0, x1 = min(head), max(head)
            for x, y in solid:
                r, g, b, _ = px[x, y]
                l = lum((r, g, b))
                if g > r + 24 and g > b + 14:
                    c = HAIR[0 if l < 62 else 1 if l < 112 else 2 if l < 150 else 3]
                elif b > r + 40 and b > g + 20 and y > top + 14:
                    c = SKIRT[0 if l < 40 else 1 if l < 72 else 2]
                elif l < 44:
                    c = LINE
                else:
                    c = (r, g, b)
                np[x, y] = (*c, 255)
            # The rainbow, along the last row of the skirt
            blue = [(x, y) for x, y in solid if np[x, y][:3] in SKIRT]
            for x in {x for x, _ in blue}:
                np[x, max(y for bx, y in blue if bx == x)] = (*HEM[(x + col) % 6], 255)
            # The hat: a brim across the head, a crown on it, and what grows there
            brim = top + 4
            for x in range(x0 - 2, x1 + 3):
                np[x, brim] = (*HAT[1], 255)
                np[x, brim + 1] = (*HAT[0], 255)
            for y in range(max(0, top - 1), brim):
                inset = 3 if y == max(0, top - 1) else 1
                for x in range(x0, x1 + 1):
                    np[x, y] = (*HAT[2 if y < top + 1 and x < (x0 + x1) // 2 else 1], 255) if x0 + inset <= x <= x1 - inset else (0, 0, 0, 0)
            side = {0: x0 + 1, 1: x0 + 3, 2: x1 - 6, 3: x1 - 5}[row]
            for k, (dx, dy) in enumerate(((0, 0), (3, 1))):
                for ax in range(3):
                    for ay in range(3):
                        if (ax, ay) not in ((0, 2), (2, 2)):
                            np[side + dx + ax, brim - 3 + dy + ay] = (*(BLUSH if ax == 2 or ay == 2 else PEACH), 255)
            np[side + 2, brim - 4 if brim >= 4 else 0] = (*LEAF, 255)
            np[side + 3, brim - 3] = (*LEAF, 255)
            np[side + 6, brim - 1] = (*LEAF, 255)
            if row == 0:
                mid = (x0 + x1) // 2
                mouth = next((y for y in range(top + 13, top + 20) if lum(px[mid, y]) > 180 or px[mid, y][2] > px[mid, y][0] + 30), top + 16)
                for dx in (-1, 0, 1, 2):
                    np[mid + dx, mouth] = (*GRIN, 255)
            out.paste(new, (col * 32, row * 32), new)
    out.save(DIR / "tenshi.png")
    print("characters/tenshi.png")


if __name__ == "__main__":
    main()
