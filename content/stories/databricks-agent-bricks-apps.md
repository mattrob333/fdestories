---
id: "databricks-agent-bricks-apps"
title: "Getting a Databricks agent into users’ hands"
author: "Pascal Vogel and Evan Pandya"
organization: "Databricks"
date: "2026-03-16"
url: "https://databricks.com/blog/ship-quality-enterprise-ai-agents-business-users-agent-bricks-and-databricks-apps"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "hallucination-reliability", "security-compliance-rbac", "latency-cost", "stakeholder-alignment"]
software_types: ["agentic-workflow", "rag-enterprise-search", "copilot-assistant"]
platforms_used: ["databricks-lakehouse", "databricks-apps", "databricks-unity-catalog"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "security-governance", "production-rollout"]
summary: "Databricks shows how to connect an agent to a business application. A model that works in a notebook still needs user access controls and a usable interface."
key_takeaways: ["Expose a narrow task in the application and test it under the caller’s identity.", "Check both the answer and the records the application can read."]
evidence_tier: "T4"
evidence_note: "Databricks demonstrates its own application stack. The instructions establish a deployment path, without measuring adoption."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Databricks walks through a fast, governed path from prototype to production using Agent Bricks, Databricks Apps, and Databricks One, illustrated by a fictional "Redwood Commerce" corporate policy assistant that answers questions from approved PDFs with citations, respects permissions, and is shareable across the organization. The post is vendor documentation-style, but it names the failure modes field teams see and the specific mechanisms used to address them.

## What went wrong

- **Evaluation is difficult.** Enterprise AI tasks are hard to evaluate for humans and even automated LLM judges; academic benchmarks do not translate, and nuanced evaluation often requires expensive manual labeling. Projects stall in endless tuning cycles as stakeholders lose confidence from unclear progress.
- **Too many knobs.** Prompt tuning, index chunking, model choice, fine-tuning parameters — each adjustment creates unknown effects across the system, turning fast iteration into expensive manual trial-and-error.
- **Cost and quality surprises.** After solving evaluation, teams often find the agent too expensive to scale, forced into long cost-optimization work or cost/quality trade-offs.
- **Trust and security gates.** Shipping an agent that sounds right but cannot be trusted, and needing an intuitive UI plus secure, governance-aware access, still block business users.

## How to respond

- **Built-in evaluation and auto-optimization.** Agent Bricks Knowledge Assistant creates a domain-specific agent endpoint from Unity Catalog volumes (txt, pdf, md, ppt/pptx, doc/docx) or an existing vector search index, with built-in evaluation and unified Unity Catalog governance.
- **SME guidelines as both behavior and eval criteria.** SMEs provide labeled questions and natural-language guidelines (tone, structure, behavior). The same guidelines are used as evaluation criteria to generate quality scores for each response — so expert judgment improves the agent and measures it with one artifact.
- **Deploy without custom auth.** Databricks Apps provides serverless compute, built-in SSO, and fine-grained permissions acting with the identity of the app user; no anonymous or public access, and no custom authentication/authorization code to maintain.
- **Curated front door.** Databricks One gives business users a single hub for Apps, dashboards, and data/AI assets, with workspace entitlements synced from the identity provider, instead of distributing raw URLs.

## Playbook steps

1. Start from approved source documents in a governed store (Unity Catalog volume or vector search index), not ad-hoc file shares.
2. Test with realistic questions in the UI/AI Playground and require citations to source sections before widening access.
3. Capture SME guidelines once; reuse them as runtime behavior expectations and as automated evaluation criteria.
4. Ship the chat UI through a governed app platform with SSO and per-user identity, not a standalone prototype server.
5. Distribute through a curated front door with entitlement sync, so governance stays consistent end to end.

## Key takeaways

- The production problem is not prototyping: it is evaluation that stakeholders trust, knob management, cost at scale, and security teams not blocking the release.
- Making SME guidelines double as eval criteria closes the loop between expert judgment and measurable quality.
- Governance (Unity Catalog, SSO, per-user permissions) should be inherited from the platform, not rebuilt per agent.

## Evidence

**T4** — Databricks demonstrates its own application stack. The instructions establish a deployment path, without measuring adoption.

## Source

[Pascal Vogel and Evan Pandya](https://databricks.com/blog/ship-quality-enterprise-ai-agents-business-users-agent-bricks-and-databricks-apps) · Databricks · 2026-03-16
