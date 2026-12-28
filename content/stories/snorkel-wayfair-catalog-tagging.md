---
id: "snorkel-wayfair-catalog-tagging"
title: "How Wayfair checked labels supplied by merchants"
author: "Snorkel AI (Wayfair joint team)"
organization: "Snorkel / Wayfair"
date: "2024-10-01"
url: "https://snorkel.ai/customer-story/wayfair"
source_type: "case-study"
industries: ["retail-ecommerce"]
problem_types: ["data-quality-silos", "evaluation-measurement", "hallucination-reliability"]
software_types: ["catalog-enrichment", "computer-vision-inspection"]
platforms_used: ["snorkel"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Snorkel describes helping Wayfair classify products across a large catalog. Supplier labels varied in quality and left similar products in different categories."
key_takeaways: ["Combine labeling rules and compare their output with a reviewed sample.", "Inspect the categories where suppliers and models disagree."]
evidence_tier: "T3"
evidence_note: "Snorkel reports results on Wayfair’s catalog. The comparison uses supplier labels as a baseline."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Snorkel's customer story (October 1, 2024) describes Wayfair (Boston-based home goods/furniture e-commerce, ~22M customers, ~20K suppliers, over 40M products in the body text; the summary header says 30 million product catalog — the main text uses the larger figure). Search depends on tags (color, style, pattern) that supplier data supplied incompletely and inconsistently, and manual labeling required person-years. Wayfair had tried zero-shot CLIP for image retrieval: it worked well for about 5% of cases, made inaccurate high-confidence predictions, and could not supply all needed tags.

## What went wrong

- **Supplier labels are noisy ground truth.** Incomplete, inaccurate and inconsistent, with subjective manual labeling behind them; relying on suppliers also caused friction in supplier relationships.
- **Manual labeling does not scale.** Outsourced human-in-the-loop labeling took 8 weeks for just 6,000 images; labeling the whole catalog would require person-years and cannot keep pace with new inventory and evolving tags.
- **Generic foundation models miss domain nuance.** CLIP worked for ~5% of cases, with inaccurate high-confidence predictions, and high-value edge cases had little sample data.

## How they fixed it

- **Programmatic labeling with weak supervision.** Pre-trained foundation models prompted with tag concepts (e.g. 'Chevron area rugs') generated labeling functions; labels were filtered, denoised and refined into high-quality training sets.
- **Iterative data-centric workflow.** Preprocessing, curation and iterative development extracted visual information (style, pattern, theme) from millions of product images; model-guided error analysis (e.g. 'Geometric' mistaken for 'Chevron') generated targeted negative examples.
- **Validation in the loop.** Category managers, suppliers and data scientists could correct model errors and adjust validation datasets quickly, minimizing manual effort.

## Playbook steps

1. Treat the labeling function, not the model, as the product: 46 tag models in days came from programmatic labels, not from labeling 40M products by hand.
2. Measure against supplier labels as the baseline (20+ point boost) — supplier data is the status quo to beat, not a gold standard.
3. Build error analysis into the loop from the start; the confusing pairs (Geometric/Chevron) are where accuracy is won.
4. Keep humans validating and correcting in the loop (category managers, suppliers) rather than pretending automation removes judgment.

## Key takeaways

- Manual labeling took 8 weeks for just 6,000 images; the programmatic workflow labeled 10x faster than manual HITL, building 46 tag models within days instead of months.
- The resulting model performed 20 points better on average than models trained only on supplier-provided labels, and achieved a 98.97% win rate over previous category-specific baselines (99% in the header).
- Business outcomes reported: +7-point clickthrough ('view-read') and +5-point add-to-cart rates; Snorkel claims the team saved six years of employee effort by accelerating updates from months to hours.
- CLIP zero-shot worked for only ~5% of cases with inaccurate high-confidence predictions — the generic-model trap this case study is built around.

## Evidence

**T3** — Snorkel reports results on Wayfair’s catalog. The comparison uses supplier labels as a baseline.

## Source

[Snorkel AI (Wayfair joint team)](https://snorkel.ai/customer-story/wayfair) · Snorkel / Wayfair · 2024-10-01
