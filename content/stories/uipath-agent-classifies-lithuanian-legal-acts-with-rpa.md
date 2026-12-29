---
id: "uipath-agent-classifies-lithuanian-legal-acts-with-rpa"
title: "UiPath agent classifies Lithuanian legal acts with RPA guardrail"
author: "Andrzej Kinastowski"
organization: "AI Automation Dojo by Office Samurai"
date: "2026-05-27"
url: "https://exa.ai/library/podcast/l020dg9ss2y/episode/0460mm8gwlx"
source_type: "interview-podcast"
industries: ["energy-utilities"]
problem_types: ["unstructured-documents", "hallucination-reliability", "security-compliance-rbac", "data-quality-silos"]
software_types: ["agentic-workflow", "document-extraction-idp"]
platforms_used: ["microsoft-sharepoint", "slack", "workday"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "A major Lithuanian energy company used UiPath robots to collect legal acts from public government websites. A UiPath agent then classified the documents by semantic meaning against predefined categories. The robot acted as a logic layer between the agent and internal systems."
key_takeaways: ["Separate retrieval muscle from classification intelligence.", "Use semantic understanding instead of keywords for legal text.", "Use a robot guardrail to limit agent agency.", "Match extraction method to site quality to control AI cost."]
evidence_tier: "T4"
evidence_note: "Vendor podcast host describes a client project first-hand; client is unnamed."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected keyword macros to handle legal text. The macros missed context and could not route acts to the right person."
---

## Context

A major Lithuanian energy company used UiPath robots to collect legal acts from public government websites. A UiPath agent then classified the documents by semantic meaning against predefined categories. The robot acted as a logic layer between the agent and internal systems.



- **Other tools mentioned:** UiPath, UiPath Maestro

## What went wrong

- **Staff manually searched government websites each morning for new legal acts.** — *Root cause:* No automated retrieval or classification process existed.
- **Keyword macros failed on complex legal Lithuanian text.** — *Root cause:* Rigid keywords did not capture context or distinguish minor updates from major compliance changes.
- **Cloud AI use raised security concerns for a power-grid operator.** — *Root cause:* On-premise operations and risk to power delivery limited cloud exposure.

## How to respond

- **Split work into retrieval robots and a classification agent.** — Robots handled repetitive retrieval. The agent handled semantic understanding. Trade-off: Requires two components and coordination between them.
- **Placed the unattended robot as a logic layer between agent and internal systems.** — Hallucinations could not push directly into internal systems. Trade-off: Agent cannot act directly on internal controls.
- **Used a scraping robot and HTTP request for clean, predictable sites instead of a GenAI web reader.** — Extraction cost less and preserved AI capacity for classification. Trade-off: GenAI reader remains needed for chaotic or unreadable sites.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=UiPath unattended robots for retrieval, UiPath agent for semantic classification, Vector database index of predefined categories | enterprise=Public government websites

## Playbook steps

- Pick a contained, low-risk bottleneck to test AI agents.
- Train the client team, then mentor them to build the solution.
- Assign retrieval to unattended robots.
- Assign semantic classification to the agent against a category index.
- Keep a deterministic robot layer between the agent and internal systems.
- Use scraping for clean sites and reserve GenAI reading for messy sites.
- **Trap / anti-pattern:** Do not start with high-risk systems such as payroll.
- **Trap / anti-pattern:** Do not rely on rigid keyword lists for legal context.
- **Trap / anti-pattern:** Do not give the agent direct access to internal controls.
- **Trap / anti-pattern:** Do not use expensive GenAI for simple text extraction when scraping works.
- **Ask on scoping call:** Are source websites clean and predictable or chaotic?
- **Ask on scoping call:** What predefined categories must the agent assign?
- **Ask on scoping call:** Which internal systems must stay behind a deterministic guardrail?
- **Ask on scoping call:** Can the client team build and maintain the solution after training?

## Key takeaways

- Separate retrieval muscle from classification intelligence.

- Use semantic understanding instead of keywords for legal text.

- Use a robot guardrail to limit agent agency.

- Match extraction method to site quality to control AI cost.

## Evidence

**T4** — Vendor podcast host describes a client project first-hand; client is unnamed.

## Source

[Andrzej Kinastowski](https://exa.ai/library/podcast/l020dg9ss2y/episode/0460mm8gwlx) · AI Automation Dojo by Office Samurai · 2026-05-27
