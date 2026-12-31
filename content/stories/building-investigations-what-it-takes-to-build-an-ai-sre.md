---
id: "building-investigations-what-it-takes-to-build-an-ai-sre"
title: "Two years of hardening incident.io's AI SRE after a working prototype"
author: "Martha Lambert"
organization: "incident.io Engineering"
date: "2026-10-01"
url: "https://incident.io/blog/building-investigations-what-it-takes-to-build-an-ai-sre"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "hallucination-reliability", "handoff-maintainability", "user-adoption-change-mgmt"]
software_types: ["sre-incident-investigation", "agentic-workflow"]
platforms_used: []
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "incident.io spent two years turning a promising incident investigation prototype into a product it trusted. The team built backtests that freeze past incidents, and reworked how findings are stored after free-form essays led the model to unsupported answers."
key_takeaways: ["Grade changes against a set of frozen past incidents before shipping them.", "Keep post-incident evidence out of replayed context.", "Store findings as structured, evidence-citing records."]
evidence_tier: "T2"
evidence_note: "First-hand retrospective by an engineer who worked on the product. It is also a build versus buy argument from the vendor and the available text reports no aggregate accuracy figures."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Investigations starts when a responder is paged. It looks across telemetry, recent deploys, past incidents, documents and code, then posts what it found in the incident channel. An early version diagnosed a real incident in November 2024, and the team expected to ship within weeks. Reaching a version it was confident in took two years.

## What went wrong

The team had to know whether a change helped or caused a regression elsewhere, including model upgrades. Replaying old incidents was hard because later information leaks in: the merged fix, the written post-mortem or a root cause posted in chat. Any of these inflates the score. Missing traces past their retention period can also lower it. The first findings format asked the model to write an essay about what was happening. It hallucinated often and talked itself into answers the evidence did not support.

## How they fixed it

The team backtests by freezing past incidents and running each new version of the system on identical inputs across a set of cases. Hypotheses are graded against what responders actually did, on a scale from 0% to 100%, and poor grades are investigated, sometimes revealing that the humans were wrong. Findings moved from essays to structured pieces tied to each data source, then to single records updated over time with citations. The harness fans out across sources in parallel, synthesizes a hypothesis, and uses an adversarial agent that tries to disprove it before looping again.

## Key takeaways

- Grade changes against a set of frozen past incidents before shipping them.
- Keep post-incident evidence out of replayed context.
- Store findings as structured, evidence-citing records.

## Evidence

**T2** — First-hand retrospective by an engineer who worked on the product. It is also a build versus buy argument from the vendor and the available text reports no aggregate accuracy figures.

## Source

[Martha Lambert](https://incident.io/blog/building-investigations-what-it-takes-to-build-an-ai-sre) · incident.io Engineering · 2026-10-01
