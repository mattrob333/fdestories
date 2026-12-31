---
id: "security-bulletin-ibm-contextforge-mcp-gateway-is"
title: "IBM corrected incomplete filtering in ContextForge tool calls"
author: "IBM Security"
organization: "IBM"
date: "2026-08-31"
url: "https://www.ibm.com/support/pages/security-bulletin-ibm-contextforge-mcp-gateway-affected-security-filter-bypass-nested-payload-structures"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["security-compliance-rbac", "prompt-injection-exfiltration"]
software_types: ["agent-security-guardrails"]
platforms_used: ["mcp"]
engagement_phases: ["security-governance", "data-integration"]
summary: "IBM updated both ContextForge security plugins after finding that their inspection missed content inside structured tool arguments."
key_takeaways: ["Review both filtering plugins when checking gateway coverage.", "Verify policy behavior with the structured inputs used by supported integrations."]
evidence_tier: "T2"
evidence_note: "IBM identifies the issue as CVE-2026-11918 and assigns a base score of 5.4. The bulletin reports no specific customer exposure."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Operators configure the gateway to remove personal information, scrub secrets and enforce rules about content passed to tools. The gateway offers a regular expression filter and a deny filter. Both controls depend on the plugin inspecting the values to which a rule applies.

## What went wrong

IBM described a gap affecting versions through 1.0.4. Standard MCP integrations can organize tool arguments as structured data. A rule that covered a value at the outer level could miss equivalent material inside that structure, even for an authenticated client.

Both plugins limited inspection to the outer keys of the argument payload, leaving part of the request outside the configured checks.

## How they fixed it

IBM identified version 1.0.5 as the corrected release. The bulletin explains that disabling the plugins also removes their protections. It describes no workaround that preserves active filtering and fully addresses the defect in affected versions.

IBM replaced the shallow inspection logic in both plugins with a recursive traversal of the argument structure.

## Key takeaways

- Review both filtering plugins when checking gateway coverage.
- Verify policy behavior with the structured inputs used by supported integrations.

## Evidence

**T2** IBM identifies the issue as CVE-2026-11918 and assigns a base score of 5.4. The bulletin reports no specific customer exposure.

## Source

[IBM Security](https://www.ibm.com/support/pages/security-bulletin-ibm-contextforge-mcp-gateway-affected-security-filter-bypass-nested-payload-structures) · IBM · 2026-08-31
