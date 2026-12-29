---
id: "how-ramp-built-expense-policy-agents-users-trust"
title: "How Ramp Built Expense Policy Agents Users Trust"
author: "CJ Enright, Will Koh"
organization: "Ramp"
date: "2025-07-10"
url: "https://engineering.ramp.com/post/how-to-build-agents-users-can-trust"
source_type: "engineering-blog"
industries: ["financial-services"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "user-adoption-change-mgmt", "stakeholder-alignment"]
software_types: ["agentic-workflow", "copilot-assistant", "finance-ap-automation"]
platforms_used: []
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout", "adoption-training"]
summary: "Ramp built LLM agents to approve expenses, identify merchants, and parse receipts. The policy agent shows reasoning and cites policy sections. It defers to humans when unsure and uses predefined action categories instead of confidence scores. Ramp also let users edit policy context in-platform and increase autonomy gradually."
key_takeaways: ["Reasoning and citations build trust more than a bare decision.", "An unsure outcome is valid and can improve trust.", "Actionable categories beat confidence scores for users.", "Editable in-product context creates a feedback loop.", "Gradual autonomy matches customer comfort."]
evidence_tier: "T2"
evidence_note: "Named Ramp engineers describe first-hand prototype and production work."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Ramp expected confidence scores and forced answers to work. LLMs gave similar 70-80% scores and hallucinated when forced. Predefined categories and an unsure escape hatch worked better."
---

## Context

Ramp built LLM agents to approve expenses, identify merchants, and parse receipts. The policy agent shows reasoning and cites policy sections. It defers to humans when unsure and uses predefined action categories instead of confidence scores. Ramp also let users edit policy context in-platform and increase autonomy gradually.

## What went wrong

- **LLM reasoning could be flawed or hallucinated.** — *Root cause:* Unverified facts and figures in generated reasoning.
- **Forcing an answer when unsure caused hallucinations.** — *Root cause:* No valid unsure outcome in early design.
- **Confidence scores were misleading and not reproducible.** — *Root cause:* LLMs eagerly gave similar scores without calibration.
- **User actions were not reliable ground truth for evals.** — *Root cause:* Finance teams were lenient on reasonable but out-of-policy expenses.

## How they fixed it

- **Show reasoning and link each claim to the relevant expense policy section.** — Users could verify outcomes and spot errors quickly. Trade-off: Requires structured, citable policy context.
- **Add an unsure escape hatch that falls back to the pre-agent escalation process.** — The agent explained uncertainty instead of acting on a guess. Trade-off: Some cases still need human review.
- **Replace confidence scores with Approve, Reject, and Needs review categories.** — Categories map directly to user action. Trade-off: Less numeric granularity.
- **Bring expense policy into Ramp and let users edit it when they disagree with the agent.** — Context improved over time and reduced repeated human work. Trade-off: Requires a policy editor and context update flow.
- **Roll out autonomy in stages: suggestions, acting on subsets, then full autonomy.** — Customers saw correct decisions before granting real action. Trade-off: Slower initial adoption.
- **Create team-reviewed golden datasets for evals instead of using raw user actions as truth.** — Evals became more objective and avoided leniency bias. Trade-off: Manual dataset review cost.

## Measured outcomes and stack

- **Approvals fully handled by policy agent**: more than 65% *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=n/a | enterprise=Ramp expense policy editor, Ramp workflow builder

## Playbook steps

- Select ambiguous, high-volume problems with asymmetric upside.
- Require reasoning and citations for every decision.
- Add an unsure path that escalates to the existing human process.
- Use actionable categories instead of confidence scores.
- Put editable context inside the product and use it for decisions.
- Start as a copilot, then expand autonomy by subset.
- **Trap / anti-pattern:** Do not force an answer when the model is unsure.
- **Trap / anti-pattern:** Do not present LLM confidence scores as calibrated probabilities.
- **Trap / anti-pattern:** Do not treat user approvals as ground truth without review.
- **Trap / anti-pattern:** Do not hide reasoning behind a bare approve or reject result.
- **Ask on scoping call:** Which policy source will the agent cite for each decision?
- **Ask on scoping call:** What existing escalation path handles unsure cases?
- **Ask on scoping call:** Which categories map to a clear user action?
- **Ask on scoping call:** Can users edit the context the agent uses?
- **Ask on scoping call:** What subset of cases should the agent handle first?

## Key takeaways

- Reasoning and citations build trust more than a bare decision.

- An unsure outcome is valid and can improve trust.

- Actionable categories beat confidence scores for users.

- Editable in-product context creates a feedback loop.

- Gradual autonomy matches customer comfort.

## Evidence

**T2** — Named Ramp engineers describe first-hand prototype and production work.

## Source

[CJ Enright, Will Koh](https://engineering.ramp.com/post/how-to-build-agents-users-can-trust) · Ramp · 2025-07-10
