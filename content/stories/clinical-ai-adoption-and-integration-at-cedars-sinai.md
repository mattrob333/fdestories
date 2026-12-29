---
id: "clinical-ai-adoption-and-integration-at-cedars-sinai"
title: "Clinical AI Adoption and Integration at Cedars-Sinai"
author: "Yaron Elad"
organization: "exa.ai"
date: "2026-11-30"
url: "https://exa.ai/library/podcast/xkwbs2nld59/episode/x4fj2w9jm4t"
source_type: "interview-podcast"
industries: ["healthcare"]
problem_types: ["hallucination-reliability", "production-monitoring-drift", "user-adoption-change-mgmt", "evaluation-measurement"]
software_types: ["ambient-clinical-documentation", "clinical-workflow-automation"]
platforms_used: ["epic", "anthropic-claude", "confluence", "oracle"]
engagement_phases: ["discovery-scoping", "prototype-poc", "production-rollout", "adoption-training"]
summary: "Cedars-Sinai started clinical AI with Epic ART for patient message responses. The team expanded to AI scribes, AI-generated summaries, and clinical decision support. The team keeps a human in the loop to review AI output before use."
key_takeaways: ["Human review remains necessary for AI scribe output.", "Evaluation must continue after deployment, not stop at launch.", "User involvement drives clinical AI adoption."]
evidence_tier: "T3"
evidence_note: "Named Cedars-Sinai chief medical informatics officer speaking as podcast guest."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected fluent AI output to be easy to verify. In practice, physicians may miss errors because the output looks correct, so review remains required."
---

## Context

Cedars-Sinai started clinical AI with Epic ART for patient message responses. The team expanded to AI scribes, AI-generated summaries, and clinical decision support. The team keeps a human in the loop to review AI output before use.

## What went wrong

- **Patient message volume increased after the pandemic and burdened clinicians.** — *Root cause:* Explosion in patient messages received by clinicians.
- **Physicians may not detect all errors in fluent AI scribe output.** — *Root cause:* Output fluency makes errors easy to overlook during review.
- **Patient-facing AI summaries may reach patients without clinician review.** — *Root cause:* Patient AI scribes generate summaries after the visit without a clinician check.
- **AI tools may drift over time after deployment.** — *Root cause:* Model and product behavior can change over time.

## How to respond

- **Use Epic ART to generate responses to patient messages.** — It targeted a high-volume clinician task early in the AI journey.
- **Require physician review and edits of AI scribe notes.** — A clinician checks accuracy before the note is used. Trade-off: Review adds clinician time.
- **Run initial evaluation plus follow-up monitoring for AI tools.** — A dedicated team checks parameters for drift over time. Trade-off: Monitoring cadence depends on model complexity.
- **Involve users early and take their feedback seriously.** — User participation was described as the key adoption factor.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=n/a | enterprise=Epic

## Playbook steps

- Start with a high-volume workflow such as patient message responses.
- Keep a human in the loop for clinician and patient-facing AI output.
- Require physician review and correction of AI scribe notes.
- Define initial evaluation before rollout.
- Schedule follow-up monitoring every three months, six months, or annually based on complexity.
- Involve users early and act on their feedback.
- **Trap / anti-pattern:** Assume fluent AI output is error-free.
- **Trap / anti-pattern:** Allow patient-facing AI summaries without clinician review.
- **Trap / anti-pattern:** Deploy AI tools without a drift monitoring process.
- **Ask on scoping call:** Which high-volume workflow should the first AI tool target?
- **Ask on scoping call:** Who reviews AI output before it reaches a patient or record?
- **Ask on scoping call:** How often will the tool be re-evaluated for drift?
- **Ask on scoping call:** How will users participate in design and feedback?

## Key takeaways

- Human review remains necessary for AI scribe output.

- Evaluation must continue after deployment, not stop at launch.

- User involvement drives clinical AI adoption.

## Evidence

**T3** — Named Cedars-Sinai chief medical informatics officer speaking as podcast guest.

## Source

[Yaron Elad](https://exa.ai/library/podcast/xkwbs2nld59/episode/x4fj2w9jm4t) · exa.ai · 2026-11-30
