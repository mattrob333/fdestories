---
id: "spotify-engineer-uses-agent-orchestrator-to-review-ai"
title: "Spotify engineer uses agent orchestrator to review AI-generated PRs"
author: "Jofre Mateu"
organization: "Spotify / NerdOut@Spotify"
date: "2026-12-08"
url: "https://exa.ai/library/podcast/hg5sbzd0qlz/episode/94tmntwcc79"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "hallucination-reliability", "handoff-maintainability"]
software_types: ["code-engineering-ai"]
platforms_used: ["claude-code", "openai-codex", "anthropic-claude", "github", "notion-ai"]
engagement_phases: ["prototype-poc", "production-rollout", "adoption-training"]
summary: "AI coding agents increased code and pull request volume at Spotify. Jofre Mateu uses Xirp, an agent orchestrator, to review PRs faster. He runs separate child sessions per PR, compares Claude Code and Codex, and uses specialized sub-agents for correctness, security, tests, design, and framework idioms."
key_takeaways: ["AI review helps triage but does not replace human judgment.", "Per-PR worktrees give agents full code context.", "Running two agents exposes blind spots.", "Reviewing the review is a new required skill."]
evidence_tier: "T3"
evidence_note: "Named Spotify engineer guest describes his own review workflow on a podcast."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected AI reviews to replace human review. In practice, agents overstate minor issues and mistake pre-existing behavior for regressions, so Mateu still validates critical findings with humans."
---

## Context

AI coding agents increased code and pull request volume at Spotify. Jofre Mateu uses Xirp, an agent orchestrator, to review PRs faster. He runs separate child sessions per PR, compares Claude Code and Codex, and uses specialized sub-agents for correctness, security, tests, design, and framework idioms.



- **Other tools mentioned:** Xirp, Zerp

## What went wrong

- **AI coding speed created a large PR queue that humans could not review quickly.** — *Root cause:* Agents generate many PRs and contributions.
- **Agents blow minor issues out of proportion and flag pre-existing behavior as a regression.** — *Root cause:* Agents do not reliably distinguish PR changes from existing code behavior.
- **Agent-sized PRs are often too large for effective human review.** — *Root cause:* Agents produce PRs that should be split into ten smaller ones.

## How to respond

- **Use saved prompts to pull and filter PRs across a large repo.** — It reduced manual queue triage. Trade-off: Prompts must be maintained per project or globally.
- **Spin up a separate child session for each PR with its own worktree.** — The agent checks out code instead of reading only the diff. Trade-off: More sessions and compute per review.
- **Run Claude Code and Codex side by side on the same PR.** — Comparison shows what each agent catches. Trade-off: Double review effort.
- **Use specialized sub-agents for correctness, security, tests, code design, and framework idioms.** — Each sub-agent focuses on a specific review aspect. Trade-off: Requires skill design and oversight.
- **Pair with the agent during manual review and question critical findings.** — Validation catches false positives before posting a review. Trade-off: Human time still required.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=Xirp agent orchestrator, saved prompts, per-PR child sessions with separate worktrees, review skill with complexity estimates | enterprise=n/a

## Playbook steps

- Save reusable prompts to list and filter PRs.
- Create one child session and worktree per PR.
- Run a review skill that adds complexity and status.
- Run two agents on the same PR and compare findings.
- Use specialized sub-agents for correctness, security, tests, design, and idioms.
- Manually validate critical findings before posting the review.
- **Trap / anti-pattern:** Trusting an AI review without human validation.
- **Trap / anti-pattern:** Letting agents run without oversight.
- **Trap / anti-pattern:** Accepting large agent-sized PRs instead of splitting them.
- **Trap / anti-pattern:** Treating pre-existing behavior as a PR regression.
- **Ask on scoping call:** How large is the PR queue and repo?
- **Ask on scoping call:** Which review aspects need specialized sub-agents?
- **Ask on scoping call:** How will humans validate critical findings?
- **Ask on scoping call:** What PR size limit applies to agent-generated changes?

## Key takeaways

- AI review helps triage but does not replace human judgment.

- Per-PR worktrees give agents full code context.

- Running two agents exposes blind spots.

- Reviewing the review is a new required skill.

## Evidence

**T3** — Named Spotify engineer guest describes his own review workflow on a podcast.

## Source

[Jofre Mateu](https://exa.ai/library/podcast/hg5sbzd0qlz/episode/94tmntwcc79) · Spotify / NerdOut@Spotify · 2026-12-08
