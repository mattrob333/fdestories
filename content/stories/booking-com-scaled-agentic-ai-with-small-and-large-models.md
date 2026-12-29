---
id: "booking-com-scaled-agentic-ai-with-small-and-large-models"
title: "Booking.com scaled agentic AI with small and large models"
author: "HowPremium Team"
organization: "howpremium.com"
date: "2026-10-01"
url: "https://howpremium.com/booking-com-built-agentic-ai-before-agents-existed-how-small-models-deliver-speed-and-big-models-add-trust/"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["evaluation-measurement", "latency-cost", "hallucination-reliability", "workflow-orchestration", "user-adoption-change-mgmt"]
software_types: ["copilot-assistant", "customer-support-automation", "rag-enterprise-search", "agentic-workflow"]
platforms_used: ["openai"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Booking.com built agent-like workflows before modern agent platforms. It used intent classification, structured extraction, mandatory tool calls, retrieval, APIs, and human escalation. It routed each request to the cheapest and fastest component that could handle it. Small models handled classification and extraction. Larger models handled novel or ambiguous requests with grounded sources."
key_takeaways: ["Route each request to the cheapest, fastest and most reliable component.", "Use small models for classification and extraction.", "Use APIs for current transactional facts.", "Use people when confidence limits do not cover the case."]
evidence_tier: "T5"
evidence_note: "Secondary summary of Booking.com interviews and vendor case studies, not independent audit."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a single autonomous agent system. Instead, Booking.com evolved from existing production components. It added orchestration incrementally over more than a decade of machine learning use."
---

## Context

Booking.com built agent-like workflows before modern agent platforms. It used intent classification, structured extraction, mandatory tool calls, retrieval, APIs, and human escalation. It routed each request to the cheapest and fastest component that could handle it. Small models handled classification and extraction. Larger models handled novel or ambiguous requests with grounded sources.

## What went wrong

- **Fixed filters and rules could not express every way travelers describe a trip.** — *Root cause:* Natural-language requests varied beyond structured schema.
- **Volatile facts such as price, availability and cancellation rules risked invented answers.** — *Root cause:* Language models need authoritative grounding for transactional facts.
- **Some support cases required judgment and accountability.** — *Root cause:* Tools, policies or confidence limits did not cover exceptional cases.

## How to respond

- **Route high-volume classification and extraction to small models.** — Small models delivered speed and low latency for structured tasks. Trade-off: Requires measured data to justify routing.
- **Use APIs and policy data for live price, availability and cancellation rules.** — APIs provided current transactional facts. Trade-off: Requires integration with authoritative systems.
- **Escalate novel, ambiguous or high-risk requests to larger models or humans.** — Larger models interpreted nuance and composed answers with grounded sources. Trade-off: Higher cost and latency for escalated cases.
- **Add confidence thresholds, unknown states, retries, timeouts and human escalation.** — Controls kept automation within supported limits. Trade-off: Adds control complexity before automation increases.

## Measured outcomes and stack

- **topic detection improvement**: 2x *(vendor-claimed)*
- **human-agent bandwidth increase**: 1.5x to 1.7x *(vendor-claimed)*
- **AI Trip Planner prototype launch**: 10 weeks *(vendor-claimed)*
- **Stack:** models=small BERT-scale model, larger LLM | orchestration/RAG=intent classifier, orchestrator, retrieval-augmented generation, mandatory tool calls | enterprise=Booking.com APIs, property, pricing, availability, review and listing data

## Playbook steps

- Choose one narrow, expensive or frustrating workflow.
- Define the deterministic source of truth and valid tool schemas.
- Add confidence thresholds, unknown states, retries, timeouts and human escalation.
- Use a general model API to prove value.
- Route high-volume classification and extraction to small models when measured data justifies it.
- Reserve larger models for ambiguity, synthesis and reasoning, with authoritative grounding.
- **Trap / anti-pattern:** Do not treat a general autonomous agent as the starting point.
- **Trap / anti-pattern:** Do not use a larger model without grounded sources.
- **Trap / anti-pattern:** Do not report company metrics as independently audited benchmarks.
- **Trap / anti-pattern:** Do not increase automation before adding escalation controls.
- **Ask on scoping call:** Which single painful workflow should validate first?
- **Ask on scoping call:** Can small and large models be swapped without rewrites?
- **Ask on scoping call:** Can the system prevent invented prices, availability and policy?
- **Ask on scoping call:** Can tool calls and task completion be measured?

## Key takeaways

- Route each request to the cheapest, fastest and most reliable component.

- Use small models for classification and extraction.

- Use APIs for current transactional facts.

- Use people when confidence limits do not cover the case.

## Evidence

**T5** — Secondary summary of Booking.com interviews and vendor case studies, not independent audit.

## Source

[HowPremium Team](https://howpremium.com/booking-com-built-agentic-ai-before-agents-existed-how-small-models-deliver-speed-and-big-models-add-trust/) · howpremium.com · 2026-10-01
