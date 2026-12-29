---
id: "maitai-launch-proxy-for-llm-routing-response-correction"
title: "Maitai Launch: Proxy for LLM Routing, Response Correction, and Fine-Tuning"
author: "cmdalsanto"
organization: "hn/news.ycombinator.com"
date: "2024-09-05"
url: "https://news.ycombinator.com/item?id=41456552"
source_type: "community-discussion"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "latency-cost", "production-monitoring-drift", "prompt-injection-exfiltration", "evaluation-measurement"]
software_types: ["llm-evaluation-harness", "model-routing", "fine-tuning-mlops", "agent-security-guardrails"]
platforms_used: ["openai", "slack", "openai-gpt-4", "anthropic-claude", "huggingface"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout", "security-governance"]
summary: "Maitai sits as a proxy between clients and LLMs. It routes requests, checks responses against expectations, and substitutes faulty responses. It also collects evaluation data to fine-tune application-specific models."
key_takeaways: ["Reliability work consumed most team time in prior LLM deployments.", "A proxy can centralize routing, evaluation, and correction.", "Expectations need manual review before production use.", "Fine-tuning automation was not yet complete at launch."]
evidence_tier: "T2"
evidence_note: "Founders posted first-hand launch details on Hacker News."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected general-purpose models to work beyond proof of concept. In practice, most time went to making models behave reliably in production."
---

## Context

Maitai sits as a proxy between clients and LLMs. It routes requests, checks responses against expectations, and substitutes faulty responses. It also collects evaluation data to fine-tune application-specific models.



- **Other tools mentioned:** Maitai, Presto

## What went wrong

- **LLM responses were not predictable or consistent across a conversation.** — *Root cause:* General-purpose models lacked application-specific reliability.
- **Order cart could mismatch customer request before submission to Point of Sale.** — *Root cause:* No reliable automated check before critical action.
- **Receipt and payment link required customer consent for text messages.** — *Root cause:* Telephone Consumer Protection Act fines risk without consent check.
- **Check and correction added latency.** — *Root cause:* Response interception and evaluation step.

## How to respond

- **Proxy forwards request to primary model and falls back to a similar model on issues.** — Keeps application code pointed at one endpoint. Trade-off: Adds a proxy layer between client and model.
- **Intercept response and evaluate it against previously built expectations.** — Faults surface via Slack or webhook. Trade-off: Adds about 250ms on average.
- **Optionally substitute faulty response with a clean response.** — Prevents bad response from reaching client. Trade-off: Requires manually pruned expectations before enabling.
- **Use evaluation data to fine-tune application-specific models.** — Targets observed failures in the application. Trade-off: Fine-tuning is manual for now.

## Measured outcomes and stack

- **Check and correction latency**: about 250ms on average *(first-hand)*
- **Platform price per request**: $0.05 *(unverified)*
- **Stack:** models=user-specified primary model, fallback model, GPT-4-mini (comment reference) | orchestration/RAG=Maitai proxy, Python SDK, Node SDK | enterprise=Slack, webhook, Point of Sale system

## Playbook steps

- Place proxy between client and LLM provider.
- Set primary and fallback models in portal or code.
- Build expectations from traffic, then prune manually before enabling.
- Evaluate each response and surface faults to Slack or webhook.
- Substitute clean response when expectation fails.
- Collect evaluation data for manual fine-tuning.
- **Trap / anti-pattern:** Relying on general-purpose models at scale beyond proof of concept.
- **Trap / anti-pattern:** Shipping order cart to Point of Sale without human or automated review.
- **Trap / anti-pattern:** Sending payment link text without consent check.
- **Trap / anti-pattern:** Enabling auto-generated expectations without manual pruning.
- **Ask on scoping call:** Which expectations define a correct response for this application?
- **Ask on scoping call:** What fallback model should run if the primary fails?
- **Ask on scoping call:** Can faulty responses be substituted, or must they block?
- **Ask on scoping call:** Who owns consent checks before external messages?
- **Ask on scoping call:** Is self-hosting required for data privacy?

## Key takeaways

- Reliability work consumed most team time in prior LLM deployments.

- A proxy can centralize routing, evaluation, and correction.

- Expectations need manual review before production use.

- Fine-tuning automation was not yet complete at launch.

## Evidence

**T2** — Founders posted first-hand launch details on Hacker News.

## Source

[cmdalsanto](https://news.ycombinator.com/item?id=41456552) · hn/news.ycombinator.com · 2024-09-05
