---
id: "teaching-sidekick-to-say-no-automated-data-curation-with"
title: "Shopify’s Sidekick returned empty lists for impossible requests"
author: "Shuang Xie"
organization: "Shopify"
date: "2026-06-15"
url: "https://shopify.engineering/sidekick-curation"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["model-capability-gaps", "evaluation-measurement", "semantic-business-logic"]
software_types: ["copilot-assistant", "fine-tuning-mlops"]
platforms_used: ["shopify"]
engagement_phases: ["evaluation-hardening", "data-integration"]
summary: "Shopify found that training only on successful customer queries left Sidekick unable to refuse unsupported requests. The team built a labeling process around human examples and agreement among four judges."
key_takeaways: ["Test the difference between a valid empty segment and an unavailable field.", "Separate requests that need clarification from requests the platform cannot satisfy."]
evidence_tier: "T2"
evidence_note: "Shuang Xie describes the training gap and consensus rule. The rule deliberately sacrifices some coverage to reduce incorrect refusals of valid merchant requests."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

A merchant using Sidekick can describe a group of customers in ordinary language. A planner chooses a skill, and the segmentation model writes a query in Shopify’s specialized syntax. Merchants use the resulting lists to target discounts and campaigns, so an empty list has a specific business meaning.

## What went wrong

When asked to find doctors, the model generated a query that returned no customers. Shopify did not store occupation data. A merchant could reasonably conclude that nobody matched when the system lacked the information to answer. Tens of thousands of de-identified training queries had passed evaluation, and none showed how to refuse an impossible request.

## How they fixed it

Shopify calibrated model judges against examples that human annotators had marked impossible. Four judges worked independently. A label change required unanimous decisions and consistent reasoning. The pipeline separated missing capabilities from cases requiring more context, clarification from the merchant or a different skill. Disagreements stayed out of automatic relabeling.

## Key takeaways

- Test the difference between a valid empty segment and an unavailable field.
- Separate requests that need clarification from requests the platform cannot satisfy.

## Evidence

**T2** Shuang Xie describes the training gap and consensus rule. The rule deliberately sacrifices some coverage to reduce incorrect refusals of valid merchant requests.

## Source

[Shuang Xie](https://shopify.engineering/sidekick-curation) · Shopify · 2026-06-15
