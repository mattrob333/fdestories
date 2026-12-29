---
id: "cascaded-generative-merchandising-for-instacart"
title: "Cascaded Generative Merchandising for Instacart Storefronts"
author: "Moein Hasani"
organization: "Instacart"
date: "2026-07-15"
url: "https://arxiv.org/abs/2605.11118"
source_type: "research-paper"
industries: ["retail-ecommerce"]
problem_types: ["latency-cost", "evaluation-measurement", "stakeholder-alignment"]
software_types: ["agentic-workflow"]
platforms_used: []
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Instacart replaced static placement themes with two generative tasks. The system first generated a theme per placement. It then generated constrained keywords to power product retrieval. Teacher-student fine-tuning reduced latency and cost. Generative output fused with traditional ranking models."
key_takeaways: ["Plan page themes before retrieval to improve cohesion.", "Use constrained keyword generation to connect themes to existing retrieval.", "Fine-tune student models to meet production latency and cost limits.", "Keep traditional ranking in the loop for stability."]
evidence_tier: "T2"
evidence_note: "Named first-hand Instacart authors report SIGIR 2026 work and online experiments."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected static themes and independent rankers to limit personalization and page cohesion. Generative theme and keyword generation improved cohesion while preserving hybrid ranking infrastructure."
---

## Context

Instacart replaced static placement themes with two generative tasks. The system first generated a theme per placement. It then generated constrained keywords to power product retrieval. Teacher-student fine-tuning reduced latency and cost. Generative output fused with traditional ranking models.

## What went wrong

- **Static themes per placement limited personalization and semantic cohesion across the page.** — *Root cause:* Independent components and human-driven content creation made dynamic objectives hard to support.
- **Generative deployment faced production latency and cost constraints.** — *Root cause:* Direct use of large closed-weight models was not scalable for production serving.
- **Dynamic generated content required safe automated deployment at scale.** — *Root cause:* Generated themes and keywords needed evaluation and quality filtering before serving.

## How they fixed it

- **Decomposed storefront construction into theme generation and constrained keyword generation.** — Page-level planning improved cohesion before product retrieval. Trade-off: Added a cascaded generation stage before retrieval and ranking.
- **Used teacher-student fine-tuning to approach closed-weight LLM performance.** — Smaller fine-tuned models improved scalability under latency and cost limits. Trade-off: Required fine-tuning and ablation work to validate student quality.
- **Fused generative output with traditional ranking models.** — Preserved existing ranking stability while adding generative planning. Trade-off: Kept hybrid infrastructure instead of replacing ranking entirely.

## Measured outcomes and stack

- **Cart adds per page view**: strong baseline → +2.7% *(first-hand)*
- **Stack:** models=closed-weight LLM teacher, fine-tuned student model | orchestration/RAG=placement-level theme generation, constrained keyword generation per placement, AI-driven content evaluation and quality filtering | enterprise=product retrieval systems, traditional ranking models

## Playbook steps

- Define placement themes from user context and business objectives.
- Generate constrained keywords per placement for retrieval.
- Filter generated content with AI-driven evaluation and quality checks.
- Fuse generated placements with traditional ranking models.
- Fine-tune a student model from a teacher model for production latency and cost.
- **Trap / anti-pattern:** Do not generate placements in silos without page-level cohesion checks.
- **Trap / anti-pattern:** Do not deploy dynamic generated content without evaluation and quality filtering.
- **Trap / anti-pattern:** Do not assume closed-weight LLM quality transfers without student-model ablations.
- **Ask on scoping call:** Which placements can be generated dynamically versus kept static?
- **Ask on scoping call:** What latency and cost limits apply to theme and keyword generation?
- **Ask on scoping call:** What business and policy constraints must keywords satisfy?
- **Ask on scoping call:** How will generated content be evaluated before serving?

## Key takeaways

- Plan page themes before retrieval to improve cohesion.

- Use constrained keyword generation to connect themes to existing retrieval.

- Fine-tune student models to meet production latency and cost limits.

- Keep traditional ranking in the loop for stability.

## Evidence

**T2** — Named first-hand Instacart authors report SIGIR 2026 work and online experiments.

## Source

[Moein Hasani](https://arxiv.org/abs/2605.11118) · Instacart · 2026-07-15
