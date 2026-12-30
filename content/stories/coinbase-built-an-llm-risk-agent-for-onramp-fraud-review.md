---
id: "coinbase-built-an-llm-risk-agent-for-onramp-fraud-review"
title: "Coinbase Built an LLM Risk Agent for Onramp Fraud Review"
author: "Yao Ma, Bo Lei, Xuwei Tan"
organization: "Coinbase"
date: "2026-10-06"
url: "https://www.coinbase.com/blog/part-one-how-coinbase-built-evaluated-and-post-trained-a-fraud-agent"
source_type: "engineering-blog"
industries: ["financial-services"]
problem_types: ["latency-cost", "evaluation-measurement", "legacy-integration"]
software_types: ["agentic-workflow"]
platforms_used: ["anthropic-claude"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Coinbase added an LLM risk agent downstream of its existing ML model and rules for Onramp guest checkout. The agent reviewed the current transaction with recent history and returned only a risk level. In an online experiment, the agent-enabled flow recorded less fraud than the existing stack alone."
key_takeaways: ["A bounded LLM reviewer can add context after fast ML and rules screening.", "Structured history summaries matter more than open-ended tool calling for this task.", "Selective invocation controls latency and inference cost.", "Observability must separate model decisions from serving failures."]
evidence_tier: "T2"
evidence_note: "Named Coinbase engineers report a first-hand build and online experiment."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected predefined features and single-transaction checks to miss attacks that emerge across several transactions. The contextual agent caught patterns that passed the first layer of checks."
---

## Context

Coinbase added an LLM risk agent downstream of its existing ML model and rules for Onramp guest checkout. The agent reviewed the current transaction with recent history and returned only a risk level. In an online experiment, the agent-enabled flow recorded less fraud than the existing stack alone.



- **Other tools mentioned:** Ray Serve

## What went wrong

- **Fraud signals emerged across several transactions, not within a single purchase.** — *Root cause:* Predefined features captured only part of the sequence and may not preserve timing, payment method, and destination combinations.
- **Guest checkout provided limited account history.** — *Root cause:* Users could buy crypto without a Coinbase account, so confirmed outcomes also arrived later.
- **LLM review added latency and cost.** — *Root cause:* The agent needed structured context and a model call for selected transactions.

## How they fixed it

- **Placed the LLM agent downstream of the ML model and rules. The agent could block an otherwise allowed transaction but could not override an upstream block.** — The existing stack kept broad screening fast and low cost while the agent added contextual review. Trade-off: The agent added a second review layer only for selected transactions.
- **Supplied structured transaction context, summaries of relevant historical activity, and domain-specific review guidance. The serving layer removed the current transaction from history to avoid self-comparison.** — The agent could compare the current transaction with preceding activity without engineering a new feature for every pattern. Trade-off: Application code had to assemble and format context for each request.
- **Limited agent output to a risk-level classification such as RISK_LEVEL: 5, with no written explanation. Application code parsed the score and applied the decision policy.** — The bounded output reduced latency and kept the decision path simple. Trade-off: The model did not execute payment actions or explain decisions.
- **Ran eligible reviews asynchronously within a batch, collected individual failures without discarding other results, and supported limited retries and a configurable fallback model.** — Detection behavior could be separated from serving behavior during investigation. Trade-off: The serving response had to record model used, elapsed time, retry count, and token usage.

## Measured outcomes and stack

- **Fraudulent transactions**: control with existing ML model and rules → 30% fewer *(first-hand)*
- **Fraud value**: control with existing ML model and rules → 22% less *(first-hand)*
- **LLM call latency**: P50 approximately 1.5 seconds *(first-hand)*
- **Input prompt size**: roughly 7,000 tokens *(first-hand)*
- **Projected fraud-prevention savings vs inference cost**: roughly three times estimated inference cost *(first-hand)*
- **Stack:** models=Claude Opus | orchestration/RAG=Ray Serve | enterprise=Onramp Service, Risk Service, existing ML model, rules engine

## Playbook steps

- Keep the existing ML model and rules as the first screening layer.
- Invoke the LLM agent selectively for transactions that need contextual review.
- Assemble current transaction context and summarized recent history separately.
- Return only a structured risk level from the model.
- Apply the decision policy in application code, not in the model.
- Record model, latency, retries, and token usage with each decision.
- **Trap / anti-pattern:** Do not let the agent override an upstream block.
- **Trap / anti-pattern:** Do not compare the current transaction against itself in history.
- **Trap / anti-pattern:** Do not require the model to maintain conversation across transactions.
- **Trap / anti-pattern:** Do not treat aggregate volume and revenue growth as per-user gains.
- **Ask on scoping call:** Which transactions justify selective LLM review?
- **Ask on scoping call:** What recent history is available for guest checkout?
- **Ask on scoping call:** Can the agent block only, or must it also override upstream decisions?
- **Ask on scoping call:** What latency budget applies to the LLM call?
- **Ask on scoping call:** How will delayed fraud labels affect evaluation?

## Key takeaways

- A bounded LLM reviewer can add context after fast ML and rules screening.

- Structured history summaries matter more than open-ended tool calling for this task.

- Selective invocation controls latency and inference cost.

- Observability must separate model decisions from serving failures.

## Evidence

**T2** — Named Coinbase engineers report a first-hand build and online experiment.

## Source

[Yao Ma, Bo Lei, Xuwei Tan](https://www.coinbase.com/blog/part-one-how-coinbase-built-evaluated-and-post-trained-a-fraud-agent) · Coinbase · 2026-10-06
