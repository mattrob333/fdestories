---
id: "spendesk-built-a-production-mcp-server-from-openapi"
title: "Spendesk Built a Production MCP Server from OpenAPI"
author: "Roberto Bianchi"
organization: "exa.ai"
date: "2026-11-04"
url: "https://exa.ai/library/podcast/7p8n1cpr8fv/episode/1m9w5hnr82h"
source_type: "interview-podcast"
industries: ["financial-services"]
problem_types: ["security-compliance-rbac", "legacy-integration", "stakeholder-alignment"]
software_types: ["agentic-workflow"]
platforms_used: ["mcp", "anthropic-claude", "openai", "google-gemini", "github"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "security-governance"]
summary: "Spendesk built an MCP server to connect company spend data to AI clients. The team reused its OpenAPI spec, OAuth, scopes, roles, and tenant boundaries. It shipped retrieval-only access first and gated write actions behind security review."
key_takeaways: ["Treat an MCP server as another API surface.", "Reuse the existing permission model.", "Ship read access before write access."]
evidence_tier: "T3"
evidence_note: "Named staff engineer guest describes first-hand Spendesk work."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected MCP to need a separate auth and permission stack. Reality showed MCP could reuse the existing app permission model and validation pipeline."
---

## Context

Spendesk built an MCP server to connect company spend data to AI clients. The team reused its OpenAPI spec, OAuth, scopes, roles, and tenant boundaries. It shipped retrieval-only access first and gated write actions behind security review.



- **Other tools mentioned:** Spendesk, Platformatic, Fastify

## What went wrong

- **AI clients needed safe access to sensitive financial data.** — *Root cause:* Customers requested a reliable way to connect Spendesk data to AI clients.
- **MCP tools needed granular user permissions.** — *Root cause:* Users had different read and write scopes in the existing app.
- **Schema changes could break agent tool calls.** — *Root cause:* OpenAPI changes needed detection before production use.

## How to respond

- **Generated type-safe clients from the OpenAPI spec.** — Schema changes fail in CI rather than in a broken agent call.
- **Reused existing OAuth, scopes, roles, and tenant boundaries.** — Users see the same data and actions as in the Spendesk app.
- **Shipped retrieval-only access first and gated write actions behind security review.** — Write actions required manual approval and explicit permission edits.
- **Ran internal workflows through the same validation and authorization pipeline as external AI calls.** — One pipeline enforced the same checks for all callers.

## Measured outcomes and stack

- **Stack:** models=Claude, GPT, Gemini | orchestration/RAG=MCP server, OpenAPI-generated type-safe clients, Platformatic MCP code, Fastify plugin | enterprise=Spendesk application, Existing OAuth and permission model

## Playbook steps

- Start from the existing OpenAPI spec.
- Generate type-safe clients and fail schema changes in CI.
- Reuse existing OAuth, scopes, roles, and tenant boundaries.
- Ship retrieval-only tools first.
- Gate write actions behind security review and manual approval.
- Route internal and external calls through one validation pipeline.
- **Trap / anti-pattern:** Build a second auth stack for MCP.
- **Trap / anti-pattern:** Expose write actions before security review.
- **Trap / anti-pattern:** Let MCP users see data they cannot see in the main app.
- **Ask on scoping call:** Which existing scopes and roles must MCP enforce?
- **Ask on scoping call:** Which tools are retrieval-only at launch?
- **Ask on scoping call:** Which write actions need manual approval?
- **Ask on scoping call:** How will schema changes be caught in CI?

## Key takeaways

- Treat an MCP server as another API surface.

- Reuse the existing permission model.

- Ship read access before write access.

## Evidence

**T3** — Named staff engineer guest describes first-hand Spendesk work.

## Source

[Roberto Bianchi](https://exa.ai/library/podcast/7p8n1cpr8fv/episode/1m9w5hnr82h) · exa.ai · 2026-11-04
