#!/usr/bin/env python3
"""
Generate 28 crisp 16-bit SNES/GBA RPG 3x4 (96x128, 32x32/frame) Touhou character
sprite sheets for Real Touhou University.

Row order (matches src/shared/protocol.ts Dir enum):
  Row 0: Down  (facing camera)
  Row 1: Left  (facing left)
  Row 2: Right (facing right)
  Row 3: Up    (facing away)

Column order:
  Col 0: Left stride
  Col 1: Standing idle
  Col 2: Right stride

Also outputs a contact sheet preview at assets_raw/characters_qa.png for visual QA.
"""

from dataclasses import dataclass, field
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "content" / "sprites" / "characters"
QA_OUT = ROOT / "assets_raw" / "characters_qa.png"

OUTLINE = (42, 24, 18, 255)
SKIN = (255, 224, 196, 255)
SKIN_SHADE = (232, 188, 158, 255)
BLUSH = (246, 152, 156, 255)
WHITE = (248, 246, 242, 255)
WHITE_SHADE = (212, 208, 204, 255)
SHOE_DARK = (56, 40, 38, 255)
GOLD = (244, 204, 86, 255)
GOLD_SHADE = (196, 148, 46, 255)


def rgb(hex_str: str) -> tuple[int, int, int, int]:
    h = hex_str.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), 255)


def shade(c: tuple[int, int, int, int], factor: float) -> tuple[int, int, int, int]:
    return (
        max(0, min(255, int(c[0] * factor))),
        max(0, min(255, int(c[1] * factor))),
        max(0, min(255, int(c[2] * factor))),
        255,
    )


@dataclass
class TouhouChar:
    id: str
    name: str
    hair: str
    eye: str
    top: str
    skirt: str
    accent: str
    hair_style: str = "long"       # long | bob | twin | braid | short | hime
    hat: str = "none"              # none | reimu_bow | witch_hat | mob_cap | keine_hat | eirin_cap | kappa_cap | tokin | maid | ribbon | frog_hat | beret | koishi_hat | hairband | fan_cap
    hat_color: str = "#ffffff"
    hat_trim: str = "#d63838"
    wings: str = "none"            # none | bat | flandre | ice | crow | sparrow
    ears: str = "none"             # none | rabbit | fox | cat
    accessory: str = "none"        # none | apron | tabard | tie | suspenders | glasses | myon | backpack | gohei | scarf
    shoes: str = "#3c2824"


