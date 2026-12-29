---
id: "hands-on-evals-for-agentic-applications"
title: "Hands-On Evals for Agentic Applications"
author: "Laurie Voss"
organization: "AI Engineer"
date: "unknown"
url: "https://www.youtube.com/watch?v=Xfl50508LZM"
source_type: "playbook"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "hallucination-reliability", "llm-as-judge-bias"]
software_types: ["agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["anthropic-claude", "openai", "claude-code", "langchain", "llamaindex", "google-gemini", "kubernetes"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "The workshop teaches teams to evaluate agents with tracing before writing evals. It covers code evals, built-in evals, and LLM judges. It also covers meta-evaluation and turning capability evals into regression evals."
key_takeaways: ["Agents need layered evals because failures cascade across tool calls.", "Trace review should drive eval design.", "Code evals handle deterministic checks cheaply.", "LLM judges handle semantic checks but need validation."]
evidence_tier: "T2"
evidence_note: "Named first-hand presenter from Arize AI delivering a hands-on workshop."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected a few manual queries to show if an agent works. In reality, agents take many paths and early tool errors cascade, so manual checks miss failures."
---

## Context

The workshop teaches teams to evaluate agents with tracing before writing evals. It covers code evals, built-in evals, and LLM judges. It also covers meta-evaluation and turning capability evals into regression evals.



- **Other tools mentioned:** Arize AI, Claude Agent SDK

## What went wrong

- **Manual query checks miss agent failures.** — *Root cause:* Agents take variable paths and early missteps cascade through tool calls.
- **LLM judges can be wrong.** — *Root cause:* Judges are non-deterministic and may miss subtle hallucinations.
- **Built-in evals do not cover all failure modes.** — *Root cause:* Some checks require custom evals such as faithfulness to source material.

## How to respond

- **Set up tracing first and read traces to categorize failures before writing evals.** — Teams measure observed failures instead of guessing what to test. Trade-off: Requires manual trace review before automation.
- **Layer code evals, LLM judges, and human review.** — Each layer catches failures the other layers miss. Trade-off: Human review cannot scale to every trace.
- **Use code evals for deterministic checks and LLM judges for semantic checks.** — Each method matches the type of check it can verify reliably. Trade-off: LLM judges add cost and non-determinism.
- **Meta-evaluate judges and convert passed capability evals into regression evals.** — Teams verify judge quality and protect prior capabilities. Trade-off: Requires maintaining a growing eval suite.

## Measured outcomes and stack

- **Stack:** models=Claude | orchestration/RAG=Claude Agent SDK, Tracing | enterprise=n/a

## Playbook steps

- Build tracing to capture raw agent data.
- Read traces and categorize failures.
- Define what to measure before writing evals.
- Write deterministic code evals for format and required fields.
- Add LLM judge evals for correctness and faithfulness.
- Test judges with meta-evaluation.
- **Trap / anti-pattern:** Testing agents by running a few queries and checking if output looks right.
- **Trap / anti-pattern:** Writing evals before reading traces.
- **Trap / anti-pattern:** Relying on a single eval method.
- **Trap / anti-pattern:** Trusting LLM judges without meta-evaluation.
- **Ask on scoping call:** Which tool calls and parameters must the agent get right?
- **Ask on scoping call:** Which failures are deterministic and which need semantic judgment?
- **Ask on scoping call:** What source material must outputs stay faithful to?
- **Ask on scoping call:** How will judges be validated against human review?

## Key takeaways

- Agents need layered evals because failures cascade across tool calls.

- Trace review should drive eval design.

- Code evals handle deterministic checks cheaply.

- LLM judges handle semantic checks but need validation.

## Evidence

**T2** — Named first-hand presenter from Arize AI delivering a hands-on workshop.

## Source

[Laurie Voss](https://www.youtube.com/watch?v=Xfl50508LZM) · AI Engineer · unknown
