---
title: "Open Clinical Teaching and AI Tools | Neel Shah, MD, MSc"
description: "Thirteen teaching tools for pediatric and adult critical care, and open-source AI plugins that check citations and numbers in a draft."
canonical: "https://neelshahmd.com/tools/"
author: "Neel Shah, MD, MSc"
date_modified: "2026-12-07T12:39:32-06:00"
---

# Open tools for bedside teaching and clinical AI

[GitHub neelshah4](https://github.com/neelshah4)

I build two kinds of public tools. Thirteen teaching tools for pediatric and adult critical care run as single web pages, with no install or account, and nothing typed leaves your browser. Four open-source AI plugins for Claude Code are on GitHub, with a marketplace repository that installs them. The teaching tools are for education and are not medical devices.

## Teaching tools: breathing and the ventilator

1. **[Ventilator Fundamentals](https://neelshah4.github.io/neel-clinical-skills/tools/ventilator-fundamentals.html)**
   The equation of motion made movable: pressure, flow and volume solved live as compliance and resistance change.
   Adult and pediatric
2. **[Ventilator Advanced](https://neelshah4.github.io/neel-clinical-skills/tools/ventilator-advanced.html)**
   Patient effort vs ventilator pressure, why PRVC withdraws support as effort rises, decremental PEEP trial, deadspace vs shunt.
   Adult and pediatric
3. **[Critical Asthma](https://neelshah4.github.io/neel-clinical-skills/tools/asthma-critical-care.html)**
   Drugs, noninvasive support and the ventilator in pediatric critical asthma, each number tagged with its source population.
   Pediatric
4. **[Albuterol Aerosol Delivery During HFNC](https://neelshah4.github.io/neel-clinical-skills/tools/albuterol-hfnc-delivery.html)**
   Reported inhaled/lung dose as % of nominal nebulizer dose against HFNC flow rate, from study-level values 2011-2026.
   Adult and pediatric
5. **[ARDS Inflammatory Subphenotypes](https://neelshah4.github.io/neel-clinical-skills/tools/ards-subphenotype-explorer.html)**
   Runs published hypo- and hyperinflammatory ARDS classifiers; exploratory only; reports a range when an input is missing.
   Adult and pediatric

## Teaching tools: ECMO and circulation

1. **[V-V ECMO Oxygenation Calculator](https://neelshah4.github.io/neel-clinical-skills/tools/vv-ecmo-oxygenation-calculator.html)**
   Interactive teaching model of V-V ECMO oxygenation on the Bartlett mixing model; VO2 is an input, SvO2 is solved from the Fick relation.
   Adult and pediatric
2. **[The Venous Return Wars](https://neelshah4.github.io/neel-clinical-skills/tools/venous-return-wars.html)**
   Interactive teaching essay on the Guyton versus Brengelmann venous-return dispute with four live rigs.
   General physiology
3. **[CO2 Gap and ScvO2 Interpretation](https://neelshah4.github.io/neel-clinical-skills/tools/co2-gap-scvo2-interpreter.html)**
   Tiered interpretation of PCO2 gap, Pv-aCO2/Ca-vO2 ratio, ScvO2 and lactate with a decision-path trace for trainees.

## Teaching tools: kidney, fluids and sodium

1. **[CRRT](https://neelshah4.github.io/neel-clinical-skills/tools/crrt-fundamentals.html)**
   CRRT clearance, replacement-fluid placement, anticoagulation and net ultrafiltration, every number tagged sourced, derived or illustrative.
   Adult and pediatric
2. **[Pediatric AKI Risk Tool](https://neelshah4.github.io/neel-clinical-skills/tools/pediatric-aki-risk-tool.html)**
   Renal angina index tracked daily plus a Bayesian layer moving a pretest severe-AKI rate to a posttest probability using urinary NGAL and cystatin C.
   Pediatric
3. **[Pediatric Dysnatremia and Diabetes Insipidus](https://neelshah4.github.io/neel-clinical-skills/tools/pediatric-dysnatremia-di.html)**
   Reads sodium, weight-indexed urine output and urine concentration into a ranked differential, then runs a vasopressin infusion.
   Pediatric

## Teaching tools: brain and blood

1. **[Neurocritical Care: PRx, CPPopt and MAP Challenge](https://neelshah4.github.io/neel-clinical-skills/tools/prx-cppopt-map-challenge.html)**
   Animated autoregulation waveforms, PRx vs CPP U-curve, norepinephrine/MAP challenge simulator and SIBICC protocol walkthrough.
   Adult and pediatric
2. **[ICU CBC Interpreter](https://neelshah4.github.io/neel-clinical-skills/tools/icu-cbc-interpreter.html)**
   Bedside CBC interpretation through a sepsis lens, evidence graded per finding, with nine switchable confounders.

## AI plugins

1. **[icu-clinical-consult](https://github.com/neelshah4/claude-icu-clinical-consult)**
   Multi-agent critical-care consult: four specialists reason independently, a synthesizer reconciles. Decision support for licensed clinicians.
   MIT license, v1.3.1
2. **[citation-verification](https://github.com/neelshah4/claude-citation-verification)**
   Verifies every PMID, DOI, PMC, arXiv and NCT identifier against live registries and flags any it cannot confirm.
   MIT license, v2026.11.16
3. **[fabrication-audit](https://github.com/neelshah4/claude-fabrication-audit)**
   Verifies the checkable numbers in a draft (doses, thresholds, percentages, effect sizes) before it ships.
   MIT license, v2026.9.24
4. **[prompt-optimizer](https://github.com/neelshah4/claude-prompt-optimizer)**
   Turns a request into a structured prompt block before Claude produces content; ships enforcement hooks.
   MIT license, v2026.11.20
5. **[plugins](https://github.com/neelshah4/claude-plugins)**
   Claude Code plugin marketplace for academic and clinical work (installs the four plugins above).
   MIT license, v1.4.12

## [PICU Pre-Procedure Checklist](https://neelshah4.github.io/picu-pre-procedure-checklist/)

A bedside checklist for six pediatric ICU procedures; it stores nothing.
