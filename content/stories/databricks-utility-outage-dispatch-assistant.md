---
id: "databricks-utility-outage-dispatch-assistant"
title: "Ranking repair crews during a power outage"
author: "Drew Triplett, Pamela Petit and David Radford"
organization: "Databricks"
date: "2025-01-24"
url: "https://www.databricks.com/blog/revolutionizing-utility-outage-response"
source_type: "engineering-blog"
industries: ["energy-utilities"]
problem_types: ["data-quality-silos", "legacy-integration", "workflow-orchestration", "evaluation-measurement", "security-compliance-rbac"]
software_types: ["field-service-dispatch", "decision-intelligence-platform", "agentic-workflow"]
platforms_used: ["databricks-lakehouse", "databricks-apps", "databricks-unity-catalog", "databricks-genie"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout"]
summary: "Databricks proposes a dispatch assistant that groups outages into geographic cells. A map of individual outage reports makes it hard to see which crews can address the largest clusters."
key_takeaways: ["Rank nearby crews against outage density and let dispatchers check local constraints.", "Test how the ranking changes when a crew becomes unavailable."]
evidence_tier: "T4"
evidence_note: "Databricks provides a sample dispatcher. No utility reports a change in restoration time."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Databricks (January 24, 2025) presents Dispatch Assistant as a solution accelerator on the Data + AI Platform for storm restoration prioritization: finite crews, competing critical-infrastructure vs largest-outage needs, and a need to balance restoration speed against crew travel. The post cites NOAA's 28 billion-dollar US weather/climate disasters in 2023 (at least $92.9 billion) as context, not as a measured result of the accelerator.

## What went wrong

- **Restoration prioritization under scarcity.** With a finite number of repair crews and equipment, utilities must choose where to allocate assets during large-scale outages, and must balance hospitals/critical infrastructure against the largest customer counts.
- **Outage data arrives fragmented.** AMI outage alarms, network topology, and (future) weather and maintenance records must be ingested and processed at high frequency; the accelerator is designed to sit on top of a utility's existing OMS aggregations rather than replace them.
- **No outcome evidence in the source.** The post describes design and intended benefits (decision efficiency, cost, satisfaction) but names no deploying utility and publishes no restoration-time, SAIDI or cost measurements.

## How to respond

- **Streaming ingestion with governance.** Delta Live Tables Streaming Tables and Materialized Views ingest operations data; Unity Catalog provides fine-grained (catalog-to-column/row) access controls and automated lineage for audit.
- **H3 geospatial roll-up.** Outage incidents are grouped with H3 hexagonal indexing so nearby outages aggregate into density metrics; a priority score combines customer outage density within H3 cells with geospatial distance between events.
- **Recommendations, not autonomous dispatch.** Recommendations are presented to dispatchers; Databricks Apps lets a dispatcher accept a recommendation and push the job to downstream crew-assignment/scheduling systems. A Genie Room for outage management is presented as a future extension.

## Playbook steps

1. Keep the OMS as the roll-up source of truth; add geospatial density scoring on top of its existing aggregations rather than rebuilding outage intake.
2. Make the priority score explicit (density + distance) and show it to dispatchers — the human accepts, the system ranks.
3. Put governance (Unity Catalog access controls, lineage) in the same path as the recommendation, not as a later compliance pass.
4. Do not claim restoration outcomes until a deploying utility publishes them; treat this accelerator as a design pattern, not evidence.

## Key takeaways

- Dispatch Assistant is a Databricks solution accelerator, not a customer case study: the post names no utility and reports no measured restoration, cost or satisfaction outcome.
- The ranking logic is concrete: H3-indexed outage aggregation scored by customer density within cells plus geospatial distance between events, to maximize customers restored per crew movement.
- Ingestion is streaming (Delta Live Tables) over AMI alarms and network topology, with weather and maintenance records explicitly listed as future inputs.
- The human stays in the loop by design: dispatchers accept recommendations in Databricks Apps, which then push jobs downstream; autonomous dispatch is not claimed.

## Evidence

**T4** — Databricks provides a sample dispatcher. No utility reports a change in restoration time.

## Source

[Drew Triplett, Pamela Petit and David Radford](https://www.databricks.com/blog/revolutionizing-utility-outage-response) · Databricks · 2025-01-24
