---
title: "Pediatric Clinical AI Advisor | Neel Shah, MD, MSc"
description: "A pediatric intensivist and clinical informaticist who checks health AI against pediatric data and bedside practice. Validation and advisory inquiries."
canonical: "https://neelshahmd.com/ai/"
author: "Neel Shah, MD, MSc"
date_modified: "2026-12-29T23:21:15-06:00"
---

# Clinical validation of health AI for children’s care

I check whether an AI product works in children: against pediatric data, and against what happens at the bedside. Companies, children’s hospitals and their AI committees can ask me for a product review, a validation plan or an advisory-board seat.

[Send an inquiry](https://neelshahmd.com/contact/)

- Practicing pediatric intensivist, Washington University in St. Louis
- Board certified in Clinical Informatics; MSc in Biomedical Informatics
- Lead Physician Advisor, St. Louis Children’s Hospital

## What I offer

- **A product review**
  I compare the product’s clinical logic and output with pediatric bedside practice.
- **A validation plan**
  I help design a study on pediatric data. It reports how well the model ranks risk, whether its predicted risks come true, and where it fails.
- **A check of its writing**
  I compare AI-written notes and utilization reviews with the records and criteria behind them.
- **A clear “not in children”**
  I say plainly where a product should not be used in children.

I hold no outside roles and no equity in health-AI or utilization-management companies.

I am open to single reviews, longer validation work and board seats. I will list any such role, paid or unpaid, on this site.

## How I evaluate a tool

Five checks, drawn from papers I wrote or co-wrote. Many of them study children on ECMO, the machine that takes over for failing lungs or heart. My published prediction-model papers cover only ECMO, COVID-19 and kidney injury.

### Check the labels against the bedside.

A model learns from the chart. In 78 children on ECMO, the chart held about a quarter as many low blood pressure events as continuous monitoring found.

1. **13,936** low blood pressure events by continuous monitoring
2. **3,471** low blood pressure events in the chart

Low blood pressure only, in 78 children on ECMO. Monitoring read the pressure every 5 seconds; an event is a 3-minute window below the 10th percentile for age. For high blood pressure the two counts were close.

EHR Sampling Interval Bias Detection and Burden of Blood Pressure Excursions: Implications for Clinical Decision Support and Model Validity in Pediatric ECMO. *Information*, 2026. First author. [PMID 42039933](https://pubmed.ncbi.nlm.nih.gov/42039933/) [DOI 10.3390/info17020135](https://doi.org/10.3390/info17020135)

1. **Test it in a new population.**
   Published ECMO mortality scores did poorly at telling survivors from non-survivors in a cohort of 1,147 patients with COVID-19. Each score was run only on patients with enough data.
   Validation of extracorporeal membrane oxygenation mortality prediction and severity of illness scores in an international COVID-19 cohort. *Artificial Organs*, 2023. First author. [PMID 37032544](https://pubmed.ncbi.nlm.nih.gov/37032544/) [DOI 10.1111/aor.14542](https://doi.org/10.1111/aor.14542)
2. **Ask whether the predicted risks come true.**
   A model can rank patients well and still give the wrong risk. Neuro-SPARK, a registry-based score for neurologic injury on ECMO, ranked risk only moderately well (AUROC 0.63 and 0.64, where 0.5 is a coin flip and 1 is perfect). We reported good calibration, meaning the predicted risks sat close to what happened, by Brier score (0.10 and 0.15; 0 is perfect). That score, the average squared gap between predicted risk and what happened, also reflects how well a model ranks patients and how common the outcome is.[13] So ask a vendor for a calibration plot (predicted against actual risk) as well.[14]
   Neurologic Statistical Prognostication and Risk Assessment for Kids on Extracorporeal Membrane Oxygenation-Neuro SPARK. *ASAIO Journal*, 2024. First author. [PMID 38557687](https://pubmed.ncbi.nlm.nih.gov/38557687/) [DOI 10.1097/MAT.0000000000002106](https://doi.org/10.1097/MAT.0000000000002106)
3. **Compare it with clinicians and simpler models.**
   In 174 children on ECMO, a neural network predicted brain injury on imaging with 73% sensitivity and 80% specificity. Logistic regression reached 62% and 61%, and clinician judgment 39% and 69%.
   Neural Networks to Predict Radiographic Brain Injury in Pediatric Patients Treated with Extracorporeal Membrane Oxygenation. *Journal of Clinical Medicine*, 2020. First author. [PMID 32842683](https://pubmed.ncbi.nlm.nih.gov/32842683/) [DOI 10.3390/jcm9092718](https://doi.org/10.3390/jcm9092718)
4. **Keep a physician at the decision.**
   My review of machine learning in pediatric critical care sets out the uses and limits of each method at the bedside ([PMID 36376506](https://pubmed.ncbi.nlm.nih.gov/36376506/)).
   Before alerts go live, I also ask how many will fire each day, how many patients staff must check for each true case, and who responds. Read the answers beside net benefit (true alerts, minus a penalty for each false one). [What to ask for besides the AUROC](https://neelshahmd.com/writing/beyond-auroc/)

**How well the models in three of my papers ranked risk.** AUROC runs from 0.5 (a coin flip) to 1.0 (perfect). Each bar spans the reported values. The studies differ in patients and outcomes, so the bars are not a contest.

1. **0.58 to 0.62** Published ECMO mortality scores, COVID-19 (each run only on patients with enough data; the 0.62 came from 144)
2. **0.63 to 0.64** Neuro-SPARK, neurologic injury on ECMO
3. **0.65 to 0.78** Kidney-injury model, recalibrated on new hospitals’ data
4. **0.80 to 0.88** The same kidney model with new features added

[Ask me to evaluate a tool](https://neelshahmd.com/contact/)

## Where this applies

- **Prediction models**
  A model that works in adults, or at one hospital, can fail in children or at the next hospital. I check who was in the training data and how the model performs in a new pediatric population.
- **Documentation and AI scribes**
  The clinical note feeds coding and medical-necessity review, so an error in an AI draft can reach a claim. I can review drafted notes for accuracy and for what a coder and a health plan need to see.
  [When an AI-suggested diagnosis becomes a leading question](https://neelshahmd.com/writing/ai-suggested-diagnoses/)
- **Utilization review and prior authorization**
  For Medicare Advantage plans, CMS says software may assist but cannot alone deny an admission.[2] Products for children also need pediatric criteria, which include levels such as neonatal intensive care.[3,4]
  [Hospital advisory](https://neelshahmd.com/advisory/) [A tool I built](https://neelshahmd.com/um-tools/peer-to-peer-dashboard/)

## More AI and prediction-model papers

1. Across 186,540 admissions of critically ill children, a kidney-injury model ranked risk poorly until new features were added.
   External Validation, Recalibration, and Extension of a Prediction Model of Early Acute Kidney Injury in Critically Ill Children Using Multicenter Data. *Critical Care Explorations*, 2026. Co-author.
   [PMID 42183744](https://pubmed.ncbi.nlm.nih.gov/42183744/) [DOI 10.1097/CCE.0000000000001425](https://doi.org/10.1097/CCE.0000000000001425)
2. A large language model helped build a causal network of factors in pediatric ECMO.
   LLM-Guided Causal Bayesian Network Construction for Pediatric Patients on ECMO. *Artificial Intelligence in Medicine (AIME 2025), Lecture Notes in Computer Science*, 2025. Co-author.
   [DOI 10.1007/978-3-031-95841-0_48](https://doi.org/10.1007/978-3-031-95841-0_48)
3. PreEMPT-ECMO, a deep-learning model, predicted ECMO use up to 96 hours ahead in 101,400 patients with COVID-19 and beat standard machine-learning models.
   Multi-modal prediction of extracorporeal support—a resource intensive therapy, utilizing a large national database. *JAMIA Open*, 2025. Co-author.
   [PMID 39764170](https://pubmed.ncbi.nlm.nih.gov/39764170/) [DOI 10.1093/jamiaopen/ooae158](https://doi.org/10.1093/jamiaopen/ooae158)
4. A systematic review of 257 studies and a modified Delphi process produced 24 principles for sharing and harmonizing critical care data.
   Guiding Principles for Data Sharing and Harmonization: Results of a Systematic Review and Modified Delphi From the Society of Critical Care Medicine Data Science Campaign. *Critical Care Medicine*, 2025. Co-author.
   [PMID 39982146](https://pubmed.ncbi.nlm.nih.gov/39982146/) [DOI 10.1097/CCM.0000000000006578](https://doi.org/10.1097/CCM.0000000000006578)
5. ForecastECMO predicted which ICU patients with COVID-19 would receive ECMO up to 48 hours ahead.
   Multi-horizon predictive models for guiding extracorporeal resource allocation in critically ill COVID-19 patients. *Journal of the American Medical Informatics Association*, 2023. Co-author.
   [PMID 36575995](https://pubmed.ncbi.nlm.nih.gov/36575995/) [DOI 10.1093/jamia/ocac256](https://doi.org/10.1093/jamia/ocac256)
6. A review of machine learning and AI methods in pediatric critical care, their uses and their limits at the bedside.
   The use of machine learning and artificial intelligence within pediatric critical care. *Pediatric Research*, 2023. First author.
   [PMID 36376506](https://pubmed.ncbi.nlm.nih.gov/36376506/) [DOI 10.1038/s41390-022-02380-6](https://doi.org/10.1038/s41390-022-02380-6)

[All papers and grants](https://neelshahmd.com/research/)

## Recent AI talks

1. **“Latest AI Tools”**
   ELSO 37th Annual Conference, Nashville, September 2026.
2. **“Medical AI: Answers Are Not Outcomes”**
   Department of Pediatrics Grand Rounds, Washington University in St. Louis, August 2026.
3. **“AI in Detection of Pulmonary Nodules”**
   CHEST Annual Meeting, October 2025.
   Moderator.

[All talks and courses](https://neelshahmd.com/speaking/)

## Questions

### How should a children’s hospital check an AI tool before using it?

Ask whose data it learned from, what counted as the right answer, and how it did in children like yours. Then compare it with your own clinicians. In my study, the chart held about a quarter as many low blood pressure events as the monitor (check 1), so a tool trained on charts can learn from an incomplete record. The American Academy of Pediatrics (AAP) also encourages administrators to vet AI for HIPAA compliance, financial conflicts and validation on pediatric data.[5]

### Why can an AI model that works in adults fail in children?

Children of different ages differ from one another as well as from adults. A kidney-injury model tested in critically ill children ranked risk poorly on multicenter data, even after recalibration (AUROC 0.65 to 0.78), until new features were added (0.80 to 0.88; [PMID 42183744](https://pubmed.ncbi.nlm.nih.gov/42183744/)). I co-authored that study. Early kidney injury occurred in 2.2% to 2.7% of its 186,540 ICU admissions. With the new features, AUPRC (roughly, how often flags are right across cutoffs) was 0.13 to 0.22.[12] The AAP says most generative AI tools are trained on data where children are underrepresented.[1]

### How would you validate AI for pediatric utilization review?

I would have at least two physicians review the same stays without seeing the tool’s answer, and report how often they agree. Their shared answer is the standard. I would read the stays the tool passed as well as the ones it flagged, because a missed case raises no alert. I would report results by age, from newborns to teenagers. And I would name in advance the decisions a person must make, starting with any denial or change of status.

### What should a hospital ask before buying a pediatric deterioration model?

Ask how many flagged patients staff must check for each true case, compared with the score you use now. One study at a 190-bed children’s hospital built a machine-learning model to predict an unplanned move to intensive care or a death in children on its inpatient units. Tested on a later year, 2019, the model beat the hospital’s early warning score at ranking risk (AUROC 0.785 against 0.708). But at the score’s alert threshold, where each caught only 9% of events, 6% of the model’s flags were true, against 29% for the score. That is 17 evaluations per true event, against 3.[6] [Why a rare outcome means more false alarms, with a worked example](https://neelshahmd.com/writing/beyond-auroc/). Ask about outcomes too. In a 21-hospital randomized trial, a bedside early warning score (not AI) did not significantly lower deaths. Serious deterioration events were less common with the score (0.50 against 0.84 per 1,000 patient-days), but that was a secondary result, and one of its two confidence intervals (ranges of plausible values) included no difference.[7]

### Does an AI deterioration alert help children once it goes live?

It may, but the evidence is early, and neither study here was randomized. One children’s hospital compared the two years before it switched on a machine-learning alert with the two years after. Among patients scored as high risk, 1.4% in the first period and 0.4% in the second had a critical event (a ventilator, drugs to support blood pressure, or death) within 12 hours of first reaching that score. Scores for the first period were calculated afterward. The study found no clear difference in transfers to intensive care. Rapid response calls rose from 384 to 679, faster than the number of patients. The study overlapped the COVID-19 pandemic, the model was developed at the same hospital, and the authors say its effect is hard to separate from the care pathway that came with it.[18] At a second children’s hospital, an 18-month pilot on cardiology and general medical units counted 3 deterioration events where 13.1 were expected. In tests on past admissions, that model still set off 121 alarms for each event it caught, against 276 for the program it replaced.[19] So ask a vendor for patient results after go-live, not only tests on past records. Ask too whether you can first run the tool silently on your own patients, with scores recorded but no alerts sent.

### How many children does a validation study need, and how do you keep leakage out?

No single number fits every model, and the answer depends partly on how many children had the outcome. Common rules of thumb ask for at least 100 patients with the outcome and 100 without, and 200 of each to draw a calibration plot (predicted against actual risk). The 2024 BMJ guide that describes them calls them a starting point but problematic, because they are not specific to the model or the setting. It also shows how to calculate the size you need.[15] Leakage can mean the model was given information it would not have at the bedside. Fix the moment of prediction first, and use only what was known by then.[16] For a model that predicts extubation failure (the breathing tube has to go back in) before the tube comes out, that rules out ventilator settings charted after the decision to remove it. Leakage also happens when one child is in both the training data and the test data, so keep all of a child’s stays in one or the other.

### Why can a prior-authorization tool built on adults fail children?

Children are judged by different rules, and results for them may go unreported. At least one published criteria set separates adult and pediatric hospital stays.[8] A 2026 review of 16 studies of AI in prior authorization described no results for children.[9] Medicaid’s standard under 21 is broader than for adults: care to “correct or ameliorate” a condition.[10] Medicaid managed-care plans must post the previous year’s approval and denial percentages by March 31, so look for your plans’ numbers on their websites. The figures exclude drugs, and the rule does not ask for a split by age.[11] [Five tests to run on such a tool](https://neelshahmd.com/writing/pediatric-prior-authorization-ai/)

### Does AI help children’s hospitals overturn denials and win appeals?

The studies cited on this page do not show it. A 2026 review of AI in prior authorization described no results for children.[9] In 2025 one health system reported that monthly appeals doubled and reversals nearly doubled after its model went into use. A Medicare rule change and process changes came at the same time, and the main text does not say whether patients included children.[17] If you run a pilot, compare denials handled with the tool against similar denials handled without it in the same months. Decide in advance what counts as a reversal. Report results by payer and type of denial, wait until the appeals are decided, and have a person check every fact in each letter against the record. [How to count a win rate](https://neelshahmd.com/writing/peer-to-peer-win-rate/)

## Tell me what your product does

If you are building or buying AI that will reach a child’s care, say what it does, what you need checked and by when. Do not send patient information.

[Send an inquiry](https://neelshahmd.com/contact/)

## Sources

1. American Academy of Pediatrics Provides Guidance on Safe, Equitable and Effective Use of Generative Artificial Intelligence for Clinicians (news release on the policy statement “Recommendations for the Development and Implementation of Generative Artificial Intelligence Tools in Pediatric Clinical Care”). American Academy of Pediatrics; 2026. [aap.org](https://www.aap.org/en/news-room/news-releases/aap/2026/american-academy-of-pediatrics-provides-guidance-on-safe-equitable-and-effective-use-of-generative-artificial-intelligence-for-clinicians/)
2. HPMS memo: Frequently Asked Questions related to Coverage Criteria and Utilization Management Requirements in CMS Final Rule (CMS-4201-F), question 2. Centers for Medicare & Medicaid Services; February 6, 2024. [cms.gov](https://www.cms.gov/files/document/hpms-memo-faq-coverage-criteria-and-utilization-management-020604pdf.pdf)
3. InterQual Acute Pediatric Criteria (product sheet). Optum. [optum.com](https://marketplace.optum.com/content/dam/change-healthcare/marketplace-assets/outcomes-and-insights/InterQual-Acute-Pediatric-criteria-sell-sheet.pdf)
4. Fundamentals of the MCG Care Guidelines Pediatric Inpatient & Surgical Care (course page; course provider MCG). The Commission. [yourcommission.org](https://yourcommission.org/courses/fundamentals-mcg-care-guidelines-pediatric-inpatient-surgical-care-0)
5. AAP publishes guidance for AI use in pediatrics. Healio; October 5, 2026. [healio.com](https://www.healio.com/news/pediatrics/20261005/aap-publishes-guidance-for-ai-use-in-pediatrics)
6. Foote HP, Shaikh Z, Witt D, et al. Development and Temporal Validation of a Machine Learning Model to Predict Clinical Deterioration. Hospital Pediatrics; 2024;14(1):11-20. [doi.org](https://doi.org/10.1542/hpeds.2023-007308)
7. Parshuram CS, Dryden-Palmer K, Farrell C, et al. Effect of a Pediatric Early Warning System on All-Cause Mortality in Hospitalized Pediatric Patients: The EPOCH Randomized Clinical Trial. JAMA; 2018;319(10):1002-1012. [doi.org](https://doi.org/10.1001/jama.2018.0948)
8. InterQual Criteria (publisher’s product brochure). Change Healthcare; 2021. [optum.com](https://marketplace.optum.com/content/dam/change-healthcare/marketplace-assets/InterQual_Criteria._Download.pdf)
9. Mousavi T, Tohme Shaya F, Cooke CE. Artificial intelligence in prior authorization and coverage decisions: A systematic review of methods, evidence gaps, and future implications for patient access. Journal of Managed Care & Specialty Pharmacy; 2026;32(9):1135-1153. PMID 42640127. [doi.org](https://doi.org/10.18553/jmcp.2026.32.9.1135)
10. Early and Periodic Screening, Diagnostic, and Treatment (EPSDT) Guide for States: Coverage in the Medicaid Benefit for Children, sections III and V, and the appendix. Centers for Medicare & Medicaid Services; May 2026. [medicaid.gov](https://www.medicaid.gov/medicaid/benefits/downloads/epsdt-coverage-guide.pdf)
11. 42 CFR § 438.210, Coverage and authorization of services, paragraph (f). Legal Information Institute, Cornell Law School. [law.cornell.edu](https://www.law.cornell.edu/cfr/text/42/438.210)
12. Dziorny AC, Drury S, Clark A, et al. External Validation, Recalibration, and Extension of a Prediction Model of Early Acute Kidney Injury in Critically Ill Children Using Multicenter Data. *Critical Care Explorations*; 2026;8(6):e1425. [doi.org](https://doi.org/10.1097/CCE.0000000000001425)
13. Assel M, Sjoberg DD, Vickers AJ. The Brier score does not evaluate the clinical utility of diagnostic tests or prediction models. *Diagnostic and Prognostic Research*; 2017;1:19. [doi.org](https://doi.org/10.1186/s41512-017-0020-3)
14. Van Calster B, Collins GS, Vickers AJ, et al. Evaluation of performance measures in predictive artificial intelligence models to support medical decisions: overview and guidance. *The Lancet Digital Health*; 2025;7(12):100916. [doi.org](https://doi.org/10.1016/j.landig.2025.100916)
15. Riley RD, Snell KIE, Archer L, et al. Evaluation of clinical prediction models (part 3): calculating the sample size required for an external validation study. *BMJ*; 2024;384:e074821. [doi.org](https://doi.org/10.1136/bmj-2023-074821)
16. Moons KGM, Wolff RF, Riley RD, et al. PROBAST: A Tool to Assess Risk of Bias and Applicability of Prediction Model Studies: Explanation and Elaboration, signaling question 2.3. *Annals of Internal Medicine*; 2019;170(1):W1-W33. [doi.org](https://doi.org/10.7326/M18-1377)
17. Owolabi T. Transforming appeal decisions: machine learning triage for hospital admission denials. *JAMIA Open*; 2025;8(1):ooaf016. [doi.org](https://doi.org/10.1093/jamiaopen/ooaf016)
18. Mayampurath A, Carey K, Palama B, et al. Machine Learning-Based Pediatric Early Warning Score: Patient Outcomes in a Pre- Versus Post-Implementation Study, 2019-2023. *Pediatric Critical Care Medicine*; 2025;26(2):e146-e154. [doi.org](https://doi.org/10.1097/PCC.0000000000003656)
19. Rust LOH, Gorham TJ, Bambach S, et al. The Deterioration Risk Index: Developing and Piloting a Machine Learning Algorithm to Reduce Pediatric Inpatient Deterioration. *Pediatric Critical Care Medicine*; 2023;24(4):322-333. [doi.org](https://doi.org/10.1097/PCC.0000000000003186)
