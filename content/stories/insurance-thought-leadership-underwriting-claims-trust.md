---
id: "insurance-thought-leadership-underwriting-claims-trust"
title: "What insurers learn from exceptions in claims processing"
author: "Illia Pinchuk"
organization: "Insurance Thought Leadership"
date: "2025-09-11"
url: "https://www.insurancethoughtleadership.com/ai-machine-learning/lessons-ai-underwriting-and-claims"
source_type: "war-story"
industries: ["insurance"]
problem_types: ["stakeholder-alignment", "user-adoption-change-mgmt", "hallucination-reliability", "model-governance-mrm"]
software_types: ["underwriting-assistant", "benefits-claims-processing", "document-extraction-idp"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout", "adoption-training"]
summary: "In a vendor founder thought-leadership piece, DICEUS CEO Illia Pinchuk describes an unnamed insurer pilot where a model was ready in four weeks but underwriters spent months waiting for explainability, overrides, and audit trails before trusting scores."
key_takeaways: ["Show the factors behind a score, let the underwriter override it and keep a record of the decision.", "Use recurring exceptions to choose the next workflow to automate."]
evidence_tier: "T4"
evidence_note: "Vendor founder thought-leadership article citing unnamed insurer client work and DICEUS-reported figures."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Illia Pinchuk (founder of Bastivo and CEO of insurtech DICEUS) reports on AI adoption barriers in underwriting and claims from his firm's client work. The headline claim is that the most frequent blockers are not technological: underwriters hesitate to rely on AI scores and claims teams worry models will influence settlement decisions.

## What went wrong

- **Trust, not technology, blocked rollout.** In a commercial P&C insurer pilot, the AI model was ready in four weeks, but rollout stalled for several months because underwriters did not trust scores without context.
- **Fear of replacement.** Underwriting and claims specialists feared AI would replace them, not assist them.
- **Measurement drift toward ROI.** Leadership wanted ROI; the author argues impact measurement should instead build credibility with daily users.
- **Claims automation anxiety.** Claims teams worried about using models to affect settlement decisions.

## How they fixed it

- **Explainability plus control:** showed the top factors influencing AI scores, allowed underwriters to override AI outputs, kept an audit trail of all recommendations and decisions, and embedded AI results in the tools underwriters already used. The partner supplied 4,000 historical data points to train the model.
- **Position AI as helper, not rival**, and use NLP to extract data from claim-submission documents so claim managers had 25% more time for complex cases (DICEUS-reported).
- **Close the feedback loop:** ask for feedback, refine models from it, and let people see their feedback improve the model — "trust accelerates".
- **Measure baseline first, then usage and overrides:** current-state triage time, claim cycle time and loss ratios before AI; usage rate and override frequency with customers; look for early wins within one quarter to scale further.

## Playbook steps

1. Build the explainability, override, audit-trail, and in-tool embedding features before launch, not after the stall.
2. Train on a defined historical corpus (here, 4,000 data points) and show the factors behind each score.
3. Frame the system as a triage/appetite/winnability advisor that saves time for final human decision-making.
4. Instrument baseline, usage, and override frequency jointly with the customer; seek one-quarter early wins.
5. Treat user feedback as model input and make its effect visible.

## Key takeaways

- A technically ready model in four weeks still stalled for months without trust work.
- Success comes from addressing adoption challenges and delivering measurable results, not from integrating complex algorithms alone.
- Credibility with the people who use AI matters more than presenting ROI to leadership.

## Evidence

**T4** — Vendor founder thought-leadership article citing unnamed insurer client work and DICEUS-reported figures.

## Source

[Illia Pinchuk](https://www.insurancethoughtleadership.com/ai-machine-learning/lessons-ai-underwriting-and-claims) · Insurance Thought Leadership · 2025-09-11
