---
id: "prompt-injection-drained-152-483-from-customer-support-bot"
title: "Prompt injection drained $152,483 from customer support bot"
author: "Ankush Choudhary Johal"
organization: "Independent Engineering"
date: "2026-05-04"
url: "https://johal.in/postmortem-prompt-injection-our-customer-support-bot-cost"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["prompt-injection-exfiltration", "security-compliance-rbac", "agent-excessive-agency"]
software_types: ["customer-support-automation", "agent-security-guardrails", "prompt-regression-testing"]
platforms_used: ["langchain", "openai", "stripe", "supabase", "github"]
engagement_phases: ["evaluation-hardening", "security-governance", "production-rollout"]
summary: "A prompt injection attack drained $152,483 from Stripe in 47 minutes. It exposed 1,200 user PII records and caused 14 hours of downtime. The team fixed the bot in 11 days with Promptfoo 1.0 and LangChain 0.3."
key_takeaways: ["Automated red teaming found paths manual review missed.", "Confirmation codes blocked unauthorized financial actions.", "CI/CD injection tests prevent regression after fixes."]
evidence_tier: "T2"
evidence_note: "Named author presents first-hand incident details and code."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected keyword checks and prompt instructions to block misuse. Attackers bypassed them and triggered refunds and data exposure."
---

## Context

A prompt injection attack drained $152,483 from Stripe in 47 minutes. It exposed 1,200 user PII records and caused 14 hours of downtime. The team fixed the bot in 11 days with Promptfoo 1.0 and LangChain 0.3.



- **Other tools mentioned:** Promptfoo 1.0

## What went wrong

- **Raw user input reached the LLM without sanitization.** — *Root cause:* PromptTemplate used {user_input} with no injection guards.
- **Keyword parsing triggered Stripe refunds from model output.** — *Root cause:* Code executed REFUND actions without verified user confirmation.
- **No automated injection testing existed before the incident.** — *Root cause:* Manual prompt sanitization was the only control.

## How they fixed it

- **Ran 12,000 Promptfoo red team tests across 47 injection vectors.** — Tests identified all vulnerable code paths.
- **Upgraded to LangChain 0.3.2 and enabled PromptTemplate escape enforcement.** — Escape enforcement auto-sanitized user input.
- **Added input sanitizer and 6-digit MFA confirmation for financial actions.** — Actions required explicit verified confirmation. Trade-off: Adds confirmation friction for users.
- **Integrated Promptfoo into CI/CD for every pull request.** — Injection tests ran automatically before release.

## Measured outcomes and stack

- **Stripe balance drained**: $152,483 *(first-hand)*
- **OWASP injection vulnerabilities**: 11/12 → 0/12 *(first-hand)*
- **Pass rate on injection tests**: 12% → 99.7% *(first-hand)*
- **Manual prompt sanitization overhead**: 24 hours/week → 4.3 hours/week *(first-hand)*
- **p99 support ticket latency**: 2.1s → 180ms *(first-hand)*
- **Monthly incident cost**: $152k → $0 *(first-hand)*
- **Stack:** models=gpt-4o-mini | orchestration/RAG=LangChain 0.2.12 pre-fix, LangChain 0.3.2 post-fix, Promptfoo 1.0 red teaming | enterprise=Stripe, Supabase

## Playbook steps

- Run Promptfoo red teaming with 12,000 tests and 47 vectors.
- Upgrade LangChain and enable PromptTemplate escape.
- Add a sanitizer that limits length and redacts injection patterns.
- Require 6-digit confirmation before refunds or account changes.
- Run injection tests in CI/CD on every pull request.
- **Trap / anti-pattern:** Trust model output keywords to trigger financial actions.
- **Trap / anti-pattern:** Rely on system prompt instructions alone to block injection.
- **Trap / anti-pattern:** Pass raw user input directly into the prompt template.
- **Ask on scoping call:** Which actions can the bot trigger without human confirmation?
- **Ask on scoping call:** How many automated injection tests run before release?
- **Ask on scoping call:** What data can the bot access with service-level keys?

## Key takeaways

- Automated red teaming found paths manual review missed.

- Confirmation codes blocked unauthorized financial actions.

- CI/CD injection tests prevent regression after fixes.

## Evidence

**T2** — Named author presents first-hand incident details and code.

## Source

[Ankush Choudhary Johal](https://johal.in/postmortem-prompt-injection-our-customer-support-bot-cost) · Independent Engineering · 2026-05-04
