#!/usr/bin/env python3
"""Seija, cut from Aya: the same black hair, with a white and a red streak in it, two small horns instead of the hat, arrows
that point the wrong way on her skirt, and a mallet that is not hers instead of the fan."""

from pathlib import Path

from PIL import Image

DIR = Path(__file__).resolve().parent.parent / "public" / "content" / "sprites" / "characters"
INK = (24, 16, 22, 255)


def lum(c) -> float:
    return c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11


def cell(px, row):
    dark = [(x, y) for y in range(4, 16) for x in range(32) if px[x, y][3] > 128 and 12 < lum(px[x, y]) < 75]
    left, right = min(x for x, _ in dark), max(x for x, _ in dark)
    mid = (left + right) // 2
    # The hat goes, and the hair closes over it
    brim = max(y for y in range(10) for x in range(32) if px[x, y][3] > 128 and px[x, y][0] > 60 and px[x, y][0] > px[x, y][1] * 1.7)
    for y in range(brim + 1):
        for x in range(32):
            px[x, y] = (0, 0, 0, 0)
    for x in range(32):
        if px[x, brim + 1][3] > 128:
            px[x, brim] = INK
    for x in range(mid - 4, mid + 5):
        r, g, b, a = px[x, brim + 1]
        if a > 128 and lum((r, g, b)) > 90:
            px[x, brim + 1] = (44, 40, 50, 255)
    top = brim
    # Horns
    for x, d in ((mid - 3, -1), (mid + 4, 1)) if row in (0, 3) else ((mid - 1, -1), (mid + 3, 1)):
        for dx, y, c in ((0, top, (238, 216, 192)), (0, top - 1, (238, 216, 192)), (d, top - 2, (214, 84, 78))):
            px[x + dx, y] = (*c, 255)
        for dx, y in ((d, top - 1), (-d, top - 1), (0, top - 2), (2 * d, top - 2), (d, top - 3)):
            if not px[x + dx, y][3]:
                px[x + dx, y] = INK
    # A streak of white and a streak of red
    for y in range(top + 1, 12 if row != 3 else 15):
        for x, c in ((mid - 3, (240, 238, 246)), (mid - 2, (206, 202, 220)), (mid + 1, (210, 44, 62)), (mid + 2, (160, 28, 46))):
            if px[x, y][3] and lum(px[x, y]) < 80:
                px[x, y] = (*c, 255)
    # What was the fan
    fan = [(x, y) for y in range(15, 27) for x in range(32) if px[x, y][3] > 128 and px[x, y][0] > 90 and px[x, y][0] > px[x, y][1] * 2.2]
    if fan:
        fx, fy = (sum(p[i] for p in fan) / len(fan) for i in (0, 1))
        for y in range(15, 32):
            for x in range(32):
                if px[x, y][3] > 128 and lum(px[x, y]) > 30 and abs(x - fx) < 3 and abs(y - fy) < 2.6:
                    px[x, y] = ((252, 212, 92) if y < fy else (214, 152, 40)) + (255,)
    # The skirt: arrows, and none of them points the way one would think
    for y in range(20, 28):
        for x in range(32):
            if abs(x - mid) < 7 and px[x, y][3] > 128 and 14 < lum(px[x, y]) < 60:
                px[x, y] = ((214, 50, 64) if (x + abs(y - 23)) % 4 == 0 else (244, 240, 236)) + (255,)


def main() -> None:
    src = Image.open(DIR / "aya.png").convert("RGBA")
    out = Image.new("RGBA", src.size, (0, 0, 0, 0))
    for row in range(4):
        for col in range(3):
            box = (col * 32, row * 32, col * 32 + 32, row * 32 + 32)
            im = src.crop(box)
            cell(im.load(), row)
            out.paste(im, box[:2], im)
    out.save(DIR / "seija.png")
    print("characters/seija.png")


if __name__ == "__main__":
    main()
