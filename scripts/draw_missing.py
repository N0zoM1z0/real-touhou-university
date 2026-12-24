#!/usr/bin/env python3
"""Three who had been missing, cut from sheets we have: Komachi from Kosuzu (the bunches), Satori from Akyuu (the bob),
Sumireko from Marisa (the hat)."""

from pathlib import Path

from PIL import Image

DIR = Path(__file__).resolve().parent.parent / "public" / "content" / "sprites" / "characters"


def ramp(colours, l, top):
    """The colour of a ramp, dark to light, for a brightness between 0 and `top`."""
    return colours[max(0, min(len(colours) - 1, int(l / top * len(colours))))]


def lum(c) -> float:
    return c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11


def red(c) -> bool:
    return c[0] > 58 and c[0] > c[1] * 1.9 and c[0] > c[2] * 1.7


def komachi(c, y, x, row):
    l = lum(c)
    if y < 16:
        return ramp([(110, 16, 34), (168, 30, 46), (214, 52, 58), (240, 92, 84)], l, 96) if red(c) else c
    if red(c):
        return ramp([(26, 44, 92), (44, 78, 150), (70, 116, 196), (110, 158, 226)], l, 110)
    if y == 22 and min(c) > 150:
        return (122, 80, 46)
    return c


def satori(c, y, x, row):
    l = lum(c)
    if y < 17 and c[2] > c[1] + 12 and c[2] > 70:
        return ramp([(122, 62, 116), (172, 92, 156), (212, 126, 186), (242, 172, 214)], l - 70, 110)
    # Her flower is a heart, and yellow
    if y < 12 and red((c[0], c[1], c[2])) or (y < 11 and row != 3 and c[0] > c[2] + 60 and c[0] > c[1] + 50):
        return (248, 206, 92)
    if y >= 16 and c[0] > c[1] + 24 and c[1] < 90:
        if l > 62:
            return ramp([(98, 150, 196), (138, 190, 226), (182, 222, 244)], l - 62, 50)
        return ramp([(136, 44, 92), (190, 76, 128), (232, 122, 164)], l - 12, 44)
    return c


def sumireko(c, y, x, row):
    l = lum(c)
    if c[0] > c[2] + 60 and c[1] < c[0] * 0.78:
        return ramp([(66, 36, 24), (108, 62, 38), (146, 90, 54), (178, 118, 74)], l, 170)
    if y >= 16 and 40 < l < 90 and abs(c[0] - c[2]) < 40:
        return (104, 62, 150)
    if y >= 21 and l >= 90 and abs(c[0] - c[2]) < 40:
        return (190, 150, 226) if (x + y) % 3 else (132, 88, 180)
    return c


def extras(name, px, row, step):
    if name == "satori":
        # The third eye, on its cords
        ex, ey = {0: (15, 20), 1: (11, 21), 2: (18, 21), 3: (0, 0)}[row]
        cord = [(ex - 4, ey - 2), (ex - 3, ey - 1), (ex - 2, ey), (ex + 4, ey), (ex + 5, ey - 1), (ex + 6, ey - 2)] if row == 0 else [(ex + 4, ey), (ex + 5, ey - 1)] if row == 1 else [(ex - 2, ey), (ex - 3, ey - 1)]
        if row == 3:
            return
        for x, y in cord:
            if px[x, y][3]:
                px[x, y] = (240, 200, 80, 255)
        for x in range(4):
            for y in range(3):
                px[ex - 1 + x, ey - 1 + y] = (206, 38, 66, 255)
        px[ex, ey] = px[ex + 1, ey] = (255, 236, 236, 255)
    if name == "sumireko" and row < 3:
        # Glasses. She sleeps in them
        eyes = [(x, y) for y in range(11, 17) for x in range(8, 24) if lum(px[x, y]) < 40 and px[x, y][3] and any(lum(px[x + d, y]) > 170 for d in (-1, 1))]
        for x, y in eyes:
            if (x, y + 1) not in eyes:
                for dx in (-1, 0, 1):
                    if px[x + dx, y + 1][3] and lum(px[x + dx, y + 1]) > 120:
                        px[x + dx, y + 1] = (206, 70, 84, 255)


def main() -> None:
    for name, source, paint in (("komachi", "kosuzu", komachi), ("satori", "akyuu", satori), ("sumireko", "marisa", sumireko)):
        src = Image.open(DIR / f"{source}.png").convert("RGBA")
        out = Image.new("RGBA", src.size, (0, 0, 0, 0))
        for row in range(4):
            for col in range(3):
                cell = src.crop((col * 32, row * 32, col * 32 + 32, row * 32 + 32))
                px = cell.load()
                for y in range(32):
                    for x in range(32):
                        r, g, b, a = px[x, y]
                        if a > 128 and lum((r, g, b)) > 14:
                            px[x, y] = (*paint((r, g, b), y, x, row), 255)
                        elif a <= 128:
                            px[x, y] = (0, 0, 0, 0)
                extras(name, px, row, col)
                out.paste(cell, (col * 32, row * 32), cell)
        out.save(DIR / f"{name}.png")
        print(f"characters/{name}.png")


if __name__ == "__main__":
    main()
