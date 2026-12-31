---
id: "traces-are-the-new-oil-here-s-how-we-refined-ours-into-a"
title: "Arize trained a smaller model for Alyx trace filters"
author: "Arize AI Engineering"
organization: "Arize AI"
date: "unknown"
url: "https://arize.com/blog/post-training-on-your-own-traces/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "model-capability-gaps"]
software_types: ["fine-tuning-mlops", "agentic-workflow"]
platforms_used: []
engagement_phases: ["production-rollout", "evaluation-hardening"]
summary: "Arize used a month of Alyx search traces to fine-tune a smaller model for filter generation. Its comparison found that the specialized model matched the frontier model on the task at lower cost."
key_takeaways: ["Use the same evaluator for the specialized model and the existing production baseline.", "Measure savings on the specific interaction being moved to the smaller model."]
evidence_tier: "T2"
evidence_note: "Arize reports a first-party model comparison on one Alyx task. The excerpt describes the trace source and the evaluator used for that comparison."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Alyx is an AI engineering agent in Arize AX. Its search workflow turns a plain-language request into a filter for querying traces. A validation tool checks each proposed filter against the project's schema, and the agent can revise the filter or hand the task off to chat. Arize describes this as its most common Alyx interaction.

## What went wrong

The filter workflow ran on a frontier model throughout its tool loop. This incurred frontier-model costs and latency for a frequently repeated task with structured output and a known schema. The team wanted to retain the filter quality users were getting while reducing the serving cost of that interaction.

## How they fixed it

Arize exported thirty days of search-bar turns from its own traces and used those records to fine-tune a smaller open model. The source traces recorded inputs, tools, outputs, token counts, and cost. The team compared models using the evaluator already running in production. Arize reports matching the frontier model on this task and describes a CLI it built from the workflow.

## Key takeaways

- Use the same evaluator for the specialized model and the existing production baseline.
- Measure savings on the specific interaction being moved to the smaller model.

## Evidence

**T2**. Arize reports a first-party model comparison on one Alyx task. The excerpt describes the trace source and the evaluator used for that comparison.

## Source

[Arize AI Engineering](https://arize.com/blog/post-training-on-your-own-traces/) · Arize AI · unknown
