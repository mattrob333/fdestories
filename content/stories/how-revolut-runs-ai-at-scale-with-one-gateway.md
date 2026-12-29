---
id: "how-revolut-runs-ai-at-scale-with-one-gateway"
title: "How Revolut runs AI at scale with one gateway"
author: "Nikolai Donets"
organization: "Revolut"
date: "2026-06-25"
url: "https://exa.ai/library/podcast/wxwl4vjbd7g/episode/d4gzbqvfh37"
source_type: "interview-podcast"
industries: ["financial-services"]
problem_types: ["stakeholder-alignment", "security-compliance-rbac", "production-monitoring-drift", "latency-cost", "hallucination-reliability"]
software_types: ["copilot-assistant", "customer-support-automation", "voice-ai"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Revolut shifted AI governance from individual models to use cases. The company built one central gateway with a governance layer on top. The assistant AIR is the visible product. The control plane handles fallbacks, cost, monitoring, and human review."
key_takeaways: ["The model is no longer where the difficulty lives.", "One gateway centralizes reliability, compliance, and cost control.", "Per-model visibility is required to catch silent failures.", "Right-sizing models can cut cost up to eight times."]
evidence_tier: "T3"
evidence_note: "Named first-hand account by Revolut head of machine learning engineering."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected the model to be the hard part. In reality, vendor failures, silent model faults, cost, and conflicting internal groups made the control plane the hard part."
---

## Context

Revolut shifted AI governance from individual models to use cases. The company built one central gateway with a governance layer on top. The assistant AIR is the visible product. The control plane handles fallbacks, cost, monitoring, and human review.



- **Other tools mentioned:** Bloom, BloomZ

## What went wrong

- **Four internal groups pulled in different directions.** — *Root cause:* Researchers, builders, operators, and compliance each optimized for different goals.
- **Distributed libraries fragmented governance.** — *Root cause:* Each product team solved the same problems its own way.
- **A fallback model stopped working without detection.** — *Root cause:* The platform watched only inputs and outputs at the interface, not per-model visibility.
- **Teams defaulted to the newest, most expensive model.** — *Root cause:* Most workloads were over-provisioned for the task.

## How they fixed it

- **Govern the AI use case, not each model.** — Policy matched context and aligned with the EU AI Act use-case view. Trade-off: One risk, budget, and rule set must cover several models.
- **Put one gateway at the center with governance on top.** — The central team ships an improvement once and every product inherits it. Trade-off: One team becomes responsible for everyone.
- **Wire a fallback chain into every generative product.** — Slightly degraded service beats no service. Trade-off: Traffic rolls to the next model when the primary degrades.
- **Measure first, then use the smallest model that clears the bar.** — Right-sizing cut cost with no loss in quality. Trade-off: Teams must test non-frontier models per task.
- **Keep a hard line on life-changing decisions.** — Human review retained the last word in a regulated bank. Trade-off: AI does not make those decisions even when a human judge may be less stable.

## Measured outcomes and stack

- **Customers served**: more than 70 million *(first-hand)*
- **Generative vs classical use cases**: roughly twice as many *(first-hand)*
- **Pay-as-you-go provider uptime**: around 98.5% *(first-hand)*
- **Cost reduction from right-sizing**: as much as eight times *(first-hand)*
- **Voice calls per month**: around 25,000 *(first-hand)*
- **Voice response time**: under two seconds *(first-hand)*
- **Stack:** models=Bloom, BloomZ, API-served large models | orchestration/RAG=Single central AI gateway, Fallback chain, Use-case governance layer | enterprise=Live financial context

## Playbook steps

- Define governance by use case, not by model.
- Build one central gateway and put governance on top.
- Add a fallback chain to every generative product.
- Add per-model visibility so a dead model is detectable.
- Measure quality first, then pick the smallest model that clears the bar.
- Embed AI engineers in product teams with a line to the platform group.
- **Trap / anti-pattern:** Ship capability as libraries each team installs for itself.
- **Trap / anti-pattern:** Default to the newest model in production.
- **Trap / anti-pattern:** Monitor only interface inputs and outputs.
- **Trap / anti-pattern:** Assume high uptime means no dead service hours at scale.
- **Ask on scoping call:** Which use cases carry regulated risk and need human review?
- **Ask on scoping call:** What fallback model serves each primary model?
- **Ask on scoping call:** How will you detect a silently dead model in the chain?
- **Ask on scoping call:** What is the smallest model that clears the quality bar per task?

## Key takeaways

- The model is no longer where the difficulty lives.

- One gateway centralizes reliability, compliance, and cost control.

- Per-model visibility is required to catch silent failures.

- Right-sizing models can cut cost up to eight times.

## Evidence

**T3** — Named first-hand account by Revolut head of machine learning engineering.

## Source

[Nikolai Donets](https://exa.ai/library/podcast/wxwl4vjbd7g/episode/d4gzbqvfh37) · Revolut · 2026-06-25
