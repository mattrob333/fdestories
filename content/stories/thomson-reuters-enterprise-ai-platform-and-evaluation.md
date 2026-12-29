---
id: "thomson-reuters-enterprise-ai-platform-and-evaluation"
title: "Thomson Reuters enterprise AI platform and evaluation framework"
author: "Laura Skylaki"
organization: "The AWS Developers Podcast / Thomson Reuters"
date: "2026-07-22"
url: "https://exa.ai/library/podcast/bf14mqxf2th/episode/bt4n2r3hdfm"
source_type: "interview-podcast"
industries: ["legal"]
problem_types: ["evaluation-measurement", "user-adoption-change-mgmt", "stakeholder-alignment", "handoff-maintainability"]
software_types: ["agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["servicenow", "github", "microsoft-sharepoint", "openai", "mcp", "aws-bedrock", "braintrust"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Laura Skylaki leads the enterprise AI platform at Thomson Reuters. The platform serves business users, builders, and platform engineers. It provides governed access, build tools, and evaluation support so teams focus on logic and performance, not plumbing."
key_takeaways: ["Platform maturity includes evaluation, not only model access.", "Discoverability prevents duplicate builds.", "Trace analysis gives the most useful signal for agent improvement."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, VP of AI Engineering at Thomson Reuters, speaking first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected adoption to require evangelizing AI use. In reality, employees already saw benefit, and the next need was understanding evaluations."
---

## Context

Laura Skylaki leads the enterprise AI platform at Thomson Reuters. The platform serves business users, builders, and platform engineers. It provides governed access, build tools, and evaluation support so teams focus on logic and performance, not plumbing.

## What went wrong

- **Teams rebuilt working capabilities instead of reusing them.** — *Root cause:* Low discoverability and sharing of what colleagues had built.
- **Moving prototypes to production required more than frameworks.** — *Root cause:* Teams needed enablement and a governed path, not only tools.
- **Evaluation quality was unclear for agent outputs.** — *Root cause:* Teams needed SME-curated benchmarks, manual review, LLM judges, and trace analysis.

## How to respond

- **Built a platform with access, build, and evaluation pillars for three user personas.** — Users could access off-the-shelf capabilities or build with no-code, low-code, or high-code options. Trade-off: Platform team must maintain governance abstractions and infrastructure extensions.
- **Added human-in-the-loop interfaces for SMEs to create and curate benchmark datasets.** — Benchmarks reflected domain expertise and grounded evaluation. Trade-off: Requires SME time for curation and manual ranking.
- **Used LLM judges plus trace and trajectory analysis to inspect agent behavior.** — Traces showed how the agent reached an answer, not only the final answer. Trade-off: Judges need checks for grounding, style, grammar, length, and latency.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=No-code chain builder, SDKs for building agents, Human-in-the-loop evaluation interfaces, LLM judges | enterprise=ServiceNow, GitHub, SharePoint

## Playbook steps

- Define personas: business users, builders, and platform engineers.
- Provide governed access to existing enterprise systems and AI capabilities.
- Offer no-code, low-code, and high-code build paths.
- Create SME-curated benchmark datasets for evaluation.
- Combine manual review, LLM judges, and trace analysis.
- Drive discoverability so teams reuse working capabilities.
- **Trap / anti-pattern:** Letting teams default to personal tools such as ChatGPT outside governance.
- **Trap / anti-pattern:** Treating a platform as mature when evaluation and enablement are missing.
- **Trap / anti-pattern:** Judging agents only on final answers without inspecting traces.
- **Ask on scoping call:** Which user personas need access, build, or platform control?
- **Ask on scoping call:** Which enterprise systems must agents access under governance?
- **Ask on scoping call:** Who will curate evaluation benchmarks and review failures?
- **Ask on scoping call:** What checks define a good answer for this domain?

## Key takeaways

- Platform maturity includes evaluation, not only model access.

- Discoverability prevents duplicate builds.

- Trace analysis gives the most useful signal for agent improvement.

## Evidence

**T3** — Named podcast guest, VP of AI Engineering at Thomson Reuters, speaking first-hand.

## Source

[Laura Skylaki](https://exa.ai/library/podcast/bf14mqxf2th/episode/bt4n2r3hdfm) · The AWS Developers Podcast / Thomson Reuters · 2026-07-22
