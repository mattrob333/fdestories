---
id: "anthropic-fde-13-step-playbook"
title: "Why Anthropic starts access reviews during discovery"
author: "Abby Sticha (with Anthropic's FDE team)"
organization: "Anthropic"
date: "2026-12-07"
url: "https://claude.com/resources/articles/how-anthropics-engineers-turn-ideas-into-ai-agents"
source_type: "playbook"
industries: ["horizontal-enterprise"]
problem_types: ["stakeholder-alignment", "evaluation-measurement", "security-compliance-rbac", "scope-creep", "data-quality-silos", "production-monitoring-drift", "handoff-maintainability"]
software_types: ["agentic-workflow", "copilot-assistant"]
platforms_used: ["anthropic-claude", "mcp"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening", "security-governance", "production-rollout", "adoption-training", "handoff-maintenance"]
summary: "Anthropic’s field engineers describe a 13-step path from prototype to production. A team can build a demo in days while it waits months for data access, expert feedback and sign-off."
key_takeaways: ["Request access as soon as the team selects a workflow. Test the agent on the same inputs it will see in production.", "Assign an owner to review failures after launch."]
evidence_tier: "T2"
evidence_note: "Anthropic explains how its field team works. Access and sign-off times depend on the customer."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Anthropic's Forward Deployed Engineering team publishes, in its "Notes from the Field" series, the process it runs with large enterprises to take a single agent from idea to production. The premise is blunt: a working prototype can be built in days, but production takes much longer, especially in regulated industries, and most of that time goes to work *around* the agent — system access, subject-matter-expert (SME) review time, and risk/compliance sign-off — not the agent itself.

The methodology has five phases and 13 steps: (1) Prioritize, (2) Discover and design, (3) Build, evaluate, and prove it in production, (4) Go live, (5) Sustain. Each new use case restarts at Step 1 on the same platform. The article is written so enterprise teams can run the process with their own technical and business teams, without Anthropic in the room.

## What went wrong

- **Late-surfaced blockers.** Without a methodology, stakeholders hold different expectations of what the agent must do and what evidence they need before go-live. Issues surface late: data-access gaps, a moving acceptance bar, and a first security review the week before go-live.
- **Agent-shaped confusion.** Teams build agents for work that turns out to be fully deterministic once someone writes the rules down. Simpler solutions — an existing product, an ML model for prediction, an OR solver for optimization, plain code, or a single API call — are often better.
- **Unwritten process knowledge.** In most enterprises, how work is done today is not written down, and where it is, it is often out of date. It sits with time-constrained people who do the work.
- **Eval data that does not resemble production.** Hand-picked historical cases and synthetic data lean toward common paths and rarely include the reasoning behind decisions, causing rework once the agent meets live data.
- **Go-live stalls.** Two recurring failure modes: no single decision owner (several stakeholders each hold part of the decision), and operations not ready (no named owner, rollback trigger, or trained team).

## How to respond

- **Two prioritization checkpoints, four exits.** Checkpoint 1 asks whether the use case is agent-shaped (technical: orchestration, judgment, steerability, verifiable output, definability; commercial: business value, volume, error tolerance, compensating controls, durability). Checkpoint 2 asks whether it is ready to build (systems/environments named, process knowledge, data access, people, security review started). Use cases that fail are routed to Delay, Redirect, or Backlog — only passing cases get a dedicated team.
- **Start access, provisioning and security reviews on day one.** Most schedule risk sits in readiness items that depend on other teams and take longer than the build itself.
- **Agent Requirement Document (ARD) from day one.** Discovery starts a draft ARD before sections can be filled; the gaps set the agenda for deep-dive sessions with SMEs and engineers, capturing baseline metrics (volume, cycle time, error rate, quality).
- **Acceptance criteria agreed in writing before the build.** Accuracy targets, critical errors the agent must never make, human-in-the-loop checkpoints, entitlements (what it may read/write vs. human-only), interaction design, and business metrics are locked with sign-off teams, then frozen before production testing. A bar that keeps moving is a common reason go-live is delayed.
- **Golden dataset from production snapshots.** Evals use snapshots of every production system the agent reads, served through mock MCP servers matching production. Rules: freeze inputs as the agent sees them (messy in, messy eval), match production proportions, keep rationale not just labels, version and lock the set, keep a held-out set.
- **Hillclimb loop.** Run the full set (ideally several trials), read traces with SMEs, cluster failures (fix the most common mode first, not the most recent case), patch prompts/tools/skills, rerun. Fix ground truth too — sometimes the label, not the agent, was wrong.
- **Production shadow mode.** Run the agent on live cases alongside the current process without acting on its outputs; SMEs grade agent and current process on the same rubric; errors feed back into the golden dataset and hillclimbing continues.
- **Sustain as a phase that never ends.** Name an owner (tech lead + SME lead) before go-live, bring the agent into the company's existing release process, run sampled QA and regression evals on every change including model upgrades, alert on drift and cost per case, and keep SOP and agent instructions in step in both directions.

## Playbook steps

1. Prioritize: rule out simpler solutions first, then apply the agent-shaped and readiness checkpoints.
2. Discover: deep-dive sessions, observe end-to-end, record baselines, draft the ARD on day one.
3. Design: reimagine the target-state workflow, then agent architecture, then a shared agent platform (one MCP gateway/runtime per enterprise or business unit, not one per use case), then acceptance criteria.
4. Prototype from the SOP/ARD; SMEs react faster to a demo than a spec.
5. Build evals from production snapshots before hillclimbing; convert acceptance criteria into graders weighted by error cost (in regulated work, a missed error costs far more than a false alarm).
6. Hillclimb with failure clustering; ship versioned releases.
7. Set up prod (MCP servers, runtime, triggers, UI, agent identity/entitlements), then shadow mode as early as possible.
8. Go/no-go should be close to mechanical — approvers confirm a bar they set, with evidence they asked for.
9. Roll out phased by case type (best-performing shadow-mode cases first), reduce human review only on agreed evidence, plan cutover and a specific rollback trigger before go-live.
10. Outputs are not just the agent: prioritization checkpoints, MCP servers, runtime, eval suite, acceptance framework, runbooks, and a team that has run the loop once.

## Key takeaways

- The build is rarely the long pole; environment setup, system access, expert availability, scope definition, and sign-off are.
- Agree acceptance criteria with approvers up front and lock them before production testing.
- Start access requests, environment provisioning, and security/architecture reviews on day one — they run in parallel with the build or they block it.
- Freeze inputs as the agent sees them; evals built on clean, hand-picked data create false confidence.
- Fix the most common failure cluster first; patching one case at a time tunes the agent to anecdotes.
- Get into production shadow mode as early as possible — it builds confidence, measures cost/latency, and surfaces integration problems test environments never show.
- Sustain does not end until the agent is retired; name an owner before go-live.

## Evidence

**T2** — Anthropic explains how its field team works. Access and sign-off times depend on the customer.

## Source

[Abby Sticha (with Anthropic's FDE team)](https://claude.com/resources/articles/how-anthropics-engineers-turn-ideas-into-ai-agents) · Anthropic · 2026-12-07
