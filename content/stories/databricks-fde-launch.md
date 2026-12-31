---
id: "databricks-fde-launch"
title: "What Databricks engineers had to move before building AI"
author: "Jason Martin"
organization: "Databricks"
date: "2026-06-11"
url: "https://www.databricks.com/blog/forward-deployed-engineering-delivering-business-outcomes-ai"
source_type: "engineering-blog"
industries: ["financial-services", "media-entertainment", "horizontal-enterprise", "telecom"]
problem_types: ["data-quality-silos", "legacy-integration", "stakeholder-alignment", "handoff-maintainability"]
software_types: ["agentic-workflow", "text-to-sql-analytics", "copilot-assistant", "decision-intelligence-platform"]
platforms_used: ["databricks-lakehouse", "databricks-genie", "databricks-apps", "databricks-unity-catalog"]
engagement_phases: ["discovery-scoping", "data-integration", "prototype-poc", "production-rollout", "adoption-training", "handoff-maintenance"]
summary: "In a Databricks launch post introducing its Forward Deployed Engineering organization, the vendor highlights customer work—including a JPMorganChase migration across petabytes of data and hundreds of notebooks—where legacy pipelines had to be modernized before building AI."
key_takeaways: ["Inventory consumers and retire redundant pipelines as each replacement passes comparison tests.", "Reconcile a downstream report before shutting off the old feed."]
evidence_tier: "T4"
evidence_note: "Databricks highlights a migration at JPMorganChase. The reported data volume measures migration work alone."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Databricks announces the launch of its Forward Deployed Engineering organization, formalizing work it says has been delivered for years. The shift: customers moved from "help us migrate and build pipelines" to "help us solve our business problem." FDE spans the full arc from migration to production AI agents, replacing consultant-style handoffs with engineers who build what does not yet exist, anchored on shared OKRs and customer outcomes. The post cites 1,900+ customers worked with in 12 months.

## What went wrong

- **Modernization as a prerequisite, not a detour.** For many customers, consolidating onto the Lakehouse, retiring legacy warehouses, and rationalizing data pipelines are the first steps that make downstream AI outcomes possible.
- **Consultant-style handoffs lose context.** Traditional services handoffs break the path from prototype to production.
- **Platform gaps at the customer.** When the platform does not yet do what a customer needs, FDE must extend it — ideally with R&D, not as a one-off fork.
- **AI experiments stay isolated.** At Qualcomm, the problem was shifting from isolated AI experiments to a production-grade agentic model, cutting multi-day workflows to minutes.

## How they fixed it

- **Engineering-led, outcome-anchored delivery.** Engagements are centered on customer business objectives with shared OKRs, measured in weeks not quarters, with fewer handoffs and less context lost. Pricing is increasingly outcome-aligned, with milestone-based fixed-fee options.
- **Migration as the runway to AI.** At JPMC (Bala Vadhiyar, CTO, Consumer & Community Banking): "We didn't need more consultants, we needed engineers who could build what didn't exist yet." The FDE team migrated 5+ petabytes of CCB Risk data and 500+ notebooks in four months, trained 600+ users, and accelerated migration beyond the original scope.
- **Co-built production features at scale.** At Fox, embedding engineers alongside Fox teams redesigned the fan experience across FOX Sports and FOX One using Lakebase, AI Search, Databricks Apps, and Model Serving. Reported results in the post summary: Fox doubled its search success rate, a quarter of search traffic now comes from a co-built feature serving hundreds of thousands of daily requests through live events, and users engaging with Sports AI spend about 2x more time in the app.
- **R&D interlock and partner scale.** FDEs work alongside R&D with feedback loops that drive rapid iteration; what is learned in the field shapes the product (joint papers with research capture learnings). A global partner network brings breadth of expertise and regional coverage.

## Playbook steps

1. Anchor the engagement on shared OKRs and customer business outcomes, not deliverable counts.
2. Treat modernization (consolidate, retire legacy warehouses, rationalize pipelines) as the first phase of AI delivery.
3. Embed engineers alongside the customer's team; measure progress in weeks with real, trackable outcomes.
4. Build what does not yet exist in partnership with R&D, then generalize the learning into the product.
5. Use a partner network for breadth and regional coverage, with Databricks FDE as the engineering-led core.

## Key takeaways

- The four capabilities that make the model work: a robust data and AI platform (Lakehouse, Apps, Genie, Lakebase; multi-model, multi-cloud), engineering-led delivery, a global partner network, and direct R&D interlock.
- FDE at Databricks is not a new practice but a formalization of embedded delivery built on earlier OKR-centric and agile service-delivery models.
- The customer request pattern has changed: from migration and pipelines to solving the business problem end to end.

## Evidence

**T4** — Databricks highlights a migration at JPMorganChase. The reported data volume measures migration work alone.

## Source

[Jason Martin](https://www.databricks.com/blog/forward-deployed-engineering-delivering-business-outcomes-ai) · Databricks · 2026-06-11
