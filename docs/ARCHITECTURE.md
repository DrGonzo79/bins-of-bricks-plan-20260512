# Architecture

## System overview

1. **Upload app** collects guided photos, theme hints, and bin metadata.
2. **Vision pipeline** segments photos, normalizes color, and predicts piece families with confidence.
3. **Inventory aggregator** converts predictions into estimated quantities with uncertainty bands.
4. **Set-matching engine** compares inventory against retired-set manifests and ranks candidates by coverage, confidence, and expected value.
5. **Sourcing engine** produces missing-piece carts and substitution options.
6. **Review console** routes low-confidence/high-value candidates to human QA.
7. **Report app** presents the rebuild dashboard, unlocks downloads, and tracks outcomes.

## AI/model strategy

- Start with multimodal models and conventional CV for coarse segmentation; fine-tune only after collecting labeled pile images.
- Use constrained classification rather than universal part ID: launch with the core 200 bricks covering a large share of UCS/modular builds.
- Treat model output as probabilistic inventory. The solver should accept ranges, not single exact counts.
- Human-in-the-loop for paid reports protects trust and generates labels.

## Matching strategy

`score = weighted_coverage * value_multiplier * confidence_penalty * sourcing_feasibility`

Inputs:

- Part coverage and color-specific coverage.
- Missing-piece criticality.
- Estimated resale/display value.
- Sourcing availability and cost.
- Substitution safety.

## Integrations

- BrickLink / Pick a Brick links for sourcing.
- Rebrickable-like set manifest data where licensing permits.
- Stripe for paid reports and unlocks.
- PostHog or similar for funnel/product analytics.

## Observability

- Upload success/failure, photo quality score, model confidence distribution.
- Candidate match coverage, review override rate, false-positive reports.
- Report delivery time, unlock conversion, missing-piece clickouts.
- Customer-reported value recovered.
