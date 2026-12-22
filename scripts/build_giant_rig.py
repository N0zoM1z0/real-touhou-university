"""Takes the Hisoutensoku statue apart so that it can walk (`src/client/giant.ts`).

Reads  public/content/sprites/touhou/hisoutensoku_statue.png
Writes public/content/sprites/touhou/hisoutensoku_rig.png and src/client/giant_rig.ts

Limbs are cut from the front view and moved by whole pixels only. The view to the left is the same paint on a drum,
looked at from the side.
"""
import math
import random
from pathlib import Path

from PIL import Image, ImageDraw, ImageOps

ROOT = Path(__file__).resolve().parent.parent
ART = ROOT / "public/content/sprites/touhou"
im = Image.open(ART / "hisoutensoku_statue.png").convert("RGBA")
W, H = im.size
CLEAR = (0, 0, 0, 0)


def mirror(poly):
    return [(97 - x, y) for x, y in poly]


# Outlines on the left of the picture; the right side is the same shape mirrored
HEAD = [(33, 2), (64, 2), (65, 18), (64, 24), (60, 29), (54, 33), (43, 33), (37, 29), (33, 24), (32, 18)]
UPPER = [(5, 19), (18, 17), (25, 18), (27, 22), (26, 39), (23, 43), (23, 54), (8, 54), (8, 42), (5, 38)]
FORE = [(2, 47), (9, 47), (10, 52), (20, 52), (22, 47), (25, 47), (25, 70), (22, 85), (4, 85), (2, 70)]
CUFF = [(9, 40), (22, 40), (22, 51), (9, 51)]
CHEST = [(22, 0), (75, 0), (75, 45), (66, 58), (66, 62), (31, 62), (31, 58), (22, 45)]
HIPS = [(30, 56), (67, 56), (67, 66), (62, 69), (56, 74), (41, 74), (35, 69), (30, 66)]
THIGH = [(28, 64), (42, 68), (42, 80), (41, 84), (40, 88), (27, 88), (27, 76), (29, 74)]
SHIN = [(25, 84), (44, 84), (45, 98), (45, 103), (36, 113), (20, 113), (20, 104), (24, 97)]


def bright(p):
    return (p[0] * 3 + p[1] * 6 + p[2]) / 10


def cut(poly, skip=()):
    m = Image.new("L", (W, H), 0)
    ImageDraw.Draw(m).polygon(poly, fill=255)
    for s in skip:
        ImageDraw.Draw(m).polygon(s, fill=0)
    o = Image.new("RGBA", (W, H))
    o.paste(im, (0, 0), m)
    o.putalpha(o.getchannel("A").point(lambda v: 255 if v > 110 else 0))
    return o


def at(px, x, y):
    return px[x, y] if 0 <= x < W and 0 <= y < H else CLEAR


NEXT = ((1, 0), (-1, 0), (0, 1), (0, -1))


def peel(o):
    """Paving stones that came away with a boot."""
    px = o.load()

    def stone(p):
        hi, lo = max(p[:3]), min(p[:3])
        return p[3] > 0 and bright(p) > 58 and (hi - lo) / max(1, hi) < 0.34 and p[0] >= p[1] >= p[2] - 4

    todo = [(x, y) for x in range(W) for y in range(H) if px[x, y][3] and any(at(px, x + a, y + b)[3] == 0 for a, b in NEXT)]
    seen = set()
    while todo:
        x, y = todo.pop()
        if (x, y) in seen or not (0 <= x < W and 0 <= y < H) or not stone(px[x, y]):
            continue
        seen.add((x, y))
        todo += [(x + a, y + b) for a, b in NEXT]
    for q in seen:
        px[q] = CLEAR
    return o


def rim(o):
    """A dark line all the way round."""
    n = o.copy()
    a, b = o.load(), n.load()
    for x in range(W):
        for y in range(H):
            if a[x, y][3] and bright(a[x, y]) > 50 and any(at(a, x + i, y + j)[3] == 0 for i, j in NEXT):
                b[x, y] = tuple(int(c * 0.34) for c in a[x, y][:3]) + (255,)
    return n


