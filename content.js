// BrightWell Training — course content.
// Edit freely. Rules:
//  • id      → also the video filename (id + ".mp4"). Don't change after trainees start.
//  • task    → text: a trainee writes a response · { text, kind:'tick' } a "Tick completed" box ·
//              { text, kind:'upload' } a file upload · { text, minChars } a short text answer.
//  • quiz    → list of questions. The FIRST option is always the correct one; the site shuffles them.
//              { multi: N } = multiple-answer question: the first N options are correct (checkboxes).
//              { pending: 10 } = assessment not written yet (shown as "coming soon", doesn't block progress).
//  • links   → links shown under the video: { label, url }. url 'CFG:NAME' reads BW_CONFIG.NAME (hidden if empty).
//  • video:false → section has no video (e.g. a module assessment).
//  • captions→ optional URL to a .srt/.vtt file; default is the video path with .en.srt. Set false to disable.
//  • lessons → sub-videos under one heading: { title, lessons: [ {id,…}, … ] } → numbered 3.2.1, 3.2.2 …
// Draft questions must be reviewed by an SME before launch.

const PCC_MAP = { label: 'PCC map', url: 'https://docs.google.com/spreadsheets/d/17jXUkcCOHp54RHEsNG3irsXvGyQc9Wz5KpwwtzL7BsA/edit?usp=sharing' };
const PCM_GUIDE = { label: 'PCM guidelines', url: 'https://docs.google.com/document/d/15StF9MF7kmWuGo4b01Puxu5XMHbihvvU16-D65w5iXQ/edit?usp=sharing' };
const SYS_PCC = { label: 'PCC', url: 'https://pointclickcare.com/login/' };
const SYS_TC = { label: 'ThoroughCare', url: 'https://bwhc1.secure.thoroughcare.com/users/sign_in' };
const SYS_PF = { label: 'PracticeFusion', url: 'https://static.practicefusion.com/apps/ehr/index.html#/login' };
const SYS_MC = { label: 'MatrixCare', url: 'https://nhc.matrixcare.com/Login.jsp' };
const TASK_PORTAL = { label: 'Task portal', url: 'https://script.google.com/a/macros/innovativewsbpo.com/s/AKfycbwfN_kkjTNFWSUiK90KFrAME1ZRT1wna3SezMRLqltJR553WXLmNQzM_BVYVDYmt-Xy/exec' };
const PT_SHEET = { label: 'Training pt’s information (Google Sheet)', url: 'CFG:TRAINING_PT_SHEET_URL' };

