---
id: "fact-consistency-evaluation-of-text-to-sql-generation-for"
title: "LG tests text-to-SQL on sales data and finds arithmetic questions fail"
author: "Jeho Choi"
organization: "LG Electronics"
date: "2025-04-30"
url: "https://arxiv.org/html/2505.00060v1"
source_type: "research-paper"
industries: ["manufacturing"]
problem_types: ["hallucination-reliability", "semantic-business-logic", "evaluation-measurement", "model-capability-gaps"]
software_types: ["text-to-sql-analytics", "llm-evaluation-harness"]
platforms_used: ["bigquery"]
engagement_phases: ["prototype-poc", "evaluation-hardening"]
summary: "An evaluation of Exaone 3.5 on questions from LG Electronics sales data found 93% accuracy on simple aggregation but 4% on arithmetic reasoning."
key_takeaways: ["Report accuracy by query complexity, because a strong simple tier can hide a failing hard tier.", "Compare executed results with validated answers instead of matching SQL strings.", "Add fact checks before business users act on generated query results."]
evidence_tier: "T2"
evidence_note: "An arXiv preprint by an LG Electronics author. It states both 219 questions and over 300 questions for the benchmark size."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

LG Electronics wanted a natural language interface for business intelligence on its internal sales platform in BigQuery, with Exaone 3.5 (32B) positioned as the base model. Jeho Choi built a benchmark from real sales data across five SQL complexity levels, pairing each question with a reference query and a validated answer. The abstract gives 219 questions, while the introduction says over 300.

## What went wrong

The model handled simple aggregation well, with 93% accuracy at the first level. It fell to 4% on arithmetic reasoning questions and 31% on grouped ranking. Semantic errors and non-responses clustered in the complex cases. The common failure types were misapplied arithmetic logic, incomplete filtering and incorrect grouping. In a business setting a query that runs can still return a wrong figure, and academic benchmarks such as Spider and WikiSQL do not capture company-specific logic.

## Response and open gaps

The work built a measurement layer rather than a repair. An independent Fact-Consistency Checker runs generated queries and compares their results with reference answers, and the study tracks answer accuracy, execution success, semantic error rate and non-response rate. This catches errors that string matching or execution success would miss. The author argues for fact-consistency validation layers and hybrid reasoning approaches, but the paper does not report that either was deployed or that accuracy on the hard tiers improved.

## Key takeaways

- Report accuracy by query complexity, because a strong simple tier can hide a failing hard tier.
- Compare executed results with validated answers instead of matching SQL strings.
- Add fact checks before business users act on generated query results.

## Evidence

**T2**: An arXiv preprint by an LG Electronics author. It states both 219 questions and over 300 questions for the benchmark size.

## Source

[Jeho Choi](https://arxiv.org/html/2505.00060v1) · LG Electronics · 2025-04-30
