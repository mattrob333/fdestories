---
id: "better-tools-made-copilot-code-review-worse-until"
title: "Better tools made Copilot code review worse until instructions matched reviewer workflow"
author: "Napalys Klicius"
organization: "GitHub"
date: "2026-07-10"
url: "https://github.blog/ai-and-ml/github-copilot/better-tools-made-copilot-code-review-worse-heres-how-we-actually-improved-it/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "evaluation-measurement"]
software_types: ["code-engineering-ai"]
platforms_used: ["github-copilot-cli", "github"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "GitHub replaced Copilot code review tools with shared Copilot CLI tools. Benchmarks showed higher cost and fewer useful comments. The team rewrote instructions to anchor the agent to the diff and ask targeted questions. Average review cost fell about 20% with the same review quality."
key_takeaways: ["Workflow-specific instructions matter more than raw tool power.", "Trace inspection reveals behavior that final scores hide.", "Shared tools need product-specific instructions and benchmarks."]
evidence_tier: "T2"
evidence_note: "First-hand GitHub engineering blog post by Napalys Klicius with internal benchmark results."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected shared, better-maintained tools to improve review quality and cost. Instead, the agent browsed broadly, accumulated context, and performed worse until instructions changed."
---

## Context

GitHub replaced Copilot code review tools with shared Copilot CLI tools. Benchmarks showed higher cost and fewer useful comments. The team rewrote instructions to anchor the agent to the diff and ask targeted questions. Average review cost fell about 20% with the same review quality.



- **Other tools mentioned:** grep, glob, view

## What went wrong

- **Shared tools increased review cost and reduced useful comments in offline benchmarks.** — *Root cause:* Instructions did not match reviewer workflow. The agent searched broadly and read large code ranges.
- **Broad tool outputs bloated the context window.** — *Root cause:* Extra file contents carried forward into later reasoning and reduced focus.
- **Failed searches triggered wider exploration loops.** — *Root cause:* The agent guessed neighboring paths instead of correcting one search or using glob.

## How they fixed it

- **Rewrote instructions to start from the diff and ask specific targeted questions.** — The agent narrowed with grep and glob, then read focused ranges with view. Trade-off: Instructions must be tuned per product workflow, not shared blindly.
- **Defined recovery steps for failed grep and wrong paths.** — One corrected search or glob replaced guessing and broad reading. Trade-off: Requires explicit guidance for common failure modes.
- **Used internal benchmarks to inspect tool traces, not only final scores.** — Traces revealed browsing behavior behind the cost and quality regression. Trade-off: Requires benchmark infrastructure that records investigation paths.

## Measured outcomes and stack

- **Average review cost**: Higher after shared tool migration → Roughly 20% lower *(first-hand)*
- **Review quality**: Fewer useful comments after migration → Same review quality as before *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Copilot CLI harness, grep, glob, view | enterprise=GitHub pull requests

## Playbook steps

- Benchmark the agent before and after a tool change.
- Inspect tool traces to see search width and context growth.
- Anchor instructions to the diff and a specific review question.
- Require targeted questions before reading code ranges.
- Define one-step recovery for failed searches and wrong paths.
- Test the same instructions separately for each product workflow.
- **Trap / anti-pattern:** Assume better tools guarantee better agent performance.
- **Trap / anti-pattern:** Let the agent browse the repository before it knows what to look for.
- **Trap / anti-pattern:** Carry broad tool outputs forward without narrowing the question.
- **Trap / anti-pattern:** Apply diff-anchored review instructions to broad interactive coding tasks.
- **Ask on scoping call:** What anchor defines the task, such as a diff or a user request?
- **Ask on scoping call:** What targeted questions should the agent ask first?
- **Ask on scoping call:** What is the smallest code range that answers each question?
- **Ask on scoping call:** How should the agent recover from a failed search or wrong path?

## Key takeaways

- Workflow-specific instructions matter more than raw tool power.

- Trace inspection reveals behavior that final scores hide.

- Shared tools need product-specific instructions and benchmarks.

## Evidence

**T2** — First-hand GitHub engineering blog post by Napalys Klicius with internal benchmark results.

## Source

[Napalys Klicius](https://github.blog/ai-and-ml/github-copilot/better-tools-made-copilot-code-review-worse-heres-how-we-actually-improved-it/) · GitHub · 2026-07-10
