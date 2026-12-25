#!/usr/bin/env python3
"""Two who are wanted on the first morning of the year. Okuu, cut from Kaguya: the same long hair, a green bow on it that is
larger than her head, a raven's wings, a cannon for an arm and a red eye on her chest; and once more with her eyes shut,
which is how she is mostly seen. Murasa, cut from Aya: the same black hair under a sailor's cap, a blue collar, white
trousers, and a ladle where the fan was."""

from pathlib import Path

from PIL import Image

DIR = Path(__file__).resolve().parent.parent / "public" / "content" / "sprites" / "characters"
INK = (18, 12, 16)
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


# Half a wing, from the shoulder outwards: for each column, from which row to which.
WING = ((14, 20), (12, 23), (10, 25), (9, 26), (8, 25), (8, 27), (9, 25), (10, 23))


def wing(px, x0, way, dy) -> None:
    cols = [(x0 + way * i, a + dy, b + dy) for i, (a, b) in enumerate(WING)]
    under(px, [(x, y) for x, a, b in cols for y in range(a + 1, b)], (40, 34, 52))
    for i, (x, a, b) in enumerate(cols):
        if i > 1:
            for y in (a + 1, a + 2):
                if px[x, y][:3] == (40, 34, 52):
                    px[x, y] = (84, 76, 108, 255)
        for y in range(a + 5, b, 4):
            if px[x, y][:3] == (40, 34, 52):
                px[x, y] = (62, 54, 82, 255)
    under(px, [(x + d, y) for x, a, b in cols for d, y in ((0, a), (0, b), (way, a + 1), (way, b - 1))], INK)


def cannon(px, x, y) -> None:
    """Hanging down, muzzle at the bottom."""
    paint(px, [(x + i, y + j) for i in range(-1, 6) for j in range(0, 10)], INK)
    for i, c in enumerate(((236, 152, 78), (252, 196, 122), (226, 128, 58), (190, 96, 44), (150, 70, 36))):
        paint(px, [(x + i, y + j) for j in range(1, 9)], c)
    paint(px, [(x + i, y + 3) for i in range(5)], (120, 54, 30))
    paint(px, [(x + i, y + 8) for i in range(1, 4)], (70, 30, 26))


def level(px, x, y, way) -> None:
    """Held out in front, muzzle first."""
    paint(px, [(x + way * i, y + j) for i in range(0, 10) for j in range(-1, 6)], INK)
    for j, c in enumerate(((252, 196, 122), (236, 152, 78), (226, 128, 58), (190, 96, 44), (150, 70, 36))):
        paint(px, [(x + way * i, y + j) for i in range(0, 9)], c)
    paint(px, [(x + way * 5, y + j) for j in range(5)], (120, 54, 30))
    paint(px, [(x + way * 8, y + j) for j in range(1, 4)], (70, 30, 26))


def bow(px, mid, y, row) -> None:
    green, lit, dark = (46, 158, 74), (112, 208, 116), (24, 98, 50)
    lobes = ((5, 1, 1), (4, 0, 3), (3, 0, 4), (2, 1, 4), (1, 2, 3)) if row in (DOWN, UP) else ((4, 0, 2), (3, 0, 4), (2, 1, 4), (1, 2, 3))
    for s in (-1, 1):
        for d, a, b in lobes:
            x = mid + s * d + (1 if s > 0 else 0)
            paint(px, [(x, y + a - 1), (x, y + b + 1), (x + s, y + a), (x + s, y + b)], INK)
    for s in (-1, 1):
        for d, a, b in lobes:
            x = mid + s * d + (1 if s > 0 else 0)
            paint(px, [(x, k) for k in range(y + a, y + b + 1)], green)
            paint(px, [(x, y + a)], lit)
            paint(px, [(x, y + b)], dark)
    paint(px, [(mid, y + 1), (mid + 1, y + 1), (mid, y + 4), (mid + 1, y + 4)], INK)
    paint(px, [(mid, y + 2), (mid + 1, y + 2)], lit)
    paint(px, [(mid, y + 3), (mid + 1, y + 3)], dark)


