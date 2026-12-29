# Adversarial scientific-wording audit

Run this on the finished draft, not on the outline. The purpose is to catch
plausible-sounding statements that are technically wrong.

## Concept-confusion pairs

For each pair, state the distinction in the draft where both are relevant.

| Pair | Distinction that must survive |
| --- | --- |
| FWER / FDR | FWER bounds the probability of at least one false positive; FDR bounds the expected proportion of false positives among declared significant results |
| AUC / decision curve | AUC ranks observations; net benefit weighs true and false positives at a stated threshold probability; calibration is a third, separate property |
| Kaplan-Meier / CIF | With competing events, `1 - KM` overestimates the event probability; use cumulative incidence |
| Cause-specific hazard / Fine-Gray | Different questions about the same competing-risk data; do not interchange their interpretations |
| Regression dilution / exposure misclassification | The former is error in a continuous predictor flattening a slope; the latter is category error with different consequences |
| Confounding / collider conditioning | Adjusting for a common cause helps; conditioning on a common effect can create an association |
| Batch effect / leakage | A batch effect is a systematic technical difference; leakage is information crossing the evaluation boundary |
| Winner's curse / publication bias | The former is effect inflation conditional on being first or significant; the latter is selective publication of results |
| ICC / effective sample size | ICC describes within-cluster similarity; effective sample size is the consequence for precision |
| Compositional closure / zero inflation | Closure is the constant-sum constraint; zero inflation is a separate count-structure problem |

## Wording rules

1. **No invented concreteness.** Do not present made-up AUC values, risk
   percentages, odds ratios or sample sizes as observations. Prefer qualitative
   statements, or mark a value explicitly as a hypothetical illustration.
2. **Preconditions travel with the method.** "Permutation must be done at donor
   level" becomes "if the treatment effect between groups is being tested,
   permutation is applied to whole donor units".
3. **No contradiction between the opening example and the analysis.** If the
   example is restricted to inpatients, "whether admitted" is constant and
   cannot be a covariate. Fix the example or the claim.
4. **Method placement.** A diagnostic check and a correction method are not the
   same: calibration curves *check*, temperature scaling *corrects*.
5. **No absolutes.** Replace "always", "never", "solves" with the condition under
   which the statement holds, unless the statement is a mathematical identity.
6. **Term followed by purpose.** Each technical term is introduced with the
   problem it solves, in the same or the next sentence.
7. **Declaration matches genre.** Only state that a figure is not a video frame
   if the article actually originates from video analysis.

## Review record

Record each corrected item as: location, original wording, issue type, corrected
wording. Re-run the batch verifier after rebuilding the DOCX. A wording revision
that is not rebuilt into the deliverable is not a fix.
