---
id: "cohere-fdes-capability-not-dependency"
title: "Who takes over after the field engineers leave?"
author: "Nastya Kats"
organization: "Cohere"
date: "2026-08-27"
url: "https://cohere.com/blog/forward-deployed-engineers-capability-building"
source_type: "playbook"
industries: ["horizontal-enterprise"]
problem_types: ["dependency-lock-in", "handoff-maintainability", "legacy-integration", "workflow-orchestration"]
software_types: ["agentic-workflow", "copilot-assistant"]
platforms_used: ["cohere-north", "cohere-command", "mcp"]
engagement_phases: ["data-integration", "evaluation-hardening", "production-rollout", "handoff-maintenance", "adoption-training"]
summary: "Cohere describes the handover problem in enterprise deployments. The customer can depend on visiting engineers for every change to a working system."
key_takeaways: ["Pair a customer engineer with the delivery team on releases and incident reviews.", "Have the customer run a rollback without coaching."]
evidence_tier: "T2"
evidence_note: "A Cohere field engineer describes how to transfer ownership. The article gives no follow-up measure of customer independence."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Nastya Kats, Member of Technical Staff and Forward Deployed Engineer at Cohere, makes the case for model-vendor FDEs while confronting the dependency objection directly. The bottleneck in enterprise AI adoption has shifted downstream from experimentation to production deployment; citing Deloitte's 2026 State of AI in the Enterprise, only 25% of organizations have moved 40% or more of their AI pilots into production.

## What went wrong

- **Operational dependency.** If critical knowledge of the system remains with the vendor's engineers, internal teams struggle to diagnose problems, modify the system safely, or verify continued performance as requirements and models change. The enterprise owns the deployment but not the capability to operate it.
- **Architectural dependency is separate.** Relying on a vendor's models, APIs, or platform can harden migration and expose the customer to pricing or product-direction changes — whether the system was deployed by FDEs, a third party, or internally. Conflating the two dependencies obscures the fixable one.
- **Product gaps surface only in customer environments.** A Cohere customer agent generating meeting briefing reports from calendars kept failing: its instructions referenced tools that did not exist, and underlying tool calls could not handle the required context. Third-party providers, lacking visibility into the underlying causes, would tend to build bespoke workarounds or escalate back to the vendor.

## How to respond

- **FDEs operate across the product boundary.** Because FDEs are part of the company building the underlying technology, they can inspect or modify underlying code and work with core engineering to develop a solution addressing the immediate need in a way that generalizes across customers. In the briefing-report case, the FDE rebuilt the agent and modified supporting tools — including its Slack integration — to handle larger contexts.
- **Co-build, do not hand over.** Cohere FDEs work alongside customer engineering teams through architecture, integration, deployment, testing, and troubleshooting, transferring tacit implementation knowledge as the system is built.
- **Train champions and leave verification tooling.** Enablement sessions equip internal champions to teach and support their organization; technical sessions (e.g., on MCP) build stronger implementation patterns. FDEs help build test suites reflecting core product functionality so internal teams can verify behavior as model versions, integrations, and configurations change, plus reusable practices around load testing and connector development.

## Playbook steps

1. Distinguish architectural dependency (inherent to a technology choice) from operational dependency (fixable by how the engagement is run).
2. Co-build with the customer's engineers from architecture onward; treat handover at the end as a failure mode.
3. Give FDEs a path across the product boundary: diagnose at the source, fix in the product when that generalizes, and only then work around.
4. Train internal champions who can teach others, not just the engineers on the engagement.
5. Leave the customer a test suite tied to core product functionality, so they can verify the system after model/integration/config changes without the vendor.
6. Measure success by the customer's ongoing ability to operate, evaluate, troubleshoot, and extend the system independently.

## Key takeaways

- Vendor FDEs bring deeper product expertise, direct access to research and engineering, and lessons from previous deployments — advantages third-party services cannot easily replicate.
- Dependency is a delivery-model choice, not an inevitable consequence of FDEs.
- Close vendor involvement should create greater operational independence, not less; judge engagements on what the customer can do after the FDE leaves.

## Evidence

**T2** — A Cohere field engineer describes how to transfer ownership. The article gives no follow-up measure of customer independence.

## Source

[Nastya Kats](https://cohere.com/blog/forward-deployed-engineers-capability-building) · Cohere · 2026-08-27
