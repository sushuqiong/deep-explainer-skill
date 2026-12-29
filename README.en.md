<div align="center">
  <img src="assets/repo-cover.svg" alt="Deep Explainer Skill cover" width="880">
</div>

# Deep Explainer Skill

[![Agent Skills](https://img.shields.io/badge/Agent%20Skills-SKILL.md-0f766e)](SKILL.md)
[![Validate](https://github.com/sushuqiong/deep-explainer-skill/actions/workflows/validate.yml/badge.svg)](https://github.com/sushuqiong/deep-explainer-skill/actions/workflows/validate.yml)
[![Pages](https://img.shields.io/badge/docs-GitHub%20Pages-315f8a)](https://sushuqiong.github.io/deep-explainer-skill/en.html)

[中文](README.md) · [Live demo](https://sushuqiong.github.io/deep-explainer-skill/en.html) · [Collection](https://sushuqiong.github.io/agent-skills-showcase/)

An Agent Skill for producing rigorous, non-obvious Chinese science explainers with
original geometric figures and batch-verified illustrated DOCX delivery.

It complements [ai-knowledge-writing-skill](https://github.com/sushuqiong/ai-knowledge-writing-skill),
which handles source verification, privacy review and the general seven-step
writing workflow. This repository adds four production gates and deliberately
does not restate that workflow. See [boundary-with-writing-skill.md](references/boundary-with-writing-skill.md).

## Install

```text
npx skills add sushuqiong/deep-explainer-skill --skill deep-explainer-skill -g -y
```

## Four gates

| Gate | Purpose | Detailed reference |
| --- | --- | --- |
| G1 Topic depth | Novelty test, reject introductory topics and batch-internal overlap | [topic-map.md](references/topic-map.md) |
| G2 Original figures | Geometric redraw, glyph bounds and text-overlap checks | [figure-pipeline.md](references/figure-pipeline.md) |
| G3 Scientific audit | Concept-confusion pairs and wording rules | [scientific-audit.md](references/scientific-audit.md) |
| G4 Batch delivery | `%%IMG%%` Markdown, DOCX build, adversarial verification | [batch-delivery.md](references/batch-delivery.md) |

`SKILL.md` keeps only triggers, routing and non-negotiable gates; detailed
knowledge is loaded progressively from `references/` and `recipes/`.

## Worked examples

`examples/articles/` holds eight audited Markdown sources from a delivered batch
covering conditioning, sampling units, data geometry, data splitting,
evaluation, time-to-event, selective reporting and measurement error.
`assets/cases/` holds one original concept figure per article. They show the
format, not a topic list to reuse.

## Local tools

Deterministic, offline, no model calls.

```text
python scripts/check_figures.py --dir assets/cases
python scripts/validate_package.py
python -m unittest discover -s tests -v
node scripts/build_docx_img.js <md> <docx> <six PNGs>
python scripts/verify_docx_batch.py --md <md> --docx <docx> --figs <six PNGs>
```

## Verification scope

Automated checks cover package structure, links, figure format and uniform size,
DOCX image/text consistency and unit tests. `evals/cases.json` contains manual
evaluation cases, not automated tests. No passing claim is displayed for a check
that was not run; the verification receipt states the scope and its limits.

## License

Code and documentation: [MIT](LICENSE). Original concept figures and example
text: CC BY 4.0, see [ASSET-NOTICE.md](ASSET-NOTICE.md).
