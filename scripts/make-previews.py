"""Make light display copies of large page scans; zooming still opens the full scan.

Run after adding a scan to public/images/materials:  python3 scripts/make-previews.py
Needs Pillow. Copies go to public/images/materials/previews/ and are used automatically.
"""
import glob, os
from PIL import Image

OUT = 'public/images/materials/previews'
os.makedirs(OUT, exist_ok=True)
for path in sorted(glob.glob('public/images/materials/*.jpg')):
    if os.path.getsize(path) < 400_000: continue
    im = Image.open(path).convert('RGB')
    im.thumbnail((1000, 1400), Image.LANCZOS)
    dest = f'{OUT}/{os.path.basename(path)}'
    im.save(dest, quality=62, optimize=True, progressive=True)
    print(f'{os.path.getsize(path) / 1e6:.1f} -> {os.path.getsize(dest) / 1e6:.2f} MB  {os.path.basename(path)}')
