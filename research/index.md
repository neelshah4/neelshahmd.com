---
title: "Pediatric Critical Care and AI Research | Neel Shah, MD"
description: "Research on brain and lung injury in children on ECMO and on testing clinical prediction models, with plain findings, PMIDs and DOIs."
canonical: "https://neelshahmd.com/research/"
author: "Neel Shah, MD, MSc"
date_modified: "2026-12-02T02:09:16-06:00"
---

# Research and publications

[ORCID 0000-0001-8873-6482](https://orcid.org/0000-0001-8873-6482)

My research applies machine learning and large clinical datasets to critically ill children and adults, and tests where prediction models hold up and where they fail. Much of it is in children on ECMO (machine support for failing lungs or heart), using the international ELSO Registry, multicenter datasets and high-frequency bedside monitoring.

Cohort sizes in the selected papers below, on a log scale

1. **186,540** ICU admissions
2. **101,400** patients with COVID-19
3. **12,753** children on V‑A ECMO
4. **7,270** children on ECMO
5. **1,147** patients with COVID-19 on ECMO
6. **174** children on ECMO
7. **78** children on ECMO
8. **72** children on ECMO

With colleagues in computer science and informatics, I have built and tested machine-learning models that predict brain injury in children on ECMO and ECMO use in patients with COVID-19, and found that published ECMO mortality scores discriminated poorly in a new population. The data behind this work include the ELSO Registry, multicenter pediatric ICU datasets, the National COVID Cohort Collaborative and 5-second bedside monitoring, which shows what charted data miss. Published physiology studies cover early drops in blood carbon dioxide and high oxygen levels on veno-arterial ECMO; work under way covers driving pressure (the pressure that stretches the lung with each breath) and bedside lung imaging with electrical impedance tomography.

## Selected papers

### Clinical AI and prediction models

1. In 174 children on ECMO, a neural network predicted brain injury on imaging (AUC 0.76, 73% sensitivity) better than logistic regression or clinician judgment.
   **Shah N**, Farhat A, Tweed J, et al. Neural Networks to Predict Radiographic Brain Injury in Pediatric Patients Treated with Extracorporeal Membrane Oxygenation. *Journal of Clinical Medicine*, 2020. First author.
   [PMID 32842683](https://pubmed.ncbi.nlm.nih.gov/32842683/); [DOI 10.3390/jcm9092718](https://doi.org/10.3390/jcm9092718)
2. In an international cohort of 1,147 patients with COVID-19 on ECMO, these scores, each calculated in the patients with enough data, separated survivors from non-survivors poorly (AUROC 0.58 to 0.62, where 0.5 is chance).
   **Shah N**, Xue B, Xu Z, et al. Validation of extracorporeal membrane oxygenation mortality prediction and severity of illness scores in an international COVID-19 cohort. *Artificial Organs*, 2023. First author.
   [PMID 37032544](https://pubmed.ncbi.nlm.nih.gov/37032544/); [DOI 10.1111/aor.14542](https://doi.org/10.1111/aor.14542)
3. Neuro-SPARK is a first risk score for neurologic injury in children on ECMO built from the ELSO registry; accuracy was moderate (AUROC 0.63 V-V, 0.64 V-A) with good calibration.
   **Shah N**, Mathur S, Shanmugham P, et al. Neurologic Statistical Prognostication and Risk Assessment for Kids on Extracorporeal Membrane Oxygenation-Neuro SPARK. *ASAIO Journal*, 2024. First author.
   [PMID 38557687](https://pubmed.ncbi.nlm.nih.gov/38557687/); [DOI 10.1097/MAT.0000000000002106](https://doi.org/10.1097/MAT.0000000000002106)
4. The ForecastECMO model predicted which COVID-19 ICU patients would receive ECMO up to 48 hours ahead (AUROC 0.94-0.95 at 18 hours).
   Xue B, **Shah N**, Yang H, et al. Multi-horizon predictive models for guiding extracorporeal resource allocation in critically ill COVID-19 patients. *Journal of the American Medical Informatics Association*, 2023. Co-author.
   [PMID 36575995](https://pubmed.ncbi.nlm.nih.gov/36575995/); [DOI 10.1093/jamia/ocac256](https://doi.org/10.1093/jamia/ocac256)
5. A deep-learning model (PreEMPT-ECMO) trained on 101,400 COVID-19 patients predicted who would need ECMO up to 96 hours ahead and beat standard machine-learning models.
   Zhu D, Xue B, **Shah N**, et al. Multi-modal prediction of extracorporeal support-a resource intensive therapy, utilizing a large national database. *JAMIA Open*, 2025. Co-author.
   [PMID 39764170](https://pubmed.ncbi.nlm.nih.gov/39764170/); [DOI 10.1093/jamiaopen/ooae158](https://doi.org/10.1093/jamiaopen/ooae158)
6. A kidney-injury risk model built at one hospital worked poorly at first on data from many children’s hospitals; after adding features available at 12 hours, discrimination improved (AUROC 0.80-0.88 across 186,540 ICU admissions).
   Dziorny AC, Drury S, Clark A, …, **Shah N**, et al. External Validation, Recalibration, and Extension of a Prediction Model of Early Acute Kidney Injury in Critically Ill Children Using Multicenter Data. *Critical Care Explorations*, 2026. Co-author.
   [PMID 42183744](https://pubmed.ncbi.nlm.nih.gov/42183744/); [DOI 10.1097/CCE.0000000000001425](https://doi.org/10.1097/CCE.0000000000001425)
7. A review of machine learning methods for pediatric ICU data, how each works, and where they help or fail at the bedside.
   **Shah N**, Arshad A, Mazer MB, et al. The use of machine learning and artificial intelligence within pediatric critical care. *Pediatric Research*, 2023. First author.
   [PMID 36376506](https://pubmed.ncbi.nlm.nih.gov/36376506/); [DOI 10.1038/s41390-022-02380-6](https://doi.org/10.1038/s41390-022-02380-6)

### Big data: registries and high-frequency monitoring

1. In 78 children on ECMO, the electronic health record captured 3,471 brief low blood pressure events where 5-second monitoring found 13,936, an under-count that may limit the accuracy of decision-support tools and machine-learning models.
   **Shah N**, Sanford E, Busch DR, et al. EHR Sampling Interval Bias Detection and Burden of Blood Pressure Excursions: Implications for Clinical Decision Support and Model Validity in Pediatric ECMO. *Information (Basel)*, 2026. First author.
   [PMID 42039933](https://pubmed.ncbi.nlm.nih.gov/42039933/); [DOI 10.3390/info17020135](https://doi.org/10.3390/info17020135)
2. In 7,270 children on ECMO, a PaCO2 drop of more than 30% soon after starting was independently linked to neurologic complications (OR 1.25).
   **Shah N**, Li X, Shanmugham P, et al. Early Changes in Arterial Partial Pressure of Carbon Dioxide and Blood Pressure After Starting Extracorporeal Membrane Oxygenation in Children: Extracorporeal Life Support Organization Database Study of Neurologic Complications. *Pediatric Critical Care Medicine*, 2023. First author.
   [PMID 36877009](https://pubmed.ncbi.nlm.nih.gov/36877009/); [DOI 10.1097/PCC.0000000000003216](https://doi.org/10.1097/PCC.0000000000003216)
3. In 12,753 children on V-A ECMO, exposure to PaO2 above 250 mmHg was associated with more neurologic complications (aOR 1.30), severe injury (aOR 1.28) and mortality (aOR 1.59).
   Kwong R, Sanford E, Li X, …, **Shah N**. Hyperoxia and neurologic complications in pediatric veno-arterial extracorporeal membrane oxygenation: a retrospective ELSO registry study. *Critical Care*, 2026. Senior author.
   [DOI 10.1186/s13054-026-06310-4](https://doi.org/10.1186/s13054-026-06310-4)
4. In 72 children on ECMO, total time with impaired cerebral autoregulation was not linked to brain injury, but impaired autoregulation was most common before ECMO and low blood pressure during those periods was associated with injury.
   Sanford EL, Busch DR, **Shah N**, et al. Impaired Cerebral Autoregulation in Pediatric Patients with ECMO: A Retrospective Analysis of ECMO Time Periods and Association with Neurologic Injury. *Neurocritical Care*, 2026. Co-author.
   [PMID 42151721](https://pubmed.ncbi.nlm.nih.gov/42151721/); [DOI 10.1007/s12028-026-02531-1](https://doi.org/10.1007/s12028-026-02531-1)
5. A systematic review of 257 studies and a modified Delphi process produced 24 guiding principles for sharing and harmonizing critical care data.
   Armaignac DL, Heavner SF, Rausen M, …, **Shah N**, et al. Guiding Principles for Data Sharing and Harmonization: Results of a Systematic Review and Modified Delphi From the Society of Critical Care Medicine Data Science Campaign. *Critical Care Medicine*, 2025. Co-author.
   [PMID 39982146](https://pubmed.ncbi.nlm.nih.gov/39982146/); [DOI 10.1097/CCM.0000000000006578](https://doi.org/10.1097/CCM.0000000000006578)

### ECMO and lung physiology

1. A review arguing that swings in pulmonary blood flow and pressure during mechanical ventilation injure the lung’s small vessels, so heart-lung targets may help prevent ventilator-induced injury.
   **Shah N**, Katira BH. Role of cardiopulmonary interactions in development of ventilator-induced lung injury-Experimental evidence and clinical Implications. *Frontiers in Physiology*, 2023. First author.
   [PMID 37534365](https://pubmed.ncbi.nlm.nih.gov/37534365/); [DOI 10.3389/fphys.2023.1228476](https://doi.org/10.3389/fphys.2023.1228476)
2. A review finding that most ECMO prognostic scores rely on registry data and predict mortality, leaving a gap in tools that guide timing of cannulation.
   **Shah N**, Said AS. Extracorporeal Support Prognostication-Time to Move the Goal Posts?. *Membranes*, 2021. First author.
   [PMID 34357187](https://pubmed.ncbi.nlm.nih.gov/34357187/); [DOI 10.3390/membranes11070537](https://doi.org/10.3390/membranes11070537)

## Other peer-reviewed papers

1. Among 14 children with vasopressor-resistant shock, 10 (71%) responded to angiotensin II with a lower vasoactive score or higher blood pressure; one had peripheral ischemia.
   Dotolo N, Luecke C, Liviskie CJ, …, **Shah N**, et al. Continuous Hemodynamic Response to Angiotensin II in Critically Ill Pediatric Patients: A Single Center Cohort Study. *Journal of Pediatric Pharmacology and Therapeutics*, 2025. Co-author.
   [PMID 41112332](https://pubmed.ncbi.nlm.nih.gov/41112332/); [DOI 10.5863/JPPT-24-00121](https://doi.org/10.5863/JPPT-24-00121)
2. In a 41-child US case series, influenza-associated necrotizing encephalopathy was often fatal (27% died, mostly from herniation) and left 63% of 90-day survivors with at least moderate disability.
   Silverman A, Walsh R, Santoro JD, …, **Shah N**, et al. Influenza-Associated Acute Necrotizing Encephalopathy in US Children. *JAMA*, 2025. Co-author.
   [PMID 40736730](https://pubmed.ncbi.nlm.nih.gov/40736730/); [DOI 10.1001/jama.2025.11534](https://doi.org/10.1001/jama.2025.11534)
3. A Euro-ELSO working-group review that lists modifiable factors in the first 24 hours of pediatric ECMO that may affect brain injury and are candidates for interventional trials.
   Joram N, Thiagarajan RR, Bembea M, …, **Shah N**, et al. Can we reduce the risk of neurological injury in critically ill children on initiation of ECLS? A narrative review of potential modifiable factors. *Perfusion*, 2025. Co-author.
   [PMID 40263906](https://pubmed.ncbi.nlm.nih.gov/40263906/); [DOI 10.1177/02676591251329555](https://doi.org/10.1177/02676591251329555)
4. Across 149 children with cancer or stem-cell transplant on ECMO at 16 centers, 52-64% survived to decannulation but only 36-42% survived to hospital discharge; CPR before ECMO was linked to higher mortality.
   Mowrer MC, Lima L, Nair R, …, **Shah N**, et al. Pediatric Hematology and Oncology Patients on Extracorporeal Membrane Oxygenation: Outcomes in a Multicenter, Retrospective Cohort, 2009-2021. *Pediatric Critical Care Medicine*, 2024. Co-author.
   [PMID 39028213](https://pubmed.ncbi.nlm.nih.gov/39028213/); [DOI 10.1097/PCC.0000000000003584](https://doi.org/10.1097/PCC.0000000000003584)

## Conference papers

1. A conference paper that uses a large language model to help build a causal network of factors in pediatric ECMO.
   Mathur S, Singh R, Skinner M, …, **Shah N**, et al. LLM-Guided Causal Bayesian Network Construction for Pediatric Patients on ECMO. *AIME 2025, Lecture Notes in Computer Science*, 2025. Co-author.
   [DOI 10.1007/978-3-031-95841-0_48](https://doi.org/10.1007/978-3-031-95841-0_48)
2. Xue B, Said AS, Xu Z, …, **Shah N**, et al. Assisting clinical decisions for scarcely available treatment via disentangled latent representation. *ACM SIGKDD 2023 Proceedings*, 2023. Co-author.
   [DOI 10.1145/3580305.3599774](https://doi.org/10.1145/3580305.3599774)

## Grants and registry roles

| Grant or registry work | Role | Years |
| --- | --- | --- |
| ELSO research grant on machine learning to predict pediatric neurologic injury on ECMO | Principal Investigator | 2021 to 2023 |
| ELSO Registry Data Requests #3060 and #3081 | Principal Investigator |  |
| Children’s Health Service Package Grant | Principal Investigator | 2019 to 2020 |
| Washington University Big Ideas: COVID-19 | Co-Principal Investigator | 2020 to 2022 |
| TITRE (NCT05405426), a 22-site randomized trial of red-cell transfusion in children on ECMO: 56 pre-ECMO, 100 randomization and 79 post-decannulation organ-dysfunction (pSOFA) adjudications | Endpoint adjudicator | 2026 |

## Funded collaboration

Contributor to PELICAN (Predicting ECMO Neurological Injuries using Machine Learning), an NIH-funded R01 from the National Institute of Neurological Disorders and Stroke, based at UT Southwestern, 2023 to 2028.
