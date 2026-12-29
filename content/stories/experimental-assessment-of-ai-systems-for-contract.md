---
id: "experimental-assessment-of-ai-systems-for-contract"
title: "Experimental Assessment of AI Systems for Contract Analysis and Risk Detection"
author: "Tatiana Suplicy Barbosa, Douglas De Castro, Anand Kumar Singh, Salvatore Vitale"
organization: "Qubahan Techno Journal"
date: "2025-01-04"
url: "https://doi.org/10.48161/qtj.v5n1a81"
source_type: "research-paper"
industries: ["legal"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "unstructured-documents", "latency-cost", "model-capability-gaps"]
software_types: ["contract-review-redlining", "clm-contract-intelligence", "llm-evaluation-harness"]
platforms_used: ["openai-gpt-4", "anthropic-claude"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "The study benchmarked rule-based, XGBoost, Legal-BERT, and LLM systems on 5,247 contracts. Fine-tuned Legal-BERT scored highest on clause classification but dropped sharply across jurisdictions. All systems missed more high-severity risks than low-severity risks. A three-tier human-in-the-loop framework reduced attorney review time by 64% while maintaining 99.7% risk coverage."
key_takeaways: ["Fine-tuned domain models can beat LLMs on cost and clause F1.", "High-severity risks are the hardest to detect.", "Human-in-the-loop tiers preserve coverage while cutting review time.", "Legal evaluation needs severity-weighted metrics."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed experimental study with named authors and a 5,247-contract corpus."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Vendors claimed autonomous contract review could match human performance. Tests showed LLMs varied on identical inputs and missed 18.2% of high-severity risks."
---

## Context

The study benchmarked rule-based, XGBoost, Legal-BERT, and LLM systems on 5,247 contracts. Fine-tuned Legal-BERT scored highest on clause classification but dropped sharply across jurisdictions. All systems missed more high-severity risks than low-severity risks. A three-tier human-in-the-loop framework reduced attorney review time by 64% while maintaining 99.7% risk coverage.



- **Other tools mentioned:** XGBoost, Legal-BERT, Claude 3

## What went wrong

- **Cross-jurisdictional performance drop for Legal-BERT** — *Root cause:* Model trained and tested across US and UK contracts showed 28.4% drop
- **High-severity risk misses** — *Root cause:* Recall decreased as risk severity increased across all systems
- **LLM decision inconsistency on identical inputs** — *Root cause:* GPT-4 Jaccard similarity was 0.81 and decision variation was 14.7%
- **Rule-based failure on complex contracts** — *Root cause:* F1 was 0.812 on NDAs but 0.432 on M&A contracts

## How they fixed it

- **Introduced False-Negative Risk Penalty and Severity-Weighted F1 metrics** — Metrics capture asymmetric cost of missing legal risks
- **Proposed three-tier human-in-the-loop deployment framework** — Reduced attorney review time by 64% while maintaining 99.7% risk coverage Trade-off: Requires human review tiers
- **Set deployment thresholds against autonomous use** — Blocks autonomous use when FNRP exceeds 0.15 or cross-jurisdiction degradation exceeds 25%

## Measured outcomes and stack

- **Legal-BERT clause classification F1-score**: 0.923 *(first-hand)*
- **Legal-BERT cross-jurisdiction drop US to UK**: 28.4% *(first-hand)*
- **GPT-4 missed high-severity risks**: 18.2% *(first-hand)*
- **GPT-4 intra-model Jaccard similarity**: 0.81 *(first-hand)*
- **Local fine-tuned model cost per document**: $0.2478 → $0.0087 *(first-hand)*
- **Attorney review time reduction with human-in-the-loop framework**: 64% *(first-hand)*
- **Stack:** models=Legal-BERT, GPT-4, Claude 3, XGBoost | orchestration/RAG=n/a | enterprise=n/a

## Playbook steps

- Benchmark systems on a large expert-annotated contract corpus.
- Measure severity-weighted errors, not only standard F1.
- Test cross-jurisdiction performance separately.
- Test decision consistency on identical inputs.
- Apply human-in-the-loop tiers before autonomous use.
- Block autonomous use when FNRP exceeds 0.15 or jurisdiction degradation exceeds 25%.
- **Trap / anti-pattern:** Do not rely on standard F1 alone for legal risk detection.
- **Trap / anti-pattern:** Do not assume NDA performance predicts M&A performance.
- **Trap / anti-pattern:** Do not deploy LLMs autonomously without consistency testing.
- **Trap / anti-pattern:** Do not ignore cross-jurisdiction degradation.
- **Ask on scoping call:** Which jurisdictions and contract types will the system handle?
- **Ask on scoping call:** What is the cost of a missed high-severity risk versus a false positive?
- **Ask on scoping call:** What FNRP threshold blocks autonomous use?
- **Ask on scoping call:** How will identical-input consistency be tested?

## Key takeaways

- Fine-tuned domain models can beat LLMs on cost and clause F1.

- High-severity risks are the hardest to detect.

- Human-in-the-loop tiers preserve coverage while cutting review time.

- Legal evaluation needs severity-weighted metrics.

## Evidence

**T1** — Peer-reviewed experimental study with named authors and a 5,247-contract corpus.

## Source

[Tatiana Suplicy Barbosa, Douglas De Castro, Anand Kumar Singh, Salvatore Vitale](https://doi.org/10.48161/qtj.v5n1a81) · Qubahan Techno Journal · 2025-01-04
