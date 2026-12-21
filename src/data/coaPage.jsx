import React from 'react';

// Content for /coa-automation. Follows the client's COA page draft
// (docs/COA HTML.html) and the Website 2026 deck, slides 20 to 27. Demo
// values are illustrative.

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' };

export const hero = {
  kicker: 'COA automation',
  title: ['AI agents for COA automation', 'for quality, compliance and supplier release.'],
  text: 'Star automatically extracts test results, lot numbers and product information from incoming certificates of analysis, compares them against your specifications and quality rules, flags exceptions, and sends validated data to your ERP, QMS or other system.',
  proof: ['Reads every supplier’s format', 'Checks your spec, not just theirs', 'Sends data to LIMS, ERP or QMS'],
  scan: {
    label: 'A certificate of analysis being read: product, batch and test results extracted with confidence scores, then checked against the approved specification',
    issuer: 'Halden Pharma Ingredients',
    issuerSub: 'API plant · Unit 3 · GMP certified',
    docTitle: 'Certificate of analysis',
    meta: ['Paracetamol USP', 'Batch PC-24-0917'],
    outTitle: 'Structured COA data',
    rows: [
      ['Product', 'Paracetamol USP', 99],
      ['Batch', 'PC-24-0917', 99],
      ['Assay (HPLC)', '99.8%', 99],
      ['Water (KF)', '0.21%', 98],
      ['4-Aminophenol', '0.002%', 97],
      ['Total impurities', '0.08%', 98],
      ['TAMC', '<10 cfu/g', 97],
      ['E. coli', 'Absent', 99],
    ],
    verdict: ['Conforms to your specification', 'USP 2025 · 6 of 6 tests within limits'],
    release: 'Batch PC-24-0917 released for production',
  },
};

export const problem = {
  heading: ['COAs hold the data your QA team needs.', 'Getting it out reliably is the hard part.'],
  items: [
    ['layers', 'Complex test structures', 'Tests, result tables, specifications, remarks and approvals can all sit on one certificate.', '/home/img/cert/coa-vials.webp'],
    ['doc', 'Different supplier formats', 'COAs arrive as PDFs, scans, images and spreadsheets, each laid out its own way.', '/home/img/coa/formats.webp'],
    ['checkSquare', 'Decisions need context', 'Values need unit normalization, specification checks and exception review before a batch can move.', '/home/img/cert/coa-team.webp'],
  ],
};

export const band = {
  photo: '/home/img/cert/coa-cleanroom.webp',
  kicker: 'In the QA lab',
  heading: 'Every COA checked before a batch is released.',
  text: 'When material arrives, Star checks the supplier’s COA against your approved specification, so QA reviews the exceptions instead of every certificate.',
  chips: [
    ['check', 'ok', 'Lot PC-24-0917 conforms to spec'],
    ['alert', 'warn', 'EG test missing, lot on hold'],
    ['route', 'info', 'Results posted to the LIMS'],
  ],
};

// "A COA can say Pass and still fail your requirements" (slide 22).
export const passFail = {
  heading: ['A COA can say “Pass”', 'and still fail your requirements.'],
  intro: 'A supplier may certify that a material conforms to its own specification. That doesn’t answer your quality team’s real questions:',
  questions: [
    'Does it meet our specification?',
    'Is the supplier using the correct pharmacopeial or manufacturing grade?',
    'Are all required tests present?',
    'Is the assay within our tighter internal range?',
    'Was the COA issued against the latest revision of the specification?',
    'Are the units and test methods correct?',
    'Did this supplier give a different limit for the same material before?',
    'Can this batch actually be released?',
  ],
  close: 'Star turns each COA into a quality decision, not just extracted data.',
  supplier: { name: 'NovaChem Ingredients', material: 'Propylene Glycol USP', lot: 'PG-261004' },
  findings: [
    ['x', 'EG test', 'Required by Rev. 12, not on the COA'],
    ['x', 'Specification', 'COA cites Rev. 11; current is Rev. 12'],
    ['x', 'Manufacturing site', 'Site B is not approved for this material'],
    ['warn', 'DEG 0.07%', 'Within limit, above this supplier’s usual 0.02 to 0.03%'],
  ],
};

