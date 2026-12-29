---
id: "difficulty-aware-curation-for-a-deployed-35b-document-vlm"
title: "Difficulty-Aware Curation for a Deployed 35B Document VLM"
author: "Maksim Evdokimov"
organization: "T-Tech"
date: "unknown"
url: "https://aclanthology.org/2026.emnlp-industry.118.pdf"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "data-quality-silos", "unstructured-documents", "security-compliance-rbac", "evaluation-measurement"]
software_types: ["document-extraction-idp", "fine-tuning-mlops"]
platforms_used: ["pymupdf"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "T-Tech deployed a 35B total, 3B active Mixture-of-Experts VLM for document field extraction. The team fine-tuned it on production data mixed with filtered open-domain PDFs. The model serves heterogeneous workflows by prompting on a single H100."
key_takeaways: ["A 3B-active MoE model can beat much larger deployable baselines after domain fine-tuning.", "Difficulty-aware curation matters more than raw open-domain data volume.", "Quality-adjusted cost analysis can reject accurate models that cost more than humans.", "Single-GPU serving enables prompt-driven handling of heterogeneous workflows."]
evidence_tier: "T2"
evidence_note: "Named first-hand authors report a deployed production system and telemetry-calibrated costs."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected larger models or reasoning-mode inference to be needed for quality. A smaller fine-tuned MoE model met latency limits and beat deployable baselines on quality-adjusted cost."
---

## Context

T-Tech deployed a 35B total, 3B active Mixture-of-Experts VLM for document field extraction. The team fine-tuned it on production data mixed with filtered open-domain PDFs. The model serves heterogeneous workflows by prompting on a single H100.



- **Other tools mentioned:** Qwen3.5-35B-A3B-Base, Qwen2.5-VL-72B-Instruct, Qwen3.5-397B-A17B, Kimi K2.6, NVIDIA H100, Common Crawl

## What went wrong

- **Personal data in documents ruled out cloud-hosted models.** — *Root cause:* Privacy rules for regulated document processing.
- **Open-source VLMs under 10B fell short of production quality.** — *Root cause:* Quality thresholds at document-flow scale.
- **Larger models that cleared quality thresholds were prohibitively expensive to serve.** — *Root cause:* Multi-GPU serving and per-document cost.
- **Unfiltered Common Crawl samples were mostly too easy and lower quality.** — *Root cause:* No filtering for layout diversity, fact-extractability, and cross-model consistency.
- **Reasoning-mode inference was too slow for production latency limits.** — *Root cause:* Strict per-document time limits and production latency SLAs.

## How they fixed it

- **Fine-tuned a 35B total, 3B active MoE VLM on production data mixed with open-domain documents.** — It fit on a single H100 and served heterogeneous workflows via prompting. Trade-off: Required in-house SFT on 4 nodes with 8 H100 GPUs.
- **Built a Difficulty-Aware Data Curation pipeline to keep only hard, information-rich samples.** — It converted commodity PDFs into high-signal supervision and improved layout diversity. Trade-off: Added filtering stages for corrupt text layers, skewed layouts, and generator hallucinations.
- **Used a quality-adjusted cost analysis calibrated from production telemetry.** — It tied per-field accuracy directly to confirmation and correction costs. Trade-off: Required recalibration of workload, utilization, routing, and per-action cost coefficients.

## Measured outcomes and stack

- **Expected cost vs human baseline**: Human annotation → Over 80% reduction *(first-hand)*
- **Expected cost vs best competing open-source model**: Best competing open-source model → More than 50% reduction *(first-hand)*
- **Average score across evaluation groups**: Base checkpoint → 0.814, 8.4 points above base *(first-hand)*
- **95th-percentile latency on single H100**: Baselines breached SLA at 2-3 workers → Well below 10-second SLA *(first-hand)*
- **GPU count vs larger baselines**: Larger baselines → 8x fewer GPUs *(first-hand)*
- **Stack:** models=Qwen3.5-35B-A3B-Base fine-tuned MoE VLM | orchestration/RAG=Prompt-driven single VLM replacing OCR cascades, Difficulty-Aware Data Curation (DADC) pipeline | enterprise=n/a

## Playbook steps

- Select the model by per-document economics before scaling quality.
- Mix in-house production labels with open-domain PDFs.
- Filter open-domain data for hard, information-rich, layout-diverse samples.
- Fine-tune a small-active-parameter MoE VLM for non-reasoning inference.
- Calibrate confirmation and correction costs from production telemetry.
- Compare deployable models on quality-adjusted cost, not benchmark score alone.
- **Trap / anti-pattern:** Do not use raw Common Crawl PDFs without difficulty and quality filtering.
- **Trap / anti-pattern:** Do not assume reasoning-mode gains transfer to production under latency SLAs.
- **Trap / anti-pattern:** Do not judge large baselines by accuracy alone when serving cost exceeds human cost.
- **Trap / anti-pattern:** Do not rely on OCR plus specialized model cascades when a single prompt-driven VLM can replace them.
- **Ask on scoping call:** What per-document latency SLA applies at expected concurrency?
- **Ask on scoping call:** Can personal data leave the private environment for cloud models?
- **Ask on scoping call:** What are confirmation vs correction costs per field in production?
- **Ask on scoping call:** How much labeled production data exists as a byproduct of daily work?
- **Ask on scoping call:** What GPU budget makes a larger baseline economically viable?

## Key takeaways

- A 3B-active MoE model can beat much larger deployable baselines after domain fine-tuning.

- Difficulty-aware curation matters more than raw open-domain data volume.

- Quality-adjusted cost analysis can reject accurate models that cost more than humans.

- Single-GPU serving enables prompt-driven handling of heterogeneous workflows.

## Evidence

**T2** — Named first-hand authors report a deployed production system and telemetry-calibrated costs.

## Source

[Maksim Evdokimov](https://aclanthology.org/2026.emnlp-industry.118.pdf) · T-Tech · unknown
