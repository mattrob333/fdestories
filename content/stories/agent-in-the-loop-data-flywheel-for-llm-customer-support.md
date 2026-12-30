---
id: "agent-in-the-loop-data-flywheel-for-llm-customer-support"
title: "Agent-in-the-Loop Data Flywheel for LLM Customer Support at Airbnb"
author: "Cen (Mia) Zhao"
organization: "Airbnb, Inc."
date: "unknown"
url: "https://aclanthology.org/2025.emnlp-industry.135.pdf"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "evaluation-measurement", "user-adoption-change-mgmt"]
software_types: ["customer-support-automation", "rag-enterprise-search"]
platforms_used: ["anthropic-claude", "oracle"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Airbnb built an Agent-in-the-Loop framework to collect feedback during live support work. Agents rated response pairs, adoption decisions, knowledge relevance, and missing knowledge. The team fed those signals into retrieval, ranking, and generation training."
key_takeaways: ["Live agent feedback creates a data flywheel for retrieval, ranking, and generation.", "Missing knowledge needs faster capture than preference and relevance signals.", "Virtual-judge filtering plus sampled human checks can control annotation quality."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed EMNLP 2025 Industry Track proceedings paper from Airbnb authors."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected offline batch annotation to support model updates. Live annotation in operational workflows instead reduced retraining cycles from months to weeks."
---

## Context

Airbnb built an Agent-in-the-Loop framework to collect feedback during live support work. Agents rated response pairs, adoption decisions, knowledge relevance, and missing knowledge. The team fed those signals into retrieval, ranking, and generation training.

## What went wrong

- **Static models lose relevance as products, preferences, and policies change.** — *Root cause:* Fixed training data and static knowledge cut-off points.
- **Offline annotation did not capture real-world preference drift or missing knowledge.** — *Root cause:* Batch annotation separated from live customer interactions.

## How they fixed it

- **Added a four-step annotation interface during live conversations for preference, adoption, knowledge relevance, and missing knowledge.** — Feedback came from real interactions and fed retrieval, ranking, and generation training. Trade-off: Agents must annotate while serving customers.
- **Filtered annotations with an LLM-based virtual judge and sampled human verification.** — Human and LLM verifier evaluations showed strong correlation. Trade-off: Added verification cost and process complexity.
- **Delayed preference, adoption, and knowledge relevance annotations while annotating missing knowledge immediately when SLAs permit.** — The paper recommends this to optimize annotation efficiency at scale. Trade-off: Some feedback arrives later than the live interaction.

## Measured outcomes and stack

- **Retrieval recall@75**: +11.7% *(first-hand)*
- **Retrieval precision@8**: +14.8% *(first-hand)*
- **Generation helpfulness**: +8.4% *(first-hand)*
- **Agent adoption rates**: +4.5% *(first-hand)*
- **Retraining cycle length**: months → weeks *(first-hand)*
- **Stack:** models=LLM-based customer support system | orchestration/RAG=Retrieval-augmented generation, LLM-based virtual judge, Continuous learning pipeline | enterprise=n/a

## Playbook steps

- Present two response candidates to the support agent during a live conversation.
- Collect pairwise preference, adoption decision and rationale, knowledge relevance, and missing knowledge.
- Filter annotations with an LLM virtual judge and sampled human verification.
- Train retrieval, ranking, and generation models from the filtered signals.
- Evaluate updates and return results through a dashboard for the next cycle.
- **Trap / anti-pattern:** Rely only on offline batch annotations for a changing support domain.
- **Trap / anti-pattern:** Train only the generation module and ignore retrieval and ranking feedback.
- **Trap / anti-pattern:** Require immediate annotation for every signal when delaying some signals improves efficiency.
- **Ask on scoping call:** Which live workflow can agents annotate without breaking service levels?
- **Ask on scoping call:** Which signals matter most: preference, adoption, knowledge relevance, or missing knowledge?
- **Ask on scoping call:** How will the team verify annotation quality before training?
- **Ask on scoping call:** How often can retrieval, ranking, and generation models be retrained safely?

## Key takeaways

- Live agent feedback creates a data flywheel for retrieval, ranking, and generation.

- Missing knowledge needs faster capture than preference and relevance signals.

- Virtual-judge filtering plus sampled human checks can control annotation quality.

## Evidence

**T1** — Peer-reviewed EMNLP 2025 Industry Track proceedings paper from Airbnb authors.

## Source

[Cen (Mia) Zhao](https://aclanthology.org/2025.emnlp-industry.135.pdf) · Airbnb, Inc. · unknown
