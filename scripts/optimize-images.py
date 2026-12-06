#!/usr/bin/env python3
"""
Batch image optimizer for Doctor Comb website.
Generates responsive AVIF, WebP, and compressed fallback assets without altering visual quality.
"""
import os
import glob
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public")


def ensure_dir(path):
    os.makedirs(path, exist_ok=True)


def save_variants(src_path, out_dir, stem, widths, has_alpha=False, avif_q=60, webp_q=80, jpg_q=82):
    ensure_dir(out_dir)
    im = Image.open(src_path)
    if has_alpha:
        im = im.convert("RGBA")
    else:
        im = im.convert("RGB")

    orig_w, orig_h = im.size
    for w in widths:
        target_w = min(w, orig_w)
        target_h = round(orig_h * (target_w / orig_w))
        resized = im if target_w == orig_w else im.resize((target_w, target_h), Image.Resampling.LANCZOS)
        suffix = f"-{w}w" if len(widths) > 1 else ""

        avif_path = os.path.join(out_dir, f"{stem}{suffix}.avif")
        webp_path = os.path.join(out_dir, f"{stem}{suffix}.webp")

        resized.save(avif_path, format="AVIF", quality=avif_q, speed=4)
        resized.save(webp_path, format="WEBP", quality=webp_q, method=6)

        if has_alpha:
            if w == max(widths):
                png_path = os.path.join(out_dir, f"{stem}{suffix}.png")
                resized.quantize(colors=256, method=Image.Quantize.FASTOCTREE).save(png_path, format="PNG", optimize=True)
        else:
            if w == max(widths):
                jpg_path = os.path.join(out_dir, f"{stem}{suffix}.jpg")
                resized.save(jpg_path, format="JPEG", quality=jpg_q, optimize=True, progressive=True)


def main():
    os.chdir(ROOT)
    print("Optimizing Doctor Comb images...")

    # 1. Brand Submark
    save_variants("assets/brand/Submark.png", "assets/brand", "submark-96", [96], has_alpha=True, avif_q=68, webp_q=84)

    # 2. Hero slides (responsive 640w & 1024w)
    for p in sorted(glob.glob("Hero/hero_slide_*.webp")):
        stem = os.path.splitext(os.path.basename(p))[0]
        if stem.endswith("-640") or stem.endswith("-1024"):
            continue
        save_variants(p, "Hero/opt", stem, [640, 1024], has_alpha=False, avif_q=62, webp_q=82, jpg_q=82)

    # 3. Cutouts (RGBA)
    for stem in ["cutout_hair_patch", "cutout_hair_wig"]:
        p = f"assets/images/{stem}.webp"
        if os.path.exists(p):
            save_variants(p, "assets/images/opt", stem, [450, 720], has_alpha=True, avif_q=62, webp_q=82)

    # 4. How it works steps (RGBA)
    for i in [1, 2, 3]:
        p = f"assets/images/how_it_works_step{i}.png"
        if os.path.exists(p):
            save_variants(p, "assets/images/opt", f"how_it_works_step{i}", [332], has_alpha=True, avif_q=65, webp_q=82)

    # 5. Homepage Product category cards
    for stem in ["product_mono", "product_mirage", "product_lace", "product_poly", "product_crown", "product_women"]:
        src = f"assets/images/{stem}.jpg"
        if not os.path.exists(src):
            src = f"assets/images/{stem}.webp"
        if os.path.exists(src):
            save_variants(src, "assets/images/opt", stem, [440, 720], has_alpha=False, avif_q=60, webp_q=80, jpg_q=80)

    # 6. Real results panoramic ribbon (15 pairs)
    for p in sorted(glob.glob("assets/images/real-results/transformation_*_pair.webp")):
        stem = os.path.splitext(os.path.basename(p))[0]
        save_variants(p, "assets/images/real-results/opt", stem, [420, 720], has_alpha=False, avif_q=60, webp_q=80)

    # 7. Instagram Reels
    for stem in ["insta_reel_main", "insta_reel_consult", "insta_reel_after"]:
        src = f"assets/images/{stem}.jpg"
        if os.path.exists(src):
            save_variants(src, "assets/images/opt", stem, [360, 504], has_alpha=False, avif_q=60, webp_q=80, jpg_q=80)

    # 8. Why choose us
    if os.path.exists("assets/images/why_choose_us_consultation@2x.jpg"):
        save_variants("assets/images/why_choose_us_consultation@2x.jpg", "assets/images/opt", "why_choose_us_consultation", [565, 1130], has_alpha=False, avif_q=60, webp_q=80, jpg_q=80)

    # 9. Services page hero & method visuals & thumbs
    if os.path.exists("assets/images/services_hero_man.jpg"):
        save_variants("assets/images/services_hero_man.jpg", "assets/images/opt", "services_hero_man", [680, 1200], has_alpha=False, avif_q=60, webp_q=80, jpg_q=80)
    for stem in ["service_bonding", "service_clipping", "service_weaving", "service_taping"]:
        src = f"assets/images/{stem}.webp"
        if os.path.exists(src):
            save_variants(src, "assets/images/opt", stem, [480, 720], has_alpha=False, avif_q=60, webp_q=80, jpg_q=80)
    for stem in ["thumb_bonding", "thumb_clipping", "thumb_weaving", "thumb_taping"]:
        src = f"assets/images/{stem}.webp"
        if os.path.exists(src):
            save_variants(src, "assets/images/opt", stem, [400], has_alpha=False, avif_q=60, webp_q=80, jpg_q=80)

    # 10. Contact hero
    if os.path.exists("assets/images/contact_hero_consultant@2x.png"):
        save_variants("assets/images/contact_hero_consultant@2x.png", "assets/images/opt", "contact_hero_consultant", [500, 684], has_alpha=False, avif_q=62, webp_q=82, jpg_q=82)

    # 11. Blog heroes & cards
    if os.path.exists("assets/images/blog_hero_photo.jpg"):
        save_variants("assets/images/blog_hero_photo.jpg", "assets/images/opt", "blog_hero_photo", [449], has_alpha=False, avif_q=62, webp_q=82, jpg_q=82)
    for stem in ["blog_hero", "blog_consultation", "blog_lifestyle", "blog_styling_care", "before_after", "clinic_interior", "lifestyle_water", "what_is_hair_patching"]:
        src = f"assets/images/{stem}.jpg"
        if os.path.exists(src):
            save_variants(src, "assets/images/opt", stem, [540, 960], has_alpha=False, avif_q=60, webp_q=80, jpg_q=80)
    for p in sorted(glob.glob("assets/images/blog_card_*.jpg")):
        stem = os.path.splitext(os.path.basename(p))[0]
        save_variants(p, "assets/images/opt", stem, [228], has_alpha=False, avif_q=60, webp_q=80, jpg_q=80)

    # 12. Products catalog tiles (40 large PNGs -> 400w & 720w)
    product_pngs = [
        p for p in sorted(glob.glob("assets/images/products/*.png"))
        if not os.path.basename(p).startswith("patch_")
    ]
    for p in product_pngs:
        stem = os.path.splitext(os.path.basename(p))[0]
        save_variants(p, "assets/images/products/opt", stem, [400, 720], has_alpha=False, avif_q=60, webp_q=80, jpg_q=80)

    print(f"Done! Processed {len(product_pngs)} product PNGs + all site images.")


if __name__ == "__main__":
    main()
