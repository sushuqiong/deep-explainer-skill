# Worked examples

Eight audited Markdown sources (`articles/`) and one original figure thumbnail
per source (`assets/cases/`) from a delivered batch of Chinese explainers on
data analysis, medical AI and bioinformatics.

They demonstrate the source format (`%%IMG%%` caption lines), the six-figure
roles, the wording rules and the original-figure declaration. They are examples
of the format, not a topic list to reproduce; run the novelty test in
`references/topic-map.md` for a new batch.

The full DOCX deliverables of that batch are not included here. Rebuild one with:

```text
node scripts/build_docx_img.js examples/articles/A.md dist/A.docx <six PNG paths>
```

Figure thumbnails are original concept diagrams drawn for explanation, under the
repository's CC BY 4.0 terms for assets; code is MIT. See `LICENSE` and
`ASSET-NOTICE.md`.
