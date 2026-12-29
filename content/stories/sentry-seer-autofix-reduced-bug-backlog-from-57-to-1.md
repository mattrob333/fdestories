---
id: "sentry-seer-autofix-reduced-bug-backlog-from-57-to-1"
title: "Sentry Seer Autofix Reduced Bug Backlog From 57 to 1"
author: "Dan Mindru"
organization: "blog.sentry.io"
date: "2026-07-23"
url: "https://blog.sentry.io/57-bugs-to-1/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "handoff-maintainability", "evaluation-measurement"]
software_types: ["code-engineering-ai"]
platforms_used: ["github", "mcp", "cursor", "anthropic-claude", "claude-code"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Dan Mindru used Sentry Seer Autofix to fix bugs from Sentry issues. Seer used traces, logs, device data, and session replays to investigate, fix, and verify code. The backlog fell from 57 bugs to 1."
key_takeaways: ["Telemetry context makes most bug fixes trivial for AI to fix and verify.", "Stop after PR drafted keeps a human in the loop before merge.", "Punk bugs still need human historical context and manual verification."]
evidence_tier: "T3"
evidence_note: "Named guest author describes first-hand use of Sentry Seer on his own systems."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected low-priority bugs to stay in the backlog because fixing them cost more than adding features. Seer automation made many fixes cheap enough to run without human prioritization."
---

## Context

Dan Mindru used Sentry Seer Autofix to fix bugs from Sentry issues. Seer used traces, logs, device data, and session replays to investigate, fix, and verify code. The backlog fell from 57 bugs to 1.



- **Other tools mentioned:** Sentry, Seer, Seer Autofix

## What went wrong

- **57 bugs accumulated in the backlog.** — *Root cause:* Stakeholders prioritized features over low-priority bug fixes on cost grounds.
- **Some bugs were not reproducible and depended on production data or third-party services.** — *Root cause:* Root cause lived outside code, in historical data, configuration, or external systems.

## How to respond

- **Added Sentry to applications to capture traces, profiles, logs, and session replays.** — Seer used that context for root cause analysis and code generation. Trade-off: More telemetry improves context but increases setup and data volume.
- **Connected Sentry to GitHub and set Seer Automation to Stop after PR drafted.** — Seer drafted PRs with tests and green checks for human approval. Trade-off: Human review still required before merge.
- **Used a real environment to run unit and integration tests and exercise the broken flow.** — Verification closed the loop from investigate to fix to verify. Trade-off: Requires a runnable dev environment and test setup.

## Measured outcomes and stack

- **Bug backlog count**: 57 → 1 *(first-hand)*
- **Share of bugs fixed by automation**: 80-90% *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Seer Autofix, MCP tools | enterprise=GitHub

## Playbook steps

- Add Sentry to the application to capture traces, profiles, logs, and session replays.
- Connect Sentry to the GitHub repository.
- Link the Sentry project to the repository in Seer settings.
- Set the Automation step to Stop after PR drafted.
- Review the drafted PR, tests, and checks before merge.
- Add historical context comments for bugs tied to production data or third-party changes.
- **Trap / anti-pattern:** Merging an automated PR without review, even when checks are green.
- **Trap / anti-pattern:** Expecting AI to fix bugs that require specific historical or business context.
- **Trap / anti-pattern:** Running Seer without enough telemetry context.
- **Ask on scoping call:** Does the application already send traces, logs, and session replays to Sentry?
- **Ask on scoping call:** Can the broken flow be reproduced in a dev environment?
- **Ask on scoping call:** Does the bug depend on production data or a third-party service?

## Key takeaways

- Telemetry context makes most bug fixes trivial for AI to fix and verify.

- Stop after PR drafted keeps a human in the loop before merge.

- Punk bugs still need human historical context and manual verification.

## Evidence

**T3** — Named guest author describes first-hand use of Sentry Seer on his own systems.

## Source

[Dan Mindru](https://blog.sentry.io/57-bugs-to-1/) · blog.sentry.io · 2026-07-23
