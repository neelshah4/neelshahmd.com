---
title: "When an AI-suggested diagnosis becomes a leading question"
description: "Software that names a diagnosis for a doctor is asking a question. A pediatric sepsis example shows how to tell a leading prompt from a neutral one."
canonical: "https://neelshahmd.com/writing/ai-suggested-diagnoses/"
author: "Neel Shah, MD, MSc"
date_modified: "2026-12-29T22:16:21-06:00"
date_published: "2026-12-29"
topics: "clinical documentation integrity, physician queries, ambient AI scribes, pediatric sepsis, claim denials"
terms: "https://neelshahmd.com/terms/"
---

# When an AI-suggested diagnosis becomes a leading question

For children’s hospital leaders, documentation teams and companies that build AI scribes.

By [Neel Shah, MD, MSc](https://neelshahmd.com/about/) Published December 29, 2026

The opinions here are my own, not those of my employers.

## A prompt that names a patient’s diagnosis is a query

Picture an invented 4-year-old with pneumonia who needs oxygen. Software tells her doctor a diagnosis is missing and offers to add “severe sepsis” with one click. If the doctor accepts because the screen suggested it, the chart may be wrong and the bill hard to defend.

That offer is a query: a question sent to a doctor to clarify the chart so the stay can be coded for billing. A leading query steers the answer. August 2026 guidance from two medical documentation associations, ACDIS and AHIMA, treats a message as a query when it puts a specific diagnosis in front of a clinician for a specific patient, whatever the software calls it. Software that only shows reference information is excluded; doubtful cases count as queries.[1] Bedside alerts meant to speed treatment are a separate subject, but if one also offers to add the diagnosis to the chart, treat that offer as a query.

The guidance is professional advice, not law. It says it is not a basis for denying claims, and that one technical slip alone does not make a query improper. It covers documentation software used during a visit and generative AI that drafts or delivers queries, but does not mention AI scribes, which listen to a visit and draft the note.[1] Applying it to them is my inference. Writing down the “pneumonia” a doctor said is a record. If the scribe adds “severe sepsis” because the numbers suggest it, I would apply the query rules.

## The same child, asked two ways

**Figure: An invented child: one prompt pushes an answer, the other shows the findings and asks**

Some answers shortened. ACDIS/AHIMA 2026 guidance is advice, not law. Treat any prompt as leading if it leaves out a finding that could change the doctor’s answer.[1]

**Leading (invented)**

Sepsis alert: diagnosis missing

Patient meets severe sepsis criteria: fever, tachycardia, hypoxia and low platelets, on IV antibiotics. Adding the diagnosis will reflect the true severity of this stay.

Add “severe sepsis with acute respiratory failure due to pneumonia” to the assessment?

\[Accept\] \[Dismiss\]

**Neutral (invented)**

Documentation question: current diagnoses

Findings, March 3:

- Temperature 39.4 °C, heart rate 152, blood pressure 98/58 (nursing flowsheet, 14:10)
- “Awake, answering questions” (nursing note, 14:20)
- Platelets 92 × 10³/µL, lactate 1.8 mmol/L (laboratory, 14:45)
- Respiratory rate 44, “moderate retractions,” oxygen saturation 94% on high-flow nasal cannula, 50% oxygen (respiratory flowsheet, 15:30)
- “Pneumonia. Start ampicillin.” (admission note, Dr. A, 16:00)

Based on your clinical judgment, please clarify the diagnosis or diagnoses being treated:

- Pneumonia, without acute respiratory failure or sepsis
- Pneumonia with acute respiratory failure, without sepsis
- Sepsis due to pneumonia, with organ dysfunction related to the sepsis (please specify)
- Pneumonia with organ dysfunction from another cause, without sepsis (please specify both)
- Other (please specify)
- Unable to determine

The leading version departs from the guidance in five ways:[1]

1. **Its title gives the answer away.** A title may not point to a desired diagnosis.
2. **It asks for a yes to a new diagnosis.** A yes-or-no query may not introduce a diagnosis that no clinician qualified to make it has documented.
3. **It interprets the findings.** “Tachycardia” is a conclusion; a heart rate of 152 is a finding. Findings should appear as recorded, with their source.
4. **It leaves out findings a doctor would weigh.** Blood pressure, lactate and alertness are missing. Findings must not be chosen to influence the answer.
5. **It hints at a payoff.** I read “the true severity of this stay” as a nod to payment or quality scores. Queries may not mention either.

The neutral version names sepsis because a multiple-choice query may offer a new diagnosis when the findings support it and the doctor can give another explanation.[1] Under the 2024 pediatric criteria, called Phoenix, sepsis means suspected infection plus at least 2 points on an organ dysfunction score. This child has 2: one for an oxygen level that is low for the oxygen she is getting, and one for platelets below 100.[2] The findings may support sepsis, or acute respiratory failure without it, so the neutral list names both. The leading prompt pushes the doctor to one answer. Later, an insurer’s reviewer may be unable to tell whether the doctor judged that the child had sepsis or only clicked Accept.

## A term can be outdated and still match a code

The Phoenix task force said the term severe sepsis “should no longer be used” in children. Sepsis itself now means life-threatening organ dysfunction, so “severe” adds nothing.[2]

The US coding guidelines in force through September 2027 keep a code group titled “Severe sepsis,” R65.2. They also say a code rests on the provider’s statement that a condition exists, not clinical criteria.[3] So a prompt built from the codebook can put a retired term in a child’s chart and still match a code.

The doctor does not need to write “severe.” If the chart documents sepsis and a related acute organ dysfunction, the guidelines tell the coder to follow the severe sepsis instructions anyway. If the cause of the organ problem is unclear, they say to ask the doctor.[3] The neutral version therefore asks whether sepsis is present and what caused any organ dysfunction, without saying “severe.” It leaves out sepsis without organ dysfunction, which Phoenix does not recognize.[2]

The query guidance says to review prompt templates when codes or clinical criteria change.[1] The pediatric criteria changed in 2024, so older pediatric sepsis templates are due for review.

## An insurer may ask why the chart says sepsis

If our invented child’s chart says sepsis, her insurer may question it. Insurers and hospitals already dispute why more stays are billed as complex, with added diagnoses that raise the payment.

In September 2026 a national association of health insurers reported that hospitals where complex billing for bowel surgery grew fastest billed 76 percent as complex in 2025, against 65 percent elsewhere, yet did not use more intensive care. It concluded that coding had changed more than illness, possibly in part because of AI billing tools.[4] A month earlier the American Hospital Association had called similar claims “unsubstantiated.” It says hospital patients are sicker: the population is aging, chronic disease is more common and simpler care has moved to outpatient settings.[5]

The insurers’ paper does not say which hospitals used AI or report children separately.[4] Neither document examines the prompts doctors saw.

## How to check one of your prompts

Pull one sepsis documentation prompt your software sent this month and read it without the chart. Treat it as leading if it shows which answer it wants. A hint at payment or quality scores breaks the guidance even if the prompt is not leading. If it gives conclusions such as “tachycardia” instead of recorded values with their source, it needs rewriting. The leading prompt above fails all three.

Then open the chart. If no doctor or other clinician qualified to make the diagnosis has already documented it, a title naming it fails, as does a yes-or-no or accept button. A nurse’s sepsis screen does not count. Multiple choice can pass if the findings support that option and the doctor can answer “other.” If the prompt leaves out a finding that could change the doctor’s answer, treat it as leading too.[1] Last, check its clinical terms against current pediatric criteria, not only the codebook.

This article is general information, not legal, billing or medical advice. The views are my own.

## Sources

Sources last checked December 27, 2026.

1. Guidelines for Achieving a Compliant Query Practice (2026 Update). American Health Information Management Association (AHIMA) and Association of Clinical Documentation Integrity Specialists (ACDIS); August 2026. [bok.ahima.org](https://bok.ahima.org/media/zc0bqdjt/2026_acdis-ahima_compliant-query-practice.pdf)
2. Schlapbach LJ, Watson RS, Sorce LR, et al. International Consensus Criteria for Pediatric Sepsis and Septic Shock. JAMA; 2024;331(8):665-674. PMID 38245889. [doi.org](https://doi.org/10.1001/jama.2024.0179)
3. ICD-10-CM Official Guidelines for Coding and Reporting, FY 2027, sections I.A.19 and I.C.1.d. Centers for Medicare & Medicaid Services and National Center for Health Statistics; effective October 1, 2026. [cms.gov](https://www.cms.gov/files/document/fy-2027-icd-10-cm-coding-guidelines.pdf)
4. Birkmeyer C, Wennberg D, Kamons K, Chalker L. Hospital Coding Intensity Analysis: Major Bowel Procedures. Blue Cross Blue Shield Association; September 2026. Insurer association analysis, 2023 to 2025 claims. [bcbs.com](https://www.bcbs.com/media/pdf/BCBSA-AI-Coding-Intensity-Whitepaper.pdf)
5. Fact Sheet: Artificial Intelligence and Coding Intensity. American Hospital Association; August 2026. Hospital trade association. [aha.org](https://www.aha.org/fact-sheets/2026-07-31-fact-sheet-artificial-intelligence-and-coding-intensity)

## Work on documentation prompts

I am open to reviewing AI documentation prompts and drafted notes for children’s hospitals and the companies that build these tools. The [clinical AI page](https://neelshahmd.com/ai/) explains how I evaluate a tool.

[Send an inquiry](https://neelshahmd.com/contact/)
