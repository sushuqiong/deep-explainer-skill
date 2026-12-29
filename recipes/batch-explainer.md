# Recipe: one batch of deep illustrated explainers

1. **Scope.** Record domain, article count, length ceiling, output directory,
   and whether figures are required. Ask only a question that changes the artifact.
2. **G1.** Build a topic list with the four-part novelty test in
   [topic-map.md](../references/topic-map.md). Reject basics and internal overlaps.
3. **Draft.** For each article: four short sections, a takeaway, and six
   `%%IMG%%` placeholders with captions. Define terms at first use.
4. **G2.** Produce six figures per article using the roles and palette in
   [figure-pipeline.md](../references/figure-pipeline.md); run
   `scripts/check_figures.py`.
5. **G3.** Apply [scientific-audit.md](../references/scientific-audit.md) and
   keep a correction record.
6. **G4.** Render with `scripts/build_docx_img.js`, verify with
   `scripts/verify_docx_batch.py`, and issue a receipt per article.
7. **Report.** Topic novelty results, figure check totals, audit corrections,
   verification totals and limits.
