---
id: "dist-exa_web_d94de461cc5e"
title: "Why LLM Applications Fail in Production"
author: "Praneeta Pericherla, Aishwarya Srinivasan"
organization: "thegenacademy.substack.com"
date: "2026-05-07"
url: "https://thegenacademy.substack.com/p/why-do-llm-applications-fail-in-production"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "latency-cost", "prompt-injection-exfiltration", "production-monitoring-drift"]
software_types: ["rag-enterprise-search", "agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["langsmith", "openai", "anthropic-claude", "google-gemini", "openai-gpt-4", "haystack", "databricks-lakehouse"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Demos use curated inputs, short contexts, and one user. Production adds malformed questions, drift, concurrency, tool errors, and long sessions. Failures usually come from retrieval, tools, evaluation, memory, orchestration, and observability, not model weights alone."
key_takeaways: ["Demo success does not prove production reliability.", "System layers fail more often than model reasoning alone.", "Observability and evaluation are production requirements, not extras.", "Memory without trust and provenance creates a persistent injection vector."]
evidence_tier: "T5"
evidence_note: "Secondary synthesis citing named cases, research, and vendor-shared numbers."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected a demo pass to prove production readiness. Production broke because unbuilt retrieval, tool, evaluation, memory, and observability layers failed under real traffic."
---

## Context

Demos use curated inputs, short contexts, and one user. Production adds malformed questions, drift, concurrency, tool errors, and long sessions. Failures usually come from retrieval, tools, evaluation, memory, orchestration, and observability, not model weights alone.


- **Other tools mentioned:** Helicone, Arize Phoenix, Chroma

## What went wrong

- **Chatbot gave wrong bereavement fare policy and airline refused refund.** — *Root cause:* Demo-passed chatbot produced plausible but incorrect policy answer in production.
- **Prompt injection sold a vehicle for one dollar and removed safety behavior.** — *Root cause:* Customer-service prompt accepted injected instructions and guardrails were knocked out by an update.
- **Relevant document in middle of context reduced multi-document QA performance.** — *Root cause:* Models recall beginning and end reliably and lose middle content.
- **Tool failures were hidden by confident invented answers.** — *Root cause:* Model papered over tool errors instead of reporting failure.
- **Memory injection persisted instructions across sessions.** — *Root cause:* User-writable memory had no trust or provenance concept.

## How to respond

- **Run schema-contract tests on every deploy.** — Catches field renames and enum changes before agent and API diverge. Trade-off: Adds test work per release.
- **Continuously sample real production traffic, label a slice, and use it as the eval set.** — Eval set tracks real question distribution instead of a static hand-written set. Trade-off: Requires ongoing labeling work.
- **Add request tracing, eval telemetry, and failure forensics.** — Engineers can replay one failure across prompt, retrieval, tools, and token spend. Trade-off: Adds observability build and storage cost.
- **Treat long context as partial retrieval substitute only.** — Avoids dilution, latency, and cost without reliability gain. Trade-off: Still requires retrieval for multi-fragment synthesis.

## Measured outcomes and stack

- **Tribunal award in Moffatt v. Air Canada**: $650.88 plus interest *(unverified)*
- **Multi-document QA drop when document moved to middle**: position 1 → more than 30% drop *(unverified)*
- **Agent token consumption vs chat**: chat usage → roughly 4x *(vendor-claimed)*
- **Memory injection success in lab conditions**: above 95% *(unverified)*
- **Stack:** models=GPT-4.1, Claude Opus 4, Gemini 2.5 Pro, Qwen3-235B | orchestration/RAG=retrieval-augmented generation, multi-agent orchestration, long-term memory store | enterprise=n/a

## Playbook steps

- Test retrieval, tools, memory, and orchestration under real user inputs, not demo scripts.
- Add schema-contract tests for every tool deploy.
- Build request tracing before production rollout.
- Sample and label production traffic for continuous evaluation.
- Add eval telemetry for correctness, faithfulness, and policy checks.
- Keep replay metadata to convert incidents into regression tests.
- **Trap / anti-pattern:** Declare victory from Needle-in-a-Haystack scores near 100%.
- **Trap / anti-pattern:** Use long context instead of retrieval for multi-fragment synthesis.
- **Trap / anti-pattern:** Let the model invent answers when tools fail.
- **Trap / anti-pattern:** Allow user input to write long-term memory without provenance checks.
- **Trap / anti-pattern:** Evaluate only with a static hand-written eval set.
- **Ask on scoping call:** What real production traffic will be sampled for evaluation?
- **Ask on scoping call:** Which tool schemas need contract tests on every deploy?
- **Ask on scoping call:** How will tool failures surface instead of invented answers?
- **Ask on scoping call:** What provenance controls apply to memory writes?
- **Ask on scoping call:** What traces, SLOs, and error budgets will production use?

## Key takeaways

- Demo success does not prove production reliability.

- System layers fail more often than model reasoning alone.

- Observability and evaluation are production requirements, not extras.

- Memory without trust and provenance creates a persistent injection vector.

## Evidence

**T5** — Secondary synthesis citing named cases, research, and vendor-shared numbers.

## Source

[Praneeta Pericherla, Aishwarya Srinivasan](https://thegenacademy.substack.com/p/why-do-llm-applications-fail-in-production) · thegenacademy.substack.com · 2026-05-07