def turn(o, deg, squash):
    box = o.getbbox()
    cx = (box[0] + box[2] - 1) / 2
    n = Image.new("RGBA", o.size)
    a, b = o.load(), n.load()
    th = math.radians(deg)
    for y in range(box[1], box[3]):
        xs = [x for x in range(box[0], box[2]) if a[x, y][3]]
        if not xs:
            continue
        r = max(cx - xs[0], xs[-1] - cx) + 0.5
        for x in range(int(cx - r * squash), int(cx + r * squash) + 2):
            s = (x - cx) / (r * squash)
            if abs(s) > 1:
                continue
            # Round the back it is the same plate as at the edge
            u = max(-0.86, min(0.86, math.sin(min(math.pi / 2, math.asin(s) + th))))
            q = a[max(xs[0], min(xs[-1], round(cx + u * r))), y]
            b[x, y] = q if q[3] else a[xs[-1] if u > 0 else xs[0], y]
    return n


def shade(o, k):
    n = o.copy()
    b = n.load()
    for x in range(o.width):
        for y in range(o.height):
            if b[x, y][3]:
                b[x, y] = tuple(int(c * k) for c in b[x, y][:3]) + (255,)
    return n


def hollow(o):
    """What the head was in front of."""
    b = o.load()
    for y in range(20, 38):
        xs = [x for x in range(W) if b[x, y][3]]
        for x in range(xs[0], xs[-1]) if xs else ():
            if b[x, y][3] == 0:
                b[x, y] = (38, 28, 40, 255)
    return o


def shifted(o, dx, dy=0):
    n = Image.new("RGBA", o.size)
    n.paste(o, (dx, dy))
    return n


up_l, up_r = cut(UPPER), cut(mirror(UPPER))
parts = {
    "head": cut(HEAD),
    "chest": hollow(cut(CHEST, [HEAD, UPPER, mirror(UPPER)])),
    "hips": cut(HIPS),
    "upL": up_l,
    "upR": up_r,
    "foreL": cut(FORE, [CUFF]),
    "foreR": cut(mirror(FORE), [mirror(CUFF)]),
    "thighL": cut(THIGH),
    "thighR": cut(mirror(THIGH)),
    "shinL": peel(cut(SHIN)),
    "shinR": peel(cut(mirror(SHIN))),
}

# ── Turned to the left ──
TURN = 34
parts["sHead"] = rim(turn(parts["head"], TURN, 0.99))
chest = cut(CHEST, [HEAD, UPPER, mirror(UPPER)])
pipes = chest.crop((0, 0, W, 20))
chest.paste(CLEAR, (0, 0, W, 20))
side = Image.new("RGBA", (W, H))
side.alpha_composite(shade(pipes.crop((20, 0, 33, 20)), 0.8), (24, 1))
side.alpha_composite(rim(turn(hollow(chest), TURN, 0.86)))
side.alpha_composite(pipes.crop((65, 0, 78, 20)), (61, 0))
parts["sChest"] = side
parts["sHips"] = rim(turn(parts["hips"], TURN, 0.88))
# Both boots point the same way, and the far limbs are in shadow
for near, far, src in (("sThigh", "sThighFar", "thighL"), ("sShin", "sShinFar", "shinL")):
    parts[near] = parts[src].copy()
    parts[far] = shade(parts[src], 0.72)
parts["sUpFar"] = shade(up_l, 0.72)
parts["sForeFar"] = shade(parts["foreL"], 0.72)

# ── The plinth with nobody on it ──
plinth = im.copy()
plinth.putalpha(plinth.getchannel("A").point(lambda v: 255 if v > 110 else 0))
px, src = plinth.load(), im.load()
random.seed(3)
for y in range(0, 116):
    for x in range(W):
        if y < 87:
            px[x, y] = CLEAR
        elif 20 <= x < 79:
            q = src[18 if x % 2 else 19, y] if y >= 91 else src[15 if x % 2 else 16, min(y, 90)]
            j = random.choice((0, 0, 0, -4, 3))
            px[x, y] = tuple(max(0, min(255, c + j)) for c in q[:3]) + (255,)
