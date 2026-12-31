---
id: "12-mistakes-we-made-building-an-agent-platform-for-100"
title: "TELUS watched first-time builders get stuck on the ZIP file"
author: "Kevin and Andrew (TELUS)"
organization: "TELUS"
date: "unknown"
url: "https://www.cloudflare.com/connect/2026/session/12-mistakes-we-made-building-an-agent-platform-for-100-000-employees/"
source_type: "postmortem"
industries: ["telecom"]
problem_types: ["user-adoption-change-mgmt", "workflow-orchestration"]
software_types: ["code-engineering-ai", "agentic-workflow"]
platforms_used: ["mcp"]
engagement_phases: ["prototype-poc", "adoption-training"]
summary: "TELUS found that employees struggled to package generated apps for Gizmos. The team added platform instructions for coding agents and a development environment inside Gizmos."
key_takeaways: ["Observe the first deployment from the moment someone starts building.", "Check that a generated project fits the runtime before asking people to package it."]
evidence_tier: "T2"
evidence_note: "The TELUS speakers recount the onboarding problem at Cloudflare Connect. This summary covers mistake 1 of 12 based on a partial transcript."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

TELUS wanted employees to share a working application with colleagues through a secure link. Gizmos handled security scans, single sign-on, access roles and sharing policies. The onboarding instructions asked builders to make a prototype in Google AI Studio, export a ZIP file and drop it into Gizmos for deployment.

## What went wrong

First-time builders repeatedly stalled before the upload. Some could not find the archive. Others had a file that the platform could not deploy. In one example, the coding agent added an Express server to a simple task list application. The upload path did not support that server. Knowing where to click would still have left the builder with an incompatible application.

## How they fixed it

Kevin, who worked in developer advocacy, sat with employees and watched them try the process. The team wrote an llms.txt file and a skill that taught coding agents what Gizmos could run. It then built Gizmos Studio so each person could develop inside the platform and skip the archive entirely.

## Key takeaways

- Observe the first deployment from the moment someone starts building.
- Check that a generated project fits the runtime before asking people to package it.

## Evidence

**T2** The TELUS speakers recount the onboarding problem at Cloudflare Connect. This summary covers mistake 1 of 12 based on a partial transcript.

## Source

[Kevin and Andrew (TELUS)](https://www.cloudflare.com/connect/2026/session/12-mistakes-we-made-building-an-agent-platform-for-100-000-employees/) · TELUS · unknown
