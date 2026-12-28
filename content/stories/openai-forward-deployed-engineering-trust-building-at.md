---
id: "openai-forward-deployed-engineering-trust-building-at"
title: "OpenAI Forward Deployed Engineering: Trust Building at Morgan Stanley"
author: "Colin Jarvis"
organization: "Altimeter Capital"
date: "unknown"
url: "https://www.youtube.com/watch?v=cBD7_R-Cizg"
source_type: "interview-podcast"
industries: ["financial-services"]
problem_types: ["user-adoption-change-mgmt", "evaluation-measurement", "hallucination-reliability", "security-compliance-rbac"]
software_types: ["rag-enterprise-search"]
platforms_used: ["openai", "palantir-foundry", "palantir-aip", "openai-gpt-4", "openai-codex", "mcp", "sierra-agent-os", "microsoft-sharepoint", "github"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "OpenAI built a forward deployed model after hands-off support failed to get enterprises to production reliably. The team embedded with customers, tuned retrieval, and ran pilots with users. At Morgan Stanley, the pipeline worked in weeks, but trust took months of evals and iteration."
key_takeaways: ["Technical build time and trust build time are separate phases.", "Eval-driven development gives a starting point to verify model work.", "Deterministic guardrails protect decisions the model cannot guarantee."]
evidence_tier: "T3"
evidence_note: "Named OpenAI head interviewed as podcast guest; first-hand deployment claims."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a working pipeline to drive adoption. In reality, the pipeline worked in 6 to 8 weeks, but advisors needed about 4 more months of pilots and evals before they trusted the output."
---

## Context

OpenAI built a forward deployed model after hands-off support failed to get enterprises to production reliably. The team embedded with customers, tuned retrieval, and ran pilots with users. At Morgan Stanley, the pipeline worked in weeks, but trust took months of evals and iteration.

## What went wrong

- **Hands-off technical support did not get customers to production reliably.** — *Root cause:* Teams lacked deep domain understanding and user adoption work.
- **Wealth advisors did not trust probabilistic research insights.** — *Root cause:* Regulated environment required high accuracy, but model output was probabilistic.
- **LLM plans could violate deterministic business constraints.** — *Root cause:* Model output was not reliable enough to enforce rules 100% of the time.

## How to respond

- **Embedded forward deployed engineers with customer engineers and users.** — Embedding was consistently successful in getting customers to production. Trade-off: Requires on-site time and deep domain learning.
- **Tuned retrieval and ran pilots where advisors labeled data and collected evals.** — Pilots built advisor trust before production use. Trade-off: Extended timeline well beyond initial build.
- **Used eval-driven development and deterministic guardrails to verify plans.** — Deterministic checks verified constraints before business decisions. Trade-off: Added scaffolding around model output.

## Measured outcomes and stack

- **Advisor adoption**: 98% *(first-hand)*
- **Research report usage**: 3x increase *(first-hand)*
- **Time to working pipeline**: 6 to 8 weeks *(first-hand)*
- **Additional pilot and eval time**: 4 months *(first-hand)*
- **Stack:** models=OpenAI models | orchestration/RAG=Retrieval tuning, Eval-driven development, Deterministic guardrails | enterprise=Morgan Stanley research reports

## Playbook steps

- Embed with customer engineers and end users from the start.
- Tune retrieval until outputs reach a usable quality level.
- Run pilots and collect user labels and evals.
- Build an eval set before calling LLM code done.
- Add deterministic guardrails for rules that must hold 100% of the time.
- Transfer eval and guardrail practices to the customer team.
- **Trap / anti-pattern:** Treating hands-off support as enough to reach production.
- **Trap / anti-pattern:** Assuming a working demo equals user trust in a regulated setting.
- **Trap / anti-pattern:** Letting the LLM enforce deterministic business constraints.
- **Ask on scoping call:** What value target justifies embedding, in tens of millions or more?
- **Ask on scoping call:** Who will label data and review evals during pilots?
- **Ask on scoping call:** Which constraints must hold deterministically before any action?
- **Ask on scoping call:** What accuracy level is good enough for production in this regulated workflow?

## Key takeaways

- Technical build time and trust build time are separate phases.

- Eval-driven development gives a starting point to verify model work.

- Deterministic guardrails protect decisions the model cannot guarantee.

## Evidence

**T3** — Named OpenAI head interviewed as podcast guest; first-hand deployment claims.

## Source

[Colin Jarvis](https://www.youtube.com/watch?v=cBD7_R-Cizg) · Altimeter Capital · unknown
