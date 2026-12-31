---
id: "three-industrial-ai-systems-all-patched-to-death"
title: "Factory vision systems became hard to maintain as rules piled up"
author: "Yuanwei Ma"
organization: "First Principles Manufacturing"
date: "2026-04-21"
url: "https://www.firstprinciplesmfg.com/p/i-built-three-industrial-ai-systems"
source_type: "war-story"
industries: ["manufacturing"]
problem_types: ["visual-inspection-quality", "handoff-maintainability"]
software_types: ["computer-vision-inspection"]
platforms_used: []
engagement_phases: ["handoff-maintenance"]
summary: "A factory inspection rig accumulated dozens of rules as defects changed, leaving operators and incoming engineers with an opaque decision process."
key_takeaways: ["Track overrides alongside defect escapes.", "Treat ownership of the inspection rules as part of handoff."]
evidence_tier: "T2"
evidence_note: "Yuanwei Ma recounts a production-floor inspection failure and describes a pattern observed across industrial deployments."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Yuanwei Ma describes standing beside a visual inspection rig at a plastics plant in southern China three months after deployment. The rig was still running when it flagged a false positive and the operator accepted the part. Logs put first-week accuracy at 94%. The account gives that figure as an early observation, with later deterioration described through production behavior and complaints.

## What went wrong

Customer complaints about missed defects led an engineer to add a rule. A new defect class led to another. Eventually there were 47 conditional patches around the model. The team had become reluctant to change the model, and an incoming engineer could no longer tell what the system was deciding. Ma describes a broader pattern in which plants eventually resume manual inspection while the equipment remains in place.

## How they fixed it

In a separate project, accuracy stayed at 95% after changes to architectures and hyperparameters. The team changed the workstation lighting and added a polarizing filter, after which Ma reports 99.2% accuracy. He also formed a department that combined optical, mechanical, electrical, algorithmic, and software work. The report gives no sustained recovery result for the original plastics rig.

## Key takeaways

- Track overrides alongside defect escapes.
- Treat ownership of the inspection rules as part of handoff.

## Evidence

**T2**

Yuanwei Ma recounts a production-floor inspection failure and describes a pattern observed across industrial deployments.

## Source

[Yuanwei Ma](https://www.firstprinciplesmfg.com/p/i-built-three-industrial-ai-systems) · First Principles Manufacturing · 2026-04-21
