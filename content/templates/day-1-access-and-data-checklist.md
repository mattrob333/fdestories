---
id: "day-1-access-and-data-checklist"
title: "Day-1 Access, Environment & Data Request Checklist"
phase: "pre-build"
phase_label: "Phase 1 · Scope & ownership"
order: 3
audience: "Client IT, data engineering, security, FDE"
when_to_use: "Send 5–10 business days before kickoff"
summary: "A ready-to-file ticket pack for credentials, redacted cases, source ACL maps, document versioning, and hidden spreadsheet workflows."
prevents: "Burning the first three weeks waiting on VPN, SSO, read-only accounts, or sanitized test data."
legal_notice: false
ai_prompt: "Fetch https://fdestories.com/templates/day-1-access-and-data-checklist.md. Customize this IT ticket pack for the stack and data sources I list below, keeping every read-only and ACL-mapping safeguard."
download_extras: []
date: "2026-12-28"
---

## Send this before kickoff

Access and security reviews are almost always the critical path—not model integration. Send this checklist as soon as the pilot is approved so IT can open tickets before Day 1.

- **Target readiness date:** `[YYYY-MM-DD]` (before kickoff)
- **Pilot environment:** `[Staging / isolated VPC / sandbox]`
- **Data classification allowed in pilot:** `[Synthetic / Redacted / Internal-only / PII-approved]`
- **Requesting FDE contact:** `[Name, work email, SSH/SSO username]`

## 1. Environment & credential tickets

| Item | Specification | Owner | Status | Due date |
| --- | --- | --- | --- | --- |
| Identity & VPN / SSO | Named non-shared account; MFA enabled; least-privilege group | `[IT IAM]` | `[ ] Open` | `[Date]` |
| Code repository | Private client repo + CI runner + secret store (no secrets in git) | `[DevOps]` | `[ ] Open` | `[Date]` |
| Source system access | **Read-only** service account / API token scoped to pilot workspace only | `[App Admin]` | `[ ] Open` | `[Date]` |
| Staging / sandbox write | Separate non-production target for L1/L2 testing (never prod DB) | `[Platform]` | `[ ] Open` | `[Date]` |
| LLM / embedding endpoint | Approved enterprise endpoint with zero-training terms & hard budget cap | `[IT / Sec]` | `[ ] Open` | `[Date]` |
| Logging & trace sink | Client-owned store for prompts, tool calls, latency, tokens, and citations | `[Observability]` | `[ ] Open` | `[Date]` |
| Alert destination | Dedicated channel or pager for spend cap breaches and error spikes | `[Ops / IT]` | `[ ] Open` | `[Date]` |

## 2. Source ACL & permission map

Never assume a global admin service key is safe for a multi-user search or agent tool. Capture who is allowed to see each source **before** indexing.

| Data source | Contains restricted records? | Authoritative ACL location | Group / role field to pass at query time | Effective-date / version field |
| --- | :---: | --- | --- | --- |
| `[e.g., Confluence / SharePoint]` | `[Yes / No]` | `[Space / site permissions]` | `[user_groups / role_id]` | `[updated_at / status]` |
| `[e.g., CRM / Ticketing]` | `[Yes / No]` | `[Record sharing rules]` | `[account_team / tier]` | `[closed_at / stage]` |
| `[e.g., Policy PDFs]` | `[Yes / No]` | `[Folder / DMS tag]` | `[dept / region]` | `[effective_date / superseded]` |
| `[e.g., Data warehouse]` | `[Yes / No]` | `[Row-level policy / view]` | `[tenant_id / role]` | `[snapshot_date]` |

> **Why this matters:** Retrieve-then-filter pipelines leak restricted documents, and indexes without effective-date metadata serve expired rules as current fact. See [Enterprise RAG permission leak from retrieve-then-filter](/stories/x-ando_w-2075048886972907736) and [Dental clinic moved policy Q&A from vector RAG to git-tracked markdown wiki](/stories/x-accidentalai-2130287027786834208).

## 3. Sample dataset request (real, messy, redacted)

Ask for **30–50 representative cases** covering the messy reality of the queue—never hand-picked "clean" examples.

- `[ ]` **15–20 routine cases** (normal volume, standard formatting).
- `[ ]` **10–15 hard / exception cases** (missing fields, escalations, conflicting policy notes, rework).
- `[ ]` **5 format stress cases** (multi-column PDFs, scanned attachments, embedded tables, forwarded email chains).
- `[ ]` **5 permission & version traps** (expired 2021/2023 policy docs, executive-only records, revoked accounts).
- `[ ]` **Documented undocumented workarounds:** exports of the side spreadsheets, Slack macros, or phone-call rules operators actually use.

> **Why this matters:** Layout quirks break naive parsers, and historical logs often mix actual mistakes with legitimate undocumented exceptions. See [Multi-column PDFs broke retrieval; routing each PDF to the right extractor recovered layouts](/stories/x-deviantecho-2122730626461958265) and [Palantir FDE war story: agents lack executable operating knowledge](/stories/x-eugenalpeza-2104936003282546913).

## 4. Network, egress & rate-limit notes

- **Outbound proxy / allowlist domains:** `[List exact API domains required]`
- **Vendor API rate limits:** `[Requests/min, burst cap, pagination ceiling]`
- **Webhook / retry behavior:** `[At-least-once delivery? Idempotency header available?]`
- **Backup / restore test owner:** `[Name — confirm staging snapshot exists before any write testing]`

## 5. Blocker log

| Date raised | Missing item | Ticket ID | Impact if delayed | Escalated to |
| --- | --- | --- | --- | --- |
| `[YYYY-MM-DD]` | `[Item]` | `[IT-1234]` | `[Blocks eval / build / shadow]` | `[Name]` |
