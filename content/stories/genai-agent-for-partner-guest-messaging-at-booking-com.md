---
id: "genai-agent-for-partner-guest-messaging-at-booking-com"
title: "GenAI Agent for Partner-Guest Messaging at Booking.com"
author: "Başak Tuğçe Eskili"
organization: "Booking.com"
date: "2025-10-31"
url: "https://booking.ai/building-a-genai-agent-for-partner-guest-messaging-f54afb72e6cf"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["data-quality-silos", "hallucination-reliability", "latency-cost", "evaluation-measurement", "security-compliance-rbac"]
software_types: ["agentic-workflow", "customer-support-automation", "llm-evaluation-harness"]
platforms_used: ["langgraph", "kubernetes", "openai", "weaviate", "kafka", "mcp", "openai-gpt-4"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Booking.com built a tool-calling GenAI agent to suggest replies to guest messages. The agent uses LangGraph to choose templates, generate custom text, or abstain. It runs as a Kubernetes microservice with guardrails, PII redaction, and human review."
key_takeaways: ["Prefer partner templates, generate only with enough context, and abstain otherwise.", "Guardrails and human review protect trust more than generation quality alone.", "Tool pre-selection controls latency and token cost in agentic workflows.", "Multilingual retrieval needs language-specific testing and model choice."]
evidence_tier: "T2"
evidence_note: "Named Booking.com authors describe first-hand build and pilot results."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected templates alone to cover common questions. In practice, data quality gaps, template coverage gaps, and many languages required retrieval, contextual tools, and abstention logic."
---

## Context

Booking.com built a tool-calling GenAI agent to suggest replies to guest messages. The agent uses LangGraph to choose templates, generate custom text, or abstain. It runs as a Kubernetes microservice with guardrails, PII redaction, and human review.

- **Other tools mentioned:** FastAPI, GPT-4 Mini, MiniLM, E5-Small, SuperAnnotate, Arize, GraphQL

## What went wrong

- **Inconsistent data quality across properties and gaps in template coverage.** — *Root cause:* Partner content varied and templates did not cover all guest questions.
- **Risk of outdated or incorrect automatic answers.** — *Root cause:* LLM generation without sufficient context or policy checks.
- **Multi-step agent reasoning increased latency and compute cost.** — *Root cause:* Unnecessary tool calls and token use in complex workflows.
- **Multilingual retrieval quality varied by language.** — *Root cause:* Single embedding model performed unevenly across locales.

## How to respond

- **Use three actions: template response, custom response, or no response.** — Preferred partner templates when available and abstained on restricted or low-confidence cases. Trade-off: Abstention reduces coverage but protects accuracy.
- **Apply guardrails before LLM use: PII redaction, do-not-answer checks, and prompt-injection detection via internal gateway.** — Blocked sensitive data and restricted topics such as refund requests. Trade-off: Added pre-processing steps before generation.
- **Pre-select tools from query and context, then run selected tools concurrently.** — Avoided unnecessary calls and kept token usage and costs efficient. Trade-off: Requires accurate tool selection logic.
- **Combine language detection with embedding selection: MiniLM default, E5-Small for non-English.** — Preserved retrieval quality across locales based on benchmark results. Trade-off: Maintains two embedding paths.
- **Evaluate with manual annotation, LLM-as-a-Judge, Arize trace monitoring, user feedback, and controlled experiments.** — Surfaced recurring errors such as missing context and generic phrasing. Trade-off: Requires ongoing evaluation cycles.

## Measured outcomes and stack

- **Daily partner-guest exchanges handled by agent**: tens of thousands per day *(first-hand)*
- **Total daily partner-guest exchanges**: about 250,000 *(first-hand)*
- **User satisfaction in live pilots**: +70% *(first-hand)*
- **Reply suggestion or send time for supported topics**: within minutes *(first-hand)*
- **Stack:** models=GPT-4 Mini, MiniLM, E5-Small | orchestration/RAG=LangGraph, Weaviate vector search, MCP server tools, Kafka template updates | enterprise=Booking.com messaging platform, property backend via GraphQL, reservation backend

## Playbook steps

- Define allowed actions: template, custom generation, or abstain.
- Add guardrails for PII, restricted topics, and prompt injection before model calls.
- Build retrieval for templates with similarity threshold and real-time index updates.
- Add property and reservation tools for grounded context.
- Pre-select tools, run them concurrently, then generate one final response.
- Evaluate with human labels, LLM-as-a-Judge, and production trace monitoring.
- **Trap / anti-pattern:** Answering automatically when context is missing or topic is restricted.
- **Trap / anti-pattern:** Using a fixed rule-based flow instead of checking confidence and context.
- **Trap / anti-pattern:** Treating efficiency as an afterthought in multi-step agents.
- **Trap / anti-pattern:** Using one embedding model for all languages without testing.
- **Ask on scoping call:** Which topics must never be answered automatically?
- **Ask on scoping call:** What template coverage exists today by language and property?
- **Ask on scoping call:** What property and reservation data can the agent access safely?
- **Ask on scoping call:** What confidence threshold triggers abstention or human review?
- **Ask on scoping call:** What latency and cost limits apply per message?

## Key takeaways

- Prefer partner templates, generate only with enough context, and abstain otherwise.

- Guardrails and human review protect trust more than generation quality alone.

- Tool pre-selection controls latency and token cost in agentic workflows.

- Multilingual retrieval needs language-specific testing and model choice.

## Evidence

**T2** — Named Booking.com authors describe first-hand build and pilot results.

## Source

[Başak Tuğçe Eskili](https://booking.ai/building-a-genai-agent-for-partner-guest-messaging-f54afb72e6cf) · Booking.com · 2025-10-31
