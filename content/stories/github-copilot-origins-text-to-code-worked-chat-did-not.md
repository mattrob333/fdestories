---
id: "github-copilot-origins-text-to-code-worked-chat-did-not"
title: "GitHub Copilot Origins: Text-to-Code Worked, Chat Did Not"
author: "Thomas Dohmke"
organization: "The Pragmatic Engineer"
date: "2025-06-18"
url: "https://exa.ai/library/podcast/fbymd77kmd0/episode/10nt04pqsx6"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["model-capability-gaps", "user-adoption-change-mgmt"]
software_types: ["code-engineering-ai", "copilot-assistant"]
platforms_used: ["github", "openai", "openai-codex", "github-copilot-cli", "haystack", "anthropic-claude", "slack", "google-gemini", "azure", "aws-bedrock"]
engagement_phases: ["prototype-poc", "production-rollout", "adoption-training"]
summary: "GitHub tested three Copilot ideas in August 2020. Text-to-code autocompletion worked. Code-to-text and conversational coding did not work well enough. Internal users adopted the working version without a mandate."
key_takeaways: ["Text-to-code autocompletion reached 46% of code in files early.", "Public preview in June 2021 grew to one million users in months.", "Voluntary internal adoption preceded broad rollout."]
evidence_tier: "T3"
evidence_note: "Named GitHub CEO as podcast guest recounting first-hand history."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected multiple coding scenarios to work. Only text-to-code prompting in the editor worked well enough for early use."
---

## Context

GitHub tested three Copilot ideas in August 2020. Text-to-code autocompletion worked. Code-to-text and conversational coding did not work well enough. Internal users adopted the working version without a mandate.



- **Other tools mentioned:** GitHub TV, Hulp, Loom

## What went wrong

- **Code-to-text and conversational coding scenarios did not work well enough.** — *Root cause:* Early model capability limits in 2020

## How to respond

- **Focus on text-to-code prompting within the editor as autocompletion.** — Internal users adopted it voluntarily and gave high scores Trade-off: Deferred chat and code description features

## Measured outcomes and stack

- **Share of code in files enabled by Copilot in early days**: 25% *(first-hand)*
- **Share of code enabled shortly thereafter**: 25% → 46% *(first-hand)*
- **Users within a few months of June 2021 public preview**: 1 million *(first-hand)*
- **Daily API requests**: 10 billion per day *(first-hand)*
- **Stack:** models=GPT-3, Codex | orchestration/RAG=n/a | enterprise=Ruby on Rails monolith

## Playbook steps

- Test separate use cases separately before building one product.
- Ship the use case that works in the editor first.
- Measure voluntary internal adoption before a mandate.
- **Trap / anti-pattern:** Assuming chat and code description will work because text-to-code works.
- **Trap / anti-pattern:** Mandating use before users show voluntary adoption.
- **Ask on scoping call:** Which single editor task should the model do first?
- **Ask on scoping call:** What share of code should be model-generated to count as success?

## Key takeaways

- Text-to-code autocompletion reached 46% of code in files early.

- Public preview in June 2021 grew to one million users in months.

- Voluntary internal adoption preceded broad rollout.

## Evidence

**T3** — Named GitHub CEO as podcast guest recounting first-hand history.

## Source

[Thomas Dohmke](https://exa.ai/library/podcast/fbymd77kmd0/episode/10nt04pqsx6) · The Pragmatic Engineer · 2025-06-18
