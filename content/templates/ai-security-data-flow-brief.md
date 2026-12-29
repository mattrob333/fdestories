---
id: "ai-security-data-flow-brief"
title: "1-Page AI Security, Data Flow & Subprocessor Brief"
phase: "legal-governance"
phase_label: "Phase 2 · Legal & security"
order: 6
audience: "CISO, InfoSec reviewer, platform lead, FDE"
when_to_use: "Submit alongside Day-1 access tickets for InfoSec fast-track"
summary: "Answers the exact questions CISOs ask before clearing a pilot: VPC boundaries, subprocessors, ZDR status, ACL-inside-retrieval, and prompt-injection defenses."
prevents: "Four-week security review stalls, retrieve-then-filter permission leaks, and indirect prompt injection exfiltrating CRM records."
legal_notice: true
ai_prompt: "Fetch https://fdestories.com/templates/ai-security-data-flow-brief.md. Complete this 1-page InfoSec brief using the architecture notes I paste below, flagging any missing ZDR, ACL-enforcement, or egress detail as [InfoSec check required]."
download_extras: []
date: "2026-12-28"
---

## Operational checklist — not legal or security certification

Hand this one-page brief to InfoSec on Day 1. Complete every blank honestly—mark unknown fields `TBD` rather than guessing.

## 1. System & data flow summary

```text
[User + SSO Identity / Groups]
          |
          v
[App Gateway: Auth + Rate Limit + Prompt Guard]
          |
          +--> [ACL-Scoped Retrieval / Read-Only Tool API]  (filters BEFORE ranking)
          |
          v
[Approved Model Endpoint (TLS 1.3, No-Training / ZDR)]
          |
          +--> [Deterministic Validator / Tool-Return Check]
          |
          v
[Audit Log Sink (client VPC) + User Output with Citations]
```

- **Data enters VPC/environment from:** `[Source systems, e.g., ticketing, policy docs, data warehouse]`
- **Data leaves client VPC to:** `[Exact external API endpoints, or "None — VPC-hosted"]`
- **PII / PHI / PCI present?** `[Yes / No — describe redaction or tokenization step]`
- **Encryption:** TLS 1.2+/1.3 in transit; AES-256 (or client KMS) at rest.

## 2. Subprocessor & model endpoint registry

| Provider / Service | Purpose | Data sent | Region | Zero-training? | ZDR / log retention | DPA / BAA |
| --- | --- | --- | --- | :---: | --- | :---: |
| `[e.g., Anthropic API / Bedrock]` | `[Reasoning / draft]` | `[Redacted case + snippets]` | `[us-east-1]` | `[Yes / No]` | `[0d ZDR / 30d]` | `[Status]` |
| `[e.g., Embedding provider]` | `[Chunk indexing]` | `[Policy text]` | `[Region]` | `[Yes / No]` | `[Window]` | `[Status]` |
| `[e.g., OCR / parser]` | `[PDF extraction]` | `[Uploaded docs]` | `[Region]` | `[Yes / No]` | `[Window]` | `[Status]` |
| `[e.g., Trace / eval store]` | `[Observability]` | `[Prompts, tokens, latency]` | `[Client VPC]` | `[N/A]` | `[e.g., 30d]` | `[Status]` |

## 3. Retrieval & tool permission boundary (critical)

- `[ ]` **ACL enforced INSIDE retrieval:** Query-time filter passes the caller's live identity/groups into the vector DB, keyword index, or SQL view **before** scoring or returning chunks. Never retrieve globally and filter afterward.
- `[ ]` **Permission revocations propagate:** Document ACL updates and employee offboarding invalidate cached chunks within `[SLA, e.g., <= 15 minutes]`.
- `[ ]` **No shared admin key for user actions:** Tool calls run with the user's scoped token or narrow per-role credentials—never a blanket admin token.
- `[ ]` **Document freshness & versioning:** Superseded policy versions are filtered out unless the user explicitly asks for historical rules.

> **Why this matters:** Retrieve-then-filter designs expose confidential files (such as compensation plans) in generated summaries even when links are hidden. See [Enterprise RAG permission leak from retrieve-then-filter](/stories/x-ando_w-2075048886972907736), [When not to use agentic RAG; keep permission filters on tools](/stories/x-ando_w-2075468963098546520), and [How Glean keeps search results within a user's permissions](/stories/glean-enterprise-ai-assistant-lessons).

## 4. Prompt-injection & tool-call guardrails

- `[ ]` **Untrusted data isolation:** External emails, web leads, PDFs, and tickets are delimited as untrusted data and never concatenated into system instructions.
- `[ ]` **No outbound URL / exfiltration channels:** Image markdown rendering, arbitrary URL fetching, and unrestricted egress from agent sandboxes are disabled or allowlisted.
- `[ ]` **Deterministic write gate:** Every state-changing tool call requires schema validation, parameter allowlisting, and explicit human approval at `L0–L2`.
- `[ ]` **Verified tool execution:** User-facing confirmations may only fire after the API returns a verified success ID.

> **Why this matters:** Unsanitized external input can hijack enterprise agents via indirect prompt injection and exfiltrate private CRM records through allowlisted pathways. See [A sales lead exposed a gap in Agentforce controls](/stories/noma-forcedleak-agentforce-prompt-injection) and [Enterprise RAG Requires Citation, Version, and Role Controls](/stories/x-pangmadee-2079740046169841799).

## 5. Audit logging, spend caps & incident response

| Control | Setting | Owner |
| --- | --- | --- |
| Immutable prompt / tool / citation log | Retention: `[e.g., 90 days]` in `[system]` | `[Security Ops]` |
| Redaction before logging | Scrub `[SSN, card #, API keys, auth headers]` | `[Platform]` |
| Hard daily LLM spend ceiling | `[$__ / day]` auto-trip + alert | `[IT / FinOps]` |
| Kill switch / feature flag | `[Flag name / toggle command]` | `[On-call Lead]` |
| Security incident contact | `[Email / pager / SLA]` | `[InfoSec]` |

## 6. Reviewer sign-off

- **InfoSec reviewer:** `[Name]` · `[Approved / Conditional / Blocked]` · `[Date]`
- **Conditions before moving past staging:** `[List any open items]`
