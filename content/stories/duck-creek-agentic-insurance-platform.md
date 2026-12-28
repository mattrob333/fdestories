---
id: "duck-creek-agentic-insurance-platform"
title: "Who owns the first notice of loss?"
author: "Duck Creek Technologies"
organization: "Duck Creek Technologies"
date: "unknown"
url: "https://www.duckcreek.com/resource/blog/agentic-ai-for-insurance-what-insurers-should-expect-from-an-agentic-ai-platform/"
source_type: "engineering-blog"
industries: ["insurance"]
problem_types: ["workflow-orchestration", "security-compliance-rbac", "data-quality-silos", "evaluation-measurement", "stakeholder-alignment"]
software_types: ["agentic-workflow", "document-extraction-idp", "underwriting-assistant"]
platforms_used: ["duck-creek", "mcp"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout", "security-governance", "handoff-maintenance"]
summary: "Duck Creek outlines an insurance workflow that starts when a customer reports a loss. An intake agent can collect details without having authority to settle a claim."
key_takeaways: ["Define which fields the agent may record and which decisions require an adjuster.", "Test the handoff with an incomplete loss report."]
evidence_tier: "T4"
evidence_note: "Duck Creek describes its preferred division of insurance tasks. No insurer reports a measured effect on settlement times."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Duck Creek's 2026 platform blog frames Agentic AI for P&C insurance as moving from AI that analyzes/summarizes/recommends to agents that act inside governed workflows. It maps value to underwriting (submission intake, triage, enrichment and risk analysis via Duck Creek + Send), policy operations, product configuration and claims (Agentic FNOL across digital, voice-to-text and mobile, with policy context, risk signals and human checkpoints). No customer metrics are offered; this is a vendor platform thesis, useful as a checklist of production requirements.

## What went wrong

- **Pilot-to-production gap.** Individual agents demo well; coordinated work across data, rules, systems and people does not.
- **Context poverty.** General-purpose AI lacks insurance-specific context: risk, coverage, products, pricing, policy history, claims information and regulatory requirements.
- **Unclear authority.** Without defined decision authority and escalation paths, agents either over-automate consequential decisions or stay in perpetual draft mode.
- **Opacity.** Insurers must reconstruct what an agent did, why, from what inputs, and where humans intervened — for audit and compliance.

## How to respond

- **Orchestrate agents, systems and people** as one workflow: determine the next step, invoke the right agent/system, carry context forward, escalate when judgment is required.
- **Ground in trusted, governed insurance data** via a data foundation (Clarity) connected across operations.
- **Risk-differentiated governance:** define boundaries, monitor behavior and outcomes, apply controls by workflow, action and risk level.
- **Traceability as a platform feature:** visibility into agent activity, decisions, actions, inputs and human interventions.

## Playbook steps

1. Start from the workflow outcome (decision time, exception rate, cycle time), not from agent inventory.
2. Ground agents in carrier data, rules and product definitions before expanding autonomy.
3. Write decision authority explicitly: where an agent may act, where a person must review, and how exceptions route.
4. Require a reconstructable audit trail (data used, model/version, rules tested, authority applied, actions taken) before production.

## Key takeaways

- 'Building an individual agent is relatively easy. Making agents work together across an enterprise — within the insurer's data, rules, systems, and controls — is much harder.'
- The differentiator is insurance context, not agent count: 'The differentiator isn't simply whether a platform has AI agents. It's whether those agents can do meaningful insurance work.'
- 'A successful pilot proves that AI can perform a task. Production requires proving that AI can perform work reliably, transparently, and within the controls of the insurance operation.'
- Human oversight is not a limitation: 'Human oversight isn't a limitation on Agentic AI. It's part of what makes it usable for consequential insurance work.' Governance must be risk-differentiated — gathering information vs a consequential underwriting/claims decision.
- Measure business outcomes (decision time, manual effort, throughput, exception rates, cycle time), not 'the number of agents deployed' or 'How much AI are we using?'

## Evidence

**T4** — Duck Creek describes its preferred division of insurance tasks. No insurer reports a measured effect on settlement times.

## Source

[Duck Creek Technologies](https://www.duckcreek.com/resource/blog/agentic-ai-for-insurance-what-insurers-should-expect-from-an-agentic-ai-platform/) · Duck Creek Technologies · unknown
