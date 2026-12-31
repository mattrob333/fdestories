---
id: "simon-last-latent-space"
title: "Why Notion replaced its agent’s custom XML with Markdown"
author: "Latent Space"
organization: "Latent Space"
date: "2026-09-17"
url: "https://latent.space/wiki/simon-last-ab6453c4/"
source_type: "case-study"
industries: ["horizontal-enterprise"]
problem_types: ["model-capability-gaps", "workflow-orchestration"]
software_types: ["agentic-workflow", "copilot-assistant"]
platforms_used: ["notion-ai", "openai-gpt-4"]
engagement_phases: ["prototype-poc"]
summary: "Notion replaced a lossless XML representation of blocks with familiar Markdown and simplified database queries after early agents struggled with internal formats."
key_takeaways: ["Check how reliably a model edits blocks in each candidate representation.", "Include everyday tasks when testing the impact of specialized tools."]
evidence_tier: "T3"
evidence_note: "Latent Space marks this profile as AI-generated and awaiting human review. It summarizes interviews with Last and Sarah Sachs without supplying comparative accuracy measurements."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Simon Last described early experiments with background assistants after gaining access to GPT-4. Notion built its own tool-calling framework and tried fine-tuning models to work across multiple turns. A background assistant needed to keep working reliably even when nobody was present to steer it through each step.

## What went wrong

The formats that served engineers well proved awkward for the model. Custom XML could represent every detail of a Notion block, but the model had little familiarity with it. Database queries required complex JSON. As the tool collection grew, including every definition consumed more context and specialized tools sometimes interfered with ordinary tasks.

## How they fixed it

The team moved to a Notion-specific form of Markdown and accepted that a conversion might lose some details. It replaced the database query format with a syntax resembling SQL. Last also described work on letting agents discover relevant tools as needed. In the April interview, rollout of that version to Custom Agents was still pending.

## Key takeaways

- Check how reliably a model edits blocks in each candidate representation.
- Include everyday tasks when testing the impact of specialized tools.

## Evidence

**T3** Latent Space marks this profile as AI-generated and awaiting human review. It summarizes interviews with Last and Sarah Sachs without supplying comparative accuracy measurements.

## Source

[Latent Space](https://latent.space/wiki/simon-last-ab6453c4/) · Latent Space · 2026-09-17
