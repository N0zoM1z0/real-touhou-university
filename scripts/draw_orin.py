#!/usr/bin/env python3
"""Two who are needed on the lawn and at the plank. Orin, cut from Komachi: the same red hair, in two braids now, with a cat's
ears on top and two tails behind, in a dark dress with green frills. Parsee, cut from Alice: no hairband and no doll, but
pointed ears, a brown jacket, and eyes that are green, which is the point of her."""

from pathlib import Path

from PIL import Image

DIR = Path(__file__).resolve().parent.parent / "public" / "content" / "sprites" / "characters"
INK = (18, 12, 10)
DOWN, LEFT, RIGHT, UP = range(4)


def lum(c) -> float:
    return c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11


def paint(px, dots, c) -> None:
    for x, y in dots:
        if 0 <= x < 32 and 0 <= y < 32:
            px[x, y] = (*c, 255)


def under(px, dots, c) -> None:
    """Only where there is nothing yet."""
    for x, y in dots:
        if 0 <= x < 32 and 0 <= y < 32 and px[x, y][3] < 128:
            px[x, y] = (*c, 255)


def span(px, y0, y1, ok=lambda c: True):
    xs = [x for y in range(y0, y1) for x in range(32) if px[x, y][3] > 128 and ok(px[x, y])]
    return min(xs), max(xs)


