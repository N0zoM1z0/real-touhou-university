#!/usr/bin/env python3
"""
Batch post-processor for all 28 Real Touhou University character sprite sheets.

Uses the exact lab-site/regame 16-bit character pipeline (scripts/regame_char_pipeline.py):
  - Per-cell edge flood-fill white background removal
  - Main-component noise cleanup (with Myon-safe threshold for Youmu)
  - Per-character directional cell normalization (fixes swapped/mirrored side strides)
  - BOX downsample to 30px height inside 32x32 frames (feet pinned to y=31)
  - 48-color MEDIANCUT quantization + strict binary alpha
  - Crisp 1px #120c0a warm dark-espresso exterior outline
  - Automated sheet validation + visual QA contact sheets
"""

from pathlib import Path
from PIL import Image

from regame_char_pipeline import (
    flood_remove_white,
    keep_main_components,
    quantize_binary_alpha,
    stamp_outer_outline,
    validate_character_sheet,
)

ROOT = Path(__file__).resolve().parent.parent
ARTIFACTS = Path("/home/yann/.gemini/antigravity-cli/brain/4fb6588f-51e0-42ad-abcb-67bb3d3553e2")
OUT_DIR = ROOT / "public" / "content" / "sprites" / "characters"
QA_ALL = ROOT / "assets_raw" / "characters_qa.png"
QA_4DIR = ROOT / "assets_raw" / "characters_4dir_qa.png"
QA_4DIR_2 = ROOT / "assets_raw" / "characters_4dir_qa2.png"

# Mapping: char_id -> (artifact_filename, fix_mode, min_comp_ratio)
# fix_mode:
#   "clean"         : all 12 cells already oriented correctly
#   "swap_r1c2_r2c0": swap Row 2 Col 3 (r1c2) and Row 3 Col 1 (r2c0)
#   "mirror_r2_r1"  : copy horizontal mirror of Row 3 (Right) onto Row 2 (Left)
#   "reimu"         : mirror r0c0->r0c2 for symmetrical front step + swap r1c2<->r2c0
#   "keine"         : Row 2 = [r1c0, r2c1, r2c0], Row 3 = mirror(Row 2), mirror r3c0->r3c2
#   "youmu"         : Row 3 = [r1c2, r2c1, r2c2], Row 2 = mirror(Row 3) (Myon consistently behind!)
#   "chen"          : Row 3 = [r1c2, r2c1, r2c2], Row 2 = mirror(Row 3) (tails consistently behind!)
#   "kaguya"        : flip r1c2 horizontally & flip r2c0 horizontally
SOURCES: list[tuple[str, str, str, float]] = [
    ("reimu",     "reimu_sheet_raw_1796582871727.jpg",     "reimu",          0.04),
    ("marisa",    "marisa_sheet_raw_1796582866246.jpg",    "swap_r1c2_r2c0", 0.05),
    ("yukari",    "yukari_sheet_v2_raw_1796582982791.jpg", "mirror_r2_r1",   0.05),
    ("keine",     "keine_sheet_raw_1796582864090.jpg",     "keine",          0.05),
    ("patchouli", "patchouli_sheet_raw_1796582839851.jpg", "clean",          0.05),
    ("eirin",     "eirin_sheet_raw_1796582861878.jpg",     "swap_r1c2_r2c0", 0.05),
    ("nitori",    "nitori_sheet_raw_1796582988310.jpg",    "swap_r1c2_r2c0", 0.05),
    ("aya",       "aya_sheet_raw_v2_1796582962564.jpg",    "clean",          0.05),
    ("sakuya",    "sakuya_sheet_raw_1796582987889.jpg",    "swap_r1c2_r2c0", 0.05),
    ("remilia",   "remilia_sheet_raw_1796583077373.jpg",   "clean",          0.05),
    ("flandre",   "flandre_sheet_raw_1796583082537.jpg",   "clean",          0.03),
    ("cirno",     "cirno_sheet_raw_1796583064891.jpg",     "clean",          0.03),
    ("alice",     "alice_sheet_raw_1796583084579.jpg",     "clean",          0.04),
    ("youmu",     "youmu_sheet_raw_1796583145005.jpg",     "youmu",          0.015),
    ("yuyuko",    "yuyuko_sheet_raw_1796583143487.jpg",    "clean",          0.05),
    ("reisen",    "reisen_sheet_raw_1796583177960.jpg",    "clean",          0.05),
    ("kaguya",    "kaguya_sheet_raw_1796583178994.jpg",    "kaguya",         0.05),
    ("mokou",     "mokou_sheet_raw_1796583244417.jpg",     "mirror_r2_r1",   0.05),
    ("sanae",     "sanae_sheet_raw_1796583247102.jpg",     "swap_r1c2_r2c0", 0.05),
    ("suwako",    "suwako_sheet_raw_1796583246738.jpg",    "clean",          0.05),
    ("akyuu",     "akyuu_sheet_raw_1796583289195.jpg",     "clean",          0.05),
    ("kosuzu",    "kosuzu_sheet_raw_1796583397319.jpg",    "swap_r1c2_r2c0", 0.05),
    ("rinnosuke", "rinnosuke_sheet_raw_1796583398383.jpg", "swap_r1c2_r2c0", 0.05),
    ("mystia",    "mystia_sheet_raw_1796583360505.jpg",    "clean",          0.05),
    ("meiling",   "meiling_sheet_raw_1796583381530.jpg",   "clean",          0.05),
    ("ran",       "ran_sheet_raw_1796583486008.jpg",       "swap_r1c2_r2c0", 0.05),
    ("chen",      "chen_sheet_raw_1796583474701.jpg",      "chen",           0.05),
    ("koishi",    "koishi_sheet_raw_1796583452598.jpg",    "clean",          0.05),
]


