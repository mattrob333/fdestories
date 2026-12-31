---
id: "edge-ai-for-manufacturing-quality-inspection-why-it-fails"
title: "Why a stamping press rejected 14% of good parts"
author: "Ashutosh Singhal"
organization: "Veriprajna"
date: "2026-05-01"
url: "https://veriprajna.com/blog/edge-ai-for-manufacturing-quality-inspection-why-it-fails"
source_type: "case-study"
industries: ["manufacturing"]
problem_types: ["visual-inspection-quality", "data-quality-silos"]
software_types: ["computer-vision-inspection"]
platforms_used: []
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "A vision system trained under fixed lighting misclassified good metal parts as reflections and lubrication changed during production."
key_takeaways: ["Compare false rejections across warm-up and steady operation.", "Check lighting and lubricant behavior before spending another training cycle on thresholds."]
evidence_tier: "T3"
evidence_note: "Ashutosh Singhal reports the line-specific rejection rate and physical changes. The account gives no measured rejection rate after the changes."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Veriprajna mounted two cameras above the die of a 200-ton stamping press to inspect parts for burrs and short fills. The line ran at about 40 strokes a minute. The model had reached 97% accuracy in laboratory testing under an LED ring light. On the plant floor, inspectors could see acceptable parts going into the scrap bin.

## What went wrong

The system rejected 14% of good parts. Adding data, changing confidence thresholds and extending training failed to move that rate. Overhead lights reflected off the sheet metal at different angles with each stroke. Lubricant pooled differently as the die warmed. The first fifty parts of a shift could look different from parts made an hour later.

## How they fixed it

The team installed polarized backlighting to reduce reflections from oiled metal and used a thermal camera to relate surface appearance to die temperature. Engineers rebuilt the training set around cold starts, the middle of a run and its end. The account also identifies a separate timing constraint for getting a decision to the reject actuator.

## Key takeaways

- Compare false rejections across warm-up and steady operation.
- Check lighting and lubricant behavior before spending another training cycle on thresholds.

## Evidence

**T3** Ashutosh Singhal reports the line-specific rejection rate and physical changes. The account gives no measured rejection rate after the changes.

## Source

[Ashutosh Singhal](https://veriprajna.com/blog/edge-ai-for-manufacturing-quality-inspection-why-it-fails) · Veriprajna · 2026-05-01
