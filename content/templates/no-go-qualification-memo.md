---
id: "no-go-qualification-memo"
title: "No-Go / Not Ready for AI Qualification Memo"
phase: "pre-build"
phase_label: "Phase 1 · Scope & ownership"
order: 4
audience: "Executive sponsor, product lead, FDE"
when_to_use: "When discovery shows plain code or data work should come first"
summary: "A constructive 1-page memo for telling a client not to build an LLM yet—grounded in case-replay evidence, a concrete prerequisite fix, and re-entry criteria."
prevents: "Wasting months on an AI pilot doomed by broken master data, deterministic rules, or missing ownership."
legal_notice: false
ai_prompt: "Fetch https://fdestories.com/templates/no-go-qualification-memo.md. Based on the discovery findings I paste below, draft a respectful, executive-ready No-Go or Defer-AI memo that recommends the simplest non-AI prerequisite and sets clear re-entry criteria."
download_extras: []
date: "2026-12-28"
---

## Decision summary

| Field | Detail |
| --- | --- |
| Proposed initiative | `[Original request, e.g., AI forecasting copilot / autonomous reconciliation]` |
| Prepared by | `[Name, role]` |
| Prepared for | `[Executive sponsor, stakeholders]` |
| Date | `[YYYY-MM-DD]` |
| Recommendation | `[ ] Defer AI — fix data/process first` · `[ ] Use deterministic code` · `[ ] Narrow to smaller sub-step` |
| Proposed prerequisite window | `[e.g., 2–4 weeks]` |

> **Why this matters:** Saying no to the wrong pilot protects both the client's budget and the delivery team's credibility. See [Who belongs in a Palantir bootcamp?](/stories/palantir-bootcamps-qualifying-out) and [What a free Palantir pilot costs the delivery team](/stories/palantir-alums-lessons-ssaraf).

## 1. What we observed in case replay

Summarize `[n]` real cases reviewed with `[Ops SME role]` on `[Date]`:

- **Finding 1 (data / source of truth):** `[e.g., 38% of records lack updated status codes or conflict across ERP and spreadsheet exports]`
- **Finding 2 (rule determinism):** `[e.g., 85% of exceptions follow 6 stable if/then rules across structured columns]`
- **Finding 3 (decision ownership):** `[e.g., No named operator is authorized to act on the output or grade errors weekly]`

## 2. Five disqualifiers checked

| Disqualifier | Status | Evidence from discovery |
| --- | :---: | --- |
| Master data / source policy is broken or conflicting | `[ ] Triggered  [ ] Clear` | `[Cite specific gap or % missing]` |
| Deterministic code or SQL solves >= 80% of the job | `[ ] Triggered  [ ] Clear` | `[Describe exact rules & edge cases]` |
| No baseline metric exists to measure improvement | `[ ] Triggered  [ ] Clear` | `[Note missing volume, time, or error log]` |
| No named owner or SME time (3–5 hrs/week) | `[ ] Triggered  [ ] Clear` | `[Note staffing or priority conflict]` |
| Required permissions / legal clearance unavailable | `[ ] Triggered  [ ] Clear` | `[Note IT / InfoSec timeline]` |

> **Why this matters:** Most enterprise GenAI pilots stall from workflow, learning, and data gaps—not weak models—and fixing a broken baseline with an AI layer only amplifies error. See [What the widely quoted 95% pilot figure leaves out](/stories/mit-nanda-95-percent-pilots-fail) and [When planners made the forecast worse](/stories/e2open-demand-sensing-fva).

## 3. Recommended alternative (do this instead)

Build the simplest reversible step that creates immediate operational value—even if AI is never added later.

1. **Step 1 — `[Data / process fix]`:** `[Owner]` · `[Effort: __ days]` · `[Expected result]`
2. **Step 2 — `[Deterministic automation / validation rule]`:** `[Owner]` · `[Effort: __ days]` · `[Expected result]`
3. **Step 3 — `[Baseline instrumentation]`:** Capture weekly volume, handling time, and exception reasons in `[system]` so future automation can be scored honestly.

## 4. What this saves

- **Avoided pilot waste:** `[Estimate engineer weeks + vendor API/licensing spend avoided]`
- **Value delivered immediately:** `[e.g., Deterministic validation script resolves __% of queue in 2 weeks]`
- **Reduced risk:** Avoids shipping plausible-sounding wrong answers on top of conflicting source records.

## 5. Re-entry criteria (when to revisit AI)

We recommend restarting an AI pilot review as soon as **all** boxes below are checked:

- `[ ]` `[Source system / policy table]` has a single authoritative owner and `[e.g., >= 95%]` completeness on required fields.
- `[ ]` Deterministic rules already handle the repeatable cases; remaining volume is `[>= X cases/week]` of genuine unstructured judgment.
- `[ ]` `[Baseline period]` of handling time and error rate is logged.
- `[ ]` A named Ops SME has `[3–5 hrs/week]` blocked on their calendar for eval grading.
- `[ ]` Read-only access tickets for staging are approved.

## 6. Sign-off

- **Executive sponsor decision:** `[ ] Accept prerequisite plan  [ ] Narrow scope  [ ] Close initiative`
- **Owner & review date:** `[Name]` · `[YYYY-MM-DD]`
