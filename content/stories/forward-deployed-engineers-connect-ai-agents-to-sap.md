---
id: "forward-deployed-engineers-connect-ai-agents-to-sap"
title: "Forward-Deployed Engineers Connect AI Agents to SAP, Salesforce, and ServiceNow With MCP"
author: "Aditya Santhanam"
organization: "Entrans"
date: "2026-12-11"
url: "https://www.entrans.ai/blog/mcp-forward-deployed-engineers"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["legacy-integration", "security-compliance-rbac", "agent-excessive-agency", "latency-cost", "prompt-injection-exfiltration"]
software_types: ["agentic-workflow"]
platforms_used: ["mcp", "sap-s4hana", "sap-ecc", "sap-btp", "salesforce", "servicenow", "aws-bedrock-agentcore", "salesforce-agentforce", "aws-bedrock"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "security-governance"]
summary: "The article describes MCP servers as reusable, governed wrappers for SAP, Salesforce, and ServiceNow. It warns that SAP restricts API paths, Salesforce meters agent actions, and ServiceNow enforces OAuth 2.1. It recommends narrow scopes, token exchange, human approval for writes, and logging before scale."
key_takeaways: ["MCP reduces N x M custom connectors to one wrapper per system.", "SAP write tools must own commit, rollback, and idempotency.", "Salesforce registration and Flex Credits affect rollout cost and timing.", "Use MCP for dynamic tool discovery, not bulk transfers or rigid rules."]
evidence_tier: "T4"
evidence_note: "Vendor blog by a named founder with no independent customer evidence."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expect a demo on sample data to extend to live enterprise systems. In practice, SAP, Salesforce, and ServiceNow each impose registration, metering, API, and governance controls."
---

## Context

The article describes MCP servers as reusable, governed wrappers for SAP, Salesforce, and ServiceNow. It warns that SAP restricts API paths, Salesforce meters agent actions, and ServiceNow enforces OAuth 2.1. It recommends narrow scopes, token exchange, human approval for writes, and logging before scale.

- **Other tools mentioned:** MuleSoft, Agentforce, Joule Studio, AI Control Tower, Flex Credits

## What went wrong

- **SAP API calls can return success without completing the transaction.** — *Root cause:* BAPI responses do not always mean the document was saved or committed.
- **Agent retries can create duplicate SAP writes.** — *Root cause:* Timeouts and retries without idempotency keys can post the same invoice twice.
- **Salesforce agent usage is metered.** — *Root cause:* Agent actions incur Flex Credits and registration requirements.
- **SAP API Policy restricts agent development paths.** — *Root cause:* Section 3 prohibits workarounds through customized proxies or unofficial gateways.

## How to respond

- **Design each SAP write tool to own the full transaction commit or rollback.** — A positive API response alone does not prove completion. Trade-off: The MCP tool must handle transaction logic instead of the agent.
- **Generate idempotency keys from business intent.** — Retries after a timeout should not post the same invoice twice. Trade-off: Tools must derive stable keys before posting.
- **Limit agents to reversible actions such as creation or parking documents.** — Agents prepare work without free control of financial or operational records. Trade-off: Posting or releasing still requires human approval.
- **Use OAuth token exchange instead of passing raw credentials.** — Narrows access and supports governed tool scopes. Trade-off: Requires token handling per system.
- **Map one cross-platform workflow first and test prompt injections in real records.** — Tests safety and logging before scaling. Trade-off: Slower initial rollout.

## Measured outcomes and stack

- **MCP ecosystem monthly SDK downloads**: 656 million *(vendor-claimed)*
- **Public MCP registry servers**: nearly 65,000 *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=MCP servers per system | enterprise=SAP S/4HANA, SAP ECC, Salesforce, ServiceNow

## Playbook steps

- Check SAP API Policy v.4.2026a before building SAP agent integration.
- Create one MCP server per system and reuse it across approved agents.
- Narrow tool scopes and exchange OAuth tokens instead of passing raw credentials.
- Gate financial or record changes behind human approvals.
- Use idempotency keys for SAP writes.
- Map a single cross-platform workflow first.
- **Trap / anti-pattern:** Leave the SAP commit to the agent.
- **Trap / anti-pattern:** Build custom proxies or unofficial gateways against SAP policy.
- **Trap / anti-pattern:** Pass raw credentials to agents.
- **Trap / anti-pattern:** Allow agents to post or release financial documents without approval.
- **Trap / anti-pattern:** Use MCP for rigid rules or bulk data transfers instead of direct APIs, ETL, or A2A.
- **Ask on scoping call:** Which SAP API paths are officially approved for this use case?
- **Ask on scoping call:** Which Salesforce edition and included agent action allowance apply?
- **Ask on scoping call:** Which ServiceNow OAuth 2.1 and AI Control Tower controls apply?
- **Ask on scoping call:** Which writes are reversible and which require human approval?
- **Ask on scoping call:** How will duplicate writes be prevented on retry?

## Key takeaways

- MCP reduces N x M custom connectors to one wrapper per system.

- SAP write tools must own commit, rollback, and idempotency.

- Salesforce registration and Flex Credits affect rollout cost and timing.

- Use MCP for dynamic tool discovery, not bulk transfers or rigid rules.

## Evidence

**T4** — Vendor blog by a named founder with no independent customer evidence.

## Source

[Aditya Santhanam](https://www.entrans.ai/blog/mcp-forward-deployed-engineers) · Entrans · 2026-12-11
