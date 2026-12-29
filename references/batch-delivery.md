# Batch illustrated DOCX delivery

## Source format

One Markdown file per article. Figures are declared with a placeholder line:

```
%%IMG%% 图1　结构：把条件化前后的两条路径画在同一张图上
```

The placeholder count must equal the number of image paths passed to the
renderer, and the order must match. Captions are rendered centred and grey.

## Build

```text
node scripts/build_docx_img.js article.md article.docx figs/01.png ... figs/06.png
```

The renderer reads PNG and JPEG dimensions from file headers and sets
`wp:extent` accordingly; do not assume a fixed aspect ratio from the extension.

## Verification scope

`scripts/verify_docx_batch.py` checks, deterministically and offline:

| Check | Reason |
| --- | --- |
| media file count equals placeholder count | no missing or duplicate figure |
| media names and order match the image arguments | figure-caption alignment |
| images decode as PNG | no truncated or mislabelled payload |
| `wp:extent` is uniform and matches the intended display size | no stretched figure |
| caption count and section count | structure survived the render |
| non-whitespace character count against a reconciliation of the Markdown source | body text was neither dropped nor duplicated |
| required terms, banned wording, original-figure declaration | audit fixes reached the deliverable |

Reconciliation formula used by the verifier:

```text
expected = source_nonspace + caption_length_sum - 4 * bold_marker_pairs - 10
```

The last two terms account for `**` markers and quote/reference markers that do
not appear in the DOCX body. Treat this as a change-detection check, not a
word-count definition.

## Receipt

Report: figure count, source and displayed sizes, image order, caption count,
section count, body characters, checks run, and what was *not* checked (for
example visual aesthetics or reading comprehension). Never display a passing
claim for a check that was not run.
