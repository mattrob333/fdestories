---
id: "distyl-learning-where-to-begin"
title: "Start with the clinician’s next decision"
author: "Marilena Batatoudi"
organization: "Distyl"
date: "2026-09-24"
url: "https://www.distyl.ai/blog/engineering/learning-where-to-begin"
source_type: "engineering-blog"
industries: ["healthcare", "life-sciences"]
problem_types: ["stakeholder-alignment", "user-adoption-change-mgmt", "data-quality-silos", "evaluation-measurement"]
software_types: ["copilot-assistant", "agentic-workflow", "clinical-workflow-automation"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout", "adoption-training"]
summary: "A Distyl engineer describes learning where to start on a clinical workflow. A broad summary can arrive too late to change what the clinician does."
key_takeaways: ["Watch a clinician handle a case and identify the moment a specific fact would help.", "Ask the clinician to show where that fact belongs in the workflow."]
evidence_tier: "T2"
evidence_note: "A Distyl intern recalls a first clinical demo. The account describes design choices and reports no patient outcomes."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Distyl engineering (Marilena Batatoudi, 2026-09-24) recounts a summer internship after graduating from Columbia: leading a first customer demo for clinicians evaluating cases from years of patient records. The narrative is about scoping discipline — translating operational, domain and technical knowledge distributed among clinical and technical experts into a technical direction, then carrying it through implementation and back to the customer.

## What went wrong

- **Evidence buried in years of records.** Clinicians had to piece together evidence one piece at a time to make a confident, potentially time-sensitive decision.
- **Divergence without a path back.** When system output differed from initial clinical judgment, clinicians had to work back through the record and the system's reasoning to understand why — the challenge was shortening that path.
- **Distributed expertise.** Operational, domain and technical knowledge sat with different experts; no single brief contained the right answer.

## How they fixed it

- **Start from the decision, not the output.** Design what the clinician sees and does at the point of decision: evaluate system analysis against record evidence, interpret implications, decide whether to revise.
- **Synthesize across experts.** Determine whose expertise the build required and how it should shape design, as an engineering task.
- **Close the loop in the demo.** Show the divergence workflow first — clinicians recognized their own pain before seeing the build.

## Playbook steps

1. Scope from the decision moment: what must the user see, compare and decide when the system disagrees with their judgment?
2. Map expertise deliberately — clinical, operational and technical — and record how each shapes design decisions.
3. Demo the divergence path, not just the happy path; recognition of a real pain is the acceptance test.

## Key takeaways

- The customer problem shaped the engineering work all the way through: 'The customer problem was not context surrounding the engineering work. It had shaped the engineering work all the way through.'
- Design around the divergence moment: 'What information would a clinician need to see when the system's output differed from their initial judgment?' — then let the clinician evaluate the analysis directly against record evidence and decide whether to revise.
- In prior internships, customer context arrived via product managers; at Distyl, 'determining whose expertise the build required — and how that knowledge should shape the system design — was part of engineering itself.'
- Leading the demo required reasoning in both directions: from the clinicians' decision process into the system, and from the system back into the decision it supports.
- 'Where to begin as an engineer: not with the system itself, but with an understanding much larger than my own.'

## Evidence

**T2** — A Distyl intern recalls a first clinical demo. The account describes design choices and reports no patient outcomes.

## Source

[Marilena Batatoudi](https://www.distyl.ai/blog/engineering/learning-where-to-begin) · Distyl · 2026-09-24