def slice_cells(src: Image.Image) -> list[list[Image.Image]]:
    sw, sh = src.size
    cw, ch = sw / 3.0, sh / 4.0
    grid: list[list[Image.Image]] = []
    for r in range(4):
        row_cells = []
        for c in range(3):
            row_cells.append(
                src.crop((round(c * cw), round(r * ch), round((c + 1) * cw), round((r + 1) * ch)))
            )
        grid.append(row_cells)
    return grid


def flip_h(im: Image.Image) -> Image.Image:
    return im.transpose(Image.Transpose.FLIP_LEFT_RIGHT)


def sharpen_dot_eyes(frame: Image.Image, row: int, cid: str = "") -> Image.Image:
    """Restore crisp symmetrical #180e0c 1x2 dot eyes softened by BOX downsampling."""
    if row == 3 or cid == "rinnosuke":  # back view has no eyes; Rinnosuke's glasses frame his eyes
        return frame
    px = frame.load()

    def is_skin(c: tuple[int, int, int, int]) -> bool:
        r, g, b, a = c
        return a > 0 and r >= 185 and g >= 130 and b >= 95 and (r - b) >= 14

    def is_skin_or_blush(c: tuple[int, int, int, int]) -> bool:
        r, g, b, a = c
        return a > 0 and r >= 175 and g >= 115 and b >= 85 and (r - b) >= 12

    def lum(c: tuple[int, int, int, int]) -> float:
        return 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]

    if row == 0:
        # Measure actual face skin bounding box (works even when Myon / Gohei / Doll shifts sprite center!)
        skin_rows: dict[int, list[int]] = {}
        for y in range(8, 18):
            xs = [x for x in range(5, 27) if is_skin(px[x, y])]
            if len(xs) >= 4:
                skin_rows[y] = xs
        if not skin_rows:
            return frame
        # Widest skin row is cheek/eye band; compute exact face horizontal center
        best_y = max(skin_rows, key=lambda y: (skin_rows[y][-1] - skin_rows[y][0], y))
        sx0, sx1 = skin_rows[best_y][0], skin_rows[best_y][-1]
        face_cx = (sx0 + sx1) / 2.0

        # Search strictly symmetric (lx, rx) pairs on the EXACT SAME y row inside the face!
        best_score = 1e9
        best_eyes: tuple[int, int, int] | None = None
        for y in range(max(9, best_y - 3), min(16, best_y + 1)):
            for gap in (3, 4, 5):
                lx = int(round(face_cx - gap / 2.0))
                rx = lx + gap
                if lx <= sx0 or rx >= sx1:
                    continue
                # Must have warm skin on nose bridge between eyes and skin below or beside eyes
                mid_x = (lx + rx) // 2
                if not (is_skin(px[mid_x, y]) or is_skin(px[mid_x, y + 1])):
                    continue
                if not (
                    (is_skin_or_blush(px[lx, y + 2]) and is_skin_or_blush(px[rx, y + 2]))
                    or (is_skin(px[mid_x, y]) and is_skin(px[mid_x, y + 1]))
                ):
                    continue
                vals = [px[lx, y], px[lx, y + 1], px[rx, y], px[rx, y + 1]]
                if any(v[3] == 0 for v in vals):
                    continue
                lums = [lum(v) for v in vals]
                avg_l = sum(lums) / 4.0
                # Both eyes must actually be darker than the bright nose bridge
                bridge_l = max(lum(px[mid_x, y]), lum(px[mid_x, y + 1]))
                if max(lums[0] + lums[1], lums[2] + lums[3]) * 0.5 > bridge_l - 12:
                    continue
                # Slight preference for gap=4 (classic 32x32 spacing)
                score = avg_l + (0 if gap == 4 else 6)
                if score < best_score:
                    best_score = score
                    best_eyes = (lx, rx, y)

        # Exact verified front-row eye coordinates for wide-hat characters where BOX shifts eye row
        front_overrides: dict[str, tuple[int, int, int]] = {
            "patchouli": (13, 17, 12),
            "remilia": (13, 17, 13),
            "suwako": (13, 18, 14),
        }
        if cid in front_overrides:
            best_eyes = front_overrides[cid]
        if best_eyes is not None:
            lx, rx, ey = best_eyes
            for ex in (lx, rx):
                px[ex, ey] = (24, 14, 12, 255)
                px[ex, ey + 1] = (24, 14, 12, 255)
        return frame

    # Side views (Row 1 = Left, Row 2 = Right): sharpen single darkest vertical 2px eye inside face
    cheek_dx = 1 if row == 1 else -1
    front_dx = -1 if row == 1 else 1
    best_score = 1e9
    best_pos = None
    for x in range(8, 24):
        for y in range(10, 16):
            c0, c1 = px[x, y], px[x, y + 1]
            if c0[3] == 0 or c1[3] == 0:
                continue
            if px[x + front_dx, y][3] == 0 or px[x + front_dx, y + 1][3] == 0:
                continue
            avg_l = (lum(c0) + lum(c1)) * 0.5
            if avg_l > 175:
                continue
            if not (is_skin_or_blush(px[x + cheek_dx, y]) and is_skin_or_blush(px[x + cheek_dx, y + 1])):
                continue
            if not is_skin_or_blush(px[x, y + 2]):
                continue
            if avg_l < best_score:
                best_score = avg_l
                best_pos = (x, y)
    if best_pos is not None:
        bx, by = best_pos
        px[bx, by] = (24, 14, 12, 255)
        px[bx, by + 1] = (24, 14, 12, 255)
    return frame


