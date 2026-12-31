---
id: "where-we-deleted-the-ai-five-times-determinism-was-the"
title: "Decifer replaces model calls with rules and templates"
author: "Decifer Engineering"
organization: "Decifer"
date: "2026-08-24"
url: "https://www.decifer.io/blog/where-we-deleted-the-ai"
source_type: "war-story"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "workflow-orchestration"]
software_types: ["agentic-workflow"]
platforms_used: []
engagement_phases: ["production-rollout"]
summary: "Decifer moved fact checks and calculations into code across several workflows and constrained model-written metrics to computed values."
key_takeaways: ["Use source records to render exact times and instructions.", "Check every model-written figure against computed data."]
evidence_tier: "T2"
evidence_note: "Decifer describes its own production systems, mixing replacements of prior model calls with deterministic choices made during initial implementation."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Decifer describes design decisions across an event platform, a psychology practice intake system, and its own marketing product. The jobs include checking a plan for incomplete bookings, composing instructions guests will follow, updating event times, scoring screening instruments, and writing a weekly memo from analytics data.

## What went wrong

The initial nightly event scan asked a model to look for missing facts. A wrong suggestion used up the organizer's attention even though the underlying question could be answered from the database. Guest-facing times and dress notes also presented a paraphrasing risk. In marketing reports, letting a model calculate and narrate together gave the team less control over the numbers that appeared in the memo.

## How they fixed it

The event scan now checks missing venues, flights, and deposits with rules. The bulletin pulls facts from database fields and leaves out absent information. When a time changes, templates regenerate the affected text. The practice's intake scoring uses arithmetic, and the highest-risk question is stored separately. The marketing pipeline computes figures in code and checks generated prose against those figures. It replaces any sentence that fails the check with a template. The marketing product collects data nightly and publishes its analysis on a weekly cadence.

## Key takeaways

- Use source records to render exact times and instructions.
- Check every model-written figure against computed data.

## Evidence

**T2**

Decifer describes its own production systems, mixing replacements of prior model calls with deterministic choices made during initial implementation.

## Source

[Decifer Engineering](https://www.decifer.io/blog/where-we-deleted-the-ai) · Decifer · 2026-08-24
