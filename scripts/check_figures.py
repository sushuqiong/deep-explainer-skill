"""Check a directory of delivered figures: format, uniform size, optional text layout.

    python scripts/check_figures.py --dir figs
    python scripts/check_figures.py --dir figs --layout figs/layout.json

`layout.json` is an optional list of {"file": "...", "boxes": [[x0,x1,y0,y1], ...]}
in fractions of the canvas, produced by a drawing script for bounds/overlap checks.
"""
from __future__ import annotations
import argparse, json, os, sys
from PIL import Image

def check_sizes(d):
    sizes, bad = set(), []
    files = sorted(f for f in os.listdir(d) if f.lower().endswith((".png", ".jpg", ".jpeg")))
    if not files:
        return [], ["no image files found"]
    for f in files:
        p = os.path.join(d, f)
        try:
            with Image.open(p) as im:
                im.verify()
            with Image.open(p) as im:
                sizes.add(im.size)
        except Exception as e:
            bad.append((f, "decode", str(e)))
    if len(sizes) > 1:
        bad.append(("set", "non-uniform size", sorted(sizes)))
    return files, bad

def check_layout(rows, threshold=0.004):
    bad = []
    for row in rows:
        name = row.get("file", "?")
        boxes = row.get("boxes", [])
        for k, b in enumerate(boxes):
            x0, x1, y0, y1 = b
            if x0 < -0.002 or y0 < -0.002 or x1 > 1.002 or y1 > 1.002:
                bad.append((name, "bounds", k, b))
        for i in range(len(boxes)):
            for j in range(i + 1, len(boxes)):
                a, c = boxes[i], boxes[j]
                ix = min(a[1], c[1]) - max(a[0], c[0])
                iy = min(a[3], c[3]) - max(a[2], c[2])
                if ix > threshold and iy > threshold:
                    bad.append((name, "overlap", i, j, round(ix, 3), round(iy, 3)))
    return bad

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dir", required=True)
    ap.add_argument("--layout", default=None)
    a = ap.parse_args()
    files, bad = check_sizes(a.dir)
    print("IMAGES", len(files), "SIZES", sorted({Image.open(os.path.join(a.dir, f)).size for f in files}))
    if a.layout:
        rows = json.load(open(a.layout, encoding="utf-8"))
        bad += check_layout(rows)
        print("LAYOUT_ROWS", len(rows))
    for x in bad:
        print("ISSUE", x)
    print("TOTAL_ISSUES", len(bad))
    return 1 if bad else 0

if __name__ == "__main__":
    sys.exit(main())
