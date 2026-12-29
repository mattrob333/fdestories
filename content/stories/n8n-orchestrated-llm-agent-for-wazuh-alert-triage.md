---
id: "n8n-orchestrated-llm-agent-for-wazuh-alert-triage"
title: "n8n-Orchestrated LLM Agent for Wazuh Alert Triage in a University SOC"
author: "Mahesa Rama Aditya"
organization: "Institut Bisnis dan Teknologi Indonesia (INSTIKI)"
date: "2026-09-01"
url: "https://doi.org/10.1109/citsm71915.2026.11769378"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["soc-alert-triage", "evaluation-measurement", "production-monitoring-drift"]
software_types: ["soc-triage-automation", "agentic-workflow"]
platforms_used: ["n8n", "openai"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The team adapted a commercial no-code LLM SOC agent built on n8n for a university SOC. The agent used a locally hosted LLM and threat intelligence from VirusTotal and AbuseIPDB to triage Wazuh alerts. The team replayed 296 labeled alerts from a five-month baseline of 7,377 high-severity alerts."
key_takeaways: ["A no-code n8n LLM agent delivered high-recall triage support with low implementation complexity.", "Precision lagged recall, so false-positive determinations still need analyst review.", "Reputation-based enrichment fails at the boundary of alerts without resolvable indicators."]
evidence_tier: "T2"
evidence_note: "IEEE conference case study with named first-hand authors and a labeled alert sample."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected custom-coded SOC automation to be hard to reproduce in a low-resource setting. A no-code n8n agent achieved high recall, but reputation-based enrichment failed for events with no externally resolvable indicator."
---

## Context

The team adapted a commercial no-code LLM SOC agent built on n8n for a university SOC. The agent used a locally hosted LLM and threat intelligence from VirusTotal and AbuseIPDB to triage Wazuh alerts. The team replayed 296 labeled alerts from a five-month baseline of 7,377 high-severity alerts.



- **Other tools mentioned:** Wazuh, VirusTotal, AbuseIPDB

## What went wrong

- **Alert fatigue from high-severity alerts dominated by false positives.** — *Root cause:* SIEM platforms generate large alert volumes in resource-constrained environments.
- **Existing LLM SOC approaches relied on custom-coded, tightly integrated architectures.** — *Root cause:* Custom integration made reproduction and adoption difficult in low-resource settings.
- **Reputation-based enrichment had a boundary for events with no externally resolvable indicator.** — *Root cause:* Threat intelligence lookup requires an external indicator to resolve.

## How they fixed it

- **Adapted a commercially available no-code LLM-based AI SOC agent built on n8n.** — The team evaluated it against analyst ground truth on a stratified sample. Trade-off: No-code approach reduced implementation complexity but depended on a commercial agent.
- **Enriched alerts with dual-source threat intelligence from VirusTotal and AbuseIPDB.** — The system preserved 121 of 125 genuine alerts in the sample. Trade-off: Enrichment only helps when an externally resolvable indicator exists.

## Measured outcomes and stack

- **Recall**: 96.80 percent *(first-hand)*
- **Precision**: 72.02 percent *(first-hand)*
- **F1-score**: 82.59 percent *(first-hand)*
- **Genuine alerts preserved**: 125 genuine alerts → 121 preserved *(first-hand)*
- **Mean end-to-end processing time**: 15.89 seconds per alert *(first-hand)*
- **Estimated false-positive determinations**: 7,377 high-severity alerts → approximately 55 percent *(first-hand)*
- **Stack:** models=locally hosted LLM (model not named) | orchestration/RAG=n8n workflow automation | enterprise=Wazuh SIEM, VirusTotal, AbuseIPDB

## Playbook steps

- Collect a baseline of high-severity alerts from the SIEM.
- Label a capped stratified sample against analyst ground truth.
- Replay the sample through the n8n-orchestrated LLM agent.
- Enrich alerts with VirusTotal and AbuseIPDB where indicators exist.
- Measure recall, precision, F1-score, and processing time.
- Extrapolate population-weighted false-positive rates to estimate triage burden reduction.
- **Trap / anti-pattern:** Do not assume reputation enrichment covers alerts with no externally resolvable indicator.
- **Trap / anti-pattern:** Do not rely on custom-coded, tightly integrated architectures when low-resource adoption is required.
- **Trap / anti-pattern:** Do not judge triage quality on volume alone; measure recall against analyst ground truth.
- **Ask on scoping call:** What share of high-severity alerts carry an externally resolvable indicator?
- **Ask on scoping call:** Can analysts label a stratified sample as ground truth?
- **Ask on scoping call:** Is a locally hosted LLM acceptable for alert data?
- **Ask on scoping call:** What recall level is required before false-positive determinations reduce triage work?

## Key takeaways

- A no-code n8n LLM agent delivered high-recall triage support with low implementation complexity.

- Precision lagged recall, so false-positive determinations still need analyst review.

- Reputation-based enrichment fails at the boundary of alerts without resolvable indicators.

## Evidence

**T2** — IEEE conference case study with named first-hand authors and a labeled alert sample.

## Source

[Mahesa Rama Aditya](https://doi.org/10.1109/citsm71915.2026.11769378) · Institut Bisnis dan Teknologi Indonesia (INSTIKI) · 2026-09-01
