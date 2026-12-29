---
id: "accountability-for-ai-generated-work-in-a-regulated-bank"
title: "Accountability for AI-Generated Work in a Regulated Bank"
author: "Chris B. Kennedy"
organization: "Regions Bank / exa.ai"
date: "2026-10-26"
url: "https://exa.ai/library/podcast/5j6ymdttjjc/episode/zyc5rynwd1z"
source_type: "interview-podcast"
industries: ["financial-services"]
problem_types: ["security-compliance-rbac", "evaluation-measurement", "stakeholder-alignment", "hallucination-reliability"]
software_types: ["kyc-aml-screening", "agent-security-guardrails"]
platforms_used: ["aws-bedrock", "azure", "openai", "anthropic-claude", "palantir-foundry", "openai-codex"]
engagement_phases: ["discovery-scoping", "security-governance", "evaluation-hardening"]
summary: "Chris B. Kennedy argues accountability for AI-generated reports and pitch books cannot be reduced to a percentage of AI input. He favors judging documented process and demonstrated understanding over the artifact itself. He also rejects AI detection tools as a basis for high-stakes decisions."
key_takeaways: ["Accountability depends on stakes and use case, not AI share.", "AI detection is too unreliable for high-stakes decisions.", "Low-risk automation collects data; humans keep control of conclusions.", "Private cloud isolation supports client trust and data governance."]
evidence_tier: "T3"
evidence_note: "Named podcast guest speaking in a personal capacity about bank AI governance."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected a simple AI-versus-human percentage or detection test to settle accountability. In practice, risk depends on the use case and stakes, and detection tools missed AI-generated or edited work in informal testing."
---

## Context

Chris B. Kennedy argues accountability for AI-generated reports and pitch books cannot be reduced to a percentage of AI input. He favors judging documented process and demonstrated understanding over the artifact itself. He also rejects AI detection tools as a basis for high-stakes decisions.

## What went wrong

- **Unclear ownership of AI-generated reports, pitch books, and client deliverables.** — *Root cause:* Governance focused on what data enters models, with less attention to what comes out.
- **AI detection tools proved unreliable.** — *Root cause:* Small wording changes flipped results, and edited AI text went undetected in informal testing.
- **Risk of proprietary or client data leaving the bank environment.** — *Root cause:* Uncontrolled use of external AI services created trust and governance gaps.

## How to respond

- **Use AI for repeatable data collection in AML/KYC workflows and keep the human in full control of conclusions.** — The process remains provable and quality can be measured while the human retains control. Trade-off: Limits automation to lower-risk steps such as gathering documents and transaction history.
- **Isolate data in private cloud environments such as AWS Bedrock or Azure AI Foundry.** — Models stay inside the bank environment under its controls and policies. Trade-off: Restricts use to controlled environments instead of open external tools.
- **Judge documented process and understanding of the work rather than whether AI was used.** — Focus shifts to value and comprehension, which detection tools cannot prove. Trade-off: Requires stronger process documentation and review than a detection check.

## Playbook steps

- Define accountability by use case and stakes, not by an AI percentage.
- Test whether AI improves a specific process before expanding its role.
- Keep humans in control of conclusions and filings in high-stakes workflows.
- Isolate sensitive data in controlled private cloud environments.
- Review documented process and demonstrated understanding, not detection scores.
- **Trap / anti-pattern:** Setting an AI percentage threshold for high-stakes work.
- **Trap / anti-pattern:** Relying on AI detection tools for pass/fail decisions.
- **Trap / anti-pattern:** Letting agents draw conclusions and file regulatory reports without human control.
- **Trap / anti-pattern:** Allowing uncontrolled external AI use with proprietary client data.
- **Ask on scoping call:** What decision or filing does this workflow produce?
- **Ask on scoping call:** Which steps are repeatable data collection versus judgment?
- **Ask on scoping call:** Who remains accountable for the final artifact?
- **Ask on scoping call:** Can the process be documented and quality-checked step by step?
- **Ask on scoping call:** Where does data stay, and can the bank prove it never leaves?

## Key takeaways

- Accountability depends on stakes and use case, not AI share.

- AI detection is too unreliable for high-stakes decisions.

- Low-risk automation collects data; humans keep control of conclusions.

- Private cloud isolation supports client trust and data governance.

## Evidence

**T3** — Named podcast guest speaking in a personal capacity about bank AI governance.

## Source

[Chris B. Kennedy](https://exa.ai/library/podcast/5j6ymdttjjc/episode/zyc5rynwd1z) · Regions Bank / exa.ai · 2026-10-26
