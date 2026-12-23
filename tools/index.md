---
title: "Open Clinical Teaching and AI Tools | Neel Shah, MD, MSc"
description: "Thirteen teaching tools for pediatric and adult critical care, and open-source AI plugins that check citations and numbers in a draft."
canonical: "https://neelshahmd.com/tools/"
author: "Neel Shah, MD, MSc"
date_modified: "2026-12-22T20:24:43-06:00"
---

# Open tools for bedside teaching and clinical AI

Thirteen teaching tools for pediatric and adult critical care run as single web pages. There is no install and no account, and nothing you type leaves your browser. Four open-source AI plugins are on GitHub. The teaching tools are for education and are not medical devices.

[GitHub neelshah4](https://github.com/neelshah4)

- **[Ventilator Fundamentals](https://neelshah4.github.io/neel-clinical-skills/tools/ventilator-fundamentals.html)**
  Change how stiff the lung is or how narrow the airway is, and watch pressure, flow and volume change with each breath.
- **[Pediatric AKI Risk Tool](https://neelshah4.github.io/neel-clinical-skills/tools/pediatric-aki-risk-tool.html)**
  Scores a child’s risk of severe acute kidney injury (AKI) day by day, then updates it with urine and blood markers.
  Shown with invented inputs.
- **[V-V ECMO Oxygenation Calculator](https://neelshah4.github.io/neel-clinical-skills/tools/vv-ecmo-oxygenation-calculator.html)**
  Shows how pump flow and the heart’s output set blood oxygen when a machine oxygenates blood for failing lungs.
  Shown with the tool’s own example values.

## Ten more teaching tools

Written for clinicians and trainees, so the descriptions use clinical terms.

### Breathing and the ventilator

1. **[Ventilator Advanced](https://neelshah4.github.io/neel-clinical-skills/tools/ventilator-advanced.html)**
   Patient effort against ventilator pressure, stepping PEEP down, and dead space compared with shunt.
   Adult and pediatric
2. **[Critical Asthma](https://neelshah4.github.io/neel-clinical-skills/tools/asthma-critical-care.html)**
   Drugs, noninvasive support and the ventilator in pediatric critical asthma, each number tagged with its source population.
   Pediatric
3. **[Albuterol Aerosol Delivery During HFNC](https://neelshah4.github.io/neel-clinical-skills/tools/albuterol-hfnc-delivery.html)**
   How much nebulized albuterol reaches the lung as high-flow nasal cannula (HFNC) flow rises, from studies published 2011 to 2026.
   Adult and pediatric
4. **[ARDS Inflammatory Subphenotypes](https://neelshah4.github.io/neel-clinical-skills/tools/ards-subphenotype-explorer.html)**
   Runs published hypo- and hyperinflammatory ARDS classifiers; exploratory only; reports a range when an input is missing.
   Adult and pediatric

### ECMO and circulation

1. **[The Venous Return Wars](https://neelshah4.github.io/neel-clinical-skills/tools/venous-return-wars.html)**
   A teaching essay on two views of what drives blood back to the heart, with four live models.
   General physiology
2. **[CO2 Gap and ScvO2 Interpretation](https://neelshah4.github.io/neel-clinical-skills/tools/co2-gap-scvo2-interpreter.html)**
   Tiered interpretation of PCO2 gap, Pv-aCO2/Ca-vO2 ratio, ScvO2 and lactate with a decision-path trace for trainees.

### Kidney, fluids and sodium

1. **[CRRT](https://neelshah4.github.io/neel-clinical-skills/tools/crrt-fundamentals.html)**
   Continuous dialysis (CRRT): clearance, replacement fluid, anticoagulation and fluid removal, with every number marked sourced, derived or illustrative.
   Adult and pediatric
2. **[Pediatric Dysnatremia and Diabetes Insipidus](https://neelshah4.github.io/neel-clinical-skills/tools/pediatric-dysnatremia-di.html)**
   Reads sodium, weight-indexed urine output and urine concentration into a ranked differential, then runs a vasopressin infusion.
   Pediatric

### Brain, blood and procedures

1. **[Neurocritical Care: PRx, CPPopt and MAP Challenge](https://neelshah4.github.io/neel-clinical-skills/tools/prx-cppopt-map-challenge.html)**
   Animated autoregulation waveforms, PRx vs CPP U-curve, norepinephrine/MAP challenge simulator and SIBICC protocol walkthrough.
   Adult and pediatric
2. **[ICU CBC Interpreter](https://neelshah4.github.io/neel-clinical-skills/tools/icu-cbc-interpreter.html)**
   Bedside CBC interpretation through a sepsis lens, evidence graded per finding, with nine switchable confounders.
3. **[PICU Pre-Procedure Checklist](https://neelshah4.github.io/picu-pre-procedure-checklist/)**
   A bedside checklist for six pediatric ICU procedures; it stores nothing.
   A checklist, separate from the 13 teaching tools

## AI plugins

Add-ons for Claude Code, an AI assistant made by Anthropic.

1. **[icu-clinical-consult](https://github.com/neelshah4/claude-icu-clinical-consult)**
   Four AI specialists reason separately about an ICU question and a fifth reconciles them. Decision support for licensed clinicians.
   MIT license, v1.3.1
2. **[citation-verification](https://github.com/neelshah4/claude-citation-verification)**
   Checks every paper and trial identifier in a draft against its live registry and flags any it cannot confirm.
   MIT license, v2026.11.16
3. **[fabrication-audit](https://github.com/neelshah4/claude-fabrication-audit)**
   Checks the numbers in a draft (doses, thresholds, percentages, effect sizes) before it is shared.
   MIT license, v2026.9.24
4. **[prompt-optimizer](https://github.com/neelshah4/claude-prompt-optimizer)**
   Turns a request into a structured prompt before Claude starts writing.
   MIT license, v2026.11.20
5. **[plugins](https://github.com/neelshah4/claude-plugins)**
   Installs the four plugins above.
   MIT license, v1.4.12

I also built three tools for utilization management, the review of whether a hospital stay will be paid. [Try them with invented data](https://neelshahmd.com/um-tools/)

## Tell me what a tool got wrong, or what you need

Send a correction, a teaching request or a question about an AI product. Do not send patient information.

[Send an inquiry](https://neelshahmd.com/contact/)
