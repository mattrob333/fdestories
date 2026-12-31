---
id: "fast-memory-slow-weights-how-a-production-agent-system"
title: "ScalablyAI rejected two adapters that improved recovery but may have hurt clean decisions"
author: "ScalablyAI Engineering"
organization: "ScalablyAI"
date: "2026-09-20"
url: "https://huggingface.co/blog/pavle-scalably/fast-memory-slow-weights"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "model-capability-gaps", "production-monitoring-drift"]
software_types: ["agentic-workflow", "fine-tuning-mlops", "llm-evaluation-harness"]
platforms_used: ["vllm"]
engagement_phases: ["evaluation-hardening", "handoff-maintenance"]
summary: "ScalablyAI trained two LoRA adapters from production agent traces. One improved recovery from failed tool calls but moved clean decisions past a preset limit, so neither was deployed and learning stayed mainly in memory, tools and evaluators."
key_takeaways: ["Write the rejection gate before training, including a floor for tasks you did not intend to change.", "An adapter cannot be partly unloaded, so a targeted gain and a side effect ship together.", "Put most corrections where they are cheap to undo, such as memory rules and tool guards."]
evidence_tier: "T2"
evidence_note: "First-party field report with frozen-suite figures. The authors describe the tests as exploratory and uncorrected, and the clean-task drop was not statistically separable from noise."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

ScalablyAI runs a multi-tenant agent platform with one isolated container per workspace per run across five hosts and 169 workspaces, using Qwen3.8-27B served on vLLM. From February to August 2026 the runtime left 4,471 main sessions, 3,623 subagent runs and 143,145 tool-use blocks, 8,300 of them explicit tool errors.

## What went wrong

In August 2026 the team trained two LoRA adapters for $53.88, using 423 records per arm from a pool of 14,907 decisions, then scored them on 60 training-sanity and 424 held-out decisions. The first adapter raised exact recovery from 31 to 38 of 73 and cut repeats of historically failed actions from 32 to 24 of 160. On 73 clean decisions it went from 49 to 45, about minus 5.5 points against a gate of no worse than minus 2. At that sample size the team could not tell a real loss from noise. The training set also contained no clean examples.

## How they fixed it

The team rejected both adapters and deployed nothing from that run. Its operating design sends a verified failure to four places: a memory rule read on the next turn, a tool guard or schema validator added through code review, a frozen case in the next evaluation suite and, if it recurs, a replay-proven training example. Memory is plain files per workspace, with provenance for each rule, a cap of 60 rules, retirement of superseded entries and scheduled consolidation. On September 20 there were 433 rules in force across 74 workspaces with rule files. Weight updates stay rare and gated, and the next curriculum is to include clean examples.

## Key takeaways

- Write the rejection gate before training, including a floor for tasks you did not intend to change.
- An adapter cannot be partly unloaded, so a targeted gain and a side effect ship together.
- Put most corrections where they are cheap to undo, such as memory rules and tool guards.

## Evidence

**T2**: First-party field report with frozen-suite figures. The authors describe the tests as exploratory and uncorrected, and the clean-task drop was not statistically separable from noise.

## Source

[ScalablyAI Engineering](https://huggingface.co/blog/pavle-scalably/fast-memory-slow-weights) · ScalablyAI · 2026-09-20
