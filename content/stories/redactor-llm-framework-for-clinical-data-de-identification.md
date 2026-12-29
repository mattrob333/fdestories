---
id: "redactor-llm-framework-for-clinical-data-de-identification"
title: "RedactOR: LLM Framework for Clinical Data De-Identification"
author: "Praphul Singh, Charlotte Dzialo, Jangwon Kim, Sumana Srivatsa, Irfan Bulu, Sri Gadde, Krishnaram Kenthapadi"
organization: "Oracle Health & AI"
date: "2025-07-24"
url: "https://arxiv.org/html/2505.18380"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["security-compliance-rbac", "data-quality-silos", "latency-cost", "unstructured-documents"]
software_types: ["document-extraction-idp", "llm-evaluation-harness"]
platforms_used: ["oracle", "openai", "openai-gpt-4"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "RedactOR de-identifies structured and unstructured electronic health records and clinical audio. The framework combines rule-based handling for structured data with LLM processing for unstructured text. It adds intelligent routing, token optimization, and retrieval-based relexicalization for consistent substitutions."
key_takeaways: ["Hybrid rule and LLM processing fits structured and unstructured clinical data.", "Intelligent routing and token optimization address LLM cost.", "Retrieval-based relexicalization preserves coherence after de-identification.", "Text-based extraction can support audio redaction without audio-specific models."]
evidence_tier: "T2"
evidence_note: "Named Oracle Health authors describe first-hand framework and deployment."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected manual de-identification to be accurate but impractical at clinical scale. Automated rule, BERT, and LLM methods showed recall errors, weak generalization, and high cost in real-world EHR data."
---

## Context

RedactOR de-identifies structured and unstructured electronic health records and clinical audio. The framework combines rule-based handling for structured data with LLM processing for unstructured text. It adds intelligent routing, token optimization, and retrieval-based relexicalization for consistent substitutions.



- **Other tools mentioned:** RedactOR, Oracle Health Clinical AI system, i2b2 2014 De-ID dataset

## What went wrong

- **Existing de-identification methods suffer recall errors and limited generalization.** — *Root cause:* Narrow training datasets and context-sensitive PHI/PII across heterogeneous EHR formats.
- **Inconsistent PHI/PII substitution breaks data coherence.** — *Root cause:* Simple dummy replacements do not map variants such as a name and a titled name to consistent surrogates.
- **LLM de-identification increases token usage and cost.** — *Root cause:* Unstructured text processing and audio-specific models require heavy computation.
- **Audio records require de-identification without expensive audio-specific models.** — *Root cause:* Multi-modal healthcare data includes text, images, and audio.

## How to respond

- **Use rule-based handling for structured data and LLM processing for unstructured text.** — The hybrid design lowers cost and latency while preserving LLM contextual reasoning where needed. Trade-off: Requires routing logic to select the correct method per data type.
- **Add intelligent routing and token usage optimization.** — The design targets cost-efficiency without dataset-specific fine-tuning. Trade-off: Routing decisions must preserve strict recall for PHI/PII.
- **Use a two-step audio redaction approach based on text-based entity extraction.** — It avoids computationally expensive audio-specific de-identification models. Trade-off: Depends on accurate transcription and text entity extraction.
- **Add retrieval-based entity relexicalization for consistent substitutions.** — Consistent surrogates preserve coherence for downstream applications. Trade-off: Requires retrieval of prior entity mappings to maintain consistency.

## Measured outcomes and stack

- **Stack:** models=LLMs | orchestration/RAG=Intelligent routing, Retrieval-based entity relexicalization, Hybrid rule and LLM processing | enterprise=Electronic health records, Oracle Health Clinical AI system

## Playbook steps

- Separate structured data for rule-based handling and unstructured text for LLM handling.
- Route each record through intelligent routing to control cost and latency.
- Apply text-based entity extraction before audio redaction.
- Store and retrieve entity mappings to keep surrogate substitutions consistent.
- Evaluate on the i2b2 2014 De-ID dataset with strict recall metrics.
- Integrate the framework into the Oracle Health Clinical AI system.
- **Trap / anti-pattern:** Rely on narrow annotated datasets and expect transfer to diverse real-world EHRs.
- **Trap / anti-pattern:** Use dummy replacements without consistent entity mapping.
- **Trap / anti-pattern:** Judge privacy only with token-level scores and ignore strict recall.
- **Trap / anti-pattern:** Build audio-specific de-identification models when text extraction can support redaction.
- **Ask on scoping call:** Which EHR schemas and data types must the system handle?
- **Ask on scoping call:** What strict recall threshold is required for PHI/PII?
- **Ask on scoping call:** Does the deployment include clinical audio records?
- **Ask on scoping call:** What token budget and latency limit apply to LLM processing?
- **Ask on scoping call:** Must surrogate substitutions stay consistent across records?

## Key takeaways

- Hybrid rule and LLM processing fits structured and unstructured clinical data.

- Intelligent routing and token optimization address LLM cost.

- Retrieval-based relexicalization preserves coherence after de-identification.

- Text-based extraction can support audio redaction without audio-specific models.

## Evidence

**T2** — Named Oracle Health authors describe first-hand framework and deployment.

## Source

[Praphul Singh, Charlotte Dzialo, Jangwon Kim, Sumana Srivatsa, Irfan Bulu, Sri Gadde, Krishnaram Kenthapadi](https://arxiv.org/html/2505.18380) · Oracle Health & AI · 2025-07-24
