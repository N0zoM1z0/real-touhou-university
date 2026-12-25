#!/usr/bin/env python3
"""The Prismriver sisters, cut from the same cloth as Satori (characters/satori.png) like Yuuka: three poltergeists in the same
dress in three colours, each with a pointed hat, and each with something different on the end of it."""

from pathlib import Path

from PIL import Image

DIR = Path(__file__).resolve().parent.parent / "public" / "content" / "sprites" / "characters"
LINE = (20, 16, 24)
# Hair, dress, hat, and the thing on top
SISTERS = {
    "lunasa": (((128, 92, 40), (190, 146, 64), (228, 190, 96), (250, 226, 150)), ((24, 22, 30), (44, 40, 54), (70, 64, 84)), (238, 200, 70), "moon"),
    "merlin": (((96, 130, 180), (136, 176, 220), (178, 214, 244), (222, 240, 255)), ((196, 150, 176), (240, 190, 212), (255, 226, 236)), (120, 170, 240), "sun"),
    "lyrica": (((84, 52, 34), (124, 80, 48), (160, 110, 66), (204, 156, 102)), ((112, 20, 28), (176, 36, 42), (216, 74, 66)), (90, 200, 120), "star"),
}
TOPS = {"moon": (".aa", "aa.", ".aa"), "sun": ("a.a", ".a.", "a.a"), "star": (".a.", "aaa", ".a.")}


def lum(c) -> float:
    return c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11


def cell(src: Image.Image, row: int, who: str) -> Image.Image:
    hair, dress, gem, top_of = SISTERS[who]
    px = src.load()
    out = Image.new("RGBA", (32, 32), (0, 0, 0, 0))
    np = out.load()
    solid = [(x, y) for y in range(32) for x in range(32) if px[x, y][3] >= 128]
    top, feet = min(y for _, y in solid), max(y for _, y in solid)
    chin = top + 15
    head = [x for x, y in solid if y < chin]
    mid = round(sum(head) / len(head))
    # Two rows lower, to make room for the hat
    for x, y in solid:
        r, g, b, _ = px[x, y]
        l = lum((r, g, b))
        skin = r > 215 and g > 165 and b > 130 and r - b > 28 and g > b + 8
        edge = any(not (0 <= q[0] < 32 and 0 <= q[1] < 32) or px[q][3] < 128 for q in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)))
        around = sum(px[q][0] > 215 and px[q][1] > 150 and px[q][0] - px[q][2] > 28 for q in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)) if 0 <= q[0] < 32 and 0 <= q[1] < 32)
        if skin:
            c = (r, g, b)
        elif y < chin and not edge and y >= top + 6 and l >= 48 and around >= 2 and abs(x - mid) < 7:
            c = (240, 190, 160)
        elif y < top + 9 and not edge and (l < 92 or (r > 200 and b < 130)) and not (row == 0 and y > top + 6):
            c = hair[2]
        elif l < 48:
            c = LINE if edge or y >= top + 6 else hair[0]
        elif y < chin:
            c = hair[0 if l < 92 else 1 if l < 138 else 2 if l < 176 else 3]
        elif y >= feet - 3:
            c = LINE if edge else (240, 240, 246)
        else:
            c = dress[0 if l < 96 else 1 if l < 160 else 2]
            if not edge and y == feet - 5:
                c = (246, 240, 236)
        np[x, y] = (*c, 255)
    # A pointed hat, a little to one side
    for i in range(7):
        w = 6 - i * 0.85
        y = top + 5 - i
        for x in range(round(mid - w), round(mid + w) + 1):
            if 0 <= y < 32:
                e = x in (round(mid - w), round(mid + w))
                np[x, y] = (*(LINE if e else (250, 246, 240) if i == 0 else dress[1 if x < mid + 1 else 0]), 255)
    for dy, r in enumerate(TOPS[top_of]):
        for dx, ch in enumerate(r):
            y = top - 6 + dy
            if ch == "a" and 0 <= y < 32:
                np[mid - 1 + dx, y] = (*gem, 255)
    return out


def main() -> None:
    src = Image.open(DIR / "satori.png").convert("RGBA")
    for who in SISTERS:
        out = Image.new("RGBA", src.size, (0, 0, 0, 0))
        for row in range(4):
            for col in range(3):
                # They float, so the feet may as well be lower
                box = (col * 32, row * 32, col * 32 + 32, row * 32 + 32)
                low = Image.new("RGBA", (32, 32), (0, 0, 0, 0))
                low.paste(src.crop((box[0], box[1], box[2], box[3] - 1)), (0, 1))
                new = cell(low, row, who)
                out.paste(new, box[:2], new)
        out.save(DIR / f"{who}.png")
        print(f"characters/{who}.png")


if __name__ == "__main__":
    main()
