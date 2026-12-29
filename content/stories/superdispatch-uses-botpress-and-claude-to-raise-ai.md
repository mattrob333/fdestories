---
id: "superdispatch-uses-botpress-and-claude-to-raise-ai"
title: "SuperDispatch Uses BotPress and Claude to Raise AI Resolution"
author: "Andrew Dell"
organization: "SuperDispatch / The Modern Customer Podcast"
date: "2026-09-08"
url: "https://exa.ai/library/podcast/pzqmj17jqv7/episode/8zntrbf41g2"
source_type: "interview-podcast"
industries: ["logistics-supply-chain"]
problem_types: ["user-adoption-change-mgmt", "evaluation-measurement", "latency-cost"]
software_types: ["customer-support-automation"]
platforms_used: ["zendesk", "anthropic-claude", "mcp", "salesforce", "slack", "notion-ai"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout", "adoption-training"]
summary: "SuperDispatch uses BotPress for customer-facing AI and Claude tools for internal agents. The team blocks AI answers for cancellations, legal concerns, and account security. It routes those cases to a human as soon as possible."
key_takeaways: ["Guardrails define which cases AI must not answer.", "Internal agent tools matter as much as customer-facing AI.", "Weekly reporting helped overcome team pushback."]
evidence_tier: "T3"
evidence_note: "Named podcast guest describes first-hand support deployment at SuperDispatch."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Other teams expected customers wanted only real people and feared brand risk. Weekly results improved and feedback showed the AI answers helped."
---

## Context

SuperDispatch uses BotPress for customer-facing AI and Claude tools for internal agents. The team blocks AI answers for cancellations, legal concerns, and account security. It routes those cases to a human as soon as possible.



- **Other tools mentioned:** BotPress

## What went wrong

- **Customers got no answer after support hours closed.** — *Root cause:* Support coverage ended and customers had only the help center.
- **Other teams pushed back on AI use.** — *Root cause:* Concern that customers wanted real answers from real people and brand image was at risk.
- **Cost per resolution pricing did not fit varied cases.** — *Root cause:* Not all resolutions are the same or equal in effort.

## How to respond

- **Use AI for first response at any time of day and guide users to help center articles.** — Customers got an answer without waiting for support hours to reopen. Trade-off: Exclude cancellations, legal concerns, and account security from AI answers.
- **Give agents Claude skills and MCP access to pull tickets and draft replies.** — Agents could draft a reply from a ticket number inside Claude. Trade-off: Agents still need human oversight for sensitive cases.
- **Report numbers weekly to other teams.** — Results kept improving and helpful feedback increased. Trade-off: Required ongoing measurement and feedback collection.

## Measured outcomes and stack

- **AI resolution rate**: 21% → 66% *(first-hand)*
- **Cost per conversation**: 67% of prior cost, roughly one-fifth of prior payment *(first-hand)*
- **Conversations fully resolved**: 56% *(first-hand)*
- **Annual ticket volume**: 120,000 tickets a year *(first-hand)*
- **Stack:** models=Claude | orchestration/RAG=BotPress, Claude skills, MCP server access to contact center | enterprise=Zendesk

## Playbook steps

- Block AI answers for cancellations, legal concerns, and account security.
- Route blocked cases to a real person as soon as possible.
- Use AI for first response outside support hours.
- Give agents MCP access to pull tickets and draft replies in Claude.
- Report results weekly and collect customer feedback.
- **Trap / anti-pattern:** Do not let AI answer account security, legal, or cancellation questions.
- **Trap / anti-pattern:** Do not price all resolutions as equal.
- **Trap / anti-pattern:** Do not count a non-response as a quality resolution.
- **Ask on scoping call:** Which topics must always go to a human?
- **Ask on scoping call:** How will you measure resolution quality, not just volume?
- **Ask on scoping call:** What ticket data can agents access through MCP?

## Key takeaways

- Guardrails define which cases AI must not answer.

- Internal agent tools matter as much as customer-facing AI.

- Weekly reporting helped overcome team pushback.

## Evidence

**T3** — Named podcast guest describes first-hand support deployment at SuperDispatch.

## Source

[Andrew Dell](https://exa.ai/library/podcast/pzqmj17jqv7/episode/8zntrbf41g2) · SuperDispatch / The Modern Customer Podcast · 2026-09-08
