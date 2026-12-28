---
id: "fin-ai-code-review-agent-approves-over-78-of-prs"
title: "Fin AI code review agent approves over 78% of PRs"
author: "Kesha"
organization: "Fin.ai Ideas"
date: "2026-12-03"
url: "https://ideas.fin.ai/p/from-ai-code-review-to-pr-approval"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "latency-cost", "user-adoption-change-mgmt", "production-monitoring-drift"]
software_types: ["code-engineering-ai", "llm-evaluation-harness"]
platforms_used: ["openai", "github", "slack", "openai-codex", "anthropic-claude", "mcp"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Fin built an LLM code review agent that approves PRs only after all review steps pass. The agent checks intent, diff alignment, correctness, expert patterns, safety, and size. Since April 2026, it approved over 78% of merged PRs in core product repos."
key_takeaways: ["Approval requires higher precision than review-only use.", "Small PRs increase the chance of auto-approval.", "Backtesting catches model changes that recall-only checks miss.", "Agent review changes engineer workflow, not only code quality."]
evidence_tier: "T2"
evidence_note: "Named author at Fin describes first-hand build and rollout."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected AI-generated PRs to increase throughput with senior review as a safeguard. Instead, review became the bottleneck, so Fin used an independent AI agent for approval."
---

## Context

Fin built an LLM code review agent that approves PRs only after all review steps pass. The agent checks intent, diff alignment, correctness, expert patterns, safety, and size. Since April 2026, it approved over 78% of merged PRs in core product repos.

- **Other tools mentioned:** S3, GPT Sol 6.1, GPT Sol 6.2, GPT-5.5, GPT-5.4

## What went wrong

- **Code review became the bottleneck as PR throughput rose.** — *Root cause:* AI-generated PRs were larger and noisier, increasing senior engineer review load.
- **Logical correctness review anchored on first findings.** — *Root cause:* After finding 1-2 glaring issues, the agent stopped finding more bugs.
- **Cheaper model downgrade increased noise without changing detection rate.** — *Root cause:* GPT-5.4 found real issues at the same rate but was 26% noisier than GPT-5.5.
- **False positives from the agent were not real bugs.** — *Root cause:* Some findings described issues unlikely to happen in the real world.

## How to respond

- **Require a pass from every review step and a LoC limit for approval.** — Approval required all steps to pass and the PR to fit under the limit. Trade-off: Risky or large PRs still require human review.
- **Run up to three fresh agentic calls for logical correctness, passing prior findings.** — Fresh calls searched for additional issues instead of anchoring on earlier ones. Trade-off: Higher cost and latency, so thorough mode runs only on first review.
- **Backtest changes on historical PRs with curated ground truth and an LLM judge.** — Backtests filtered clear precision degradations before rollout. Trade-off: Ground truth curation is manual and model-specific false positives do not transfer cleanly.
- **Use read-only tools with no network access and JSON input and output.** — Historical PRs could be replayed with the same input package. Trade-off: The agent lacks runtime context.

## Measured outcomes and stack

- **Share of merged PRs approved by agent**: over 78% *(first-hand)*
- **Monthly PR volume**: doubled *(first-hand)*
- **Rate of bad changes causing production problems**: fell 3.5x *(first-hand)*
- **Revert rate**: more than halved *(first-hand)*
- **Noise after downgrade to GPT-5.4**: GPT-5.5 → 26% noisier *(first-hand)*
- **Stack:** models=GPT Sol 6.1, GPT Sol 6.2, GPT-5.5, GPT-5.4 | orchestration/RAG=Multi-step review agent with read-only Grep and Read tools, JSON input and output files, Deterministic GitHub artifact generation | enterprise=GitHub, Slack, S3

## Playbook steps

- Define review steps for intent, alignment, correctness, expert patterns, safety, and size.
- Block approval unless every step passes and the PR stays under the LoC limit.
- Store agent JSON output for audit and generate GitHub artifacts with deterministic code.
- Backtest model and skill changes on historical PRs before rollout.
- Use fresh multi-pass calls for logical correctness on first review only.
- **Trap / anti-pattern:** Do not judge an approval agent only on recall; precision matters for approval.
- **Trap / anti-pattern:** Do not reuse one model's false-positive dataset to judge another model.
- **Trap / anti-pattern:** Do not expect a single correctness pass to find all bugs after early findings.
- **Trap / anti-pattern:** Do not auto-approve risky file paths or critical data handling changes.
- **Ask on scoping call:** What LoC limit fits your repos?
- **Ask on scoping call:** Which file paths and change types must never auto-approve?
- **Ask on scoping call:** What ground truth PRs exist for backtesting?
- **Ask on scoping call:** What precision loss is acceptable before human review is required?

## Key takeaways

- Approval requires higher precision than review-only use.

- Small PRs increase the chance of auto-approval.

- Backtesting catches model changes that recall-only checks miss.

- Agent review changes engineer workflow, not only code quality.

## Evidence

**T2** — Named author at Fin describes first-hand build and rollout.

## Source

[Kesha](https://ideas.fin.ai/p/from-ai-code-review-to-pr-approval) · Fin.ai Ideas · 2026-12-03
