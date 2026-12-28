---
id: "palo-alto-banco-inter-xsiam"
title: "What Banco Inter counted as a resolved security case"
author: "Palo Alto Networks (reporting Lucas Bernardes, Director of Cybersecurity, Banco Inter; Eduardo Batista, PwC)"
organization: "Palo Alto Networks / Banco Inter"
date: "unknown"
url: "https://paloaltonetworks.sg/customers/banco-inter-resolves-cases-faster-with-cortex-xsiam"
source_type: "case-study"
industries: ["financial-services", "horizontal-enterprise"]
problem_types: ["soc-alert-triage", "data-quality-silos", "legacy-integration", "security-compliance-rbac"]
software_types: ["soc-triage-automation", "agentic-workflow"]
platforms_used: ["palo-alto-cortex-xsiam"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout", "adoption-training"]
summary: "Palo Alto Networks reports faster incident resolution at Banco Inter after a platform change. Automated closures can change the mix of cases analysts see."
key_takeaways: ["Separate cases closed by automation from those investigated by staff.", "Compare resolution times within each severity level."]
evidence_tier: "T3"
evidence_note: "Palo Alto Networks reports a change in both tooling and automation at Banco Inter. The account cannot isolate either effect."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Banco Inter grew to almost 40 million customers in nine years with 34 billion banking-app activities per month, while its SOC struggled: data sources and volumes grew ~30% each year, static correlation rules and detection engineering produced inaccurate detections and more false positives, and ~70% of cases were analyzed manually. The legacy setup was disparate products feeding a SIEM — separate attack-surface management, SOAR and threat-intelligence tools — making triage difficult across 8,000 endpoints. With long-term consulting partner PwC, Banco Inter standardized on Cortex XSIAM.

## What went wrong

- **Fragmentation.** Multiple products into one SIEM made triage and correlation hard.
- **False positives from static rules.** Detection engineering and rising volumes produced inaccurate detections.
- **Manual case analysis.** ~70% of cases analyzed manually, delaying detection and absorbing resources.

## How they fixed it

- **Platform consolidation.** One AI-driven platform replacing SIEM, ASM, SOAR and threat intelligence, with PwC architecting and deploying.
- **Automation-first learning loop.** XSIAM "learns continuously from manual actions, recommending automations" — analysts keep doing valuable security engineering while the platform proposes the next automation.
- **Contextual response flexibility.** The story's example: a VP traveling with malware-phishing download can have the endpoint locked while still allowing access to Web/Office apps — response tuned to person and context rather than a blanket isolation.

## Playbook steps

1. Consolidate before automating: one data model / one console is the precondition for triage gains in this account.
2. Feed manual actions back as automation candidates — do not ask analysts to write playbooks from scratch.
3. Make response actions context-aware (role, travel, business need) to avoid the isolate-everything failure mode.

## Key takeaways

- Vendor/customer-reported: MTTD −95%, MTTR −98%, SOC productivity +75%, automatic closure 30% → 85% of issues.
- Role shift reported: analysts move from manual case administration to security engineering — understanding why issues occur and collaborating with the business to prevent vulnerabilities.
- Migration cost is real: Bernardes says it "took courage to change from our previous Splunk platform" — a rip-out, not an overlay.

## Evidence

**T3** — Palo Alto Networks reports a change in both tooling and automation at Banco Inter. The account cannot isolate either effect.

## Source

[Palo Alto Networks (reporting Lucas Bernardes, Director of Cybersecurity, Banco Inter; Eduardo Batista, PwC)](https://paloaltonetworks.sg/customers/banco-inter-resolves-cases-faster-with-cortex-xsiam) · Palo Alto Networks / Banco Inter · unknown
