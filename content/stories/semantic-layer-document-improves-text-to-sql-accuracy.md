---
id: "semantic-layer-document-improves-text-to-sql-accuracy"
title: "Semantic Layer Document Improves Text-to-SQL Accuracy by 17-23 Points"
author: "Michael Rumiantsau, Ivan Fokeev"
organization: "Independent Research"
date: "2026-04-28"
url: "https://arxiv.org/abs/2604.25149"
source_type: "research-paper"
industries: ["retail-ecommerce"]
problem_types: ["semantic-business-logic", "hallucination-reliability", "evaluation-measurement"]
software_types: ["text-to-sql-analytics", "llm-evaluation-harness"]
platforms_used: ["anthropic-claude", "openai", "openai-gpt-4", "openai-codex", "snowflake", "snowflake-cortex", "databricks-lakehouse", "github", "dbt"]
engagement_phases: ["prototype-poc", "evaluation-hardening"]
summary: "The authors tested three frontier LLMs on 100 natural-language questions over a retail dataset in ClickHouse. Each model ran once with schema only and once with schema plus a 4 KB semantic-layer document. The document raised accuracy by 17 to 23 percentage points for all three models."
key_takeaways: ["A 4 KB semantic-layer document raised accuracy more than model choice mattered in this test.", "Explicit business semantics suppress schema-linking and business-logic errors.", "Paired evaluation isolates context effects from model capability."]
evidence_tier: "T2"
evidence_note: "Named authors report a paired benchmark they ran on arXiv."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected model choice to drive accuracy differences. Instead, the semantic-layer document accounted for essentially all significant variance, and model choice within tier did not."
---

## Context

The authors tested three frontier LLMs on 100 natural-language questions over a retail dataset in ClickHouse. Each model ran once with schema only and once with schema plus a 4 KB semantic-layer document. The document raised accuracy by 17 to 23 percentage points for all three models.



- **Other tools mentioned:** ClickHouse, Cube

## What went wrong

- **LLMs produced incorrect answers and confident hallucinations on natural-language database queries.** — *Root cause:* Models had to infer business semantics that the schema did not encode.
- **Schema linking and business-logic errors dominated text-to-SQL failures.** — *Root cause:* Questions were under-specified relative to measures, conventions, and disambiguation rules.

## How to respond

- **Supply a hand-authored markdown document describing measures, conventions, and disambiguation rules alongside the schema.** — It converted under-specified inference into constrained lookup. Trade-off: The document was hand-authored for one dataset and required curation.
- **Use a paired single-shot protocol with the same model, harness, and judge across conditions.** — It isolated the effect of semantic context from model capability and tool access. Trade-off: Single-shot testing does not measure iterative correction.

## Measured outcomes and stack

- **Accuracy improvement with semantic-layer document**: 45.5-50.5% → 67.7-68.7% *(first-hand)*
- **Accuracy with semantic-layer document across three models**: 67.7-68.7% *(first-hand)*
- **Accuracy without semantic-layer document across three models**: 45.5-50.5% → n/a *(first-hand)*
- **Stack:** models=Claude Opus 4.7, Claude Sonnet 4.6, GPT-5.4 | orchestration/RAG=Paired single-shot protocol, 4 KB hand-authored markdown semantic-layer document | enterprise=ClickHouse, Cleaned Contoso Retail Dataset

## Playbook steps

- Define measures, conventions, and disambiguation rules in a short semantic-layer document.
- Run the same questions with schema only and with schema plus the document.
- Use a paired single-shot protocol to isolate the document effect.
- Compare accuracy across models under each condition before changing models.
- **Trap / anti-pattern:** Assume a newer model will fix business-semantics errors without supplying that context.
- **Trap / anti-pattern:** Evaluate models only on schema-only prompts and generalize to enterprise reliability.
- **Trap / anti-pattern:** Treat hallucination and accuracy as separate failures when both stem from missing semantics.
- **Ask on scoping call:** Which measures and conventions are not encoded in the schema?
- **Ask on scoping call:** Who will author and maintain the semantic-layer document?
- **Ask on scoping call:** What question set represents real stakeholder queries?
- **Ask on scoping call:** Will evaluation use single-shot or iterative correction?

## Key takeaways

- A 4 KB semantic-layer document raised accuracy more than model choice mattered in this test.

- Explicit business semantics suppress schema-linking and business-logic errors.

- Paired evaluation isolates context effects from model capability.

## Evidence

**T2** — Named authors report a paired benchmark they ran on arXiv.

## Source

[Michael Rumiantsau, Ivan Fokeev](https://arxiv.org/abs/2604.25149) · Independent Research · 2026-04-28
