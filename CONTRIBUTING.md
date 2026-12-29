# Contributing

## Before a pull request

```text
python scripts/validate_package.py
python -m unittest discover -s tests -v
python scripts/check_figures.py --dir assets/cases
```

Keep `SKILL.md` light: triggers, routing and non-negotiable gates only. Put
detailed knowledge in `references/` and `recipes/` so it loads progressively.

## Ground rules

- Do not restate the seven-step workflow, workbench lanes, source verification
  or privacy protocol of `ai-knowledge-writing-skill`. Link to it instead.
- Add a confusion pair to `references/scientific-audit.md` only with the
  distinction that must survive, not a definition of both terms.
- New figures must be original geometric redraws with a uniform canvas and
  zero bounds/overlap issues.
- Distinguish automated checks, manual evaluations and external verification.
  Never display a passing claim for a check that was not run.
- No third-party assets, no video frames, no generated credentials.
