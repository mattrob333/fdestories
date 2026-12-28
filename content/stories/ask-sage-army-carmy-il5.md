---
id: "ask-sage-army-carmy-il5"
title: "What changed when Ask Sage moved beyond its first 400 accounts"
author: "Ask Sage, Inc."
organization: "Ask Sage"
date: "2024-09-10"
url: "https://www.asksage.ai/press-release/ask-sage-successfully-deploys-generative-ai-platform-on-carmy-cloud-2"
source_type: "case-study"
industries: ["defense-gov"]
problem_types: ["security-compliance-rbac", "legacy-integration", "stakeholder-alignment"]
software_types: ["copilot-assistant", "agentic-workflow"]
platforms_used: ["ask-sage", "azure-gov-openai", "azure"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout"]
summary: "Ask Sage describes an Army rollout inside the cArmy environment. A small deployment gives limited evidence about access and support across an entire service."
key_takeaways: ["Document which users, data and services the approved environment covers.", "Verify a new unit’s access with a restricted account before opening enrollment."]
evidence_tier: "T4"
evidence_note: "Ask Sage’s announcement describes 400 initial accounts. Its wider rollout was a goal at the time of publication."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Ask Sage's press release quotes CEO Nic Chaillan ('it is the most needed, and where leaders have been truly visionary') and US Army CIO Leonel Garciga at TechNet Augusta ('this isn't a 100% solution; maybe this gives you some lift'). The deployment reflects Army guidance on developing, deploying and using generative AI within the service. The release frames use cases as software development, acquisition (RFIs, RFPs, scope of work, requirements, bidder down-selection), cybersecurity testing, and data training across 150+ LLMs to avoid vendor lock-in.

## What went wrong

- **Authorized-environment scarcity.** Generative AI had to run inside the Army's cArmy Cloud at IL5 — highly sensitive military/government information — not on a public consumer endpoint.
- **CUI fabric requirement.** Access had to be to Azure Gov OpenAI on a Controlled Unclassified Information fabric, with the authorization (FedRAMP High, DoD IL5 ATO) preceding broad adoption.
- **Adoption starting from zero.** The launch began with 400 new user accounts and a goal of enterprise-wide deployment — a top-down mandate still needing user uptake.

## How to respond

- **ATO-first deployment.** The platform launched on cArmy in IL5, claiming FedRAMP High and DoD IL5 ATO — authorization as the entry ticket, not a post-launch cleanup.
- **Multi-model, vendor-agnostic.** Access to 150+ LLMs, so teams train data once and use it across models, avoiding lock-in to a single vendor ecosystem.
- **Pragmatic use cases first.** Coding, cybersecurity, compliance, contracting, acquisition and data analysis — software, cybersecurity and acquisition velocity were the named benefits.

## Playbook steps

1. Sequence authorization before adoption: FedRAMP High + IL5 ATO is the gate; start with a bounded cohort (400 accounts here) and expand on evidence.
2. Deploy inside the customer's authorized cloud (cArmy, Azure Gov) on a CUI fabric — do not ask classified/CUI users to route work around the boundary.
3. Lead with use cases the CIO has already signaled ('pragmatic... some lift'), and keep the multi-model option open to avoid single-vendor lock-in.
4. Verify ATO claims independently with the authorizing body before repeating 'only platform' superlatives in client material.

## Key takeaways

- The Army's cArmy deployment was announced September 10, 2024, starting with 400 new user accounts with a goal of enterprise-wide deployment, making the Army the first DoD service to implement generative AI at this scale.
- Ask Sage claims FedRAMP High and DoD IL5 ATO and that it is 'currently the only Generative AI platform' with both — a vendor claim in a press release, not independently verified here.
- The deployment unlocks Azure Gov OpenAI on a Controlled Unclassified Information (CUI) fabric inside cArmy at IL5, for software, cybersecurity and acquisition teams.
- Company-wide usage is reported as over 14,000 government teams and 2,500 companies; the platform supports 150+ LLMs to avoid vendor lock-in.

## Evidence

**T4** — Ask Sage’s announcement describes 400 initial accounts. Its wider rollout was a goal at the time of publication.

## Source

[Ask Sage, Inc.](https://www.asksage.ai/press-release/ask-sage-successfully-deploys-generative-ai-platform-on-carmy-cloud-2) · Ask Sage · 2024-09-10
