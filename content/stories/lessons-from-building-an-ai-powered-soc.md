---
id: "lessons-from-building-an-ai-powered-soc"
title: "Lessons from Building an AI-Powered SOC"
author: "Aaron Jewitt"
organization: "Elastic / BSides Frankfurt"
date: "unknown"
url: "https://bsidesfrankfurt.org/files/2026/bsides-frankfurt-agentic-soc-aaron-jewitt.pdf"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["soc-alert-triage", "agent-excessive-agency", "hallucination-reliability", "latency-cost", "security-compliance-rbac"]
software_types: ["soc-triage-automation", "agent-security-guardrails"]
platforms_used: ["mcp", "openai-codex", "anthropic-claude", "elasticsearch", "google-gemini"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "security-governance"]
summary: "Aaron Jewitt describes building an AI-powered SOC at Elastic. He favors deterministic workflows over autonomous agents. He warns that prompt restrictions do not enforce safety and that analysts must retain control of response actions."
key_takeaways: ["Workflows control decisions. Agents decide at runtime.", "The harness must simulate memory by resending context each call.", "External code enforces limits. Prompts only suggest them.", "Trust falls when an assistant is wrong often, and use falls with trust."]
evidence_tier: "T2"
evidence_note: "Named Elastic principal detection engineer presenting first-hand SOC lessons."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected agents to decide their own path at runtime. In practice, deterministic code gave a reviewed, repeatable path and kept the model to classification, summarization, and drafting."
---

## Context

Aaron Jewitt describes building an AI-powered SOC at Elastic. He favors deterministic workflows over autonomous agents. He warns that prompt restrictions do not enforce safety and that analysts must retain control of response actions.



- **Other tools mentioned:** Elastic

## What went wrong

- **LLMs are stateless and probabilistic, not fact lookups.** — *Root cause:* Each call starts blank and the model predicts plausible text.
- **Raw JSON and XML logs cost more tokens than plain text or markdown.** — *Root cause:* Log lines, base64, and raw JSON split less efficiently into tokens.
- **Prompt restrictions are only suggestions.** — *Root cause:* Agents can ignore instructions such as do not delete, and harness controls can be bypassed.
- **Untrusted agent output can be reported as true.** — *Root cause:* Better agents earn more trust, so analysts check their work less.
- **Shadow AI causes data leakage and legal risk.** — *Root cause:* Employees use personal accounts when no sanctioned tools exist.

## How to respond

- **Use deterministic workflows and scripts instead of autonomous agents.** — Same input takes the same route, and paths can be unit tested, replayed, and audited. Trade-off: Less runtime flexibility, but the path is known in advance.
- **Use the cheapest model that gets the job done accurately.** — Breaking a big task into smaller parts allows smaller models for each part. Trade-off: Smaller models are faster and cheaper but less capable.
- **Parse logs before sending them to the model.** — Plain text and markdown use fewer tokens than raw JSON or XML. Trade-off: Adds preprocessing code.
- **Restrict agents with external code, not prompt text.** — Restrict API key permissions and use external hooks with human-in-the-loop requirements. Trade-off: Requires API permission and hook design.
- **Keep humans in control of alert closure and response actions.** — Prevents an agent from closing all alerts or isolating the wrong host. Trade-off: Slower than full automation.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=Deterministic workflows and scripts, MCP tools | enterprise=Elastic

## Playbook steps

- Define tokens, context window, models, tools, MCP, and skills before building.
- Parse raw logs into plain text or markdown before sending them to a model.
- Build deterministic workflows and use the LLM only as a step.
- Use the cheapest model that meets accuracy for each sub-task.
- Enforce limits with API key permissions and external human-in-the-loop hooks.
- Require human review before closing alerts or taking response actions.
- **Trap / anti-pattern:** Letting the model pick tools, order, and stopping conditions.
- **Trap / anti-pattern:** Sending raw JSON or XML logs directly to the model.
- **Trap / anti-pattern:** Treating prompt restrictions as security controls.
- **Trap / anti-pattern:** Allowing an agent to close alerts or isolate hosts without human review.
- **Trap / anti-pattern:** Copying an agent report and presenting it as your own work.
- **Ask on scoping call:** Which steps must stay deterministic and human-reviewed?
- **Ask on scoping call:** What API permissions should the agent never hold?
- **Ask on scoping call:** What token budget applies per alert or investigation?
- **Ask on scoping call:** Which model fits each sub-task at acceptable accuracy?
- **Ask on scoping call:** How will analysts verify agent output before acting on it?

## Key takeaways

- Workflows control decisions. Agents decide at runtime.

- The harness must simulate memory by resending context each call.

- External code enforces limits. Prompts only suggest them.

- Trust falls when an assistant is wrong often, and use falls with trust.

## Evidence

**T2** — Named Elastic principal detection engineer presenting first-hand SOC lessons.

## Source

[Aaron Jewitt](https://bsidesfrankfurt.org/files/2026/bsides-frankfurt-agentic-soc-aaron-jewitt.pdf) · Elastic / BSides Frankfurt · unknown
