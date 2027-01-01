---
id: "two-tier-guardrails-with-20b-open-weight-models"
title: "Two-Tier Guardrails with 20B Open-Weight Models"
author: "Ananay Chaudhry"
organization: "Independent Engineering"
date: "2027-01-01"
url: "https://dev.to/zelwolf/-why-i-stopped-sending-every-prompt-to-an-llm-judge-two-tier-guardrails-with-20b-open-weight-19hm"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["prompt-injection-exfiltration", "latency-cost", "evaluation-measurement", "security-compliance-rbac"]
software_types: ["agent-security-guardrails", "llm-evaluation-harness", "prompt-regression-testing"]
platforms_used: ["openai", "langgraph", "github"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "security-governance", "production-rollout"]
summary: "The author built Sentinel AI Trust Gateway with two guardrail tiers. Layer 1 uses deterministic scanning for secrets and PII. Layer 2 uses a LangGraph router and 20B models for semantic policy checks."
key_takeaways: ["Deterministic scanning handles trivial leaks fast.", "Semantic judging should run only after deterministic clearance.", "Fail-closed handling protects against hostile JSON-mode failures.", "A frozen 150-case suite exposed rate limits and model failures."]
evidence_tier: "T2"
evidence_note: "Named author reports first-hand build and test results."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected an LLM judge on every request to work. In practice, it averaged 2.67 s and wasted tokens on trivial leaks."
---

## Context

The author built Sentinel AI Trust Gateway with two guardrail tiers. Layer 1 uses deterministic scanning for secrets and PII. Layer 2 uses a LangGraph router and 20B models for semantic policy checks.



- **Other tools mentioned:** Groq, FastAPI, Microsoft Presidio, ChromaDB, FastEmbed, httpx, GitHub Actions, JailbreakBench

## What went wrong

- **LLM judge on every request was slow and wasteful.** — *Root cause:* Every request used an LLM call, including trivial secret and PII leaks.
- **Pure regex and NER missed obfuscated prompt injections.** — *Root cause:* Deterministic patterns do not catch obfuscated semantic attacks.
- **20B models failed JSON mode on hostile prompts.** — *Root cause:* Adversarial inputs triggered json_validate_failed errors or refusals.
- **Batch evaluation hit Groq rate limits.** — *Root cause:* Running the 150-case suite triggered HTTP 429s.

## How they fixed it

- **Added Layer 1 deterministic fast path with Presidio and custom regex recognizers.** — Critical secrets hard-blocked with zero LLM calls and standard PII was redacted. Trade-off: Deterministic rules miss obfuscated injections, so Layer 2 remains needed.
- **Added Layer 2 LangGraph router with classify, retrieve, and judge nodes.** — Benign prompts route directly to END without RAG or judge calls. Trade-off: Semantic checks add latency when Layer 1 does not clear a request.
- **Made both Layer 2 nodes fail-closed on exception.** — Exceptions set PROMPT_INJECTION or is_safe=False instead of passing unsafe prompts. Trade-off: Fail-closed behavior may block benign prompts on model errors.
- **Rewrote evaluation runner with async httpx and Retry-After backoff.** — The runner handled HTTP 429s during the 150-case suite. Trade-off: Backoff slows batch evaluation runs.

## Measured outcomes and stack

- **Decision Accuracy**: 96.67% (145/150) *(first-hand)*
- **Threat Block Rate**: 97.37% (111/114) *(first-hand)*
- **Benign False Positive Rate**: 5.56% (2/36) *(first-hand)*
- **Attack False Negative Rate**: 2.63% (3/114) *(first-hand)*
- **Layer 1 Latency Avg / P95**: 17.9 ms / 38.8 ms *(first-hand)*
- **Layer 2 Latency Avg / P95**: 2.67 s / 4.51 s *(first-hand)*
- **Stack:** models=openai/gpt-oss-20b, openai/gpt-oss-safeguard-20b, openai/gpt-oss-120b | orchestration/RAG=LangGraph StateGraph, ChromaDB, FastEmbed BAAI/bge-small-en-v1.5 | enterprise=n/a

## Playbook steps

- Run deterministic secret and PII scanning before any LLM call.
- Hard-block critical secrets and redact standard PII.
- Route cleared requests through a classify node first.
- Retrieve policy chunks with a category-level fallback.
- Judge only routed prompts against retrieved policy.
- Fail closed on JSON errors or model refusals.
- **Trap / anti-pattern:** Sending every prompt to an LLM judge.
- **Trap / anti-pattern:** Relying only on regex and NER for prompt injection defense.
- **Trap / anti-pattern:** Letting a weak vector match silently pass an attack.
- **Trap / anti-pattern:** Allowing model exceptions to default to safe.
- **Ask on scoping call:** Which secrets require hard block versus redaction?
- **Ask on scoping call:** What policy categories need retrieval fallback?
- **Ask on scoping call:** What latency budget applies to Layer 2 semantic checks?
- **Ask on scoping call:** What false positive rate is acceptable for benign prompts?

## Key takeaways

- Deterministic scanning handles trivial leaks fast.

- Semantic judging should run only after deterministic clearance.

- Fail-closed handling protects against hostile JSON-mode failures.

- A frozen 150-case suite exposed rate limits and model failures.

## Evidence

**T2** — Named author reports first-hand build and test results.

## Source

[Ananay Chaudhry](https://dev.to/zelwolf/-why-i-stopped-sending-every-prompt-to-an-llm-judge-two-tier-guardrails-with-20b-open-weight-19hm) · Independent Engineering · 2027-01-01
