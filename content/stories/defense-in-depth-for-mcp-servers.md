---
id: "defense-in-depth-for-mcp-servers"
title: "Supabase scopes MCP access after a prompt injection demonstration"
author: "Bil Harmer"
organization: "Supabase"
date: "2025-09-16"
url: "https://supabase.com/blog/defense-in-depth-mcp"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["prompt-injection-exfiltration", "security-compliance-rbac"]
software_types: ["agent-security-guardrails"]
platforms_used: ["supabase", "mcp", "cursor", "anthropic-claude"]
engagement_phases: ["security-governance"]
summary: "A disclosed demonstration highlighted the risk of agents receiving untrusted text alongside sensitive database access. Supabase described shipped access controls and recommended isolated data."
key_takeaways: ["Scope MCP tools and projects to the development task.", "Use isolated or anonymized data for agent development."]
evidence_tier: "T2"
evidence_note: "Supabase's CISO distinguishes the third-party demonstration from a reported customer breach and describes the available controls."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Supabase's CISO describes the security implications of connecting model-driven development tools to a database through MCP. A third-party demonstration raised concerns about stored prompt injection in a configuration with elevated privileges. Supabase's account says the tool operated with its configured database privileges and row-level security remained enforced.

## What went wrong

An agent can receive untrusted text while holding tool access to sensitive records. Supabase noted that a write restriction limits changes to the database, while the confidentiality question also depends on the reads available to the tool and what appears in the agent output. The post reports no known Supabase customer data leak through MCP.

## How they fixed it

Supabase introduced read-only mode, single-project scoping, and feature groups that restrict tool availability. It also tried warnings around query results and experimented with classifiers, describing these controls as partial risk reduction. The CISO recommended using development, staging, or anonymized datasets, keeping manual approvals enabled, and monitoring queries. The post listed additional access scopes and production-mode controls as future work. Its shipped controls and proposed environment practices cover different parts of the risk. The post describes the MCP implementation as open source and intended for self-hosting or hosting by a third party.

## Key takeaways

- Scope MCP tools and projects to the development task.
- Use isolated or anonymized data for agent development.

## Evidence

**T2**

Supabase's CISO distinguishes the third-party demonstration from a reported customer breach and describes the available controls.

## Source

[Bil Harmer](https://supabase.com/blog/defense-in-depth-mcp) · Supabase · 2025-09-16
