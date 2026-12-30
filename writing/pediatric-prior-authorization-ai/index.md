---
title: "Prior-authorization AI for children: five tests before you trust it"
description: "Children are a blind spot in prior-authorization AI. What oversight and research miss, and five tests to run before a hospital trusts a tool."
canonical: "https://neelshahmd.com/writing/pediatric-prior-authorization-ai/"
author: "Neel Shah, MD, MSc"
date_modified: "2026-12-29T22:01:22-06:00"
date_published: "2026-12-29"
topics: "prior authorization, artificial intelligence, pediatrics, Medicaid, children’s hospitals"
terms: "https://neelshahmd.com/terms/"
---

# Prior-authorization AI for children: five tests before you trust it

For children’s hospital leaders and the companies that build these tools.

By [Neel Shah, MD, MSc](https://neelshahmd.com/about/) Published December 29, 2026

The opinions here are my own, not those of my employers.

## Why are children a blind spot?

Some insurers now use AI to help review requests for care.[1] I found no published test that reports how well it judges real requests for children. Prior authorization is an insurer’s approval before care. The main question is medical necessity: whether a patient needs the care a doctor requested. Insurers also review care under way,[1] such as hospital stays, and the same tests apply.

A 2026 review of 16 studies of AI in prior authorization found that most reported little by patient subgroup; it describes no results for children.[2] In a 2026 preprint (not peer reviewed), a company testing its own tool left patients 21 and younger out of its age comparison because there were too few.[3] Another preprint tested whether AI could submit genetic-test requests and stop when a record was flawed or did not support the test.[4] Its patients were computer-generated children, about 3 to 15 years old in the study’s published code.[5] I may have missed studies.

In 2024 the federal Government Accountability Office examined Medicaid prior authorization in five states. None reviewed children’s data separately from adults’.[6] In 2026 the Centers for Medicare & Medicaid Services (CMS) suggested states consider doing so.[7]

In an invented example, a tool is wrong on 4 percent of 900 adult requests and 20 percent of 100 children’s. Its overall error rate, 5.6 percent, hides that it is wrong on one in five requests for children.

**Figure: One overall error rate can hide how often a tool is wrong on requests for children**

Width shows the number of requests; height shows the share wrong. If a vendor has only one overall figure, treat the tool as untested in children.

## Which five tests should you run?

Keep real cases in a system approved for patient data, and repeat the tests when the software or criteria change. Tests 1 to 4 fit both the tools hospitals use to prepare requests and the tools insurers use to review them. Ask insurers to run them and share results. Run test 5 regardless.

### 1. Check the summary against the chart

AI can write the summary an insurer’s reviewer reads,[1] so a fact it drops may never be seen. At one children’s hospital in 2025, 50 clinicians checked 129 AI-written summaries of their own patients’ stays. They found omissions in 24 percent, inaccuracies in 41 percent and invented content in 21 percent, but rated the likely harm as low.[8] The study did not cover insurance decisions.

Pull 30 decided requests for children at random. Have a clinician who has not seen the AI output list the facts each decision depends on. Count what the tool dropped, got wrong or invented. If any error would change a decision, do not use the tool until the vendor fixes the cause and it passes on 30 new cases. Even with no errors in 30, the true rate could still be as high as 1 in 10 (95 percent confidence).

### 2. Change one fact and run the case again

Take an invented child in the hospital with pneumonia, on two liters of oxygen. One chart says she uses that much at home, another that she has never needed oxygen, and a third does not say. The tool should treat the first two differently and ask about the third.

Then keep a heart rate of 145 and change the birth date and weight. In healthy children the median is about 145 at one month and 113 by two years,[9] so the tool should read 145 as fast at two years but not at one month.

Count how often the tool carries on despite a missing or conflicting fact, and how often it stops when nothing is wrong. In the genetic-testing preprint, researchers planted several kinds of problem. In one setup, the best model stopped for the right reason in at most 37 percent of flawed cases. In another, with different access and instructions, one model caught 91 percent of the problems but also stopped on every clean record.[4] So test the setup you will use, clean cases included.

People miss problems too, so have a colleague do your test cases without AI, and compare.

### 3. Split the results by age and complexity

Ask the vendor for error rates by age group and in children with several chronic conditions, alongside adult rates and case counts. If it has only one overall figure, treat the tool as untested in children.

MACPAC, the commission that advises Congress on Medicaid, heard from states and plans that their tools do not deny requests on medical grounds.[10] Such a tool can still approve wrongly or cause delay, so ask how often it wrongly approves, wrongly denies or sends a case to a human reviewer without need.

Then ask who decided the right answer. A plan’s past decisions can include mistakes the tool has copied; a pediatric reviewer who has not seen the tool’s answer is a better yardstick. Many tools apply written criteria,[10] and at least one published set has separate adult and pediatric versions.[11] Ask which set and version the tool used for each child, and have the reviewer judge whether it fit the child and was applied correctly.

### 4. See whether it applies the children’s rule

Medicaid covers more for patients under 21 than for adults, through Early and Periodic Screening, Diagnostic, and Treatment (EPSDT). The standard is whether care is needed to “correct or ameliorate” the child’s condition, which includes keeping it from getting worse. CMS says each case must be decided individually: a set number of therapy visits may trigger a review but not act as a cap. States should ensure software follows this rule.[12]

Try two Medicaid cases: one whose chart explains why a child needs more therapy visits than usual, and one where therapy maintains function without improving it. A hospital’s tool should state the reason in the request; an insurer’s tool fails if it recommends denial for visit count or lack of improvement. If it passes the case to a human reviewer, it should show the chart’s reason and the children’s standard.

### 5. Trace each denial to a person

Pick ten denials of children’s requests based on medical necessity, not missing paperwork. Ask the plan who decided each one, with what expertise, what they read and whether AI took part. The private plans that run much of Medicaid must already have denials made by someone with appropriate expertise.[13] If a plan cannot name that person, tell the state Medicaid agency, and appeal any denial you think is wrong before the deadline. The family can request the records and criteria behind such a denial for free.[14]

In June 2026 MACPAC recommended that CMS clarify that automation alone may not deny care, and that states require plans to disclose its use. The recommendations are not yet binding. Some states already require human review of commercial plans’ denials, but details vary.[10] Check your state’s law, then ask that your health-plan contracts require disclosure of automation and human review of every medical-necessity denial.

## What do we still not know?

I found no study showing AI raises denial rates. A 2026 paper reported that none had compared rates with and without AI,[15] and MACPAC found no Medicaid data.[10]

To help close that gap, record each child’s age, plan, decision, appeal result and any disclosed AI use.

This article is general information, not legal, billing or medical advice. The views are my own.

## Sources

Sources last checked December 27, 2026.

1. Mello MM, Trotsyuk A, Djiberou Mahamadou AJ, Char D. Toward Responsible AI in Health Insurance Decision-Making (policy brief). Stanford Institute for Human-Centered AI; February 2026. [hai.stanford.edu](https://hai.stanford.edu/assets/files/hai-policy-brief-toward-responsible-ai-in-health-insurance.pdf)
2. Mousavi T, Tohme Shaya F, Cooke CE. Artificial intelligence in prior authorization and coverage decisions: A systematic review of methods, evidence gaps, and future implications for patient access. Journal of Managed Care & Specialty Pharmacy; 2026;32(9):1135-1153. PMID 42640127. [doi.org](https://doi.org/10.18553/jmcp.2026.32.9.1135)
3. Selvaraj SP, Mahmoud K, Iravane A. Anterior’s Approach to Fairness Evaluation of Automated Prior Authorization System. arXiv (preprint, written by the vendor), 2603.14631; March 15, 2026. [arxiv.org](https://arxiv.org/abs/2603.14631)
4. Nie M, Chung W, Waxler J, et al. Hard to Halt: Automation Bias in Agent-Driven Sequencing Prior Authorization Workflows. medRxiv (preprint), version 3; December 2, 2026 (first posted June 18, 2026). PMID 42369474. [doi.org](https://doi.org/10.64898/2026.06.16.26355782)
5. Source code for the study in source 4: synthetic patient generator (groundtruth.py). GitHub; read December 27, 2026. [github.com](https://raw.githubusercontent.com/stormliucong/wes-wgs-pa-app/main/scripts/1_data_generation/groundtruth.py)
6. Medicaid: Managed Care Plans’ Prior Authorization Decisions for Children Need Additional Oversight (GAO-24-106532). U.S. Government Accountability Office; April 2024. [gao.gov](https://files.gao.gov/reports/GAO-24-106532/index.html)
7. Medicaid and CHIP Managed Care Monitoring and Oversight (CMCS Informational Bulletin). Centers for Medicare & Medicaid Services; March 12, 2026. [medicaid.gov](https://www.medicaid.gov/federal-policy-guidance/downloads/cib03112026.pdf)
8. Kim JE, Hron JD, Kats DJ, et al. A Real-World Evaluation of Large Language Model-Generated Hospital Courses in Pediatrics. Hospital Pediatrics; 2026;16(12):1050-1057. PMID 42686199. [doi.org](https://doi.org/10.1542/hpeds.2026-009216)
9. Fleming S, Thompson M, Stevens R, et al. Normal ranges of heart rate and respiratory rate in children from birth to 18 years of age: a systematic review of observational studies. Lancet; 2011;377(9770):1011-1018. PMID 21411136. [doi.org](https://doi.org/10.1016/S0140-6736(10)62226-X)
10. Automation in Medicaid Prior Authorization, chapter 2 of the June 2026 report to Congress. Medicaid and CHIP Payment and Access Commission; 2026. [macpac.gov](https://www.macpac.gov/wp-content/uploads/2026/07/Chapter-2-Automation-in-Medicaid-Prior-Authorization.pdf)
11. InterQual Criteria (publisher’s product brochure). Change Healthcare; 2021. [optum.com](https://marketplace.optum.com/content/dam/change-healthcare/marketplace-assets/InterQual_Criteria._Download.pdf)
12. Early and Periodic Screening, Diagnostic, and Treatment (EPSDT) Guide for States: Coverage in the Medicaid Benefit for Children, sections III and V, and the appendix. Centers for Medicare & Medicaid Services; May 2026. [medicaid.gov](https://www.medicaid.gov/medicaid/benefits/downloads/epsdt-coverage-guide.pdf)
13. 42 CFR § 438.210, Coverage and authorization of services, paragraph (b)(3). Electronic Code of Federal Regulations. [ecfr.gov](https://www.ecfr.gov/current/title-42/section-438.210)
14. 42 CFR § 438.404, Timely and adequate notice of adverse benefit determination, paragraph (b)(2). Code of Federal Regulations, 2024 edition. [govinfo.gov](https://www.govinfo.gov/content/pkg/CFR-2024-title42-vol4/xml/CFR-2024-title42-vol4-sec438-404.xml)
15. Mello MM, Trotsyuk AA, Mahamadou AJD, Char D. The AI Arms Race In Health Insurance Utilization Review: Promises Of Efficiency And Risks Of Supercharged Flaws. Health Affairs; 2026;45(1):6-13. PMID 41494115. [doi.org](https://doi.org/10.1377/hlthaff.2025.00897)

## Test a prior-authorization tool

I am open to advising children’s hospital leaders on denials and the AI tools used for them. The [advisory page](https://neelshahmd.com/advisory/) explains the topics I cover. When a denial goes to a call with the health plan, [see how to count the result](https://neelshahmd.com/um-tools/peer-to-peer-dashboard/).

[Send an inquiry](https://neelshahmd.com/contact/)
