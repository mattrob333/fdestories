---
id: "ai-it-service-desk-routing-fix-data-and-process-before"
title: "AI IT Service Desk Routing: Fix Data and Process Before Models"
author: "Zeeshan Sarfraz Butt"
organization: "International Journal of Scientific Research in Engineering and Management"
date: "2026-12-01"
url: "https://doi.org/10.55041/ijsrem69801"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["data-quality-silos", "evaluation-measurement", "workflow-orchestration", "unstructured-documents", "user-adoption-change-mgmt"]
software_types: ["itsm-case-resolution"]
platforms_used: ["servicenow", "microsoft-teams", "slack"]
engagement_phases: ["discovery-scoping", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "The paper argues AI ticket routing fails mainly from bad categories, mixed incident and request types, and unmeasured knowledge gaps. It proposes the Analyse, Define, Assist, Improve framework. AI should act only inside defined routing journeys and hand over based on confidence and business impact."
key_takeaways: ["Routing accuracy is primarily a data and process-design problem, secondarily a model problem.", "Analyse closed-ticket history before introducing AI.", "Gate AI actions with confidence plus business impact, not confidence alone.", "Measure right-first-time routing and genuine resolution."]
evidence_tier: "T5"
evidence_note: "Named academic author synthesizing 972 records and published benchmarks, not an independent deployment audit."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected a chatbot or classifier to fix routing. In practice, models learned inconsistent historical labels and reproduced misrouting faster."
---

## Context

The paper argues AI ticket routing fails mainly from bad categories, mixed incident and request types, and unmeasured knowledge gaps. It proposes the Analyse, Define, Assist, Improve framework. AI should act only inside defined routing journeys and hand over based on confidence and business impact.

## What went wrong

- **Tickets logged under broad or wrong categories** — *Root cause:* Category trees set at implementation and left unchanged while the estate changed
- **Incidents and Service Requests mixed** — *Root cause:* No defined routing journeys separating incident and request logic
- **Knowledge base not linked to demand** — *Root cause:* Articles written by whoever writes them, not from recurring ticket patterns
- **Escalation rules remain tacit** — *Root cause:* Experienced engineers hold rules in memory, not in AI-readable form

## How to respond

- **Analyse closed tickets for recurring demand, reassignment patterns, missing information, and knowledge gaps** — Creates a demand profile ranked by problem area before any model is introduced Trade-off: Relabelling tickets is itself a judgement
- **Define ITIL-aligned routing journeys with required intake fields, owning group, and escalation controls** — Gives AI a documented process to follow instead of a raw category tree Trade-off: Requires resolver-group agreement and category redesign
- **Introduce AI only inside defined journeys, governed by a confidence and business-impact matrix** — High-impact or low-confidence tickets hand over to a human engineer Trade-off: Human oversight remains a permanent cost
- **Measure right-first-time routing and genuine resolution, then feed corrections back into analysis** — Treats the knowledge base as a feedback loop, not a static library Trade-off: Requires tracking overrides, reopens, and user feedback

## Measured outcomes and stack

- **Closed support records analysed**: 972 *(vendor-claimed)*
- **Self-service resolution cost**: roughly $2 per ticket *(unverified)*
- **Level 1 service desk resolution cost**: about $22 *(unverified)*
- **Desktop support cost**: about $70 *(unverified)*
- **Level 3 cost**: around $100 *(unverified)*
- **Customer service issues fully resolved in self-service**: 14% *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=ITSM classification models, virtual agent in Teams or portal, Routing Confidence Matrix | enterprise=ITSM platform, knowledge base

## Playbook steps

- Export closed tickets and analyse demand, incident/request mix, reassignments, and missing fields.
- Rank categories by volume and problem severity.
- Define routing journeys with intake fields, owning group, and escalation controls.
- Revise the category structure before training any classifier.
- Enable AI classification and self-service only inside defined journeys.
- Apply a confidence and business-impact matrix for auto-route versus human handover.
- **Trap / anti-pattern:** Switching on a chatbot over a category structure never designed for AI.
- **Trap / anti-pattern:** Training a classifier on raw history with inconsistent labels.
- **Trap / anti-pattern:** Measuring precision against past labels instead of correct routing.
- **Trap / anti-pattern:** Treating the knowledge base as a library written once and rarely retired.
- **Trap / anti-pattern:** Optimising for deflection instead of genuine resolution.
- **Ask on scoping call:** What share of closed tickets carry a wrong or broad category?
- **Ask on scoping call:** Are incidents and service requests separated in current journeys?
- **Ask on scoping call:** Which intake fields are missing at first contact?
- **Ask on scoping call:** Which recurring issues lack an approved knowledge article?
- **Ask on scoping call:** Which issues must always escalate to a human, and why?

## Key takeaways

- Routing accuracy is primarily a data and process-design problem, secondarily a model problem.

- Analyse closed-ticket history before introducing AI.

- Gate AI actions with confidence plus business impact, not confidence alone.

- Measure right-first-time routing and genuine resolution.

## Evidence

**T5** — Named academic author synthesizing 972 records and published benchmarks, not an independent deployment audit.

## Source

[Zeeshan Sarfraz Butt](https://doi.org/10.55041/ijsrem69801) · International Journal of Scientific Research in Engineering and Management · 2026-12-01
