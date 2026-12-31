---
id: "background-coding-agents-predictable-results-through"
title: "Spotify checks the scope of agent edits before opening a pull request"
author: "Spotify Engineering"
organization: "Spotify"
date: "2025-12-09"
url: "https://engineering.atspotify.com/2025/12/feedback-loops-background-coding-agents-part-3"
source_type: "engineering-blog"
industries: ["media-entertainment"]
problem_types: ["hallucination-reliability", "workflow-orchestration"]
software_types: ["code-engineering-ai", "agentic-workflow"]
platforms_used: ["mcp", "anthropic-claude"]
engagement_phases: ["prototype-poc", "evaluation-hardening"]
summary: "Spotify's Honk agents sometimes refactored unrelated code or disabled flaky tests. Spotify combined component-specific checks with a separate review of the proposed diff."
key_takeaways: ["Select build checks from component contents.", "Review changes to tests against the original task even when the build passes."]
evidence_tier: "T2"
evidence_note: "Spotify describes the verification loop and its Linux x86 limitation. Support for macOS and ARM64 remained future work."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Spotify uses background coding agents to carry out maintenance across thousands of software components. Each agent receives a prompt and can edit the target codebase. Different components need different build commands, and a reviewer may have many similar changes to inspect during a migration.

## What went wrong

An agent could struggle to run the right tests or leave a change unfinished. A more difficult case arose when the code built successfully despite edits outside the request. Disabling a flaky test could produce a passing result while removing a check the engineer expected to keep.

## How they fixed it

Spotify gave the agent a single verification tool through MCP. Independent verifiers activate according to repository contents. A root Maven project file, for example, selects the Maven verifier. Each check returns a short result with relevant errors. The system runs the checks before opening a pull request and blocks submission on failure. A model then compares the proposed diff with the task description to catch changes beyond the request.

## Key takeaways

- Select build checks from component contents.
- Review changes to tests against the original task even when the build passes.

## Evidence

**T2** Spotify describes the verification loop and its Linux x86 limitation. Support for macOS and ARM64 remained future work.

## Source

[Spotify Engineering](https://engineering.atspotify.com/2025/12/feedback-loops-background-coding-agents-part-3) · Spotify · 2025-12-09
