---
id: "show-hn-forge-guardrails-take-an-8b-model-from-53-to-99"
title: "Forge gave local agents a way to retry empty tool results"
author: "Antoine Zambelli"
organization: "Forge"
date: "2026-05-19"
url: "https://github.com/antoinezambelli/forge"
source_type: "war-story"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "workflow-orchestration"]
software_types: ["agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["ollama"]
engagement_phases: ["prototype-poc", "evaluation-hardening"]
summary: "Antoine Zambelli found that a successful tool call could leave a local agent without usable data. Forge distinguishes an empty lookup from a resolved step."
key_takeaways: ["Test empty results separately from tool execution failures.", "Record the backend and calling mode alongside the model weights in comparisons."]
evidence_tier: "T2"
evidence_note: "Zambelli reports results from 18 scenarios and 97 model and backend configurations. The reported paper results predate the harder suite introduced in version 0.6.0."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Zambelli wanted to run several persistent agents on consumer hardware without paying for hosted models. A local model could complete many individual steps correctly and still fail a substantial share of longer tasks. To understand where reliability broke down, he tested combinations of models and serving backends across repeated scenarios.

## What went wrong

An empty lookup counted as a completed step because the tool returned a value. Later steps then operated on missing information. The serving configuration also changed results dramatically. With the same Mistral-Nemo 12B weights, Zambelli reports 7% accuracy with native function calling on llama-server and 83% in prompt mode on Llamafile.

## How they fixed it

Forge introduced ToolResolutionError so the model could recognize an unresolved lookup and retry. Zambelli built an evaluation harness with independently switchable safeguards. Removing retry prompts or error recovery caused the largest reported losses. He also derived a context budget from available GPU memory to reduce the risk of slow CPU fallback.

## Key takeaways

- Test empty results separately from tool execution failures.
- Record the backend and calling mode alongside the model weights in comparisons.

## Evidence

**T2** Zambelli reports results from 18 scenarios and 97 model and backend configurations. The reported paper results predate the harder suite introduced in version 0.6.0.

## Source

[Antoine Zambelli](https://github.com/antoinezambelli/forge) · Forge · 2026-05-19
