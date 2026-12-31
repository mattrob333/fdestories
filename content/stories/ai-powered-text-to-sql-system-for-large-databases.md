---
id: "ai-powered-text-to-sql-system-for-large-databases"
title: "Compiling business rules for enterprise Text-to-SQL"
author: "Mukesh Kumar Singh"
organization: "Independent Engineering"
date: "unknown"
url: "https://arxiv.org/abs/2612.28376v1"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["semantic-business-logic", "evaluation-measurement"]
software_types: ["text-to-sql-analytics"]
platforms_used: ["bm25"]
engagement_phases: ["data-integration", "evaluation-hardening"]
summary: "An ERP Text-to-SQL prototype grounded model intent in reviewed schema and compiled mandatory business rules into SQL. The local model achieved 92% table selection and 98% rule compliance on the reported held-out set."
key_takeaways: ["Make required business filters explicit in the compiler.", "Measure table selection and business-rule compliance separately."]
evidence_tier: "T2"
evidence_note: "The preprint abstract reports results on 50 held-out questions. It describes an implemented system and does not report operational incident rates."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The research used a real enterprise resource planning application with 68 tables and 1,078 columns across two functional modules. Questions had to be mapped from domain vocabulary to the appropriate tables and translated into queries that observed rules specific to the application. The authors compared a locally deployable small model with a hosted frontier model.

## What went wrong

The schema was large and interconnected, and business vocabulary complicated the mapping from a question to tables. Some requirements could not be derived from the question or schema alone. The default revision-sequence filter was one such rule. Even when a model identified the intended tables, the workflow still needed a reliable way to apply this filter.

## How they fixed it

The researchers ingested ERP design documents into a schema and vocabulary store reviewed by subject matter experts. They fused lexical and dense retrieval, used model inference to resolve ambiguity and generate structured intent, then compiled and validated SQL deterministically. The local Qwen model was fine-tuned and trained with verifiable reinforcement learning. It matched the hosted baseline on the reported table-selection and rule-compliance metrics.

## Key takeaways

- Make required business filters explicit in the compiler.
- Measure table selection and business-rule compliance separately.

## Evidence

**T2**. The preprint abstract reports results on 50 held-out questions. It describes an implemented system and does not report operational incident rates.

## Source

[Mukesh Kumar Singh](https://arxiv.org/abs/2612.28376v1) · Independent Engineering · unknown
