---
id: "dist-exa_podcasts_26ff2ea33b5d"
title: "TextQL: Moving from LLM-generated SQL to ontology for structured data queries"
author: "Ben Shi, Brian Bickell"
organization: "exa.ai"
date: "2026-11-17"
url: "https://exa.ai/library/podcast/pzdc2qhwdk0/episode/48fxyjl0cw1"
source_type: "interview-podcast"
industries: ["financial-services", "healthcare", "horizontal-enterprise"]
problem_types: ["semantic-business-logic", "hallucination-reliability", "evaluation-measurement"]
software_types: ["text-to-sql-analytics"]
platforms_used: ["snowflake", "dbt", "databricks-lakehouse", "microsoft-sharepoint", "confluence", "postgres", "redshift", "aws-bedrock", "oracle", "git"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "security-governance"]
summary: "TextQL guests describe a shift from LLM-generated SQL to semantic layers and then to an ontology. Text-to-SQL on raw schemas was fast but often inaccurate. Semantic layers defined metrics as reusable data contracts, but chat users asked questions beyond prebuilt models. The guests argue an ontology can support inference, exploration, and long-term governance."
key_takeaways: ["Text-to-SQL speed does not guarantee accuracy on enterprise data.", "Semantic layers solve metric consistency but limit unanticipated chat questions.", "Ontology governance matters as much as initial model inference."]
evidence_tier: "T3"
evidence_note: "Named TextQL guests on AWS re:Think podcast; vendor first-hand claims, no independent verification."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected LLM-generated SQL on raw schemas to scale for structured data questions. In practice, answers were often inaccurate and fine-tuning each dataset created a high scaling barrier."
---

## Context

TextQL guests describe a shift from LLM-generated SQL to semantic layers and then to an ontology. Text-to-SQL on raw schemas was fast but often inaccurate. Semantic layers defined metrics as reusable data contracts, but chat users asked questions beyond prebuilt models. The guests argue an ontology can support inference, exploration, and long-term governance.



- **Other tools mentioned:** TextQL, ANA, Cube, Looker, dbt MetricFlow, Apache Iceberg

## What went wrong

- **LLM-generated SQL on raw schemas was often inaccurate.** — *Root cause:* LLMs are probabilistic when converting plain English to SQL, and no shared definition enforced consistent answers.
- **Fine-tuning specific datasets created a high barrier to scaling.** — *Root cause:* Each dataset required separate fine-tuning work.
- **Chat users asked questions beyond prebuilt semantic models.** — *Root cause:* Conversational interfaces enabled exploration and discovery beyond anticipated use cases.

## How to respond

- **Use semantic layers as data contracts that define how metrics such as revenue are calculated and filtered.** — Shared definitions improved accuracy and allowed reuse across tools. Trade-off: Prebuilt models did not cover all questions users asked in chat.
- **Move toward an ontology that can be inferred from the data estate and governed over time.** — Ontology supports broader exploration while keeping definitions reviewable and improvable. Trade-off: Governance is required so AI does not write unchecked definitions.

## Measured outcomes and stack

- No quantified before/after metrics stated in the source excerpt.
- **Stack:** models=n/a | orchestration/RAG=ontology, semantic layer | enterprise=Snowflake, Apache Iceberg

## Playbook steps

- Define metrics as shared data contracts before exposing chat access.
- Test whether prebuilt semantic models cover real chat questions.
- Use AI to infer candidate models from the data estate, then require human review.
- Govern ontology changes over time like code changes.
- **Trap / anti-pattern:** Putting LLMs directly on raw schemas and expecting consistent finance numbers.
- **Trap / anti-pattern:** Fine-tuning each dataset separately as a scaling strategy.
- **Trap / anti-pattern:** Letting AI write semantic definitions without review or governance.
- **Ask on scoping call:** What does revenue mean in finance, and where is that definition enforced?
- **Ask on scoping call:** Which questions will users ask beyond the prebuilt semantic models?
- **Ask on scoping call:** Who reviews and approves AI-inferred definitions?
- **Ask on scoping call:** What trust checks are required before an agent accesses production data?

## Key takeaways

- Text-to-SQL speed does not guarantee accuracy on enterprise data.

- Semantic layers solve metric consistency but limit unanticipated chat questions.

- Ontology governance matters as much as initial model inference.

## Evidence

**T3** — Named TextQL guests on AWS re:Think podcast; vendor first-hand claims, no independent verification.

## Source

[Ben Shi, Brian Bickell](https://exa.ai/library/podcast/pzdc2qhwdk0/episode/48fxyjl0cw1) · exa.ai · 2026-11-17
