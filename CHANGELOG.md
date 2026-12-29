# Changelog

## v0.1.1

- `scripts/figure_canvas.py` now selects an installed CJK font (Microsoft YaHei,
  SimHei, Noto Sans CJK SC and fallbacks) instead of relying on matplotlib's
  default Verdana, which has no Chinese glyphs on a fresh Windows install.
- Renderer "Glyph ... missing from font" warnings are captured in `report()`
  alongside bounds warnings, so G2's stop condition actually fires on missing
  glyphs. `CN_FONT` is reported by the command-line smoke test.
- Documentation updated to match the implementation. Verified with Python
  3.13.12 + matplotlib 3.11.2 (Chinese labels, zero glyph warnings) and with
  the ASCII-only CI smoke test.

## v0.1.0

- Initial public release as a companion to `ai-knowledge-writing-skill`.
- Four production gates: topic depth, original geometric figures, adversarial
  scientific-wording audit, batch illustrated DOCX delivery.
- Progressive-loading layout: light `SKILL.md`, eight reference/recipe documents,
  three deterministic scripts plus a package validator.
- Eight worked Markdown examples and eight original figure thumbnails.
- 12 manual evaluation cases with an explicit scope statement.
- Bilingual README, bilingual GitHub Pages site, offline-first security policy,
  and a Ubuntu/Windows validation workflow.

### Scope of the initial release

Automated checks that were run: package structure, link integrity, figure format
and uniform size, unit tests. Manual evaluation cases are specifications and
were not turned into a passing-test claim. The eight example articles were
produced and verified in an earlier delivery; their DOCX files are not shipped
in this repository.
