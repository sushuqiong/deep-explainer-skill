"""Adversarial verification of one illustrated DOCX against its Markdown source.

    python scripts/verify_docx_batch.py --md article.md --docx article.docx \
        --figs figs/01.png figs/02.png [--max-chars 1500] [--extent 560 381] \
        [--terms 净获益 阈值概率] [--banned "<word>"] [--declaration 原创示意图]

Deterministic and offline. Prints a receipt and exits non-zero on any failure.
"""
from __future__ import annotations
import argparse, glob, hashlib, io, os, re, sys, zipfile
from xml.etree import ElementTree as ET
from docx import Document
from PIL import Image

A = "{http://schemas.openxmlformats.org/drawingml/2006/main}"
B = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"
WP = "{http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing}"
R = "{http://schemas.openxmlformats.org/package/2006/relationships}"

def md5(b): return hashlib.md5(b).hexdigest()

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--md", required=True)
    ap.add_argument("--docx", required=True)
    ap.add_argument("--figs", nargs="+", required=True)
    ap.add_argument("--max-chars", type=int, default=1500)
    ap.add_argument("--extent", nargs=2, type=int, default=[560, 381])
    ap.add_argument("--min-sections", type=int, default=4)
    ap.add_argument("--terms", nargs="*", default=[])
    ap.add_argument("--banned", nargs="*", default=[])
    ap.add_argument("--declaration", default="原创示意图")
    a = ap.parse_args()

    src = open(a.md, encoding="utf-8").read()
    caps_md = [l.replace("%%IMG%% ", "", 1) for l in src.splitlines() if l.startswith("%%IMG%%")]
    n = len(a.figs)
    z = zipfile.ZipFile(a.docx)
    for name in z.namelist():
        if name.endswith((".xml", ".rels")):
            ET.fromstring(z.read(name))
    media = [x for x in z.namelist() if x.startswith("word/media/") and not x.endswith("/")]
    zmd = {md5(z.read(x)) for x in media}
    m = sum(md5(open(f, "rb").read()) in zmd for f in a.figs)

    rels = ET.fromstring(z.read("word/_rels/document.xml.rels"))
    rmap = {r.get("Id"): r.get("Target") for r in rels.findall(R + "Relationship")}
    doc = ET.fromstring(z.read("word/document.xml"))
    seq = ["word/" + rmap[b.get(B + "embed")].lstrip("/") for b in doc.iter(A + "blip")]
    order = len(seq) == n and all(md5(z.read(seq[k])) == md5(open(a.figs[k], "rb").read()) for k in range(n))
    ext = [(round(int(e.get("cx")) / 914400 * 96), round(int(e.get("cy")) / 914400 * 96))
           for e in doc.iter(WP + "extent")]

    d = Document(a.docx)
    paras = [x.text for x in d.paragraphs]
    full = "\n".join(paras)
    caps = [t for t in paras if re.match(r"^图\d+ ", t.strip())]
    chars = len(re.sub(r"\s", "", full))
    bl = [r.text[:20] for x in d.paragraphs for r in x.runs if r.bold and len(r.text) > 40]
    miss = [k for k in a.terms if k not in full]
    banned = [b for b in a.banned if b in full]
    sect = len([t for t in paras if re.match(r"^[一二三四五六七八]、|^收尾", t)])
    placeholder = any(x in full for x in ["%%IMG%%", "TODO", "TBD", "占位"])

    body = "\n".join(l for l in src.splitlines() if not l.startswith("%%IMG%%"))
    src_chars = len(re.sub(r"\s", "", body))
    capsum = sum(len(re.sub(r"\s", "", c)) for c in caps_md)
    bold_pairs = src.count("**") // 2
    expected = src_chars + capsum - 4 * bold_pairs - 10

    conds = {
        "xml_valid": True,
        "media_count": len(media) == n,
        "media_md5": m == n,
        "image_order": order,
        "caption_count": len(caps) == n,
        "length": chars <= a.max_chars,
        "no_placeholder": not placeholder,
        "terms_present": not miss,
        "banned_absent": not banned,
        "no_abnormal_bold": not bl,
        "declaration": a.declaration in full,
        "png_format": all(x.lower().endswith(".png") for x in media) and
                      all(Image.open(io.BytesIO(z.read(x))).format == "PNG" for x in media),
        "extent": sorted(set(ext)) == [tuple(a.extent)],
        "sections": sect >= a.min_sections,
        "body_reconciled": abs(chars - expected) <= 5,
    }
    print("RECEIPT", os.path.basename(a.docx))
    print("  figures", n, "media", len(media), "md5_matched", m, "order_ok", order)
    print("  extent", sorted(set(ext)), "captions", len(caps), "sections", sect)
    print("  body_chars", chars, "expected", expected, "source_chars", src_chars)
    print("  missing_terms", miss, "banned_hits", banned, "abnormal_bold", len(bl))
    failed = [k for k, v in conds.items() if not v]
    print("  CHECKS", len(conds), "FAILED", failed)
    print("  SCOPE: deterministic structure/image/wording checks only;")
    print("         visual aesthetics, reading comprehension and source facts are NOT checked here.")
    return 1 if failed else 0

if __name__ == "__main__":
    sys.exit(main())
