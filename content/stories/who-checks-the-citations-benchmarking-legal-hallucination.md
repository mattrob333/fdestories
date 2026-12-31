---
id: "who-checks-the-citations-benchmarking-legal-hallucination"
title: "Benchmarking AI detection of fabricated citations in legal filings"
author: "Patty Liu, Dominik Stammbach, Peter Henderson"
organization: "Princeton University"
date: "2026-10-04"
url: "https://arxiv.org/html/2606.21155v3"
source_type: "research-paper"
industries: ["legal"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "model-capability-gaps"]
software_types: ["agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["openai"]
engagement_phases: ["evaluation-hardening", "discovery-scoping"]
summary: "Princeton researchers found over 1,000 court filings with fabricated citations and built a benchmark to test automated detection. Their best agentic GPT-5 setup reached 84.4% recall and 55.0% F1 while struggling with subtle errors."
key_takeaways: ["Do not assume newer models fix citation fabrication; rates were not consistently falling.", "Existence checks work better than pincite, misquote and misrepresentation checks.", "Verification is limited by access to commercial legal databases."]
evidence_tier: "T2"
evidence_note: "An arXiv preprint with a controlled model experiment and a 1,300-excerpt injected-error benchmark. Benchmark results do not show performance inside a law practice."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Attorneys, judges and self-represented litigants use language models to draft filings. The authors combined their own research with public datasets and found over 1,000 court filings containing hallucinated citations, growing year over year. In a controlled test of eight generations of ChatGPT models on 92 drafting prompts, hallucination rates were no longer consistently falling, and newer models produced more citations per document.

## What went wrong

Verifying citations is largely manual, and a fabricated case can take significant time to rule out. The authors report that GPT-5.1 produced hallucinated citations at a significantly higher rate than the best mid-2024 GPT-4o release. Automated checkers also fell short: the best agent reliably found non-existent cases and case name mismatches but struggled with pincites, misquotes and misrepresented content. Agentic verification was costly, with GPT-5 averaging 15.3 steps per excerpt, and restricted access to legal information limited results.

## Response and open gaps

The researchers built LePhantomCite, 1,300 brief excerpts with injected errors grounded in a taxonomy from real filings, and tested five models with and without agentic search. Agentic retrieval improved recall over non-agentic baselines (the excerpt cuts off before specifying the slice for the cited 26.2% gain), and GPT-5 reached 84.4% recall and 55.0% F1. The agent also surfaced errors in pre-LLM state supreme court briefs. The authors recommend automated verification tools, public access to legal data and AI literacy guidance for unrepresented filers. These are research tools and policy proposals, and the detection gap remains open.

## Key takeaways

- Do not assume newer models fix citation fabrication; rates were not consistently falling.
- Existence checks work better than pincite, misquote and misrepresentation checks.
- Verification is limited by access to commercial legal databases.

## Evidence

**T2** — An arXiv preprint with a controlled model experiment and a 1,300-excerpt injected-error benchmark. Benchmark results do not show performance inside a law practice.

## Source

[Patty Liu, Dominik Stammbach, Peter Henderson](https://arxiv.org/html/2606.21155v3) · Princeton University · 2026-10-04
