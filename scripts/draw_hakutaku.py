#!/usr/bin/env python3
"""Keine on the night of a full moon, made from characters/keine.png: no hat, two horns, a ribbon on one of them, and
everything that was blue is green."""

from pathlib import Path

from PIL import Image

DIR = Path(__file__).resolve().parent.parent / "public" / "content" / "sprites" / "characters"
LINE = (18, 12, 10)
HORN = ((168, 142, 104), (226, 206, 168), (252, 242, 216))
RIBBON = ((140, 24, 44), (214, 50, 70))
BROW = 9  # the first row under the brim


def moonlit(c, y: int):
    """Blue cloth turns green; white hair takes a little of it, more towards the ends."""
    r, g, b = c
    if b > r + 60 and b > g + 40:
        l = 0.3 * r + 0.59 * g + 0.11 * b
        return (int(8 + l * 0.42), int(38 + l * 1.12), int(30 + l * 0.72))
    if b > r + 18:
        k = min(1.0, 0.25 + max(0, y - 12) * 0.05)
        return (int(r * (1 - 0.2 * k)), int(min(255, g * (1 + 0.04 * k))), int(b * (1 - 0.18 * k)))
    return c


def horn(px, x: int, y: int, out: int, ribbon: bool) -> None:
    """Up and outwards, `out` being which way that is."""
    shape = [(0, 0, 1), (0, -1, 1), (out, -2, 1), (out, -3, 2), (2 * out, -4, 2)]
    body = {(x + dx, y + dy): HORN[s] for dx, dy, s in shape}
    body[(x - out, y)] = HORN[0]
    body[(x - out, y - 1)] = HORN[0]
    for bx, by in list(body):
        for p in ((bx - 1, by), (bx + 1, by), (bx, by - 1)):
            if p not in body and 0 <= p[0] < 32 and 0 <= p[1] < 32 and p[1] < y:
                px[p] = (*LINE, 255)
    for p, c in body.items():
        if 0 <= p[0] < 32 and 0 <= p[1] < 32:
            px[p] = (*c, 255)
    if ribbon:
        for dx, dy, s in ((0, -1, 1), (out, -1, 0), (2 * out, -2, 1), (2 * out, -1, 1), (2 * out, 0, 1), (3 * out, -2, 1), (3 * out, 0, 0)):
            px[x + dx, y + dy] = (*RIBBON[s], 255)


def cell(src: Image.Image, row: int) -> Image.Image:
    px = src.load()
    out = Image.new("RGBA", (32, 32), (0, 0, 0, 0))
    np = out.load()
    for y in range(BROW, 32):
        for x in range(32):
            if px[x, y][3] >= 128:
                c = px[x, y][:3]
                # What is left of the band under the brim
                if y < BROW + 2 and c[0] > c[2] + 8 and c[0] < 150:
                    c = (150, 180, 206)
                np[x, y] = (*moonlit(c, y), 255)
    xs = [x for x in range(32) if px[x, BROW + 1][3] >= 128]
    left, right = min(xs), max(xs)
    if row in (1, 2):  # from the side the brim hangs over the forehead
        left, right = max(left, 8), min(right, 23)
    for i, y in enumerate(range(BROW, BROW - 6, -1)):
        inset = (0, 0, 0, 1, 2, 4)[i]
        for x in range(left + inset, right - inset + 1):
            edge = x in (left + inset, right - inset) or i == 5 or (i == 4 and (x < left + 4 or x > right - 4))
            shade = (176, 210, 218) if (x + i) % 7 else (206, 232, 232)
            np[x, y] = (*(LINE if edge else shade), 255)
    top = BROW - 4
    if row == 0:
        horn(np, left + 4, top, -1, False)
        horn(np, right - 4, top, 1, True)
    elif row == 3:
        horn(np, left + 4, top, -1, True)
        horn(np, right - 4, top, 1, False)
    else:
        back = 1 if row == 1 else -1
        mid = (left + right) // 2
        horn(np, mid + 3 * back, top, back, row == 2)
        horn(np, mid - 2 * back, top, back, row == 1)
    return out


def main() -> None:
    src = Image.open(DIR / "keine.png").convert("RGBA")
    sheet = Image.new("RGBA", src.size, (0, 0, 0, 0))
    for row in range(4):
        for col in range(3):
            sheet.paste(cell(src.crop((col * 32, row * 32, col * 32 + 32, row * 32 + 32)), row), (col * 32, row * 32))
    sheet.save(DIR / "keine_moon.png")


if __name__ == "__main__":
    main()
