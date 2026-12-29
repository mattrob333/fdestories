---
id: "replacing-llms-with-rules-estimators-and-templates"
title: "Replacing LLMs with rules, estimators, and templates in Alion"
author: "Dmitrii Maslennikov"
organization: "Alion"
date: "2026-12-18"
url: "https://maslennikov.substack.com/p/where-i-took-the-llm-out-rules-estimators"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "latency-cost", "data-quality-silos", "handoff-maintainability"]
software_types: ["document-extraction-idp", "customer-support-automation"]
platforms_used: ["git"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Alion replaced single LLM calls with an evidence-fusion estimator for company headcount bands. The estimator uses about 40 signal types, hard floors, and inverse-variance fusion in log10 space. The team also used templates for welcome messages, pattern rules for chat moderation, and title rules plus a single write gate for profile roles."
key_takeaways: ["An estimator with floors and abstention beat a single LLM guess on coverage and auditability.", "Confidence thresholds gave downstream features a usable dial.", "Templates matched personalised messages on reply rate.", "Pattern rules handled moderation with self-explaining flags.", "A single write gate fixed role regression better than a better classifier."]
evidence_tier: "T2"
evidence_note: "First-hand account with production evaluation dates and git history cited."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected an LLM to be the obvious answer for headcount, moderation, and role classification. In practice, the model could not abstain or be audited, and the role bug came from six writers, not a weak classifier."
---

## Context

Alion replaced single LLM calls with an evidence-fusion estimator for company headcount bands. The estimator uses about 40 signal types, hard floors, and inverse-variance fusion in log10 space. The team also used templates for welcome messages, pattern rules for chat moderation, and title rules plus a single write gate for profile roles.



- **Other tools mentioned:** Alion

## What went wrong

- **LLM headcount guess could not abstain or be audited.** — *Root cause:* Model returned a band for unknown companies and ignored known facts such as 800 open roles.
- **Generic profile roles returned within a day.** — *Root cause:* Six different write paths wrote generic values without a common gate.
- **Chat moderation base rate was about one fraud-shaped message in 400.** — *Root cause:* A model call on every message would spend latency and cost mostly on clean text.
- **Personalised welcome messages did not improve reply rate.** — *Root cause:* Reply rate stayed flat at 4-5% whether personalised or not.

## How they fixed it

- **Built CompanySizeEstimator fusing point estimates with uncertainty and hard floors, abstaining when posterior is too wide.** — Boring signals such as office count, open-job volume, ATS vendor tier, and hiring flow carried most answers. Trade-off: Estimator still fails on job boards read as employers and global giants seen through a regional slice.
- **Used templates for welcome messages after onboarding.** — Reply rate was flat at 4-5% whether personalised or not. Trade-off: No personalisation gain measured.
- **Used pattern rules with no database and no model for chat moderation.** — 98.8% of messages passed untouched and every flag explained itself. Trade-off: False-positive rate was not measured.
- **Used title rules plus review for 4,762 profiles, then added one gate in the user update for every writer.** — The gate turned a sphere into a specific role before storage for all writers. Trade-off: 14 new specific roles had to be added where the directory had no good leaf.

## Measured outcomes and stack

- **Headcount estimator answered share**: 47% → 82% *(first-hand)*
- **Headcount estimator exact band**: 52% → 60.4% *(first-hand)*
- **Headcount estimator within one band**: 83% → 89.1% *(first-hand)*
- **Headcount estimator mean error in bands**: 0.75 → 0.56 *(first-hand)*
- **Chat messages passing untouched**: 98.8% *(first-hand)*
- **Generic profiles found in audit**: 4,762 *(first-hand)*
- **Stack:** models=LLM as one weighted vote in headcount estimator | orchestration/RAG=Inverse-variance fusion in log10 space, Hard floors from counted facts, Pattern rules for chat moderation, Title rules for profile roles | enterprise=Production database, Git history

## Playbook steps

- Check if the model can abstain and if its answer can be audited.
- Check if a rule, estimator, or template can use facts already in the database.
- Check if the base rate is tiny before calling a model on every row.
- Measure if better text moves the outcome before personalising.
- Count write paths for a field and put one gate in front of the store.
- **Trap / anti-pattern:** Asking an LLM for a band on unknown companies and accepting a confident guess.
- **Trap / anti-pattern:** Improving one writer while six paths write the same field.
- **Trap / anti-pattern:** Calling a model on every chat message when fraud is about one in 400.
- **Trap / anti-pattern:** Personalising welcome messages without evidence that reply rate moves.
- **Ask on scoping call:** Can the model say I don't know?
- **Ask on scoping call:** Can a wrong answer be audited to a specific fact?
- **Ask on scoping call:** What facts already exist in the database?
- **Ask on scoping call:** What is the base rate of the bad case?
- **Ask on scoping call:** Does quality change the measured outcome?

## Key takeaways

- An estimator with floors and abstention beat a single LLM guess on coverage and auditability.

- Confidence thresholds gave downstream features a usable dial.

- Templates matched personalised messages on reply rate.

- Pattern rules handled moderation with self-explaining flags.

- A single write gate fixed role regression better than a better classifier.

## Evidence

**T2** — First-hand account with production evaluation dates and git history cited.

## Source

[Dmitrii Maslennikov](https://maslennikov.substack.com/p/where-i-took-the-llm-out-rules-estimators) · Alion · 2026-12-18
