---
id: "ai-pilots-meet-production-compliance-cost-and-adoption"
title: "AI Pilots Meet Production: Compliance, Cost, and Adoption Blockers"
author: "Albert Yee"
organization: "exa.ai"
date: "2026-08-13"
url: "https://exa.ai/library/podcast/01yyrxytrph/episode/zwrdxl3lj4t"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["security-compliance-rbac", "latency-cost", "user-adoption-change-mgmt", "pilot-scoping-pricing", "model-capability-gaps"]
software_types: ["agentic-workflow"]
platforms_used: ["openai", "anthropic-claude", "salesforce", "slack", "shopify"]
engagement_phases: ["prototype-poc", "production-rollout", "adoption-training", "security-governance"]
summary: "Guest Albert Yee describes why AI pilots fail in production. A proof of concept runs in a vacuum. Production adds compliance, cost, and adoption work. Token cost rises as user volume grows. Teams then shift from large models for everything to smaller models and layered machine learning."
key_takeaways: ["Production adds compliance and cost work that pilots do not show.", "Cost shifts from inexpensive start to token cost at scale.", "Small models and layered machine learning address cost and hardware limits.", "Direct trial drives adoption more than benefit pitches."]
evidence_tier: "T3"
evidence_note: "Named podcast guest Albert Yee of Autessa Group discusses production hurdles."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected pilot success to transfer directly to production. Production instead required continuous compliance work and cost control as usage scaled."
---

## Context

Guest Albert Yee describes why AI pilots fail in production. A proof of concept runs in a vacuum. Production adds compliance, cost, and adoption work. Token cost rises as user volume grows. Teams then shift from large models for everything to smaller models and layered machine learning.



- **Other tools mentioned:** Autessa

## What went wrong

- **Proof of concept does not meet production compliance requirements** — *Root cause:* Pilot runs in a vacuum without continuous adherence to standards such as SOC 2, PCI, HIPAA, and GDPR
- **Token cost rises as adoption reaches carrying capacity** — *Root cause:* Initial use is inexpensive, then cost grows with user volume
- **Hardware cost pressure from RAM shortage** — *Root cause:* Older hardware and RAM costs limit large model deployment in UK and Ireland discussion
- **Model loses track of parameters in long conversations** — *Root cause:* Overwhelming the model with information or poor prompting keeps conversation going too long

## How to respond

- **Move from large language model for everything to layered machine learning and small language models** — Addresses token cost and hardware constraints as usage scales Trade-off: Requires rework of pilot design built around one large model
- **Start adoption with direct use instead of extensive business plan pitch** — Users see deeper learning and productivity gains firsthand Trade-off: Early use may surface capability limits quickly

## Measured outcomes and stack

- **Stack:** models=large language models, small language models | orchestration/RAG=n/a | enterprise=n/a

## Playbook steps

- Test the pilot against SOC 2, PCI, HIPAA, or GDPR duties before production.
- Plan token cost for full user volume, not pilot volume.
- Evaluate small language models on existing hardware when RAM cost is high.
- Control prompt length and information load to keep model on parameters.
- **Trap / anti-pattern:** Assume a vacuum proof of concept proves production readiness.
- **Trap / anti-pattern:** Use one large language model for every task at scale.
- **Trap / anti-pattern:** Pitch AI benefits extensively before users try it directly.
- **Trap / anti-pattern:** Overload a conversation until the model loses track of its parameters.
- **Ask on scoping call:** Which compliance standards must the system meet continuously in production?
- **Ask on scoping call:** What is token cost at full user volume?
- **Ask on scoping call:** Can a small language model run on current hardware?
- **Ask on scoping call:** What prompt and context limits keep the model on task?

## Key takeaways

- Production adds compliance and cost work that pilots do not show.

- Cost shifts from inexpensive start to token cost at scale.

- Small models and layered machine learning address cost and hardware limits.

- Direct trial drives adoption more than benefit pitches.

## Evidence

**T3** — Named podcast guest Albert Yee of Autessa Group discusses production hurdles.

## Source

[Albert Yee](https://exa.ai/library/podcast/01yyrxytrph/episode/zwrdxl3lj4t) · exa.ai · 2026-08-13
