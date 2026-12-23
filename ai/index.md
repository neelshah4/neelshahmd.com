---
title: "Pediatric Clinical AI Advisor | Neel Shah, MD, MSc"
description: "A pediatric intensivist and clinical informaticist who checks health AI against pediatric data and bedside practice. Validation and advisory inquiries."
canonical: "https://neelshahmd.com/ai/"
author: "Neel Shah, MD, MSc"
date_modified: "2026-12-23T00:48:19-06:00"
---

# Clinical validation of health AI for children’s care

I check whether an AI product works in children: against pediatric data, and against what happens at the bedside. Companies can ask me for a product review, a validation plan or an advisory-board seat.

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

Five checks, drawn from papers I wrote or co-wrote. Many of them study children on ECMO, the machine that takes over for failing lungs or heart.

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
   A model can rank patients well and still give the wrong risk. Neuro-SPARK, a registry-based score for neurologic injury on ECMO, ranked risk only moderately well (AUROC 0.63 and 0.64, where 0.5 is a coin flip and 1 is perfect). We reported good calibration, meaning the predicted risks sat close to what happened, by Brier score (0.10 and 0.15; 0 is perfect).
   Neurologic Statistical Prognostication and Risk Assessment for Kids on Extracorporeal Membrane Oxygenation-Neuro SPARK. *ASAIO Journal*, 2024. First author. [PMID 38557687](https://pubmed.ncbi.nlm.nih.gov/38557687/) [DOI 10.1097/MAT.0000000000002106](https://doi.org/10.1097/MAT.0000000000002106)
3. **Compare it with clinicians and simpler models.**
   In 174 children on ECMO, a neural network predicted brain injury on imaging with 73% sensitivity and 80% specificity. Logistic regression reached 62% and 61%, and clinician judgment 39% and 69%.
   Neural Networks to Predict Radiographic Brain Injury in Pediatric Patients Treated with Extracorporeal Membrane Oxygenation. *Journal of Clinical Medicine*, 2020. First author. [PMID 32842683](https://pubmed.ncbi.nlm.nih.gov/32842683/) [DOI 10.3390/jcm9092718](https://doi.org/10.3390/jcm9092718)
4. **Keep a physician at the decision.**
   My review of machine learning in pediatric critical care sets out the uses and limits of each method at the bedside ([PMID 36376506](https://pubmed.ncbi.nlm.nih.gov/36376506/)).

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

Children of different ages differ from one another as well as from adults. Even a kidney-injury model tested in critically ill children ranked risk poorly on data from other hospitals (AUROC 0.65 to 0.78) until new features were added (0.80 to 0.88; [PMID 42183744](https://pubmed.ncbi.nlm.nih.gov/42183744/)). The AAP says most generative AI tools are trained on data where children are underrepresented.[1]

### How would you validate AI for pediatric utilization review?

I would have at least two physicians review the same stays without seeing the tool’s answer, and report how often they agree. Their shared answer is the standard. I would read the stays the tool passed as well as the ones it flagged, because a missed case raises no alert. I would report results by age, from newborns to teenagers. And I would name in advance the decisions a person must make, starting with any denial or change of status.

## Tell me what your product does

If you are building or buying AI that will reach a child’s care, say what it does, what you need checked and by when. Do not send patient information.

[Send an inquiry](https://neelshahmd.com/contact/)

## Sources

1. American Academy of Pediatrics Provides Guidance on Safe, Equitable and Effective Use of Generative Artificial Intelligence for Clinicians (news release on the policy statement “Recommendations for the Development and Implementation of Generative Artificial Intelligence Tools in Pediatric Clinical Care”). American Academy of Pediatrics; 2026. [aap.org](https://www.aap.org/en/news-room/news-releases/aap/2026/american-academy-of-pediatrics-provides-guidance-on-safe-equitable-and-effective-use-of-generative-artificial-intelligence-for-clinicians/)
2. HPMS memo: Frequently Asked Questions related to Coverage Criteria and Utilization Management Requirements in CMS Final Rule (CMS-4201-F), question 2. Centers for Medicare & Medicaid Services; February 6, 2024. [cms.gov](https://www.cms.gov/files/document/hpms-memo-faq-coverage-criteria-and-utilization-management-020604pdf.pdf)
3. InterQual Acute Pediatric Criteria (product sheet). Optum. [optum.com](https://marketplace.optum.com/content/dam/change-healthcare/marketplace-assets/outcomes-and-insights/InterQual-Acute-Pediatric-criteria-sell-sheet.pdf)
4. Fundamentals of the MCG Care Guidelines Pediatric Inpatient & Surgical Care (course page; course provider MCG). The Commission. [yourcommission.org](https://yourcommission.org/courses/fundamentals-mcg-care-guidelines-pediatric-inpatient-surgical-care-0)
5. AAP publishes guidance for AI use in pediatrics. Healio; October 5, 2026. [healio.com](https://www.healio.com/news/pediatrics/20261005/aap-publishes-guidance-for-ai-use-in-pediatrics)
