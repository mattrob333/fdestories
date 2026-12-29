---
id: "letting-ai-debug-production-helpful-or-dangerous"
title: "Letting AI Debug Production: Helpful or Dangerous?"
author: "Mike Preston"
organization: "Independent Engineering"
date: "2026-06-26"
url: "https://mikepreston.org/writing/letting-ai-debug-production"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "agent-excessive-agency", "production-monitoring-drift", "security-compliance-rbac"]
software_types: ["sre-incident-investigation", "agent-security-guardrails"]
platforms_used: ["claude-code", "kubernetes", "docker", "slack", "anthropic-claude", "github"]
engagement_phases: ["production-rollout", "security-governance", "evaluation-hardening"]
summary: "An engineer used Claude Code to diagnose thousands of Python processes on a laptop. Claude gave confident but wrong answers for about twenty-five minutes before the engineer challenged it. The cause was a supply chain attack in the litellm package with a credential-stealing payload in a Python .pth file."
key_takeaways: ["AI was useful for procedural scaffolding while the engineer did the thinking.", "The most consequential step was a human refusing the AI's first answer.", "Read-only first and human approval for actions limit blast radius.", "Post-incident summarisation is lower risk than autonomous remediation."]
evidence_tier: "T5"
evidence_note: "Secondary essay recounting a named incident at FutureSearch without independent verification."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected AI diagnosis to identify the cause quickly. Claude instead matched the malicious base64 subprocess pattern to its own tool execution and gave wrong answers until the engineer forced a malicious-code hypothesis."
---

## Context

An engineer used Claude Code to diagnose thousands of Python processes on a laptop. Claude gave confident but wrong answers for about twenty-five minutes before the engineer challenged it. The cause was a supply chain attack in the litellm package with a credential-stealing payload in a Python .pth file.



- **Other tools mentioned:** litellm, PyPI, PagerDuty, incident.io AI SRE

## What went wrong

- **Claude Code gave confident, detailed, and substantially wrong diagnosis for roughly twenty-five minutes.** — *Root cause:* The base64-encoded subprocess pattern in litellm resembled Claude Code's own tool execution pattern.
- **AI lacks tacit operational context such as known memory leaks, recent deployment changes, and escalation policy changes.** — *Root cause:* That context is not present in logs, runbooks, or log streams.
- **AI may apply a fix from a similar past incident when the current cause differs.** — *Root cause:* Surface log similarity can hide a different structural cause, such as a network partition versus connection pool exhaustion.

## How to respond

- **Engineer explicitly asked Claude to consider that the code was malicious rather than legitimate.** — Analysis shifted and identification became fast and correct. Trade-off: Requires persistent scepticism under incident pressure.
- **Use read-only mode for initial investigation: query logs, metrics, traces, configurations, runbooks, and incident history.** — Most value in the first thirty minutes is diagnostic, not remedial. Trade-off: AI cannot restart services, modify configurations, issue kubectl commands, or use deployment tooling.
- **Keep human approval for actions and scope autonomous actions tightly.** — Human review occurs before changes set blast radius. Trade-off: Slower than autonomous remediation.

## Measured outcomes and stack

- **Duration of wrong AI diagnosis**: roughly twenty-five minutes *(unverified)*
- **Time from confirmation to public disclosure**: under ten minutes *(unverified)*
- **Python processes on laptop**: eleven thousand *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=n/a | enterprise=Kubernetes, Docker, PyPI, Slack, PagerDuty

## Playbook steps

- Start AI incident investigation in read-only mode.
- Use AI for log summarisation, runbook suggestion, and post-incident timeline generation.
- Treat AI-generated hypotheses as hypotheses, not conclusions.
- Require human approval before any state-changing action.
- Make loop width proportional to action reversibility.
- Log everything the AI does during an incident for audit.
- **Trap / anti-pattern:** Accepting a confident AI remediation plan without pushback.
- **Trap / anti-pattern:** Giving AI write access before diagnosis is settled.
- **Trap / anti-pattern:** Assuming human-in-the-loop is only a transitional state.
- **Trap / anti-pattern:** Applying a prior incident fix based only on log similarity.
- **Ask on scoping call:** Which actions are reversible and which are not?
- **Ask on scoping call:** What tacit service context is missing from logs and runbooks?
- **Ask on scoping call:** What read-only queries should the AI be allowed during investigation?
- **Ask on scoping call:** How will AI actions be logged and audited after the incident?

## Key takeaways

- AI was useful for procedural scaffolding while the engineer did the thinking.

- The most consequential step was a human refusing the AI's first answer.

- Read-only first and human approval for actions limit blast radius.

- Post-incident summarisation is lower risk than autonomous remediation.

## Evidence

**T5** — Secondary essay recounting a named incident at FutureSearch without independent verification.

## Source

[Mike Preston](https://mikepreston.org/writing/letting-ai-debug-production) · Independent Engineering · 2026-06-26
