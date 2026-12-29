---
id: "pilot-sow-legal-companion-checklist"
title: "Pilot SOW & Engagement Terms Checklist (Legal Companion)"
phase: "legal-governance"
phase_label: "Phase 2 · Legal & security"
order: 5
audience: "Legal counsel, procurement, sponsor, FDE"
when_to_use: "Before drafting or signing a pilot SOW or MSA"
summary: "A plain-English clause checklist covering Background vs. Foreground IP, zero-retention data terms, AI output liability, timeline tolling, and pilot-to-production path."
prevents: "IP disputes over prompts and evals, Air Canada-style liability surprises, and fixed-fee clocks burned by client IT delays."
legal_notice: true
ai_prompt: "Fetch https://fdestories.com/templates/pilot-sow-legal-companion-checklist.md. Review the draft pilot scope notes I paste below and list which commercial, IP, data-retention, liability, and timeline-tolling questions I should flag for legal counsel before signature. Do not provide legal advice."
download_extras: []
date: "2026-12-28"
---

## Operational checklist — not legal advice

Use this plain-English sheet to align your delivery lead, executive sponsor, and legal counsel **before** redlines start. Have qualified legal counsel draft and approve the final binding agreement.

## 1. Background IP vs. Foreground IP

Ambiguity over who owns prompts, eval harnesses, and reusable connectors slows procurement more than almost anything else.

| Asset category | Typical owner | Confirm in contract |
| --- | --- | --- |
| Pre-existing delivery frameworks, playbooks, generic connectors | `[Delivery team / Vendor]` | `[Background IP retained; license grant defined?]` |
| Client business data, policies, transcripts, historical cases | `[Client]` | `[100% Client-owned; delete/return on exit?]` |
| Client-specific workflow config, prompt templates & golden eval sets | `[Client or Shared — pick one]` | `[Explicit assignment written down?]` |
| Fine-tuned model weights / LoRA adapters trained on client data | `[Client (or exclusive license)]` | `[Cannot be reused for other customers?]` |
| Aggregated non-identifying operational metrics / lessons | `[Specify allowed or prohibited]` | `[Written consent required for any case study?]` |

## 2. Customer data, training & retention terms

- `[ ]` **No-training guarantee:** Confirm neither vendor nor downstream model providers may train foundation models on client prompts, retrieved docs, or outputs.
- `[ ]` **Zero-data-retention (ZDR) vs. abuse monitoring:** Record the exact retention window (e.g., 0 days ZDR vs. 30-day provider abuse log) and confirm it satisfies client policy.
- `[ ]` **Subprocessor list attached:** Name every LLM, embedding, OCR, voice, observability, and hosting vendor touching data.
- `[ ]` **Data deletion on termination:** Specify days to purge pilot artifacts, vector indexes, and logs (`[e.g., 15 business days]`), plus written confirmation.
- `[ ]` **PII / PHI / PCI boundary:** State explicitly whether regulated data is permitted in the pilot; if required, confirm executed BAA / DPA before ingestion.

## 3. AI output disclaimer & liability boundary

- `[ ]` **Probabilistic outputs:** Acknowledge that generative models can fabricate claims, miss edge cases, or omit citations even after passing test suites.
- `[ ]` **Human-in-the-loop accountability:** Specify which party reviews and approves outputs before any external promise, customer communication, payment, or clinical/legal action.
- `[ ]` **Unauthorized promise protection:** State that the system may not represent binding company policy, refunds, prices, or legal terms without deterministic guardrails and human sign-off.
- `[ ]` **Indemnity & liability cap alignment:** Confirm how vendor IP/AI indemnity terms match the pilot's actual autonomy level (`L0–L3`).

> **Why this matters:** A company can be held legally responsible for statements invented by its customer-facing chatbot. See [Air Canada's chatbot promised a refund the airline refused](/stories/arstechnica-air-canada-chatbot-liability).

## 4. Client dependencies & timeline tolling

Never sign a fixed-duration pilot clock without pausing rules for external blockers.

- `[ ]` **Named client dependencies:** List SSO/VPN access, read-only credentials, sample cases, InfoSec sign-off, and `[3–5 hrs/week]` SME grading time.
- `[ ]` **Clock-pause (tolling) clause:** If a client dependency misses its target date by more than `[2 business days]`, the pilot end date extends day-for-day without penalty or unpaid burn.
- `[ ]` **Fee / scope change trigger:** Define what happens if mid-pilot scope expands to new systems, languages, or regulated data.

> **Why this matters:** Unbounded embedded engineering and undefined sponsor commitments turn fixed pilots into unsustainable custom delivery. See [When embedded engineering becomes too expensive](/stories/palantir-fde-culture-barry) and [Get the sponsor's signature before the first build](/stories/abhinav-bhatia-fde-discovery).

## 5. Pilot-to-production commercial path

Do not let a successful pilot die in a six-month procurement freeze.

- `[ ]` **Pre-agreed Go-decision metric:** Reference the exact Pilot Charter thresholds so "success" is objective, not debated at Week 6.
- `[ ]` **Production pricing structure agreed in principle:** Indicate expected licensing, support, hosting, and API pass-through structure before kickoff.
- `[ ]` **Clear exit deliverable:** If the client chooses not to proceed, define what they keep (charter, eval set, findings memo, or working staging repo) so the pilot has clean closure.

> **Why this matters:** Even technically working pilots stall when the sponsor and delivery team never agreed on what justifies scaling. See [Why 40% automation fell short at MUSC Health](/stories/beckers-health-ai-didnt-scale).

## 6. Questions to hand legal counsel

1. Do our existing MSA terms already cover ZDR, model-provider subprocessors, and non-training commitments?
2. Who approves customer-facing language or policy citations generated during `L2/L3` rollout?
3. Are we allowed to place any synthetic or redacted client records in `[staging provider / region]`?
4. Does the pilot require an addendum for EU AI Act / state privacy / HIPAA / FINRA / SOC 2 evidence logging?
5. Does the statement of work cleanly separate pre-existing delivery tools from client-owned prompts and evaluations?
