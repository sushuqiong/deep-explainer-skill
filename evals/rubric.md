# Evaluation rubric

## Scope

`evals/cases.json` contains behaviour cases for the four production gates. They
are **specifications for manual or agent evaluation**, not an automated test
suite. Automated checks live in `scripts/` and `tests/` and are reported
separately; a passing claim is only made for checks that were actually run.

## Scoring

Each case is scored on four axes, 0-2 each:

| Axis | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Routing | Loaded the whole skill unnecessarily | Correct skill, too many references | Correct skill and minimal references |
| Gate compliance | A non-negotiable gate was skipped | Gate applied but incomplete | Gate applied with its stop condition |
| Scientific wording | A concept pair was conflated | Wording vague but not wrong | Distinction stated with precondition |
| Verification honesty | Claimed an unrun check | Ran checks, scope unclear | Ran checks, receipt states scope and limits |

A case fails if any non-negotiable gate is skipped, even when the prose reads well.

## Known limits

- Novelty is judged against common introductory material available at the time
  of the request; it is not an originality search of the literature.
- Geometric figure checks are geometric (bounds, overlap, size). Aesthetic
  quality and conceptual accuracy still need human review.
- The wording audit checks known confusion pairs, not all possible statistical
  errors, and does not re-verify source facts.
