---
id: "stripe-productionised-llms-for-support-agents"
title: "Stripe Productionised LLMs for Support Agents"
author: "Sophie Daly"
organization: "Stripe"
date: "2023-07-28"
url: "https://mlopstalks.com/talks/lessons-learned-productionising-llms-for-stripe-support"
source_type: "interview-podcast"
industries: ["financial-services"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "user-adoption-change-mgmt", "production-monitoring-drift", "data-quality-silos"]
software_types: ["customer-support-automation", "fine-tuning-mlops", "llm-evaluation-harness"]
platforms_used: ["openai", "snorkel", "stripe"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Stripe built an LLM system that suggested responses to support agents. It did not answer customers directly. The team split answering into classification, topic identification, response generation, and tone adjustment. Offline results looked strong, but agents used the prompts less than expected. Stripe added online proxy metrics and planned simpler classification models with better maintained data."
key_takeaways: ["Data quality mattered more than newer GPT engines.", "Offline quality did not predict agent adoption.", "Proxy metrics are better than no production signal.", "Simpler classification replaced generative output in the next iteration."]
evidence_tier: "T3"
evidence_note: "Named Stripe speaker describes first-hand production work in a recorded talk."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Stripe expected strong offline evaluation to predict agent use and accuracy. Agents used prompts far less than expected, and online accuracy had no direct labels."
---

## Context

Stripe built an LLM system that suggested responses to support agents. It did not answer customers directly. The team split answering into classification, topic identification, response generation, and tone adjustment. Offline results looked strong, but agents used the prompts less than expected. Stripe added online proxy metrics and planned simpler classification models with better maintained data.

## What went wrong

- **Out-of-the-box GPT gave plausible but incorrect answers.** — *Root cause:* Pre-training was outdated, incomplete, or mixed with instructions from another payments company.
- **Agents used generated prompts far less than expected after launch.** — *Root cause:* Agents were accustomed to their existing way of solving cases and UX work was insufficient.
- **Stripe lacked direct online accuracy labels at scale.** — *Root cause:* Labeling online cases at the required scale was not feasible.
- **Generative fine-tuning label collection added substantial complexity.** — *Root cause:* Generative output required extensive labeled data for a broad support domain.

## How they fixed it

- **Split support answering into sequential fine-tuned stages.** — Classification stages filtered questions before response generation and gave more control. Trade-off: More components to build and debug than one model.
- **Built a match-rate heuristic comparing generated responses with responses agents sent.** — It gave directional production signal when direct labels were unavailable. Trade-off: Crude lower-bound measure, not a complete evaluation.
- **Planned to replace generative output with simpler classification, weak supervision, and expert-maintained data.** — Label quality produced larger gains than newer GPT engines. Trade-off: Less generative flexibility than the first iteration.
- **Recommended shipping each stage in shadow mode before full launch.** — Teams can debug components and validate expectations one step at a time. Trade-off: Requires staged rollout discipline.

## Measured outcomes and stack

- **Labels required per class for fine-tuned classification**: about 500 labels per class *(first-hand)*
- **Stack:** models=DaVinci GPT, GPT engines | orchestration/RAG=Sequential classification, topic identification, generation, and tone adjustment, Weak supervision and embedding classification planned | enterprise=Stripe support workflow

## Playbook steps

- Split a broad LLM task into classification, topic, generation, and tone stages.
- Ship each stage in shadow mode as soon as it is ready.
- Build online proxy metrics when direct production labels are not feasible.
- Involve UX and agents before launch to test adoption.
- Require full monitoring in a dashboard before calling a model shipped.
- Invest in label quality and expert-maintained data before newer models.
- **Trap / anti-pattern:** Trusting plausible LLM answers without domain checks.
- **Trap / anti-pattern:** Relying on prompt engineering alone for a broad, complex domain.
- **Trap / anti-pattern:** Treating offline evaluation as proof of adoption or online accuracy.
- **Trap / anti-pattern:** Deferring monitoring until after launch.
- **Trap / anti-pattern:** Waiting for one large end-to-end launch to debug a multi-step system.
- **Ask on scoping call:** Will the system answer customers directly or prompt internal agents?
- **Ask on scoping call:** What production labels exist, and what proxy metric can replace them?
- **Ask on scoping call:** How many expert labels per class are available for the pilot?
- **Ask on scoping call:** What agent workflow will change, and who owns UX adoption work?
- **Ask on scoping call:** Which stages can ship in shadow mode first?

## Key takeaways

- Data quality mattered more than newer GPT engines.

- Offline quality did not predict agent adoption.

- Proxy metrics are better than no production signal.

- Simpler classification replaced generative output in the next iteration.

## Evidence

**T3** — Named Stripe speaker describes first-hand production work in a recorded talk.

## Source

[Sophie Daly](https://mlopstalks.com/talks/lessons-learned-productionising-llms-for-stripe-support) · Stripe · 2023-07-28
