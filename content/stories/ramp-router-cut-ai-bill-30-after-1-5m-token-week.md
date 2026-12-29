---
id: "ramp-router-cut-ai-bill-30-after-1-5m-token-week"
title: "Ramp Router Cut AI Bill 30% After $1.5M Token Week"
author: "Robert Ta, Jonathan McCoy"
organization: "Weekly AI Clarity / exa.ai"
date: "2026-11-09"
url: "https://exa.ai/library/podcast/thp756vy9sy/episode/rk5k8ql7cr7"
source_type: "interview-podcast"
industries: ["financial-services"]
problem_types: ["latency-cost", "model-routing-cost", "user-adoption-change-mgmt"]
software_types: ["model-routing"]
platforms_used: ["mcp", "shopify", "stripe", "openai", "sierra-agent-os", "google-gemini", "intercom", "notion-ai"]
engagement_phases: ["discovery-scoping", "prototype-poc", "production-rollout", "adoption-training"]
summary: "Ramp burned $1.5 million in AI tokens in one week in May. A small internal team built Glass and productized it after Ramp moved its own work onto Ramp Router. The hosts report Ramp's bill fell 30% overnight across all AI usage."
key_takeaways: ["Ramp used its own router before productizing Glass.", "Shared sessions aim to raise adoption beyond individual AI users.", "A small fine-tuned model can beat frontier models on a narrow task."]
evidence_tier: "T5"
evidence_note: "Podcast hosts report second-hand claims from Ramp and Coinbase executives."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The hosts expected token maxing to continue at the start of the year. Ramp instead shifted to token optimization with a model router and shared prompt sessions."
---

## Context

Ramp burned $1.5 million in AI tokens in one week in May. A small internal team built Glass and productized it after Ramp moved its own work onto Ramp Router. The hosts report Ramp's bill fell 30% overnight across all AI usage.



- **Other tools mentioned:** Ramp Router, Glass, QEN 3.5 9B

## What went wrong

- **High AI token spend at Ramp.** — *Root cause:* Uncontrolled AI usage across the company.
- **Low reuse of useful prompts across employees.** — *Root cause:* Prompts were created in individual sessions without sharing.
- **Frontier model cost for narrow fraud prevention task.** — *Root cause:* General frontier models used for a narrow domain task.

## How to respond

- **Built Glass internally and productized it after moving Ramp work onto Ramp Router.** — Hosts reported a 30% bill drop overnight across all AI usage. Trade-off: Hosts doubted the router can select the right prompt at scale.
- **Shared prompt sessions so coworkers can reuse prompts with context.** — Hosts cited examples for extracting requirements from calls and notifying customers of shipped features. Trade-off: Generalization across the organization remains unproven.
- **Fine-tuned a QEN 3.5 9B model on Coinbase data for fraud prevention.** — Hosts reported it beat frontier models on the narrow domain at lower cost. Trade-off: Hosts said fine-tuning only helps when success can be defined clearly.

## Measured outcomes and stack

- **AI token spend in one week in May**: $1.5 million *(vendor-claimed)*
- **AI bill after Ramp Router rollout**: 30% lower *(vendor-claimed)*
- **Employee use of skills among top OpenAI enterprise customers**: about 20% *(unverified)*
- **Stack:** models=QEN 3.5 9B fine-tuned on Coinbase data | orchestration/RAG=Ramp Router, Glass shared prompt sessions | enterprise=n/a

## Playbook steps

- Measure token spend by team and use case before routing.
- Route internal work through one router before selling it externally.
- Share proven prompts as reusable sessions with context.
- Fine-tune a small model only for narrow tasks with clear success criteria.
- **Trap / anti-pattern:** Assume a prompt that works for one person generalizes to the whole organization.
- **Trap / anti-pattern:** Fine-tune when the goal is subjective or ambiguous.
- **Trap / anti-pattern:** Expect the router to pick the right prompt once thousands of cases exist.
- **Ask on scoping call:** Which use cases drive most token spend?
- **Ask on scoping call:** Can success be defined clearly enough to fine-tune?
- **Ask on scoping call:** Who owns shared prompts and their context?

## Key takeaways

- Ramp used its own router before productizing Glass.

- Shared sessions aim to raise adoption beyond individual AI users.

- A small fine-tuned model can beat frontier models on a narrow task.

## Evidence

**T5** — Podcast hosts report second-hand claims from Ramp and Coinbase executives.

## Source

[Robert Ta, Jonathan McCoy](https://exa.ai/library/podcast/thp756vy9sy/episode/rk5k8ql7cr7) · Weekly AI Clarity / exa.ai · 2026-11-09
