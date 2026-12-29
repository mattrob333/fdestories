---
id: "harness-optimizations-cut-production-coding-agent-session"
title: "Harness optimizations cut production coding agent session cost by 51% on Opus"
author: "Hakan Torun, Ali Yilmaz"
organization: "Independent Research"
date: "2026-12-07"
url: "https://arxiv.org/html/2612.11850"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "evaluation-measurement"]
software_types: ["code-engineering-ai", "model-routing", "llm-caching"]
platforms_used: ["anthropic-claude", "openai-codex", "claude-code", "openai", "mcp", "google-gemini"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "The team measured token cost inside puq code, a production terminal coding agent. The harness, not the model, chose most tokens through fixed optimizations and a small decision model. Optimizations cut a twelve-turn session cost by 51% on Claude Opus 5.5 and 28% on Sonnet 5.5 with tests passing."
key_takeaways: ["Harness choices drive most token cost in a coding agent.", "Fixed optimizations and decision-model routing both cut session cost.", "Levers must be measured on whole sessions before shipping."]
evidence_tier: "T2"
evidence_note: "Named authors report first-hand measurements on their production agent puq code."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected single-turn token savings to predict session savings. In sessions, gains of 40-61% on single-turn tasks fell to within noise, and several levers that saved tokens per call raised cost."
---

## Context

The team measured token cost inside puq code, a production terminal coding agent. The harness, not the model, chose most tokens through fixed optimizations and a small decision model. Optimizations cut a twelve-turn session cost by 51% on Claude Opus 5.5 and 28% on Sonnet 5.5 with tests passing.



- **Other tools mentioned:** puq code, oh-my-pi, Codex CLI, Muse Code, Antigravity, OpenCode

## What went wrong

- **Four classes of harness defects silently re-billed context already paid for.** — *Root cause:* Harness behavior perturbed the cached prompt prefix, turning cheap cache reads into expensive writes.
- **Each call's prompt grew by the previous call's output, thinking included.** — *Root cause:* Models are stateless, so each call resends the whole conversation.
- **Single-turn gains did not transfer to multi-turn sessions.** — *Root cause:* Session cost depends on repeated cache reads and accumulated context, not one call.

## How they fixed it

- **Applied fixed harness optimizations such as cache layout and digests of tool output.** — Optimizations cut twelve-turn session cost by 51% on Opus and 28% on Sonnet with same tests passing. Trade-off: Rules cost nothing but cannot read a request.
- **Used a small decision model to choose tools, search results, effort, and model.** — Dropping effort from high to medium cut cost by 17-40%. Trade-off: Decision calls add cost, measured at under 0.1% of a session.
- **Routed sessions to Sonnet with the model router.** — puq code finished a real-world benchmark for 65% less than Claude Code on Opus, with every test passing. Trade-off: Routing depends on decision model judgment per session.

## Measured outcomes and stack

- **Optimization-only cost reduction, twelve-turn session, Claude Opus 5.5**: 51% cut *(first-hand)*
- **Optimization-only cost reduction, twelve-turn session, Sonnet 5.5**: 28% cut *(first-hand)*
- **Effort reduction high to medium**: high → medium *(first-hand)*
- **Model router to Sonnet vs Claude Code on Opus**: Claude Code on Opus → 65% less *(first-hand)*
- **Decision model cost share**: under 0.1% of a session *(first-hand)*
- **Cached tokens read per twelve-turn session**: 3.6-7.4 million *(first-hand)*
- **Stack:** models=Claude Opus 5.5, Claude Sonnet 5.5, Claude Haiku 4.5 | orchestration/RAG=Small decision model for tool, search, effort, and model choices, Prompt prefix caching | enterprise=n/a

## Playbook steps

- Measure cost on whole multi-turn sessions, not single calls.
- Keep the prompt prefix byte-stable to preserve cache reads.
- Digest long tool output, such as test logs, before it enters context.
- Use a small decision model for effort and model routing.
- Check before/after costs with model, effort, prompts, and tests fixed.
- **Trap / anti-pattern:** Optimizing tokens per call without measuring whole-session cost.
- **Trap / anti-pattern:** Changing top-level effort in a way that invalidates the cached conversation.
- **Trap / anti-pattern:** Assuming single-turn gains of 40-61% will hold in sessions.
- **Ask on scoping call:** How many model calls and cached tokens does a typical session make?
- **Ask on scoping call:** Which harness changes perturb the cached prompt prefix?
- **Ask on scoping call:** Can effort and model be decided per session without losing test passes?

## Key takeaways

- Harness choices drive most token cost in a coding agent.

- Fixed optimizations and decision-model routing both cut session cost.

- Levers must be measured on whole sessions before shipping.

## Evidence

**T2** — Named authors report first-hand measurements on their production agent puq code.

## Source

[Hakan Torun, Ali Yilmaz](https://arxiv.org/html/2612.11850) · Independent Research · 2026-12-07
