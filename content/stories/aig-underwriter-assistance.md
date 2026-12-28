---
id: "aig-underwriter-assistance"
title: "How AIG sorts submissions before underwriting"
author: "Beth Musselwhite (reporting Peter Zaffino, Chairman and CEO, AIG, Q1 2026 earnings call)"
organization: "Reinsurance News / AIG"
date: "2026-05-01"
url: "https://www.reinsurancene.ws/ai-advancing-faster-than-expected-as-aig-builds-multi-agentic-solution-ceo-zaffino/"
source_type: "case-study"
industries: ["insurance", "financial-services"]
problem_types: ["workflow-orchestration", "unstructured-documents", "data-quality-silos", "evaluation-measurement", "stakeholder-alignment"]
software_types: ["underwriting-assistant", "agentic-workflow", "document-extraction-idp"]
platforms_used: ["palantir-foundry", "palantir-aip", "anthropic-claude"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout", "evaluation-hardening"]
summary: "AIG set a target of reviewing over 500,000 excess and surplus submissions. Its chief executive reported a 55% cut in time to quote in Lexington’s middle-market property business."
key_takeaways: ["Separate document intake from the underwriting decision and show reviewers which fields need attention.", "Follow a rejected submission back to the original documents."]
evidence_tier: "T5"
evidence_note: "Reinsurance News quotes AIG’s chief executive. The reported 55% reduction in time to quote concerns Lexington’s middle-market property business."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Reinsurance News (Beth Musselwhite, 2026-05-01) reports AIG's Q1 2026 earnings call with CEO Peter Zaffino on the multi-agentic next phase. Context from AIG's April 2025 Investor Day (Carrier Management): an agentic ecosystem with Anthropic and Palantir targeting 500,000+ E&S submissions and $4B+ in new-business premiums by 2030, with 100% review of private/non-profit submissions without adding underwriters.

## What went wrong

- **Submission funnel.** Hundreds of thousands of E&S submissions (AIG Investor Day materials cited ~300,000 new-business submissions in 2024 at Lexington, ~2% bind rate) with unstructured case files to ingest, review and prioritize.
- **Underwriter time spent on ingestion, not judgment.** Agents were needed to review, challenge and eventually recommend observations so underwriters could make more informed decisions.
- **Consistency at machine speed.** Specialized agents must hand off work coherently — hence an ontology (digital map of underwriting processes, workflows and data relationships) plus orchestration.

## How they fixed it

- **AIG Assist first, then multi-agentic.** Prove value in one segment (Lexington middle-market property) before expanding the agent system.
- **Ontology + orchestration.** Expanded Palantir Foundry ontology coupled with an orchestration layer coordinating purpose-built agents per underwriting function, integrated with core systems.
- **Human oversight by design.** Monitor each agent's activity, intervene in real time; agents augment underwriter analysis and learning, they do not replace the decision.

## Playbook steps

1. Start with a triage/prioritization use case where the funnel is huge and the bind rate is low — ingestion and prioritization value shows before decision automation.
2. Build the ontology (processes, workflows, data relationships) before multiplying agents; agents without shared context hand off noise.
3. Prove metrics in one segment (quoted submissions, time to quote, binding) before claiming portfolio-wide impact.
4. Keep human oversight explicit and monitorable: per-agent activity, real-time intervention, decision accountability stays with underwriters.

## Key takeaways

- Lexington middle-market property (CEO-reported): +30% increase in quoted submissions, −55% time to quote for underwriters, ~+40% increase in binding of submissions.
- Zaffino's three components for AI deployment: understand LLM capabilities; pattern recognition to know how to apply AI to the business; 'a culture and a track record of execution.'
- Autonomy horizon moved fast: 'when we began our work with Claude 2.0, AI agents could operate autonomously for less than an hour. Today, they can run autonomously for as long as 30 hours.'
- The next phase is an orchestration layer coordinating specialized agents — ingestion/extraction, risk evaluation against underwriting guidelines, pricing benchmarking against portfolio targets, and a collaboration agent to synthesize — handing work off 'like a well functioning underwriting team, but operating at machine speed and with inherent consistency.'
- 'Human oversight is, and will continue to be, essential' — AIG will monitor each agent's activity and intervene in real time if needed.

## Evidence

**T5** — Reinsurance News quotes AIG’s chief executive. The reported 55% reduction in time to quote concerns Lexington’s middle-market property business.

## Source

[Beth Musselwhite (reporting Peter Zaffino, Chairman and CEO, AIG, Q1 2026 earnings call)](https://www.reinsurancene.ws/ai-advancing-faster-than-expected-as-aig-builds-multi-agentic-solution-ceo-zaffino/) · Reinsurance News / AIG · 2026-05-01
