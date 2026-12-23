---
title: "Peer-to-Peer Overturn Rate Dashboard | Neel Shah, MD, MSc"
description: "How a children’s hospital can calculate its peer-to-peer overturn rate, with a working chart on invented data and the counting rules behind my dashboard."
canonical: "https://neelshahmd.com/um-tools/peer-to-peer-dashboard/"
author: "Neel Shah, MD, MSc"
date_modified: "2026-12-23T00:42:38-06:00"
---

# How to count a peer-to-peer overturn rate

Divide the calls that were overturned by the calls that were decided. Leave out calls that never took place, and report them beside the rate. Then say whether a partial overturn counts. A peer-to-peer is a call in which a hospital physician asks a health plan’s medical director to change a denial.[1]

## The same calls give four different rates

Each square below is one invented denial, meaning a stay that a made-up health plan refused to pay as billed. The calls never change. Only the counting rule does.

1. **Count every denial**
   This is the share of all denials that a call reversed. It includes denials nobody asked to discuss.
2. **Count the calls requested**
   Leave out the 10 denials for which nobody requested a call. No outcome changed, but the rate rises.
3. **Count the calls decided**
   Leave out the 12 calls that were requested but never completed. The rate rises again, and still no outcome has changed.
4. **Add the partial overturns**
   Some calls win part of the request, such as payment as an observation stay instead of an inpatient stay. Counting those raises the rate, so print the rule next to the number.

**Invented data.** A random number generator gave every plan the same odds.

Every invented plan had the same odds, yet Plan A reads 22% and Plan C reads 38% of decided calls. Chance alone made that gap. Before you raise a pattern with a payer, look at how many decided calls stand behind it.

## Three rates to keep apart

One published guide calls these the pursuit rate, the overturn rate and the effective overturn rate.[2] Naming each one by what it divides by is clearer.

1. **Share of denials taken to a call**
   Calls made, divided by all denials that could have had one. A low share means denials are going unchallenged.
2. **Share of decided calls overturned**
   Calls overturned, divided by calls that ended in a decision. This describes the calls themselves. It can look good because only the strongest cases were taken to a call.
3. **Share of all denials overturned**
   Calls overturned, divided by all denials. This describes the whole program, because a denial nobody challenged counts against it.

## How my dashboard handles the hard cases

I built it in Excel. These rules decide what it prints.

1. **Calls that never took place are counted apart**
   My dashboard divides by decided calls. It shows the calls that were not completed as their own number.
2. **Fewer than 8 decided calls: a count, no percentage**
   In the invented data above, Plan D has only 4 decided calls, so the chart shows “2 of 4” and no percentage. With 4 calls, one result moves the rate by 25 points.
3. **Length of stay counts midnights, not hours**
   A 30-hour stay that starts at 1 a.m. crosses one midnight. One that starts at 8 p.m. crosses two. Medicare’s benchmark for paying an inpatient stay is two midnights.[3] That rule covers Medicare Part A, so for a child, first ask who the payer is.
4. **Two reviews of one stay are both kept**
   One stay can have more than one real review. The dashboard compares several fields before it calls a row a duplicate.
5. **Appeal notes survive the monthly update**
   Appeal status sits on its own tab, so pasting a new month of data never overwrites it.
6. **A check tab looks for bad data**
   A Data Check tab comes with the charts. A review with no date, for example, is flagged.

## What it helps a hospital decide

- Which payer patterns to raise in contract talks
- Where documentation or the choice of observation or inpatient status needs work
- Which cases to appeal in writing

## One place to paste, no hand-typed totals

A spreadsheet with a separate hand-kept tab for each payer is hard to keep right. Copies drift apart, and typed totals go out of date. This workbook is designed to take one export in one place, and formulas recalculate every tab, chart and rate.

It has no macros, no pivot tables and no links to other files, so it behaves the same on Mac, on Windows and in a browser.

## If you build AI for peer-to-peer work

Settle these points before you quote an overturn rate or train on one. A model trained on the word “overturned” learns whatever counting rule the hospital used.

- Which cases are in the total: all denials, calls requested or calls decided
- Whether a partial overturn counts as a win
- How many decided calls stand behind each rate
- How calls that never took place are reported
- Who recorded the outcome, and whether anyone checked it

## Inquiries

If you want a second look at how your hospital or your product counts peer-to-peer outcomes, send a short note.

[Send an inquiry](https://neelshahmd.com/contact/)

## Related tools

A peer-to-peer rate counts cases. [The payment comparison](https://neelshahmd.com/um-tools/medicaid-drg-per-diem/) counts what each stay is paid, by the day or by the case. [All three tools](https://neelshahmd.com/um-tools/) are on one page, with the call scheduler.

## Sources

1. Johnson K, Barraza B, Landon J, Mittal V. Pediatric Hospitalists as Physician Advisors Managing Utilization and Denials for Health Systems. *The Hospitalist*; April 1, 2024. [the-hospitalist.org](https://www.the-hospitalist.org/hospitalist/article/36833/pediatrics/pediatric-hospitalists-as-physician-advisors-managing-utilization-and-denials-for-health-systems/)
2. Peer-to-Peer Reviews for Medical Necessity Appeals: Key Strategies for Revenue Recovery. Brundage Group; February 17, 2025. [brundagegroup.com](https://brundagegroup.com/peer-to-peer-reviews-for-medical-necessity-appeals-key-strategies-for-revenue-recovery/)
3. Fact Sheet: Two-Midnight Rule. Centers for Medicare & Medicaid Services; March 2026. [cms.gov](https://www.cms.gov/files/document/two-midnight-rule-fact-sheet.pdf)
