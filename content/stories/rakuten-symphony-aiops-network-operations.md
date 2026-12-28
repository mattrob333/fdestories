---
id: "rakuten-symphony-aiops-network-operations"
title: "When a network warning arrives too late"
author: "Vijayalaxmi Shinde (reporting MWC26 panel: Colt, TELUS, Ribbon, Rakuten Symphony)"
organization: "Rakuten Symphony"
date: "2026-05-07"
url: "https://symphony.rakuten.com/blog/how-aiops-is-transforming-network-operations-with-predictive-intelligence"
source_type: "engineering-blog"
industries: ["telecom"]
problem_types: ["stakeholder-alignment", "user-adoption-change-mgmt", "data-quality-silos", "production-monitoring-drift"]
software_types: ["sre-incident-investigation", "agentic-workflow"]
platforms_used: ["rakuten-symphony"]
engagement_phases: ["discovery-scoping", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Rakuten Symphony reports on a discussion of predictive network operations. A prediction has little operational value if crews cannot intervene before service fails."
key_takeaways: ["Connect each alert to a response procedure and a team that can act.", "Measure the interval between the warning and the first service impact."]
evidence_tier: "T5"
evidence_note: "Rakuten summarizes a panel with several network operators. The panel offers experience across companies without a common benchmark."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Rakuten Symphony reports an MWC26 session moderated by Abe Nejad of The Network Media Group, with Frank O. Miller (Colt), Ali Tizghadam (TELUS), Ram Ramanathan (Ribbon) and Anshul Bhatt (Rakuten Symphony). The conversation covered organisational and data challenges, ML architectures for predictive intelligence, and what autonomous network operations will demand.

## What went wrong

- **Centralised "AI team" is a structural dead end.** Governance frameworks, clear value propositions, measurable outcomes and bottom-up ownership within business units determine whether initiatives stick or stall.
- **Structured-data-only AIOps misses the signal.** Traditional MLOps relies on structured, deterministic stats and alarms; real operations also involve unstructured logs, RAG-enriched knowledge bases, historical incident databases and tribal knowledge.
- **Data-lake shelfware.** Pooled data lakes "that no one actually uses" do not separate operational AI from expensive shelfware; right data at the right time, streamed in real time, does.
- **Inherited KPI formulas.** Vendor-defined KPI formulas and alarm severities calibrated in a lab, not a live network, hid correlations and failure signatures.
- **Silent failures.** Network faults customers detect before operators, while all monitored KPIs look healthy, show network data alone is insufficient.

## How to respond

- **Hub-and-spoke ownership:** centrally governed competency with execution teams embedded inside each domain (RAN, core, OSS/BSS) who own outcomes and live with the results.
- **Build the data collection layer from raw counters.** Rakuten Symphony's team went back to raw counters and let AI surface its own leading and lagging indicators, producing AI-defined KPI formulas that revealed correlations human-defined metrics had never captured.
- **Inject customer-experience data** — NPS and subscriber-facing marketing-system data — into ML models to reveal hidden correlations between network events and service impact.
- **Autonomy prerequisites:** universal API standards for action orchestration, causal ontology graphs mapping the impact radius of any network event, and guardrails redefined for AI agents rather than human decision logic.

## Playbook steps

1. Embed execution teams in each network domain; centralise governance, not delivery.
2. Stream unstructured inputs (logs, knowledge bases, incident history, tribal knowledge) into the model layer in real time.
3. Question inherited KPI definitions: derive leading/lagging indicators from raw counters.
4. Add customer-experience signals before declaring a model operationally complete.
5. Design action orchestration, causal impact graphs and agent guardrails before claiming autonomy.

## Key takeaways

- The hardest part of AIOps adoption is the human and organizational layer, not picking the right model or platform.
- Sometimes the most important data improvement is questioning what you are measuring in the first place.
- Predictive intelligence alone is not autonomy; autonomy requires learning from its own feedback and connecting prediction to action.

## Evidence

**T5** — Rakuten summarizes a panel with several network operators. The panel offers experience across companies without a common benchmark.

## Source

[Vijayalaxmi Shinde (reporting MWC26 panel: Colt, TELUS, Ribbon, Rakuten Symphony)](https://symphony.rakuten.com/blog/how-aiops-is-transforming-network-operations-with-predictive-intelligence) · Rakuten Symphony · 2026-05-07
