"""Cut the website's logo files from the original artwork in assets/visitvtr.png.

Run from the project root (needs Pillow):  python3 -I scripts/make-logo-assets.py
Writes public/brand/{mark.webp,badge-480.webp,badge-960.webp,icon-192.png,icon-512.png},
public/favicon.png and public/apple-touch-icon.png.
"""
from PIL import Image, ImageDraw

SRC, OUT = "assets/visitvtr.png", "public"
im = Image.open(SRC).convert("RGB")

# The tiger scene inside the badge's dome, as a square.
cx, cy, r = 985, 965, 290
scene = im.crop((cx - r, cy - r, cx + r, cy + r))


def rounded(img, size):
    img = img.resize((size, size), Image.LANCZOS).convert("RGBA")
    s = 4
    mask = Image.new("L", (size * s, size * s), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, size * s - 1, size * s - 1), fill=255)
    img.putalpha(mask.resize((size, size), Image.LANCZOS))
    return img


# Round mark for the header, menu and browser tab.
rounded(scene, 144).save(f"{OUT}/brand/mark.webp", quality=90, method=6)
rounded(scene, 64).save(f"{OUT}/favicon.png", optimize=True)

# Home-screen icons are square: the phone rounds the corners itself.
scene.resize((180, 180), Image.LANCZOS).save(f"{OUT}/apple-touch-icon.png", optimize=True)
scene.resize((192, 192), Image.LANCZOS).save(f"{OUT}/brand/icon-192.png", optimize=True)
scene.resize((512, 512), Image.LANCZOS).save(f"{OUT}/brand/icon-512.png", optimize=True)

# The full badge for the footer, cropped to the artwork (drops the empty margin and the corner mark).
badge = im.crop((420, 372, 1624, 1684))
for w in (480, 960):
    h = round(badge.height * w / badge.width)
    badge.resize((w, h), Image.LANCZOS).save(f"{OUT}/brand/badge-{w}.webp", quality=86, method=6)
