---
id: "returns-voice-agent-with-server-side-refund-caps"
title: "Returns Voice Agent With Server-Side Refund Caps"
author: "Dean Grover"
organization: "channel.tel"
date: "2026-04-30"
url: "https://www.channel.tel/blog/ecommerce-returns-refund-voice-agent"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["prompt-injection-exfiltration", "agent-excessive-agency", "returns-policy-abuse", "security-compliance-rbac", "unstructured-documents"]
software_types: ["voice-ai", "customer-support-automation", "agent-security-guardrails", "returns-fraud-detection"]
platforms_used: ["shopify", "zendesk", "sierra-agent-os", "twilio"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "security-governance"]
summary: "A DTC apparel returns voice agent refunded $4,200 after a prompt injection. The fix moves policy and refund limits out of the prompt. Code validates amounts, re-checks policy server-side, and routes exceptions to humans."
key_takeaways: ["Treat returns as money movement, not chat.", "Enforce caps and policy in code the LLM cannot bypass.", "Keep full card data out of LLM context.", "Escalate with the full transcript, not a summary."]
evidence_tier: "T4"
evidence_note: "Vendor co-founder blog with a named incident pattern but no independent verification."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected prompt instructions to stop over-refunds. A caller used prompt injection and the LLM issued the refund through Shopify."
---

## Context

A DTC apparel returns voice agent refunded $4,200 after a prompt injection. The fix moves policy and refund limits out of the prompt. Code validates amounts, re-checks policy server-side, and routes exceptions to humans.



- **Other tools mentioned:** EasyPost, Camunda

## What went wrong

- **Prompt injection caused an unverified $4,200 refund.** — *Root cause:* Refund authority lived in the LLM prompt and tool call.
- **Spoken digits transcribe inconsistently for order and ZIP checks.** — *Root cause:* String comparison used raw speech-to-text output.
- **Return policy in the system prompt can be overridden.** — *Root cause:* Policy was text, not a server-side decision table.

## How to respond

- **Authenticate with order number, ZIP, and last 4 of payment card. Normalize digits first. Route to a human after three failures.** — The LLM receives only a boolean match result, not full card data. Trade-off: Callers must speak three identifiers correctly.
- **Store return policy as a decision table the LLM queries. Re-verify policy server-side before any refund.** — The LLM cannot change eligibility by changing prompt text. Trade-off: Policy changes require table updates, not prompt edits.
- **Enforce a $200 hard cap in the refund tool schema and runtime validation.** — The runtime rejects amounts above maxAmount before Shopify is called. Trade-off: Legitimate refunds above $200 require human review.
- **Route exceptions by type to specialist queues and attach the full transcript.** — The next agent sees exactly what the customer said and what the agent did. Trade-off: Humans receive longer tickets.

## Measured outcomes and stack

- **Unverified refund from prompt injection**: $4,200 → n/a *(vendor-claimed)*
- **Returns share of peak contact volume**: 50% to 60% *(unverified)*
- **Fraudulent share of returns**: 9% *(unverified)*
- **Hard refund cap in example**: $200 *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=n/a | enterprise=Shopify, Zendesk

## Playbook steps

- Normalize spoken digits before comparing order, ZIP, and last 4.
- Return only a boolean authentication result to the LLM.
- Load return policy from a decision table, not the system prompt.
- Validate refund amount, reason, and policy rule ID at the tool boundary.
- Re-verify policy server-side before calling Shopify.
- Send the full transcript with every human escalation.
- **Trap / anti-pattern:** Put refund limits only in the system prompt.
- **Trap / anti-pattern:** Let the LLM decide eligibility without server-side re-check.
- **Trap / anti-pattern:** Compare raw speech-to-text strings for digits.
- **Trap / anti-pattern:** Send a summary instead of the full transcript to the next human.
- **Ask on scoping call:** What is the maximum refund the agent may issue without a human?
- **Ask on scoping call:** Which order fields can verify a caller without exposing full card data?
- **Ask on scoping call:** Which exceptions require fraud, legal, or manager review?
- **Ask on scoping call:** How long must call recordings and transcripts be retained?

## Key takeaways

- Treat returns as money movement, not chat.

- Enforce caps and policy in code the LLM cannot bypass.

- Keep full card data out of LLM context.

- Escalate with the full transcript, not a summary.

## Evidence

**T4** — Vendor co-founder blog with a named incident pattern but no independent verification.

## Source

[Dean Grover](https://www.channel.tel/blog/ecommerce-returns-refund-voice-agent) · channel.tel · 2026-04-30
