---
id: "building-secure-mobile-apps-in-the-agentic-era"
title: "Shopify scaled mobile security review with attack surface maps and narrow AI checks"
author: "Michael Hughes"
organization: "Shopify"
date: "2026-11-18"
url: "https://shopify.engineering/secure-agentic-apps"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["security-compliance-rbac", "workflow-orchestration", "evaluation-measurement"]
software_types: ["code-engineering-ai", "agent-security-guardrails"]
platforms_used: ["slack"]
engagement_phases: ["security-governance", "production-rollout", "handoff-maintenance"]
summary: "Shopify reports its mobile apps now ship 11 times as much code as a year earlier. To keep security review effective, it built an inventory of each app's attack surface, reusable review skills and a weekday review of changed items."
key_takeaways: ["Inventory every security-sensitive item before asking a model to review it.", "Review one deep link or WebView at a time with only the code it touches.", "Turn each handled incident into a check that runs on later changes."]
evidence_tier: "T2"
evidence_note: "First-party Shopify engineering post describing its own process. It reports code volume figures and gives no detection or vulnerability rate measurements for the new checks."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

During a 12-week rewrite of the Shopify app, the team averaged about 434,000 lines of code changed per week, compared with about 39,000 lines a year earlier in the mobile app. Existing vulnerability scans covered changed code. The team also wanted to shrink the attack surface and enforce practices that stop vulnerabilities from appearing.

## What went wrong

Code volume grew far faster than a manual approach to security review could follow, while the wider industry was finding record numbers of vulnerabilities in codebases that humans had reviewed for years. Asking a model to find vulnerabilities across a whole app produced a long, vague list. Some problems also never appear in a team's own diffs, such as newly announced flaws in the platforms and packages it depends on.

## How they fixed it

Each app now has a map of security-sensitive items grouped into surfaces such as deep links, WebViews, stored data, permissions and dependencies. Every item gets one of five verdicts and a link to its code. A skill per surface, built from OWASP MASVS and MASTG plus reported vulnerabilities, takes a complete inventory and then reviews one item at a time. Each weekday a prepare step compares the latest inventory with the accepted map, a review step judges changed items with read-only tools, and answers are checked for format, line ranges, wording and leaked secrets before publishing to a page and Slack. Agents also read security news and ping the team only when something affects its apps. These checks run alongside the Dispatch vulnerability scanner.

## Key takeaways

- Inventory every security-sensitive item before asking a model to review it.
- Review one deep link or WebView at a time with only the code it touches.
- Turn each handled incident into a check that runs on later changes.

## Evidence

**T2** — First-party Shopify engineering post describing its own process. It reports code volume figures and gives no detection or vulnerability rate measurements for the new checks.

## Source

[Michael Hughes](https://shopify.engineering/secure-agentic-apps) · Shopify · 2026-11-18
