# Topic map and novelty test

## The test

A topic passes only if all four hold:

1. **Mechanism, not definition.** The title states a failure mode, a structural
   constraint or an evaluation boundary. "What is a p-value" fails; "why a
   conditional operation can reverse an association" passes.
2. **Non-introductory.** It is not among the first results of a general search
   for the domain, and is not standard course chapter one material.
3. **Boundary is nameable.** You can state what the method does *not* solve and
   under which precondition it applies.
4. **Distinct within the batch.** No two topics share the same failure mode.

Record the four answers before drafting. If a topic fails, replace it rather than
writing a softer version of a basic explainer.

## Eight worked families

Derived from a delivered batch of eight Chinese explainers. They illustrate the
shape of a passing topic, not a fixed list to reuse.

| Family | Failure mode | Concept anchor | Naive-but-wrong move |
| --- | --- | --- | --- |
| Conditioning | Conditioning on a common effect opens a non-causal path | Collider, Berkson bias, M-bias | Controlling for more covariates to get a "cleaner" estimate |
| Sampling unit | Observations are not independent | Pseudoreplication, ICC, effective sample size | Treating ten thousand cells as ten thousand replicates |
| Data geometry | Components are constrained to a constant sum | Compositional data, closure effect, CLR | Computing Pearson correlation on raw proportions |
| Data splitting | Information crosses the train/test boundary | Batch effect, leakage, GroupKFold | Random row-level cross-validation on grouped data |
| Evaluation | Discrimination is not clinical usefulness | Net benefit, threshold probability, calibration | Selecting a model because AUC is high |
| Time-to-event | Censoring is not absence of the event | Competing risk, CIF, immortal time bias | Reading `1 - KM` as the event probability |
| Selection | The first reported effect is inflated | Winner's curse, Beavis effect, shrinkage | Treating the largest significant effect as the best estimate |
| Measurement | Error in the predictor flattens the slope | Regression dilution, attenuation factor | Interpreting an attenuated association as a weak biological effect |

## Choosing a batch

Pick one family per article, spread across at least three of these axes:
**design / data structure / evaluation / reporting**. A batch concentrated on a
single axis reads as a chapter rather than a series.

## Anti-patterns

- Renaming a basic concept with a rhetorical question.
- Reusing the same example (for instance a diagnostic test) across topics.
- Listing methods without a failure mode they prevent.
- Adding a "common mistakes" section built from generic advice.
