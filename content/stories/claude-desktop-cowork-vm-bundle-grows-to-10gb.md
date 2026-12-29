---
id: "claude-desktop-cowork-vm-bundle-grows-to-10gb"
title: "Claude Desktop Cowork VM bundle grows to 10GB and degrades performance"
author: "mjbyt"
organization: "github.com"
date: "2026-02-02"
url: "https://github.com/anthropics/claude-code/issues/22543"
source_type: "community-discussion"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "production-monitoring-drift"]
software_types: ["agentic-workflow", "code-engineering-ai"]
platforms_used: ["anthropic-claude", "claude-code", "mcp", "github", "docker"]
engagement_phases: ["production-rollout", "handoff-maintenance"]
summary: "Claude Desktop Cowork creates a VM bundle that grows to 10GB. The bundle is never cleaned up and regenerates after deletion. Deleting the bundle and caches reduced disk use from 11GB to 639MB and gave about 75% faster performance initially. CPU use still rose within minutes after restart."
key_takeaways: ["The Cowork VM bundle reached 10GB and regenerated after deletion.", "Cleanup gave about 75% faster performance initially but did not stop degradation.", "Idle CPU rose within minutes even with the VM bundle at 0 bytes."]
evidence_tier: "T2"
evidence_note: "Named first-hand bug report by issue author with measured cleanup test."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected stable CPU use and cleanup after Cowork sessions. Instead, idle CPU rose from about 24% to about 55% within minutes and the 10GB bundle regenerated."
---

## Context

Claude Desktop Cowork creates a VM bundle that grows to 10GB. The bundle is never cleaned up and regenerates after deletion. Deleting the bundle and caches reduced disk use from 11GB to 639MB and gave about 75% faster performance initially. CPU use still rose within minutes after restart.


- **Other tools mentioned:** Claude Desktop

## What went wrong

- **VM bundle grows to 10GB and is never cleaned up.** — *Root cause:* No cleanup after Cowork sessions; bundle regenerates quickly after deletion.
- **Performance degrades within minutes even after cleanup.** — *Root cause:* Suspected memory leak or accumulating work; swap activity increases over time.
- **High CPU at idle on an 8GB RAM macOS system.** — *Root cause:* Renderer, main, and GPU processes consume CPU after several minutes of use.

## How to respond

- **Quit Claude Desktop and delete vm_bundles, Cache, and Code Cache directories.** — Cleanup reduced disk use and restored tasks that previously failed or hung. Trade-off: Bundle rebuilds itself and performance degrades again over time.

## Measured outcomes and stack

- **Disk use after cleanup**: 11GB → 639MB *(first-hand)*
- **Task speed after cleanup**: failed/hung → ~75% faster *(first-hand)*
- **Idle CPU after restart**: ~24% → ~55% *(first-hand)*

## Playbook steps

- Quit Claude Desktop before deleting local bundles and caches.
- Delete vm_bundles, Cache, and Code Cache under Application Support/Claude.
- Restart and monitor CPU and swap for several minutes.
- Repeat cleanup periodically until vendor fixes cleanup and degradation.
- **Trap / anti-pattern:** Assume deleting the VM bundle gives a permanent fix.
- **Trap / anti-pattern:** Assume Cowork only uses resources during active Cowork sessions.
- **Trap / anti-pattern:** Install on low-RAM or low-disk systems without checking VM bundle size.
- **Ask on scoping call:** What disk space does the VM bundle require on first launch?
- **Ask on scoping call:** Can Cowork VM provisioning be disabled or made opt-in?
- **Ask on scoping call:** What CPU and memory use occur at idle after restart?

## Key takeaways

- The Cowork VM bundle reached 10GB and regenerated after deletion.

- Cleanup gave about 75% faster performance initially but did not stop degradation.

- Idle CPU rose within minutes even with the VM bundle at 0 bytes.

## Evidence

**T2** — Named first-hand bug report by issue author with measured cleanup test.

## Source

[mjbyt](https://github.com/anthropics/claude-code/issues/22543) · github.com · 2026-02-02
