---
id: "evals-beyond-vibe-checks-online-vs-offline-judge-trust"
title: "Evals Beyond Vibe Checks: Online vs Offline, Judge Trust, and Cost"
author: "Liam Bush, Braden Holstege, Soumya Mohan, Lotte Verheyden, Emmanuel Turlay"
organization: "Industry Podcast"
date: "2026-09-25"
url: "https://exa.ai/library/podcast/6myrmxpgkwx/episode/dpx85bdg297"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "latency-cost", "llm-as-judge-bias", "production-monitoring-drift"]
software_types: ["llm-evaluation-harness", "agentic-workflow"]
platforms_used: ["langchain", "anthropic-claude", "salesforce", "deepgram", "slack", "datadog", "notion-ai"]
engagement_phases: ["evaluation-hardening", "production-rollout", "security-governance"]
summary: "Guests define offline evals as pre-launch tests and online evals as checks on live production traffic. They warn that observability traces alone do not improve quality without evals. They also state that evals themselves need testing because model-based judges can be inaccurate and stale."
key_takeaways: ["Offline evals test before deployment. Online evals test live traffic.", "Evals need their own verification and maintenance.", "Binary online evals can act as runtime guardrails.", "Full-trace evals protect against rare risks but raise cost."]
evidence_tier: "T3"
evidence_note: "Named podcast guests from vendor and enterprise AI firms discuss eval practice first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected setting up observability would improve agent quality. In practice, many teams collected traces but did not run evals on them."
---

## Context

Guests define offline evals as pre-launch tests and online evals as checks on live production traffic. They warn that observability traces alone do not improve quality without evals. They also state that evals themselves need testing because model-based judges can be inaccurate and stale.

- **Other tools mentioned:** Langfuse, Galileo, Mercor, CoreWeave, Weights & Biases

## What went wrong

- **Observability installed but traces not used for quality checks** — *Root cause:* Teams set up tracing without defining evals to run on production interactions
- **Eval judges themselves are inaccurate and go stale** — *Root cause:* Model-based evals rely on AI models and tool-use expectations change as agents gain tools
- **Evals at enterprise scale become expensive, especially for multimodal audio and image** — *Root cause:* Running model judges on all traces costs more than sampling

## How to respond

- **Run online evals on live production interactions and offline evals before launch or version changes** — Guests state online evals check live quality while offline evals test new versions before deployment Trade-off: Online evals add production cost and latency
- **Iteratively improve eval definitions and verify eval accuracy with feedback** — Guests state evals are not one-and-done and tend to go stale Trade-off: Requires ongoing maintenance as agents change
- **Use binary classifiers instead of 0 to 10 LLM judge scores for online evals** — Guests state scored online judges are really bad and binary classifiers can run in the agent path as guardrails Trade-off: Binary output gives less granularity than scored output
- **Sample logs for cost control, or fine-tune smaller models for specific eval types** — Guests state fine-tuned models are much cheaper and lower latency than large models Trade-off: Sampling can miss rare 1 percent issues with security or compliance risk

## Measured outcomes and stack

- **Teams with agent observability but not acting on it**: only a third do anything with observability *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=LangChain | enterprise=n/a

## Playbook steps

- Define offline evals to test agents before launch and before version changes.
- Define online evals to check selected live production interactions.
- Use binary classifiers for online evals that may block or replace responses.
- Test eval judges and update eval definitions as tools and cases change.
- Sample traces for cost, but evaluate all traces when security or compliance risk exists.
- Fine-tune smaller models for repeated eval types to cut cost and latency.
- **Trap / anti-pattern:** Installing observability and assuming traces alone improve quality.
- **Trap / anti-pattern:** Treating evals as one-and-done.
- **Trap / anti-pattern:** Asking LLM judges for 0 to 10 scores in online evals.
- **Trap / anti-pattern:** Trusting model-based evals without verifying the eval itself.
- **Ask on scoping call:** Which production interactions must be evaluated on every trace for security or compliance?
- **Ask on scoping call:** Which evals can use sampling without missing rare failures?
- **Ask on scoping call:** Which eval types repeat enough to justify fine-tuning a smaller model?
- **Ask on scoping call:** How will eval definitions change when new tools are added?

## Key takeaways

- Offline evals test before deployment. Online evals test live traffic.

- Evals need their own verification and maintenance.

- Binary online evals can act as runtime guardrails.

- Full-trace evals protect against rare risks but raise cost.

## Evidence

**T3** — Named podcast guests from vendor and enterprise AI firms discuss eval practice first-hand.

## Source

[Liam Bush, Braden Holstege, Soumya Mohan, Lotte Verheyden, Emmanuel Turlay](https://exa.ai/library/podcast/6myrmxpgkwx/episode/dpx85bdg297) · Industry Podcast · 2026-09-25 · Transcript via Exa Podcast Library
