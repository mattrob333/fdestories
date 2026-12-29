---
id: "massmutual-uses-ai-to-prototype-cobol-modernization"
title: "MassMutual Uses AI to Prototype COBOL Modernization in Seven Days"
author: "Sears Merritt"
organization: "MassMutual / Beyond The Pilot"
date: "2026-06-10"
url: "https://exa.ai/library/podcast/y6q0bd2fffl/episode/6pbs2xsgtmy"
source_type: "interview-podcast"
industries: ["insurance"]
problem_types: ["legacy-integration", "legacy-code-modernization", "latency-cost", "evaluation-measurement", "dependency-lock-in"]
software_types: ["legacy-code-modernization", "itsm-case-resolution", "model-routing", "llm-evaluation-harness"]
platforms_used: ["openai", "openai-codex", "anthropic-claude", "mcp", "aws-bedrock"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "MassMutual engineers loaded COBOL copy books and green-screen screenshots into AI prompts. The AI decomposed code and rebuilt UIs to produce a working modernization prototype in seven days. The team then tested expensive and smaller models with users and chose based on cost and experience."
key_takeaways: ["Prototype legacy modernization with source artifacts and screenshots before full rewiring.", "Let users choose between model experiences when quality differs.", "Route models by measured impact, not by default cheapness."]
evidence_tier: "T3"
evidence_note: "Named MassMutual CIO guest on a podcast; claims are first-hand but not independently verified."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected AI tool use to raise spending sharply. Analytics showed anticipated spending of 20 to 30% more, not double or triple."
---

## Context

MassMutual engineers loaded COBOL copy books and green-screen screenshots into AI prompts. The AI decomposed code and rebuilt UIs to produce a working modernization prototype in seven days. The team then tested expensive and smaller models with users and chose based on cost and experience.



- **Other tools mentioned:** COBOL

## What went wrong

- **Legacy COBOL workloads needed rewiring and reintegration into a modern web app.** — *Root cause:* Legacy code and green-screen interfaces were hard to modernize manually.
- **Smaller model gave near real-time response but noisier, lower-quality results.** — *Root cause:* Tradeoff between inference speed and result quality.
- **Single-vendor lock-in risk for AI tools.** — *Root cause:* Large single-vendor deals limit tool choice.

## How to respond

- **Loaded COBOL copy books and green-screen screenshots, then used prompts to decompose code and rebuild UIs.** — Team produced a working prototype in seven days. Trade-off: Prototype still required rewiring and reintegration.
- **Exposed users to two LLMs and measured preference with a trust score rubric.** — Users preferred higher quality despite the wait. Trade-off: Expensive model took multiple seconds and two extra seconds versus the smaller model.
- **Evaluated development tools on cost and experience criteria, and planned model routing from usage analytics.** — Team could match model spend to task impact. Trade-off: Requires granular usage analytics before optimization.

## Measured outcomes and stack

- **COBOL modernization prototype time**: 7 days *(first-hand)*
- **IT contact center resolution time**: minutes → seconds *(first-hand)*
- **Anticipated AI spend increase after all-you-can-eat plan**: 20 to 30% more *(first-hand)*
- **Willingness to spend on high-impact runs**: $500 a run *(first-hand)*
- **Stack:** models=expensive LLM, smaller LLM | orchestration/RAG=prompt series for code decomposition and UI rebuild | enterprise=COBOL systems, green screens, IT contact center

## Playbook steps

- Collect COBOL copy books and green-screen screenshots.
- Use prompts to decompose code and rebuild UIs.
- Build a working prototype, then rewire and reintegrate it.
- Score tools on cost and experience.
- Test expensive and smaller models with real users.
- Use trust scores to choose the model.
- **Trap / anti-pattern:** Choosing a model on cost alone without user quality testing.
- **Trap / anti-pattern:** Accepting single-vendor lock-in without evaluation criteria.
- **Trap / anti-pattern:** Assuming AI spend will double or triple without usage data.
- **Ask on scoping call:** Which high-impact processes justify high token spend?
- **Ask on scoping call:** What quality difference do users see between models?
- **Ask on scoping call:** How many extra seconds will users accept for better quality?
- **Ask on scoping call:** What usage analytics exist by user, task, and model?

## Key takeaways

- Prototype legacy modernization with source artifacts and screenshots before full rewiring.

- Let users choose between model experiences when quality differs.

- Route models by measured impact, not by default cheapness.

## Evidence

**T3** — Named MassMutual CIO guest on a podcast; claims are first-hand but not independently verified.

## Source

[Sears Merritt](https://exa.ai/library/podcast/y6q0bd2fffl/episode/6pbs2xsgtmy) · MassMutual / Beyond The Pilot · 2026-06-10
