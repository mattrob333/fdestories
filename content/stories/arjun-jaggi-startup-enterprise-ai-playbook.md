---
id: "arjun-jaggi-startup-enterprise-ai-playbook"
title: "Start enterprise due diligence during the pilot"
author: "Arjun Jaggi"
organization: "Arjun Jaggi"
date: "2026-07-29"
url: "https://arjunjaggi.com/blog/startup-enterprise-ai-playbook"
source_type: "playbook"
industries: ["horizontal-enterprise"]
problem_types: ["pilot-scoping-pricing", "stakeholder-alignment", "security-compliance-rbac", "user-adoption-change-mgmt"]
software_types: ["agentic-workflow"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "production-rollout", "handoff-maintenance"]
summary: "Arjun Jaggi describes how small software teams work through enterprise purchasing reviews. A sponsor can approve a prototype while security and procurement still lack basic evidence."
key_takeaways: ["Send the security materials early and run the review alongside the pilot.", "Give each outstanding question an owner and a due date."]
evidence_tier: "T2"
evidence_note: "Jaggi writes for both buyers and sellers. The review sequence depends on the buyer’s purchasing process."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The article frames the core gap as enterprise procurement designed for established vendors vs. differentiated capabilities coming from companies under 50 people. Enterprise leaders' fears are named as material risks, not irrationality: continuity risk (startup shutdown/pivot/acquisition), security and compliance (no independent attestation, residency or model governance), integration depth, and accountability (who owns a consequential error without a large vendor's contract/SLA/escalation path). The insight for founders: hesitation is almost always about risk transfer; the job is making buying risk manageable, not proving the model is better.

## What went wrong

- **Procurement as the wrong instrument.** Standard procurement was designed for established vendors with stable products; evaluating a 12-person AI company whose product will differ in six months on that process ends up six to eighteen months behind.
- **Sequential due diligence.** The POC-to-pilot gap is where deals stall: technical evaluation won while security, legal and budget processes have not begun.
- **POCs designed for the startup.** Showcasing capability misses the enterprise's real criteria: integration with the existing stack, appropriate data exposure, auditable outputs, control when something goes wrong.

## How to respond

- **Startup side.** Nail one vertical first; build the compliance stack before the first enterprise conversation (independent security attestation takes three to six months, start at formation for regulated industries); design POCs with pre-built connectors, data lineage, output logging by default and a kill switch; find the internal champion (who presents to CISO/legal/CFO/board) before procurement; price for outcome, not technology; publish longevity signals (data export guarantee, source escrow, training-pipeline documentation).
- **Enterprise side.** Create a structured pilot track: pre-approved data-use template, reduced security-review scope for sandboxed deployments, budget mechanism without full CapEx, defined exit criteria. Evaluate on outcome velocity (how fast a metric moves and how fast the rate improves), not feature parity. Use NIST AI RMF functions (Govern, Map, Measure, Manage) as a common vendor-evaluation scaffold.
- **Reference architecture with exit gates.** Phase 1 Scoped Pilot 4–8 weeks (one use case, one dataset, one outcome metric, sample/sandbox data, limited IT involvement — exit: metric moved?). Phase 2 Supervised Deployment 8–16 weeks (real data, human-in-the-loop on consequential outputs, security review and DPA done — exit: performs on real data and teams trust it?). Phase 3 Commercial (outcome-based terms, SLAs, escalation paths, 12-month roadmap, feedback loop).

## Playbook steps

1. Run technical pilot, security review, legal review and budget in parallel from week one — compression comes from parallel tracks, not skipped due diligence.
2. Give the champion forwardable documentation and a business-outcome articulation in the organization's own tracked terms.
3. Never let a pilot proceed without written exit criteria for each phase.
4. Treat the startup as an embedded R&D partner with a product — share domain data and structured feedback, get roadmap influence in return.

## Key takeaways

- All four charts (procurement weights, adoption drop-off, trust signals, attention mismatch) are explicitly "directional illustration" in the article — do not quote them as statistics.
- The parallel-due-diligence and separate-pilot-track ideas corroborate Anthropic's day-one access/security guidance from the buyer side.
- The outcome-pricing and longevity-signal sections are advocacy, not evidence that such pricing works in practice; no engagement outcome is reported.

## Evidence

**T2** — Jaggi writes for both buyers and sellers. The review sequence depends on the buyer’s purchasing process.

## Source

[Arjun Jaggi](https://arjunjaggi.com/blog/startup-enterprise-ai-playbook) · Arjun Jaggi · 2026-07-29
