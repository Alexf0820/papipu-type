"""Regenerate the 1200 x 630 share JPEGs (Pillow and Noto Sans CJK JP)."""
import argparse
import json
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PALETTES = {
    "keyboard": ("#FFDFD0", "#AF4B3F"), "greeter": ("#CBE9DD", "#146C5A"),
    "box": ("#FFE5AF", "#8B542B"), "lookout": ("#D8E9FC", "#39628B"),
    "sunbeam": ("#FFE7AF", "#92601D"), "sprinter": ("#E2DCF8", "#625285"),
    "kneader": ("#F2DDE6", "#954D72"), "courier": ("#CCEAE6", "#276863"),
}
INK = "#2D2631"
PAPER = "#FFFCF6"


def fitted_text(draw, xy, text, font_path, size, width, color):
    while size > 16:
        font = ImageFont.truetype(font_path, size)
        if draw.textlength(text, font=font) <= width:
            break
        size -= 1
    draw.text(xy, text, fill=color, font=font, anchor="lm", language="ja")


def render(locale, cat, result, index, font_path):
    tint, accent = PALETTES[cat]
    card = Image.new("RGB", (1200, 630), tint)
    draw = ImageDraw.Draw(card)
    draw.rounded_rectangle((18, 18, 1181, 611), radius=30, fill=PAPER)
    draw.rounded_rectangle((44, 44, 535, 585), radius=28, fill="white", outline=tint, width=3)
    art = Image.open(ROOT / f"public/characters/house-cat/{cat}.webp").convert("RGB")
    art.thumbnail((465, 465), Image.Resampling.LANCZOS)
    card.paste(art, (290 - art.width // 2, 316 - art.height // 2))

    fitted_text(draw, (589, 82), "PAPIPU", font_path, 30, 119, "#BD325E")
    fitted_text(draw, (709, 82), "TYPE", font_path, 30, 100, "#137F78")
    draw.line((588, 120, 1137, 120), fill=tint, width=3)
    label = "わたしの家猫タイプ" if locale == "ja" else "MY HOUSE CAT TYPE"
    fitted_text(draw, (588, 192), label, font_path, 27, 545, accent)
    fitted_text(draw, (584, 272), result["displayName"], font_path, 61, 555, INK)
    draw.rounded_rectangle((588, 320, 1138, 489), radius=20, fill=tint)
    heading = "座右の銘" if locale == "ja" else "MY PHILOSOPHY"
    fitted_text(draw, (614, 352), heading, font_path, 28, 500, accent)
    fitted_text(draw, (614, 425), result["mottos"][index], font_path, 31, 500, INK)
    fitted_text(draw, (588, 541), "papiputype.com", font_path, 24, 545, accent)

    folder = ROOT / "public/share/house-cat" / locale
    folder.mkdir(parents=True, exist_ok=True)
    card.save(folder / f"{cat}-{index + 1}.jpg", quality=86, optimize=True, subsampling=0)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--font", default="/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc")
    args = parser.parse_args()
    handoff = json.loads((ROOT / "src/data/quizzes/house-cat/content/handoff.json").read_text())
    for language, results in handoff["results"].items():
        for cat_id, entry in results.items():
            for motto_index in range(len(entry["mottos"])):
                render(language, cat_id, entry, motto_index, args.font)
