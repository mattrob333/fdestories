---
id: "three-joule-agents-for-cash-application-in-s-4hana-finance"
title: "Three Joule Agents for Cash Application in S/4HANA Finance"
author: "satyavir_singh1"
organization: "community.sap.com"
date: "2026-07-28"
url: "https://community.sap.com/t5/technology-blog-posts-by-members/from-payment-chaos-to-cash-confidence-three-joule-agents-one-cash/ba-p/14442538"
source_type: "engineering-blog"
industries: ["financial-services", "horizontal-enterprise"]
problem_types: ["unstructured-documents", "data-quality-silos", "workflow-orchestration", "latency-cost", "user-adoption-change-mgmt"]
software_types: ["agentic-workflow", "finance-ap-automation"]
platforms_used: ["sap-s4hana", "sap-btp"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The author built three Joule agents to cover cash application end to end. The agents identify payments, park or post them, and reconcile them. The design uses human-confirmed session context, backend-confirmed execution, and traceable SAP data."
key_takeaways: ["Skill descriptions act as prompts and control routing.", "Confirmed session context prevents identity drift between agents.", "Traceable numbers and honest blockers build user trust.", "Restraint matters: the reconciliation agent gives a verdict and stops."]
evidence_tier: "T2"
evidence_note: "Named author describes first-hand Joule Studio build and rework."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The author expected natural language and reasoning features to drive adoption. Users instead wanted less magic and more control, so the design shifted to validation, explicit verdicts, and human decisions."
---

## Context

The author built three Joule agents to cover cash application end to end. The agents identify payments, park or post them, and reconcile them. The design uses human-confirmed session context, backend-confirmed execution, and traceable SAP data.



- **Other tools mentioned:** Joule, Joule Studio, Generative AI Hub, SAP AI Core

## What went wrong

- **Remittance text varied in format and often lacked a customer number.** — *Root cause:* Customers wrote remittance in free form.
- **Each agent re-derived customer identity and drifted to a different customer.** — *Root cause:* Agents independently resolved the customer from the current prompt.
- **Joule invoked the Get Payment Context skill for unrelated queries.** — *Root cause:* The skill description was vague and lacked inputs, outputs, and trigger conditions.
- **Reconciliation relied on spreadsheets that users did not trust.** — *Root cause:* Open invoices, payments, and remittance were reconciled outside SAP.

## How to respond

- **Carried customer, payment, and posting document as session-level context across agents.** — Human-confirmed facts were not re-inferred by later agents. Trade-off: Requires explicit context passing instead of independent re-fetching.
- **Rewrote skill descriptions to specify inputs, outputs, and precise trigger conditions.** — Routing became cleaner and the skill stopped firing for reconciliation queries. Trade-off: Requires careful prompt-like maintenance of descriptions.
- **Reported success only after S/4HANA returned success.** — The agent did not claim work succeeded when the API call was only fired. Trade-off: Success reporting waits for backend confirmation.
- **Used a capable general-purpose model for remittance interpretation and a smaller, faster model for routing and summarization.** — Response times fell noticeably and running cost lowered. Trade-off: Requires splitting work by task type.
- **Made every summary number traceable to SAP data and showed blockers plainly.** — Users trusted the agent more once it stopped pretending everything was fine. Trade-off: The agent surfaces problems instead of handling them silently.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=Joule Studio skills, shared parameters, session-context resource | enterprise=S/4HANA Finance, SAP BTP

## Playbook steps

- Map agents to the AR workflow: identify, park or post, reconcile.
- Write skill descriptions with inputs, outputs, and exact trigger conditions.
- Set customer, payment, and posting document once and carry them as session context.
- Confirm execution success only from S/4HANA, not from the model or API call.
- Show totals, discounts, variances, and blockers with SAP source traceability.
- End reconciliation with a verdict and leave clearing to a human.
- **Trap / anti-pattern:** Building one large agent instead of stages that match the AR workflow.
- **Trap / anti-pattern:** Letting each agent re-fetch and re-derive confirmed facts.
- **Trap / anti-pattern:** Reporting success before the backend confirms it.
- **Trap / anti-pattern:** Hiding partial payments or dispute flags to keep the conversation smooth.
- **Trap / anti-pattern:** Running all tasks on the large model by default.
- **Ask on scoping call:** What formats do remittance texts arrive in, and how often is the customer number missing?
- **Ask on scoping call:** Who decides park versus post, and what evidence must they see?
- **Ask on scoping call:** Which facts must stay human-confirmed across agents?
- **Ask on scoping call:** What counts as backend-confirmed success for each action?
- **Ask on scoping call:** Which numbers must trace back to SAP for user trust?

## Key takeaways

- Skill descriptions act as prompts and control routing.

- Confirmed session context prevents identity drift between agents.

- Traceable numbers and honest blockers build user trust.

- Restraint matters: the reconciliation agent gives a verdict and stops.

## Evidence

**T2** — Named author describes first-hand Joule Studio build and rework.

## Source

[satyavir_singh1](https://community.sap.com/t5/technology-blog-posts-by-members/from-payment-chaos-to-cash-confidence-three-joule-agents-one-cash/ba-p/14442538) · community.sap.com · 2026-07-28
