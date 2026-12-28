---
id: "dist-exa_podcasts_70aaf82453bc"
title: "Research Agent Loops Without Convergence Detection"
author: "Herman Poppleberry"
organization: "exa.ai"
date: "2026-09-14"
url: "https://exa.ai/library/podcast/2fcpbmjslqh/episode/lpzssp7z1y9"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["runaway-cost-loops", "latency-cost", "evaluation-measurement", "hallucination-reliability"]
software_types: ["agentic-workflow", "rag-enterprise-search"]
platforms_used: ["google-gemini", "openai", "anthropic-claude", "claude-code", "langchain", "langgraph"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "A research subagent searched repeatedly without a signal for new evidence. Turn caps bounded cost but did not detect convergence. Accuracy tracked retrieval recall, not search volume."
key_takeaways: ["More searching does not buy accuracy.", "Retrieval recall tracks accuracy closely.", "Reasoning tokens cost more than search API calls.", "Separate retrieval gaps from utilization gaps."]
evidence_tier: "T3"
evidence_note: "Named host discusses a named guest pipeline and cited papers; episode was AI-generated."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected more searches to improve accuracy. Instead, most added searches added no new evidence and search volume correlated negatively with accuracy."
---

## Context

A research subagent searched repeatedly without a signal for new evidence. Turn caps bounded cost but did not detect convergence. Accuracy tracked retrieval recall, not search volume.



- **Other tools mentioned:** Exa, Perplexity, Tavily, SERP.fast

## What went wrong

- **Agent kept searching after results stopped changing.** — *Root cause:* Loop had no check for whether new information was actually new.
- **Context filled with search snippets instead of documents.** — *Root cause:* Grounding depended on search API preview formatting and deduplication.
- **Turn limit and timeout failures shifted when only one was raised.** — *Root cause:* Turn budget and timeout were coupled; 150 turns could exceed the old 15-minute timeout.

## How to respond

- **Cap search turns to bound cost.** — It limited runaway model calls, each turn being a model call. Trade-off: Bounds cost but does not detect convergence.
- **Raise sub-agent max turns from 100 to 150 and double timeout from 15 minutes to 30.** — Addressed both coupled limits; lead agent recursion limit of 100 stayed separate. Trade-off: Higher cost and latency; still may be insufficient for large briefs.
- **Use finer task decomposition and retrieval-aware control signals.** — Targets retrieval gaps with better queries and utilization gaps with verification. Trade-off: Requires added signals for coverage, novelty, query diversity, and drift.

## Measured outcomes and stack

- **Search episodes adding no new evidence**: 77 to 94% *(unverified)*
- **Context composed of search snippets**: 66 to 85% *(unverified)*
- **Token use vs standard chat**: 1x → about 15 times more tokens *(unverified)*
- **Session cost**: $2 to $5 *(unverified)*
- **Stack:** models=Gemini | orchestration/RAG=Research subagent with search grounding layer | enterprise=n/a

## Playbook steps

- Add a novelty check before each new search.
- Track criteria coverage and successive query diversity.
- Set turn limits and timeouts together.
- Decompose large briefs into finer tasks.
- Measure cost per accepted answer, not cost per call.
- Test end to end on whether the final output passes an accuracy check.
- **Trap / anti-pattern:** Handing an agent a search tool and telling it to look things up.
- **Trap / anti-pattern:** Raising turn limits without raising timeouts.
- **Trap / anti-pattern:** Treating vendor benchmark rankings as proof of fit.
- **Trap / anti-pattern:** Optimizing search volume instead of retrieval recall.
- **Ask on scoping call:** What signal proves a new search adds evidence?
- **Ask on scoping call:** What are the coupled turn and timeout budgets?
- **Ask on scoping call:** Does the provider return sources and intermediate steps?
- **Ask on scoping call:** What is cost per accepted answer?

## Key takeaways

- More searching does not buy accuracy.

- Retrieval recall tracks accuracy closely.

- Reasoning tokens cost more than search API calls.

- Separate retrieval gaps from utilization gaps.

## Evidence

**T3** — Named host discusses a named guest pipeline and cited papers; episode was AI-generated.

## Source

[Herman Poppleberry](https://exa.ai/library/podcast/2fcpbmjslqh/episode/lpzssp7z1y9) · exa.ai · 2026-09-14