ROSTER: list[TouhouChar] = [
    # --- 8 Core Faculty (canonical Touhou University) ---
    TouhouChar("reimu", "Reimu Hakurei", "#2c2224", "#7c2020", "#c82c2c", "#c82c2c", "#f4c848",
               hair_style="long", hat="reimu_bow", hat_color="#d63030", hat_trim="#f8f4ee", accessory="gohei"),
    TouhouChar("marisa", "Marisa Kirisame", "#ebd062", "#c49428", "#2c2c34", "#282830", "#f8f4ee",
               hair_style="braid", hat="witch_hat", hat_color="#2a2834", hat_trim="#f4f0e8", accessory="apron"),
    TouhouChar("yukari", "Yukari Yakumo", "#f2dc7e", "#7c4aa8", "#ece8f4", "#6e469c", "#d63c48",
               hair_style="long", hat="mob_cap", hat_color="#f6f2f8", hat_trim="#d43c4c", accessory="tabard"),
    TouhouChar("keine", "Keine Kamishirasawa", "#a8c2d8", "#3a6088", "#345c94", "#2a4878", "#d83c44",
               hair_style="long", hat="keine_hat", hat_color="#38649c", hat_trim="#d83c44", accessory="tie"),
    TouhouChar("patchouli", "Patchouli Knowledge", "#9c72b8", "#78489c", "#e8b4cc", "#d898b8", "#f4d87c",
               hair_style="long", hat="mob_cap", hat_color="#f0c8dc", hat_trim="#8e5cb0", accessory="none"),
    TouhouChar("eirin", "Eirin Yagokoro", "#d0d8e6", "#446494", "#c43844", "#2e4c86", "#f4d878",
               hair_style="braid", hat="eirin_cap", hat_color="#f4f4f8", hat_trim="#c43844", accessory="tie"),
    TouhouChar("nitori", "Nitori Kawashiro", "#4c88c4", "#326498", "#3c7cb8", "#2d6096", "#4ca868",
               hair_style="twin", hat="kappa_cap", hat_color="#489858", hat_trim="#e8dc68", accessory="backpack"),
    TouhouChar("aya", "Aya Shameimaru", "#2a2830", "#8c2828", "#f4f2ee", "#2c2c34", "#d43434",
               hair_style="short", hat="tokin", hat_color="#d63232", hat_trim="#2a2830", wings="crow", accessory="tie"),

    # --- 20 Beloved Campus Staff, Scholars & Students ---
    TouhouChar("sakuya", "Sakuya Izayoi", "#c8d0dc", "#4e6a8e", "#3a64a6", "#2c4f8a", "#48a468",
               hair_style="bob", hat="maid", hat_color="#f8f8fc", hat_trim="#449864", accessory="apron"),
    TouhouChar("remilia", "Remilia Scarlet", "#a4c8e8", "#c82838", "#f2ccd6", "#e4a8b8", "#c82c3c",
               hair_style="bob", hat="mob_cap", hat_color="#f6dce2", hat_trim="#cc2c3c", wings="bat", accessory="tie"),
    TouhouChar("flandre", "Flandre Scarlet", "#f0d46c", "#c82c38", "#d4343c", "#b8242e", "#f4d458",
               hair_style="braid", hat="mob_cap", hat_color="#f8f2ee", hat_trim="#d4343c", wings="flandre", accessory="tie"),
    TouhouChar("cirno", "Cirno", "#68b8ec", "#2c78c8", "#3e86d4", "#2c6cb8", "#d83848",
               hair_style="short", hat="ribbon", hat_color="#58b0f0", hat_trim="#f4f8ff", wings="ice", accessory="tie"),
    TouhouChar("alice", "Alice Margatroid", "#f0d66c", "#3e76b8", "#3c6eb4", "#325c9c", "#d63844",
               hair_style="bob", hat="hairband", hat_color="#d63844", hat_trim="#f8f4ee", accessory="apron"),
    TouhouChar("youmu", "Youmu Konpaku", "#dce2ea", "#4a7a64", "#2c7864", "#245c4c", "#282830",
               hair_style="bob", hat="ribbon", hat_color="#2a2832", hat_trim="#f4f6f8", accessory="myon"),
    TouhouChar("yuyuko", "Yuyuko Saigyouji", "#f0a4bc", "#c46888", "#8cb8dc", "#6c9ac4", "#f4d4e0",
               hair_style="bob", hat="fan_cap", hat_color="#98c4e4", hat_trim="#f8e8f0", accessory="none"),
    TouhouChar("reisen", "Reisen U. Inaba", "#b692cc", "#c83038", "#2a2c3c", "#98384c", "#d63838",
               hair_style="long", hat="none", ears="rabbit", accessory="tie"),
    TouhouChar("kaguya", "Kaguya Houraisan", "#24222a", "#4c385c", "#f0a8b8", "#b42c38", "#f4d478",
               hair_style="hime", hat="none", accessory="none"),
    TouhouChar("mokou", "Fujiwara no Mokou", "#e4e6ec", "#c83434", "#f6f4f0", "#c42e34", "#d63030",
               hair_style="long", hat="ribbon", hat_color="#d63030", hat_trim="#f8f4ee", accessory="suspenders"),
    TouhouChar("sanae", "Sanae Kochiya", "#6ec488", "#3c8c58", "#f6f8fa", "#2c6cc4", "#58b068",
               hair_style="long", hat="hairband", hat_color="#54a864", hat_trim="#f4f8fa", accessory="tie"),
    TouhouChar("suwako", "Suwako Moriya", "#ecd268", "#488c58", "#7c54a8", "#623e8c", "#f4f2ee",
               hair_style="bob", hat="frog_hat", hat_color="#d8c094", hat_trim="#529c52", accessory="none"),
    TouhouChar("akyuu", "Hieda no Akyuu", "#78629c", "#584478", "#d45448", "#88343c", "#f4d884",
               hair_style="bob", hat="hairband", hat_color="#f098a8", hat_trim="#f8e49c", accessory="none"),
    TouhouChar("kosuzu", "Kosuzu Motoori", "#b84434", "#8c3424", "#e48844", "#a84c2c", "#f4d468",
               hair_style="twin", hat="none", accessory="apron"),
    TouhouChar("rinnosuke", "Rinnosuke Morichika", "#b8c6d8", "#4c6888", "#3c5484", "#2c3c60", "#d4b46c",
               hair_style="short", hat="none", accessory="glasses"),
    TouhouChar("mystia", "Mystia Lorelei", "#e898a8", "#b44864", "#c84458", "#9c2e40", "#f8e4d8",
               hair_style="bob", hat="mob_cap", hat_color="#f6c8d2", hat_trim="#c84458", wings="sparrow", accessory="apron"),
    TouhouChar("meiling", "Hong Meiling", "#c83838", "#347c54", "#2c8456", "#226c46", "#f4cc54",
               hair_style="braid", hat="beret", hat_color="#2c8456", hat_trim="#f4cc54", accessory="none"),
    TouhouChar("ran", "Ran Yakumo", "#eac858", "#b48428", "#eceaf4", "#3a5ea8", "#d83844",
               hair_style="bob", hat="mob_cap", hat_color="#f6f4f8", hat_trim="#d83844", ears="fox", accessory="tabard"),
    TouhouChar("chen", "Chen", "#8a523c", "#643c2c", "#d43838", "#b42828", "#388854",
               hair_style="short", hat="mob_cap", hat_color="#388854", hat_trim="#d43838", ears="cat", accessory="none"),
    TouhouChar("koishi", "Koishi Komeiji", "#88b498", "#4c8468", "#e8d45c", "#347858", "#3868b8",
               hair_style="short", hat="koishi_hat", hat_color="#2a2c34", hat_trim="#f0d448", accessory="scarf"),
]


