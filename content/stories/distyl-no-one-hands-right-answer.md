---
id: "distyl-no-one-hands-right-answer"
title: "Distyl found the error in the grading rules"
author: "Emily Broadhurst"
organization: "Distyl"
date: "2026-09-09"
url: "https://www.distyl.ai/blog/engineering/no-one-hands-you-the-right-answer"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["semantic-business-logic", "evaluation-measurement", "stakeholder-alignment", "data-quality-silos"]
software_types: ["agentic-workflow", "copilot-assistant"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Distyl engineers investigated cases where a model repeatedly disagreed with reviewers. The examples used to grade the model applied inconsistent rules."
key_takeaways: ["Review disputed examples with the customer and rewrite the rule around the disagreement.", "Have two reviewers grade fresh cases independently."]
evidence_tier: "T2"
evidence_note: "Distyl’s engineer identified a conflict in the grading examples. A different team would need its own review of disputed cases."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Distyl engineering (Emily Broadhurst, 2026-09-09) is a first-hand reflection on forward-deployed work: projects as little startups, no handed-down answers, and one concrete war story — an AI grading system applying an existing rubric to student work for human review. The lesson generalizes beyond education: when human ground truth is inconsistent, the model is not the bottleneck.

## What went wrong

- **Ambiguous rubric.** Words on the page did not distinguish performance levels clearly enough; human graders interpreted them inconsistently.
- **Consistent-but-wrong automation.** The AI applied the rubric consistently, so failures looked like model errors when they were specification errors.
- **Token/architecture escalation.** More capability aimed at an ambiguous spec cannot create clarity that the spec does not contain.

## How they fixed it

- **Debug the rubric, not just the system.** Examining existing grading examples revealed the inconsistency; the team reframed the problem with the customer.
- **LLM as ambiguity surfacer.** A first pass surfaced specific rubric ambiguities as targeted questions for human graders to work through in calibration sessions.
- **Grade from shared reading.** The system then worked from the graders' shared interpretation, making human judgment part of the process itself — accuracy improved.

## Playbook steps

1. When accuracy plateaus, audit the ground truth first: sample human labels and test inter-rater consistency before tuning the model.
2. If human labels disagree, do not scale the model — surface the ambiguous distinctions as explicit questions and calibrate humans together.
3. Design the system so expert judgment is an input to grading, not just a review after grading.
4. Treat the first solution as a hypothesis and keep the customer in the room when the spec itself is the defect.

## Key takeaways

- 'Your first solution is only a hypothesis.' In forward-deployed engineering, owning the outcome means knowing when to challenge the original technical scope and building with the customer to find a new path.
- The failure was in the ground truth, not the model: human graders interpreted the rubric inconsistently, and the words on the page did not draw a clear-enough line between performance levels.
- Consistency is not accuracy: an AI that applies an ambiguous rubric perfectly still produces grades humans disagree with. Architecture and tokens cannot brute-force clarity into an ambiguous rubric.
- The successful reframe made judgment part of the process: LLM first pass surfaced specific ambiguities as targeted questions for human calibration sessions, then the system graded from the graders' shared reading — 'In making their judgment part of the grading process itself, we saw accuracy improve.'
- Each project feels like its own little startup: think like its CTO, throw out assumptions, trace the wiring again, and preserve the willingness to cannibalize your own technology.

## Evidence

**T2** — Distyl’s engineer identified a conflict in the grading examples. A different team would need its own review of disputed cases.

## Source

[Emily Broadhurst](https://www.distyl.ai/blog/engineering/no-one-hands-you-the-right-answer) · Distyl · 2026-09-09
