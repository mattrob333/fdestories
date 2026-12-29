---
id: "debugging-production-with-ai-agents-context-evidence"
title: "Debugging Production With AI Agents: Context, Evidence, and Steering"
author: "Arseniy Potapov"
organization: "Independent Engineering"
date: "2026-11-09"
url: "https://potapov.dev/blog/debugging-with-ai/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "evaluation-measurement", "latency-cost", "handoff-maintainability"]
software_types: ["agentic-workflow", "sre-incident-investigation", "code-engineering-ai"]
platforms_used: ["slack", "github", "claude-code", "openai-codex", "anthropic-claude", "docker", "datadog"]
engagement_phases: ["discovery-scoping", "production-rollout", "handoff-maintenance"]
summary: "The author hands production incidents to an AI agent with pointers to recent changes, likely causes, and suspect controls. The agent searches logs, messages, and code history, then proposes a fix for human steering. A June outage showed two confident explanations could both be wrong without a measurement."
key_takeaways: ["Diagnosis quality tracks context quality.", "A measurement settles competing stories better than more digging.", "Read-only, bounded access makes agent data access practical.", "The human job shifts to context, data pipes, and steering."]
evidence_tier: "T2"
evidence_note: "Named author describes first-hand production debugging work."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The author expected the agent to identify the cause from log silence and history. The agent and author both misread the silence, and a timing measurement showed the runner event loop froze."
---

## Context

The author hands production incidents to an AI agent with pointers to recent changes, likely causes, and suspect controls. The agent searches logs, messages, and code history, then proposes a fix for human steering. A June outage showed two confident explanations could both be wrong without a measurement.



- **Other tools mentioned:** Sentry, Fireflies, Gmail, Takt, Maestro, CloudWatch Logs, supervisorctl

## What went wrong

- **Agent diagnosed from log silence without a completed timestamp.** — *Root cause:* Runner logged the start of a post-create step but not its end.
- **Sub-agents used develop-environment errors as production evidence.** — *Root cause:* Sub-agent briefs lacked a mandatory production environment filter.
- **Blanket exception handlers swallowed tracebacks needed for diagnosis.** — *Root cause:* Code logged only the error message and lost the full exception.
- **Two real fixes shipped but the symptom stayed.** — *Root cause:* A blocking subprocess froze the async dispatch handler and event loop.

## How to respond

- **Gather Slack, transcripts, email, GitHub, and wiki context in one parallel batch before log work.** — The timeline showed symptom history, prior attempts, and design decisions. Trade-off: Requires authentication and query rules for every source.
- **Require a citation for every claim and add instrumentation when evidence is missing.** — It forced a measurement instead of another confident story. Trade-off: Slows the first pass until logs and timings exist.
- **Give the agent read-only credentials and one bounded query with a time window and error filter.** — It limited blast radius while giving the agent direct data access. Trade-off: Setup cost for each source and profile.
- **Use a closed set of root causes with evidence signatures for a job pipeline.** — It stopped the agent inventing a fourth cause. Trade-off: The set only covers known failure modes for that pipeline.
- **Ban try/except by default so full traces reach Sentry.** — Full tracebacks flowed to the error tracker the agent reads. Trade-off: Less local error handling in code.

## Measured outcomes and stack

- **Time from Slack ping to production fix for auth cache gate revert**: about ten minutes *(first-hand)*
- **Disk use after cleanup of leaked clones**: 688 GB → 69 GB *(first-hand)*
- **Leaked clones found in cleanup**: 35 near-identical 9.8 GB clones *(first-hand)*
- **Manual restarts during June 19-20 outage**: fourteen manual supervisorctl restart runs *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Claude Code, Codex, custom gather-communication-context skill | enterprise=GitHub, Slack, Sentry, CloudWatch Logs, Gmail, Fireflies

## Playbook steps

- Start with three pointers: recent merges, a hypothesis to kill first, and a suspect control.
- Run a parallel context gather across Slack, transcripts, email, GitHub, and the wiki.
- Give the agent read-only access and one bounded query with a time window and error filter.
- Ask first for a cited timeline, then for competing hypotheses and the measurement that separates them.
- Require a citation for every claim; add a log line or timing when evidence is missing.
- Steer when the agent becomes confident about the wrong cause.
- **Trap / anti-pattern:** Treating log silence as proof of a specific cause.
- **Trap / anti-pattern:** Letting sub-agents cite develop-environment errors for a production incident.
- **Trap / anti-pattern:** Logging only an error message and swallowing the traceback.
- **Trap / anti-pattern:** Shipping two real fixes and assuming the remaining symptom is solved.
- **Trap / anti-pattern:** Restarting services by hand without recording the pattern.
- **Ask on scoping call:** Which sources can the agent read: logs, error tracker, database, messages, and code history?
- **Ask on scoping call:** Can credentials be read-only and scoped to one time window and log group?
- **Ask on scoping call:** What is the closed set of known failure modes for this pipeline?
- **Ask on scoping call:** Where do full tracebacks go, and do exception handlers preserve them?
- **Ask on scoping call:** Who steers the agent when it becomes confident about the wrong cause?

## Key takeaways

- Diagnosis quality tracks context quality.

- A measurement settles competing stories better than more digging.

- Read-only, bounded access makes agent data access practical.

- The human job shifts to context, data pipes, and steering.

## Evidence

**T2** — Named author describes first-hand production debugging work.

## Source

[Arseniy Potapov](https://potapov.dev/blog/debugging-with-ai/) · Independent Engineering · 2026-11-09
