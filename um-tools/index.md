---
title: "Utilization Management Tools I Built | Neel Shah, MD, MSc"
description: "Three utilization management tools by a physician advisor: peer-to-peer outcomes, case rate versus daily rate, and call scheduling. All demo data is invented."
canonical: "https://neelshahmd.com/um-tools/"
author: "Neel Shah, MD, MSc"
date_modified: "2026-12-29T22:18:00-06:00"
---

# Three tools I built for utilization management

Utilization management (UM) checks whether each hospital stay is medically necessary at its level of care. A physician advisor needs to know which denials were reversed, what each stay was paid, and who takes the next peer-to-peer call, in which a hospital physician and the health plan’s physician discuss a denial. I built one tool for each question. Every result shown in the demos is invented.

1. **[Peer-to-peer dashboard](https://neelshahmd.com/um-tools/peer-to-peer-dashboard/)**
   Which denials did a call with the health plan reverse?
   Helps decide which payer patterns to raise, where documentation needs work and which cases to appeal. The dashboard counts results and does not coach the call.
   Excel
2. **[Medicaid payment dashboard](https://neelshahmd.com/um-tools/medicaid-drg-per-diem/)**
   What would the same Medicaid stay be paid each way?
   Helps decide which kinds of stay to study when a payer moves from a daily rate to one payment per case.
   Excel
3. **Peer-to-peer scheduler**
   Which physician advisor takes this call?
   Helps decide who takes each call and shows where no one is covering.
   Microsoft Lists and Power Automate

## Rules I build by

1. **One place to paste**
   Each Excel workbook takes one export, in one place. There is no second copy to keep up by hand.
2. **Formulas do the arithmetic**
   In both workbooks, the rates and totals come from formulas, so a new paste updates them all.
3. **The workbook checks its own data**
   One flags a review with no date. The other compares its totals with the totals in the finance extract.
4. **No percentage from a handful of cases**
   With fewer than 8 decided calls, the peer-to-peer workbook prints the count and stops there.
5. **Patient details stay out of shared views**
   The scheduler’s dashboard shows no patient details. The payment workbook can produce a copy with case IDs in place of account numbers.

## Who takes a peer-to-peer call when the window is short?

The advisor already listed as on duty for that hour. These calls come with short windows, so the calendar should settle the question before a request arrives. **Built and tested with synthetic data.**

**Invented data.** Advisor A, Advisor B and this week are made up.

## One shared calendar

Calls, times when an advisor is busy, and weeks when an advisor is on hospital service all sit in one Microsoft list. An automated flow assigns the advisor on duty, gives the call a case ID, and flags an overlap, a wrong advisor or a missing one. The form blocks calls outside working hours.

## What the caller sees first

The request form shows which criteria set that payer uses to judge a stay, so the advisor can prepare against the right ones. The scheduler’s dashboard shows no patient details, because covering a call does not require them.

## If you lead a children’s hospital

I am open to advising on utilization management, status, denials and documentation. [Hospital advisory](https://neelshahmd.com/advisory/) has the details. To ask about these tools, send a short note.

[Send an inquiry](https://neelshahmd.com/contact/)

## If you build health AI

An AI product for this work has to be tested against what happened after each denial, counted the same way every time. [Clinical AI advisory](https://neelshahmd.com/ai/) covers how I approach that testing.
