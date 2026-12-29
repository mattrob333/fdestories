---
id: "em-dash-in-http-header-caused-24-hour-chat-outage"
title: "Em-Dash in HTTP Header Caused 24-Hour Chat Outage"
author: "Juste Thales Gnimavo"
organization: "ZeroSuite"
date: "2026-05-19"
url: "https://thalesandhisaictoclaude.com/deblo/how-we-built-deblo-em-dash-killed-production"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "latency-cost"]
software_types: ["copilot-assistant", "agentic-workflow"]
platforms_used: ["openai", "anthropic-claude", "google-gemini", "claude-code"]
engagement_phases: ["production-rollout", "evaluation-hardening"]
summary: "Déblo chat failed silently on web and mobile for 24 hours. A non-ASCII X-Title header raised UnicodeEncodeError in httpx before any request left the backend. A 6-line fix replaced the header value with ASCII."
key_takeaways: ["A single non-ASCII character in a header can block all requests.", "Silent failure needs backend trace, not UI guessing.", "Probe settings must match production settings."]
evidence_tier: "T2"
evidence_note: "First-hand postmortem by CEO and Claude Code instance with Sentry trace and code excerpts."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a reasoning model change to Gemini 3.5 Flash caused silence. The bug predated the model swap and came from a branding commit that added é and — to an HTTP header."
---

## Context

Déblo chat failed silently on web and mobile for 24 hours. A non-ASCII X-Title header raised UnicodeEncodeError in httpx before any request left the backend. A 6-line fix replaced the header value with ASCII.



- **Other tools mentioned:** OpenRouter, httpx, Easypanel, Sentry, Claude Opus 4.7

## What went wrong

- **Chat UI showed no spinner, tokens, or error on all surfaces.** — *Root cause:* httpx raised UnicodeEncodeError on non-ASCII X-Title header before request sent.
- **Initial diagnosis blamed reasoning model consuming max_tokens.** — *Root cause:* Probe used max_tokens=50 instead of production 4000, and bug predated model swap.
- **Backend logs and frontend Sentry showed no errors initially.** — *Root cause:* Exception occurred before SSE stream started, so frontend received zero bytes.

## How they fixed it

- **Changed X-Title header to ASCII-only value while keeping diacritics in user-facing copy.** — httpx could encode header as ASCII and request left backend. Trade-off: Header branding loses accents and em dash.
- **Reproduced error locally with httpx build_request using same header.** — Local error matched Sentry word for word.

## Measured outcomes and stack

- **Outage duration**: 24 hours *(first-hand)*
- **Fix size**: 6-line fix *(first-hand)*
- **Production max_tokens**: 50 in probe → 4000 *(first-hand)*
- **Stack:** models=Gemini 3.5 Flash, OpenRouter | orchestration/RAG=httpx streaming client | enterprise=Easypanel, Sentry

## Playbook steps

- Check Sentry backend traces when UI shows silence and logs look green.
- Reproduce header encoding locally with same client library and values.
- Use git blame on failing line to find recent branding or config change.
- Keep non-ASCII text in UI copy only. Use ASCII for HTTP header values.
- Test probes at production token and timeout settings.
- **Trap / anti-pattern:** Blaming model reasoning behavior without checking production settings.
- **Trap / anti-pattern:** Putting marketing copy with diacritics in HTTP headers.
- **Trap / anti-pattern:** Treating silent UI as network or auth failure without backend trace.
- **Ask on scoping call:** Which strings cross HTTP wire format and require ASCII?
- **Ask on scoping call:** Does frontend show an error when SSE stream yields zero bytes?
- **Ask on scoping call:** Are backend exceptions captured before response body starts?

## Key takeaways

- A single non-ASCII character in a header can block all requests.

- Silent failure needs backend trace, not UI guessing.

- Probe settings must match production settings.

## Evidence

**T2** — First-hand postmortem by CEO and Claude Code instance with Sentry trace and code excerpts.

## Source

[Juste Thales Gnimavo](https://thalesandhisaictoclaude.com/deblo/how-we-built-deblo-em-dash-killed-production) · ZeroSuite · 2026-05-19
