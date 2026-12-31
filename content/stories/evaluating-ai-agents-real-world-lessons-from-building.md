---
id: "evaluating-ai-agents-real-world-lessons-from-building"
title: "Evaluating agents at Amazon by component as well as final output"
author: "Yunfei Bai, Allie Colin, Kashif Imran, Winnie Xiong"
organization: "Amazon"
date: "2026-02-18"
url: "https://aws.amazon.com/blogs/machine-learning/evaluating-ai-agents-real-world-lessons-from-building-agentic-systems-at-amazon/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "production-monitoring-drift", "workflow-orchestration"]
software_types: ["agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["aws-bedrock-agentcore", "aws-bedrock"]
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "Amazon teams found that scoring only final outputs did not explain why agents failed. They describe a trace-based workflow and metric library covering models, agent components and final task results, with monitoring and human audits."
key_takeaways: ["Score intent detection, tool use, memory and planning separately from the final answer.", "Test recovery from invalid tool calls, malformed parameters and authentication failures.", "Schedule human audits of sampled traces and evaluation results."]
evidence_tier: "T2"
evidence_note: "A first-party Amazon post describing its evaluation framework. It gives no outcome measurements in the reviewed text and promotes AWS services."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Amazon reports that thousands of agents have been built across its organizations since 2025. Agents pursue goals through multi-step reasoning, tool use and multi-turn interaction, so evaluation needs to cover tool selection, reasoning coherence, memory retrieval and task completion in production.

## What went wrong

Traditional language model evaluation treats an agent as a black box and judges the final outcome, which does not show why it failed. Builders had to combine several evaluation tools by hand, and framework-specific modules tied them to one framework. Production agents also need to detect and recover from poor planning, invalid tool invocations, malformed parameters, unexpected tool response formats, authentication failures and memory retrieval errors, and performance can decay over time.

## How they fixed it

The authors describe an automated workflow that takes offline or online execution traces, computes default and custom metrics, publishes results to S3 or a dashboard, and supports audits and degradation alerts. A metric library works across three layers: benchmarking foundation models, assessing components such as intent detection, memory, planning and tool use, and judging the final response, task completion, safety, cost and customer experience. It builds on Amazon Bedrock AgentCore evaluations with use-case metrics, and builders can add periodic human review of trace subsets.

## Key takeaways

- Score intent detection, tool use, memory and planning separately from the final answer.
- Test recovery from invalid tool calls, malformed parameters and authentication failures.
- Schedule human audits of sampled traces and evaluation results.

## Evidence

**T2** — A first-party Amazon post describing its evaluation framework. It gives no outcome measurements in the reviewed text and promotes AWS services.

## Source

[Yunfei Bai, Allie Colin, Kashif Imran, Winnie Xiong](https://aws.amazon.com/blogs/machine-learning/evaluating-ai-agents-real-world-lessons-from-building-agentic-systems-at-amazon/) · Amazon · 2026-02-18
