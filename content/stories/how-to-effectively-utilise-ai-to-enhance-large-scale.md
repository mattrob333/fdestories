---
id: "how-to-effectively-utilise-ai-to-enhance-large-scale"
title: "Why Atlassian changed how Rovo Dev removed feature gates"
author: "Yuchen Qiao"
organization: "Atlassian"
date: "2025-12-04"
url: "https://www.atlassian.com/blog/development/how-to-effectively-utilise-ai-to-enhance-large-scale-refactoring"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["handoff-maintainability", "workflow-orchestration"]
software_types: ["code-engineering-ai"]
platforms_used: ["atlassian-rovo", "git"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "handoff-maintenance"]
summary: "Generated Bash scripts left developers with manual refactoring work during a navigation cleanup across the frontend repository."
key_takeaways: ["Inventory gate variants and associated mocks before editing packages.", "Review surrounding branches for code that becomes unreachable after removal."]
evidence_tier: "T2"
evidence_note: "Yuchen Qiao describes the completed cleanup approach across 1,400 files. The article presents a further automated workflow for the next rollout as future work."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Atlassian used Rovo Dev to remove feature gates and mocks left behind by the Nav4 rollout. The frontend repository spanned packages with different configurations and tooling requirements. Engineers needed to recognize multiple ways of expressing the same gate and preserve the behavior that should remain after rollout.

## What went wrong

The first attempt asked the agent to generate Bash scripts for the entire cleanup. Developers had to inspect and manually refactor the resulting changes so extensively that their workload increased. A direct match on the feature gate could miss dead code related to it indirectly. Some changes also required a decision about how to reorganize the surviving logic.

## How they fixed it

Engineers recorded editing boundaries and repository conventions in a persistent memory file. A discovery prompt cataloged gates and mocks by package. Rovo Dev then worked on targeted changes in small batches, with developers checking diffs, running tests and refining instructions before expanding the work. DevBox let the team work on separate locations concurrently.

## Key takeaways

- Inventory gate variants and associated mocks before editing packages.
- Review surrounding branches for code that becomes unreachable after removal.

## Evidence

**T2** Yuchen Qiao describes the completed cleanup approach across 1,400 files. The article presents a further automated workflow for the next rollout as future work.

## Source

[Yuchen Qiao](https://www.atlassian.com/blog/development/how-to-effectively-utilise-ai-to-enhance-large-scale-refactoring) · Atlassian · 2025-12-04
