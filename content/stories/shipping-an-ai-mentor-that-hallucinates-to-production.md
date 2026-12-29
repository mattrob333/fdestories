---
id: "shipping-an-ai-mentor-that-hallucinates-to-production"
title: "Shipping an AI Mentor that Hallucinates to Production"
author: "Miłosz Smółka"
organization: "Independent Engineering"
date: "2025-08-06"
url: "https://threedots.tech/post/ai-agent-that-lies/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "latency-cost", "workflow-orchestration"]
software_types: ["copilot-assistant", "code-engineering-ai", "llm-evaluation-harness"]
platforms_used: ["openai-gpt-4", "bigquery", "anthropic-claude", "claude-code"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The team added an AI Mentor to a Go learning platform to help stuck students. They shipped an MVP with a single Help button, then added conversations and a second course. The Mentor hallucinated in production and misled paying users."
key_takeaways: ["Building the demo is easy; making responses reliable in production is hard.", "Evals need cost, speed, and cache controls before they are usable.", "Event-driven design hides LLM delays and retries from users.", "Production monitoring caught a hallucination that misled users."]
evidence_tier: "T2"
evidence_note: "Named co-founder describes first-hand build and production rollout."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a demo-quality AI feature to move to production with minor work. In reality, reliability, evaluation cost, and latency made production hardening the hard part."
---

## Context

The team added an AI Mentor to a Go learning platform to help stuck students. They shipped an MVP with a single Help button, then added conversations and a second course. The Mentor hallucinated in production and misled paying users.



- **Other tools mentioned:** Watermill, Google Pub/Sub

## What went wrong

- **Mentor hallucinated wrong answers in production.** — *Root cause:* LLM unpredictability and insufficient production monitoring before detection.
- **Evals were slow, expensive, and hit API limits.** — *Root cause:* Large contexts over 100k tokens, parallel workers, and repeated iterations.
- **Race conditions, retries, ordering, and BigQuery latency in streaming flow.** — *Root cause:* Frontend, Pub/Sub, and SSE handler coordination.
- **Prompt context trade-off between cost and instruction following.** — *Root cause:* Too much context raised cost and reduced compliance; too little caused useless answers.

## How they fixed it

- **Used event-driven flow instead of a single HTTP handler.** — Failures and delays stayed hidden behind one user response. Trade-off: Added race, retry, and ordering complexity.
- **Built a Go eval script with cache and retry, run sequentially from cheapest workers.** — Reduced cost and avoided restarting long runs after errors. Trade-off: Slower tests.
- **Used strong prompt wording such as ALWAYS and NEVER.** — Models followed strong wording better than should or should not. Trade-off: No universal rule for context size.
- **Fetched chat history concurrently from BigQuery.** — Shortened time to first response chunk. Trade-off: Added insert and select latency handling.

## Measured outcomes and stack

- **Stack:** models=GPT-4 | orchestration/RAG=event-driven Pub/Sub, SSE streaming, BigQuery chat history | enterprise=Academy learning platform

## Playbook steps

- Ship a narrow MVP first, then add conversations and new courses.
- Use an event-driven flow for LLM calls, not one blocking HTTP handler.
- Stream model chunks to the UI.
- Fetch chat history concurrently for follow-up prompts.
- Run evals sequentially, cheapest first, with cache and retry.
- Monitor production responses for hallucinations after rollout.
- **Trap / anti-pattern:** Do not run a full eval set in CI on every commit when models are slow and expensive.
- **Trap / anti-pattern:** Do not mock the production model in evals.
- **Trap / anti-pattern:** Do not assume trivial eval cases prove quality; weaker models pass them easily.
- **Trap / anti-pattern:** Do not use a single HTTP handler for the whole LLM process.
- **Ask on scoping call:** What exact student failure does the Mentor prevent?
- **Ask on scoping call:** What context size will evals and production prompts use?
- **Ask on scoping call:** How will the team detect hallucinated hints after rollout?
- **Ask on scoping call:** What eval budget and API rate limits apply?

## Key takeaways

- Building the demo is easy; making responses reliable in production is hard.

- Evals need cost, speed, and cache controls before they are usable.

- Event-driven design hides LLM delays and retries from users.

- Production monitoring caught a hallucination that misled users.

## Evidence

**T2** — Named co-founder describes first-hand build and production rollout.

## Source

[Miłosz Smółka](https://threedots.tech/post/ai-agent-that-lies/) · Independent Engineering · 2025-08-06
