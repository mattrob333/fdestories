---
id: "llm-assisted-retro-documentation-for-legacy-cobol"
title: "LLM-Assisted Retro-Documentation for Legacy COBOL Applications in Banking"
author: "Mahdi Latreche, Elouan Marsot, Emma Asma Daumas, Azzedine Idir Ait Said, Damien Droisy, Mariam Barry"
organization: "BNP Paribas"
date: "2026-04-12"
url: "https://dl.acm.org/doi/full/10.1145/3786170.3788390"
source_type: "research-paper"
industries: ["financial-services"]
problem_types: ["legacy-code-modernization", "hallucination-reliability", "evaluation-measurement", "handoff-maintainability", "model-governance-mrm"]
software_types: ["legacy-code-modernization", "llm-evaluation-harness"]
platforms_used: ["github"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "security-governance"]
summary: "BNP Paribas built an orchestrated multi-LLM pipeline to generate functional and technical documentation from COBOL source code. The pipeline ran in secure, air-gapped environments without fine-tuning. It combined expert-validated pre-processing, structured prompts, and hybrid LLM-as-a-Judge plus human review."
key_takeaways: ["Single-LLM configurations maximize factual fidelity in the reported experience.", "Orchestrated multi-LLM setups better interpret and capture business semantics.", "Zero-fine-tuning design can fit regulated, confidential, data-scarce environments.", "Hybrid evaluation is needed because fidelity, readability, and business relevance differ."]
evidence_tier: "T2"
evidence_note: "First-hand report by named BNP Paribas authors on a large-scale implementation."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a single LLM to be sufficient for faithful documentation. Single-LLM setups maximized factual fidelity, but orchestrated multi-LLM setups better captured business semantics needed for COBOL-to-Java migration."
---

## Context

BNP Paribas built an orchestrated multi-LLM pipeline to generate functional and technical documentation from COBOL source code. The pipeline ran in secure, air-gapped environments without fine-tuning. It combined expert-validated pre-processing, structured prompts, and hybrid LLM-as-a-Judge plus human review.



- **Other tools mentioned:** COBOL, Java, IBM watsonx Code Assistant for Z, bloopai, COBOLEval

## What went wrong

- **Scarcity of COBOL experts driven by retirements.** — *Root cause:* Expert developers retire and newer talent views COBOL as obsolete.
- **Missing or outdated functional documentation.** — *Root cause:* Documentation is not updated after code changes or incident resolutions.
- **Fine-tuning was infeasible on proprietary legacy code.** — *Root cause:* Scarcity and confidentiality of legacy code and documentation prevent curating large, high-quality datasets.
- **LLM hallucination is unacceptable for critical business logic.** — *Root cause:* Generative models can produce inaccurate statements about production-aligned behavior.

## How they fixed it

- **Generate retro-documentation directly from COBOL source code.** — Source code provides production-aligned evidence when documentation is stale. Trade-off: Requires strict fidelity checks to avoid hallucinated business rules.
- **Use zero-fine-tuning, expert-validated pre-processing and structured prompts.** — Approach fits confidential, data-scarce, air-gapped constraints. Trade-off: Limits adaptation to proprietary code compared with fine-tuning.
- **Evaluate with hybrid LLM-as-a-Judge and human review.** — Review assesses fidelity, readability, and business relevance together. Trade-off: Human review adds expert time and cost.
- **Compare single-LLM and orchestrated multi-LLM configurations.** — Comparison exposed the fidelity versus business-semantics trade-off. Trade-off: Multi-LLM setups add orchestration complexity and cost.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=Orchestrated multi-LLM pipeline, Structured prompt engineering, Expert-validated pre-processing | enterprise=COBOL mainframes, Legacy core banking system

## Playbook steps

- Validate pre-processing with COBOL experts before generation.
- Use structured prompts for functional and technical documentation.
- Run generation in air-gapped environments for confidential code.
- Score outputs for fidelity, readability, and business relevance.
- Combine LLM-as-a-Judge scores with human expert review.
- Select single-LLM for maximum factual fidelity or multi-LLM for business semantics.
- **Trap / anti-pattern:** Do not rely on BLEU or ROUGE alone; they correlate weakly with human judgment for generative tasks.
- **Trap / anti-pattern:** Do not treat migration-focused COBOL tools as substitutes for regulatory retro-documentation.
- **Trap / anti-pattern:** Do not accept hallucinated business logic for critical banking systems.
- **Trap / anti-pattern:** Do not assume fine-tuning is possible when proprietary code is scarce and confidential.
- **Ask on scoping call:** Is documentation missing, outdated, or both for the target COBOL components?
- **Ask on scoping call:** Can code and documentation leave an air-gapped environment?
- **Ask on scoping call:** Which experts can validate pre-processing and review business semantics?
- **Ask on scoping call:** Does the use case prioritize factual fidelity or business abstraction?
- **Ask on scoping call:** Which governance rules require auditable documentation, such as BCBS 239 or SOX ITGC?

## Key takeaways

- Single-LLM configurations maximize factual fidelity in the reported experience.

- Orchestrated multi-LLM setups better interpret and capture business semantics.

- Zero-fine-tuning design can fit regulated, confidential, data-scarce environments.

- Hybrid evaluation is needed because fidelity, readability, and business relevance differ.

## Evidence

**T2** — First-hand report by named BNP Paribas authors on a large-scale implementation.

## Source

[Mahdi Latreche, Elouan Marsot, Emma Asma Daumas, Azzedine Idir Ait Said, Damien Droisy, Mariam Barry](https://dl.acm.org/doi/full/10.1145/3786170.3788390) · BNP Paribas · 2026-04-12
