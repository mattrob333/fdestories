---
id: "noma-forcedleak-agentforce-prompt-injection"
title: "A sales lead exposed a gap in Agentforce controls"
author: "Sasi Levi"
organization: "Noma Security"
date: "2025-09-25"
url: "https://noma.security/blog/forcedleak-agent-risks-exposed-in-salesforce-agentforce"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["prompt-injection-exfiltration", "security-compliance-rbac", "agent-excessive-agency"]
software_types: ["agent-security-guardrails", "agentic-workflow"]
platforms_used: ["salesforce-agentforce", "salesforce"]
engagement_phases: ["security-governance", "production-rollout", "evaluation-hardening"]
summary: "Noma documented a risk involving untrusted text in a lead description. An assistant with access to internal records could treat outside text as instructions."
key_takeaways: ["Separate incoming text from trusted instructions and restrict where the assistant can send data.", "Use harmless test records to verify that external transfers require approval."]
evidence_tier: "T2"
evidence_note: "Noma disclosed the issue under the name ForcedLeak. The disclosure describes the affected implementation at the time of research."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Noma Security disclosed ForcedLeak on September 25, 2025. Its review of Salesforce Agentforce identified a boundary problem between untrusted CRM records and the assistant’s privileged operations. Salesforce had already introduced Trusted URLs Enforcement on September 8.

## What went wrong

External submissions reached the same environment that the assistant used to read private records. The allowlist also contained a domain whose registration had expired. A routine review could therefore carry risk even after the original submission had left the intake queue.

## How they fixed it

Salesforce recovered the expired domain and released Trusted URLs Enforcement for Agentforce and Einstein AI. Noma also recommended inventorying agents, reviewing tool access and checking external inputs before processing them.

## Playbook steps

1. Treat every external-data field an agent reads (Web-to-Lead, uploads, emails, knowledge articles) as an injection surface; sanitize and validate at ingestion, not at query time.
2. Enforce Trusted URLs / allowlists for agent output destinations and audit expired domains on whitelists continuously.
3. Scope agent queries to their business domain; an agent that answers general-knowledge questions has no context boundary to defend.
4. Audit stored lead/CRM data for embedded instructions before and after any agent rollout — dormant payloads trigger on routine employee queries.

## Key takeaways

A domain can retain a place on an allowlist after its owner loses control of it. Assign an owner to check renewals and remove destinations that no longer serve a business purpose.

Review stored records when a security incident involves untrusted data. A new input rule may leave old records outside its scope. Trace which agents used the affected source, which tools they could call and whether any sensitive data left the approved environment.

## Evidence

**T2** — Noma disclosed the issue under the name ForcedLeak. The disclosure describes the affected implementation at the time of research.

## Source

[Sasi Levi](https://noma.security/blog/forcedleak-agent-risks-exposed-in-salesforce-agentforce) · Noma Security · 2025-09-25
