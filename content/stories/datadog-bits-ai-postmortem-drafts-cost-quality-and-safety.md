---
id: "datadog-bits-ai-postmortem-drafts-cost-quality-and-safety"
title: "Datadog Bits AI postmortem drafts: cost, quality, and safety trade-offs"
author: "Tran Le, Till Pieper, Gillian McGarvey"
organization: "Datadog"
date: "2024-09-23"
url: "https://www.datadoghq.com/blog/engineering/llms-for-postmortems/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "latency-cost", "data-quality-silos", "security-compliance-rbac"]
software_types: ["sre-incident-investigation", "llm-evaluation-harness", "model-routing"]
platforms_used: ["datadog", "datadog-bits-investigation", "slack", "openai", "openai-gpt-4", "anthropic-claude", "confluence"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Datadog built a Bits AI feature to draft postmortems from Incident Management metadata and Slack discussions. The team used an ensemble of LLM models to produce a first draft for human authors. The team spent more than 100 hours iterating on section structure and instructions to control non-determinism, hallucinations, cost, and trust."
key_takeaways: ["LLMs can analyze extensive unstructured incident data and give authors a head start.", "LLMs do not replace human postmortem authors.", "Evaluation must combine qualitative author surveys with quantitative checks.", "Transparency and editability increase trust in AI-assisted writing."]
evidence_tier: "T2"
evidence_note: "Named Datadog authors describe first-hand production work."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected interactive LLM prompting patterns to transfer to a hardwired feature. Instead, non-determinism, formatting drift, repetition, and hallucinations required extensive safeguards and evaluation."
---

## Context

Datadog built a Bits AI feature to draft postmortems from Incident Management metadata and Slack discussions. The team used an ensemble of LLM models to produce a first draft for human authors. The team spent more than 100 hours iterating on section structure and instructions to control non-determinism, hallucinations, cost, and trust.

- **Other tools mentioned:** GPT-3.5

## What went wrong

- **LLMs produced hallucinations and overly general statements.** — *Root cause:* Non-deterministic generation from mixed structured and unstructured incident data.
- **Model choice traded accuracy against speed and cost.** — *Root cause:* GPT-4 was more accurate but slower and more expensive than GPT-3.5, with differences up to 50x.
- **Users could mistake AI drafts for final postmortems.** — *Root cause:* Postmortem writing is a discovery process, not only document production.
- **Structured fields became outdated quickly.** — *Root cause:* Manual fields such as Customer Impact required continuous updating.

## How they fixed it

- **Combined structured Datadog metadata with unstructured Slack discussions and prioritized information by context.** — Captured full incident scope and reduced reliance on static fields. Trade-off: Required integration and prompt design for diverse inputs.
- **Lowered model temperature and adjusted LLM parameters.** — Reduced false or irrelevant information. Trade-off: Reduced creative variation to improve reliability.
- **Marked drafts clearly, visually distinguished AI text, and exposed instructions in plain text.** — Preserved human control and increased trust. Trade-off: Added template complexity.
- **Allowed fine-grained template customization with a placeholder for each instruction.** — Let authors adjust context and fit organizational needs. Trade-off: Required users to manage instructions.
- **Built a separate incident summary feature for rapid iteration.** — Compressed summaries were easier to generate and tested LLM use on incident data frequently. Trade-off: Required a parallel project.

## Measured outcomes and stack

- **Hours iterating on postmortem section structure and instructions**: more than 100 hours *(first-hand)*
- **Model cost, speed, and quality difference range**: up to a factor of 50x *(first-hand)*
- **Stack:** models=GPT-3.5, GPT-4 | orchestration/RAG=Ensemble of LLM models, Section-specific system instructions and queries | enterprise=Datadog Incident Management, Slack

## Playbook steps

- Combine structured incident metadata with unstructured Slack discussions.
- Generate section-by-section drafts with specific system instructions.
- Lower temperature to reduce false or irrelevant output.
- Mark AI drafts and visually separate AI text from human text.
- Expose main AI instructions in plain text for editing.
- Survey prior postmortem authors on accuracy and conciseness.
- **Trap / anti-pattern:** Do not treat a polished draft as factual without human review.
- **Trap / anti-pattern:** Do not rely only on manually maintained structured fields.
- **Trap / anti-pattern:** Do not assume interactive ChatGPT-style prompting works in a hardwired feature.
- **Trap / anti-pattern:** Do not let AI replace the author discovery process.
- **Ask on scoping call:** Which structured incident fields exist and how current are they?
- **Ask on scoping call:** Which Slack channels contain authoritative incident discussion?
- **Ask on scoping call:** What accuracy bar applies before a draft reaches authors?
- **Ask on scoping call:** How will users distinguish AI text from human text?
- **Ask on scoping call:** Which model fits the required cost, speed, and accuracy balance?

## Key takeaways

- LLMs can analyze extensive unstructured incident data and give authors a head start.

- LLMs do not replace human postmortem authors.

- Evaluation must combine qualitative author surveys with quantitative checks.

- Transparency and editability increase trust in AI-assisted writing.

## Evidence

**T2** — Named Datadog authors describe first-hand production work.

## Source

[Tran Le, Till Pieper, Gillian McGarvey](https://www.datadoghq.com/blog/engineering/llms-for-postmortems/) · Datadog · 2024-09-23
