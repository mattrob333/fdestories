---
id: "claude-code-macro-migration-analyzer-for-3-500-legacy"
title: "Claude Code Macro Migration Analyzer for 3,500 Legacy Spreadsheets"
author: "Kawula Dave"
organization: "Independent Engineering"
date: "2026-07-03"
url: "https://checkyourlogs.net/using-claude-code-to-help-migrate-years-of-legacy-spreadsheets-to-sharepoint-and-pinpoint-the-bad-code-buried-inside-them/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["legacy-integration", "security-compliance-rbac"]
software_types: ["legacy-code-modernization"]
platforms_used: ["claude-code", "microsoft-sharepoint", "power-automate", "anthropic-claude", "azure"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "A client had roughly 3,500 macro-enabled Excel files blocking a file-share to SharePoint Online migration. The team built a local Electron Macro Migration Analyzer with Claude Code. The tool extracted VBA, scored each file green to red, flagged blockers, and estimated rework effort."
key_takeaways: ["Archive first, then rewrite active macro workbooks.", "One database or Win32 finding can make a whole file red.", "Local analysis protects payroll and customer data in spreadsheets."]
evidence_tier: "T2"
evidence_note: "Named author reports first-hand client migration work."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a file-copy migration. Instead, hidden VBA used mapped drives, databases, Outlook automation, and local file I/O that would break in the cloud."
---

## Context

A client had roughly 3,500 macro-enabled Excel files blocking a file-share to SharePoint Online migration. The team built a local Electron Macro Migration Analyzer with Claude Code. The tool extracted VBA, scored each file green to red, flagged blockers, and estimated rework effort.



- **Other tools mentioned:** Electron, Office Scripts, Microsoft Defender Attack Surface Reduction

## What went wrong

- **VBA in .xlsm, .xlsb, .xlam, and .xls files was invisible to migration tools.** — *Root cause:* Code was stored in compressed vbaProject.bin or OLE compound files.
- **Macros assumed on-premises drives, databases, COM automation, and local file I/O.** — *Root cause:* Code written for desktop Office and file shares had no web equivalent.
- **Manual review of each workbook was estimated to take months.** — *Root cause:* No off-the-shelf tool answered usage, cloud readiness, effort, and blocker questions.

## How they fixed it

- **Built a local Electron app to extract and decompress VBA from modern and legacy formats.** — It made sealed code readable without sending spreadsheet data off the machine. Trade-off: Required a from-scratch MS-OVBA implementation.
- **Scored files green, yellow, orange, or red by worst finding and estimated hours from band and code volume.** — Project managers got an actionable verdict and budget input per file. Trade-off: Estimates depend on editable base hours and hourly rate.
- **Ranked files by last-accessed date before opening them and archived inactive files first.** — Fewer than 10% of files were realistically active, so most files needed no rewrite. Trade-off: Archive decisions depend on access timestamps captured at discovery.

## Measured outcomes and stack

- **Macro-enabled Excel files assessed**: roughly 3,500 *(first-hand)*
- **Files realistically still active**: fewer than 10% *(first-hand)*
- **Manual audit duration**: months → few-day exercise *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Deterministic rules engine, MS-OVBA decompression | enterprise=SharePoint Online, Excel on the web, SQL Server, Outlook

## Playbook steps

- Capture last-accessed and last-modified times before opening each file.
- Extract vbaProject.bin or read legacy OLE files and decompress VBA.
- Score each workbook by worst blocker and estimate effort.
- Flag hard-coded drives, UNC paths, IPs, SQL strings, and Defender ASR risks.
- Archive inactive files before rewriting active files.
- Generate a Word report and CSVs with per-file blockers and fixes.
- **Trap / anti-pattern:** Do not judge migration risk by file names alone.
- **Trap / anti-pattern:** Do not rewrite spreadsheets before checking last-accessed dates.
- **Trap / anti-pattern:** Do not assume .xlsx and macro-enabled formats carry the same risk.
- **Ask on scoping call:** How many macro-enabled files exist and how old are they?
- **Ask on scoping call:** Which files were accessed recently?
- **Ask on scoping call:** Which blockers require redesign versus minor rework?
- **Ask on scoping call:** What hourly rate and base hours should drive effort estimates?

## Key takeaways

- Archive first, then rewrite active macro workbooks.

- One database or Win32 finding can make a whole file red.

- Local analysis protects payroll and customer data in spreadsheets.

## Evidence

**T2** — Named author reports first-hand client migration work.

## Source

[Kawula Dave](https://checkyourlogs.net/using-claude-code-to-help-migrate-years-of-legacy-spreadsheets-to-sharepoint-and-pinpoint-the-bad-code-buried-inside-them/) · Independent Engineering · 2026-07-03
