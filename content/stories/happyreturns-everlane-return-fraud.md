---
id: "happyreturns-everlane-return-fraud"
title: "How Everlane checks suspicious returns"
author: "Happy Returns (reporting Jim Green)"
organization: "Happy Returns / Everlane"
date: "2026-03-10"
url: "https://happyreturns.com/resource/everlane-case-study"
source_type: "case-study"
industries: ["retail-ecommerce"]
problem_types: ["returns-policy-abuse", "evaluation-measurement", "data-quality-silos"]
software_types: ["returns-fraud-detection", "computer-vision-inspection"]
platforms_used: ["happy-returns"]
engagement_phases: ["discovery-scoping", "production-rollout", "evaluation-hardening"]
summary: "Happy Returns describes Everlane’s process for verifying returned merchandise. A refund request alone gives little evidence about the item in the box."
key_takeaways: ["Combine a physical check at drop-off with a separate review of suspicious patterns.", "Track valid returns delayed by the extra checks."]
evidence_tier: "T3"
evidence_note: "Happy Returns reports that about 85% of this retailer’s customers used a staffed drop-off point. That affects the verification options."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Happy Returns' case study (March 10, 2026) for Everlane, a Return Bar network adopter since 2017. Director of Logistics and Fulfillment Jim Green states most return fraud occurs with traditional parcel mail returns, where there is no item verification upfront and contents are not seen until the warehouse. Edge cases that survive visual inspection — returning a lower-value dupe, a similar-looking item from another brand, or a different style in the same color family — motivated the AI audit layer.

## What went wrong

- **Mail-in returns have no intake verification.** Contents are unseen until the warehouse, so fake-tracking-ID (FTID) manipulation and empty-box/'box of rocks' schemes enter the reverse-logistics stream.
- **Visually similar swaps defeat human inspection.** In a brand with similar silhouettes and color palettes, subtle knit/fabric/construction differences go unnoticed, especially at peak.
- **Flagging too much destroys the experience.** A fraud system that delays most refunds trades fraud loss for legitimate-customer friction.

## How they fixed it

- **Physical verification at the Return Bar.** Employees scan and verify each item before acceptance; the no-box/no-label model removes reliance on shipping labels/carrier tracking at intake.
- **Behavioral risk scoring (with Wyllo).** AI flags unusual return patterns (multiple high-value returns, unusual drop-off locations, very fast return cycles) before refunds are issued; <1% flagged, refunds delayed for review.
- **Return Vision audits.** Camera-based AI compares flagged returned products to catalog images and descriptions within 2-3 days at Return Hubs, confirming matches on fabric, knit pattern, zipper material and similar attributes.

## Playbook steps

1. Layer the defenses by cost: cheap physical verification for volume, behavioral flags for <1% of returns, expensive AI audits only on flagged items.
2. Measure the flagged set separately — '18% of flagged returns confirmed fraudulent' is only meaningful against the <1% flag rate.
3. Keep the legitimate path fast: most customers get refunds quickly while higher-risk returns wait 2-3 days for audit.
4. Attribute the mail-vs-Return-Bar fraud-reduction figure to its source (Happy Returns internal 2025 data) rather than presenting it as a measured Everlane effect.

## Key takeaways

- Layered result (vendor-reported): ~85% of Everlane shoppers use a Return Bar; <1% of returns are flagged by behavioral risk scoring; behavioral scoring stopped $30,000-$40,000/month of fraudulent refunds, attributed to fake-tracking-ID (FTID) fraud.
- Return Vision confirmed 18% of flagged returns as fraudulent (item swaps, price switching), preventing an average of ~$240 in loss per catch; audits complete within 2-3 days at Return Hubs.
- The 'at least 85% fraud reduction vs traditional mail returns' figure is Happy Returns' internal 2025 data, not an Everlane-controlled measurement.
- The fraud that survives visual inspection is similarity-based: lower-value dupes, same-brand different style, similar color family — which is why the audit compares against catalog images and descriptions, not a human glance.

## Evidence

**T3** — Happy Returns reports that about 85% of this retailer’s customers used a staffed drop-off point. That affects the verification options.

## Source

[Happy Returns (reporting Jim Green)](https://happyreturns.com/resource/everlane-case-study) · Happy Returns / Everlane · 2026-03-10
