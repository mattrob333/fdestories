---
id: "dist-exa_web_w2_bc7f865c46b4"
title: "From Demo to Disaster: Why AI Agents Fail in Production"
author: "Daniel Rosehill"
organization: "Zenodo"
date: "2026-04-12"
url: "https://doi.org/10.5281/zenodo.19542548"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "evaluation-measurement", "handoff-maintainability", "latency-cost", "hallucination-reliability"]
software_types: ["agentic-workflow", "llm-evaluation-harness", "rag-enterprise-search"]
platforms_used: ["langsmith", "braintrust", "kubernetes", "anthropic-claude", "google-gemini", "langchain", "stripe", "notion-ai", "zapier"]
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance", "security-governance"]
summary: "A demo agent can work in a day. Production reliability takes weeks. The gap is observability, prompt control, evaluation, and rollout discipline. Infrastructure health does not prove output quality. Teams need traces, versioned prompts, golden datasets, and staged releases."
key_takeaways: ["Observability must inspect agent reasoning and tool calls, not only HTTP metrics.", "Prompt versioning is a safety control, not documentation.", "Provider drift can regress an agent with no code change.", "Shadow and canary releases require automated evaluation to be useful."]
evidence_tier: "T5"
evidence_note: "Secondary episode summary citing surveys and vendor tools, not independent testing."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected model quality to determine production success. In practice, agents failed from prompt edits, provider drift, retrieval errors, and orchestration loops despite healthy infrastructure."
---

## Context

A demo agent can work in a day. Production reliability takes weeks. The gap is observability, prompt control, evaluation, and rollout discipline. Infrastructure health does not prove output quality. Teams need traces, versioned prompts, golden datasets, and staged releases.


- **Other tools mentioned:** Arize Phoenix, LangWatch, Chatterbox TTS, Gemini 3.1 (Flash)

## What went wrong

- **Healthy infrastructure hid wrong agent outputs.** — *Root cause:* HTTP status and latency do not show prompt, tool, retrieval, or orchestration failures.
- **A three-word prompt edit broke structured output and stalled a pipeline.** — *Root cause:* Prompt changed inline with no version history, owner, or rollback.
- **Providers updated model behavior without announcement.** — *Root cause:* No update logs or version pinning allowed silent drift.
- **Identical inputs produced outputs varying by up to 15%.** — *Root cause:* Non-deterministic model behavior breaks traditional unit-test assumptions.

## How to respond

- **Capture structured traces for LLM calls, tool calls, prompts, and raw responses.** — Traces separate prompt, tool, retrieval, and orchestration failures. Trade-off: Full tracing is expensive at scale; sample traffic or trace errors only.
- **Treat published prompts as immutable and use semantic versioning.** — Version history and rollback identify the exact change behind an incident. Trade-off: Every change, including typo fixes, creates a new version.
- **Use shadow mode, then canary from 1% to 100% with consistent user assignment.** — Staged exposure limits blast radius while measuring latency, cost, errors, and refusals. Trade-off: Shadow mode roughly doubles inference spend during evaluation.
- **Maintain a curated, versioned golden dataset for regression checks.** — It detects provider drift and prompt regressions without code changes. Trade-off: Dataset must be updated as behavior and requirements change.

## Measured outcomes and stack

- **Organizations experimenting with or deploying AI agents**: 62% *(vendor-claimed)*
- **Organizations in scaling phase**: 23% *(vendor-claimed)*
- **Agentic AI projects predicted canceled by 2027**: 40% *(vendor-claimed)*
- **Output variance across runs with identical inputs**: 15% *(unverified)*
- **Stack:** models=Claude Opus, Claude Sonnet | orchestration/RAG=LangSmith tracing, RAG vector search, LLM judge evaluation | enterprise=n/a

## Playbook steps

- Enable structured tracing before production rollout.
- Sample traces at scale; trace all errors and selected sessions.
- Version prompts with model, temperature, retrieval config, author, and rationale.
- Never modify a published prompt; create a new version.
- Run candidate models in shadow mode with automated evaluation.
- Canary from 1% to 5% to 20% to 50% to 100% with sticky user assignment.
- **Trap / anti-pattern:** Edit prompts inline in config files or GUIs without version history.
- **Trap / anti-pattern:** Assume a 200 response means correct output.
- **Trap / anti-pattern:** Assign canary traffic randomly per request instead of per user or session.
- **Trap / anti-pattern:** Run A/B tests without accounting for non-deterministic variance.
- **Trap / anti-pattern:** Trace 100% of traffic at scale without sampling controls.
- **Ask on scoping call:** Who owns each production prompt and its rollback?
- **Ask on scoping call:** What golden dataset defines acceptable behavior?
- **Ask on scoping call:** What refusal, latency, and cost thresholds stop a canary?
- **Ask on scoping call:** How will provider model updates be detected?

## Key takeaways

- Observability must inspect agent reasoning and tool calls, not only HTTP metrics.

- Prompt versioning is a safety control, not documentation.

- Provider drift can regress an agent with no code change.

- Shadow and canary releases require automated evaluation to be useful.

## Evidence

**T5** — Secondary episode summary citing surveys and vendor tools, not independent testing.

## Source

[Daniel Rosehill](https://doi.org/10.5281/zenodo.19542548) · Zenodo · 2026-04-12
