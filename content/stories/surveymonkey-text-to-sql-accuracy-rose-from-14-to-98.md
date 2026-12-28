---
id: "surveymonkey-text-to-sql-accuracy-rose-from-14-to-98"
title: "SurveyMonkey text-to-SQL accuracy rose from 14% to 98% after 9 months of context engineering"
author: "Meenal Iyer"
organization: "SurveyMonkey"
date: "2026-10-01"
url: "https://exa.ai/library/podcast/6pdl1kq4m8y/episode/19zl5n771m0"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "semantic-business-logic", "evaluation-measurement", "security-compliance-rbac"]
software_types: ["text-to-sql-analytics"]
platforms_used: ["openai", "mcp", "openai-gpt-4", "anthropic-claude", "snowflake", "glean", "slack", "jira", "confluence", "google-gemini"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Meenal Iyer said SurveyMonkey built a semantic layer and context harness for natural-language SQL. The team spent nine months building relevant SQL examples, joins, and business logic. The model then referenced that context when users asked questions."
key_takeaways: ["Context and business logic, not model choice alone, drove the accuracy gain.", "Curated SQL examples gave the model a base for subsequent questions.", "Trust requires governance and guardrails inside the workflow.", "Autonomy should follow supervised operation."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, senior vice president of data and AI at SurveyMonkey."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a general model to answer SQL questions from tables and schema alone. Complex questions hallucinated or failed until the team added curated context and business logic."
---

## Context

Meenal Iyer said SurveyMonkey built a semantic layer and context harness for natural-language SQL. The team spent nine months building relevant SQL examples, joins, and business logic. The model then referenced that context when users asked questions.

- **Other tools mentioned:** GetSolid

## What went wrong

- **Text-to-SQL worked for basic questions but hallucinated or failed on complex questions.** — *Root cause:* The model lacked business context, relevant joins, and defined business logic.
- **Agents failed when they lacked enough information.** — *Root cause:* Agents acted only on context they had been clearly given.
- **Uncontrolled MCP access created exposure risk.** — *Root cause:* Users requested broad access to do experimental work without policy controls.

## How to respond

- **Built semantic models on top of the semantic layer with GetSolid.** — The models stored business logic and relevant SQL patterns for later questions. Trade-off: Required nine months of context engineering.
- **Kept agents human-in-the-loop first under a supervised flight hours concept.** — Human review preceded any license for autonomous operation. Trade-off: Delayed full autonomy.
- **Inserted governance and guardrails into the workflow and controlled MCP access.** — Access stayed controlled as in previous non-AI work. Trade-off: Extensions required policy approval.

## Measured outcomes and stack

- **AI accuracy**: 14% → 98% *(vendor-claimed)*
- **Stack:** models=OpenAI GPT-4.5 (as described by host) | orchestration/RAG=Semantic layer, GetSolid semantic models, Curated SQL examples and joins | enterprise=n/a

## Playbook steps

- Define the outcome before selecting technology.
- Build a semantic layer as the business view of data.
- Create relevant SQL examples, joins, and explanations for business logic.
- Reference the semantic models when users ask natural-language questions.
- Run agents human-in-the-loop before granting autonomy.
- Control MCP access through existing policies and guardrails.
- **Trap / anti-pattern:** Focusing on technology before defining the problem and outcome.
- **Trap / anti-pattern:** Letting a model guess joins and business logic from schema alone.
- **Trap / anti-pattern:** Granting agents autonomy without supervised operation first.
- **Trap / anti-pattern:** Granting broad MCP access without policy controls.
- **Ask on scoping call:** What outcome should the AI change, and how will the team measure it?
- **Ask on scoping call:** What semantic layer and business definitions already exist?
- **Ask on scoping call:** Which SQL patterns and joins recur in real questions?
- **Ask on scoping call:** What human review is required before autonomy?
- **Ask on scoping call:** What access limits apply to MCP and other tools?

## Key takeaways

- Context and business logic, not model choice alone, drove the accuracy gain.

- Curated SQL examples gave the model a base for subsequent questions.

- Trust requires governance and guardrails inside the workflow.

- Autonomy should follow supervised operation.

## Evidence

**T3** — Named podcast guest, senior vice president of data and AI at SurveyMonkey.

## Source

[Meenal Iyer](https://exa.ai/library/podcast/6pdl1kq4m8y/episode/19zl5n771m0) · SurveyMonkey · 2026-10-01 · Transcript via Exa Podcast Library
