---
id: "roboflow-florida-crystals-visual-ai"
title: "Florida Crystals checked visual predictions in the lab"
author: "Erik Kokalj (reporting Brian Ton, Senior Laboratory Manager, Florida Crystals)"
organization: "Roboflow"
date: "2026-07-08"
url: "https://roboflow.com/blog/ai-visual-inspection"
source_type: "interview-podcast"
industries: ["manufacturing"]
problem_types: ["visual-inspection-quality", "user-adoption-change-mgmt", "evaluation-measurement", "data-quality-silos", "stakeholder-alignment"]
software_types: ["computer-vision-inspection"]
platforms_used: ["roboflow"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout", "adoption-training", "handoff-maintenance"]
summary: "A manufacturing practitioner describes evaluating computer vision on a production line. A convincing image classification can disagree with the physical quality measurement."
key_takeaways: ["Compare predictions with trusted laboratory measurements under different operating conditions.", "Repeat validation after a camera or lighting change."]
evidence_tier: "T3"
evidence_note: "Roboflow summarizes an interview with Florida Crystals’ quality lead. He describes mixed results across visual inspection projects."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Roboflow (Erik Kokalj, 2026-07-08) summarizes an Emerj AI in Business podcast with Brian Ton, senior laboratory manager at Florida Crystals (190,000+ acres, two sugar mills, a refinery, a rice mill; parent of ASR Group). Ton is candid about mixed results across deployments. Roboflow summarizes the interview without reporting measured outcomes.

## What went wrong

- **Inspector variability.** Borderline judgments differ between inspectors and across a shift; manual inspection cannot serve as a gold standard without a written defect standard.
- **Change absorption.** Near-infrared spectroscopy took decades to mature; AI arrives faster than the organization can absorb it, and the lens keeps changing.
- **Trust across levels.** A rollout must work for someone reading paper reports and for a 'hardcore vibe coder' — accessibility is per-level, not one UI.
- **Static-tool fantasy.** 'I very seriously doubt that anything can just exist as a static tool' — line operators see oversights the software architect never imagined.

## How they fixed it

- **Validate against trusted lab measurements** before trusting the model operationally; build validation/verification into the design.
- **Put SMEs close to the system** — the people who know what good product looks like usually did not build the model; let them shape and correct it directly.
- **Operator feedback loop from day one** — flagged cases retrain the model, inside the validation cycle, not as a retrofit.
- **Small, measurable first wins**, then scale; persistence over technology choice.

## Playbook steps

1. Agree a written defect standard with example accept/reject photos before training — if two inspectors disagree, the model learns the confusion.
2. Baseline the model against the trusted measurement process, by shift and by operator cohort.
3. Design the flag-and-retrain loop before go-live and give operators a one-step way to flag errors.
4. Start with a conceptually familiar, measurable problem; publish the win; expand only after operators rely on it.

## Key takeaways

- 'I think change management is one of the biggest universal challenges facing many businesses.' — Brian Ton, Florida Crystals; technologies take decades to mature inside businesses, and AI has collapsed the absorption window.
- Ton reframes the camera: 'It's taking manual labor and it's turning it into a productivity multiplier' — and manual inspection's core flaw is natural human variability (two inspectors, or one inspector at hour two vs hour eight, judge borderline product differently).
- His number-one trust test: 'Is there a robust system of validation and verification?' — check visual AI output against the pre-existing process (at Florida Crystals, trusted lab measurements).
- Design the feedback loop early, as part of validation: 'A feedback loop in terms of AI is almost like the quality control for the quality tool.' Operators flag errors; flagged cases go back into training.
- 'Small victories go a long way.' A home-run project with a big technology gap produces discouraging surprises and someone hits abort; pick a problem conceptually close to home, measurable, understandable, achievable — and 'it really comes down to persistence.'

## Evidence

**T3** — Roboflow summarizes an interview with Florida Crystals’ quality lead. He describes mixed results across visual inspection projects.

## Source

[Erik Kokalj (reporting Brian Ton, Senior Laboratory Manager, Florida Crystals)](https://roboflow.com/blog/ai-visual-inspection) · Roboflow · 2026-07-08
