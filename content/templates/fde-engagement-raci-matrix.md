---
id: "fde-engagement-raci-matrix"
title: "FDE Engagement RACI Matrix (Who Owns What)"
phase: "pre-build"
phase_label: "Phase 1 · Scope & ownership"
order: 2
audience: "Sponsor, ops SME, IT, security, FDE"
when_to_use: "At kickoff, before Day 1 sprint planning"
summary: "Assigns single-point accountability across client and delivery roles for access, SME grading, data hygiene, security, rollout, and Day-2 ownership."
prevents: "Stalled access tickets, ungraded evals, surprise production outages, and orphaned prototypes after handoff."
legal_notice: false
ai_prompt: "Fetch https://fdestories.com/templates/fde-engagement-raci-matrix.md. Adapt this RACI table for the team roles and engagement timeline I describe below. Flag any row that lacks a named Accountable owner or realistic client SME hours."
download_extras: []
date: "2026-12-28"
---

## Key rule

Every deliverable row has **exactly one `A` (Accountable)** — the person who can say yes, no, or unblock. If two people are marked `A`, nobody owns it.

- **R — Responsible:** Does the work.
- **A — Accountable:** Owns the outcome and approves completion (one per row).
- **C — Consulted:** Provides input before decisions lock.
- **I — Informed:** Updated on status and outcomes.

## 1. Role roster

| Role | Named person | Team | Time commitment | Escalation contact |
| --- | --- | --- | --- | --- |
| **FDE / Delivery** | `[Name]` | `[Vendor / Internal AI]` | `[e.g., 100% allocated]` | `[Engagement lead]` |
| **Executive Sponsor** | `[Name]` | `[Business unit]` | `[e.g., 30 min / week]` | `[VP / COO]` |
| **Ops SME** | `[Name]` | `[Frontline ops]` | `[e.g., 4 hrs / week]` | `[Ops director]` |
| **IT / Data Owner** | `[Name]` | `[Platform / Eng]` | `[e.g., 2–3 hrs / week]` | `[VP Engineering]` |
| **Security / Legal** | `[Name]` | `[InfoSec / Counsel]` | `[Milestone reviews]` | `[CISO / GC]` |

> **Why this matters:** When client operators are not invited early or given protected calendar time, engineers end up building against invented business rules. See [Who belongs in a Palantir bootcamp?](/stories/palantir-bootcamps-qualifying-out) and [Atlassian's prototype outpaced its reviewers](/stories/atlassian-ai-prototype-to-production).

## 2. Lifecycle RACI matrix

| Workstream / Deliverable | FDE | Sponsor | Ops SME | IT / Data | Sec / Legal | Notes / SLA |
| --- | :---: | :---: | :---: | :---: | :---: | --- |
| Define single decision & kill criteria | R | A | C | C | I | Locked in Pilot Charter |
| Provision SSO, VPN, sandbox & read-only accounts | C | I | I | A / R | C | Target: `[Day 3]` |
| Supply redacted normal + exception sample cases | I | I | A / R | C | C | `[30–50 real cases]` |
| Fix upstream master data / stale source docs | I | I | R | A | I | AI will not mask broken data |
| Write business rubric & grade golden eval set | C | I | A / R | I | I | SME commits `[3–5 hrs/wk]` |
| Build workflow, retrieval, guards & eval harness | A / R | I | C | C | I | Versioned in client repo |
| Review model endpoint, ZDR & ACL boundaries | R | I | I | C | A | Before any non-redacted data |
| Approve autonomy level & kill-switch authority | C | A | C | R | C | Written L0–L3 sign-off |
| Run shadow mode & collect operator overrides | R | I | A | C | I | Log false negatives too |
| Lead training & workflow SOP updates | C | I | A / R | I | I | Update real desk guides |
| Lead go-live rollback & incident recovery drill | C | I | I | A / R | C | Customer drives; FDE watches |
| Day-2 prompt, eval & model-upgrade ownership | I | I | C | A / R | I | Starts at handoff date |

> **Why this matters:** Feedback loops fail silently when real operators stop reviewing edge cases or when nobody owns the system after the prototype ships. See [Which users disappear from the feedback queue?](/stories/distyl-feedback-loop-eval-infrastructure) and [OpenAI FDE lesson: make the next customer able to solve it without you](/stories/x-colintjarvis-2113264496512762130).

## 3. Client SME calendar commitment

- **Weekly case-review block:** `[Day / Time, 60–90 min recurring]` — review real outputs, label disagreements, capture unwritten exceptions.
- **Slack / Teams triage channel:** `[#channel-name]` — target response window `[e.g., 1 business day]` for policy-rule questions.
- **Backup SME (if primary is out):** `[Name]`
- **What happens if SME time drops below 2 hrs/week:** The pilot pauses grading milestones until capacity returns rather than shipping unreviewed rules.

## 4. Escalation ladder

| Blocker type | Wait window | First escalation | Final escalation |
| --- | --- | --- | --- |
| Missing credentials / API access | `[3 business days]` | `[IT Manager]` | `[Executive Sponsor]` |
| Unclear business policy / conflicting SMEs | `[2 business days]` | `[Ops Director]` | `[Executive Sponsor]` |
| Security / privacy / legal hold | `[5 business days]` | `[CISO / Legal Counsel]` | `[Sponsor + GC]` |
| Spend spike / production defect / leak | `[Immediate]` | `[On-call IT + FDE]` | `[Kill switch owner]` |

## 5. Handoff ownership statement

Before the engagement ends on `[YYYY-MM-DD]`, `[IT / Data Owner name]` confirms ownership of:

- Source repository, CI eval pipeline, and API credentials.
- Alerting thresholds for latency, cost, error spikes, and stale indexes.
- At least one customer-led prompt/model update and one rollback drill.