class PixelCanvas:
    def __init__(self, w: int = 32, h: int = 32) -> None:
        self.w = w
        self.h = h
        self.img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        self.px = self.img.load()

    def p(self, x: int, y: int, c: tuple[int, int, int, int]) -> None:
        if 0 <= x < self.w and 0 <= y < self.h:
            self.px[x, y] = c

    def rect(self, x: int, y: int, w: int, h: int, c: tuple[int, int, int, int]) -> None:
        for yy in range(y, y + h):
            for xx in range(x, x + w):
                self.p(xx, yy, c)

    def hline(self, x: int, y: int, w: int, c: tuple[int, int, int, int]) -> None:
        self.rect(x, y, w, 1, c)

    def vline(self, x: int, y: int, h: int, c: tuple[int, int, int, int]) -> None:
        self.rect(x, y, 1, h, c)

    def add_outline(self) -> None:
        """Apply crisp 1px dark-brown outline around all non-transparent pixels."""
        src = self.img.copy()
        spx = src.load()
        for y in range(self.h):
            for x in range(self.w):
                if spx[x, y][3] == 0:
                    for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
                        if 0 <= nx < self.w and 0 <= ny < self.h and spx[nx, ny][3] > 0:
                            self.px[x, y] = OUTLINE
                            break


def draw_frame(ch: TouhouChar, direction: int, col: int) -> Image.Image:
    """
    Draw one 32x32 frame.
    direction: 0=Down, 1=Left, 2=Right, 3=Up
    col: 0=left stride, 1=idle, 2=right stride
    """
    c = PixelCanvas(32, 32)

    hair = rgb(ch.hair)
    hair_hi = shade(hair, 1.18)
    hair_lo = shade(hair, 0.74)
    eye = rgb(ch.eye)
    top = rgb(ch.top)
    top_lo = shade(top, 0.76)
    top_hi = shade(top, 1.14)
    skirt = rgb(ch.skirt)
    skirt_lo = shade(skirt, 0.74)
    accent = rgb(ch.accent)
    hat_c = rgb(ch.hat_color)
    hat_lo = shade(hat_c, 0.78)
    hat_t = rgb(ch.hat_trim)
    shoe = rgb(ch.shoes)

    # Vertical walk bob: slight 1px bounce on stride frames
    bob = -1 if col != 1 else 0
    stride = -1 if col == 0 else (1 if col == 2 else 0)

    # For Right (2), we render Left (1) and mirror horizontally at the end for exact symmetry!
    mirror_after = direction == 2
    d = 1 if mirror_after else direction

    # --- 1. BACK WINGS / BACK HAIR / TAIL (behind body) ---
    if ch.wings != "none":
        wy = 16 + bob
        if ch.wings == "bat":
            wc, wlo = (48, 38, 56, 255), (28, 22, 36, 255)
            if d in (0, 3):
                for sx in (-1, 1):
                    bx = 15 + sx * 6
                    c.rect(bx - (3 if sx < 0 else 0), wy, 4, 3, wc)
                    c.rect(bx - (4 if sx < 0 else -1), wy - 1, 3, 2, wlo)
                    c.p(bx + sx * 4, wy + 2, wlo)
            else:
                c.rect(19, wy - 1, 5, 4, wc)
                c.rect(22, wy - 2, 3, 2, wlo)
        elif ch.wings == "flandre":
            # Iconic rainbow crystal wings!
            gems = [
                (232, 60, 68, 255), (244, 148, 52, 255), (244, 224, 68, 255),
                (76, 204, 108, 255), (68, 164, 240, 255), (156, 88, 228, 255),
            ]
            if d in (0, 3):
                for side in (-1, 1):
                    c.hline(16 + side * 4 if side > 0 else 7, wy, 5, (72, 68, 82, 255))
                    for gi in range(3):
                        gx = 16 + side * (5 + gi * 2)
                        c.rect(gx, wy + (gi % 2) - 1, 2, 3, gems[(gi + (0 if side < 0 else 3)) % 6])
            else:
                c.hline(19, wy, 7, (72, 68, 82, 255))
                for gi in range(4):
                    c.rect(20 + gi * 2, wy - 1 + (gi % 2), 2, 3, gems[gi])
        elif ch.wings == "ice":
            ic, ihi = (140, 220, 252, 255), (220, 246, 255, 255)
            if d in (0, 3):
                for side in (-1, 1):
                    for row_i, dy in enumerate((-2, 1, 4)):
                        gx = 15 + side * (6 + (1 if row_i == 1 else 0))
                        c.rect(gx - (2 if side < 0 else 0), wy + dy, 3, 2, ic)
                        c.p(gx, wy + dy, ihi)
            else:
                for dy in (-2, 1, 4):
                    c.rect(20, wy + dy, 4, 2, ic)
                    c.p(22, wy + dy, ihi)
        elif ch.wings in ("crow", "sparrow"):
            wc = (42, 40, 50, 255) if ch.wings == "crow" else (142, 92, 66, 255)
            whi = shade(wc, 1.3)
            if d in (0, 3):
                for side in (-1, 1):
                    gx = 15 + side * 6
                    c.rect(gx - (3 if side < 0 else 0), wy, 4, 5, wc)
                    c.p(gx, wy + 1, whi)
            else:
                c.rect(19, wy, 5, 5, wc)
                c.p(21, wy + 1, whi)

    if ch.ears == "fox":
        # Ran's fluffy golden fox tail behind
        tail_y = 22 + bob
        if d == 3:
            c.rect(11, tail_y, 10, 5, hair)
            c.rect(13, tail_y + 1, 6, 3, hair_hi)
        elif d == 1:
            c.rect(19, tail_y, 6, 4, hair)
            c.rect(21, tail_y + 1, 3, 2, hair_hi)

    if ch.accessory == "backpack":
        if d == 3:
            c.rect(11, 17 + bob, 10, 7, (76, 134, 92, 255))
            c.rect(12, 18 + bob, 8, 2, (104, 168, 118, 255))
        elif d == 1:
            c.rect(19, 17 + bob, 4, 6, (76, 134, 92, 255))

    # --- 2. LONG BACK HAIR (visible behind shoulders) ---
    if ch.hair_style in ("long", "hime"):
        hy = 13 + bob
        hh = 11 if ch.hair_style == "hime" else 9
        if d == 0:
            c.rect(9, hy, 14, hh, hair_lo)
            c.rect(10, hy, 12, hh - 1, hair)
        elif d == 1:
            c.rect(14, hy, 7, hh, hair_lo)
            c.rect(15, hy, 5, hh - 1, hair)
    elif ch.hair_style == "twin":
        hy = 12 + bob
        if d in (0, 3):
            c.rect(7, hy, 3, 8, hair)
            c.rect(22, hy, 3, 8, hair)
            c.p(8, hy + 1, hair_hi)
            c.p(23, hy + 1, hair_hi)
        else:
            c.rect(18, hy, 4, 8, hair)
    elif ch.hair_style == "braid":
        if d == 0:
            c.rect(10, 15 + bob, 2, 7, hair)
            c.p(10, 18 + bob, accent)
        elif d == 1:
            c.rect(17, 14 + bob, 3, 8, hair)
            c.p(18, 19 + bob, accent)

    # --- 3. LEGS & SHOES ---
    foot_y = 26
    if d in (0, 3):
        lx_y = foot_y + (-1 if stride < 0 else 0)
        rx_y = foot_y + (-1 if stride > 0 else 0)
        # Socks / legs
        c.rect(12, 24 + bob, 3, 3, WHITE_SHADE)
        c.rect(17, 24 + bob, 3, 3, WHITE_SHADE)
        # Shoes
        c.rect(11, lx_y, 4, 3, shoe)
        c.rect(17, rx_y, 4, 3, shoe)
    else:
        # Side walk stride
        f1 = 13 + stride * 2
        f2 = 16 - stride * 2
        c.rect(f2, 25, 3, 3, shade(shoe, 0.75))
        c.rect(14, 24 + bob, 4, 2, WHITE_SHADE)
        c.rect(f1, 26, 4, 3, shoe)

    # --- 4. TORSO, DRESS / SKIRT & ARMS ---
    ty = 17 + bob
    if d in (0, 3):
        # Upper bodice
        c.rect(11, ty, 10, 5, top)
        c.hline(12, ty, 8, top_hi)
        c.hline(11, ty + 4, 10, top_lo)
        # Flared Touhou skirt
        c.rect(10, ty + 4, 12, 4, skirt)
        c.rect(9, ty + 6, 14, 2, skirt)
        c.hline(9, ty + 7, 14, skirt_lo)
        # White hem lace on classic Touhou dresses
        c.hline(10, ty + 7, 12, WHITE)

        # Arms (with subtle stride swing)
        arm_l_y = ty + 1 + (1 if stride > 0 else 0)
        arm_r_y = ty + 1 + (1 if stride < 0 else 0)
        sleeve_c = WHITE if ch.id in ("reimu", "sanae") else top
        c.rect(9, arm_l_y, 2, 4, sleeve_c)
        c.rect(21, arm_r_y, 2, 4, sleeve_c)
        c.rect(9, arm_l_y + 3, 2, 2, SKIN)
        c.rect(21, arm_r_y + 3, 2, 2, SKIN)

        # Front details
        if d == 0:
            # Collar
            c.rect(13, ty, 6, 2, WHITE)
            if ch.accessory == "apron":
                c.rect(13, ty + 2, 6, 6, WHITE)
                c.hline(13, ty + 7, 6, WHITE_SHADE)
            elif ch.accessory == "tabard":
                c.rect(13, ty + 1, 6, 7, skirt)
                c.hline(13, ty + 7, 6, GOLD)
                c.rect(15, ty + 2, 2, 3, accent)
            elif ch.accessory == "tie":
                c.rect(15, ty + 1, 2, 3, accent)
            elif ch.accessory == "suspenders":
                c.vline(13, ty, 5, accent)
                c.vline(18, ty, 5, accent)
            elif ch.accessory == "scarf":
                c.hline(12, ty, 8, accent)
                c.rect(15, ty + 1, 2, 3, (220, 64, 72, 255))
            elif ch.accessory == "gohei":
                # Yellow ascot + tiny gohei wand held on right hand
                c.rect(15, ty + 1, 2, 2, GOLD)
                c.vline(23, ty - 3, 9, (152, 98, 56, 255))
                c.rect(22, ty - 4, 3, 3, WHITE)
    else:
        # Side torso & skirt
        c.rect(12, ty, 8, 5, top)
        c.rect(11, ty + 4, 10, 4, skirt)
        c.hline(11, ty + 7, 10, WHITE)
        if ch.accessory == "apron":
            c.rect(11, ty + 2, 4, 6, WHITE)
        elif ch.accessory == "tabard":
            c.rect(12, ty + 2, 5, 6, skirt)
            c.hline(12, ty + 7, 5, GOLD)
        elif ch.accessory == "tie":
            c.rect(12, ty + 1, 2, 2, accent)
        # Side arm swinging
        arm_x = 14 + stride
        sleeve_c = WHITE if ch.id in ("reimu", "sanae") else top_hi
        c.rect(arm_x, ty + 1, 3, 4, sleeve_c)
        c.rect(arm_x, ty + 4, 2, 2, SKIN)

    # --- 5. HEAD & FACE ---
    hy = 7 + bob
    if d == 0:
        # Chibi round head
        c.rect(10, hy, 12, 10, SKIN)
        c.rect(11, hy + 9, 10, 1, SKIN_SHADE)
        # Hair crown & bangs
        c.rect(9, hy - 1, 14, 5, hair)
        c.rect(10, hy - 2, 12, 2, hair)
        c.hline(11, hy - 1, 10, hair_hi)
        # Side locks framing cheeks
        c.rect(9, hy + 3, 2, 6, hair)
        c.rect(21, hy + 3, 2, 6, hair)
        # Bang notches
        c.p(12, hy + 3, SKIN)
        c.p(16, hy + 3, SKIN)
        c.p(19, hy + 3, SKIN)
        # Cute 2px chibi eyes
        c.rect(12, hy + 5, 2, 3, eye)
        c.rect(18, hy + 5, 2, 3, eye)
        c.p(12, hy + 5, WHITE)
        c.p(18, hy + 5, WHITE)
        # Soft cheeks
        c.p(11, hy + 7, BLUSH)
        c.p(20, hy + 7, BLUSH)
        if ch.accessory == "glasses":
            c.hline(11, hy + 5, 4, (80, 96, 122, 255))
            c.hline(17, hy + 5, 4, (80, 96, 122, 255))
            c.hline(15, hy + 6, 2, (80, 96, 122, 255))
    elif d == 1:
        # Left-facing profile head
        c.rect(10, hy, 11, 10, SKIN)
        c.rect(11, hy + 9, 9, 1, SKIN_SHADE)
        # Hair covering top & back of head
        c.rect(10, hy - 2, 11, 4, hair)
        c.rect(15, hy + 1, 7, 9, hair)
        c.hline(11, hy - 1, 8, hair_hi)
        # Front bangs
        c.rect(10, hy + 1, 4, 3, hair)
        c.p(11, hy + 3, SKIN)
        # Profile eye
        c.rect(11, hy + 5, 2, 3, eye)
        c.p(11, hy + 5, WHITE)
        c.p(13, hy + 7, BLUSH)
        if ch.accessory == "glasses":
            c.hline(10, hy + 5, 4, (80, 96, 122, 255))
    else:
        # Back of head (Up)
        c.rect(9, hy - 1, 14, 11, hair)
        c.rect(10, hy - 2, 12, 2, hair)
        c.hline(11, hy, 10, hair_hi)
        if ch.hair_style in ("long", "hime"):
            c.rect(9, hy + 8, 14, 8 if ch.hair_style == "hime" else 6, hair)
            c.hline(10, hy + 12, 12, hair_lo)
        elif ch.hair_style == "braid":
            c.rect(14, hy + 8, 4, 9, hair_lo)
            c.rect(15, hy + 9, 2, 7, hair)
            c.rect(14, hy + 14, 4, 2, accent)

    # --- 6. ICONIC TOUHOU HATS & BOWS ---
    if ch.hat == "reimu_bow":
        # Huge iconic red Hakurei bow!
        if d in (0, 3):
            c.rect(6, hy - 4, 6, 5, hat_c)
            c.rect(20, hy - 4, 6, 5, hat_c)
            c.rect(12, hy - 3, 8, 3, hat_c)
            c.hline(7, hy - 3, 4, shade(hat_c, 1.2))
            c.hline(21, hy - 3, 4, shade(hat_c, 1.2))
            c.p(7, hy, hat_t)
            c.p(24, hy, hat_t)
        else:
            c.rect(17, hy - 4, 7, 5, hat_c)
            c.hline(18, hy - 3, 5, shade(hat_c, 1.2))
            c.p(22, hy, hat_t)
    elif ch.hat == "witch_hat":
        # Marisa's big pointed black witch hat + white ribbon
        c.rect(7, hy - 2, 18, 2, hat_c)
        c.rect(10, hy - 5, 12, 3, hat_c)
        c.rect(12, hy - 7, 8, 2, hat_c)
        c.rect(14, hy - 8, 4, 1, hat_c)
        c.hline(10, hy - 3, 12, hat_t)
        if d == 0:
            c.rect(14, hy - 3, 4, 2, WHITE)
    elif ch.hat == "mob_cap":
        # Classic ZUN mob cap with frills & ribbon
        c.rect(9, hy - 4, 14, 4, hat_c)
        c.rect(10, hy - 5, 12, 2, hat_c)
        c.hline(10, hy - 2, 12, hat_t)
        if d in (0, 3):
            c.rect(14, hy - 2, 4, 2, hat_t)
    elif ch.hat == "keine_hat":
        # Tall blue scholar hat
        c.rect(10, hy - 5, 12, 5, hat_c)
        c.rect(11, hy - 6, 10, 2, hat_c)
        c.hline(10, hy - 2, 12, hat_t)
        c.rect(15, hy - 3, 2, 2, WHITE)
    elif ch.hat == "eirin_cap":
        c.rect(10, hy - 4, 12, 3, hat_c)
        c.hline(10, hy - 2, 12, hat_t)
        c.p(15, hy - 3, hat_t)
        c.p(16, hy - 3, hat_t)
    elif ch.hat == "kappa_cap":
        c.rect(9, hy - 4, 14, 4, hat_c)
        c.rect(10, hy - 5, 12, 2, shade(hat_c, 1.15))
        c.rect(14, hy - 3, 4, 2, hat_t)  # kappa badge
    elif ch.hat == "tokin":
        c.rect(13, hy - 5, 6, 4, hat_c)
        c.hline(13, hy - 2, 6, hat_t)
    elif ch.hat == "maid":
        c.rect(9, hy - 3, 14, 3, hat_c)
        c.hline(10, hy - 1, 12, hat_t)
    elif ch.hat == "ribbon":
        if d in (0, 3):
            c.rect(8, hy - 4, 5, 3, hat_c)
            c.rect(19, hy - 4, 5, 3, hat_c)
            c.rect(13, hy - 3, 6, 2, hat_c)
        else:
            c.rect(16, hy - 4, 6, 3, hat_c)
    elif ch.hat == "frog_hat":
        # Suwako's iconic frog-eyed hat!
        c.rect(8, hy - 3, 16, 3, hat_c)
        c.rect(10, hy - 5, 12, 3, hat_c)
        # Two cute frog eyes on top!
        c.rect(10, hy - 7, 4, 3, WHITE)
        c.rect(18, hy - 7, 4, 3, WHITE)
        c.rect(11, hy - 6, 2, 2, (36, 36, 44, 255))
        c.rect(19, hy - 6, 2, 2, (36, 36, 44, 255))
    elif ch.hat == "beret":
        c.rect(9, hy - 4, 14, 3, hat_c)
        c.rect(10, hy - 5, 11, 2, hat_c)
        c.rect(15, hy - 4, 2, 2, hat_t)  # gold star
    elif ch.hat == "koishi_hat":
        c.rect(7, hy - 2, 18, 2, hat_c)
        c.rect(10, hy - 5, 12, 3, hat_c)
        c.hline(10, hy - 3, 12, hat_t)
    elif ch.hat == "hairband":
        c.hline(10, hy - 2, 12, hat_c)
        c.rect(19, hy - 3, 3, 2, hat_t)
    elif ch.hat == "fan_cap":
        c.rect(9, hy - 4, 14, 4, hat_c)
        c.rect(13, hy - 5, 6, 2, hat_t)

    # --- 7. EARS (Rabbit, Fox, Cat — drawn after cap so Ran/Chen ears peek cleanly!) ---
    if ch.ears == "rabbit":
        ec = hair
        ein = (244, 198, 210, 255)
        if d in (0, 3):
            c.rect(11, hy - 7, 3, 6, ec)
            c.rect(18, hy - 7, 3, 6, ec)
            if d == 0:
                c.vline(12, hy - 6, 4, ein)
                c.vline(19, hy - 6, 4, ein)
        else:
            c.rect(14, hy - 7, 3, 6, ec)
            c.vline(15, hy - 6, 4, ein)
    elif ch.ears in ("fox", "cat"):
        ec = hair if ch.ears == "fox" else (112, 68, 52, 255)
        ein = (244, 210, 178, 255)
        if d in (0, 3):
            c.rect(8, hy - 6, 4, 3, ec)
            c.rect(20, hy - 6, 4, 3, ec)
            c.p(9, hy - 5, ein)
            c.p(22, hy - 5, ein)
        else:
            c.rect(12, hy - 6, 4, 3, ec)
            c.p(13, hy - 5, ein)

    # --- 8. SPECIAL FLOATING ACCESSORY (Youmu's Myon ghost!) ---
    if ch.accessory == "myon":
        my_x = 24 if d != 1 else 23
        my_y = 14 + bob
        c.rect(my_x, my_y, 5, 5, WHITE)
        c.rect(my_x + 1, my_y - 1, 3, 1, WHITE)
        c.p(my_x + 4, my_y + 5, WHITE_SHADE)

    # Apply crisp 1px dark-brown pixel outline
    c.add_outline()

    out = c.img
    if mirror_after:
        out = out.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
    return out


