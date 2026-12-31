---
id: "benchaudit-auditing-construct-validity-and-oracle"
title: "Auditing what app-generation benchmark scores actually measure"
author: "Xikai Yang"
organization: "Alibaba Group"
date: "2026-12-29"
url: "https://arxiv.org/abs/2612.45996v1"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "llm-as-judge-bias"]
software_types: ["llm-evaluation-harness", "code-engineering-ai"]
platforms_used: []
engagement_phases: ["evaluation-hardening"]
summary: "An audit of 2,120 app-generation benchmark entries from 172 workspaces found that the success metric acts as a generation-and-launch gate. Of perfect-score entries, 98.6% still failed at least one business test case."
key_takeaways: ["Read scoring formulas from source before trusting a metric name.", "A perfect success score can coexist with failed business tests.", "Check judge reliability and ranking sensitivity to aggregation rules."]
evidence_tier: "T2"
evidence_note: "An arXiv preprint abstract about one production benchmark corpus. The abstract is truncated after the first findings."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Language model agents now generate complete applications from natural language requirements. Benchmarks rank them by aggregating scores for success, quality, experience, stability, aesthetics and backend completeness. The author argues that what each dimension measures is rarely verified: a dimension can compute an unintended construct, judges can be unreliable and rankings can depend on the aggregation rule.

## What went wrong

The audit covered a production corpus of 2,120 platform entries from 172 workspaces. The success-rate metric collapsed to a check that the app generated and launched on all 2,119 checkable entries. Among entries with a perfect score, 98.6% still failed at least one business test case. The abstract states that such validity failures materially alter both what a metric means and how agents are ranked. A benchmark can therefore be internally consistent while measuring the wrong property.

## Response and open gaps

The paper proposes BenchAudit, a protocol that treats the scoring pipeline as the object of study and separates construct alignment, judge reliability and rule sensitivity. It reconstructs every scoring formula from source, audits alignment over the full corpus with declared denominators, re-scores under byte-exact archived prompts to measure judge reliability, and recomputes agent rankings under ten aggregation rules. The findings are distilled into a five-rule calibration protocol. The abstract does not report that the audited benchmark adopted these changes.

## Key takeaways

- Read scoring formulas from source before trusting a metric name.
- A perfect success score can coexist with failed business tests.
- Check judge reliability and ranking sensitivity to aggregation rules.

## Evidence

**T2** — An arXiv preprint abstract about one production benchmark corpus. The abstract is truncated after the first findings.

## Source

[Xikai Yang](https://arxiv.org/abs/2612.45996v1) · Alibaba Group · 2026-12-29
