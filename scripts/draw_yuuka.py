#!/usr/bin/env python3
"""Yuuka Kazami, cut from the same cloth as Satori (characters/satori.png), whose hair is the right length and will not lie
down either. No hairband, no third eye; green hair, a white blouse, and a waistcoat and skirt in red check."""

from pathlib import Path

from PIL import Image

DIR = Path(__file__).resolve().parent.parent / "public" / "content" / "sprites" / "characters"
LINE = (26, 16, 14)
HAIR = ((24, 84, 58), (44, 134, 78), (84, 180, 98), (150, 222, 128))
CHECK = ((112, 20, 34), (164, 32, 46), (206, 56, 62), (238, 120, 104))
WHITE = ((184, 184, 204), (226, 228, 238), (252, 252, 254))
YELLOW = ((206, 150, 30), (255, 214, 74))


def lum(c) -> float:
    return c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11


def cell(src: Image.Image, row: int) -> Image.Image:
    px = src.load()
    out = Image.new("RGBA", (32, 32), (0, 0, 0, 0))
    np = out.load()
    solid = [(x, y) for y in range(32) for x in range(32) if px[x, y][3] >= 128]
    top = min(y for _, y in solid)
    feet = max(y for _, y in solid)
    chin, waist = top + 15, top + 20
    mid = round(sum(x for x, y in solid if y < chin) / max(1, sum(1 for _, y in solid if y < chin)))
    for x, y in solid:
        r, g, b, _ = px[x, y]
        l = lum((r, g, b))
        skin = r > 215 and g > 165 and b > 130 and r - b > 28 and g > b + 8
        edge = any(not (0 <= q[0] < 32 and 0 <= q[1] < 32) or px[q][3] < 128 for q in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)))
        around = sum(px[q][0] > 215 and px[q][1] > 150 and px[q][0] - px[q][2] > 28 for q in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)) if 0 <= q[0] < 32 and 0 <= q[1] < 32)
        if skin:
            c = (r, g, b)
        elif y < chin and not edge and y >= top + 6 and l >= 48 and around >= 2 and abs(x - mid) < 7:
            c = (240, 190, 160)  # a cheek, which was somebody else's fringe
        elif y < top + 9 and not edge and (l < 92 or (r > 200 and b < 130)) and not (row == 0 and y > top + 6):
            c = HAIR[2]  # where the hairband was
        elif l < 48:
            c = LINE if edge or y >= top + 6 else HAIR[0]
        elif y < chin:
            if row != 3 and y >= top + 7 and l > 225:
                c = (r, g, b)  # the white of an eye
            else:
                c = HAIR[0 if l < 92 else 1 if l < 138 else 2 if l < 176 else 3]
        elif y >= feet - 3 and l < 120:
            c = LINE if edge else (92, 54, 40)
        elif y >= feet - 2:
            c = WHITE[1]
        elif y < waist:
            arm = abs(x - mid) > 3
            shade = 0 if l < 100 else 1 if l < 170 else 2
            c = WHITE[max(1, shade)] if arm else CHECK[1 if (x + y) % 3 else 2]
            if edge and l < 90:
                c = LINE
        else:
            # Woven, not printed: a light line every fourth row and column
            shade = 0 if l < 84 else 1 if l < 150 else 2
            c = CHECK[min(3, shade + ((x - mid) % 4 == 0) + (y % 4 == 1))]
        np[x, y] = (*c, 255)
    if row == 0:
        for dx, dy, k in ((-1, 0, 1), (0, 0, 1), (1, 0, 1), (0, 1, 0), (0, 2, 1)):
            np[mid + dx, chin + dy] = (*YELLOW[k], 255)
    elif row in (1, 2):
        s = -1 if row == 1 else 1
        for dx, dy, k in ((0, 0, 1), (s, 0, 1), (s, 1, 0)):
            np[mid + s + dx, chin + dy] = (*YELLOW[k], 255)
    # It curls outwards at the ends
    ys = [y for y in range(chin - 4, chin + 1)]
    for y in ys[1::2]:
        xs = [x for x in range(32) if np[x, y][3]]
        for x, s in ((min(xs), -1), (max(xs), 1)):
            if 0 <= x + s < 32:
                np[x, y] = (*HAIR[1], 255)
                np[x + s, y] = (*LINE, 255)
    return out


def main() -> None:
    src = Image.open(DIR / "satori.png").convert("RGBA")
    out = Image.new("RGBA", src.size, (0, 0, 0, 0))
    for row in range(4):
        for col in range(3):
            box = (col * 32, row * 32, col * 32 + 32, row * 32 + 32)
            new = cell(src.crop(box), row)
            out.paste(new, box[:2], new)
    out.save(DIR / "yuuka.png")
    print("characters/yuuka.png")


if __name__ == "__main__":
    main()
