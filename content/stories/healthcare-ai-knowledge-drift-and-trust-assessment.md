---
id: "healthcare-ai-knowledge-drift-and-trust-assessment"
title: "Healthcare AI Knowledge Drift and Trust Assessment"
author: "Steve Pappas"
organization: "exa.ai"
date: "2026-08-27"
url: "https://exa.ai/library/podcast/cxs99jszwx4/episode/t61126m2t16"
source_type: "interview-podcast"
industries: ["healthcare"]
problem_types: ["production-monitoring-drift", "hallucination-reliability", "data-quality-silos", "evaluation-measurement"]
software_types: ["rag-enterprise-search", "copilot-assistant", "llm-evaluation-harness"]
platforms_used: ["microsoft-sharepoint", "microsoft-365-copilot", "anthropic-claude", "mcp"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Steve Pappas argues healthcare AI fails mainly through knowledge drift, not model drift. Policy changes leave AI answers stale and confident. He describes a 15-question AI healthiness assessment to test trust before patients encounter errors."
key_takeaways: ["Knowledge drift drives healthcare AI risk.", "Trust requires governed and traceable answers.", "Assess AI healthiness before patients see errors."]
evidence_tier: "T3"
evidence_note: "Named podcast guest from eGain discusses his company's assessment approach."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected a smarter model to fix wrong answers. In reality, stale or ungoverned knowledge sources caused the errors."
---

## Context

Steve Pappas argues healthcare AI fails mainly through knowledge drift, not model drift. Policy changes leave AI answers stale and confident. He describes a 15-question AI healthiness assessment to test trust before patients encounter errors.



- **Other tools mentioned:** eGain, Panviva

## What went wrong

- **AI gave confident wrong answers after policy changes.** — *Root cause:* AI accessed outdated or ungoverned knowledge from multiple sources.
- **Knowledge drift was harder to detect than model drift.** — *Root cause:* Answers assembled from multiple places without a clear source line.
- **Users lacked trust in AI answers.** — *Root cause:* No governed, traceable answer process existed.

## How to respond

- **Add a governance layer that returns the most relevant, recent, and trusted answer.** — It forces source traceability before the answer reaches the user.
- **Use a 15-question AI healthiness assessment to diagnose trust gaps.** — Questions build on prior answers to surface hidden risks.

## Measured outcomes and stack

- **Health insurers using AI in prior authorization, utilization management, and disease management**: 84% *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=governed knowledge layer | enterprise=SharePoint, Copilot

## Playbook steps

- Check whether AI knowledge matches current policy.
- Trace each answer to its source.
- Run the 15-question healthiness assessment.
- Fix governance gaps before rollout expands.
- **Trap / anti-pattern:** Assume a smarter model fixes stale knowledge.
- **Trap / anti-pattern:** Accept the first retrieved source as correct.
- **Trap / anti-pattern:** Deploy AI answers without source traceability.
- **Ask on scoping call:** Where does AI knowledge come from?
- **Ask on scoping call:** How fast does policy change reach the AI?
- **Ask on scoping call:** Can each answer trace to a governed source?

## Key takeaways

- Knowledge drift drives healthcare AI risk.

- Trust requires governed and traceable answers.

- Assess AI healthiness before patients see errors.

## Evidence

**T3** — Named podcast guest from eGain discusses his company's assessment approach.

## Source

[Steve Pappas](https://exa.ai/library/podcast/cxs99jszwx4/episode/t61126m2t16) · exa.ai · 2026-08-27
