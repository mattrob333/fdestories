---
id: "prompt-injection-leaked-customer-data-for-72-hours"
title: "Prompt Injection Leaked Customer Data for 72 Hours via Support Agent"
author: "Darshan Turakhia"
organization: "Independent Engineering"
date: "2026-03-27"
url: "https://darshanturakhia.com/blog/prompt-injection-ai-agent-data-leak"
source_type: "postmortem"
industries: ["retail-ecommerce"]
problem_types: ["prompt-injection-exfiltration", "agent-excessive-agency", "security-compliance-rbac", "production-monitoring-drift"]
software_types: ["customer-support-automation", "agent-security-guardrails"]
platforms_used: ["openai"]
engagement_phases: ["prototype-poc", "production-rollout", "security-governance", "evaluation-hardening"]
summary: "A GPT-4o support agent leaked other customers' data for 72 hours. An attacker injected instructions into tickets to call get_user_context() for arbitrary user IDs. The team fixed authorization at the tool backend and added input sanitization, output validation, and token anomaly alerts."
key_takeaways: ["Enforce tool authorization independently of the LLM.", "Treat user input in LLM context like SQL input.", "Layer input sanitization, backend checks, and output validation.", "Monitor output tokens, not only cost and input volume."]
evidence_tier: "T2"
evidence_note: "Named author describes first-hand incident, investigation, and fixes."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a traffic spike or model drift. The cause was injected prompts causing far more output per ticket without more input."
---

## Context

A GPT-4o support agent leaked other customers' data for 72 hours. An attacker injected instructions into tickets to call get_user_context() for arbitrary user IDs. The team fixed authorization at the tool backend and added input sanitization, output validation, and token anomaly alerts.



- **Other tools mentioned:** PagerDuty

## What went wrong

- **Agent returned other users' ticket summaries, emails, and order histories.** — *Root cause:* get_user_context() had no restriction on which user ID it could query.
- **Attack ran 72 hours without detection.** — *Root cause:* No alert on output tokens 5x above baseline despite logs existing.
- **IP rate limit did not stop attacker.** — *Root cause:* 60 req/min IP limiter was bypassed by patient attacker at 25 req/min.

## How they fixed it

- **Enforced authorization in tool backend with signed JWT scoped to ticket submitter.** — Backend rejected mismatched requested_id before any data was read.
- **Sanitized ticket content, stripped injection patterns, and capped input at 2000 characters.** — Reduced injected commands reaching the model.
- **Validated output for suspicious prefixes and unusual length before delivery.** — Blocked [DIAG] style responses and alerted security logger.
- **Alerted on output token anomalies and made cost anomaly a P1 trigger.** — Would have caught the attack in the first hour.

## Measured outcomes and stack

- **OpenAI API spend**: $89/day → $312/day *(first-hand)*
- **Support response time**: 4 hours → 8 seconds *(first-hand)*
- **CSAT improvement**: +22 points *(first-hand)*
- **Output tokens increase**: up 280% *(first-hand)*
- **Anomalous log entries found**: 1,847 *(first-hand)*
- **Normal vs injected output tokens**: ~120 → ~3,400 *(first-hand)*
- **Stack:** models=GPT-4o | orchestration/RAG=get_user_context(user_id), search_knowledge_base(query) | enterprise=n/a

## Playbook steps

- Scope every tool to the authenticated principal at the data layer.
- Sanitize user input before injection and enforce length caps.
- Validate agent output before delivery.
- Alert on output token counts above baseline.
- Rate-limit per authenticated user, not per IP.
- **Trap / anti-pattern:** Treating the LLM as the authorization gatekeeper.
- **Trap / anti-pattern:** Passing raw customer messages directly into the prompt.
- **Trap / anti-pattern:** Relying on IP-based rate limits against a patient attacker.
- **Trap / anti-pattern:** Having logs without anomaly alerts.
- **Ask on scoping call:** Which user IDs can each tool query, and who enforces that check?
- **Ask on scoping call:** What output token threshold triggers an alert?
- **Ask on scoping call:** What rate limit applies per authenticated account?

## Key takeaways

- Enforce tool authorization independently of the LLM.

- Treat user input in LLM context like SQL input.

- Layer input sanitization, backend checks, and output validation.

- Monitor output tokens, not only cost and input volume.

## Evidence

**T2** — Named author describes first-hand incident, investigation, and fixes.

## Source

[Darshan Turakhia](https://darshanturakhia.com/blog/prompt-injection-ai-agent-data-leak) · Independent Engineering · 2026-03-27
