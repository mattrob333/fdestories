---
id: "intercom-doubled-engineering-throughput-with-claude-code"
title: "Intercom doubled engineering throughput with Claude Code and internal AI skills"
author: "Brian Scanlan"
organization: "exa.ai"
date: "2026-06-15"
url: "https://exa.ai/library/podcast/nkpk6pnzcb8/episode/z967mtgp5l8"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["user-adoption-change-mgmt", "legacy-integration", "evaluation-measurement", "agent-excessive-agency"]
software_types: ["code-engineering-ai"]
platforms_used: ["claude-code", "anthropic-claude", "intercom", "snowflake", "glean", "slack", "github"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Intercom standardized engineering on Claude Code. The team built hundreds of internal AI skills. PR throughput rose sharply over nine to sixteen months. The team also added agent approvals for low-risk changes."
key_takeaways: ["Standardization made skills reusable across teams.", "Small testable skills beat open-ended agent prompts.", "Approval capacity must scale with agent authoring.", "Enablement needs full-time staff, not only tool access."]
evidence_tier: "T3"
evidence_note: "Named podcast guest describes Intercom's first-hand adoption work."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected uneven adoption across a large legacy codebase. Adoption stayed uneven, so the team staffed enablement full time and repeated leadership messaging."
---

## Context

Intercom standardized engineering on Claude Code. The team built hundreds of internal AI skills. PR throughput rose sharply over nine to sixteen months. The team also added agent approvals for low-risk changes.

## What went wrong

- **AI adoption was uneven across teams and maturity levels.** — *Root cause:* Initial barriers and unstable tooling required support.
- **PR approvals became a bottleneck after authoring shifted to agents.** — *Root cause:* Human review capacity did not scale with agent-authored PR volume.
- **Skills varied in quality and scope.** — *Root cause:* Open-ended skills were harder to test and reuse.

## How to respond

- **Standardized on one platform, Claude Code.** — A single platform made skills and enablement reusable. Trade-off: Reduced tool choice for teams.
- **Built hundreds of small, composable, testable internal skills.** — Small skills were easier to adopt and improve with telemetry. Trade-off: Required high quality bar and eval test files.
- **Staffed enablement full time and ran hackathons and enablement days.** — Support helped engineers pass initial barriers. Trade-off: Dedicated support cost.
- **Defined extremely safe PR types for fully agentic approval.** — Defined safety limits allowed production without human loop for selected changes. Trade-off: Only a minority of PRs qualified at first.

## Measured outcomes and stack

- **Engineering throughput**: Doubled in nine months *(first-hand)*
- **Pull request throughput**: Tripled over 16 months *(first-hand)*
- **Fully agentically approved PRs**: Around 17% *(first-hand)*
- **Stack:** models=Claude | orchestration/RAG=Claude Code skills | enterprise=Intercom legacy codebase

## Playbook steps

- Pick one coding agent platform and standardize on it.
- Build small, composable, testable skills with eval files.
- Staff enablement full time and run hackathons.
- Repeat leadership messaging on adoption expectations.
- Use telemetry to find used skills and gaps.
- Define safe PR classes before allowing agentic approval.
- **Trap / anti-pattern:** Letting teams adopt tools unevenly without support.
- **Trap / anti-pattern:** Building open-ended skills that cannot be tested.
- **Trap / anti-pattern:** Scaling agent authoring without fixing approval bottlenecks.
- **Trap / anti-pattern:** Gatekeeping non-core experiments too aggressively.
- **Ask on scoping call:** Which PR types are extremely safe for agentic approval?
- **Ask on scoping call:** What skills are core and need a high quality bar?
- **Ask on scoping call:** Who staffs enablement full time?
- **Ask on scoping call:** How will telemetry show skill use and gaps?

## Key takeaways

- Standardization made skills reusable across teams.

- Small testable skills beat open-ended agent prompts.

- Approval capacity must scale with agent authoring.

- Enablement needs full-time staff, not only tool access.

## Evidence

**T3** — Named podcast guest describes Intercom's first-hand adoption work.

## Source

[Brian Scanlan](https://exa.ai/library/podcast/nkpk6pnzcb8/episode/z967mtgp5l8) · exa.ai · 2026-06-15
