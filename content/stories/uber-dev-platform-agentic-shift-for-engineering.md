---
id: "uber-dev-platform-agentic-shift-for-engineering"
title: "Uber Dev Platform: Agentic Shift for Engineering Productivity"
author: "Anshu Chada and Ty Smith"
organization: "The Pragmatic Engineer"
date: "unknown"
url: "https://www.youtube.com/watch?v=i1tZN41VKcE"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["user-adoption-change-mgmt", "legacy-integration", "latency-cost", "evaluation-measurement", "workflow-orchestration"]
software_types: ["code-engineering-ai", "agentic-workflow"]
platforms_used: ["anthropic-claude", "mcp", "slack", "cursor", "openai-codex", "langchain", "jira", "github"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Uber Dev Platform used agentic AI to shift engineers from toil to creative work. The team built an agentic system called Minions and integrated MCP endpoints across legacy systems. Adoption grew faster through peer-shared wins than through top-down directives."
key_takeaways: ["Peer-shared wins drove adoption more than directives.", "Model routing by planning versus execution controls cost.", "Legacy integration is a prerequisite for agentic reach.", "Review triage and notification batching protect developer focus."]
evidence_tier: "T2"
evidence_note: "Named Uber Dev Platform leaders speaking first-hand at Pragmatic Summit."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected faster adoption of a new agent workflow. Adoption was slower than expected because engineers were used to writing code from scratch in an IDE."
---

## Context

Uber Dev Platform used agentic AI to shift engineers from toil to creative work. The team built an agentic system called Minions and integrated MCP endpoints across legacy systems. Adoption grew faster through peer-shared wins than through top-down directives.

- **Other tools mentioned:** Minions, JetBrains AI, Warp, Code Inbox

## What went wrong

- **Legacy code from 10 to 15 years was hard for AI to reach.** — *Root cause:* Some sophisticated and some archaic code existed, and MCP endpoints were difficult to set up across the ecosystem.
- **Developer adoption of agent workflow was slower than expected.** — *Root cause:* Engineers were used to generating code from scratch in their IDE and were asked to take a risk with a different way of working.
- **AI cost moved from self-funded budget to CFO approval.** — *Root cause:* GPU and memory costs were high, and token use needed control.
- **Code review notifications created noise.** — *Root cause:* Reviews needed attention only when relevant, with the right owner and availability.

## How they fixed it

- **Built Minions to plan with a stronger model and execute with lower-cost models.** — It separated planning from execution and matched model cost to task. Trade-off: The infrastructure must decide model choice to reduce friction while controlling cost.
- **Used peer promoters to share wins between engineers.** — Engineers trust other engineers more than directors. Trade-off: Top-down directives raised tracked metrics but were less successful than peer sharing.
- **Built Code Inbox with smart assignment and batched Slack notifications.** — It surfaced only actionable reviews and reduced notification noise. Trade-off: Assignment must consider ownership, compliance, history, time zone, and calendar availability.

## Measured outcomes and stack

- **VPs landing code in demo**: 4 VPs in 24 minutes *(first-hand)*
- **Developer experience net promoter score**: never been higher *(first-hand)*
- **Power user usage threshold**: at least 20 days a week *(first-hand)*
- **Stack:** models=anthropic-claude | orchestration/RAG=Minions, mcp | enterprise=slack, cursor

## Playbook steps

- Target toil first: upgrades, migrations, and bug fixes.
- Expose legacy systems through MCP endpoints before expecting agent use.
- Use a stronger model for planning and a lower-cost model for execution.
- Assign code reviews by ownership, compliance, history, time zone, and calendar.
- Batch Slack notifications and respect focus time.
- Drive adoption through peer promoters sharing concrete wins.
- **Trap / anti-pattern:** Do not rely only on top-down adoption directives.
- **Trap / anti-pattern:** Do not let developers choose models without cost guidance.
- **Trap / anti-pattern:** Do not assume AI will reach legacy code without MCP integration work.
- **Ask on scoping call:** Which toil tasks should agents handle first?
- **Ask on scoping call:** Which legacy systems need MCP endpoints?
- **Ask on scoping call:** Which model should plan and which should execute?
- **Ask on scoping call:** How will review assignment handle ownership and compliance?
- **Ask on scoping call:** How will cost be tracked by team and model?

## Key takeaways

- Peer-shared wins drove adoption more than directives.

- Model routing by planning versus execution controls cost.

- Legacy integration is a prerequisite for agentic reach.

- Review triage and notification batching protect developer focus.

## Evidence

**T2** — Named Uber Dev Platform leaders speaking first-hand at Pragmatic Summit.

## Source

[Anshu Chada and Ty Smith](https://www.youtube.com/watch?v=i1tZN41VKcE) · The Pragmatic Engineer · unknown
