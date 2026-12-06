#!/usr/bin/env python3
"""Add an intermediate responsive width to 2-step srcsets (e.g. 400w,720w -> +620w) so phones
download a file close to the size they display. Generates the AVIF/WebP and rewrites srcsets.
Idempotent: groups that already contain the mid width are skipped."""
import re, os, glob
from PIL import Image

os.chdir(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public"))

MID = {(400, 720): 620, (420, 720): 620, (440, 720): 620, (480, 720): 640,
       (540, 960): 768, (640, 1024): 768}
Q = {"avif": dict(quality=60, speed=4), "webp": dict(quality=80, method=6)}
ENTRY = re.compile(r"([^\s,\"']+)-(\d+)w\.(avif|webp) (\d+)w")
made = 0

def ensure(base, w_big, w_mid, ext):
    global made
    out = f"{base}-{w_mid}w.{ext}"
    if os.path.exists(out):
        return True
    src = f"{base}-{w_big}w.{ext}"
    if not os.path.exists(src):
        return False
    im = Image.open(src)
    if im.mode not in ("RGB", "RGBA"):
        im = im.convert("RGB")
    h = round(w_mid * im.height / im.width)
    im.resize((w_mid, h), Image.LANCZOS).save(out, format=ext.upper(), **Q[ext])
    made += 1
    return True

def fix_srcset(m):
    val = m.group(2)
    parts = [p.strip() for p in val.split(",")]
    ents = [ENTRY.fullmatch(p) for p in parts]
    if len(parts) != 2 or not all(ents):
        return m.group(0)
    (b1, w1, e1, _), (b2, w2, e2, _) = [e.groups() for e in ents]
    w1, w2 = int(w1), int(w2)
    mid = MID.get((w1, w2))
    if not mid or b1 != b2 or e1 != e2 or not ensure(b1, w2, mid, e1):
        return m.group(0)
    new = f"{parts[0]}, {b1}-{mid}w.{e1} {mid}w, {parts[1]}"
    return f'{m.group(1)}="{new}"'

PAT = re.compile(r'((?:data-)?srcset)="([^"]+)"')
for f in glob.glob("*.html"):
    s = open(f, encoding="utf-8").read()
    n = PAT.sub(fix_srcset, s)
    if n != s:
        open(f, "w", encoding="utf-8").write(n)
        print("updated", f)
print("new image files:", made)
