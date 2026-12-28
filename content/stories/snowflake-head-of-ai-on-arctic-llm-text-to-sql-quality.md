---
id: "snowflake-head-of-ai-on-arctic-llm-text-to-sql-quality"
title: "Snowflake Head of AI on Arctic LLM, Text-to-SQL Quality, and Governance"
author: "Baris Gultekin"
organization: "Snowflake"
date: "2024-08-28"
url: "https://exa.ai/library/podcast/vxrpk8zvrs5/episode/1f5vkfvfgqy"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "semantic-business-logic", "latency-cost", "security-compliance-rbac"]
software_types: ["text-to-sql-analytics", "rag-enterprise-search", "llm-evaluation-harness"]
platforms_used: ["snowflake", "snowflake-cortex", "openai", "vllm", "databricks-lakehouse", "glean"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout", "adoption-training"]
summary: "Snowflake built Arctic LLM in three to four months to improve SQL generation for BI use cases. The team added verified queries, self-healing SQL checks, and human-in-the-loop review. Internal and enterprise search use cases were more common than external RAG at the time."
key_takeaways: ["SQL quality, not general chat quality, drove Snowflake's decision to build Arctic.", "Verified queries and human review compensate for 90 to 95 percent generation quality.", "Internal use cases were most common and carried lower hallucination risk.", "Smaller embedding models can cut size while keeping benchmark quality."]
evidence_tier: "T3"
evidence_note: "Named Snowflake executive interviewed as podcast guest."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a general model to handle enterprise SQL well. In practice, models hallucinated column names and joins, so quality reached only 90 to 95 percent and needed human review."
---

## Context

Snowflake built Arctic LLM in three to four months to improve SQL generation for BI use cases. The team added verified queries, self-healing SQL checks, and human-in-the-loop review. Internal and enterprise search use cases were more common than external RAG at the time.

- **Other tools mentioned:** Arctic LLM, Arctic Embed, Cortex Search, DeepSpeed

## What went wrong

- **Text-to-SQL models hallucinated column names and got complex joins wrong.** — *Root cause:* Each company has a unique data model and semantic structure.
- **Generated SQL sometimes did not execute.** — *Root cause:* Model output lacked validity checking before return.
- **BI answers could not be fully trusted for finance decisions.** — *Root cause:* Quality reached 90 to 95 percent, not 100 percent.

## How to respond

- **Built Arctic LLM focused on SQL and instruction following.** — Targeted training addressed SQL complexity seen in customer BI work. Trade-off: Specialized model rather than a general-purpose leader.
- **Added self-healing systems to generate SQL and check validity.** — Checks caught invalid queries before they reached users. Trade-off: Added system complexity around generation and validation.
- **Created verified queries that customers can reuse with higher confidence.** — Verified answers bypass uncertain generation for known queries. Trade-off: Requires customer workflow effort to build the verified set.
- **Used hybrid vector and lexical search in Cortex Search.** — Combined search reduced hallucinations in RAG use cases. Trade-off: More search infrastructure than vector-only search.

## Measured outcomes and stack

- **Text-to-SQL quality in Snowflake efforts**: 90 to 95% *(first-hand)*
- **Arctic Embed size vs OpenAI embedding model**: Quarter the size *(first-hand)*
- **Arctic LLM build time**: Three to four months *(first-hand)*
- **Stack:** models=Arctic LLM, Arctic Embed | orchestration/RAG=Cortex Search hybrid vector and lexical search, Verified queries workflow | enterprise=Snowflake

## Playbook steps

- Scope the model for SQL and instruction following, not general chat.
- Add SQL validity checks and self-healing generation.
- Build a verified queries workflow for repeatable high-confidence answers.
- Keep human-in-the-loop review for BI numbers shown to executives.
- Use hybrid vector and lexical search to reduce RAG hallucinations.
- Prefer smaller distilled models when cost and latency matter.
- **Trap / anti-pattern:** Do not put unreviewed text-to-SQL revenue numbers in front of a CFO.
- **Trap / anti-pattern:** Do not assume a general model knows a company's unique joins and data model.
- **Trap / anti-pattern:** Do not use vector-only search when lexical matching can reduce hallucinations.
- **Ask on scoping call:** Which queries repeat often enough to become verified queries?
- **Ask on scoping call:** Who reviews generated SQL before production use?
- **Ask on scoping call:** What accuracy level is acceptable for internal use vs finance reporting?
- **Ask on scoping call:** Does the use case need external RAG, internal productivity, or enterprise search?

## Key takeaways

- SQL quality, not general chat quality, drove Snowflake's decision to build Arctic.

- Verified queries and human review compensate for 90 to 95 percent generation quality.

- Internal use cases were most common and carried lower hallucination risk.

- Smaller embedding models can cut size while keeping benchmark quality.

## Evidence

**T3** — Named Snowflake executive interviewed as podcast guest.

## Source

[Baris Gultekin](https://exa.ai/library/podcast/vxrpk8zvrs5/episode/1f5vkfvfgqy) · Snowflake · 2024-08-28 · Transcript via Exa Podcast Library
