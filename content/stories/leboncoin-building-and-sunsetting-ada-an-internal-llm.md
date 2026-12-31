---
id: "leboncoin-building-and-sunsetting-ada-an-internal-llm"
title: "Why Leboncoin moved from self-hosted models and retired Ada"
author: "ZenML Engineering"
organization: "ZenML"
date: "unknown"
url: "https://www.zenml.io/llmops-database/building-and-sunsetting-ada-an-internal-llm-powered-chatbot-assistant"
source_type: "case-study"
industries: ["retail-ecommerce"]
problem_types: ["latency-cost", "security-compliance-rbac"]
software_types: ["rag-enterprise-search", "copilot-assistant"]
platforms_used: ["anthropic-claude", "aws-bedrock", "confluence", "postgres", "openai"]
engagement_phases: ["prototype-poc", "production-rollout"]
summary: "Leboncoin moved Ada from a self-hosting experiment to managed Claude and built assistants around different knowledge sources. It later replaced Ada with ChatGPT Enterprise with EU data residency."
key_takeaways: ["Benchmark self-hosting against managed inference with actual load and quality requirements.", "Check that the chosen deployment meets data residency requirements."]
evidence_tier: "T5"
evidence_note: "ZenML provides a secondary account of Leboncoin's technical choices and retirement of Ada. The excerpt does not quantify post-migration savings."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Leboncoin started Ada in late 2023 as a private internal assistant. The project gave employees access to generative AI while keeping sensitive work out of public services. The team used it to learn how to deploy models and later connected specialized assistants to internal information sources.

## What went wrong

In its initial evaluation, self-hosted Llama 2 was complex to deploy and scale and performed worse conversationally than Claude 2 on Amazon Bedrock. The self-hosted option also cost more despite steps to reduce compute usage. The early managed deployment avoided storing conversations, which made investigating user-reported issues more difficult.

## How they fixed it

Leboncoin chose managed Claude after evaluating quality, cost, and data handling. It then used different retrieval methods according to the source. Confluence content used embeddings and reranking, Backstage reused the existing lexical index, and smaller corpora fit directly in context. ZenML reports that in early 2025 Leboncoin retired Ada in favor of ChatGPT Enterprise with EU data residency, reducing the internal operational work.

## Key takeaways

- Benchmark self-hosting against managed inference with actual load and quality requirements.
- Check that the chosen deployment meets data residency requirements.

## Evidence

**T5**. ZenML provides a secondary account of Leboncoin's technical choices and retirement of Ada. The excerpt does not quantify post-migration savings.

## Source

[ZenML Engineering](https://www.zenml.io/llmops-database/building-and-sunsetting-ada-an-internal-llm-powered-chatbot-assistant) · ZenML · unknown
