---
id: "faro-os-failure-analysis-restart-losses-and-supervision"
title: "Faro OS failure analysis: restart losses and supervision debt"
author: "Mehul Pradhan"
organization: "Proqube AI Technologies"
date: "2026-12-02"
url: "https://doi.org/10.5281/zenodo.24756060"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "evaluation-measurement", "stakeholder-alignment", "scope-creep"]
software_types: ["agentic-workflow"]
platforms_used: ["anthropic-claude", "openai-gpt-4", "google-gemini", "google-cloud-run", "docker"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Faro OS was an agent platform for multi-step business tasks in real browsers. The platform closed after failures recorded from April to August 2026. The author found one recorded cause for 151 failed task records: runs lost on server restart."
key_takeaways: ["One recorded cause hid unknown next failures and unknown rates.", "Missing search made research tasks depend on model recall risk.", "Supervision debt names the gap between apparent and usable oversight.", "The remediation plan has no confirmed live fix."]
evidence_tier: "T2"
evidence_note: "Named author led product and reports first-hand retrospective from written records."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected oversight through a live browser, terminal, and event feed. The failures that ended runs did not pass through any of those views."
---

## Context

Faro OS was an agent platform for multi-step business tasks in real browsers. The platform closed after failures recorded from April to August 2026. The author found one recorded cause for 151 failed task records: runs lost on server restart.



- **Other tools mentioned:** Chromium, Groq-hosted Llama, CodeAct

## What went wrong

- **151 failed task records shared one recorded cause: server restart.** — *Root cause:* Status field recorded how a run ended, not why; no denominator for total tasks.
- **Model and database settings were in place, but world-facing settings were missing.** — *Root cause:* Search, shell, image generation, and job dispatch settings were missing in configuration audit.
- **Research tasks could open and read pages, but page discovery was not in place.** — *Root cause:* Search and other tools were marked build phase, not working.
- **Oversight interface did not show run death or tool unavailability.** — *Root cause:* Failures sat at points neither oversight design could display to the waiting person.

## How to respond

- **Author drafted a seven-phase remediation plan with a 28-test QA suite.** Trade-off: No QA report or phase result exists to confirm any fix went live.
- **Plan required writing the plan file first, never simulating a tool, and verifying each phase before the next.** Trade-off: Plan is useful as design only; application is unconfirmed.

## Measured outcomes and stack

- **Failed task records with one recorded cause**: 151 *(first-hand)*
- **Tools marked working**: 11 *(first-hand)*
- **Remediation QA suite size**: 28 tests *(first-hand)*
- **Stack:** models=Claude, GPT-4o, Groq-hosted Llama, Gemini | orchestration/RAG=Routines engine with approval gates, Persistent Python kernel, Standard tool loop | enterprise=n/a

## Playbook steps

- Record failure cause separately from run status.
- Record total task denominator before reporting failure counts.
- Audit world-facing tool settings, not only model and database settings.
- Verify each remediation phase before starting the next.
- Report PASS, FAIL, or PARTIAL with evidence.
- **Trap / anti-pattern:** Treating a status field as a root cause.
- **Trap / anti-pattern:** Claiming oversight exists because a live view exists.
- **Trap / anti-pattern:** Simulating a tool instead of provisioning it.
- **Trap / anti-pattern:** Letting product descriptions drift from the built product.
- **Ask on scoping call:** How many total tasks ran, not only how many failed?
- **Ask on scoping call:** Which tools are provisioned versus only specified?
- **Ask on scoping call:** Can the waiting person see run death and tool errors?
- **Ask on scoping call:** What evidence proves a fix went live?

## Key takeaways

- One recorded cause hid unknown next failures and unknown rates.

- Missing search made research tasks depend on model recall risk.

- Supervision debt names the gap between apparent and usable oversight.

- The remediation plan has no confirmed live fix.

## Evidence

**T2** — Named author led product and reports first-hand retrospective from written records.

## Source

[Mehul Pradhan](https://doi.org/10.5281/zenodo.24756060) · Proqube AI Technologies · 2026-12-02
