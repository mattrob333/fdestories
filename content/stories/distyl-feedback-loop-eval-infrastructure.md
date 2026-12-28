---
id: "distyl-feedback-loop-eval-infrastructure"
title: "Which users disappear from the feedback queue?"
author: "Ravi Bhandia"
organization: "Distyl"
date: "2026-08-19"
url: "https://www.distyl.ai/blog/engineering/your-ai-feedback-loop-is-only-as-strong-as-your-evaluation-infrastructure"
source_type: "engineering-blog"
industries: ["healthcare", "insurance"]
problem_types: ["evaluation-measurement", "data-quality-silos", "production-monitoring-drift", "hallucination-reliability"]
software_types: ["prior-authorization-automation", "rag-enterprise-search", "agentic-workflow"]
platforms_used: []
engagement_phases: ["evaluation-hardening", "production-rollout", "data-integration", "handoff-maintenance"]
summary: "Distyl describes how it evaluates feedback on prior authorization work. A large volume of feedback can leave entire types of cases unexamined."
key_takeaways: ["Compare reviewed cases with the mix of requests the service actually handles.", "Sample underrepresented categories before changing the model."]
evidence_tier: "T2"
evidence_note: "Distyl draws on prior authorization work. The useful sampling categories depend on which cases reviewers see."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Distyl engineering (Ravi Bhandia, 2026-08-19) frames evaluation infrastructure as the compounding advantage enterprise AI teams can actually build (they cannot retrain foundation models). The article teaches three measurements for whether a feedback loop reflects production reality, anchored by a prior-authorization deployment where evidence asymmetry between AI and humans masqueraded as recall failure.

## What went wrong

- **Evidence asymmetry.** Fax-only packets lacked clinical evidence that human approvers saw in the EMR; auto-approval decisions were being compared against human decisions made on more information.
- **Blind segments.** Segmentation rules classifying only 40% of traffic leave 60% invisible, where the worst failures may hide.
- **Shallow segmentation.** Slicing by procedure type and age while failures are driven by document count, conflicting evidence or scan quality gives coverage without explanation.
- **False precision.** Small per-segment samples (30 cases) make an 85% score meaningless (±13% margin at 95% confidence).

## How they fixed it

- **Segment production traffic** with deterministic rules first, then LLM classifiers for fuzzy attributes; check eval-set distribution against production segment distribution automatically.
- **Route unsupported inputs separately.** Fax-only cases with insufficient clinical evidence need segmentation and different routing until the system has access to required evidence.
- **Compute margin of error per segment** and prioritize widening the segments with the widest margins.
- **Sample production cases regularly** and let manual review surface new dimensions until review stops surfacing surprises.

## Playbook steps

1. Before trusting a production metric, sample the failures and check whether AI and humans had the same evidence — evidence gaps look exactly like model errors.
2. Define segmentation rules that capture performance-relevant attributes; measure coverage and density, not just segment count.
3. Require a minimum eval count per segment based on margin of error (150 cases ≈ ±5.7% at 85% accuracy; 30 cases ≈ ±13%).
4. Turn every discovered attribute into a routing rule and eval coverage, then re-check production distribution quarterly.

## Key takeaways

- Prior-auth war story: apparent false negatives were often fax packets with 'little or no clinical evidence, and in some cases only a cover sheet' while approvers had additional EMR context — 'the AI system and the human reviewers were not making decisions from the same evidence.' The metric looked like model failure; the real problem was traffic outside the supported input boundary.
- Measure segmentation coverage (what share of production traffic do rules classify? If 40%, 60% is a blind spot), segmentation density (do rules slice along the attributes that explain failures, not just obvious ones?), and eval confidence (30 cases at 85% accuracy means a ±13% margin — true accuracy could be 72–98%; 150 cases gives ±5.7%).
- Aggregate numbers mask segment failure: 95% on straightforward cases and 60% on complex ones looks fine in the mean.
- Start with deterministic segmentation (document over 20 pages? patient under 18?), then use a small LLM classifier for attributes filters cannot catch (frustrated tone, handwriting, poor scan quality).
- Pre-launch eval sets rarely catch production evidence mismatches — finding them requires sampling production cases, turning attributes into segmentation rules, routing logic and eval coverage.

## Evidence

**T2** — Distyl draws on prior authorization work. The useful sampling categories depend on which cases reviewers see.

## Source

[Ravi Bhandia](https://www.distyl.ai/blog/engineering/your-ai-feedback-loop-is-only-as-strong-as-your-evaluation-infrastructure) · Distyl · 2026-08-19
