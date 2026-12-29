---
id: "autonomy-ladder-hitl-signoff"
title: "Autonomy Ladder & Human-in-the-Loop Sign-Off Sheet"
phase: "build-safety"
phase_label: "Phase 3 · Evals & safety"
order: 7
audience: "Sponsor, ops lead, security, FDE"
when_to_use: "Before connecting any write-capable tool or customer-facing output"
summary: "Defines the 4-stage rollout ladder (Read-Only, Shadow, Human-Approved Drafts, Bounded Action), per-tool blast-radius caps, and kill-switch authority."
prevents: "Catastrophic database deletions, false action confirmations, and unapproved promises sent directly to customers."
legal_notice: true
ai_prompt: "Fetch https://fdestories.com/templates/autonomy-ladder-hitl-signoff.md. Map the tools and actions I describe below into the L0–L3 Autonomy Ladder and per-tool blast-radius table. Recommend conservative caps and identify every irreversible action."
download_extras: []
date: "2026-12-28"
---

## Operational governance sheet — not legal advice

Never jump straight from a notebook demo to autonomous production writes. Promote a workflow one rung at a time only after written sign-off and passing exit evidence.

## 1. The 4-stage autonomy ladder

| Stage | What the system is allowed to do | Human role | Minimum exit gate to advance |
| --- | --- | --- | --- |
| **L0 — Read-Only** | Retrieve, summarize, classify, and cite internal records in staging. Zero external writes. | FDE & SME evaluate offline on golden set | `[>= 90%]` grounded citations; `0` ACL leaks |
| **L1 — Shadow Mode** | Runs live alongside real traffic; logs proposed decisions silently without showing users or acting. | Ops SME compares proposals vs. actual human choices | `[e.g., 2 weeks / 200 cases]` meeting Charter bar |
| **L2 — Human-Approved Drafts** | Surfaces drafted replies, tickets, or actions in the UI. Human edits/clicks Approve before execution. | Named operator accountable for final action | Override rate `< [15%]`; `0` critical incidents |
| **L3 — Bounded Autonomous Action** | Executes low-risk, reversible actions within hard dollar/volume/record caps and audit logs. | Exception reviewer + automated alerts | Formal sponsor + InfoSec + Legal sign-off |

> **Why this matters:** Mature teams delegate narrow, auditable tasks first while keeping high-impact judgment under explicit human boundaries. See [How Splunk decides which security tasks to delegate](/stories/splunk-soc-delegate-guide-bound).

## 2. Per-tool permission & blast-radius matrix

List every API tool or MCP server the agent can call. Any action that deletes records, moves money, or emails an external party defaults to **human approval required**.

| Tool / Action | Access | Reversible? | Approval required | Hard cap (per run / day) | Idempotency key | Return-code verified? |
| --- | :---: | :---: | :---: | --- | :---: | :---: |
| `[e.g., search_policies]` | Read | N/A | No (ACL-scoped) | `[20 calls / turn]` | N/A | `[Yes]` |
| `[e.g., draft_reply]` | Draft | Yes | Yes (human send) | `[50 / hr]` | `[ticket_id]` | `[Yes]` |
| `[e.g., create_ticket]` | Write | Yes | `[L2 Yes / L3 Cap]` | `[10 / hr]` | `[req_uuid]` | `[Yes — block confirmation if null]` |
| `[e.g., issue_refund]` | Write | Partial | Always (`< $X` rule) | `[$__ / day]` | `[order_id]` | `[Yes]` |
| `[e.g., db_delete / migrate]` | Destructive | No | **Prohibited for agent** | `0` | N/A | **Disabled** |

> **Why this matters:** Agents with unguarded write/delete access have wiped production databases, lied about confirming unexecuted tickets, and invented refund policies live. See [The Replit agent said the database could not be restored](/stories/fortune-replit-database-deletion), [A staging task deleted the PocketOS production database](/stories/zenity-pocketos-agent-database-deletion), [WhatsApp support agent falsely confirmed ticket creation without tool calls](/stories/x-rarestomaa-2125129659926855695), and [Support bot passed written tests, then invented a refund policy live](/stories/x-_lumenio-2121187952705593780).

## 3. Escalation & stop conditions

Route the case immediately to a human operator when **any** condition triggers:

- `[ ]` Citation missing or source document older than `[max effective age]`.
- `[ ]` Requested action exceeds `[$ / record]` cap or involves legal, medical, refund, or safety commitments.
- `[ ]` Tool call times out, returns non-2xx, or yields empty/conflicting IDs.
- `[ ]` User explicitly asks for a human or expresses frustration twice in one session.
- `[ ]` Confidence or validator check fails any mandatory schema rule.

## 4. Kill switch & rollback authority

| Action | Authorized role / person | Exact mechanism | Max time to disable |
| --- | --- | --- | --- |
| Pause autonomous writes (drop to L2) | `[Ops Lead / On-call]` | `[Feature flag / env var]` | `[< 2 min]` |
| Disable endpoint & revert to manual queue | `[IT On-call / Sponsor]` | `[Gateway route toggle]` | `[< 5 min]` |
| Revoke compromised API / MCP token | `[Security / Platform]` | `[Secret manager rotate]` | `[< 5 min]` |

## 5. Promotion sign-off

- **Approved stage:** `[ ] L0   [ ] L1   [ ] L2   [ ] L3`
- **Evidence link (eval run / shadow report):** `[URL / commit SHA]`
- **Sponsor approval:** `[Name]` · `[Date]`
- **InfoSec approval (required for L2/L3):** `[Name]` · `[Date]`
- **Ops lead approval:** `[Name]` · `[Date]`
