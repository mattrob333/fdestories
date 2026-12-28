---
id: "ardigen-ai-biotech-lessons-2025"
title: "Where discovery models meet the laboratory"
author: "Ardigen Editorial Team"
organization: "Ardigen"
date: "2026-01-07"
url: "https://ardigen.com/ai-in-biotech-lessons-from-2025-and-the-trends-shaping-drug-discovery-in-2026/"
source_type: "engineering-blog"
industries: ["life-sciences"]
problem_types: ["data-quality-silos", "production-monitoring-drift", "evaluation-measurement", "model-governance-mrm"]
software_types: ["ai-drug-discovery", "fine-tuning-mlops"]
platforms_used: []
engagement_phases: ["discovery-scoping", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Ardigen describes how drug discovery teams use predictions to select experiments. A model can rank more candidates than a lab can test."
key_takeaways: ["Choose the next experiment with the lab team and return its result to the screening process.", "Track which predictions survive an independent experiment."]
evidence_tier: "T4"
evidence_note: "Ardigen sells discovery software. The article sets out an infrastructure argument without a controlled comparison of labs."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Ardigen, a phenotypic-profiling / AI drug-discovery platform vendor, reviews 2025 lessons and 2026 trends. It cites a 2025 MIT study finding nearly 95% of enterprise generative-AI pilots failed to deliver measurable business impact, most often because systems remained disconnected from real workflows, data foundations and organizational ownership — framing the biotech shift from isolated model performance to system-level questions of embedding, validation and regulatory fit.

## What went wrong

- **Post-deployment costs dominate.** Once models connect to data pipelines, lab workflows or decision-support tooling, they behave like infrastructure: monitoring, versioning, ownership and change control. Data drift, integration debt and maintenance became recurring costs.
- **Volume without maturity.** Large datasets expanded, but scaling by volume alone hit diminishing returns: inconsistent annotations, missing metadata, weak provenance, and datasets collected for different purposes that did not align.
- **Multimodal alignment gap.** "We have multiple data types" did not mean "they line up cleanly enough to learn from" — the decisive factor in multimodal work.
- **Regulatory proximity without clarity.** AI outputs that could later influence regulated claims or submissions needed traceability and validation; building it early is easier than retrofitting. The FDA's January 2025 draft guidance covers AI producing information/data supporting regulatory decision-making, and explicitly does not cover AI in drug discovery or operational efficiencies not affecting patient safety, product quality, or study reliability.

## How to respond

- **Reprioritise toward data engineering, workflow automation and system integration.** "AI maturity" was reframed as whether a team can keep systems stable, auditable and useful across programs, not model leaderboard position.
- **Governance over volume:** standardized schemas, controlled vocabularies and data lineage to reuse models, compare experiments and extend work across programs; value came from biological context plus technical consistency, and from explicitly aligning perturbation conditions, cell states and experimental metadata across modalities.
- **Platform / partnership strategies over single-task tools:** examples cited include Eli Lilly's TuneLab (partner access to AI/ML models on proprietary datasets) and Ginkgo Bioworks' Datapoints (curated, well-annotated datasets as a reusable product for pretraining/fine-tuning).
- **Digital-cell / new-approach-methodology framing:** integrate omics, imaging and perturbation data into models that contextualise results and quantify uncertainty, complementing rather than replacing established safety paradigms.

## Playbook steps

1. Assess data readiness (annotations, metadata, provenance, alignment) before investing in modelling; use a fixed-scope readiness assessment.
2. Build monitoring, versioning, ownership and change control at connection time, not after drift appears.
3. Standardize schemas, vocabularies and lineage so models are reusable across programs.
4. If outputs could influence regulated claims, design traceability and validation in from the start.
5. Prefer platform/partnership approaches that integrate data, models and workflows over point tools.

## Key takeaways

- The next phase of biotech AI is defined less by new algorithms and more by moving from experimentation to dependable infrastructure.
- Data depth — biological context plus technical consistency — matters more than data volume or modality count.
- The FDA credibility framework's "context of use" and ongoing performance evaluation should shape how discovery models are validated, even where discovery itself is outside the guidance's scope.

## Evidence

**T4** — Ardigen sells discovery software. The article sets out an infrastructure argument without a controlled comparison of labs.

## Source

[Ardigen Editorial Team](https://ardigen.com/ai-in-biotech-lessons-from-2025-and-the-trends-shaping-drug-discovery-in-2026/) · Ardigen · 2026-01-07
