---
id: "how-walmart-is-solving-the-first-mile-logistics-challenge"
title: "Walmart overlaps regional partitions to catch freight consolidations"
author: "Walmart Engineering"
organization: "Walmart"
date: "2026-10-29"
url: "https://tech.walmart.com/content/walmart-global-tech/en_us/blog/post/how-walmart-is-solving-the-first-mile-logistics-challenge.html"
source_type: "engineering-blog"
industries: ["logistics-supply-chain", "retail-ecommerce"]
problem_types: ["workflow-orchestration", "latency-cost"]
software_types: ["decision-intelligence-platform"]
platforms_used: []
engagement_phases: ["prototype-poc", "production-rollout"]
summary: "Walmart built an inbound freight optimizer that splits the network into overlapping partitions so cross-boundary consolidations are still considered. It reports more than $55 million in realized incremental savings since 2022."
key_takeaways: ["Decomposing an optimization problem by region can hide consolidations that cross the boundary.", "Let boundary shipments appear in more than one partition and choose among them later.", "Show planners why loads were grouped or deferred so they can manage exceptions."]
evidence_tier: "T2"
evidence_note: "A first-party company blog post describing a production system. The savings figure is self-reported and the method behind it is not published."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Walmart coordinates tens of thousands of inbound shipments a day within the United States. Planners must decide which products travel together, which route they take, when they move and which carrier hauls them, while respecting delivery schedules, facility capacity, equipment needs and carrier commitments. Walmart's Applied AI and Engineering teams built an optimization framework to make those decisions within the daily planning window.

## What went wrong

Evaluating every possible shipment combination at once was impractical, so the team needed to decompose the network. The usual approach of separating regions carries a tradeoff: two suppliers near a boundary, both shipping toward the same distribution center, can be planned independently and never combined into one load. The calculation becomes manageable, but savings that only appear across the boundary are lost.

## How they fixed it

The team created overlapping network partitions, so a shipment can be considered in more than one region and competing consolidation options are analyzed before a final choice. Distributed optimization then generates candidate combinations without enumerating all of them. A coordination stage selects loads that meet capacity and schedule requirements, and a last step refines carrier assignments against service commitments. Walmart reports better primary-carrier compliance, fewer shipments without a feasible route, less manual intervention, and more than $55 million in realized incremental transportation savings since the 2022 deployment. Planners can also see why shipments are grouped or deferred.

## Key takeaways

- Decomposing an optimization problem by region can hide consolidations that cross the boundary.
- Let boundary shipments appear in more than one partition and choose among them later.
- Show planners why loads were grouped or deferred so they can manage exceptions.

## Evidence

**T2**: A first-party company blog post describing a production system. The savings figure is self-reported and the method behind it is not published.

## Source

[Walmart Engineering](https://tech.walmart.com/content/walmart-global-tech/en_us/blog/post/how-walmart-is-solving-the-first-mile-logistics-challenge.html) · Walmart · 2026-10-29
