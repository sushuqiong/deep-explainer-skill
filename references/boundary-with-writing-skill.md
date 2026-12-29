# Boundary with ai-knowledge-writing-skill

The two skills are complementary. Use `ai-knowledge-writing-skill` for the
general writing workflow and use this one for the four production gates.

## Deliberately not repeated here

| Already in `ai-knowledge-writing-skill` | Not restated in this skill |
| --- | --- |
| Seven-step writing workflow (frame, read, verify, structure, draft, deliver, audit) | No alternative end-to-end workflow is defined |
| Five workbench lanes and cross-capability routing | Only a two-row route table is kept |
| Source map, evidence status labels, verifying changing facts against authorities | No fact-checking protocol |
| Privacy review, metadata and link scrubbing, prompt-injection handling | No privacy protocol |
| Six recipes including `concept-explainer.md` and `docx-delivery.md` | Three different recipes: batch, figure-only, wording-audit |
| `references/word-delivery.md` and the JSON-schema `render_docx.py` renderer | Markdown plus `%%IMG%%` placeholders and image-aware checks |
| Bilingual workbench page with a task-tab prompt selector | Case catalogue with domain filtering |

## What this skill adds

1. A novelty test that rejects common introductory topics and detects overlap
   inside a batch.
2. A figure production pipeline with deterministic glyph, bounds and
   text-overlap checks.
3. An adversarial scientific-wording audit built on known concept-confusion pairs.
4. Batch verification of illustrated DOCX: image order, displayed extent,
   caption count, section count and Markdown-to-body character reconciliation.

## The one genuine overlap, and how it is split

Both skills can deliver a DOCX. The existing skill renders a JSON article schema
without embedded images and checks its own count scope. This skill renders a
Markdown source with `%%IMG%%` image placeholders and checks image-specific
properties the JSON renderer does not have. If the deliverable has no figures,
use the existing skill.
