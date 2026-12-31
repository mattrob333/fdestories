---
id: "bayezian-limited-deploying-agentic-ai-for-clinical-trial"
title: "Agent handoffs lose protocol context in clinical trial deviation checks"
author: "Francis Osei"
organization: "Bayezian Limited"
date: "unknown"
url: "https://www.zenml.io/llmops-database/deploying-agentic-ai-for-clinical-trial-protocol-deviation-monitoring"
source_type: "case-study"
industries: ["life-sciences"]
problem_types: ["workflow-orchestration", "hallucination-reliability", "model-capability-gaps", "audit-evidence-governance"]
software_types: ["agentic-workflow", "clinical-trial-automation"]
platforms_used: []
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Bayezian's multi-agent protocol deviation monitor lost context between agents and raised a false alarm on a visit that fell inside the allowed window. The team added memory snapshots and clearer handoff signals."
key_takeaways: ["Carry time windows and exceptions with the task into the step that makes the decision.", "Test handoffs between agents as carefully as each agent alone.", "Keep human reviewers on escalations in regulated monitoring."]
evidence_tier: "T5"
evidence_note: "A secondary summary on the ZenML LLMOps Database of a practitioner's account. It gives no error rates or volumes."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Bayezian Limited built a multi-agent system to flag protocol deviations in clinical trial data. A classifier identifies each incoming document and routes it to agents that check visit timing, medication use, inclusion and exclusion criteria, missed procedures and serious adverse events. The team used a lightweight Python pipeline with FAISS retrieval over protocol content, preferring it to orchestration frameworks for traceability, and kept human oversight on escalations.

## What went wrong

Structured test examples looked promising, but real trial data arrived out of order, with overlapping dates and exceptions hidden in footnotes. A deviation found by one agent could be lost or misclassified by the next. In one case, an agent flagged a missing Day 14 lab test even though the protocol allowed two days either side and a test was recorded on Day 13. The window had been extracted into memory but was not carried into the decision, causing a needless escalation.

## How they fixed it

The team made targeted changes: structured memory snapshots, more flexible prompt engineering, stronger handoff signals between agents and process tracking. The account says performance improved and reviewers shifted from manual checking toward triage. It also describes the result as useful but imperfect, because the agents followed instructions yet did not fill gaps the way people do. No measurements show how much the false alarms or lost handoffs declined.

## Key takeaways

- Carry time windows and exceptions with the task into the step that makes the decision.
- Test handoffs between agents as carefully as each agent alone.
- Keep human reviewers on escalations in regulated monitoring.

## Evidence

**T5**: A secondary summary on the ZenML LLMOps Database of a practitioner's account. It gives no error rates or volumes.

## Source

[Francis Osei](https://www.zenml.io/llmops-database/deploying-agentic-ai-for-clinical-trial-protocol-deviation-monitoring) · Bayezian Limited · date unknown
