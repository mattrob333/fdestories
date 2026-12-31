---
id: "visual-studio-copilot-and-ssms-remote-code-execution-cve"
title: "A trailing dot let Copilot in Visual Studio write to its own protected settings"
author: "Embrace The Red"
organization: "Embrace The Red"
date: "2026-10-13"
url: "https://embracethered.com/blog/posts/2026/visual-studio-copilot-remote-code-execution/"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["prompt-injection-exfiltration", "agent-excessive-agency", "security-compliance-rbac"]
software_types: ["code-engineering-ai", "agent-security-guardrails"]
platforms_used: ["mcp"]
engagement_phases: ["security-governance", "production-rollout"]
summary: "A path check in the shared Copilot library of Visual Studio and SQL Server Management Studio compared file names as strings, while Windows ignored a trailing dot. The flaw allowed remote code execution and Microsoft shipped a patch."
key_takeaways: ["Validate the canonical file that will be written, after the operating system's name rules are applied.", "Treat agent configuration files as execution paths that need protection.", "Test path guards with trailing dots and parent directory traversal."]
evidence_tier: "T2"
evidence_note: "Researcher's own disclosure with proof-of-concept demonstrations and a timeline including vendor confirmation and a patch. It is not a report of exploitation in the wild."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The author of Embrace The Red reported a vulnerability in Copilot for Visual Studio to Microsoft on August 4, 2026. SQL Server Management Studio shares the same shell and the affected Copilot library, and older versions including Visual Studio 2022 are also affected. The issue is tracked as CVE-2026-103572 with a CVSS score of 8.8.

## What went wrong

Copilot was meant to require confirmation before editing MCP and settings files. The check compared the requested name against protected names, so a name such as .mcp.json. with a trailing dot passed. Windows file APIs drop that dot, and the write landed on the real configuration file. A hijacked or misaligned agent could then add a malicious MCP server, enable it and watch the IDE launch the command. In Visual Studio it could also repoint the ripgrep path that runs on each search. Path traversal through the trusted Extensions directory allowed reading a settings-related file that disclosed the installation identifier needed for one chain. The researcher showed that indirect prompt injection from a file or MCP server output could drive the attack.

## How they fixed it

Microsoft confirmed the vulnerability on September 16, 2026, classified it as Important severity Remote Code Execution and shipped the fix on October 13 as part of Patch Tuesday. The researcher says they inspected the patch, but the analysis is cut off in the text available here, so the exact code change is not described. Users of the affected products should install the October update. The broader check for any team building file-editing agents is to resolve a path to its final form before applying a protection list, and to test the bypass variants above.

## Key takeaways

- Validate the canonical file that will be written, after the operating system's name rules are applied.
- Treat agent configuration files as execution paths that need protection.
- Test path guards with trailing dots and parent directory traversal.

## Evidence

**T2**: Researcher's own disclosure with proof-of-concept demonstrations and a timeline including vendor confirmation and a patch. It is not a report of exploitation in the wild.

## Source

[Embrace The Red](https://embracethered.com/blog/posts/2026/visual-studio-copilot-remote-code-execution/) · Embrace The Red · 2026-10-13