def okuu(px, row, col, asleep) -> None:
    for y in range(32):
        for x in range(32):
            r, g, b, a = px[x, y]
            if a < 128:
                continue
            if y > 23 and r > g * 1.35 and lum((r, g, b)) < 120 and y < 30:
                k = min(1.0, (r + 12) / 150)
                px[x, y] = (int(40 * k) + 8, int(118 * k) + 14, int(62 * k) + 10, 255)
            elif r > g * 2.4 and r > 70 and y > 16:
                k = min(1.0, r / 150)
                px[x, y] = (int(40 * k) + 8, int(118 * k) + 14, int(62 * k) + 10, 255)
            elif b >= g + 6 and r > 90 and r > b - 20 and y > 13:
                k = min(1.0, r / 236)
                px[x, y] = (int(236 * k) + 16, int(236 * k) + 16, int(246 * k) + 9, 255)
            elif b > r + 6 and lum((r, g, b)) < 60:
                px[x, y] = (54, 34, 42, 255) if lum((r, g, b)) < 34 else (96, 66, 72, 255)
            elif 34 < lum((r, g, b)) < 66 and abs(r - b) < 14 and y < 16 and row == UP:
                px[x, y] = (96, 66, 72, 255)
    left, right = span(px, 4, 14)
    mid = (left + right) // 2
    top = min(y for y in range(12) for x in range(32) if px[x, y][3] > 128)
    if asleep:
        skin = lambda c: c[0] > 150 and c[1] > 110 and c[2] > 90
        for y in range(top + 7, top + 12):
            for x in range(mid - 3, mid + 5):
                c = px[x, y]
                if lum(c) < 100 and (sum(skin(px[x + d, y]) for d in (-2, -1, 1, 2)) >= 2 or (skin(px[x, y - 1]) and skin(px[x, y + 1]))):
                    px[x, y] = (244, 206, 174, 255)
        for e in (mid - 3, mid + 2):
            paint(px, [(e, top + 9), (e + 1, top + 10), (e + 2, top + 9)], (70, 40, 46))
        paint(px, [(mid, top + 12), (mid + 1, top + 12)], (150, 60, 62))
    flap = (1, 0, 1)[col]
    if row in (DOWN, UP):
        wing(px, mid - 6, -1, flap)
        wing(px, mid + 7, 1, flap)
    else:
        wing(px, (right - 3) if row == LEFT else (left + 3), 1 if row == LEFT else -1, flap)
    if row == DOWN:
        # The eye that is not hers
        paint(px, [(mid + i, y) for i in range(-1, 3) for y in (18, 21)] + [(mid + i, y) for i in (-2, 3) for y in (19, 20)], INK)
        paint(px, [(mid + i, y) for i in range(-1, 3) for y in (19, 20)], (226, 34, 44))
        paint(px, [(mid, 19), (mid + 1, 19), (mid, 20), (mid + 1, 20)], (120, 10, 26))
        paint(px, [(mid, 19)], (255, 214, 120))
        cannon(px, mid - 9, 17 + flap)
    elif row == UP:
        cannon(px, mid + 6, 17 + flap)
    else:
        level(px, mid - 1 if row == LEFT else mid + 1, 19, -1 if row == LEFT else 1)
    bow(px, mid, max(1, top - 2), row)


