---
id: "reid-health-cdio-on-epic-emmie-ambient-nursing-and-fixing"
title: "Reid Health CDIO on Epic Emmie, Ambient Nursing, and Fixing Workflows Before AI"
author: "Muhammad Siddiqui"
organization: "exa.ai"
date: "2026-08-25"
url: "https://exa.ai/library/podcast/0nc0wgg25nk/episode/hx125gyjk82"
source_type: "interview-podcast"
industries: ["healthcare"]
problem_types: ["user-adoption-change-mgmt", "workflow-orchestration", "production-monitoring-drift", "stakeholder-alignment", "hallucination-reliability"]
software_types: ["ambient-clinical-documentation", "clinical-workflow-automation"]
platforms_used: ["epic", "abridge", "workday", "oracle"]
engagement_phases: ["discovery-scoping", "prototype-poc", "production-rollout", "adoption-training"]
summary: "Reid Health, a rural system south of Indiana, was second to go live with Epic's Emmie patient AI. The team also scaled ambient documentation hospital-wide for inpatient nursing. Siddiqui argues teams should chase the problem first and fix workflow before adding AI."
key_takeaways: ["AI scales dysfunction if the workflow is broken.", "Trust is the foundation for ambient nursing adoption.", "The safest AI is grounded in workflow and guardrails.", "Rural systems can lead early adoption without market pressure."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, Reid Health CDIO, speaking first-hand about his system."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected large academic centers to lead AI adoption. A rural system with few local competitors still moved early and scaled ambient nursing. Adoption remained only in the middle despite 21 plus live AI tools."
---

## Context

Reid Health, a rural system south of Indiana, was second to go live with Epic's Emmie patient AI. The team also scaled ambient documentation hospital-wide for inpatient nursing. Siddiqui argues teams should chase the problem first and fix workflow before adding AI.



- **Other tools mentioned:** Epic Emmie

## What went wrong

- **Nurses carried a heavy load and added tasks reduced trust and adoption.** — *Root cause:* Ambient AI added work if it did not fit the existing nursing workflow.
- **AI could speed a broken workflow instead of fixing it.** — *Root cause:* Scheduling templates, data governance, and clinician trust were weak before AI.
- **Patient-facing AI without clinical context could mislead patients.** — *Root cause:* Consumer models lacked medication, trend, and clinical history context.
- **Adoption stayed in the middle across many live tools.** — *Root cause:* Trust and workflow fit required time after go-live.

## How to respond

- **Redesign workflow first and build the workflow around AI.** — AI did not add an extra task for nurses. Trade-off: Slower start than turning on a tool immediately.
- **Use Epic Emmie for patient-facing AI because it has strong guardrails and clinical context.** — Context included medications and result trends. Trade-off: Less open than a general consumer model.
- **Connect basics to risk and value for the board and executives.** — Stakeholders accepted the right order of work. Trade-off: Less glamorous than announcing new AI tools.
- **Plan ongoing monitoring of model output quality after go-live.** — Outputs can change over time. Trade-off: Requires staff time beyond implementation.

## Measured outcomes and stack

- **Epic Gold Stars**: 2 → 10 *(vendor-claimed)*
- **Live AI tools**: 21 plus *(first-hand)*
- **Epic Emmie go-live rank**: second health system *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=n/a | enterprise=Epic, Workday

## Playbook steps

- Pick the clinical problem before picking the AI tool.
- Map the nursing workflow in detail.
- Redesign the workflow so AI adds no extra task.
- Activate the platform only after workflow changes.
- Build trust before rollout, not after go-live.
- Use context-rich, guarded tools for patient-facing AI.
- **Trap / anti-pattern:** Putting AI on top of a messy workflow.
- **Trap / anti-pattern:** Turning on ambient documentation without fixing workflow.
- **Trap / anti-pattern:** Assuming AI fixes weak data governance or low trust.
- **Trap / anti-pattern:** Chasing AI instead of the problem it might solve.
- **Ask on scoping call:** What workflow step will AI remove for the nurse?
- **Ask on scoping call:** What clinical context does the tool actually see?
- **Ask on scoping call:** What guardrails stop unsafe patient-facing answers?
- **Ask on scoping call:** Who monitors output quality after go-live?
- **Ask on scoping call:** What basics are broken before AI starts?

## Key takeaways

- AI scales dysfunction if the workflow is broken.

- Trust is the foundation for ambient nursing adoption.

- The safest AI is grounded in workflow and guardrails.

- Rural systems can lead early adoption without market pressure.

## Evidence

**T3** — Named podcast guest, Reid Health CDIO, speaking first-hand about his system.

## Source

[Muhammad Siddiqui](https://exa.ai/library/podcast/0nc0wgg25nk/episode/hx125gyjk82) · exa.ai · 2026-08-25
