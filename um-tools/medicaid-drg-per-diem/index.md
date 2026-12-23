---
title: "APR-DRG vs Per Diem for One Stay | Neel Shah, MD, MSc"
description: "How to compare an APR-DRG case payment with a daily (per-diem) rate for the same hospital stay, with a working chart in invented units."
canonical: "https://neelshahmd.com/um-tools/medicaid-drg-per-diem/"
author: "Neel Shah, MD, MSc"
date_modified: "2026-12-22T23:15:48-06:00"
---

# One hospital stay, priced two ways

Multiply the daily rate by the days in the stay. Set that beside the single payment the case rate gives for the same stay. A daily rate, or per diem, pays more with each day. A case rate pays one set amount per discharge.[1] An APR-DRG is one way to set that amount: it groups stays by diagnosis, treatment and how sick the patient is.[2]

## A longer stay changes which rate pays more

Choose how sick the child is, then drag the stay from 1 to 20 days. The case payment stays level while the daily total climbs past it.

**Invented data.** Amounts are in units, not dollars, and describe no real health plan.

Real programs are less tidy. Many add payment for very costly stays and adjust for certain hospitals,[1] and some pay less when a patient is transferred.[3] The demo leaves those out.

## What the terms mean

1. **APR-DRG**
   All Patient Refined Diagnosis Related Group. It puts each inpatient stay into a group of similar patients and was built to cover people outside Medicare, including newborns.[2]
2. **Severity of illness (SOI), 1 to 4**
   Within each group, a stay is ranked minor, moderate, major or extreme. The rank draws on the main diagnosis, the other diagnoses recorded and age.[2] A condition that never reaches the chart cannot raise it.
3. **Per diem**
   One base rate, multiplied by the number of days in the hospital.[1]

## What changes when a payer moves to a case rate

### What does a denial cost?

Under a daily rate, a denied day usually costs that day’s payment. Under a case rate, the larger risks are a denied admission or a lower severity level, because either can change the payment for the whole stay.

### Does it still matter whether each extra day was needed?

Yes. An extra day adds cost and holds a bed, and under a case rate it may add no payment. Rules for costly stays and transfers can also bring length of stay back into the sum.[3] Check your own state’s rules and your own contract.

### Which charts should documentation review sample?

Choose them on clinical grounds, not by what the stay was paid. Include stays that gained under the case rate as well as stays that lost. The aim is a chart that shows how sick the child was.

## How my dashboard compares them

I built it in Excel. One finance extract is pasted in, and formulas compare the case payment expected for each stay with what the daily rate would have paid for that same stay. It shows the difference by payer, length of stay, severity, diagnosis group, unit and month. Finance, contracting, clinical documentation and utilization management each have their own tab.

## How it checks itself

It checks its totals against the totals row in the extract. Each recalculation also tests the layout, the dates, the coverage and the capacity of the workbook. A new diagnosis group appears without anyone updating a list. It can produce a copy with case IDs in place of account numbers.

## What it helps a hospital decide

- Which kinds of stay gain or lose under a case rate
- Where length of stay matters more than it did
- What documentation review should sample

## Inquiries

If your payers are moving from daily rates to case rates, or you build software that estimates the effect, send a short note.

[Send an inquiry](https://neelshahmd.com/contact/)

## Related tools

This page counts payment. [The peer-to-peer dashboard](https://neelshahmd.com/um-tools/peer-to-peer-dashboard/) counts how many denials a call reversed. [All three tools](https://neelshahmd.com/um-tools/) are on one page, with the call scheduler.

## Sources

1. Medicaid Inpatient Hospital Services Fee-for-Service Payment Policy. Medicaid and CHIP Payment and Access Commission (MACPAC); December 2018. [macpac.gov](https://www.macpac.gov/wp-content/uploads/2016/03/Medicaid-Inpatient-Hospital-Services-Fee-for-Service-Payment-Policy.pdf)
2. Overview of Disease Severity Measures Disseminated with the Nationwide Inpatient Sample (NIS) and Kids’ Inpatient Database (KID). Agency for Healthcare Research and Quality. [hcup-us.ahrq.gov](https://hcup-us.ahrq.gov/db/nation/nis/severity_overview.jsp)
3. Medicaid Inpatient Hospital Payment Method: APR-DRG, Frequently Asked Questions, questions 15 to 17 (an example of one program’s rules). District of Columbia Department of Health Care Finance; effective October 1, 2026. [dhcf.dc.gov](https://dhcf.dc.gov/sites/default/files/dc/sites/dhcf/documents/DC%20APR-DRG%20FAQ%20Eff%2010-01-2026%20DCI26003.pdf)