export const workflow = {
  heading: ['One workflow, from certificate to quality record.', 'Star reads and checks every COA; QA reviews only the exceptions.'],
  steps: [
    ['upload', 'Capture', 'PDFs, scans, images and spreadsheets'],
    ['doc', 'Extract', 'Tests, limits, results and batch data'],
    ['checkSquare', 'Validate', 'Against your approved specification'],
    ['alert', 'Review', 'Exceptions routed to QA'],
    ['route', 'Integrate', 'Into LIMS, ERP or QMS, with an audit trail'],
  ],
};

export const demo = {
  title: 'Live COA extraction demo',
  short: 'COA',
  docTitle: 'Certificate of analysis',
  note: 'Units, test names and limits are normalized to your specification’s wording, so every result compares like for like.',
  samples: [
    {
      file: 'Paracetamol API COA.pdf',
      issuer: 'Halden Pharma Ingredients',
      spec: 'USP 2025 · Ph. Eur.',
      time: '2.7 s',
      groups: [
        ['Product details', [
          ['Product', 'Paracetamol (Acetaminophen)', '', 99, 'ok'],
          ['Grade / monograph', 'USP 2025 · Ph. Eur.', '', 98, 'ok'],
          ['Batch number', 'PC-24-0917', '', 99, 'ok'],
          ['Manufacture date', '14 Sep 2024', '', 99, 'ok'],
          ['Retest date', '12 Sep 2028', 'Check against your shelf-life rule', 0, 'review'],
          ['Batch quantity', '1,250 kg', '', 97, 'ok'],
        ]],
        ['Identification and assay', [
          ['Description', 'White crystalline powder', '', 97, 'ok'],
          ['Identification (IR)', 'Conforms', 'Matches reference', 99, 'ok'],
          ['Assay (HPLC)', '99.8%', '98.0 to 101.0%', 99, 'ok'],
          ['Water (KF)', '0.21%', 'max 0.5%', 98, 'ok'],
          ['Residue on ignition', '0.04%', 'max 0.1%', 97, 'ok'],
        ]],
        ['Impurities', [
          ['4-Aminophenol', '0.002%', 'max 0.005%', 98, 'ok'],
          ['Any unspecified impurity', '0.03%', 'max 0.10%', 97, 'ok'],
          ['Total impurities', '0.08%', 'max 0.5%', 98, 'ok'],
          ['Residual solvents', 'Complies', 'Class 2 and 3 limits', 96, 'ok'],
        ]],
        ['Microbial limits', [
          ['TAMC', '<10 cfu/g', 'max 1000 cfu/g', 97, 'ok'],
          ['TYMC', '<10 cfu/g', 'max 100 cfu/g', 97, 'ok'],
          ['E. coli', 'Absent', 'Absent in 1 g', 99, 'ok'],
        ]],
      ],
      verdict: ['ok', 'Conforms to specification', '12 of 12 tests passed · 1 field for review'],
    },
    {
      file: 'Propylene glycol COA.pdf',
      issuer: 'NovaChem Ingredients',
      spec: 'Propylene Glycol USP',
      time: '2.4 s',
      groups: [
        ['Product details', [
          ['Material', 'Propylene Glycol USP', '', 99, 'ok'],
          ['Lot', 'PG-261004', '', 99, 'ok'],
          ['Manufacturing site', 'Site B', 'Approved: Site A', 0, 'review'],
          ['Specification cited', 'Rev. 11', 'Current: Rev. 12', 0, 'review'],
        ]],
        ['Test results', [
          ['Assay (GC)', '99.8%', 'min 99.5%', 99, 'ok'],
          ['Water (KF)', '0.020%', 'max 0.10%', 98, 'ok'],
          ['Diethylene glycol (DEG)', '0.07%', 'max 0.10%', 98, 'ok'],
          ['Ethylene glycol (EG)', 'Not on certificate', 'max 0.10%', 0, 'review'],
          ['Acidity', 'Not on certificate', 'max 0.002 meq/g', 0, 'review'],
          ['Specific gravity', 'Not on certificate', '1.036 to 1.038', 0, 'review'],
        ]],
      ],
      verdict: ['review', 'Hold for QA review', '3 required tests missing · obsolete spec revision'],
    },
  ],
};