for x0, y0, w in ((36, 96, 9), (52, 104, 7), (30, 110, 6)):  # scuffs where it stood
    for x in range(x0, x0 + w):
        px[x, y0] = tuple(int(c * 0.86) for c in px[x, y0][:3]) + (255,)
parts["plinth"] = plinth

# ── The small print ──
GLYPHS = {
    "M": "10001 11011 10101 10001 10001", "O": "0110 1001 1001 1001 0110", "R": "1110 1001 1110 1010 1001", "I": "1 1 1 1 1",
    "Y": "101 101 010 010 010", "A": "0110 1001 1111 1001 1001", "S": "0111 1000 0110 0001 1110", "H": "1001 1001 1111 1001 1001",
    "N": "1001 1101 1011 1001 1001", "E": "111 100 110 100 111", "F": "111 100 110 100 100", "T": "111 010 010 010 010",
    "1": "01 11 01 01 01", "0": "010 101 101 101 010", "%": "101 001 010 100 101", " ": "00 00 00 00 00",
}


def write(draw, text, cx, y, col):
    width = sum(len(GLYPHS[c].split()[0]) + 1 for c in text) - 1
    x = round(cx - width / 2)
    for c in text:
        rows = GLYPHS[c].split()
        for j, row in enumerate(rows):
            for i, v in enumerate(row):
                if v == "1":
                    draw.point((x + i, y + j), fill=col)
        x += len(rows[0]) + 1


banner = Image.new("RGBA", (W, 26))
d = ImageDraw.Draw(banner)
d.rectangle((8, 1, 89, 22), fill="#3a2430")
d.rectangle((9, 2, 88, 21), fill="#f6ecd2")
d.rectangle((9, 19, 88, 21), fill="#e4d3ad")
d.line((9, 3, 88, 3), fill="#3b8f7e")
d.line((9, 18, 88, 18), fill="#3b8f7e")
for x in range(12, 88, 8):
    d.point([(x, 22), (x + 1, 22), (x, 23)], fill="#3a2430")
write(d, "MORIYA SHRINE", 49, 5, "#2f7a5f")
write(d, "FAITH 10% OFF", 49, 12, "#c0362c")
parts["banner"] = banner

plaster = Image.new("RGBA", (W, 9))
d = ImageDraw.Draw(plaster)
d.rectangle((1, 2, 11, 6), fill="#6b4630")
d.rectangle((2, 2, 10, 5), fill="#f0c79c")
d.rectangle((5, 2, 7, 5), fill="#fde7cc")
d.point([(3, 3), (9, 3), (3, 5), (9, 5)], fill="#c99868")
parts["plaster"] = plaster

# ── Pack ──
sheet_w = 256
x = y = row = 0
rects = {}
sheet = Image.new("RGBA", (sheet_w, 512))
for name, o in sorted(parts.items(), key=lambda kv: -(kv[1].getbbox()[3] - kv[1].getbbox()[1])):
    b = o.getbbox()
    w, h = b[2] - b[0], b[3] - b[1]
    if x + w > sheet_w:
        x, y, row = 0, y + row + 1, 0
    sheet.paste(o.crop(b), (x, y))
    rects[name] = (x, y, w, h, b[0], b[1])
    x += w + 1
    row = max(row, h)
sheet = sheet.crop((0, 0, sheet_w, y + row))
sheet.save(ART / "hisoutensoku_rig.png", optimize=True)
lines = [f"  {k}: [{', '.join(map(str, v))}]," for k, v in rects.items()]
(ROOT / "src/client/giant_rig.ts").write_text(
    "/** Made by `scripts/build_giant_rig.py`: where each part is on the sheet, and where it goes on the statue. */\n"
    "export type Part = readonly [sx: number, sy: number, w: number, h: number, x: number, y: number];\n"
    f"export const RIG_W = {W};\nexport const RIG_H = {H};\nexport const RIG = {{\n" + "\n".join(lines) + "\n} as const satisfies Record<string, Part>;\n"
)
print(sheet.size, len(parts), "parts")
