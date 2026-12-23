#!/usr/bin/env python3
"""Wriggle Nightbug, cut from the same cloth as Youmu (characters/youmu.png): the hair is short already. No ghost, no
hairband and no swords; two feelers, a white shirt, dark shorts, and a cape that is red on the inside."""

from collections import deque
from pathlib import Path

from PIL import Image

DIR = Path(__file__).resolve().parent.parent / "public" / "content" / "sprites" / "characters"
LINE = (18, 12, 10)
HAIR = ((22, 78, 62), (38, 122, 84), (72, 168, 104), (134, 212, 132))
SHIRT = ((176, 180, 200), (222, 224, 234), (250, 250, 252))
SHORTS = ((30, 36, 66), (46, 56, 98), (70, 84, 132))
CAPE = ((24, 24, 38), (42, 42, 62), (62, 62, 86))
RED = (190, 44, 58)
SKIN = (250, 214, 184)


def lum(c) -> float:
    return c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11


def biggest(px) -> set:
    """Everything that hangs together, without the ghost."""
    seen, best = set(), set()
    for sy in range(32):
        for sx in range(32):
            if (sx, sy) in seen or px[sx, sy][3] < 128:
                continue
            part, q = {(sx, sy)}, deque([(sx, sy)])
            while q:
                x, y = q.popleft()
                for dx in (-1, 0, 1):
                    for dy in (-1, 0, 1):
                        p = (x + dx, y + dy)
                        if 0 <= p[0] < 32 and 0 <= p[1] < 32 and p not in part and px[p][3] >= 128:
                            part.add(p)
                            q.append(p)
            seen |= part
            if len(part) > len(best):
                best = part
    return best


def cell(src: Image.Image, row: int) -> Image.Image:
    px = src.load()
    body = biggest(px)
    out = Image.new("RGBA", (32, 32), (0, 0, 0, 0))
    np = out.load()
    hair = [(x, y) for x, y in body if y < 18 and lum(px[x, y]) > 120 and max(px[x, y][:3]) - min(px[x, y][:3]) < 40]
    top = min(y for _, y in hair) - 1
    left, right = min(x for x, _ in hair) - 1, max(x for x, _ in hair) + 1
    chin = top + 15
    for x, y in body:
        r, g, b, _ = px[x, y]
        l = lum((r, g, b))
        skin = r > 175 and r - b > 22
        if y < top or (y < chin and not left <= x <= right):
            continue  # the bow of the hairband
        if y < top + 3 and min(x - left, right - x) < 3 - (y - top):
            continue  # and a round head under it
        if y < chin:
            edge = x in (left, right) or y == top or any(p not in body for p in ((x - 1, y), (x + 1, y), (x, y - 1))) or (y < top + 4 and min(x - left, right - x) == 3 - (y - top))
            if skin:
                c = (r, g, b)
            elif l < 60:
                # Eyes stay as they are; the hairband turns into more hair
                c = LINE if edge or y >= top + 7 else HAIR[1]
            elif y >= top + 7 and l < 150 and any(px[p][0] > 175 and px[p][0] - px[p][2] > 22 for p in ((x - 1, y), (x + 1, y)) if p in body):
                c = LINE  # the other half of an eye
            else:
                c = HAIR[1 if l < 165 else 2 if l < 222 else 3]
        elif skin:
            c = (r, g, b)
        elif g > r + 18 and g > b:
            waist = chin + 5
            c = SHIRT[1 if l < 90 else 2] if y < waist else SHORTS[0 if l < 60 else 1 if l < 100 else 2]
        elif l > 150:
            c = SHIRT[1 if l < 210 else 2]
        else:
            c = LINE
        np[x, y] = (*c, 255)
    # The cape: behind her from the front, all there is from the back
    ys = range(chin, min(31, chin + 10))
    if row == 3:
        for i, y in enumerate(ys):
            xs = [x for x in range(32) if np[x, y][3]]
            if not xs:
                continue
            a, b = min(xs) - (i > 3), max(xs) + (i > 3)
            for x in range(a, b + 1):
                np[x, y] = (*(LINE if x in (a, b) or i == 9 else CAPE[2 if x == (a + b) // 2 - 2 else 1 if (x + i // 4) % 4 else 0]), 255)
    else:
        for i, y in enumerate(ys):
            xs = [x for x in range(32) if np[x, y][3]]
            if not xs:
                continue
            sides = (-1, 1) if row == 0 else (1,) if row == 1 else (-1,)
            for s in sides:
                e = min(xs) if s < 0 else max(xs)
                n = 1 + (i > 2) + (i > 5 and row != 0) + (i > 7 and row != 0)
                for k in range(1, n + 2):
                    x = e + s * k
                    if 0 <= x < 32 and not np[x, y][3]:
                        np[x, y] = (*(LINE if k == n + 1 or i == 9 else RED if k == 1 else CAPE[1]), 255)
    # Feelers
    mid = (left + right) // 2
    roots = ((mid - 3, -1), (mid + 4, 1)) if row in (0, 3) else ((mid - 3, -1), (mid, -1)) if row == 1 else ((mid + 3, 1), (mid, 1))
    for x0, s in roots:
        for k, (dx, dy) in enumerate(((0, 0), (0, -1), (1, -2), (2, -3), (3, -3))):
            x, y = x0 + s * dx, top + dy
            if 0 <= x < 32 and 0 <= y < 32:
                np[x, y] = (*(HAIR[1] if k == 4 else LINE), 255)
    return out


def main() -> None:
    src = Image.open(DIR / "youmu.png").convert("RGBA")
    out = Image.new("RGBA", src.size, (0, 0, 0, 0))
    for row in range(4):
        for col in range(3):
            box = (col * 32, row * 32, col * 32 + 32, row * 32 + 32)
            new = cell(src.crop(box), row)
            out.paste(new, box[:2], new)
    out.save(DIR / "wriggle.png")
    print("characters/wriggle.png")


if __name__ == "__main__":
    main()
