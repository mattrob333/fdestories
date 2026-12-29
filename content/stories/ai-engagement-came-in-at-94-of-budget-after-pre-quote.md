---
id: "ai-engagement-came-in-at-94-of-budget-after-pre-quote"
title: "AI engagement came in at 94% of budget after pre-quote data audit"
author: "kamilc86"
organization: "reddit/r/consulting"
date: "2026-05-15"
url: "https://www.reddit.com/r/consulting/comments/1tdttfc/has_anyone_here_seen_an_ai_engagement_come_in/"
source_type: "community-discussion"
industries: ["horizontal-enterprise"]
problem_types: ["data-quality-silos", "legacy-integration", "stakeholder-alignment", "pilot-scoping-pricing", "evaluation-measurement"]
software_types: ["agentic-workflow"]
platforms_used: ["openai", "openai-codex", "anthropic-claude"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "One commenter reported a mid-market B2B SaaS AI engagement finished at 94% of budget. The team ran a two-week data audit before quoting and rescoped the work. Other commenters reported projects spending 8 months on data prep and PoCs that stayed under budget but found no business case."
key_takeaways: ["Over-budget AI work is often a scoping problem disguised as a technical problem.", "Data plumbing cost is knowable before quoting if an audit runs first.", "Factual data gates shift infrastructure readiness risk to the client.", "Narrow chatbots and internal tools on already-clean data are more likely to stay on budget."]
evidence_tier: "T4"
evidence_note: "Anonymous Reddit commenters report first-hand project experience without named companies."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected client data to be clean enough to build on. In practice, siloed systems, undocumented schema changes, and batch pipelines made the original scope impossible."
---

## Context

One commenter reported a mid-market B2B SaaS AI engagement finished at 94% of budget. The team ran a two-week data audit before quoting and rescoped the work. Other commenters reported projects spending 8 months on data prep and PoCs that stayed under budget but found no business case.

## What went wrong

- **Event data siloed across four systems with four different customer IDs and no unified customer view.** — *Root cause:* Systems had never been reconciled.
- **About 60% of historical training data had undocumented mid-stream schema changes.** — *Root cause:* Features agreed in scoping did not exist cleanly before a certain date.
- **Pipeline was batch, not streaming, while the desired build assumed near-realtime signals.** — *Root cause:* Retrofitting streaming was a hard dependency outside the original scope.
- **Sales promised delivery that engineering could not deliver, and data prep costs were buried in assumptions.** — *Root cause:* Scoping occurred before data audit.

## How to respond

- **Ran a two-week unpaid discovery data audit before quoting, inspecting warehouse schema and pipeline health.** — Audit killed the original scope and allowed rescope around achievable work. Trade-off: Unpaid discovery time before any contract.
- **Tied deliverables to data states, not timelines, using three quality checks as a factual gate for deployment.** — Moved messy-data risk off the project timeline onto a factual gate. Trade-off: Client had to own infrastructure readiness.
- **Tied milestone payments to data quality checks passing, with a 90-day clause triggering payment if client-side delays blocked the gate.** — Created urgency for the client data team and made delay cost fall on the client. Trade-off: Gate decided deployment timing, not payment timing.

## Measured outcomes and stack

- **Budget used on mid-market B2B SaaS engagement**: 94% of budget *(unverified)*
- **Time spent on data prep in other reported projects**: 8 months *(unverified)*
- **Historical data with undocumented schema changes**: about 60% *(unverified)*

## Playbook steps

- Audit warehouse schema and pipeline health before quoting.
- Kill or rescope work that the current data infrastructure cannot support.
- Define deployment milestones as data quality gates, not dates.
- Tie milestone payments to gate passage and add a client-delay clause.
- Rebuild scope around what existing infrastructure can support.
- **Trap / anti-pattern:** Scoping after signing or during the PoC instead of before quoting.
- **Trap / anti-pattern:** Assuming client data is clean enough without inspection.
- **Trap / anti-pattern:** Burying data plumbing costs in assumptions to make a proposal attractive.
- **Trap / anti-pattern:** Hand-picking clean rows for a PoC and not scoping that time into production estimates.
- **Ask on scoping call:** How many systems hold event data, and are customer IDs reconciled across them?
- **Ask on scoping call:** What percentage of historical data has undocumented schema changes?
- **Ask on scoping call:** Is the pipeline batch or streaming, and does the build require near-realtime signals?
- **Ask on scoping call:** Which data quality checks must pass before deployment?

## Key takeaways

- Over-budget AI work is often a scoping problem disguised as a technical problem.

- Data plumbing cost is knowable before quoting if an audit runs first.

- Factual data gates shift infrastructure readiness risk to the client.

- Narrow chatbots and internal tools on already-clean data are more likely to stay on budget.

## Evidence

**T4** — Anonymous Reddit commenters report first-hand project experience without named companies.

## Source

[kamilc86](https://www.reddit.com/r/consulting/comments/1tdttfc/has_anyone_here_seen_an_ai_engagement_come_in/) · reddit/r/consulting · 2026-05-15