def orin(px, row, col) -> None:
    for y in range(32):
        for x in range(32):
            r, g, b, a = px[x, y]
            if a < 128:
                continue
            if b > r + 40:
                # The dress, with a few pale checks in it
                k = lum((r, g, b)) / 140
                px[x, y] = (int(38 * k) + 14, int(56 * k) + 18, int(50 * k) + 20, 255)
                if (x + y * 2) % 5 == 0 and y < 26:
                    px[x, y] = (74, 104, 82, 255)
            elif y > 15 and 16 < y < 27 and lum((r, g, b)) > 165 and abs(r - b) < 45:
                # What was the apron
                px[x, y] = (30, 40, 40, 255)
            elif 9 < y < 27 and y > 15 and r > 100 and abs(r - g) < 60 and lum((r, g, b)) < 110:
                px[x, y] = (150, 190, 132, 255)
    left, right = span(px, 5, 14)
    mid = (left + right) // 2
    top = min(y for y in range(12) for x in range(32) if px[x, y][3] > 128)
    # Frills round the hem
    for x in range(32):
        ys = [y for y in range(20, 28) if px[x, y][3] > 128 and px[x, y][:3] != INK and px[x, y][1] > px[x, y][0]]
        if ys:
            px[x, max(ys)] = (150, 190, 132, 255)
    # Ears
    for s in (-1, 1) if row in (DOWN, UP) else (0,):
        ex = mid + s * 6 if s else mid + (1 if row == LEFT else -1)
        base = min(y for y in range(14) if px[ex, y][3] > 128)
        paint(px, [(ex + d, y) for y, w in ((base - 2, 0), (base - 1, 1), (base, 2), (base + 1, 2)) for d in range(-w, w + 1)], (30, 24, 30))
        under(px, [(ex + d, y) for y, w in ((base - 3, 0), (base - 2, 1), (base - 1, 2)) for d in range(-w, w + 1)], INK)
        if row != UP:
            paint(px, [(ex, base - 1), (ex, base), (ex + (1 if s < 0 else -1 if s else 0), base)], (196, 74, 84))
    # Braids, with a black ribbon at the end of each
    sway = (0, 0, 0) if row in (LEFT, RIGHT) else (-1, 0, 1)
    ends = (left + 2, right - 2) if row in (DOWN, UP) else ((right - 2,) if row == LEFT else (left + 2,))
    for bx in ends:
        for i, y in enumerate(range(14, 23)):
            x = bx + (sway[col] if i > 4 else 0)
            paint(px, [(x - 1, y), (x + 2, y)], INK)
            paint(px, [(x, y), (x + 1, y)], (240, 92, 84) if (i // 2) % 2 else (190, 40, 50))
        x = bx + sway[col]
        paint(px, [(x - 1, 21), (x, 21), (x + 1, 21), (x + 2, 21), (x, 23), (x + 1, 23), (x - 1, 23), (x + 2, 23)], INK)
        paint(px, [(x, 22), (x + 1, 22)], (222, 62, 62))
    # Tails: there are two of them
    if row != DOWN:
        way = {LEFT: 1, RIGHT: -1, UP: 1}[row]
        root = (right - 2 if way > 0 else left + 2) if row != UP else mid + 5
        wag = col == 1
        for curl in (((0, 23), (1, 23), (2, 22), (3, 21), (3, 20), (4, 19), (4, 18)), ((0, 25), (1, 26), (2, 26), (3, 26), (4, 25), (5, 24), (5, 23))):
            for dx, dy in curl:
                under(px, [(root + way * dx, dy + wag), (root + way * dx, dy + 1 + wag)], (34, 28, 34))


def parsee(px, row, col) -> None:
    left, right = span(px, 5, 14)
    mid = (left + right) // 2
    gold, dark = (232, 178, 60), (186, 130, 44)
    for y in range(32):
        for x in range(32):
            r, g, b, a = px[x, y]
            if a < 128 or (r, g, b) == INK:
                continue
            red = r > g * 1.9 and r > b * 1.4
            if y < 14 and red:
                px[x, y] = (*(gold if r > 100 else dark), 255)
            elif 15 < y < 24 and (red or (lum((r, g, b)) > 100 and abs(r - b) < 40)):
                # The jacket
                k = 1 if lum((r, g, b)) > 140 else 0.8
                px[x, y] = (int(150 * k), int(98 * k), int(62 * k), 255)
    if row == DOWN:
        # No doll, but an arm where it sat
        for y in range(16, 26):
            for x in range(mid + 6, 32):
                px[x, y] = (0, 0, 0, 0)
        for i, y in enumerate(range(17, 24)):
            paint(px, [(mid + 6, y)], (150, 98, 62) if i < 4 else (246, 202, 167))
            paint(px, [(mid + 7, y)], INK)
        paint(px, [(mid + 6, 24), (mid + 6, 16)], INK)
        # A sash, and a blue edge to the jacket
        paint(px, [(mid + d, 21) for d in range(-4, 5)], (236, 226, 214))
        paint(px, [(mid, 18), (mid, 19), (mid, 20), (mid + 1, 18), (mid + 1, 19), (mid + 1, 20)], (206, 96, 92))
        paint(px, [(mid - 1, 18), (mid - 1, 19), (mid + 2, 18), (mid + 2, 19)], (70, 92, 160))
    # Eyes
    if row != UP:
        for y in range(11, 16):
            for x in range(left + 3, right - 2):
                if px[x, y][:3] == INK or (px[x, y][3] > 128 and lum(px[x, y]) < 45):
                    near = [px[x + d, y] for d in (-1, 1)]
                    if any(c[3] > 128 and lum(c) > 150 for c in near):
                        px[x, y] = (24, 150, 74, 255) if y > 11 else (12, 62, 36, 255)
    # Ears one could hang a hat on
    skin, shade = (246, 202, 167), (206, 152, 120)
    for s in {DOWN: (-1, 1), UP: (-1, 1), LEFT: (1,), RIGHT: (-1,)}[row]:
        ex = (right if s > 0 else left) if row in (DOWN, UP) else mid + s * 1
        paint(px, [(ex - s, 12), (ex, 12), (ex + s, 11), (ex, 13), (ex - s, 13)], skin)
        paint(px, [(ex - s, 14), (ex + s, 12)], shade)
        paint(px, [(ex + 2 * s, 10), (ex + s, 10), (ex, 11), (ex + 2 * s, 11), (ex + 2 * s, 12), (ex + s, 13), (ex, 14)], INK)


def main() -> None:
    for name, base, draw in (("orin", "komachi", orin), ("parsee", "alice", parsee)):
        src = Image.open(DIR / f"{base}.png").convert("RGBA")
        out = Image.new("RGBA", src.size, (0, 0, 0, 0))
        for row in range(4):
            for col in range(3):
                box = (col * 32, row * 32, col * 32 + 32, row * 32 + 32)
                im = src.crop(box)
                draw(im.load(), row, col)
                out.paste(im, box[:2], im)
        out.save(DIR / f"{name}.png")
        print(f"characters/{name}.png")


if __name__ == "__main__":
    main()
