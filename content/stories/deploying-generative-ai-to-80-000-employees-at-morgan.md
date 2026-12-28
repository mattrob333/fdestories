---
id: "deploying-generative-ai-to-80-000-employees-at-morgan"
title: "Deploying Generative AI to 80,000 Employees at Morgan Stanley"
author: "Jeff McMillan"
organization: "Morgan Stanley"
date: "2026-04-23"
url: "https://exa.ai/library/podcast/q3qw55qljkg/episode/qn7yth40kyp"
source_type: "interview-podcast"
industries: ["financial-services"]
problem_types: ["data-quality-silos", "security-compliance-rbac", "hallucination-reliability", "evaluation-measurement", "agent-excessive-agency"]
software_types: ["agentic-workflow", "rag-enterprise-search", "copilot-assistant"]
platforms_used: ["openai", "databricks-lakehouse", "snowflake", "anthropic-claude", "microsoft-sharepoint"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Jeff McMillan describes Morgan Stanley's move from traditional machine learning to large language models. He argues model choice is not the main differentiator. He says architecture, data layers, semantic layers, and guardrails matter more at scale."
key_takeaways: ["Architecture matters more than model selection at enterprise scale.", "Shared data and semantic infrastructure enables many agents.", "Evaluation must include business users, not only engineers.", "Human accountability remains required for low-tolerance work."]
evidence_tier: "T3"
evidence_note: "Named former Morgan Stanley AI leader speaking as podcast guest; claims are first-hand but not independently verified."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected business users could safely build AI tools on their own enthusiasm. In reality, users often did not know prompt injection, entitlements, or context limits, so governance and human accountability remained required."
---

## Context

Jeff McMillan describes Morgan Stanley's move from traditional machine learning to large language models. He argues model choice is not the main differentiator. He says architecture, data layers, semantic layers, and guardrails matter more at scale.

## What went wrong

- **Business users lacked knowledge of prompt injection, entitlements, and context limits.** — *Root cause:* Enthusiasm for tools outpaced security and platform knowledge.
- **LLM agents fill underspecified problem definitions with assumptions and still return an answer.** — *Root cause:* Problem definitions were underspecified and agents are autonomous.
- **Low-tolerance applications cannot rely on autonomous agents without supervision.** — *Root cause:* Technology is not good enough to run without human supervision.
- **Counterparty risk identification suffered from data quality problems.** — *Root cause:* Data quality problems in source data.

## How to respond

- **Define three routes for AI work: business-led, shared, and technology-team-led enterprise platforms.** — Matches build ownership to risk and scope. Trade-off: Requires conscious routing decisions as work shifts over time.
- **Build shared infrastructure with data layer, semantic layer, knowledge graphs, and RAG instead of many standalone apps.** — Infrastructure designed properly can support many more agents later. Trade-off: Upfront platform investment before many agents can run.
- **Use robust evaluation frameworks with engineers and business people testing corner cases.** — Corner cases are what kill agent reliability. Trade-off: Adds testing effort before release.
- **Keep a human accountable for agent behavior in high-stakes workflows.** — A named human can control and explain agent actions. Trade-off: Slower than fully autonomous operation.

## Measured outcomes and stack

- **Stack:** models=OpenAI models | orchestration/RAG=semantic layer, knowledge graphs, RAG | enterprise=Databricks, Snowflake

## Playbook steps

- Route work by scope: business-led for narrow tools, technology-led for enterprise platforms.
- Build the data layer first, then add a semantic layer with knowledge graphs and RAG.
- Test corner cases with both engineers and business users before rollout.
- Add guardrails and human accountability for low-tolerance applications.
- Design infrastructure for scale beyond the first few agents.
- **Trap / anti-pattern:** Letting business users ship tools without prompt injection and entitlement controls.
- **Trap / anti-pattern:** Treating model choice as the main differentiator.
- **Trap / anti-pattern:** Building many standalone apps instead of shared infrastructure.
- **Trap / anti-pattern:** Assuming agents can run unsupervised in low-tolerance applications.
- **Trap / anti-pattern:** Accepting answers when problem definitions are underspecified.
- **Ask on scoping call:** Is this a narrow business tool or an enterprise-wide platform?
- **Ask on scoping call:** Who owns entitlements and prompt injection controls?
- **Ask on scoping call:** What corner cases must evaluation cover?
- **Ask on scoping call:** Who is accountable when the agent acts incorrectly?
- **Ask on scoping call:** What data and semantic layer will the agent use?

## Key takeaways

- Architecture matters more than model selection at enterprise scale.

- Shared data and semantic infrastructure enables many agents.

- Evaluation must include business users, not only engineers.

- Human accountability remains required for low-tolerance work.

## Evidence

**T3** — Named former Morgan Stanley AI leader speaking as podcast guest; claims are first-hand but not independently verified.

## Source

[Jeff McMillan](https://exa.ai/library/podcast/q3qw55qljkg/episode/qn7yth40kyp) · Morgan Stanley · 2026-04-23 · Transcript via Exa Podcast Library
