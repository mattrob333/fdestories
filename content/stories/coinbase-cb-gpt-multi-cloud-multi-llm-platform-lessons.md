---
id: "coinbase-cb-gpt-multi-cloud-multi-llm-platform-lessons"
title: "Coinbase CB-GPT: Multi-cloud, multi-LLM platform lessons"
author: "Varsha Mahadevan, Rajarshi Gupta"
organization: "Coinbase"
date: "2024-08-07"
url: "https://www.coinbase.com/blog/lessons-from-launching-enterprise-grade-genAI-solutions-at-Coinbase"
source_type: "engineering-blog"
industries: ["financial-services"]
problem_types: ["latency-cost", "hallucination-reliability", "evaluation-measurement", "dependency-lock-in", "security-compliance-rbac"]
software_types: ["rag-enterprise-search", "customer-support-automation", "copilot-assistant", "llm-evaluation-harness"]
platforms_used: ["aws-bedrock", "vertex-ai", "azure-openai", "openai-gpt-4", "anthropic-claude", "google-gemini", "openai", "azure"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Coinbase built CB-GPT as a unified, multi-cloud, multi-LLM interface for enterprise GenAI. The platform adds RAG, guardrails, evaluation, rate limiting, and semantic caching. It serves both engineers via API and non-technical staff via a no-code Studio."
key_takeaways: ["Enterprise GenAI needs latency and availability controls, not accuracy alone.", "Model choice must be revisitable as leaderboards change.", "RAG and guardrails are launch requirements for customer-facing use.", "A shared platform lets non-ML teams ship use cases faster."]
evidence_tier: "T2"
evidence_note: "Named Coinbase authors describe first-hand platform decisions."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Coinbase expected the main trade-off to be cost versus accuracy. In practice, latency, availability, trust and safety, and frequent model changes also blocked enterprise launch."
---

## Context

Coinbase built CB-GPT as a unified, multi-cloud, multi-LLM interface for enterprise GenAI. The platform adds RAG, guardrails, evaluation, rate limiting, and semantic caching. It serves both engineers via API and non-technical staff via a no-code Studio.



- **Other tools mentioned:** CB-GPT, CB-GPT Studio

## What went wrong

- **LLM leaderboard changes frequently, forcing model reselection.** — *Root cause:* Major providers release new model versions every few months.
- **No clear public benchmarks for trust and safety.** — *Root cause:* Hallucinations and jailbreaking require custom guardrails per model.
- **Providers oversubscribed due to GPU shortage and high demand.** — *Root cause:* Rationed quotas for tenants; larger use cases needed quota negotiation.
- **Model latency varies from seconds to tens of seconds.** — *Root cause:* Larger models offer better capability but higher latency.

## How they fixed it

- **Built multi-cloud, multi-LLM architecture across AWS Bedrock, GCP VertexAI, Azure GPT, and open-source LLMs.** — Use cases route to the appropriate destination without vendor lock-in. Trade-off: Higher integration and evaluation effort across providers.
- **Integrated RAG anchored to Help Center articles used by human agents.** — Responses stay grounded in a shared source of truth. Trade-off: Requires reliable source integration and retrieval quality.
- **Added input and output guardrails for the Three H Principle: Helpful, Harmless, and Honest.** — Addresses hallucinations and jailbreaking in customer-facing use. Trade-off: Different LLMs need different tuning and prompting effort.
- **Added semantic caching, rate limiting, usage tracking, billing dashboards, and load and latency benchmarks.** — Reduces repeated LLM calls and makes cost and performance visible. Trade-off: Platform overhead to operate evaluation and cost controls.
- **Self-host open-source LLMs inside Coinbase infrastructure.** — Lower cost than API calls and allows fine-tuning for crypto-specific use cases. Trade-off: Technically more challenging than third-party API calls.

## Measured outcomes and stack

- **GPT-4 price relative to GPT-3.5**: GPT-3.5 → 10x more expensive *(first-hand)*
- **Claude 3 Opus price relative to Claude 3 Haiku**: Claude 3 Haiku → 60x the price *(first-hand)*
- **Use cases built by non-ML teams**: several dozen *(first-hand)*
- **Customer chatbot launch**: June 2024, all US consumers *(first-hand)*
- **Stack:** models=OpenAI GPT-4, OpenAI GPT-3.5, Anthropic Claude 3 Opus, Anthropic Claude 3 Haiku, Google Gemini, open-source LLMs | orchestration/RAG=CB-GPT API, CB-GPT Studio, Retrieval-Augmented Generation, enterprise search and retrieval, web search, vector embedding storage | enterprise=Help Center articles, AWS Bedrock, GCP VertexAI, Azure GPT

## Playbook steps

- Define a decision framework that weighs accuracy, cost, latency, availability, and trust and safety.
- Build a multi-cloud, multi-LLM routing layer to avoid single-vendor lock-in.
- Ground customer-facing answers with RAG from the same source used by human agents.
- Add input and output guardrails before customer-facing launch.
- Track rate limits, usage, billing, latency, and load for every model on the platform.
- Use semantic caching for repeated questions.
- **Trap / anti-pattern:** Optimizing only for cost and accuracy at scoping.
- **Trap / anti-pattern:** Locking to one cloud vendor or one LLM.
- **Trap / anti-pattern:** Assuming public LLMs are safe without custom guardrails.
- **Trap / anti-pattern:** Ignoring quota and burst capacity for customer-facing use cases.
- **Trap / anti-pattern:** Using an expensive model for cheap tasks such as profanity checks.
- **Ask on scoping call:** Which tasks need low latency versus batch processing?
- **Ask on scoping call:** What source of truth will RAG use, and who maintains it?
- **Ask on scoping call:** What quota and burst capacity does the provider guarantee?
- **Ask on scoping call:** What hallucination and jailbreak tests will block launch?
- **Ask on scoping call:** Which tasks justify a cheaper model versus a premium model?

## Key takeaways

- Enterprise GenAI needs latency and availability controls, not accuracy alone.

- Model choice must be revisitable as leaderboards change.

- RAG and guardrails are launch requirements for customer-facing use.

- A shared platform lets non-ML teams ship use cases faster.

## Evidence

**T2** — Named Coinbase authors describe first-hand platform decisions.

## Source

[Varsha Mahadevan, Rajarshi Gupta](https://www.coinbase.com/blog/lessons-from-launching-enterprise-grade-genAI-solutions-at-Coinbase) · Coinbase · 2024-08-07
