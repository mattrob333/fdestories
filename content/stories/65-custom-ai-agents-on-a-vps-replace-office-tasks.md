---
id: "65-custom-ai-agents-on-a-vps-replace-office-tasks"
title: "65 Custom AI Agents on a VPS Replace Office Tasks With Manual Approval"
author: "Amer Batal"
organization: "The Cash Poor, Asset Rich Podcast"
date: "2026-10-27"
url: "https://exa.ai/library/podcast/rrlmhqm2k1y/episode/f7f6vmdbdc0"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["workflow-orchestration", "agent-excessive-agency", "user-adoption-change-mgmt"]
software_types: ["agentic-workflow", "copilot-assistant"]
platforms_used: ["anthropic-claude", "openai", "mcp", "slack", "google-gemini"]
engagement_phases: ["prototype-poc", "production-rollout", "security-governance", "handoff-maintenance"]
summary: "Amer Batal runs over 65 custom agents on a 24/7 virtual private server in New Jersey. He built each agent from scratch with Claude for tasks such as email drafting, contact sync, underwriting, and offering memorandums. No agent sends email or transfers money automatically. He reviews and approves drafts manually."
key_takeaways: ["Custom agents need a specific task and SOP.", "Manual approval blocks autonomous email and payment risk.", "The operator still runs the system after deployment."]
evidence_tier: "T3"
evidence_note: "Named podcast guest describes his own agent setup first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "He expected agents to replace employees for specific tasks. In practice, he still operates the system and must approve outputs manually."
---

## Context

Amer Batal runs over 65 custom agents on a 24/7 virtual private server in New Jersey. He built each agent from scratch with Claude for tasks such as email drafting, contact sync, underwriting, and offering memorandums. No agent sends email or transfers money automatically. He reviews and approves drafts manually.



- **Other tools mentioned:** Dots, Grok

## What went wrong

- **Agents must not act autonomously on email or money.** — *Root cause:* Risk of incorrect or unauthorized actions by agents.
- **Bad code produces bad agent output.** — *Root cause:* Agent quality depends on code quality.

## How to respond

- **Lock all email sending and money transfers to manual approval.** — Agents draft responses and place them in a draft folder for review. Trade-off: Operator must review every draft before release.
- **Give each agent a specific task and a clear SOP.** — Agents follow defined workflow steps continuously. Trade-off: Each agent must be built manually from scratch.

## Measured outcomes and stack

- **Agents running**: over 65 agents *(first-hand)*
- **Time saved on a single deal by one agent**: Three to four days *(first-hand)*
- **Lines of code**: 64,732 lines *(first-hand)*
- **Previous office employees**: 20 to 30 office employees → n/a *(first-hand)*
- **Stack:** models=Claude, OpenAI Dots | orchestration/RAG=Custom agents built from scratch, Standard Operating Procedures | enterprise=Email, iPhone contacts

## Playbook steps

- Define one specific task for each agent.
- Write a clear SOP with steps to do and not do.
- Build the agent from scratch with Claude.
- Run agents on a 24/7 virtual private server.
- Route all email and money actions to manual approval.
- Review drafts before sending.
- **Trap / anti-pattern:** Do not allow agents to send email automatically.
- **Trap / anti-pattern:** Do not allow agents to transfer money automatically.
- **Trap / anti-pattern:** Do not assume bad code will still produce good output.
- **Ask on scoping call:** Which single task should the first agent handle?
- **Ask on scoping call:** What SOP steps must the agent follow?
- **Ask on scoping call:** Which actions require manual approval?
- **Ask on scoping call:** Where will the agent run 24/7?

## Key takeaways

- Custom agents need a specific task and SOP.

- Manual approval blocks autonomous email and payment risk.

- The operator still runs the system after deployment.

## Evidence

**T3** — Named podcast guest describes his own agent setup first-hand.

## Source

[Amer Batal](https://exa.ai/library/podcast/rrlmhqm2k1y/episode/f7f6vmdbdc0) · The Cash Poor, Asset Rich Podcast · 2026-10-27
