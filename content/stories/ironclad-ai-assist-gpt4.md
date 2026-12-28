---
id: "ironclad-ai-assist-gpt4"
title: "How Ironclad kept contract edits small"
author: "OpenAI (reporting Cai GoGwilt, Chief Architect, and Jason Boehmig, CEO, Ironclad)"
organization: "OpenAI / Ironclad"
date: "unknown"
url: "https://openai.com/index/ironclad/"
source_type: "case-study"
industries: ["legal"]
problem_types: ["unstructured-documents", "hallucination-reliability", "user-adoption-change-mgmt", "data-quality-silos"]
software_types: ["contract-review-redlining", "document-extraction-idp", "agentic-workflow"]
platforms_used: ["openai", "openai-gpt-4"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout", "adoption-training"]
summary: "OpenAI describes Ironclad’s work on automated first reviews. A broad rewrite forces lawyers to verify language that never needed to change."
key_takeaways: ["Limit the proposed edit to the clause that violates the review rule.", "Compare the redline against unchanged neighboring clauses."]
evidence_tier: "T3"
evidence_note: "OpenAI reports on Ironclad’s early GPT-4 work. Review time varies with the contract and the extent of proposed changes."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

OpenAI's Ironclad customer story describes a CLM vendor building generative AI into contract review: AI Playbooks (pre-approved clauses and language guidelines) identify irregularities, and AI Assist (beta March 2023, GPT-4 April 2023) generates redlines in the editor. The story is vendor-published (OpenAI) with Ironclad executives; the 40-to-2-minute figure is the CEO's claim, not an independent measurement.

## What went wrong

- **Rewrite risk.** A model that rewrites instead of minimally modifying destroys negotiation posture — track-changes redlines must be surgical.
- **Playbook-to-redline gap.** Flagging issues was not enough; customers wanted the suggested redline applied without manual retyping.
- **Trust in a legal workflow.** Users need accept/reject control and the ability to disable AI; data must not train models by default.

## How they fixed it

- **Playbook-grounded redlining.** Redlines follow company-specific AI Playbooks, not generic model taste.
- **Minimal-modification prompting.** GPT-4's instruction-following used to change only the flagged issue, shown as track changes.
- **Human-in-the-loop by construction.** Accept/reject per suggestion, AI toggle, API no-training default.

## Playbook steps

1. Ground redlining in the customer's own playbook/pre-approved language before any model call.
2. Constrain edits to minimal modifications and show them as track changes for counterparty visibility.
3. Make accept/reject and off-switches first-class, and verify the no-training data term in the contract with the model provider.

## Key takeaways

- The decisive capability was control, not fluency: 'What really piqued our interest was GPT-4's ability to carefully follow instructions. We could use it to make minimal modifications to text, rather than completely rewriting it, which is critical to contract negotiations.' — Cai GoGwilt.
- First-year-associate moment: 'Wow, this is producing work at the level of a first-year associate' — then the prototype win was seamless editor integration, which justified productizing.
- CEO claim: 'An initial pass at contract redlining usually takes about 40 minutes. With AI Assist™, we're seeing users complete them in two minutes.'
- Human oversight is structural: users accept or reject all automated suggestions and can turn AI off entirely; by default OpenAI does not use API data to train or improve models.
- The pattern is Playbooks first, Assist second: AI Playbooks flag missing/undesired language against company guidelines; AI Assist takes a first pass at changing the flagged issues.

## Evidence

**T3** — OpenAI reports on Ironclad’s early GPT-4 work. Review time varies with the contract and the extent of proposed changes.

## Source

[OpenAI (reporting Cai GoGwilt, Chief Architect, and Jason Boehmig, CEO, Ironclad)](https://openai.com/index/ironclad/) · OpenAI / Ironclad · unknown
