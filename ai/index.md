---
title: "Clinical AI Advisor and Validator for Pediatrics | Neel Shah, MD, MSc"
description: "A pediatric intensivist and clinical informaticist who checks health AI against pediatric data and bedside practice. Validation and advisory inquiries."
canonical: "https://neelshahmd.com/ai/"
author: "Neel Shah, MD, MSc"
date_modified: "2026-12-07T12:39:32-06:00"
---

# Clinical validation of health AI for children’s care

I am a practicing pediatric intensivist, board certified in clinical informatics, with an MSc in biomedical informatics. My research builds and tests prediction models for children on ECMO, the machine that takes over for failing lungs or heart, and reports where those models fall short.

[Send an inquiry](https://neelshahmd.com/contact/)

As Lead Physician Advisor at St. Louis Children’s Hospital, I also work on hospital stays, denials and documentation, the steps that utilization and documentation AI aims to assist. I am open to clinical validation, advisory-board and product-advice work for companies whose AI reaches children’s care.

## Clinical validation of AI for children

A model that works in adults, or at one hospital, can fail in children or at the next hospital. The American Academy of Pediatrics’ October 2026 policy statement notes that few generative AI tools have been rigorously evaluated in pediatrics, and it asks hospitals to check for validation on pediatric data before adopting one.[1,5] I check who was in the training data, how the model performs in a new pediatric population, and whether its labels match what happened at the bedside. I also serve as an endpoint adjudicator for TITRE, a 22-site randomized trial in children on ECMO, scoring organ dysfunction from blinded records (NCT05405426).

## Documentation and ambient AI

In a children’s hospital, the clinical note feeds coding, clinical documentation integrity (CDI, the check that the chart shows how sick the patient is) and medical-necessity review. When an ambient AI scribe drafts that note, an error in the draft can reach a claim. I can review AI-drafted notes for clinical accuracy and for whether they document what a coder and a health plan need to see.

## AI for utilization review and prior authorization

As a physician advisor, I work on the hospital side of utilization review for children: status, peer-to-peer calls and denials. For Medicare Advantage plans, CMS has said software may assist with coverage decisions but cannot alone deny an admission or downgrade it to observation.[2] Products for children’s care also have to handle pediatric criteria sets, which include levels such as neonatal intensive care.[3,4]

## Advisory boards

I am open to serving on clinical advisory boards for companies whose products reach children’s care, in the ICU, in documentation or in utilization review. The seat would combine three views: a practicing pediatric intensivist, a physician advisor on hospital stays and denials, and a board-certified clinical informaticist. I will list any such role, paid or unpaid, on this site.

## How I evaluate a tool

Five checks, drawn from papers I wrote or co-wrote and from the AAP’s 2026 policy statement.[1]

- **Check the labels against the bedside.**
  In 78 children on ECMO, the chart held 3,471 low blood pressure events where continuous monitoring found 13,936 (PMID 42039933). That gap may limit the accuracy of models trained on chart data.
- **Test it in a new population.**
  Published ECMO mortality scores discriminated poorly in 1,147 patients with COVID-19 (AUROC 0.58 to 0.62; PMID 37032544). A kidney-injury model built at one hospital, then recalibrated on multicenter pediatric data, also discriminated poorly (AUROC 0.65 to 0.78) until new features were added (AUROC 0.80 to 0.88; PMID 42183744).
- **Ask for calibration as well as discrimination.**
  Discrimination is how well a model ranks sicker patients above well ones; calibration is whether its predicted risks match what happens. Neuro-SPARK, a registry-based score for neurologic injury on ECMO, had moderate discrimination (AUROC 0.63 and 0.64) and good calibration (PMID 38557687).
- **Compare it with clinicians and simpler models.**
  In 174 children on ECMO, a neural network predicted brain injury on imaging with 73% sensitivity and 80% specificity. Logistic regression reached 62% and 61%, and clinician judgment 39% and 69% (PMID 32842683).
- **Keep a physician at the decision.**
  My review of machine learning in pediatric critical care sets out the uses and limits of each method at the bedside (PMID 36376506). The lead author of the AAP’s 2026 policy statement on generative AI said its use will need rigorous human oversight and accountability.[1]

## AI and prediction-model papers

1. Chart-interval blood pressure under-counts brief low-pressure events in children on ECMO, which may limit the accuracy of decision-support tools and machine-learning models.
   EHR Sampling Interval Bias Detection and Burden of Blood Pressure Excursions: Implications for Clinical Decision Support and Model Validity in Pediatric ECMO. *Information*, 2026. First author.
   [PMID 42039933](https://pubmed.ncbi.nlm.nih.gov/42039933/); [DOI 10.3390/info17020135](https://doi.org/10.3390/info17020135)
2. Across 186,540 admissions of critically ill children, a kidney-injury risk model discriminated poorly after recalibration (AUROC 0.65 to 0.78) and better once new features were added (AUROC 0.80 to 0.88).
   External Validation, Recalibration, and Extension of a Prediction Model of Early Acute Kidney Injury in Critically Ill Children Using Multicenter Data. *Critical Care Explorations*, 2026. Co-author.
   [PMID 42183744](https://pubmed.ncbi.nlm.nih.gov/42183744/); [DOI 10.1097/CCE.0000000000001425](https://doi.org/10.1097/CCE.0000000000001425)
3. A large language model helped build a causal network of factors in pediatric ECMO.
   LLM-Guided Causal Bayesian Network Construction for Pediatric Patients on ECMO. *Artificial Intelligence in Medicine (AIME 2025), Lecture Notes in Computer Science*, 2025. Co-author.
   [DOI 10.1007/978-3-031-95841-0_48](https://doi.org/10.1007/978-3-031-95841-0_48)
4. PreEMPT-ECMO, a deep-learning model, predicted ECMO use up to 96 hours ahead in 101,400 patients with COVID-19 and beat standard machine-learning models.
   Multi-modal prediction of extracorporeal support—a resource intensive therapy, utilizing a large national database. *JAMIA Open*, 2025. Co-author.
   [PMID 39764170](https://pubmed.ncbi.nlm.nih.gov/39764170/); [DOI 10.1093/jamiaopen/ooae158](https://doi.org/10.1093/jamiaopen/ooae158)
5. A systematic review of 257 studies and a modified Delphi process produced 24 principles for sharing and harmonizing critical care data.
   Guiding Principles for Data Sharing and Harmonization: Results of a Systematic Review and Modified Delphi From the Society of Critical Care Medicine Data Science Campaign. *Critical Care Medicine*, 2025. Co-author.
   [PMID 39982146](https://pubmed.ncbi.nlm.nih.gov/39982146/); [DOI 10.1097/CCM.0000000000006578](https://doi.org/10.1097/CCM.0000000000006578)
6. Neuro-SPARK, a registry-based risk score for neurologic injury on ECMO, had moderate discrimination and good calibration.
   Neurologic Statistical Prognostication and Risk Assessment for Kids on Extracorporeal Membrane Oxygenation-Neuro SPARK. *ASAIO Journal*, 2024. First author.
   [PMID 38557687](https://pubmed.ncbi.nlm.nih.gov/38557687/); [DOI 10.1097/MAT.0000000000002106](https://doi.org/10.1097/MAT.0000000000002106)
7. Published ECMO mortality scores discriminated poorly in 1,147 patients with COVID-19.
   Validation of extracorporeal membrane oxygenation mortality prediction and severity of illness scores in an international COVID-19 cohort. *Artificial Organs*, 2023. First author.
   [PMID 37032544](https://pubmed.ncbi.nlm.nih.gov/37032544/); [DOI 10.1111/aor.14542](https://doi.org/10.1111/aor.14542)
8. ForecastECMO predicted which ICU patients with COVID-19 would receive ECMO up to 48 hours ahead.
   Multi-horizon predictive models for guiding extracorporeal resource allocation in critically ill COVID-19 patients. *Journal of the American Medical Informatics Association*, 2023. Co-author.
   [PMID 36575995](https://pubmed.ncbi.nlm.nih.gov/36575995/); [DOI 10.1093/jamia/ocac256](https://doi.org/10.1093/jamia/ocac256)
9. A review of machine learning and AI methods in pediatric critical care, their uses and their limits at the bedside.
   The use of machine learning and artificial intelligence within pediatric critical care. *Pediatric Research*, 2023. First author.
   [PMID 36376506](https://pubmed.ncbi.nlm.nih.gov/36376506/); [DOI 10.1038/s41390-022-02380-6](https://doi.org/10.1038/s41390-022-02380-6)
10. A neural network predicted brain injury on imaging in 174 children on ECMO better than logistic regression or clinician judgment.
    Neural Networks to Predict Radiographic Brain Injury in Pediatric Patients Treated with Extracorporeal Membrane Oxygenation. *Journal of Clinical Medicine*, 2020. First author.
    [PMID 32842683](https://pubmed.ncbi.nlm.nih.gov/32842683/); [DOI 10.3390/jcm9092718](https://doi.org/10.3390/jcm9092718)

## AI talks

1. **“Latest AI Tools”**
   ELSO 37th Annual Conference, Nashville, September 2026.
2. **“Medical AI: Answers Are Not Outcomes”**
   Department of Pediatrics Grand Rounds, Washington University in St. Louis, August 2026.
3. **“AI in Detection of Pulmonary Nodules”**
   CHEST Annual Meeting, October 2025.
   Moderator.
4. **“AI in ECMO”**
   PALISI PediECMO, St. Louis, June 2025.
   Panelist.
5. **“AI in Predictive Analytics for Patient Outcomes”**
   SCCM Midwest Chapter, September 2024.
6. **“Advanced Clinical Decision Making: Machine Learning Applications in the Pediatric Intensive Care Unit”**
   WFPICCS, Cancun, June 2024.

## Questions

### How should a children’s hospital check an AI tool before using it?

The AAP’s October 2026 policy statement asks hospitals to vet AI tools for HIPAA compliance, financial conflicts and validation on pediatric data before using them.[5]

### Why can an AI model that works in adults fail in children?

The AAP’s 2026 policy statement notes that adult patient data may not apply to children.[5] The answer is testing in children, at more than one site, before use.

### What does a clinical advisor to a health-AI company do?

The work I offer has four parts. I review a product’s clinical logic and outputs against pediatric bedside practice. I help design a validation study on pediatric data that reports discrimination, calibration and failure cases. I check documentation and utilization outputs against the records and criteria they rely on. And I say plainly where a product should not be used in children.

### Do you serve on advisory boards or act as a clinical validator?

I am open to both, and to shorter product reviews. This work is my own and independent of Washington University in St. Louis and St. Louis Children’s Hospital.

### How do I ask about advisory, speaking or AI-validation work?

Use the [inquiry form](https://neelshahmd.com/contact/). Tell me who you are, what you are building or running, what you need checked and by when. Do not send patient information. The site lists no prices or packages; scope comes after a first conversation.

## Sources

1. American Academy of Pediatrics Provides Guidance on Safe, Equitable and Effective Use of Generative Artificial Intelligence for Clinicians (news release on the policy statement “Recommendations for the Development and Implementation of Generative Artificial Intelligence Tools in Pediatric Clinical Care”). American Academy of Pediatrics; 2026. [aap.org](https://www.aap.org/en/news-room/news-releases/aap/2026/american-academy-of-pediatrics-provides-guidance-on-safe-equitable-and-effective-use-of-generative-artificial-intelligence-for-clinicians/)
2. HPMS memo: Frequently Asked Questions related to Coverage Criteria and Utilization Management Requirements in CMS Final Rule (CMS-4201-F), question 2. Centers for Medicare & Medicaid Services; February 6, 2024. [cms.gov](https://www.cms.gov/files/document/hpms-memo-faq-coverage-criteria-and-utilization-management-020604pdf.pdf)
3. InterQual Acute Pediatric Criteria (product sheet). Optum. [optum.com](https://marketplace.optum.com/content/dam/change-healthcare/marketplace-assets/outcomes-and-insights/InterQual-Acute-Pediatric-criteria-sell-sheet.pdf)
4. Fundamentals of the MCG Care Guidelines Pediatric Inpatient & Surgical Care (course page; course provider MCG). The Commission. [yourcommission.org](https://yourcommission.org/courses/fundamentals-mcg-care-guidelines-pediatric-inpatient-surgical-care-0)
5. AAP publishes guidance for AI use in pediatrics. Healio; October 5, 2026. [healio.com](https://www.healio.com/news/pediatrics/20261005/aap-publishes-guidance-for-ai-use-in-pediatrics)

## Inquiries

If you are building or buying AI that will reach a child’s care, send a short note on what it does and what you need checked.

[Send an inquiry](https://neelshahmd.com/contact/)
