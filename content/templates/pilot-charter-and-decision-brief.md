---
id: "pilot-charter-and-decision-brief"
title: "1-Page Pilot Charter & Decision Brief"
phase: "pre-build"
phase_label: "Phase 1 · Scope & ownership"
order: 1
audience: "Executive sponsor, ops lead, FDE"
when_to_use: "Before writing the first line of code"
summary: "Locks one operator decision, the current baseline, explicit out-of-scope boundaries, and numeric Go/No-Go/Kill criteria on a single page."
prevents: "Scope drift, ambiguous '40% automation' disputes, and pilots with no rollout decision date."
legal_notice: false
ai_prompt: "Fetch https://fdestories.com/templates/pilot-charter-and-decision-brief.md. Using the scoping call notes or transcript I paste below, fill in every bracketed field. Only treat explicitly confirmed statements as facts; mark anything missing or guessed as [Verify on Call #2]. Keep it to one crisp page."
download_extras: []
date: "2026-12-28"
---

## Engagement snapshot

| Field | Value |
| --- | --- |
| Project / pilot name | `[Short operational name]` |
| Executive sponsor (approves Go / Stop) | `[Name, title]` |
| Ops SME (grades outputs & explains edge cases) | `[Name, title, __ hrs/week committed]` |
| Technical / data owner | `[Name, title]` |
| Delivery lead / FDE | `[Name, team]` |
| Kickoff date | `[YYYY-MM-DD]` |
| Fixed decision date (Go / Iterate / Kill) | `[YYYY-MM-DD]` |
| Current rollout ceiling | `[L0 Read-Only / L1 Shadow / L2 Human-Approved Drafts]` |

> **Why this matters:** Projects stall when discovery skips written agreement on what gets built and who signs off. See [Get the sponsor's signature before the first build](/stories/abhinav-bhatia-fde-discovery) and [Six fields that can stop a pilot from drifting](/stories/precision-federal-scoping-pilot).

## 1. The single decision

Write one sentence describing the exact decision this system supports—in the operator's words, not the vendor's.

- **Current workflow:** When `[trigger event]` arrives in `[system / inbox / queue]`, `[operator role]` checks `[sources A, B, C]` and decides `[action X vs. action Y]`.
- **Proposed change:** `[System]` prepares `[draft / score / citation / route]` inside `[existing screen or workflow]` so `[operator role]` can decide faster with fewer misses.
- **Why not plain code first:** `[Explain what requires language understanding or judgment rather than deterministic rules]`

> **Why this matters:** Starting with a model instead of the operator's next decision builds demos nobody uses. See [Start with the clinician's next decision](/stories/distyl-learning-where-to-begin).

## 2. Current baseline (measured, not guessed)

Capture a normal `[1-week / 30-day]` sample before starting the build. If a number is unknown, mark it **TBD** and measure it in Week 1.

| Metric | Current baseline | How measured | Source / date |
| --- | --- | --- | --- |
| Case volume | `[e.g., 420 / week]` | `[Queue export / ticket log]` | `[System, date]` |
| Median handling time | `[e.g., 14 min / case]` | `[Timed sample of n=30]` | `[Observer, date]` |
| Rework / error / exception rate | `[e.g., 18% reopened]` | `[Audit log / SME review]` | `[Report, date]` |
| Cost per case (or SLA penalty) | `[$ / case or SLA breach %]` | `[Ops finance estimate]` | `[Owner, date]` |
| Share requiring human judgment | `[e.g., 35% non-standard]` | `[Triage classification]` | `[SME, date]` |

## 3. Scope boundary

| Explicitly IN scope for this pilot | Explicitly OUT of scope for this pilot |
| --- | --- |
| `[e.g., One queue: North America Tier-1 invoices]` | `[e.g., Multi-currency tax exceptions]` |
| `[e.g., Read-only retrieval + draft reply in staging]` | `[e.g., Direct ERP write-back or customer auto-send]` |
| `[e.g., Document formats: text PDFs & CSV exports]` | `[e.g., Handwritten scans, phone recordings, fax OCR]` |
| `[e.g., English-language cases during business hours]` | `[e.g., 24/7 autonomous incident paging]` |

## 4. Go / Iterate / Kill criteria

Agree on the numbers **before** seeing demo results, and pair every speed or automation target with a quality guardrail.

| Decision | Thresholds required on the golden test set & shadow run | Next step |
| --- | --- | --- |
| **Go (advance to next stage)** | `[e.g., >= 90% precision on high-risk actions, >= 30% median time reduction, 0 ACL/policy leaks, cost <= $X/case]` | `[Move to L2 human-approved drafts or fund production phase]` |
| **Iterate (one bounded sprint)** | `[e.g., 75–89% precision, clear fixable root cause, no security defect]` | `[Extend by max __ weeks to resolve top failure cluster]` |
| **Kill / Defer (hard stop)** | `[e.g., < 75% precision after 1 iteration, baseline too messy, or SME time unavailable]` | `[Stop AI build; document data/process prerequisite]` |

> **Why this matters:** Engineering and executives read the same percentage differently, and optimizing speed or cost alone degrades service quality. See [Why 40% automation fell short at MUSC Health](/stories/beckers-health-ai-didnt-scale) and [Klarna brought people back into customer support](/stories/klarna-ai-humans-return).

## 5. Key assumptions & day-1 blockers

- **Assumption 1:** `[e.g., Source PDFs include effective dates]` — **Owner:** `[Name]` — **Check by:** `[YYYY-MM-DD]`
- **Assumption 2:** `[e.g., Service account reads mirror real user ACLs]` — **Owner:** `[Name]` — **Check by:** `[YYYY-MM-DD]`
- **Assumption 3:** `[e.g., Cost ceiling of $__/day is approved]` — **Owner:** `[Name]` — **Check by:** `[YYYY-MM-DD]`

## 6. Sign-off

- **Executive sponsor:** `[Name]` · `[Date]` · `[Approved / Revise]`
- **Ops SME:** `[Name]` · `[Date]` · `[SME hours confirmed: Yes / No]`
- **IT / data owner:** `[Name]` · `[Date]` · `[Access dates confirmed: Yes / No]`
- **Delivery lead / FDE:** `[Name]` · `[Date]`