def generate_all() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    QA_OUT.parent.mkdir(parents=True, exist_ok=True)

    # Contact sheet: 7 columns x 4 rows of idle-down + idle-left zoomed 3x
    cols_qa = 7
    rows_qa = (len(ROSTER) + cols_qa - 1) // cols_qa
    cell_w, cell_h = 32 * 3 + 12, 32 * 3 + 18
    qa = Image.new("RGBA", (cols_qa * cell_w, rows_qa * cell_h), (242, 240, 232, 255))

    for idx, ch in enumerate(ROSTER):
        sheet = Image.new("RGBA", (96, 128), (0, 0, 0, 0))
        for d in range(4):
            for col in range(3):
                frame = draw_frame(ch, d, col)
                sheet.paste(frame, (col * 32, d * 32))
        dest = OUT_DIR / f"{ch.id}.png"
        sheet.save(dest, optimize=True)

        # Paste zoomed idle-down frame on QA sheet
        idle_down = sheet.crop((32, 0, 64, 32)).resize((96, 96), Image.Resampling.NEAREST)
        qx = (idx % cols_qa) * cell_w + 6
        qy = (idx // cols_qa) * cell_h + 6
        qa.alpha_composite(idle_down, (qx, qy))

    qa.save(QA_OUT, optimize=True)
    print(f"Generated {len(ROSTER)} Touhou character 3x4 sheets in {OUT_DIR}")
    print(f"Saved visual QA contact sheet: {QA_OUT}")


if __name__ == "__main__":
    generate_all()
