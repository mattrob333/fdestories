---
id: "managing-supply-and-demand-balance-through-machine"
title: "Why DoorDash forecasts delivery hours by meal period"
author: "Stas Sajin, Zainab Danish"
organization: "DoorDash"
date: "2021-06-29"
url: "https://careersatdoordash.com/blog/managing-supply-and-demand-balance-through-machine-learning/"
source_type: "engineering-blog"
industries: ["logistics-supply-chain"]
problem_types: ["forecast-accuracy", "evaluation-measurement"]
software_types: ["demand-sensing-forecasting"]
platforms_used: []
engagement_phases: ["discovery-scoping", "data-integration", "production-rollout"]
summary: "DoorDash estimates local shortages in delivery hours so incentive decisions reflect when and where drivers are needed."
key_takeaways: ["Measure the gap at the time and place where pay can change.", "Distinguish estimated responses to incentives from observed changes in supply."]
evidence_tier: "T2"
evidence_note: "DoorDash describes its forecasting design. The breakfast and dinner example illustrates aggregation risk without documenting a particular missed delivery."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

DoorDash allocates incentives ahead of anticipated gaps between delivery demand and available Dashers. Too little availability can mean late deliveries or customers having to pick up orders. Too little work leaves Dashers spending longer on shift to reach their earnings goals. The company absorbs the extra incentive pay while keeping consumer fees consistent across the day.

## What went wrong

Daily totals can conceal a shortage at dinner when there was excess supply at breakfast. Even equal counts of orders and available Dashers say little about how much time deliveries require. Traffic, restaurant preparation and the ability to batch orders vary by region. Weather and personal preferences also make precise matching at the individual delivery level difficult.

## How they fixed it

The team measured required hours within the areas where Dashers sign up, using hourly intervals or meal periods. It compared required hours with expected supply to guide incentive decisions. Engineers framed forecasting as regression and used LightGBM to generate many regional forecasts in a single training run. They could vary incentive inputs to estimate possible supply responses.

## Key takeaways

- Measure the gap at the time and place where pay can change.
- Distinguish estimated responses to incentives from observed changes in supply.

## Evidence

**T2** DoorDash describes its forecasting design. The breakfast and dinner example illustrates aggregation risk without documenting a particular missed delivery.

## Source

[Stas Sajin, Zainab Danish](https://careersatdoordash.com/blog/managing-supply-and-demand-balance-through-machine-learning/) · DoorDash · 2021-06-29
