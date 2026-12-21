"""Generate web-sized copies of the wedding photos.

Originals in images/ are left untouched. Outputs:
  images/web/<name>.jpg    long edge 1920px  (banner, backgrounds, lightbox)
  images/thumb/<name>.jpg  long edge 900px   (gallery slides, small photos)

Usage (from the project root):  python tools/optimize_images.py
Re-run after adding new photos; existing outputs are skipped unless --force.
"""
import sys
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "images"
SIZES = {"web": (1920, 80), "thumb": (900, 75)}  # folder: (long edge px, JPEG quality)
EXTS = {".jpg", ".jpeg"}


def main(force: bool) -> None:
    photos = sorted(p for p in SRC.iterdir() if p.suffix.lower() in EXTS)
    for folder in SIZES:
        (SRC / folder).mkdir(exist_ok=True)

    before = after = 0
    for p in photos:
        before += p.stat().st_size
        with Image.open(p) as im:
            im = ImageOps.exif_transpose(im).convert("RGB")  # bake in rotation
            for folder, (edge, quality) in SIZES.items():
                out = SRC / folder / (p.stem + ".jpg")
                if force or not out.exists():
                    copy = im.copy()
                    copy.thumbnail((edge, edge), Image.LANCZOS)
                    copy.save(out, "JPEG", quality=quality, optimize=True, progressive=True)
                after += out.stat().st_size if folder == "thumb" else 0
        print(f"{p.name}: {p.stat().st_size / 1e6:.1f} MB -> "
              f"web {(SRC / 'web' / (p.stem + '.jpg')).stat().st_size / 1e3:.0f} KB, "
              f"thumb {(SRC / 'thumb' / (p.stem + '.jpg')).stat().st_size / 1e3:.0f} KB")
    print(f"\nOriginals: {before / 1e6:.0f} MB, all thumbs: {after / 1e6:.1f} MB")


if __name__ == "__main__":
    main(force="--force" in sys.argv)