def murasa(px, row, col) -> None:
    dark = [(x, y) for y in range(7, 16) for x in range(32) if px[x, y][3] > 128 and lum(px[x, y]) < 60]
    left, right = min(x for x, _ in dark), max(x for x, _ in dark)
    mid = (left + right) // 2
    # What was the fan, and what it is now
    fan = [(x, y) for y in range(17, 31) for x in range(32) if px[x, y][3] > 128 and px[x, y][0] > 100 and px[x, y][0] > px[x, y][1] * 2.4]
    hold = None
    if fan:
        fx, fy = (round(sum(p[i] for p in fan) / len(fan)) for i in (0, 1))
        for y in range(fy - 4, min(32, fy + 5)):
            for x in range(fx - 4, fx + 5):
                near = abs(x - mid) < 7
                if 0 <= x < 32 and not near:
                    px[x, y] = (0, 0, 0, 0)
        hold = (fx, fy)
    # The brim of the old one
    base = max(y for y in range(10) for x in range(32) if px[x, y][3] > 128 and px[x, y][0] > 60 and px[x, y][0] > px[x, y][1] * 1.7)
    for y in range(base + 1):
        for x in range(32):
            px[x, y] = (0, 0, 0, 0)
    for x in range(left, right + 1):
        if px[x, base + 2][3] > 128 and not px[x, base + 1][3]:
            px[x, base + 1] = (*INK, 255)
    # A little green about the hair, as of the deep
    for y in range(base + 1, 17):
        for x in range(32):
            c = px[x, y]
            if c[3] > 128 and 30 < lum(c) < 62 and max(c[:3]) - min(c[:3]) < 16:
                px[x, y] = (54, 72, 78, 255)
    # The trousers
    for y in range(22, 28):
        for x in range(mid - 6, mid + 8):
            c = px[x, y] if x < 32 else (0, 0, 0, 0)
            if c[3] > 128 and lum(c) < 45 and all(px[x + i, y + j][3] > 128 for i, j in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                px[x, y] = ((236, 242, 248) if (x - mid) % 4 else (176, 190, 214)) + (255,)
    for x in range(32):
        ys = [y for y in range(22, 28) if px[x, y][:3] in ((236, 242, 248), (176, 190, 214))]
        if ys:
            px[x, max(ys)] = (62, 128, 176, 255)
    # Collar and scarf
    blue, teal = (40, 92, 148), (84, 158, 196)
    ys = 18
    if row == DOWN:
        paint(px, [(mid - 3, ys), (mid - 2, ys), (mid + 3, ys), (mid + 4, ys), (mid - 3, ys + 1), (mid - 2, ys + 1), (mid - 1, ys + 1), (mid + 2, ys + 1), (mid + 3, ys + 1), (mid + 4, ys + 1)], blue)
        paint(px, [(mid - 4, ys + 1), (mid + 5, ys + 1)], teal)
        paint(px, [(mid, ys + 1), (mid + 1, ys + 1), (mid, ys + 2), (mid + 1, ys + 2), (mid - 1, ys + 3), (mid + 2, ys + 3)], (214, 44, 52))
        paint(px, [(mid, ys + 3), (mid + 1, ys + 3)], (150, 22, 36))
    elif row == UP:
        paint(px, [(mid + i, ys + j) for i in range(-4, 6) for j in range(0, 3)], blue)
        paint(px, [(mid + i, ys + 3) for i in range(-3, 5)], teal)
    else:
        s = -1 if row == LEFT else 1
        paint(px, [(mid - s * i, ys + j) for i in range(-1, 3) for j in range(0, 2)], blue)
        paint(px, [(mid + s * 2, ys + 1), (mid + s * 2, ys + 2)], (214, 44, 52))
    # The cap, a little on one side
    y0, cx = base - 3, mid + (0 if row in (DOWN, UP) else (1 if row == LEFT else -1))
    rows = ((4, -1), (5, 0), (6, 1), (6, 2), (5, 3))
    paint(px, [(cx + i, y0 + j + d) for w, j in rows for i in range(-w - 1, w + 3) for d in (0,)] + [(cx + i, y0 - 2) for i in range(-4, 6)], INK)
    for w, j in rows[:4]:
        paint(px, [(cx + i, y0 + j) for i in range(-w, w + 2)], (250, 252, 255) if j < 2 else (206, 218, 234))
    paint(px, [(cx + i, y0 + 3) for i in range(-5, 7)], blue)
    paint(px, [(cx + i, y0 + 4) for i in range(-5, 7)], INK)
    if row == DOWN:
        paint(px, [(cx, y0 + 1), (cx + 1, y0 + 1), (cx, y0 + 2), (cx + 1, y0 + 2)], (246, 196, 70))
        paint(px, [(cx - 1, y0 + 2), (cx + 2, y0 + 2)], (246, 196, 70))
    # The ladle, by the end of its handle
    if hold:
        s = 1 if hold[0] > mid else -1
        for y in range(23, 31):
            for x in range(32):
                if (x - mid) * s > 5 and (px[x, y][0] > px[x, y][1] + 40 or y > 24):
                    px[x, y] = (0, 0, 0, 0)
        grip = [(mid + s * i, y) for i, y in ((6, 24), (7, 23), (8, 23), (9, 22))]
        under(px, [(x, y + d) for x, y in grip for d in (-1, 1)], INK)
        paint(px, grip, (176, 120, 68))
        cx, cy = mid + s * 11, 19
        paint(px, [(cx + i, cy + j) for i in range(-2, 3) for j in range(-1, 4)], INK)
        paint(px, [(cx + i, cy) for i in range(-1, 2)], (92, 54, 30))
        paint(px, [(cx + i, cy + 1) for i in range(-1, 2)], (232, 184, 120))
        paint(px, [(cx + i, cy + 2) for i in range(-1, 2)], (198, 140, 82))


def main() -> None:
    for name, base, draw in (("okuu", "kaguya", lambda p, r, c: okuu(p, r, c, False)), ("okuu_asleep", "kaguya", lambda p, r, c: okuu(p, r, c, True)), ("murasa", "aya", murasa)):
        src = Image.open(DIR / f"{base}.png").convert("RGBA")
        out = Image.new("RGBA", src.size, (0, 0, 0, 0))
        for row in range(4):
            for col in range(3):
                box = (col * 32, row * 32, col * 32 + 32, row * 32 + 32)
                # She does not turn round in her sleep
                seen = DOWN if name == "okuu_asleep" else row
                im = src.crop((box[0], seen * 32, box[2], seen * 32 + 32))
                draw(im.load(), seen, col)
                out.paste(im, box[:2], im)
        out.save(DIR / f"{name}.png")
        print(f"characters/{name}.png")


if __name__ == "__main__":
    main()
