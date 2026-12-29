---
id: "stripe-kai-tool-policies-projects-and-tiered-data-access"
title: "Stripe Kai: Tool Policies, Projects, and Tiered Data Access for an Internal Agent"
author: "Sharadh Krishnamurthy"
organization: "How I AI / exa.ai"
date: "2026-09-07"
url: "https://exa.ai/library/podcast/1s07l76pf5j/episode/8y74x41sws3"
source_type: "interview-podcast"
industries: ["financial-services"]
problem_types: ["agent-excessive-agency", "security-compliance-rbac", "latency-cost", "data-quality-silos", "evaluation-measurement"]
software_types: ["agentic-workflow", "copilot-assistant", "text-to-sql-analytics"]
platforms_used: ["cursor", "salesforce", "slack", "stripe", "notion-ai"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Stripe built Kai as an internal company agent. The team added tool policies and human-in-the-loop checks to stop agents from acting on sensitive data. They also used projects to set default models, data tiers, and skill rules for each team."
key_takeaways: ["Tool policies let sensitive teams keep useful tools with guardrails.", "Projects work as a governance layer, not only as chat folders.", "Tiered data access reduces bad queries and warehouse load.", "Skill quality needs platform support, not only author effort."]
evidence_tier: "T3"
evidence_note: "Named Stripe engineering manager speaking as podcast guest about Kai."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected agents to use tools safely within normal workloads. Agents instead amplified failure modes and went rogue, so the team added restrictions before wider use."
---

## Context

Stripe built Kai as an internal company agent. The team added tool policies and human-in-the-loop checks to stop agents from acting on sensitive data. They also used projects to set default models, data tiers, and skill rules for each team.



- **Other tools mentioned:** Kai, Trino, runHubble

## What went wrong

- **Agents went rogue and nearly took down core systems.** — *Root cause:* Agents amplified existing failure modes and used tools without workload-specific limits.
- **Sensitive HR data could be placed in a public Google document by an agent.** — *Root cause:* Tool access was not tied to data sensitivity or team workload.
- **Agents brute-forced the data warehouse when they could not find a query.** — *Root cause:* No tiered path from blessed metrics to dashboards to catalog search.
- **Users could pick expensive models for jobs that did not need them.** — *Root cause:* Model choice was left to each user instead of a project default.

## How to respond

- **Set tool policies per workload, including human-in-the-loop approval for sensitive tools.** — Domain owners could block risky tool use without banning all tools for sensitive teams. Trade-off: Adds approval steps for sensitive actions.
- **Used projects as a configuration and governance layer for model routing, context, and defaults.** — Most users no longer made cost, performance, and latency choices each day. Trade-off: Requires a small expert group to set and maintain project defaults.
- **Built a three-layer data triage: blessed analytics layer, then existing dashboards, then data catalog.** — Agents found approved queries first and only wrote new queries as a last step. Trade-off: Requires investment in blessed metrics, dashboards, and catalog quality.
- **Made the Trino querying layer resilient to high-volume agent queries.** — Agents could query heavily without bringing the warehouse down. Trade-off: Requires upfront data platform investment.
- **Added automatic suggestions to skill authors to improve skill quality.** — Authors received built-in help to hill-climb skill quality. Trade-off: Skill governance still needs review of suggested changes.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=Kai agent harness that polls for tools and skills, skill-building platform with skill suggestions | enterprise=Trino data querying layer, data catalog with tiered data sets, blessed analytics layer, existing standard data dashboards

## Playbook steps

- Define tool policies by workload and data sensitivity before rollout.
- Require human-in-the-loop approval for sensitive tools.
- Create projects that set default models and governance rules per team.
- Order data access as blessed analytics, existing dashboards, then catalog.
- Harden the query layer for high-volume agent traffic.
- Publish skills through a shared platform with quality suggestions.
- **Trap / anti-pattern:** Banning all tools for sensitive teams instead of setting tool policies.
- **Trap / anti-pattern:** Letting each user choose expensive models by default.
- **Trap / anti-pattern:** Sending agents straight to the data catalog for raw query writing.
- **Trap / anti-pattern:** Assuming agent creativity stays within human failure bounds.
- **Ask on scoping call:** Which tools can expose sensitive data for each team?
- **Ask on scoping call:** Which actions need human approval before execution?
- **Ask on scoping call:** Which metrics and dashboards are blessed for agent use?
- **Ask on scoping call:** What default model fits each team's cost and latency needs?
- **Ask on scoping call:** Can the query layer handle brute-force agent queries?

## Key takeaways

- Tool policies let sensitive teams keep useful tools with guardrails.

- Projects work as a governance layer, not only as chat folders.

- Tiered data access reduces bad queries and warehouse load.

- Skill quality needs platform support, not only author effort.

## Evidence

**T3** — Named Stripe engineering manager speaking as podcast guest about Kai.

## Source

[Sharadh Krishnamurthy](https://exa.ai/library/podcast/1s07l76pf5j/episode/8y74x41sws3) · How I AI / exa.ai · 2026-09-07
