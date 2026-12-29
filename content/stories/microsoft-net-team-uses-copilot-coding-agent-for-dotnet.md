---
id: "microsoft-net-team-uses-copilot-coding-agent-for-dotnet"
title: "Microsoft .NET team uses Copilot coding agent for dotnet/runtime fixes"
author: "LinkedIn X Bluesky WhatsApp Email"
organization: "Microsoft"
date: "2026-12-07"
url: "https://case-studies.ai/case-studies/engineering-and-research/ER-125-coding-agent-dotnet-runtime-microsoft/"
source_type: "case-study"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "latency-cost", "model-capability-gaps", "handoff-maintainability"]
software_types: ["code-engineering-ai"]
platforms_used: ["github", "anthropic-claude"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Microsoft's .NET team assigned bounded dotnet/runtime issues to the GitHub Copilot coding agent. The agent wrote code and tests in a sandbox and opened pull requests. A maintainer reviewed and approved each pull request before merge."
key_takeaways: ["Setup quality drove success more than initial agent capability.", "Human review remained mandatory for every merge.", "Review capacity, not agent output, became the limiting factor.", "Skills for benchmarking and review helped close specific agent gaps."]
evidence_tier: "T3"
evidence_note: "Named Microsoft team and maintainer quoted in a secondary case-study write-up."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected the agent to contribute to a complex, closely scrutinized codebase. Early success was low because the sandbox blocked build packages and lacked build instructions."
---

## Context

Microsoft's .NET team assigned bounded dotnet/runtime issues to the GitHub Copilot coding agent. The agent wrote code and tests in a sandbox and opened pull requests. A maintainer reviewed and approved each pull request before merge.



- **Other tools mentioned:** GitHub Copilot coding agent, Copilot Code Review, EgorBot

## What went wrong

- **Agent wrote code it could not compile or test.** — *Root cause:* Sandbox blocked NuGet package feeds and the repository had no build instructions for the agent.
- **Agent struggled to judge performance improvements.** — *Root cause:* No empirical benchmark evidence was available to the agent.
- **Review became the bottleneck.** — *Root cause:* Agent output volume exceeded reviewer capacity; two reviewers wrote 36% of human feedback.
- **Agent made narrow changes and could encode bugs in tests.** — *Root cause:* Agent did the minimum asked and did not infer a broader goal.

## How to respond

- **Opened the firewall to package feeds and wrote copilot-instructions.md with build commands.** — Success rate rose from 38.1% before setup changes to 69% after. Trade-off: Required setup changes before reliable builds.
- **Built a benchmarking skill that calls EgorBot on dedicated hardware.** — Agent could analyze benchmark results without human benchmarking effort. Trade-off: Depends on an existing benchmark bot and hardware.
- **Removed the mandatory full build at task start in January 2026.** — Iteration time fell from a minimum of half an hour to minutes. Trade-off: Agent now builds only when it decides a task needs it.
- **Added Copilot Code Review and a custom on-demand review skill.** — AI assistance supported review of higher PR volume. Trade-off: Reviewers still needed help focusing on architecture and cross-cutting effects.

## Measured outcomes and stack

- **Agent PRs opened, May 19 2025 to March 22 2026**: 878 *(first-hand)*
- **Agent PRs merged**: 535 *(first-hand)*
- **Agent PR success rate vs Microsoft human PRs**: 87.1% human → 67.9% agent *(first-hand)*
- **Success rate before vs after setup changes**: 38.1% → 69% *(first-hand)*
- **Success rate first month vs most recent quarter**: 41.7% → about 71% *(first-hand)*
- **Success rate by task type**: 55% performance work → 84.7% removal and cleanup *(first-hand)*
- **Stack:** models=Claude Sonnet 4.0, Claude Sonnet 4.5 | orchestration/RAG=GitHub Copilot coding agent sandbox, copilot-instructions.md, eight custom skills | enterprise=dotnet/runtime repository, GitHub pull requests and CI

## Playbook steps

- Assign only bounded, well-scoped issues to the agent.
- Require a maintainer to write the prompt and request the PR.
- Allow package feeds and document build commands in copilot-instructions.md.
- Run the agent in a sandbox and require tests with each change.
- Require empirical benchmark evidence for performance PRs.
- Run the same code review and CI as human contributions.
- **Trap / anti-pattern:** Letting the agent open PRs without maintainer control.
- **Trap / anti-pattern:** Merging performance changes without benchmark evidence.
- **Trap / anti-pattern:** Assuming agent success rates compare directly with human rates on different task types.
- **Trap / anti-pattern:** Generating many PRs faster than reviewers can review them.
- **Trap / anti-pattern:** Trusting agent-written tests that encode a bug as expected behavior.
- **Ask on scoping call:** Which backlog issues are well understood and bounded?
- **Ask on scoping call:** Can the sandbox download all build dependencies?
- **Ask on scoping call:** What build and test commands must the agent follow?
- **Ask on scoping call:** Who reviews agent PRs, and what is reviewer capacity?
- **Ask on scoping call:** How will performance changes be proven empirically?

## Key takeaways

- Setup quality drove success more than initial agent capability.

- Human review remained mandatory for every merge.

- Review capacity, not agent output, became the limiting factor.

- Skills for benchmarking and review helped close specific agent gaps.

## Evidence

**T3** — Named Microsoft team and maintainer quoted in a secondary case-study write-up.

## Source

[LinkedIn X Bluesky WhatsApp Email](https://case-studies.ai/case-studies/engineering-and-research/ER-125-coding-agent-dotnet-runtime-microsoft/) · Microsoft · 2026-12-07
