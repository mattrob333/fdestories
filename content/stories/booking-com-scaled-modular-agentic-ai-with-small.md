---
id: "booking-com-scaled-modular-agentic-ai-with-small"
title: "Booking.com scaled modular agentic AI with small and large models"
author: "Taryn Plumb"
organization: "Booking.com"
date: "2025-12-08"
url: "https://venturebeat.com/technology/booking-coms-agent-strategy-disciplined-modular-and-already-delivering-2"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["latency-cost", "hallucination-reliability", "evaluation-measurement", "user-adoption-change-mgmt"]
software_types: ["agentic-workflow", "customer-support-automation", "rag-enterprise-search"]
platforms_used: ["openai", "azure"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Booking.com built tool-calling intent detection before agent frameworks became common. The team now uses an LLM orchestrator with retrieval and smaller specialized models. It uses small models for speed and larger models when factual accuracy matters most."
key_takeaways: ["Modular model sizing balances speed, cost, and trust.", "Early tool-calling design made later agentic scaling easier.", "Free-text input revealed customer needs hidden by fixed filters.", "Memory governance matters as much as memory technology."]
evidence_tier: "T3"
evidence_note: "Attributed case based on named Booking.com lead interview in VentureBeat."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected generic recommendation tools would fit customer needs. Instead, context-based intent detection and self-service routing worked better and freed human agents."
---

## Context

Booking.com built tool-calling intent detection before agent frameworks became common. The team now uses an LLM orchestrator with retrieval and smaller specialized models. It uses small models for speed and larger models when factual accuracy matters most.

## What went wrong

- **Traditional recommendation tools guessed instead of using customer context.** — *Root cause:* Generic tools did not use price and recommendation context from customer input.
- **Complicated topics were labeled as other and escalated to humans.** — *Root cause:* Initial intent detection lacked coverage for complex cases.
- **Memory could feel intrusive without clear consent.** — *Root cause:* Long-term memory needs consent and natural handling, not just technical build.
- **Heavy models were too slow for search and recommendation tasks.** — *Root cause:* User expectations require fast responses in search and recommendations.

## How they fixed it

- **Built intent detection that called a tool when intent matched parsed structure.** — The design closely matched later agentic reason-and-tool-call patterns. Trade-off: Required custom architecture before standard agent frameworks existed.
- **Added an LLM orchestrator to classify queries, trigger retrieval, and call APIs or smaller models.** — The existing architecture scaled with a few tweaks into a full agentic stack. Trade-off: Added orchestration complexity across model types.
- **Used the smallest model that met accuracy and quality needs for each use case.** — Small models kept inference cheap and fast where speed mattered. Trade-off: Required per-use-case model selection instead of one standard model.
- **Built in-house evaluations when brand guidelines required precision.** — Custom evals enforced brand-specific rules that general tools did not cover. Trade-off: Internal eval work cost more than buying general monitoring.
- **Added a free-text box for personalized filtering across 200 to 250 search filters.** — Users stated needs directly, revealing requests such as hot tubs. Trade-off: Required interpreting free text instead of only clicks.

## Measured outcomes and stack

- **Accuracy across retrieval, ranking and customer-interaction tasks**: Doubled *(first-hand)*
- **Topic detection**: 2X increase *(first-hand)*
- **Human agent bandwidth**: 1.5 to 1.7X *(first-hand)*
- **Stack:** models=BERT-scale small language model, LLM orchestrator, specialized smaller language models, larger LLMs for reasoning | orchestration/RAG=Intent and topic detection, Tool calling, Retrieval-augmented generation, API calls | enterprise=n/a

## Playbook steps

- Start with the simplest, most painful problem and the simplest solution.
- Use out-of-the-box APIs before building custom tools.
- Generalize where possible and specialize only where needed.
- Use small models for fast tasks and larger models for factual accuracy.
- Buy general monitoring and build evals for brand-specific rules.
- Keep decisions reversible and avoid one-way doors early.
- **Trap / anti-pattern:** Do not use a heavy model such as GPT-5 for topic detection or entity extraction.
- **Trap / anti-pattern:** Do not start with a complicated tech stack.
- **Trap / anti-pattern:** Do not rip out existing infrastructure for one new use case.
- **Trap / anti-pattern:** Do not launch memory without consent and natural handling.
- **Trap / anti-pattern:** Do not lock architecture into many specialized agents too early.
- **Ask on scoping call:** Does this task need factual accuracy more than speed?
- **Ask on scoping call:** Can a small model meet accuracy and quality for this use case?
- **Ask on scoping call:** Can this agent be generalized and reused?
- **Ask on scoping call:** Does this evaluation need brand-specific rules?
- **Ask on scoping call:** Is this decision reversible if model or vendor choices change?

## Key takeaways

- Modular model sizing balances speed, cost, and trust.

- Early tool-calling design made later agentic scaling easier.

- Free-text input revealed customer needs hidden by fixed filters.

- Memory governance matters as much as memory technology.

## Evidence

**T3** — Attributed case based on named Booking.com lead interview in VentureBeat.

## Source

[Taryn Plumb](https://venturebeat.com/technology/booking-coms-agent-strategy-disciplined-modular-and-already-delivering-2) · Booking.com · 2025-12-08
