---
id: "adaptive-ticket-routing-with-retrieval-augmented"
title: "Adaptive Ticket Routing with Retrieval-Augmented In-Context Learning at CERT-EU"
author: "Alex Diaz-Santos, Krzysztof Socha"
organization: "CERT-EU"
date: "2026-08-08"
url: "https://doi.org/10.1145/3770855.3818313"
source_type: "research-paper"
industries: ["defense-gov"]
problem_types: ["production-monitoring-drift", "security-compliance-rbac", "evaluation-measurement"]
software_types: ["itsm-case-resolution", "rag-enterprise-search"]
platforms_used: ["github", "bm25"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "CERT-EU deployed an on-premises ticket routing system. The system retrieved similar successfully routed tickets as demonstrations. It learned from analyst corrections and from predictions left unchanged past a time threshold. Assisted routing gave a 2x speedup. Selective autonomy for high-confidence queues gave a 22x speedup."
key_takeaways: ["Retrieved demonstrations can replace a static trained model for evolving routing policies.", "Analyst corrections and unchanged predictions can provide supervision without extra annotation.", "Constraining predictions to demonstrated queues limits unsupported routing choices.", "On-premises deployment addresses data-sovereignty constraints in regulated settings."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed ACM KDD conference paper reporting a production deployment."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected routing policies to require constant rule maintenance or periodic retraining. The retrieval system adapted continuously from routine analyst behaviour without retraining or dedicated annotation."
---

## Context

CERT-EU deployed an on-premises ticket routing system. The system retrieved similar successfully routed tickets as demonstrations. It learned from analyst corrections and from predictions left unchanged past a time threshold. Assisted routing gave a 2x speedup. Selective autonomy for high-confidence queues gave a 22x speedup.

## What went wrong

- **Rule-based routing required constant maintenance.** — *Root cause:* Routing policies are organisation-specific and evolve continuously.
- **Supervised classifiers suffered concept drift and required periodic retraining.** — *Root cause:* Routing policies changed over time.
- **Sensitive data prevented cloud-based AI services.** — *Root cause:* Regulated environment and strict data-sovereignty constraints.
- **Annotation capacity was limited and misrouting carried significant cost.** — *Root cause:* Limited analyst time for labelling in a regulated operations setting.

## How they fixed it

- **Retrieved similar successfully routed tickets as demonstrations instead of training a static model.** — Predictions were grounded in accumulated organisational expertise. Trade-off: Predictions were constrained to queues present in retrieved demonstrations.
- **Captured analyst corrections as error signals.** — Everyday workflow became supervision at zero incremental annotation cost.
- **Interpreted predictions unchanged beyond a calibrated time threshold as implicit confirmation.** — The system learned continuously without dedicated annotation. Trade-off: Required calibration of the time threshold.
- **Used an on-premises LLM only to resolve conflicts when demonstrations disagreed.** — The system ran entirely on-premises and adapted without retraining. Trade-off: LLM use was limited to conflict cases.

## Measured outcomes and stack

- **Weighted F1 over six months**: 86.3% *(first-hand)*
- **Tickets in production deployment**: 1900 *(first-hand)*
- **Assisted routing speedup**: 2x *(first-hand)*
- **Selective autonomy speedup**: 22x *(first-hand)*
- **Improvement over supervised baselines**: +4.5 points *(first-hand)*
- **Improvement over zero-shot LLM inference**: +15 points *(first-hand)*
- **Stack:** models=On-premises LLM, model name not stated | orchestration/RAG=Retrieval-augmented in-context learning, Temporal feedback learning | enterprise=Ticket queues

## Playbook steps

- Store successfully routed tickets as retrievable demonstrations.
- Retrieve similar historical tickets for each new ticket.
- Constrain predictions to queues present in retrieved demonstrations.
- Use an on-premises LLM only when demonstrations disagree.
- Capture analyst corrections as error signals.
- Treat predictions unchanged past a calibrated threshold as implicit confirmation.
- **Trap / anti-pattern:** Do not rely on static rules when routing policies evolve continuously.
- **Trap / anti-pattern:** Do not require periodic retraining when concept drift is expected.
- **Trap / anti-pattern:** Do not send sensitive regulated data to cloud AI services.
- **Trap / anti-pattern:** Do not depend on dedicated annotation when analyst capacity is limited.
- **Ask on scoping call:** Which queues exist, and how often do routing policies change?
- **Ask on scoping call:** Can the system run entirely on-premises?
- **Ask on scoping call:** What time threshold safely indicates implicit analyst confirmation?
- **Ask on scoping call:** Which queues qualify for selective autonomy?
- **Ask on scoping call:** How will misrouting cost be measured?

## Key takeaways

- Retrieved demonstrations can replace a static trained model for evolving routing policies.

- Analyst corrections and unchanged predictions can provide supervision without extra annotation.

- Constraining predictions to demonstrated queues limits unsupported routing choices.

- On-premises deployment addresses data-sovereignty constraints in regulated settings.

## Evidence

**T1** — Peer-reviewed ACM KDD conference paper reporting a production deployment.

## Source

[Alex Diaz-Santos, Krzysztof Socha](https://doi.org/10.1145/3770855.3818313) · CERT-EU · 2026-08-08