def process_one(src_path: Path, fix_mode: str, min_ratio: float, cid: str = "") -> Image.Image:
    src = Image.open(src_path).convert("RGBA")
    grid = slice_cells(src)

    if fix_mode == "swap_r1c2_r2c0":
        grid[1][2], grid[2][0] = grid[2][0], grid[1][2]
    elif fix_mode == "mirror_r2_r1":
        grid[1] = [flip_h(grid[2][2]), flip_h(grid[2][1]), flip_h(grid[2][0])]
    elif fix_mode == "reimu":
        grid[0][2] = flip_h(grid[0][0])
        grid[1][2], grid[2][0] = grid[2][0], grid[1][2]
    elif fix_mode == "keine":
        grid[1] = [grid[1][0], grid[2][1], grid[2][0]]
        grid[2] = [flip_h(grid[1][2]), flip_h(grid[1][1]), flip_h(grid[1][0])]
        grid[3][2] = flip_h(grid[3][0])
    elif fix_mode in ("youmu", "chen"):
        grid[2] = [grid[1][2], grid[2][1], grid[2][2]]
        grid[1] = [flip_h(grid[2][2]), flip_h(grid[2][1]), flip_h(grid[2][0])]
    elif fix_mode == "kaguya":
        grid[1][2] = flip_h(grid[1][2])
        grid[2][0] = flip_h(grid[2][0])

    sheet = Image.new("RGBA", (96, 128), (0, 0, 0, 0))
    for r in range(4):
        for c in range(3):
            cell = flood_remove_white(grid[r][c], thresh=230)
            cell = keep_main_components(cell, min_ratio=min_ratio)
            bb = cell.getbbox()
            if not bb:
                continue
            cropped = cell.crop(bb)
            w, h = cropped.size
            scale = min(30 / w, 30 / h)
            nw, nh = max(8, round(w * scale)), max(8, round(h * scale))
            small = cropped.resize((nw, nh), Image.Resampling.BOX)
            s_px = small.load()
            for y in range(nh):
                for x in range(nw):
                    rv, gv, bv, av = s_px[x, y]
                    s_px[x, y] = (rv, gv, bv, 255) if av >= 140 else (0, 0, 0, 0)
            frame = Image.new("RGBA", (32, 32), (0, 0, 0, 0))
            ox = (32 - nw) // 2
            oy = 32 - nh  # feet pinned cleanly to y=31
            frame.paste(small, (ox, oy), small)
            frame = sharpen_dot_eyes(frame, r, cid)
            sheet.paste(frame, (c * 32, r * 32))

    sheet = quantize_binary_alpha(sheet, colors=48, alpha_cut=128)
    for r in range(4):
        for c in range(3):
            cell = sheet.crop((c * 32, r * 32, (c + 1) * 32, (r + 1) * 32))
            cell = sharpen_dot_eyes(cell, r, cid)
            cell = stamp_outer_outline(cell)
            sheet.paste(cell, (c * 32, r * 32))
    return sheet


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    QA_ALL.parent.mkdir(parents=True, exist_ok=True)

    sheets: list[tuple[str, Image.Image]] = []
    warnings = 0
    for cid, fname, fix_mode, min_ratio in SOURCES:
        src_path = ARTIFACTS / fname
        if not src_path.exists():
            raise FileNotFoundError(f"Missing raw sheet for {cid}: {src_path}")
        sheet = process_one(src_path, fix_mode, min_ratio, cid)
        out_path = OUT_DIR / f"{cid}.png"
        sheet.save(out_path)
        issues = validate_character_sheet(out_path)
        if issues:
            print(f"[WARN] {cid}: {issues}")
            warnings += 1
        sheets.append((cid, sheet))

    # QA 1: All 28 characters front-idle at 3x zoom (matches regame_ref_qa.png scale!)
    cols, sc, pad = 7, 3, 6
    rows = (len(sheets) + cols - 1) // cols
    cell = 32 * sc
    qa = Image.new("RGBA", (cols * (cell + pad) + pad, rows * (cell + pad) + pad), (244, 240, 232, 255))
    for i, (_cid, s) in enumerate(sheets):
        f = s.crop((32, 0, 64, 32)).resize((cell, cell), Image.NEAREST)
        qa.paste(f, (pad + (i % cols) * (cell + pad), pad + (i // cols) * (cell + pad)), f)
    qa.save(QA_ALL)

    # QA 2 & 3: 4-direction turnaround (first 8 faculty + next 8 iconic characters)
    for target_out, subset in ((QA_4DIR, sheets[:8]), (QA_4DIR_2, sheets[8:16])):
        q4 = Image.new("RGBA", (4 * (cell + pad) + pad, len(subset) * (cell + pad) + pad), (244, 240, 232, 255))
        for r_idx, (_cid, s) in enumerate(subset):
            for d_idx in range(4):
                f = s.crop((32, d_idx * 32, 64, (d_idx + 1) * 32)).resize((cell, cell), Image.NEAREST)
                q4.paste(f, (pad + d_idx * (cell + pad), pad + r_idx * (cell + pad)), f)
        q4.save(target_out)

    print(f"Processed all {len(sheets)} Touhou characters into 96x128 lab-site style sheets ({warnings} warnings)")


if __name__ == "__main__":
    main()
