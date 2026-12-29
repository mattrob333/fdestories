---
id: "teaching-databricks-genie-field-jargon-for-plant-operators"
title: "Teaching Databricks Genie Field Jargon for Plant Operators"
author: "Roberto Coluccio"
organization: "community.databricks.com"
date: "2024-10-30"
url: "https://community.databricks.com/t5/technical-blog/an-example-of-ai-coworker-for-people-who-have-never-queried-data/ba-p/175076"
source_type: "engineering-blog"
industries: ["manufacturing"]
problem_types: ["semantic-business-logic", "hallucination-reliability", "user-adoption-change-mgmt"]
software_types: ["text-to-sql-analytics", "field-service-dispatch"]
platforms_used: ["databricks-genie", "databricks-apps", "databricks-lakehouse", "mcp"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The author built a Genie coworker for bottling plant operators who never query data. The agent needed plant-specific jargon, rules, and time scopes before it could answer correctly. The team encoded those terms in Genie ontology, agent instructions, and examples."
key_takeaways: ["An agent must speak the user's language before it speaks SQL.", "Rules and scopes hide business logic, not just synonyms.", "Same data and technology gave different business impact with different agent instructions.", "Collect, persist, and validate language words before go-live."]
evidence_tier: "T4"
evidence_note: "Databricks employee blog post with a synthetic plant example."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected connecting an agent to tables would democratize data. In reality, operators asked in job language, so the agent used wrong assumptions and gave confident wrong answers."
---

## Context

The author built a Genie coworker for bottling plant operators who never query data. The agent needed plant-specific jargon, rules, and time scopes before it could answer correctly. The team encoded those terms in Genie ontology, agent instructions, and examples.



- **Other tools mentioned:** Genie Code, Lakebase, Genie One

## What went wrong

- **Agent misread jargon such as 'old filler' and 'starving'.** — *Root cause:* Machine nicknames, slang, and shorthand were not in tables or metadata.
- **Agent blamed upstream bottle supply instead of machine jams.** — *Root cause:* Without crew definitions, the agent used wrong assumptions on the same data.
- **Terms like 'last night' and 'micro-stop' hid time windows and filters.** — *Root cause:* Rules and scopes are business logic disguised as words.

## How to respond

- **Split jargon into aliases, rules, and scopes.** — Each type maps to a different Genie layer: ontology, semantic layer, or agent examples. Trade-off: Requires collecting and validating terms with target users first.
- **Encoded crew definitions so 'old filler' resolved to machine FIL-03 and 'starving' included jam codes.** — The agent answered that the old filler was mostly jamming, not starving. Trade-off: Definitions must be maintained per plant.
- **Added a work-order action in the Databricks App enriched with root cause from conversation context.** — The operator could submit a repair request in a few clicks from the phone.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=Genie Ontology, Genie Agent instructions and examples | enterprise=Databricks App dashboard, Operational Database (Lakebase)

## Playbook steps

- Collect jargon directly from target users before rollout.
- Classify terms as aliases, rules, or scopes.
- Put aliases in the Genie Ontology.
- Put rules and scopes in agent instructions and examples.
- Test the same question with and without definitions.
- Write metadata in the users' language.
- **Trap / anti-pattern:** Handing a table-connected agent to business users without teaching job language.
- **Trap / anti-pattern:** Relying on a synonym list alone for rules and scopes.
- **Trap / anti-pattern:** Assuming a model knows plant-specific nicknames from public sources.
- **Trap / anti-pattern:** Rolling out before someone has spoken with target users and collected jargon.
- **Ask on scoping call:** Who has spoken with the target users and collected their jargon?
- **Ask on scoping call:** Which nicknames, slang, and shorthand map to machines, values, filters, or time windows?
- **Ask on scoping call:** Do shift patterns and definitions differ by plant?
- **Ask on scoping call:** What language should metadata use?

## Key takeaways

- An agent must speak the user's language before it speaks SQL.

- Rules and scopes hide business logic, not just synonyms.

- Same data and technology gave different business impact with different agent instructions.

- Collect, persist, and validate language words before go-live.

## Evidence

**T4** — Databricks employee blog post with a synthetic plant example.

## Source

[Roberto Coluccio](https://community.databricks.com/t5/technical-blog/an-example-of-ai-coworker-for-people-who-have-never-queried-data/ba-p/175076) · community.databricks.com · 2024-10-30