window.BW_MODULES = [
  { title: 'Introduction', sections: [
    { id: 'm1-scribe-role', title: 'Introduction', minutes: 12,
      summary: 'The role of medical scribe, SNF, pt population, EHR Systems.',
      quiz: [
        { q: 'What is the primary benefit of a medical scribe navigating the Electronic Health Record (EHR) in real time?', options: ['It allows the healthcare provider to focus entirely on direct patient care rather than data entry.', 'It automatically submits the superbill to the insurance company.', 'It allows the scribe to diagnose the patient’s condition.', 'It eliminates the need for the provider to review the patient’s history.'] },
        { q: 'Which of the following is a core responsibility of a medical scribe?', options: ['Retrieving and tracking data such as active medications, labs, and imaging from the chart.', 'Performing physical therapy routines with long-term residents.', 'Independently creating and signing clinical orders.', 'Administering medications to patients in the SNF.'] },
        { q: 'What type of care does a Skilled Nursing Facility (SNF) provide?', options: ['24-hour medical, nursing, and rehabilitative care for geriatric patients needing intensive monitoring.', 'Outpatient pediatric care and vaccinations.', 'Independent living apartments with no medical oversight.', 'Emergency surgical interventions.'] },
        { q: 'What are the two primary goals of the Chronic Care Management (CCM) program?', options: ['Patient stabilization and readmission prevention.', 'Rapid discharge and reducing medication costs.', 'Diagnosing new illnesses and emergency triage.', 'Surgical recovery and physical therapy.'] },
        { q: 'In the Brightwell workflow, what is the scope of focus for each patient’s monthly follow-up?', options: ['1 chronic condition per patient.', 'All conditions listed in the patient’s medical history.', 'Only the condition with the most recent hospital visit.', 'Up to 3 chronic conditions per patient.'] }
      ] },
    { id: 'm1-ccm-detail', title: 'CCM in Detail',
      summary: 'The Workflow of Brightwell and CCM.',
      quiz: [
        { q: 'Which pt is eligible for the PCM (CCM) program?', options: ['A current resident with an active chronic condition, a medication that manages it (scheduled, or PRN only for COPD or asthma) and an active Practice Fusion profile', 'A current resident with an active chronic condition such as hypertension, managed by a PRN medication only, and an active Practice Fusion profile', 'A pt who was discharged from the facility, but still has an active chronic condition, a scheduled medication and an active Practice Fusion profile', 'A current resident with an acute condition expected to resolve within 30 days, a scheduled medication and an active Practice Fusion profile'] },
        { q: 'What is the minimum time that must be logged per pt per month to meet the CCM billing requirement?', options: ['60 minutes', '20 minutes', '30 minutes', '90 minutes'] },
        { q: 'Which baseline numbers should be tracked for each pt?', options: ['BP, Weight and HbA1c', 'BP, Pulse and Temperature', 'Weight, O2 sat and GFR', 'HbA1c, LDL and TSH'] },
        { q: 'How many SMART goals should be set for the pt?', options: ['At least 2 SMART goals according to the CCM condition', '1 SMART goal covering all of the pt’s conditions', 'At least 2 SMART goals for every condition in the pt’s medical history', 'SMART goals are only needed for Scratch pts'] },
        { q: 'What is the difference between a Follow Up pt and a Scratch pt?', options: ['A Scratch pt is documented in TC for the first time (new profile and initial assessment), while a Follow Up pt already has a profile and needs the monthly updates only', 'A Follow Up pt is new to the program, while a Scratch pt has been enrolled for months', 'A Scratch pt has no chronic conditions, while a Follow Up pt has at least 2', 'There is no difference; both follow the same documentation steps'] }
      ] },
    // Hidden for now: uncomment to restore section 1.3 "3 Example Conditions".
    // { id: 'm2-conditions', title: '3 Example Conditions',
    //   summary: 'The monitoring parameters of HTN, COPD and Depression.',
    //   links: [{ label: 'Outline of Care', url: 'https://docs.google.com/spreadsheets/d/1fMM8aA0m-hctRFn0ZLxi33pCnjZh7z-JdDqqRr0ZXRE/edit?usp=sharing' }, { label: 'CCM Tool', url: 'https://ccmclinical.pages.dev/' }, PT_SHEET],
    //   quiz: [
    //     { q: 'Which of the following represents a gap in care for a Hypertensive Pt?', multi: 3, options: ['BP was last monitored 3 days ago', 'The pt is following a Consistent Carbohydrates diet', 'In last KFTs, GFR was 28.8', 'KFTs were last monitored 4 months ago'] },
    //     { q: 'The reference range for BP for Hypertensive pt is:', options: ['Below 140/90 and above 90/60', 'Below 130/90 and above 110/70', 'Below 120/80 and above 110/70'] },
    //     { q: 'PHQ score should be monitored every ….. for depression Pts:', options: ['1 month', '2 month', '3 month', 'Twice a month'] },
    //     { q: 'Which of the following represents a gap in care for a COPD Pt?', multi: 3, options: ['O2 sat reading of 84%', 'Pt didn’t receive pneumococcal vaccination', 'No spirometry testing found for the pt', 'Pt’s O2 sat is only monitored on weekly basis'] },
    //     { q: 'Which of the following Scenarios requires escalation:', options: ['Pt showing signs and symptoms of hypertensive emergency', 'Pt’s BP reading of 128/78 at the monthly review', 'Pt’s PHQ score is unchanged from last month', 'Pt’s O2 sat reading of 96% on room air'] }
    //   ] },
    { id: 'm1-reference', title: 'Reference Material',
      summary: 'The reference materials you will use on shift. All links are in the Reference tab.',
      links: [{ label: 'Outline of Care', url: 'https://docs.google.com/spreadsheets/d/1fMM8aA0m-hctRFn0ZLxi33pCnjZh7z-JdDqqRr0ZXRE/edit?usp=sharing' }, { label: 'CCM Tool', url: 'https://ccmclinical.pages.dev/' }, PCM_GUIDE] }
  ]},
  { title: 'PCC Navigation', sections: [
    { id: 'm3-login-profile', title: 'Login and Locating Pt’s Profile', minutes: 10,
      summary: 'Sign in to PointClickCare, choose the right facility and open the correct resident.',
      links: [SYS_PCC, PT_SHEET, PCC_MAP],
      task: 'Locate this pt’s profile on PCC.' },
    { id: 'm3-eligibility-checks', title: 'Eligibility Checks', minutes: 12,
      summary: 'Confirm active diagnoses in PCC and decide whether the resident meets CCM criteria.',
      links: [PT_SHEET],
      quiz: [
        { q: 'Where in PCC do you verify the resident’s diagnoses?', options: ['Med Diag', 'Census', 'Progress Notes only', 'Face sheet photo'] },
        { q: 'Which diagnoses count toward eligibility?', options: ['Active chronic diagnoses', 'Resolved diagnoses', 'Any diagnosis ever recorded', 'Family history entries'] },
        { q: 'The list shows only resolved conditions. What next?', options: ['The resident does not meet criteria — flag per process', 'Enroll anyway', 'Add diagnoses yourself', 'Use last year’s list'] }
      ],
      task: 'Check the eligibility of the training pt.' },
    { title: 'Formulating the Care Plan’s Problem Note', lessons: [
      { id: 'm2-pn-condition-meds', title: 'Condition and Medications',
        summary: 'Document the CCM condition and its medications.',
        links: [{ label: 'Problem Note Library', url: 'CFG:PROBLEM_NOTE_LIBRARY_URL' }],
        task: 'Document the CCM condition and its medication in the box below and submit it.' },
      { id: 'm2-pn-adherence', title: 'Medication Adherence',
        summary: 'Document the pt’s medication adherence.',
        task: 'Document the pt adherence in the box below and submit it.' },
      { id: 'm2-pn-lifestyle', title: 'Lifestyle Modifications',
        summary: 'Document the pt’s lifestyle modifications.',
        task: 'Document pt’s lifestyle modifications in the box below and submit it.' },
      { id: 'm2-pn-labs-vitals', title: 'Trending of Labs and Vitals',
        summary: 'Trend the pt’s labs and vitals.',
        task: 'Trend the pt’s labs and vitals in the box below and submit it.' },
      { id: 'm2-pn-risks', title: 'Gaps in Care and Complications',
        summary: 'Document gaps in care, risk factors, complications and symptoms.',
        task: 'Document the Gaps in Care, Risk Factors, Complications and Symptoms in the box below and submit it.' },
      { id: 'm2-pn-visits', title: 'Falls and Provider Visits',
        summary: 'Document fall history, fall risk and provider visits.',
        task: 'Document Falls and Provider Visits in the box below and submit it.' },
      { id: 'm2-pn-changes', title: 'Hospitalizations, Referrals and Escalation',
        summary: 'Document hospitalizations / ER visits, referrals, medication changes and escalations.',
        task: 'Document Hospitalizations / ER visits, Referrals, Medication changes and Escalations in the box below and submit it.' }
    ]},
    { id: 'm2-pn-full', title: 'Submit the Complete Problem Note', video: false,
      summary: 'Put every part from 2.3 together into one problem note for the training pt.',
      task: 'Submit the whole problem note for this pt in the box below.' }
  ]},
  { title: 'TC Navigation', sections: [
    // Video files for this module keep their m4-… names.
    { id: 'm4-create-profile', title: 'Creating a Patient Profile', minutes: 10,
      summary: 'Set up a new resident in ThoroughCare without duplicates and with matching demographics.',
      links: [SYS_TC],
      task: { minChars: 10, text: 'Create a Pt profile on ThoroughCare using your OWN NAME and DATE OF BIRTH (for Example: Ahmed Mohamed, 10/10/2000) instead of the pt’s name and DOB, fill the remaining information (facility, provider, care manager, sex) according to the pt information you have. And submit in the box below the name and DOB of the pt profile you created. You will use this pt profile for the rest of the module to complete the training pt’s task as a Scratch pt.' } },
    { title: 'Enrollment and Consent, Initial Pt Assessment', lessons: [
      { id: 'm4-enrollment-consent', title: 'Enrollment and Consent', minutes: 8,
        summary: 'Enroll the resident in the CCM program and record consent before any service is billed.',
        task: { kind: 'tick', text: 'Enroll the pt, then Tick completed.' } },
      { id: 'm4-ghq', title: 'General Health Questionnaire', minutes: 8,
        summary: 'Complete the General Health Questionnaire that opens the initial assessment.',
        task: { kind: 'tick', text: 'Complete the General Health Questionnaire, then Tick completed.' } },
      { id: 'm4-support', title: 'Support', minutes: 6,
        summary: 'Record the resident’s support network and care contacts.',
        task: { kind: 'tick', text: 'Complete the Support section, then Tick completed.' } },
      { id: 'm4-allergies', title: 'Allergies', minutes: 6,
        summary: 'Enter the resident’s allergies so they match the PCC chart.',
        task: { kind: 'tick', text: 'Complete the allergies section, then Tick completed.' } },
      { id: 'm4-medications', title: 'Medications', minutes: 8,
        summary: 'Build the medication list in TC from the current active orders in PCC.',
        task: { kind: 'tick', text: 'Complete the Medications section, then Tick completed.' } },
      { id: 'm4-numbers', title: 'Numbers to Track', minutes: 6,
        summary: 'Set the vitals and labs to follow for each chronic condition.',
        task: { kind: 'tick', text: 'Complete the Numbers to Track section, then Tick completed.' } }
    ]},
    { title: 'Updating Clinical Data', lessons: [
      { id: 'm4-conditions-allergies', title: 'Conditions and Allergies', minutes: 8,
        summary: 'Keep conditions and allergies in TC in line with the current PCC chart.',
        task: { kind: 'tick', text: 'Complete the Conditions and Allergies section in Clinical data, then Tick completed.' } },
      { id: 'm4-labs-meds-imm', title: 'Lab Results, Medications and Immunizations', minutes: 10,
        summary: 'Update lab results, medications and immunizations from PCC.',
        task: { kind: 'tick', text: 'Complete the Lab Results, Medications and Immunizations section in Clinical data, then Tick completed.' } }
    ]},
    { title: 'Documenting the Monthly Clinical Review', lessons: [
      { id: 'm4-review-meds-numbers', title: 'Allergies, Medications and Numbers to Track', minutes: 8,
        summary: 'Review this month’s allergies, medications and tracked numbers in the review template.',
        task: { kind: 'tick', text: 'Complete the Allergies, Medications and Numbers to Track in Clinical Review, then Tick completed.' } },
      { id: 'm4-review-resources', title: 'Resources and Support, Other Provider and Appointments', minutes: 8,
        summary: 'Document resources and support, other providers and appointments for the month.',
        task: { kind: 'tick', text: 'Complete Resources and Support, Other Provider and Appointments in Clinical Review, then Tick completed.' } }
    ]},
    { id: 'm4-gbis', title: 'GBIs and Problem Note', minutes: 12,
      summary: 'Link Goals, Barriers and Interventions to each problem and carry the Problem Note into TC.',
      task: { kind: 'tick', text: 'Create the SNF Care Plan Problem note, add GBIs for the pt and update the note, then Tick completed.' } },
    { id: 'm4-logtime', title: 'LogTime and Exporting the File', minutes: 10,
      summary: 'Log time accurately against the month and export the completed file.',
      task: { kind: 'upload', text: 'LogTime, Export the Encounter and Upload it here, then Tick completed.' } },
    { id: 'm4-assessment', title: 'Module Assessment', video: false,
      summary: 'Assessment on all the documentation standards related to ThoroughCare, Scratch pt.',
      quiz: [
        { q: 'Before creating a profile in TC, you should…', options: ['Search to make sure the patient does not already exist', 'Create it and merge later', 'Ask the resident to sign up', 'Copy another patient’s profile'] },
        { q: 'Demographics in TC must match…', options: ['The PCC face sheet', 'Last month’s spreadsheet', 'What the facility told you verbally', 'The billing invoice'] },
        { q: 'When must consent be documented?', options: ['Before CCM services are billed', 'Within a year', 'Only if the resident asks', 'After the first claim is paid'] },
        { q: 'The initial assessment establishes…', options: ['The resident’s baseline for future monthly reviews', 'The billing amount', 'The facility’s staffing', 'The discharge date'] },
        { q: 'The medication list in TC should match…', options: ['Current active orders in PCC', 'The admission medication list', 'Last month’s TC list', 'The pharmacy’s catalogue'] },
        { q: 'A medication was discontinued in PCC. In TC you…', options: ['Remove it or mark it inactive', 'Leave it as active', 'Add a duplicate entry', 'Ignore it until next quarter'] },
        { q: 'The monthly review focuses on…', options: ['What changed since the last review', 'Repeating the admission history', 'Billing totals', 'Facility news'] },
        { q: 'A new hospital visit this month should be…', options: ['Documented with date and reason', 'Left for next month', 'Recorded only if the resident mentions it', 'Skipped if discharged'] },
        { q: 'GBI stands for…', options: ['Goals, Barriers, Interventions', 'General Baseline Information', 'Glucose, BP, Intake', 'Guided Billing Index'] },
        { q: 'A well-written goal is…', options: ['Specific and measurable', 'Broad and open-ended', 'Copied from another resident', 'Written without a timeframe'] },
        { q: 'Time logged in TC must reflect…', options: ['The actual time spent on that resident', 'A standard 20 minutes for everyone', 'Time estimated at month end', 'Time spent on any resident'] },
        { q: 'When do you export the file?', options: ['After the review is complete and saved', 'Before starting the review', 'Only at quarter end', 'Whenever the system is open'] }
      ] }
  ]},
  { title: 'PracticeFusion', sections: [
    { id: 'm5-pf-billing', title: 'PracticeFusion and Billing',
      summary: 'Locate the pt in PracticeFusion, upload the encounter and finish the bill.',
      links: [SYS_PF, { label: 'Pt information (Google Sheet)', url: 'CFG:PF_PT_SHEET_URL' }],
      task: { kind: 'tick', text: 'Use this pt information to locate that pt profile on PF and use it to upload the encounter, finish the bill.' } }
  ]},
  { title: 'Follow Up', sections: [
    { id: 'm6-fu-vs-scratch', title: 'Different Documentation Standards between FU and Scratch Pts',
      summary: 'The different documentation standards between a FU pt and a Scratch pt.' }
  ]},
  { title: 'Add-ons', sections: [
    { id: 'm7-matrixcare', title: 'Alternative EHR System',
      summary: 'MatrixCare as an alternative EHR system.', links: [SYS_MC] },
    { id: 'm6-task-portal', title: 'Task Portal',
      summary: 'The possible scenarios of submitting a case on the portal.', links: [TASK_PORTAL] },
    { id: 'm8-final', title: 'Final Assessment', video: false,
      summary: 'BW Technical Assessment on the whole training: PCC, Practice Fusion and ThoroughCare.',
      quiz: [
        { q: 'When opening a patient in Practice Fusion, which search criteria should be used?', options: ['Date of birth, Name, or last SSN', 'Room number or resident ID', 'Medicare Beneficiary ID only', 'First name and facility name'] },
        { q: 'How do you verify a patient’s eligibility status in PCC before proceeding?', options: ['Check that the status is "Current" in the Bio section, or ensure the recent MDS description is NOT "Discharge return anticipated/not anticipated"', 'Verify that they have an upcoming appointment scheduled in ThoroughCare', 'Check the Practice Fusion ledger for a positive balance', 'Ensure the patient has at least three active medications on their MAR'] },
        { q: 'When navigating to the Clinical Data Tab to add Conditions, which conditions should be added?', options: ['We Add Only The CCM condition', 'All conditions listed in the patient’s past medical history', 'Only the conditions for which the patient is currently taking medications', 'Any condition that has an ICD-10 code assigned'] },
        { q: 'If there is a newly refused vaccine, what exact template must be added in the notes?', options: ['"patient has not received (name of vaccine) vaccine and declined administration at this time"', '"Patient refused vaccine today"', '"Patient declined [vaccine name] due to personal preference"', '"Vaccination contraindicated at this time"'] },
        { q: 'If a patient has no known allergies, how must this be documented in ThoroughCare?', options: ['Add a note stating: "No Known allergies have been added. Due to system limitations, we can only add this update as a note"', 'Select "Allergies Reviewed with patient, no Changes" from the dropdown', 'Leave the Allergies section blank', 'Select "Custom Update" and type "N/A"'] },
        { q: 'When reviewing medications in PCC, which display filter must you make sure to tick before searching?', options: ['Pharmacy', 'Diagnostic', 'Diet', 'Supplement'] },
        { q: 'After reviewing and updating medications in ThoroughCare, which option must you select from the update dropdown menu?', options: ['Medication list reviewed and updated', 'Custom Update', 'Continue same dose (no changes)', 'Medication Reconciliation Completed with patient'] },
        { q: 'When adding "Numbers to track", what should you do if no HbA1c is found?', options: ['You should mention that "HbA1c is not found"', 'Leave the field blank', 'Enter 0.0 to satisfy the system requirement', 'Schedule a lab order for an HbA1c test'] },
        { q: 'Which of the following is NOT considered a Durable Medical Equipment (DME) for the Resources & Support notes?', options: ['Over the counter reading glasses', 'Cane/crutch', 'Manual wheelchair', 'Walker'] },
        { q: 'When assessing falls, if both the MDS and Progress Notes have a fall assessment on the exact same date, which source should you use?', options: ['The MDS results', 'The Progress Note results', 'Combine the results from both', 'Neither, mark as "Unable to determine"'] },
        { q: 'When adding Other Provider and Appointment Notes from "Orders", which laboratory orders should be added?', options: ['Laboratory orders that are scheduled, sent, and collected', 'Only the Active laboratory orders', 'Only laboratory orders that have abnormal results', 'All laboratory orders placed within the last year'] },
        { q: 'How is Medication Adherence determined when reviewing the Medication Administration Record (MAR) report?', options: ['If an "refusal code 2" is found, the Patient is not Adherent', 'If an "x" is found, the Patient is Adherent', 'The MAR does not track adherence; only progress notes', 'If the MAR is blank, the Patient is Not Adherent'] },
        { q: 'When checking Diet Adherence in the progress notes, what indicates that a patient is not Adherent?', options: ['A decrease in a specific diet component (e.g., "decrease carbs in diet") rather than a decrease in diet amount', 'A decrease in the overall food amount taken', 'Missing a scheduled meal', 'A task note stating "Resident Refused" for meal percentage'] },
        { q: 'When reviewing dietary tasks, what specific entry under "Meal Percentage" or "Eating" means the patient is Not Adherent?', options: ['"Resident Refused"', '"Dependent"', '"Independent"', 'A blank entry'] },
        { q: 'When setting Goals in the Care Management tab, what action is required for Long Term Goals?', options: ['Close Long Term Goals (Status: Closed: Not Met) and Set Smart Goals according to the CCM', 'Leave all Long Term Goals open for the duration of the patient’s care', 'Change Long Term Goals into Care Manager Actions', 'Duplicate the Long Term Goals into the Barriers section'] },
        { q: 'How many SMART Goals and Care Management Actions must be chosen related to the condition?', options: ['At least 2 SMART Goals and at least 2 Care Management Actions', 'At least 1 SMART Goal and 1 Care Management Action', 'Exactly 3 SMART Goals and 3 Care Management Actions', 'As many as there are active ICD-10 codes'] },
        { q: 'After generating the monthly clinical review PDF in ThoroughCare, how do you successfully download it?', options: ['Click on the first green pop up to download the pdf (It will NOT be downloaded unless you press on it)', 'It downloads automatically once generated', 'Navigate to the Document Manager tab and download it from there', 'Click the blue "View Logs" button'] },
        { q: 'In Practice Fusion, what specific type of encounter must be created for the follow-up?', options: ['PCM Monthly Care Plan', 'SOAP Note', 'PCM Visit', 'Visit for Weight Loss'] },
        { q: 'When adding a Superbill in Practice Fusion, which billing codes should be used along with the ICD code of the CCM condition?', options: ['99490 & 99439', '99487 & 99489', '99427 & 99426', '99424 & 99425'] },
        { q: 'When updating the Resources and support section in ThoroughCare, you find that the patient is independent in walking 10 feet, but needs assistance with walking 50ft and 150ft. and has no history of falls, which template would be most appropriate:', options: ['Mobility Deficit: The patient has some difficulty with ambulation and moving around. They are not able to walk without assistance and do not experience falls or balance issues.', 'Mobility Deficit: The patient has no mobility issues with ambulation and moving around. They are able to walk without assistance and do experience any falls or balance issues.', 'Mobility Deficit: The patient has significant difficulty with ambulation and moving around. They are not able to walk without assistance and do not experience falls or balance issues.', 'Mobility Deficit: Patient demonstrates independent ambulation at assessed distances, but falls risk is identified based on (history of falls, medication use, balance concerns, etc.).'] }
      ] }
  ]}
];

