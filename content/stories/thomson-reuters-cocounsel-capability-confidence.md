---
id: "thomson-reuters-cocounsel-capability-confidence"
title: "How CoCounsel connects a legal answer to authority"
author: "Matthew Heagerty (VP of Product, CoCounsel Skills), via Thomson Reuters"
organization: "Thomson Reuters"
date: "2026-08-21"
url: "https://legal.thomsonreuters.com/blog/from-capability-to-confidence-how-cocounsel-is-redefining-legal-ai/"
source_type: "engineering-blog"
industries: ["legal", "financial-services"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "data-quality-silos", "security-compliance-rbac", "stakeholder-alignment"]
software_types: ["contract-review-redlining", "rag-enterprise-search", "copilot-assistant", "agentic-workflow"]
platforms_used: ["anthropic-claude", "westlaw", "practical-law"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout", "adoption-training", "handoff-maintenance"]
summary: "Thomson Reuters describes building a legal research assistant. A fluent answer can rely on a source that fails to support the legal conclusion."
key_takeaways: ["Show the relevant passage and let the lawyer inspect the authority directly.", "Verify that each citation supports the specific proposition."]
evidence_tier: "T4"
evidence_note: "Thomson Reuters describes its internal review program for CoCounsel. An independent reviewer may select different cases."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Thomson Reuters' blog (2026-08-21) traces CoCounsel from Casetext's March 1, 2023 launch (early exclusive GPT-4 access) through Thomson Reuters' acquisition, Westlaw/Practical Law integration (early 2024), Deep Research, and the 2026 Anthropic-partnership agentic rebuild. The narrative is vendor-authored but names specific people, test volumes and design constraints.

## What went wrong

- **Hallucination in a high-stakes domain.** Context limits, latency and hallucination risk were design constraints from day one, not post-launch surprises.
- **Generic grounding.** Outputs based on generic web content could not meet legal standards of authority and currency.
- **Non-linear workflows.** Legal work 'is rarely linear'; discrete skills in silos forced attorneys to stitch steps together.
- **Trust is incremental.** Overpromising novelty would have destroyed adoption; consistent performance in real workflows built trust.

## How they fixed it

- **Pre-launch trust testing.** Thousands of internal tests, ~4,000 training/fine-tuning hours, 30,000+ legal questions before launch.
- **Authoritative grounding.** Westlaw primary law + Practical Law expert guidance, with citations/sources shown throughout workflows.
- **Domain experts inside the build.** Engineers with prior legal practice working directly with Westlaw/Practical Law attorney editors; attorneys pressure-tested every capability.
- **Outcome-oriented agentic architecture.** Claude SDK harness plans, delegates and orchestrates; users state what to accomplish, the system determines steps.

## Playbook steps

1. Define the reliability bar from real legal work (verification, accuracy, professional judgment) before choosing capabilities; map skills to high-pressure, high-error-cost moments first.
2. Ground every output in authoritative, current primary sources with visible citations — and test against gold-standard attorney answers before launch.
3. Embed domain practitioners (attorneys, editors) in development and testing, not as reviewers after the fact.
4. Scale from skills to end-to-end workflows only after consistent, reliable single-workflow performance.

## Key takeaways

- 'Possibility and reliability are different things' — before launch, Casetext's Trust Team ran every skill through thousands of internal tests, nearly 4,000 hours of training and fine-tuning based on over 30,000 legal questions.
- Grounding beats generic web content: reliability 'wasn't built on generic web content' but on Westlaw's primary law and Practical Law's expert guidance, so outputs reflected professional standards, not just model capability.
- Early skills were mapped to moments of highest time pressure and error cost — timeline creation, document review, policy comparison, contract data extraction — not chosen for novelty.
- The bar is built in from the start, not bolted on: 'easy verification, accuracy, and professional judgment gets built in from the start, not bolted on after the fact.'
- 2026 shift: Claude SDK agentic harness lets professionals define an outcome and the system plans, delegates and orchestrates across tools/content — intent rather than instruction.

## Evidence

**T4** — Thomson Reuters describes its internal review program for CoCounsel. An independent reviewer may select different cases.

## Source

[Matthew Heagerty (VP of Product, CoCounsel Skills), via Thomson Reuters](https://legal.thomsonreuters.com/blog/from-capability-to-confidence-how-cocounsel-is-redefining-legal-ai/) · Thomson Reuters · 2026-08-21
