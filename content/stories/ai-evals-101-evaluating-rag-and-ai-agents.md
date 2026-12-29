---
id: "ai-evals-101-evaluating-rag-and-ai-agents"
title: "AI Evals 101: Evaluating RAG and AI Agents"
author: "Analytics Vidhya"
organization: "Analytics Vidhya"
date: "unknown"
url: "https://www.youtube.com/watch?v=1Ny2ZVfkGrI"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "hallucination-reliability"]
software_types: ["llm-evaluation-harness", "rag-enterprise-search", "agentic-workflow"]
platforms_used: ["langgraph", "claude-code", "langsmith", "anthropic-claude"]
engagement_phases: ["evaluation-hardening", "prototype-poc"]
summary: "The talk explains why RAG and agent evals fail when teams rely only on final answers or black-box libraries. It recommends deterministic checks first, then LLM judges with clear rubrics and binary labels. It also shows a graph-based, depth-first eval flow that stops early on failures such as refusals or missing citations."
key_takeaways: ["Correct final answers can hide hallucinations and wasted tool calls.", "Deterministic checks should run before LLM judges.", "Binary pass/fail labels with clear rubrics beat vague confidence scores.", "Claim-level checks expose RAG hallucinations better than whole-answer scores.", "Early-exit graph checks save judge calls on obvious failures."]
evidence_tier: "T4"
evidence_note: "Vendor channel talk based on speaker personal experience, no named independent validation."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected off-the-shelf eval libraries and final-answer scores to show system quality. In practice, correct answers could hide hallucinations, failed tool calls, and retries."
---

## Context

The talk explains why RAG and agent evals fail when teams rely only on final answers or black-box libraries. It recommends deterministic checks first, then LLM judges with clear rubrics and binary labels. It also shows a graph-based, depth-first eval flow that stops early on failures such as refusals or missing citations.



- **Other tools mentioned:** Ragas, DeepEval, Langfuse

## What went wrong

- **Off-the-shelf eval libraries gave misleading scores.** — *Root cause:* Libraries act as black boxes and teams did not inspect how scores were produced.
- **Final-answer checks hid RAG hallucinations and agent inefficiencies.** — *Root cause:* Evaluation looked only at the output, not retrieval, tool calls, or trajectories.
- **LLM judges were unreliable and hard to define.** — *Root cause:* Judges tried to score many things at once and used undefined 0 to 100 confidence scores.
- **Reliable ground truth was costly to create.** — *Root cause:* LLM systems do not have simple large test sets like traditional machine learning tasks.

## How to respond

- **Start with about 30 eval cases: 70% common usage and 30% edge cases.** — It gives a practical mix of normal and complex cases for the first loop. Trade-off: Small set may miss rare failures until expanded.
- **Use deterministic code for labels, tool calls, trajectories, and retrieval quality.** — Results stay the same across runs. Trade-off: Deterministic checks cannot judge complex response quality.
- **Use LLM judges only for complex checks such as SQL quality, goal achievement, and final response quality.** — It reserves judges for tasks code cannot judge reliably. Trade-off: Judges still need rubrics and human review for borderline cases.
- **Evaluate one clearly defined metric at a time with binary or categorical pass/fail labels.** — Pass and fail rates across test cases are easier to define and compare. Trade-off: Less granular than numeric scores.
- **Break RAG answers into claims and check each claim against reference context or expected answer.** — A failed claim exposes hallucination that a whole-answer score can hide. Trade-off: Requires claim extraction and storage of flagged issues.
- **Run deterministic checks before LLM judge checks in a depth-first graph and exit on failure.** — Cases such as no answer or no citation fail fast without judge cost. Trade-off: Graph design adds build effort.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=LangGraph, Custom graph with three node functions | enterprise=n/a

## Playbook steps

- Define what success means for the RAG or agent system.
- Build relevant metrics instead of using only default off-the-shelf metrics.
- Create about 30 eval cases with 70% common patterns and 30% edge cases.
- Run cases through the actual system and capture runs.
- Apply deterministic checks first for retrieval, tool calls, and trajectories.
- Apply LLM judges with one metric, clear rubrics, and binary labels for complex checks.
- **Trap / anti-pattern:** Do not rely blindly on off-the-shelf eval libraries.
- **Trap / anti-pattern:** Do not judge only the final answer.
- **Trap / anti-pattern:** Do not use undefined 0 to 100 confidence scores from LLM judges.
- **Trap / anti-pattern:** Do not put many metrics into one judge prompt.
- **Trap / anti-pattern:** Do not use LLM judges for checks deterministic code can perform.
- **Ask on scoping call:** What does success look like for this RAG or agent system?
- **Ask on scoping call:** Which metrics will prove retrieval, tool use, and answer quality?
- **Ask on scoping call:** What are the common usage patterns and edge cases?
- **Ask on scoping call:** What ground truth or reference answers exist?
- **Ask on scoping call:** Which checks can run with deterministic code?

## Key takeaways

- Correct final answers can hide hallucinations and wasted tool calls.

- Deterministic checks should run before LLM judges.

- Binary pass/fail labels with clear rubrics beat vague confidence scores.

- Claim-level checks expose RAG hallucinations better than whole-answer scores.

- Early-exit graph checks save judge calls on obvious failures.

## Evidence

**T4** — Vendor channel talk based on speaker personal experience, no named independent validation.

## Source

[Analytics Vidhya](https://www.youtube.com/watch?v=1Ny2ZVfkGrI) · Analytics Vidhya · unknown
