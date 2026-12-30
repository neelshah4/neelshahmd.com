---
title: "What to ask for besides the AUROC"
description: "A model can rank patients well and still raise mostly false alarms. What AUPRC, calibration and positive predictive value add to one AUROC."
canonical: "https://neelshahmd.com/writing/beyond-auroc/"
author: "Neel Shah, MD, MSc"
date_modified: "2026-12-29T22:16:21-06:00"
date_published: "2026-12-29"
topics: "AUROC, AUPRC, calibration, positive predictive value, clinical prediction models, class imbalance"
terms: "https://neelshahmd.com/terms/"
---

# What to ask for besides the AUROC

For hospital leaders and clinicians reading a performance slide for a prediction model.

By [Neel Shah, MD, MSc](https://neelshahmd.com/about/) Published December 29, 2026

The opinions here are my own, not those of my employers.

## How can a score near 0.9 come with mostly false alarms?

In a 2026 study of adults at four US health systems, an updated Epic sepsis model scored 0.82 to 0.92 on the AUROC, a measure of how well a model ranks patients, where 1.0 is perfect. At the cutoff examined (the score that triggers a flag), only 13 to 26 percent of the hospital visits it flagged met the study’s definition of sepsis.[1] The rest were false alarms.

The AUROC (area under the receiver operating characteristic curve) is the chance that a model scores a randomly chosen patient who has the outcome above one who does not.[2] So ask for three more numbers at the cutoff you would use: sensitivity (the share of cases caught), how often an alert is right, and alerts per day. If the model gives percentage risks, ask whether they are accurate.

## How many alerts are right?

The share of flagged patients who have the outcome, 13 to 26 percent here, is the positive predictive value, or PPV. It holds only at the measured cutoff. To compare the systems, the researchers set each cutoff to catch 60 percent of the sepsis visits analyzed, missing 40 percent; a hospital may alert at a different score.[1]

At those PPVs, staff must check about four to eight patients per true case (1 divided by the PPV), counting each visit once. But the model rescored patients every 15 minutes. When scores above the cutoff were counted separately, one in 21 to 35 was followed by sepsis within 12 hours.[1]

A higher AUROC did not guarantee a higher PPV. The system with an AUROC of 0.92 had a PPV of 20 percent; one with 0.85 had 26 percent. Sepsis was rarer at the first: 1.8 percent of visits, against 6.4.[1]

**Figure: A model can rank patients well and still raise mostly false alarms**

In a 2026 study in JAMA Network Open, cutoffs were set to catch 60 percent of the sepsis visits analyzed, missing 40 percent. Each system had tuned the model on its own past patients. The rows count each visit once. When every score above the cutoff was counted separately, one in 21 to 35 was followed by sepsis within 12 hours.[1]

The model beat its earlier version at every system. But each system had tuned it on its own past patients, so an untuned copy may perform differently. The analysis also left out 10 to 30 percent of sepsis visits, because sepsis came before the first usable score.[1]

## Why does a rare outcome mean more false alarms?

In this invented example, one model runs in two 1,000-patient units. It flags 80 percent of patients with the outcome (its sensitivity) and stays silent for 90 percent of those without it (its specificity). Only the prevalence, the share of patients with the outcome, differs.

| Invented numbers | Unit A, 20% prevalence | Unit B, 2% prevalence |
| --- | --- | --- |
| Patients with the outcome | 200 | 20 |
| True alerts | 160 | 16 |
| Missed cases | 40 | 4 |
| False alerts | 80 | 98 |
| PPV (invented) | 160 of 240, or 67% | 16 of 114, or 14% |
| Patients checked per true case | 1.5 | About 7 |
| AUROC\* (invented) | 0.93 | 0.93 |
| AUPRC\* (invented) | 0.82 | 0.43 |

\*Assumes scores with and without the outcome form two equally wide bell curves.

The model ranks patients equally well in both. Unit B has fewer cases to find and more patients who can trigger false alerts.

Prevalence is not the only cause. The lowest PPV in the sepsis study, 13 percent, came from the system with the second-highest sepsis rate, 4.1 percent. There the model had its lowest specificity, wrongly flagging the largest share of visits without sepsis.[1]

So a PPV recalculated for your prevalence is only a rough estimate. I took the sensitivity and specificity from the system where sepsis was rarest and recalculated the PPV for the 4.1 percent system. The estimate was about 39 percent; the real PPV was 13. The authors advise hospitals to test the model on their own patients first.[1]

## What does AUPRC add when the outcome is rare?

When patients without the outcome far outnumber those with it, the classes are unbalanced. The precision-recall curve plots PPV (precision) against sensitivity (recall) at every cutoff, and the AUPRC is the area under it,[3] roughly the average PPV.

A model that scores at random has a PPV, and so an AUPRC, equal to the prevalence: 0.02 in Unit B, where 0.43 is far above chance. The AUROC’s baseline is always 0.5.[3]

A 2025 pediatric critical care article recommends AUPRC alongside the AUROC when the outcome is rare, because the curve shows the PPV available at each sensitivity.[4]

Like PPV, AUPRC moves with prevalence,[3] so do not compare AUPRCs from hospitals whose outcome rates differ. When cases are very few, small changes in the model’s results can shift it.[4]

## Experts disagree about AUPRC

Because they disagree, treat AUPRC as an optional extra, after sensitivity, PPV and alerts per day at your cutoff.

A 2015 paper on early warning scores, which did not discuss AUPRC, argued that the AUROC can mislead when deterioration is rare. It asked for sensitivity plus at least one of PPV, patients checked per case or alert rate.[2]

A 2025 guidance paper rejects that criticism and advises against AUPRC, because it mixes how well a model predicts with how useful it is, without properly weighing a missed case against a false alarm. It recommends the AUROC, a calibration plot (predicted against actual risk), a plot of predicted risks in patients with and without the outcome, and net benefit, which counts true alerts and subtracts a penalty for each false one. The guidance counts sensitivity and PPV as optional, though it calls PPV practical.[5] Sensitivity and PPV may be easier to act on, because they show what a hospital will miss and how often alerts are false, but they do not replace net benefit.

A 2024 machine-learning paper showed that AUPRC is not generally better for unbalanced classes and can favor groups where the outcome is more common. It supports AUPRC when false alarms cost much more than missed cases and fairness between groups is not at issue. When missed cases cost more, it supports the AUROC.[6]

## Are the percentages right?

Calibration asks whether predicted risks match what happens. Of 100 patients given a 20 percent risk, about 20 should have the outcome. A model built where the outcome is common may overestimate risk where it is rarer.[7] The AUROC cannot reveal this: halve every predicted risk and it is unchanged.

## What to ask a vendor or author for

Read cutoff results (item 3), calibration (item 6) and net benefit (item 7) together. Which matters most may depend on your use of the model.

1. **AUROC:** the value and its 95 percent confidence interval (the margin of uncertainty), in patients not used to train or tune the model.
2. **Patients:** ages, outcome definition and outcome rate.
3. **Cutoff:** sensitivity, specificity, PPV and negative predictive value (the share of unflagged patients without the outcome) at the alert score, measured on our own patients before alerts go live. Until then, a rough estimate: PPV recalculated for our prevalence.
4. **Timing:** hours of warning before clinicians acted, and whether results count visits or alerts.
5. **Workload:** alerts per day per 100 patients.
6. **Calibration:** a plot of predicted against observed risk, in patients like ours.
7. **Net benefit:** a decision curve, comparing the model with acting on every patient, or none, across cutoffs we would consider.
8. **AUPRC, if shown:** the prevalence, the number of cases, a 95 percent confidence interval and the full curve.

This article is general information, not medical advice. The views are my own.

## Sources

Sources last checked December 27, 2026.

1. Wong A, Currey D, Schwinne M, et al. Multicenter Prospective Validation of an Updated Proprietary Sepsis Prediction Model. JAMA Network Open; 2026;9(2):e260181. PMID 41758510. [doi.org](https://doi.org/10.1001/jamanetworkopen.2026.0181)
2. Romero-Brufau S, Huddleston JM, Escobar GJ, Liebow M. Why the C-statistic is not informative to evaluate early warning scores and what metrics to use. Critical Care; 2015;19(1):285. PMID 26268570. [doi.org](https://doi.org/10.1186/s13054-015-0999-1)
3. Saito T, Rehmsmeier M. The Precision-Recall Plot Is More Informative than the ROC Plot When Evaluating Binary Classifiers on Imbalanced Datasets. PLOS One; 2015;10(3):e0118432. PMID 25738806. [doi.org](https://doi.org/10.1371/journal.pone.0118432)
4. Martin B, Bennett TD, DeWitt PE, Russell S, Sanchez-Pinto LN. Use of the Area Under the Precision-Recall Curve to Evaluate Prediction Models of Rare Critical Illness Events. Pediatric Critical Care Medicine; 2025;26(6):e855-e859. PMID 40304543. [doi.org](https://doi.org/10.1097/PCC.0000000000003752)
5. Van Calster B, Collins GS, Vickers AJ, et al. Evaluation of performance measures in predictive artificial intelligence models to support medical decisions: overview and guidance. The Lancet Digital Health; 2025;7(12):100916. PMID 41391983. [doi.org](https://doi.org/10.1016/j.landig.2025.100916)
6. McDermott MBA, Zhang H, Hansen LH, Angelotti G, Gallifant J. A Closer Look at AUROC and AUPRC under Class Imbalance. Advances in Neural Information Processing Systems 37 (NeurIPS 2024). DOI 10.52202/079017-1400. [proceedings.neurips.cc](https://proceedings.neurips.cc/paper_files/paper/2024/hash/4df3510ad02a86d69dc32388d91606f8-Abstract-Conference.html)
7. Van Calster B, McLernon DJ, van Smeden M, Wynants L, Steyerberg EW. Calibration: the Achilles heel of predictive analytics. BMC Medicine; 2019;17(1):230. PMID 31842878. [doi.org](https://doi.org/10.1186/s12916-019-1466-7)

## Work on AI performance questions

I am open to advising children’s hospital leaders and health-AI companies on how to judge a model’s results. The [advisory page](https://neelshahmd.com/advisory/) explains the topics I cover.

[Send an inquiry](https://neelshahmd.com/contact/)
