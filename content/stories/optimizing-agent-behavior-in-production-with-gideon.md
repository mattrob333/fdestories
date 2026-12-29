---
id: "optimizing-agent-behavior-in-production-with-gideon"
title: "Optimizing Agent Behavior in Production with Gideon Mendels"
author: "Gideon Mendels"
organization: "Software Engineering Daily"
date: "2026-02-17"
url: "https://exa.ai/library/podcast/07kcpqlzvq9/episode/179852gbxrt"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "production-monitoring-drift"]
software_types: ["llm-evaluation-harness", "agentic-workflow"]
platforms_used: ["openai", "langchain", "dspy", "shopify"]
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "LLM agents are non-deterministic. Teams cannot test changes or reason about failures with traditional software practices alone. Comet launched OPIC in September 2024 to add evaluation, optimization, and observability for LLM agents."
key_takeaways: ["Treat prompts, tools, and workflows as optimizable components.", "Build evals from real reported failures.", "Use traces to separate retrieval failures from model failures."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, co-founder and CEO of Comet, speaking first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected manual trace inspection and prompt edits to fix agent failures. In practice, failures need a growing eval suite and trace breakdown by step, tool call, and LLM call to pinpoint the cause."
---

## Context

LLM agents are non-deterministic. Teams cannot test changes or reason about failures with traditional software practices alone. Comet launched OPIC in September 2024 to add evaluation, optimization, and observability for LLM agents.



- **Other tools mentioned:** Comet, OPIC

## What went wrong

- **Non-deterministic models make testing changes and reasoning about failures difficult.** — *Root cause:* Agent behavior depends on prompts, tools, and workflows that change together.
- **Teams fix failures by editing prompts without building a reusable test.** — *Root cause:* No workflow converts a reported bad answer into an eval sample with assertions.

## How to respond

- **Convert a reported failure into a test sample with input, expected output, and assertion.** — The next iteration runs the eval suite automatically when the model, prompt, or tool calls change. Trade-off: Requires capturing context such as location and tenure for the case.
- **Use a trace view to inspect every step, tool call, LLM call, and function call.** — Teams can see whether retrieval returned bad data or the LLM gave a wrong answer from good data. Trade-off: Manual inspection is still needed today.

## Measured outcomes and stack

- **Engineers using Comet products**: roughly 150,000 *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=OPIC evaluation and optimization | enterprise=n/a

## Playbook steps

- Record a production failure with its input and context.
- Write the expected answer or assertion in free text.
- Add the case to an eval suite.
- Run the suite automatically on every model, prompt, or tool change.
- Inspect the trace to locate the failing step.
- **Trap / anti-pattern:** Fixing a bad answer by editing the system prompt only.
- **Trap / anti-pattern:** Debugging only at the top-level eval result without stepping through the trace.
- **Ask on scoping call:** Which production failures should become eval samples first?
- **Ask on scoping call:** What context must be captured with each failure case?
- **Ask on scoping call:** Should the eval workflow be UI-first or terminal-first?

## Key takeaways

- Treat prompts, tools, and workflows as optimizable components.

- Build evals from real reported failures.

- Use traces to separate retrieval failures from model failures.

## Evidence

**T3** — Named podcast guest, co-founder and CEO of Comet, speaking first-hand.

## Source

[Gideon Mendels](https://exa.ai/library/podcast/07kcpqlzvq9/episode/179852gbxrt) · Software Engineering Daily · 2026-02-17
