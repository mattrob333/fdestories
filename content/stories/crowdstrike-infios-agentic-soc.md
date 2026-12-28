---
id: "crowdstrike-infios-agentic-soc"
title: "How Infios split security triage across 26 agents"
author: "CrowdStrike (reporting Chad Hicks, CISO, and Chris Parker, Manager Cybersecurity Incident Response, Infios)"
organization: "CrowdStrike / Infios"
date: "2026-12-14"
url: "https://www.crowdstrike.com/en-us/resources/customer-stories/infios/"
source_type: "case-study"
industries: ["logistics-supply-chain", "horizontal-enterprise"]
problem_types: ["soc-alert-triage", "security-compliance-rbac", "user-adoption-change-mgmt", "workflow-orchestration"]
software_types: ["soc-triage-automation", "agentic-workflow"]
platforms_used: ["crowdstrike-falcon", "crowdstrike-charlotte-ai"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout", "adoption-training"]
summary: "CrowdStrike describes assigning specialized security tasks to agents at Infios. An alert backlog consumed analyst time before an investigation could begin."
key_takeaways: ["Separate evidence collection from decisions that affect accounts or devices.", "Review a sample of closed alerts for missed threats."]
evidence_tier: "T3"
evidence_note: "CrowdStrike quotes Infios’s security chief. The reported time savings follow an earlier change to endpoint protection."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Infios, a supply-chain execution SaaS company growing through acquisition, had a legacy endpoint product that overwhelmed a data center and disrupted warehouse operations before new CISO Chad Hicks started. Hicks first stabilized the platform (CrowdStrike across ~15,000 endpoints in roughly three months; CPU utilization on affected servers down 20–30%), then addressed the next constraint: a lean security team taking on more demand without proportional headcount growth, handling tier-3 cases after lower levels were filtered out.

## What went wrong

- **Analysts did everything end to end.** They gathered indicators, built queries, pulled logs, assembled context and consulted peers — much of the time went into collection before meaningful analysis could begin.
- **Alert fatigue and backlog.** Case volume grew from several hundred to several thousand per week in the video transcript; the SOC never reached zero backlog.
- **Evidence decay.** Forensic artifacts (network connections, running processes, process memory) could disappear before a human analyst arrived; manual collection took hours or days.

## How they fixed it

- **Specialized agents, not one general agent.** Incident-response manager Chris Parker built 26 agents in production with focused roles (IP deep-dive, case triage, evidence analysis/validation, vulnerability assessment, query help for infrequent users), run simultaneously during an investigation, with the analyst bringing results together for review: "I want my analysts to basically manage these agents."
- **Unified data foundation.** Falcon Next-Gen SIEM combined endpoint, firewall, identity and cloud telemetry so agents investigated across the environment rather than isolated data.
- **Evidence collection before the human.** Charlotte Agentic SOAR starts forensic collection immediately on every high/critical alert, typically complete in 5–10 minutes, so investigators start with evidence already waiting.

## Playbook steps

1. Stabilize the sensor/platform first; agents need unified telemetry to investigate across domains.
2. Build one specialized agent per investigative job; run several in parallel and keep the human as the integrator.
3. Automate evidence preservation on severity, not on analyst availability — volatile artifacts do not wait.
4. Measure per-case time (~3 hours) as well as weekly totals, and track backlog as a headline operating metric.

## Key takeaways

- Vendor/customer-reported: ~20 hours per analyst per week saved (~3 hours per case), MTTR −~40%, backlog zero then below 10 cases, 26 agents in production.
- The division of labor is explicit: machines handle repetitive collection/analysis; analysts apply judgment, root-cause investigation, threat hunting and training.
- The same agentic model is being used defensively on Infios's own AI products (Falcon Guardian prompt-injection red-team test), closing a protect-the-AI loop.

## Evidence

**T3** — CrowdStrike quotes Infios’s security chief. The reported time savings follow an earlier change to endpoint protection.

## Source

[CrowdStrike (reporting Chad Hicks, CISO, and Chris Parker, Manager Cybersecurity Incident Response, Infios)](https://www.crowdstrike.com/en-us/resources/customer-stories/infios/) · CrowdStrike / Infios · 2026-12-14
