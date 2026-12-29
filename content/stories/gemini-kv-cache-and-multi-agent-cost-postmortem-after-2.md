---
id: "gemini-kv-cache-and-multi-agent-cost-postmortem-after-2"
title: "Gemini KV Cache and Multi-Agent Cost Postmortem After 2.79B Token Day"
author: "LeoGray"
organization: "Independent Engineering"
date: "2026-12-03"
url: "https://leogray.net/blog/gemini-kv-cache-and-multi-agent-cost/"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "runaway-cost-loops", "agent-excessive-agency", "evaluation-measurement", "handoff-maintainability"]
software_types: ["agentic-workflow", "llm-caching", "model-routing", "code-engineering-ai"]
platforms_used: ["google-gemini", "openai", "openai-codex", "git"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "The author split planning to Gemini and execution to Codex to save quota. Daily Gemini spend doubled instead. Cache misses, long threads, and automatic wake-ups drove most cost. A single-worker spec handoff cut cost and time in controlled reruns."
key_takeaways: ["Context input and cache misses drove cost more than reasoning depth.", "One worker beat three workers on cost, time, and test coverage in the rerun.", "Cache behavior depends on client timeouts and rule edits, not only model settings."]
evidence_tier: "T2"
evidence_note: "Named author reports first-hand local call logs and controlled experiments."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The author expected offloading coding to Codex and using a cheaper model tier to save money. Context input, cache expiry, and repeated wake-ups cost more than thinking tokens."
---

## Context

The author split planning to Gemini and execution to Codex to save quota. Daily Gemini spend doubled instead. Cache misses, long threads, and automatic wake-ups drove most cost. A single-worker spec handoff cut cost and time in controlled reruns.



- **Other tools mentioned:** DeepSeek Free Tier, T3 Code, Antigravity

## What went wrong

- **Long threads past 200K dominated cost.** — *Root cause:* Large file reads, long command logs, and screenshot payloads inflated context.
- **Automatic wake-ups multiplied planning agent calls.** — *Root cause:* Sub-task reports and background notifications triggered system wake-ups.
- **KV cache expired or cleared unexpectedly.** — *Root cause:* 30-minute window, model switches, rule edits, idle timeout, and background commands.
- **Parallel workers increased cost on a small app.** — *Root cause:* Split specs, cold starts, and manual integration cleanup added uncached input.

## How to respond

- **Default to one worker on small and medium tasks.** — Single session kept 96% cache hit rate and avoided split-spec and cold-start costs. Trade-off: Less parallelism for tasks that need independent tracks.
- **Have planner write spec and exit with zero wake-ups.** — Execution ran end-to-end without repeated cold cache reads. Trade-off: Planner cannot correct course mid-task.
- **Scope worker tasks to 10-25 minutes.** — Results returned before the 30-minute idle timeout. Trade-off: More task boundaries for long work.
- **Hold global rule applies while large threads are active.** — Avoided invalidating warm cache for active threads. Trade-off: Delays rule deployment.

## Measured outcomes and stack

- **Daily Gemini equivalent spend on split-workflow day**: $257 to $370 per day → $674 *(first-hand)*
- **Thinking token share of $2,672.33 Gemini spend over 7 days**: 9.6% *(first-hand)*
- **Warm cache rate within 30 minutes for direct Gemini 4 Neon**: 99.2% *(first-hand)*
- **Total cost, 3-worker Orchestrator vs single-worker rerun**: $2.14 → $1.03 *(first-hand)*
- **Elapsed time, 3-worker Orchestrator vs single-worker rerun**: 20.4m → 14.1m *(first-hand)*
- **System wake-ups from 369 manual messages in one week**: 369 messages → 2,573 wake-ups *(first-hand)*
- **Stack:** models=Gemini 4 Neon, Hydrogen (High), GPT-6.2 | orchestration/RAG=Orchestrator mode, Spec handoff to single Codex worker | enterprise=n/a

## Playbook steps

- Measure token cost by context size, cache hit rate, and wake-up source before changing models.
- Default small and medium tasks to one worker after a written spec.
- Keep worker tasks under 30 minutes to stay inside the warm-cache window.
- Avoid mid-thread model switches and global rule edits during active large threads.
- Rerun the exact same prompt and commit when comparing orchestration patterns.
- **Trap / anti-pattern:** Splitting every task into parallel workers by default.
- **Trap / anti-pattern:** Waiting until 512K context before compacting or restarting.
- **Trap / anti-pattern:** Assuming a cheaper per-token model tier lowers total cost.
- **Trap / anti-pattern:** Letting subagents report back one by one and wake the planner repeatedly.
- **Ask on scoping call:** What share of spend comes from context input versus thinking tokens?
- **Ask on scoping call:** How many automatic wake-ups occur per human message?
- **Ask on scoping call:** What is the measured warm-cache window for the chosen client?
- **Ask on scoping call:** Does a single worker pass the same tests as parallel workers?

## Key takeaways

- Context input and cache misses drove cost more than reasoning depth.

- One worker beat three workers on cost, time, and test coverage in the rerun.

- Cache behavior depends on client timeouts and rule edits, not only model settings.

## Evidence

**T2** — Named author reports first-hand local call logs and controlled experiments.

## Source

[LeoGray](https://leogray.net/blog/gemini-kv-cache-and-multi-agent-cost/) · Independent Engineering · 2026-12-03
