---
id: "doordash-rag-support-chatbot-with-three-layer-verification"
title: "DoorDash RAG Support Chatbot With Three-Layer Verification"
author: "Paolo Perrone"
organization: "The AI Engineer"
date: "2026-04-24"
url: "https://theaiengineer.substack.com/p/how-doordash-built-their-rag-system"
source_type: "engineering-blog"
industries: ["logistics-supply-chain"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "latency-cost", "unstructured-documents"]
software_types: ["rag-enterprise-search", "llm-evaluation-harness", "customer-support-automation"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "DoorDash replaced a flow-based support system with a RAG chatbot for Dashers. RAG alone still produced invented policies and insurance products. The team added a two-tier guardrail, an offline LLM Judge, and a simulation flywheel before deployment."
key_takeaways: ["Scale verification cost with suspicion level, not uniformly.", "Start with guardrail, then add Judge, then add simulation flywheel as volume grows.", "Treat every LLM response as untrusted until verification passes."]
evidence_tier: "T5"
evidence_note: "Secondary Substack summary of DoorDash's Dasher support RAG chatbot with no primary source links."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected RAG retrieval to ground answers. In practice, the LLM fell back to training data when context was ambiguous and invented procedures."
---

## Context

DoorDash replaced a flow-based support system with a RAG chatbot for Dashers. RAG alone still produced invented policies and insurance products. The team added a two-tier guardrail, an offline LLM Judge, and a simulation flywheel before deployment.

## What went wrong

- **Chatbot hallucinated insurance products and deprecated policies.** — *Root cause:* LLM ignored retrieved context and used training data when context was ambiguous.
- **Single sophisticated guardrail doubled response times and used excessive tokens.** — *Root cause:* Full LLM reasoning ran on every response at thousands of conversations per day.
- **Chatbot drifted from Spanish to English mid-response.** — *Root cause:* English prompt context bled through during generation.
- **Dashers could not find or use English-only knowledge base articles mid-delivery.** — *Root cause:* Articles were buried and required manual reading and extraction.

## How they fixed it

- **Route responses through Tier 1 semantic similarity check above 0.9, then Tier 2 LLM evaluator only on failures.** — Most responses passed the cheap check, reserving expensive evaluation for suspicious cases. Trade-off: Accepted occasional subtle misses to keep cost and latency viable.
- **Added offline LLM Judge scoring delivered conversations across five quality dimensions.** — Surfaced failure modes such as language drift missed by satisfaction and speed metrics. Trade-off: Requires enough conversation volume to identify recurring patterns.
- **Tested 200+ synthetic conversations in a simulation flywheel before every deploy.** — Caught prompt and retrieval regressions before production. Trade-off: Simulation infrastructure only justified at scale.
- **Summarized conversation history, searched vector store with threshold 0.7, and linked similar cases to KB articles.** — Gave generation retrieved articles plus conversation context in a prompt template.

## Measured outcomes and stack

- **Hallucinations**: 90% fewer *(unverified)*
- **Severe compliance issues**: 99% fewer *(unverified)*
- **Autonomous support resolutions**: thousands daily *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=vector store retrieval, two-tier guardrail, LLM Judge, simulation flywheel | enterprise=knowledge base

## Playbook steps

- Summarize conversation history before retrieval.
- Search vector store and link similar cases to KB articles.
- Generate response with retrieved articles and conversation context.
- Check response with cheap Tier 1 similarity guardrail.
- Escalate Tier 1 failures to Tier 2 LLM evaluator.
- Block or retry failed responses and escalate to human agents when needed.
- **Trap / anti-pattern:** Do not run a full LLM evaluator on every response at production volume.
- **Trap / anti-pattern:** Do not assume RAG alone eliminates hallucinations.
- **Trap / anti-pattern:** Do not rely only on satisfaction and speed metrics; language drift went undetected.
- **Trap / anti-pattern:** Do not build all three verification layers before volume justifies them.
- **Ask on scoping call:** What share of responses pass the cheap Tier 1 check?
- **Ask on scoping call:** What is the cost per conversation including guardrail and judge?
- **Ask on scoping call:** What percentage of queries still fall back to human agents?
- **Ask on scoping call:** What is the baseline automation rate before RAG?

## Key takeaways

- Scale verification cost with suspicion level, not uniformly.

- Start with guardrail, then add Judge, then add simulation flywheel as volume grows.

- Treat every LLM response as untrusted until verification passes.

## Evidence

**T5** — Secondary Substack summary of DoorDash's Dasher support RAG chatbot with no primary source links.

## Source

[Paolo Perrone](https://theaiengineer.substack.com/p/how-doordash-built-their-rag-system) · The AI Engineer · 2026-04-24
