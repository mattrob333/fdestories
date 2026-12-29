---
id: "ara-khan-coding-agent-evals-are-broken-use-them-anyway"
title: "Ara Khan: Coding Agent Evals Are Broken, Use Them Anyway"
author: "Ara Khan"
organization: "DeepLearningAI"
date: "2026-11-27"
url: "https://exa.ai/library/podcast/fpmxft7pnhj/episode/9h3pl2kgqvk"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "model-routing-cost", "latency-cost"]
software_types: ["code-engineering-ai", "llm-evaluation-harness", "model-routing"]
platforms_used: ["openai", "openai-codex", "anthropic-claude", "mcp", "google-gemini"]
engagement_phases: ["evaluation-hardening", "prototype-poc"]
summary: "Ara Khan argues public coding-agent benchmarks are often saturated or generic. He says teams should use problem-specific evals to guide agent changes. He describes Terminal-Bench as isolated, containerized tasks for coding agents."
key_takeaways: ["Treat public evals as signals, not proof.", "Prefer problem-specific evals over generic model scores.", "Use isolated environments to test coding agents reproducibly.", "Iterate on infrastructure and behavior, then rerun the eval."]
evidence_tier: "T3"
evidence_note: "Named podcast guest speaking from first-hand work at Klein."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams often treat published benchmark scores as objective proof of quality. Khan says those scores may be saturated and may not match a team's actual problem."
---

## Context

Ara Khan argues public coding-agent benchmarks are often saturated or generic. He says teams should use problem-specific evals to guide agent changes. He describes Terminal-Bench as isolated, containerized tasks for coding agents.



- **Other tools mentioned:** Klein, Terminal-Bench, Harbor

## What went wrong

- **Public evals are saturated and lose discriminating power.** — *Root cause:* Models improve until benchmark scores no longer separate systems.
- **Generic model evals do not match a team's specific problem.** — *Root cause:* Benchmark tasks differ from real user tasks and constraints.
- **AI responses have high variance and are not deterministic.** — *Root cause:* Model output varies across runs for the same task.

## How to respond

- **Use evals that are specific to the team's problem or as close as possible.** — Khan states this gives a better measure for the team's actual work. Trade-off: Requires building or adapting local evals instead of reusing public scores.
- **Run Terminal-Bench tasks in isolated containerized environments with the machine and software set up.** — The setup reproduces the conditions needed to test whether the agent can solve the problem. Trade-off: Requires environment setup for each task.
- **Iterate on CPU, memory, timeouts, and thinking behavior, then rerun the eval.** — Khan describes comparing a first eval score with scores after iterative changes. Trade-off: Changes must be tested repeatedly to separate real gains from variance.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=Terminal-Bench, Harbor | enterprise=n/a

## Playbook steps

- Identify the team's specific agent problem before choosing an eval.
- Check whether a public benchmark is saturated or generic.
- Build isolated, containerized tasks that match real work.
- Run a baseline eval and record the original score.
- Change one area such as timeouts, memory, or thinking behavior.
- Rerun the eval and compare results before keeping the change.
- **Trap / anti-pattern:** Taking published benchmark scores at face value.
- **Trap / anti-pattern:** Using a generic eval for a different problem domain.
- **Trap / anti-pattern:** Trusting a saturated benchmark that models no longer report.
- **Trap / anti-pattern:** Assuming one eval run proves a change works despite high variance.
- **Ask on scoping call:** What real tasks should the coding agent complete?
- **Ask on scoping call:** Which public eval, if any, matches those tasks?
- **Ask on scoping call:** What environment, timeout, and resource limits apply?
- **Ask on scoping call:** How will the team separate model gains from infrastructure changes?

## Key takeaways

- Treat public evals as signals, not proof.

- Prefer problem-specific evals over generic model scores.

- Use isolated environments to test coding agents reproducibly.

- Iterate on infrastructure and behavior, then rerun the eval.

## Evidence

**T3** — Named podcast guest speaking from first-hand work at Klein.

## Source

[Ara Khan](https://exa.ai/library/podcast/fpmxft7pnhj/episode/9h3pl2kgqvk) · DeepLearningAI · 2026-11-27
