---
id: "slack-internal-ai-tools-for-engineers-escalation-bot"
title: "Slack internal AI tools for engineers: escalation bot, search assistant, and unified LLM platform"
author: "Anirudh Janga"
organization: "Slack"
date: "2024-11-08"
url: "https://slack.engineering/empowering-engineers-with-ai/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "data-quality-silos", "security-compliance-rbac", "user-adoption-change-mgmt", "workflow-orchestration"]
software_types: ["copilot-assistant", "rag-enterprise-search", "code-engineering-ai", "itsm-case-resolution"]
platforms_used: ["slack", "aws-bedrock", "salesforce"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Slack built AI tools for internal engineers. A Slack bot classifies escalation posts and answers from internal knowledge. Slack also built a Slack assistant, a web app, and a unified LLM platform. The tools use Amazon Bedrock Knowledge Bases for retrieval."
key_takeaways: ["Slack used classification plus retrieval to reduce escalation load.", "Per-channel tuning was required to limit hallucinations.", "Engineers preferred IDE access, but Slack and web tools still drove most LLM traffic.", "A unified approved LLM platform supported multiple internal tools."]
evidence_tier: "T2"
evidence_note: "Named Slack engineers describe first-hand internal tools and measured usage."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Slack expected generative AI to help developers across many surfaces. In practice, IDE preference was high, while the escalation bot and search tools needed per-channel tuning to limit hallucinations."
---

## Context

Slack built AI tools for internal engineers. A Slack bot classifies escalation posts and answers from internal knowledge. Slack also built a Slack assistant, a web app, and a unified LLM platform. The tools use Amazon Bedrock Knowledge Bases for retrieval.

## What went wrong

- **On-call load from escalation channels used as ticketing.** — *Root cause:* Engineers posted requests in Slack channels and on-call engineers handled them manually.
- **Hallucinations in channel-specific answers.** — *Root cause:* Different teams and channels need different prompts, filters, and similarity thresholds.
- **Context switching to find information across Slack, IDE, browser, and terminal.** — *Root cause:* Knowledge was spread across internal and external sources and platforms.

## How they fixed it

- **Built a Slack bot with emoji-trigger and active monitoring modes.** — The bot classified posts into six categories and answered when appropriate. Trade-off: Active monitoring can intervene when it detects a topic it can assist with.
- **Used Bedrock Knowledge Bases to vectorize documentation, channel history, and canvases.** — It streamlined scaling and maintenance of vector stores and indexes. Trade-off: Managed service handles infrastructure but limits custom control.
- **Allowed per-channel configuration of prompts, response length, document filters, and similarity thresholds.** — Configurations helped minimize hallucinations in respective channels. Trade-off: Each channel needs its own tuning.
- **Built a unified LLM platform with multiple approved LLMs and defined input/output schema.** — It gave teams a common way to embed AI in internal tools. Trade-off: Teams must route traffic through approved infrastructure.

## Measured outcomes and stack

- **Developer time saved yearly across AI tools**: 10,000+ hours *(first-hand)*
- **Escalation bot five-star interaction rate**: 30% *(first-hand)*
- **Channels with escalation bot enabled**: 25+ *(first-hand)*
- **Engineering time saved by escalation bot in year**: 3,000+ hours *(first-hand)*
- **Engineers preferring IDE for generative AI**: 65% *(first-hand)*
- **Monthly chat-turns and positive satisfaction for Slack assistant and web app**: 4,000+ monthly chat-turns; 70%+ positive satisfaction *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Amazon Bedrock Knowledge Bases, LLM classification with example prompts, Slack message search API, Slack canvas search API | enterprise=Slack channels, internal technical documentation

## Playbook steps

- Classify channel posts into fixed categories with examples in the prompt.
- Import channel documentation, message history, and canvases into a vector store.
- Set per-channel prompts, filters, response length, and similarity thresholds.
- Route all AI traffic through an approved unified LLM platform.
- Measure star ratings, chat-turns, satisfaction, and estimated hours saved.
- **Trap / anti-pattern:** Use one prompt and threshold for all teams and channels.
- **Trap / anti-pattern:** Answer escalation posts without classification or similarity checks.
- **Trap / anti-pattern:** Let teams bypass approved LLM infrastructure for security and compliance.
- **Ask on scoping call:** Which channels or workflows create the most on-call load?
- **Ask on scoping call:** Which internal sources should retrieval use for each channel?
- **Ask on scoping call:** What similarity threshold prevents low-confidence answers?
- **Ask on scoping call:** Which approved LLMs should the unified platform expose?

## Key takeaways

- Slack used classification plus retrieval to reduce escalation load.

- Per-channel tuning was required to limit hallucinations.

- Engineers preferred IDE access, but Slack and web tools still drove most LLM traffic.

- A unified approved LLM platform supported multiple internal tools.

## Evidence

**T2** — Named Slack engineers describe first-hand internal tools and measured usage.

## Source

[Anirudh Janga](https://slack.engineering/empowering-engineers-with-ai/) · Slack · 2024-11-08