export const decision = {
  heading: ['Extraction is only the first step.', 'Star decides whether the batch can be released.'],
  story: [
    'A lot of Propylene Glycol USP has arrived and production needs it tomorrow. The supplier’s COA says it passes.',
    'But it was made at a site that isn’t approved for this material, it cites specification Rev. 11 instead of the current Rev. 12, and three required tests aren’t on it.',
  ],
  question: 'Can QA release the lot?',
  incoming: { title: 'Incoming COA', docTitle: 'Certificate of analysis', text: 'Propylene Glycol USP, lot PG-261004, from NovaChem Ingredients. Supplier status: pass.' },
  sources: [
    { title: 'PO and receiving', q: 'What was ordered and received?', a: 'USP grade from approved Site A. Receiving matches the lot, but the COA lists Site B.', c: '#2160D9',
      icon: <path d="M3 4h2.5l2.2 10.5h10.6L20.5 7H6.6 M9 19.5h.1 M17 19.5h.1" {...S} /> },
    { title: 'Approved specification', q: 'What does QA require?', a: 'PG-USP-004 Rev. 12: assay, water, DEG, EG, acidity and specific gravity.', c: '#635bff',
      icon: <path d="M5 4h14v16H5z M8.5 8.5h7 M8.5 12h7 M8.5 15.5h4" {...S} /> },
    { title: 'FDA and USP rules', q: 'What are the compliance checks?', a: '21 CFR 211.84: verify incoming components and supplier reliability before release.', c: '#0e7a55',
      icon: <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z M9 12l2 2 4-4.5" {...S} /> },
    { title: 'Supplier and change history', q: 'What has happened before?', a: 'Site B not qualified. 3 documentation deviations in 12 months.', c: '#d97706',
      icon: <><circle cx="9" cy="8" r="3" {...S} /><path d="M3.5 19c.7-3 2.8-4.6 5.5-4.6s4.8 1.6 5.5 4.6 M16 5.5a3 3 0 010 5.5 M17.5 14.6c1.6.6 2.6 2 3 4.4" {...S} /></> },
    { title: 'Trend and production impact', q: 'Is it risky or urgent?', a: 'DEG at 0.07%, against a usual 0.02 to 0.03%. Needed for production tomorrow.', c: '#0092b8',
      icon: <path d="M5 20V12 M10 20V6 M15 20v-6 M20 20V9" {...S} /> },
  ],
  checks: [
    'Extracts material, lot and test results',
    'Matches PO, receiving and supplier details',
    'Applies the current spec, Rev. 12',
    'Checks 21 CFR 211.84 and USP rules',
    'Reviews supplier qualification',
    'Finds missing tests and outdated references',
    'Explains the decision for QA',
  ],
  agents: ['Document agent', 'Spec agent', 'Compliance agent', 'Supplier risk agent', 'Trend agent', 'Decision agent'],
  rec: {
    title: 'Hold material',
    groups: [
      { heading: 'Critical findings', items: [
        ['x', 'EG result required by the current spec is not on the COA.'],
        ['x', 'Manufacturing Site B is not approved for this material.'],
        ['x', 'The COA cites obsolete specification Rev. 11.'],
        ['x', 'The supporting lab record belongs to a different lot.'],
      ] },
      { heading: 'Risk signals', items: [
        ['warn', 'DEG is within spec but outside this supplier’s recent trend.'],
        ['warn', 'Supplier has repeat documentation deviations.'],
      ] },
    ],
    next: [
      'Keep the lot on QA hold.',
      'Request a corrected COA and valid EG evidence.',
      'Escalate site qualification and the DEG trend to QA.',
      'Re-check automatically when corrected documents arrive.',
    ],
    impact: ['high', 'The material is needed tomorrow, but the quality criteria aren’t met yet.'],
  },
  refs: ['FDA 21 CFR 211.84', 'FDA data integrity', 'USP-based specification', 'Supplier qualification', 'Audit trail'],
};

export const agents = {
  heading: ['Pre-built agents for every step of release.', 'Each one does a single job well, and they work together on every COA.'],
  items: [
    { title: 'Document agent', c: '#493ee5', icon: <path d="M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6 M9 16h4" {...S} />,
      text: 'Collects COAs from email, supplier portals and uploads, and extracts the material, lot, tests, limits and results from any layout.' },
    { title: 'Specification agent', c: '#635bff', tag: 'Current revision', icon: <path d="M5 4h14v16H5z M8.5 8.5h7 M8.5 12h7 M8.5 15.5h4" {...S} />,
      text: 'Matches every result to your approved specification and its latest revision, and normalizes units and test names before comparing.' },
    { title: 'Compliance agent', c: '#0e7a55', tag: 'FDA · cGMP · USP', icon: <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z M9 12l2 2 4-4.5" {...S} />,
      text: 'Applies the checks your regulators expect, such as 21 CFR 211.84 for incoming components, and finds missing tests and outdated references.' },
    { title: 'Supplier risk agent', c: '#d97706', icon: <><circle cx="9" cy="8" r="3" {...S} /><path d="M3.5 19c.7-3 2.8-4.6 5.5-4.6s4.8 1.6 5.5 4.6 M16 5.5a3 3 0 010 5.5 M17.5 14.6c1.6.6 2.6 2 3 4.4" {...S} /></>,
      text: 'Checks the supplier’s qualification, approved sites and past deviations before a lot is accepted.' },
    { title: 'Trend agent', c: '#0092b8', icon: <path d="M3 17l5-5 4 3 8-8 M15 7h5v5" {...S} />,
      text: 'Compares each result with the supplier’s history, so a value that’s in spec but drifting still gets noticed.' },
    { title: 'Decision agent', c: '#c0264a', tag: 'Audit trail', icon: <path d="M12 3v18 M5 7h14 M5 7l-2.5 6a3 3 0 005 0z M19 7l-2.5 6a3 3 0 005 0z" {...S} />,
      text: 'Recommends release, hold or QA review, explains why, and records the decision with a link to the source certificate.' },
  ],
};

// "COA compliance for…" graphics (slide 25) and the industry tabs (slide 26).
// Each tab: a verified COA, what Star checks and the references it supports.
export const compliance = {
  heading: ['Compliance controls, automated.', 'Star helps automate the COA checks, documentation and audit trails behind FDA cGMP, GDP and your industry’s quality standards.'],
  steps: ['Receive COA', 'Extract key data', 'Match approved specification', 'Flag exceptions', 'QA review and audit-ready record'],
  helps: [
    ['shield', 'Incoming material verification', 'Compares supplier COAs with approved specifications before release.'],
    ['doc', 'Specification control', 'Checks tests, limits, units and revision levels.'],
    ['layers', 'Quality records', 'Keeps a searchable history of every review and decision.'],
    ['route', 'Exception routing', 'Sends missing tests, out-of-spec values and mismatches to QA.'],
  ],
  risk: ['One unchecked certificate can lead to', 'batch rejection, delays, rework, supplier disputes or recalls.'],
  disclaimer: 'Star supports compliance workflows. It does not by itself certify regulatory compliance.',
  items: [
    { name: 'Pharmaceuticals', page: ['Explore pharmaceutical manufacturing', '/industries/pharmaceutical-manufacturing/'], photo: '/home/img/cert/coa-pharma.webp', icon: <><rect x="3.5" y="8.5" width="17" height="7" rx="3.5" transform="rotate(-45 12 12)" {...S} /><path d="M9.5 9.5l5 5" {...S} /></>, title: 'COA compliance for pharmaceuticals', text: 'Support FDA compliance with automated COA verification for APIs, excipients and finished products.',
      coa: { product: 'Sterile API', batch: 'A2403017', supplier: 'Global Pharma Co.', rows: [
        ['Appearance', 'Clear, colorless solution', 'Conforms'], ['Assay (HPLC)', '98.0 to 102.0%', '99.4%'], ['Related substances', '≤ 0.5%', '0.2%'], ['pH', '6.0 to 7.5', '6.8'], ['Endotoxins', '≤ 0.25 EU/mL', '0.03 EU/mL'],
      ] },
      refs: ['21 CFR 211.84', '21 CFR 211.160', '21 CFR 211.194', '21 CFR Part 11', 'ICH Q7 / Q9 / Q10'] },
    { name: 'Food and beverage', photo: '/home/img/cert/coa-food.webp', icon: <path d="M12 21V9 M12 9c0-3 2-5 5-5 0 3-2 5-5 5z M12 13c0-3-2-5-5-5 0 3 2 5 5 5z M12 17c0-3 2-5 5-5 0 3-2 5-5 5z" {...S} />, title: 'COA compliance for food manufacturing', text: 'Support food safety programs with automated verification of ingredient COAs.',
      coa: { product: 'Whey protein isolate', batch: 'WP240501-01', supplier: 'NutriSource Ingredients Co.', rows: [
        ['Protein (dry basis)', '≥ 90.0%', '91.8%'], ['Moisture', '≤ 5.0%', '3.1%'], ['Ash', '≤ 2.0%', '1.2%'], ['Total plate count', '≤ 1,000 CFU/g', '320 CFU/g'], ['Allergen (soy)', 'Not detected', 'Not detected'],
      ] },
      refs: ['FDA FSMA / 21 CFR Part 117', '21 CFR 117.410', '21 CFR 117.405', 'Food cGMP', 'Part 11, where electronic records apply'] },
    { name: 'Medical devices', photo: '/home/img/cert/coa-device.webp', icon: <path d="M3 12h4l2-4 3 8 2-4h7" {...S} />, title: 'COA compliance for medical devices', text: 'Support device quality systems with automated verification of material and component COAs.',
      coa: { product: 'Titanium alloy hip stem', batch: 'B240715-01', supplier: 'Precision Medical Components', rows: [
        ['Material grade (PMI)', 'Ti-6Al-4V (ASTM F136)', 'Conforms'], ['Tensile strength', '≥ 860 MPa', '912 MPa'], ['Hardness', '≤ 36 HRC', '34 HRC'], ['Surface cleanliness', '≤ 50 µg/cm²', '28 µg/cm²'], ['Coating thickness', '50 to 80 µm', '65 µm'],
      ] },
      refs: ['QMSR / 21 CFR Part 820', 'ISO 13485', '21 CFR Part 11', 'ISO 14971', 'Purchasing and incoming quality controls'] },
    { name: 'General manufacturing', photo: '/home/img/cert/coa-metal.webp', icon: <><circle cx="12" cy="12" r="3.2" {...S} /><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.8 1.8M16.7 16.7l1.8 1.8M5.5 18.5l1.8-1.8M16.7 7.3l1.8-1.8" {...S} /></>, title: 'COA compliance for general manufacturing', text: 'Support quality control with automated verification of supplier certificates.',
      coa: { product: 'Stainless steel rod', batch: 'B240715-01', supplier: 'Precision Metals Ltd.', rows: [
        ['Material grade', '316L (UNS S31603)', '316L'], ['Diameter', '50.00 ± 0.10 mm', '49.98 mm'], ['Tensile strength', '≥ 520 MPa', '545 MPa'], ['Hardness', '≤ 95 HRB', '82 HRB'], ['Surface finish (Ra)', '≤ 0.8 µm', '0.4 µm'],
      ] },
      refs: ['ISO 9001:2015', 'Clause 8.4, externally provided products', 'Clause 8.6, release of products', 'Clause 8.7, nonconforming outputs', 'Incoming material verification'] },
    { name: 'Chemicals', photo: '/home/img/cert/coa-chem.webp', icon: <path d="M9.5 3h5M10.5 3v6l-5 8.6A2 2 0 007.2 21h9.6a2 2 0 001.7-3.4l-5-8.6V3M7.6 15h8.8" {...S} />, title: 'COA automation for chemical manufacturing', text: 'Process supplier and production COAs with unit normalization, specification checks and traceability.',
      coa: { product: 'Isopropyl alcohol, technical grade', batch: 'IPA-2409-118', supplier: 'Meridian Chemicals', rows: [
        ['Purity (GC)', '≥ 99.5%', '99.8%'], ['Water (KF)', '≤ 0.10%', '0.04%'], ['Color (APHA)', '≤ 10', '5'], ['Acidity (as acetic acid)', '≤ 0.002%', '0.001%'], ['Non-volatile residue', '≤ 5 mg/100 mL', '2 mg/100 mL'],
      ] } },
    { name: 'Cosmetics', photo: '/home/img/cert/coa-cosmetic.webp', icon: <path d="M9 3h6v4H9z M8 7h8l1 3v9a2 2 0 01-2 2H9a2 2 0 01-2-2v-9z M7.5 13h9" {...S} />, title: 'COA automation for cosmetics', text: 'Automate extraction and validation of product, batch and laboratory quality data.',
      coa: { product: 'Hyaluronic acid serum base', batch: 'HA-2410-07', supplier: 'Lumen Cosmetic Ingredients', rows: [
        ['Appearance', 'Clear viscous gel', 'Conforms'], ['pH', '5.5 to 7.0', '6.2'], ['Viscosity', '3,000 to 6,000 cP', '4,350 cP'], ['Total aerobic count', '≤ 100 CFU/g', '<10 CFU/g'], ['Pathogens', 'Absent', 'Absent'],
      ] } },
  ],
};

export const integrations = {
  heading: ['Make every COA part of your quality data.', 'Connect validated certificate data to the systems that manage batches, products and quality records.'],
  logos: [
    ['SAP', '/home/img/systems/sap.svg'],
    ['Oracle', '/home/img/systems/oracle.svg'],
    ['Microsoft Dynamics 365', '/home/img/systems/dynamics365.svg'],
    ['MasterControl', '/home/img/systems/mastercontrol.svg'],
    ['NetSuite', '/home/img/systems/netsuite.png'],
    ['Snowflake', '/home/img/systems/snowflake.svg'],
  ],
  more: ['LIMS', 'MES', 'QMS', 'Your custom ERP'],
  flow: ['Extract', 'Understand', 'Validate', 'Verify', 'Integrate', 'Trace'],
};

export const resources = {
  heading: ['Practical guides for certificate automation.', 'Frameworks and best practices for quality and compliance teams.'],
  items: [
    { kind: 'Buyer’s guide', title: 'MTR and COA automation buyer’s guide', text: 'What to look for, what to ask vendors and how to compare them.', href: '/home/downloads/star-mtr-coa-buyers-guide.pdf', cta: 'Download PDF', c: '#493ee5', cover: '/home/img/cert/cover-star-mtr-coa-buyers-guide.webp' },
    { kind: 'Whitepaper', title: 'The enterprise guide to intelligent document processing', text: 'From unstructured documents to trusted data in your ERP, QMS or LIMS.', href: '/home/downloads/star-enterprise-guide-idp.pdf', cta: 'Download PDF', c: '#0092b8', cover: '/home/img/cert/cover-star-enterprise-guide-idp.webp' },
    { kind: 'Guide', title: 'Why faster COA turnaround improves customer onboarding and retention', text: 'Faster COA turnaround speeds customer onboarding, reduces compliance friction, and improves retention by building trust, audit readiness, and operational reliability.', href: '/why-faster-coa-turnaround-improves-customer-onboarding-and-retention/', cta: 'Read the guide', c: '#0e7a55', photo: '/home/img/coa/guide-turnaround.webp' },
    { kind: 'Guide', title: 'How automated QA workflows are redefining modern manufacturing and compliance', text: 'Explore how automated QA workflows transform manufacturing and regulated industries improving accuracy, and strengthening compliance.', href: '/how-automated-qa-workflows-are-redefining-modern-manufacturing-and-compliance/', cta: 'Read the guide', c: '#d97706', photo: '/home/img/cert/coa-operator.webp' },
  ],
};

// From Star's published "Top 20 FAQs about MTR and COA automation".
const p = (text) => `<p>${text}</p>`;
export const faq = {
  heading: 'Questions about COA automation',
  links: [['All COA FAQs', '/resources/?faq=coa#faqs']],
  items: [
    { id: 'coa-1', question: 'What is certificate of analysis (COA) automation?',
      html: p('COA automation uses AI, OCR and intelligent document processing to automatically extract, validate and digitize information from certificates of analysis, reducing manual effort and improving quality control.') },
    { id: 'coa-2', question: 'Why is COA automation important for quality assurance teams?',
      html: p('It enables faster verification of product specifications, reduces data entry errors and supports regulatory compliance. Quality teams review the exceptions instead of processing every certificate by hand.') },
    { id: 'coa-4', question: 'How does AI validate COA data?',
      html: p('Extracted values are compared against predefined business rules, customer specifications, quality thresholds and ERP master data. Any mismatch is flagged for review.') },
    { id: 'coa-5', question: 'Can COA automation compare results against customer specifications?',
      html: p('Yes. Laboratory results are compared automatically against customer-defined acceptance criteria, with pass and fail conditions identified in real time.') },
    { id: 'coa-7', question: 'Can COA automation support FDA and GMP compliance requirements?',
      html: p('Yes. It helps organizations keep audit-ready records, standardized workflows and complete document traceability, supporting FDA, GMP, ISO and other regulatory compliance work.') },
    { id: 'coa-9', question: 'Can COA automation integrate with ERP, LIMS and quality systems?',
      html: p('Yes. COA data commonly flows into ERP systems, LIMS (laboratory information management systems), quality management systems and supply chain platforms.') },
  ],
};

export const cta = {
  doctype: 'Certificate of analysis (COA)',
  heading: 'What would Star extract from your COAs?',
  text: 'Send one certificate of analysis. We’ll walk you through the extracted data, the checks against your specification and the release decision the agent would recommend.',
};
