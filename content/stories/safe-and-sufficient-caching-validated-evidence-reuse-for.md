---
id: "safe-and-sufficient-caching-validated-evidence-reuse-for"
title: "Validating cached RAG evidence before reuse"
author: "Akshay Verma, Siddharth Pillai, Sambit Das, Deepak Gupta"
organization: "Association for Computational Linguistics"
date: "unknown"
url: "https://aclanthology.org/2026.emnlp-industry.75/"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["security-compliance-rbac", "data-quality-silos", "latency-cost"]
software_types: ["rag-enterprise-search", "llm-caching"]
platforms_used: []
engagement_phases: ["evaluation-hardening", "security-governance"]
summary: "An EMNLP Industry Track study tested access and freshness checks on cached retrieval evidence and measured fewer invalid reuses on an internal workload."
key_takeaways: ["Check authorization and document version before ranking cached evidence.", "Compare reuse against full retrieval for both quality and latency."]
evidence_tier: "T1"
evidence_note: "The EMNLP Industry Track abstract reports benchmark results on public question sets and a proprietary workload. It provides no production incident account."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Repeated questions in retrieval-augmented generation can prompt the same retrieval work across requests. The study introduces Safe and Sufficient Caching, which stores evidence passages and provenance for later requests. It evaluates the approach on WebQuestions and HotpotQA and on a proprietary InternalQA workload that includes document versions and role-based access control.

## What went wrong

Standard cache baselines reused evidence that was no longer valid. A source document might have changed since the evidence was saved, or the current user might lack access to a passage retrieved under another role. The study reports invalid reuse rates of 3.4% to 9.8% for standard caching and 0.3% to 8.2% for expiration-based invalidation on the internal workload.

## Response and open gaps

The researchers tested a validation layer that checks the current document version and the user's authorization before ranking reusable passages. Ranking then considers factors such as relevance, trust and serving cost. On InternalQA the study reports zero invalid reuse, a 22% reduction in end-to-end latency and a 34% reduction in retrieval cost. The public benchmarks maintained quality parity with unrestricted retrieval.

## Key takeaways

- Check authorization and document version before ranking cached evidence.
- Compare reuse against full retrieval for both quality and latency.

## Evidence

**T1**. The EMNLP Industry Track abstract reports benchmark results on public question sets and a proprietary workload. It provides no production incident account.

## Source

[Akshay Verma, Siddharth Pillai, Sambit Das, Deepak Gupta](https://aclanthology.org/2026.emnlp-industry.75/) · Association for Computational Linguistics · unknown
