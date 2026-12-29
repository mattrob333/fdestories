---
id: "ontology-constrained-neural-reasoning-for-enterprise"
title: "Ontology-Constrained Neural Reasoning for Enterprise Agentic Systems"
author: "Thanh Luong Tuan, Abhijit Sanyal"
organization: "Foundation AgenticOS (FAOS) / Golden Gate University / Novartis Healthcare"
date: "2026-04-01"
url: "https://arxiv.org/abs/2604.00555"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "semantic-business-logic", "security-compliance-rbac", "evaluation-measurement"]
software_types: ["agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["anthropic-claude"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "The paper presents a three-layer ontology framework for enterprise agents. The layers cover Role, Domain, and Interaction. A controlled test used 1,800 runs across five industries and three LLMs. Ontology-coupled agents beat ungrounded agents on Metric Accuracy and Role Consistency."
key_takeaways: ["Ontology grounding helped most where LLM parametric knowledge was weakest.", "Grounding value is inversely proportional to training-data coverage of the domain.", "Input-side constraints alone do not enforce output compliance."]
evidence_tier: "T2"
evidence_note: "Named authors report a controlled experiment and a production system in a preprint."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected current systems to constrain both agent inputs and outputs. In reality, current systems constrain inputs only, such as context assembly and tool discovery, but not outputs."
---

## Context

The paper presents a three-layer ontology framework for enterprise agents. The layers cover Role, Domain, and Interaction. A controlled test used 1,800 runs across five industries and three LLMs. Ontology-coupled agents beat ungrounded agents on Metric Accuracy and Role Consistency.



- **Other tools mentioned:** Foundation AgenticOS (FAOS), Qwen 2.5 72B, Gemma 4 26B, Claude Sonnet 4

## What went wrong

- **LLMs hallucinate and drift from domain definitions in regulated work.** — *Root cause:* LLMs lack formal semantic grounding for enterprise metrics, roles, and regulations.
- **Existing systems constrain agent inputs but not outputs.** — *Root cause:* Asymmetric neurosymbolic coupling leaves response checking and compliance enforcement unaddressed.
- **Prompt engineering, RAG, and fine-tuning do not provide a unified grounding framework.** — *Root cause:* Prompting is brittle, RAG retrieves without reasoning, and fine-tuning is expensive and domain-locked.

## How to respond

- **Ground agents with Role, Domain, and Interaction ontologies.** — Coupled agents outperformed ungrounded agents across all three tested models.
- **Use ontology-constrained tool discovery via SQL-pushdown scoring.**
- **Propose output-side validation for response checking, reasoning verification, and compliance enforcement.**

## Measured outcomes and stack

- **Metric Accuracy and Role Consistency vs ungrounded agents**: Ungrounded agents → Ontology-coupled agents, p < .001, Kendall's W = .46-.64 *(first-hand)*
- **Ontology lift in Vietnam-localized domains vs English domains**: English domains → 2x lift *(first-hand)*
- **Production scale**: 22 industry verticals with 650+ agents *(first-hand)*
- **Stack:** models=Claude Sonnet 4, Qwen 2.5 72B, Gemma 4 26B | orchestration/RAG=Three-layer ontology: Role, Domain, Interaction, Ontology-constrained tool discovery via SQL-pushdown scoring, Proposed output-side ontological validation | enterprise=Foundation AgenticOS (FAOS)

## Playbook steps

- Define Role, Domain, and Interaction ontologies before agent build.
- Constrain inputs through context assembly, tool discovery, and governance thresholds.
- Test coupled vs ungrounded agents across multiple models.
- Measure Metric Accuracy and Role Consistency.
- Add output-side validation for responses and reasoning.
- **Trap / anti-pattern:** Rely on prompt engineering alone for enterprise grounding.
- **Trap / anti-pattern:** Use single-layer domain ontologies only.
- **Trap / anti-pattern:** Constrain inputs but leave outputs unchecked.
- **Ask on scoping call:** Which domain metrics and role definitions must the agent enforce?
- **Ask on scoping call:** Which regulations apply to agent outputs?
- **Ask on scoping call:** How much parametric knowledge does the base model have for this domain?

## Key takeaways

- Ontology grounding helped most where LLM parametric knowledge was weakest.

- Grounding value is inversely proportional to training-data coverage of the domain.

- Input-side constraints alone do not enforce output compliance.

## Evidence

**T2** — Named authors report a controlled experiment and a production system in a preprint.

## Source

[Thanh Luong Tuan, Abhijit Sanyal](https://arxiv.org/abs/2604.00555) · Foundation AgenticOS (FAOS) / Golden Gate University / Novartis Healthcare · 2026-04-01
