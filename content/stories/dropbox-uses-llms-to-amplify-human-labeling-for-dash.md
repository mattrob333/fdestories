---
id: "dropbox-uses-llms-to-amplify-human-labeling-for-dash"
title: "Dropbox uses LLMs to amplify human labeling for Dash search relevance"
author: "Dmitriy Meyerzon"
organization: "dropbox.tech"
date: "2026-02-26"
url: "https://dropbox.tech/machine-learning/llm-human-labeling-improving-search-relevance-dropbox-dash"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "latency-cost", "data-quality-silos"]
software_types: ["rag-enterprise-search", "llm-evaluation-harness", "prompt-regression-testing"]
platforms_used: ["slack", "jira", "salesforce", "dspy"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "production-rollout"]
summary: "Dropbox Dash uses retrieval-augmented generation for enterprise search. A trained ranking model selects a small subset of documents for the LLM. The team starts with human relevance labels and uses LLMs offline to scale labeling for training."
key_takeaways: ["Start with human labels and use LLMs offline to scale training data.", "Treat prompt quality as a measurable system, not a one-off edit.", "Keep LLM-generated labels grounded in human-reviewed reference data."]
evidence_tier: "T2"
evidence_note: "Named Dropbox engineer describes first-hand Dash labeling system."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected human labeling alone could train ranking at scale. Human labeling proved expensive, inconsistent, and unable to evaluate sensitive customer data. LLMs provided cheaper, more consistent labels after calibration against human data."
---

## Context

Dropbox Dash uses retrieval-augmented generation for enterprise search. A trained ranking model selects a small subset of documents for the LLM. The team starts with human relevance labels and uses LLMs offline to scale labeling for training.



- **Other tools mentioned:** XGBoost

## What went wrong

- **Human labeling is expensive and difficult to scale.** — *Root cause:* Judges require training and cannot directly evaluate sensitive or proprietary customer data.
- **LLM relevance judgments vary with model quality and instruction clarity.** — *Root cause:* Small prompt changes can cause unexpected regressions.
- **Using LLMs directly at query time is not feasible.** — *Root cause:* Context window limitations and latency constraints.

## How to respond

- **Use LLMs offline as teachers to generate training data for smaller relevance models.** — Smaller models can operate at production scale while LLM labels scale training data. Trade-off: Requires calibration against human-labeled reference data.
- **Evaluate LLM judgments against human labels and refine prompts iteratively.** — Measurement against human judgments showed improvement in mean squared error. Trade-off: Prompt optimization requires repeated testing to detect regressions.
- **Use DSPy to automatically refine prompts against defined evaluation targets.** — Automated optimization matched human judgments better than manual prompt edits alone. Trade-off: Requires a clear objective and a small set of human-labeled examples.

## Measured outcomes and stack

- **Human labeling effort amplification**: 100x *(first-hand)*
- **Stack:** models=XGBoost relevance ranking model, LLM relevance evaluator | orchestration/RAG=retrieval-augmented generation, DSPy prompt optimization | enterprise=Slack, Jira, Salesforce

## Playbook steps

- Collect a small set of high-quality human relevance labels on a 1-5 scale.
- Use LLMs offline to generate relevance judgments for larger candidate sets.
- Measure LLM judgments against human labels before training.
- Refine prompts and add query context when errors appear.
- Use DSPy to optimize prompts against human judgments.
- Train a smaller ranking model on the amplified labeled data.
- **Trap / anti-pattern:** Do not rely on user behavior signals alone; they are sparse, biased, and uneven.
- **Trap / anti-pattern:** Do not use LLMs directly at query time for ranking due to context and latency limits.
- **Trap / anti-pattern:** Do not assume LLM judgments are correct without calibration against human data.
- **Ask on scoping call:** What human-labeled reference set exists to calibrate LLM judgments?
- **Ask on scoping call:** Which content types must evaluators compare, such as Slack messages versus Jira tickets?
- **Ask on scoping call:** What compliance boundaries allow LLM access to customer content?
- **Ask on scoping call:** What latency and context limits apply at query time?

## Key takeaways

- Start with human labels and use LLMs offline to scale training data.

- Treat prompt quality as a measurable system, not a one-off edit.

- Keep LLM-generated labels grounded in human-reviewed reference data.

## Evidence

**T2** — Named Dropbox engineer describes first-hand Dash labeling system.

## Source

[Dmitriy Meyerzon](https://dropbox.tech/machine-learning/llm-human-labeling-improving-search-relevance-dropbox-dash) · dropbox.tech · 2026-02-26
