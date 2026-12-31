---
id: "when-claude-changed-everything-changed-managing-ai-blast"
title: "A Claude upgrade broke a report generator's API contract"
author: "ACM Capital Partners Engineering"
organization: "ACM Capital Partners"
date: "unknown"
url: "https://www.acm-cp.com/when-claude-changed-everything-changed-managing-ai-blast-radius-in-production/"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement"]
software_types: ["agentic-workflow"]
platforms_used: ["anthropic-claude", "salesforce"]
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "A reporting workflow lost required filters and received unexpected clarification questions after an upgrade to Claude Sonnet 4.5. The team rolled back to Sonnet 4.0."
key_takeaways: ["Test that a requested date range and region reach the actual API payload.", "Qualify rollback against integrations added after the previous release."]
evidence_tier: "T2"
evidence_note: "ACM provides a first-party incident account with concrete failure modes and a completed rollback. Its evaluation gate is a proposed prevention measure."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

ACM describes a reporting system that converted natural-language requests into API calls. Analysts, account managers, and operations leads used it to query backends including Salesforce. The model returned a structured object, and conventional code dispatched the call and delivered a report. Several earlier model upgrades had been uneventful.

## What went wrong

After the Sonnet 4.5 rollout, some responses moved request parameters into the description instead of the payload. The system read only the payload for filters, so calls could return data beyond the requested date or region or return a server error. The model also produced clarifying questions, which the application had no state or response path to handle.

## How they fixed it

The team rolled back to Sonnet 4.0. New integrations had been qualified against the newer model and had to be requalified under time pressure. The postmortem traced the regression to an underspecified interface and proposed property-based checks for future releases. It described schema enforcement and checks on the intended meaning of filter fields as distinct protections.

## Key takeaways

- Test that a requested date range and region reach the actual API payload.
- Qualify rollback against integrations added after the previous release.

## Evidence

**T2**. ACM provides a first-party incident account with concrete failure modes and a completed rollback. Its evaluation gate is a proposed prevention measure.

## Source

[ACM Capital Partners Engineering](https://www.acm-cp.com/when-claude-changed-everything-changed-managing-ai-blast-radius-in-production/) · ACM Capital Partners · unknown
