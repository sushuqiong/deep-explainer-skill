# Recipe: figure set for an existing draft

1. Read the draft and assign six roles from
   [figure-pipeline.md](../references/figure-pipeline.md).
2. Redraw each concept geometrically on the shared canvas.
3. Run `scripts/check_figures.py --dir <figs>`; require zero bounds warnings,
   zero text-overlap pairs and uniform size.
4. Insert `%%IMG%%` caption lines in the draft in figure order.
5. Do not restate the article's argument in the figures; each figure should show
   a relation that prose alone cannot show.
