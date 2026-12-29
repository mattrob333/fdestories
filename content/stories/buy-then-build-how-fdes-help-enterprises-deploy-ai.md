---
id: "buy-then-build-how-fdes-help-enterprises-deploy-ai"
title: "Buy then Build: How FDEs Help Enterprises Deploy AI"
author: "Yotam Segal"
organization: "exa.ai"
date: "2026-12-17"
url: "https://exa.ai/library/podcast/13zy3stjtb7/episode/tx15wtv6n6c"
source_type: "interview-podcast"
industries: ["legal"]
problem_types: ["legacy-integration", "user-adoption-change-mgmt", "workflow-orchestration", "stakeholder-alignment"]
software_types: ["contract-review-redlining"]
platforms_used: ["palantir-foundry", "mcp", "openai", "palantir-aip", "anthropic-claude", "snowflake", "salesforce", "microsoft-sharepoint", "hubspot"]
engagement_phases: ["discovery-scoping", "data-integration", "adoption-training", "production-rollout"]
summary: "The guest defines a forward deployed engineer as an engineer embedded with the buyer to build integrations on a vendor platform. He argues AI changes work patterns, so adoption needs deeper training than standard SaaS. He states AI works best with organizational context, but native integrations and MCP connections often miss workflow endpoints."
key_takeaways: ["FDEs connect disparate data sources and build bespoke solutions on a platform.", "Adoption fails when AI changes work but training stays at SaaS level.", "Integration gaps, not model output alone, block real workflow value.", "Product design that hides prompting drives long-term adoption."]
evidence_tier: "T3"
evidence_note: "Named podcast guest discusses FDE deployment model first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected AI tools to work like off-the-shelf SaaS products. In practice, tools needed custom integrations, deterministic software around generative workflows, and embedded engineers to complete end-to-end workflows."
---

## Context

The guest defines a forward deployed engineer as an engineer embedded with the buyer to build integrations on a vendor platform. He argues AI changes work patterns, so adoption needs deeper training than standard SaaS. He states AI works best with organizational context, but native integrations and MCP connections often miss workflow endpoints.

## What went wrong

- **Native integrations and MCP connections did not expose endpoints needed for full workflows.** — *Root cause:* Vendor connections covered only part of the workflow.
- **AI tools were not adopted as quickly as expected.** — *Root cause:* AI changes how people work and needs deeper training than traditional SaaS.
- **Generative workflows lacked deterministic software around them.** — *Root cause:* Clients lacked in-house AI engineering teams to tie systems together.

## How to respond

- **Embed FDEs with the client to build bespoke integrations and complete workflows.** — FDEs understand both the platform and the client's business objectives. Trade-off: Requires staffing engineers at client sites instead of selling product alone.
- **Design interfaces that hide prompting and support headless notification workflows.** — Natural interfaces drive adoption and long-term use. Trade-off: Requires product thinking in addition to engineering skill.
- **Hire FDEs with architecture, product, and strategic skills for sensitive environments.** — Robust, secure builds are required in highly sensitive environments. Trade-off: Raises hiring bar for security and product ability.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=mcp | enterprise=n/a

## Playbook steps

- Embed an engineer with the client instead of selling the product alone.
- Map the full workflow from start to finish, not only a single AI task.
- Check whether MCP or native connections expose the endpoints the workflow needs.
- Build deterministic software around generative workflows.
- Design an interface users can use without thinking about prompting.
- Add headless alerts when source data changes and contracts become inconsistent.
- **Trap / anti-pattern:** Treat AI as another off-the-shelf SaaS calculator or spreadsheet.
- **Trap / anti-pattern:** Assume an MCP connection completes a full workflow.
- **Trap / anti-pattern:** Sell the tool and tell the customer to integrate it alone.
- **Trap / anti-pattern:** Build only a summarize feature and stop before end-to-end workflow.
- **Ask on scoping call:** Which existing systems and data must the AI tool connect to for context?
- **Ask on scoping call:** Which workflow endpoints are missing from native or MCP connections?
- **Ask on scoping call:** What deterministic steps must run around the generative steps?
- **Ask on scoping call:** Does the user need a visible interface, headless alerts, or both?
- **Ask on scoping call:** Does the client have an in-house AI engineering team?

## Key takeaways

- FDEs connect disparate data sources and build bespoke solutions on a platform.

- Adoption fails when AI changes work but training stays at SaaS level.

- Integration gaps, not model output alone, block real workflow value.

- Product design that hides prompting drives long-term adoption.

## Evidence

**T3** — Named podcast guest discusses FDE deployment model first-hand.

## Source

[Yotam Segal](https://exa.ai/library/podcast/13zy3stjtb7/episode/tx15wtv6n6c) · exa.ai · 2026-12-17
