---
id: "sharesies-data-team-builds-snowflake-data-agent"
title: "Sharesies data team builds Snowflake data agent and manages AI tools"
author: "Nic Cox"
organization: "exA.ai - The AI Corner"
date: "2026-10-26"
url: "https://exa.ai/library/podcast/ylxjstkkzgg/episode/jlc8fgwmc6g"
source_type: "interview-podcast"
industries: ["financial-services"]
problem_types: ["scope-creep", "security-compliance-rbac", "data-quality-silos", "stakeholder-alignment"]
software_types: ["text-to-sql-analytics", "rag-enterprise-search"]
platforms_used: ["snowflake", "snowflake-cortex", "dbt", "anthropic-claude", "google-gemini", "openai", "openai-codex", "claude-code", "mcp", "slack"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "security-governance"]
summary: "Sharesies data team uses Snowflake on AWS with dbt. The team built a data agent on Snowflake Cortex Analyst semantic views. The team put Snowflake Cowork in front of executive leadership within 24 hours of release."
key_takeaways: ["Well-defined models enabled a fast data agent rollout.", "RBAC and masking must cover agent interfaces, not only human access.", "Governance preceded tool rationalisation at Sharesies."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, principal data engineer at Sharesies, first-hand account."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a side project data chatbot. The project scope crept to a large ongoing workstream after executives requested more access."
---

## Context

Sharesies data team uses Snowflake on AWS with dbt. The team built a data agent on Snowflake Cortex Analyst semantic views. The team put Snowflake Cowork in front of executive leadership within 24 hours of release.



- **Other tools mentioned:** Plotly Dash, Coco (Cortex Code)

## What went wrong

- **Data agent scope expanded rapidly after executive exposure** — *Root cause:* Executives requested additional data access after initial release
- **Agent identity and permission model unclear** — *Root cause:* Trial and error in assigning roles to agents versus human service accounts
- **Limited oversight as data work volume increased** — *Root cause:* Team did more work faster than traditional oversight allowed

## How to respond

- **Built semantic views over well-defined data models to feed Cortex Analyst** — Semantic views gave the LLM a clear interface to data and agents Trade-off: Requires clean, well-defined models before agent use
- **Kept Snowflake Cowork data under Snowflake role-based access control** — Human permissions applied to data exposed through the agent interface Trade-off: Relies on existing internal role structure and data masking
- **Vibe-coded an in-house data cataloging, observability, and monitoring tool** — Matched exact monitoring needs without procurement delay Trade-off: Custom build instead of procurement of market tools
- **Rationalised AI tools after putting governance in place** — Streamlined focus on best use of technology Trade-off: Reduced tool sprawl across Claude, ChatGPT, and Gemini

## Measured outcomes and stack

- **Platform users**: more than a million people *(vendor-claimed)*
- **Snowflake tenure**: more than six years *(first-hand)*
- **Time to executive release of Snowflake Intelligence**: within 24 hours *(first-hand)*
- **Stack:** models=Claude, ChatGPT, Gemini | orchestration/RAG=Snowflake Cortex Analyst semantic views, Snowflake Intelligence / Snowflake Cowork | enterprise=Snowflake, AWS, dbt

## Playbook steps

- Start small in a high-value business area.
- Define clean data models before building agents.
- Build semantic views for Cortex Analyst.
- Expose data through Snowflake Cowork under existing RBAC.
- Put governance in place before rationalising AI tools.
- **Trap / anti-pattern:** Letting a side project scope-creep without control.
- **Trap / anti-pattern:** Assuming agent permissions can reuse human service accounts without testing.
- **Trap / anti-pattern:** Buying monitoring tools before checking exact monitoring needs.
- **Ask on scoping call:** Are data models clean and well-defined enough for semantic views?
- **Ask on scoping call:** Which roles and masking rules apply to agent-accessible data?
- **Ask on scoping call:** Which single high-value area should prove value first?

## Key takeaways

- Well-defined models enabled a fast data agent rollout.

- RBAC and masking must cover agent interfaces, not only human access.

- Governance preceded tool rationalisation at Sharesies.

## Evidence

**T3** — Named podcast guest, principal data engineer at Sharesies, first-hand account.

## Source

[Nic Cox](https://exa.ai/library/podcast/ylxjstkkzgg/episode/jlc8fgwmc6g) · exA.ai - The AI Corner · 2026-10-26
