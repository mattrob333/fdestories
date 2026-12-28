---
id: "datadog-bits-ai-eval-platform"
title: "How Datadog replays an outage for an investigation agent"
author: "Benjamin Barton"
organization: "Datadog"
date: "2026-04-07"
url: "https://www.datadoghq.com/blog/engineering/bits-ai-eval-platform/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "production-monitoring-drift", "hallucination-reliability", "data-quality-silos", "workflow-orchestration"]
software_types: ["sre-incident-investigation", "agentic-workflow"]
platforms_used: ["datadog", "datadog-bits-investigation", "kubernetes"]
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance", "data-integration"]
summary: "Datadog built a test platform for agents that investigate service incidents. Live telemetry changes after recovery. A later test can expose clues the original responder never saw."
key_takeaways: ["Save the queries and signals available at incident time alongside the confirmed cause.", "Exclude evidence that appeared after the decision point."]
evidence_tier: "T2"
evidence_note: "Datadog’s engineers describe a feature that improved one investigation type while degrading others. Their test cases reflect their own service."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Datadog engineering (Benjamin Barton) describes building the evaluation platform for Bits Investigation, Datadog's autonomous agent for investigating production incidents across metrics, logs, traces, infrastructure metadata, network telemetry and monitor configuration. The post is a first-hand account of why the team moved from tool tests and live replay to offline, replayable labels and what they learned about noise, segmentation and label quality.

## What went wrong

- **Silent quality shifts.** Improvements in one area quietly degraded performance in unrelated scenarios (e.g., extracting the service name into initial context pulled in irrelevant signals and confused reasoning).
- **No replayable production context.** Live re-runs did not scale: results were not aggregated, environments changed underneath, and investigations could not be replayed once signals expired.
- **Clean-world inflation.** Early labels snapshotted only root-cause signals, so eval accuracy overstated production accuracy.
- **Labeling bottleneck.** Manual labeling burned engineering hours faster than it created labels, and manual review could not keep up with product-generated feedback.

## How they fixed it

- **Labels = ground truth + world-snapshot.** Each label preserves the root cause and the signals (queries, not raw telemetry) available at the time, without leaking the answer; the agent sees only what production would have shown.
- **Inject real-world noise.** Expand snapshots to related components (same platform/team/monitor, similar names) even when not involved in the failure, mirroring SRE red herrings.
- **Embed label creation in Bits.** Customer feedback + investigation telemetry are used to construct ground-truth RCAs and world snapshots; Bits then assists validation before human review, with confidence scores flagging low-quality labels.
- **Segment, score, run weekly.** Segment by technology, problem type, monitor type and difficulty; track history/pass@k in dashboards; run the full set weekly and alert on deviations.

## Playbook steps

1. Build the eval platform before scaling features — a feature that helps one slice and hurts others is undetectable without a representative set.
2. Preserve the signal boundary: the agent must not see the root cause or post-incident information production would not have had.
3. Deliberately add noise/distractors; if evals look too good, suspect a clean-world leak.
4. Generate labels from production feedback in-product; use the agent to assist validation, humans to validate/refine, with confidence thresholds.
5. Segment results and mine failures: expand labels where the agent is weakest, including capabilities not yet supported.

## Key takeaways

- A feature that improved specific investigations 'improved a specific type of investigation we had been testing against. Then other investigations started getting worse. Nothing crashed. No tests failed.'
- Tool-level tests were insufficient: 'Bits' value comes from how it chains tools together and reasons across their outputs. Failures emerged from interactions between steps, not a single tool call.
- Simulated worlds must be noisy: snapshotting only root-cause signals gave the agent 'an open-book exam with only the relevant pages. No wonder it aced it.' Broadening snapshots reduced pass rate ~11% and label count 35%, but made evals predictive.
- Embedding label creation in the product increased label creation by an order of magnitude; agentic validation cut validation time per label by more than 95% in a single week.
- The labels that matter most are the ones Bits fails: 'The labels that matter most aren't the ones Bits passes. They're the ones it fails.'

## Evidence

**T2** — Datadog’s engineers describe a feature that improved one investigation type while degrading others. Their test cases reflect their own service.

## Source

[Benjamin Barton](https://www.datadoghq.com/blog/engineering/bits-ai-eval-platform/) · Datadog · 2026-04-07
