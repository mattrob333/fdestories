---
id: "openai-fde-what-fde-means"
title: "OpenAI engineers learned chip verification beside the users"
author: "Colin Jarvis"
organization: "OpenAI"
date: "2026-10-22"
url: "https://openai.com/index/forward-deployed-engineering-means"
source_type: "playbook"
industries: ["horizontal-enterprise", "life-sciences", "telecom", "manufacturing"]
problem_types: ["model-capability-gaps", "evaluation-measurement", "handoff-maintainability", "stakeholder-alignment", "data-quality-silos", "legacy-integration"]
software_types: ["code-engineering-ai", "agentic-workflow", "voice-ai", "copilot-assistant"]
platforms_used: ["openai", "openai-codex", "mcp"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout", "adoption-training", "handoff-maintenance"]
summary: "OpenAI describes an engagement with semiconductor verification engineers. The field team lacked the domain knowledge to judge whether a generated result was useful."
key_takeaways: ["Build evaluation cases with the engineers who perform verification and transfer the tests to them.", "Ask the customer team to assess the next change on its own."]
evidence_tier: "T2"
evidence_note: "OpenAI’s field team describes learning chip design with the customer. The account gives no independent comparison of verification tools."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Colin Jarvis, who founded OpenAI's Forward Deployed Engineering team in early 2025, explains what the function is for. Its mission is to close "the deployment gap" — the distance between what models appear capable of and what people can reliably use to do their work. The stated goal is that each engagement leaves the next customer with a better starting point: if the floor is raised enough that customers no longer need FDEs for that class of problem, the team has done its job well.

The article's operating motto, put up at the start of every FDE team session: "Start with the outcome, do what it takes to succeed, then follow with scale." An impressive demo can go a long way before anyone asks whether it works in the real world; FDEs must solve the problem to a standard they can stand behind in production.

## What went wrong

- **Benchmark capability does not transfer.** A model may perform well on a benchmark but fail with real-life variables and constraints. Voice for a large telecom customer scored around 60% on the key production evals — function calling and instruction following were at the limit of model capability.
- **Custom integrations do not generalize.** Semiconductor use cases reached production, but each still required too much custom integration to extend to another team.
- **Domain knowledge gaps.** In mid-2025, around 15 FDEs worked with a large semiconductor customer on 10+ use cases. Some had joined OpenAI days earlier and had never worked in semiconductors, yet verification accounts for ~70% of project effort in that industry.
- **Hardest cases have no ground truth or playbook.** "Everyone wants to build something that has never existed. Fewer people want to do what it takes to get there."

## How they fixed it

- **Embed and learn the domain; build evals with the engineers.** FDEs sat with the verification team, studied chip design in their spare time, and built evals with engineers to test whether the AI could generate useful tests and correctly diagnose chip failures. Custom harnesses per use case followed. Over 3–6 months all reached production, with reported results including ~48% time saved via AI-based directed test generation, 22% median kernel-optimization improvement, and weeks of debugging compressed into hours.
- **Generalize onto common primitives, then delete custom code.** Once Codex had grown in capability, an FDE rebuilt an application around it and moved use cases onto a common harness with Codex at its core. Custom applications became plugins and skills on common primitives; separate terminal UIs/CLIs were retired. Roughly 90% of custom code per project was removed. Extending then meant swapping in new connectors/MCP servers and building fresh evals (also a skill). In an August 2026 example, the initial deployment took two months; extending to a second team took one day.
- **Bring Research into the engagement when the model is the blocker.** For the telecom voice customer, FDE worked with the customer to build the platform and define what the model needed to do, while Research closed capability gaps. Successive model snapshots were tested against the customer's requirements; over six months, key evals rose from ~60% to 80% and then 90%+. The resulting voice model now serves that customer, other custom deployments, and managed deployments through OpenAI Presence.
- **Treat deployment learnings as product input.** Presence grew out of real customer deployments (via Swarm and the Agents API). With Thrive Holdings / Current, FDEs and researchers built Tax AI alongside engineers and accountants: 7,000 returns in pilot, ~50% throughput increase, and six weeks of engineering plus practitioner review to reach 90% precision and recall on rental-property returns. Reusable patterns then extended to other tax schedules, bookkeeping, audit, and IT support.

## Playbook steps

1. Start with the outcome. Decide what production-worthy outcome would look like before building; a demo is not evidence.
2. Embed with the people who do the work and build evals with them, in their domain language. FDEs need not know the industry on day one, but learning it is their responsibility.
3. Build custom harnesses to reach production fast — then, as the underlying product improves, rebuild on common primitives and delete custom code.
4. Package proven workflows as skills/plugins on a common harness so extension is connectors + evals, not a rebuild.
5. When the model itself is the blocker, say so, bring Research in, and test successive snapshots against customer-defined evals.
6. Feed every deployment back into product and Research; success is measured by how much less custom work the next customer needs.
7. Mix generalists and domain experts; prefer the simplest solution that works reliably (Occam's razor) over cutting-edge complexity.

## Key takeaways

- The deployment gap is the job: capability on a benchmark is not capability in a customer's workflow.
- Evals built with domain engineers are the bridge between "impressive demo" and "stand behind in production."
- Custom code is scaffolding, not an asset — plan from the start to replace it with product primitives and skills.
- Making FDEs obsolete is a success metric, achieved either by product improvements that generalize the work or by model improvements that close capability gaps.
- FDEs should go find the harder problem: if Codex can one-shot the use case, the team should move to where models still fall short.

## Evidence

**T2** — OpenAI’s field team describes learning chip design with the customer. The account gives no independent comparison of verification tools.

## Source

[Colin Jarvis](https://openai.com/index/forward-deployed-engineering-means) · OpenAI · 2026-10-22
