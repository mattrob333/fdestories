---
id: "stripe-payment-method-factory-reusable-agent-prompts"
title: "Stripe Payment Method Factory: Reusable Agent Prompts for Payment Integrations"
author: "About the authors"
organization: "Stripe"
date: "2026-09-30"
url: "https://stripe.dev/blog/stripes-payment-method-factory-orchestrating-agents-for-repeated-custom-integrations"
source_type: "engineering-blog"
industries: ["financial-services"]
problem_types: ["legacy-integration", "handoff-maintainability", "evaluation-measurement", "workflow-orchestration"]
software_types: ["code-engineering-ai", "agentic-workflow"]
platforms_used: ["claude-code", "stripe", "anthropic-claude"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Stripe built a factory from over 100 reusable prompts to build payment method integrations. An orchestrator delegates discrete steps to isolated implementation agents. Each step maps to one pull request for human review. The factory reduced integration timelines from as long as six months to two to six weeks."
key_takeaways: ["Hardened reusable prompts beat starting from scratch on repeated integrations.", "An observer agent exposes hidden waste in otherwise successful runs.", "Prompt maintenance needs a feedback loop from real runs and reviews.", "Code-based orchestration is more predictable than an LLM orchestrator for delegation.", "Small, step-sized pull requests keep agent output reviewable."]
evidence_tier: "T2"
evidence_note: "First-hand Stripe engineering blog describing internal factory build and results."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Stripe expected an LLM orchestrator agent could coordinate the workflow reliably. In practice, the agent was expensive, slow, and sometimes implemented steps itself instead of delegating. Predictable coordination worked better in code."
---

## Context

Stripe built a factory from over 100 reusable prompts to build payment method integrations. An orchestrator delegates discrete steps to isolated implementation agents. Each step maps to one pull request for human review. The factory reduced integration timelines from as long as six months to two to six weeks.



- **Other tools mentioned:** minions

## What went wrong

- **Teams started each payment method integration from scratch.** — *Root cause:* Little reusable tooling despite a familiar build pattern.
- **Successful one-shot runs still hid wasted investigation and repeated test fixes.** — *Root cause:* No evaluation of whether prompts were actually good or the agent muddled through.
- **Reusable prompts became stale as the codebase evolved.** — *Root cause:* Over 100 saved prompts required maintenance when provisioning or investigation pointers changed.
- **High-level LLM orchestrator was expensive, slow, and unreliable.** — *Root cause:* Orchestrator sometimes implemented steps itself and consumed its own context.
- **One master prompt for all steps was not feasible.** — *Root cause:* Agent context window limits and a resulting pull request too large to review and prone to merge conflicts.

## How they fixed it

- **Built payment-method-agnostic one-shot prompts from over 125 past implementations and refined them by hand.** — Reusable prompts cut a bake-off task from roughly 20 days to 4 days. Trade-off: Requires initial investment to create and harden prompts.
- **Ran an observer agent in parallel to note slow investigations, lost steps, re-learned knowledge, tool failures, and CI failures.** — Engineers used observer reports to refine prompts for speed, cost, and confidence. Trade-off: Adds a second agent run per implementation.
- **Collected learning logs, decision logs, full transcripts, and review comments, then had an agent suggest prompt improvements.** — Created a continuous loop to keep prompts current as the codebase evolved. Trade-off: Some suggestions need further work before application.
- **Split orchestration into planning and execution phases, with each planned step linked to one prompt and one pull request.** — Kept pull requests small and reviewable within context limits. Trade-off: Requires planning and human-guided review between steps.
- **Replaced the LLM orchestrator with predictable coordination implemented in code.** — Avoided the orchestrator implementing steps itself and eating its context. Trade-off: Less flexible than an LLM orchestrator for novel coordination.

## Measured outcomes and stack

- **Integration timeline**: as long as six months → two-to-six weeks *(first-hand)*
- **Bake-off engineering effort for frontend-facing API payment method support**: roughly 20 days → 4 days *(first-hand)*
- **Scaffolding step duration**: up to a week → a day *(first-hand)*
- **Integrations created and migrated**: three new integrations and ten migrated *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Code-based orchestrator delegating to isolated implementation agents, Observer agent reviewing implementation transcripts, Shared knowledge base for payment method context | enterprise=Stripe monorepo, Stripe API specs and SDKs

## Playbook steps

- Collect past implementations and build a payment-method-agnostic prompt template.
- Run an implementation agent and a parallel observer agent on the prompt.
- Refine the prompt from observer findings on slow steps, failures, and re-learned knowledge.
- Save hardened prompts and collect learning logs, decision logs, transcripts, and review comments after each run.
- Have an agent propose prompt updates from collected artifacts and apply safe ones.
- Plan a new integration as discrete steps, each linked to one prompt and one pull request.
- **Trap / anti-pattern:** Combining all prompts into one master prompt and one pull request.
- **Trap / anti-pattern:** Using a high-level LLM orchestrator that implements steps itself.
- **Trap / anti-pattern:** Treating a successful one-shot run as proof the prompt is good.
- **Trap / anti-pattern:** Saving reusable prompts without a maintenance loop as the codebase changes.
- **Ask on scoping call:** How many past implementations exist to seed reusable prompts?
- **Ask on scoping call:** Which steps repeat across integrations and which vary by payment method?
- **Ask on scoping call:** What currencies and regions does the new payment method support?
- **Ask on scoping call:** Can each step map cleanly to one reviewable pull request?
- **Ask on scoping call:** What artifacts will feed prompt updates after each run?

## Key takeaways

- Hardened reusable prompts beat starting from scratch on repeated integrations.

- An observer agent exposes hidden waste in otherwise successful runs.

- Prompt maintenance needs a feedback loop from real runs and reviews.

- Code-based orchestration is more predictable than an LLM orchestrator for delegation.

- Small, step-sized pull requests keep agent output reviewable.

## Evidence

**T2** — First-hand Stripe engineering blog describing internal factory build and results.

## Source

[About the authors](https://stripe.dev/blog/stripes-payment-method-factory-orchestrating-agents-for-repeated-custom-integrations) · Stripe · 2026-09-30
