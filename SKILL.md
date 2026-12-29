---
name: deep-explainer-skill
description: An Agent Skill for producing rigorous, non-obvious Chinese science explainers with original geometric figures and batch-verified illustrated DOCX delivery. Use when the task asks for several in-depth WeChat (公众号) articles on data analysis, medical AI or bioinformatics, requires topic novelty beyond common introductory material, needs original concept figures, or calls for an adversarial check of statistical wording and image/text consistency. It complements ai-knowledge-writing-skill by handling topic depth, figure production and scientific-phrasing audit, not source verification, privacy review or the general seven-step writing workflow.
---

# Deep Explainer Skill

Turn a domain into a batch of deep, readable, illustrated Chinese explainers whose
statistical wording can be checked. Use the smallest route that satisfies the
request. This skill does not replace a general writing workflow; it adds four
production gates that ordinary article generation does not have.

## Route first

| Request | Route |
| --- | --- |
| Turn supplied material, a paper or a link into one article; verify changing facts; privacy audit | `ai-knowledge-writing-skill` |
| One batch of several in-depth topics, with original figures and illustrated DOCX | this skill |
| Producing several articles without figures | `ai-knowledge-writing-skill` plus [topic-map.md](references/topic-map.md) |
| Checking statistical wording of an existing draft | [scientific-audit.md](references/scientific-audit.md) only |

Do not load the whole skill for a single figure or a single wording question.

## Four non-negotiable gates

| Gate | Requirement | Stop condition |
| --- | --- | --- |
| G1 Topic depth | Each topic must name a mechanism, a failure mode or an evaluation boundary, not a definition. Run the novelty test in [topic-map.md](references/topic-map.md). | Topic is a common introductory item or overlaps another topic in the same batch. |
| G2 Original figures | Every figure is redrawn from the concept with geometric primitives. No screenshots, no video frames, no copied illustrations. Run [figure-pipeline.md](references/figure-pipeline.md) and `scripts/check_figures.py`. | Missing glyphs, out-of-bounds text, overlapping labels, or non-uniform canvas size. |
| G3 Scientific audit | Check the concept-confusion pairs in [scientific-audit.md](references/scientific-audit.md); remove invented concrete numbers, absolute claims and method-placement errors. | A claim cannot be stated with its required precondition. |
| G4 Batch delivery | Build DOCX with `scripts/build_docx_img.js`, then run `scripts/verify_docx_batch.py`. See [batch-delivery.md](references/batch-delivery.md). | Any check fails; do not report delivery on a successful save call alone. |

## Load progressively

- [topic-map.md](references/topic-map.md) — novelty test, eight worked topic families
- [figure-pipeline.md](references/figure-pipeline.md) — canvas, palette, glyph and overlap rules
- [scientific-audit.md](references/scientific-audit.md) — concept-confusion pairs and wording rules
- [batch-delivery.md](references/batch-delivery.md) — Markdown placeholder format and verification scope
- [boundary-with-writing-skill.md](references/boundary-with-writing-skill.md) — what is deliberately not repeated
- [recipes/batch-explainer.md](recipes/batch-explainer.md) — full batch recipe
- [recipes/figure-only.md](recipes/figure-only.md) — figure set recipe
- [recipes/wording-audit.md](recipes/wording-audit.md) — audit-only recipe

Load one primary recipe plus the references its gates require.

## Hard boundaries

- Do not invent study results, sample sizes, effect estimates, AUC values or
  thresholds and present them as observations. Use qualitative statements or
  clearly labelled hypothetical illustrations.
- Do not conflate concept pairs: FWER and FDR, AUC and decision-curve net benefit,
  Kaplan-Meier and cumulative incidence, cause-specific hazard and Fine-Gray,
  regression dilution and exposure misclassification, confounding and collider
  conditioning, batch effects and data leakage, winner's curse and publication bias.
- Keep caveats next to the claim they limit; define each technical term at first use
  with what problem it solves.
- Do not claim a check passed unless it was actually run. Record the verification
  scope and its limits.
- Do not use video frames, screenshots of other people's figures, or third-party
  assets as illustrations. State the original-figure declaration in the article.
- Prefer ASCII-safe notation when the target font lacks subscript, superscript or
  mathematical glyphs.

## Default output

For a batch, return the topic list with the novelty test result, the figure set,
the audited Markdown sources, the DOCX files, and a verification receipt naming
figure count and size, image order, caption count, character count, section count,
checks run, and remaining limitations.

## Optional local tools

Deterministic, offline, no network and no model calls.

```text
python scripts/check_figures.py --dir figs
node scripts/build_docx_img.js article.md article.docx figs/01.png figs/02.png
python scripts/verify_docx_batch.py --md article.md --docx article.docx --figs figs
python -m unittest discover -s tests -v
```

Requires Python 3 with Pillow and matplotlib for figures, Node.js with `docx`
for the illustrated DOCX renderer. The skill instructions themselves need neither.
