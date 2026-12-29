---
id: "dont-let-your-agent-freelance-against-the-warehouse"
title: "Don't let your agent freelance against the warehouse: semantic layers and progressive disclosure for Text-to-SQL"
author: "Felix Huthmacher"
organization: "medium.com"
date: "2026-06-23"
url: "https://medium.com/@fhuthmacher/dont-let-your-agent-freelance-against-the-warehouse-e52b3d6d163a"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["semantic-business-logic", "data-quality-silos", "evaluation-measurement", "latency-cost"]
software_types: ["text-to-sql-analytics", "llm-evaluation-harness"]
platforms_used: ["aws-bedrock", "aws-bedrock-agentcore", "github", "anthropic-claude", "mcp"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Agents fail on enterprise Text-to-SQL for two reasons. They do not know business definitions, and a thousand-table warehouse does not fit in a prompt. A semantic layer anchored in an ontology fixes understanding. Progressive disclosure fixes delivery at query time."
key_takeaways: ["Text-to-SQL is a retrieval problem, not only a model problem.", "Semantic layer fixes understanding; progressive disclosure fixes delivery.", "Federate domain definitions instead of forcing one global definition.", "Static semantic layers rot without versioning and evaluation."]
evidence_tier: "T2"
evidence_note: "Named author, Solution Architect, first-hand engineering write-up with AWS sample repository."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected a bigger model to fix wrong SQL answers. The model was guessing because business terms like 'active rider' had no shared definition."
---

## Context

Agents fail on enterprise Text-to-SQL for two reasons. They do not know business definitions, and a thousand-table warehouse does not fit in a prompt. A semantic layer anchored in an ontology fixes understanding. Progressive disclosure fixes delivery at query time.



- **Other tools mentioned:** Amazon Neptune, AWS Glue, Amazon S3, Amazon Athena, SPARQL, OWL, SHACL, FIBO, SNOMED

## What went wrong

- **Same term 'active rider' produced three different SQL queries and numbers.** — *Root cause:* Operations, Finance, and Trust & Safety each defined the term differently with no semantic layer.
- **Warehouse schema with thousands of tables and hundreds of columns cannot fit in a prompt.** — *Root cause:* Give-the-LLM-the-schema pattern breaks at scale.
- **Agent confidently returned wrong numbers by an order of magnitude.** — *Root cause:* Agent picked whichever table it found first without business definitions or join rules.

## How to respond

- **Use a semantic layer anchored in an ontology to define business terms, valid fact tables, and correct joins.** — Agent stops guessing and uses governed definitions. Trade-off: Requires domain definition work and versioning.
- **Use progressive disclosure: start with cheapest deterministic metric path, then Tier 2, then agentic fallback.** — Avoids reasoning about numbers that already exist in metric definitions. Trade-off: Tier 3 uses many LLM calls and burns tokens if used first.
- **Disambiguate before generation when a term hits multiple federated definitions.** — A clarifying question is cheaper than a wrong SQL run and creates labeled training signal. Trade-off: Adds a clarifying question step.
- **Start with Semantic RAG over a proto-ontology; promote to Virtual Knowledge Graph only on signals such as >20% cross-domain join failures.** — Teams avoid spending six months arguing about axioms instead of answering questions. Trade-off: VKG ships in months and needs formal OWL axioms.
- **Inherit federated domain definitions aligned to an upper layer instead of ratifying one definition.** — Avoids shadow definitions after a central ratification effort fails. Trade-off: Multiple definitions remain, requiring disambiguation.

## Measured outcomes and stack

- **Cross-domain join failure threshold for promoting to VKG**: >20% of Tier-2 queries *(first-hand)*
- **Stack:** models=Amazon Bedrock LLM calls | orchestration/RAG=Semantic RAG over proto-ontology, Virtual Knowledge Graph with SPARQL, Progressive disclosure tiers | enterprise=AWS Glue, Amazon S3, Amazon Athena, Amazon Neptune

## Playbook steps

- Define business terms, valid fact tables, and correct joins in a semantic layer.
- Index per-table schema docs, business glossary, and domain ontology in plain prose.
- Retrieve only relevant slice per query using progressive disclosure.
- Start with deterministic metric lookup, then Tier 2, then agentic fallback.
- Disambiguate terms with multiple federated definitions before generating SQL.
- Version the layer like code and run evaluations on every change.
- **Trap / anti-pattern:** Swap in a bigger model when SQL answers are wrong.
- **Trap / anti-pattern:** Send every question to Tier 3 agentic fallback straight away.
- **Trap / anti-pattern:** Stuff every table description and metric definition into a prompt.
- **Trap / anti-pattern:** Jump straight to OWL and SHACL before proving need.
- **Trap / anti-pattern:** Hold a six-week working group to ratify one definition for all domains.
- **Ask on scoping call:** Which domains define the same term differently?
- **Ask on scoping call:** How many tables and columns must the agent handle?
- **Ask on scoping call:** Do existing ontologies or federated definitions already exist?
- **Ask on scoping call:** What share of queries need cross-domain joins?
- **Ask on scoping call:** Can a human stay in the loop for Semantic RAG?

## Key takeaways

- Text-to-SQL is a retrieval problem, not only a model problem.

- Semantic layer fixes understanding; progressive disclosure fixes delivery.

- Federate domain definitions instead of forcing one global definition.

- Static semantic layers rot without versioning and evaluation.

## Evidence

**T2** — Named author, Solution Architect, first-hand engineering write-up with AWS sample repository.

## Source

[Felix Huthmacher](https://medium.com/@fhuthmacher/dont-let-your-agent-freelance-against-the-warehouse-e52b3d6d163a) · medium.com · 2026-06-23
