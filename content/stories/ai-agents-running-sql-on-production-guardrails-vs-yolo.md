---
id: "ai-agents-running-sql-on-production-guardrails-vs-yolo"
title: "AI agents running SQL on production: guardrails vs YOLO mode"
author: "SmundarBuddy"
organization: "reddit/r/dataengineering"
date: "2026-03-24"
url: "https://www.reddit.com/r/dataengineering/comments/1s22vr9/are_people_actually_letting_ai_agents_run_sql/"
source_type: "community-discussion"
industries: ["horizontal-enterprise"]
problem_types: ["agent-excessive-agency", "security-compliance-rbac", "latency-cost", "runaway-cost-loops", "semantic-business-logic"]
software_types: ["text-to-sql-analytics", "agentic-workflow"]
platforms_used: ["databricks-lakehouse", "databricks-genie", "snowflake", "github", "dbt", "claude-code", "anthropic-claude", "git"]
engagement_phases: ["security-governance", "production-rollout", "evaluation-hardening"]
summary: "Reddit data engineers debated whether AI agents should run SQL directly on production databases. Some teams allowed it with read-only roles, job kill controls, and restore features. Other teams restricted agents to code changes, replicas, or curated semantic layers."
key_takeaways: ["Read-only access does not prevent performance or cost damage.", "Curated layers and replicas reduce blast radius for agent queries.", "Approval gates matter for any non-read-only action.", "Code-based agent workflows add review and defined operations."]
evidence_tier: "T4"
evidence_note: "Anonymous Reddit comments with first-hand claims but no named organizations or verification."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Some commenters assumed read-only access made agent SQL safe. Others reported that unfiltered selects could still cause full scans, CPU spikes, queues, and high scan-based costs."
---

## Context

Reddit data engineers debated whether AI agents should run SQL directly on production databases. Some teams allowed it with read-only roles, job kill controls, and restore features. Other teams restricted agents to code changes, replicas, or curated semantic layers.

## What went wrong

- **Unrestricted agent SQL can trigger full scans and degrade production systems.** — *Root cause:* Agents and users can run selects without proper filters on large or poorly indexed tables.
- **Agents with direct connection strings can perform unintended writes or destructive actions.** — *Root cause:* Broad permissions and no approval step for non-read-only operations.
- **Databricks Genie accuracy and context limits were questioned for complex data.** — *Root cause:* Semantic information was too large for Unity Catalog metadata and context.
- **Data privacy and column-level access were under-addressed in read-only discussions.** — *Root cause:* Focus on performance and read-only roles instead of permissions and masking.

## How to respond

- **Use read-only roles, kill non-DQL jobs from certain users, and require approval for non-read-only actions.** — Limits destructive actions while allowing exploration. Trade-off: Adds friction for legitimate write or admin tasks.
- **Restrict agents to curated gold layers and pre-aggregated semantic datasets.** — Prevents queries from reaching expensive raw layers and reduces full-scan risk. Trade-off: Teams must maintain what data is exposed to LLMs.
- **Use read-only replicas instead of production for agent queries.** — Isolates agent load from live services. Trade-off: Data may be minutes out of date.
- **Let agents modify code through GitHub and keep production pipelines deterministic and tested.** — Uses defined API operations and review instead of direct database access. Trade-off: Slower than direct production changes.
- **Use Databricks table history, UNDROP, and admin-only schema drops.** — Provides rollback if an agent deletes data. Trade-off: Recovery window is limited to stated retention periods.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=Databricks Genie, vector index for metadata, semantic layer on pre-aggregated dataset | enterprise=Databricks, Snowflake, GitHub, dbt

## Playbook steps

- Grant agents read-only access by default.
- Block non-DQL jobs from agent service accounts.
- Require approval for grants, clones, and writes.
- Point agents to replicas or curated gold layers.
- Set job monitoring and kill controls for runaway queries.
- Restrict schema drops to platform admins.
- **Trap / anti-pattern:** Handing an agent a production connection string with broad permissions.
- **Trap / anti-pattern:** Treating read-only as sufficient without table and column restrictions.
- **Trap / anti-pattern:** Allowing agents to run arbitrary SQL on live production tables.
- **Trap / anti-pattern:** Ignoring data privacy and column masking while debating performance.
- **Ask on scoping call:** Which tables and columns can the agent see?
- **Ask on scoping call:** Can the agent run writes, grants, or drops?
- **Ask on scoping call:** Does the agent query production, a replica, or a curated layer?
- **Ask on scoping call:** How do you kill runaway jobs and cap scan costs?
- **Ask on scoping call:** How do you restore data if the agent deletes it?

## Key takeaways

- Read-only access does not prevent performance or cost damage.

- Curated layers and replicas reduce blast radius for agent queries.

- Approval gates matter for any non-read-only action.

- Code-based agent workflows add review and defined operations.

## Evidence

**T4** — Anonymous Reddit comments with first-hand claims but no named organizations or verification.

## Source

[SmundarBuddy](https://www.reddit.com/r/dataengineering/comments/1s22vr9/are_people_actually_letting_ai_agents_run_sql/) · reddit/r/dataengineering · 2026-03-24
