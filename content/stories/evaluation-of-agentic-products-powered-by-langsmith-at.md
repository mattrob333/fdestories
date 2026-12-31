---
id: "evaluation-of-agentic-products-powered-by-langsmith-at"
title: "Expedia moved agent evaluations into product repositories"
author: "Rajesh Kumar Gupta, Lakshminarayan Gupta, Niloofar Safi Samghabadi, Danny Godbout, Mani Najmabadi"
organization: "Expedia Group"
date: "2026-12-11"
url: "https://www.langchain.com/blog/evaluation-of-agentic-products-powered-by-langsmith-at-expedia-group"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["evaluation-measurement", "handoff-maintainability", "production-monitoring-drift"]
software_types: ["llm-evaluation-harness", "agentic-workflow"]
platforms_used: ["langsmith"]
engagement_phases: ["evaluation-hardening", "handoff-maintenance"]
summary: "Expedia Group replaced a central evaluation bottleneck with reusable functions that product teams run locally, on pull requests and on sampled production traces."
key_takeaways: ["Use the same rubric and feedback key wherever a metric runs.", "Keep confirmed production failures in development data and preserve a separate release test set."]
evidence_tier: "T3"
evidence_note: "The authors describe Expedia’s implementation on the LangChain blog. Their faithfulness example pairs model judgments about claims with a code check on citation destinations."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Expedia Group evaluates agents that help travelers compare trips, answer booking questions and manage changes. Other agents serve lodging partners and internal employees. A central service originally fetched datasets, called each agent, scored responses and published results. That service supported the first agents through launch.

## What went wrong

Each new metric or agent had to pass through the same central service. Product teams could only extend their tests as quickly as the shared service could accommodate them. Meanwhile, repositories implemented judge prompts differently and those prompts drifted apart. Teams lacked a common way to manage evaluation datasets.

## How they fixed it

Expedia moved thresholds and configuration into each agent repository. A shared harness feeds evaluator functions with inputs and outputs from LangSmith datasets or production traces. Pull requests run against held-out examples and fail when a score falls below its threshold. Reviewers inspect low-scoring live traces and add confirmed failures to the development set. Evaluators requiring reference answers stay offline.

## Key takeaways

- Use the same rubric and feedback key wherever a metric runs.
- Keep confirmed production failures in development data and preserve a separate release test set.

## Evidence

**T3** The authors describe Expedia’s implementation on the LangChain blog. Their faithfulness example pairs model judgments about claims with a code check on citation destinations.

## Source

[Rajesh Kumar Gupta, Lakshminarayan Gupta, Niloofar Safi Samghabadi, Danny Godbout, Mani Najmabadi](https://www.langchain.com/blog/evaluation-of-agentic-products-powered-by-langsmith-at-expedia-group) · Expedia Group · 2026-12-11
