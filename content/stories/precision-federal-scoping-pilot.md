---
id: "precision-federal-scoping-pilot"
title: "Six fields that can stop a pilot from drifting"
author: "Bo Peng"
organization: "Precision Federal"
date: "2026-07-14"
url: "https://precisionfederal.com/insights/scoping-an-ai-pilot-that-does-not-stall"
source_type: "playbook"
industries: ["defense-gov", "horizontal-enterprise"]
problem_types: ["pilot-scoping-pricing", "stakeholder-alignment", "evaluation-measurement", "data-quality-silos", "scope-creep"]
software_types: ["agentic-workflow"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening"]
summary: "Precision Federal lays out a one-page scoping method. A pilot without a decision rule can continue indefinitely after the demo."
key_takeaways: ["Write down the problem, owner, baseline, target, boundaries and decision date.", "Ask the sponsor which result would stop the project."]
evidence_tier: "T2"
evidence_note: "Precision Federal describes its scoping method. The proposed decision rule still needs the sponsor’s agreement."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The article's opening claim: "Pilots rarely die because the model was weak." A stalled pilot looks technical from outside (accuracy, demo speed, uneven outputs), but the calendar tells another story — six of twelve weeks went to a data extract, the success criterion was written after first results, and no one in the room owned changing how work gets done. It cites Gartner's July 2024 prediction that at least 30% of generative AI projects would be abandoned after proof of concept by end of 2025, and attributes most abandonment to scoping, not modeling. The chart weighting stall causes (data access 91%, no agreed metric 86%, no decision owner 82%, etc.) is labeled in the article itself as "Editorial weighting from public post-mortems... Illustrative, not a measured statistic."

## What went wrong

- **Data access as a task, not a dependency.** A kickoff line item "obtain representative data" is really a chain of named approvals — data owner, system-of-record program office, security/ISSO boundary, privacy/legal basis — often taking weeks to months (federal examples: Privacy Act SORN, PIA under E-Government Act §208, interconnection agreements, IRS Publication 1075, FERPA, CJIS).
- **Thresholds set after results.** Readouts become negotiations over whether 84% is good; a single accuracy number hides the operating point (missed items vs. false alarms), and field-level vs. document-level denominators can differ by ~20 points.
- **No decision owner.** A pilot owned only by an innovation office produces a dashboard nobody is accountable for acting on.
- **Clean evaluation data.** Curated exports (complete records, deduplicated) vs. production (scanned fax, blank fields, four spellings of a vendor, rare-but-important case types). Random splits leak; rare classes need deliberate sizing.

## How to respond

- **Six-field scoping page, filled by buyer and builder before provisioning.** (1) Decision: one recurring decision, frequency, current owner. (2) Baseline: measured the same way as the model, including cost of being wrong in each direction. (3) Metric and threshold: one primary metric, one operating point, one success number. (4) Data path: source system, custodian by name, legal basis, environment, date of first real extract. (5) Failure regime: abstain, rank-rather-than-decide, or decide-with-review — with reviewer workload on a bad day. (6) Go/no-go gate: date, named decider, written consequence for each outcome including no.
- **Baseline inter-rater exercise.** Two experienced staff independently re-adjudicate past decisions without seeing originals — producing baseline accuracy, inter-rater agreement (if experts agree only 70% of the time, no model is evaluated above ~70% against either), and a labeling protocol.
- **Production-shaped evaluation.** Sample from the real intake stream over a real window; hold out by time, not randomly; count rare-but-important examples before starting.
- **Data-path planning ranges.** Six steps with planning durations (custodian 1–2 weeks, legal basis 2–8, environment 1–3, security paperwork 3–12, first extract 1–2, refresh/freeze 1 week) — explicitly planning assumptions until the organization says otherwise. Working inside an already-accredited enclave removes step 4.

## Playbook steps

1. If a field cannot be filled in specifically, that is the finding — do not start anyway.
2. Fix the metric's unit (field vs. document) in the same sentence as the threshold.
3. Log input, model version, output and reviewer from day one if decide-with-review is chosen; retrofitting an audit trail is more work than building it in.
4. With data access resolved, eight to twelve weeks of build/evaluation is typical; put unresolved access at the front of the schedule, not inside the build.

## Key takeaways

- Scoping evidence is practitioner argument, not measurement: the cause-weighting chart is illustrative by the author's own label; the Gartner 30% figure is a prediction, not a result.
- The federal compliance detail (OMB M-25-21/M-25-22, FAR 39.103 modular increments, NIST AI RMF) is presented as vocabulary buyers use — useful for CISO/procurement conversations, but federal-specific and not a commercial requirement.
- "A threshold set after the results are in is not a threshold. It is a description of what you happened to get."

## Evidence

**T2** — Precision Federal describes its scoping method. The proposed decision rule still needs the sponsor’s agreement.

## Source

[Bo Peng](https://precisionfederal.com/insights/scoping-an-ai-pilot-that-does-not-stall) · Precision Federal · 2026-07-14
