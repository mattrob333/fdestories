---
id: "optimizing-agent-reliability-and-tool-calling-efficiency"
title: "Using a Liberty file verifier to improve a chip characterization agent"
author: "Joshua Mabry, Chris Wing, Niranjan Sitapure, Kenton DeLathouwer, Ming Ming Zhang"
organization: "NVIDIA"
date: "2026-10-14"
url: "https://developer.nvidia.com/blog/optimizing-agent-reliability-and-tool-calling-efficiency-for-chip-design-using-nvidia-nemo-gym/"
source_type: "case-study"
industries: ["manufacturing"]
problem_types: ["evaluation-measurement", "hallucination-reliability", "workflow-orchestration", "latency-cost"]
software_types: ["agentic-workflow", "code-engineering-ai", "llm-evaluation-harness"]
platforms_used: ["mcp"]
engagement_phases: ["evaluation-hardening", "prototype-poc"]
summary: "Siemens EDA's chip characterization agent produced plausible but faulty Liberty files that intermediate checks missed. A final-artifact verifier guided skill and tool description changes, raising the benchmark score from about 55% to about 95%."
key_takeaways: ["Grade the final artifact, since intermediate checks missed missing cells and wrong thresholds.", "Give zero reward when any integrity gate fails.", "Use verifier diagnostics to rewrite ambiguous skills and tool descriptions."]
evidence_tier: "T3"
evidence_note: "A vendor blog by NVIDIA about work with Siemens EDA on a representative benchmark. The scores are not production defect rates."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Standard-cell characterization produces timing, power and noise models and must be redone when a foundry updates a process design kit. The Solido Characterization Suite agent orchestrates tools through Siemens Fuse EDA AI Agent, which exposes MCP servers and skills. Its work spans setup, SPICE simulation, distributed compute, Liberty generation, debugging and validation.

## What went wrong

Errors often produced plausible outputs instead of clean failures, leaving incorrect thresholds, missing corners or incomplete cells hidden. Because the stages depend on each other, an early setup mistake could propagate into the final library. End-to-end evaluation exposed missing cells and operating conditions, wrong slew thresholds and timing or power values outside tolerance.

## How they fixed it

The team used NVIDIA NeMo Gym to run versioned tasks from a clean state and record traces and tool actions. A domain verifier checked coverage, validity, relative validation, accuracy and integrity of the final Liberty files, assigning zero reward if any gate failed. Engineers inspected trajectories, refined skills and MCP tool descriptions, and repeated the same tasks, with a coding agent driving the loop and a human reviewing. The composite score rose from about 55% to about 95%, agent turns fell from 155 to 53 and output tokens from about 81K to 29K.

## Key takeaways

- Grade the final artifact, since intermediate checks missed missing cells and wrong thresholds.
- Give zero reward when any integrity gate fails.
- Use verifier diagnostics to rewrite ambiguous skills and tool descriptions.

## Evidence

**T3** — A vendor blog by NVIDIA about work with Siemens EDA on a representative benchmark. The scores are not production defect rates.

## Source

[Joshua Mabry, Chris Wing, Niranjan Sitapure, Kenton DeLathouwer, Ming Ming Zhang](https://developer.nvidia.com/blog/optimizing-agent-reliability-and-tool-calling-efficiency-for-chip-design-using-nvidia-nemo-gym/) · NVIDIA · 2026-10-14
