---
id: "ai-soar-confidence-gated-alert-triage-reduces-under"
title: "AI-SOAR: Confidence-Gated Alert Triage Reduces Under-Triage on Unseen Templates"
author: "Sathwik Rai B S, Nanda Kumar M G, Mula Jagadishwara Reddy, Tejas Kumar R"
organization: "Presidency University, Kolkata"
date: "2026-11-24"
url: "https://doi.org/10.5281/zenodo.24490043"
source_type: "case-study"
industries: ["horizontal-enterprise"]
problem_types: ["soc-alert-triage", "evaluation-measurement", "production-monitoring-drift"]
software_types: ["soc-triage-automation"]
platforms_used: ["slack"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "AI-SOAR monitors a vulnerable web application, a SCADA file store, and Windows endpoints. A Random Forest scores alert severity, then threat intelligence and MITRE ATT&CK enrichment run before approval-gated playbooks. A safety layer adds an ATT&CK severity floor and a confidence gate for uncertain alerts."
key_takeaways: ["Random-split accuracy hid poor performance on unseen templates.", "A severity floor plus confidence gate cut under-triage on unseen templates.", "Detector alerts need separate testing from synthetic training data.", "Human approval remained required for disruptive actions."]
evidence_tier: "T2"
evidence_note: "Named authors report first-hand preprint results with released code and evaluation scripts."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected high random-split accuracy to transfer to new alerts. Instead, macro-F1 fell sharply when whole alert templates were held out, and the model under-triaged its own detector alerts."
---

## Context

AI-SOAR monitors a vulnerable web application, a SCADA file store, and Windows endpoints. A Random Forest scores alert severity, then threat intelligence and MITRE ATT&CK enrichment run before approval-gated playbooks. A safety layer adds an ATT&CK severity floor and a confidence gate for uncertain alerts.



- **Other tools mentioned:** Random Forest, MITRE ATT&CK

## What went wrong

- **Classifier under-triaged alerts from unseen templates.** — *Root cause:* Training and random-split testing used the same alert distribution.
- **Deployed model under-triaged alerts from the platform's own detectors.** — *Root cause:* Detector alert wording differed from synthetic training alerts.
- **Entropy-based ransomware rule produced false positives on compressed files.** — *Root cause:* Compressed files have high entropy similar to encrypted files.

## How to respond

- **Added an ATT&CK knowledge floor that cannot lower severity.** — It blocked dangerous under-triage on unseen templates. Trade-off: May raise severity above the model prediction.
- **Added a confidence gate that routes uncertain or unmapped alerts to an analyst.** — It reduced under-triage while keeping disruptive actions human-approved. Trade-off: Increases analyst workload for uncertain alerts.
- **Ignored files with compressed headers in the ransomware rule.** — It addressed the identified compressed-file false positive. Trade-off: Excludes listed compressed formats from entropy detection.

## Measured outcomes and stack

- **Random-split accuracy on 4,000 synthetic alerts**: 94.75% *(first-hand)*
- **Macro-F1 with whole alert templates held out**: 0.221 *(first-hand)*
- **Under-triage on unseen templates**: 37.8% → 12.5% *(first-hand)*
- **Under-triage on detector alerts**: 16% → 4% *(first-hand)*
- **Median full triage path latency**: 70 ms per alert *(first-hand)*
- **Detector alerts under-triaged by deployed model**: 24% *(first-hand)*
- **Stack:** models=Random Forest severity classifier | orchestration/RAG=Approval-based playbooks, ATT&CK knowledge floor, Confidence gate | enterprise=Vulnerable web application, SCADA file store, Windows endpoints

## Playbook steps

- Detect alerts on web, file store, and endpoint sources.
- Score severity with the Random Forest classifier.
- Enrich alerts with threat intelligence and MITRE ATT&CK techniques.
- Apply the ATT&CK severity floor.
- Route uncertain or unmapped alerts to an analyst via the confidence gate.
- Require analyst approval before disruptive playbook steps.
- **Trap / anti-pattern:** Report only random-split accuracy on synthetic alerts.
- **Trap / anti-pattern:** Treat high accuracy as proof of performance on unseen alert wording.
- **Trap / anti-pattern:** Allow disruptive response steps without analyst approval.
- **Trap / anti-pattern:** Use entropy alone for ransomware detection without excluding compressed files.
- **Ask on scoping call:** What alert templates will be held out during evaluation?
- **Ask on scoping call:** What counts as under-triage versus over-triage for this SOC?
- **Ask on scoping call:** Which playbook steps require analyst approval?
- **Ask on scoping call:** How will detector-generated alerts be tested separately from synthetic alerts?

## Key takeaways

- Random-split accuracy hid poor performance on unseen templates.

- A severity floor plus confidence gate cut under-triage on unseen templates.

- Detector alerts need separate testing from synthetic training data.

- Human approval remained required for disruptive actions.

## Evidence

**T2** — Named authors report first-hand preprint results with released code and evaluation scripts.

## Source

[Sathwik Rai B S, Nanda Kumar M G, Mula Jagadishwara Reddy, Tejas Kumar R](https://doi.org/10.5281/zenodo.24490043) · Presidency University, Kolkata · 2026-11-24
