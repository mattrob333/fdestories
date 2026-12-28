---
id: "dist-exa_podcasts_w2_8fe1fc7b3ecf"
title: "CodeRabbit CEO on 5,000 PRs per month with AI agents"
author: "Harjot Gill"
organization: "The Pragmatic Engineer / exa.ai"
date: "2026-11-18"
url: "https://exa.ai/library/podcast/fbymd77kmd0/episode/mjp9dxvbj6g"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["workflow-orchestration", "evaluation-measurement", "user-adoption-change-mgmt"]
software_types: ["code-engineering-ai"]
platforms_used: ["github", "openai-codex", "kubernetes", "slack", "jira", "datadog", "notion-ai", "git"]
engagement_phases: ["prototype-poc", "production-rollout", "adoption-training", "handoff-maintenance"]
summary: "Harjot Gill says CodeRabbit merged more than 5,000 pull requests in one month. He says most of his own pull requests fix SDLC bottlenecks such as CI and flaky tests. He also rebuilt marketing content as code in a separate repository."
key_takeaways: ["High agent throughput shifts work to fixing infrastructure and tests.", "AI code review demand extended beyond traditional code-quality buyers."]
evidence_tier: "T3"
evidence_note: "Named podcast guest describes his own company first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected AI code review to fit a code-quality market similar to SonarSource. In reality, buyers who did not buy those tools also bought AI code reviews."
---

## Context

Harjot Gill says CodeRabbit merged more than 5,000 pull requests in one month. He says most of his own pull requests fix SDLC bottlenecks such as CI and flaky tests. He also rebuilt marketing content as code in a separate repository.



- **Other tools mentioned:** CodeRabbit, TurboBuffer, Tab9, Snyk, SonarSource

## What went wrong

- **Everything breaks when shipping at high pull request volume.** — *Root cause:* CI, flaky tests, caching, and other SDLC bottlenecks.
- **Marketing attention became a bottleneck as shipping speed increased.** — *Root cause:* Manual slide deck and content process did not scale.
- **Code review was already a bottleneck before generative AI.** — *Root cause:* Fast-moving team outpaced human review.

## How to respond

- **Use AI agents to fix CI, flaky tests, caching, and other SDLC bottlenecks.** — Most pull request volume targeted bottlenecks, not only features.
- **Build a separate content studio repository with slide decks in HTML and CSS.** — Content process moved to an agentic, code-based workflow.

## Measured outcomes and stack

- **Pull requests merged in one month**: 5,000 *(first-hand)*
- **Monthly pull requests before inflection**: 100 or 200 max → more than 1,000 in July *(first-hand)* [check source: number unverified]
- **Stack:** models=n/a | orchestration/RAG=n/a | enterprise=GitHub

## Playbook steps

- Fix CI and flaky tests before adding features at high volume.
- Treat SDLC bottlenecks as the main agent workload.
- Move non-code processes such as marketing content into code repositories.
- **Trap / anti-pattern:** Assume human code review capacity scales with AI-generated code volume.
- **Trap / anti-pattern:** Assume AI code review buyers match only traditional code-quality buyers.
- **Ask on scoping call:** What CI and test bottlenecks block pull request throughput today?
- **Ask on scoping call:** Which non-engineering processes become bottlenecks at higher shipping speed?

## Key takeaways

- High agent throughput shifts work to fixing infrastructure and tests.

- AI code review demand extended beyond traditional code-quality buyers.

## Evidence

**T3** — Named podcast guest describes his own company first-hand.

## Source

[Harjot Gill](https://exa.ai/library/podcast/fbymd77kmd0/episode/mjp9dxvbj6g) · The Pragmatic Engineer / exa.ai · 2026-11-18
