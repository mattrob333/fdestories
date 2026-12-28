---
id: "nevada-unemployment-prescreen-ai"
title: "Nevada kept two analysts in the claims review"
author: "Colin Wood"
organization: "StateScoop"
date: "2025-05-19"
url: "https://statescoop.com/nevada-ai-unemployment-prescreen-claims/"
source_type: "case-study"
industries: ["defense-gov"]
problem_types: ["evaluation-measurement", "security-compliance-rbac", "workflow-orchestration", "data-quality-silos"]
software_types: ["benefits-claims-processing", "agentic-workflow"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "production-rollout", "security-governance"]
summary: "StateScoop describes Nevada’s use of AI to prescreen unemployment claims. A faster preliminary review can still pass an incorrect recommendation to a decision maker."
key_takeaways: ["Keep senior reviewers responsible for the decision and show them the records behind the recommendation.", "Track reversals separately from processing time."]
evidence_tier: "T5"
evidence_note: "StateScoop quotes a state technology official. Prescreening speed gives no measure of the accuracy of a final benefits decision."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

StateScoop's Colin Wood interviewed CIO Timothy Galluzi, who said the tool 'has kept a human in the loop in our review process, it is secure, it is kept compartmentalized, personal identifiable information is secure, personal information is not getting released to the public.' Galluzi framed state government as primed for AI because it is 'built for repetitive processes, because we have governance, we have policies, we have a lot of repetitive tasks.' The tool 'began with a little bit of trial and error' and staff have limited exposure to it.

## What went wrong

- **Backlog from repetitive prescreening.** The AI handles 'some of the process' most tedious aspects to cut through the unemployment claims backlog.
- **Accuracy claim without methodology.** The 99.99% figure is reported from the CIO with no definition of the denominator, error class, or validation sample in the article — it cannot be used as an eval result.
- **PII containment requirement.** Prescreening unemployment claims touches personally identifiable information; the system is kept compartmentalized and PII is not released publicly.

## How they fixed it

- **Human final decision.** Two senior analysts still have final say on approving or denying each claim; AI prescreens, humans decide.
- **Policy before scale.** Nevada's five-page AI policy (published the previous November) sets governance, data protocols and six principles — fairness and equity, innovation, privacy, safety and security, validity and reliability, transparency/accountability/explainability — with explicit prohibitions on deceptive practices and privacy/data-protection infringement.
- **Limited staff exposure.** Staff exposure to the tool is limited, and the rollout began with trial and error rather than a big-bang deployment.

## Playbook steps

1. In benefits adjudication, prescreening + human final decision is the defensible pattern; quote the decision owner (two senior analysts here), not just the speedup.
2. Publish the AI policy/governance frame before or alongside the pilot — Nevada's policy preceded this deployment by months.
3. Never repeat an accuracy percentage without its denominator and error definition; 99.99% with no methodology is a press figure, not evidence.
4. Compartmentalize PII by design and state the containment control explicitly.

## Key takeaways

- State-claimed (via StateScoop): the AI prescreening accelerated the approval process 30-fold and managed a 99.99% degree of accuracy — the article gives no methodology, denominator or error definition for either figure.
- Two senior analysts still have the final say on approving or denying each claim; the tool handles tedious prescreening aspects while humans decide.
- Nevada published its state AI policy in November 2024 (six principles including fairness/equity, privacy, safety/security, validity/reliability, transparency) before this deployment, with PII kept compartmentalized and secure.
- Galluzi's rationale is structural: state government is 'built for repetitive processes' with governance and policies, which he argues makes it well suited to AI automation of repetitive tasks.

## Evidence

**T5** — StateScoop quotes a state technology official. Prescreening speed gives no measure of the accuracy of a final benefits decision.

## Source

[Colin Wood](https://statescoop.com/nevada-ai-unemployment-prescreen-claims/) · StateScoop · 2025-05-19