// Reference tab
window.BW_REFERENCES = [
  { title: 'Reference Materials', links: [
    { label: 'PCM guidelines', url: 'https://docs.google.com/document/d/15StF9MF7kmWuGo4b01Puxu5XMHbihvvU16-D65w5iXQ/edit?usp=sharing', icon: 'ph-file-text' },
    { label: 'Care Policy', url: 'https://docs.google.com/spreadsheets/d/1fMM8aA0m-hctRFn0ZLxi33pCnjZh7z-JdDqqRr0ZXRE/edit?usp=sharing', icon: 'ph-clipboard-text' },
    { label: 'PCC map', url: 'https://docs.google.com/spreadsheets/d/17jXUkcCOHp54RHEsNG3irsXvGyQc9Wz5KpwwtzL7BsA/edit?usp=sharing', icon: 'ph-map-trifold' },
    { label: 'CCM tool', url: 'https://ccmclinical.pages.dev/', icon: 'ph-stethoscope' },
    { label: 'BW essentials', url: 'https://docs.google.com/spreadsheets/d/1Qro5UvazoqgNQJYHrKM4o3JiNx9wAFOze2_vyMGCGxU/edit?usp=sharing', icon: 'ph-book-open-text' }
  ]},
  { title: 'Systems', links: [
    { label: 'PCC', url: 'https://pointclickcare.com/login/', icon: 'ph-desktop', color: '#0B7A5E' },
    { label: 'ThoroughCare', url: 'https://bwhc1.secure.thoroughcare.com/users/sign_in', icon: 'ph-desktop', color: '#1279F3' },
    { label: 'PracticeFusion', url: 'https://static.practicefusion.com/apps/ehr/index.html#/login', icon: 'ph-desktop', color: '#FF5700' },
    { label: 'MatrixCare', url: 'https://nhc.matrixcare.com/Login.jsp', icon: 'ph-desktop', color: '#4A5670' }
  ]}
];
