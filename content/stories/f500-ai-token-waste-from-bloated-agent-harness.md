---
id: "f500-ai-token-waste-from-bloated-agent-harness"
title: "F500 AI token waste from bloated agent harness and unmeasured use"
author: "Original-East-8"
organization: "reddit/r/ExperiencedDevs"
date: "2026-10-14"
url: "https://www.reddit.com/r/ExperiencedDevs/comments/1x65khe/massive_ai_bills_for_what/"
source_type: "community-discussion"
industries: ["horizontal-enterprise"]
problem_types: ["runaway-cost-loops", "latency-cost", "evaluation-measurement", "legacy-integration", "handoff-maintainability"]
software_types: ["code-engineering-ai", "agentic-workflow"]
platforms_used: ["openai-codex", "anthropic-claude"]
engagement_phases: ["prototype-poc", "production-rollout", "evaluation-hardening", "handoff-maintenance"]
summary: "An F500 commenter reports high AI token spend after months of encouragement to use AI for everything. A mandated internal agent harness added many skills and agents and bloated the context window on every request. Commenters also report throwaway proofs of concept, low-quality generated code, and no clear return on investment."
key_takeaways: ["Context bloat from skills and agents can defeat token-efficiency goals.", "Faster code drafting does not remove planning, testing, or review bottlenecks.", "Established systems need measured, incremental AI adoption."]
evidence_tier: "T4"
evidence_note: "Anonymous Reddit commenters report first-hand workplace experience without named companies or verified data."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Management expected mandated AI use to transform the organization and improve efficiency. In practice, the harness increased token use and generated code still required planning, testing, and review."
---

## Context

An F500 commenter reports high AI token spend after months of encouragement to use AI for everything. A mandated internal agent harness added many skills and agents and bloated the context window on every request. Commenters also report throwaway proofs of concept, low-quality generated code, and no clear return on investment.



- **Other tools mentioned:** Codex, Opus 5.5, Rider, VS Code

## What went wrong

- **Agent harness bloated the context window on every request.** — *Root cause:* The harness was crammed with skills and agents and was poorly designed.
- **AI use increased token bills without clear ROI.** — *Root cause:* The company encouraged use for everything for about 12 months before asking for more conscious usage.
- **Generated code created maintainability problems.** — *Root cause:* Teams produced throwaway proofs of concept and repositories described as junkyards.
- **AI did not remove human bottlenecks.** — *Root cause:* Feature planning with stakeholders and work breakdown still took about the same time.

## How to respond

- **Layer AI use in slowly and measure ROI carefully.** — Commenter proposed this as the middle ground for established companies with legacy systems. Trade-off: Slower adoption than a mandate for all work.
- **Monitor token usage in the editor and request more when usage hits 90 percent.** — One commenter reported using this visibility in Rider and VS Code. Trade-off: Monitoring alone does not reduce underlying context bloat.

## Measured outcomes and stack

- **Credits burned to understand where to apply a targeted change in AI-generated code**: 500 credits *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=Internal agent harness with skills and agents | enterprise=n/a

## Playbook steps

- Audit the agent harness for skills and agents added to every request.
- Measure token use and ROI before mandating a harness for all teams.
- Layer AI into legacy workflows methodically instead of replacing the SDLC at once.
- Keep human planning, testing, and code review in the workflow.
- **Trap / anti-pattern:** Mandating a bloated agent harness while asking teams to be token efficient.
- **Trap / anti-pattern:** Encouraging AI use for everything without measuring ROI.
- **Trap / anti-pattern:** Treating AI summaries or faster drafting as proof that meetings, testing, and review are faster.
- **Trap / anti-pattern:** Accepting generated code without checking structure and maintainability.
- **Ask on scoping call:** What context does the harness add to every request?
- **Ask on scoping call:** How will token use and ROI be measured by team and task?
- **Ask on scoping call:** Which legacy SDLC steps still require human planning and review?
- **Ask on scoping call:** Who owns quality checks for generated code?

## Key takeaways

- Context bloat from skills and agents can defeat token-efficiency goals.

- Faster code drafting does not remove planning, testing, or review bottlenecks.

- Established systems need measured, incremental AI adoption.

## Evidence

**T4** — Anonymous Reddit commenters report first-hand workplace experience without named companies or verified data.

## Source

[Original-East-8](https://www.reddit.com/r/ExperiencedDevs/comments/1x65khe/massive_ai_bills_for_what/) · reddit/r/ExperiencedDevs · 2026-10-14
