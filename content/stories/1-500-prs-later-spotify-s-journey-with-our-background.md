---
id: "1-500-prs-later-spotify-s-journey-with-our-background"
title: "Spotify replaces complex migration scripts with a background coding agent"
author: "Max Charas, Marc Bruggmann"
organization: "Spotify"
date: "2025-11-06"
url: "https://engineering.atspotify.com/2025/11/spotifys-background-coding-agent-part-1"
source_type: "engineering-blog"
industries: ["media-entertainment"]
problem_types: ["legacy-code-modernization", "workflow-orchestration", "handoff-maintainability"]
software_types: ["code-engineering-ai", "agentic-workflow", "legacy-code-modernization"]
platforms_used: ["mcp", "slack", "github"]
engagement_phases: ["prototype-poc", "production-rollout", "handoff-maintenance"]
summary: "Scripted fleet-wide code changes struggled with complex migrations, so Spotify let an agent take prompts inside its existing pull request pipeline. More than 1,500 of the agent's pull requests have been merged."
key_takeaways: ["Deterministic transforms suit simple repeatable changes and grow unwieldy on corner cases.", "Swap the transformation step for an agent while keeping review and merge controls in place.", "Own a thin wrapper around the agent so models and agents can be replaced."]
evidence_tier: "T2"
evidence_note: "A first-party Spotify engineering blog, part one of a series. Time savings and merge counts are self-reported."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Spotify's Fleet Management system applies code transformations across all of its repositories. Jobs run in containers, open pull requests, and pass through normal review before merging. Since mid-2024 around half of Spotify's pull requests have been automated this way, mostly dependency bumps, configuration updates and simple refactors. The post, part one of a series, describes extending it to harder changes with AI coding agents.

## What went wrong

Writing transformations as syntax tree manipulation or regular expressions takes specialized skill. The automated Maven dependency updater has a simple core job, yet handling its corner cases grew the script past 20,000 lines. Few teams had the expertise and time to write sophisticated fleet-wide changes, so most automation stayed simple and moderately complex migrations still needed many human hands.

## How they fixed it

The team replaced the deterministic migration script with an agent that follows a natural language prompt, leaving repository targeting, pull request creation, review and production merge unchanged. They built a small internal CLI that runs the agent, applies formatting and linting through a local MCP server, has an LLM judge each diff, and records logs and traces. The CLI lets them switch agents and models. They later exposed the agent through MCP so engineers can start tasks from Slack and GitHub Enterprise, with an interactive agent gathering details first. Spotify reports 60 to 90% time savings on these migrations compared with writing the code by hand.

## Key takeaways

- Deterministic transforms suit simple repeatable changes and grow unwieldy on corner cases.
- Swap the transformation step for an agent while keeping review and merge controls in place.
- Own a thin wrapper around the agent so models and agents can be replaced.

## Evidence

**T2**: A first-party Spotify engineering blog, part one of a series. Time savings and merge counts are self-reported.

## Source

[Max Charas, Marc Bruggmann](https://engineering.atspotify.com/2025/11/spotifys-background-coding-agent-part-1) · Spotify · 2025-11-06
