---
id: "connecting-agents-to-erps-without-breaking-production"
title: "Connecting Agents to ERPs Without Breaking Production"
author: "CL Carlos Lima"
organization: "Terraris"
date: "2026-04-13"
url: "https://terraris.ai/insights/autonomous-agents/connecting-agents-to-erps-without-breaking-production/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["legacy-integration", "data-quality-silos", "agent-excessive-agency", "security-compliance-rbac", "workflow-orchestration"]
software_types: ["agentic-workflow", "erp-data-foundation"]
platforms_used: ["mcp", "oracle", "slack", "sap-s4hana"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Demos show read-only insight. Production requires write-back to ERP systems. Write-back fails on wrong entity resolution, incomplete transactions, and missing rollback plans. The article proposes entity resolution, human approval by risk class, MCP-governed tools, and phased rollout."
key_takeaways: ["Write-back, not the LLM, is where enterprise agent projects fail.", "Entity resolution must happen before write-back, not during it.", "Human approval is a system component, not an exception path.", "Phase 1 data quality findings typically reorder later work."]
evidence_tier: "T4"
evidence_note: "Named vendor author at Terraris.ai; architecture guidance without independent validation."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams assume a good demo proves production readiness. In reality, read operations are idempotent and safe, while writes are not and require separate architecture."
---

## Context

Demos show read-only insight. Production requires write-back to ERP systems. Write-back fails on wrong entity resolution, incomplete transactions, and missing rollback plans. The article proposes entity resolution, human approval by risk class, MCP-governed tools, and phased rollout.

- **Other tools mentioned:** TOTVS Protheus

## What went wrong

- **Wrong entity resolution picks the wrong record from a name string.** — *Root cause:* No disambiguation step before write-back.
- **Incomplete multi-step transactions leave ERP in inconsistent state.** — *Root cause:* API timeout interrupted a later step with no atomicity.
- **No rollback plan for failed multi-step workflows.** — *Root cause:* Rollback procedure not defined or tested before execution.

## How to respond

- **Resolve to a canonical ERP identifier with a confidence score before any write.** — Uses the ERP's own identity model and API instead of an external mapping layer. Trade-off: Lower thresholds on dirty master data require more human resolution gates.
- **Classify actions at design time as read, low-risk write, high-risk write, or irreversible.** — Orchestration layer enforces the category; the agent does not decide at runtime. Trade-off: High-risk and irreversible actions require human or dual approval before execution.
- **Expose each ERP capability as a separate MCP tool with schema, permissions, rate limiting, and audit log.** — Permissions are configured once at the MCP layer and inherited by all agents. Trade-off: Direct database and ungoverned REST calls are not permitted.
- **Roll out in four phases: read-only, supervised write, autonomous write with monitoring, then high-volume automation.** — Phase 1 surfaces master data quality issues before they affect production. Trade-off: Phase 1 runs four to eight weeks before any write capability.

## Measured outcomes and stack

- **Wrong entity pick rate without disambiguation**: 40% *(vendor-claimed)*
- **Manual correction time without rollback plan**: four hours *(vendor-claimed)*
- **Phase 1 read-only duration**: four to eight weeks *(vendor-claimed)*
- **Supervised write approval target**: above 95 percent *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=mcp | enterprise=sap, oracle, TOTVS Protheus

## Playbook steps

- Build entity resolution before write-back and calibrate the confidence threshold to ERP data quality.
- Classify every action by reversibility and approval requirement at design time.
- Define and test rollback procedures in staging before the first production step.
- Expose ERP capabilities as governed MCP tools only.
- Run Phase 1 read-only for four to eight weeks and fix master data findings.
- Run Phase 2 supervised write until approval rate stabilizes above 95 percent.
- **Trap / anti-pattern:** Writing to a record using a name string.
- **Trap / anti-pattern:** Letting the agent decide approval category at runtime.
- **Trap / anti-pattern:** Skipping a rollout phase or accelerating without proven accuracy.
- **Trap / anti-pattern:** Building approval workflow after the agent first touches production data.
- **Trap / anti-pattern:** Imposing an external identity model on top of the ERP identity model.
- **Ask on scoping call:** What is the ERP's own identity model and API for canonical identifiers?
- **Ask on scoping call:** Which actions are reversible, high-risk, or irreversible?
- **Ask on scoping call:** What rollback procedure exists for each multi-step action type?
- **Ask on scoping call:** How clean is master data, and what confidence threshold does it support?

## Key takeaways

- Write-back, not the LLM, is where enterprise agent projects fail.

- Entity resolution must happen before write-back, not during it.

- Human approval is a system component, not an exception path.

- Phase 1 data quality findings typically reorder later work.

## Evidence

**T4** — Named vendor author at Terraris.ai; architecture guidance without independent validation.

## Source

[CL Carlos Lima](https://terraris.ai/insights/autonomous-agents/connecting-agents-to-erps-without-breaking-production/) · Terraris · 2026-04-13
