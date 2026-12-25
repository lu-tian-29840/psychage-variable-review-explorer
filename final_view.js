/* Final-decision views for the existing local explorer. */
(() => {
  'use strict';
  // Decision 3b: reader metadata for the eighteen remaining supplied numerical
  // measures. Source values, source inventories and other pages are untouched.
  const suppliedNumericalReview = {
    'core:017': {
      variable: 'r12prpcnt', missing: 41, eligible: null, ineligible: null,
      range: 'whole-number plan count', meaning: 'The number of private health-insurance plans the respondent has, excluding long-term-care insurance.',
      randRule: 'RAND supplies the number of private health-insurance plans, excluding long-term-care insurance. Zero means no private plans.',
      preparation: 'Keep the supplied RAND plan count, including zero for no private plans, and its recorded check flags.',
      handling: '',
      checks: 'on023', section: 'Section N: Health Services and Insurance',
    },
    'core:020': {
      variable: 'r12doctim', missing: 523, eligible: null, ineligible: null,
      range: 'whole-number visit count', meaning: 'The number of doctor visits during the previous two years.',
      randRule: 'RAND prepares the visit count from on147 and the routed follow-up questions on148–on151. Zero means no visits. When an exact count is unavailable, RAND can retain a reported visit range in a missing-value code. R12DOCTOR and R12DOCTIM have no documented age use in construction, question routing or imputation.',
      preparation: 'Keep the supplied RAND visit count and recorded check flags. Preserve reported ranges when the exact count is missing.',
      handling: '',
      checks: 'on147; on148; on149; on150; on151; r12doctor', section: 'Section N: Health Services and Insurance',
    },
    'core:025': {
      variable: 'r12beq100', missing: 251, eligible: 186, ineligible: 65,
      range: 'probability, 0–100', meaning: 'The respondent’s estimated chance of leaving an inheritance of at least $100,000.',
      randRule: 'RAND supplies a probability from 0 to 100, including zeros established by its screening rules. Zero means no chance of leaving an inheritance at this threshold.',
      preparation: 'Keep the supplied RAND probability and its established zeros and check flags.',
      handling: 'Of the 186 eligible missing probabilities, 41 qualify directly and 145 require the missing op005 probability to be imputed first. Impute r12beq100 between 0 and op005. Keep the other 65 values NA with their reasons.',
      checks: 'op006; op005; op009; r12beq10k; r12ans3pq', section: 'Section P: Expectations',
    },
  };
  [
    ['core:042', 'r12pmbmi', 989, 'kg/m²; positive values', 'Body mass index based on measured height and weight.', 'RAND supplies measured body mass index in kg/m², using measured height and weight. Valid BMI values must be positive.', 'oi834; oi841; opmelig; oi800; oi802; oi980; oi982; oi831; oi838; oi832m1; oi839m1; oc139; r12pmhght; r12pmwght'],
    ['core:045', 'r12puff', 713, 'litres/minute', 'Airflow measured during the breathing test.', 'RAND takes the maximum valid peak-flow result across the recorded trials, in litres per minute.', 'oi807; oi808; oi809; opmelig; oi800; oi802; oi964; oi804; oi805m1; oi805m2; oi805m3; oi805m4; oi805m5'],
    ['core:046', 'r12grp', 841, 'kilograms', 'Hand-grip strength measured during the physical examination.', 'RAND takes the maximum valid grip-strength result across hands and trials, in kilograms.', 'oi816; oi851; oi852; oi853; opmelig; oi800; oi802; oi966; oi967; oi968; oi812; oi813m1; oi813m2; oi813m3; oi813m4'],
    ['core:047', 'r12bpsys', 750, 'mmHg', 'The upper number in the respondent’s measured blood pressure.', 'RAND averages systolic readings 2 and 3 when all three readings are valid; otherwise it averages the available valid readings. Values are in mmHg.', 'oi859; oi864; oi869; opmelig; oi800; oi802; oi662; oi663; oi961; oi854; oi855m1; oi855m2; oi855m3; oi855m4; oi855m5'],
    ['core:048', 'r12bpdia', 750, 'mmHg', 'The lower number in the respondent’s measured blood pressure.', 'RAND averages diastolic readings 2 and 3 when all three readings are valid; otherwise it averages the available valid readings. Values are in mmHg.', 'oi860; oi865; oi870; opmelig; oi800; oi802; oi662; oi663; oi961; oi854; oi855m1; oi855m2; oi855m3; oi855m4; oi855m5'],
    ['core:049', 'r12bppuls', 749, 'beats/minute', 'The respondent’s measured heart rate.', 'RAND averages all valid pulse readings, in beats per minute.', 'oi861; oi866; oi871; opmelig; oi800; oi802; oi662; oi663; oi961; oi854; oi855m1; oi855m2; oi855m3; oi855m4; oi855m5'],
  ].forEach(([id, variable, missing, range, meaning, randRule, checks]) => {
    suppliedNumericalReview[id] = { variable, missing, eligible: 0, ineligible: missing,
      range, meaning, randRule, checks, physical: true, section: 'Section I: Physical Measures',
      preparation: 'Keep the supplied RAND measurement and observed-value check flags. Missing or unusable measurements remain NA with their recorded reasons.',
      handling: `All ${missing.toLocaleString('en-US')} missing measurements remain NA; none are eligible for later imputation. Preserve the reasons, including eligibility, consent, safety, health, skipped tests, equipment or location problems, and other missing information. An unperformed test does not receive a zero value.`,
    };
  });
  [
    ['lb:001', 'r12lbsatwlf', 69, '1–7', 'life satisfaction', 'RAND averages the five valid agreement answers; the score is missing when more than two answers are missing.'],
    ['lb:017', 'r12lbneur', 98, '1–4', 'neuroticism', 'RAND reverses Moody, Worrying and Nervous, keeps Calm as coded, and averages the valid answers. The score is missing when more than two of the four answers are missing.'],
    ['lb:018', 'r12lbext', 92, '1–4', 'extraversion', 'RAND reverses the five item codes and averages the valid answers. The score is missing when more than two answers are missing.'],
    ['lb:019', 'r12lbopen', 133, '1–4', 'openness', 'RAND documents reversing the seven item codes and averaging the valid answers, with a more-than-two-missing cutoff. Use the delivered openness score, including the 26 scores based on four of seven answers.'],
    ['lb:020', 'r12lbagr', 97, '1–4', 'agreeableness', 'RAND reverses the five item codes and averages the valid answers. The score is missing when more than two answers are missing.'],
    ['lb:021', 'r12lbcon10', 111, '1–4', 'conscientiousness', 'The supplied RAND score reverses Impulsive, while RAND’s written scoring instructions leave that item as recorded. Use the delivered r12lbcon10 score without applying another reversal or rebuilding it from the original answers.'],
    ['lb:022', 'r12lblonely11', 79, '1–3', 'loneliness', 'RAND reverses the Lacking companionship, Feeling left out, Feeling isolated and Feeling alone items, keeps the other seven item codes, and averages the valid answers. The score is missing when more than five of the eleven answers are missing.'],
    ['lb:023', 'r12lbposaffect', 92, '1–5', 'positive affect', 'RAND reverses the thirteen item codes and averages the valid answers. The score is missing when more than six answers are missing.'],
    ['lb:024', 'r12lbnegaffect', 82, '1–5', 'negative affect', 'RAND reverses the twelve item codes and averages the valid answers. The score is missing when more than six answers are missing.'],
  ].forEach(([id, variable, missing, range, construct, randRule]) => {
    suppliedNumericalReview[id] = { variable, missing, eligible: missing, ineligible: 0,
      range: `score, ${range}`, meaning: `The respondent’s ${construct}. Higher scores mean greater ${construct}.`,
      randRule, score: true, bounds: range, section: 'Section LB: Leave-Behind',
      checks: 'r12lbcomp; r12lbelig',
      preparation: `Keep the supplied RAND score on its ${range} scale, including available scores based on partial answers. Keep recorded check flags.`,
      handling: `All ${missing} missing final scores are eligible for later imputation within ${range}. Impute the missing supplied score itself. Keep available scores unchanged, including scores based on partial answers; do not fill the original items first and recalculate.`,
    };
  });
  suppliedNumericalReview['lb:019'].reviewNote = 'The delivered openness scores include 26 based on four of seven answers. This differs from the documented cutoff; retain those supplied scores as available.';
  suppliedNumericalReview['lb:021'].reviewNote = 'The supplied conscientiousness score reverses Impulsive, although RAND’s written instructions do not. Retain the supplied score without an additional reversal.';
  // BEGIN remaining numerical reader wording
  const retainedRawNumericalReview = {
  "core:036": {
    "unit": "dollars",
    "section": "Section Q: Assets and Income",
    "meaning": "The household’s total vehicle value after subtracting money still owed.",
    "preparation": "Use the reported OQ371 dollar amount as r12q371. Higher values mean greater vehicle value after debt; no reversal is needed. Keep reported zeros and ranges. Use the raw answer because RAND’s alternative, H12WTRAN, uses age in imputation. Treat the documented don’t-know and refused amount codes as NA, preserving their meanings.",
    "missingDetails": "The missing amounts include 1,062 no-vehicle skips and 845 other missing answers.",
    "checks": [
      [
        "OQ370",
        "whether the household owns vehicles; 1=Yes, 5=No; leased vehicles are excluded"
      ],
      [
        "OQ371",
        "total vehicle value after subtracting debt"
      ],
      [
        "OQ372; OQ373; OQ374",
        "lower bound, upper bound and result of the follow-up range questions"
      ],
      [
        "OX007_R; R12FINR",
        "household financial-respondent and shared-report checks"
      ]
    ],
    "flags": "Preserve the 1,668 household-report flags; a flag alone does not establish an error.",
    "variable": "r12q371",
    "title": "Household vehicle value",
    "valueLabel": "Total household vehicle value after debt (US dollars)",
    "source": "OQ371",
    "available": 5157,
    "missing": 1907,
    "eligible": 0,
    "ineligible": 1907,
    "responseMeaning": "Household vehicle value net of debt, in dollars; recorded zero is valid. 9999998=unknown/not ascertained; 9999999=refused."
  },
  "core:053": {
    "unit": "dollars",
    "section": "Section H: Housing",
    "meaning": "The reported present value of the household’s standard or farm home.",
    "preparation": "Use the reported OH020 dollar amount as r12h020. Higher values mean greater home value; no reversal is needed. Keep reported zeros and ranges. Keep OH016 mobile-home values separate. Use the raw answer because RAND’s alternative, H12WHOUS, uses age in imputation. Treat the documented don’t-know and refused amount codes as NA, preserving their meanings.",
    "missingDetails": "The missing amounts include 1,633 without a qualifying owned home, 305 on the separate mobile-home branch and 647 other missing answers.",
    "checks": [
      [
        "OH001; OH002",
        "farm/ranch status and type of home"
      ],
      [
        "OH004; OH008; OH011; OH014",
        "home, farm, mobile-home and site ownership"
      ],
      [
        "OH016",
        "mobile-home value; not combined with OH020"
      ],
      [
        "OH020",
        "present value of the standard or farm home"
      ],
      [
        "OH021; OH022; OH023",
        "lower bound, upper bound and result of the value range questions"
      ],
      [
        "OX007_R; R12FINR",
        "household financial-respondent and shared-report checks"
      ],
      [
        "OA028",
        "nursing-home residence"
      ]
    ],
    "flags": "Preserve the 1,516 household-report flags; a flag alone does not establish an error.",
    "variable": "r12h020",
    "title": "Primary-home value",
    "valueLabel": "Present value of the standard or farm home (US dollars)",
    "source": "OH020",
    "available": 4479,
    "missing": 2585,
    "eligible": 0,
    "ineligible": 2585,
    "responseMeaning": "Standard-home/farm home value, dollars; zero is a valid reported amount. 9999998=unknown/not ascertained; 9999999=refused."
  },
  "core:057": {
    "unit": "probability, 0–100",
    "section": "Section P: Expectations",
    "meaning": "The respondent’s estimated chance of working for pay at some time in the future.",
    "preparation": "Use the reported OP016 probability as r12p016. Keep values from 0 to 100; 0 means no chance and 100 means certain. Higher values mean a greater chance of future work; no reversal is needed. Keep current-worker and probability-screen skips NA. Keep 998 (don’t know/not ascertained) and 999 (refused) as NA with their reasons.",
    "missingDetails": "",
    "checks": [
      [
        "OP016",
        "chance of future paid work, asked of people not currently working"
      ],
      [
        "OJ020; R12WORK",
        "current paid work and RAND work status"
      ],
      [
        "OP009",
        "whether the interview continued with probability questions"
      ],
      [
        "OA009",
        "self or proxy interview"
      ]
    ],
    "flags": "",
    "variable": "r12p016",
    "title": "Likelihood of working for pay",
    "valueLabel": "Chance of working for pay in the future (0–100%)",
    "source": "OP016",
    "available": 4500,
    "missing": 2564,
    "eligible": null,
    "ineligible": null,
    "responseMeaning": "Probability of future paid work, 0–100; asked of people not currently working. 998=unknown/not ascertained; 999=refused."
  },
  "core:073": {
    "unit": "dollars",
    "section": "Section H: Housing",
    "meaning": "Real-estate taxes on the household’s home in the previous calendar year.",
    "preparation": "Use the reported OH075 dollar amount as r12h075. Higher values mean higher real-estate taxes; no reversal is needed. Keep reported zeros and ranges. Keep nonowner skips NA and preserve household-report checks. Treat the documented don’t-know and refused amount codes as NA, preserving their meanings.",
    "missingDetails": "The missing amounts include 1,633 without a qualifying owned home or site and 872 other missing answers.",
    "checks": [
      [
        "OH075",
        "real-estate taxes in the previous calendar year"
      ],
      [
        "OH001; OH002",
        "farm/ranch status and type of home"
      ],
      [
        "OH004; OH008; OH014",
        "home, farm, mobile-home and site ownership"
      ],
      [
        "OH076; OH077; OH078",
        "lower bound, upper bound and result of the tax range questions"
      ],
      [
        "OA028; OA070",
        "nursing-home residence and whether a residence is retained outside the facility"
      ],
      [
        "OX007_R; R12FINR",
        "household financial-respondent and shared-report checks"
      ]
    ],
    "flags": "Preserve the 1,522 household-report flags; a flag alone does not establish an error.",
    "variable": "r12h075",
    "title": "Real-estate taxes",
    "valueLabel": "Home real-estate taxes in the previous calendar year (US dollars)",
    "source": "OH075",
    "available": 4559,
    "missing": 2505,
    "eligible": 0,
    "ineligible": 2505,
    "responseMeaning": "Real-estate taxes on the home in the last calendar year, dollars; recorded zero is valid. 999998=unknown/not ascertained; 999999=refused."
  },
  "core:078": {
    "unit": "dollars",
    "section": "Section N: Health Services and Insurance",
    "meaning": "Dental spending paid by the respondent since the previous interview, or during the last two years.",
    "preparation": "Use the reported ON168 dollar amount as r12n168. Higher values mean greater dental spending paid out of pocket; no reversal is needed. Keep reported zeros and bounds. Do not replace skipped amounts with zero, a range midpoint or an amount inferred from matching bounds. Treat the documented don’t-know and refused amount codes as NA, preserving their meanings.",
    "missingDetails": "",
    "checks": [
      [
        "ON168",
        "reported dental out-of-pocket amount"
      ],
      [
        "ON164",
        "dental visits; 1=Yes, 5=No"
      ],
      [
        "ON433_5; ON434_5; ON435_5",
        "whether insurance paid any, all or more than half of the dental costs"
      ],
      [
        "ON169; ON170; ON171",
        "lower bound, upper bound and result of the amount range questions"
      ]
    ],
    "flags": "",
    "variable": "r12n168",
    "title": "Dental out-of-pocket amount",
    "valueLabel": "Dental costs paid out of pocket since the previous interview or in the last two years (US dollars)",
    "source": "ON168",
    "available": 3592,
    "missing": 3472,
    "eligible": null,
    "ineligible": null,
    "responseMeaning": "Dental out-of-pocket dollars over the reference period. 99998=unknown/not ascertained; 99999=refused."
  },
  "core:080": {
    "unit": "dollars per month",
    "section": "Section N: Health Services and Insurance",
    "meaning": "Average monthly prescription spending paid by the respondent.",
    "preparation": "Use the reported ON180 monthly dollar amount as r12n180. Higher values mean greater prescription spending paid out of pocket; no reversal is needed. Keep reported zeros and bounds. Do not replace skipped amounts with zero, a range midpoint or an amount inferred from matching bounds. Treat the documented don’t-know and refused amount codes as NA, preserving their meanings.",
    "missingDetails": "The 416 eligible cases used prescriptions and were not fully covered by insurance; their amounts are missing. Keep the other 2,532 NA: 1,176 no-use skips, 1,213 fully covered skips, 115 with matching range bounds and 28 with unclear use or payment information. Imputation must respect the recorded amount bounds.",
    "checks": [
      [
        "ON180",
        "average monthly prescription out-of-pocket amount"
      ],
      [
        "ON175; ON472",
        "regular prescription use and confirmation of known medication use; ON175: 1=Yes, 5=No, 7=Medications known; ON472=1 means Continue"
      ],
      [
        "ON433_6; ON434_6; ON435_6",
        "whether insurance paid any, all or more than half of the prescription costs"
      ],
      [
        "ON181; ON182; ON183",
        "lower bound, upper bound and result of the amount range questions"
      ]
    ],
    "flags": "Keep the 18 flags for observed costs with unclear use or payment information; preserve the observed amounts.",
    "variable": "r12n180",
    "title": "Monthly prescription out-of-pocket amount",
    "valueLabel": "Average prescription costs paid out of pocket per month (US dollars)",
    "source": "ON180",
    "available": 4116,
    "missing": 2948,
    "eligible": 416,
    "ineligible": 2532,
    "responseMeaning": "Average monthly prescription out-of-pocket dollars. 9998=unknown/not ascertained; 9999=refused."
  },
  "core:081": {
    "unit": "calendar year",
    "section": "Section N: Health Services and Insurance",
    "meaning": "The year coverage began under the first reported private health-insurance plan.",
    "preparation": "Use the valid ON282_1 calendar year as r12n282_1; the documented range is 1939–2014. A higher year means coverage began more recently; no reversal is needed. Treat 1900 as invalid. No private plan is not year zero. Keep 9998 (don’t know/not ascertained) and 9999 (refused) as NA with their reasons.",
    "missingDetails": "The 279 eligible cases have a first private plan but no valid start year. Keep 3,171 no-plan skips and 41 cases with unclear plan information NA. Impute eligible years within 1939–2014.",
    "checks": [
      [
        "ON282_1",
        "coverage start year for the first private plan"
      ],
      [
        "ON023",
        "number of private health-insurance plans"
      ],
      [
        "ON298_1; ON280_1",
        "first-plan index and identity"
      ],
      [
        "ON281_1",
        "coverage start month"
      ]
    ],
    "flags": "",
    "variable": "r12n282_1",
    "title": "Private health plan start year",
    "valueLabel": "Year coverage began under the first private health-insurance plan",
    "source": "ON282_1",
    "available": 3573,
    "missing": 3491,
    "eligible": 279,
    "ineligible": 3212,
    "responseMeaning": "Calendar year coverage started for the first reported private plan; documented values 1939–2014. 1900=invalid; 9998=unknown/not ascertained; 9999=refused."
  },
  "core:097": {
    "unit": "days, 0–31",
    "section": "Section C: Physical Health",
    "meaning": "Days spent in bed for more than half the day because of illness or injury during the last month, excluding hospital and nursing-home stays.",
    "preparation": "Use the reported OC229 count as r12c229. Keep whole numbers from 0 to 31, including zero for no days. Higher values mean more days in bed; no reversal is needed. Preserve nursing-home skips and recorded missing-value reasons. Keep 98 (don’t know/not ascertained) and 99 (refused) as NA with their reasons.",
    "missingDetails": "All 18 respondents are confirmed not to be in a nursing home.",
    "checks": [
      [
        "OC229",
        "days in bed because of illness or injury during the last month"
      ],
      [
        "OA028; R12NURSHM",
        "nursing-home residence and whether the question applies"
      ]
    ],
    "flags": "",
    "variable": "r12c229",
    "title": "Days in bed",
    "valueLabel": "Days in bed because of illness or injury during the last month (0–31)",
    "source": "OC229",
    "available": 7046,
    "missing": 18,
    "eligible": 18,
    "ineligible": 0,
    "responseMeaning": "Days in bed because of illness/injury in the last month, 0–31. 98=unknown/not ascertained; 99=refused."
  },
  "core:111": {
    "unit": "probability, 0–100",
    "section": "Section P: Expectations",
    "meaning": "The respondent’s estimated chance of spending more than $1,500 out of pocket on medical care during the coming year.",
    "preparation": "Use the reported OP175 probability as r12p175. Keep values from 0 to 100; 0 means no chance and 100 means certain. Higher values mean a greater chance of exceeding $1,500; no reversal is needed. Keep probability-screen skips NA. Keep 998 (don’t know/not ascertained) and 999 (refused) as NA with their reasons.",
    "missingDetails": "",
    "checks": [
      [
        "OP175",
        "chance of spending more than $1,500 out of pocket next year"
      ],
      [
        "OP009; R12ANS3PQ",
        "whether the interview continued with probability questions"
      ]
    ],
    "flags": "",
    "variable": "r12p175",
    "title": "Probability of paying a $1,500 medical expense",
    "valueLabel": "Chance of spending over $1,500 out of pocket on medical care next year (0–100%)",
    "source": "OP175",
    "available": 6846,
    "missing": 218,
    "eligible": null,
    "ineligible": null,
    "responseMeaning": "Probability of spending more than $1,500 out of pocket next year, 0–100. 998=unknown/not ascertained; 999=refused."
  },
  "core:112": {
    "unit": "probability, 0–100",
    "section": "Section P: Expectations",
    "meaning": "The respondent’s estimated chance of spending more than $3,000 out of pocket on medical care during the coming year.",
    "preparation": "Use the reported OP177 probability as r12p177. Keep values from 0 to 100; 0 means no chance and 100 means certain. Higher values mean a greater chance of exceeding $3,000; no reversal is needed. Preserve earlier threshold answers and keep skipped follow-ups NA. Keep 998 (don’t know/not ascertained) and 999 (refused) as NA with their reasons.",
    "missingDetails": "",
    "checks": [
      [
        "OP177",
        "chance of spending more than $3,000 out of pocket next year"
      ],
      [
        "OP175; OP176",
        "earlier expense probabilities at $1,500 and $500"
      ],
      [
        "OP009",
        "whether the interview continued with probability questions"
      ]
    ],
    "flags": "",
    "variable": "r12p177",
    "title": "Probability of paying a $3,000 medical expense",
    "valueLabel": "Chance of spending over $3,000 out of pocket on medical care next year (0–100%)",
    "source": "OP177",
    "available": 5477,
    "missing": 1587,
    "eligible": null,
    "ineligible": null,
    "responseMeaning": "Probability of spending more than $3,000 out of pocket next year, 0–100. 998=unknown/not ascertained; 999=refused."
  },
  "core:113": {
    "unit": "probability, 0–100",
    "section": "Section P: Expectations",
    "meaning": "The respondent’s estimated chance of spending more than $8,000 out of pocket on medical care during the coming year.",
    "preparation": "Use the reported OP178 probability as r12p178. Keep values from 0 to 100; 0 means no chance and 100 means certain. Higher values mean a greater chance of exceeding $8,000; no reversal is needed. Preserve earlier threshold answers and keep skipped follow-ups NA. Keep 998 (don’t know/not ascertained) and 999 (refused) as NA with their reasons.",
    "missingDetails": "",
    "checks": [
      [
        "OP178",
        "chance of spending more than $8,000 out of pocket next year"
      ],
      [
        "OP175; OP177",
        "earlier expense probabilities at $1,500 and $3,000"
      ],
      [
        "OP009",
        "whether the interview continued with probability questions"
      ]
    ],
    "flags": "",
    "variable": "r12p178",
    "title": "Probability of paying an $8,000 medical expense",
    "valueLabel": "Chance of spending over $8,000 out of pocket on medical care next year (0–100%)",
    "source": "OP178",
    "available": 4600,
    "missing": 2464,
    "eligible": null,
    "ineligible": null,
    "responseMeaning": "Probability of spending more than $8,000 out of pocket next year, 0–100. 998=unknown/not ascertained; 999=refused."
  },
  "core:114": {
    "unit": "probability, 0–100",
    "section": "Section P: Expectations",
    "meaning": "The respondent’s estimated chance that Congress will make Medicare less generous during the next ten years.",
    "preparation": "Use the reported OP183 probability as r12p183. Keep values from 0 to 100; 0 means no chance and 100 means certain. Higher values mean a greater chance of Medicare becoming less generous; no reversal is needed. The question concerns Medicare, despite the source variable’s Social Security label. Keep 998 (don’t know/not ascertained) and 999 (refused) as NA with their reasons.",
    "missingDetails": "",
    "checks": [
      [
        "OP183",
        "chance of Congress making Medicare less generous during the next ten years"
      ],
      [
        "OP009; R12ANS3PQ",
        "whether the interview continued with probability questions"
      ]
    ],
    "flags": "",
    "variable": "r12p183",
    "title": "Probability Medicare becomes less generous",
    "valueLabel": "Chance of Medicare becoming less generous within ten years (0–100%)",
    "source": "OP183",
    "available": 6807,
    "missing": 257,
    "eligible": null,
    "ineligible": null,
    "responseMeaning": "Probability that Congress will make Medicare less generous over the next 10 years, 0–100. 998=unknown/not ascertained; 999=refused."
  }
};
  // END remaining numerical reader wording
  // BEGIN remaining categorical reader wording
  const remainingCategoricalReviews = {
  "core:028": {
    "variable": "r12q147",
    "title": "Owns a business or farm",
    "source": "OQ147",
    "section": "Section Q: Assets and Income",
    "preparation": "Use OQ147 as r12q147. Use the reported household category. Use a shared household answer only when reports agree. A blank does not mean No. Use the raw answer because RAND’s alternative, H12WOBSNS, uses age in imputation.",
    "categoryNote": "For value 2, the respondent said Yes and volunteered that they had more than one business or farm.",
    "responseMeaning": "1=Yes; 2=[vol] yes, more than one; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "2",
        "[vol] yes, more than one"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "[vol] yes, more than one",
      "No"
    ],
    "allowed": [
      "Yes",
      "[vol] yes, more than one",
      "No"
    ],
    "allowedNote": "Impute only among the 3 recorded categories.",
    "available": 6975,
    "missing": 89,
    "eligible": 36,
    "ineligible": 53,
    "missingDetails": "53 blank household answers without a confirmed shared report; 36 unknown or refused household answers.",
    "flags": "",
    "checks": [
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ],
      [
        "OA028",
        "whether the respondent lives in a nursing home"
      ]
    ],
    "rule": "household"
  },
  "core:029": {
    "variable": "r12q162",
    "title": "Current IRA or Keogh account",
    "source": "OQ162",
    "section": "Section Q: Assets and Income",
    "preparation": "Use OQ162 as r12q162. Use the reported household category. Use a shared household answer only when reports agree. A blank does not mean No. Use the raw answer because RAND’s alternative, H12WOIRA, uses age in imputation.",
    "categoryNote": "For value 2, the respondent volunteered that they previously had accounts but have none now.",
    "responseMeaning": "1=Yes; 2=[vol] previously had accounts, not now; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "2",
        "[vol] previously had accounts, not now"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "[vol] previously had accounts, not now",
      "No"
    ],
    "allowed": [
      "Yes",
      "[vol] previously had accounts, not now",
      "No"
    ],
    "allowedNote": "Impute only among the 3 recorded categories.",
    "available": 6884,
    "missing": 180,
    "eligible": 127,
    "ineligible": 53,
    "missingDetails": "127 unknown or refused household answers; 53 blank household answers without a confirmed shared report.",
    "flags": "",
    "checks": [
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ],
      [
        "OA028",
        "whether the respondent lives in a nursing home"
      ]
    ],
    "rule": "household"
  },
  "core:030": {
    "variable": "r12q316",
    "title": "Owns stocks or stock mutual funds",
    "source": "OQ316",
    "section": "Section Q: Assets and Income",
    "preparation": "Use OQ316 as r12q316. Use the reported household category. Use a shared household answer only when reports agree. A blank does not mean No. Use the raw answer because RAND’s alternative, H12WOSTCK, uses age in imputation.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": 6857,
    "missing": 207,
    "eligible": 154,
    "ineligible": 53,
    "missingDetails": "154 unknown or refused household answers; 53 blank household answers without a confirmed shared report.",
    "flags": "",
    "checks": [
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ],
      [
        "OA028",
        "whether the respondent lives in a nursing home"
      ]
    ],
    "rule": "household"
  },
  "core:031": {
    "variable": "r12q330",
    "title": "Owns bonds or bond funds",
    "source": "OQ330",
    "section": "Section Q: Assets and Income",
    "preparation": "Use OQ330 as r12q330. Use the reported household category. Use a shared household answer only when reports agree. A blank does not mean No. Use the raw answer because RAND’s alternative, H12WOBOND, uses age in imputation.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": 6885,
    "missing": 179,
    "eligible": 126,
    "ineligible": 53,
    "missingDetails": "126 unknown or refused household answers; 53 blank household answers without a confirmed shared report.",
    "flags": "",
    "checks": [
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ],
      [
        "OA028",
        "whether the respondent lives in a nursing home"
      ]
    ],
    "rule": "household"
  },
  "core:032": {
    "variable": "r12q344",
    "title": "Checking, savings or money-market account",
    "source": "OQ344",
    "section": "Section Q: Assets and Income",
    "preparation": "Use OQ344 as r12q344. Use the reported household category. Use a shared household answer only when reports agree. A blank does not mean No. Use the raw answer because RAND’s alternative, H12WOCHCK, uses age in imputation.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": 6919,
    "missing": 145,
    "eligible": 92,
    "ineligible": 53,
    "missingDetails": "92 unknown or refused household answers; 53 blank household answers without a confirmed shared report.",
    "flags": "",
    "checks": [
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ],
      [
        "OA028",
        "whether the respondent lives in a nursing home"
      ]
    ],
    "rule": "household"
  },
  "core:034": {
    "variable": "r12q356",
    "title": "Owns CDs, government savings bonds or Treasury bills",
    "source": "OQ356",
    "section": "Section Q: Assets and Income",
    "preparation": "Use OQ356 as r12q356. Use the reported household category. Use a shared household answer only when reports agree. A blank does not mean No. Use the raw answer because RAND’s alternative, H12WOCD, uses age in imputation.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": 6855,
    "missing": 209,
    "eligible": 156,
    "ineligible": 53,
    "missingDetails": "156 unknown or refused household answers; 53 blank household answers without a confirmed shared report.",
    "flags": "",
    "checks": [
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ],
      [
        "OA028",
        "whether the respondent lives in a nursing home"
      ]
    ],
    "rule": "household"
  },
  "core:035": {
    "variable": "r12q370",
    "title": "Owns a vehicle or other transportation asset",
    "source": "OQ370",
    "section": "Section Q: Assets and Income",
    "preparation": "Use OQ370 as r12q370. Use the reported household category. Use a shared household answer only when reports agree. A blank does not mean No. Use the raw answer because RAND’s alternative, H12WOTRAN, uses age in imputation.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": 6987,
    "missing": 77,
    "eligible": 24,
    "ineligible": 53,
    "missingDetails": "53 blank household answers without a confirmed shared report; 24 unknown or refused household answers.",
    "flags": "",
    "checks": [
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ],
      [
        "OA028",
        "whether the respondent lives in a nursing home"
      ]
    ],
    "rule": "household"
  },
  "core:037": {
    "variable": "r12q375",
    "title": "Other savings or assets",
    "source": "OQ375",
    "section": "Section Q: Assets and Income",
    "preparation": "Use OQ375 as r12q375. Use the reported household category. Use a shared household answer only when reports agree. A blank does not mean No. Use the raw answer because RAND’s alternative, H12WOOTHR, uses age in imputation.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": 6871,
    "missing": 193,
    "eligible": 140,
    "ineligible": 53,
    "missingDetails": "140 unknown or refused household answers; 53 blank household answers without a confirmed shared report.",
    "flags": "",
    "checks": [
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ],
      [
        "OA028",
        "whether the respondent lives in a nursing home"
      ]
    ],
    "rule": "household"
  },
  "core:038": {
    "variable": "r12q477",
    "title": "Other debts",
    "source": "OQ477",
    "section": "Section Q: Assets and Income",
    "preparation": "Use OQ477 as r12q477. Use the reported household category. Use a shared household answer only when reports agree. A blank does not mean No. Use the raw answer because RAND’s alternative, H12WODEBT, uses age in imputation.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": 6940,
    "missing": 124,
    "eligible": 71,
    "ineligible": 53,
    "missingDetails": "71 unknown or refused household answers; 53 blank household answers without a confirmed shared report.",
    "flags": "",
    "checks": [
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ],
      [
        "OA028",
        "whether the respondent lives in a nursing home"
      ]
    ],
    "rule": "household"
  },
  "core:054": {
    "variable": "r12h151",
    "title": "Owns a second home or timeshare",
    "source": "OH151",
    "section": "Section H: Housing",
    "preparation": "Use OH151 as r12h151. Use the reported household category; keep the source wording. Use the raw answer because RAND’s alternative, H12WOHOUB, uses age in imputation.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": 7002,
    "missing": 62,
    "eligible": 14,
    "ineligible": 48,
    "missingDetails": "14 unknown or refused household answers; 48 blank household answers without a confirmed shared report.",
    "flags": "",
    "checks": [
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ],
      [
        "OA028",
        "whether the respondent lives in a nursing home"
      ],
      [
        "OA070",
        "whether a nursing-home resident still owns or rents another residence"
      ]
    ],
    "rule": "household"
  },
  "core:056": {
    "variable": "r12j022",
    "title": "Survey-assigned employment-transition group",
    "source": "OJ022",
    "section": "Section J: Employment and Pension",
    "preparation": "Use OJ022 as r12j022. Name the assigned groups; do not treat them as a current self-employment Yes/No question. This group is assigned from OJ020, OJ021, OZ136 and employment history; do not replace it with a self-employment Yes/No answer.",
    "categoryNote": "",
    "responseMeaning": "1=Works for someone else; employed in the previous wave; 2=No longer works for someone else; employed in the previous wave; 3=No longer self-employed; self-employed in the previous wave; 4=Other employment history; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Works for someone else; employed in the previous wave"
      ],
      [
        "2",
        "No longer works for someone else; employed in the previous wave"
      ],
      [
        "3",
        "No longer self-employed; self-employed in the previous wave"
      ],
      [
        "4",
        "Other employment history"
      ]
    ],
    "levels": [
      "Works for someone else; employed in the previous wave",
      "No longer works for someone else; employed in the previous wave",
      "No longer self-employed; self-employed in the previous wave",
      "Other employment history"
    ],
    "allowed": [
      "Works for someone else; employed in the previous wave",
      "No longer works for someone else; employed in the previous wave",
      "No longer self-employed; self-employed in the previous wave",
      "Other employment history"
    ],
    "allowedNote": "",
    "available": null,
    "missing": null,
    "eligible": null,
    "ineligible": null,
    "missingDetails": "",
    "flags": "",
    "checks": [
      [
        "OJ020",
        "currently working for pay; 1=Yes, 5=No"
      ],
      [
        "OJ021",
        "whether current work is for someone else or self-employment"
      ],
      [
        "OZ136",
        "previous-wave self-employment or work for someone else"
      ],
      [
        "OJ005M1",
        "first answer in the recorded employment-status list"
      ]
    ],
    "rule": "assigned"
  },
  "core:058": {
    "variable": "r12h150",
    "title": "Neighborhood safety",
    "source": "OH150",
    "section": "Section H: Housing",
    "preparation": "Use OH150 as r12h150. Use the reported household category; keep the source wording.",
    "categoryNote": "",
    "responseMeaning": "1=Excellent; 2=Very good; 3=Good; 4=Fair; 5=Poor; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Excellent"
      ],
      [
        "2",
        "Very good"
      ],
      [
        "3",
        "Good"
      ],
      [
        "4",
        "Fair"
      ],
      [
        "5",
        "Poor"
      ]
    ],
    "levels": [
      "Excellent",
      "Very good",
      "Good",
      "Fair",
      "Poor"
    ],
    "allowed": [
      "Excellent",
      "Very good",
      "Good",
      "Fair",
      "Poor"
    ],
    "allowedNote": "Impute only among the 5 recorded categories.",
    "available": 7011,
    "missing": 53,
    "eligible": null,
    "ineligible": null,
    "missingDetails": "",
    "flags": "",
    "checks": [
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ],
      [
        "OA028",
        "whether the respondent lives in a nursing home"
      ],
      [
        "OA070",
        "whether a nursing-home resident still owns or rents another residence"
      ]
    ],
    "rule": "household"
  },
  "core:059": {
    "variable": "r12hw351",
    "title": "Local housing-market rating",
    "source": "OHW351",
    "section": "Section H: Housing",
    "preparation": "Use OHW351 as r12hw351. Use the reported household category; keep the source wording.",
    "categoryNote": "",
    "responseMeaning": "1=Excellent; 2=Very good; 3=Good; 4=Fair; 5=Poor; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Excellent"
      ],
      [
        "2",
        "Very good"
      ],
      [
        "3",
        "Good"
      ],
      [
        "4",
        "Fair"
      ],
      [
        "5",
        "Poor"
      ]
    ],
    "levels": [
      "Excellent",
      "Very good",
      "Good",
      "Fair",
      "Poor"
    ],
    "allowed": [
      "Excellent",
      "Very good",
      "Good",
      "Fair",
      "Poor"
    ],
    "allowedNote": "Impute only among the 5 recorded categories.",
    "available": 6753,
    "missing": 311,
    "eligible": 263,
    "ineligible": 48,
    "missingDetails": "263 unknown or refused household answers; 48 blank household answers without a confirmed shared report.",
    "flags": "",
    "checks": [
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ],
      [
        "OA028",
        "whether the respondent lives in a nursing home"
      ],
      [
        "OA070",
        "whether a nursing-home resident still owns or rents another residence"
      ]
    ],
    "rule": "household"
  },
  "core:069": {
    "variable": "r12a071",
    "title": "Same residence as the previous wave",
    "source": "OA071",
    "section": "Section A: Coverscreen",
    "preparation": "Use OA071 as r12a071. Use the recorded answer. Retain survey-assigned answers as recorded; use OZ024 and OX033 to check missing answers.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": null,
    "missing": null,
    "eligible": null,
    "ineligible": null,
    "missingDetails": "",
    "flags": "",
    "checks": [
      [
        "OZ024",
        "whether the household was interviewed in the previous wave; 1=Yes"
      ],
      [
        "OX033",
        "whether the household moved since the previous interview; 5=No"
      ],
      [
        "OA028",
        "whether the respondent lives in a nursing home"
      ],
      [
        "OA070",
        "whether a nursing-home resident still owns or rents another residence"
      ]
    ],
    "rule": "residence_history"
  },
  "core:072": {
    "variable": "r12h004",
    "title": "Home ownership or rental status: standard-home branch",
    "source": "OH004",
    "section": "Section H: Housing",
    "preparation": "Use OH004 as r12h004. Use OH004 answers. Confirmed farm and mobile-home skips get separate branch categories. For a blank OH004, OH001=1 establishes the farm branch; so does a blank OH001 with OZ088=1 and OX033=5. Otherwise, OH002=1 establishes the mobile-home branch. Preserve recorded tenure answers with branch-check flags; do not guess tenure from a missing home-type answer.",
    "categoryNote": "",
    "responseMeaning": "1=Owns or is buying the home; 2=Rents the home; 3=Lives rent-free with relative, employer or friend; 7=Other arrangement; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Owns or is buying the home"
      ],
      [
        "2",
        "Rents the home"
      ],
      [
        "3",
        "Lives rent-free with relative, employer or friend"
      ],
      [
        "7",
        "Other arrangement"
      ],
      [
        "Blank OH004; confirmed farm branch",
        "Farm/ranch; ownership asked separately"
      ],
      [
        "Blank OH004; no farm branch and OH002=1",
        "Mobile home; ownership asked separately"
      ]
    ],
    "levels": [
      "Farm/ranch; ownership asked separately",
      "Mobile home; ownership asked separately",
      "Owns or is buying the home",
      "Rents the home",
      "Lives rent-free with relative, employer or friend",
      "Other arrangement"
    ],
    "allowed": [
      "Owns or is buying the home",
      "Rents the home",
      "Lives rent-free with relative, employer or friend",
      "Other arrangement"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude Farm/ranch; ownership asked separately; Mobile home; ownership asked separately.",
    "available": 7007,
    "missing": 57,
    "eligible": null,
    "ineligible": null,
    "missingDetails": "",
    "flags": "",
    "checks": [
      [
        "OH001",
        "farm or ranch residence; 1=Yes, 5=No"
      ],
      [
        "OH002",
        "type of home; 1=Mobile home"
      ],
      [
        "OH008",
        "farm or ranch ownership"
      ],
      [
        "OH014",
        "mobile-home and site ownership"
      ],
      [
        "OZ088",
        "earlier farm or ranch residence; 1=Yes"
      ],
      [
        "OX033",
        "whether the household moved since the previous interview; 5=No"
      ],
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ]
    ],
    "rule": "tenure_branch"
  },
  "core:074": {
    "variable": "r12h301",
    "title": "Change in home value",
    "source": "OH301",
    "section": "Section H: Housing",
    "preparation": "Use OH301 as r12h301. Keep the reported change in home value. Give confirmed nonowners their named category. Keep household conflicts and moving-related missingness separate. Ownership is confirmed by OH004=1, OH008=1/2, OH011=1 or OH014=1/2. Without a positive ownership answer, OH004=2/3, OH008=3 or OH014=3/4/7 establishes nonownership. The follow-up also requires OZ024=1, OX033=5 and OA028=5. Keep moving-related skips and conflicting answers NA.",
    "categoryNote": "",
    "responseMeaning": "1=Gone up; 3=Stayed the same; 5=Gone down; 8=unknown; 9=refused.",
    "codes": [
      [
        "1",
        "Home value rose"
      ],
      [
        "3",
        "Home value stayed the same"
      ],
      [
        "5",
        "Home value fell"
      ],
      [
        "Confirmed nonownership; answer blank",
        "No relevant owned home"
      ]
    ],
    "levels": [
      "No relevant owned home",
      "Home value rose",
      "Home value stayed the same",
      "Home value fell"
    ],
    "allowed": [
      "Home value rose",
      "Home value stayed the same",
      "Home value fell"
    ],
    "allowedNote": "",
    "available": 6477,
    "missing": 587,
    "eligible": null,
    "ineligible": null,
    "missingDetails": "",
    "flags": "",
    "checks": [
      [
        "OH004",
        "standard-home ownership or rental status"
      ],
      [
        "OH008",
        "farm or ranch ownership"
      ],
      [
        "OH011",
        "ownership of the house and surrounding land"
      ],
      [
        "OH014",
        "mobile-home and site ownership"
      ],
      [
        "OZ024",
        "whether the household was interviewed in the previous wave; 1=Yes"
      ],
      [
        "OX033",
        "whether the household moved since the previous interview; 5=No"
      ],
      [
        "OA028",
        "whether the respondent lives in a nursing home"
      ],
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ]
    ],
    "rule": "household"
  },
  "core:075": {
    "variable": "r12n032_1",
    "title": "First private plan covers prescriptions",
    "source": "ON032_1",
    "section": "Section N: Health Services and Insurance",
    "preparation": "Use ON032_1 as r12n032_1. Use the first-plan answer. If ON023=0 and the question is blank, assign No private health-insurance plan. ON298_1=1 with a positive known ON023 confirms the first plan. An unknown plan name does not erase the plan; unknown plan ownership remains NA.",
    "categoryNote": "",
    "responseMeaning": "1=Plan helps pay prescription costs; 5=Plan does not help pay prescription costs; 8=unknown; 9=refused.",
    "codes": [
      [
        "1",
        "Plan helps pay prescription costs"
      ],
      [
        "5",
        "Plan does not help pay prescription costs"
      ],
      [
        "ON023=0; ON298_1 and this answer blank",
        "No private health-insurance plan"
      ]
    ],
    "levels": [
      "No private health-insurance plan",
      "Plan helps pay prescription costs",
      "Plan does not help pay prescription costs"
    ],
    "allowed": [
      "Plan helps pay prescription costs",
      "Plan does not help pay prescription costs"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No private health-insurance plan.",
    "available": 6965,
    "missing": 99,
    "eligible": 58,
    "ineligible": 41,
    "missingDetails": "41 cases where the preceding answers do not establish eligibility; 58 missing answers among respondents confirmed eligible for the question.",
    "flags": "",
    "checks": [
      [
        "ON023",
        "number of private health-insurance plans; 0=No plans"
      ],
      [
        "ON298_1",
        "index identifying the first private plan; 1=Plan recorded"
      ],
      [
        "ON280_1",
        "name of the first private plan"
      ]
    ],
    "rule": "ordinary"
  },
  "core:076": {
    "variable": "r12n048_1",
    "title": "First private plan covers someone else",
    "source": "ON048_1",
    "section": "Section N: Health Services and Insurance",
    "preparation": "Use ON048_1 as r12n048_1. Use the first-plan answer. If ON023=0 and the question is blank, assign No private health-insurance plan. ON298_1=1 with a positive known ON023 confirms the first plan. An unknown plan name does not erase the plan; unknown plan ownership remains NA.",
    "categoryNote": "",
    "responseMeaning": "1=Plan covers someone else; 5=Plan covers respondent only; 8=unknown; 9=refused.",
    "codes": [
      [
        "1",
        "Plan covers someone else"
      ],
      [
        "5",
        "Plan covers respondent only"
      ],
      [
        "ON023=0; ON298_1 and this answer blank",
        "No private health-insurance plan"
      ]
    ],
    "levels": [
      "No private health-insurance plan",
      "Plan covers someone else",
      "Plan covers respondent only"
    ],
    "allowed": [
      "Plan covers someone else",
      "Plan covers respondent only"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No private health-insurance plan.",
    "available": 7021,
    "missing": 43,
    "eligible": null,
    "ineligible": null,
    "missingDetails": "",
    "flags": "",
    "checks": [
      [
        "ON023",
        "number of private health-insurance plans; 0=No plans"
      ],
      [
        "ON298_1",
        "index identifying the first private plan; 1=Plan recorded"
      ],
      [
        "ON280_1",
        "name of the first private plan"
      ]
    ],
    "rule": "ordinary"
  },
  "core:077": {
    "variable": "r12n067",
    "title": "Insurance covers dental bills",
    "source": "ON067",
    "section": "Section N: Health Services and Insurance",
    "preparation": "Use ON067 as r12n067. Use the recorded answer.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": 7027,
    "missing": 37,
    "eligible": null,
    "ineligible": null,
    "missingDetails": "",
    "flags": "",
    "checks": [
      [
        "OA009",
        "whether the interview was answered by the respondent or a proxy"
      ]
    ],
    "rule": "raw"
  },
  "core:079": {
    "variable": "r12n178",
    "title": "Plan paying the largest share of prescription costs",
    "source": "ON178",
    "section": "Section N: Health Services and Insurance",
    "preparation": "Use ON178 as r12n178. ON175=5 and a blank payer gives No regular prescription use. For ON175=1/7, ON433_6=5 and a blank payer gives Insurance paid none. Otherwise use the reported payer. For ON175=1 or 7 and ON433_6=1, use the named payer. Do not impute a payer for people with no regular prescription use or no insurance payment.",
    "categoryNote": "",
    "responseMeaning": "1–10=the named plan positions shown in Stored categories; 18/19/20=Medicare options; 21=Medicaid; 22=CHAMPUS; 27=unlisted plan; 97=VA; 98=unknown; 99=refused.",
    "codes": [
      [
        "1",
        "First plan at N024"
      ],
      [
        "2",
        "Second plan at N024"
      ],
      [
        "3",
        "Third plan at N024"
      ],
      [
        "4",
        "Plan at N070"
      ],
      [
        "5",
        "Plan at N074"
      ],
      [
        "6",
        "Plan at N105"
      ],
      [
        "7",
        "Plan at N113"
      ],
      [
        "8",
        "Plan at N242"
      ],
      [
        "9",
        "Plan at N138"
      ],
      [
        "10",
        "Plan at N146"
      ],
      [
        "18",
        "Medicare Part D"
      ],
      [
        "19",
        "Medicare HMO"
      ],
      [
        "20",
        "Medicare"
      ],
      [
        "21",
        "Medicaid"
      ],
      [
        "22",
        "CHAMPUS"
      ],
      [
        "27",
        "Plan not on the list"
      ],
      [
        "97",
        "Medication through the VA"
      ],
      [
        "ON175=5; payer blank",
        "No regular prescription use"
      ],
      [
        "ON175=1/7; ON433_6=5; payer blank",
        "Insurance paid none"
      ]
    ],
    "levels": [
      "No regular prescription use",
      "Insurance paid none",
      "First plan at N024",
      "Second plan at N024",
      "Third plan at N024",
      "Plan at N070",
      "Plan at N074",
      "Plan at N105",
      "Plan at N113",
      "Plan at N242",
      "Plan at N138",
      "Plan at N146",
      "Medicare Part D",
      "Medicare HMO",
      "Medicare",
      "Medicaid",
      "CHAMPUS",
      "Plan not on the list",
      "Medication through the VA"
    ],
    "allowed": [
      "First plan at N024",
      "Second plan at N024",
      "Third plan at N024",
      "Plan at N070",
      "Plan at N074",
      "Plan at N105",
      "Plan at N113",
      "Plan at N242",
      "Plan at N138",
      "Plan at N146",
      "Medicare Part D",
      "Medicare HMO",
      "Medicare",
      "Medicaid",
      "CHAMPUS",
      "Plan not on the list",
      "Medication through the VA"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No regular prescription use; Insurance paid none.",
    "available": 6885,
    "missing": 179,
    "eligible": 148,
    "ineligible": 31,
    "missingDetails": "148 missing answers among respondents confirmed eligible for the question; 31 cases where the preceding answers do not establish eligibility.",
    "flags": "",
    "checks": [
      [
        "ON175",
        "regular prescription use; 1=Yes, 5=No, 7=Medications known"
      ],
      [
        "ON433_6",
        "whether insurance paid any prescription costs; 1=Yes, 5=No"
      ]
    ],
    "rule": "ordinary"
  },
  "core:082": {
    "variable": "r12n284_1",
    "title": "Satisfaction with first private plan",
    "source": "ON284_1",
    "section": "Section N: Health Services and Insurance",
    "preparation": "Use ON284_1 as r12n284_1. Use the first-plan answer. If ON023=0 and the question is blank, assign No private health-insurance plan. ON298_1=1 with a positive known ON023 confirms the first plan. An unknown plan name does not erase the plan; unknown plan ownership remains NA.",
    "categoryNote": "",
    "responseMeaning": "1=Very satisfied; 2=Somewhat satisfied; 3=Neutral; 4=Somewhat dissatisfied; 5=Very dissatisfied; 8=unknown; 9=refused.",
    "codes": [
      [
        "1",
        "Very satisfied"
      ],
      [
        "2",
        "Somewhat satisfied"
      ],
      [
        "3",
        "Neutral"
      ],
      [
        "4",
        "Somewhat dissatisfied"
      ],
      [
        "5",
        "Very dissatisfied"
      ],
      [
        "ON023=0; ON298_1 and this answer blank",
        "No private health-insurance plan"
      ]
    ],
    "levels": [
      "No private health-insurance plan",
      "Very satisfied",
      "Somewhat satisfied",
      "Neutral",
      "Somewhat dissatisfied",
      "Very dissatisfied"
    ],
    "allowed": [
      "Very satisfied",
      "Somewhat satisfied",
      "Neutral",
      "Somewhat dissatisfied",
      "Very dissatisfied"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No private health-insurance plan.",
    "available": 6986,
    "missing": 78,
    "eligible": 37,
    "ineligible": 41,
    "missingDetails": "41 cases where the preceding answers do not establish eligibility; 37 missing answers among respondents confirmed eligible for the question.",
    "flags": "",
    "checks": [
      [
        "ON023",
        "number of private health-insurance plans; 0=No plans"
      ],
      [
        "ON298_1",
        "index identifying the first private plan; 1=Plan recorded"
      ],
      [
        "ON280_1",
        "name of the first private plan"
      ]
    ],
    "rule": "ordinary"
  },
  "core:083": {
    "variable": "r12q182",
    "title": "IRA/Keogh converted or cashed in since the previous interview",
    "source": "OQ182",
    "section": "Section Q: Assets and Income",
    "preparation": "Use OQ182 as r12q182. Use the reported household category. Use a shared household answer only when reports agree. A blank does not mean No.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": 6875,
    "missing": 189,
    "eligible": 136,
    "ineligible": 53,
    "missingDetails": "136 unknown or refused household answers; 53 blank household answers without a confirmed shared report.",
    "flags": "",
    "checks": [
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ],
      [
        "OA028",
        "whether the respondent lives in a nursing home"
      ]
    ],
    "rule": "household"
  },
  "core:084": {
    "variable": "r12q215",
    "title": "Other retirement-pension income",
    "source": "OQ215",
    "section": "Section Q: Assets and Income",
    "preparation": "Use OQ215 as r12q215. Use the reported household category. Use a shared household answer only when reports agree. A blank does not mean No.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": 6936,
    "missing": 128,
    "eligible": 75,
    "ineligible": 53,
    "missingDetails": "53 blank household answers without a confirmed shared report; 75 unknown or refused household answers.",
    "flags": "",
    "checks": [
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ],
      [
        "OA028",
        "whether the respondent lives in a nursing home"
      ]
    ],
    "rule": "household"
  },
  "core:085": {
    "variable": "r12q349",
    "title": "Checking/savings interest income",
    "source": "OQ349",
    "section": "Section Q: Assets and Income",
    "preparation": "Use OQ349 as r12q349. OQ344=5 with a blank answer gives No account. For account holders, use Yes or No. For OQ344=1, use the recorded interest answer. Keep unknown ownership and conflicting answers separate.",
    "categoryNote": "",
    "responseMeaning": "1=Account paid interest or dividends; 5=Account paid no interest or dividends; 8=unknown; 9=refused.",
    "codes": [
      [
        "1",
        "Account paid interest or dividends"
      ],
      [
        "5",
        "Account paid no interest or dividends"
      ],
      [
        "OQ344=5; answer blank",
        "No checking/savings account or money-market fund"
      ]
    ],
    "levels": [
      "No checking/savings account or money-market fund",
      "Account paid interest or dividends",
      "Account paid no interest or dividends"
    ],
    "allowed": [
      "Account paid interest or dividends",
      "Account paid no interest or dividends"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No checking/savings account or money-market fund.",
    "available": 6819,
    "missing": 245,
    "eligible": 100,
    "ineligible": 145,
    "missingDetails": "100 missing answers among respondents confirmed eligible for the question; 145 cases where the preceding answers do not establish eligibility.",
    "flags": "",
    "checks": [
      [
        "OQ344",
        "checking, savings or money-market account ownership; 1=Yes, 5=No"
      ],
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ]
    ],
    "rule": "household"
  },
  "core:086": {
    "variable": "r12q395",
    "title": "Other income last year",
    "source": "OQ395",
    "section": "Section Q: Assets and Income",
    "preparation": "Use OQ395 as r12q395. Use the reported household category. Use a shared household answer only when reports agree. A blank does not mean No.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": 6953,
    "missing": 111,
    "eligible": 58,
    "ineligible": 53,
    "missingDetails": "58 unknown or refused household answers; 53 blank household answers without a confirmed shared report.",
    "flags": "",
    "checks": [
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ],
      [
        "OA028",
        "whether the respondent lives in a nursing home"
      ]
    ],
    "rule": "household"
  },
  "core:087": {
    "variable": "r12q400",
    "title": "Household received SNAP benefits",
    "source": "OQ400",
    "section": "Section Q: Assets and Income",
    "preparation": "Use OQ400 as r12q400. Use the reported household category. Use a shared household answer only when reports agree. A blank does not mean No.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": 6986,
    "missing": 78,
    "eligible": 25,
    "ineligible": 53,
    "missingDetails": "25 unknown or refused household answers; 53 blank household answers without a confirmed shared report.",
    "flags": "",
    "checks": [
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ],
      [
        "OA028",
        "whether the respondent lives in a nursing home"
      ]
    ],
    "rule": "household"
  },
  "core:089": {
    "variable": "r12a079",
    "title": "Another residence used for at least two months a year",
    "source": "OA079",
    "section": "Section A: Coverscreen",
    "preparation": "Use the reported OA079 answer as r12a079. Keep its Yes/No meanings. For a blank OA079, require both OX027=1 and OA074=1 before assigning Yes.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "",
    "available": 6746,
    "missing": 318,
    "eligible": 0,
    "ineligible": 318,
    "missingDetails": "318 other-residence history skips or unconfirmed current residence.",
    "flags": "",
    "checks": [
      [
        "OX027",
        "recorded other-residence status; 1=Yes"
      ],
      [
        "OA072",
        "whether the respondent still lives in or around the earlier main-residence city"
      ],
      [
        "OA074",
        "whether the respondent still has a home in or around the earlier second-residence city; 1=Yes"
      ],
      [
        "OA028",
        "whether the respondent lives in a nursing home"
      ],
      [
        "OA070",
        "whether a nursing-home resident still owns or rents another residence"
      ],
      [
        "OZ024",
        "whether the household was interviewed in the previous wave; 1=Yes"
      ]
    ],
    "rule": "other_residence"
  },
  "core:095": {
    "variable": "r12c107",
    "title": "Another important medical condition",
    "source": "OC107",
    "section": "Section C: Physical Health",
    "preparation": "Use OC107 as r12c107. Use the recorded answer.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": null,
    "missing": null,
    "eligible": null,
    "ineligible": null,
    "missingDetails": "",
    "flags": "",
    "checks": [
      [
        "OA009",
        "whether the interview was answered by the respondent or a proxy"
      ]
    ],
    "rule": "raw"
  },
  "core:096": {
    "variable": "r12c134",
    "title": "At least 12 alcoholic drinks over the lifetime",
    "source": "OC134",
    "section": "Section C: Physical Health",
    "preparation": "Use OC134 as r12c134. Codes 1/2 give At least 12; 5/6 give Fewer than 12. Retain which answers were assigned from history. Codes 2 and 6 are existing survey assignments from history. Keep those flags. Current drinking alone does not establish at least 12 lifetime drinks.",
    "categoryNote": "",
    "responseMeaning": "1=At least 12 lifetime drinks; 2=At least 12 lifetime drinks; 5=Fewer than 12 lifetime drinks; 6=Fewer than 12 lifetime drinks; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "At least 12 lifetime drinks"
      ],
      [
        "2",
        "At least 12 lifetime drinks"
      ],
      [
        "5",
        "Fewer than 12 lifetime drinks"
      ],
      [
        "6",
        "Fewer than 12 lifetime drinks"
      ]
    ],
    "levels": [
      "At least 12 lifetime drinks",
      "Fewer than 12 lifetime drinks"
    ],
    "allowed": [
      "At least 12 lifetime drinks",
      "Fewer than 12 lifetime drinks"
    ],
    "allowedNote": "",
    "available": 6006,
    "missing": 1058,
    "eligible": 0,
    "ineligible": 1058,
    "missingDetails": "1,035 lifetime-drinking questions skipped after a current-drinking answer; 23 cases without confirmed drinking-history information.",
    "flags": "",
    "checks": [
      [
        "OC128",
        "current drinking and drinking-history question"
      ],
      [
        "OZ254",
        "earlier drinking information"
      ],
      [
        "OZ076",
        "whether the respondent had ever been interviewed before this wave"
      ]
    ],
    "rule": "lifetime_drink"
  },
  "core:098": {
    "variable": "r12c232u2",
    "title": "Sleep medication or treatment in the past two weeks",
    "source": "OC232U2",
    "section": "Section C: Physical Health",
    "preparation": "Use OC232U2 as r12c232u2. Use the recorded answer.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": null,
    "missing": null,
    "eligible": null,
    "ineligible": null,
    "missingDetails": "",
    "flags": "",
    "checks": [
      [
        "OA009",
        "whether the interview was answered by the respondent or a proxy"
      ]
    ],
    "rule": "raw"
  },
  "core:099": {
    "variable": "r12c240",
    "title": "Shingles in the question reference period",
    "source": "OC240",
    "section": "Section C: Physical Health",
    "preparation": "Use OC240 as r12c240. Use the answer and its wave-specific time wording; do not label every Yes as lifetime shingles.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": 7054,
    "missing": 10,
    "eligible": 10,
    "ineligible": 0,
    "missingDetails": "10 unknown or refused answers to an applicable question.",
    "flags": "",
    "checks": [
      [
        "OA009",
        "whether the interview was answered by the respondent or a proxy"
      ]
    ],
    "rule": "raw"
  },
  "core:100": {
    "variable": "r12c271",
    "title": "Doctor-diagnosed depression",
    "source": "OC271",
    "section": "Section C: Physical Health",
    "preparation": "Use OC271 as r12c271. Codes 1/3 give Diagnosed depression; 4/5 give No diagnosed depression. Keep a correction flag. Codes 3 and 4 correct an earlier diagnosis report: 3 confirms depression; 4 rejects it. Keep the correction flag.",
    "categoryNote": "",
    "responseMeaning": "1=Diagnosed depression; 3=Diagnosed depression; 4=No diagnosed depression; 5=No diagnosed depression; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Diagnosed depression"
      ],
      [
        "3",
        "Diagnosed depression"
      ],
      [
        "4",
        "No diagnosed depression"
      ],
      [
        "5",
        "No diagnosed depression"
      ]
    ],
    "levels": [
      "Diagnosed depression",
      "No diagnosed depression"
    ],
    "allowed": [
      "Diagnosed depression",
      "No diagnosed depression"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": null,
    "missing": null,
    "eligible": null,
    "ineligible": null,
    "missingDetails": "",
    "flags": "",
    "checks": [
      [
        "OZ260",
        "earlier depression diagnosis"
      ],
      [
        "OZ076",
        "whether the respondent had ever been interviewed before this wave"
      ]
    ],
    "rule": "raw"
  },
  "core:101": {
    "variable": "r12c280",
    "title": "Doctor-diagnosed osteoporosis",
    "source": "OC280",
    "section": "Section C: Physical Health",
    "preparation": "Use OC280 as r12c280. Use OC280. A blank with OZ265=1 retains the confirmed previous diagnosis. OZ265=1 confirms the earlier diagnosis and assigns Diagnosed osteoporosis to a blank OC280; this is a history-based assignment, not imputation.",
    "categoryNote": "",
    "responseMeaning": "1=Diagnosed osteoporosis; 5=No diagnosed osteoporosis; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Diagnosed osteoporosis"
      ],
      [
        "5",
        "No diagnosed osteoporosis"
      ],
      [
        "OZ265=1; OC280 blank",
        "Diagnosed osteoporosis"
      ]
    ],
    "levels": [
      "Diagnosed osteoporosis",
      "No diagnosed osteoporosis"
    ],
    "allowed": [
      "Diagnosed osteoporosis",
      "No diagnosed osteoporosis"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": 7051,
    "missing": 13,
    "eligible": 13,
    "ineligible": 0,
    "missingDetails": "13 unknown or refused current osteoporosis answers.",
    "flags": "",
    "checks": [
      [
        "OZ265",
        "earlier osteoporosis diagnosis; 1=Yes"
      ],
      [
        "OZ076",
        "whether the respondent had ever been interviewed before this wave"
      ]
    ],
    "rule": "osteoporosis"
  },
  "core:102": {
    "variable": "r12c281",
    "title": "Ever had a bone-density or bone-scan screening test",
    "source": "OC281",
    "section": "Section C: Physical Health",
    "preparation": "Use OC281 as r12c281. Use reported Yes/No. Do not infer testing from an osteoporosis diagnosis. OZ265=1 explains the 901 skipped questions; an osteoporosis diagnosis does not establish whether testing occurred.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": 6110,
    "missing": 954,
    "eligible": 53,
    "ineligible": 901,
    "missingDetails": "901 test questions skipped after a previous osteoporosis diagnosis; 53 unknown or refused bone-density test answers.",
    "flags": "",
    "checks": [
      [
        "OZ265",
        "earlier osteoporosis diagnosis; 1=Yes"
      ],
      [
        "OC280",
        "current osteoporosis diagnosis"
      ]
    ],
    "rule": "bone_history"
  },
  "core:103": {
    "variable": "r12i966",
    "title": "Recent hand injury, severe pain or surgery: measurement safety screen",
    "source": "OI966",
    "section": "Section I: Physical Measures",
    "preparation": "Use OI966 as r12i966. Use Yes/No safety-screen answers. Preserve measurement eligibility and consent reasons. OPMELIG=7 identifies telephone ineligibility; OI802=5 identifies no consent. Keep an unreached safety screen NA rather than No injury.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "",
    "available": 6437,
    "missing": 627,
    "eligible": null,
    "ineligible": null,
    "missingDetails": "",
    "flags": "",
    "checks": [
      [
        "OPMELIG",
        "physical-measure eligibility; 7=Telephone interview"
      ],
      [
        "OI802",
        "physical-measures consent; 1=Yes, 5=No"
      ],
      [
        "OI616",
        "injury or discomfort discussion before physical testing"
      ],
      [
        "OA009",
        "whether the interview was answered by the respondent or a proxy"
      ]
    ],
    "rule": "physical"
  },
  "core:104": {
    "variable": "r12j709",
    "title": "How much thought was given to retirement",
    "source": "OJ709",
    "section": "Section J: Employment and Pension",
    "preparation": "Use OJ709 as r12j709. Use the four thought-frequency answers. OJ578=7 with a blank response gives Retirement question not relevant. OJ578=1, 3 or 5 makes this question relevant. Unknown retirement or employment information does not establish a thought category.",
    "categoryNote": "",
    "responseMeaning": "1=A lot; 2=Some; 3=A little; 4=Hardly at all; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "A lot"
      ],
      [
        "2",
        "Some"
      ],
      [
        "3",
        "A little"
      ],
      [
        "4",
        "Hardly at all"
      ],
      [
        "OJ578=7; answer blank",
        "Retirement question not relevant"
      ]
    ],
    "levels": [
      "Retirement question not relevant",
      "A lot",
      "Some",
      "A little",
      "Hardly at all"
    ],
    "allowed": [
      "A lot",
      "Some",
      "A little",
      "Hardly at all"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude Retirement question not relevant.",
    "available": 7022,
    "missing": 42,
    "eligible": 18,
    "ineligible": 24,
    "missingDetails": "18 unknown or refused answers with a confirmed relevant retirement status; 24 cases with unknown retirement status or a skipped employment branch.",
    "flags": "",
    "checks": [
      [
        "OJ578",
        "retirement status; 7=Retirement question not relevant"
      ],
      [
        "OJ707",
        "employment branch that determines whether retirement questions are asked"
      ]
    ],
    "rule": "retirement_thought"
  },
  "core:105": {
    "variable": "r12n235",
    "title": "Overall satisfaction with health care",
    "source": "ON235",
    "section": "Section N: Health Services and Insurance",
    "preparation": "Use ON235 as r12n235. Use the recorded answer.",
    "categoryNote": "",
    "responseMeaning": "1=Very satisfied; 2=Somewhat satisfied; 3=Neutral; 4=Somewhat dissatisfied; 5=Very dissatisfied; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Very satisfied"
      ],
      [
        "2",
        "Somewhat satisfied"
      ],
      [
        "3",
        "Neutral"
      ],
      [
        "4",
        "Somewhat dissatisfied"
      ],
      [
        "5",
        "Very dissatisfied"
      ]
    ],
    "levels": [
      "Very satisfied",
      "Somewhat satisfied",
      "Neutral",
      "Somewhat dissatisfied",
      "Very dissatisfied"
    ],
    "allowed": [
      "Very satisfied",
      "Somewhat satisfied",
      "Neutral",
      "Somewhat dissatisfied",
      "Very dissatisfied"
    ],
    "allowedNote": "Impute only among the 5 recorded categories.",
    "available": 6989,
    "missing": 75,
    "eligible": null,
    "ineligible": null,
    "missingDetails": "",
    "flags": "",
    "checks": [
      [
        "OA009",
        "whether the interview was answered by the respondent or a proxy"
      ]
    ],
    "rule": "raw"
  },
  "core:106": {
    "variable": "r12n285",
    "title": "VA care or prescription drugs since the previous interview",
    "source": "ON285",
    "section": "Section N: Health Services and Insurance",
    "preparation": "Use ON285 as r12n285. Use the recorded answer.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": 7053,
    "missing": 11,
    "eligible": null,
    "ineligible": null,
    "missingDetails": "",
    "flags": "",
    "checks": [
      [
        "OA009",
        "whether the interview was answered by the respondent or a proxy"
      ]
    ],
    "rule": "raw"
  },
  "core:107": {
    "variable": "r12n293",
    "title": "Trouble finding a doctor since the previous interview",
    "source": "ON293",
    "section": "Section N: Health Services and Insurance",
    "preparation": "Use ON293 as r12n293. Use the recorded answer.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": 7043,
    "missing": 21,
    "eligible": null,
    "ineligible": null,
    "missingDetails": "",
    "flags": "",
    "checks": [
      [
        "OA009",
        "whether the interview was answered by the respondent or a proxy"
      ]
    ],
    "rule": "raw"
  },
  "core:108": {
    "variable": "r12n295",
    "title": "How often care preferences were considered in the past year",
    "source": "ON295",
    "section": "Section N: Health Services and Insurance",
    "preparation": "Use ON295 as r12n295. Use the recorded answer.",
    "categoryNote": "",
    "responseMeaning": "1=Never; 2=Sometimes; 3=Usually; 4=Always; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Never"
      ],
      [
        "2",
        "Sometimes"
      ],
      [
        "3",
        "Usually"
      ],
      [
        "4",
        "Always"
      ]
    ],
    "levels": [
      "Never",
      "Sometimes",
      "Usually",
      "Always"
    ],
    "allowed": [
      "Never",
      "Sometimes",
      "Usually",
      "Always"
    ],
    "allowedNote": "Impute only among the 4 recorded categories.",
    "available": 6834,
    "missing": 230,
    "eligible": null,
    "ineligible": null,
    "missingDetails": "",
    "flags": "",
    "checks": [
      [
        "OA009",
        "whether the interview was answered by the respondent or a proxy"
      ]
    ],
    "rule": "raw"
  },
  "core:109": {
    "variable": "r12n368",
    "title": "Any months with unusually high prescription costs",
    "source": "ON368",
    "section": "Section N: Health Services and Insurance",
    "preparation": "Use ON368 as r12n368. Use the Yes/No answer after a usable cost amount or bracket. Keep No medication use and Fully paid prescriptions as separate categories. The cost follow-up requires ON175=1/7 and either a valid ON180 amount with ON182 blank, or ON180=9998/9999 with a resolved range ending at ON182≤500. Keep unresolved earlier cost estimates NA; they do not mean costs never rose.",
    "categoryNote": "",
    "responseMeaning": "1=Had unusually high-cost months; 5=No unusually high-cost months; 8=unknown; 9=refused.",
    "codes": [
      [
        "1",
        "Had unusually high-cost months"
      ],
      [
        "5",
        "No unusually high-cost months"
      ],
      [
        "ON175=5; answer blank",
        "No regular prescription use"
      ],
      [
        "Regular prescription use; ON434_6=1; answer blank",
        "Insurance paid all prescription costs"
      ]
    ],
    "levels": [
      "No regular prescription use",
      "Insurance paid all prescription costs",
      "Had unusually high-cost months",
      "No unusually high-cost months"
    ],
    "allowed": [
      "Had unusually high-cost months",
      "No unusually high-cost months"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No regular prescription use; Insurance paid all prescription costs.",
    "available": 6869,
    "missing": 195,
    "eligible": null,
    "ineligible": null,
    "missingDetails": "",
    "flags": "",
    "checks": [
      [
        "ON175",
        "regular prescription use; 1=Yes, 5=No, 7=Medications known"
      ],
      [
        "ON433_6",
        "whether insurance paid any prescription costs; 1=Yes, 5=No"
      ],
      [
        "ON434_6",
        "whether insurance paid all prescription costs; 1=Yes, 5=No"
      ],
      [
        "ON180",
        "reported average monthly prescription amount paid out of pocket"
      ],
      [
        "ON182",
        "upper bound of the monthly prescription-cost estimate"
      ],
      [
        "ON183",
        "result of the prescription-cost range questions"
      ]
    ],
    "rule": "ordinary"
  },
  "core:110": {
    "variable": "r12p097",
    "title": "How closely the stock market is followed",
    "source": "OP097",
    "section": "Section P: Expectations",
    "preparation": "Use OP097 as r12p097. Use the recorded answer. OA009=1 and OP009=1 confirm a self interview with the question applicable. Screen skips are not Not at all.",
    "categoryNote": "",
    "responseMeaning": "1=Very closely; 2=Somewhat closely; 3=Not at all; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Very closely"
      ],
      [
        "2",
        "Somewhat closely"
      ],
      [
        "3",
        "Not at all"
      ]
    ],
    "levels": [
      "Very closely",
      "Somewhat closely",
      "Not at all"
    ],
    "allowed": [
      "Very closely",
      "Somewhat closely",
      "Not at all"
    ],
    "allowedNote": "Impute only among the 3 recorded categories.",
    "available": 6982,
    "missing": 82,
    "eligible": null,
    "ineligible": null,
    "missingDetails": "",
    "flags": "",
    "checks": [
      [
        "OP009",
        "whether probability questions continued; 1=Continued, 0=Skipped"
      ],
      [
        "OA009",
        "whether the interview was answered by the respondent or a proxy"
      ]
    ],
    "rule": "probability_screen"
  },
  "core:115": {
    "variable": "r12p185",
    "title": "Expected living standard in ten years",
    "source": "OP185",
    "section": "Section P: Expectations",
    "preparation": "Use OP185 as r12p185. Use the recorded answer. OA009=1 and OP009=1 confirm a self interview with the question applicable. Screen skips are not Same.",
    "categoryNote": "",
    "responseMeaning": "1=Higher; 2=Lower; 3=Same; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Higher"
      ],
      [
        "2",
        "Lower"
      ],
      [
        "3",
        "Same"
      ]
    ],
    "levels": [
      "Higher",
      "Lower",
      "Same"
    ],
    "allowed": [
      "Higher",
      "Lower",
      "Same"
    ],
    "allowedNote": "Impute only among the 3 recorded categories.",
    "available": 6895,
    "missing": 169,
    "eligible": null,
    "ineligible": null,
    "missingDetails": "",
    "flags": "",
    "checks": [
      [
        "OP009",
        "whether probability questions continued; 1=Continued, 0=Skipped"
      ],
      [
        "OA009",
        "whether the interview was answered by the respondent or a proxy"
      ]
    ],
    "rule": "probability_screen"
  },
  "core:116": {
    "variable": "r12q414",
    "title": "Free or subsidized meals delivered at home",
    "source": "OQ414",
    "section": "Section Q: Assets and Income",
    "preparation": "Use OQ414 as r12q414. Use the reported household category. Use a shared household answer only when reports agree. A blank does not mean No.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": 6994,
    "missing": 70,
    "eligible": 17,
    "ineligible": 53,
    "missingDetails": "53 blank household answers without a confirmed shared report; 17 unknown or refused household answers.",
    "flags": "",
    "checks": [
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ],
      [
        "OA028",
        "whether the respondent lives in a nursing home"
      ],
      [
        "OA033",
        "whether the spouse or partner lives in a nursing home"
      ],
      [
        "OA030",
        "whether spouses or partners live together"
      ],
      [
        "OX065_R",
        "updated couple status"
      ]
    ],
    "rule": "household"
  },
  "core:117": {
    "variable": "r12q415",
    "title": "Always enough money to buy food",
    "source": "OQ415",
    "section": "Section Q: Assets and Income",
    "preparation": "Use OQ415 as r12q415. Use the reported household category. Use a shared household answer only when reports agree. A blank does not mean No.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": 6992,
    "missing": 72,
    "eligible": 19,
    "ineligible": 53,
    "missingDetails": "53 blank household answers without a confirmed shared report; 19 unknown or refused household answers.",
    "flags": "",
    "checks": [
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ],
      [
        "OA028",
        "whether the respondent lives in a nursing home"
      ]
    ],
    "rule": "household"
  },
  "core:118": {
    "variable": "r12q421",
    "title": "Additional food delivered to the door",
    "source": "OQ421",
    "section": "Section Q: Assets and Income",
    "preparation": "Use OQ421 as r12q421. Use the reported household category. Use a shared household answer only when reports agree. A blank does not mean No.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": 6991,
    "missing": 73,
    "eligible": 16,
    "ineligible": 57,
    "missingDetails": "57 blank household answers without a confirmed shared report; 16 unknown or refused household answers.",
    "flags": "",
    "checks": [
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ],
      [
        "OA028",
        "whether the respondent lives in a nursing home"
      ],
      [
        "OA033",
        "whether the spouse or partner lives in a nursing home"
      ],
      [
        "OA030",
        "whether spouses or partners live together"
      ],
      [
        "OX065_R",
        "updated couple status"
      ]
    ],
    "rule": "household"
  },
  "core:119": {
    "variable": "r12q453",
    "title": "Donated at least $500 to charity last year",
    "source": "OQ453",
    "section": "Section Q: Assets and Income",
    "preparation": "Use OQ453 as r12q453. Use the reported household category. Use a shared household answer only when reports agree. A blank does not mean No.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": 6942,
    "missing": 122,
    "eligible": 69,
    "ineligible": 53,
    "missingDetails": "53 blank household answers without a confirmed shared report; 69 unknown or refused household answers.",
    "flags": "",
    "checks": [
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ],
      [
        "OA028",
        "whether the respondent lives in a nursing home"
      ]
    ],
    "rule": "household"
  },
  "core:120": {
    "variable": "r12q464",
    "title": "Assets placed in a trust",
    "source": "OQ464",
    "section": "Section Q: Assets and Income",
    "preparation": "Use OQ464 as r12q464. Use the reported household category. Use a shared household answer only when reports agree. A blank does not mean No.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; 8,9=documented unknown/refused codes; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": 6932,
    "missing": 132,
    "eligible": 79,
    "ineligible": 53,
    "missingDetails": "79 unknown or refused household answers; 53 blank household answers without a confirmed shared report.",
    "flags": "",
    "checks": [
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ],
      [
        "OA028",
        "whether the respondent lives in a nursing home"
      ]
    ],
    "rule": "household"
  },
  "core:121": {
    "variable": "r12r002",
    "title": "Bought or sold a primary or second home",
    "source": "OR002",
    "section": "Section R: Asset Change",
    "preparation": "Use OR002 as r12r002. Use the reported household answer. Give confirmed nonowners their named category; keep screening checks. Check previous-wave ownership (OX079) alongside the current home and second-home answers. Ownership is positive when OX079=1, OH004=1, OH008=1/2, OH014=1/2/3 or OH151=1. Without any positive branch, require OX079=2/3/7, OH151=5 and a matching current nonownership branch before assigning No relevant home ownership. Keep the OZ024 interview-history and shared-household checks.",
    "categoryNote": "",
    "responseMeaning": "1=Bought or sold a home; 5=Did not buy or sell a home; 8=unknown; 9=refused.",
    "codes": [
      [
        "1",
        "Bought or sold a home"
      ],
      [
        "5",
        "Did not buy or sell a home"
      ],
      [
        "Confirmed nonownership; answer blank",
        "No relevant home ownership"
      ]
    ],
    "levels": [
      "No relevant home ownership",
      "Bought or sold a home",
      "Did not buy or sell a home"
    ],
    "allowed": [
      "Bought or sold a home",
      "Did not buy or sell a home"
    ],
    "allowedNote": "",
    "available": 6932,
    "missing": 132,
    "eligible": null,
    "ineligible": null,
    "missingDetails": "",
    "flags": "",
    "checks": [
      [
        "OZ024",
        "whether the household was interviewed in the previous wave; 1=Yes"
      ],
      [
        "OX079",
        "previous-wave home ownership or rental status"
      ],
      [
        "OH004",
        "standard-home ownership or rental status"
      ],
      [
        "OH008",
        "farm or ranch ownership"
      ],
      [
        "OH014",
        "mobile-home and site ownership"
      ],
      [
        "OH151",
        "second-home or timeshare ownership; 1=Yes, 5=No"
      ],
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ]
    ],
    "rule": "household"
  },
  "core:122": {
    "variable": "r12r023",
    "title": "Major improvements to an owned home",
    "source": "OR023",
    "section": "Section R: Asset Change",
    "preparation": "Use OR023 as r12r023. Use the reported household answer. Give confirmed nonowners their named category; keep screening checks. Check previous-wave ownership (OX079) alongside the current home and second-home answers. Ownership is positive when OX079=1, OH004=1, OH008=1/2, OH014=1/2/3 or OH151=1. Without any positive branch, require OX079=2/3/7, OH151=5 and a matching current nonownership branch before assigning No relevant home ownership. Keep the OZ024 interview-history and shared-household checks.",
    "categoryNote": "",
    "responseMeaning": "1=Made major home improvements; 5=No major home improvements; 8=unknown; 9=refused.",
    "codes": [
      [
        "1",
        "Made major home improvements"
      ],
      [
        "5",
        "No major home improvements"
      ],
      [
        "Confirmed nonownership; answer blank",
        "No relevant home ownership"
      ]
    ],
    "levels": [
      "No relevant home ownership",
      "Made major home improvements",
      "No major home improvements"
    ],
    "allowed": [
      "Made major home improvements",
      "No major home improvements"
    ],
    "allowedNote": "",
    "available": 6926,
    "missing": 138,
    "eligible": null,
    "ineligible": null,
    "missingDetails": "",
    "flags": "",
    "checks": [
      [
        "OZ024",
        "whether the household was interviewed in the previous wave; 1=Yes"
      ],
      [
        "OX079",
        "previous-wave home ownership or rental status"
      ],
      [
        "OH004",
        "standard-home ownership or rental status"
      ],
      [
        "OH008",
        "farm or ranch ownership"
      ],
      [
        "OH014",
        "mobile-home and site ownership"
      ],
      [
        "OH151",
        "second-home or timeshare ownership; 1=Yes, 5=No"
      ],
      [
        "OX007_R",
        "household financial respondent; 1=Financial respondent, 3=Financial and family respondent"
      ]
    ],
    "rule": "household"
  },
  "lb:062": {
    "variable": "r12lb005",
    "title": "Closeness to spouse/partner",
    "source": "OLB005",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB005 as r12lb005. Use the recorded relationship answer. Confirmed no-partner skips get their own category. OLB003=1 confirms eligibility. Keep valid answers with unknown partner status flagged. Other answers conflicting with OLB003=5 remain NA.",
    "categoryNote": "",
    "responseMeaning": "1=Very close; 2=Quite close; 3=Not very close; 4=Not at all close; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Very close"
      ],
      [
        "2",
        "Quite close"
      ],
      [
        "3",
        "Not very close"
      ],
      [
        "4",
        "Not at all close"
      ],
      [
        "OLB003=5; answer blank",
        "No live-in spouse or partner"
      ]
    ],
    "levels": [
      "No live-in spouse or partner",
      "Very close",
      "Quite close",
      "Not very close",
      "Not at all close"
    ],
    "allowed": [
      "Very close",
      "Quite close",
      "Not very close",
      "Not at all close"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No live-in spouse or partner.",
    "available": 6757,
    "missing": 307,
    "eligible": 42,
    "ineligible": 265,
    "missingDetails": "42 missing answers among respondents confirmed eligible for the question; 180 cases where the preceding answers do not establish eligibility; 85 answers conflicting with a preceding answer.",
    "flags": "Keep the 743 observed categories with household or preceding-answer flags; a flag alone does not establish an error.",
    "checks": [
      [
        "OLB003",
        "live-in spouse or partner; 1=Yes, 5=No"
      ]
    ],
    "rule": "ordinary"
  },
  "lb:063": {
    "variable": "r12lb005a",
    "title": "Enjoyment of time with spouse/partner",
    "source": "OLB005A",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB005A as r12lb005a. Use the recorded relationship answer. Confirmed no-partner skips get their own category. OLB003=1 confirms eligibility. Keep valid answers with unknown partner status flagged. Other answers conflicting with OLB003=5 remain NA.",
    "categoryNote": "",
    "responseMeaning": "1=Extremely enjoyable; 2=Very enjoyable; 3=Somewhat enjoyable; 4=Not too enjoyable; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Extremely enjoyable"
      ],
      [
        "2",
        "Very enjoyable"
      ],
      [
        "3",
        "Somewhat enjoyable"
      ],
      [
        "4",
        "Not too enjoyable"
      ],
      [
        "OLB003=5; answer blank",
        "No live-in spouse or partner"
      ]
    ],
    "levels": [
      "No live-in spouse or partner",
      "Extremely enjoyable",
      "Very enjoyable",
      "Somewhat enjoyable",
      "Not too enjoyable"
    ],
    "allowed": [
      "Extremely enjoyable",
      "Very enjoyable",
      "Somewhat enjoyable",
      "Not too enjoyable"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No live-in spouse or partner.",
    "available": 6801,
    "missing": 263,
    "eligible": 21,
    "ineligible": 242,
    "missingDetails": "21 missing answers among respondents confirmed eligible for the question; 72 answers conflicting with a preceding answer; 170 cases where the preceding answers do not establish eligibility.",
    "flags": "Keep the 753 observed categories with household or preceding-answer flags; a flag alone does not establish an error.",
    "checks": [
      [
        "OLB003",
        "live-in spouse or partner; 1=Yes, 5=No"
      ]
    ],
    "rule": "ordinary"
  },
  "lb:064": {
    "variable": "r12lb005b",
    "title": "Free time together or separately",
    "source": "OLB005B",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB005B as r12lb005b. Use the recorded relationship answer. Confirmed no-partner skips get their own category. OLB003=1 confirms eligibility. Keep valid answers with unknown partner status flagged. Other answers conflicting with OLB003=5 remain NA.",
    "categoryNote": "",
    "responseMeaning": "1=Most or all together; 2=Some together; some separately; 3=Most or all separately; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Most or all together"
      ],
      [
        "2",
        "Some together; some separately"
      ],
      [
        "3",
        "Most or all separately"
      ],
      [
        "OLB003=5; answer blank",
        "No live-in spouse or partner"
      ]
    ],
    "levels": [
      "No live-in spouse or partner",
      "Most or all together",
      "Some together; some separately",
      "Most or all separately"
    ],
    "allowed": [
      "Most or all together",
      "Some together; some separately",
      "Most or all separately"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No live-in spouse or partner.",
    "available": 6806,
    "missing": 258,
    "eligible": 16,
    "ineligible": 242,
    "missingDetails": "67 answers conflicting with a preceding answer; 175 cases where the preceding answers do not establish eligibility; 16 missing answers among respondents confirmed eligible for the question.",
    "flags": "Keep the 748 observed categories with household or preceding-answer flags; a flag alone does not establish an error.",
    "checks": [
      [
        "OLB003",
        "live-in spouse or partner; 1=Yes, 5=No"
      ]
    ],
    "rule": "ordinary"
  },
  "lb:065": {
    "variable": "r12lb005c1",
    "title": "Major family decisions",
    "source": "OLB005C1",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB005C1 as r12lb005c1. Use the recorded decision-maker answer. Keep Not relevant separate from a no-partner skip. OLB003=1 confirms eligibility. Keep valid answers with unknown partner status flagged. Other answers conflicting with OLB003=5 remain NA. Keep a reported 7 as Not relevant, separately from having no partner.",
    "categoryNote": "",
    "responseMeaning": "1=I always decide; 2=I mostly decide; 3=Equal say; 4=Partner mostly decides; 5=Partner always decides; 6=Someone else decides; 7=Not relevant; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "I always decide"
      ],
      [
        "2",
        "I mostly decide"
      ],
      [
        "3",
        "Equal say"
      ],
      [
        "4",
        "Partner mostly decides"
      ],
      [
        "5",
        "Partner always decides"
      ],
      [
        "6",
        "Someone else decides"
      ],
      [
        "7",
        "Not relevant"
      ],
      [
        "OLB003=5; answer blank",
        "No live-in spouse or partner"
      ]
    ],
    "levels": [
      "No live-in spouse or partner",
      "I always decide",
      "I mostly decide",
      "Equal say",
      "Partner mostly decides",
      "Partner always decides",
      "Someone else decides",
      "Not relevant"
    ],
    "allowed": [
      "I always decide",
      "I mostly decide",
      "Equal say",
      "Partner mostly decides",
      "Partner always decides",
      "Someone else decides"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No live-in spouse or partner; Not relevant.",
    "available": 6823,
    "missing": 241,
    "eligible": 27,
    "ineligible": 214,
    "missingDetails": "70 answers conflicting with a preceding answer; 144 cases where the preceding answers do not establish eligibility; 27 missing answers among respondents confirmed eligible for the question.",
    "flags": "Keep the 796 observed categories with household or preceding-answer flags; a flag alone does not establish an error.",
    "checks": [
      [
        "OLB003",
        "live-in spouse or partner; 1=Yes, 5=No"
      ]
    ],
    "rule": "ordinary"
  },
  "lb:066": {
    "variable": "r12lb005c2",
    "title": "Car purchases",
    "source": "OLB005C2",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB005C2 as r12lb005c2. Use the recorded decision-maker answer. Keep Not relevant separate from a no-partner skip. OLB003=1 confirms eligibility. Keep valid answers with unknown partner status flagged. Other answers conflicting with OLB003=5 remain NA. Keep a reported 7 as Not relevant, separately from having no partner.",
    "categoryNote": "",
    "responseMeaning": "1=I always decide; 2=I mostly decide; 3=Equal say; 4=Partner mostly decides; 5=Partner always decides; 6=Someone else decides; 7=Not relevant; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "I always decide"
      ],
      [
        "2",
        "I mostly decide"
      ],
      [
        "3",
        "Equal say"
      ],
      [
        "4",
        "Partner mostly decides"
      ],
      [
        "5",
        "Partner always decides"
      ],
      [
        "6",
        "Someone else decides"
      ],
      [
        "7",
        "Not relevant"
      ],
      [
        "OLB003=5; answer blank",
        "No live-in spouse or partner"
      ]
    ],
    "levels": [
      "No live-in spouse or partner",
      "I always decide",
      "I mostly decide",
      "Equal say",
      "Partner mostly decides",
      "Partner always decides",
      "Someone else decides",
      "Not relevant"
    ],
    "allowed": [
      "I always decide",
      "I mostly decide",
      "Equal say",
      "Partner mostly decides",
      "Partner always decides",
      "Someone else decides"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No live-in spouse or partner; Not relevant.",
    "available": 6821,
    "missing": 243,
    "eligible": 33,
    "ineligible": 210,
    "missingDetails": "59 answers conflicting with a preceding answer; 151 cases where the preceding answers do not establish eligibility; 33 missing answers among respondents confirmed eligible for the question.",
    "flags": "Keep the 795 observed categories with household or preceding-answer flags; a flag alone does not establish an error.",
    "checks": [
      [
        "OLB003",
        "live-in spouse or partner; 1=Yes, 5=No"
      ]
    ],
    "rule": "ordinary"
  },
  "lb:067": {
    "variable": "r12lb005c3",
    "title": "Major appliance purchases",
    "source": "OLB005C3",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB005C3 as r12lb005c3. Use the recorded decision-maker answer. Keep Not relevant separate from a no-partner skip. OLB003=1 confirms eligibility. Keep valid answers with unknown partner status flagged. Other answers conflicting with OLB003=5 remain NA. Keep a reported 7 as Not relevant, separately from having no partner.",
    "categoryNote": "",
    "responseMeaning": "1=I always decide; 2=I mostly decide; 3=Equal say; 4=Partner mostly decides; 5=Partner always decides; 6=Someone else decides; 7=Not relevant; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "I always decide"
      ],
      [
        "2",
        "I mostly decide"
      ],
      [
        "3",
        "Equal say"
      ],
      [
        "4",
        "Partner mostly decides"
      ],
      [
        "5",
        "Partner always decides"
      ],
      [
        "6",
        "Someone else decides"
      ],
      [
        "7",
        "Not relevant"
      ],
      [
        "OLB003=5; answer blank",
        "No live-in spouse or partner"
      ]
    ],
    "levels": [
      "No live-in spouse or partner",
      "I always decide",
      "I mostly decide",
      "Equal say",
      "Partner mostly decides",
      "Partner always decides",
      "Someone else decides",
      "Not relevant"
    ],
    "allowed": [
      "I always decide",
      "I mostly decide",
      "Equal say",
      "Partner mostly decides",
      "Partner always decides",
      "Someone else decides"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No live-in spouse or partner; Not relevant.",
    "available": 6825,
    "missing": 239,
    "eligible": 25,
    "ineligible": 214,
    "missingDetails": "25 missing answers among respondents confirmed eligible for the question; 67 answers conflicting with a preceding answer; 147 cases where the preceding answers do not establish eligibility.",
    "flags": "Keep the 794 observed categories with household or preceding-answer flags; a flag alone does not establish an error.",
    "checks": [
      [
        "OLB003",
        "live-in spouse or partner; 1=Yes, 5=No"
      ]
    ],
    "rule": "ordinary"
  },
  "lb:068": {
    "variable": "r12lb005c4",
    "title": "Amount to save",
    "source": "OLB005C4",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB005C4 as r12lb005c4. Use the recorded decision-maker answer. Keep Not relevant separate from a no-partner skip. OLB003=1 confirms eligibility. Keep valid answers with unknown partner status flagged. Other answers conflicting with OLB003=5 remain NA. Keep a reported 7 as Not relevant, separately from having no partner.",
    "categoryNote": "",
    "responseMeaning": "1=I always decide; 2=I mostly decide; 3=Equal say; 4=Partner mostly decides; 5=Partner always decides; 6=Someone else decides; 7=Not relevant; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "I always decide"
      ],
      [
        "2",
        "I mostly decide"
      ],
      [
        "3",
        "Equal say"
      ],
      [
        "4",
        "Partner mostly decides"
      ],
      [
        "5",
        "Partner always decides"
      ],
      [
        "6",
        "Someone else decides"
      ],
      [
        "7",
        "Not relevant"
      ],
      [
        "OLB003=5; answer blank",
        "No live-in spouse or partner"
      ]
    ],
    "levels": [
      "No live-in spouse or partner",
      "I always decide",
      "I mostly decide",
      "Equal say",
      "Partner mostly decides",
      "Partner always decides",
      "Someone else decides",
      "Not relevant"
    ],
    "allowed": [
      "I always decide",
      "I mostly decide",
      "Equal say",
      "Partner mostly decides",
      "Partner always decides",
      "Someone else decides"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No live-in spouse or partner; Not relevant.",
    "available": 6805,
    "missing": 259,
    "eligible": 43,
    "ineligible": 216,
    "missingDetails": "43 missing answers among respondents confirmed eligible for the question; 62 answers conflicting with a preceding answer; 154 cases where the preceding answers do not establish eligibility.",
    "flags": "Keep the 787 observed categories with household or preceding-answer flags; a flag alone does not establish an error.",
    "checks": [
      [
        "OLB003",
        "live-in spouse or partner; 1=Yes, 5=No"
      ]
    ],
    "rule": "ordinary"
  },
  "lb:069": {
    "variable": "r12lb005c5",
    "title": "Investing savings",
    "source": "OLB005C5",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB005C5 as r12lb005c5. Use the recorded decision-maker answer. Keep Not relevant separate from a no-partner skip. OLB003=1 confirms eligibility. Keep valid answers with unknown partner status flagged. Other answers conflicting with OLB003=5 remain NA. Keep a reported 7 as Not relevant, separately from having no partner.",
    "categoryNote": "",
    "responseMeaning": "1=I always decide; 2=I mostly decide; 3=Equal say; 4=Partner mostly decides; 5=Partner always decides; 6=Someone else decides; 7=Not relevant; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "I always decide"
      ],
      [
        "2",
        "I mostly decide"
      ],
      [
        "3",
        "Equal say"
      ],
      [
        "4",
        "Partner mostly decides"
      ],
      [
        "5",
        "Partner always decides"
      ],
      [
        "6",
        "Someone else decides"
      ],
      [
        "7",
        "Not relevant"
      ],
      [
        "OLB003=5; answer blank",
        "No live-in spouse or partner"
      ]
    ],
    "levels": [
      "No live-in spouse or partner",
      "I always decide",
      "I mostly decide",
      "Equal say",
      "Partner mostly decides",
      "Partner always decides",
      "Someone else decides",
      "Not relevant"
    ],
    "allowed": [
      "I always decide",
      "I mostly decide",
      "Equal say",
      "Partner mostly decides",
      "Partner always decides",
      "Someone else decides"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No live-in spouse or partner; Not relevant.",
    "available": 6805,
    "missing": 259,
    "eligible": 43,
    "ineligible": 216,
    "missingDetails": "61 answers conflicting with a preceding answer; 43 missing answers among respondents confirmed eligible for the question; 155 cases where the preceding answers do not establish eligibility.",
    "flags": "Keep the 789 observed categories with household or preceding-answer flags; a flag alone does not establish an error.",
    "checks": [
      [
        "OLB003",
        "live-in spouse or partner; 1=Yes, 5=No"
      ]
    ],
    "rule": "ordinary"
  },
  "lb:070": {
    "variable": "r12lb005c6",
    "title": "Health insurance choice",
    "source": "OLB005C6",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB005C6 as r12lb005c6. Use the recorded decision-maker answer. Keep Not relevant separate from a no-partner skip. OLB003=1 confirms eligibility. Keep valid answers with unknown partner status flagged. Other answers conflicting with OLB003=5 remain NA. Keep a reported 7 as Not relevant, separately from having no partner.",
    "categoryNote": "",
    "responseMeaning": "1=I always decide; 2=I mostly decide; 3=Equal say; 4=Partner mostly decides; 5=Partner always decides; 6=Someone else decides; 7=Not relevant; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "I always decide"
      ],
      [
        "2",
        "I mostly decide"
      ],
      [
        "3",
        "Equal say"
      ],
      [
        "4",
        "Partner mostly decides"
      ],
      [
        "5",
        "Partner always decides"
      ],
      [
        "6",
        "Someone else decides"
      ],
      [
        "7",
        "Not relevant"
      ],
      [
        "OLB003=5; answer blank",
        "No live-in spouse or partner"
      ]
    ],
    "levels": [
      "No live-in spouse or partner",
      "I always decide",
      "I mostly decide",
      "Equal say",
      "Partner mostly decides",
      "Partner always decides",
      "Someone else decides",
      "Not relevant"
    ],
    "allowed": [
      "I always decide",
      "I mostly decide",
      "Equal say",
      "Partner mostly decides",
      "Partner always decides",
      "Someone else decides"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No live-in spouse or partner; Not relevant.",
    "available": 6795,
    "missing": 269,
    "eligible": 41,
    "ineligible": 228,
    "missingDetails": "68 answers conflicting with a preceding answer; 160 cases where the preceding answers do not establish eligibility; 41 missing answers among respondents confirmed eligible for the question.",
    "flags": "Keep the 779 observed categories with household or preceding-answer flags; a flag alone does not establish an error.",
    "checks": [
      [
        "OLB003",
        "live-in spouse or partner; 1=Yes, 5=No"
      ]
    ],
    "rule": "ordinary"
  },
  "lb:071": {
    "variable": "r12lb005c7",
    "title": "Doctor choice",
    "source": "OLB005C7",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB005C7 as r12lb005c7. Use the recorded decision-maker answer. Keep Not relevant separate from a no-partner skip. OLB003=1 confirms eligibility. Keep valid answers with unknown partner status flagged. Other answers conflicting with OLB003=5 remain NA. Keep a reported 7 as Not relevant, separately from having no partner.",
    "categoryNote": "",
    "responseMeaning": "1=I always decide; 2=I mostly decide; 3=Equal say; 4=Partner mostly decides; 5=Partner always decides; 6=Someone else decides; 7=Not relevant; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "I always decide"
      ],
      [
        "2",
        "I mostly decide"
      ],
      [
        "3",
        "Equal say"
      ],
      [
        "4",
        "Partner mostly decides"
      ],
      [
        "5",
        "Partner always decides"
      ],
      [
        "6",
        "Someone else decides"
      ],
      [
        "7",
        "Not relevant"
      ],
      [
        "OLB003=5; answer blank",
        "No live-in spouse or partner"
      ]
    ],
    "levels": [
      "No live-in spouse or partner",
      "I always decide",
      "I mostly decide",
      "Equal say",
      "Partner mostly decides",
      "Partner always decides",
      "Someone else decides",
      "Not relevant"
    ],
    "allowed": [
      "I always decide",
      "I mostly decide",
      "Equal say",
      "Partner mostly decides",
      "Partner always decides",
      "Someone else decides"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No live-in spouse or partner; Not relevant.",
    "available": 6816,
    "missing": 248,
    "eligible": 31,
    "ineligible": 217,
    "missingDetails": "71 answers conflicting with a preceding answer; 146 cases where the preceding answers do not establish eligibility; 31 missing answers among respondents confirmed eligible for the question.",
    "flags": "Keep the 791 observed categories with household or preceding-answer flags; a flag alone does not establish an error.",
    "checks": [
      [
        "OLB003",
        "live-in spouse or partner; 1=Yes, 5=No"
      ]
    ],
    "rule": "ordinary"
  },
  "lb:072": {
    "variable": "r12lb005c8",
    "title": "TV programme choice",
    "source": "OLB005C8",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB005C8 as r12lb005c8. Use the recorded decision-maker answer. Keep Not relevant separate from a no-partner skip. OLB003=1 confirms eligibility. Keep valid answers with unknown partner status flagged. Other answers conflicting with OLB003=5 remain NA. Keep a reported 7 as Not relevant, separately from having no partner.",
    "categoryNote": "",
    "responseMeaning": "1=I always decide; 2=I mostly decide; 3=Equal say; 4=Partner mostly decides; 5=Partner always decides; 6=Someone else decides; 7=Not relevant; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "I always decide"
      ],
      [
        "2",
        "I mostly decide"
      ],
      [
        "3",
        "Equal say"
      ],
      [
        "4",
        "Partner mostly decides"
      ],
      [
        "5",
        "Partner always decides"
      ],
      [
        "6",
        "Someone else decides"
      ],
      [
        "7",
        "Not relevant"
      ],
      [
        "OLB003=5; answer blank",
        "No live-in spouse or partner"
      ]
    ],
    "levels": [
      "No live-in spouse or partner",
      "I always decide",
      "I mostly decide",
      "Equal say",
      "Partner mostly decides",
      "Partner always decides",
      "Someone else decides",
      "Not relevant"
    ],
    "allowed": [
      "I always decide",
      "I mostly decide",
      "Equal say",
      "Partner mostly decides",
      "Partner always decides",
      "Someone else decides"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No live-in spouse or partner; Not relevant.",
    "available": 6823,
    "missing": 241,
    "eligible": 27,
    "ineligible": 214,
    "missingDetails": "70 answers conflicting with a preceding answer; 144 cases where the preceding answers do not establish eligibility; 27 missing answers among respondents confirmed eligible for the question.",
    "flags": "Keep the 794 observed categories with household or preceding-answer flags; a flag alone does not establish an error.",
    "checks": [
      [
        "OLB003",
        "live-in spouse or partner; 1=Yes, 5=No"
      ]
    ],
    "rule": "ordinary"
  },
  "lb:073": {
    "variable": "r12lb005c9",
    "title": "Vacation choice",
    "source": "OLB005C9",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB005C9 as r12lb005c9. Use the recorded decision-maker answer. Keep Not relevant separate from a no-partner skip. OLB003=1 confirms eligibility. Keep valid answers with unknown partner status flagged. Other answers conflicting with OLB003=5 remain NA. Keep a reported 7 as Not relevant, separately from having no partner.",
    "categoryNote": "",
    "responseMeaning": "1=I always decide; 2=I mostly decide; 3=Equal say; 4=Partner mostly decides; 5=Partner always decides; 6=Someone else decides; 7=Not relevant; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "I always decide"
      ],
      [
        "2",
        "I mostly decide"
      ],
      [
        "3",
        "Equal say"
      ],
      [
        "4",
        "Partner mostly decides"
      ],
      [
        "5",
        "Partner always decides"
      ],
      [
        "6",
        "Someone else decides"
      ],
      [
        "7",
        "Not relevant"
      ],
      [
        "OLB003=5; answer blank",
        "No live-in spouse or partner"
      ]
    ],
    "levels": [
      "No live-in spouse or partner",
      "I always decide",
      "I mostly decide",
      "Equal say",
      "Partner mostly decides",
      "Partner always decides",
      "Someone else decides",
      "Not relevant"
    ],
    "allowed": [
      "I always decide",
      "I mostly decide",
      "Equal say",
      "Partner mostly decides",
      "Partner always decides",
      "Someone else decides"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No live-in spouse or partner; Not relevant.",
    "available": 6822,
    "missing": 242,
    "eligible": 33,
    "ineligible": 209,
    "missingDetails": "61 answers conflicting with a preceding answer; 148 cases where the preceding answers do not establish eligibility; 33 missing answers among respondents confirmed eligible for the question.",
    "flags": "Keep the 798 observed categories with household or preceding-answer flags; a flag alone does not establish an error.",
    "checks": [
      [
        "OLB003",
        "live-in spouse or partner; 1=Yes, 5=No"
      ]
    ],
    "rule": "ordinary"
  },
  "lb:074": {
    "variable": "r12lb005d1",
    "title": "Managing bills",
    "source": "OLB005D1",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB005D1 as r12lb005d1. Use the recorded answer about who does the task. The booklet skips this block when OLB003=5. OLB003=1 confirms eligibility. Keep valid answers with unknown partner status flagged. Other answers conflicting with OLB003=5 remain NA. Keep a reported 7 as Not relevant, separately from having no partner.",
    "categoryNote": "",
    "responseMeaning": "1=I always do it; 2=I mostly do it; 3=Equal share; 4=Partner mostly does it; 5=Partner always does it; 6=Someone else does it; 7=Not relevant; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "I always do it"
      ],
      [
        "2",
        "I mostly do it"
      ],
      [
        "3",
        "Equal share"
      ],
      [
        "4",
        "Partner mostly does it"
      ],
      [
        "5",
        "Partner always does it"
      ],
      [
        "6",
        "Someone else does it"
      ],
      [
        "7",
        "Not relevant"
      ],
      [
        "OLB003=5; answer blank",
        "No live-in spouse or partner"
      ]
    ],
    "levels": [
      "No live-in spouse or partner",
      "I always do it",
      "I mostly do it",
      "Equal share",
      "Partner mostly does it",
      "Partner always does it",
      "Someone else does it",
      "Not relevant"
    ],
    "allowed": [
      "I always do it",
      "I mostly do it",
      "Equal share",
      "Partner mostly does it",
      "Partner always does it",
      "Someone else does it"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No live-in spouse or partner; Not relevant.",
    "available": 6522,
    "missing": 542,
    "eligible": 24,
    "ineligible": 518,
    "missingDetails": "427 answers conflicting with a preceding answer; 91 cases where the preceding answers do not establish eligibility; 24 missing answers among respondents confirmed eligible for the question.",
    "flags": "Keep the 845 observed categories with household or preceding-answer flags; a flag alone does not establish an error.",
    "checks": [
      [
        "OLB003",
        "live-in spouse or partner; 1=Yes, 5=No"
      ]
    ],
    "rule": "ordinary"
  },
  "lb:075": {
    "variable": "r12lb005d2",
    "title": "Filing taxes",
    "source": "OLB005D2",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB005D2 as r12lb005d2. Use the recorded answer about who does the task. The booklet skips this block when OLB003=5. OLB003=1 confirms eligibility. Keep valid answers with unknown partner status flagged. Other answers conflicting with OLB003=5 remain NA. Keep a reported 7 as Not relevant, separately from having no partner.",
    "categoryNote": "",
    "responseMeaning": "1=I always do it; 2=I mostly do it; 3=Equal share; 4=Partner mostly does it; 5=Partner always does it; 6=Someone else does it; 7=Not relevant; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "I always do it"
      ],
      [
        "2",
        "I mostly do it"
      ],
      [
        "3",
        "Equal share"
      ],
      [
        "4",
        "Partner mostly does it"
      ],
      [
        "5",
        "Partner always does it"
      ],
      [
        "6",
        "Someone else does it"
      ],
      [
        "7",
        "Not relevant"
      ],
      [
        "OLB003=5; answer blank",
        "No live-in spouse or partner"
      ]
    ],
    "levels": [
      "No live-in spouse or partner",
      "I always do it",
      "I mostly do it",
      "Equal share",
      "Partner mostly does it",
      "Partner always does it",
      "Someone else does it",
      "Not relevant"
    ],
    "allowed": [
      "I always do it",
      "I mostly do it",
      "Equal share",
      "Partner mostly does it",
      "Partner always does it",
      "Someone else does it"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No live-in spouse or partner; Not relevant.",
    "available": 6599,
    "missing": 465,
    "eligible": 33,
    "ineligible": 432,
    "missingDetails": "314 answers conflicting with a preceding answer; 118 cases where the preceding answers do not establish eligibility; 33 missing answers among respondents confirmed eligible for the question.",
    "flags": "Keep the 903 observed categories with household or preceding-answer flags; a flag alone does not establish an error.",
    "checks": [
      [
        "OLB003",
        "live-in spouse or partner; 1=Yes, 5=No"
      ]
    ],
    "rule": "ordinary"
  },
  "lb:076": {
    "variable": "r12lb005d3",
    "title": "Medical forms",
    "source": "OLB005D3",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB005D3 as r12lb005d3. Use the recorded answer about who does the task. The booklet skips this block when OLB003=5. OLB003=1 confirms eligibility. Keep valid answers with unknown partner status flagged. Other answers conflicting with OLB003=5 remain NA. Keep a reported 7 as Not relevant, separately from having no partner.",
    "categoryNote": "",
    "responseMeaning": "1=I always do it; 2=I mostly do it; 3=Equal share; 4=Partner mostly does it; 5=Partner always does it; 6=Someone else does it; 7=Not relevant; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "I always do it"
      ],
      [
        "2",
        "I mostly do it"
      ],
      [
        "3",
        "Equal share"
      ],
      [
        "4",
        "Partner mostly does it"
      ],
      [
        "5",
        "Partner always does it"
      ],
      [
        "6",
        "Someone else does it"
      ],
      [
        "7",
        "Not relevant"
      ],
      [
        "OLB003=5; answer blank",
        "No live-in spouse or partner"
      ]
    ],
    "levels": [
      "No live-in spouse or partner",
      "I always do it",
      "I mostly do it",
      "Equal share",
      "Partner mostly does it",
      "Partner always does it",
      "Someone else does it",
      "Not relevant"
    ],
    "allowed": [
      "I always do it",
      "I mostly do it",
      "Equal share",
      "Partner mostly does it",
      "Partner always does it",
      "Someone else does it"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No live-in spouse or partner; Not relevant.",
    "available": 6532,
    "missing": 532,
    "eligible": 40,
    "ineligible": 492,
    "missingDetails": "383 answers conflicting with a preceding answer; 109 cases where the preceding answers do not establish eligibility; 40 missing answers among respondents confirmed eligible for the question.",
    "flags": "Keep the 850 observed categories with household or preceding-answer flags; a flag alone does not establish an error.",
    "checks": [
      [
        "OLB003",
        "live-in spouse or partner; 1=Yes, 5=No"
      ]
    ],
    "rule": "ordinary"
  },
  "lb:077": {
    "variable": "r12lb005d4",
    "title": "Grocery shopping",
    "source": "OLB005D4",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB005D4 as r12lb005d4. Use the recorded answer about who does the task. The booklet skips this block when OLB003=5. OLB003=1 confirms eligibility. Keep valid answers with unknown partner status flagged. Other answers conflicting with OLB003=5 remain NA. Keep a reported 7 as Not relevant, separately from having no partner.",
    "categoryNote": "",
    "responseMeaning": "1=I always do it; 2=I mostly do it; 3=Equal share; 4=Partner mostly does it; 5=Partner always does it; 6=Someone else does it; 7=Not relevant; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "I always do it"
      ],
      [
        "2",
        "I mostly do it"
      ],
      [
        "3",
        "Equal share"
      ],
      [
        "4",
        "Partner mostly does it"
      ],
      [
        "5",
        "Partner always does it"
      ],
      [
        "6",
        "Someone else does it"
      ],
      [
        "7",
        "Not relevant"
      ],
      [
        "OLB003=5; answer blank",
        "No live-in spouse or partner"
      ]
    ],
    "levels": [
      "No live-in spouse or partner",
      "I always do it",
      "I mostly do it",
      "Equal share",
      "Partner mostly does it",
      "Partner always does it",
      "Someone else does it",
      "Not relevant"
    ],
    "allowed": [
      "I always do it",
      "I mostly do it",
      "Equal share",
      "Partner mostly does it",
      "Partner always does it",
      "Someone else does it"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No live-in spouse or partner; Not relevant.",
    "available": 6546,
    "missing": 518,
    "eligible": 13,
    "ineligible": 505,
    "missingDetails": "412 answers conflicting with a preceding answer; 93 cases where the preceding answers do not establish eligibility; 13 missing answers among respondents confirmed eligible for the question.",
    "flags": "Keep the 843 observed categories with household or preceding-answer flags; a flag alone does not establish an error.",
    "checks": [
      [
        "OLB003",
        "live-in spouse or partner; 1=Yes, 5=No"
      ]
    ],
    "rule": "ordinary"
  },
  "lb:078": {
    "variable": "r12lb005d5",
    "title": "Preparing meals",
    "source": "OLB005D5",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB005D5 as r12lb005d5. Use the recorded answer about who does the task. The booklet skips this block when OLB003=5. OLB003=1 confirms eligibility. Keep valid answers with unknown partner status flagged. Other answers conflicting with OLB003=5 remain NA. Keep a reported 7 as Not relevant, separately from having no partner.",
    "categoryNote": "",
    "responseMeaning": "1=I always do it; 2=I mostly do it; 3=Equal share; 4=Partner mostly does it; 5=Partner always does it; 6=Someone else does it; 7=Not relevant; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "I always do it"
      ],
      [
        "2",
        "I mostly do it"
      ],
      [
        "3",
        "Equal share"
      ],
      [
        "4",
        "Partner mostly does it"
      ],
      [
        "5",
        "Partner always does it"
      ],
      [
        "6",
        "Someone else does it"
      ],
      [
        "7",
        "Not relevant"
      ],
      [
        "OLB003=5; answer blank",
        "No live-in spouse or partner"
      ]
    ],
    "levels": [
      "No live-in spouse or partner",
      "I always do it",
      "I mostly do it",
      "Equal share",
      "Partner mostly does it",
      "Partner always does it",
      "Someone else does it",
      "Not relevant"
    ],
    "allowed": [
      "I always do it",
      "I mostly do it",
      "Equal share",
      "Partner mostly does it",
      "Partner always does it",
      "Someone else does it"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No live-in spouse or partner; Not relevant.",
    "available": 6556,
    "missing": 508,
    "eligible": 14,
    "ineligible": 494,
    "missingDetails": "403 answers conflicting with a preceding answer; 91 cases where the preceding answers do not establish eligibility; 14 missing answers among respondents confirmed eligible for the question.",
    "flags": "Keep the 852 observed categories with household or preceding-answer flags; a flag alone does not establish an error.",
    "checks": [
      [
        "OLB003",
        "live-in spouse or partner; 1=Yes, 5=No"
      ]
    ],
    "rule": "ordinary"
  },
  "lb:079": {
    "variable": "r12lb013a",
    "title": "Relatives living in the neighborhood",
    "source": "OLB013A",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB013A as r12lb013a. Use Yes/No. OLB010=5 with a blank item gives No other immediate family. OLB010=1 confirms eligibility. Retain reported answers with No or unknown relationship status and preserve their flags.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ],
      [
        "OLB010=5; answer blank",
        "No other immediate family"
      ]
    ],
    "levels": [
      "No other immediate family",
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No other immediate family.",
    "available": 6861,
    "missing": 203,
    "eligible": 140,
    "ineligible": 63,
    "missingDetails": "140 missing neighborhood answers with the relationship confirmed; 63 cases with unknown relationship status.",
    "flags": "Keep the 263 observed categories with household or preceding-answer flags; a flag alone does not establish an error.",
    "checks": [
      [
        "OLB010",
        "other immediate family; 1=Yes, 5=No"
      ],
      [
        "R12LBCOMP",
        "Leave-Behind questionnaire completion; 1=Returned"
      ]
    ],
    "rule": "relationship"
  },
  "lb:080": {
    "variable": "r12lb017a",
    "title": "Good friends living in the neighborhood",
    "source": "OLB017A",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB017A as r12lb017a. Use Yes/No. OLB014=5 with a blank item gives No friends. OLB014=1 confirms eligibility. Retain reported answers with No or unknown relationship status and preserve their flags.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ],
      [
        "OLB014=5; answer blank",
        "No friends"
      ]
    ],
    "levels": [
      "No friends",
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No friends.",
    "available": 6949,
    "missing": 115,
    "eligible": 51,
    "ineligible": 64,
    "missingDetails": "64 cases with unknown relationship status; 51 missing neighborhood answers with the relationship confirmed.",
    "flags": "Keep the 295 observed categories with household or preceding-answer flags; a flag alone does not establish an error.",
    "checks": [
      [
        "OLB014",
        "friends; 1=Yes, 5=No"
      ],
      [
        "R12LBCOMP",
        "Leave-Behind questionnaire completion; 1=Returned"
      ]
    ],
    "rule": "relationship"
  },
  "lb:081": {
    "variable": "r12lb023",
    "title": "Perceived control over health",
    "source": "OLB023",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB023 as r12lb023. Keep all eleven rating levels; do not combine them.",
    "categoryNote": "",
    "responseMeaning": "0=No control; 1–9=intermediate ratings; 10=Very much control.",
    "codes": [
      [
        "0",
        "No control"
      ],
      [
        "1",
        "Control rating 1"
      ],
      [
        "2",
        "Control rating 2"
      ],
      [
        "3",
        "Control rating 3"
      ],
      [
        "4",
        "Control rating 4"
      ],
      [
        "5",
        "Control rating 5"
      ],
      [
        "6",
        "Control rating 6"
      ],
      [
        "7",
        "Control rating 7"
      ],
      [
        "8",
        "Control rating 8"
      ],
      [
        "9",
        "Control rating 9"
      ],
      [
        "10",
        "Very much control"
      ]
    ],
    "levels": [
      "No control",
      "Control rating 1",
      "Control rating 2",
      "Control rating 3",
      "Control rating 4",
      "Control rating 5",
      "Control rating 6",
      "Control rating 7",
      "Control rating 8",
      "Control rating 9",
      "Very much control"
    ],
    "allowed": [
      "No control",
      "Control rating 1",
      "Control rating 2",
      "Control rating 3",
      "Control rating 4",
      "Control rating 5",
      "Control rating 6",
      "Control rating 7",
      "Control rating 8",
      "Control rating 9",
      "Very much control"
    ],
    "allowedNote": "Impute only among the 11 recorded categories.",
    "available": 6808,
    "missing": 256,
    "eligible": 256,
    "ineligible": 0,
    "missingDetails": "256 unanswered items in returned questionnaires, with no applicable skip.",
    "flags": "",
    "checks": [
      [
        "R12LBCOMP",
        "Leave-Behind questionnaire completion; 1=Returned"
      ]
    ],
    "rule": "lb"
  },
  "lb:082": {
    "variable": "r12lb024",
    "title": "Perceived control over social life",
    "source": "OLB024",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB024 as r12lb024. Keep all eleven rating levels; do not combine them.",
    "categoryNote": "",
    "responseMeaning": "0=No control; 1–9=intermediate ratings; 10=Very much control.",
    "codes": [
      [
        "0",
        "No control"
      ],
      [
        "1",
        "Control rating 1"
      ],
      [
        "2",
        "Control rating 2"
      ],
      [
        "3",
        "Control rating 3"
      ],
      [
        "4",
        "Control rating 4"
      ],
      [
        "5",
        "Control rating 5"
      ],
      [
        "6",
        "Control rating 6"
      ],
      [
        "7",
        "Control rating 7"
      ],
      [
        "8",
        "Control rating 8"
      ],
      [
        "9",
        "Control rating 9"
      ],
      [
        "10",
        "Very much control"
      ]
    ],
    "levels": [
      "No control",
      "Control rating 1",
      "Control rating 2",
      "Control rating 3",
      "Control rating 4",
      "Control rating 5",
      "Control rating 6",
      "Control rating 7",
      "Control rating 8",
      "Control rating 9",
      "Very much control"
    ],
    "allowed": [
      "No control",
      "Control rating 1",
      "Control rating 2",
      "Control rating 3",
      "Control rating 4",
      "Control rating 5",
      "Control rating 6",
      "Control rating 7",
      "Control rating 8",
      "Control rating 9",
      "Very much control"
    ],
    "allowedNote": "Impute only among the 11 recorded categories.",
    "available": 6919,
    "missing": 145,
    "eligible": 145,
    "ineligible": 0,
    "missingDetails": "145 unanswered items in returned questionnaires, with no applicable skip.",
    "flags": "",
    "checks": [
      [
        "R12LBCOMP",
        "Leave-Behind questionnaire completion; 1=Returned"
      ]
    ],
    "rule": "lb"
  },
  "lb:083": {
    "variable": "r12lb025",
    "title": "Perceived control over finances",
    "source": "OLB025",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB025 as r12lb025. Keep all eleven rating levels; do not combine them.",
    "categoryNote": "",
    "responseMeaning": "0=No control; 1–9=intermediate ratings; 10=Very much control.",
    "codes": [
      [
        "0",
        "No control"
      ],
      [
        "1",
        "Control rating 1"
      ],
      [
        "2",
        "Control rating 2"
      ],
      [
        "3",
        "Control rating 3"
      ],
      [
        "4",
        "Control rating 4"
      ],
      [
        "5",
        "Control rating 5"
      ],
      [
        "6",
        "Control rating 6"
      ],
      [
        "7",
        "Control rating 7"
      ],
      [
        "8",
        "Control rating 8"
      ],
      [
        "9",
        "Control rating 9"
      ],
      [
        "10",
        "Very much control"
      ]
    ],
    "levels": [
      "No control",
      "Control rating 1",
      "Control rating 2",
      "Control rating 3",
      "Control rating 4",
      "Control rating 5",
      "Control rating 6",
      "Control rating 7",
      "Control rating 8",
      "Control rating 9",
      "Very much control"
    ],
    "allowed": [
      "No control",
      "Control rating 1",
      "Control rating 2",
      "Control rating 3",
      "Control rating 4",
      "Control rating 5",
      "Control rating 6",
      "Control rating 7",
      "Control rating 8",
      "Control rating 9",
      "Very much control"
    ],
    "allowedNote": "Impute only among the 11 recorded categories.",
    "available": 6926,
    "missing": 138,
    "eligible": 138,
    "ineligible": 0,
    "missingDetails": "138 unanswered items in returned questionnaires, with no applicable skip.",
    "flags": "",
    "checks": [
      [
        "R12LBCOMP",
        "Leave-Behind questionnaire completion; 1=Returned"
      ]
    ],
    "rule": "lb"
  },
  "lb:084": {
    "variable": "r12lb025a",
    "title": "Change in control over finances in the last year",
    "source": "OLB025A",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB025A as r12lb025a. Use the recorded answer.",
    "categoryNote": "",
    "responseMeaning": "1=Yes, i have less control; 2=Yes, i have more control; 3=No, the amount of control i have has stayed the same; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes, i have less control"
      ],
      [
        "2",
        "Yes, i have more control"
      ],
      [
        "3",
        "No,  the amount of control i have has stayed the same"
      ]
    ],
    "levels": [
      "Yes, i have less control",
      "Yes, i have more control",
      "No,  the amount of control i have has stayed the same"
    ],
    "allowed": [
      "Yes, i have less control",
      "Yes, i have more control",
      "No,  the amount of control i have has stayed the same"
    ],
    "allowedNote": "Impute only among the 3 recorded categories.",
    "available": 6936,
    "missing": 128,
    "eligible": 128,
    "ineligible": 0,
    "missingDetails": "128 unanswered items in returned questionnaires, with no applicable skip.",
    "flags": "",
    "checks": [
      [
        "R12LBCOMP",
        "Leave-Behind questionnaire completion; 1=Returned"
      ]
    ],
    "rule": "lb"
  },
  "lb:096": {
    "variable": "r12lb032_1",
    "title": "Risk willingness while driving",
    "source": "OLB032_1",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB032_1 as r12lb032_1. Keep all eleven risk-rating levels. Zero means unwilling, not an absent activity.",
    "categoryNote": "",
    "responseMeaning": "0=Unwilling to take risks; 1–9=intermediate ratings; 10=Fully prepared to take risks.",
    "codes": [
      [
        "0",
        "Unwilling to take any risks"
      ],
      [
        "1",
        "Risk willingness rating 1"
      ],
      [
        "2",
        "Risk willingness rating 2"
      ],
      [
        "3",
        "Risk willingness rating 3"
      ],
      [
        "4",
        "Risk willingness rating 4"
      ],
      [
        "5",
        "Risk willingness rating 5"
      ],
      [
        "6",
        "Risk willingness rating 6"
      ],
      [
        "7",
        "Risk willingness rating 7"
      ],
      [
        "8",
        "Risk willingness rating 8"
      ],
      [
        "9",
        "Risk willingness rating 9"
      ],
      [
        "10",
        "Fully prepared to take risks"
      ]
    ],
    "levels": [
      "Unwilling to take any risks",
      "Risk willingness rating 1",
      "Risk willingness rating 2",
      "Risk willingness rating 3",
      "Risk willingness rating 4",
      "Risk willingness rating 5",
      "Risk willingness rating 6",
      "Risk willingness rating 7",
      "Risk willingness rating 8",
      "Risk willingness rating 9",
      "Fully prepared to take risks"
    ],
    "allowed": [
      "Unwilling to take any risks",
      "Risk willingness rating 1",
      "Risk willingness rating 2",
      "Risk willingness rating 3",
      "Risk willingness rating 4",
      "Risk willingness rating 5",
      "Risk willingness rating 6",
      "Risk willingness rating 7",
      "Risk willingness rating 8",
      "Risk willingness rating 9",
      "Fully prepared to take risks"
    ],
    "allowedNote": "Impute only among the 11 recorded categories.",
    "available": 6847,
    "missing": 217,
    "eligible": 217,
    "ineligible": 0,
    "missingDetails": "217 unanswered items in returned questionnaires, with no applicable skip.",
    "flags": "",
    "checks": [
      [
        "R12LBCOMP",
        "Leave-Behind questionnaire completion; 1=Returned"
      ]
    ],
    "rule": "lb"
  },
  "lb:097": {
    "variable": "r12lb032_2",
    "title": "Risk willingness in financial matters",
    "source": "OLB032_2",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB032_2 as r12lb032_2. Keep all eleven risk-rating levels. Zero means unwilling, not an absent activity.",
    "categoryNote": "",
    "responseMeaning": "0=Unwilling to take risks; 1–9=intermediate ratings; 10=Fully prepared to take risks.",
    "codes": [
      [
        "0",
        "Unwilling to take any risks"
      ],
      [
        "1",
        "Risk willingness rating 1"
      ],
      [
        "2",
        "Risk willingness rating 2"
      ],
      [
        "3",
        "Risk willingness rating 3"
      ],
      [
        "4",
        "Risk willingness rating 4"
      ],
      [
        "5",
        "Risk willingness rating 5"
      ],
      [
        "6",
        "Risk willingness rating 6"
      ],
      [
        "7",
        "Risk willingness rating 7"
      ],
      [
        "8",
        "Risk willingness rating 8"
      ],
      [
        "9",
        "Risk willingness rating 9"
      ],
      [
        "10",
        "Fully prepared to take risks"
      ]
    ],
    "levels": [
      "Unwilling to take any risks",
      "Risk willingness rating 1",
      "Risk willingness rating 2",
      "Risk willingness rating 3",
      "Risk willingness rating 4",
      "Risk willingness rating 5",
      "Risk willingness rating 6",
      "Risk willingness rating 7",
      "Risk willingness rating 8",
      "Risk willingness rating 9",
      "Fully prepared to take risks"
    ],
    "allowed": [
      "Unwilling to take any risks",
      "Risk willingness rating 1",
      "Risk willingness rating 2",
      "Risk willingness rating 3",
      "Risk willingness rating 4",
      "Risk willingness rating 5",
      "Risk willingness rating 6",
      "Risk willingness rating 7",
      "Risk willingness rating 8",
      "Risk willingness rating 9",
      "Fully prepared to take risks"
    ],
    "allowedNote": "Impute only among the 11 recorded categories.",
    "available": 6903,
    "missing": 161,
    "eligible": 161,
    "ineligible": 0,
    "missingDetails": "161 unanswered items in returned questionnaires, with no applicable skip.",
    "flags": "",
    "checks": [
      [
        "R12LBCOMP",
        "Leave-Behind questionnaire completion; 1=Returned"
      ]
    ],
    "rule": "lb"
  },
  "lb:098": {
    "variable": "r12lb032_3",
    "title": "Risk willingness during leisure or sport",
    "source": "OLB032_3",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB032_3 as r12lb032_3. Keep all eleven risk-rating levels. Zero means unwilling, not an absent activity.",
    "categoryNote": "",
    "responseMeaning": "0=Unwilling to take risks; 1–9=intermediate ratings; 10=Fully prepared to take risks.",
    "codes": [
      [
        "0",
        "Unwilling to take any risks"
      ],
      [
        "1",
        "Risk willingness rating 1"
      ],
      [
        "2",
        "Risk willingness rating 2"
      ],
      [
        "3",
        "Risk willingness rating 3"
      ],
      [
        "4",
        "Risk willingness rating 4"
      ],
      [
        "5",
        "Risk willingness rating 5"
      ],
      [
        "6",
        "Risk willingness rating 6"
      ],
      [
        "7",
        "Risk willingness rating 7"
      ],
      [
        "8",
        "Risk willingness rating 8"
      ],
      [
        "9",
        "Risk willingness rating 9"
      ],
      [
        "10",
        "Fully prepared to take risks"
      ]
    ],
    "levels": [
      "Unwilling to take any risks",
      "Risk willingness rating 1",
      "Risk willingness rating 2",
      "Risk willingness rating 3",
      "Risk willingness rating 4",
      "Risk willingness rating 5",
      "Risk willingness rating 6",
      "Risk willingness rating 7",
      "Risk willingness rating 8",
      "Risk willingness rating 9",
      "Fully prepared to take risks"
    ],
    "allowed": [
      "Unwilling to take any risks",
      "Risk willingness rating 1",
      "Risk willingness rating 2",
      "Risk willingness rating 3",
      "Risk willingness rating 4",
      "Risk willingness rating 5",
      "Risk willingness rating 6",
      "Risk willingness rating 7",
      "Risk willingness rating 8",
      "Risk willingness rating 9",
      "Fully prepared to take risks"
    ],
    "allowedNote": "Impute only among the 11 recorded categories.",
    "available": 6804,
    "missing": 260,
    "eligible": 260,
    "ineligible": 0,
    "missingDetails": "260 unanswered items in returned questionnaires, with no applicable skip.",
    "flags": "",
    "checks": [
      [
        "R12LBCOMP",
        "Leave-Behind questionnaire completion; 1=Returned"
      ]
    ],
    "rule": "lb"
  },
  "lb:099": {
    "variable": "r12lb032_4",
    "title": "Risk willingness in occupation",
    "source": "OLB032_4",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB032_4 as r12lb032_4. Keep all eleven risk-rating levels. Zero means unwilling, not an absent activity. Keep valid 0–10 ratings from workers and nonworkers. For a missing rating, OLB072=1 confirms eligibility for imputation; nonworkers and unknown work status remain NA.",
    "categoryNote": "",
    "responseMeaning": "0=Unwilling to take risks; 1–9=intermediate ratings; 10=Fully prepared to take risks.",
    "codes": [
      [
        "0",
        "Unwilling to take any risks"
      ],
      [
        "1",
        "Risk willingness rating 1"
      ],
      [
        "2",
        "Risk willingness rating 2"
      ],
      [
        "3",
        "Risk willingness rating 3"
      ],
      [
        "4",
        "Risk willingness rating 4"
      ],
      [
        "5",
        "Risk willingness rating 5"
      ],
      [
        "6",
        "Risk willingness rating 6"
      ],
      [
        "7",
        "Risk willingness rating 7"
      ],
      [
        "8",
        "Risk willingness rating 8"
      ],
      [
        "9",
        "Risk willingness rating 9"
      ],
      [
        "10",
        "Fully prepared to take risks"
      ]
    ],
    "levels": [
      "Unwilling to take any risks",
      "Risk willingness rating 1",
      "Risk willingness rating 2",
      "Risk willingness rating 3",
      "Risk willingness rating 4",
      "Risk willingness rating 5",
      "Risk willingness rating 6",
      "Risk willingness rating 7",
      "Risk willingness rating 8",
      "Risk willingness rating 9",
      "Fully prepared to take risks"
    ],
    "allowed": [
      "Unwilling to take any risks",
      "Risk willingness rating 1",
      "Risk willingness rating 2",
      "Risk willingness rating 3",
      "Risk willingness rating 4",
      "Risk willingness rating 5",
      "Risk willingness rating 6",
      "Risk willingness rating 7",
      "Risk willingness rating 8",
      "Risk willingness rating 9",
      "Fully prepared to take risks"
    ],
    "allowedNote": "Impute only among the 11 recorded categories.",
    "available": 6301,
    "missing": 763,
    "eligible": 29,
    "ineligible": 734,
    "missingDetails": "619 nonworkers with a missing occupation-risk rating; 115 missing occupation-risk ratings with unknown work status; 29 missing occupation-risk ratings from current workers.",
    "flags": "",
    "checks": [
      [
        "R12LBCOMP",
        "Leave-Behind questionnaire completion; 1=Returned"
      ],
      [
        "OLB072",
        "currently working; 1=Yes, 5=No"
      ]
    ],
    "rule": "occupation"
  },
  "lb:100": {
    "variable": "r12lb032_5",
    "title": "Risk willingness with health",
    "source": "OLB032_5",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB032_5 as r12lb032_5. Keep all eleven risk-rating levels. Zero means unwilling, not an absent activity.",
    "categoryNote": "",
    "responseMeaning": "0=Unwilling to take risks; 1–9=intermediate ratings; 10=Fully prepared to take risks.",
    "codes": [
      [
        "0",
        "Unwilling to take any risks"
      ],
      [
        "1",
        "Risk willingness rating 1"
      ],
      [
        "2",
        "Risk willingness rating 2"
      ],
      [
        "3",
        "Risk willingness rating 3"
      ],
      [
        "4",
        "Risk willingness rating 4"
      ],
      [
        "5",
        "Risk willingness rating 5"
      ],
      [
        "6",
        "Risk willingness rating 6"
      ],
      [
        "7",
        "Risk willingness rating 7"
      ],
      [
        "8",
        "Risk willingness rating 8"
      ],
      [
        "9",
        "Risk willingness rating 9"
      ],
      [
        "10",
        "Fully prepared to take risks"
      ]
    ],
    "levels": [
      "Unwilling to take any risks",
      "Risk willingness rating 1",
      "Risk willingness rating 2",
      "Risk willingness rating 3",
      "Risk willingness rating 4",
      "Risk willingness rating 5",
      "Risk willingness rating 6",
      "Risk willingness rating 7",
      "Risk willingness rating 8",
      "Risk willingness rating 9",
      "Fully prepared to take risks"
    ],
    "allowed": [
      "Unwilling to take any risks",
      "Risk willingness rating 1",
      "Risk willingness rating 2",
      "Risk willingness rating 3",
      "Risk willingness rating 4",
      "Risk willingness rating 5",
      "Risk willingness rating 6",
      "Risk willingness rating 7",
      "Risk willingness rating 8",
      "Risk willingness rating 9",
      "Fully prepared to take risks"
    ],
    "allowedNote": "Impute only among the 11 recorded categories.",
    "available": 6903,
    "missing": 161,
    "eligible": 161,
    "ineligible": 0,
    "missingDetails": "161 unanswered items in returned questionnaires, with no applicable skip.",
    "flags": "",
    "checks": [
      [
        "R12LBCOMP",
        "Leave-Behind questionnaire completion; 1=Returned"
      ]
    ],
    "rule": "lb"
  },
  "lb:101": {
    "variable": "r12lb035",
    "title": "Difficulty paying monthly bills",
    "source": "OLB035",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB035 as r12lb035. Use the recorded answer.",
    "categoryNote": "",
    "responseMeaning": "1=Not at all difficult; 2=Not very difficult; 3=Somewhat difficult; 4=Very difficult; 5=Completely difficult; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Not at all difficult"
      ],
      [
        "2",
        "Not very difficult"
      ],
      [
        "3",
        "Somewhat difficult"
      ],
      [
        "4",
        "Very difficult"
      ],
      [
        "5",
        "Completely difficult"
      ]
    ],
    "levels": [
      "Not at all difficult",
      "Not very difficult",
      "Somewhat difficult",
      "Very difficult",
      "Completely difficult"
    ],
    "allowed": [
      "Not at all difficult",
      "Not very difficult",
      "Somewhat difficult",
      "Very difficult",
      "Completely difficult"
    ],
    "allowedNote": "Impute only among the 5 recorded categories.",
    "available": 6914,
    "missing": 150,
    "eligible": 150,
    "ineligible": 0,
    "missingDetails": "150 unanswered items in returned questionnaires, with no applicable skip.",
    "flags": "",
    "checks": [
      [
        "R12LBCOMP",
        "Leave-Behind questionnaire completion; 1=Returned"
      ]
    ],
    "rule": "lb"
  },
  "lb:106": {
    "variable": "r12lb053",
    "title": "Location of work or volunteering yesterday",
    "source": "OLB053",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB053 as r12lb053. Use the location answer. OLB050=5 with a blank location gives No work or volunteering yesterday. OLB050=1 confirms eligibility for an observed location or imputation. Keep locations recorded with unknown participation flagged; locations conflicting with OLB050=5 remain NA.",
    "categoryNote": "",
    "responseMeaning": "1=Away; 2=At home; 3=Both; 7=data unavailable. OLB050: 1=Yes; 5=No.",
    "codes": [
      [
        "1",
        "Away from home"
      ],
      [
        "2",
        "At home"
      ],
      [
        "3",
        "Both at home and away"
      ],
      [
        "OLB050=5; location blank",
        "No work or volunteering yesterday"
      ]
    ],
    "levels": [
      "No work or volunteering yesterday",
      "Away from home",
      "At home",
      "Both at home and away"
    ],
    "allowed": [
      "Away from home",
      "At home",
      "Both at home and away"
    ],
    "allowedNote": "For imputation, use the applicable response levels; exclude No work or volunteering yesterday.",
    "available": 6611,
    "missing": 453,
    "eligible": 20,
    "ineligible": 433,
    "missingDetails": "150 cases where the preceding answers do not establish eligibility; 283 answers conflicting with a preceding answer; 20 missing answers among respondents confirmed eligible for the question.",
    "flags": "Keep the 91 observed categories with household or preceding-answer flags; a flag alone does not establish an error.",
    "checks": [
      [
        "OLB050",
        "work or volunteering yesterday; 1=Yes, 5=No"
      ]
    ],
    "rule": "ordinary"
  },
  "lb:107": {
    "variable": "r12lb072",
    "title": "Currently working",
    "source": "OLB072",
    "section": "Section LB: Leave-Behind Questionnaires",
    "preparation": "Use OLB072 as r12lb072. Use the recorded answer.",
    "categoryNote": "",
    "responseMeaning": "1=Yes; 5=No; blank=skipped or unanswered.",
    "codes": [
      [
        "1",
        "Yes"
      ],
      [
        "5",
        "No"
      ]
    ],
    "levels": [
      "Yes",
      "No"
    ],
    "allowed": [
      "Yes",
      "No"
    ],
    "allowedNote": "Impute only among the 2 recorded categories.",
    "available": 6585,
    "missing": 479,
    "eligible": 479,
    "ineligible": 0,
    "missingDetails": "479 unanswered items in returned questionnaires, with no applicable skip.",
    "flags": "",
    "checks": [
      [
        "R12LBCOMP",
        "Leave-Behind questionnaire completion; 1=Returned"
      ]
    ],
    "rule": "lb"
  }
};
  // END remaining categorical reader wording
  // BEGIN categorical counterpart reader wording
  const suppliedCategoricalReview = {
  "core:012": {
    "variable": "r12balsemic",
    "selected": "R12BALSEMIC",
    "title": "Compensatory movement during balance test",
    "provider": "RAND",
    "preparation": "RAND records whether compensatory movements occurred during the semi-tandem balance test. Use the supplied No/Yes observation. An unperformed test has no movement observation; keep it NA, not No.",
    "brief": "",
    "details": "",
    "missing": 1085,
    "available": 5979,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "No compensatory movement"
      ],
      [
        "1",
        "Compensatory movement"
      ]
    ],
    "allowed": [
      "No compensatory movement",
      "Compensatory movement"
    ],
    "sourceIds": [
      "OI881",
      "OI876",
      "OI879",
      "OI970",
      "OI616",
      "OI971",
      "OI877M1",
      "OI877M2",
      "OI877M3",
      "OI877M4",
      "OI877M5"
    ],
    "purposes": {
      "OI881": "whether compensatory movements occurred",
      "OI876": "whether the semi-tandem stand was completed; 1=Yes, 5=No",
      "OI879": "whether the position was held for the full time",
      "OI970": "semi-tandem screening answer",
      "OI616": "injury or discomfort discussion",
      "OI971": "whether the semi-tandem stand felt safe",
      "OI877M1": "recorded reason for not completing the semi-tandem test",
      "OI877M2": "recorded reason for not completing the semi-tandem test",
      "OI877M3": "recorded reason for not completing the semi-tandem test",
      "OI877M4": "recorded reason for not completing the semi-tandem test",
      "OI877M5": "recorded reason for not completing the semi-tandem test"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_0801_0900.md:1346"
    ],
    "flags": "",
    "rule": "ordinary"
  },
  "core:015": {
    "variable": "r12retsat",
    "selected": "R12RETSAT",
    "title": "Retirement satisfaction",
    "provider": "RAND",
    "preparation": "RAND uses OJ584 for retirement satisfaction. Keep its three satisfaction levels. A .n skip with R12SAYRET=0 or 2 gives Not completely retired; .i with R12SAYRET=3 gives Retirement question not relevant.",
    "brief": "Of 72 missing categories, 29 are eligible for training-only imputation; 43 remain NA and are ineligible.",
    "details": "The 29 eligible cases are confirmed completely retired with unknown or refused satisfaction answers. Keep 19 employment-branch skips and 24 cases with unconfirmed retirement status NA; these 43 are ineligible. The two approved not-retired/not-relevant categories need no imputation.",
    "missing": 72,
    "available": 6992,
    "eligible": 29,
    "ineligible": 43,
    "codes": [
      [
        "1",
        "Very satisfying"
      ],
      [
        "2",
        "Moderately satisfying"
      ],
      [
        "3",
        "Not at all satisfying"
      ],
      [
        ".n; R12SAYRET=0/2",
        "Not completely retired"
      ],
      [
        ".i; R12SAYRET=3",
        "Retirement question not relevant"
      ]
    ],
    "allowed": [
      "Very satisfying",
      "Moderately satisfying",
      "Not at all satisfying"
    ],
    "sourceIds": [
      "OJ578",
      "OJ584",
      "OJ707",
      "OJ583",
      "R12SAYRET"
    ],
    "purposes": {
      "OJ578": "consider self retired",
      "OJ584": "how satisfied w/ retirement",
      "OJ707": "employment branch that determines whether retirement questions are asked",
      "OJ583": "wanted/forced to retire",
      "R12SAYRET": "RAND retirement status; 0=not retired, 1=completely retired, 2=partly retired, 3=question not relevant"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_1801_1900.md:3584"
    ],
    "flags": "",
    "rule": "ordinary"
  },
  "core:088": {
    "variable": "r12wlifein",
    "selected": "R12WLIFEIN",
    "title": "Has whole-life insurance",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS combines OT018 with life-insurance ownership in OT011. Yes means whole-life insurance; No includes both no life insurance and life insurance without whole-life coverage. Use the supplied indicator.",
    "brief": "Of 314 missing categories, 304 are eligible for training-only imputation; 10 remain NA and are ineligible.",
    "details": "48: any-life-insurance answer unknown/refused; binary whole-life indicator applies to everyone; 256: policyholder; whole-life policy answer unknown/refused; 10: other missing (.m); ordinary nonresponse unconfirmed. Keep the ineligible cases NA and retain their reasons.",
    "missing": 314,
    "available": 6750,
    "eligible": 304,
    "ineligible": 10,
    "codes": [
      [
        "0",
        "No"
      ],
      [
        "1",
        "Yes"
      ]
    ],
    "allowed": [
      "No",
      "Yes"
    ],
    "sourceIds": [
      "OT018",
      "OT011"
    ],
    "purposes": {
      "OT018": "r have whole/straight life ins policies",
      "OT011": "r have any life insurance"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:102142"
    ],
    "flags": "",
    "rule": "harm_wlifein"
  },
  "core:091": {
    "variable": "r12c006",
    "selected": "OC006",
    "title": "Blood-pressure medication",
    "provider": "Core",
    "preparation": "Core prepares r12c006 from OC006. OC005=1/3 confirms the diagnosis; use the follow-up answer. OC005=4/5 with a blank answer gives No diagnosed hypertension. Preserve the supplied coding and missing-value reasons.",
    "brief": "",
    "details": "",
    "missing": 23,
    "available": 7041,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "1",
        "Diagnosed hypertension; takes medication"
      ],
      [
        "5",
        "Diagnosed hypertension; no medication"
      ],
      [
        "OC005=4/5; OC006 blank",
        "No diagnosed hypertension"
      ]
    ],
    "allowed": [
      "Diagnosed hypertension; takes medication",
      "Diagnosed hypertension; no medication"
    ],
    "sourceIds": [
      "OC006",
      "OC005"
    ],
    "purposes": {
      "OC006": "blood pressure medication",
      "OC005": "hypertension diagnosis; 1/3=Yes, 4/5=No"
    },
    "references": [
      "01_codebook_metadata/hrs_core/2014/sections/04_c_physical_health.md:573"
    ],
    "flags": "",
    "rule": "ordinary"
  },
  "core:092": {
    "variable": "r12jointr",
    "selected": "R12JOINTR",
    "title": "Arthritis-related surgery or joint replacement",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS prepares the surgery indicator from OC076. Keep its No/Yes answers. A skipped OC076 with confirmed no arthritis receives No diagnosed arthritis; preserve unknown diagnosis and surgery answers as NA.",
    "brief": "",
    "details": "",
    "missing": 22,
    "available": 7042,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "No"
      ],
      [
        "1",
        "Yes"
      ],
      [
        "OC076 skipped; no arthritis confirmed",
        "No diagnosed arthritis"
      ]
    ],
    "allowed": [
      "No",
      "Yes"
    ],
    "sourceIds": [
      "OC076",
      "OC070",
      "R12ARTHR"
    ],
    "purposes": {
      "OC076": "arthritis joint replace",
      "OC070": "arthritis diagnosis",
      "R12ARTHR": "RAND arthritis diagnosis status"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:19981"
    ],
    "flags": "",
    "rule": "harm_jointr"
  },
  "core:125": {
    "variable": "r12t031",
    "selected": "OT031",
    "title": "Obtained new life insurance",
    "provider": "Core",
    "preparation": "Core prepares r12t031 from OT031. For OT011=1, use the new-policy answer. OT011=5 with a blank answer gives No current life insurance. Preserve the supplied coding and missing-value reasons.",
    "brief": "",
    "details": "",
    "missing": 72,
    "available": 6992,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "5",
        "Has insurance; no new policy"
      ],
      [
        "1",
        "Has insurance; got a new policy"
      ],
      [
        "OT011=5; OT031 blank",
        "No current life insurance"
      ]
    ],
    "allowed": [
      "Has insurance; no new policy",
      "Has insurance; got a new policy"
    ],
    "sourceIds": [
      "OT031",
      "OT011",
      "R12LIFEIN"
    ],
    "purposes": {
      "OT031": "last wave obtain new life insurance",
      "OT011": "r have any life insurance",
      "R12LIFEIN": "RAND life-insurance ownership"
    },
    "references": [
      "01_codebook_metadata/hrs_core/2014/sections/21_t_wills_and_life_insurance.md:1661"
    ],
    "flags": "",
    "rule": "ordinary"
  },
  "lb:085": {
    "variable": "r12dcorign",
    "selected": "R12DCORIGN",
    "title": "Discrimination reason: Ancestry or national origin",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS uses the full OLB030M1–M11 reason list to identify ancestry or national origin discrimination. Keep the supplied indicator: 1=Selected; 0=Not selected. A confirmed no-discrimination skip gives Not selected. Any reason can appear in any answer position.",
    "brief": "",
    "details": "",
    "missing": 951,
    "available": 6113,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "Not selected"
      ],
      [
        "1",
        "Selected"
      ],
      [
        ".n; no discrimination confirmed",
        "Not selected"
      ]
    ],
    "allowed": [
      "Not selected",
      "Selected"
    ],
    "sourceIds": [
      "OLB030M1",
      "OLB030M2",
      "OLB030M3",
      "OLB030M4",
      "OLB030M5",
      "OLB030M6",
      "OLB030M7",
      "OLB030M8",
      "OLB030M9",
      "OLB030M10",
      "OLB030M11",
      "OLB029A",
      "OLB029B",
      "OLB029C",
      "OLB029D",
      "OLB029E",
      "OLB029F",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB030M1": "one answer position in the full discrimination-reason list",
      "OLB030M2": "one answer position in the full discrimination-reason list",
      "OLB030M3": "one answer position in the full discrimination-reason list",
      "OLB030M4": "one answer position in the full discrimination-reason list",
      "OLB030M5": "one answer position in the full discrimination-reason list",
      "OLB030M6": "one answer position in the full discrimination-reason list",
      "OLB030M7": "one answer position in the full discrimination-reason list",
      "OLB030M8": "one answer position in the full discrimination-reason list",
      "OLB030M9": "one answer position in the full discrimination-reason list",
      "OLB030M10": "one answer position in the full discrimination-reason list",
      "OLB030M11": "one answer position in the full discrimination-reason list",
      "OLB029A": "",
      "OLB029B": "",
      "OLB029C": "",
      "OLB029D": "",
      "OLB029E": "",
      "OLB029F": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:96158"
    ],
    "flags": "",
    "rule": "discrimination"
  },
  "lb:086": {
    "variable": "r12dcgendr",
    "selected": "R12DCGENDR",
    "title": "Discrimination reason: Gender",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS uses the full OLB030M1–M11 reason list to identify gender discrimination. Keep the supplied indicator: 1=Selected; 0=Not selected. A confirmed no-discrimination skip gives Not selected. Any reason can appear in any answer position.",
    "brief": "",
    "details": "",
    "missing": 951,
    "available": 6113,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "Not selected"
      ],
      [
        "1",
        "Selected"
      ],
      [
        ".n; no discrimination confirmed",
        "Not selected"
      ]
    ],
    "allowed": [
      "Not selected",
      "Selected"
    ],
    "sourceIds": [
      "OLB030M1",
      "OLB030M2",
      "OLB030M3",
      "OLB030M4",
      "OLB030M5",
      "OLB030M6",
      "OLB030M7",
      "OLB030M8",
      "OLB030M9",
      "OLB030M10",
      "OLB030M11",
      "OLB029A",
      "OLB029B",
      "OLB029C",
      "OLB029D",
      "OLB029E",
      "OLB029F",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB030M1": "one answer position in the full discrimination-reason list",
      "OLB030M2": "one answer position in the full discrimination-reason list",
      "OLB030M3": "one answer position in the full discrimination-reason list",
      "OLB030M4": "one answer position in the full discrimination-reason list",
      "OLB030M5": "one answer position in the full discrimination-reason list",
      "OLB030M6": "one answer position in the full discrimination-reason list",
      "OLB030M7": "one answer position in the full discrimination-reason list",
      "OLB030M8": "one answer position in the full discrimination-reason list",
      "OLB030M9": "one answer position in the full discrimination-reason list",
      "OLB030M10": "one answer position in the full discrimination-reason list",
      "OLB030M11": "one answer position in the full discrimination-reason list",
      "OLB029A": "",
      "OLB029B": "",
      "OLB029C": "",
      "OLB029D": "",
      "OLB029E": "",
      "OLB029F": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:96158"
    ],
    "flags": "",
    "rule": "discrimination"
  },
  "lb:087": {
    "variable": "r12dcrace",
    "selected": "R12DCRACE",
    "title": "Discrimination reason: Race",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS uses the full OLB030M1–M11 reason list to identify race discrimination. Keep the supplied indicator: 1=Selected; 0=Not selected. A confirmed no-discrimination skip gives Not selected. Any reason can appear in any answer position.",
    "brief": "",
    "details": "",
    "missing": 951,
    "available": 6113,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "Not selected"
      ],
      [
        "1",
        "Selected"
      ],
      [
        ".n; no discrimination confirmed",
        "Not selected"
      ]
    ],
    "allowed": [
      "Not selected",
      "Selected"
    ],
    "sourceIds": [
      "OLB030M1",
      "OLB030M2",
      "OLB030M3",
      "OLB030M4",
      "OLB030M5",
      "OLB030M6",
      "OLB030M7",
      "OLB030M8",
      "OLB030M9",
      "OLB030M10",
      "OLB030M11",
      "OLB029A",
      "OLB029B",
      "OLB029C",
      "OLB029D",
      "OLB029E",
      "OLB029F",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB030M1": "one answer position in the full discrimination-reason list",
      "OLB030M2": "one answer position in the full discrimination-reason list",
      "OLB030M3": "one answer position in the full discrimination-reason list",
      "OLB030M4": "one answer position in the full discrimination-reason list",
      "OLB030M5": "one answer position in the full discrimination-reason list",
      "OLB030M6": "one answer position in the full discrimination-reason list",
      "OLB030M7": "one answer position in the full discrimination-reason list",
      "OLB030M8": "one answer position in the full discrimination-reason list",
      "OLB030M9": "one answer position in the full discrimination-reason list",
      "OLB030M10": "one answer position in the full discrimination-reason list",
      "OLB030M11": "one answer position in the full discrimination-reason list",
      "OLB029A": "",
      "OLB029B": "",
      "OLB029C": "",
      "OLB029D": "",
      "OLB029E": "",
      "OLB029F": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:96158"
    ],
    "flags": "",
    "rule": "discrimination"
  },
  "lb:088": {
    "variable": "r12dcage",
    "selected": "R12DCAGE",
    "title": "Discrimination reason: Age",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS uses the full OLB030M1–M11 reason list to identify age discrimination. Keep the supplied indicator: 1=Selected; 0=Not selected. A confirmed no-discrimination skip gives Not selected. Any reason can appear in any answer position.",
    "brief": "",
    "details": "",
    "missing": 951,
    "available": 6113,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "Not selected"
      ],
      [
        "1",
        "Selected"
      ],
      [
        ".n; no discrimination confirmed",
        "Not selected"
      ]
    ],
    "allowed": [
      "Not selected",
      "Selected"
    ],
    "sourceIds": [
      "OLB030M1",
      "OLB030M2",
      "OLB030M3",
      "OLB030M4",
      "OLB030M5",
      "OLB030M6",
      "OLB030M7",
      "OLB030M8",
      "OLB030M9",
      "OLB030M10",
      "OLB030M11",
      "OLB029A",
      "OLB029B",
      "OLB029C",
      "OLB029D",
      "OLB029E",
      "OLB029F",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB030M1": "one answer position in the full discrimination-reason list",
      "OLB030M2": "one answer position in the full discrimination-reason list",
      "OLB030M3": "one answer position in the full discrimination-reason list",
      "OLB030M4": "one answer position in the full discrimination-reason list",
      "OLB030M5": "one answer position in the full discrimination-reason list",
      "OLB030M6": "one answer position in the full discrimination-reason list",
      "OLB030M7": "one answer position in the full discrimination-reason list",
      "OLB030M8": "one answer position in the full discrimination-reason list",
      "OLB030M9": "one answer position in the full discrimination-reason list",
      "OLB030M10": "one answer position in the full discrimination-reason list",
      "OLB030M11": "one answer position in the full discrimination-reason list",
      "OLB029A": "",
      "OLB029B": "",
      "OLB029C": "",
      "OLB029D": "",
      "OLB029E": "",
      "OLB029F": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:96158"
    ],
    "flags": "",
    "rule": "discrimination"
  },
  "lb:089": {
    "variable": "r12dcrlgon",
    "selected": "R12DCRLGON",
    "title": "Discrimination reason: Religion",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS uses the full OLB030M1–M11 reason list to identify religion discrimination. Keep the supplied indicator: 1=Selected; 0=Not selected. A confirmed no-discrimination skip gives Not selected. Any reason can appear in any answer position.",
    "brief": "",
    "details": "",
    "missing": 951,
    "available": 6113,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "Not selected"
      ],
      [
        "1",
        "Selected"
      ],
      [
        ".n; no discrimination confirmed",
        "Not selected"
      ]
    ],
    "allowed": [
      "Not selected",
      "Selected"
    ],
    "sourceIds": [
      "OLB030M1",
      "OLB030M2",
      "OLB030M3",
      "OLB030M4",
      "OLB030M5",
      "OLB030M6",
      "OLB030M7",
      "OLB030M8",
      "OLB030M9",
      "OLB030M10",
      "OLB030M11",
      "OLB029A",
      "OLB029B",
      "OLB029C",
      "OLB029D",
      "OLB029E",
      "OLB029F",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB030M1": "one answer position in the full discrimination-reason list",
      "OLB030M2": "one answer position in the full discrimination-reason list",
      "OLB030M3": "one answer position in the full discrimination-reason list",
      "OLB030M4": "one answer position in the full discrimination-reason list",
      "OLB030M5": "one answer position in the full discrimination-reason list",
      "OLB030M6": "one answer position in the full discrimination-reason list",
      "OLB030M7": "one answer position in the full discrimination-reason list",
      "OLB030M8": "one answer position in the full discrimination-reason list",
      "OLB030M9": "one answer position in the full discrimination-reason list",
      "OLB030M10": "one answer position in the full discrimination-reason list",
      "OLB030M11": "one answer position in the full discrimination-reason list",
      "OLB029A": "",
      "OLB029B": "",
      "OLB029C": "",
      "OLB029D": "",
      "OLB029E": "",
      "OLB029F": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:96158"
    ],
    "flags": "",
    "rule": "discrimination"
  },
  "lb:090": {
    "variable": "r12dcwegt",
    "selected": "R12DCWEGT",
    "title": "Discrimination reason: Weight",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS uses the full OLB030M1–M11 reason list to identify weight discrimination. Keep the supplied indicator: 1=Selected; 0=Not selected. A confirmed no-discrimination skip gives Not selected. Any reason can appear in any answer position.",
    "brief": "",
    "details": "",
    "missing": 951,
    "available": 6113,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "Not selected"
      ],
      [
        "1",
        "Selected"
      ],
      [
        ".n; no discrimination confirmed",
        "Not selected"
      ]
    ],
    "allowed": [
      "Not selected",
      "Selected"
    ],
    "sourceIds": [
      "OLB030M1",
      "OLB030M2",
      "OLB030M3",
      "OLB030M4",
      "OLB030M5",
      "OLB030M6",
      "OLB030M7",
      "OLB030M8",
      "OLB030M9",
      "OLB030M10",
      "OLB030M11",
      "OLB029A",
      "OLB029B",
      "OLB029C",
      "OLB029D",
      "OLB029E",
      "OLB029F",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB030M1": "one answer position in the full discrimination-reason list",
      "OLB030M2": "one answer position in the full discrimination-reason list",
      "OLB030M3": "one answer position in the full discrimination-reason list",
      "OLB030M4": "one answer position in the full discrimination-reason list",
      "OLB030M5": "one answer position in the full discrimination-reason list",
      "OLB030M6": "one answer position in the full discrimination-reason list",
      "OLB030M7": "one answer position in the full discrimination-reason list",
      "OLB030M8": "one answer position in the full discrimination-reason list",
      "OLB030M9": "one answer position in the full discrimination-reason list",
      "OLB030M10": "one answer position in the full discrimination-reason list",
      "OLB030M11": "one answer position in the full discrimination-reason list",
      "OLB029A": "",
      "OLB029B": "",
      "OLB029C": "",
      "OLB029D": "",
      "OLB029E": "",
      "OLB029F": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:96158"
    ],
    "flags": "",
    "rule": "discrimination"
  },
  "lb:091": {
    "variable": "r12dcdstat",
    "selected": "R12DCDSTAT",
    "title": "Discrimination reason: Physical disability",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS uses the full OLB030M1–M11 reason list to identify physical disability discrimination. Keep the supplied indicator: 1=Selected; 0=Not selected. A confirmed no-discrimination skip gives Not selected. Any reason can appear in any answer position.",
    "brief": "",
    "details": "",
    "missing": 951,
    "available": 6113,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "Not selected"
      ],
      [
        "1",
        "Selected"
      ],
      [
        ".n; no discrimination confirmed",
        "Not selected"
      ]
    ],
    "allowed": [
      "Not selected",
      "Selected"
    ],
    "sourceIds": [
      "OLB030M1",
      "OLB030M2",
      "OLB030M3",
      "OLB030M4",
      "OLB030M5",
      "OLB030M6",
      "OLB030M7",
      "OLB030M8",
      "OLB030M9",
      "OLB030M10",
      "OLB030M11",
      "OLB029A",
      "OLB029B",
      "OLB029C",
      "OLB029D",
      "OLB029E",
      "OLB029F",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB030M1": "one answer position in the full discrimination-reason list",
      "OLB030M2": "one answer position in the full discrimination-reason list",
      "OLB030M3": "one answer position in the full discrimination-reason list",
      "OLB030M4": "one answer position in the full discrimination-reason list",
      "OLB030M5": "one answer position in the full discrimination-reason list",
      "OLB030M6": "one answer position in the full discrimination-reason list",
      "OLB030M7": "one answer position in the full discrimination-reason list",
      "OLB030M8": "one answer position in the full discrimination-reason list",
      "OLB030M9": "one answer position in the full discrimination-reason list",
      "OLB030M10": "one answer position in the full discrimination-reason list",
      "OLB030M11": "one answer position in the full discrimination-reason list",
      "OLB029A": "",
      "OLB029B": "",
      "OLB029C": "",
      "OLB029D": "",
      "OLB029E": "",
      "OLB029F": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:96158"
    ],
    "flags": "",
    "rule": "discrimination"
  },
  "lb:092": {
    "variable": "r12dcaprnc",
    "selected": "R12DCAPRNC",
    "title": "Discrimination reason: Physical appearance",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS uses the full OLB030M1–M11 reason list to identify physical appearance discrimination. Keep the supplied indicator: 1=Selected; 0=Not selected. A confirmed no-discrimination skip gives Not selected. Any reason can appear in any answer position.",
    "brief": "",
    "details": "",
    "missing": 951,
    "available": 6113,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "Not selected"
      ],
      [
        "1",
        "Selected"
      ],
      [
        ".n; no discrimination confirmed",
        "Not selected"
      ]
    ],
    "allowed": [
      "Not selected",
      "Selected"
    ],
    "sourceIds": [
      "OLB030M1",
      "OLB030M2",
      "OLB030M3",
      "OLB030M4",
      "OLB030M5",
      "OLB030M6",
      "OLB030M7",
      "OLB030M8",
      "OLB030M9",
      "OLB030M10",
      "OLB030M11",
      "OLB029A",
      "OLB029B",
      "OLB029C",
      "OLB029D",
      "OLB029E",
      "OLB029F",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB030M1": "one answer position in the full discrimination-reason list",
      "OLB030M2": "one answer position in the full discrimination-reason list",
      "OLB030M3": "one answer position in the full discrimination-reason list",
      "OLB030M4": "one answer position in the full discrimination-reason list",
      "OLB030M5": "one answer position in the full discrimination-reason list",
      "OLB030M6": "one answer position in the full discrimination-reason list",
      "OLB030M7": "one answer position in the full discrimination-reason list",
      "OLB030M8": "one answer position in the full discrimination-reason list",
      "OLB030M9": "one answer position in the full discrimination-reason list",
      "OLB030M10": "one answer position in the full discrimination-reason list",
      "OLB030M11": "one answer position in the full discrimination-reason list",
      "OLB029A": "",
      "OLB029B": "",
      "OLB029C": "",
      "OLB029D": "",
      "OLB029E": "",
      "OLB029F": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:96158"
    ],
    "flags": "",
    "rule": "discrimination"
  },
  "lb:093": {
    "variable": "r12dcsxori",
    "selected": "R12DCSXORI",
    "title": "Discrimination reason: Sexual orientation",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS uses the full OLB030M1–M11 reason list to identify sexual orientation discrimination. Keep the supplied indicator: 1=Selected; 0=Not selected. A confirmed no-discrimination skip gives Not selected. Any reason can appear in any answer position.",
    "brief": "",
    "details": "",
    "missing": 951,
    "available": 6113,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "Not selected"
      ],
      [
        "1",
        "Selected"
      ],
      [
        ".n; no discrimination confirmed",
        "Not selected"
      ]
    ],
    "allowed": [
      "Not selected",
      "Selected"
    ],
    "sourceIds": [
      "OLB030M1",
      "OLB030M2",
      "OLB030M3",
      "OLB030M4",
      "OLB030M5",
      "OLB030M6",
      "OLB030M7",
      "OLB030M8",
      "OLB030M9",
      "OLB030M10",
      "OLB030M11",
      "OLB029A",
      "OLB029B",
      "OLB029C",
      "OLB029D",
      "OLB029E",
      "OLB029F",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB030M1": "one answer position in the full discrimination-reason list",
      "OLB030M2": "one answer position in the full discrimination-reason list",
      "OLB030M3": "one answer position in the full discrimination-reason list",
      "OLB030M4": "one answer position in the full discrimination-reason list",
      "OLB030M5": "one answer position in the full discrimination-reason list",
      "OLB030M6": "one answer position in the full discrimination-reason list",
      "OLB030M7": "one answer position in the full discrimination-reason list",
      "OLB030M8": "one answer position in the full discrimination-reason list",
      "OLB030M9": "one answer position in the full discrimination-reason list",
      "OLB030M10": "one answer position in the full discrimination-reason list",
      "OLB030M11": "one answer position in the full discrimination-reason list",
      "OLB029A": "",
      "OLB029B": "",
      "OLB029C": "",
      "OLB029D": "",
      "OLB029E": "",
      "OLB029F": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:96158"
    ],
    "flags": "",
    "rule": "discrimination"
  },
  "lb:094": {
    "variable": "r12dcfinan",
    "selected": "R12DCFINAN",
    "title": "Discrimination reason: Financial status",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS uses the full OLB030M1–M11 reason list to identify financial status discrimination. Keep the supplied indicator: 1=Selected; 0=Not selected. A confirmed no-discrimination skip gives Not selected. Any reason can appear in any answer position. Keep the delivered financial-status indicator and flags: its code checks 11 instead of 10 and checks 9 in one position.",
    "brief": "",
    "details": "",
    "missing": 1070,
    "available": 5994,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "Not selected"
      ],
      [
        "1",
        "Selected"
      ],
      [
        ".n; no discrimination confirmed",
        "Not selected"
      ]
    ],
    "allowed": [
      "Not selected",
      "Selected"
    ],
    "sourceIds": [
      "OLB030M1",
      "OLB030M2",
      "OLB030M3",
      "OLB030M4",
      "OLB030M5",
      "OLB030M6",
      "OLB030M7",
      "OLB030M8",
      "OLB030M9",
      "OLB030M10",
      "OLB030M11",
      "OLB029A",
      "OLB029B",
      "OLB029C",
      "OLB029D",
      "OLB029E",
      "OLB029F",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB030M1": "one answer position in the full discrimination-reason list",
      "OLB030M2": "one answer position in the full discrimination-reason list",
      "OLB030M3": "one answer position in the full discrimination-reason list",
      "OLB030M4": "one answer position in the full discrimination-reason list",
      "OLB030M5": "one answer position in the full discrimination-reason list",
      "OLB030M6": "one answer position in the full discrimination-reason list",
      "OLB030M7": "one answer position in the full discrimination-reason list",
      "OLB030M8": "one answer position in the full discrimination-reason list",
      "OLB030M9": "one answer position in the full discrimination-reason list",
      "OLB030M10": "one answer position in the full discrimination-reason list",
      "OLB030M11": "one answer position in the full discrimination-reason list",
      "OLB029A": "",
      "OLB029B": "",
      "OLB029C": "",
      "OLB029D": "",
      "OLB029E": "",
      "OLB029F": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:96158"
    ],
    "flags": "",
    "rule": "discrimination"
  },
  "lb:095": {
    "variable": "r12dcother",
    "selected": "R12DCOTHER",
    "title": "Discrimination reason: Other",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS uses the full OLB030M1–M11 reason list to identify other discrimination. Keep the supplied indicator: 1=Selected; 0=Not selected. A confirmed no-discrimination skip gives Not selected. Any reason can appear in any answer position. Keep the delivered Other indicator and flags: its code checks 9 instead of 11 in the sixth position.",
    "brief": "",
    "details": "",
    "missing": 951,
    "available": 6113,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "Not selected"
      ],
      [
        "1",
        "Selected"
      ],
      [
        ".n; no discrimination confirmed",
        "Not selected"
      ]
    ],
    "allowed": [
      "Not selected",
      "Selected"
    ],
    "sourceIds": [
      "OLB030M1",
      "OLB030M2",
      "OLB030M3",
      "OLB030M4",
      "OLB030M5",
      "OLB030M6",
      "OLB030M7",
      "OLB030M8",
      "OLB030M9",
      "OLB030M10",
      "OLB030M11",
      "OLB029A",
      "OLB029B",
      "OLB029C",
      "OLB029D",
      "OLB029E",
      "OLB029F",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB030M1": "one answer position in the full discrimination-reason list",
      "OLB030M2": "one answer position in the full discrimination-reason list",
      "OLB030M3": "one answer position in the full discrimination-reason list",
      "OLB030M4": "one answer position in the full discrimination-reason list",
      "OLB030M5": "one answer position in the full discrimination-reason list",
      "OLB030M6": "one answer position in the full discrimination-reason list",
      "OLB030M7": "one answer position in the full discrimination-reason list",
      "OLB030M8": "one answer position in the full discrimination-reason list",
      "OLB030M9": "one answer position in the full discrimination-reason list",
      "OLB030M10": "one answer position in the full discrimination-reason list",
      "OLB030M11": "one answer position in the full discrimination-reason list",
      "OLB029A": "",
      "OLB029B": "",
      "OLB029C": "",
      "OLB029D": "",
      "OLB029E": "",
      "OLB029F": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:96158"
    ],
    "flags": "",
    "rule": "discrimination"
  },
  "lb:108": {
    "variable": "r12satjob",
    "selected": "R12SATJOB",
    "title": "Job satisfaction",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS prepares job satisfaction from OLB076. Keep its four agreement levels. A .w skip with OLB072=5 gives Not currently working; .a gives Does not apply. Conflicting .e answers remain NA.",
    "brief": "Of 436 missing categories, 22 are eligible for training-only imputation; 414 remain NA and are ineligible.",
    "details": "The 22 eligible cases are confirmed workers with missing satisfaction answers. Keep 344 cases with unknown work status and blank satisfaction, and 70 nonworkers with conflicting satisfaction answers NA; these 414 are ineligible. Retain the 135 observed categories with unknown-work-status flags.",
    "missing": 436,
    "available": 6628,
    "eligible": 22,
    "ineligible": 414,
    "codes": [
      [
        "1",
        "Strongly agree"
      ],
      [
        "2",
        "Agree"
      ],
      [
        "3",
        "Disagree"
      ],
      [
        "4",
        "Strongly disagree"
      ],
      [
        ".w; OLB072=5",
        "Not currently working"
      ],
      [
        ".a",
        "Does not apply"
      ]
    ],
    "allowed": [
      "Strongly agree",
      "Agree",
      "Disagree",
      "Strongly disagree"
    ],
    "sourceIds": [
      "OLB076",
      "R12LBCOMP",
      "OLB072"
    ],
    "purposes": {
      "OLB076": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status",
      "OLB072": "currently working; 1=Yes, 5=No"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:87057"
    ],
    "flags": "135: Observed satisfaction/category retained with unknown work status. Retain supplied observed categories and flags; overlapping flags do not add missing respondents.",
    "rule": "harm_satjob"
  },
  "core:124A": {
    "variable": "r12lfinssp",
    "selected": "R12LFINSSP",
    "title": "Life-insurance beneficiary: spouse/partner",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS uses OT011, the full OT017M1–M9 beneficiary list and relationship records to identify spouse/partner. Use the supplied indicator: 1=Named; 0=Not named. A .n skip confirmed by OT011=5 gives No current life insurance. Several groups may be named.",
    "brief": "Of 115 missing categories, the same 57 confirmed policyholders are eligible for joint training-only imputation across the five indicators; 58 remain NA and are ineligible.",
    "details": "OT011=1 confirms the 57 eligible policyholders. The other 58 have insurance ownership unknown (22), refused (26) or blank (10). Impute the five indicators jointly as Not named or Named and preserve known selections. No current life insurance is an observed category and needs no imputation.",
    "missing": 115,
    "available": 6949,
    "eligible": 57,
    "ineligible": 58,
    "codes": [
      [
        "0",
        "Not named"
      ],
      [
        "1",
        "Named"
      ],
      [
        ".n; OT011=5",
        "No current life insurance"
      ]
    ],
    "allowed": [
      "Not named",
      "Named"
    ],
    "sourceIds": [
      "OT017M1",
      "OT017M2",
      "OT017M3",
      "OT017M4",
      "OT017M5",
      "OT017M6",
      "OT017M7",
      "OT017M8",
      "OT017M9",
      "OT011",
      "R12LIFEIN",
      "OPN",
      "OPN_FAM",
      "OPN_NFAM",
      "OX061_MC",
      "OX063_MC"
    ],
    "purposes": {
      "OT017M1": "one answer position in the full beneficiary list",
      "OT017M2": "one answer position in the full beneficiary list",
      "OT017M3": "one answer position in the full beneficiary list",
      "OT017M4": "one answer position in the full beneficiary list",
      "OT017M5": "one answer position in the full beneficiary list",
      "OT017M6": "one answer position in the full beneficiary list",
      "OT017M7": "one answer position in the full beneficiary list",
      "OT017M8": "one answer position in the full beneficiary list",
      "OT017M9": "one answer position in the full beneficiary list",
      "OT011": "r have any life insurance",
      "R12LIFEIN": "RAND life-insurance ownership",
      "OPN": "person number used to identify a named beneficiary",
      "OPN_FAM": "family member person number",
      "OPN_NFAM": "nonfamily member person number",
      "OX061_MC": "recorded relationship to the respondent",
      "OX063_MC": "additional recorded relationship information"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:101424"
    ],
    "flags": "",
    "rule": "beneficiary_harmonized"
  },
  "core:124B": {
    "variable": "r12lfinsch",
    "selected": "R12LFINSCH",
    "title": "Life-insurance beneficiary: children",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS uses OT011, the full OT017M1–M9 beneficiary list and relationship records to identify children. Use the supplied indicator: 1=Named; 0=Not named. A .n skip confirmed by OT011=5 gives No current life insurance. Several groups may be named.",
    "brief": "Of 115 missing categories, the same 57 confirmed policyholders are eligible for joint training-only imputation across the five indicators; 58 remain NA and are ineligible.",
    "details": "OT011=1 confirms the 57 eligible policyholders. The other 58 have insurance ownership unknown (22), refused (26) or blank (10). Impute the five indicators jointly as Not named or Named and preserve known selections. No current life insurance is an observed category and needs no imputation.",
    "missing": 115,
    "available": 6949,
    "eligible": 57,
    "ineligible": 58,
    "codes": [
      [
        "0",
        "Not named"
      ],
      [
        "1",
        "Named"
      ],
      [
        ".n; OT011=5",
        "No current life insurance"
      ]
    ],
    "allowed": [
      "Not named",
      "Named"
    ],
    "sourceIds": [
      "OT017M1",
      "OT017M2",
      "OT017M3",
      "OT017M4",
      "OT017M5",
      "OT017M6",
      "OT017M7",
      "OT017M8",
      "OT017M9",
      "OT011",
      "R12LIFEIN",
      "OPN",
      "OPN_FAM",
      "OPN_NFAM",
      "OX061_MC",
      "OX063_MC"
    ],
    "purposes": {
      "OT017M1": "one answer position in the full beneficiary list",
      "OT017M2": "one answer position in the full beneficiary list",
      "OT017M3": "one answer position in the full beneficiary list",
      "OT017M4": "one answer position in the full beneficiary list",
      "OT017M5": "one answer position in the full beneficiary list",
      "OT017M6": "one answer position in the full beneficiary list",
      "OT017M7": "one answer position in the full beneficiary list",
      "OT017M8": "one answer position in the full beneficiary list",
      "OT017M9": "one answer position in the full beneficiary list",
      "OT011": "r have any life insurance",
      "R12LIFEIN": "RAND life-insurance ownership",
      "OPN": "person number used to identify a named beneficiary",
      "OPN_FAM": "family member person number",
      "OPN_NFAM": "nonfamily member person number",
      "OX061_MC": "recorded relationship to the respondent",
      "OX063_MC": "additional recorded relationship information"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:101424"
    ],
    "flags": "",
    "rule": "beneficiary_harmonized"
  },
  "core:124C": {
    "variable": "r12lfinsgk",
    "selected": "R12LFINSGK",
    "title": "Life-insurance beneficiary: grandchildren",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS uses OT011, the full OT017M1–M9 beneficiary list and relationship records to identify grandchildren. Use the supplied indicator: 1=Named; 0=Not named. A .n skip confirmed by OT011=5 gives No current life insurance. Several groups may be named.",
    "brief": "Of 115 missing categories, the same 57 confirmed policyholders are eligible for joint training-only imputation across the five indicators; 58 remain NA and are ineligible.",
    "details": "OT011=1 confirms the 57 eligible policyholders. The other 58 have insurance ownership unknown (22), refused (26) or blank (10). Impute the five indicators jointly as Not named or Named and preserve known selections. No current life insurance is an observed category and needs no imputation.",
    "missing": 115,
    "available": 6949,
    "eligible": 57,
    "ineligible": 58,
    "codes": [
      [
        "0",
        "Not named"
      ],
      [
        "1",
        "Named"
      ],
      [
        ".n; OT011=5",
        "No current life insurance"
      ]
    ],
    "allowed": [
      "Not named",
      "Named"
    ],
    "sourceIds": [
      "OT017M1",
      "OT017M2",
      "OT017M3",
      "OT017M4",
      "OT017M5",
      "OT017M6",
      "OT017M7",
      "OT017M8",
      "OT017M9",
      "OT011",
      "R12LIFEIN",
      "OPN",
      "OPN_FAM",
      "OPN_NFAM",
      "OX061_MC",
      "OX063_MC"
    ],
    "purposes": {
      "OT017M1": "one answer position in the full beneficiary list",
      "OT017M2": "one answer position in the full beneficiary list",
      "OT017M3": "one answer position in the full beneficiary list",
      "OT017M4": "one answer position in the full beneficiary list",
      "OT017M5": "one answer position in the full beneficiary list",
      "OT017M6": "one answer position in the full beneficiary list",
      "OT017M7": "one answer position in the full beneficiary list",
      "OT017M8": "one answer position in the full beneficiary list",
      "OT017M9": "one answer position in the full beneficiary list",
      "OT011": "r have any life insurance",
      "R12LIFEIN": "RAND life-insurance ownership",
      "OPN": "person number used to identify a named beneficiary",
      "OPN_FAM": "family member person number",
      "OPN_NFAM": "nonfamily member person number",
      "OX061_MC": "recorded relationship to the respondent",
      "OX063_MC": "additional recorded relationship information"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:101424"
    ],
    "flags": "",
    "rule": "beneficiary_harmonized"
  },
  "core:124D": {
    "variable": "r12lfinsrl",
    "selected": "R12LFINSRL",
    "title": "Life-insurance beneficiary: other relatives",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS uses OT011, the full OT017M1–M9 beneficiary list and relationship records to identify other relatives. Use the supplied indicator: 1=Named; 0=Not named. A .n skip confirmed by OT011=5 gives No current life insurance. Several groups may be named.",
    "brief": "Of 115 missing categories, the same 57 confirmed policyholders are eligible for joint training-only imputation across the five indicators; 58 remain NA and are ineligible.",
    "details": "OT011=1 confirms the 57 eligible policyholders. The other 58 have insurance ownership unknown (22), refused (26) or blank (10). Impute the five indicators jointly as Not named or Named and preserve known selections. No current life insurance is an observed category and needs no imputation.",
    "missing": 115,
    "available": 6949,
    "eligible": 57,
    "ineligible": 58,
    "codes": [
      [
        "0",
        "Not named"
      ],
      [
        "1",
        "Named"
      ],
      [
        ".n; OT011=5",
        "No current life insurance"
      ]
    ],
    "allowed": [
      "Not named",
      "Named"
    ],
    "sourceIds": [
      "OT017M1",
      "OT017M2",
      "OT017M3",
      "OT017M4",
      "OT017M5",
      "OT017M6",
      "OT017M7",
      "OT017M8",
      "OT017M9",
      "OT011",
      "R12LIFEIN",
      "OPN",
      "OPN_FAM",
      "OPN_NFAM",
      "OX061_MC",
      "OX063_MC"
    ],
    "purposes": {
      "OT017M1": "one answer position in the full beneficiary list",
      "OT017M2": "one answer position in the full beneficiary list",
      "OT017M3": "one answer position in the full beneficiary list",
      "OT017M4": "one answer position in the full beneficiary list",
      "OT017M5": "one answer position in the full beneficiary list",
      "OT017M6": "one answer position in the full beneficiary list",
      "OT017M7": "one answer position in the full beneficiary list",
      "OT017M8": "one answer position in the full beneficiary list",
      "OT017M9": "one answer position in the full beneficiary list",
      "OT011": "r have any life insurance",
      "R12LIFEIN": "RAND life-insurance ownership",
      "OPN": "person number used to identify a named beneficiary",
      "OPN_FAM": "family member person number",
      "OPN_NFAM": "nonfamily member person number",
      "OX061_MC": "recorded relationship to the respondent",
      "OX063_MC": "additional recorded relationship information"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:101424"
    ],
    "flags": "",
    "rule": "beneficiary_harmonized"
  },
  "core:124E": {
    "variable": "r12lfinsot",
    "selected": "R12LFINSOT",
    "title": "Life-insurance beneficiary: others",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS uses OT011, the full OT017M1–M9 beneficiary list and relationship records to identify others. Use the supplied indicator: 1=Named; 0=Not named. A .n skip confirmed by OT011=5 gives No current life insurance. Several groups may be named.",
    "brief": "Of 115 missing categories, the same 57 confirmed policyholders are eligible for joint training-only imputation across the five indicators; 58 remain NA and are ineligible.",
    "details": "OT011=1 confirms the 57 eligible policyholders. The other 58 have insurance ownership unknown (22), refused (26) or blank (10). Impute the five indicators jointly as Not named or Named and preserve known selections. No current life insurance is an observed category and needs no imputation.",
    "missing": 115,
    "available": 6949,
    "eligible": 57,
    "ineligible": 58,
    "codes": [
      [
        "0",
        "Not named"
      ],
      [
        "1",
        "Named"
      ],
      [
        ".n; OT011=5",
        "No current life insurance"
      ]
    ],
    "allowed": [
      "Not named",
      "Named"
    ],
    "sourceIds": [
      "OT017M1",
      "OT017M2",
      "OT017M3",
      "OT017M4",
      "OT017M5",
      "OT017M6",
      "OT017M7",
      "OT017M8",
      "OT017M9",
      "OT011",
      "R12LIFEIN",
      "OPN",
      "OPN_FAM",
      "OPN_NFAM",
      "OX061_MC",
      "OX063_MC"
    ],
    "purposes": {
      "OT017M1": "one answer position in the full beneficiary list",
      "OT017M2": "one answer position in the full beneficiary list",
      "OT017M3": "one answer position in the full beneficiary list",
      "OT017M4": "one answer position in the full beneficiary list",
      "OT017M5": "one answer position in the full beneficiary list",
      "OT017M6": "one answer position in the full beneficiary list",
      "OT017M7": "one answer position in the full beneficiary list",
      "OT017M8": "one answer position in the full beneficiary list",
      "OT017M9": "one answer position in the full beneficiary list",
      "OT011": "r have any life insurance",
      "R12LIFEIN": "RAND life-insurance ownership",
      "OPN": "person number used to identify a named beneficiary",
      "OPN_FAM": "family member person number",
      "OPN_NFAM": "nonfamily member person number",
      "OX061_MC": "recorded relationship to the respondent",
      "OX063_MC": "additional recorded relationship information"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:101424"
    ],
    "flags": "",
    "rule": "beneficiary_harmonized"
  },
  "core:002": {
    "variable": "r12eyefr",
    "selected": "R12EYEFR",
    "title": "Distance eyesight",
    "provider": "RAND",
    "preparation": "RAND reverses OC096 so higher supplied codes mean better distance eyesight. Keep the supplied ratings. A .s skip with OC095=6 gives Legally blind. Do not reverse the supplied ratings again.",
    "brief": "",
    "details": "",
    "missing": null,
    "available": null,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "1",
        "Poor"
      ],
      [
        "2",
        "Fair"
      ],
      [
        "3",
        "Good"
      ],
      [
        "4",
        "Very good"
      ],
      [
        "5",
        "Excellent"
      ],
      [
        ".s; OC095=6",
        "Legally blind"
      ]
    ],
    "allowed": [
      "Poor",
      "Fair",
      "Good",
      "Very good",
      "Excellent"
    ],
    "sourceIds": [
      "OC095",
      "OC096"
    ],
    "purposes": {
      "OC095": "overall eyesight; 6=Legally blind",
      "OC096": "rate distal vision"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_0501_0600.md:3881",
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_0501_0600.md:3998",
      "01_codebook_metadata/hrs_core/2014/sections/04_c_physical_health.md:3509"
    ],
    "flags": "",
    "rule": "eyesight"
  },
  "core:003": {
    "variable": "r12eyenr",
    "selected": "R12EYENR",
    "title": "Near eyesight",
    "provider": "RAND",
    "preparation": "RAND reverses OC097 so higher supplied codes mean better near eyesight. Keep the supplied ratings. A .s skip with OC095=6 gives Legally blind. Do not reverse the supplied ratings again.",
    "brief": "",
    "details": "",
    "missing": null,
    "available": null,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "1",
        "Poor"
      ],
      [
        "2",
        "Fair"
      ],
      [
        "3",
        "Good"
      ],
      [
        "4",
        "Very good"
      ],
      [
        "5",
        "Excellent"
      ],
      [
        ".s; OC095=6",
        "Legally blind"
      ]
    ],
    "allowed": [
      "Poor",
      "Fair",
      "Good",
      "Very good",
      "Excellent"
    ],
    "sourceIds": [
      "OC095",
      "OC097"
    ],
    "purposes": {
      "OC095": "overall eyesight; 6=Legally blind",
      "OC097": "rate near vision"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_0501_0600.md:3815",
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_0501_0600.md:3998",
      "01_codebook_metadata/hrs_core/2014/sections/04_c_physical_health.md:3509"
    ],
    "flags": "",
    "rule": "eyesight"
  },
  "core:004": {
    "variable": "r12earaid",
    "selected": "R12EARAID",
    "title": "Ever wore a hearing aid",
    "provider": "RAND",
    "preparation": "RAND prepares hearing-aid use from OC102 and recorded earlier answers. Keep the two supplied categories. For a .p skip, assign Has worn a hearing aid when OZ090=1 and OC185 is not 1. OC185 can be blank.",
    "brief": "No missing categories; no imputation is needed.",
    "details": "",
    "missing": 0,
    "available": 7064,
    "eligible": 0,
    "ineligible": 0,
    "codes": [
      [
        "0",
        "Never wore a hearing aid"
      ],
      [
        "1",
        "Has worn a hearing aid"
      ],
      [
        ".p; OZ090=1; OC185 is not 1 (can be blank)",
        "Has worn a hearing aid"
      ]
    ],
    "allowed": [
      "Never wore a hearing aid",
      "Has worn a hearing aid"
    ],
    "sourceIds": [
      "OC102",
      "OZ090",
      "OC185"
    ],
    "purposes": {
      "OC102": "wear hearing aid",
      "OZ090": "earlier hearing-aid use; 1=Yes",
      "OC185": "whether the reporter changed since the previous interview"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_0501_0600.md:3637",
      "01_codebook_metadata/hrs_core/2014/sections/04_c_physical_health.md:3704",
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_0501_0600.md:4019"
    ],
    "flags": "",
    "rule": "hearing_history"
  },
  "core:005": {
    "variable": "r12earrt",
    "selected": "R12EARRT",
    "title": "Hearing quality",
    "provider": "RAND",
    "preparation": "RAND reverses OC103 so higher supplied codes mean better hearing. Use the five supplied ratings directly; do not reverse them again.",
    "brief": "",
    "details": "",
    "missing": null,
    "available": null,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "1",
        "Poor"
      ],
      [
        "2",
        "Fair"
      ],
      [
        "3",
        "Good"
      ],
      [
        "4",
        "Very good"
      ],
      [
        "5",
        "Excellent"
      ]
    ],
    "allowed": [
      "Poor",
      "Fair",
      "Good",
      "Very good",
      "Excellent"
    ],
    "sourceIds": [
      "OC103",
      "OC102"
    ],
    "purposes": {
      "OC103": "rate hearing",
      "OC102": "wear hearing aid"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_0501_0600.md:3691"
    ],
    "flags": "",
    "rule": "rand"
  },
  "core:006": {
    "variable": "r12smoken",
    "selected": "R12SMOKEN",
    "title": "Currently smokes cigarettes",
    "provider": "RAND",
    "preparation": "RAND prepares current smoking from OC117 and smoking-history answers, including supported never-smoking skips. Keep the supplied No/Yes categories and recorded missing reasons.",
    "brief": "",
    "details": "",
    "missing": 39,
    "available": 7025,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "Does not currently smoke"
      ],
      [
        "1",
        "Currently smokes"
      ]
    ],
    "allowed": [
      "Does not currently smoke",
      "Currently smokes"
    ],
    "sourceIds": [
      "OC117",
      "OC116",
      "OZ205",
      "R12SMOKEV"
    ],
    "purposes": {
      "OC117": "smoke cigarettes now",
      "OC116": "ever smoke",
      "OZ205": "earlier ever-smoking answer",
      "R12SMOKEV": "RAND ever-smoking status"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_0601_0700.md:1472",
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_0601_0700.md:1521"
    ],
    "flags": "",
    "rule": "smoking"
  },
  "core:008": {
    "variable": "r12depyr",
    "selected": "R12DEPYR",
    "title": "Depressed for at least two weeks in the past year",
    "provider": "RAND",
    "preparation": "RAND prepares r12depyr from OC150, OA009. Use the supplied categories as recorded. Preserve the supplied coding and missing-value reasons.",
    "brief": "",
    "details": "",
    "missing": null,
    "available": null,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "No"
      ],
      [
        "1",
        "Yes"
      ]
    ],
    "allowed": [
      "No",
      "Yes"
    ],
    "sourceIds": [
      "OC150",
      "OA009"
    ],
    "purposes": {
      "OC150": "felt depressed in past yr",
      "OA009": "whether the interview was answered by the respondent or a proxy"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_0501_0600.md:2292"
    ],
    "flags": "",
    "rule": "rand"
  },
  "core:013": {
    "variable": "r12work",
    "selected": "R12WORK",
    "title": "Currently working for pay",
    "provider": "RAND",
    "preparation": "RAND prepares r12work from OJ020, OJ005M1. Use the supplied categories as recorded. Preserve the supplied coding and missing-value reasons.",
    "brief": "",
    "details": "",
    "missing": null,
    "available": null,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "Not working for pay"
      ],
      [
        "1",
        "Working for pay"
      ]
    ],
    "allowed": [
      "Not working for pay",
      "Working for pay"
    ],
    "sourceIds": [
      "OJ020",
      "OJ005M1"
    ],
    "purposes": {
      "OJ020": "working for pay",
      "OJ005M1": "current job status- 1"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_1801_1900.md:4000"
    ],
    "flags": "",
    "rule": "rand"
  },
  "core:014": {
    "variable": "r12sayret",
    "selected": "R12SAYRET",
    "title": "Self-reported retirement status",
    "provider": "RAND",
    "preparation": "RAND prepares retirement status from OJ578 and the OJ707 employment branch. Keep Not retired, Completely retired, Partly retired and Retirement question not relevant as separate categories.",
    "brief": "",
    "details": "",
    "missing": 24,
    "available": 7040,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "Not retired"
      ],
      [
        "1",
        "Completely retired"
      ],
      [
        "2",
        "Partly retired"
      ],
      [
        "3",
        "Retirement question not relevant"
      ]
    ],
    "allowed": [
      "Not retired",
      "Completely retired",
      "Partly retired",
      "Retirement question not relevant"
    ],
    "sourceIds": [
      "OJ578",
      "OJ707"
    ],
    "purposes": {
      "OJ578": "consider self retired",
      "OJ707": "employment branch that determines whether retirement questions are asked"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_1801_1900.md:3587"
    ],
    "flags": "",
    "rule": "rand_retirement"
  },
  "core:016": {
    "variable": "r12govva",
    "selected": "R12GOVVA",
    "title": "Military health-plan coverage",
    "provider": "RAND",
    "preparation": "RAND prepares r12govva from ON007. Use the supplied categories as recorded. Preserve the supplied coding and missing-value reasons.",
    "brief": "",
    "details": "",
    "missing": 21,
    "available": 7043,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "No"
      ],
      [
        "1",
        "Yes"
      ]
    ],
    "allowed": [
      "No",
      "Yes"
    ],
    "sourceIds": [
      "ON007"
    ],
    "purposes": {
      "ON007": "champus/champva coverage"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_1601_1700.md:1190"
    ],
    "flags": "",
    "rule": "rand"
  },
  "core:018": {
    "variable": "r12hiltc",
    "selected": "R12HILTC",
    "title": "Long-term-care insurance",
    "provider": "RAND",
    "preparation": "RAND prepares r12hiltc from ON071. Use the supplied categories as recorded. Preserve the supplied coding and missing-value reasons.",
    "brief": "",
    "details": "",
    "missing": 104,
    "available": 6960,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "No"
      ],
      [
        "1",
        "Yes"
      ]
    ],
    "allowed": [
      "No",
      "Yes"
    ],
    "sourceIds": [
      "ON071"
    ],
    "purposes": {
      "ON071": "ltc insurance"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_1701_1800.md:2551"
    ],
    "flags": "",
    "rule": "rand"
  },
  "core:019": {
    "variable": "r12outpt",
    "selected": "R12OUTPT",
    "title": "Outpatient surgery since the previous interview",
    "provider": "RAND",
    "preparation": "RAND prepares r12outpt from ON134. Use the supplied categories as recorded. Preserve the supplied coding and missing-value reasons.",
    "brief": "",
    "details": "",
    "missing": 19,
    "available": 7045,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "No"
      ],
      [
        "1",
        "Yes"
      ]
    ],
    "allowed": [
      "No",
      "Yes"
    ],
    "sourceIds": [
      "ON134"
    ],
    "purposes": {
      "ON134": "outpatient surgery- prev iw/2 yrs"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_0301_0400.md:181"
    ],
    "flags": "",
    "rule": "rand"
  },
  "core:021": {
    "variable": "r12dentst",
    "selected": "R12DENTST",
    "title": "Dental visit since the previous interview",
    "provider": "RAND",
    "preparation": "RAND prepares r12dentst from ON164. Use the supplied categories as recorded. Preserve the supplied coding and missing-value reasons.",
    "brief": "",
    "details": "",
    "missing": 11,
    "available": 7053,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "No"
      ],
      [
        "1",
        "Yes"
      ]
    ],
    "allowed": [
      "No",
      "Yes"
    ],
    "sourceIds": [
      "ON164"
    ],
    "purposes": {
      "ON164": "seen dentist since prev iw/2yrs"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_0301_0400.md:36"
    ],
    "flags": "",
    "rule": "rand"
  },
  "core:022": {
    "variable": "r12drugs",
    "selected": "R12DRUGS",
    "title": "Regular prescription medication use",
    "provider": "RAND",
    "preparation": "RAND prepares regular prescription use from ON175. It treats ON175=1 or 7 as Yes and ON175=5 as No. Use the supplied indicator and preserve missing reasons.",
    "brief": "",
    "details": "",
    "missing": null,
    "available": null,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "No"
      ],
      [
        "1",
        "Yes"
      ]
    ],
    "allowed": [
      "No",
      "Yes"
    ],
    "sourceIds": [
      "ON175"
    ],
    "purposes": {
      "ON175": "take rx drugs regularly"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_0301_0400.md:181"
    ],
    "flags": "",
    "rule": "rand"
  },
  "core:023": {
    "variable": "r12spcfac",
    "selected": "R12SPCFAC",
    "title": "Other health services since the previous interview",
    "provider": "RAND",
    "preparation": "RAND prepares r12spcfac from ON202. Use the supplied categories as recorded. Preserve the supplied coding and missing-value reasons.",
    "brief": "",
    "details": "",
    "missing": 14,
    "available": 7050,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "No"
      ],
      [
        "1",
        "Yes"
      ]
    ],
    "allowed": [
      "No",
      "Yes"
    ],
    "sourceIds": [
      "ON202"
    ],
    "purposes": {
      "ON202": "used other health svc- prev iw/2 yrs"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_0301_0400.md:90"
    ],
    "flags": "",
    "rule": "rand"
  },
  "core:024": {
    "variable": "r12oothx",
    "selected": "R12OOTHX",
    "title": "Other medical expenses paid",
    "provider": "RAND",
    "preparation": "Use RAND’s supplied indicator of whether other medical expenses were paid, based on ON332. This is a No/Yes indicator, not a dollar amount. Retain the 18 supplied zeros with their source-check flags.",
    "brief": "No missing categories; no imputation is needed.",
    "details": "There are no missing categories, so no imputation is needed. Keep the 18 supplied zeros with unclear ON332 answers and retain their source-check flags.",
    "missing": 0,
    "available": 7064,
    "eligible": 0,
    "ineligible": 0,
    "codes": [
      [
        "0",
        "No other medical expenses paid"
      ],
      [
        "1",
        "Other medical expenses paid"
      ]
    ],
    "allowed": [
      "No other medical expenses paid",
      "Other medical expenses paid"
    ],
    "sourceIds": [
      "ON332"
    ],
    "purposes": {
      "ON332": "ex other medical expenses"
    },
    "references": [
      "05_outputs/98_audits_2/process_record/decision_3_core_164_lb_142_144_composites.md:170"
    ],
    "flags": "18: Supplied zero not explained by ON332=5; retain source-check flag. Retain supplied observed categories and flags; overlapping flags do not add missing respondents.",
    "rule": "provenance"
  },
  "core:039": {
    "variable": "r12lifein",
    "selected": "R12LIFEIN",
    "title": "Current life insurance",
    "provider": "RAND",
    "preparation": "RAND prepares r12lifein from OT011. Use the supplied categories as recorded. Preserve the supplied coding and missing-value reasons.",
    "brief": "Of 58 missing categories, 48 are eligible for training-only imputation; 10 remain NA and are ineligible.",
    "details": "48: question applies; answer unknown or refused; 10: other missing (.m); ordinary nonresponse unconfirmed. Keep the ineligible cases NA and retain their reasons.",
    "missing": 58,
    "available": 7006,
    "eligible": 48,
    "ineligible": 10,
    "codes": [
      [
        "0",
        "No"
      ],
      [
        "1",
        "Yes"
      ]
    ],
    "allowed": [
      "No",
      "Yes"
    ],
    "sourceIds": [
      "OT011"
    ],
    "purposes": {
      "OT011": "r have any life insurance"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_1701_1800.md:3112"
    ],
    "flags": "",
    "rule": "rand"
  },
  "core:044": {
    "variable": "r12mstat",
    "selected": "R12MSTAT",
    "title": "Marital status",
    "provider": "RAND",
    "preparation": "RAND combines current and earlier marital and partner information. Keep its eight supplied categories, including spouse absent and partnered. Recorded Other answers outside these categories remain NA.",
    "brief": "",
    "details": "",
    "missing": null,
    "available": null,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "1",
        "Married"
      ],
      [
        "2",
        "Married; spouse absent"
      ],
      [
        "3",
        "Partnered"
      ],
      [
        "4",
        "Separated"
      ],
      [
        "5",
        "Divorced"
      ],
      [
        "6",
        "Separated or divorced"
      ],
      [
        "7",
        "Widowed"
      ],
      [
        "8",
        "Never married"
      ]
    ],
    "allowed": [
      "Married",
      "Married; spouse absent",
      "Partnered",
      "Separated",
      "Divorced",
      "Separated or divorced",
      "Widowed",
      "Never married"
    ],
    "sourceIds": [
      "OA020",
      "OA023",
      "OA030",
      "OB063",
      "OX065_R",
      "OA031"
    ],
    "purposes": {
      "OA020": "whether the spouse or partner is the same as at the previous interview",
      "OA023": "whether the previous spouse or partner is alive",
      "OA030": "whether the couple lives together",
      "OB063": "marital status assigned",
      "OX065_R": "updated couple status",
      "OA031": "when the couple stopped living in the same household"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_0101_0200.md:4052"
    ],
    "flags": "",
    "rule": "marital"
  },
  "core:051": {
    "variable": "r12eyert",
    "selected": "R12EYERT",
    "title": "Overall eyesight",
    "provider": "RAND",
    "preparation": "RAND reverses OC095 so higher supplied codes mean better overall eyesight. Keep the five supplied ratings. Legal-blindness skips remain NA with their reason; do not add a blindness category or reverse the ratings again.",
    "brief": "Of 24 missing categories, 13 are eligible for training-only imputation; 11 remain NA and are ineligible.",
    "details": "The 13 unknown/refused ratings are eligible among the five eyesight ratings. The 11 legal-blindness skips remain NA and are ineligible.",
    "missing": 24,
    "available": 7040,
    "eligible": 13,
    "ineligible": 11,
    "codes": [
      [
        "1",
        "Poor"
      ],
      [
        "2",
        "Fair"
      ],
      [
        "3",
        "Good"
      ],
      [
        "4",
        "Very good"
      ],
      [
        "5",
        "Excellent"
      ]
    ],
    "allowed": [
      "Poor",
      "Fair",
      "Good",
      "Very good",
      "Excellent"
    ],
    "sourceIds": [
      "OC095"
    ],
    "purposes": {
      "OC095": "overall eyesight; 6=Legally blind"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_0501_0600.md:3571",
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_0501_0600.md:3998",
      "01_codebook_metadata/hrs_core/2014/sections/04_c_physical_health.md:3509"
    ],
    "flags": "",
    "rule": "eyesight"
  },
  "core:052": {
    "variable": "r12retemp",
    "selected": "R12RETEMP",
    "title": "Retirement mentioned in employment-status answers",
    "provider": "RAND",
    "preparation": "RAND checks the full OJ005M1–M5 employment-status list. It distinguishes retirement not mentioned, retirement alone, and retirement with another status. Use the supplied categories directly.",
    "brief": "",
    "details": "",
    "missing": null,
    "available": null,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "Retired not mentioned"
      ],
      [
        "1",
        "Only retired mentioned"
      ],
      [
        "2",
        "Retired and another status mentioned"
      ]
    ],
    "allowed": [
      "Retired not mentioned",
      "Only retired mentioned",
      "Retired and another status mentioned"
    ],
    "sourceIds": [
      "OJ005M1",
      "OJ005M2",
      "OJ005M3",
      "OJ005M4",
      "OJ005M5"
    ],
    "purposes": {
      "OJ005M1": "current job status- 1",
      "OJ005M2": "current job status- 2",
      "OJ005M3": "current job status- 3",
      "OJ005M4": "current job status- 4",
      "OJ005M5": "current job status- 5"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_1801_1900.md:5097"
    ],
    "flags": "",
    "rule": "employment_list"
  },
  "core:055": {
    "variable": "r12hchole",
    "selected": "R12HCHOLE",
    "title": "Ever had high cholesterol",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS prepares r12hchole from OC283. Use the supplied categories as recorded. Preserve the supplied coding and missing-value reasons.",
    "brief": "All 28 missing categories are eligible for training-only imputation.",
    "details": "These are applicable unknown or refused answers.",
    "missing": 28,
    "available": 7036,
    "eligible": 28,
    "ineligible": 0,
    "codes": [
      [
        "0",
        "No"
      ],
      [
        "1",
        "Yes"
      ]
    ],
    "allowed": [
      "No",
      "Yes"
    ],
    "sourceIds": [
      "OC283"
    ],
    "purposes": {
      "OC283": "high cholesterol"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:14088"
    ],
    "flags": "",
    "rule": "harm_hchole"
  },
  "core:070": {
    "variable": "r12farm",
    "selected": "R12FARM",
    "title": "Lives on a farm or ranch",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS combines OH001 with household and earlier housing information. Use the supplied No/Yes category, including its recorded assignments. Keep the source-check flags.",
    "brief": "",
    "details": "",
    "missing": 15,
    "available": 7049,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "No"
      ],
      [
        "1",
        "Yes"
      ]
    ],
    "allowed": [
      "No",
      "Yes"
    ],
    "sourceIds": [
      "OH001",
      "OA028",
      "OX033",
      "OZ088",
      "OANYFINR",
      "R12FINR"
    ],
    "purposes": {
      "OH001": "live farm or ranch",
      "OA028": "whether the respondent lives in a nursing home",
      "OX033": "whether the household moved since the previous interview",
      "OZ088": "earlier farm or ranch residence",
      "OANYFINR": "whether the household had a financial interview",
      "R12FINR": "whether this respondent gave the financial interview"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:3229"
    ],
    "flags": "",
    "rule": "harm_farm"
  },
  "core:071": {
    "variable": "r12hometyp",
    "selected": "R12HOMETYP",
    "title": "Type of main home",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS combines OH002 with nursing-home, household and earlier housing information into seven home types. Use the supplied category directly; OH002 alone does not reproduce it. Keep the source-check flags.",
    "brief": "",
    "details": "",
    "missing": 17,
    "available": 7047,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "1",
        "Mobile home"
      ],
      [
        "2",
        "One-family house"
      ],
      [
        "3",
        "Two-family house or duplex"
      ],
      [
        "4",
        "Apartment, condominium, townhouse or 3–4-family house"
      ],
      [
        "5",
        "Senior or retirement community"
      ],
      [
        "6",
        "Nursing home"
      ],
      [
        "7",
        "Other home type"
      ]
    ],
    "allowed": [
      "Mobile home",
      "One-family house",
      "Two-family house or duplex",
      "Apartment, condominium, townhouse or 3–4-family house",
      "Senior or retirement community",
      "Nursing home",
      "Other home type"
    ],
    "sourceIds": [
      "OH002",
      "OA028",
      "OA070",
      "OX033",
      "OANYFINR",
      "R12FINR"
    ],
    "purposes": {
      "OH002": "type home",
      "OA028": "whether the respondent lives in a nursing home",
      "OA070": "whether a nursing-home resident still owns or rents a home",
      "OX033": "whether the household moved since the previous interview",
      "OANYFINR": "whether the household had a financial interview",
      "R12FINR": "whether this respondent gave the financial interview"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:3211"
    ],
    "flags": "",
    "rule": "harm_hometyp"
  },
  "core:090": {
    "variable": "r12socrelg_h",
    "selected": "R12SOCRELG_H",
    "title": "Frequency of religious-service attendance",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS prepares r12socrelg_h from OB082. Use the supplied categories as recorded. Preserve the supplied coding and missing-value reasons.",
    "brief": "All 23 missing categories are eligible for training-only imputation.",
    "details": "These are applicable unknown or refused answers.",
    "missing": 23,
    "available": 7041,
    "eligible": 23,
    "ineligible": 0,
    "codes": [
      [
        "1",
        "More than once a week"
      ],
      [
        "2",
        "Once a week"
      ],
      [
        "3",
        "Two or three times a month"
      ],
      [
        "4",
        "One or more times a year"
      ],
      [
        "5",
        "Not at all"
      ]
    ],
    "allowed": [
      "More than once a week",
      "Once a week",
      "Two or three times a month",
      "One or more times a year",
      "Not at all"
    ],
    "sourceIds": [
      "OB082"
    ],
    "purposes": {
      "OB082": "how often attend religious serv"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:29983"
    ],
    "flags": "",
    "rule": "harm_socrelg_h"
  },
  "core:093": {
    "variable": "r12urinai",
    "selected": "R12URINAI",
    "title": "Urinary incontinence in the past year",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS prepares r12urinai from OC087. Use the supplied categories as recorded. Preserve the supplied coding and missing-value reasons.",
    "brief": "All 11 missing categories are eligible for training-only imputation.",
    "details": "These are applicable unknown or refused answers.",
    "missing": 11,
    "available": 7053,
    "eligible": 11,
    "ineligible": 0,
    "codes": [
      [
        "0",
        "No"
      ],
      [
        "1",
        "Yes"
      ]
    ],
    "allowed": [
      "No",
      "Yes"
    ],
    "sourceIds": [
      "OC087"
    ],
    "purposes": {
      "OC087": "incontinence"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:7179"
    ],
    "flags": "",
    "rule": "harm_urinai"
  },
  "core:094": {
    "variable": "r12painfr",
    "selected": "R12PAINFR",
    "title": "Often troubled by pain",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS prepares r12painfr from OC104. Use the supplied categories as recorded. Preserve the supplied coding and missing-value reasons.",
    "brief": "All 17 missing categories are eligible for training-only imputation.",
    "details": "These are applicable unknown or refused answers.",
    "missing": 17,
    "available": 7047,
    "eligible": 17,
    "ineligible": 0,
    "codes": [
      [
        "0",
        "No"
      ],
      [
        "1",
        "Yes"
      ]
    ],
    "allowed": [
      "No",
      "Yes"
    ],
    "sourceIds": [
      "OC104"
    ],
    "purposes": {
      "OC104": "troubled with pain"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:8636"
    ],
    "flags": "",
    "rule": "harm_painfr"
  },
  "core:123": {
    "variable": "r12witwill",
    "selected": "R12WITWILL",
    "title": "Has a written, witnessed will",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS prepares will ownership from OT001, combining the documented will/trust answers into No/Yes. Use the supplied indicator directly.",
    "brief": "Of 35 missing categories, 25 are eligible for training-only imputation; 10 remain NA and are ineligible.",
    "details": "25: question applies; answer unknown or refused; 10: other missing (.m); ordinary nonresponse unconfirmed. Keep the ineligible cases NA and retain their reasons.",
    "missing": 35,
    "available": 7029,
    "eligible": 25,
    "ineligible": 10,
    "codes": [
      [
        "0",
        "No"
      ],
      [
        "1",
        "Yes"
      ]
    ],
    "allowed": [
      "No",
      "Yes"
    ],
    "sourceIds": [
      "OT001"
    ],
    "purposes": {
      "OT001": "does r have valid will"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:97805"
    ],
    "flags": "",
    "rule": "harm_witwill"
  },
  "core:126": {
    "variable": "r12lifeinl",
    "selected": "R12LIFEINL",
    "title": "Life-insurance policy lapsed or was cancelled",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS prepares r12lifeinl from OT036. Use the supplied categories as recorded. Preserve the supplied coding and missing-value reasons.",
    "brief": "Of 42 missing categories, 32 are eligible for training-only imputation; 10 remain NA and are ineligible.",
    "details": "32: question applies; answer unknown or refused; 10: other missing (.m); ordinary nonresponse unconfirmed. Keep the ineligible cases NA and retain their reasons.",
    "missing": 42,
    "available": 7022,
    "eligible": 32,
    "ineligible": 10,
    "codes": [
      [
        "0",
        "No"
      ],
      [
        "1",
        "Yes"
      ]
    ],
    "allowed": [
      "No",
      "Yes"
    ],
    "sourceIds": [
      "OT036",
      "OT011"
    ],
    "purposes": {
      "OT036": "r life ins policy lapse since last wave",
      "OT011": "r have any life insurance"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:103646"
    ],
    "flags": "",
    "rule": "harm_lifeinl"
  },
  "core:127": {
    "variable": "r12email",
    "selected": "R12EMAIL",
    "title": "Regular Internet use",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS prepares r12email from OW303. Use the supplied categories as recorded. Preserve the supplied coding and missing-value reasons.",
    "brief": "",
    "details": "",
    "missing": 17,
    "available": 7047,
    "eligible": null,
    "ineligible": null,
    "codes": [
      [
        "0",
        "No"
      ],
      [
        "1",
        "Yes"
      ]
    ],
    "allowed": [
      "No",
      "Yes"
    ],
    "sourceIds": [
      "OW303"
    ],
    "purposes": {
      "OW303": "regular use of web for email"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:4260"
    ],
    "flags": "",
    "rule": "harm_email"
  },
  "lb:002": {
    "variable": "r12lbsathome",
    "selected": "R12LBSATHOME",
    "title": "Satisfaction with home condition",
    "provider": "RAND",
    "preparation": "RAND prepares r12lbsathome from OLB034A, reversing the five satisfaction responses so higher supplied values mean greater satisfaction. Use the supplied categories directly; do not reverse them again.",
    "brief": "All 130 missing categories are eligible for training-only imputation.",
    "details": "The Leave-Behind survey was returned, but these answers are missing.",
    "missing": 130,
    "available": 6934,
    "eligible": 130,
    "ineligible": 0,
    "codes": [
      [
        "1",
        "Not at all satisfied"
      ],
      [
        "2",
        "Not very satisfied"
      ],
      [
        "3",
        "Somewhat satisfied"
      ],
      [
        "4",
        "Very satisfied"
      ],
      [
        "5",
        "Completely satisfied"
      ]
    ],
    "allowed": [
      "Not at all satisfied",
      "Not very satisfied",
      "Somewhat satisfied",
      "Very satisfied",
      "Completely satisfied"
    ],
    "sourceIds": [
      "OLB034A",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB034A": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2101_2133.md:180",
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2101_2133.md:645"
    ],
    "flags": "",
    "rule": "rand_lb"
  },
  "lb:003": {
    "variable": "r12lbsatcity",
    "selected": "R12LBSATCITY",
    "title": "Satisfaction with city or town",
    "provider": "RAND",
    "preparation": "RAND prepares r12lbsatcity from OLB034B, reversing the five satisfaction responses so higher supplied values mean greater satisfaction. Use the supplied categories directly; do not reverse them again.",
    "brief": "All 138 missing categories are eligible for training-only imputation.",
    "details": "The Leave-Behind survey was returned, but these answers are missing.",
    "missing": 138,
    "available": 6926,
    "eligible": 138,
    "ineligible": 0,
    "codes": [
      [
        "1",
        "Not at all satisfied"
      ],
      [
        "2",
        "Not very satisfied"
      ],
      [
        "3",
        "Somewhat satisfied"
      ],
      [
        "4",
        "Very satisfied"
      ],
      [
        "5",
        "Completely satisfied"
      ]
    ],
    "allowed": [
      "Not at all satisfied",
      "Not very satisfied",
      "Somewhat satisfied",
      "Very satisfied",
      "Completely satisfied"
    ],
    "sourceIds": [
      "OLB034B",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB034B": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2101_2133.md:232",
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2101_2133.md:645"
    ],
    "flags": "",
    "rule": "rand_lb"
  },
  "lb:004": {
    "variable": "r12lbsatleisure",
    "selected": "R12LBSATLEISURE",
    "title": "Satisfaction with daily life and leisure",
    "provider": "RAND",
    "preparation": "RAND prepares r12lbsatleisure from OLB034C, reversing the five satisfaction responses so higher supplied values mean greater satisfaction. Use the supplied categories directly; do not reverse them again.",
    "brief": "All 162 missing categories are eligible for training-only imputation.",
    "details": "The Leave-Behind survey was returned, but these answers are missing.",
    "missing": 162,
    "available": 6902,
    "eligible": 162,
    "ineligible": 0,
    "codes": [
      [
        "1",
        "Not at all satisfied"
      ],
      [
        "2",
        "Not very satisfied"
      ],
      [
        "3",
        "Somewhat satisfied"
      ],
      [
        "4",
        "Very satisfied"
      ],
      [
        "5",
        "Completely satisfied"
      ]
    ],
    "allowed": [
      "Not at all satisfied",
      "Not very satisfied",
      "Somewhat satisfied",
      "Very satisfied",
      "Completely satisfied"
    ],
    "sourceIds": [
      "OLB034C",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB034C": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2101_2133.md:290",
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2101_2133.md:645"
    ],
    "flags": "",
    "rule": "rand_lb"
  },
  "lb:005": {
    "variable": "r12lbsatfam",
    "selected": "R12LBSATFAM",
    "title": "Satisfaction with family life",
    "provider": "RAND",
    "preparation": "RAND prepares r12lbsatfam from OLB034D, reversing the five satisfaction responses so higher supplied values mean greater satisfaction. Use the supplied categories directly; do not reverse them again.",
    "brief": "All 160 missing categories are eligible for training-only imputation.",
    "details": "The Leave-Behind survey was returned, but these answers are missing.",
    "missing": 160,
    "available": 6904,
    "eligible": 160,
    "ineligible": 0,
    "codes": [
      [
        "1",
        "Not at all satisfied"
      ],
      [
        "2",
        "Not very satisfied"
      ],
      [
        "3",
        "Somewhat satisfied"
      ],
      [
        "4",
        "Very satisfied"
      ],
      [
        "5",
        "Completely satisfied"
      ]
    ],
    "allowed": [
      "Not at all satisfied",
      "Not very satisfied",
      "Somewhat satisfied",
      "Very satisfied",
      "Completely satisfied"
    ],
    "sourceIds": [
      "OLB034D",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB034D": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2101_2133.md:348",
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2101_2133.md:645"
    ],
    "flags": "",
    "rule": "rand_lb"
  },
  "lb:006": {
    "variable": "r12lbsatfin",
    "selected": "R12LBSATFIN",
    "title": "Satisfaction with financial situation",
    "provider": "RAND",
    "preparation": "RAND prepares r12lbsatfin from OLB034E, reversing the five satisfaction responses so higher supplied values mean greater satisfaction. Use the supplied categories directly; do not reverse them again.",
    "brief": "All 156 missing categories are eligible for training-only imputation.",
    "details": "The Leave-Behind survey was returned, but these answers are missing.",
    "missing": 156,
    "available": 6908,
    "eligible": 156,
    "ineligible": 0,
    "codes": [
      [
        "1",
        "Not at all satisfied"
      ],
      [
        "2",
        "Not very satisfied"
      ],
      [
        "3",
        "Somewhat satisfied"
      ],
      [
        "4",
        "Very satisfied"
      ],
      [
        "5",
        "Completely satisfied"
      ]
    ],
    "allowed": [
      "Not at all satisfied",
      "Not very satisfied",
      "Somewhat satisfied",
      "Very satisfied",
      "Completely satisfied"
    ],
    "sourceIds": [
      "OLB034E",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB034E": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2101_2133.md:406",
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2101_2133.md:645"
    ],
    "flags": "",
    "rule": "rand_lb"
  },
  "lb:007": {
    "variable": "r12lbsatinc",
    "selected": "R12LBSATINC",
    "title": "Satisfaction with household income",
    "provider": "RAND",
    "preparation": "RAND prepares r12lbsatinc from OLB034F, reversing the five satisfaction responses so higher supplied values mean greater satisfaction. Use the supplied categories directly; do not reverse them again.",
    "brief": "All 169 missing categories are eligible for training-only imputation.",
    "details": "The Leave-Behind survey was returned, but these answers are missing.",
    "missing": 169,
    "available": 6895,
    "eligible": 169,
    "ineligible": 0,
    "codes": [
      [
        "1",
        "Not at all satisfied"
      ],
      [
        "2",
        "Not very satisfied"
      ],
      [
        "3",
        "Somewhat satisfied"
      ],
      [
        "4",
        "Very satisfied"
      ],
      [
        "5",
        "Completely satisfied"
      ]
    ],
    "allowed": [
      "Not at all satisfied",
      "Not very satisfied",
      "Somewhat satisfied",
      "Very satisfied",
      "Completely satisfied"
    ],
    "sourceIds": [
      "OLB034F",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB034F": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2101_2133.md:464",
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2101_2133.md:645"
    ],
    "flags": "",
    "rule": "rand_lb"
  },
  "lb:008": {
    "variable": "r12lbsathlth",
    "selected": "R12LBSATHLTH",
    "title": "Satisfaction with health",
    "provider": "RAND",
    "preparation": "RAND prepares r12lbsathlth from OLB034G, reversing the five satisfaction responses so higher supplied values mean greater satisfaction. Use the supplied categories directly; do not reverse them again.",
    "brief": "All 130 missing categories are eligible for training-only imputation.",
    "details": "The Leave-Behind survey was returned, but these answers are missing.",
    "missing": 130,
    "available": 6934,
    "eligible": 130,
    "ineligible": 0,
    "codes": [
      [
        "1",
        "Not at all satisfied"
      ],
      [
        "2",
        "Not very satisfied"
      ],
      [
        "3",
        "Somewhat satisfied"
      ],
      [
        "4",
        "Very satisfied"
      ],
      [
        "5",
        "Completely satisfied"
      ]
    ],
    "allowed": [
      "Not at all satisfied",
      "Not very satisfied",
      "Somewhat satisfied",
      "Very satisfied",
      "Completely satisfied"
    ],
    "sourceIds": [
      "OLB034G",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB034G": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2101_2133.md:522",
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2101_2133.md:645"
    ],
    "flags": "",
    "rule": "rand_lb"
  },
  "lb:009": {
    "variable": "r12lbhlthprb",
    "selected": "R12LBHLTHPRB",
    "title": "Ongoing health problems in self",
    "provider": "RAND",
    "preparation": "RAND prepares r12lbhlthprb from OLB035A_1. Keep the four categories describing whether the problem occurred and how upsetting it was. Did not happen is a valid answer. No reversal is needed.",
    "brief": "All 172 missing categories are eligible for training-only imputation.",
    "details": "The Leave-Behind survey was returned, but these answers are missing.",
    "missing": 172,
    "available": 6892,
    "eligible": 172,
    "ineligible": 0,
    "codes": [
      [
        "1",
        "Did not happen"
      ],
      [
        "2",
        "Happened; not upsetting"
      ],
      [
        "3",
        "Happened; somewhat upsetting"
      ],
      [
        "4",
        "Happened; very upsetting"
      ]
    ],
    "allowed": [
      "Did not happen",
      "Happened; not upsetting",
      "Happened; somewhat upsetting",
      "Happened; very upsetting"
    ],
    "sourceIds": [
      "OLB035A_1",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB035A_1": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2001_2100.md:4745",
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2001_2100.md:5175"
    ],
    "flags": "",
    "rule": "rand_lb"
  },
  "lb:010": {
    "variable": "r12lbfamhlthprb",
    "selected": "R12LBFAMHLTHPRB",
    "title": "Ongoing health problems in spouse or child",
    "provider": "RAND",
    "preparation": "RAND prepares r12lbfamhlthprb from OLB035A_2. Keep the four categories describing whether the problem occurred and how upsetting it was. Did not happen is a valid answer. No reversal is needed.",
    "brief": "All 283 missing categories are eligible for training-only imputation.",
    "details": "The Leave-Behind survey was returned, but these answers are missing.",
    "missing": 283,
    "available": 6781,
    "eligible": 283,
    "ineligible": 0,
    "codes": [
      [
        "1",
        "Did not happen"
      ],
      [
        "2",
        "Happened; not upsetting"
      ],
      [
        "3",
        "Happened; somewhat upsetting"
      ],
      [
        "4",
        "Happened; very upsetting"
      ]
    ],
    "allowed": [
      "Did not happen",
      "Happened; not upsetting",
      "Happened; somewhat upsetting",
      "Happened; very upsetting"
    ],
    "sourceIds": [
      "OLB035A_2",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB035A_2": "/emot problems in sp/chld",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2001_2100.md:4799",
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2001_2100.md:5175"
    ],
    "flags": "",
    "rule": "rand_lb"
  },
  "lb:011": {
    "variable": "r12lbfamdrugprb",
    "selected": "R12LBFAMDRUGPRB",
    "title": "Ongoing alcohol/drug problems in a family member",
    "provider": "RAND",
    "preparation": "RAND prepares r12lbfamdrugprb from OLB035A_3. Keep the four categories describing whether the problem occurred and how upsetting it was. Did not happen is a valid answer. No reversal is needed.",
    "brief": "All 227 missing categories are eligible for training-only imputation.",
    "details": "The Leave-Behind survey was returned, but these answers are missing.",
    "missing": 227,
    "available": 6837,
    "eligible": 227,
    "ineligible": 0,
    "codes": [
      [
        "1",
        "Did not happen"
      ],
      [
        "2",
        "Happened; not upsetting"
      ],
      [
        "3",
        "Happened; somewhat upsetting"
      ],
      [
        "4",
        "Happened; very upsetting"
      ]
    ],
    "allowed": [
      "Did not happen",
      "Happened; not upsetting",
      "Happened; somewhat upsetting",
      "Happened; very upsetting"
    ],
    "sourceIds": [
      "OLB035A_3",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB035A_3": "/alcohol probs fam mbr",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2001_2100.md:4847",
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2001_2100.md:5175"
    ],
    "flags": "",
    "rule": "rand_lb"
  },
  "lb:012": {
    "variable": "r12lbworkprb",
    "selected": "R12LBWORKPRB",
    "title": "Ongoing difficulties at work",
    "provider": "RAND",
    "preparation": "RAND prepares r12lbworkprb from OLB035A_4. Keep the four categories describing whether the problem occurred and how upsetting it was. Did not happen is a valid answer. No reversal is needed.",
    "brief": "All 449 missing categories are eligible for training-only imputation.",
    "details": "The Leave-Behind survey was returned, but these answers are missing.",
    "missing": 449,
    "available": 6615,
    "eligible": 449,
    "ineligible": 0,
    "codes": [
      [
        "1",
        "Did not happen"
      ],
      [
        "2",
        "Happened; not upsetting"
      ],
      [
        "3",
        "Happened; somewhat upsetting"
      ],
      [
        "4",
        "Happened; very upsetting"
      ]
    ],
    "allowed": [
      "Did not happen",
      "Happened; not upsetting",
      "Happened; somewhat upsetting",
      "Happened; very upsetting"
    ],
    "sourceIds": [
      "OLB035A_4",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB035A_4": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2001_2100.md:4901",
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2001_2100.md:5175"
    ],
    "flags": "",
    "rule": "rand_lb"
  },
  "lb:013": {
    "variable": "r12lbfinprb",
    "selected": "R12LBFINPRB",
    "title": "Ongoing financial strain",
    "provider": "RAND",
    "preparation": "RAND prepares r12lbfinprb from OLB035A_5. Keep the four categories describing whether the problem occurred and how upsetting it was. Did not happen is a valid answer. No reversal is needed.",
    "brief": "All 233 missing categories are eligible for training-only imputation.",
    "details": "The Leave-Behind survey was returned, but these answers are missing.",
    "missing": 233,
    "available": 6831,
    "eligible": 233,
    "ineligible": 0,
    "codes": [
      [
        "1",
        "Did not happen"
      ],
      [
        "2",
        "Happened; not upsetting"
      ],
      [
        "3",
        "Happened; somewhat upsetting"
      ],
      [
        "4",
        "Happened; very upsetting"
      ]
    ],
    "allowed": [
      "Did not happen",
      "Happened; not upsetting",
      "Happened; somewhat upsetting",
      "Happened; very upsetting"
    ],
    "sourceIds": [
      "OLB035A_5",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB035A_5": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2001_2100.md:4955",
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2001_2100.md:5175"
    ],
    "flags": "",
    "rule": "rand_lb"
  },
  "lb:014": {
    "variable": "r12lbhouseprb",
    "selected": "R12LBHOUSEPRB",
    "title": "Ongoing housing problems",
    "provider": "RAND",
    "preparation": "RAND prepares r12lbhouseprb from OLB035A_6. Keep the four categories describing whether the problem occurred and how upsetting it was. Did not happen is a valid answer. No reversal is needed.",
    "brief": "All 259 missing categories are eligible for training-only imputation.",
    "details": "The Leave-Behind survey was returned, but these answers are missing.",
    "missing": 259,
    "available": 6805,
    "eligible": 259,
    "ineligible": 0,
    "codes": [
      [
        "1",
        "Did not happen"
      ],
      [
        "2",
        "Happened; not upsetting"
      ],
      [
        "3",
        "Happened; somewhat upsetting"
      ],
      [
        "4",
        "Happened; very upsetting"
      ]
    ],
    "allowed": [
      "Did not happen",
      "Happened; not upsetting",
      "Happened; somewhat upsetting",
      "Happened; very upsetting"
    ],
    "sourceIds": [
      "OLB035A_6",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB035A_6": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2001_2100.md:5009",
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2001_2100.md:5175"
    ],
    "flags": "",
    "rule": "rand_lb"
  },
  "lb:015": {
    "variable": "r12lbrltnshprb",
    "selected": "R12LBRLTNSHPRB",
    "title": "Ongoing problems in a close relationship",
    "provider": "RAND",
    "preparation": "RAND prepares r12lbrltnshprb from OLB035A_7. Keep the four categories describing whether the problem occurred and how upsetting it was. Did not happen is a valid answer. No reversal is needed.",
    "brief": "All 224 missing categories are eligible for training-only imputation.",
    "details": "The Leave-Behind survey was returned, but these answers are missing.",
    "missing": 224,
    "available": 6840,
    "eligible": 224,
    "ineligible": 0,
    "codes": [
      [
        "1",
        "Did not happen"
      ],
      [
        "2",
        "Happened; not upsetting"
      ],
      [
        "3",
        "Happened; somewhat upsetting"
      ],
      [
        "4",
        "Happened; very upsetting"
      ]
    ],
    "allowed": [
      "Did not happen",
      "Happened; not upsetting",
      "Happened; somewhat upsetting",
      "Happened; very upsetting"
    ],
    "sourceIds": [
      "OLB035A_7",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB035A_7": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2001_2100.md:5063",
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2001_2100.md:5175"
    ],
    "flags": "",
    "rule": "rand_lb"
  },
  "lb:016": {
    "variable": "r12lbassistprb",
    "selected": "R12LBASSISTPRB",
    "title": "Regular help for an ailing relative or friend",
    "provider": "RAND",
    "preparation": "RAND prepares r12lbassistprb from OLB035A_8. Keep the four categories describing whether the problem occurred and how upsetting it was. Did not happen is a valid answer. No reversal is needed.",
    "brief": "All 219 missing categories are eligible for training-only imputation.",
    "details": "The Leave-Behind survey was returned, but these answers are missing.",
    "missing": 219,
    "available": 6845,
    "eligible": 219,
    "ineligible": 0,
    "codes": [
      [
        "1",
        "Did not happen"
      ],
      [
        "2",
        "Happened; not upsetting"
      ],
      [
        "3",
        "Happened; somewhat upsetting"
      ],
      [
        "4",
        "Happened; very upsetting"
      ]
    ],
    "allowed": [
      "Did not happen",
      "Happened; not upsetting",
      "Happened; somewhat upsetting",
      "Happened; very upsetting"
    ],
    "sourceIds": [
      "OLB035A_8",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB035A_8": "/fam",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2001_2100.md:5117",
      "01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_2001_2100.md:5175"
    ],
    "flags": "",
    "rule": "rand_lb"
  },
  "lb:102": {
    "variable": "r12cantril",
    "selected": "R12CANTRIL",
    "title": "Perceived position in society",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS retains the ten OLB036 social-status ladder rungs. Higher values mean a higher perceived position in society. Use the supplied rung; a job is not required to answer.",
    "brief": "All 686 missing categories are eligible for training-only imputation.",
    "details": "The Leave-Behind survey was returned, but these answers are missing.",
    "missing": 686,
    "available": 6378,
    "eligible": 686,
    "ineligible": 0,
    "codes": [
      [
        "1",
        "Lowest society-ladder rung"
      ],
      [
        "2",
        "Society ladder rung 2"
      ],
      [
        "3",
        "Society ladder rung 3"
      ],
      [
        "4",
        "Society ladder rung 4"
      ],
      [
        "5",
        "Society ladder rung 5"
      ],
      [
        "6",
        "Society ladder rung 6"
      ],
      [
        "7",
        "Society ladder rung 7"
      ],
      [
        "8",
        "Society ladder rung 8"
      ],
      [
        "9",
        "Society ladder rung 9"
      ],
      [
        "10",
        "Highest society-ladder rung"
      ]
    ],
    "allowed": [
      "Lowest society-ladder rung",
      "Society ladder rung 2",
      "Society ladder rung 3",
      "Society ladder rung 4",
      "Society ladder rung 5",
      "Society ladder rung 6",
      "Society ladder rung 7",
      "Society ladder rung 8",
      "Society ladder rung 9",
      "Highest society-ladder rung"
    ],
    "sourceIds": [
      "OLB036",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB036": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:107294"
    ],
    "flags": "",
    "rule": "harm_cantril"
  },
  "lb:103": {
    "variable": "r12cantrilc",
    "selected": "R12CANTRILC",
    "title": "Change in society-ladder position over two years",
    "provider": "Harmonized HRS",
    "preparation": "Use supplied R12CANTRILC codes with the original OLB037 meanings: 1=Moved up; 2=Moved down; 3=Position unchanged. The supplied labels for 2 and 3 disagree with the original question. Preserve the codes and the comparison flag.",
    "brief": "All 277 missing categories are eligible for training-only imputation.",
    "details": "The Leave-Behind survey was returned, but these answers are missing.",
    "missing": 277,
    "available": 6787,
    "eligible": 277,
    "ineligible": 0,
    "codes": [
      [
        "1",
        "Moved up"
      ],
      [
        "2",
        "Moved down"
      ],
      [
        "3",
        "Position unchanged"
      ]
    ],
    "allowed": [
      "Moved up",
      "Moved down",
      "Position unchanged"
    ],
    "sourceIds": [
      "OLB037",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB037": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:107319"
    ],
    "flags": "5,894: Supplied code label disagrees with raw OLB037; audit uses the raw answer meaning. Retain supplied observed categories and flags; overlapping flags do not add missing respondents.",
    "rule": "harm_cantrilc"
  },
  "lb:104": {
    "variable": "r12drwlrstd",
    "selected": "R12DRWLRSTD",
    "title": "Felt well rested yesterday morning",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS prepares r12drwlrstd from OLB044. Use the supplied categories as recorded. Preserve the supplied coding and missing-value reasons.",
    "brief": "All 106 missing categories are eligible for training-only imputation.",
    "details": "The Leave-Behind survey was returned, but these answers are missing.",
    "missing": 106,
    "available": 6958,
    "eligible": 106,
    "ineligible": 0,
    "codes": [
      [
        "0",
        "No"
      ],
      [
        "1",
        "Yes"
      ]
    ],
    "allowed": [
      "No",
      "Yes"
    ],
    "sourceIds": [
      "OLB044",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB044": "-rested yesterday",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:113590"
    ],
    "flags": "",
    "rule": "harm_drwlrstd"
  },
  "lb:105": {
    "variable": "r12drhlthyes",
    "selected": "R12DRHLTHYES",
    "title": "Health yesterday",
    "provider": "Harmonized HRS",
    "preparation": "Harmonized HRS prepares r12drhlthyes from OLB045. Use the supplied categories as recorded. Preserve the supplied coding and missing-value reasons.",
    "brief": "All 87 missing categories are eligible for training-only imputation.",
    "details": "The Leave-Behind survey was returned, but these answers are missing.",
    "missing": 87,
    "available": 6977,
    "eligible": 87,
    "ineligible": 0,
    "codes": [
      [
        "1",
        "Excellent"
      ],
      [
        "2",
        "Very good"
      ],
      [
        "3",
        "Good"
      ],
      [
        "4",
        "Fair"
      ],
      [
        "5",
        "Poor"
      ]
    ],
    "allowed": [
      "Excellent",
      "Very good",
      "Good",
      "Fair",
      "Poor"
    ],
    "sourceIds": [
      "OLB045",
      "R12LBCOMP"
    ],
    "purposes": {
      "OLB045": "",
      "R12LBCOMP": "Leave-Behind questionnaire completion status"
    },
    "references": [
      "01_codebook_metadata/harmonized_HRS/Harmonized HRS D 1992-2021.md:113605"
    ],
    "flags": "",
    "rule": "harm_drhlthyes"
  }
};
  // END categorical counterpart reader wording
  // Reader-facing wording for the current, builder-reconciled source bundle.
  const F = { ...window.FINAL_DECISION_DATA, features: window.FINAL_DECISION_DATA.features.map(row => {
    // Reader-facing wording omits internal approval/checking instructions.
    const cleanConstruction = text => String(text || '').replace(/; pending overlap review\./g, '.').replace(/\s*See Decision (?:9|14|15)\./g, '').replace(/\s*Unspecified rules remain unresolved\./g, '');
    row = { ...row, construction: cleanConstruction(row.construction),
      measureExplanation: { ...row.measureExplanation, alignment: '',
        items: (row.measureExplanation?.items || []).map(item => ({ ...item, operationalization: cleanConstruction(item.operationalization).replace('; no additional transformation is authorized.', '.') })),
        finalConstruction: cleanConstruction(row.measureExplanation?.finalConstruction),
        implementation: cleanConstruction(row.measureExplanation?.implementation).replace('; this display does not authorize a new transformation.', '.'),
      },
    };
    // The user's completed-review decision supersedes these legacy review flags.
    if (row.scientificRationale?.status.includes('detailed feature decision still pending')) {
      row = { ...row, caveat: ['Overlap review remains pending.', 'The source-coded entry remains pending review.'].includes(row.caveat) ? '' : row.caveat, scientificRationale: { ...row.scientificRationale,
        status: 'Retained in the measurement plan as specified.',
        why: 'Retained in the measurement plan as specified.',
        limits: row.scientificRationale.limits.filter(limit => ![
          'Do not interpret a place in the 243-measure inventory as a completed age-eligibility, redundancy, scoring, or model-pool approval.',
          'Do not interpret a place in the 244-measure inventory as a completed age-eligibility, redundancy, scoring, or model-pool approval.',
          'Overlap review remains pending.',
          'The source-coded entry remains pending review.',
        ].includes(limit)),
      } };
    }
    const categorical = suppliedCategoricalReview[row.entryId];
    if (categorical) {
      row = { ...row, categoricalReview: categorical,
        plannedVariableName: categorical.variable, measureName: categorical.title,
        label: `${categorical.title} (${categorical.variable})`,
        outputColumn: categorical.selected,
        outputType: categorical.provider === 'Core' ? 'raw' : categorical.provider,
        missingnessSummary: { ...row.missingnessSummary, kind: 'categorical-counterpart-review',
          respondents: 7064, available: categorical.available, missing: categorical.missing,
          percent: 100 * categorical.missing / 7064,
          eligible: categorical.eligible, ineligible: categorical.ineligible } };
    }
    if (row.entryId === 'core:001') {
      row = { ...row, missingnessSummary: { kind: 'supplied-self-rated-health',
        respondents: 7064 } };
    }
    if (row.entryId === 'core:011') {
      // Decision 3b: delivered physical measurement; display-only metadata.
      const construction = 'Use the supplied RAND r12balsemi measurement in seconds, from 0 to 10. A recorded zero is valid. Keep observed-value check flags. Missing or unusable measurements remain NA with their recorded reasons; no missing values are eligible for later imputation.';
      row = { ...row, label: 'Semi-tandem balance time (r12balsemi)',
        measureName: 'Semi-tandem balance time', plannedVariableName: 'r12balsemi',
        construction,
        missingnessSummary: { kind: 'supplied-physical-measure', respondents: 7064,
          available: 5980, missing: 1084, percent: 15.35, eligible: 0, ineligible: 1084 },
        latestEvidence: { ...row.latestEvidence,
          sourceRule: 'The RAND HRS Longitudinal File 2022 (V1) Documentation (May 2025), Section B: Health, Physical Measures: Balance Tests, defines r12balsemi as the time the respondent held a semi-tandem stand, up to 10 seconds. We keep the supplied measurement, recorded check flags and reasons for missing values.' },
        measureExplanation: { ...row.measureExplanation, finalConstruction: construction,
          implementation: 'Keep the supplied RAND measurement and observed-value flags.',
          items: row.measureExplanation.items.map(item => ({ ...item,
            numericMeaning: 'Measured hold time in seconds, from 0 to 10, recorded to two decimal places.',
            responseNote: 'A recorded zero is a valid test result. Missing or unperformed tests stay NA, with their reasons retained.',
            operationalization: 'This original survey item documents the source of r12balsemi. Use the supplied RAND value and keep its check flags and missing-value reasons.' })) },
      };
    }
    if (row.entryId === 'core:033') {
      const construction = 'Use the reported dollar amount in OQ345 as r12q345. Higher values mean a larger account balance; no reversal is needed. Convert 99999998 (don’t know/not ascertained) and 99999999 (refused) to NA while preserving their meanings. Keep reported ranges separately. Do not replace missing amounts with zero or a range midpoint. Use the raw answer because RAND’s alternative, H12WCHCK, uses age in imputation.';
      row = { ...row, plannedVariableName: 'r12q345',
        measureName: 'Checking, savings and money-market account balance',
        label: 'Checking, savings and money-market account balance (r12q345)',
        construction,
        missingnessSummary: { kind: 'raw-account-balance', respondents: 7064,
          available: 4712, missing: 2352, percent: 2352 / 7064 * 100,
          eligible: 0, ineligible: 2352, noAccounts: 1327, otherMissing: 1025,
          householdReportFlags: 1448 },
        latestEvidence: { ...row.latestEvidence, sourceRule: construction },
        measureExplanation: { ...row.measureExplanation,
          finalConstruction: construction, implementation: construction,
          items: row.measureExplanation.items.map(item => item.id === 'OQ345' ? { ...item,
            numericMeaning: 'Total account balance in dollars; a reported zero is valid.',
            operationalization: 'Source question for r12q345. Keep the reported dollar amount and preserve missing-value reasons.'
          } : item) },
      };
    }
    if (row.entryId === 'core:027') {
      const construction = 'Use the reported OQ133 answer as r12q133. Keep the three categories without ranking them. Use the raw answer because RAND’s alternative, H12WORLES, uses age in imputation.';
      row = { ...row, plannedVariableName: 'r12q133', measureName: 'Owns other real estate',
        label: 'Owns other real estate (r12q133)', construction,
        retainedDirectCategory: { variable: 'r12q133', source: 'OQ133', title: 'Owns other real estate',
          construction, observed: 6956, missing: 108, eligible: 55, ineligible: 53,
          levels: ['Yes', 'Yes, more than one (volunteered)', 'No'],
          missingDetails: 'The 55 unknown or refused answers are eligible for imputation among the three categories. The other 53 answers are blank, and the shared household report is not confirmed; keep them NA and exclude them from imputation.' },
        missingnessSummary: { kind: 'remaining-raw-categorical', respondents: 7064,
          available: 6956, missing: 108, percent: 108 / 7064 * 100, eligible: 55, ineligible: 53 },
        latestEvidence: { ...row.latestEvidence, sourceRule: construction },
        measureExplanation: { ...row.measureExplanation, finalConstruction: construction,
          implementation: 'Keep the three reported categories and original response codes.',
          items: row.measureExplanation.items.map(item => item.id === 'OQ133' ? { ...item,
            operationalization: 'Use this answer as r12q133, preserving the original response categories and missing codes.'
          } : item) },
      };
    }
    const remainingCategory = remainingCategoricalReviews[row.entryId];
    if (remainingCategory) {
      row = { ...row, remainingCategoryReview: remainingCategory,
        plannedVariableName: remainingCategory.variable, measureName: remainingCategory.title,
        label: `${remainingCategory.title} (${remainingCategory.variable})`,
        construction: remainingCategory.preparation,
        missingnessSummary: { kind: 'remaining-direct-category', respondents: 7064,
          available: remainingCategory.available, missing: remainingCategory.missing,
          percent: remainingCategory.missing / 7064 * 100,
          eligible: remainingCategory.eligible, ineligible: remainingCategory.ineligible },
        latestEvidence: { ...row.latestEvidence, sourceRule: remainingCategory.preparation },
        measureExplanation: { ...row.measureExplanation,
          finalConstruction: remainingCategory.preparation,
          implementation: remainingCategory.preparation,
          items: row.measureExplanation.items.map(item => item.id === remainingCategory.source ? { ...item,
            operationalization: `Source question for ${remainingCategory.variable}. Keep the recorded categories and follow the rules above.`
          } : item) },
      };
    }
    const retained = retainedRawNumericalReview[row.entryId];
    if (retained) {
      row = { ...row, retainedNumericalReview: retained,
        plannedVariableName: retained.variable, measureName: retained.title,
        label: `${retained.title} (${retained.variable})`, construction: retained.preparation,
        missingnessSummary: { kind: 'retained-raw-numerical', respondents: 7064,
          available: retained.available, missing: retained.missing,
          percent: retained.missing / 7064 * 100,
          eligible: retained.eligible, ineligible: retained.ineligible },
        latestEvidence: { ...row.latestEvidence, sourceRule: retained.preparation },
        measureExplanation: { ...row.measureExplanation,
          finalConstruction: retained.preparation, implementation: retained.preparation,
          items: row.measureExplanation.items.map(item => item.id === retained.source ? { ...item,
            numericMeaning: retained.responseMeaning,
            operationalization: `Source question for ${retained.variable}. Keep the reported value and its recorded missing-value reasons.`
          } : item) },
      };
    }
    const reviewed = suppliedNumericalReview[row.entryId];
    if (reviewed) {
      const sourceRule = `The RAND HRS Longitudinal File 2022 (V1) Documentation (May 2025) describes ${reviewed.variable}. ${reviewed.randRule}`;
      row = { ...row, numericalReview: reviewed, plannedVariableName: reviewed.variable,
        construction: reviewed.preparation,
        missingnessSummary: { kind: 'supplied-numerical-review', respondents: 7064,
          available: 7064 - reviewed.missing, missing: reviewed.missing,
          percent: reviewed.missing / 7064 * 100, eligible: reviewed.eligible, ineligible: reviewed.ineligible },
        latestEvidence: { ...row.latestEvidence, sourceRule },
        measureExplanation: { ...row.measureExplanation,
          finalConstruction: reviewed.preparation, implementation: reviewed.preparation,
          items: row.measureExplanation.items.map(item => item.isComparison ? item : { ...item,
            operationalization: `This question documents information underlying the supplied RAND ${reviewed.variable} value. We use that supplied value directly.` }),
        },
      };
      if (reviewed.reviewNote) row = { ...row,
        caveat: row.caveat ? reviewed.reviewNote : '',
        scientificRationale: { ...row.scientificRationale, limits: [reviewed.reviewNote] },
      };
    }
    return row;
  }) };
  // Decision 3b's four preparation groups are independent of who supplied the
  // measure. Keep the source bundle unchanged and classify only this reader view.
  const directNumericalEntries = new Set([
    'core:011', 'core:017', 'core:020', 'core:025', 'core:042',
    'core:045', 'core:046', 'core:047', 'core:048', 'core:049',
    'lb:001', 'lb:017', 'lb:018', 'lb:019', 'lb:020', 'lb:021',
    'lb:022', 'lb:023', 'lb:024', 'core:033', 'core:036', 'core:053',
    'core:057', 'core:073', 'core:078', 'core:080', 'core:081',
    'core:097', 'core:111', 'core:112', 'core:113', 'core:114',
  ]);
  const singleItemOverrides = new Set(['lb:002', 'lb:010', 'lb:016']);
  const categoricalOverrides = new Set(['core:010', 'core:060', 'core:061', 'core:065', 'lb:110']);
  F.features = F.features.map(row => {
    const legacyDisplayMethod = row.displayMethod === 'survey-answer' || singleItemOverrides.has(row.entryId)
      ? 'single-item'
      : ['categorical-direct', 'regrouped-answers'].includes(row.displayMethod) || categoricalOverrides.has(row.entryId)
        ? 'derived-categorical'
        : 'derived-numerical';
    const displayMethod = row.latestComposite
      ? (row.latestComposite.type === 'categorical' ? 'composite-categorical' : 'composite-numerical')
      : (directNumericalEntries.has(row.entryId) ? 'direct-numerical' : 'direct-categorical');
    return { ...row, legacyDisplayMethod, displayMethod };
  });
  const legacyMethodAliases = {
    'survey-answer': 'single-item',
    'categorical-direct': 'derived-categorical',
    'regrouped-answers': 'derived-categorical',
    'combined-answers': 'derived-numerical',
    'calculated-measurement': 'derived-numerical',
  };
  // Updated alcohol-frequency evidence; retain the historical source bundle.
  F.publications = { ...F.publications, drink: {
    citation: 'Beydoun et al. (2022)',
    title: 'Socio-demographic, lifestyle and health characteristics as predictors of self-reported Covid-19 history among older adults: 2006–2020 Health and Retirement Study',
    doi: '10.1016/j.ajic.2022.02.021',
    doiUrl: 'https://doi.org/10.1016/j.ajic.2022.02.021',
    primaryUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8916987/',
    support: 'HRS precedent for separating 1–2 from ≥3 drinking days per week',
    limits: 'Uses abstinent, 1–3 days/month, 1–2 days/week and ≥3 days/week. Our weekly categories follow the same boundary: ≥3 days/week corresponds to 3–7 days/week. Our infrequent-drinking category remains less than once weekly, not 1–3 days/month, because R12DRINK and R12DRINKD cannot identify monthly frequency precisely. The paper supports the weekly grouping, not our exact RAND-input coding, missing-response rules or validation for age prediction. Our construction follows the HRS/RAND response definitions.',
    checkedOn: '2026-10-07',
    verification: 'Frequency categories verified against the article Methods, Lifestyle characteristics.',
  } };
  F.publications.leisure = { ...F.publications.leisure,
    limits: 'For this study, we sum responses to 20 leisure-activity questions (OLB001B–OLB001U). This differs from the 15 activities and calculation used by Bu et al.',
  };
  F.publications.arpawong = {
    citation: 'Arpawong et al. (2026; online 2025)',
    title: 'Physiological health Age (PhysAge): a novel multi-system molecular timepiece predicts health and mortality in older adults',
    doi: '10.1007/s11357-025-01832-1',
    doiUrl: 'https://doi.org/10.1007/s11357-025-01832-1',
    primaryUrl: 'https://link.springer.com/article/10.1007/s11357-025-01832-1',
    support: 'Direct HRS precedent for measured waist-to-height ratio in aging research',
    limits: 'Includes measured waist-to-height ratio among the biomarkers used to develop PhysAge, using HRS physical measurements collected in 2014 and 2016. This supports the measure’s use in HRS aging research, not our exact RAND-variable algorithm, missing-response rules or decision to omit standalone waist. Our conversion between inches and meters follows RAND documentation. The study develops DNA-methylation surrogates; we retain the measured ratio, not a methylation surrogate.',
    checkedOn: '2026-10-07',
    verification: 'Publication date, HRS sample and measured biomarker methods verified against the publisher article.',
  };
  F.publications.doctor_payment_fahle = {
    citation: 'Fahle, McGarry and Skinner (2016)',
    title: 'Out-of-Pocket Medical Expenditures in the United States: Evidence from the Health and Retirement Study',
    doi: '10.1111/j.1475-5890.2016.12126',
    doiUrl: 'https://doi.org/10.1111/j.1475-5890.2016.12126',
    primaryUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6223303/',
  };
  F.publications.rxpay_mcwilliams = {
    citation: 'McWilliams, Zaslavsky and Huskamp (2011)',
    title: 'Implementation of Medicare Part D and Nondrug Medical Spending for Elderly Adults With Limited Prior Drug Coverage',
    doi: '10.1001/jama.2011.1026',
    doiUrl: 'https://doi.org/10.1001/jama.2011.1026',
    primaryUrl: 'https://jamanetwork.com/journals/jama/fullarticle/1104150',
    support: 'Uses HRS answers about regular prescription use and coverage, grouping users as having generous coverage (mostly or completely paid) or limited coverage (partly or not at all paid).',
    limits: 'It does not use our five categories. It also asks nonusers whether insurance would cover a medicine if prescribed; that is not our no-regular-use category.',
  };
  F.publications.rxpay_fahle = {
    citation: 'Fahle, McGarry and Skinner (2016)',
    title: 'Out-of-Pocket Medical Expenditures in the United States: Evidence from the Health and Retirement Study',
    doi: '10.1111/j.1475-5890.2016.12126',
    doiUrl: 'https://doi.org/10.1111/j.1475-5890.2016.12126',
    primaryUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6223303/',
    support: 'Uses whether insurance paid all, some or none to help estimate out-of-pocket medical spending, including prescription costs.',
    limits: 'The paper estimates spending in dollars; it does not define our five prescription-payment categories or the split at half of the cost.',
  };
  F.publications.rxpay_levy_weir = {
    citation: 'Levy and Weir (2010)',
    title: 'Take-up of Medicare Part D: Results from the Health and Retirement Study',
    doi: '10.1093/geronb/gbp107',
    doiUrl: 'https://doi.org/10.1093/geronb/gbp107',
    primaryUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4208729/',
    support: 'Uses HRS prescription-use and coverage answers when studying the source of respondents’ insurance.',
    limits: 'The paper classifies insurance source, not how much insurance paid, and does not define our five categories.',
  };
  F.features = F.features.map(row => row.entryId === 'core:043' ? {
    ...row, scientificRationale: { ...row.scientificRationale,
      basis: [...new Set([...row.scientificRationale.basis.filter(label => label !== 'PI representation decision'), 'Published HRS measurement precedent'])],
      publicationKeys: [...new Set([...row.scientificRationale.publicationKeys, 'arpawong'])],
    },
  } : row);
  F.features = F.features.map(row => row.entryId === 'core:009' ? {
    ...row, scientificRationale: { ...row.scientificRationale,
      basis: row.scientificRationale.basis.filter(label => label !== 'PI missingness rule'),
      why: 'One intensity-weighted frequency index incorporates mild, moderate and vigorous activity. It follows the published point recoding and weights, replacing three parallel frequencies with one overall activity measure. Calculate the score only when all three activity-frequency responses are valid; otherwise leave it missing. Do not treat a missing or invalid response as never active. Requiring all three valid answers is this study’s rule, not a rule attributed to the publication.',
    },
  } : row);
  // Approved averages for all three relationship-specific contact measures.
  F.features = F.features.map(row => {
    const contact = {
      'lb:055R': ['friend', 'OLB016A–D', 'No-friends'],
      'lb:055F': ['other-family', 'OLB012A–D', 'No-other-family'],
      'lb:055C': ['child', 'OLB008A–D', 'No-living-children'],
    }[row.entryId];
    // The audited friend-contact overlay supplies its complete applicability
    // and scoring explanation; do not replace it with the legacy summary.
    if (!contact || row.latestComposite || ['friend-contact', 'composite-audit'].includes(row.missingnessSummary?.kind)) return row;
    const [group, inputs, absent] = contact;
    const construction = `Reverse each valid ${inputs} response (1–6) as 7 − raw. Average the available reversed responses when at least three of the four are valid; otherwise leave the score missing. Range 1–6; higher means more frequent contact. ${absent}/routed-inapplicable responses remain structurally missing, not zero.`;
    return { ...row, construction, sourceDescription: construction, caveat: '',
      scientificRationale: { ...row.scientificRationale,
        basis: ['HRS SAQ contact-frequency instructions', 'Study-selected average'],
        why: `The SAQ guide permits a separate summary for each relationship category. This study averages the four reversed ${group}-contact responses, requiring at least three valid answers, following the guide’s rule allowing at most one missing item.`,
        informationLost: 'The average summarizes contact frequency across meeting, phone, writing/email and social media; it does not retain each communication mode separately.',
        status: 'Retained in the measurement plan as specified.',
        limits: row.scientificRationale.limits.filter(limit => !['Counted among the planned measures, but not yet calculation-ready; do not invent a mean/sum or cutoff.', 'Relationship-specific aggregation and the missing-item cutoff remain to be fixed.'].includes(limit)),
      },
      measureExplanation: { ...row.measureExplanation,
        items: row.measureExplanation.items.map(item => ({ ...item, operationalization: construction })),
        finalConstruction: construction,
        implementation: `Calculate the ${group}-contact average from valid original responses; preserve all raw source values.`,
      },
    };
  });
  F.features = F.features.map(row => ({ ...row,
    scientificRationale: { ...row.scientificRationale,
      basis: row.scientificRationale.basis.filter(label => label !== 'PI choice of representation'),
    },
  }));
  const D = window.FLOWER_DATA;
  F.features = F.features.map(row => row.entryId === 'lb:027' ? {
    ...row, scientificRationale: { ...row.scientificRationale,
      why: 'The guide separates supportive interactions from negative interactions, and separates partner, children, family and friends. This score summarizes demands, criticism, let-downs and irritation for this relationship group. Do not merge positive and negative support into a single favorable-direction score. Higher scores indicate more negative interactions with a spouse or partner. Respondents without a spouse or partner have an inapplicable score, not a score indicating an absence of negative interactions.',
      limits: row.scientificRationale.limits.filter(limit => limit !== 'Higher values indicate more of the named dimension: more positive support, or more negative interaction. Relationship absence is inapplicable, not poor support scored as zero.'),
    },
  } : row);
  F.features = F.features.map(row => row.entryId === 'lb:026' ? {
    ...row, scientificRationale: { ...row.scientificRationale,
      why: 'The guide separates supportive interactions from negative interactions, and separates partner, children, family and friends. This score summarizes understanding, reliance and openness for this relationship group. Do not merge positive and negative support into a single favorable-direction score. Higher scores indicate greater perceived support from a spouse or partner. For respondents without a spouse or partner, the score is inapplicable and remains missing—not zero or low support.',
      limits: row.scientificRationale.limits.filter(limit => limit !== 'Higher values indicate more of the named dimension: more positive support, or more negative interaction. Relationship absence is inapplicable, not poor support scored as zero.'),
    },
  } : row);
  F.features = F.features.map(row => row.entryId === 'lb:028' ? {
    ...row, scientificRationale: { ...row.scientificRationale,
      why: 'The guide separates supportive interactions from negative interactions, and separates partner, children, family and friends. This score summarizes understanding, reliance and openness for this relationship group. Do not merge positive and negative support into a single favorable-direction score. Higher scores indicate greater perceived support from children. For respondents without children, the score is inapplicable and remains missing; it does not indicate low support.',
      limits: row.scientificRationale.limits.filter(limit => limit !== 'Higher values indicate more of the named dimension: more positive support, or more negative interaction. Relationship absence is inapplicable, not poor support scored as zero.'),
    },
  } : row);
  F.features = F.features.map(row => row.entryId === 'lb:029' ? {
    ...row, scientificRationale: { ...row.scientificRationale,
      why: 'The guide separates supportive interactions from negative interactions, and separates partner, children, family and friends. This score summarizes demands, criticism, let-downs and irritation for this relationship group. Do not merge positive and negative support into a single favorable-direction score. Higher scores indicate more negative interactions with children, such as demands, criticism, disappointment, and irritation. For respondents without children, the score is inapplicable and remains missing; it does not indicate an absence of negative interactions.',
      limits: row.scientificRationale.limits.filter(limit => limit !== 'Higher values indicate more of the named dimension: more positive support, or more negative interaction. Relationship absence is inapplicable, not poor support scored as zero.'),
    },
  } : row);
  F.features = F.features.map(row => row.entryId === 'lb:030' ? {
    ...row, scientificRationale: { ...row.scientificRationale,
      why: 'The guide separates supportive interactions from negative interactions, and separates partner, children, family and friends. This score summarizes understanding, reliance and openness for this relationship group. Do not merge positive and negative support into a single favorable-direction score. Higher scores indicate greater perceived support from other family members. If the questions do not apply because the respondent has no other family members in this group, the score remains missing; it does not indicate low support.',
      limits: row.scientificRationale.limits.filter(limit => limit !== 'Higher values indicate more of the named dimension: more positive support, or more negative interaction. Relationship absence is inapplicable, not poor support scored as zero.'),
    },
  } : row);
  F.features = F.features.map(row => row.entryId === 'lb:031' ? {
    ...row, scientificRationale: { ...row.scientificRationale,
      why: 'The guide separates supportive interactions from negative interactions, and separates partner, children, family and friends. This score summarizes demands, criticism, let-downs and irritation for this relationship group. Do not merge positive and negative support into a single favorable-direction score. Higher scores indicate more negative interactions with other family members, such as demands, criticism, disappointment, and irritation. If the questions do not apply because the respondent has no other family members in this group, the score remains missing; it does not indicate an absence of negative interactions.',
      limits: row.scientificRationale.limits.filter(limit => limit !== 'Higher values indicate more of the named dimension: more positive support, or more negative interaction. Relationship absence is inapplicable, not poor support scored as zero.'),
    },
  } : row);
  F.features = F.features.map(row => row.entryId === 'lb:032' ? {
    ...row, scientificRationale: { ...row.scientificRationale,
      why: 'The guide separates supportive interactions from negative interactions, and separates partner, children, family and friends. This score summarizes understanding, reliance and openness for this relationship group. Do not merge positive and negative support into a single favorable-direction score. Higher scores indicate greater perceived support from friends. If the questions do not apply because the respondent has no friends in this group, the score remains missing; it does not indicate low support.',
      limits: row.scientificRationale.limits.filter(limit => limit !== 'Higher values indicate more of the named dimension: more positive support, or more negative interaction. Relationship absence is inapplicable, not poor support scored as zero.'),
    },
  } : row);
  F.features = F.features.map(row => row.entryId === 'lb:033' ? {
    ...row, scientificRationale: { ...row.scientificRationale,
      why: 'The guide separates supportive interactions from negative interactions, and separates partner, children, family and friends. This score summarizes demands, criticism, let-downs and irritation for this relationship group. Do not merge positive and negative support into a single favorable-direction score. Higher scores indicate more negative interactions with friends, such as demands, criticism, disappointment, and irritation. If the questions do not apply because the respondent has no friends in this group, the score remains missing; it does not indicate an absence of negative interactions.',
      limits: row.scientificRationale.limits.filter(limit => limit !== 'Higher values indicate more of the named dimension: more positive support, or more negative interaction. Relationship absence is inapplicable, not poor support scored as zero.'),
    },
  } : row);
  F.features = F.features.map(row => row.entryId === 'core:068' ? {
    ...row, scientificRationale: { ...row.scientificRationale,
      basis: row.scientificRationale.basis.filter(label => label !== 'PI nominal classification'),
    },
  } : row);
  F.features = F.features.map(row => {
    if (row.entryId !== 'core:060') return row;
    const construction = 'Check OH004, OH008 and OH014 for ownership first. Keep conflicting ownership or loan reports NA. For confirmed owners, use OH024M1–M3 and OH056 to distinguish a loan or credit line from explicit No answers. Confirmed nonowners with skipped loan questions receive No home. Otherwise NA.';
    return { ...row, construction,
      scientificRationale: { ...row.scientificRationale,
        basis: row.scientificRationale.basis.filter(label => label !== 'PI-defined binary union'),
      },
      measureExplanation: { ...row.measureExplanation,
        finalConstruction: construction,
        items: row.measureExplanation.items.map(item => ({ ...item,
          operationalization: 'Use this loan or credit-line answer only after applying the ownership and conflict checks above.' })),
      },
    };
  });
  F.features = F.features.map(row => {
    if (row.entryId !== 'core:066') return row;
    const bounds = 'Keep imputed totals within $0–11,100 per week and consistent with any known food-at-home or eating-out amount.';
    return { ...row,
      naHandling: [...row.naHandling, bounds],
      latestComposite: { ...row.latestComposite, handling: `${row.latestComposite.handling} ${bounds}` },
    };
  });
  // Approved complete-response rule for personal-life enhancement of work.
  F.features = F.features.map(row => {
    if (row.entryId !== 'lb:054') return row;
    const construction = 'For confirmed workers (OLB072=1), average all three valid OLB075J–L answers (1–4). No reversal; higher means more positive effects of personal life on work. If an answer is missing, keep the score NA. For confirmed nonworkers (OLB072=5), all-blank ratings are structural skips; recorded ratings are conflicts and remain NA. Resolve missing work status first under the recorded conditional rules.';
    return { ...row, construction, sourceDescription: construction, caveat: '',
      scientificRationale: { ...row.scientificRationale,
        basis: ['HRS SAQ three-item average', 'Study-defined complete-response requirement'],
        why: 'The SAQ guide instructs researchers to average the three personal-life enhancement of work items. It does not give a missing-item cutoff. This study requires all three valid answers, avoiding an assumed partial score.',
        status: 'Retained in the measurement plan as specified.',
        limits: row.scientificRationale.limits.filter(limit => limit !== 'The missing-item cutoff or scale-level scoreability rule is not specified in the record.'),
      },
      measureExplanation: { ...row.measureExplanation,
        items: row.measureExplanation.items.map(item => ({ ...item, operationalization: 'Retain the valid 1–4 response unchanged; no reversal. Include it in the OLB075J–L average only when all three answers are valid and the questions apply to a currently working respondent. Missing or inapplicable answers are not zero.' })),
        finalConstruction: construction,
        implementation: 'Calculate the three-item average only from complete valid responses; preserve all raw source values.',
      },
    };
  });
  const ESCAPE = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ESCAPE[char]);
  // Presentation-only terminology; source paths, IDs and filter values stay unchanged.
  // Written without a look-behind pattern: iPhones before iOS 16.4 cannot read one, and the page would stay blank.
  function splitSentences(text) { return text.replace(/([.!?])\s+(?=[A-Z])/g, '$1\u0000').split('\u0000'); }
  function presentationText(value) {
    const caseLike = (original, replacement) => original === original.toUpperCase()
      ? replacement.toUpperCase()
      : /^[A-Z]/.test(original) ? replacement[0].toUpperCase() + replacement.slice(1) : replacement;
    return String(value ?? '')
      .replace(/\bmain[ -]interviews?\b/gi, word => caseLike(word, /s$/i.test(word) ? 'core sections' : 'core section'))
      .replace(/\b(?:leave[ -]behind\s+)?questionnaires?\b/gi, word => caseLike(word, /s$/i.test(word) ? 'leave behind sections' : 'leave behind section'));
  }
  function presentationMarkup(markup) {
    // Exact codebook wording/value labels must remain verbatim even when
    // surrounding navigation uses the project's simpler section vocabulary.
    const quotations = [];
    markup = markup.replace(/<span data-verbatim="true">[\s\S]*?<\/span>/g, quote => `__VERBATIM_${quotations.push(quote)-1}__`);
    return markup.replace(/(^|>)([^<]*)(?=<|$)/g, (_, prefix, text) => prefix + presentationText(text))
      .replace(/(aria-label|title|placeholder)="([^"]*)"/g, (_, attribute, text) => attribute + '="' + presentationText(text) + '"')
      .replace(/__VERBATIM_(\d+)__/g, (_, index) => quotations[Number(index)]);
  }
  const sectionTopic = collection => collection === 'Core' ? 'Core section topic' : 'Leave behind section topic';
  const number = value => Number(value).toLocaleString('en-US');
  const PAGE_SIZE = 50;
  const ORIGINS = ['Core', 'Leave-Behind'];
  const COLORS = ['#bad0ed', '#dbc3d1', '#d3dfc7', '#e8d9b7'];
  const RELATIONSHIP_LABELS = Object.freeze({
    'documented supplied construction source': 'Used by Harmonized HRS to prepare the supplied indicator',
    'scoring/construction input': 'Used to calculate or create this measure',
    'selected raw output': 'This variable is the measure',
    'routing/eligibility support': 'Helps determine which responses apply',
    'verification support': 'Used to check the measure',
    'represented source/counterpart': 'Similar or corresponding item shown for comparison',
    'related substitute': 'Related item representing a different measure',
  });

  function relationshipLabel(role) {
    return String(role || '').split('; ').map(part => RELATIONSHIP_LABELS[part] || part).join('; ');
  }

  function outputLabel(value) {
    return ({ RAND: 'RAND-prepared measures', raw: 'Original survey responses', 'project-derived': 'Project-derived measures', 'Harmonized HRS': 'Harmonized HRS-prepared measures' })[value] || value;
  }

  function formLabel(value) {
    return ({
      'direct-categorical': 'Categorical measures used as supplied',
      'direct-numerical': 'Numerical measures used as supplied',
      'composite-categorical': 'Derived categorical measures',
      'composite-numerical': 'Derived numerical measures',
      'single-item': 'Single-item measures',
      'derived-categorical': 'Derived categorical measures',
      'derived-numerical': 'Derived numerical measures',
      'categorical-direct': 'Categorical measure used directly',
      'survey-answer': 'Survey answer',
      'regrouped-answers': 'Answers regrouped',
      'combined-answers': 'Several answers combined',
      'calculated-measurement': 'Calculated measurement',
      'RAND item or recode': 'RAND survey item or recoded value',
      'RAND scale or summary': 'RAND scale or summary value',
      'calculated quantity': 'Calculated quantity',
      'categorical recode': 'Recoded answer categories',
      'project composite or summary': 'Combined or summarized for this project',
      'single item': 'Single survey item',
    })[value] || value;
  }

  function availabilityLabel(value) {
    return ({ PRESENT: 'Present in the prepared data', MISSING_COLUMN: 'Not found in the prepared data', NOT_IN_PREPARED_DATA: 'To be calculated later', NOT_CHECKED: 'Not checked' })[value] || value || 'Not checked';
  }

  function featureCollectionCode(collection) {
    return collection === 'Leave-Behind' ? 'LB' : collection;
  }

  const categoryLabel = value => ({represented:'Represented in planned measures',checking:'Used only for checking or interpretation','not-selected':'Not selected for planned measures'})[value] || value;
  const representedRows = origin => F.rawFields.filter(row => F.originalSources.find(source => source.id === row.id)?.analysisCategory === 'represented' && (!origin || row.origin === origin));
  function currentRows(state) {
    if (state.finalStep === 'sources') return F.originalSources.filter(row => row.origin === state.finalOrigin);
    if (state.finalStep === 'raw') return representedRows(state.finalOrigin);
    return F.features.filter(row => state.finalCollection === 'All' || row.collection === featureCollectionCode(state.finalCollection));
  }

  function valueForOrigin(collection, step) {
    const counts = F.counts;
    if (step === 'sources') return collection === 'Core' ? counts.originalCore : counts.originalLB;
    if (step === 'raw') return representedRows(collection).length;
    return collection === 'All' ? counts.featureEntryUnion : collection === 'Core' ? counts.featureCoreEntries : counts.featureLBEntries;
  }

  // Official HRS documents for the 2014 survey questions.
  function officialSurveyLinks(row) {
    const link = (url, label) => `<a class="decision-source-link" href="${url}" target="_blank" rel="noopener">${esc(label)}</a>`;
    return row.origin === 'Leave-Behind'
      ? `${link('https://hrs.isr.umich.edu/sites/default/files/meta/2014/core/codebook/h14_00.html', 'HRS 2014 codebook, Section LB')} · ${link('https://hrs.isr.umich.edu/sites/default/files/biblio/HRS%202006-2022%20SAQ%20User%20Guide_0.pdf', 'HRS Leave-Behind questionnaire guide (PDF)')}`
      : link('https://hrs.isr.umich.edu/sites/default/files/meta/2014/core/codebook/h14_00.html', `HRS 2014 codebook, ${row.group.split(' — ')[0]}`);
  }

  function sourceLinks() { return ''; }

  function sourceRecordLink(reference, label) {
    if (!/^https:\/\//i.test(reference?.path || '')) return '';
    return `<a href="${esc(reference.path)}" target="_blank" rel="noopener">${esc(label)}</a>`;
  }

  function pathReferenceLink(pathValue, label) {
    if (!pathValue) return '';
    const match = String(pathValue).match(/^(.*):(\d+)$/);
    return sourceRecordLink({ path: match ? match[1] : pathValue, line: match ? Number(match[2]) : null }, label);
  }

  function cards() {
    const c=F.counts;
    return `<div class="final-counts">
      <button class="final-count-card" data-final-step="sources"><strong>${number(c.originalUnion)}</strong><span>Survey sources mapped</span><small>${c.originalCore} Core · 375 Leave-Behind</small></button>
      <button class="final-count-card" data-final-step="raw"><strong>${number(c.represented)}</strong><span>Represented in planned measures</span><small>${c.represented-c.middleLB} Core · ${c.middleLB} Leave-Behind</small></button>
      <button class="final-count-card" data-final-step="features"><strong>${number(c.featureEntryUnion)}</strong><span>Measures planned for analysis</span><small>${c.featureCoreEntries} Core entries · ${c.featureLBEntries} Leave-Behind entries</small></button>
    </div><p class="additional-note">${c.represented} represented + <button class="variable-button" data-final-category="checking">${F.counts.checking} checking-only</button> + <button class="variable-button" data-final-exclusions>${F.counts.notSelected} not selected — view reasons</button> = ${c.originalUnion} mapped sources. There are ${c.featureEntryUnion} distinct provisional measures: ${c.featureCoreEntries} Core and ${c.featureLBEntries} Leave behind. Life satisfaction is listed only in the Leave behind section. OLB001A was removed by the PI on 3 October 2026.</p>`;
  }

  function stepButtons(state) {
    const labels = [
      ['sources', 'Survey sources mapped'],
      ['raw', 'Represented in planned measures'],
      ['features', 'Measures planned for analysis'],
    ];
    return `<nav class="final-step-tabs" aria-label="Measure and source-variable lists">${labels.map(([key, label]) => `<button data-final-step="${key}" class="${state.finalStep === key ? 'active' : ''}" aria-pressed="${state.finalStep === key}"><span>${label.split(' · ')[0]}</span><strong>${key==='sources'?F.counts.originalUnion:key==='raw'?F.counts.represented:F.features.length}</strong></button>`).join('')}</nav><p class="inventory-accounting">${F.counts.represented} represented + <button class="variable-button" data-final-category="checking">${F.counts.checking} checking-only</button> + <button class="variable-button" data-final-exclusions>${F.counts.notSelected} not selected — view reasons</button> = ${F.counts.originalUnion} mapped survey sources.</p>`;
  }

  function collectionTabs(state, step) {
    const selectionKey = step === 'features' ? 'finalCollection' : 'finalOrigin';
    const selection = state[selectionKey];
    return `<div class="collection-tabs" aria-label="${step==='features'?'Measure collection':'Survey section'}">${(step==='features'?['All',...ORIGINS]:ORIGINS).map(origin => `<button data-final-origin="${origin}" class="${selection === origin ? 'active' : ''}" aria-pressed="${selection === origin}">${origin === 'All' ? 'All measures' : origin === 'Core' ? 'Core' : 'Leave-Behind'} · ${number(valueForOrigin(origin, step))}</button>`).join('')}</div>`;
  }

  function stablePetalSvg(state, rows, step) {
    const collection = state.finalOrigin;
    const baseGroups = F.groups.original[collection] || [];
    const rawGroups = baseGroups.map(group => ({...group,count:rows.filter(row=>row.group===group.name).length})).filter(group=>group.count);
    const groupSource = step === 'sources' ? baseGroups : rawGroups;
    const maxCount = Math.max(1, ...baseGroups.map(group => group.count), ...rawGroups.map(group => group.count));
    const marks = groupSource.map((group, index) => {
      const angle = 360 * index / groupSource.length;
      const size = Math.sqrt(group.count / maxCount) * 1.4;
      return `<g class="petal ${state.finalGroup === group.name ? 'selected' : ''}" role="button" tabindex="0" data-final-group="${esc(group.name)}" aria-label="${esc(group.name)}, ${group.count} variables" transform="translate(250 250) rotate(${angle})"><title>${esc(group.name)} · ${group.count} variables</title><path d="M0 -74 C-44 -99 -51 -166 0 -200 C51 -166 44 -99 0 -74Z" transform="translate(0 ${74 * (size - 1)}) scale(${size})" fill="${COLORS[index % COLORS.length]}" stroke="#718298" stroke-width="1"/><text x="0" y="-${90 + 68 * size}" text-anchor="middle" font-size="13" font-weight="800" transform="rotate(${-angle},0,-${90 + 68 * size})">${index + 1}</text></g>`;
    }).join('');
    return `<div class="flower-layout final-flower-layout"><div><svg class="flower-svg" viewBox="0 0 500 500" role="group" aria-label="${esc(collection)} ${step === 'raw' ? 'variables represented in planned measures' : 'survey variables reviewed'} groups">${marks}<g role="button" tabindex="0" data-final-group="" aria-label="Show all ${number(rows.length)} variables"><circle cx="250" cy="250" r="70" fill="#17223b"/><text x="250" y="232" text-anchor="middle" fill="white" font-size="14">${collection === 'Core' ? 'CORE' : 'LB'}</text><text x="250" y="269" text-anchor="middle" fill="white" font-size="29">${number(rows.length)}</text><text x="250" y="291" text-anchor="middle" fill="white" font-size="10">VARIABLES</text></g></svg></div><div class="flower-groups">${groupSource.map((group, index) => `<button class="group-button ${state.finalGroup === group.name ? 'selected' : ''}" data-final-group="${esc(group.name)}" aria-pressed="${state.finalGroup === group.name}"><span class="group-name">${index + 1}. ${esc(group.name)}</span><span class="group-count">${number(group.count)}</span></button>`).join('')}</div></div><p class="mode-note">Each petal represents a topic. Petal size shows how many variables are in that topic. The same size scale is used for both variable lists. Searching or filtering does not change petal size.</p>`;
  }

  function sankey() {
    return `<div class="branch-shortcuts"><button class="branch-button" data-final-category="mapped">${F.counts.represented} represented in planned measures</button><button class="branch-button" data-final-category="checking">3 used only for checking or interpretation</button><button class="branch-button" data-final-exclusions>${F.counts.notSelected} not selected for planned measures</button></div><p class="mode-note">These are survey-variable counts, not measure counts. Responses may be retained individually, represented by RAND, or combined into one measure. Checking-only variables are not separate measures or calculation inputs. Each variable appears in exactly one summary category. The list below shows the chosen collection: Core has 37 not-selected variables; Leave-Behind has ten.</p>`;
  }

  function sourceGroupBreakdown(state) {
    const origin=state.finalOrigin, groups=F.groups.original[origin]||[], records=F.originalSources.filter(row=>row.origin===origin);
    const columns=[['represented','mapped'],['checking','checking'],['not-selected','outside']];
    const rows=groups.map(group=>{
      const variables=records.filter(row=>row.group===group.name);
      return `<tr><th scope="row"><button class="variable-button" data-final-group="${esc(group.name)}">${esc(group.name)}</button></th><td>${number(variables.length)}</td>${columns.map(([category,branch])=>`<td><button class="branch-count" data-final-flow-group="${esc(group.name)}" data-final-flow-branch="${branch}">${number(variables.filter(row=>row.analysisCategory===category).length)}</button></td>`).join('')}</tr>`;
    }).join('');
    return `<section class="source-group-breakdown"><h2>Survey sources mapped by topic</h2><p class="subtle">Topics organize questions for browsing; sharing a topic does not mean combining the questions into a score. Select a count to see its variables and decisions.</p><div class="table-wrap"><table><thead><tr><th>${sectionTopic(state.finalOrigin)}</th><th>Survey sources mapped</th><th>Represented in planned measures</th><th>Used only for checking or interpretation</th><th>Not selected for planned measures</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
  }

  function sourceView(state) {
    let rows = currentRows(state);
    if (state.finalGroup) rows = rows.filter(row => row.group === state.finalGroup);
    rows = applySearch(rows, state, 'source');
    const list = listPanel(rows, state, 'source');
    const selected = F.originalSources.find(row => row.id === state.finalId);
    return `${collectionTabs(state, 'sources')}<p class="subtle">The mapping includes eight additional documented beneficiary-answer fields; their availability and earlier audit status have not been checked. Core contains interview responses and measurements; the leave behind section is self-completed. Questions are grouped by topic for browsing. Questions in the same group are not necessarily combined into one measure.</p>${stablePetalSvg(state, F.originalSources.filter(row => row.origin === state.finalOrigin), 'sources')}<details class="topic-count-details"><summary>View counts and decisions by topic</summary>${sourceGroupBreakdown(state)}</details>${list}${selected ? sourceDisposition(selected) : ''}`;
  }

  function rawView(state) {
    let rows = currentRows(state);
    if (state.finalGroup) rows = rows.filter(row => row.group === state.finalGroup);
    rows = applySearch(rows, state, 'raw');
    const selected = F.rawFields.find(row => row.id === state.finalId);
    return `${collectionTabs(state, 'raw')}<p class="subtle">This list shows ${F.counts.represented} survey variables represented in the planned measures: ${F.counts.represented-F.counts.middleLB} Core and ${F.counts.middleLB} Leave-Behind. These include individual responses, RAND representations, and combined-measure inputs. The three checking-only variables are listed separately in Survey sources mapped.</p>${stablePetalSvg(state, representedRows(state.finalOrigin), 'raw')}${listPanel(rows, state, 'raw')}${selected ? rawDetail(selected) : ''}`;
  }

  function applySearch(rows, state, type) {
    const query = presentationText(state.finalSearch || '').toLowerCase().trim();
    if (!query) return rows;
    return rows.filter(row => {
      if (type === 'feature') {
        const reason = row.scientificRationale;
        const papers = (reason?.publicationKeys || []).map(key => F.publications[key]).filter(Boolean).map(paper => `${paper.citation} ${paper.title} ${paper.doi}`).join(' ');
        const related = `${row.entryId} ${row.label} ${readerIdentity(row).name} ${row.slot} ${row.outputColumn || ''} ${row.randOutput || ''} ${(row.randInputs || []).join(' ')} ${(row.harmonizedInputs || []).map(input => input.id).join(' ')} ${(row.rawReferences || []).map(ref => ref.id).join(' ')} ${reason?.why || ''} ${(reason?.basis || []).join(' ')} ${papers}`;
        return presentationText(related).toLowerCase().includes(query);
      }
      const relatedFeatures = (row.linkedEntryIds || []).map(id => F.features.find(feature => feature.entryId === id)?.label || '').join(' ');
      const randNames = (row.linkedEntryIds || []).map(id => F.features.find(feature => feature.entryId === id)).filter(Boolean).flatMap(feature => [feature.randOutput || '', ...(feature.randInputs || []), feature.outputColumn || '', feature.entryId]);
      return presentationText(`${row.id} ${row.label} ${row.group} ${row.roles?.join(' ')} ${row.decisionExplanation?.why || ''} ${row.reason || ''} ${relatedFeatures} ${randNames.join(' ')}`).toLowerCase().includes(query);
    });
  }

  function listPanel(rows, state, type) {
    state = { ...state, finalFilterForm: legacyMethodAliases[state.finalFilterForm] || state.finalFilterForm };
    const isFeature = type === 'feature';
    const records = isFeature ? state.finalCollection : state.finalOrigin;
    const total = valueForOrigin(records, isFeature ? 'features' : state.finalStep);
    const exclusions = type === 'source' && ['outside','checking'].includes(state.finalFilterMapping);
    const header = isFeature ? ['Measure number', 'Measure name', 'Where it comes from', 'How the measure is made'] : ['Variable name', 'Meaning', 'Topic', 'Decision'];
    if (exclusions) header.push('Reason');
    const sortValues = isFeature ? ['entryId', 'label', 'outputType'] : ['id', 'label', 'group'];
    const groupNames = [...new Set(rows.map(row => row.group))].sort();
    const methodRows = F.features.filter(row => records === 'All' || row.collection === featureCollectionCode(records));
    const methodOrder = ['direct-categorical', 'direct-numerical', 'composite-categorical', 'composite-numerical'];
    const methods = methodOrder.filter(value => methodRows.some(row => row.displayMethod === value));
    const legacyFilterLabels = { 'single-item': 'Earlier filter: Single-item measures', 'derived-categorical': 'Earlier filter: Derived categorical measures', 'derived-numerical': 'Earlier filter: Derived numerical measures' };
    const legacyFilterOption = legacyFilterLabels[state.finalFilterForm] && !methods.includes(state.finalFilterForm)
      ? `<option value="${esc(state.finalFilterForm)}" selected>${esc(legacyFilterLabels[state.finalFilterForm])}</option>`
      : '';
    const featureControls = isFeature ? `<label>Where the measure comes from<select data-final-filter="output"><option value="">All sources</option>${['raw', 'RAND', 'project-derived', 'Harmonized HRS'].map(value => `<option value="${value}" ${state.finalFilterOutput === value ? 'selected' : ''}>${esc(outputLabel(value))}</option>`).join('')}</select></label><label>How the measure is made<select data-final-filter="form"><option value="" ${state.finalFilterForm ? '' : 'selected'}>All methods</option>${legacyFilterOption}${methods.map(value => `<option value="${value}" ${state.finalFilterForm === value ? 'selected' : ''}>${esc(formLabel(value))}</option>`).join('')}</select></label><label>Instructions or limitations<select data-final-filter="caveat"><option value="">All measures</option><option value="yes" ${state.finalFilterCaveat === 'yes' ? 'selected' : ''}>Has recorded instructions or limitations</option><option value="no" ${state.finalFilterCaveat === 'no' ? 'selected' : ''}>No instructions or limitations recorded</option></select></label>` : `<label>Topic<select data-final-filter="group"><option value="">All topics</option>${groupNames.map(name => `<option value="${esc(name)}" ${state.finalFilterGroup === name || state.finalGroup === name ? 'selected' : ''}>${esc(name)}</option>`).join('')}</select></label>${type === 'source' ? `<label>Review decision<select data-final-filter="mapping"><option value="">All mapped sources</option><option value="mapped" ${state.finalFilterMapping === 'mapped' ? 'selected' : ''}>Represented in planned measures</option><option value="checking" ${state.finalFilterMapping === 'checking' ? 'selected' : ''}>Used only for checking or interpretation</option><option value="outside" ${state.finalFilterMapping === 'outside' ? 'selected' : ''}>Not selected for planned measures</option></select></label>` : `<label>Available in the prepared data?<select data-final-filter="availability"><option value="">All variables</option><option value="PRESENT" ${state.finalFilterAvailability === 'PRESENT' ? 'selected' : ''}>Yes</option><option value="MISSING_COLUMN" ${state.finalFilterAvailability === 'MISSING_COLUMN' ? 'selected' : ''}>No</option></select></label>`}`;
    const sortControls = `<div class="final-filters"><label>Search variable or measure names<input type="search" data-final-search value="${esc(state.finalSearch)}" placeholder="Search names or descriptions…"></label>${featureControls}<label>Sort by<select data-final-filter="sort">${sortValues.map(value => `<option value="${value}" ${state.finalSort === value ? 'selected' : ''}>${value === 'entryId' ? 'Measure number' : value === 'outputType' ? 'Data source' : value === 'label' ? (isFeature ? 'Measure name, A–Z' : 'Meaning, A–Z') : value === 'group' ? 'Topic, A–Z' : 'Variable name'}</option>`).join('')}</select></label><button type="button" class="plain-button" data-final-reset>Clear filters</button></div>`;
    let filtered = rows;
    if (isFeature) {
      if (state.finalFilterOutput) filtered = filtered.filter(row => row.outputType === state.finalFilterOutput);
      if (state.finalFilterForm) filtered = filtered.filter(row => methods.includes(state.finalFilterForm)
        ? row.displayMethod === state.finalFilterForm
        : row.legacyDisplayMethod === state.finalFilterForm);
      if (state.finalFilterCaveat) filtered = filtered.filter(row => {
        const hasLimit = Boolean(row.caveat || row.scientificRationale?.limits.length);
        return state.finalFilterCaveat === 'yes' ? hasLimit : !hasLimit;
      });
    } else {
      if (state.finalFilterGroup) filtered = filtered.filter(row => row.group === state.finalFilterGroup);
      if (type === 'raw' && state.finalFilterAvailability) filtered = filtered.filter(row => row.availability === state.finalFilterAvailability);
      if (type === 'source' && state.finalFilterMapping) filtered = filtered.filter(row => row.analysisCategory === ({mapped:'represented',checking:'checking',outside:'not-selected'}[state.finalFilterMapping]));
    }
    const sortKey = sortValues.includes(state.finalSort) ? state.finalSort : sortValues[0];
    const sortValue = row => isFeature && sortKey === 'label' ? readerIdentity(row).name : row[sortKey] || row.id || '';
    filtered = filtered.slice().sort((a, b) => String(sortValue(a)).localeCompare(String(sortValue(b)), undefined, { numeric: true, sensitivity: 'base' }));
    const searched = applySearch(filtered, state, type);
    const finalPageCount = Math.max(1, Math.ceil(searched.length / PAGE_SIZE));
    const finalPage = Math.min(Math.max(1, Number(state.finalPage) || 1), finalPageCount);
    const pageRows = searched.slice((finalPage - 1) * PAGE_SIZE, finalPage * PAGE_SIZE);
    const recordButton = row => isFeature
      ? `<button class="variable-button" data-final-entry="${esc(row.entryId)}">${esc(row.entryId)}</button>`
      : `<button class="variable-button" ${type === 'source' ? 'data-final-source' : 'data-final-raw'}="${esc(row.id)}">${esc(row.id)}</button>`;
    const rowsHtml = pageRows.length ? pageRows.map(row => `<tr class="${state.finalEntry===row.entryId||state.finalId===row.id?'selected':''}"><td>${recordButton(row)}</td><td>${isFeature ? `<button class="variable-button measure-name-button" data-final-entry="${esc(row.entryId)}">${esc(readerIdentity(row).name)} (${esc(readerIdentity(row).variable)})</button>` : esc(row.label)}</td><td>${isFeature ? esc(outputLabel(row.outputType)) : esc(row.group)}</td><td>${isFeature ? esc(formLabel(row.displayMethod)) : esc(type === 'source' ? categoryLabel(row.analysisCategory) : availabilityLabel(row.availability))}</td>${exclusions ? `<td>${esc(row.reason)}</td>` : ''}</tr>`).join('') : `<tr><td colspan="${header.length}" class="empty">No ${isFeature ? 'measures' : 'variables'} match these filters.</td></tr>`;
    const title = isFeature ? `${records} entries in the measure list` : exclusions ? 'Variables not selected for planned measures — reasons' : `${records} ${type === 'source' ? 'survey variables reviewed' : 'variables represented in planned measures'}`;
    return `<section class="inventory final-inventory"><div class="final-list-head"><div><h2>${title}</h2><p class="subtle">${number(searched.length)} shown / ${number(total)} in this group</p>${exclusions ? '<p class="subtle">Each row shows the documented decision. This includes explicit exclusions, alternatives set aside, and details not represented separately.</p>' : ''}</div></div>${sortControls}<div class="table-wrap"><table><thead><tr>${header.map(text => `<th scope="col">${esc(text)}</th>`).join('')}</tr></thead><tbody>${rowsHtml}</tbody></table></div><div class="pager"><button data-final-page="${finalPage - 1}" ${finalPage <= 1 ? 'disabled' : ''}>Previous</button><span>Page ${finalPage} of ${finalPageCount} · 50 rows per page</span><button data-final-page="${finalPage + 1}" ${finalPage >= finalPageCount ? 'disabled' : ''}>Next</button></div></section>`;
  }

  function sourceDisposition(row) {
    const entries = row.linkedEntryIds.map(id => F.features.find(feature => feature.entryId === id)).filter(Boolean);
    const evidence = [pathReferenceLink(row.sourceRef, 'Survey documentation'), pathReferenceLink(row.crosswalkRef, 'Variable matching documentation'), sourceRecordLink(row.reference, 'Decision record')].filter(Boolean).join(' · ');
    return `<section class="detail-wrap final-detail"><div class="toolbar"><h2>${esc(row.id)} · ${esc(row.label)}</h2><button data-final-clear-selection>Close detail</button></div>${sourceReason(row)}<div class="detail-grid">${detailItem('Where it comes from / topic', esc(`${row.origin} · ${row.group}`))}${detailItem('What this variable contributes', esc(row.relationshipRoles.length ? row.relationshipRoles.map(relationshipLabel).join('; ') : 'No planned measure represents this variable'))}${detailItem('Decision and reason', esc(`${categoryLabel(row.analysisCategory)}. ${row.disposition}. ${row.reason}`))}${detailItem('Decision for planned measures', esc(categoryLabel(row.analysisCategory)))}${detailItem('Measures that use or reference this variable', entries.length ? entries.map(feature => `<button class="variable-button" data-final-entry="${esc(feature.entryId)}">${esc(feature.entryId)} · ${esc(feature.label)}</button>`).join('<br>') : 'No measure currently uses or references this variable.')}</div>${measureWhy(entries)}<p>Official survey documentation: ${officialSurveyLinks(row)}</p></section>`;
  }

  function rawDetail(row) {
    if (!row) return '';
    const featureList = row.linkedEntryIds.map(id => F.features.find(feature => feature.entryId === id)).filter(Boolean);
    const evidence = [pathReferenceLink(row.sourceRef, 'Survey documentation'), pathReferenceLink(row.crosswalkRef, 'Variable matching documentation'), pathReferenceLink(row.guideRef, 'Leave behind section instructions'), row.reference ? sourceRecordLink(row.reference, 'Measure documentation') : ''].filter(Boolean).join(' · ');
    return `<section class="detail-wrap final-detail"><div class="toolbar"><h2>${esc(row.id)} · ${esc(row.label)}</h2><button data-final-clear-selection>Close detail</button></div><div class="detail-grid">${detailItem('Where it comes from / topic', esc(`${row.origin} · ${row.group}`))}${detailItem('In the prepared data', esc(`${availabilityLabel(row.availability)}${row.datasetName ? ` · ${row.datasetName}` : ''}`))}${detailItem('What this variable contributes', esc(row.roles.map(relationshipLabel).join('; ')))}<div class="detail-item full"><div class="detail-key">Measures that use or reference this variable</div><div class="detail-value">${featureList.map(feature => `<p><button class="variable-button" data-final-entry="${esc(feature.entryId)}">${esc(feature.entryId)} · ${esc(feature.label)}</button><span class="chip">${esc(relationshipLabel(feature.rawReferences.find(ref => ref.id === row.id)?.role || 'documented relationship'))}</span></p>`).join('') || 'No measure currently uses or references this variable.'}</div></div></div>${measureWhy(featureList)}<p>Official survey documentation: ${officialSurveyLinks(row)}</p></section>`;
  }

  function detailItem(key, value) {
    return `<div class="detail-item"><div class="detail-key">${esc(key)}</div><div class="detail-value">${value}</div></div>`;
  }

  function scientificDetail(feature) {
    if (feature.latestEvidence) {
      const evidence = feature.latestEvidence;
      const projectRule = feature.entryId === 'core:010'
        ? 'For this study, the 2014 measure is Yes if either answer indicates Alzheimer’s or dementia. It is No only if both answers clearly indicate No; otherwise, it is missing.'
        : evidence.projectRule;
      const publicationUrls = new Set((feature.scientificRationale?.publicationKeys || []).map(key => F.publications[key]?.doiUrl).filter(Boolean));
      const links = evidence.links.filter(link => !publicationUrls.has(link.url)).map(link => /^https:\/\//.test(link.url)
        ? `<a href="${esc(link.url)}" target="_blank" rel="noopener">${esc(link.label)}</a>`
        : sourceRecordLink({ path: decodeURIComponent(link.url.replace(/^(\.\.\/)+/, '')) }, link.label)).filter(Boolean).join(' · ');
      const publications = publicationCards(feature);
      return `<section class="scientific-rationale"><h3>Why this measure was chosen</h3><h4>What the source specifies</h4><p>${esc(evidence.sourceRule)}</p><h4>Rules used for this study</h4><p>${esc(projectRule)}</p>${publications ? `<h4>Related publications</h4>${publications}` : ''}${links ? `<p>${links}</p>` : ''}</section>`;
    }
    const reason = feature.scientificRationale;
    if (!reason) return '<p class="warning">Scientific explanation not supplied. Consult the decision record; do not infer approval from the inventory count.</p>';
    const papers = reason.publicationKeys.map(key => F.publications[key]).filter(Boolean);
    const paymentConstruction = reason.constructionExplanation ? `<div class="rationale-tradeoff"><h4>How this measure was constructed</h4><p>${esc(reason.constructionExplanation)}</p></div>` : '';
    const limits = reason.limits.length ? `<div class="rationale-limits"><h4>What remains uncertain or needs attention</h4><ul>${reason.limits.map(limit => `<li>${esc(limit)}</li>`).join('')}</ul></div>` : '';
    const comparisons = reason.sourceComparisons.length ? `<details class="rationale-sources"><summary>How the original question compares with the selected RAND measure</summary>${reason.sourceComparisons.map(row => `<p><strong>${esc(row.id)}:</strong> ${esc(row.meaning)}</p>`).join('')}<p class="subtle">Item-matching notes do not override the current PI construction or its stated limitations.</p></details>` : '';
    return `<section class="scientific-rationale" aria-label="Scientific rationale"><h3>Why this measure was chosen</h3><div class="rationale-basis">${reason.basis.map(basis => `<span class="chip">${esc(basis)}</span>`).join('')}</div><p class="rationale-why">${esc(reason.why)}</p><div class="rationale-tradeoff"><h4>${paymentConstruction ? 'What the measure captures' : 'What is retained or lost'}</h4><p>${esc(reason.informationLost)}</p></div>${reason.status.includes('pending')?`<p class="rationale-status"><strong>Detailed decision:</strong> ${esc(reason.status)}</p>`:''}${paymentConstruction}${limits}${comparisons}</section>`;
  }
  function publicationCards(feature) {
    const papers = (feature.scientificRationale?.publicationKeys || []).map(key => F.publications[key]).filter(Boolean);
    if (!papers.length) return '';
    return `<div class="rationale-publications">${papers.map(paper => `<article class="publication-card"><p class="publication-citation">${esc(paper.citation)}</p><p>${esc(paper.title)}</p><p class="doi-line"><a href="${esc(paper.doiUrl)}" target="_blank" rel="noopener">DOI: ${esc(paper.doi)}</a></p><p><strong>What it supports:</strong> ${esc(paper.support)}.</p><p>${esc(paper.limits)}</p></article>`).join('')}</div>`;
  }
  function publicationDetail(feature){
    if (feature.latestEvidence) return '';
    const publications = publicationCards(feature);
    if (!publications) return '';
    return `<section class="publication-evidence"><h3>Publication evidence: how it relates to this measure</h3>${publications}</section>`;
  }

  function measureItems(items, heading) {
    if (!items.length) return '';
    const documents = readerDocuments({ measureExplanation: { items } });
    const sourceCaption = documents.map(doc => `<span data-verbatim="true">${esc(doc.title + (doc.locator ? ` — ${doc.locator}` : ''))}</span>`).join('; ');
    const rows=items.map(item=>{
      const responses=item.responses.length ? `<ul class="response-values">${item.responses.map(value=>`<li><code>${esc(value.value)}</code> = <span data-verbatim="true">${esc(value.meaning)}</span></li>`).join('')}</ul>` : '';
      const variable = item.documentationOnly ? `<code>${esc(item.id)}</code>` : `<button class="variable-button" data-final-raw="${esc(item.id)}">${esc(item.id)}</button>`;
      return `<tr data-measure-item="${esc(item.id)}"><th scope="row" data-label="Survey variable">${variable}<small><span data-verbatim="true">${esc(item.label)}</span></small></th><td data-label="Survey question"><span data-verbatim="true">${esc(item.wording)}</span></td><td data-label="Answer codes and meanings">${item.numericMeaning ? `<p>${esc(item.numericMeaning)}</p>` : ''}${responses}${item.responseNote ? `<p class="subtle">${esc(item.responseNote)}</p>` : ''}</td><td data-label="How we use the answer">${esc(item.operationalization)}</td></tr>`;
    }).join('');
    return `<section class="measure-item-section"><h3>${esc(heading)}</h3><p class="subtle">Original question wording and answer labels: ${sourceCaption}.</p><div class="measure-item-table"><table><thead><tr><th scope="col">Survey variable</th><th scope="col">Survey question</th><th scope="col">Answer codes and meanings</th><th scope="col">How we use the answer</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
  }

  function sourceReason(row) {
    const reason = row?.decisionExplanation;
    if (!reason || (row.analysisCategory === 'represented' && !row.additionalInput)) return '';
    return `<section class="scientific-rationale source-rationale"><h3>Why this variable is not an independent planned measure</h3><span class="chip">${esc(reason.basis)}</span><p>${esc(reason.why)}</p>${reason.limits.length ? `<ul>${reason.limits.map(limit => `<li>${esc(limit)}</li>`).join('')}</ul>` : ''}</section>`;
  }

  function measureWhy(features, attribute = 'data-final-entry') {
    if (!features.length) return '';
    return `<section class="measure-rationale-links"><h3>Why the related measures were chosen</h3><p class="subtle">Open a measure for its scientific rationale, what is summarized or omitted, supporting publications and calculation rules.</p>${features.map(feature => `<article><button class="variable-button" ${attribute}="${esc(feature.entryId)}">${esc(feature.entryId)} · ${esc(feature.label)} — read the rationale</button><p>${esc(feature.scientificRationale?.why || 'See the decision record.')}</p></article>`).join('')}</section>`;
  }

  function measureComposition(state) {
    const total = F.features.length;
    const categories = ['raw', 'RAND', 'project-derived', 'Harmonized HRS'].map(key => ({ key, count: F.features.filter(row => row.outputType === key).length }));
    const button = row => {
      const percent = (100 * row.count / total).toFixed(1);
      return `<button type="button" class="composition-label source-${row.key.replace(/\s+/g,'-')}" data-measure-source="${row.key}" aria-pressed="${state.finalFilterOutput === row.key}" aria-label="Show ${row.count} ${esc(outputLabel(row.key))}, ${percent} percent of ${total} measures"><span class="composition-name">${esc(outputLabel(row.key))}</span><span class="composition-count">${row.count} <small>(${percent}%)</small></span></button>`;
    };
    let angle = -Math.PI / 2;
    const point = (a,r) => [160 + r*Math.cos(a),160 + r*Math.sin(a)];
    const slices = categories.map(row => {
      const sweep = 2*Math.PI*row.count/total, end = angle+sweep;
      const a=point(angle,136), b=point(end,136), label=point(angle+sweep/2,84);
      const path=`M160 160 L${a[0]} ${a[1]} A136 136 0 ${sweep>Math.PI?1:0} 1 ${b[0]} ${b[1]} Z`;
      angle=end;
      const percent=(100*row.count/total).toFixed(1);
      return `<g class="composition-slice source-${row.key.replace(/\s+/g,'-')}" role="button" tabindex="0" data-measure-source="${row.key}" data-slice-count="${row.count}" data-slice-angle="${sweep}" aria-pressed="${state.finalFilterOutput===row.key}" aria-label="Show ${row.count} ${esc(outputLabel(row.key))}, ${percent} percent of ${total} measures"><title>${esc(outputLabel(row.key))}: ${row.count} (${percent}%)</title><path d="${path}"/>${row.count/total>=.04?`<text x="${label[0]}" y="${label[1]}" text-anchor="middle" dominant-baseline="middle">${percent}%</text>`:''}</g>`;
    }).join('');
    return `<section class="measure-composition" aria-labelledby="composition-title"><div class="composition-heading"><h2 id="composition-title">How the planned measures are obtained</h2><button type="button" class="plain-button" data-measure-source="" aria-pressed="${!state.finalFilterOutput && state.finalCollection==='All'}">All measures</button></div><p class="subtle">${F.features.length} distinct planned measures · each counted once by how its final value is obtained.</p><div class="composition-layout"><svg class="composition-pie" viewBox="0 0 320 320" role="group" aria-label="Proportions of all ${F.features.length} planned measures">${slices}</svg><div class="composition-labels">${categories.map(button).join("")}</div><div class="composition-explanation"><p class="composition-note">Original responses may be recoded. RAND-prepared measures use a delivered RAND variable. Project-derived measures combine answers or calculate a new value, including calculations using RAND inputs. Harmonized HRS-prepared measures use supplied variables from Gateway Harmonized HRS, Version D.</p><p class="composition-instruction">Click a slice or category to browse its measures. Proportions always describe all ${F.features.length} measures.</p></div></div></section>`;
  }

  function featureView(state) {
    const collectionRows = F.features.filter(row => state.finalCollection==='All'||row.collection === featureCollectionCode(state.finalCollection));
    let rows = collectionRows;
    rows = applySearch(rows, state, 'feature');
    const selected = F.features.find(row => row.entryId === state.finalEntry);
    const graph = !selected && state.finalId ? dependencyMap(null, state.finalId) : '';
    return `${measureComposition(state)}${collectionTabs(state, 'features')}<p class="subtle">A measure is a value used to describe participants in the age analysis. Some measures use survey data prepared by RAND, and the codes may differ from the original questions. Select a measure to read its research basis, survey questions and calculation.</p>${listPanel(rows, state, 'feature')}${graph}${selected ? `<div id="selected-measure-detail">${featureDetail(selected)}</div>` : state.finalId ? rawDetail(F.rawFields.find(row => row.id === state.finalId)) : ''}`;
  }

  function scrollToSelectedMeasure() {
    const detail = document.getElementById('selected-measure-detail');
    if (!detail) return;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    detail.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    const heading = detail.querySelector('h2');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  }

  function collapsedMap(state) {
    const c = F.counts;
    return `<section class="dependency-card"><div class="card-head"><div><h2>Which survey variables are used for each measure?</h2><p class="subtle">Choose a measure to see its survey answers, calculation rules, and supporting information.</p></div></div><div class="collapsed-map"><div class="map-column"><h3>Survey variables represented in measures</h3><button data-final-used-origin="Core"><strong>${F.counts.represented-F.counts.middleLB}</strong><span>From core section</span></button><button data-final-used-origin="Leave-Behind"><strong>${F.counts.middleLB}</strong><span>From leave behind section</span></button></div><div class="map-arrow" aria-hidden="true">→</div><div class="map-column"><h3>Entries in the measure list</h3><button data-final-collection="Core"><strong>${F.counts.featureCoreEntries}</strong><span>Core section group</span></button><button data-final-collection="Leave-Behind"><strong>${F.counts.featureLBEntries}</strong><span>Leave behind section group</span></button></div></div><div class="edge-legend"><span><i class="edge-solid"></i>Used to calculate the measure or is the measure</span><span><i class="edge-dash"></i>Helps identify, check, or show a corresponding variable</span><span><i class="edge-dot"></i>Related, but a different measure</span></div></section>`;
  }

  function beneficiarySourceDetails(feature, disclosure = true) {
    const body = `<p><strong>Life-insurance ownership:</strong> OT011</p><p><strong>Named beneficiaries:</strong> OT017M1–OT017M9 (all nine answer positions)</p><p><strong>Relationship information:</strong></p><ul>${feature.supportingInputs.map(row => `<li>${esc(row.id)} — ${esc(row.label)}</li>`).join('')}</ul><p>These original answers and supporting fields are not additional model predictors.</p>`;
    return disclosure
      ? `<details class="beneficiary-sources"><summary>View source variables</summary>${body}</details>`
      : `<section class="reader-source-mapping"><h4>Source variables and relationship information</h4>${body}</section>`;
  }

  function beneficiaryGroupSwitch(feature) {
    const measures = F.features.filter(row => row.replacesEntryId === 'core:124');
    const names = ['Spouse or partner', 'Children', 'Grandchildren', 'Other relatives', 'Others'];
    return `<div class="beneficiary-switch"><span>View another beneficiary group:</span>${measures.map((row,index) => `<button data-final-entry="${esc(row.entryId)}" aria-pressed="${row.entryId === feature.entryId}">${names[index]}</button>`).join('')}</div>`;
  }

  function beneficiaryMap(feature) {
    const measures = F.features.filter(row => row.replacesEntryId === 'core:124');
    const names = ['Spouse or partner', 'Children', 'Grandchildren', 'Other relatives', 'Others'];
    const groups = [
      [['OT011'], 'Life-insurance ownership'],
      [['OT017M1–OT017M9'], 'Named beneficiaries: nine answer positions'],
      [['OPN + OPN_FAM + OPN_NFAM', 'OX061_MC + OX063_MC'], 'Person and relationship support fields'],
    ];
    const selectedName = names[measures.findIndex(row => row.entryId === feature.entryId)];
    const nodes = groups.map(([ids,note],index)=>`<text x="22" y="${55+index*80}" class="map-node-label">${ids.map((id,i)=>`<tspan x="22" dy="${i?18:0}">${esc(id)}</tspan>`).join('')}</text><text x="22" y="${75+index*80+(ids.length-1)*18}" class="map-node-sub">${esc(note)}</text>`).join('');
    const edges = groups.map((_,index)=>`<path class="dependency-edge support-edge" d="M330 ${55+index*80} C430 ${55+index*80}, 490 135, 580 135"/>`).join('');
    const extras = feature.replacesEntryId === 'core:124' ? ''
      : `<p>Each indicator shows whether that group was named as a beneficiary. More than one group can be named.</p>${beneficiaryGroupSwitch(feature)}${beneficiarySourceDetails(feature)}`;
    return `<section class="dependency-card expanded-map beneficiary-map"><div class="card-head"><div><h2>${esc(feature.entryId)} · survey information used by Harmonized HRS</h2><p class="subtle">Three source groups · one selected indicator. Harmonized HRS prepares the indicator; we use its supplied value directly.</p></div><button data-final-clear-selection class="plain-button">Close map</button></div><div class="map-scroll"><svg class="dependency-svg" viewBox="0 0 930 285" role="img" aria-label="Three survey information groups used by Harmonized HRS to prepare the selected beneficiary indicator"><text x="22" y="22" class="map-column-title">SURVEY INFORMATION</text><text x="600" y="22" class="map-column-title">PLANNED MEASURE</text>${edges}${nodes}<text x="600" y="129" class="map-feature-label">${esc(feature.entryId)} · ${esc(feature.plannedVariableName || feature.outputColumn.toLowerCase())}</text><text x="600" y="148" class="map-node-sub">Beneficiary: ${esc(selectedName.toLowerCase())}</text><text x="600" y="167" class="map-node-sub">Harmonized HRS · supplied indicator used directly</text></svg></div><div class="edge-legend"><span><i class="edge-dash"></i>Source information used by Harmonized HRS</span></div>${extras}</section>`;
  }

  function activityPositiveMap(feature) {
    const inputs = feature.activityInputs;
    const pain = feature.activityMeasureKind === 'pain';
    const countLabel = pain ? 'Seven' : 'Eight';
    const name = feature.plannedVariableName || feature.outputName;
    const nodes = inputs.map((input,index)=>{
      const rawIds = input.rawItems[0].slice(0,-1) + input.rawItems.map(id=>id.slice(-1)).join('/');
      const label = input.supplied ? `${input.id} (${rawIds})` : input.id;
      return `<text x="22" y="${55+index*48}" class="map-node-label"><title>${esc(input.rawItems.join(', '))}</title>${esc(label)}</text><text x="22" y="${71+index*48}" class="map-node-sub">${esc(input.label)}</text>`;
    }).join('');
    const edges = inputs.map((input,index)=>`<path class="dependency-edge solid-edge" d="M330 ${55+index*48} C430 ${55+index*48}, 490 215, 580 215"><title>${esc(input.label)} → ${esc(name)}</title></path>`).join('');
    return `<section class="dependency-card expanded-map activity-positive-map"><div class="card-head"><div><h2>${esc(feature.entryId)} · activity scores used in this measure</h2><p class="subtle">Eight activity inputs · one planned measure. Average across activities the respondent reported doing.</p></div><button data-final-clear-selection class="plain-button">Close map</button></div><div class="map-scroll"><svg class="dependency-svg" viewBox="0 0 930 455" role="img" aria-label="Eight activity inputs contribute to one positive-feelings measure"><text x="22" y="22" class="map-column-title">ACTIVITY INPUTS</text><text x="600" y="22" class="map-column-title">PLANNED MEASURE</text>${edges}${nodes}<text x="600" y="209" class="map-feature-label">${esc(feature.entryId)} · ${esc(name)}</text><text x="600" y="228" class="map-node-sub">Positive feelings during yesterday’s activities</text><text x="600" y="247" class="map-node-sub">Project-derived · equal-weight average, 0–6</text></svg></div><div class="edge-legend"><span><i class="edge-solid"></i>Activity score used to calculate the measure</span></div><details><summary>View activity participation and original questions</summary><table><thead><tr><th>Activity</th><th>Participation question</th><th>Original feeling questions</th></tr></thead><tbody>${inputs.map(input=>`<tr><td>${esc(input.label)}</td><td>${esc(input.participation)}</td><td>${esc(input.rawItems.join(', '))}</td></tr>`).join('')}</tbody></table><p>The seven Harmonized scores and errands mean are inputs, not additional selected measures. Exact question wording and response values appear below.</p></details></section>`;
  }

  function activityNegativeMap(feature) {
    const inputs = feature.activityInputs;
    const pain = feature.activityMeasureKind === 'pain';
    const countLabel = pain ? 'Seven' : 'Eight';
    const name = feature.plannedVariableName || feature.outputName;
    const nodes = inputs.map((input,index)=>{
      const rawIds = input.rawItems[0].slice(0,-1) + input.rawItems.map(id=>id.slice(-1)).join('/');
      const label = input.supplied ? `${input.id} (${rawIds})` : input.id;
      return `<text x="22" y="${55+index*48}" class="map-node-label"><title>${esc(input.rawItems.join(', '))}</title>${esc(label)}</text><text x="22" y="${71+index*48}" class="map-node-sub">${esc(input.label)}</text>`;
    }).join('');
    const edges = inputs.map((input,index)=>`<path class="dependency-edge solid-edge" d="M330 ${55+index*48} C430 ${55+index*48}, 490 215, 580 215"><title>${esc(input.label)} → ${esc(name)}</title></path>`).join('');
    return `<section class="dependency-card expanded-map activity-negative-map"><div class="card-head"><div><h2>${esc(feature.entryId)} · activity scores used in this measure</h2><p class="subtle">${countLabel} activity inputs · one planned measure. Include every activity reported as performed and require a score for each.</p></div><button data-final-clear-selection class="plain-button">Close map</button></div><div class="map-scroll"><svg class="dependency-svg" viewBox="0 0 930 455" role="img" aria-label="${countLabel} activity scores contribute equally to one measure; every activity reported as performed must have a score"><text x="22" y="22" class="map-column-title">ACTIVITY INPUTS</text><text x="600" y="22" class="map-column-title">PLANNED MEASURE</text>${edges}${nodes}<text x="600" y="209" class="map-feature-label">${esc(feature.entryId)} · ${esc(name)}</text><text x="600" y="228" class="map-node-sub">${esc(feature.measureName)}</text><text x="600" y="247" class="map-node-sub">Project-derived · equal-weight average, 0–6</text></svg></div><div class="edge-legend"><span><i class="edge-solid"></i>Activity score used in the measure; equal weight across performed activities</span></div><details><summary>View activity participation and original questions</summary><table><thead><tr><th>Activity</th><th>Participation question</th><th>Original feeling questions</th></tr></thead><tbody>${inputs.map(input=>`<tr><td>${esc(input.label)}</td><td>${esc(input.participation)}</td><td>${esc(input.rawItems.join(', '))}</td></tr>`).join('')}</tbody></table><p>${pain ? 'The seven supplied pain ratings are the activity inputs; errands is excluded.' : 'The seven supplied scores and errands mean are the eight activity inputs.'} Participation answers determine which contexts are included; the original wording and response values appear below.</p></details></section>`;
  }

  function suppliedDurationMap(feature) {
    const inputs = feature.headingInputIds;
    const meanings = ['Hours reported', 'Minutes reported', 'Activity participation'];
    const nodes = inputs.map((id,i)=>`<text x="22" y="${60+i*65}" class="map-node-label">${esc(id)}</text><text x="22" y="${78+i*65}" class="map-node-sub">${meanings[i]}</text>`).join('');
    const edges = inputs.map((id,i)=>`<path class="dependency-edge support-edge" d="M330 ${60+i*65} C430 ${60+i*65}, 490 125, 580 125"><title>${esc(id)} · original information underlying the supplied duration</title></path>`).join('');
    const lines = [''];
    for (const word of feature.measureName.split(/\s+/)) {
      const i = lines.length-1;
      if (lines[i] && (lines[i]+' '+word).length > 37) lines.push(word);
      else lines[i] += (lines[i] ? ' ' : '')+word;
    }
    return `<section class="dependency-card expanded-map"><div class="card-head"><div><h2>${esc(feature.entryId)} · survey sources for the supplied duration</h2><p class="subtle">Three original questions · one planned measure. Use the supplied Harmonized HRS duration directly.</p></div><button data-final-clear-selection class="plain-button">Close map</button></div><div class="map-scroll"><svg class="dependency-svg" viewBox="0 0 930 280" role="img" aria-label="Original hours, minutes and participation questions underlying one supplied Harmonized HRS duration"><text x="22" y="22" class="map-column-title">SURVEY VARIABLES</text><text x="600" y="22" class="map-column-title">PLANNED MEASURE</text>${edges}${nodes}<text x="600" y="116" class="map-feature-label">${esc(feature.entryId)} · ${esc(feature.plannedVariableName)}</text><text x="600" y="137" class="map-node-sub">${lines.map((line,i)=>`<tspan x="600" dy="${i?17:0}">${esc(line)}</tspan>`).join('')}</text><text x="600" y="${158+(lines.length-1)*17}" class="map-node-sub">Harmonized HRS · supplied minutes used directly</text></svg></div><div class="edge-legend"><span><i class="edge-dash"></i>Original survey information underlying the supplied duration</span></div></section>`;
  }

  function chronicConditionMap(feature) {
    const inputs = feature.chronicInputs;
    const nodes = inputs.map((input, i) => `<text x="22" y="${60+i*48}" class="map-node-label">${esc(input.id)} (${esc(input.rawId)})</text><text x="22" y="${77+i*48}" class="map-node-sub">${esc(input.label)}</text>`).join('');
    const edges = inputs.map((input, i) => `<path class="dependency-edge solid-edge" d="M330 ${60+i*48} C430 ${60+i*48}, 490 228, 580 228"><title>${esc(input.id)} · recoded RAND condition answer used in the count</title></path>`).join('');
    return `<section class="dependency-card expanded-map"><div class="card-head"><div><h2>${esc(feature.entryId)} · inputs used in this measure</h2><p class="subtle">Eight RAND condition inputs · one planned measure. Raw Core checking counterparts are shown in parentheses.</p></div><button data-final-clear-selection class="plain-button">Close map</button></div><div class="map-scroll"><svg class="dependency-svg" viewBox="0 0 930 450" role="img" aria-label="Eight recoded RAND condition answers contribute to one chronic-condition count"><text x="22" y="22" class="map-column-title">CONDITION INPUTS</text><text x="600" y="22" class="map-column-title">PLANNED MEASURE</text>${edges}${nodes}<text x="600" y="220" class="map-feature-label">${esc(feature.entryId)} · r12chronicn</text><text x="600" y="240" class="map-node-sub">Chronic-condition count</text><text x="600" y="260" class="map-node-sub">Project-derived · count, 0–8</text></svg></div><div class="edge-legend"><span><i class="edge-solid"></i>Recoded RAND condition answer used in the composite count</span></div></section>`;
  }

  function weightedActivityMap(feature) {
    const inputs = feature.weightedActivityInputs;
    const nodes = inputs.map((input, i) => `<text x="22" y="${65+i*75}" class="map-node-label">${esc(input.id)} (${esc(input.rawId)})</text><text x="22" y="${85+i*75}" class="map-node-sub">${esc(input.label)}</text>`).join('');
    const edges = inputs.map((input, i) => `<path class="dependency-edge solid-edge" d="M330 ${65+i*75} C430 ${65+i*75}, 490 140, 580 140"><title>${esc(input.label)} · recoded frequency weighted by ${input.weight}</title></path>`).join('');
    return `<section class="dependency-card expanded-map"><div class="card-head"><div><h2>${esc(feature.entryId)} · inputs used in this measure</h2><p class="subtle">Three RAND frequency inputs · one planned measure. Raw survey counterparts are shown in parentheses.</p></div><button data-final-clear-selection class="plain-button">Close map</button></div><div class="map-scroll"><svg class="dependency-svg" viewBox="0 0 930 290" role="img" aria-label="Three RAND activity frequencies contribute to r12pawt"><text x="22" y="22" class="map-column-title">ACTIVITY INPUTS</text><text x="600" y="22" class="map-column-title">PLANNED MEASURE</text>${edges}${nodes}<text x="600" y="133" class="map-feature-label">${esc(feature.entryId)} · r12pawt</text><text x="600" y="154" class="map-node-sub">Intensity-weighted physical activity</text><text x="600" y="175" class="map-node-sub">Project-derived · weighted score, 0–22</text></svg></div><div class="edge-legend"><span><i class="edge-solid"></i>Recoded RAND frequency used in the weighted score</span></div></section>`;
  }

  function weightedActivitySummary(feature) {
    if (feature.missingnessSummary?.kind !== 'weighted-activity') return '';
    const m = feature.missingnessSummary;
    const rows = feature.weightedActivityInputs.map(input => `<tr><th scope="row">${esc(input.id)} (${esc(input.rawId)})<small>${esc(input.label)}</small></th><td>${input.dontKnow}</td><td>${input.refused}</td><td>${input.missing}</td></tr>`).join('');
    return `<section class="construction-details"><h3>Source variables missing</h3><p>7,064 respondents per input. RAND .d means Don’t know (raw Core 8); .r means Refused (raw Core 9).</p><table><thead><tr><th>Input</th><th>Don’t know</th><th>Refused</th><th>Total missing</th></tr></thead><tbody>${rows}</tbody></table><p>${m.missingInputAnswers} missing input answers belong to ${m.missing} people; these are different counting units.</p></section><section class="construction-details"><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} observed scores</strong>, including ${m.zero} valid zeros (Never on all three inputs).</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.dontKnow} people with don’t-know answers and ${m.refused} with refusals. All ${m.eligible} are eligible for later training-only imputation. No structural skips or invalid inputs were found.</p></section>`;
  }

  function sleepProblemsMap(feature) {
    const inputs = feature.sleepProblemInputs;
    const nodes = inputs.map((input, i) => `<text x="22" y="${65+i*65}" class="map-node-label">${esc(input.id)} (${esc(input.rawId)})</text><text x="22" y="${85+i*65}" class="map-node-sub">${esc(input.label)}</text>`).join('');
    const edges = inputs.map((input, i) => `<path class="dependency-edge solid-edge" d="M330 ${65+i*65} C430 ${65+i*65}, 490 162, 580 162"><title>${esc(input.label)} · ${esc(input.transform)}</title></path>`).join('');
    return `<section class="dependency-card expanded-map"><div class="card-head"><div><h2>${esc(feature.entryId)} · inputs used in this measure</h2><p class="subtle">Four RAND responses · one planned measure. Raw survey counterparts are shown in parentheses.</p></div><button data-final-clear-selection class="plain-button">Close map</button></div><div class="map-scroll"><svg class="dependency-svg" viewBox="0 0 930 330" role="img" aria-label="Four direction-aligned RAND sleep responses contribute to r12slpprob"><text x="22" y="22" class="map-column-title">SLEEP INPUTS</text><text x="600" y="22" class="map-column-title">PLANNED MEASURE</text>${edges}${nodes}<text x="600" y="155" class="map-feature-label">${esc(feature.entryId)} · r12slpprob</text><text x="600" y="176" class="map-node-sub">Sleep problems</text><text x="600" y="197" class="map-node-sub">Project-derived · four-item sum, 0–8</text></svg></div><div class="edge-legend"><span><i class="edge-solid"></i>Direction-aligned RAND response used in the score</span></div></section>`;
  }

  function sleepProblemsSummary(feature) {
    if (feature.missingnessSummary?.kind !== 'sleep-problems') return '';
    const m = feature.missingnessSummary;
    const rows = feature.sleepProblemInputs.map(input => `<tr><th scope="row">${esc(input.id)} (${esc(input.rawId)})<small>${esc(input.label)}</small></th><td>${input.dontKnow}</td><td>${input.refused}</td><td>${input.missing}</td></tr>`).join('');
    return `<section class="construction-details"><h3>Source variables missing</h3><p>7,064 respondents per input. RAND .D means Don’t know (raw Core 8); .R means Refused (raw Core 9).</p><table><thead><tr><th>Input</th><th>Don’t know</th><th>Refused</th><th>Total missing</th></tr></thead><tbody>${rows}</tbody></table><p>${m.missingInputAnswers} missing input answers belong to ${m.missing} people; these are different counting units.</p></section><section class="construction-details"><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} observed scores</strong>, including ${m.zero.toLocaleString()} valid zeros (no problems on these four items).</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.dontKnow} people with don’t-know answers and ${m.refused} with refusals. All ${m.eligible} are eligible for later training-only imputation. No structural skips, unsupported blanks or invalid responses were found in these Wave-12 inputs.</p></section>`;
  }

  function waistHeightMap(feature) {
    const nodes = feature.measurementInputs.map((input, i) => `<text x="22" y="${85+i*95}" class="map-node-label">${esc(input.id)} (${esc(input.rawId)})</text><text x="22" y="${105+i*95}" class="map-node-sub">${esc(input.label)}</text>`).join('');
    const edges = feature.measurementInputs.map((input, i) => `<path class="dependency-edge solid-edge" d="M330 ${85+i*95} C430 ${85+i*95}, 490 132, 580 132"><title>${esc(input.label)} · measured ratio input</title></path>`).join('');
    return `<section class="dependency-card expanded-map"><div class="card-head"><div><h2>${esc(feature.entryId)} · inputs used in this measure</h2><p class="subtle">Two measured RAND inputs · one planned ratio. Raw survey counterparts are shown in parentheses.</p></div><button data-final-clear-selection class="plain-button">Close map</button></div><div class="map-scroll"><svg class="dependency-svg" viewBox="0 0 930 280" role="img" aria-label="Measured waist and measured height are inputs to r12whtr"><text x="22" y="22" class="map-column-title">MEASUREMENT INPUTS</text><text x="600" y="22" class="map-column-title">PLANNED MEASURE</text>${edges}${nodes}<text x="600" y="125" class="map-feature-label">${esc(feature.entryId)} · r12whtr</text><text x="600" y="146" class="map-node-sub">Waist-to-height ratio</text><text x="600" y="167" class="map-node-sub">Project-derived · positive ratio</text></svg></div><div class="edge-legend"><span><i class="edge-solid"></i>Measured value used in the ratio</span></div></section>`;
  }

  function waistHeightSummary(feature) {
    if (feature.missingnessSummary?.kind !== 'waist-height') return '';
    const m = feature.missingnessSummary;
    const rows = feature.measurementInputs.map(input => `<tr><th scope="row">${esc(input.id)} (${esc(input.rawId)})<small>${esc(input.label)}</small></th><td>${input.missing}</td></tr>`).join('');
    return `<section class="construction-details"><h3>Source variables missing</h3><p>7,064 respondents per input. Keep RAND missing codes and recorded consent, safety and noncompletion reasons.</p><table><thead><tr><th>Input</th><th>Missing or invalid measurements</th></tr></thead><tbody>${rows}</tbody></table><p>1,645 missing or invalid input values belong to 880 people; input counts are not respondent counts.</p></section><section class="construction-details"><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} observed ratios</strong>.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.eligible} eligible for later training-only imputation, ${m.structural} structural interview-mode skips, and ${m.notEligible} other cases not eligible for ordinary imputation.</p><p>The 12 eligible cases comprise equipment/location failures, invalid measurements and unrecorded measurement pairs after consent and safety were confirmed. Missing measurements are never zero.</p></section>`;
  }

  function suppliedScoreMap(feature) {
    // Same typography and curved connections as the other source maps.
    // Dashed edges document Harmonized provenance, not a project calculation.
    const rows = feature.rawReferences.map(ref => F.rawFields.find(row => row.id === ref.id)).filter(Boolean);
    const wrap = (text, limit) => {
      const lines = [''];
      for (const word of text.split(/\s+/)) {
        const last = lines.length - 1;
        if (lines[last] && (lines[last] + ' ' + word).length > limit) lines.push(word);
        else lines[last] += (lines[last] ? ' ' : '') + word;
      }
      return lines;
    };
    const height = Math.max(250, rows.length * 65 + 80);
    const nodes = rows.map((row, i) => {
      const y = 55 + i * 65;
      const label = window.DIAGRAM_VARIABLE_LABELS?.[row.id] || row.label;
      return `<text x="22" y="${y}" class="map-node-label">${esc(row.id)}</text><text x="22" y="${y + 18}" class="map-node-sub map-variable-meaning" data-map-variable="${esc(row.id)}">${wrap(label, 38).map((line, j) => `<tspan x="22" dy="${j ? 15 : 0}">${esc(line)}</tspan>`).join('')}</text>`;
    }).join('');
    const edges = rows.map((row, i) => `<path class="dependency-edge support-edge" d="M330 ${55 + i * 65} C430 ${55 + i * 65}, 490 55, 580 55"><title>${esc(row.id)} · original information used by Harmonized HRS</title></path>`).join('');
    const meaning = wrap(feature.measureName, 37);
    return `<section class="dependency-card expanded-map supplied-score-map"><div class="card-head"><div><h2>${esc(feature.entryId)} · survey sources for the supplied score</h2><p class="subtle">${rows.length} original questions · one planned measure. Use the supplied Harmonized HRS score directly.</p></div><button data-final-clear-selection class="plain-button">Close map</button></div><div class="map-scroll"><svg class="dependency-svg" viewBox="0 0 930 ${height}" role="img" aria-label="Original survey questions underlying ${esc(feature.plannedVariableName)}, a supplied Harmonized HRS score"><text x="22" y="22" class="map-column-title">SURVEY VARIABLES</text><text x="600" y="22" class="map-column-title">PLANNED MEASURE</text>${edges}${nodes}<text x="600" y="55" class="map-feature-label">${esc(feature.entryId)} · ${esc(feature.plannedVariableName)}</text><text x="600" y="75" class="map-node-sub">${meaning.map((line, i) => `<tspan x="600" dy="${i ? 17 : 0}">${esc(line)}</tspan>`).join('')}</text><text x="600" y="${96 + (meaning.length - 1) * 17}" class="map-node-sub">Harmonized HRS · supplied score used directly</text></svg></div><div class="edge-legend"><span><i class="edge-dash"></i>Original information used by Harmonized HRS</span></div></section>`;
  }

  function relationshipCountMap(feature) {
    const inputs = feature.relationshipPreparedInputs;
    const nodes = inputs.map((input,i) => `<text x="22" y="${65+i*75}" class="map-node-label">${esc(input.id)}</text><text x="22" y="${83+i*75}" class="map-node-sub">${esc(input.rawId)} · ${esc(input.label)}</text>`).join('');
    const edges = inputs.map((input,i) => `<path class="dependency-edge solid-edge" d="M330 ${65+i*75} C430 ${65+i*75}, 490 165, 580 165"><title>${esc(input.id)} · prepared Yes/No answer used in the count</title></path>`).join('');
    return `<section class="dependency-card expanded-map relationship-count-map"><div class="card-head"><div><h2>${esc(feature.entryId)} · prepared answers used in this measure</h2><p class="subtle">Four prepared Yes/No answers · one relationship-type count. Preserve valid original answers; use documented supporting evidence for unanswered answers.</p></div><button data-final-clear-selection class="plain-button">Close map</button></div><div class="map-scroll"><svg class="dependency-svg" viewBox="0 0 930 365" role="img" aria-label="Four prepared relationship answers used to calculate r12relcount"><text x="22" y="22" class="map-column-title">PREPARED ANSWERS</text><text x="600" y="22" class="map-column-title">PLANNED MEASURE</text>${edges}${nodes}<text x="600" y="157" class="map-feature-label">${esc(feature.entryId)} · r12relcount</text><text x="600" y="178" class="map-node-sub">Number of relationship types present</text><text x="600" y="199" class="map-node-sub">Project-derived · count, 0–4</text></svg></div><div class="edge-legend"><span><i class="edge-solid"></i>Prepared answer used to calculate the count</span></div><details><summary>Supporting evidence — not additional predictors</summary><table><thead><tr><th>Prepared relationship</th><th>Supporting source fields</th></tr></thead><tbody>${inputs.map(input=>`<tr><td>${esc(input.label)}</td><td>${esc(input.support)}</td></tr>`).join('')}</tbody></table><p>R12LBCOMP checks questionnaire return. Supporting fields help prepare unanswered relationship answers; they are not counted as additional predictors.</p><p>Recorded evidence resolved 1,769 source answers without statistical imputation. Zero close-person counts or no contact do not establish relationship absence.</p></details></section>`;
  }

  function relationshipCountSummary(feature) {
    const m = feature.missingnessSummary;
    if (m?.kind !== 'relationship-count') return '';
    return `<section class="construction-details"><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} observed counts</strong>.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.eligible} eligible for later training-only imputation of unanswered prepared answers, followed by recalculating the count; ${m.conflicts} partner-conflict cases remain NA. No structural NA was found.</p><p>Of the eligible respondents, ${m.oneUnanswered} have one unanswered prepared answer and ${m.twoUnanswered} have two. Do not impute the total separately.</p><p>${m.resolvedSourceAnswers.toLocaleString()} source answers were resolved using recorded supporting evidence, without statistical imputation. These are answer counts, not respondent counts.</p></section>`;
  }

  function dependencyMap(feature, rawId, { inline = false } = {}) {
    if (feature?.chronicInputs) return chronicConditionMap(feature);
    if (feature?.relationshipPreparedInputs) return relationshipCountMap(feature);
    if (feature?.suppliedScorePresentation && !feature.replacesEntryId) return suppliedScoreMap(feature);
    if (feature?.measurementInputs) return waistHeightMap(feature);
    if (feature?.sleepProblemInputs) return sleepProblemsMap(feature);
    if (feature?.weightedActivityInputs) return weightedActivityMap(feature);
    if (feature?.durationSupplied) return suppliedDurationMap(feature);
    if (feature?.replacesEntryId === 'core:124') return beneficiaryMap(feature);
    if (feature?.activityInputs) return ['negative', 'pain'].includes(feature.activityMeasureKind) ? activityNegativeMap(feature) : activityPositiveMap(feature);
    let rawRows = [];
    let features = [];
    if (feature) {
      rawRows = feature.rawReferences.map(ref => ({ ...(F.rawFields.find(row => row.id === ref.id) || feature.docpayVisitInputs?.find(row => row.id === ref.id)), role: ref.role })).filter(row => row.id);
      features = feature.replacesEntryId ? F.features.filter(row=>row.replacesEntryId===feature.replacesEntryId) : [feature];
    } else {
      const raw = F.rawFields.find(row => row.id === rawId);
      if (!raw) return '';
      rawRows = [{ ...raw, role: raw.roles.join('; ') }];
      features = raw.linkedEntryIds.map(id => F.features.find(item => item.entryId === id)).filter(Boolean);
    }
    const height = Math.max(230, Math.max(rawRows.length, features.length) * 54 + 90);
    const rawGap = (height - 70) / Math.max(1, rawRows.length);
    const featureGap = (height - 70) / Math.max(1, features.length);
    const rawNodes = rawRows.map((row, index) => {
      const y = 40 + index * rawGap + 8;
      const randCounterpart = feature?.entryId === 'core:010'
        ? ({ OC272: 'r12alzhe', OC273: 'r12demen' }[row.id] || '')
        : '';
      const label = feature?.entryId === 'core:067'
        ? ({ ON291: 'Whether a usual place exists', ON292: 'Type of place used most often' }[row.id] || row.label)
        : feature?.docpaySourceLabels?.[row.id] || window.DIAGRAM_VARIABLE_LABELS?.[row.id] || row.label;
      const lines = [''];
      for (const word of label.split(/\s+/)) {
        const last = lines.length-1;
        if (lines[last] && (lines[last]+' '+word).length > 38) lines.push(word);
        else lines[last] += (lines[last]?' ':'')+word;
      }
      const displayId = feature?.entryId === 'core:067' ? row.id.toLowerCase() : row.id;
      const counterpartLabel = randCounterpart
        ? `<text x="22" y="${y + 30}" class="map-node-sub map-counterpart-id"><title>RAND prepared counterpart; not an additional survey question</title>RAND ID · ${esc(randCounterpart)}</text>`
        : '';
      return `<text x="22" y="${y}" class="map-node-label"><title>${esc(row.label)} · ${esc(relationshipLabel(row.role))}</title>${esc(displayId)}</text><text x="22" y="${y + 16}" class="map-node-sub map-variable-meaning" data-map-variable="${esc(row.id)}">${lines.map((line,i)=>`<tspan x="22" dy="${i?14:0}">${esc(line)}</tspan>`).join('')}</text>${counterpartLabel}`;
    }).join('');
    const featureNodes = features.map((row, index) => {
      const y = 45 + index * featureGap + 8;
      if (row.plannedVariableName) return `<text x="600" y="${y}" class="map-feature-label">${esc(row.entryId)} · ${esc(row.plannedVariableName)}</text><text x="600" y="${y + 16}" class="map-node-sub">${esc(row.measureName)}</text><text x="600" y="${y + 32}" class="map-node-sub">${esc(outputLabel(row.outputType))} · ${esc(formLabel(row.displayMethod))}</text>`;
      if (feature) {
        const identity = readerIdentity(row);
        return `<text x="600" y="${y}" class="map-feature-label">${esc(row.entryId)} · ${esc(identity.variable)}</text><text x="600" y="${y + 16}" class="map-node-sub">${esc(identity.name)}</text><text x="600" y="${y + 32}" class="map-node-sub">${esc(outputLabel(row.outputType))} · ${esc(formLabel(row.displayMethod))}</text>`;
      }
      return `<text x="600" y="${y}" class="map-feature-label">${esc(row.entryId)} · ${esc(row.label)}</text><text x="600" y="${y + 15}" class="map-node-sub">${esc(outputLabel(row.outputType))} · ${esc(formLabel(row.displayMethod))}</text>`;
    }).join('');
    const edges = rawRows.flatMap((raw, rawIndex) => features.map((featureRow, featureIndex) => {
      const role = feature ? raw.role : (featureRow.rawReferences.find(ref => ref.id === raw.id)?.role || 'represented source/counterpart');
      const rawY = 44 + rawIndex * rawGap;
      const featureY = 49 + featureIndex * featureGap;
      const style = role === 'scoring/construction input' || role === 'selected raw output' ? 'dependency-edge solid-edge' : role === 'related substitute' ? 'dependency-edge related-edge' : 'dependency-edge support-edge';
      return `<path class="${style}" d="M330 ${rawY} C430 ${rawY}, 490 ${featureY}, 580 ${featureY}"><title>${esc(raw.id)} → ${esc(featureRow.entryId)} · ${esc(relationshipLabel(role))}</title></path>`;
    })).join('');
    const heading = inline ? 'Survey answers combine into one measure' : feature ? `${feature.entryId} · survey variables used or referenced` : `${rawId} · measures that use or reference it`;
    return `<section class="dependency-card expanded-map ${inline ? 'care-reader-map' : ''}"><div class="card-head"><div><h2>${esc(heading)}</h2><p class="subtle">Each line shows how a survey answer contributes to the measure. ${rawRows.length} survey questions · ${features.length} planned measure.</p>${feature?.entryId === 'core:010' ? '<p class="subtle">RAND IDs under the questions identify prepared versions; they are not additional questions or measures.</p>' : ''}${feature?.harmonizedInputs?'<p class="subtle">Original wake-up/sleep answers → R12DRWAKETM and R12DRSLEEPTM (Harmonized HRS) → one project-derived duration. The six original answers are documented sources, not separate predictors.</p>':''}${feature?.supportingInputs?'<p class="subtle">Five PR_MC person/relationship support fields also inform the supplied beneficiary indicators. They are listed separately in the detail below and are not predictors or survey answers in this count.</p>':''}</div>${inline ? '' : '<button data-final-clear-selection class="plain-button">Close map</button>'}</div><div class="map-scroll"><svg class="dependency-svg" viewBox="0 0 930 ${height}" role="img" aria-label="Survey variables used or referenced by planned measures"><text x="22" y="22" class="map-column-title">SURVEY VARIABLES</text><text x="600" y="22" class="map-column-title">PLANNED MEASURES</text>${edges}${rawNodes}${featureNodes}</svg></div><div class="edge-legend"><span><i class="edge-solid"></i>Used to calculate the measure or is the measure</span><span><i class="edge-dash"></i>Helps identify, check, or show a corresponding variable</span><span><i class="edge-dot"></i>Related, but a different measure</span></div></section>`;
  }

  function latestDecisionPanel(feature) {
    if (feature.latestDirectDecision) return `<p>${esc(feature.latestDirectDecision)}</p><table><thead><tr><th>Supplied value</th><th>Meaning</th></tr></thead><tbody>${feature.suppliedCategoryValues.map(row => `<tr><td>${esc(row.value)}</td><td>${esc(row.meaning)}</td></tr>`).join('')}</tbody></table><p>Preserve other supplied missing states and apply the missingness decisions above.</p>`;
    const current = feature.latestComposite;
    if (!current) return '';
    const m = feature.missingnessSummary;
    if (feature.entryId === 'core:007') {
      return `<section class="construction-details drink-frequency-missingness"><h3>Planned measures (r12drinkfreq_cat) missingness</h3><p>${number(m.respondents)} respondents · <strong>${number(m.available)} available categories</strong> · <strong>${number(m.missing)} missing (${m.percent.toFixed(2)}%)</strong>.</p><p>All ${number(m.missing)} missing categories are confirmed drinkers and eligible for later imputation among the three drinking-frequency categories. A missing answer does not mean the respondent is not drinking.</p></section>`;
    }
    if (feature.entryId === 'core:064') {
      return `<section class="construction-details reader-missingness"><h3>Planned measures (r12rxpay_cat) missingness</h3><p>${number(m.respondents)} respondents · <strong>${number(m.available)} available categories</strong> · <strong>${number(m.missing)} missing (${m.percent.toFixed(2)}%)</strong>.</p><p>Of the ${number(m.missing)} missing categories, ${number(m.eligible)} are from confirmed medication users and eligible for later imputation of needed payment answers, followed by recalculation. ${number(m.conditional)} cases need ON175 medication-use status resolved first; only confirmed users then proceed to payment-answer imputation. Keep expected payment skips blank; do not impute ON472 or the final category separately.</p></section>`;
    }
    const variable = readerIdentity(feature).variable;
    const unit = current.type === 'categorical' ? 'categories' : /duration/.test(m.kind) ? 'durations' : 'scores';
    let rules = (feature.naHandling || []).map(text => readerSectionWording(text)
      .replace(/^One Yes is enough; No requires both resolved answers\.\s*/, '')
      .replace(/^\d[\d,]* (?:missing (?:composites|counts)|overall composite scores are missing)[.:]\s*/i, '')).filter(Boolean);
    if (m.kind === 'worker-scale' && rules.length > 1) {
      // The two stored notes describe the same conditional group. Keep the
      // detailed Yes branch once and retain the separate No-branch counts.
      rules = [rules[0], `If the imputed work status is No, ${number(m.conditionalStructuralIfNo)} remain not applicable and ${number(m.conditionalConflictIfNo)} remain missing because of conflicting answers.`];
    }
    const textWithDigits = text => text.replaceAll(',', '').replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten)\b/gi, word => ({one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10})[word.toLowerCase()]);
    const recorded = textWithDigits(rules.join(' '));
    const extraGroups = current.groups.filter(group => group.count > 0 && !new RegExp(`(^|\\D)${group.count}(\\D|$)`).test(recorded));
    const groupLabel = label => /Eligible/.test(label) ? 'eligible for later imputation'
      : /Conditional/.test(label) ? 'require applicability checks first'
      : /Structural/.test(label) ? 'are not applicable and remain missing'
      : /Conflicting/.test(label) ? 'have conflicting answers and remain missing'
      : 'are not eligible for imputation';
    const groups = extraGroups.length ? `<ul>${extraGroups.map(group => `<li>${number(group.count)} ${groupLabel(group.label)}.</li>`).join('')}</ul>` : '';
    const partial = m.complete != null && m.partial != null
      ? `<p>The available scores include ${number(m.complete)} complete and ${number(m.partial)} partial scores.</p>` : '';
    const flagged = m.flaggedObserved != null && !/flag/i.test(rules.join(' '))
      ? `<p>Keep the ${number(m.flaggedObserved)} observed ${unit} with source-check flags. They are included in the available count.</p>` : '';
    return `<section class="construction-details reader-missingness"><h3>Planned measures (${esc(variable)}) missingness</h3><p>${number(m.respondents)} respondents · <strong>${number(m.available)} available ${unit}</strong> · <strong>${number(m.missing)} missing (${m.percent.toFixed(2)}%)</strong>.</p>${partial}${groups}${rules.map(rule => `<p>${esc(rule)}</p>`).join('')}${flagged}</section>`;
  }

  function readerSectionWording(value) {
    return String(value || '').replace(/\btraining-only\s+/g, '')
      .replace(/eligible activity scores or ratings/g, 'eligible missing activity scores or ratings')
      .replace(/\bNA\b/g, 'missing')
      .replace(/\s*Source \(line [\d,]+\)\.?/g, '')
      .replace(/\s*Harmonized HRS D 1992[–-]2021 \(line [\d,]+\)\.?/g, '')
      .trim();
  }

  // Counts of 1 to 9 people are left out of the public copy.
  const smallTotal = new Set(["core:001", "core:002", "core:003", "core:005", "core:008", "core:010", "core:013", "core:022", "core:044", "core:052", "core:056", "core:069", "core:095", "core:098", "core:100"]);
  const smallReason = new Set(["core:006", "core:009", "core:012", "core:014", "core:016", "core:017", "core:018", "core:019", "core:020", "core:021", "core:023", "core:040", "core:043", "core:057", "core:058", "core:064", "core:066", "core:067", "core:068", "core:070", "core:071", "core:072", "core:074", "core:076", "core:077", "core:078", "core:091", "core:092", "core:103", "core:105", "core:106", "core:107", "core:108", "core:109", "core:110", "core:111", "core:112", "core:113", "core:114", "core:115", "core:121", "core:122", "core:125", "core:127", "lb:025", "lb:030", "lb:031", "lb:032", "lb:033", "lb:052", "lb:054", "lb:055C", "lb:055F", "lb:055R", "lb:085", "lb:086", "lb:087", "lb:088", "lb:089", "lb:090", "lb:091", "lb:092", "lb:093", "lb:094", "lb:095", "lb:111", "lb:112", "lb:113", "lb:114", "lb:115", "lb:116", "lb:117"]);
  function missingPart(feature, full) {
    if (smallTotal.has(feature.entryId)) return '';
    if (!smallReason.has(feature.entryId)) return full();
    const m = feature.missingnessSummary;
    return `<details class="care-reader-disclosure"><summary>${careReaderIcon('info')}<span>Missing results <span class="care-reader-secondary">· ${number(m.missing)} of ${number(m.respondents)} respondents (${Number(m.percent).toFixed(2)}%)</span></span><span class="care-reader-chevron" aria-hidden="true"></span></summary><div class="care-reader-disclosure-body"><section class="construction-details reader-missingness"><p>${number(m.respondents)} respondents · <strong>${number(m.available)} with a result</strong> · <strong>${number(m.missing)} missing (${Number(m.percent).toFixed(2)}%)</strong>.</p><p>The reasons are not shown because some of them apply to fewer than 10 people.</p></section></div></details>`;
  }

  function readerMissingResults(feature) {
    if (feature.remainingCategoryReview) {
      const r = feature.remainingCategoryReview;
      const m = feature.missingnessSummary;
      const eligibility = !m.missing ? 'There are no missing categories; no imputation is needed.'
        : !m.eligible ? `All ${number(m.missing)} missing categories remain NA; none are eligible for imputation under the current rules.`
        : !m.ineligible ? `All ${number(m.missing)} missing answers are eligible for imputation.`
        : `${number(m.eligible)} missing answers are eligible for imputation; the other ${number(m.ineligible)} remain NA and are excluded from imputation.`;
      return `<section class="construction-details reader-missingness"><h3>Planned measures (${esc(r.variable)}) missingness</h3><p>${number(m.respondents)} respondents · <strong>${number(m.available)} observed categories</strong> · <strong>${number(m.missing)} missing (${m.percent.toFixed(2)}%)</strong>.</p><p>${esc(eligibility)}</p>${r.missingDetails ? `<p>Missing answers: ${esc(r.missingDetails)}</p>` : ''}${r.allowedNote ? `<p>${esc(r.allowedNote)}</p>` : ''}<p>Keep observed categories, original missing-value reasons and the recorded checks.${m.eligible ? ' Eligible missing answers remain NA until imputation.' : ''}</p>${r.flags ? `<p>${esc(r.flags)}</p>` : ''}</section>`;
    }
    if (feature.categoricalReview) {
      const reviewed = feature.categoricalReview;
      const m = feature.missingnessSummary;
      const allowed = reviewed.eligible
        ? reviewed.allowed.length > 5
          ? `Impute only among the ${reviewed.allowed.length} approved response categories.`
          : `Allowed imputed categories: ${reviewed.allowed.join('; ')}.`
        : '';
      return `<section class="construction-details reader-missingness"><h3>Planned measures (${esc(reviewed.variable)}) missingness</h3><p>${number(m.respondents)} respondents · <strong>${number(m.available)} observed categories</strong> · <strong>${number(m.missing)} missing (${m.percent.toFixed(2)}%)</strong>.</p><p>${esc([reviewed.brief, reviewed.details, allowed].filter(Boolean).join(' '))}</p><p>Keep the supplied observed categories and recorded missing-value reasons.${m.eligible ? ' Eligible missing answers remain NA until training-only imputation.' : ''}</p>${reviewed.flags ? `<p>${esc(reviewed.flags)}</p>` : ''}</section>`;
    }
    if (feature.latestComposite) return latestDecisionPanel(feature);
    const variable = readerIdentity(feature).variable;
    const m = feature.missingnessSummary;
    if (m?.kind === 'remaining-raw-categorical') {
      const r = feature.retainedDirectCategory;
      return `<section class="construction-details reader-missingness"><h3>Planned measures (${esc(r.variable)}) missingness</h3><p>${number(m.respondents)} respondents · <strong>${number(m.available)} observed categories</strong> · <strong>${number(m.missing)} missing (${m.percent.toFixed(2)}%)</strong>.</p><p>${number(m.eligible)} unknown or refused answers are eligible for imputation among the three categories. The other ${number(m.ineligible)} answers are blank, and the shared household report is not confirmed; keep them NA and exclude them from imputation.</p><p>Keep observed categories, missing-value reasons and household-report checks.</p></section>`;
    }
    if (m?.kind === 'retained-raw-numerical') {
      const r = feature.retainedNumericalReview;
      const unit = r.unit === 'calendar year' ? 'observed years'
        : r.unit.startsWith('dollars') ? 'observed amounts'
        : r.unit.startsWith('days') ? 'observed counts' : 'observed probabilities';
      const eligibility = feature.entryId === 'core:097'
        ? 'All 18 missing answers are eligible for imputation as whole numbers from 0 to 31.'
        : r.eligible
        ? `${number(r.eligible)} missing values are eligible for imputation; the other ${number(r.ineligible)} remain NA.`
        : `All ${number(r.missing)} missing amounts remain NA; none are approved for imputation under the current rules.`;
      return `<section class="construction-details reader-missingness"><h3>Planned measures (${esc(r.variable)}) missingness</h3><p>${number(m.respondents)} respondents · <strong>${number(m.available)} ${unit}</strong> · <strong>${number(m.missing)} missing (${m.percent.toFixed(2)}%)</strong>.</p><p>${esc(eligibility)} ${esc(r.missingDetails)}</p><p>Keep observed values, valid zeros where applicable and recorded missing-value reasons.${r.eligible ? ' Eligible missing values remain NA until imputation.' : ''}</p>${r.flags ? `<p>${esc(r.flags)}</p>` : ''}</section>`;
    }
    if (m?.kind === 'raw-account-balance') {
      return `<section class="construction-details reader-missingness"><h3>Planned measures (r12q345) missingness</h3><p>${number(m.respondents)} respondents · <strong>${number(m.available)} observed amounts</strong> · <strong>${number(m.missing)} missing (${m.percent.toFixed(2)}%)</strong>.</p><p>All ${number(m.missing)} missing amounts remain NA; none are approved for imputation under the current rules. This includes ${number(m.noAccounts)} people reporting no accounts and ${number(m.otherMissing)} with other missing answers.</p><p>Keep reported zero amounts and the recorded missingness reasons. Preserve the ${number(m.householdReportFlags)} household-report flags; a flag alone does not establish an error.</p></section>`;
    }
    if (m?.kind === 'supplied-numerical-review') {
      const reviewed = feature.numericalReview;
      const unit = reviewed.physical ? 'observed measurements' : reviewed.score ? 'available scores' : 'available values';
      return `<section class="construction-details reader-missingness"><h3>Planned measures (${esc(variable)}) missingness</h3><p>${number(m.respondents)} respondents · <strong>${number(m.available)} ${unit}</strong> · <strong>${number(m.missing)} missing (${m.percent.toFixed(2)}%)</strong>.</p><p>${esc(reviewed.handling)}</p>${reviewed.reviewNote ? `<p>${esc(reviewed.reviewNote)}</p>` : ''}</section>`;
    }
    if (m?.kind === 'supplied-physical-measure') {
      return `<section class="construction-details reader-missingness"><h3>Planned measures (${esc(variable)}) missingness</h3><p>${number(m.respondents)} respondents · <strong>${number(m.available)} observed measurements</strong> · <strong>${number(m.missing)} missing (${m.percent.toFixed(2)}%)</strong>.</p><p>All ${number(m.ineligible)} missing measurements remain NA; none are eligible for later imputation. Keep their recorded reasons, including eligibility, consent, safety, health, skipped tests, equipment or location problems, and other missing information.</p><p>A test that was not performed is not a zero-second result. Retain the supplied observed measurements and their check flags.</p></section>`;
    }
    if (m?.kind === 'supplied-beneficiary-audit') {
      return `<section class="construction-details reader-missingness"><h3>Planned measures (${esc(variable)}) missingness</h3><p>${number(m.respondents)} respondents · <strong>${number(m.available)} available categories</strong> · <strong>${number(m.missing)} missing (${m.percent.toFixed(2)}%)</strong>.</p><p>${number(m.eligible)} confirmed policyholders (OT011=1) are eligible for joint training-only imputation of the five beneficiary indicators as Not named or Named. Preserve known selections.</p><p>${number(m.ineligible)} have insurance ownership unknown, refused or blank; keep NA and exclude from imputation. The ${number(m.noInsurance)} people with no current life insurance receive that category and need no imputation.</p></section>`;
    }
    return `<section class="construction-details reader-missingness"><h3>Planned measures (${esc(variable)}) missingness</h3>${directMissingGuidance(feature) || '<p>No missingness count is recorded for this measure.</p>'}</section>`;
  }

  function compositeAuditSummary(feature) {
    const m = feature.missingnessSummary;
    if (m?.kind !== 'composite-audit') return '';
    const unit = m.measureType === 'categorical' ? 'composite categories' : 'composite scores';
    const groups = [
      ['Eligible for later training-only imputation', m.eligible],
      ['Conditional on resolving applicability first', m.conditional],
      ['Structural missingness', m.structural],
      ['Conflicting answers; retain NA', m.conflicts],
      ['Other cases not eligible under the current plan', m.ineligible],
    ].filter(([, count]) => count > 0);
    const categories = feature.compositeCategoryMeaning
      ? `<p><strong>Composite categories:</strong> ${feature.compositeCategoryLabels.map(esc).join(' · ')}</p>` : '';
    return `<section class="construction-details"><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available ${unit}</strong>.</p><p><strong>${m.missing.toLocaleString()} missing ${unit} (${m.percent.toFixed(2)}%)</strong>. Each count represents respondents with a missing composite value.</p><table><thead><tr><th>Handling of the missing composite</th><th>Respondents</th></tr></thead><tbody>${groups.map(([label, count]) => `<tr><td>${esc(label)}</td><td>${count.toLocaleString()}</td></tr>`).join('')}</tbody></table>${categories}${feature.auditInputNote ? `<p>${esc(feature.auditInputNote)}</p>` : ''}</section>`;
  }

  function optimismSummary(feature) {
    const m = feature.missingnessSummary;
    if (m?.kind !== 'optimism') return '';
    return `<section class="construction-details"><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available scores</strong>: ${m.complete.toLocaleString()} with all six answers and ${m.partial} with three to five answers.</p><p>Partial scores: ${m.fiveAnswers} with five answers, ${m.fourAnswers} with four, and ${m.threeAnswers} with three. These are available scores, not cases for later imputation.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.twoAnswers} with two valid answers, ${m.oneAnswer} with one and ${m.noAnswers} with none. All ${m.eligible} are eligible for later training-only score imputation within 1–6. No structural skips or invalid responses were found.</p></section>`;
  }

  function partnerSupportSummary(feature) {
    const m = feature.missingnessSummary;
    if (m?.kind !== 'partner-support') return '';
    return `<section class="construction-details"><h3>Partner status before scoring</h3><p>Use <strong>olb003_prepared</strong> from the relationship-count preparation, preserving original OLB003. R12MSTAT, R12MPART, OA030 and OA209 establish unanswered partner status. These are supporting fields, not additional predictors.</p><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available scores</strong>: ${m.complete.toLocaleString()} with three answers and ${m.partial} with two.</p><p><strong>${m.missing.toLocaleString()} missing (${m.percent.toFixed(2)}%)</strong>: ${m.eligible} eligible for later training-only imputation of needed support answers, then recalculation; ${m.structural.toLocaleString()} structural no-partner skips; ${m.conflicts} conflicting cases (${m.noPartnerWithRatings} no-partner cases with recorded ratings and ${m.partnerConflict} partner-status conflicts).</p><p>Do not impute an already available two-answer score, assign zero to a skip, or impute the composite separately.</p></section>`;
  }

  function partnerStrainSummary(feature) {
    const m = feature.missingnessSummary;
    if (m?.kind !== 'partner-strain') return '';
    return `<section class="construction-details"><h3>Partner status before scoring</h3><p>Use <strong>olb003_prepared</strong> from the relationship-count preparation, preserving original OLB003. R12MSTAT, R12MPART, OA030 and OA209 establish unanswered partner status. These are supporting fields, not additional predictors.</p>${feature.partnerStatusExplanation ? `<p>${esc(feature.partnerStatusExplanation[0])}</p><ul>${feature.partnerStatusExplanation.slice(1,4).map(rule=>`<li>${esc(rule)}</li>`).join('')}</ul><p>${esc(feature.partnerStatusExplanation[4])}</p>` : ''}<h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available scores</strong>: ${m.complete.toLocaleString()} with four answers and ${m.partial} with two or three.</p><p><strong>${m.missing.toLocaleString()} missing (${m.percent.toFixed(2)}%)</strong>: ${m.eligible} eligible for later training-only imputation of needed strain answers, then recalculation; ${m.structural.toLocaleString()} structural no-partner skips; ${m.conflicts} conflicting cases (${m.noPartnerWithRatings} no-partner cases with recorded ratings and ${m.partnerConflict} partner-status conflicts).</p><p>Do not impute an already available partial score, assign zero to a skip, or impute the composite separately.</p></section>`;
  }

  function childSupportSummary(feature) {
    const m = feature.missingnessSummary;
    if (m?.kind !== 'child-support') return '';
    return `<section class="construction-details"><h3>Child presence before scoring</h3><p>${esc(feature.childStatusExplanation)}</p><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available scores</strong>: ${m.complete.toLocaleString()} with three answers and ${m.partial} with two.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.eligible} eligible with children confirmed; ${m.conditional} conditional on child-presence imputation first; ${m.structural} structural no-children skips; ${m.conflicts} conflicting cases.</p><h3>The ${m.conditional} conditional cases: child presence first</h3><p>Impute the missing Yes/No child-presence answer using training data before deciding whether support can be scored or imputed.</p><table><thead><tr><th>Current support answers</th><th>If child presence becomes Yes</th><th>If child presence becomes No</th></tr></thead><tbody><tr><td>${m.conditionalEnoughRatings} people with at least two ratings</td><td>Calculate the existing score; no support-answer imputation needed.</td><td>Recorded ratings conflict with No; keep score NA.</td></tr><tr><td>${m.conditionalBlankRatings} people with blank ratings</td><td>Impute needed support answers using training data, then recalculate.</td><td>Ratings remain skipped; keep score NA.</td></tr></tbody></table><p>Do not classify all ${m.eligible + m.conditional} cases as requiring support imputation. Preserve valid partial scores; do not impute the composite separately.</p></section>`;
  }

  function childStrainSummary(feature) {
    const m = feature.missingnessSummary;
    if (m?.kind !== 'child-strain') return '';
    return `<section class="construction-details"><h3>Child presence before scoring</h3><p>${esc(feature.childStatusExplanation)}</p><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available scores</strong>: ${m.complete.toLocaleString()} with four answers and ${m.partial} with two or three.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.eligible} eligible with children confirmed; ${m.conditional} conditional on child-presence imputation first; ${m.structural} structural no-children skips; ${m.conflicts} conflicting cases.</p><h3>The ${m.conditional} conditional cases: child presence first</h3><p>Impute the missing Yes/No child-presence answer using training data before deciding whether strain can be scored or imputed.</p><table><thead><tr><th>Current strain answers</th><th>If child presence becomes Yes</th><th>If child presence becomes No</th></tr></thead><tbody><tr><td>${m.conditionalEnoughRatings} people with at least two ratings</td><td>Calculate the existing score; no strain-answer imputation needed.</td><td>Recorded ratings conflict with No; keep score NA.</td></tr><tr><td>${m.conditionalBlankRatings} people with blank ratings</td><td>Impute needed strain answers using training data, then recalculate.</td><td>Ratings remain skipped; keep score NA.</td></tr></tbody></table><p>Do not classify all ${m.eligible + m.conditional} cases as requiring strain imputation. Preserve valid partial scores; do not impute the composite separately.</p></section>`;
  }

  function netcountSummary(feature) {
    const m = feature.missingnessSummary;
    if (m?.kind !== 'netcount') return '';
    return `<section class="construction-details"><h3>Relationship presence before resolving missing counts</h3><p>Use olb006_prepared for children, olb010_prepared for other family and olb014_prepared for friends. These shared supporting fields are not added to the total.</p><h3>Available counts and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available totals</strong>, including ${m.zero} valid zero totals.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.eligible} eligible for later training-only count imputation; ${m.conditional} require relationship-presence imputation first; ${m.conflicts} No/positive-count conflicts stay NA.</p><h3>The ${m.conditional} conditional cases: relationship presence first</h3><p>For each unresolved relationship answer with a blank count, impute the Yes/No answer using training data before deciding count treatment.</p><table><thead><tr><th>If relationship presence becomes Yes</th><th>If relationship presence becomes No</th></tr></thead><tbody><tr><td>Impute the needed missing count using training data.</td><td>The blank count contributes 0.</td></tr></tbody></table><p>Preserve known counts. Resolve any other missing components too, then recalculate the total. Do not impute the total separately or calculate a partial total.</p><p><strong>No cap during preparation.</strong> Any approved later cap must use a threshold learned from training data only.</p></section>`;
  }

  function childContactSummary(feature) {
    const m=feature.missingnessSummary;
    if (m?.kind !== 'child-contact') return '';
    return `<section class="construction-details"><h3>Child presence and contact applicability</h3><p>Use olb006_prepared to establish child presence. OA100 counts children outside the household; recorded OLB008A–D=1–5 also provides contact evidence. These are applicability checks, not additional predictors.</p><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available scores</strong>: ${m.complete.toLocaleString()} with four answers and ${m.partial} with three.</p><p><strong>${m.missing.toLocaleString()} missing (${m.percent.toFixed(2)}%)</strong>: ${m.eligible} eligible; ${m.conditional} conditional on child presence and contact applicability; ${m.ineligible} with applicability unconfirmed; ${m.structural} no-children skips; ${m.conflicts} conflicting cases.</p><h3>The ${m.conditional} conditional cases: establish applicability first</h3><table><thead><tr><th>Current contact answers</th><th>If children and contact applicability are confirmed</th><th>If child presence resolves to No</th></tr></thead><tbody><tr><td>${m.conditionalEnoughAnswers} people with at least three answers</td><td>Calculate the mean; no contact-answer imputation needed.</td><td>Recorded answers conflict with No; keep NA.</td></tr><tr><td>${m.conditionalBlankAnswers} people with blank answers</td><td>Impute needed contact answers using training data, then recalculate.</td><td>Keep NA as a structural skip.</td></tr></tbody></table><p>If outside-household contact applicability remains unconfirmed, keep NA. Do not automatically impute contact answers for all 46 cases. Preserve available three-answer scores.</p></section>`;
  }

  function kinSupportSummary(feature) {
    const m=feature.missingnessSummary;
    if (m?.kind !== 'kin-support') return '';
    return `<section class="construction-details"><h3>Other-family presence before scoring</h3><p>${esc(feature.kinStatusExplanation)}</p><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available scores</strong>: ${m.complete.toLocaleString()} with three answers and ${m.partial} with two.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.eligible} eligible with other family confirmed; ${m.conditional} require other-family-presence imputation first; ${m.structural} no-other-family skips; ${m.conflicts} conflicting cases.</p><h3>The conditional cases: other-family presence first</h3><p>All have blank support answers. Impute the missing presence answer using training data before deciding support treatment.</p><table><thead><tr><th>If other-family presence becomes Yes</th><th>If other-family presence becomes No</th></tr></thead><tbody><tr><td>Impute needed support answers using training data, then recalculate.</td><td>Keep support skipped and the score NA; do not assign zero support.</td></tr></tbody></table><p>These seven are separate from the 90 already eligible respondents. Preserve available two-answer scores; do not impute the composite separately.</p></section>`;
  }

  function kinStrainSummary(feature) {
    const m=feature.missingnessSummary;
    if (m?.kind !== 'kin-strain') return '';
    return `<section class="construction-details"><h3>Other-family presence before scoring</h3><p>${esc(feature.kinStatusExplanation)}</p><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available scores</strong>: ${m.complete.toLocaleString()} with four answers and ${m.partial} with two or three.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.eligible} eligible with other family confirmed; ${m.conditional} require other-family-presence imputation first; ${m.structural} no-other-family skips; ${m.conflicts} conflicting cases.</p><h3>The conditional cases: other-family presence first</h3><p>All have blank strain answers. Impute the missing presence answer using training data before deciding strain treatment.</p><table><thead><tr><th>If other-family presence becomes Yes</th><th>If other-family presence becomes No</th></tr></thead><tbody><tr><td>Impute needed strain answers using training data, then recalculate.</td><td>Keep strain skipped and the score NA; do not assign zero strain.</td></tr></tbody></table><p>These seven are separate from the 92 already eligible respondents. Preserve available partial scores; do not impute the composite separately.</p></section>`;
  }

  function friendSupportSummary(feature) {
    const m=feature.missingnessSummary;
    if (m?.kind !== 'friend-support') return '';
    return `<section class="construction-details"><h3>Friend presence before scoring</h3><p>${esc(feature.friendStatusExplanation)}</p><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available scores</strong>: ${m.complete.toLocaleString()} with three answers and ${m.partial} with two.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.eligible} eligible with friends confirmed; ${m.conditional} require friend-presence imputation first; ${m.structural} no-friends skips; ${m.conflicts} conflicting cases.</p><h3>The 63 conditional cases: friend presence first</h3><table><thead><tr><th>Current support answers</th><th>If friend presence becomes Yes</th><th>If friend presence becomes No</th></tr></thead><tbody><tr><td>${m.conditionalEnoughAnswers} people with at least two answers</td><td>Calculate the mean; no support-answer imputation needed.</td><td>Recorded answers conflict with No; keep NA.</td></tr><tr><td>${m.conditionalOneAnswer} person with one answer</td><td>Impute needed support answers using training data, then recalculate.</td><td>Recorded answer conflicts with No; keep NA.</td></tr><tr><td>${m.conditionalBlankAnswers} people with blank answers</td><td>Impute needed support answers using training data, then recalculate.</td><td>Keep NA as a structural skip.</td></tr></tbody></table><p>These 63 are separate from the 63 already eligible respondents. Do not automatically impute support answers for all conditional cases. Preserve available two-answer scores; do not impute the composite separately.</p></section>`;
  }

  function friendStrainSummary(feature) {
    const m=feature.missingnessSummary;
    if (m?.kind !== 'friend-strain') return '';
    return `<section class="construction-details"><h3>Friend presence before scoring</h3><p>${esc(feature.friendStatusExplanation)}</p><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available scores</strong>: ${m.complete.toLocaleString()} with four answers and ${m.partial} with two or three.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.eligible} eligible with friends confirmed; ${m.conditional} require friend-presence imputation first; ${m.structural} no-friends skips; ${m.conflicts} conflicting cases.</p><h3>The 63 conditional cases: friend presence first</h3><table><thead><tr><th>Current strain answers</th><th>If friend presence becomes Yes</th><th>If friend presence becomes No</th></tr></thead><tbody><tr><td>${m.conditionalEnoughAnswers} people with at least two answers</td><td>Calculate the mean; no strain-answer imputation needed.</td><td>Recorded answers conflict with No; keep NA.</td></tr><tr><td>${m.conditionalOneAnswer} people with one answer</td><td>Impute needed strain answers using training data, then recalculate.</td><td>Recorded answers conflict with No; keep NA.</td></tr><tr><td>${m.conditionalBlankAnswers} people with blank answers</td><td>Impute needed strain answers using training data, then recalculate.</td><td>Keep NA as a structural skip.</td></tr></tbody></table><p>These 63 are separate from the 69 already eligible respondents. Do not automatically impute strain answers for all conditional cases. Preserve available partial scores; do not impute the composite separately.</p></section>`;
  }

  function friendContactSummary(feature) {
    const m=feature.missingnessSummary;
    if (m?.kind !== 'friend-contact') return '';
    return `<section class="construction-details"><h3>Friend presence and contact applicability</h3><p>${esc(feature.friendStatusExplanation)}</p><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available scores</strong>: ${m.complete.toLocaleString()} with four answers and ${m.partial} with three.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.eligible} eligible; ${m.conditional} conditional on friend presence and contact applicability; ${m.ineligible} with applicability unconfirmed; ${m.structural} no-friends skips; ${m.conflicts} conflicting cases.</p><h3>The 63 conditional cases: establish applicability first</h3><table><thead><tr><th>Current contact answers</th><th>If friends and contact applicability are confirmed</th><th>If friend presence resolves to No</th></tr></thead><tbody><tr><td>${m.conditionalEnoughAnswers} people with four answers</td><td>Calculate the mean; no contact-answer imputation needed.</td><td>Recorded answers conflict with No; keep NA.</td></tr><tr><td>${m.conditionalOneAnswer} person with one answer of 6</td><td>Impute needed contact answers using training data, then recalculate.</td><td>Recorded answer conflicts with No; keep NA.</td></tr><tr><td>${m.conditionalBlankAnswers} people with blank answers</td><td>Impute needed contact answers using training data, then recalculate.</td><td>Keep NA as a structural skip.</td></tr></tbody></table><p>If outside-household contact applicability remains unconfirmed, keep NA. A Yes presence answer alone is insufficient. Do not automatically impute contact answers for all 63 cases.</p></section>`;
  }

  function hopelessnessSummary(feature) {
    const m=feature.missingnessSummary;
    if (m?.kind !== 'hopelessness') return '';
    return `<section class="construction-details"><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available scores</strong>: ${m.complete.toLocaleString()} with four answers and ${m.partial} with two or three.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.oneAnswer} respondents have one valid answer and ${m.noAnswers} have none. All ${m.eligible} qualify for later training-only imputation of the missing composite score within 1–6.</p><p>All returned the questionnaire and answered elsewhere. No structural inapplicability, invalid answers or special missing codes were identified; the reason for omission remains unknown.</p><p>Preserve original source answers, blanks and available partial scores. Do not also impute the source items for this measure.</p></section>`;
  }

  function neighborhoodCohesionSummary(feature) {
    const m=feature.missingnessSummary;
    if (m?.kind !== 'neighborhood-cohesion') return '';
    return `<section class="construction-details"><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available scores</strong>: ${m.complete.toLocaleString()} with four answers and ${m.partial} with two or three.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.oneAnswer} respondents have one valid answer and ${m.noAnswers} have none. All ${m.eligible} qualify for later training-only imputation of the missing composite score within 1–7.</p><p>All returned the questionnaire and answered elsewhere. No structural inapplicability, invalid answers or special missing codes were identified; the reason for omission remains unknown.</p><p>Preserve original source answers, blanks and available partial scores. Do not also impute the source items for this measure.</p></section>`;
  }

  function neighborhoodDisorderSummary(feature) {
    const m=feature.missingnessSummary;
    if (m?.kind !== 'neighborhood-disorder') return '';
    return `<section class="construction-details"><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available scores</strong>: ${m.complete.toLocaleString()} with four answers and ${m.partial} with two or three.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.oneAnswer} respondents have one valid answer and ${m.noAnswers} have none. All ${m.eligible} qualify for later training-only imputation of the missing composite score within 1–7.</p><p>All returned the questionnaire and answered elsewhere. No structural inapplicability, invalid answers or special missing codes were identified; the reason for omission remains unknown.</p><p>Preserve original source answers, blanks and available partial scores. Do not also impute the source items for this measure.</p></section>`;
  }

  function constraintsSummary(feature) {
    const m=feature.missingnessSummary;
    if (m?.kind !== 'constraints') return '';
    return `<section class="construction-details"><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available scores</strong>: ${m.complete.toLocaleString()} with five answers and ${m.partial} with two to four.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.oneAnswer} respondents have one valid answer and ${m.noAnswers} have none. All ${m.eligible} qualify for later training-only imputation of the missing composite score within 1–6.</p><p>All returned the questionnaire and answered elsewhere. No structural inapplicability, invalid answers or special missing codes were identified; the reason for omission remains unknown.</p><p>Preserve original source answers, blanks and available partial scores. Do not also impute the source items for this measure.</p></section>`;
  }

  function masterySummary(feature) {
    const m=feature.missingnessSummary;
    if (m?.kind !== 'mastery') return '';
    return `<section class="construction-details"><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available scores</strong>: ${m.complete.toLocaleString()} with five answers and ${m.partial} with two to four.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.oneAnswer} respondents have one valid answer and ${m.noAnswers} have none. All ${m.eligible} qualify for later training-only imputation of the missing composite score within 1–6.</p><p>All returned the questionnaire and answered elsewhere. No structural inapplicability, invalid answers or special missing codes were identified; the reason for omission remains unknown.</p><p>Preserve original source answers, blanks and available partial scores. Do not also impute the source items for this measure.</p></section>`;
  }

  function religiositySummary(feature) {
    const m=feature.missingnessSummary;
    if (m?.kind !== 'religiosity') return '';
    return `<section class="construction-details"><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available scores</strong>: ${m.complete.toLocaleString()} with four answers and ${m.partial} with two or three.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.oneAnswer} respondents have one valid answer and ${m.noAnswers} have none. All ${m.eligible} qualify for later training-only imputation of the missing composite score within 1–6.</p><p>All returned the questionnaire and answered elsewhere. No religious-affiliation requirement, expected skip, invalid answer or special missing code was identified; the reason for omission remains unknown.</p><p>Having no religion does not automatically make these questions inapplicable. Do not replace blanks with disagreement or low religiosity. Preserve source answers and available partial scores; do not also impute source items.</p></section>`;
  }

  function agingPositiveSummary(feature) {
    const m=feature.missingnessSummary;
    if (m?.kind !== 'aging-positive') return '';
    return `<section class="construction-details"><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available scores</strong>: ${m.complete.toLocaleString()} with eight answers and ${m.partial} with four to seven.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.partlyAnsweredMissing} respondents have one to three valid answers and ${m.noAnswers} have none. All ${m.eligible} qualify for later training-only imputation of the missing composite score within 1–6.</p><p>All returned the questionnaire and answered elsewhere. No applicability condition, expected skip, invalid answer or special missing code was identified; the reason for omission remains unknown.</p><p>Preserve source answers, blanks and available partial scores. Do not also impute source items or assign low scores to blanks.</p></section>`;
  }

  function cognitiveEnjoymentSummary(feature) {
    const m=feature.missingnessSummary;
    if (m?.kind !== 'cognitive-enjoyment') return '';
    return `<section class="construction-details"><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available scores</strong>, all with three valid answers.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.twoAnswers} respondents have two valid answers, ${m.oneAnswer} have one and ${m.noAnswers} have none. All ${m.eligible} qualify for later training-only source-answer imputation.</p><p>Impute only missing OLB032A_1–3 answers within 1–5 using training data, preserve known answers, then recalculate the mean. Do not also impute the composite separately.</p><p>All returned the questionnaire and answered elsewhere. No applicability condition, expected skip, invalid answer or special missing code was identified; the reason for omission remains unknown.</p></section>`;
  }

  function cognitiveEffortSummary(feature) {
    const m=feature.missingnessSummary;
    if (m?.kind !== 'cognitive-effort') return '';
    return `<section class="construction-details"><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available scores</strong>, all with three valid answers.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.twoAnswers} respondents have two valid answers, ${m.oneAnswer} have one and ${m.noAnswers} have none. All ${m.eligible} qualify for later training-only source-answer imputation.</p><p>Impute only missing OLB032A_4–6 answers within 1–5 using training data, preserve known answers, then reverse each answer with 6 − answer and recalculate the mean. Do not also impute the composite separately.</p><p>All returned the questionnaire and answered elsewhere. No applicability condition, expected skip, invalid answer or special missing code was identified; the reason for omission remains unknown.</p></section>`;
  }

  function negativeFeelingsSummary(feature) {
    const m = feature.missingnessSummary;
    if (m?.kind !== 'negative-feelings') return '';
    return `<section class="construction-details"><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available supplied scores</strong>: ${m.complete.toLocaleString()} with six answers and ${m.partial} with four or five.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.someAnswers} respondents answered one to three items and ${m.noAnswers} answered none. All ${m.eligible} are eligible for later training-only composite imputation within 1–5.</p><p>All missing scores are marked .m. These respondents completed the questionnaire and answered elsewhere; no questionnaire-unavailable cases or invalid source answers were found. Preserve supplied scores and original answers; do not also impute source items.</p></section>`;
  }

  function positiveFeelingsSummary(feature) {
    const m = feature.missingnessSummary;
    if (m?.kind !== 'positive-feelings') return '';
    return `<section class="construction-details"><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available supplied scores</strong>: ${m.complete.toLocaleString()} with three answers and ${m.partial} with two.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.someAnswers} respondents answered one item and ${m.noAnswers} answered none. All ${m.eligible} are eligible for later training-only composite imputation within 1–5.</p><p>All missing scores are marked .m. These respondents completed the questionnaire and answered elsewhere; no questionnaire-unavailable cases or invalid source answers were found. Preserve supplied scores and original answers; do not also impute source items.</p></section>`;
  }

  function yesterdaySymptomsSummary(feature) {
    const m = feature.missingnessSummary;
    if (m?.kind !== 'yesterday-symptoms') return '';
    return `<section class="construction-details"><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} available supplied scores</strong>: ${m.complete.toLocaleString()} with three answers and ${m.partial} with two.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.someAnswers} respondents answered one item and ${m.noAnswers} answered none. All ${m.eligible} are eligible for later training-only composite imputation within 1–5.</p><p>All missing scores are marked .m. These respondents completed the questionnaire and answered elsewhere; no questionnaire-unavailable cases or invalid source answers were found. Preserve supplied scores and original answers; do not also impute source items.</p></section>`;
  }

  function activityPositiveSummary(feature) {
    const m = feature.missingnessSummary;
    if (m?.kind !== 'activity-positive') return '';
    return `<section class="construction-details"><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} calculable scores</strong>.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.eligible} eligible for later training-only imputation of missing performed-activity scores; ${m.structural} structural NA; ${m.review} not eligible under current rules (${m.unknownOnly} unknown participation only, ${m.conflictOnly} conflicts only, ${m.both} both).</p><p>For the ${m.eligible} eligible cases, impute missing performed-activity scores within 0–6 using training data only, preserve available activity scores, then recalculate the equal-weight mean. Do not also impute the overall composite separately.</p><p><strong>${m.flaggedObserved} calculable scores remain flagged</strong>: ${m.observedUnknown} have unknown participation and ${m.observedConflict} conflicts; ${m.observedBoth} have both. These are included in the ${m.available.toLocaleString()} calculable scores, not the missing count. Retain the flags; do not silently exclude these scores or treat them as fully resolved.</p></section>`;
  }

  function activityNegativeSummary(feature) {
    const m = feature.missingnessSummary;
    if (m?.kind !== 'activity-negative-audited') return '';
    return `<section class="construction-details"><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} calculable scores</strong>.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.eligible} eligible for later training-only imputation of missing performed-activity scores; ${m.structural} structural NA; ${m.review} not eligible under current rules (${m.unknownOnly} unknown participation only, ${m.conflictOnly} conflicts only, ${m.both} both).</p><p>For the ${m.eligible} eligible cases, impute missing performed-activity scores within 0–6 using training data only, preserve available activity scores, then recalculate the equal-weight mean. Do not also impute the overall composite separately.</p><p><strong>${m.flaggedObserved} calculable scores remain flagged</strong>: ${m.observedUnknown} have unknown participation and ${m.observedConflict} conflicts; ${m.observedBoth} have both. These are included in the ${m.available.toLocaleString()} calculable scores, not the missing count. Retain the flags; do not silently exclude these scores or treat them as fully resolved.</p></section>`;
  }

  function activityPainSummary(feature) {
    const m = feature.missingnessSummary;
    if (m?.kind !== 'activity-pain-audited') return '';
    return `<section class="construction-details"><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} calculable scores</strong>.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.eligible} eligible for later training-only imputation of missing performed-activity pain ratings; ${m.structural} structural NA; ${m.review} not eligible under current rules (${m.unknownOnly} unknown participation only, ${m.conflictOnly} conflicts only, ${m.both} both).</p><p>For the ${m.eligible} eligible cases, impute missing performed-activity pain ratings within 0–6 using training data only, preserve known pain ratings, then recalculate the equal-weight mean. Do not also impute the overall composite separately.</p><p><strong>${m.flaggedObserved} calculable scores remain flagged</strong>: ${m.observedUnknown} have unknown participation and ${m.observedConflict} conflicts; ${m.observedBoth} have both. These are included in the ${m.available.toLocaleString()} calculable scores, not the missing count. Retain the flags; do not silently exclude these scores or treat them as fully resolved.</p></section>`;
  }

  function tvDurationSummary(feature) {
    const m = feature.missingnessSummary;
    if (m?.kind !== 'tv-duration-audited') return '';
    return `<section class="construction-details"><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} observed durations</strong>.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.eligible} eligible for later training-only duration imputation (${m.missingTime} missing time answers and ${m.invalidHours} invalid 30-hour answers); ${m.ineligible} with unknown participation remain NA and are not eligible for automatic imputation.</p><p>Impute eligible missing durations within 0–1,440 minutes using training data only. Preserve raw values and valid time information.</p><p><strong>${m.flaggedObserved} observed durations remain flagged</strong>: ${m.observedConflict} participation/time conflicts, ${m.observedInvalid} invalid raw-time records and ${m.observedUnknown} unknown-participation case. Preserve their supplied values and flags; these are not additional missing cases and are not imputed.</p></section>`;
  }

  function walkDurationSummary(feature) {
    const m = feature.missingnessSummary;
    if (m?.kind !== 'walk-duration-audited') return '';
    return `<section class="construction-details"><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} observed durations</strong>.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.eligible} eligible for later training-only duration imputation (${m.missingTime} missing time answers and ${m.invalidHours} invalid 30-hour answer); ${m.ineligible} with unknown participation remain NA and are not eligible for automatic imputation.</p><p>Impute eligible missing durations within 0–1,440 minutes using training data only. Preserve raw values and valid time information.</p><p><strong>${m.flaggedObserved} observed durations remain flagged</strong>: ${m.observedConflict} participation/time conflicts, ${m.observedInvalid} invalid raw-time records and ${m.observedUnknown} unknown-participation cases. Preserve their supplied values and flags; these are not additional missing cases and are not imputed.</p></section>`;
  }

  function healthDurationSummary(feature) {
    const m = feature.missingnessSummary;
    if (m?.kind !== 'health-duration-audited') return '';
    return `<section class="construction-details"><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} observed durations</strong>.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.eligible} eligible for later training-only duration imputation (${m.missingTime} missing time answers and ${m.invalidHours} invalid 40-hour answer); ${m.ineligible} with unknown participation remain NA and are not eligible for automatic imputation.</p><p>Impute eligible missing durations within 0–1,440 minutes using training data only. Preserve raw values and valid time information.</p><p><strong>${m.flaggedObserved} observed durations remain flagged</strong>: ${m.observedConflict} participation/time conflicts, ${m.observedInvalid} invalid raw-time records and ${m.observedUnknown} unknown-participation cases; ${m.observedOverlap} case has both a conflict and invalid raw time. Preserve their supplied values and flags; these are not additional missing cases and are not imputed.</p></section>`;
  }

  function travelDurationSummary(feature) {
    const m = feature.missingnessSummary;
    if (m?.kind !== 'travel-duration-audited') return '';
    return `<section class="construction-details"><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} observed durations</strong>.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.eligible} eligible for later training-only duration imputation (${m.missingTime} missing time answers and ${m.invalidHours} invalid-hour answers: 30, 30, 40 and 45 hours); ${m.ineligible} with unknown participation remain NA and are not eligible for automatic imputation.</p><p>Impute eligible missing durations within 0–1,440 minutes using training data only. Preserve raw values and valid time information.</p><p><strong>${m.flaggedObserved} observed durations remain flagged</strong>: ${m.observedConflict} participation/time conflicts, ${m.observedInvalid} invalid raw-time records and ${m.observedUnknown} unknown-participation cases; ${m.observedOverlap} case has both a conflict and invalid raw time. Preserve their supplied values and flags; these are not additional missing cases and are not imputed.</p></section>`;
  }

  function socialDurationSummary(feature) {
    const m = feature.missingnessSummary;
    if (m?.kind !== 'social-duration-audited') return '';
    return `<section class="construction-details"><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} observed durations</strong>.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.eligible} eligible for later training-only duration imputation (${m.missingTime} missing time answers and ${m.invalidHours} invalid 40-hour answers); ${m.ineligible} with unknown participation remain NA and are not eligible for automatic imputation.</p><p>Impute eligible missing durations within 0–1,440 minutes using training data only. Preserve raw values and valid time information.</p><p><strong>${m.flaggedObserved} observed durations remain flagged</strong>: ${m.observedConflict} participation/time conflicts, ${m.observedInvalid} invalid raw-time records and ${m.observedUnknown} unknown-participation cases; ${m.observedOverlap} case has both a conflict and invalid raw time. Preserve their supplied values and flags; these are not additional missing cases and are not imputed.</p></section>`;
  }

  function selfDurationSummary(feature) {
    const m = feature.missingnessSummary;
    if (m?.kind !== 'self-duration-audited') return '';
    return `<section class="construction-details"><h3>Available answers and missingness</h3><p>${m.respondents.toLocaleString()} respondents · <strong>${m.available.toLocaleString()} observed durations</strong>, including ${m.zero.toLocaleString()} zeros.</p><p><strong>${m.missing} missing (${m.percent.toFixed(2)}%)</strong>: ${m.eligible} eligible for later training-only duration imputation (${m.eligibleMissingTime} missing time answers and ${m.eligibleInvalidHours} invalid ${m.eligibleInvalidHourValue}-hour answer); ${m.ineligible} with unknown participation remain NA and are not eligible for automatic imputation.</p><p>Impute only the ${m.eligible} eligible durations using training data, within 0–1,440 minutes and consistent with valid time information. Preserve raw values.</p><p><strong>${m.flaggedObserved} observed durations remain flagged</strong>: ${m.observedConflict} participation/time conflicts, ${m.observedInvalid} invalid raw-time records and ${m.observedUnknown} unknown-participation cases, with ${m.observedOverlap} overlapping cases. These flags are separate from missing cases; preserve the observed durations and do not impute them.</p></section>`;
  }

  // Presentation notes only: source data, scoring rules and counts remain in F.
  const publicationReaderText = {
    'core:062': {
      meaning: 'How much of the respondent’s doctor or clinic costs insurance paid, with a separate category for no doctor visits.',
      creation: 'Use r12doctim, RAND’s prepared doctor-visit count, to establish whether visits occurred. Zero means no doctor visits. Positive counts and codes for positive visit ranges confirm visits. For respondents with visits, follow the three payment answers to distinguish none, some up to half, more than half but not all, and all. Unresolved visit status or required payment answers leave the category missing.',
    },
    'core:060': {
      meaning: 'Whether the respondent owns their main home and has a loan or credit line secured by it. No home means nonownership, including renting or living rent-free.',
      creation: 'Use the ownership answers first. For owners, distinguish a property-secured loan or home-equity credit line from explicit No answers to both. Confirmed nonowners with skipped loan questions receive No home. Keep unresolved or conflicting answers missing.',
      result: 'Three categories: No home; No home loan or credit line; Has home loan or credit line.',
    },
    'core:007': {
      meaning: 'How often the respondent drinks alcohol, from not currently drinking to drinking several days a week.',
      creation: 'First check whether the respondent currently drinks. For current drinkers, use their reported drinking days per week to distinguish less than weekly, one or two days, and three to seven days. Unresolved answers leave the category missing.',
    },
    'core:009': {
      meaning: 'How often the respondent does physical activity, taking account of how strenuous the activity is.',
      creation: 'Give points for how often the respondent does mild, moderate and vigorous activity. Multiply each by a weight for how strenuous it is, then add the three results. All three answers must be valid.',
      result: 'Score 0–22. Higher values mean more frequent activity, with greater weight given to more strenuous activity.',
    },
    'core:010': {
      meaning: 'Whether the respondent reported that a doctor had diagnosed Alzheimer’s disease, dementia or another serious memory impairment.',
      creation: 'Yes: either answer establishes a diagnosis. No: both answers establish no diagnosis. Otherwise, the result is missing. Corrections to earlier reports follow the coding rules in the technical details.',
    },
    'core:040': {
      meaning: 'Problems falling asleep, waking during the night, waking too early, or feeling unrested in the morning.',
      creation: 'Score all four answers so that more points mean more sleep problems, then add them. All four answers must be valid.',
      result: 'Score 0–8. Higher values mean more sleep problems.',
    },
    'core:041': {
      meaning: 'How many of eight long-term health conditions the respondent reported in 2014.',
      creation: 'Count each condition as present or absent, then add the eight results. All eight answers need a clear yes or no. The technical details explain how corrected reports and possible stroke reports are treated.',
      result: 'Count 0–8. Higher values mean more reported conditions.',
    },
    'core:043': {
      meaning: 'Waist size relative to height, using physical measurements.',
      creation: 'Convert waist and height to the same unit, then divide waist by height. Both measurements must be valid, and height must be greater than zero.',
      result: 'A ratio with no units. A higher value means a larger waist relative to height.',
    },
    'core:061': {
      meaning: 'Whether the respondent used hospital care or home-health services during the period asked about in the survey.',
      creation: 'Report service use if either answer is Yes. Report neither service used only when both answers are No. Otherwise, leave the result missing.',
    },
    'core:063': {
      meaning: 'How much of the respondent’s dental costs were paid by insurance, with a separate category for no dental visits.',
      creation: 'First check whether the respondent had a dental visit. If they did, combine the payment questions to distinguish no payment, two levels of partial payment, and full payment. A confirmed absence of dental visits receives its own category.',
    },
    'core:064': {
      meaning: 'Whether the respondent regularly takes prescription medication and, if so, how much of its cost insurance paid.',
      creation: 'First use ON175 to establish regular prescription-medication use. Code 5 gives “No regular prescription medication use”; codes 1 and 7 follow the payment questions. For users, ON433_6=No means insurance paid none; Yes to ON433_6 and ON434_6 means insurance paid all. If ON433_6=Yes and ON434_6=No, ON435_6 separates some payment of no more than half from payment of more than half but not all. Missing required answers remain missing; expected skipped follow-ups stay blank.',
    },
    'core:065': {
      meaning: 'Whether cost led the respondent to take less medication or miss needed medical care.',
      creation: 'Report a cost barrier if either problem is reported. Report neither problem only when both answers are No. Otherwise, leave the result missing.',
    },
    'core:066': {
      meaning: 'The household’s weekly cash spending on food at home and eating out.',
      creation: 'For respondents outside a nursing home, add the two valid weekly spending amounts. Keep valid zero amounts and use one shared total for the household. This measure excludes food bought with food-assistance benefits and meals at work or school.',
      result: 'Weekly household total: $0–11,100. Both spending amounts are required.',
    },
    'core:068': {
      meaning: 'Whether the household filed a federal tax return and listed individual deductions instead of taking the standard deduction.',
      creation: 'Combine the filing answer with the itemization answer to identify no return, a return without itemization, or a return with itemization. Unresolved or conflicting answers leave the category missing.',
    },
    'lb:034': {
      meaning: 'How positively the respondent expects things to turn out in the future.',
      creation: 'Score the six statements so that more points mean greater optimism. At least three answers are required. For the score calculation, replace any remaining blanks with that person’s average answer, then add all six. The original answers stay unchanged.',
      result: 'Score 6–36. Higher values mean greater optimism.',
    },
    'lb:049': {
      meaning: 'How happy, interested and content the respondent felt during activities they did yesterday.',
      creation: 'For each activity the respondent says they did, calculate a positive-feelings score from the ratings, then average the scores with equal weight. Leave activities they did not do out. Each performed activity needs a score; the errands score needs at least two of its three ratings.',
      result: 'Average 0–6. Higher values mean more positive feelings during the activities performed.',
    },
    'lb:056C': {
      meaning: 'How often the respondent gardens or does maintenance, cooks or bakes, does needlework, or works on hobbies.',
      creation: 'Score the four answers so that higher values mean more frequent activity, then average them. All four answers must be valid.',
      result: 'Average 0–6. Higher values mean more frequent creative activity.',
    },
    'lb:056S': {
      meaning: 'How often the respondent reads, does word games, plays cards or other games, writes, or uses a computer.',
      creation: 'Convert each activity frequency to a point score from zero to five, then add the five scores. All five answers must be valid. Taking an educational course is excluded from this measure.',
      result: 'Score 0–25. Higher values mean more frequent participation in these activities.',
    },
    'lb:058': {
      meaning: 'How frustrated, sad and bored the respondent felt during activities they did yesterday.',
      creation: 'For each activity the respondent says they did, calculate a negative-feelings score from the ratings, then average the scores with equal weight. Each activity score needs at least two of its three ratings. Leave activities they did not do out; every performed activity needs a score.',
      result: 'Average 0–6. Higher values mean more negative feelings during the activities performed.',
    },
    'lb:109': {
      meaning: 'The number of children, other family members and friends the respondent feels close to.',
      creation: 'For each group—children, other family members and friends—use the count only when the relationship answers support it. If the respondent clearly has no one in a group, a blank count contributes zero. Conflicting answers stay unresolved. Add the three counts; there is no cap during preparation.',
      result: 'A count of close people. A spouse or partner is excluded from these three questions.',
    },
    'lb:110': {
      meaning: 'Whether a working respondent wants to stop working but feels they must continue for money or health insurance.',
      creation: 'First check whether the respondent is working. For workers, “work lock” means wanting to stop but continuing because of money or health insurance. Yes to either reason qualifies; No to both means neither reason applies. Nonworkers have a separate category. Unclear or conflicting answers remain missing.',
    },
  };

  const readerPublicationNotes = {
    home_loan: ['Combining ownership and mortgage status into three categories in an HRS study: nonhomeowners, owners without mortgages and owners with mortgages.', 'We use the same three-part structure. Our last category is broader because OH056=1 includes a home-equity credit line even if unused. The paper does not specify this addition, our exact raw-item combination, conflict checks or imputation eligibility. The source questions and response values come from the original 2014 HRS Core Codebook, Section H: Housing.'],
    pa: ['Combining mild, moderate and vigorous activity using published frequency points and intensity weights.', 'We use the paper’s points and weights. Our calculation requires all three answers; the paper does not set this missing-answer rule. The score gives more weight to more strenuous activity.'],
    adrd_kim: ['Combining the two diagnosis questions so that either reported diagnosis identifies a case.', 'The paper follows new diagnoses over time and checks consistency across interviews. Our measure uses the 2014 answers: either Yes indicates a diagnosis, and No is assigned only when both answers are No.'],
    adrd_lee: ['Using either diagnosis question to identify Alzheimer’s disease or related dementia.', 'The paper uses diagnoses across multiple interviews and adds consistency rules. It does not validate our exact measure based on the 2014 interview alone.'],
    sleep: ['Adding four sleep answers after putting them on a common scoring direction.', 'The paper studied older adults using a different survey. We apply its scoring approach to these four HRS questions and require all four answers for this measure.'],
    burden: ['Counting the same eight types of doctor-diagnosed conditions in HRS.', 'Our count uses 2014 reports and requires all eight answers. It includes reports of possible stroke or transient ischemic attack. These details define our measure; the paper does not set them.'],
    arpawong: ['Using waist-to-height ratio in research on aging and DNA-based age markers.', 'The paper used measured waist-to-height ratio as part of a study of aging and DNA-based age markers. We keep the measured ratio itself. Unit conversion, checks for valid measurements and missing-value handling are specific to our measure.'],
    care_use: ['Combining several types of health-service use into one indicator.', 'The paper combines hospital, home-health and nursing-home use. Our measure combines hospital and home-health use; nursing-home use is excluded.'],
    dental: ['Using whether insurance paid any dental expenses to describe coverage among people who used dental care.', 'Our measure also distinguishes partial from full payment and adds a no-dental-visits category. The five categories follow the 2014 survey questions; the paper does not provide our full scoring rule.'],
    care_cost: ['Studying financial barriers across different types of medical care.', 'The paper uses a different survey, so it provides context for the topic rather than the scoring. Our two answers and missing-answer handling define this measure.'],
    food: ['Measuring household food spending from survey questions about what people buy and eat.', 'The paper discusses food-spending measurement in HRS, including a separate survey about household consumption. It does not test this exact total of two weekly spending questions.'],
    tax: ['Using tax itemization as financial information in research with HRS participants.', 'Our three categories combine the filing and itemization answers; unclear or conflicting answers remain missing. The paper does not define this calculation.'],
    koga_optimism: ['Scoring six statements about expectations for the future, with up to three missing answers allowed in the score.', 'We use the paper’s six-item sum, from 6 to 36. When at least three answers are present, that respondent’s average fills any blanks for this calculation. Any later estimate of missing final scores is a separate step and uses training data only.'],
    newton: ['Summarizing feelings for each activity and averaging across activities the respondent did.', 'The paper used 2012 activity ratings. We use the questions asked about activities in 2014. Our calculation gives activities equal weight, includes only activities the respondent says they did, and requires a score for each one.'],
    smith: ['Considering feelings separately for the activities people do during the day.', 'The paper provides background on feelings linked to daily activities, but it studied a different survey version. It does not establish this exact 2014 score or its missing-answer rule.'],
    bone_activity: ['Grouping gardening, cooking, needlework and hobbies, then averaging how often the respondent did them.', 'We use four creative activities, score their reported frequency from zero to six, and average them. The mapping to the 2014 questions and the requirement for all four answers define our measure.'],
    villalonga_cognitive_activity: ['Converting activity frequencies to points and adding them into a score.', 'The paper uses six activities and a score from 0 to 30. Our score uses five activities, leaves out education, ranges from 0 to 25, and requires all five answers.'],
    network: ['Summarizing close relationships with children, other family members and friends as network size.', 'For each group, we use its count only when the relationship answers support it. A confirmed absence contributes zero when the count is blank; conflicting answers stay unresolved. We add the three counts without a cap during preparation.'],
    job_lock: ['Using money or health-insurance reasons to identify workers who want to stop working but feel they must continue.', 'The paper uses earlier survey years. We apply the questions to 2014, put confirmed nonworkers in a separate category, and leave unclear or conflicting answers missing.'],
  };

  // One explanation before the references, using the drinking-frequency layout.
  const readerResearchIntroductions = {
    'core:062': ['How doctor visits and insurance payments are grouped', 'Fahle, McGarry and Skinner (2016) describe checking health-service use before estimating out-of-pocket medical expenses. Their paper informs the order of questions but does not define our five categories. We use r12doctim as documented in the RAND HRS Longitudinal File 2022 (V1) Documentation (May 2025), together with three payment answers from the HRS 2014 Final Release Codebook, Section N: Health Services and Insurance. The categories distinguish no doctor visits and four levels of insurance payment, splitting partial payment at more than half.'],
    'core:060': ['How home ownership and borrowing are grouped', 'The paper groups respondents as nonhomeowners, owners without mortgages and owners with mortgages. We use that structure with the HRS 2014 Final Release Codebook, Section H: Housing. Our borrowing category also includes a home-equity credit line, even if unused; ownership answers are checked first, and unclear or conflicting answers remain missing.'],
    'core:009': ['How physical activity is scored', 'The paper combines mild, moderate and vigorous activity using frequency points and intensity weights. We apply these points and weights to the prepared activity answers in the RAND HRS Longitudinal File 2022 (V1) Documentation (May 2025). More strenuous activity receives more weight, and all three answers are required.'],
    'core:010': ['How Alzheimer’s or dementia is identified', 'The papers use either reported diagnosis to identify Alzheimer’s or related dementia and check reports from repeated survey interviews. We use the 2014 answers documented in the RAND HRS Longitudinal File 2022 (V1) Documentation (May 2025). For this study, the 2014 measure is Yes if either answer indicates Alzheimer’s or dementia. It is No only if both answers clearly indicate No; otherwise, it is missing.'],
    'core:040': ['How sleep problems are scored', 'The paper adds four sleep answers after scoring them in the same direction. It studied older adults in a different survey. We apply that approach to the four sleep answers documented in the RAND HRS Longitudinal File 2022 (V1) Documentation (May 2025), requiring all four answers. Higher scores mean more sleep problems.'],
    'core:041': ['How long-term conditions are counted', 'The paper counts the same eight types of doctor-diagnosed conditions. We use the 2014 answers documented in the RAND HRS Longitudinal File 2022 (V1) Documentation (May 2025) and require all eight answers. Our count includes reports of possible stroke or transient ischemic attack.'],
    'core:043': ['How waist-to-height ratio is calculated', 'Arpawong et al. use measured waist-to-height ratio in research on aging and DNA-based age markers. We use the measured ratio itself, not a DNA-based estimate. The RAND HRS Longitudinal File 2022 (V1) Documentation (May 2025) describes the measurement variables; we convert them to the same unit and check both measurements before dividing waist by height.'],
    'core:061': ['How health-service use is identified', 'The paper combines hospital, home-health and nursing-home use. Our measure uses only hospital and home-health answers from the HRS 2014 Final Release Codebook. Either Yes establishes use; both answers must be No to establish neither service was used.'],
    'core:063': ['How dental-cost coverage is grouped', 'The paper uses whether insurance paid any dental expenses among people who used dental care. We also distinguish partial from full payment and give people with no dental visits a separate category. The five categories follow the dental-visit and payment questions in the HRS 2014 Final Release Codebook, Section N: Health Services and Insurance.'],
    'core:064': ['How prescription-drug insurance payment is grouped', 'McWilliams et al. use HRS reports of regular prescription use and insurance coverage. Their generous-versus-limited coverage groups support using both parts, but differ from our five categories; their nonusers also answer a hypothetical coverage question, while our first category is no regular use. Fahle et al. use whether insurance paid all, some or none when estimating medical spending, including prescription costs. This supports recording payment extent, but not our more-than-half split. Levy and Weir study where prescription coverage comes from, supporting the use of HRS drug-coverage information but not the amount insurance paid. Our five categories and the more-than-half split are specific to this measure.'],
    'core:065': ['How cost barriers to care are identified', 'The paper studies financial barriers to care in a different survey. We combine the medication and medical-care answers in the HRS 2014 Final Release Codebook: either reported problem establishes a cost barrier, while both answers must be No to establish neither problem. Unresolved answers remain missing.'],
    'core:066': ['How weekly food spending is calculated', 'The paper discusses food-spending measurement in HRS, including a separate household-consumption survey. Our measure adds the two weekly spending amounts in the HRS 2014 Final Release Codebook. Both amounts are required; food-assistance purchases and meals at work or school are excluded.'],
    'core:067': ['How usual place of care is grouped', 'The paper uses a category to describe the respondent’s usual place of care, including having no usual place. We combine the two questions in the HRS 2014 Final Release Codebook, Section N: Health Services and Insurance, into seven categories. A confirmed absence of a usual place receives its own category; unresolved or conflicting answers remain missing.'],
    'core:068': ['How tax filing is grouped', 'The paper uses tax itemization as financial information in HRS research. We combine filing and itemization answers from the HRS 2014 Final Release Codebook into three categories: no return, a return without itemization, or a return with itemization. Unclear or conflicting answers remain missing.'],
    'lb:034': ['How optimism is scored', 'Koga et al. use a six-item sum ranging from 6 to 36. We use the same approach: at least three answers are required, and the respondent’s average fills remaining blanks for the score calculation. The HRS Psychosocial and Lifestyle Questionnaire 2006–2022 User Guide (February 2023) identifies the statements and scoring direction. Any later imputation of missing final scores is a separate step.'],
    'lb:049': ['How positive activity feelings are scored', 'The papers describe feelings linked to daily activities; Newton et al. average activity scores using 2012 ratings. We use the 2014 activity questions documented in the HRS Psychosocial and Lifestyle Questionnaire 2006–2022 User Guide (February 2023). Activities receive equal weight, only confirmed performed activities are included, and each performed activity needs a score.'],
    'lb:056C': ['How creative activity is scored', 'The paper groups gardening, cooking, needlework and hobbies and averages their reported frequency. We map these four activities to the 2014 questions documented in the HRS Psychosocial and Lifestyle Questionnaire 2006–2022 User Guide (February 2023), score frequency from zero to six, and require all four answers.'],
    'lb:056S': ['How cognitive activity is scored', 'The paper converts activity frequencies to points and adds six activities for a score from 0 to 30. We use five activities from the 2014 questions documented in the HRS Psychosocial and Lifestyle Questionnaire 2006–2022 User Guide (February 2023), excluding education. Our score ranges from 0 to 25 and requires all five answers.'],
    'lb:058': ['How negative activity feelings are scored', 'The papers describe feelings linked to daily activities; Newton et al. average activity scores using 2012 ratings. We use the 2014 activity questions documented in the HRS Psychosocial and Lifestyle Questionnaire 2006–2022 User Guide (February 2023). Activities receive equal weight, only confirmed performed activities are included, and each performed activity needs a score.'],
    'lb:109': ['How close relationships are counted', 'The paper summarizes close relationships with children, other family members and friends as network size. We use the three counts documented in the HRS Psychosocial and Lifestyle Questionnaire 2006–2022 User Guide (February 2023), checking relationship presence first. Confirmed absence with a blank count contributes zero; conflicting answers stay unresolved. The total is not capped during preparation.'],
    'lb:110': ['How work lock is identified', 'The paper identifies workers who want to stop working but continue for money or health insurance, using earlier survey years. We use the 2014 questions documented in the HRS Psychosocial and Lifestyle Questionnaire 2006–2022 User Guide (February 2023). Either reason qualifies, confirmed nonworkers receive a separate category, and unclear or conflicting answers remain missing.'],
  };

  function readerEvidenceIntroduction(heading, explanation) {
    const copy = Object.values(readerCodebooks).reduce((text, title) => text.replaceAll(esc(title), `<span data-verbatim="true">${esc(title)}</span>`), esc(explanation));
    return `<div class="reader-evidence-intro"><h4>${esc(heading)}</h4><p>${copy}</p></div>`;
  }

  function hasPublicationReader(feature) {
    return Boolean(feature && (feature.entryId === 'core:067' || publicationReaderText[feature.entryId]) && (feature.scientificRationale?.publicationKeys || []).some(key => F.publications[key]));
  }

  function careReaderIcon(name) {
    const paths = {
      book: '<path d="M12 5v15M3 4c3-1 6-1 9 1 3-2 6-2 9-1v15c-3-1-6-1-9 1-3-2-6-2-9-1Z"/>',
      combine: '<path d="M3 5h4l5 7h9M3 19h4l5-7M17 8l4 4-4 4"/>',
      info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',
      document: '<path d="M14 3H5v18h14V8ZM14 3v5h5M8 12h8M8 16h8"/>',
    };
    return `<svg class="care-reader-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
  }

  function careReaderDetail(feature) {
    const m = feature.missingnessSummary;
    const papers = (feature.scientificRationale?.publicationKeys || []).map(key => F.publications[key]).filter(Boolean);
    const categories = feature.outputDescription.split(';').map(text => text.trim()).filter(text => text && text !== 'Missing');
    const evidence = papers.map(paper => `<article class="publication-card"><p class="publication-citation">${esc(paper.citation)}</p><p>${esc(paper.title)}</p><p><a href="${esc(paper.doiUrl)}" target="_blank" rel="noopener">Read the paper · DOI: ${esc(paper.doi)}</a></p></article>`).join('');
    return `<section class="detail-wrap final-detail care-reader" data-reader-entry="core:067">
      <header class="toolbar care-reader-header"><div><h2>Usual place of care</h2><p class="care-reader-meta"><code>${esc(feature.plannedVariableName)}</code> · core:067 · 2014 Health and Retirement Study</p></div><button data-final-clear-selection>Close detail</button></header>
      <section class="care-reader-intro" aria-label="What this measure means"><p>Where the respondent usually goes when sick or seeking health advice.</p><p class="care-reader-secondary">We combine two survey answers into one category for each respondent.</p></section>
      <section class="care-reader-section" aria-labelledby="care-making-heading"><h3 id="care-making-heading">${careReaderIcon('combine')}How we create the measure</h3>
        ${dependencyMap(feature, '', { inline: true })}
        <p>If the respondent reports no usual place, we use <strong>No usual place</strong>. Otherwise, we use the type of place they report. Unresolved answers leave the category missing.</p>
        <p class="care-reader-list-label">Possible categories</p><ul class="care-reader-categories">${categories.map(label => `<li>${esc(label)}</li>`).join('')}</ul>
      </section>
      <section class="care-reader-section" aria-labelledby="care-research-heading"><h3 id="care-research-heading">${careReaderIcon('book')}Research evidence</h3>${readerEvidenceIntroduction(...readerResearchIntroductions[feature.entryId])}<div class="rationale-publications">${evidence}</div></section>
      ${missingPart(feature, () => `<details class="care-reader-disclosure"><summary>${careReaderIcon('info')}<span>Missing results <span class="care-reader-secondary">· ${number(m.missing)} of ${number(m.respondents)} respondents (${m.percent.toFixed(2)}%)</span></span><span class="care-reader-chevron" aria-hidden="true"></span></summary><div class="care-reader-disclosure-body">
        ${readerMissingResults(feature)}
      </div></details>`)}
      <details class="care-reader-disclosure"><summary>${careReaderIcon('document')}<span>Survey questions and response codes</span><span class="care-reader-chevron" aria-hidden="true"></span></summary><div class="care-reader-disclosure-body">
        ${readerSurveyDetails(feature)}
      </div></details>
    </section>`;
  }

  function suppliedNumericalSourceMap(feature) {
    const identity = readerIdentity(feature);
    const rows = feature.measureExplanation.items.filter(item => !item.isComparison);
    const wrap = (text, width) => {
      const lines = [''];
      for (const word of String(text).split(/\s+/)) {
        const i = lines.length - 1;
        if (lines[i] && (lines[i] + ' ' + word).length > width) lines.push(word);
        else lines[i] += (lines[i] ? ' ' : '') + word;
      }
      return lines;
    };
    const height = Math.max(260, rows.length * 65 + 100);
    const targetY = 55 + Math.max(0, rows.length - 1) * 65 / 2;
    const paths = rows.map((row, i) => `<path class="dependency-edge support-edge" d="M330 ${55 + i * 65} C430 ${55 + i * 65},490 ${targetY},580 ${targetY}"><title>${esc(row.id.toLowerCase())} · Original information underlying the supplied RAND value</title></path>`).join('');
    const nodes = rows.map((row, i) => {
      const y = 55 + i * 65;
      const label = window.DIAGRAM_VARIABLE_LABELS?.[row.id] || row.label;
      return `<text x="22" y="${y}" class="map-node-label">${esc(row.id.toLowerCase())}</text><text x="22" y="${y + 18}" class="map-node-sub map-variable-meaning">${wrap(label, 38).map((line, j) => `<tspan x="22" dy="${j ? 15 : 0}">${esc(line)}</tspan>`).join('')}</text>`;
    }).join('');
    const name = wrap(identity.name, 35);
    const belowName = targetY + 22 + (name.length - 1) * 17;
    return `<section class="dependency-card expanded-map care-reader-map"><div class="card-head"><div><h4>${esc(feature.entryId)} · survey sources for the supplied RAND value</h4><p class="subtle">Original survey information → RAND-prepared value. We use the supplied value directly. Screening and follow-up fields are listed in the technical details.</p></div></div><div class="map-scroll"><svg class="dependency-svg" viewBox="0 0 930 ${height}" role="img" aria-label="Original survey sources underlying the supplied RAND ${esc(identity.variable)} value"><text x="22" y="22" class="map-column-title">SURVEY VARIABLES</text><text x="600" y="22" class="map-column-title">PLANNED MEASURE</text>${paths}${nodes}<text x="600" y="${targetY}" class="map-feature-label">${esc(feature.entryId)} · ${esc(identity.variable)}</text><text x="600" y="${targetY + 22}" class="map-node-sub">${name.map((line, j) => `<tspan x="600" dy="${j ? 17 : 0}">${esc(line)}</tspan>`).join('')}</text><text x="600" y="${belowName + 22}" class="map-node-sub">${esc(feature.numericalReview.range)}</text><text x="600" y="${belowName + 44}" class="map-node-sub">RAND · supplied value used directly</text></svg></div><div class="edge-legend"><span><i class="edge-dash"></i>Original information underlying the supplied RAND value</span></div></section>`;
  }

  function readerDependencyMap(feature) {
    if (feature.numericalReview) return suppliedNumericalSourceMap(feature);
    if (feature.categoricalReview?.rule === 'discrimination') feature = { ...feature,
      rawReferences: feature.categoricalReview.sourceIds.filter(id => /^OLB030M\d+$/.test(id))
        .map(id => ({ id, role: 'represented source/counterpart' })),
    };
    // Keep the existing source nodes, relationships and curved paths. The map
    // now belongs to the detail page, which already has a Close detail button.
    const map = dependencyMap(feature);
    const inputMap = feature.entryId === 'core:062' ? map
      .replace('survey variables used or referenced', 'variables used to create this measure')
      .replace('Each line shows how a survey answer contributes to the measure. 4 survey questions', 'One RAND-prepared visit variable and three survey payment answers. 4 input variables')
      .replace('SURVEY VARIABLES', 'INPUT VARIABLES') : map;
    return inputMap
      .replace(/<button\b[^>]*\bdata-final-clear-selection\b[^>]*>Close map<\/button>/g, '')
      .replace(/class="dependency-card expanded-map([^"]*)"/, 'class="dependency-card expanded-map care-reader-map$1"')
      .replace(/<h2>([\s\S]*?)<\/h2>/, '<h4>$1</h4>')
      .replace(/(<text\b[^>]*class="map-node-label"[^>]*>)([\s\S]*?)(<\/text>)/g, (_, start, body, end) => {
        const title = body.match(/^<title>[\s\S]*?<\/title>/)?.[0] || '';
        const visibleId = body.slice(title.length);
        return start + title + (feature?.entryId === 'core:010' ? visibleId : visibleId.toLowerCase()) + end;
      });
  }

  function publicationReaderDetail(feature) {
    const note = publicationReaderText[feature.entryId];
    const m = feature.missingnessSummary;
    const evidence = feature.latestEvidence;
    const projectRule = feature.entryId === 'core:010'
      ? 'For this study, the 2014 measure is Yes if either answer indicates Alzheimer’s or dementia. It is No only if both answers clearly indicate No; otherwise, it is missing.'
      : evidence.projectRule;
    const papers = (feature.scientificRationale?.publicationKeys || []).map(key => ({ key, paper: F.publications[key] })).filter(row => row.paper);
    const publicationUrls = new Set(papers.flatMap(({ paper }) => [paper.doiUrl, paper.primaryUrl]).filter(Boolean));
    const cards = papers.map(({ paper }) => {
      const link = paper.doi ? `Read the paper · DOI: ${esc(paper.doi)}` : `Read the paper${paper.locator ? ` · ${esc(paper.locator)}` : ''}`;
      const rxScope = feature.entryId === 'core:064' && paper.support
        ? `<p><strong>What it supports:</strong> ${esc(paper.support)}</p><p><strong>What it does not establish:</strong> ${esc(paper.limits)}</p>` : '';
      return `<article class="publication-card"><p class="publication-citation">${esc(paper.citation)}</p><p>${esc(paper.title)}</p><p><a href="${esc(paper.doiUrl || paper.primaryUrl)}" target="_blank" rel="noopener">${link}</a></p>${rxScope}</article>`;
    }).join('');
    const furtherReading = (evidence?.links || []).filter(link => /^https:\/\//.test(link.url) && !publicationUrls.has(link.url));
    const extraPapers = furtherReading.length ? `<p class="care-reader-secondary">Additional references: ${furtherReading.map(link => `<a href="${esc(link.url)}" target="_blank" rel="noopener">${esc(link.label)}</a>`).join(' · ')}</p>` : '';
    const categories = feature.latestComposite?.type === 'categorical'
      ? (feature.compositeCategoryLabels || feature.outputDescription.split(/\s*;\s*|\s+\/\s+/)).filter(label => !['Missing', 'NA'].includes(label)) : [];
    const usesRand = feature.randInputs?.length > 0;
    const randCopy = feature.entryId === 'core:010'
      ? 'We calculate this measure using RAND’s standardized versions of the survey answers. Their coding can differ from the original survey codes.'
      : feature.entryId === 'core:062'
        ? 'R12DOCTIM is the RAND-prepared visit-status input. Its source questions explain how RAND prepared it; this measure uses R12DOCTIM with the three original payment answers.'
        : 'We use survey-answer variables prepared by RAND. Their codes may differ from the codes shown for the original questions.';
    const researchNote = feature.entryId === 'core:007'
      ? readerEvidenceIntroduction('How drinking frequency is grouped', 'Beydoun et al. (2022) distinguish 1–2 from 3 or more drinking days per week. The RAND HRS 2022 Longitudinal codebook’s answers do not distinguish 1–3 days per month from other less-than-weekly drinking, so we use one “less than once a week” category. For confirmed current drinkers with missing frequency answers, we keep the category missing and mark it eligible for later imputation.')
      : readerEvidenceIntroduction(...readerResearchIntroductions[feature.entryId]);
    return `<section class="detail-wrap final-detail care-reader" data-reader-entry="${esc(feature.entryId)}">
      <header class="toolbar care-reader-header"><div><h2>${esc(feature.measureName)}</h2><p class="care-reader-meta"><code>${esc(feature.plannedVariableName)}</code> · ${esc(feature.entryId)} · 2014 Health and Retirement Study (HRS)</p></div><button data-final-clear-selection>Close detail</button></header>
      <section class="care-reader-intro" aria-label="What this measure means"><p>${esc(note.meaning)}</p></section>
      <section class="care-reader-section" aria-labelledby="reader-making-heading"><h3 id="reader-making-heading">${careReaderIcon('combine')}How we create the measure</h3>
        ${readerDependencyMap(feature)}<p>${esc(feature.entryId === 'core:010' ? projectRule : note.creation)}</p>
        ${usesRand ? `<p class="care-reader-secondary">${esc(randCopy)}</p>` : ''}
        ${note.result ? `<p class="care-reader-result">${esc(note.result)}</p>` : ''}
        ${categories.length ? `<p class="care-reader-list-label">Possible categories</p><ul class="care-reader-categories">${categories.map(label => `<li>${esc(label)}</li>`).join('')}</ul>` : ''}
      </section>
      <section class="care-reader-section" aria-labelledby="reader-research-heading"><h3 id="reader-research-heading">${careReaderIcon('book')}Research evidence</h3>${researchNote}<div class="rationale-publications">${cards}</div>${extraPapers}</section>
      ${missingPart(feature, () => `<details class="care-reader-disclosure"><summary>${careReaderIcon('info')}<span>Missing results <span class="care-reader-secondary">· ${number(m.missing)} of ${number(m.respondents)} respondents (${m.percent.toFixed(2)}%)</span></span><span class="care-reader-chevron" aria-hidden="true"></span></summary><div class="care-reader-disclosure-body">
        ${latestDecisionPanel(feature)}
      </div></details>`)}
      <details class="care-reader-disclosure"><summary>${careReaderIcon('document')}<span>Survey questions and response codes</span><span class="care-reader-chevron" aria-hidden="true"></span></summary><div class="care-reader-disclosure-body">
        ${readerSurveyDetails(feature)}
      </div></details>
    </section>`;
  }

  // Reader content uses the documented source paths. It does not modify the
  // feature inventory, construction instructions, or respondent summaries.
  const readerCodebooks = {
    rand: 'RAND HRS Longitudinal File 2022 (V1) Documentation (May 2025)',
    harmonized: 'Harmonized HRS Documentation — Version D (1992–2021), August 2023',
    guide: 'HRS Psychosocial and Lifestyle Questionnaire 2006–2022 User Guide (February 2023)',
    original: 'HRS 2014 Final Release Codebook',
  };
  const readerGuideSections = {
    '07': 'Q1: Social participation and activity engagement',
    '09': 'Q3–Q17: Social networks, relationships and social support',
    '11': 'Q18f–Q18k: Optimism and pessimism', '12': 'Q18l–Q18o: Hopelessness',
    '13': 'Q19: Loneliness', '14': 'Q20: Neighborhood disorder and social cohesion',
    '15': 'Q21–Q22: Personal control and mastery', '17': 'Q26: Positive and negative affect',
    '18': 'Q27: Religiosity and spirituality', '19': 'Q28: Self-perceptions of aging',
    '20': 'Q29–Q30: Everyday discrimination', '21': 'Q30: Reasons for everyday discrimination',
    '22': 'Q31: Personality traits', '24': 'Q32a: Need for cognition', '25': 'Q33: Purpose in life',
    '26': 'Q34: Satisfaction with different areas of life',
    '36': 'Q39–Q48: Experiences during the previous day', '39': 'Q51: Job lock',
    '40': 'Q52: Perceived ability to work', '41': 'Q53: Work and personal-life balance',
    '62': 'Deleted-over-time measures: feelings and pain during activities in 2014',
  };
  const readerSuppliedNames = {
    R12PMBMI: 'Measured body mass index', R12MSTAT: 'Marital status',
    R12PUFF: 'Lung function', R12GRP: 'Grip strength',
    R12BPSYS: 'Systolic blood pressure', R12BPDIA: 'Diastolic blood pressure',
    R12BPPULS: 'Pulse rate', R12RETEMP: 'Employment status', R12LBSATWLF: 'Life satisfaction',
    R12LBNEUR: 'Neuroticism', R12LBEXT: 'Extraversion', R12LBOPEN: 'Openness to experience',
    R12LBAGR: 'Agreeableness', R12LBCON10: 'Conscientiousness',
    R12LBLONELY11: 'Loneliness', R12LBPOSAFFECT: 'Positive feelings', R12LBNEGAFFECT: 'Negative feelings',
  };
  const codebookReaderNotes = {
    'core:033': ['The household’s total balance in checking, savings and money-market accounts, in dollars.', 'Use the reported OQ345 dollar amount as r12q345. Keep reported zeros, reported ranges, missing-value reasons and household-report flags. Use the raw answer because RAND’s alternative, H12WCHCK, uses age in imputation.'],
    'core:011': ['How long the respondent held a semi-tandem standing position during a balance test, with one foot partly in front of the other.', 'Keep the balance time supplied by RAND, measured from 0 to 10 seconds. A recorded zero is valid. Retain the recorded check flags; missing or unusable measurements stay NA with their reasons.'],
    'core:124A': ['Whether the respondent’s spouse or partner is named as a life-insurance beneficiary.', 'Use supplied r12lfinssp: 1 means Named; 0 means Not named. Label the no-insurance code (.n), confirmed by OT011=5, as No current life insurance. Keep other missing answers NA.'],
    'core:124B': ['Whether children, including stepchildren and children-in-law, are named as life-insurance beneficiaries.', 'Use supplied r12lfinsch: 1 means Named; 0 means Not named. Label the no-insurance code (.n), confirmed by OT011=5, as No current life insurance. Keep other missing answers NA.'],
    'core:124C': ['Whether grandchildren or their spouses or partners are named as life-insurance beneficiaries.', 'Use supplied r12lfinsgk: 1 means Named; 0 means Not named. Label the no-insurance code (.n), confirmed by OT011=5, as No current life insurance. Keep other missing answers NA.'],
    'core:124D': ['Whether other relatives, such as parents, siblings or in-laws, are named as life-insurance beneficiaries.', 'Use supplied r12lfinsrl: 1 means Named; 0 means Not named. Label the no-insurance code (.n), confirmed by OT011=5, as No current life insurance. Keep other missing answers NA.'],
    'core:124E': ['Whether other people or organizations are named as life-insurance beneficiaries.', 'Use supplied r12lfinsot: 1 means Named; 0 means Not named. Label the no-insurance code (.n), confirmed by OT011=5, as No current life insurance. Keep other missing answers NA.'],
    'core:060': ['Whether the respondent has a loan or credit line secured by their main home.', 'Combine the home-ownership, loan and credit-line answers. Distinguish having a home loan, having no home loan, and not owning a home.'],
    'core:062': ['How much of the respondent’s doctor or clinic costs insurance paid.', 'First check whether there were any doctor visits. For respondents with visits, combine the payment answers to distinguish no payment, partial payment and full payment.'],
    'core:064': ['How much of the respondent’s prescription costs insurance paid.', 'First check regular prescription use. For people who use prescriptions, combine the payment answers to distinguish no payment, partial payment and full payment.'],
    'lb:025': ['How many of four relationship groups are present: partner, children, other family and friends.', 'Check each relationship answer and its recorded supporting information. Add the four Yes/No answers only when all four are known.'],
    'lb:026': ['How much understanding, help and openness the respondent feels they receive from a partner.', 'First confirm that a partner is present. Score the three support answers so higher values mean more support, then average at least two valid answers.'],
    'lb:027': ['How often the respondent experiences demands, criticism, disappointment or irritation from a partner.', 'First confirm that a partner is present. Score the four answers so higher values mean more negative interactions, then average at least two valid answers.'],
    'lb:028': ['How much understanding, help and openness the respondent feels they receive from their children.', 'First confirm that the respondent has children. Score the three support answers so higher values mean more support, then average at least two valid answers.'],
    'lb:029': ['How often the respondent experiences demands, criticism, disappointment or irritation from their children.', 'First confirm that the respondent has children. Score the four answers so higher values mean more negative interactions, then average at least two valid answers.'],
    'lb:030': ['How much understanding, help and openness the respondent feels they receive from other family members.', 'First confirm that other family members are present. Score the three support answers so higher values mean more support, then average at least two valid answers.'],
    'lb:031': ['How often the respondent experiences demands, criticism, disappointment or irritation from other family members.', 'First confirm that other family members are present. Score the four answers so higher values mean more negative interactions, then average at least two valid answers.'],
    'lb:032': ['How much understanding, help and openness the respondent feels they receive from friends.', 'First confirm that the respondent has friends. Score the three support answers so higher values mean more support, then average at least two valid answers.'],
    'lb:033': ['How often the respondent experiences demands, criticism, disappointment or irritation from friends.', 'First confirm that the respondent has friends. Score the four answers so higher values mean more negative interactions, then average at least two valid answers.'],
    'lb:035': ['How hopeless the respondent feels about the future.', 'Average at least two valid answers to the four statements. Higher scores mean greater hopelessness.'],
    'lb:036': ['How much physical disorder the respondent reports in their neighborhood.', 'Average at least two valid answers to the four questions. Higher scores mean more neighborhood disorder.'],
    'lb:037': ['How connected and trusting the respondent feels their neighborhood is.', 'Score the four answers so higher values mean stronger social connections, then average at least two valid answers.'],
    'lb:038': ['How much the respondent feels that outside forces limit their control over life.', 'Average at least two valid answers to the five statements. Higher scores mean greater perceived constraints.'],
    'lb:039': ['How much control the respondent feels they have over their life.', 'Average at least two valid answers to the five statements. Higher scores mean greater mastery.'],
    'lb:040': ['How important religious beliefs and practices are in the respondent’s life.', 'Average at least two valid answers to the four questions. Higher scores mean greater religiosity.'],
    'lb:041': ['How positively the respondent views their own aging.', 'Put all eight answers in the same direction, so higher values mean more positive views of aging. Average at least four valid answers.'],
    'lb:042': ['How often the respondent experiences unfair treatment in everyday life.', 'Use the score supplied by Harmonized HRS. Its calculation uses at least one of six answers; higher scores mean more frequent discrimination.'],
    'lb:043': ['How much the respondent enjoys thinking and learning.', 'For this study, average the three answers only when all three are valid. Higher scores mean greater enjoyment of thinking.'],
    'lb:044': ['How willing the respondent is to engage in effortful thinking.', 'For this study, require all three answers. Reverse their direction, then average them so higher scores mean greater willingness to think effortfully.'],
    'lb:045': ['How much purpose and direction the respondent feels in life.', 'Use the seven-item score supplied by Harmonized HRS. Its calculation requires at least four valid answers; higher scores mean greater purpose in life.'],
    'lb:046': ['How enthusiastic, content and happy the respondent felt yesterday.', 'Use the positive-feelings score supplied by Harmonized HRS. Higher scores mean more positive feelings yesterday.'],
    'lb:047': ['How much the respondent experienced negative feelings yesterday.', 'Use the negative-feelings score supplied by Harmonized HRS. Higher scores mean more negative feelings yesterday.'],
    'lb:048': ['How tired, stressed and in pain the respondent felt yesterday.', 'Use the score supplied by Harmonized HRS. Higher scores mean more tiredness, stress and pain yesterday.'],
    'lb:050': ['How able a working respondent feels to meet the physical and mental demands of work.', 'First confirm that the respondent is working. Add all four ratings, requiring all four to be valid. Higher totals mean greater perceived ability to work.'],
    'lb:051': ['How much work interferes with the respondent’s personal life.', 'For working respondents, average the three answers only when all three are valid. Higher scores mean more interference from work.'],
    'lb:052': ['How much personal life interferes with the respondent’s work.', 'For working respondents, average the three answers only when all three are valid. Higher scores mean more interference from personal life.'],
    'lb:053': ['How much work improves the respondent’s personal life.', 'For working respondents, average the three answers only when all three are valid. Higher scores mean greater positive effects of work on personal life.'],
    'lb:054': ['How much personal life improves the respondent’s work.', 'For working respondents, average the three answers only when all three are valid. Higher scores mean greater positive effects of personal life on work.'],
    'lb:055C': ['How often the respondent has contact with children outside the household.', 'First confirm that the contact questions apply. Put the four types of contact on a common direction and average at least three valid answers. Higher scores mean more frequent contact.'],
    'lb:055F': ['How often the respondent has contact with other family members outside the household.', 'First confirm that the contact questions apply. Put the four types of contact on a common direction and average at least three valid answers. Higher scores mean more frequent contact.'],
    'lb:055R': ['How often the respondent has contact with friends outside the household.', 'First confirm that the contact questions apply. Put the four types of contact on a common direction and average at least three valid answers. Higher scores mean more frequent contact.'],
    'lb:056': ['Whether the respondent takes part in at least one of seven social activities at least monthly.', 'Combine the seven activity answers using the monthly threshold documented by Harmonized HRS. For this study, adult caregiving is excluded.'],
    'lb:060': ['How much pain the respondent felt during activities they did yesterday.', 'Use the seven supplied activity pain ratings and average the ratings for activities the respondent confirms doing. Every performed activity needs a rating. Errands are excluded.'],
    'lb:111': ['Minutes the respondent spent watching television yesterday.', 'Use the duration in minutes supplied by Harmonized HRS. Keep the recorded zero for confirmed nonparticipation.'],
    'lb:112': ['Minutes the respondent spent walking or exercising yesterday.', 'Use the duration in minutes supplied by Harmonized HRS. Keep the recorded zero for confirmed nonparticipation.'],
    'lb:113': ['Minutes the respondent spent on health-related activities yesterday.', 'Use the duration in minutes supplied by Harmonized HRS. Keep the recorded zero for confirmed nonparticipation.'],
    'lb:114': ['Minutes the respondent spent traveling or commuting yesterday.', 'Use the duration in minutes supplied by Harmonized HRS. Keep the recorded zero for confirmed nonparticipation.'],
    'lb:115': ['Minutes the respondent spent socializing with friends, neighbors or family yesterday.', 'Use the duration in minutes supplied by Harmonized HRS. Keep the recorded zero for confirmed nonparticipation.'],
    'lb:116': ['Minutes the respondent spent at home alone yesterday.', 'Use the duration in minutes supplied by Harmonized HRS. Keep the recorded zero for confirmed nonparticipation.'],
    'lb:117': ['Minutes the respondent spent running errands yesterday.', 'First check whether the respondent ran errands. For Yes, convert valid hours and minutes to a total of at most 1,440 minutes. For No, blank or zero-only time answers give zero; positive time with No remains a conflict.'],
  };

  function readerIdentity(feature) {
    if (feature.categoricalReview) return { variable: feature.categoricalReview.variable, name: feature.categoricalReview.title };
    const variable = String(feature.plannedVariableName || feature.outputColumn || feature.outputName || feature.rawReferences[0]?.id || '').toLowerCase();
    const first = feature.measureExplanation?.items.find(item => !item.isComparison) || feature.measureExplanation?.items[0];
    const name = feature.measureName || readerSuppliedNames[variable.toUpperCase()] || window.DIAGRAM_VARIABLE_LABELS?.[first?.id] || first?.label || feature.label;
    return { variable, name };
  }

  function readerDocuments(feature) {
    const refs = [...(feature.scientificRationale?.references || []),
      ...(feature.categoricalReview?.references || []).map(reference => ({ path: reference.replace(/:\d+$/, '') })),
      ...(feature.measureExplanation?.items || []).map(item => item.source), feature.suppliedDocumentation,
      ...(feature.latestEvidence?.links || []).map(link => ({ path: link.url, label: link.label }))].filter(Boolean);
    const docs = new Map();
    const add = (type, locator = '') => docs.set(`${type}:${locator}`, { type, title: readerCodebooks[type], locator });
    for (const ref of refs) {
      const path = decodeURIComponent(ref.path || '');
      if (path.includes('rand_hrs_longitudinal_docs/2022_v1/')) add('rand');
      else if (/harmonized_HRS|Harmonized HRS D/.test(path)) add('harmonized');
      else if (path.includes('hrs_saq_docs/2006_2022_markdown/')) {
        const section = path.match(/\/(\d\d)_[^/]+\.md/)?.[1];
        add('guide', readerGuideSections[section] || ref.label || 'Scoring instructions for this measure');
      } else if (path.includes('hrs_core/2014/')) {
        const section = path.match(/sections\/\d+_([a-z]+)_/)?.[1];
        add('original', section ? `Section ${section.toUpperCase()}` : 'Original 2014 survey questions');
      }
    }
    if (feature.outputType === 'RAND') add('rand');
    if (feature.outputType === 'Harmonized HRS') add('harmonized');
    const order = { rand: 0, harmonized: 0, guide: 1, original: 2 };
    return [...docs.values()].sort((a, b) => order[a.type] - order[b.type]);
  }

  function readerCodebookGuidance(feature) {
    const all = readerDocuments(feature);
    const docs = all.some(doc => doc.type !== 'original') ? all.filter(doc => doc.type !== 'original') : all;
    const { variable, name } = readerIdentity(feature);
    const inputs = (feature.headingInputIds || feature.randInputs || []).filter(id => /^r\d/i.test(id));
    const entries = ['RAND', 'Harmonized HRS'].includes(feature.outputType) ? [variable] : inputs;
    const beneficiaryGuidance = {
      'core:124B': ['child beneficiaries', 'The children group includes stepchildren, children-in-law, former stepchildren or children-in-law, deceased children and the codebook’s ambiguous child relationships.'],
      'core:124C': ['grandchild beneficiaries', 'The grandchildren group includes a grandchild’s spouse or partner.'],
      'core:124D': ['beneficiaries who are other relatives', 'This group includes parents, siblings, in-laws and other relatives specified in the codebook.'],
      'core:124E': ['other beneficiaries', 'This group includes non-relatives, organizations, professionals or helpers, late or former partners, and people whose relationship is unknown.'],
    }[feature.entryId];
    const sourceRule = (feature.entryId === 'core:124A'
      ? 'Harmonized HRS uses OT011, the full beneficiary list (OT017M1–M9), and relationship records. It codes 1 when the spouse or partner is named and 0 when they are not named. We retain these values and label .n with OT011=5 as No current life insurance. Other missing answers stay NA, with their original reasons preserved.'
      : beneficiaryGuidance
      ? `Harmonized HRS uses OT011, the full beneficiary list (OT017M1–M9), and relationship records. ${beneficiaryGuidance[1]} It codes 1 when someone in this group is named and 0 when no one in the group is named. We label .n with OT011=5 as No current life insurance. Other missing answers stay NA, with their original reasons preserved.`
      : feature.categoricalReview?.preparation || feature.latestEvidence?.sourceRule || (feature.outputType === 'raw'
      ? 'The codebook provides the original question, answer codes and survey instructions. We use the recorded answer directly.'
      : 'The documentation describes how the supplied measure is prepared and coded. We use its supplied value.'))
      .replace(/\bThe HRS SAQ guide\b/g, 'The user guide').replace(/\bthe HRS SAQ guide\b/g, 'the user guide')
      .replace(/\bThe SAQ guide\b/g, 'The user guide').replace(/\bthe SAQ guide\b/g, 'the user guide');
    const originalEntries = feature.outputType === 'raw' ? [variable] : feature.headingInputIds || [];
    const action = feature.outputType === 'raw' ? 'record' : feature.latestComposite?.type === 'categorical' || feature.formType === 'derived-categorical' ? 'group' : 'score';
    const heading = feature.numericalReview ? `How RAND prepares ${name.charAt(0).toLowerCase() + name.slice(1)}`
      : feature.entryId === 'core:124A' ? 'How Harmonized HRS identifies the spouse or partner'
      : beneficiaryGuidance ? `How Harmonized HRS identifies ${beneficiaryGuidance[0]}`
      : `How we ${action} ${name.charAt(0).toLowerCase() + name.slice(1)}`;
    return `<section class="care-reader-section reader-codebook-guidance" aria-label="Codebook guidance"><h3>${careReaderIcon('book')}Codebook guidance</h3>${feature.numericalReview || feature.entryId === 'core:011' ? '' : readerEvidenceIntroduction(heading, sourceRule)}<div class="rationale-publications">${docs.map(doc => `<article class="publication-card reader-codebook"><p class="publication-citation"><span data-verbatim="true">${esc(doc.title)}</span></p>${doc.locator ? `<p class="care-reader-secondary">${esc(doc.locator)}</p>` : ''}${doc.type !== 'original' && doc.type !== 'guide' && entries.length ? `<p class="care-reader-secondary">Variables: ${entries.map(id => `<code>${esc(id.toLowerCase())}</code>`).join(' · ')}</p>` : ''}${doc.type === 'original' && originalEntries.length ? `<p class="care-reader-secondary">Survey variables: ${originalEntries.map(id => `<code>${esc(id.toLowerCase())}</code>`).join(' · ')}</p>` : ''}</article>`).join('')}</div></section>`;
  }

  function directMissingGuidance(feature) {
    // Some supplied categorical measures have reviewed counts in their prose
    // instructions rather than a structured missingnessSummary. Retain those
    // instructions instead of suggesting that no count has been recorded.
    const sentences = splitSentences(String(feature.latestDirectDecision || ''));
    const handling = sentences.filter(sentence => /missing|unknown|refused|imput|review|checking|\.m\b|nonparticipation/i.test(sentence));
    return handling.map(sentence => `<p>${esc(readerSectionWording(sentence))}</p>`).join('');
  }

  function readerSourceMapping(feature) {
    const pairs = {
      'core:009': [['R12LTACTX', ['OC225']], ['R12MDACTX', ['OC224']], ['R12VGACTX', ['OC223']]],
      'core:010': [['R12ALZHE', ['OC272']], ['R12DEMEN', ['OC273']]],
      'core:040': [['R12SLEEPFAL', ['OC083']], ['R12SLEEPWKN', ['OC084']], ['R12SLEEPWKE', ['OC085']], ['R12SLEEPRT', ['OC086']]],
      'core:043': [['R12PMWAIST', ['OI907']], ['R12PMHGHT', ['OI834']]],
    }[feature.entryId] || feature.chronicInputs?.map(input => [input.id, [input.rawId]])
      || feature.relationshipPreparedInputs?.map(input => [input.id, [input.rawId]])
      || feature.activityInputs?.filter(input => input.supplied).map(input => [input.id, input.rawItems]);
    const prepared = ['RAND', 'Harmonized HRS'].includes(feature.outputType);
    const items = feature.measureExplanation?.items || [];
    const main = items.filter(item => !item.isComparison);
    const sources = main.length ? main : items;
    const groups = pairs || (prepared ? [[readerIdentity(feature).variable, sources.map(item => item.id)]] : []);
    if (!groups.length) return '';
    const preparedDocs = hasPublicationReader(feature) ? readerDocuments(feature).filter(doc => ['rand', 'harmonized'].includes(doc.type)) : [];
    const documentation = preparedDocs.length ? `<p class="care-reader-secondary">Prepared-variable documentation: ${preparedDocs.map(doc => `<span data-verbatim="true">${esc(doc.title)}</span>`).join('; ')}.</p>` : '';
    const provider = feature.outputType === 'RAND' || feature.randInputs?.length ? 'RAND'
      : feature.outputType === 'Harmonized HRS' || feature.activityInputs ? 'Harmonized HRS' : '';
    const heading = provider ? `How the ${provider} variables relate to the 2014 survey` : 'How the prepared variables relate to the 2014 survey';
    const explanation = provider
      ? `The prepared variables use ${provider}’s coding. The survey IDs identify the original 2014 questions.`
      : 'The prepared fields use recorded survey answers and supporting information. The survey IDs identify the original 2014 questions.';
    return `<section class="reader-source-mapping"><h4>${esc(heading)}</h4><ul>${groups.map(([id, rawIds]) => `<li><code>${esc(id.toLowerCase())}</code> corresponds to ${rawIds.filter(Boolean).map(rawId => `<code>${esc(feature.numericalReview ? rawId.toLowerCase() : rawId)}</code>${window.DIAGRAM_VARIABLE_LABELS?.[rawId] ? ` — ${esc(window.DIAGRAM_VARIABLE_LABELS[rawId])}` : ''}`).join('; ')}.</li>`).join('')}</ul><p class="care-reader-secondary">${esc(explanation)}</p>${documentation}</section>`;
  }

  function readerCodingRules(feature) {
    if (feature.entryId === 'core:060') return '<h4>How the answers are combined</h4><ul class="reader-coding-rules"><li>Ownership: <code>OH004=1</code>, <code>OH008=1/2</code> or <code>OH014=1/2/3</code>. Nonownership: <code>OH004=2/3</code>, <code>OH008=3</code> or <code>OH014=4/7</code>.</li><li>Keep the category NA if both ownership and nonownership are reported. Also keep NA if <code>OH024M1=5</code> is followed by a loan code 1–4 in <code>OH024M2</code> or <code>OH024M3</code>.</li><li>For confirmed owners, any loan code 1–4 in <code>OH024M1–M3</code>, or <code>OH056=1</code>, gives Has home loan or credit line.</li><li>For confirmed owners, <code>OH024M1=5</code> and <code>OH056=5</code>, with each extra loan position blank or 5, gives No home loan or credit line.</li><li>Confirmed nonownership with all loan and credit-line answers skipped gives No home. Otherwise keep NA. Preserve conflict flags; do not impute conflicting cases.</li></ul>';
    if (feature.entryId === 'core:010') return '<h4>How the answers are combined</h4><ul class="reader-coding-rules"><li>If either <code>r12alzhe</code> or <code>r12demen</code> is 1 or 3: Yes.</li><li>If both answers are 0 or 4: No.</li><li>Otherwise: missing. A value of 7 in <code>r12alzhe</code> alone does not establish No.</li></ul>';
    const explanation = feature.measureExplanation || {};
    const construction = readerSectionWording(explanation.finalConstruction || feature.construction);
    let rules = splitSentences(construction).filter(Boolean);
    if (feature.latestDirectDecision) rules = rules.filter(rule => !/missing|unknown|refused|imput|review|checking|\.m\b|nonparticipation/i.test(rule));
    if (feature.entryId === 'lb:001') rules = rules.filter(rule => !/^List and count|^Core OB000/.test(rule));
    rules.push(...(explanation.additionalRules || []).map(readerSectionWording));
    const markup = text => esc(text).replace(/\bR12[A-Z0-9_]+\b/g, id => `<code>${id.toLowerCase()}</code>`);
    return `<h4>How the answers are combined</h4><ul class="reader-coding-rules">${[...new Set(rules)].map(rule => `<li>${markup(rule)}</li>`).join('')}</ul>${explanation.itemTreatmentContext ? `<p>${esc(readerSectionWording(explanation.itemTreatmentContext))}</p>` : ''}${feature.auditInputNote ? `<p>${esc(readerSectionWording(feature.auditInputNote))}</p>` : ''}`;
  }

  function suppliedNumericalSurveyContext(feature, items) {
    const reviewed = feature.numericalReview;
    const physicalAccess = [['opmelig', 'oi800', 'oi802'], 'Eligibility, interview mode and consent for physical measurements.'];
    const bloodPressureChecks = [physicalAccess,
      [['oi662', 'oi663', 'oi961'], 'Arm safety and understanding of the blood-pressure procedure.'],
      [['oi854'], 'Whether blood-pressure measurement was completed.'],
      [['oi855m1', 'oi855m2', 'oi855m3', 'oi855m4', 'oi855m5'], 'Reasons blood-pressure measurement was not completed.'],
    ];
    const context = {
      'core:020': ['the reported number of doctor visits', [
        [['on148', 'on149', 'on150', 'on151'], 'Follow-up answers that establish a visit range when the exact count is unavailable.'],
        [['r12doctor'], 'RAND’s indicator of whether any doctor visits were reported.'],
      ]],
      'core:025': ['the reported chance of leaving an inheritance of at least $100,000', [
        [['op005', 'r12beq10k'], 'The reported and RAND-prepared chances of leaving at least $10,000; these determine whether the $100,000 question applies.'],
        [['op009'], 'Whether the respondent could answer questions using probabilities.'],
        [['r12ans3pq'], 'Whether the respondent answered the first three probability questions.'],
      ]],
      'core:042': ['measured height and weight', [physicalAccess,
        [['oi980', 'oi982'], 'Safety and understanding of the height and weight procedures.'],
        [['oi831', 'oi838'], 'Whether height and weight could be measured.'],
        [['oi832m1', 'oi839m1'], 'Recorded reasons height or weight was not measured.'],
        [['oc139'], 'Reported weight, used to check whether measured weight should have been collected.'],
        [['r12pmhght', 'r12pmwght'], 'RAND’s measured height and weight used to calculate BMI.'],
      ]],
      'core:045': ['three breathing-test results', [physicalAccess,
        [['oi964'], 'Understanding of the breathing test and whether it felt safe.'],
        [['oi804'], 'Whether at least one breathing-test attempt was completed.'],
        [['oi805m1', 'oi805m2', 'oi805m3', 'oi805m4', 'oi805m5'], 'Reasons the breathing test was not completed.'],
      ]],
      'core:046': ['four hand-grip strength readings', [physicalAccess,
        [['oi966', 'oi967'], 'Hand injury, pain or surgery, and which hand was affected.'],
        [['oi968'], 'Understanding of the grip-strength test and whether it felt safe.'],
        [['oi812'], 'Whether at least one grip-strength attempt was completed.'],
        [['oi813m1', 'oi813m2', 'oi813m3', 'oi813m4'], 'Reasons the grip-strength test was not completed.'],
      ]],
      'core:047': ['three systolic blood-pressure readings', bloodPressureChecks],
      'core:048': ['three diastolic blood-pressure readings', bloodPressureChecks],
      'core:049': ['three pulse readings', bloodPressureChecks],
    }[feature.entryId];
    const scoreTopics = {
      'lb:001': 'life satisfaction', 'lb:017': 'neuroticism', 'lb:018': 'extraversion',
      'lb:019': 'openness', 'lb:020': 'agreeableness', 'lb:021': 'conscientiousness',
      'lb:022': 'loneliness', 'lb:023': 'positive feelings', 'lb:024': 'negative feelings',
    };
    const [purpose, checks] = context || [`answers about ${scoreTopics[feature.entryId]}`, [
      [['r12lbelig'], 'Eligibility for the Leave-Behind questionnaire.'],
      [['r12lbcomp'], 'Whether an eligible respondent returned the Leave-Behind questionnaire.'],
    ]];
    const ids = items.map(item => `<code>${esc(item.id.toLowerCase())}</code>`).join(', ');
    return `<p>The HRS 2014 Final Release Codebook, ${esc(reviewed.section)}, documents ${ids}, which ${items.length === 1 ? 'records' : 'record'} ${esc(purpose)}. RAND uses these answers to prepare <code>${esc(reviewed.variable)}</code>.</p><ul>${checks.map(([ids, meaning]) => `<li>${ids.map(id => `<code>${esc(id)}</code>`).join(', ')}: ${esc(meaning)}</li>`).join('')}</ul><p>These supporting fields explain missing results and checks; they do not add planned measures.</p>`;
  }

  function categoricalCounterpartSurveyDetails(feature) {
    const reviewed = feature.categoricalReview;
    const items = feature.measureExplanation?.items || [];
    const main = items.filter(item => !item.isComparison || reviewed.sourceIds.includes(item.id));
    const related = items.filter(item => item.isComparison && !reviewed.sourceIds.includes(item.id));
    const sections = [...new Set(readerDocuments(feature).filter(doc => doc.type === 'original').map(doc => doc.locator).filter(Boolean))];
    const intro = `The HRS 2014 Final Release Codebook${sections.length ? ', ' + sections.join('; ') : ''}, documents the original questions below.`;
    const displayed = new Set(main.map(item => item.id));
    const supporting = reviewed.sourceIds.filter(id => !displayed.has(id) && reviewed.purposes[id]);
    const groups = [];
    const grouped = new Set();
    if (reviewed.rule === 'discrimination') {
      groups.push(['OLB030M1–M11', 'the full reason list; any reason can appear in any position']);
      groups.push(['OLB029A–F', 'reported discrimination experiences; 6=Never']);
      reviewed.sourceIds.filter(id => /^OLB0(?:29|30)/.test(id)).forEach(id => grouped.add(id));
    }
    if (reviewed.rule === 'beneficiary_harmonized') {
      groups.push(['OT011', 'life-insurance ownership; 1=Yes, 5=No']);
      groups.push(['OT017M1–M9', 'all nine beneficiary-answer positions']);
      reviewed.sourceIds.filter(id => /^OT0(?:11|17)/.test(id)).forEach(id => grouped.add(id));
    }
    if (supporting.some(id => /^OI877M/.test(id))) {
      groups.push(['OI877M1–M5', 'recorded reasons for not completing the balance test']);
      supporting.filter(id => /^OI877M/.test(id)).forEach(id => grouped.add(id));
    }
    groups.push(...supporting.filter(id => !grouped.has(id)).map(id => [id, reviewed.purposes[id]]));
    const checks = groups.length ? `<ul>${groups.map(([id, purpose]) => `<li><code>${esc(id)}</code>: ${esc(purpose)}.</li>`).join('')}</ul><p>These fields explain how the supplied category and missing-value checks were established; they are not additional selected measures.</p>` : '';
    const questions = measureItems(main.map(item => ({ ...item,
      operationalization: reviewed.provider === 'Core'
        ? `Use this answer with the screening rules above to prepare ${reviewed.variable}.`
        : `Original survey information used by ${reviewed.provider} to prepare ${reviewed.variable}. Use the supplied category and the rules above.`,
    })), 'Survey questions and checks').replace('<h3>Survey questions and checks</h3>', '');
    const relatedQuestions = measureItems(related.map(item => ({ ...item,
      operationalization: `Related survey question shown for comparison with ${reviewed.variable}.`,
    })), 'Related survey questions shown for comparison')
      .replace('<h3>Related survey questions shown for comparison</h3>', '<p><strong>Related survey questions shown for comparison</strong></p>');
    const codeRows = `<div class="measure-item-table"><table><thead><tr><th scope="col">Stored value or condition</th><th scope="col">Category</th></tr></thead><tbody>${reviewed.codes.map(([value, label]) => `<tr><td><code>${esc(value)}</code></td><td>${esc(label)}</td></tr>`).join('')}</tbody></table></div>`;
    return `<p class="reader-formula"><code>${esc(reviewed.variable)}</code></p><h4>How the measure is prepared and used</h4><p>${esc(reviewed.preparation)}</p>${codeRows}<p>${esc(reviewed.brief)}</p><h4>Survey questions and checks</h4><p>${esc(intro)}</p>${checks}${questions}${relatedQuestions}`;
  }

  function readerSurveyDetails(feature) {
    if (feature.remainingCategoryReview) {
      const r = feature.remainingCategoryReview;
      const questions = measureItems(feature.measureExplanation.items, 'Survey questions and checks')
        .replace('<h3>Survey questions and checks</h3>', '');
      const codeRows = `<div class="measure-item-table"><table><thead><tr><th scope="col">Source response or condition</th><th scope="col">Stored category</th></tr></thead><tbody>${r.codes.map(([code, label]) => `<tr><td><code>${esc(code)}</code></td><td>${esc(label)}</td></tr>`).join('')}</tbody></table></div>`;
      const checks = r.checks.length ? `<ul>${r.checks.map(([id, purpose]) => `<li><code>${esc(id)}</code>: ${esc(purpose)}.</li>`).join('')}</ul><p>These supporting fields explain eligibility, household reporting and missing-value checks; they do not add planned measures.</p>` : '';
      return `<p class="reader-formula"><code>${esc(r.variable)}</code> ← <code>${esc(r.source)}</code> · ${esc(r.title)}</p><h4>How the measure is prepared and used</h4><p>${esc(r.preparation)}</p>${codeRows}${r.categoryNote ? `<p>${esc(r.categoryNote)}</p>` : ''}<p>Keep unknown, refused, invalid and unexplained blank answers NA, with their recorded reasons, unless a specific assignment above applies.</p><h4>Survey questions and checks</h4><p>The HRS 2014 Final Release Codebook, ${esc(r.section)}, documents <code>${esc(r.source)}</code>, the original question used for this measure. The source question and response codes appear below.</p>${checks}${questions}`;
    }
    if (feature.categoricalReview) return categoricalCounterpartSurveyDetails(feature);
    const identity = readerIdentity(feature);
    const items = feature.measureExplanation?.items || [];
    const main = items.filter(item => !item.isComparison), related = items.filter(item => item.isComparison);
    const inputs = feature.headingInputIds?.length ? feature.headingInputIds : main.map(item => item.id);
    const formula = identity.variable + (feature.outputType === 'raw' || !inputs.length ? '' : ` ← ${inputs.map(id => id.toLowerCase()).join(' + ')}`);
    if (feature.retainedDirectCategory) {
      const r = feature.retainedDirectCategory;
      const questions = measureItems(main, 'Survey questions and checks').replace('<h3>Survey questions and checks</h3>', '');
      return `<p class="reader-formula"><code>${esc(r.variable)}</code> ← <code>${esc(r.source)}</code></p><h4>How the measure is prepared and used</h4><p>${esc(r.construction)}</p><div class="measure-item-table"><table><thead><tr><th scope="col">OQ133 response</th><th scope="col">Stored category</th></tr></thead><tbody><tr><td><code>1</code></td><td>Yes</td></tr><tr><td><code>2</code></td><td>Yes, more than one (volunteered)</td></tr><tr><td><code>5</code></td><td>No</td></tr></tbody></table></div><p>For value 2, the respondent said Yes and volunteered that they had more than one property. Values 8 (don’t know/not ascertained), 9 (refused) and blank remain NA. Use a shared household answer only when reports agree; a blank does not mean No.</p><h4>Survey questions and checks</h4><p>The HRS 2014 Final Release Codebook, Section Q: Assets and Income, documents <code>OQ133</code>. It asks about other real estate, such as land, rental property or money owed on a land contract or mortgage. It excludes the main or second home and business or farm real estate.</p><ul><li><code>OX007_R</code>: 1 or 3 identifies the household financial respondent.</li><li><code>OA028</code>: identifies nursing-home residence for checking whether the question applies.</li></ul><p>These fields help check who reported the household answer and whether the question applied.</p>${questions}`;
    }
    if (feature.retainedNumericalReview) {
      const r = feature.retainedNumericalReview;
      const questions = measureItems(main, 'Survey questions and checks')
        .replace('<h3>Survey questions and checks</h3>', '');
      const checks = r.checks.map(([ids, purpose]) => `<li>${ids.split('; ').map(id => `<code>${esc(id)}</code>`).join(', ')}: ${esc(purpose)}.</li>`).join('');
      return `<p class="reader-formula"><code>${esc(r.variable)}</code> ← <code>${esc(r.source)}</code> · ${esc(r.valueLabel)}</p><h4>How the measure is prepared and used</h4><p>${esc(r.preparation)}</p><h4>Survey questions and checks</h4><p>The HRS 2014 Final Release Codebook, ${esc(r.section)}, documents <code>${esc(r.source)}</code>, the original question used for this measure. The following fields explain the question and its checks:</p><ul>${checks}</ul><p>These supporting fields explain whether the question was asked and how to interpret missing values; they do not add planned measures.</p>${questions}`;
    }
    if (feature.entryId === 'core:033') {
      const questions = measureItems(main, 'Survey questions and checks')
        .replace('<h3>Survey questions and checks</h3>', '');
      return `<p class="reader-formula"><code>r12q345</code> ← <code>OQ345</code> · Total household account balance (US dollars)</p><h4>How the measure is prepared and used</h4><p>Use the reported dollar amount in <code>OQ345</code> as <code>r12q345</code>. Higher values mean a larger account balance; no reversal is needed. Convert <code>99999998</code> (don’t know/not ascertained) and <code>99999999</code> (refused) to NA while preserving their meanings.</p><p>Keep reported ranges separately. Do not replace missing amounts with zero or a range midpoint. Use the raw answer because RAND’s alternative, <code>H12WCHCK</code>, uses age in imputation.</p><h4>Survey questions and checks</h4><p>The HRS 2014 Final Release Codebook, Section Q: Assets and Income, documents the account questions:</p><ul><li><code>OQ344</code>: whether the household has checking, savings or money-market accounts; 1=Yes, 5=No, 8=Don’t know/not ascertained, 9=Refused. Certificates of deposit are excluded.</li><li><code>OQ345</code>: total account balance in dollars.</li><li><code>OQ346</code>, <code>OQ347</code>, <code>OQ348</code>: lower bound, upper bound and result of the follow-up range questions.</li><li><code>OX007_R</code>, <code>R12FINR</code>: identify the household financial respondent and support household-report checks.</li></ul><p>These supporting fields explain whether an amount was asked and how to interpret missing values.</p>${questions}`;
    }
    if (feature.entryId === 'core:001') {
      const sourceItems = main.map(item => ({ ...item,
        operationalization: 'Source question for r12shlt. Retain RAND’s supplied categories and missing-value reasons.',
      }));
      const questions = measureItems(sourceItems, 'Survey questions and checks')
        .replace('<h3>Survey questions and checks</h3>', '<h4>Survey questions and checks</h4><p>The HRS 2014 Final Release Codebook, Section C: Physical Health, documents <code>OC001</code>, which asks respondents to rate their health as excellent, very good, good, fair or poor. This is the original question used in <code>r12shlt</code>.</p>');
      return `<p class="reader-formula"><code>r12shlt</code> ← <code>OC001</code></p><h4>How the measure is prepared and used</h4><p>RAND prepares <code>r12shlt</code> from <code>OC001</code>, keeping the five health categories below. Use the supplied value directly; higher codes mean poorer health. No reversal is needed. Preserve RAND’s missing-value reasons.</p>${questions}`;
    }
    if (feature.entryId === 'core:017') {
      const sourceItems = main.map(item => ({ ...item,
        numericMeaning: 'Reported number of plans; 0 = none.',
        operationalization: 'Source question for r12prpcnt.',
      }));
      const questions = measureItems(sourceItems, 'Survey questions and checks')
        .replace('<h3>Survey questions and checks</h3>', '<h4>Survey questions and checks</h4><p>The HRS 2014 Final Release Codebook, Section N: Health Services and Insurance, documents <code>on023</code>, which asks how many private health-insurance plans the respondent has, excluding long-term-care insurance. This question provides the reported count used in <code>r12prpcnt</code>.</p>');
      return `<p class="reader-formula"><code>r12prpcnt</code> · whole-number plan count</p><h4>How the measure is prepared and used</h4><p>RAND prepares <code>r12prpcnt</code> from <code>ON023</code>, the number of private health-insurance plans, excluding long-term-care insurance. We use the supplied count, including zero for no plans, and preserve recorded check flags.</p>${questions}`;
    }
    if (feature.numericalReview) {
      const reviewed = feature.numericalReview;
      const sourceItems = main.map(item => ({ ...item,
        operationalization: `Source question for ${reviewed.variable}.`,
      }));
      const questions = measureItems(sourceItems, 'Survey questions and checks')
        .replace('<h3>Survey questions and checks</h3>', `<h4>Survey questions and checks</h4>${suppliedNumericalSurveyContext(feature, main)}`);
      const use = reviewed.score
        ? `Keep supplied scores on the ${reviewed.bounds} scale, including scores based on partial answers, and preserve check flags.`
        : reviewed.physical
        ? 'Use the supplied value and preserve check flags. Missing or unusable measurements stay NA with their recorded reasons.'
        : reviewed.preparation;
      const relatedQuestions = measureItems(related, 'Related survey questions shown for comparison')
        .replace('<h3>Related survey questions shown for comparison</h3>', '<p><strong>Related survey questions shown for comparison</strong></p>');
      return `<p class="reader-formula"><code>${esc(identity.variable)}</code> · ${esc(reviewed.range)}</p><h4>How the measure is prepared and used</h4><p>${esc(reviewed.randRule)} ${esc(use)}</p>${questions}${relatedQuestions}`;
    }
    if (feature.entryId === 'core:011') {
      const sourceItems = main.map(item => ({ ...item, operationalization: 'Source question for r12balsemi.' }));
      const questions = measureItems(sourceItems, 'Original survey question and response codes')
        .replace('<h3>Original survey question and response codes</h3>', '');
      return `<p class="reader-formula"><code>r12balsemi</code> · seconds, 0–10</p><h4>How the measure is prepared and used</h4><p>Keep the supplied RAND value. Zero is valid only when it is a recorded test result. Missing or unusable measurements remain NA, with the recorded reason preserved. Keep check flags attached to observed measurements.</p><h4>Survey questions and checks</h4><p>The HRS 2014 Final Release Codebook, Section I: Physical Measures, documents <code>oi880</code>, the recorded semi-tandem balance time used in <code>r12balsemi</code>. The following fields explain whether the test was performed.</p><ul><li><code>opmelig</code>, <code>oi800</code>, <code>oi802</code>: physical-measure eligibility and consent.</li><li><code>oi970</code>, <code>oi616</code>, <code>oi971</code>: balance-test screening and safety.</li><li><code>oi879</code>, <code>oi876</code>: holding the position for the full time and completing the test.</li><li><code>oi877m1</code>–<code>oi877m5</code>: recorded reasons for not completing the test.</li></ul><p>These supporting fields explain missing results and checks; they do not add planned measures.</p>${questions}`;
    }
    const drink = feature.entryId === 'core:007';
    const drinkDetails = '<h4>How the RAND variables relate to the 2014 survey</h4><ul><li><code>r12drink</code> (RAND-prepared current-drinking variable) corresponds to <code>OC128</code> (“Ever drink alcohol?”).</li><li><code>r12drinkd</code> (RAND-prepared drinking-frequency variable) corresponds to <code>OC129</code> (“Number of days per week—drink alcohol”).</li></ul><p class="care-reader-secondary">The r12 names are RAND-prepared variables; the OC numbers identify the original 2014 survey questions.</p><h4>How the answers are combined</h4><ul class="reader-coding-rules"><li>If <code>r12drink = 0</code>: Not currently drinking.</li><li>If <code>r12drink = 1</code>: Use <code>r12drinkd</code> to assign 0, 1–2, or 3–7 drinking days per week.</li></ul>';
    const values = feature.suppliedCategoryValues ? `<h4>Supplied answer codes</h4><ul>${feature.suppliedCategoryValues.map(row => `<li><code>${esc(row.value)}</code> — ${esc(row.meaning)}</li>`).join('')}</ul>` : '';
    const support = feature.supportingInputs?.length ? `<h4>Supporting relationship information</h4><ul>${feature.supportingInputs.map(row => `<li><code>${esc(row.id.toLowerCase())}</code> — ${esc(row.label)}</li>`).join('')}</ul>` : '';
    const clocks = feature.harmonizedInputs?.length ? `<h4>Prepared clock-time inputs</h4><ul>${feature.harmonizedInputs.map(input => `<li><code>${esc(input.id.toLowerCase())}</code> — ${esc(input.label)}. ${esc(input.operationalization)}</li>`).join('')}</ul>` : '';
    const visitNote = feature.entryId === 'core:062' ? '<h4>How the RAND visit variable relates to the 2014 survey</h4><p><code>r12doctim</code> is RAND’s prepared doctor-visit measure, based on <code>on147</code> and routed follow-up answers <code>on148</code>–<code>on151</code>. Those questions explain how RAND prepared the variable; we use <code>r12doctim</code> itself with the original payment answers <code>on433_4</code>, <code>on434_4</code> and <code>on435_4</code>.</p><p>Source: RAND HRS Longitudinal File 2022 (V1) Documentation (May 2025), Section B: Health, doctor visits. A value of 0 means no visits. Positive numbers and codes .E, .F, .G, .H, .I, .K and .L confirm visits. Code .B (0–5 visits) and other missing values leave visit status unresolved. Preserve these codes when determining visit status.</p>' : '';
    const rxContext = feature.entryId === 'core:064' ? '<h4>Context item (not part of the measure)</h4><p><code>on472</code> is the interviewer’s prescription-medication introduction/check (“Earlier you said/You have mentioned you are taking prescription medications”; code 1 = CONTINUE). It is not the medication-use answer, is not included in the formula, and is not used as a predictor or imputed.</p>' : '';
    const limits = [...new Set([...(feature.scientificRationale?.limits || []), feature.caveat].filter(Boolean))];
    return `<p class="${feature.entryId === 'core:010' ? 'adrd-formula' : 'reader-formula'}"><code>${esc(formula)}</code></p>${visitNote}${drink ? drinkDetails : readerSourceMapping(feature) + readerCodingRules(feature)}${rxContext}${clocks}${values}${support}${measureItems(main, 'Original survey questions and response codes')}${measureItems(related, 'Related survey questions shown for comparison')}${limits.length ? `<details class="reader-interpretation"><summary>Interpretation notes</summary><ul>${limits.map(limit => `<li>${esc(limit)}</li>`).join('')}</ul></details>` : ''}`;
  }

  function prescriptionPaymentReaderFeature(feature) {
    // Reader-only overlay: add the use-status question to the diagram and
    // equation while leaving stored inventory, scoring and counts unchanged.
    const sourcePath = '01_codebook_metadata/hrs_core/2014/sections/16_n_health_services_and_insurance.md';
    const on175 = {
      id: 'ON175', role: 'scoring/construction input', label: 'TAKE RX DRUGS REGULARLY',
      wording: 'Do you regularly take prescription medications?',
      responses: [
        { value: '1', meaning: 'YES' },
        { value: '5', meaning: 'NO' },
        { value: '7', meaning: 'MEDICATIONS KNOWN (assigned)' },
        { value: '8', meaning: "DK (Don't Know); NA (Not Ascertained)" },
        { value: '9', meaning: 'RF (Refused)' },
        { value: 'Blank', meaning: 'INAP (Inapplicable); Partial Interview' },
      ],
      source: { path: sourcePath, line: 7030 }, isComparison: false,
      // Keep this page-local source addition static: the generated raw-field
      // inventory links ON175 to another measure, not this new reader path.
      documentationOnly: true, numericMeaning: '', responseNote: '',
      operationalization: 'Code 5 with expected blank payment follow-ups establishes no regular prescription medication use. Codes 1 or 7 continue to the insurance-payment questions; unresolved use status remains missing.',
    };
    const items = [on175, ...feature.measureExplanation.items.filter(item => item.id !== 'ON175')];
    const existingRefs = feature.rawReferences.filter(ref => ref.id !== 'ON175');
    return {
      ...feature,
      headingInputIds: ['ON175', 'ON433_6', 'ON434_6', 'ON435_6'],
      rawReferences: [{ id: 'ON175', role: 'scoring/construction input' }, ...existingRefs],
      measureExplanation: { ...feature.measureExplanation, items },
      scientificRationale: {
        ...feature.scientificRationale,
        publicationKeys: ['rxpay_mcwilliams', 'rxpay_fahle', 'rxpay_levy_weir'],
      },
    };
  }

  function doctorPaymentReaderFeature(feature) {
    // Verified equivalent to the raw visit-follow-up rule for every respondent.
    // Keep the prepared input local to this page; do not add an inventory entry.
    const recordedCount = F.features.flatMap(row => row.measureExplanation.items).find(item => item.id === 'ON147');
    const payments = ['ON433_4', 'ON434_4', 'ON435_4'];
    const construction = 'R12DOCTIM=0: No doctor visits. Positive R12DOCTIM or a positive-visit range code (.E, .F, .G, .H, .I, .K or .L) confirms visits. For confirmed visitors, ON433_4=5: Insurance paid none; ON433_4=1 and ON434_4=1: Insurance paid all; ON433_4=1 and ON434_4=5: ON435_4=5 means some, no more than half, and ON435_4=1 means more than half, not all. Unresolved visit status, including .B (0–5 visits), or missing required payment answers leaves the category missing. Keep expected skips blank.';
    return { ...feature,
      docpayVisitInputs: [{ id: 'R12DOCTIM', label: 'Doctor visits (RAND-prepared count and ranges)' }],
      docpaySourceLabels: { R12DOCTIM: 'Doctor visits (RAND-prepared)', ON433_4: 'Any insurance payment', ON434_4: 'All costs paid by insurance', ON435_4: 'More than half paid by insurance' },
      headingInputIds: ['R12DOCTIM', ...payments],
      rawReferences: ['R12DOCTIM', ...payments].map(id => ({ id, role: 'scoring/construction input' })),
      construction,
      naHandling: ['Of the 121 missing categories, 110 have confirmed visits and are eligible for later imputation of required payment answers, followed by recalculation. For the other 11, resolve r12doctim visit status first; only confirmed visitors proceed to payment-answer imputation. A resolved zero gives No doctor visits. Preserve known visit ranges, keep expected payment skips blank and do not impute the final category separately.'],
      measureExplanation: { ...feature.measureExplanation, finalConstruction: construction,
        itemTreatmentContext: '', additionalRules: [],
        items: [{ ...recordedCount, operationalization: 'Original survey documentation for the RAND-prepared r12doctim input. Use r12doctim, including its visit-range codes, to establish visit status.' }, ...feature.measureExplanation.items.filter(item => payments.includes(item.id))] },
      scientificRationale: { ...feature.scientificRationale, publicationKeys: ['doctor_payment_fahle'],
        references: [...feature.scientificRationale.references, { path: '01_codebook_metadata/rand_hrs_longitudinal_docs/2022_v1/markdown/pages_0201_0300.md', line: 4650, label: 'RAND doctor-visit count and range codes' }] },
    };
  }

  function featureDetail(feature) {
    if (feature.entryId === 'core:062') feature = doctorPaymentReaderFeature(feature);
    if (feature.entryId === 'core:064') feature = prescriptionPaymentReaderFeature(feature);
    if (feature.entryId === 'core:067') return careReaderDetail(feature);
    if (hasPublicationReader(feature) && publicationReaderText[feature.entryId]) return publicationReaderDetail(feature);
    const identity = readerIdentity(feature);
    const custom = codebookReaderNotes[feature.entryId];
    const prepared = ['RAND', 'Harmonized HRS'].includes(feature.outputType);
    const meaning = feature.remainingCategoryReview?.title || feature.retainedDirectCategory?.title || feature.retainedNumericalReview?.meaning || feature.numericalReview?.meaning || custom?.[0] || (feature.suppliedResponses ? feature.sourceDescription
      : `This measure describes ${identity.name[0].toLowerCase() + identity.name.slice(1)} in the 2014 survey.`);
    const creation = feature.remainingCategoryReview?.preparation || feature.retainedDirectCategory?.construction || feature.retainedNumericalReview?.preparation || feature.categoricalReview?.preparation || feature.numericalReview?.preparation || custom?.[1] || (prepared
      ? `Use the value supplied by ${feature.outputType === 'RAND' ? 'RAND' : 'Harmonized HRS'}. The original survey questions document where it comes from.`
      : 'Use the recorded answer and its documented response codes.');
    const mSummary = feature.missingnessSummary;
    const missingLabel = Number.isFinite(mSummary?.missing) && Number.isFinite(mSummary?.respondents)
      ? ` · ${number(mSummary.missing)} of ${number(mSummary.respondents)} respondents (${Number(mSummary.percent).toFixed(2)}%)` : '';
    const categories = feature.compositeCategoryLabels || [];
    return `<section class="detail-wrap final-detail care-reader" data-reader-entry="${esc(feature.entryId)}">
      <header class="toolbar care-reader-header"><div><h2>${esc(identity.name)}</h2><p class="care-reader-meta"><code>${esc(identity.variable)}</code> · ${esc(feature.entryId)} · 2014 Health and Retirement Study (HRS)</p></div><button data-final-clear-selection>Close detail</button></header>
      <section class="care-reader-intro" aria-label="What this measure means"><p>${esc(meaning)}</p></section>
      <section class="care-reader-section" aria-label="How we create the measure"><h3>${careReaderIcon('combine')}How we create the measure</h3>${readerDependencyMap(feature)}<p>${esc(creation)}</p>${categories.length ? `<p class="care-reader-list-label">Possible categories</p><ul class="care-reader-categories">${categories.map(label => `<li>${esc(label)}</li>`).join('')}</ul>` : ''}${feature.replacesEntryId === 'core:124' ? beneficiaryGroupSwitch(feature) : ''}</section>
      ${readerCodebookGuidance(feature)}
      ${missingPart(feature, () => `<details class="care-reader-disclosure"><summary>${careReaderIcon('info')}<span>Missing results<span class="care-reader-secondary">${esc(missingLabel)}</span></span><span class="care-reader-chevron" aria-hidden="true"></span></summary><div class="care-reader-disclosure-body">${readerMissingResults(feature)}</div></details>`)}
      <details class="care-reader-disclosure"><summary>${careReaderIcon('document')}<span>Survey questions and response codes</span><span class="care-reader-chevron" aria-hidden="true"></span></summary><div class="care-reader-disclosure-body">
        ${readerSurveyDetails(feature)}${feature.replacesEntryId === 'core:124' && !feature.categoricalReview ? beneficiarySourceDetails(feature, false) : ''}
      </div></details>
    </section>`;
  }

  function featureStep(state, navigate) {
    return `<section class="final-map-shell">${featureView(state)}</section>`;
  }

  function render(state, navigate) {
    if (!F || !D) return '<p class="warning">The information for this view is missing. Rebuild it using <code>python3 -B build_metadata.py</code>.</p>';
    const step = ['sources', 'raw', 'features'].includes(state.finalStep) ? state.finalStep : 'sources';
    state.finalStep = step;
    const content = step === 'sources' ? sourceView(state) : step === 'raw' ? rawView(state) : featureStep(state, navigate);
    return presentationMarkup(`<header class="view-heading"><h1>Measures planned for analysis</h1><p class="lede">${F.counts.featureCoreEntries} Core measures + ${F.counts.featureLBEntries} LB measures = ${F.features.length} distinct measures to be used in the modeling analysis.</p></header>${stepButtons(state)}${content}`);
  }

  function wire(root, state, navigate) {
    const all = (selector, handler) => root.querySelectorAll(selector).forEach(element => element.addEventListener('click', handler));
    all('[data-measure-source]', event => navigate({ finalStep:'features', finalCollection:'All', finalFilterOutput:event.currentTarget.dataset.measureSource, finalSearch:'', finalFilterGroup:'', finalFilterForm:'', finalFilterCaveat:'', finalGroup:'', finalEntry:'', finalId:'', finalPage:1 }));
    const showExclusions = () => navigate({ view: 'final', finalStep: 'sources', finalOrigin: state.finalOrigin, finalGroup: '', finalId: '', finalEntry: '', finalPage: 1, finalSearch: '', finalFilterGroup: '', finalFilterMapping: 'outside' });
    all('[data-final-exclusions]', showExclusions);
    all('[data-final-category]', event => navigate({view:'final',finalStep:'sources',finalOrigin:state.finalOrigin,finalFilterMapping:event.currentTarget.dataset.finalCategory,finalGroup:'',finalFilterGroup:'',finalSearch:'',finalId:'',finalEntry:'',finalPage:1}));
    root.querySelectorAll('g[data-final-exclusions]').forEach(element => element.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); showExclusions(); } }));
    all('[data-final-used-origin]', event => navigate({ finalStep: 'raw', finalOrigin: event.currentTarget.dataset.finalUsedOrigin, finalGroup: '', finalId: '', finalEntry: '', finalPage: 1, finalSearch: '' }));
    all('[data-final-step]', event => navigate({ finalStep: event.currentTarget.dataset.finalStep, finalGroup: '', finalId: '', finalEntry: '', finalPage: 1, finalSearch: '', finalFilterGroup: '', finalFilterOutput: '', finalFilterForm: '', finalFilterRole: '', finalFilterCaveat: '', finalFilterAvailability: '', finalFilterAdditional: '', finalFilterMapping: '' }));
    all('[data-final-origin]', event => {
      const origin = event.currentTarget.dataset.finalOrigin;
      if (state.finalStep === 'features') navigate({ finalCollection: origin, finalEntry: '', finalId: '', finalPage: 1, finalSearch: '' });
      else navigate({ finalOrigin: origin, finalGroup: '', finalId: '', finalEntry: '', finalPage: 1, finalSearch: '', finalFilterMapping: '' });
    });
    all('[data-final-collection]', event => navigate({ finalCollection: event.currentTarget.dataset.finalCollection, finalEntry: '', finalId: '', finalPage: 1 }));
    all('[data-final-group]', event => navigate({ finalGroup: event.currentTarget.dataset.finalGroup === state.finalGroup ? '' : event.currentTarget.dataset.finalGroup, finalFilterMapping: '', finalId: '', finalEntry: '', finalPage: 1 }));
    all('[data-final-raw]', event => navigate({ finalId: event.currentTarget.dataset.finalRaw, finalEntry: '', finalStep: state.finalStep === 'features' ? 'features' : 'raw' }));
    all('[data-final-source]', event => navigate({ finalId: event.currentTarget.dataset.finalSource, finalEntry: '', finalStep: 'sources' }));
    all('[data-final-entry]', event => {
      navigate({ finalEntry: event.currentTarget.dataset.finalEntry, finalId: '', finalStep: 'features' });
      scrollToSelectedMeasure();
    });
    all('[data-final-flow-group]', event => navigate({ finalGroup: event.currentTarget.dataset.finalFlowGroup, finalFilterMapping: event.currentTarget.dataset.finalFlowBranch, finalId: '', finalEntry: '', finalPage: 1, finalSearch: '' }));
    all('[data-final-branch]', event => navigate({ finalGroup: '', finalFilterMapping: event.currentTarget.dataset.finalBranch, finalId: '', finalEntry: '', finalPage: 1 }));
    all('[data-final-clear-selection]', () => navigate({ finalId: '', finalEntry: '' }));
    all('[data-final-page]', event => navigate({ finalPage: Number(event.currentTarget.dataset.finalPage) }));
    all('[data-final-reset]', () => navigate({ finalSearch: '', finalFilterGroup: '', finalFilterOutput: '', finalFilterForm: '', finalFilterRole: '', finalFilterCaveat: '', finalFilterAvailability: '', finalFilterAdditional: '', finalFilterMapping: '', finalPage: 1, finalGroup: '' }));
    const search = root.querySelector('[data-final-search]');
    if (search) search.oninput = event => {
      const position = event.target.selectionStart;
      navigate({ finalSearch: event.target.value, finalPage: 1 }, true);
      const next = root.querySelector('[data-final-search]');
      if (next) { next.focus(); next.setSelectionRange(position, position); }
    };
    root.querySelectorAll('[data-final-filter]').forEach(element => element.addEventListener('change', event => {
      const key = event.currentTarget.dataset.finalFilter;
      const map = { group: 'finalFilterGroup', output: 'finalFilterOutput', form: 'finalFilterForm', role: 'finalFilterRole', caveat: 'finalFilterCaveat', availability: 'finalFilterAvailability', additional: 'finalFilterAdditional', mapping: 'finalFilterMapping', sort: 'finalSort' };
      navigate({ [map[key]]: event.currentTarget.value, finalPage: 1 });
    }));
    root.querySelectorAll('svg [role="button"]').forEach(element => element.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); element.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
    }));
  }

  window.FINAL_DECISION_VIEW = { render, wire, scientificDetail, sourceReason, measureWhy, presentationText, presentationMarkup, scrollToSelectedMeasure };
})();
