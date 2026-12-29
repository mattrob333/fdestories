---
id: "one-agent-vs-six-subagents-measured-speed-cost"
title: "One agent vs six subagents: measured speed, cost, and quality loss"
author: "Rubén Rangel"
organization: "DEV Community"
date: "2026-12-27"
url: "https://dev.to/rubenerangel/one-agent-or-six-my-ai-flow-was-slow-and-expensive-so-i-measured-it-before-changing-it-355j"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "evaluation-measurement"]
software_types: ["code-engineering-ai", "llm-evaluation-harness"]
platforms_used: ["claude-code", "docker", "git", "anthropic-claude", "stripe"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "The author compared a six-subagent flow with a single agent plus reviewer over 24 runs on five real tasks. The single agent ran faster and used fewer tokens. It missed bugs the six-agent flow caught. The author adopted a hybrid that restored one read-only qa subagent."
key_takeaways: ["The single agent cut median active time by 71% and output tokens by 73%.", "Speed gains came with a quality loss on framework edge cases.", "A read-only qa subagent restored detection without restoring all six agents.", "The hybrid still failed the pre-set win rule but was adopted for time and attention gains."]
evidence_tier: "T2"
evidence_note: "Named author reports first-hand experiments on his own repository."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The author expected a single agent with skills to win on quality, cost, and latency. It won on cost and latency but scored 8/10 on correct behavior versus 10/10 for six agents."
---

## Context

The author compared a six-subagent flow with a single agent plus reviewer over 24 runs on five real tasks. The single agent ran faster and used fewer tokens. It missed bugs the six-agent flow caught. The author adopted a hybrid that restored one read-only qa subagent.



- **Other tools mentioned:** Telescope

## What went wrong

- **Six-agent flow was slow, token-expensive, and required frequent human intervention.** — *Root cause:* Each subagent re-read repository context.
- **Single-agent flow missed the Telescope double-count bug on task t4.** — *Root cause:* The agent did not inspect framework code that called shouldReport() before the handler.
- **Replayed tasks leaked solutions through git history, memory, transcripts, plans, and other sandboxes.** — *Root cause:* Solved tasks remained accessible on the same machine.
- **Skills initially contained hints learned from baseline runs.** — *Root cause:* Task-specific lessons were written into reusable skills.

## How they fixed it

- **Ran each task twice per flow in isolated sandboxes built from the parent commit.** — Hidden tests from the original commits provided a fixed quality check. Trade-off: Required a fence hook to block access to the real repo and other sandboxes.
- **Set a win rule before running: 10/10 behavior, at least 30% time or token reduction, and no more interventions.** — It prevented post-hoc justification of a faster but weaker flow. Trade-off: The rule rejected both the single-agent and hybrid flows.
- **Restored qa as a read-only subagent on the draft plan and removed the edge-cases skill.** — No hybrid run left the Telescope case open. Trade-off: Hybrid took 1.8 times longer and used 1.6 times the tokens of the single agent.
- **Removed task-specific hints from skills.** — It prevented the new flow from winning by having seen the answers. Trade-off: Skills kept only old agent content plus structural changes.

## Measured outcomes and stack

- **Active time, median**: 23.1 min → 6.6 min *(first-hand)*
- **Output tokens, median**: 135.1 K → 36.5 K *(first-hand)*
- **Correct behavior**: 10/10 → 8/10 *(first-hand)*
- **Hybrid vs six-agent flow**: 6 agents → 44% less time and 57% fewer tokens *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Six subagents: qa, tester, coder, reviewer, security, performance, Single agent with skills plus reviewer, Hybrid: single writing agent, read-only qa subagent, reviewer | enterprise=n/a

## Playbook steps

- Pick real completed tasks and build sandboxes from parent commits.
- Block access to future history, transcripts, plans, and other sandboxes.
- Write the win rule before running any flow.
- Measure active time, tokens, interventions, and hidden tests.
- Fold one subagent at a time and keep it if quality drops.
- Restore only the subagent whose context digging skills cannot replace.
- **Trap / anti-pattern:** Do not put task-specific solutions into reusable skills.
- **Trap / anti-pattern:** Do not assume fewer agents always improves quality.
- **Trap / anti-pattern:** Do not let replay sandboxes read the real repository or future commits.
- **Trap / anti-pattern:** Do not count a faster flow as a win if hidden behavior tests fail.
- **Ask on scoping call:** Which subagent performs framework or edge-case digging that skills do not replace?
- **Ask on scoping call:** What hidden tests prove behavior, separate from code form?
- **Ask on scoping call:** What time and token reduction justifies a quality loss?
- **Ask on scoping call:** How will sandboxes be fenced from future solutions?

## Key takeaways

- The single agent cut median active time by 71% and output tokens by 73%.

- Speed gains came with a quality loss on framework edge cases.

- A read-only qa subagent restored detection without restoring all six agents.

- The hybrid still failed the pre-set win rule but was adopted for time and attention gains.

## Evidence

**T2** — Named author reports first-hand experiments on his own repository.

## Source

[Rubén Rangel](https://dev.to/rubenerangel/one-agent-or-six-my-ai-flow-was-slow-and-expensive-so-i-measured-it-before-changing-it-355j) · DEV Community · 2026-12-27
