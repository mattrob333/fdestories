---
id: "morgan-stanley-devgen-ai"
title: "Morgan Stanley used AI to describe legacy code"
author: "Alice Tecotzky"
organization: "Business Insider / Morgan Stanley"
date: "2025-07-01"
url: "https://www.businessinsider.com/devgen-ai-tool-saved-morgan-stanley-280-000-hours-jobs-2025-7"
source_type: "case-study"
industries: ["financial-services"]
problem_types: ["legacy-code-modernization", "evaluation-measurement", "stakeholder-alignment"]
software_types: ["legacy-code-modernization", "code-engineering-ai"]
platforms_used: ["openai"]
engagement_phases: ["prototype-poc", "production-rollout", "adoption-training", "handoff-maintenance"]
summary: "Business Insider reports on Morgan Stanley’s DevGen.AI workflow. A direct rewrite can carry misunderstood business logic into a new system."
key_takeaways: ["Generate plain-language specifications from the old code and have engineers implement the replacement.", "Test the specification against a known production example."]
evidence_tier: "T5"
evidence_note: "Business Insider quotes a Morgan Stanley executive. The bank estimated hours saved by developers across the program."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Business Insider (July 1, 2025) reports Brosnan's account: in early 2024 he pulled top distinguished engineers off line-of-business teams into a new applied AI team. The tool was granted a patent in early June through the bank's Patent Accelerator Program. The bank was adamant DevGen.AI would not take jobs — it replaced 'onerous' rote work so people could work on the future — and had 233 technology jobs in the Americas posted at the time of writing.

## What went wrong

- **Legacy code is a deciphering tax.** Outdated languages (COBOL, developed in 1959) raise security risks and slow delivery; developers spent their time deciphering rather than building.
- **External tools were not trusted.** Morgan Stanley built the tool in-house 'in part to implement all the kinds of security controls', rather than outsourcing development.
- **Spec-vs-rewrite boundary.** The tool turns code into plain-English specs that can then be rewritten — direct automated rewriting was not the claimed capability.

## How they fixed it

- **Spec-first design.** DevGen.AI reads legacy code and produces plain-English specifications; developers rewrite from those specs.
- **Small, security-driven team.** Fewer than five engineers initially, growing to about 20, consulting subject-matter experts across the firm for use cases, with security controls built in from the start.
- **Internal-first deployment.** The bank planned to leverage it for all modernization demands internally and had not decided on external licensing.

## Playbook steps

1. Start modernization AI at comprehension (specs), not translation — measure hours saved deciphering, and keep humans writing the new code.
2. Build in-house when security controls are the differentiator, with a small applied-AI team and firm-wide SME consultation.
3. Treat 'hours saved' as a bank-reported estimate of time developers would otherwise have spent deciphering code, not as measured throughput.
4. Keep the job story explicit: replacing 'onerous' rote work while posting engineering roles is part of adoption, not spin.

## Key takeaways

- Reported by Business Insider from Morgan Stanley's Trevor Brosnan: DevGen.AI saved developers more than 280,000 hours as of June 2025 (11,666 days they would have previously dedicated to deciphering outdated code).
- The tool turns code from old languages into plain-English specs that can then be rewritten — it is a comprehension accelerator, not an automatic rewriter, and the initial team was fewer than five engineers, later about 20.
- Morgan Stanley built it in-house partly to implement security controls, unveiled it in January 2025, and granted it a patent in early June; the plan was internal use only for now.
- The bank's position was that the tool replaces 'onerous' rote deciphering work rather than jobs, while still hiring for technology roles (233 posted in the Americas at writing).

## Evidence

**T5** — Business Insider quotes a Morgan Stanley executive. The bank estimated hours saved by developers across the program.

## Source

[Alice Tecotzky](https://www.businessinsider.com/devgen-ai-tool-saved-morgan-stanley-280-000-hours-jobs-2025-7) · Business Insider / Morgan Stanley · 2025-07-01
