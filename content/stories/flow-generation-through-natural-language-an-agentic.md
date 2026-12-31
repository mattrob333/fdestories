---
id: "flow-generation-through-natural-language-an-agentic"
title: "Shopify taught its Flow agent to write Python"
author: "Ted Chaiwachirasak"
organization: "Shopify"
date: "2026-04-22"
url: "https://shopify.engineering/fine-tuning-agent-shopify-flow"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["model-capability-gaps", "evaluation-measurement"]
software_types: ["agentic-workflow", "fine-tuning-mlops"]
platforms_used: ["shopify"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Shopify changed the language its model generated while preserving the JSON format that the Flow backend executed."
key_takeaways: ["Test both directions of a format conversion on workflows merchants actually create.", "Keep tool names and their presentation order consistent between training and serving."]
evidence_tier: "T2"
evidence_note: "Shopify reports gains of 22 points in syntactic correctness and 13 points in semantic correctness with the same training data after switching representations."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Shopify fine-tuned Qwen3-32B to turn merchant requests into Flow automations. The backend already had a language for representing conditions and actions. Its nested JSON let the service parse, validate and execute a workflow. For the model, that same format made familiar programming tasks harder to express.

## What went wrong

The agent had to learn an unusual representation while deciding what the merchant wanted. Deeply nested conditions looked different from the programming examples common in pretraining. Even a function with identical behavior confused the model when its training name included a prefix that the serving environment omitted. Changing the order of available tools also reduced performance.

## How they fixed it

Shopify built a translator that could convert workflows in both directions. It turned existing JSON into Python for training and converted generated Python back into JSON for execution. The team continuously tested workflows merchants created through Sidekick by converting them to Python and back, checking for exact agreement before training. It also removed the training-only tool prefix to match inference.

## Key takeaways

- Test both directions of a format conversion on workflows merchants actually create.
- Keep tool names and their presentation order consistent between training and serving.

## Evidence

**T2** Shopify reports gains of 22 points in syntactic correctness and 13 points in semantic correctness with the same training data after switching representations.

## Source

[Ted Chaiwachirasak](https://shopify.engineering/fine-tuning-agent-shopify-flow) · Shopify · 2026-04-22
