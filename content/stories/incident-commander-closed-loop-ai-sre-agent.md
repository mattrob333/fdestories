---
id: "incident-commander-closed-loop-ai-sre-agent"
title: "Incident Commander: Closed-Loop AI SRE Agent with LangGraph and Evidence Verification"
author: "Pranav Gaikwad"
organization: "DEV Community"
date: "2026-12-27"
url: "https://dev.to/pranav_g/incident-commander-closed-loop-ai-sre-agent-with-langgraph-sentry-agent-tracing-neuro-symbolic-2l3n"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "prompt-injection-exfiltration", "agent-excessive-agency", "evaluation-measurement", "production-monitoring-drift"]
software_types: ["sre-incident-investigation", "agent-security-guardrails", "llm-evaluation-harness"]
platforms_used: ["langgraph", "mcp", "github", "slack", "linear", "ollama", "google-gemini", "openai", "anthropic-claude", "docker"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "security-governance", "production-rollout"]
summary: "The author built an SRE agent that ingests Sentry webhooks through one LangGraph state machine. The system ranks commits with deterministic scoring before LLM reasoning. An independent verifier checks evidence, and human approval gates hotfix PR creation. Post-fix tests and error-rate checks verify remediation."
key_takeaways: ["Deterministic scoring before LLM reasoning reduces false blame.", "An independent verifier must check SHAs and fetch status, not trust model output.", "Checkpointed approval gates make autonomous hotfixes auditable and resumable.", "Post-remediation verification must use isolated tests and telemetry deltas."]
evidence_tier: "T2"
evidence_note: "Named author describes first-hand hackathon build and benchmark."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The author expected LLM-only incident demos to summarize traces and propose fixes. In production, that risks blaming innocent commits during outages and claiming unverified fixes. The build therefore added deterministic scoring, evidence checks, and approval gates."
---

## Context

The author built an SRE agent that ingests Sentry webhooks through one LangGraph state machine. The system ranks commits with deterministic scoring before LLM reasoning. An independent verifier checks evidence, and human approval gates hotfix PR creation. Post-fix tests and error-rate checks verify remediation.



- **Other tools mentioned:** Sentry, SQLite, Pydantic, pytest, React

## What went wrong

- **LLM forced to pick a culprit commit during infrastructure outages could blame an innocent recent PR.** — *Root cause:* LLM reasoning without deterministic temporal and path evidence checks.
- **Unverified actions: proposing patches or claiming resolution without trace visibility, diff validation, approval, or telemetry checks.** — *Root cause:* No approval gate or post-fix verification in demo-style agents.
- **Untrusted commit messages, authors, and diffs could influence model reasoning.** — *Root cause:* Untrusted data passed into prompts without delimiters or schema validation.

## How to respond

- **Rank candidate commits before LLM calls with weighted time, path, line, and diff scores. Commits after alert timestamp receive 0.0.** — Deterministic evidence narrows candidates and enforces temporal causality. Trade-off: Requires commit fetching and AST/diff parsing before reasoning.
- **Add EvidenceVerifier to strip hallucinated SHAs, cap confidence at 0.20, and force human review when SHA is not in fetched commit map.** — Independent check separates model output from fetched evidence. Trade-off: More hypotheses are escalated to humans.
- **Persist LangGraph checkpoints in SQLite and pause before hotfix generation for approve or reject via API.** — Investigations survive restarts and require human approval before PR creation. Trade-off: Adds state persistence and resume handling.
- **Verify remediation in isolated directory or Docker with no network, run tests, probe health, and compare baseline vs post-fix error rates.** — Resolution status comes from tests and telemetry, not model assertion. Trade-off: Slower than claiming success from patch generation.

## Measured outcomes and stack

- **Top-1 RCA Accuracy**: 100.0% (32/32) *(vendor-claimed)*
- **Abstention Accuracy (Infra Outages)**: 100.0% *(vendor-claimed)*
- **Outage False-Positive Rate**: 0.0% *(vendor-claimed)*
- **Latency mean / p50 / p95**: 9.7ms / 8.4ms / 23.3ms *(vendor-claimed)*
- **Stack:** models=Ollama, Gemini, GPT, Claude, DeepSeek | orchestration/RAG=LangGraph, PersistentSQLiteCheckpointSaver, CorrelationScorer, EvidenceVerifier, MCP stdio server | enterprise=Sentry, GitHub, Slack, Linear

## Playbook steps

- Verify Sentry webhook HMAC and idempotency key, then return HTTP 202.
- Gather paginated GitHub commits with bounded concurrency and record fetch status.
- Score commits deterministically before LLM reasoning.
- Wrap untrusted commit data in delimiters and validate model output against a strict schema.
- Run independent evidence verification before dispatch.
- Escalate low confidence, external outages, or verifier rejections to humans.
- **Trap / anti-pattern:** Do not force an LLM to name a culprit commit during an infrastructure outage.
- **Trap / anti-pattern:** Do not claim incident resolved without post-fix tests and telemetry.
- **Trap / anti-pattern:** Do not certify an external outage when GitHub fetch failed.
- **Trap / anti-pattern:** Do not use datetime.now() for invalid commit timestamps.
- **Trap / anti-pattern:** Do not return a fake hardcoded PR URL in sandbox mode.
- **Ask on scoping call:** Which systems provide authoritative commit, trace, and health evidence?
- **Ask on scoping call:** What confidence threshold triggers human escalation?
- **Ask on scoping call:** Which changes require human approval before PR creation?
- **Ask on scoping call:** How will post-fix success be measured against baseline error rates?

## Key takeaways

- Deterministic scoring before LLM reasoning reduces false blame.

- An independent verifier must check SHAs and fetch status, not trust model output.

- Checkpointed approval gates make autonomous hotfixes auditable and resumable.

- Post-remediation verification must use isolated tests and telemetry deltas.

## Evidence

**T2** — Named author describes first-hand hackathon build and benchmark.

## Source

[Pranav Gaikwad](https://dev.to/pranav_g/incident-commander-closed-loop-ai-sre-agent-with-langgraph-sentry-agent-tracing-neuro-symbolic-2l3n) · DEV Community · 2026-12-27
