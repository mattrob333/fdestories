---
id: "thoughtworks-automotive-mainframe-modernization"
title: "Thoughtworks mapped a 15-million-line mainframe"
author: "Thoughtworks"
organization: "Thoughtworks"
date: "2026-06-02"
url: "https://www.thoughtworks.com/en-us/clients/mainframe-modernization-ai"
source_type: "case-study"
industries: ["manufacturing"]
problem_types: ["legacy-code-modernization", "legacy-integration", "evaluation-measurement", "data-quality-silos"]
software_types: ["legacy-code-modernization", "code-engineering-ai"]
platforms_used: ["thoughtworks-ai-works"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Thoughtworks describes reverse engineering a large COBOL system. The team reports that generation alone produced accurate results only about 60% of the time."
key_takeaways: ["Use syntax trees to map program structure and retrieve related code before generating explanations.", "Have maintainers check critical paths against the running system."]
evidence_tier: "T4"
evidence_note: "Thoughtworks reports results for an unnamed automotive client. The system combined COBOL and IDMS."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Thoughtworks' client story (2026-06-02) describes a priority rebuild of a core sales system to microservices, with a hard end-of-2025 deadline to avoid licensing issues, running behind schedule. Before Thoughtworks, the company had hired third-party developers to reverse engineer the code, but only a handful had contextual/domain knowledge, and business analysts were forced to rely on spread-thin SMEs. The PoC integrated with the client's AI platform to automate document generation and answer questions via a chatbot.

## What went wrong

- **Reverse engineering was the bottleneck, not coding.** Average lead time to reverse engineer 10,000 lines was six weeks using two full-time employees and an SME for review.
- **GenAI alone failed the SME test.** Generative AI outputs didn't meet business analysts' requirements and technical SMEs found them only 60% accurate.
- **SMEs were the scarce resource.** COBOL engineers were becoming scarce, third-party developers lacked domain context, and business analysts depended on SMEs already spread across multiple teams.

## How they fixed it

- **Reassign SMEs, don't just speed up documents.** Value-stream mapping led to SMEs spending less time reviewing inaccurate reports and more on forward-engineering design and the 'to-be' state, supporting multiple workstreams in parallel.
- **ASTs + knowledge graph + RAG.** The code comprehension pipeline used abstract syntax trees to extract logical units (packages, classes, functions) and visualize relationships in a knowledge graph; RAG over that structure found more relevant information, producing clearer answers and a 66% time reduction.
- **Productionize the accelerator.** PoC success led to a second phase to productionize the legacy modernization tool (now part of AI/works).

## Playbook steps

1. Measure reverse-engineering lead time per 10,000 lines (six weeks here) before proposing AI — that baseline is the business case.
2. Test genAI output against SME accuracy (60% here) before scaling it; accuracy, not fluency, is the gate.
3. Protect SME time by moving them from report review to design, and give business analysts a structured RAG/Q&A path instead of SME queues.
4. Use ASTs/knowledge graphs to ground retrieval in code structure; prompt-only generation on raw legacy code reproduces the 60% problem.

## Key takeaways

- Baseline: reverse engineering 10,000 lines took six weeks with two FTEs plus an SME; after AST + knowledge-graph + RAG, ~two weeks per module — a 66% reduction, projected to save 60,000 person-days across 15 million lines of COBOL.
- Generative AI alone was only 60% accurate by technical SME judgment and did not meet business analysts' requirements — the honest starting point of the case.
- The intervention was twofold: process (SMEs moved from reviewing inaccurate reports to forward-engineering design) and technical (AST extraction of logical units into a knowledge graph, RAG over it).
- The system was 15 million lines of COBOL with an integrated IDMS database, backing the manufacturer's sales process for over three decades, with an end-of-2025 deadline to avoid licensing issues.

## Evidence

**T4** — Thoughtworks reports results for an unnamed automotive client. The system combined COBOL and IDMS.

## Source

[Thoughtworks](https://www.thoughtworks.com/en-us/clients/mainframe-modernization-ai) · Thoughtworks · 2026-06-02
