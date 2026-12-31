---
id: "linkedin-enterprise-text-to-sql-chatbot-with-knowledge"
title: "LinkedIn Enterprise Text-to-SQL Chatbot with Knowledge Graph"
author: "Albert Y. Chen"
organization: "LinkedIn"
date: "2025-07-18"
url: "https://arxiv.org/abs/2507.14372"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "semantic-business-logic", "data-quality-silos"]
software_types: ["text-to-sql-analytics"]
platforms_used: ["glean"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "LinkedIn built an internal chatbot for product managers, engineers, and operations teams to find data, write Trino SQL, and debug queries—including users familiar with BI charts who had limited knowledge of the raw data. The system uses a refreshed knowledge graph to retrieve enterprise context before query generation, and the agent writes SQL and automatically corrects hallucinations and syntax errors."
key_takeaways: ["Enterprise Text-to-SQL needs a knowledge graph, not schema alone.", "Clustering by team and product area narrows relevant tables.", "Automatic correction is required after generation.", "Internal expert evaluation showed only 53% correct or close to correct."]
evidence_tier: "T2"
evidence_note: "Named LinkedIn authors report first-hand internal deployment; source is an arXiv preprint of a workshop paper."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Benchmark progress suggested enterprise Text-to-SQL would deploy easily. In practice, large dynamic schemas and semantic ambiguity limited accuracy to 53% correct or close to correct on an internal benchmark."
---

## Context

LinkedIn built an internal chatbot for product managers, engineers, and operations teams to find data, write Trino SQL, and debug queries—including users familiar with BI charts who had limited knowledge of the raw data. The system uses a refreshed knowledge graph to retrieve enterprise context before query generation, and the agent writes SQL and automatically corrects hallucinations and syntax errors.

## What went wrong

- **Benchmark accuracy did not translate to enterprise settings.** — *Root cause:* Large enterprise schemas and semantic ambiguity.
- **Generated queries contained hallucinations and syntax errors.** — *Root cause:* Missing or stale enterprise semantics in generation context.
- **Relevant tables were hard to identify across teams and product areas.** — *Root cause:* Dynamic data lake with millions of overlapping and regularly deprecated tables, where metrics like click-through rate carry different definitions across notifications and search.

## How they fixed it

- **Built a knowledge graph indexing database metadata, historical query logs, wikis, and code.** — Retrieved up-to-date semantics for query generation and validation, including historical query examples and domain knowledge contributed through the chatbot interface. Trade-off: Requires ongoing indexing to keep semantics current.
- **Applied clustering to identify relevant tables for each team or product area.** — Narrowed context selection to tables relevant to the user. Trade-off: Rarely accessed tables were filtered out to reduce noise.
- **Added automatic correction for hallucinations and syntax errors after query generation.** — A research agent retrieves extra details when table or column references need correction, reducing invalid queries before presentation to users. Trade-off: Adds a correction step after initial generation.
- **Built an interactive chatbot for discovery, query writing, and debugging with rich UI elements.** — Encouraged follow-up chats across user intents. Trade-off: Requires UI support for follow-up interaction.

## Measured outcomes and stack

- **Weekly users**: over 300 *(first-hand)*
- **Responses correct or close to correct on internal benchmark**: 53% *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=knowledge graph retrieval and ranking, Text-to-SQL agent with query correction | enterprise=data lake, database metadata, historical query logs, wikis, code

## Playbook steps

- Index database metadata, historical query logs, wikis, and code into a knowledge graph.
- Cluster users and product areas to relevant tables.
- Retrieve and rank knowledge graph context for each user query.
- Generate SQL, then automatically correct hallucinations and syntax errors.
- Present results in an interactive chatbot that supports discovery, writing, and debugging.
- Run expert review on an internal benchmark and ablation studies on knowledge graph components.
- **Trap / anti-pattern:** Do not assume public benchmark accuracy predicts enterprise accuracy.
- **Trap / anti-pattern:** Do not rely on schema alone; add descriptions, joins, example queries, and domain knowledge.
- **Trap / anti-pattern:** Do not include rarely accessed intermediate tables without filtering.
- **Ask on scoping call:** Which product areas and user groups need table access?
- **Ask on scoping call:** What sources define current semantics: metadata, query logs, wikis, and code?
- **Ask on scoping call:** How will expert review define correct or close to correct?
- **Ask on scoping call:** Which tables are certified or high quality for consumers?

## Key takeaways

- Enterprise Text-to-SQL needs a knowledge graph, not schema alone.

- Clustering by team and product area narrows relevant tables.

- Automatic correction is required after generation.

- Internal expert evaluation showed only 53% correct or close to correct.

## Evidence

**T2** — Named LinkedIn authors report first-hand internal deployment; source is an arXiv preprint of a workshop paper.

## Source

[Albert Y. Chen](https://arxiv.org/abs/2507.14372) · LinkedIn · 2025-07-18
