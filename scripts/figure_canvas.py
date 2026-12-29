"""Reusable geometric figure canvas for original concept diagrams.

Offline, deterministic, no network. Usage:

    from figure_canvas import canvas, head, T, finish
    fig, ax = canvas()
    head(ax, "Conditioning opens a path", "G1 / DAG")
    T(ax, 0.5, 0.5, "A  ->  C  <-  B")
    finish(fig, ax, "figs/01.png")
"""
from __future__ import annotations
import os
import warnings
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib import font_manager

# A bare matplotlib install defaults to Verdana/DejaVu Sans on many Windows
# setups, which has no CJK glyphs. Pick an installed CJK font when available so
# Chinese labels never turn into boxes; CI hosts without one still run the
# ASCII-only smoke test through DejaVu Sans.
_CJK_CANDIDATES = ["Microsoft YaHei", "SimHei", "Noto Sans CJK SC",
                   "Source Han Sans SC", "WenQuanYi Micro Hei"]
_installed = {f.name for f in font_manager.fontManager.ttflist}
CN_FONT = next((f for f in _CJK_CANDIDATES if f in _installed), None)
plt.rcParams["font.family"] = "sans-serif"
plt.rcParams["font.sans-serif"] = ([CN_FONT] if CN_FONT else []) + ["DejaVu Sans"]
plt.rcParams["axes.unicode_minus"] = False

BG = "#0B1626"; GRID = "#25436B"; AXIS = "#7FA6D9"
WHITE = "#EAF2FB"; SUB = "#9FB3CC"; DIM = "#5C7391"
YEL = "#FFD15C"; CYAN = "#4CC9F0"; ORANGE = "#FF8A5B"
PURPLE = "#B69CFF"; GREEN = "#63D6A4"
FIGW, FIGH = 6.76, 4.6
DPI = 150
ACCENTS = [YEL, CYAN, ORANGE, PURPLE, GREEN]

_WARN: list[tuple] = []
_OVERLAP: list[tuple] = []


def canvas(figsize=(FIGW, FIGH)):
    fig = plt.figure(figsize=figsize, dpi=DPI, facecolor=BG)
    ax = fig.add_axes([0, 0, 1, 1])
    ax.set_xlim(0, 1); ax.set_ylim(0, 1); ax.axis("off")
    ax.set_facecolor(BG)
    return fig, ax


def T(ax, x, y, s, c=WHITE, fs=14, ha="center", va="center",
      w="normal", z=8, weight=None):
    return ax.text(x, y, s, color=c, fontsize=fs, ha=ha, va=va,
                   weight=weight or w, zorder=z)


def head(ax, title, tag, accent=YEL):
    T(ax, 0.045, 0.940, title, WHITE, 19, ha="left", va="top", w="bold")
    T(ax, 0.955, 0.945, tag, accent, 12, ha="right", va="top")
    ax.plot([0.045, 0.16], [0.862, 0.862], color=accent, lw=3,
            solid_capstyle="round")


def rule(ax, x0, x1, y, c=GRID, lw=1.2):
    ax.plot([x0, x1], [y, y], color=c, lw=lw, zorder=1)


def node(ax, x, y, label, c=YEL, r=0.055, fs=13):
    from matplotlib.patches import Circle
    ax.add_patch(Circle((x, y), r, facecolor=BG, edgecolor=c, lw=2.2, zorder=4))
    T(ax, x, y, label, c, fs, w="bold", z=6)


def arrow(ax, x0, y0, x1, y1, c=CYAN, lw=2.0):
    ax.annotate("", xy=(x1, y1), xytext=(x0, y0),
                arrowprops=dict(arrowstyle="-|>", color=c, lw=lw,
                                shrinkA=0, shrinkB=0, mutation_scale=13),
                zorder=3)


def finish(fig, ax, path, overlap_threshold=0.004):
    """Check glyphs, bounds and text overlap, then save the PNG."""
    with warnings.catch_warnings(record=True) as caught:
        warnings.simplefilter("always")
        fig.canvas.draw()
        r = fig.canvas.get_renderer()
    for wm in caught:
        msg = str(wm.message)
        if "missing from font" in msg or "Glyph" in msg:
            _WARN.append((path, "glyph", msg[:120]))
    W, H = fig.get_figwidth() * DPI, fig.get_figheight() * DPI
    boxes = []
    for tx in ax.texts:
        bb = tx.get_window_extent(renderer=r)
        boxes.append((tx.get_text(), bb.x0 / W, bb.x1 / W, bb.y0 / H, bb.y1 / H))
    for text, x0, x1, y0, y1 in boxes:
        if x0 < -0.002 or y0 < -0.002 or x1 > 1.002 or y1 > 1.002:
            _WARN.append((path, "bounds", text[:24]))
    for i in range(len(boxes)):
        for j in range(i + 1, len(boxes)):
            a, b = boxes[i], boxes[j]
            ix = min(a[2], b[2]) - max(a[1], b[1])
            iy = min(a[4], b[4]) - max(a[3], b[3])
            if ix > overlap_threshold and iy > overlap_threshold:
                _OVERLAP.append((path, a[0][:24], b[0][:24],
                                 round(ix, 3), round(iy, 3)))
    os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
    with warnings.catch_warnings(record=True) as caught2:
        warnings.simplefilter("always")
        fig.savefig(path, dpi=DPI, facecolor=BG)
    for wm in caught2:
        msg = str(wm.message)
        if ("missing from font" in msg or "Glyph" in msg) and \
                (path, "glyph", msg[:120]) not in _WARN:
            _WARN.append((path, "glyph", msg[:120]))
    plt.close(fig)


def report():
    """Return (glyph_or_bounds_warnings, overlap_pairs); both should be empty."""
    return list(_WARN), list(_OVERLAP)


if __name__ == "__main__":
    import sys
    out = sys.argv[1] if len(sys.argv) > 1 else "figs/example.png"
    fig, ax = canvas()
    head(ax, "Original geometric figure", "EXAMPLE")
    T(ax, 0.5, 0.5, "Concept -> structure -> boundary", CYAN, 16)
    finish(fig, ax, out)
    w, o = report()
    print("CN_FONT", CN_FONT or "none (ASCII-only fallback)")
    print("WARN", len(w), "OVERLAP", len(o))
    print("SAVED", out)
