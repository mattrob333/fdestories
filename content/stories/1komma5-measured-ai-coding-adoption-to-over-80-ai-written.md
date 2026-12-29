---
id: "1komma5-measured-ai-coding-adoption-to-over-80-ai-written"
title: "1KOMMA5 Measured AI Coding Adoption to Over 80% AI-Written Code"
author: "Michael Reichenbach"
organization: "exa.ai"
date: "2026-08-03"
url: "https://exa.ai/library/podcast/y7kysn8yy5m/episode/jlj2lxrlcy6"
source_type: "interview-podcast"
industries: ["energy-utilities"]
problem_types: ["evaluation-measurement", "user-adoption-change-mgmt", "stakeholder-alignment"]
software_types: ["code-engineering-ai"]
platforms_used: ["cursor", "github", "google-cloud-run", "openai-codex", "anthropic-claude", "kubernetes"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "1KOMMA5 engineers adopted Cursor after developers bought it with personal money. The team ran surveys at the start, middle, and end to measure felt productivity and satisfaction. They later built a dashboard tracking cycle time, merged pull requests, and AI code percentage per team and user."
key_takeaways: ["Personal purchases signaled stronger value than GitHub Copilot alone.", "Three-point surveys created a usable baseline and trend.", "Dashboard metrics linked AI use to cycle time and merged PRs."]
evidence_tier: "T3"
evidence_note: "Named podcast guest from 1KOMMA5 describing first-hand adoption and measurement."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected to justify AI tools through formal approval. Developers instead bought Cursor themselves, which signaled real value before company buy-in."
---

## Context

1KOMMA5 engineers adopted Cursor after developers bought it with personal money. The team ran surveys at the start, middle, and end to measure felt productivity and satisfaction. They later built a dashboard tracking cycle time, merged pull requests, and AI code percentage per team and user.



- **Other tools mentioned:** Vercel, Next.js, Nest.js, GitHub Actions, Google Cloud Platform, Golang, TypeScript

## What went wrong

- **No baseline for AI impact before rollout.** — *Root cause:* Adoption started from grassroots use without measurement.
- **Need to justify AI tool investment to the company.** — *Root cause:* Initial use was personal and unapproved.

## How to respond

- **Ran three surveys at beginning, middle, and end of trial.** — Created a baseline and trend, and allowed survey improvement over time. Trade-off: Surveys measure felt productivity, not only output.
- **Built an AI adoption dashboard with cycle time, merged PRs, and AI code percentage.** — Gave evidence six months later that investment was paying off. Trade-off: Requires per-team and per-user tracking.

## Measured outcomes and stack

- **AI-written code share**: more than 80 percent *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=n/a | enterprise=GitHub, Google Cloud Run, Vercel

## Playbook steps

- Watch for grassroots tool purchases as an adoption signal.
- Set a start survey baseline for productivity and satisfaction.
- Repeat surveys mid-trial and at end to show trend.
- Track cycle time, merged PRs, and AI code percentage by team and user.
- Separate automation usage under service accounts from individual use.
- **Trap / anti-pattern:** Waiting for formal approval before testing tools developers already value.
- **Trap / anti-pattern:** Measuring only code volume without cycle time and satisfaction.
- **Ask on scoping call:** What baseline productivity and satisfaction data exists before rollout?
- **Ask on scoping call:** Which teams and users should be tracked separately?
- **Ask on scoping call:** How will automation under service accounts be counted?

## Key takeaways

- Personal purchases signaled stronger value than GitHub Copilot alone.

- Three-point surveys created a usable baseline and trend.

- Dashboard metrics linked AI use to cycle time and merged PRs.

## Evidence

**T3** — Named podcast guest from 1KOMMA5 describing first-hand adoption and measurement.

## Source

[Michael Reichenbach](https://exa.ai/library/podcast/y7kysn8yy5m/episode/jlj2lxrlcy6) · exa.ai · 2026-08-03
