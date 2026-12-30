---
title: "Same child, new state: observation status and AI"
description: "The same three-day stay can be inpatient in one state and observation in another. Ask an AI vendor whose Medicaid rule its tool applies."
canonical: "https://neelshahmd.com/writing/observation-status-ai-children/"
author: "Neel Shah, MD, MSc"
date_modified: "2026-12-29T23:11:20-06:00"
date_published: "2026-12-29"
topics: "observation status, inpatient status, Medicaid, utilization review, artificial intelligence, pediatrics"
terms: "https://neelshahmd.com/terms/"
---

# Same child, new state: observation status and AI

For children’s hospital leaders whose patients are mostly on Medicaid.

By [Neel Shah, MD, MSc](https://neelshahmd.com/about/) Published December 29, 2026

The opinions here are my own, not those of my employers.

## One stay, two state rules

A child on Medicaid is admitted with respiratory failure, needs high-flow oxygen and goes home three days later. The hospital usually has to bill the stay either as inpatient or as observation, an outpatient label for a patient still in a hospital bed. Judged on time alone, the stay qualifies as inpatient where Medicaid expects observation to end within 24 hours, and can be classified as observation where the limit is 72 hours.[1] The child, the illness and the treatment are the same; only the state differs.

The example comes from a national review of state Medicaid policies published in December 2026. The review found that Medicaid expects observation to end within 24 hours in 16 states, within 48 hours in 22 states and Washington, DC, and within 72 hours in three. California and Hawaii have no observation policy, five states do not specify an expected length, and in Kansas and Illinois it varies.[1] Time is only part of the answer: a payer can also test how sick the child was.

**Figure: The same stay can be inpatient in one state, observation in another**

In 22 states and Washington, DC, the expected limit is 48 hours; a payer can also test how sick the child was, and a health plan may use different rules. The example and state counts are from a December 2026 national review.[1]

The label affects how the hospital is paid. Observation is also common: among children’s hospital stays for common short-stay conditions in six states, 37 percent were observation from 2012 to 2019.[2]

The label deserves extra attention where hospitals use AI tools to help set status, as one medical center has reported doing for adults.[3] A tool can read the chart correctly and still give the wrong answer, because it applied another state’s rule. A tool trained on past decisions may have learned other places’ rules, and the screen might not tell you.

So before asking a vendor about accuracy, ask whose rule the tool applies.

## What changes at the state line

The published rules below differ in how long observation can last, when the clock starts and what counts as sick enough to admit. A health plan that runs Medicaid coverage in the same state may use different ones. In states that contract with such plans, 90 percent of children on Medicaid in 2023, not counting those who qualify through a disability, were enrolled in one.[4] Indiana’s manuals, for example, cover only fee-for-service patients, whose care the state pays for directly.[5,6]

| Medicaid program | What the rule says |
| --- | --- |
| Federal Medicaid definition[7] | An inpatient is formally admitted and stays, or is expected to stay, 24 hours or more. |
| Alabama[8] | Observation can be billed for 23 hours or less and, apart from maternity patients, only after an emergency room visit. |
| South Dakota[9] | An inpatient stay must last at least 24 hours from the inpatient order, with listed exceptions. Emergency department and observation hours do not count. |
| North Carolina[10] | After 30 hours of observation, the physician must discharge the patient or order inpatient status for payment to continue. |
| New York[11] | Generally follows Medicare’s two-midnight rule: admit when the patient is expected to need hospital care across at least two midnights. Exceptions apply. |
| Indiana, fee-for-service[5] | Observation can last up to 72 hours when the patient has not met admission criteria but the physician believes leaving would be a serious risk. |

A tool that knows only the time limit could get a stay wrong. Indiana allows the longer observation only when a patient has not met its admission criteria, the state’s written test of how sick a patient must be.[5] For a child in fee-for-service Medicaid there, the manual asks for at least one item from its lists, which include intensive care, breathing trouble severe enough to incapacitate, intravenous medicine or fluids, and vital signs checked at least every two hours.[6] So the child in the opening example, if sick enough to meet one, could be inpatient in Indiana too.

From January 1, 2027, Indiana will hold some fee-for-service inpatient claims with emergency room services for stays of 72 hours or less and review whether they should have been observation. Reviewers will also use InterQual, a licensed national set of admission criteria.[12]

## Settle the payer and the rule before opening the software

First, find who pays: the state’s Medicaid program, a private company running a Medicaid plan, or a commercial insurer. If the child crossed a state line for care, check which state’s program that is.

Second, get that payer’s written rule. Note its date, its time limit, the event that starts the clock, and the set and version of admission criteria it uses.

Third, if a private company runs the plan, find the admission criteria named in your hospital’s contract with it and in its provider manual. Federal rules bar the plan’s separate contract with the state from defining medically necessary services more narrowly than the state’s Medicaid program does.[13] If the plan’s test looks tighter, ask your contracting team or counsel. The plan may answer that status is a payment question, settled by your contract.

## Five questions for the vendor

1. **Whose rule does the tool apply?** Ask to see the rule it holds for your state’s Medicaid program and for each Medicaid plan you bill, with its criteria set (such as InterQual or MCG), version and last update. Then have the vendor run one stay under two payers’ rules, to see whether the answer changes when it should. If the tool holds no payer’s rule and only scores how sick the patient is, ask who applies the rule afterward and who chose the cutoff.
2. **What was it trained to predict?** The status a hospital assigned, the status a payer paid and a physician reviewer’s decision are three different targets. In one study of children’s hospitals, observation ranged from 0 to 67 percent of a hospital’s stays in 2019, after adjustment for patient differences.[14] That range alone does not show how much comes from hospital habit and how much from state or payer rules. A model trained on assigned status may copy both as if they were facts about the child’s illness.
3. **How did it perform in children, at hospitals that did not supply its training data?** A 2025 study of one commercial tool covered 630 patients at a single medical center, excluded everyone under 18 and judged the tool against the status recorded at discharge.[3]
4. **Are its percentages accurate?** When the tool says 80 percent likely to be inpatient, about 80 of 100 such stays should be inpatient. This is called calibration, and it can fail when a model moves to a new setting.[15] Ask for it to be checked on children’s stays judged under your rule. If the tool gives only a score or a label, ask what share of children’s stays at each level turned out to be inpatient.
5. **Who makes the decision?** The tool should show the chart evidence and the rule it used, then leave the decision to a physician. When a Medicaid plan denies or reduces a requested service, federal rules require a person with appropriate expertise to decide.[13]

Start testing on your own patients only once the vendor can show your payers’ rules, results in children at outside hospitals and a physician making the final decision.

This article is general information, not legal, billing or medical advice. State rules change, so check the current manual. The views are my own.

## Sources

Sources last checked December 27, 2026.

1. Yoon AS, Allard BC, Jurgens V, et al. Observation Status Under Medicaid: Wide State Variation Carries Consequences For Pediatric Care. Health Affairs Forefront; December 22, 2026. [doi.org](https://doi.org/10.1377/forefront.20261218.507547)
2. Tian Y, Macy ML, Hockenberry JM, et al. Rising Use of Observation Status for Pediatric Populations in Six States, 2012-2019. Academic Pediatrics; 2026;26(5):103335. PMID 42107595. [doi.org](https://doi.org/10.1016/j.acap.2026.103335)
3. Watson LE, Light RA, Shaver C. Ability of artificial intelligence to correctly predict inpatient versus observation hospital discharge status. Proceedings (Baylor University Medical Center); 2025;38(5):662-665. PMID 40821473. [doi.org](https://doi.org/10.1080/08998280.2025.2524877)
4. 10 Things to Know About Medicaid Managed Care. KFF; March 23, 2026. [kff.org](https://www.kff.org/medicaid/10-things-to-know-about-medicaid-managed-care/)
5. Outpatient Facility Services, provider reference module, version 8.0. Indiana Health Coverage Programs; October 20, 2025. [in.gov](https://www.in.gov/medicaid/providers/files/modules/outpatient-facility-services.pdf)
6. Inpatient Hospital Services, provider reference module, version 7.6. Indiana Health Coverage Programs; November 17, 2026. [in.gov](https://www.in.gov/medicaid/providers/files/modules/inpatient-hospital-services.pdf)
7. 42 CFR § 440.2, Specific definitions. Code of Federal Regulations, October 1, 2025 edition. [govinfo.gov](https://www.govinfo.gov/content/pkg/CFR-2025-title42-vol4/xml/CFR-2025-title42-vol4-sec440-2.xml)
8. Alabama Administrative Code, chapter 560-X-7, Hospitals, rules .15, .16 and .17. Alabama Medicaid Agency. [admincode.alaleg.gov](https://admincode.alaleg.gov/api/chapter/560-X-7)
9. Billing and Policy Manual: Inpatient Hospital Services. South Dakota Medicaid; updated November 2026. [dss.sd.gov](https://dss.sd.gov/docs/medicaid/providers/billingmanuals/Institutional/Inpatient_Hospital_Services.pdf)
10. Clinical Coverage Policy 2A-1: Acute Inpatient Hospital Services, section 3.2.1 and Attachment B. NC Medicaid; amended January 1, 2026. [medicaid.ncdhhs.gov](https://medicaid.ncdhhs.gov/2a-1-acute-inpatient-hospital-services/download?attachment)
11. Inpatient Policy Guidelines, version 2026-1. New York State Medicaid Program; April 30, 2026. [emedny.org](https://www.emedny.org/ProviderManuals/Inpatient/PDFS/Inpatient_Policy_Guidelines.pdf)
12. New emergency inpatient medical review process implemented for short-stay inpatient admissions, bulletin BT2026190. Indiana Health Coverage Programs; November 17, 2026. [in.gov](https://www.in.gov/medicaid/providers/files/bulletins/BT2026190.pdf)
13. 42 CFR § 438.210, Coverage and authorization of services. Code of Federal Regulations, October 1, 2025 edition. [govinfo.gov](https://www.govinfo.gov/content/pkg/CFR-2025-title42-vol4/xml/CFR-2025-title42-vol4-sec438-210.xml)
14. Tian Y, Hall M, Ingram ME, et al. Trends and Variation in the Use of Observation Stays at Children’s Hospitals. Journal of Hospital Medicine; 2021;16(11):645-651. PMID 34328847. [doi.org](https://doi.org/10.12788/jhm.3622)
15. Van Calster B, McLernon DJ, van Smeden M, Wynants L, Steyerberg EW. Calibration: the Achilles heel of predictive analytics. BMC Medicine; 2019;17(1):230. PMID 31842878. [doi.org](https://doi.org/10.1186/s12916-019-1466-7)

## Work on status questions

I am open to advising children’s hospital leaders on status, denials and the AI tools used for them. The [advisory page](https://neelshahmd.com/advisory/) explains the topics I cover. When a status dispute goes to a call with the health plan, [see how to count the result](https://neelshahmd.com/um-tools/peer-to-peer-dashboard/).

[Send an inquiry](https://neelshahmd.com/contact/)
