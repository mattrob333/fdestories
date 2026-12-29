---
id: "when-the-model-retires-llm-migration-in-open-source"
title: "When the Model Retires: LLM Migration in Open-Source Applications"
author: "Hyungjin Lukas Kim"
organization: "Myongji University"
date: "2026-09-25"
url: "https://arxiv.org/abs/2609.31288"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["dependency-lock-in", "production-monitoring-drift", "model-governance-mrm"]
software_types: ["llm-evaluation-harness"]
platforms_used: ["openai", "anthropic-claude", "google-gemini", "github", "langchain", "openai-gpt-4"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "The study mined 22,555 commits in 17,703 non-fork repositories from 2024 to 2026. It matched 5,139 commits to official OpenAI, Anthropic, and Google retirement events. An estimated 82% of migrations occurred after shutdown, when applications had already started failing."
key_takeaways: ["82% of migrations occurred after shutdown.", "Longer notice sharply reduced post-shutdown migration odds.", "Hard-coded identifiers were present in 94% of migrating applications.", "Fine-tuned migrations required nearly 700 added lines versus 6 for prompt-only."]
evidence_tier: "T1"
evidence_note: "Independent arXiv empirical study with GitHub mining and human-validated coding."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams may expect notice periods and abstraction layers to trigger proactive migration. In practice, 82% of migrations landed after shutdown regardless of popularity, prior experience, or abstraction layer."
---

## Context

The study mined 22,555 commits in 17,703 non-fork repositories from 2024 to 2026. It matched 5,139 commits to official OpenAI, Anthropic, and Google retirement events. An estimated 82% of migrations occurred after shutdown, when applications had already started failing.



- **Other tools mentioned:** LiteLLM, OpenRouter

## What went wrong

- **Most migrations occurred after shutdown and application failure.** — *Root cause:* Short notice periods and hard-coded model identifiers delayed action.
- **Model identifiers were hard-coded in most migrating applications.** — *Root cause:* Direct model references required code changes on retirement.
- **Migration effort varied sharply by application type.** — *Root cause:* Fine-tuned applications required far more code change than prompt-only applications.

## How to respond

- **Use longer provider notice periods to enable proactive migration.** — Anthropic 60-114 day notices had 89% post-shutdown migration versus 13% for OpenAI one-year Assistants API notice. Trade-off: Longer notice does not guarantee migration, but odds of post-shutdown migration fell with notice length.
- **Avoid hard-coding model identifiers.** — 94% of migrating applications had hard-coded identifiers, showing a concrete change point. Trade-off: Abstraction layers alone did not prevent post-shutdown migration in the data.

## Measured outcomes and stack

- **Share of migrations after shutdown**: 82% *(independent)*
- **Post-shutdown share, Anthropic 60-114-day notices**: 89% *(independent)*
- **Post-shutdown share, OpenAI one-year Assistants API notice**: 13% *(independent)*
- **Applications with hard-coded model identifiers**: 94% *(independent)*
- **Migrations switching provider**: 8% *(independent)*
- **Median added lines, prompt-only applications**: 6 *(independent)*
- **Stack:** models=OpenAI models, Anthropic Claude models, Google Gemini models | orchestration/RAG=LiteLLM, OpenRouter, LangChain | enterprise=GitHub

## Playbook steps

- Track provider announcement and shutdown dates for every model and endpoint in use.
- Remove hard-coded model identifiers from application code.
- Test migration before shutdown, not after requests start failing.
- Measure migration effort by type: prompt-only versus fine-tuned.
- Plan for provider lock-in, since only 8% of migrations switched provider.
- **Trap / anti-pattern:** Waiting for shutdown before migrating.
- **Trap / anti-pattern:** Hard-coding model identifiers in 94% of migrating applications.
- **Trap / anti-pattern:** Assuming a provider-abstraction layer prevents reactive migration.
- **Trap / anti-pattern:** Assuming notice alone ensures proactive migration.
- **Ask on scoping call:** Which models and endpoints have published shutdown dates?
- **Ask on scoping call:** Where are model identifiers hard-coded?
- **Ask on scoping call:** What is the notice period for each provider and model class?
- **Ask on scoping call:** Does the application use prompts only or fine-tuning?
- **Ask on scoping call:** What evaluation suite detects item-level regressions after migration?

## Key takeaways

- 82% of migrations occurred after shutdown.

- Longer notice sharply reduced post-shutdown migration odds.

- Hard-coded identifiers were present in 94% of migrating applications.

- Fine-tuned migrations required nearly 700 added lines versus 6 for prompt-only.

## Evidence

**T1** — Independent arXiv empirical study with GitHub mining and human-validated coding.

## Source

[Hyungjin Lukas Kim](https://arxiv.org/abs/2609.31288) · Myongji University · 2026-09-25
