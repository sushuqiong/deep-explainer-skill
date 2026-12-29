# Original geometric figure pipeline

## Visual contract

Figures are redrawn from the concept with geometric primitives, not screenshots,
video frames, charts copied from papers, or third-party assets.

| Token | Value | Use |
| --- | --- | --- |
| `BG` | `#0B1626` | canvas background |
| `GRID` | `#25436B` | grid and structure lines |
| `AXIS` | `#7FA6D9` | axes and secondary structure |
| `WHITE` | `#EAF2FB` | primary text |
| `SUB` | `#9FB3CC` | secondary text |
| `YEL` | `#FFD15C` | first accent |
| `CYAN` | `#4CC9F0` | second accent |
| `ORANGE` | `#FF8A5B` | third accent |
| `PURPLE` | `#B69CFF` | fourth accent |
| `GREEN` | `#63D6A4` | confirmation accent |

Use a single canvas size for the whole set, for example `6.76 x 4.6` inches at
150 dpi (`1014 x 690` px). Keep title on the upper left, a short tag on the upper
right, a short accent rule below the title, and the explanation along the bottom.

## Six figure roles per article

A workable set covers: (1) the structure or state space, (2) the wrong move,
(3) the mechanism that explains it, (4) the correct method, (5) a boundary or
counterexample, (6) a decision or checklist. Six roles prevent six near-identical
diagrams.

## Deterministic checks

`scripts/check_figures.py` implements three checks that should gate delivery:

1. **Bounds.** Every text bounding box from `get_window_extent` must lie inside
   the canvas with a small margin.
2. **Overlap.** For each pair of text boxes, compute horizontal and vertical
   intersection; report a pair when both exceed `0.004` of canvas size. Shorten
   labels or separate lines rather than shrinking the font below readability.
3. **Uniformity.** All figures in the set share width, height and PNG format.

## Glyph safety

The target font (for example Microsoft YaHei) often lacks subscript, superscript,
check marks and mathematical angle brackets. Prefer `U1`, `U2`, `x_i`, `a_i`,
`|u.v| <= |u||v|` and plain words. A missing-glyph warning in the renderer is a
delivery failure, not a cosmetic note.

`scripts/figure_canvas.py` picks an installed CJK font automatically
(`Microsoft YaHei`, `SimHei`, `Noto Sans CJK SC`, `Source Han Sans SC`,
`WenQuanYi Micro Hei`) and falls back to `DejaVu Sans` on hosts without one;
`CN_FONT` reports the choice. The framework also captures matplotlib's
`Glyph ... missing from font` warnings into `report()` together with bounds
warnings, so a missing glyph satisfies the G2 stop condition instead of only
printing a console warning. On a host with no CJK font, use ASCII-only labels.

## Display size

In DOCX the figure is displayed at a fixed width so captions and page breaks stay
predictable. A `1014 x 690` source displayed at `560 x 381` px keeps text large
enough to read on a phone. Verify `wp:extent` rather than assuming it.

## Declaration

Every article ends with a short declaration that the figures are original
concept diagrams drawn for explanation. Do not add declarations about material
the article did not use.
