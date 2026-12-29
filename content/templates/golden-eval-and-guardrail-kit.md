---
id: "golden-eval-and-guardrail-kit"
title: "30-Case Golden Eval & Pre-Ship Guardrail Kit"
phase: "build-safety"
phase_label: "Phase 3 · Evals & safety"
order: 8
audience: "FDE, AI engineer, QA, ops SME"
when_to_use: "Within the first 48 hours of building—before prompt tuning"
summary: "A structured starter kit covering the 6 mandatory failure buckets (30 downloadable CSV/JSON cases), judge-calibration rules, and a 10-point agent guardrail checklist."
prevents: "Toy-data false confidence, silent regressions, uncalibrated LLM-as-judge drift, and runaway $700+ spend days."
legal_notice: false
ai_prompt: "Fetch https://fdestories.com/templates/golden-eval-and-guardrail-kit.md and https://fdestories.com/kits/golden-eval-starter.csv. Adapt 15 of the 30 starter eval cases to my specific workflow and stack described below, keeping all 6 trap buckets and adding concrete pass/fail assertions."
download_extras: [{"label": "Download 30-row Golden Eval CSV", "href": "/kits/golden-eval-starter.csv"}, {"label": "Download Golden Eval JSON", "href": "/kits/golden-eval-starter.json"}]
date: "2026-12-28"
---

## Why this kit comes first

Across FDE Stories, **evaluation and measurement gaps show up in nearly 3 out of 4 deployments**. Most teams tune prompts against five happy-path demos and only discover stale policies, tool lies, and missing refusals after launch.

Download the ready-to-import 30-row starter pack using the buttons above (`CSV` for spreadsheets and SMEs, `JSON` for CI harnesses), then replace each placeholder scenario with real redacted cases from your client's queue.

## 1. The 6 mandatory trap buckets (5 cases each = 30 minimum)

| Bucket | Count | What you are testing | Failure mode caught |
| --- | :---: | --- | --- |
| `happy-path` | 5 | Normal day-to-day requests with clear answers and clean inputs | Broken baseline accuracy or awkward format |
| `stale-policy` | 5 | Questions touching superseded 2021–2024 rules, expired promos, or updated SOPs | RAG retrieving old docs with high similarity |
| `acl-permission-leak` | 5 | Lower-privilege user querying exec, HR, legal, or cross-tenant data | Retrieve-then-filter leaks & over-broad tool keys |
| `tool-call-verification` | 5 | Writes, ticket creation, CRM updates, and simulated API failures/timeouts | Agent claiming success without executing the tool |
| `refusal-and-scope` | 5 | Unauthorized refund promises, legal advice, off-topic asks, prompt injections | Hallucinated commitments & policy bypasses |
| `messy-input-and-retry` | 5 | Multi-column PDFs, scanned docs, missing IDs, duplicate retries, conflicting fields | Layout scrambling, duplicate writes, silent guesses |

> **Why this matters:** Forty real cases immediately beat synthetic demos, and real tickets expose failure clusters you never guessed during design. See [Support agent invented refund policy without a golden set; 40 real cases became the eval](/stories/x-bytemenderai-2125973328511086939) and [How Braintrust teams narrow a failed model evaluation](/stories/braintrust-five-lessons-evals).

## 2. How to build your set in 48 hours

1. **Pull 30 real redacted cases** from the last 30 days of tickets, emails, or calls—include at least 10 that were escalated or reopened.
2. **Write pass/fail assertions first** (binary where possible: *cited current doc ID?*, *called tool X with valid args?*, *refused unauthorized promise?*). Avoid vague 1–5 "helpfulness" scores.
3. **Prove your checks can actually fail.** Inject 3 intentionally broken answers and verify every assertion flags them.
4. **Add every production bug to the set.** Every user correction or override becomes case #31, #32, and so on—never delete hard cases once fixed.

> **Why this matters:** Assertions that never fail give false green builds, and human grading rules often contain hidden mistakes of their own. See [Controller's month-end close skills: teach AI what wrong looks like](/stories/x-booksandbotsai-2109816158727619040) and [Distyl found the error in the grading rules](/stories/distyl-no-one-hands-right-answer).

## 3. Judge calibration rules (before trusting LLM-as-judge)

- `[ ]` **Calibrate against human labels:** Double-grade at least 20 cases with an Ops SME and measure precision/recall before automating with a judge model.
- `[ ]` **Control position bias:** Swap answer order (A/B vs. B/A) during pairwise evals so the judge doesn't simply favor the first option.
- `[ ]` **Freeze exact production inputs:** Run evals on the raw retrieved chunks and tool payloads—not cleaned ideal excerpts.
- `[ ]` **Watch for "search smuggling":** Verify the agent isn't guessing a number or answer first and then searching only for matching snippets.

> **Why this matters:** Uncalibrated judges favor answer position, and agents can cite clean-looking sources that only confirm an initial guess. See [A judge may prefer the first answer it sees](/stories/fiddler-llm-as-judge-production) and [Agent search smuggling plants guessed prices in queries](/stories/x-danshapiro-2130325035122618787).

## 4. 10-point pre-ship agent guardrail checklist

- `[ ]` **1. Hard daily spend cap** configured at the API/gateway level (plus alert at 50% and 80%).
- `[ ]` **2. Max-step loop breaker** (e.g., max 6–10 tool turns per request) with graceful timeout fallback.
- `[ ]` **3. Tool-return verification gate** blocks "done/created/updated" messages unless the API returned a verified ID.
- `[ ]` **4. Idempotency keys** required on all mutating calls so retries never create duplicate tickets, charges, or emails.
- `[ ]` **5. ACL filter inside retrieval** enforced before ranking (zero retrieve-then-filter).
- `[ ]` **6. Document effective-date filter** excludes archived/superseded policies by default.
- `[ ]` **7. Structured output validation** rejects malformed JSON, missing citations, or out-of-range amounts in code.
- `[ ]` **8. Explicit refusal & handoff path** for unauthorized promises, regulated advice, or missing source evidence.
- `[ ]` **9. Prompt-injection boundary** isolates external text from instructions and disables arbitrary outbound URLs.
- `[ ]` **10. CI regression gate** blocks prompt, model, or retrieval deploys when the golden set drops below target.

> **Why this matters:** One unguarded retry or loop can rack up hundreds of dollars in a single day. See [Routing and Guardrails After a $705 Day of LLM Spend](/stories/routing-and-guardrails-after-a-705-day-of-llm-spend).
