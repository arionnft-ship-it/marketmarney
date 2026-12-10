from pathlib import Path
from PIL import Image, ImageOps, ImageDraw
import hashlib
import io
import json

root = Path(__file__).resolve().parent
out = root / 'dist'
out.mkdir(parents=True, exist_ok=True)

# The exact supplied MarketMarney logo artwork, resized for web delivery.
# Source is checked to ensure a different asset cannot be silently substituted.
source = (root / 'owner-logo-20261211.webp').read_bytes()
assert hashlib.sha256(source).hexdigest() == '3550f2bfe5d58c2f6e64aa9d21a870f2b35b06a088f529d3961c1b46fc220cdb', 'owner_artwork_digest_mismatch'
art = Image.open(io.BytesIO(source)).convert('RGB')
assert art.size == (800, 200), 'owner_artwork_dimensions_mismatch'

# Crop the exact blue-indigo M tile. Preserve the white letter inside it.
icon_crop = art.crop((51, 40, 184, 168)).convert('RGBA')
mask = Image.new('L', icon_crop.size, 0)
ImageDraw.Draw(mask).rounded_rectangle((3, 2, 129, 123), radius=30, fill=255)
icon_crop.putalpha(mask)

# Preserve the supplied typeface and blue-indigo brand lettering.
word_crop = art.crop((208, 61, 755, 154)).convert('RGBA')
pixels = []
for r,g,b,a in word_crop.getdata():
    opacity = max(0, min(255, 254 - min(r,g,b)))
    if opacity <= 3:
        pixels.append((0,0,0,0))
        continue
    back = 254 - opacity
    def unmatte(channel): return max(0, min(255, round((channel - back) * 255 / opacity)))
    pixels.append((unmatte(r),unmatte(g),unmatte(b),opacity))
word_crop.putdata(pixels)

def icon(size, margin=0.055):
    canvas = Image.new('RGBA', (size,size), (0,0,0,0))
    width = max(1, round(size * (1 - 2 * margin)))
    mark = ImageOps.contain(icon_crop, (width,width), Image.Resampling.LANCZOS)
    canvas.alpha_composite(mark, ((size - mark.width)//2, (size - mark.height)//2))
    return canvas

def wordmark(dark=False):
    canvas = Image.new('RGBA',(800,170),(0,0,0,0))
    canvas.alpha_composite(icon(160,0.025),(2,5))
    text = word_crop.copy().resize((624,106), Image.Resampling.LANCZOS)
    if dark:
        # Light lettering on a dark background; same mark, same text outline.
        data = []
        for y in range(text.height):
            for x in range(text.width):
                *_,a = text.getpixel((x,y))
                data.append(((245,247,252,a) if x<305 else (170,187,255,a)))
        text.putdata(data)
    canvas.alpha_composite(text,(174,33))
    return canvas

mark = icon(512)
mark.save(out/'logo.png', optimize=True)
mark.save(out/'logo.webp', quality=94, method=6)
mark.save(out/'logo-dark.png', optimize=True)
mark.save(out/'logo-dark.webp', quality=94, method=6)
mark.save(out/'about-logo.webp', quality=94, method=6)
wordmark().save(out/'wordmark.png', optimize=True)
wordmark().save(out/'wordmark.webp', quality=92, method=6)
wordmark(True).save(out/'wordmark-dark.webp', quality=92, method=6)

icon(64,0.07).save(out/'favicon.png', optimize=True)
icon(64,0.07).save(out/'favicon.ico', sizes=[(16,16),(32,32),(48,48),(64,64)])
icon(180,0.08).save(out/'apple-touch-icon.png', optimize=True)
for size in (192,512):
    icon(size,0.06).save(out/f'icon-{size}.png', optimize=True)
    icon(size,0.18).save(out/f'icon-maskable-{size}.png', optimize=True)

report = {
    'artwork':'MarketMarney user supplied blue-indigo logo',
    'version':'marketmarney-blue-indigo-20261211-v1',
    'sourceSha256':hashlib.sha256(source).hexdigest(),
    'assets':{
        file.name:{'bytes':file.stat().st_size,'sha256':hashlib.sha256(file.read_bytes()).hexdigest()}
        for file in out.iterdir() if file.is_file()
    }
}
(out/'assets.json').write_text(json.dumps(report,indent=2))
print(json.dumps(report,indent=2))
