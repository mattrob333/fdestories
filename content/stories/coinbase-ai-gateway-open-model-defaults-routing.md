---
id: "coinbase-ai-gateway-open-model-defaults-routing"
title: "Coinbase AI gateway: open-model defaults, routing, and caching cut spend about half"
author: "Saifullah"
organization: "saify.me"
date: "2026-06-28"
url: "https://www.saify.me/blog/coinbase-ai-gateway-open-model-routing"
source_type: "engineering-blog"
industries: ["financial-services"]
problem_types: ["latency-cost", "model-routing-cost", "evaluation-measurement"]
software_types: ["model-routing", "llm-caching", "code-engineering-ai", "llm-evaluation-harness"]
platforms_used: ["anthropic-claude", "openai", "cursor", "claude-code"]
engagement_phases: ["production-rollout", "evaluation-hardening", "adoption-training"]
summary: "Coinbase reported about 1,200 AI agents and an AI bill down about half. The team set open-weight models as defaults and routed tasks through an internal gateway. Caching, visible spend, and cost-per-task measurement supported the change."
key_takeaways: ["Defaults drive most model use before routing logic runs.", "Route planning to frontier models and execution to cheaper models.", "Cache discipline can raise hit rate without a model upgrade.", "Track cost per finished task, not tokens alone."]
evidence_tier: "T5"
evidence_note: "Secondary blog summarizing Brian Armstrong's X posts; no independent verification in excerpt."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected to cap usage or accept runaway spend. Coinbase reported higher usage with lower spend after changing defaults, routing, and caching."
---

## Context

Coinbase reported about 1,200 AI agents and an AI bill down about half. The team set open-weight models as defaults and routed tasks through an internal gateway. Caching, visible spend, and cost-per-task measurement supported the change.



- **Other tools mentioned:** GLM-5.2, Kimi K2.7, OpenRouter, Z.ai, Cline, Cursor Router

## What went wrong

- **API spend scaled with every new agent experiment.** — *Root cause:* Frontier-model defaults and manual model choice.
- **Cache hit rate was about 5%.** — *Root cause:* Stale history and large context windows carried across tasks.
- **Vendor risk grew when frontier models faced export restrictions.** — *Root cause:* Dependence on closed-model providers.

## How to respond

- **Set GLM-5.2 and Kimi K2.7 as defaults; reserve Claude Opus 4.8 for planning and hard cases.** — Defaults shape most behavior before routing decisions. Trade-off: Engineers can still override defaults for specific jobs.
- **Built an internal LLM gateway that routes by task complexity, real-time pricing, cache state, and model availability.** — Execution tasks used cheaper models; planning tasks kept expensive reasoning. Trade-off: Requires fallback to a frontier model when a cheaper model fails a self-check.
- **Locked cached conversations to the same model, enforced lean context windows, and started fresh sessions for new tasks.** — Cache hit rate rose from about 5% to 60%. Trade-off: Requires context discipline on every task.
- **Made spend visible per developer without hard caps.** — Coinbase reported 91% of engineers never hit old usage limits. Trade-off: Relies on accountability rather than blocking experimentation.

## Measured outcomes and stack

- **AI bill reduction**: about half *(vendor-claimed)*
- **AI agents run**: roughly 1,200 *(vendor-claimed)*
- **Cache hit rate**: about 5% → 60% *(vendor-claimed)*
- **Engineers never hitting old usage limits**: 91% *(vendor-claimed)*
- **GLM-5.2 input price**: $1.40 per M tokens *(unverified)*
- **Claude Opus 4.8 input price**: $5.00 per M tokens *(unverified)*
- **Stack:** models=GLM-5.2, Kimi K2.7, Claude Opus 4.8, GPT-5.5 | orchestration/RAG=internal LLM gateway, task-based routing rules, prompt caching | enterprise=n/a

## Playbook steps

- Add spend logging per developer and per project in the existing agent tool.
- Change IDE or gateway defaults to an open workhorse model.
- Write routing rules for planning versus execution tasks.
- Audit context windows and enforce fresh sessions for new tickets.
- Run A/B tests on cost per finished task.
- **Trap / anti-pattern:** Routing every task to the frontier model.
- **Trap / anti-pattern:** Dragging stale history into new tasks.
- **Trap / anti-pattern:** Using hard usage caps that create workarounds.
- **Trap / anti-pattern:** Measuring tokens instead of finished tasks.
- **Ask on scoping call:** Which tasks need frontier reasoning versus routine execution?
- **Ask on scoping call:** What is current cache hit rate by model and session type?
- **Ask on scoping call:** Can spend be logged per developer, project, and finished task?
- **Ask on scoping call:** What fallback triggers send a failed cheap-model task to a frontier model?

## Key takeaways

- Defaults drive most model use before routing logic runs.

- Route planning to frontier models and execution to cheaper models.

- Cache discipline can raise hit rate without a model upgrade.

- Track cost per finished task, not tokens alone.

## Evidence

**T5** — Secondary blog summarizing Brian Armstrong's X posts; no independent verification in excerpt.

## Source

[Saifullah](https://www.saify.me/blog/coinbase-ai-gateway-open-model-routing) · saify.me · 2026-06-28
