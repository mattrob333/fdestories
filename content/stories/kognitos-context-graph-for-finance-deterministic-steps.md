---
id: "kognitos-context-graph-for-finance-deterministic-steps"
title: "Kognitos Context Graph for Finance: Deterministic Steps, Human-Owned Exceptions"
author: "Binny Gill"
organization: "exa.ai"
date: "2026-09-02"
url: "https://exa.ai/library/podcast/r19vzgjlpy4/episode/z44tzk23tkx"
source_type: "interview-podcast"
industries: ["financial-services"]
problem_types: ["hallucination-reliability", "latency-cost", "stakeholder-alignment", "data-quality-silos"]
software_types: ["finance-ap-automation", "agentic-workflow", "decision-intelligence-platform"]
platforms_used: ["oracle", "sap-s4hana", "openai", "anthropic-claude", "slack", "google-gemini", "netsuite"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Kognitos targets finance exception work on top of SAP and Oracle. The guest describes a context graph that stores vendors, GL accounts, approver hierarchy, and control thresholds. Pre-approved steps run deterministically. An LLM helps a human decide exceptions and records the result."
key_takeaways: ["Trust, not model capability alone, gates unattended finance automation.", "Deterministic execution reduces token use and hallucination risk on approved paths.", "Keep humans accountable for exception steps and capture their decisions."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, CEO and co-founder of Kognitos, speaking first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected prompts and context windows to give agents enough memory and control. The guest argues raw LLMs lack long-term memory and deterministic behavior, so trust and ROI do not follow."
---

## Context

Kognitos targets finance exception work on top of SAP and Oracle. The guest describes a context graph that stores vendors, GL accounts, approver hierarchy, and control thresholds. Pre-approved steps run deterministically. An LLM helps a human decide exceptions and records the result.



- **Other tools mentioned:** SAP, Kognitos Context Graph

## What went wrong

- **LLM agents forget business context between tasks.** — *Root cause:* Prompts act as instructions and context windows act only as short-term memory.
- **Generative steps can be novel and hard to audit.** — *Root cause:* Raw LLM execution does not guarantee the same input produces the same output.
- **Finance teams do not trust AI to run unattended.** — *Root cause:* Auditors may find errors the team did not know existed.

## How to respond

- **Encode finance structure once in a context graph, then run pre-approved steps deterministically.** — Same input produces the same output, which supports audit confidence. Trade-off: Steps must be created and approved before unattended execution.
- **Route exceptions to an LLM-assisted human decision and document the outcome in the context graph.** — A named human stays accountable for non-deterministic decisions. Trade-off: Human review remains required for creative or exception steps.

## Measured outcomes and stack

- **Share of runs completing without exceptions**: 80% *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=Context Graph, Neuro-symbolic deterministic execution | enterprise=SAP, Oracle

## Playbook steps

- Map finance entities and rules: vendors, GL accounts, approver hierarchy, control thresholds.
- Create process steps once with LLM assistance.
- Approve steps for deterministic, unattended execution.
- Send exceptions to a human with LLM support.
- Record each exception decision in the context graph for reuse.
- **Trap / anti-pattern:** Relying on prompts alone for long-term business memory.
- **Trap / anti-pattern:** Letting raw generative steps run unattended in finance.
- **Trap / anti-pattern:** Treating POC success as proof of production trust.
- **Ask on scoping call:** Which finance exceptions repeat often enough to encode as approved steps?
- **Ask on scoping call:** Who owns each exception decision and audit record?
- **Ask on scoping call:** Which ERP fields and approval thresholds must the context graph hold?

## Key takeaways

- Trust, not model capability alone, gates unattended finance automation.

- Deterministic execution reduces token use and hallucination risk on approved paths.

- Keep humans accountable for exception steps and capture their decisions.

## Evidence

**T3** — Named podcast guest, CEO and co-founder of Kognitos, speaking first-hand.

## Source

[Binny Gill](https://exa.ai/library/podcast/r19vzgjlpy4/episode/z44tzk23tkx) · exa.ai · 2026-09-02
