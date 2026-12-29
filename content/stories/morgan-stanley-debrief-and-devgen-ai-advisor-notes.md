---
id: "morgan-stanley-debrief-and-devgen-ai-advisor-notes"
title: "Morgan Stanley Debrief and DevGen.AI: Advisor Notes and COBOL Modernization"
author: "Blog Editor"
organization: "isaac-song.com"
date: "2026-06-10"
url: "https://isaac-song.com/morgan-stanley-debrief-devgen-ai-enterprise/"
source_type: "engineering-blog"
industries: ["financial-services"]
problem_types: ["legacy-integration", "legacy-code-modernization", "user-adoption-change-mgmt", "evaluation-measurement", "security-compliance-rbac"]
software_types: ["copilot-assistant", "legacy-code-modernization", "rag-enterprise-search"]
platforms_used: ["openai", "openai-gpt-4", "openai-whisper", "salesforce", "github", "azure", "ollama"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Morgan Stanley built Debrief for advisor meeting notes and DevGen.AI for legacy code work. Debrief transcribes calls, drafts notes and CRM entries, and requires advisor review. The firm reported high adoption and time savings, but did not disclose adoption definitions or accuracy rates."
key_takeaways: ["Narrow purpose-built tools fit specific workflows better than one general assistant.", "Human review and zero retention were core design choices, not add-ons.", "High reported adoption needs a disclosed definition to be credible."]
evidence_tier: "T5"
evidence_note: "Secondary blog summarizing named Morgan Stanley and CNBC reports without independent audit."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected purpose-built tools with human review and zero data retention to drive adoption. Reported adoption reached 98%, but definitions and accuracy were not disclosed, so the result cannot be verified."
---

## Context

Morgan Stanley built Debrief for advisor meeting notes and DevGen.AI for legacy code work. Debrief transcribes calls, drafts notes and CRM entries, and requires advisor review. The firm reported high adoption and time savings, but did not disclose adoption definitions or accuracy rates.



- **Other tools mentioned:** Zoom, COBOL, Perl

## What went wrong

- **Advisors spent time after calls reconstructing notes, logging CRM entries, and drafting follow-ups.** — *Root cause:* Manual documentation after every client meeting.
- **Business-critical COBOL and Perl code had few engineers who could interpret it.** — *Root cause:* Original authors left and institutional knowledge shrank.
- **Adoption and accuracy claims lacked disclosed definitions or methodology.** — *Root cause:* Self-reported press figures without external audit.

## How to respond

- **Debrief transcribes with Whisper, generates notes with GPT-4, and requires advisor review before finalizing.** — Narrow scope matched one workflow and kept a human in the loop. Trade-off: Human review adds time but prevents unapproved output entering the system of record.
- **Negotiated zero data retention agreement with OpenAI for client conversations.** — Client conversations were not stored on OpenAI infrastructure after processing. Trade-off: Required exclusive strategic partner status formalized in March 2023.
- **Applied four governance pillars: senior supervision, human in the loop, robust evaluation, and second-line oversight.** — Separated deployment from risk and compliance review. Trade-off: Independent review adds process overhead.

## Measured outcomes and stack

- **Time saved per meeting by pilot advisor**: 30 minutes *(first-hand)*
- **Advisor time saved per week**: 10 to 15 hours *(vendor-claimed)*
- **Debrief adoption**: 98% *(vendor-claimed)*
- **Stack:** models=OpenAI Whisper, GPT-4, GPT-4o | orchestration/RAG=RAG over 100,000 internal documents, Transcript to structured notes, action items, email draft, and CRM entry | enterprise=Salesforce, Zoom, COBOL and Perl legacy systems

## Playbook steps

- Scope one workflow and one system of record.
- Require consent before transcription.
- Generate drafts only and require human approval.
- Negotiate zero data retention before processing client data.
- Run shadow mode and parallel testing before go-live.
- Define adoption and accuracy metrics before rollout.
- **Trap / anti-pattern:** Counting one-time activation as adoption.
- **Trap / anti-pattern:** Treating hours saved as value created without checking redirection.
- **Trap / anti-pattern:** Making AI output the system of record without human review.
- **Trap / anti-pattern:** Reporting the same 98% figure for unrelated tools without definitions.
- **Ask on scoping call:** What is the exact definition of adoption?
- **Ask on scoping call:** What accuracy rate is required for notes entering Salesforce?
- **Ask on scoping call:** Who is liable when AI-generated notes are materially wrong?
- **Ask on scoping call:** How many engineers can still read the legacy codebase?

## Key takeaways

- Narrow purpose-built tools fit specific workflows better than one general assistant.

- Human review and zero retention were core design choices, not add-ons.

- High reported adoption needs a disclosed definition to be credible.

## Evidence

**T5** — Secondary blog summarizing named Morgan Stanley and CNBC reports without independent audit.

## Source

[Blog Editor](https://isaac-song.com/morgan-stanley-debrief-devgen-ai-enterprise/) · isaac-song.com · 2026-06-10
