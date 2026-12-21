import React from 'react';
import { FAQS } from './faqData';

// Content for /mtr-automation. Follows the client's MTR page draft
// (docs/star_mtr_landing_page.html) and the Website 2026 deck, slides 12 to
// 18. Demo values are illustrative.

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' };

export const hero = {
  kicker: 'MTR automation',
  title: ['AI-powered mill test report automation', 'for metal and steel quality.'],
  text: 'Automatically extract, verify and manage mill test reports and material test certificates. Star checks chemistry, mechanical properties, heat numbers, grades and specifications against ASTM, ASME, API, EN and your own customer requirements, before material is received, released or shipped.',
  proof: ['Reads every mill’s format', 'Checks specs and customer POs', 'Sends data to your ERP or QMS'],
  scan: {
    label: 'A mill test certificate being read: grade, heat number, chemistry and mechanical values extracted with confidence scores, then checked against ASTM A516 Grade 70 limits',
    issuer: 'Northfield Steel Mill',
    issuerSub: 'Plate mill · Unit 2',
    docTitle: 'Mill test certificate',
    meta: ['PO 44-1180', 'Plate 1.25 × 96 × 240 in'],
    outTitle: 'Structured MTR data',
    rows: [
      ['Grade', 'ASTM A516 Gr. 70', 99],
      ['Heat no.', '24A8871', 99],
      ['Carbon', '0.21%', 99],
      ['Manganese', '1.05%', 98],
      ['Phosphorus', '0.010%', 97],
      ['Yield', '47.5 ksi', 99],
      ['Tensile', '79.0 ksi', 98],
      ['Elongation', '24%', 96],
    ],
    verdict: ['Within ASTM A516 Gr. 70 limits', 'Chemistry and mechanical, 6 of 6 checks'],
    release: 'Heat 24A8871 released to inventory',
  },
};

export const problem = {
  heading: ['Your MTRs are full of data.', 'Getting it out shouldn’t be manual.'],
  items: [
    ['layers', 'Too many formats', 'Every mill lays out its certificate differently, with its own terms, tables and scan quality.', '/home/img/mtr/formats.webp'],
    ['list', 'Manual transcription', 'Teams retype chemistry, mechanical values and heat numbers into the ERP, one certificate at a time.', '/home/img/cert/mtr-desk.webp'],
    ['checkSquare', 'Verification bottlenecks', 'Quality still has to check each value against the spec and the customer PO before material moves.', '/home/img/cert/mtr-inspect.webp'],
  ],
};

export const band = {
  photo: '/home/img/cert/mtr-dock.webp',
  kicker: 'On the receiving floor',
  heading: 'Every certificate checked before the material moves.',
  text: 'As steel arrives, Star matches the MTR to the PO and the heat on the tag, so the receiving team knows what’s cleared, what’s on hold and why.',
  chips: [
    ['check', 'ok', 'Heat 24A8871 matched to PO 44-1180'],
    ['alert', 'warn', 'Charpy test missing, held for QA'],
    ['route', 'info', 'Released heats synced to the ERP'],
  ],
};

export const workflow = {
  heading: ['One workflow, from certificate to system.', 'Star does the reading and checking; your team handles the exceptions.'],
  steps: [
    ['upload', 'Capture', 'From email, portals and scans'],
    ['doc', 'Extract', 'Every field, with a confidence score'],
    ['checkSquare', 'Validate', 'Against the spec and the PO'],
    ['alert', 'Review', 'Only the exceptions reach QA'],
    ['route', 'Integrate', 'Into ERP, QMS or MES'],
  ],
};

export const demo = {
  title: 'Live MTR extraction demo',
  short: 'MTR',
  live: true, // a visitor's own MTR is read for real (CertDemo → LiveRead)
  docTitle: 'Mill test certificate',
  note: 'Star’s model is trained on mill test reports and test certificates, so most MTRs are read without a general-purpose LLM, which keeps processing fast and low cost.',
  samples: [
    {
      file: 'A36 plate MTR.pdf',
      issuer: 'Ridgeline Steel',
      spec: 'ASTM A36 / A36M',
      time: '2.6 s',
      groups: [
        ['Material', [
          ['Grade', 'A36', '', 99, 'ok'],
          ['Specification', 'ASTM A36 / A36M', '', 98, 'ok'],
          ['Heat number', 'HN45872', '', 99, 'ok'],
          ['Product', 'Plate 0.5 × 96 × 240 in', '', 97, 'ok'],
        ]],
        ['Chemistry', [
          ['Carbon', '0.23%', 'max 0.26', 99, 'ok'],
          ['Manganese', '0.82%', '', 98, 'ok'],
          ['Phosphorus', '0.011%', 'max 0.04', 99, 'ok'],
          ['Sulfur', '0.005%', 'max 0.05', 98, 'ok'],
          ['Silicon', '0.28%', 'max 0.40', 96, 'ok'],
        ]],
        ['Mechanical', [
          ['Yield strength', '52.1 ksi', 'min 36', 98, 'ok'],
          ['Tensile strength', '65.2 ksi', '58 to 80', 99, 'ok'],
          ['Elongation (8 in)', '23%', 'min 20', 97, 'ok'],
        ]],
      ],
      verdict: ['ok', 'Within ASTM A36 limits', 'All 12 fields read · ready for release'],
    },
    {
      file: 'A516 Gr70 plate MTR.pdf',
      issuer: 'Northfield Steel Mill',
      spec: 'ASTM A516 / A516M',
      time: '2.9 s',
      groups: [
        ['Material', [
          ['Grade', 'A516 Gr. 70', '', 99, 'ok'],
          ['Specification', 'ASTM A516 / A516M', '', 98, 'ok'],
          ['Heat number', '24A8871', '', 99, 'ok'],
          ['Product', 'Plate 1.25 × 96 × 240 in', '', 97, 'ok'],
        ]],
        ['Chemistry', [
          ['Carbon', '0.21%', 'max 0.28', 99, 'ok'],
          ['Manganese', '1.05%', '0.79 to 1.30', 98, 'ok'],
          ['Phosphorus', '0.010%', 'max 0.025', 99, 'ok'],
          ['Sulfur', '0.003%', 'max 0.025', 98, 'ok'],
        ]],
        ['Mechanical', [
          ['Yield strength', '47.5 ksi', 'min 38', 98, 'ok'],
          ['Tensile strength', '79.0 ksi', '70 to 90', 99, 'ok'],
          ['Charpy at −46 °C', 'Not on certificate', 'PO requires', 0, 'review'],
          ['Heat treatment', 'Not stated', 'Normalized', 0, 'review'],
        ]],
      ],
      verdict: ['review', 'Hold for QA review', '2 customer PO requirements not on the certificate'],
    },
  ],
};

export const decision = {
  heading: ['Extraction is only the first step.', 'Star decides what should happen to the material.'],
  story: [
    'A shipment of A516 Grade 70 plate has arrived and production needs it today. The MTR shows chemistry and mechanical properties within ASTM limits, but the customer PO asks for an impact test at −46 °C and heat-treatment evidence.',
    'The impact test isn’t on the certificate, the heat-treatment records are incomplete, and this supplier has had two similar issues in the last six months.',
  ],
  question: 'Should QA release it, hold it or escalate it?',
  incoming: { title: 'Incoming MTR', docTitle: 'Mill test report', text: 'A516 Gr. 70 plate, heat 24A8871. Chemistry and mechanicals within ASTM limits.' },
  sources: [
    { title: 'Purchase order', q: 'What did we order?', a: 'A516 Gr. 70, impact test at −46 °C, normalized, full traceability.', c: '#2160D9',
      icon: <path d="M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6 M9 16h4" {...S} /> },
    { title: 'Customer specification', q: 'What does the customer require?', a: 'Impact test at −46 °C and heat-treatment evidence.', c: '#635bff',
      icon: <path d="M5 4h14v16H5z M8.5 8.5h7 M8.5 12h7 M8.5 15.5h4" {...S} /> },
    { title: 'ASTM standard', q: 'What are the base requirements?', a: 'A516 Gr. 70 chemistry and mechanical limits.', c: '#0e7a55',
      icon: <path d="M3 5.5c3-1.3 6-1.3 9 .6 3-1.9 6-1.9 9-.6V19c-3-1.3-6-1.3-9 .6-3-1.9-6-1.9-9-.6z M12 6.1v13.5" {...S} /> },
    { title: 'Supplier history', q: 'How has this supplier performed?', a: '2 impact-test NCRs in the last 6 months for this grade.', c: '#d97706',
      icon: <path d="M5 20V12 M10 20V6 M15 20v-6 M20 20V9" {...S} /> },
    { title: 'Production schedule', q: 'What does holding it cost?', a: 'Material is needed on the line today.', c: '#0092b8',
      icon: <><rect x="4" y="5" width="16" height="15" rx="2" {...S} /><path d="M4 9.5h16 M8.5 3v4 M15.5 3v4" {...S} /></> },
  ],
  checks: [
    'Extracts key data from the MTR',
    'Matches the PO and customer spec',
    'Checks ASTM requirements',
    'Reviews supplier quality history',
    'Weighs risk and production impact',
    'Applies your QA rules',
  ],
  rec: {
    title: 'Hold material',
    groups: [{ items: [
      ['x', 'Impact test required by the customer is not on the certificate.'],
      ['x', 'Heat-treatment evidence is incomplete.'],
      ['warn', 'Supplier has past impact-test failures for this grade.'],
      ['info', 'Material is needed today, so QA is asked to review now.'],
    ] }],
    next: [
      'Request the missing impact test and heat-treatment records.',
      'Escalate to QA for a deviation approval if production can’t wait.',
      'Release automatically once acceptable documents arrive.',
    ],
  },
};

export const agents = {
  heading: ['Pre-built agents you can put to work.', 'Start with one, add the rest as you go.'],
  items: [
    { title: 'MTR management agent', c: '#493ee5', icon: <path d="M4 6.5h6l2 2h8V19H4z M4 10.5h16" {...S} />,
      text: 'Collects MTRs from email, supplier portals and scans, files them by heat number, PO and supplier, and keeps them searchable by grade, temper, alloy and finish.' },
    { title: 'MTR extraction agent', c: '#0092b8', tag: 'Exceptions only', icon: <path d="M6 3h8l4 4v14H6z M14 3v4h4 M9 12.5l2 2 4-4.5" {...S} />,
      text: 'Star’s own certificate model reads most MTRs. This agent steps in for the hard ones: unusual layouts, poor scans and handwritten notes.' },
    { title: 'Compliance agent', c: '#0e7a55', tag: 'ASTM · ASME · API', icon: <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z M9 12l2 2 4-4.5" {...S} />,
      text: 'Checks chemistry, mechanical properties and test results against the standard and the customer’s PO, and explains every exception.' },
    { title: 'Integration agent', c: '#2160D9', tag: 'QMS · ERP · DMS', icon: <><circle cx="6" cy="6" r="2.5" {...S} /><circle cx="18" cy="18" r="2.5" {...S} /><path d="M8.5 6H14a4 4 0 014 4v5.5 M6 8.5V18h9.5" {...S} /></>,
      text: 'Sends validated MTR data to your QMS, ERP or document system, linked to the receipt, the heat and the order.' },
    { title: 'Supplier analysis agent', c: '#d97706', icon: <path d="M4 20V12 M9.3 20V6 M14.6 20v-6 M20 20V9" {...S} />,
      text: 'Tracks each mill’s record over time: missing tests, repeat deviations and NCRs, so you know which suppliers need a closer look.' },
  ],
};

export const industries = {
  heading: ['One engine.', 'Quality workflows for every industry that buys metal.'],
  flow: [['doc', 'Supplier MTR'], ['pulse', 'AI extraction'], ['checkSquare', 'Specification check'], ['route', 'ERP / QMS']],
  items: [
    { name: 'Steel and metals', icon: <><circle cx="12" cy="12" r="8.5" {...S} /><circle cx="12" cy="12" r="5.2" {...S} /><circle cx="12" cy="12" r="2" {...S} /></>, photo: '/home/img/mtr/ind-steel.webp', title: 'MTR automation for steel service centers',
      text: 'Process certificates from many mills and suppliers while keeping material traceability and quality records intact.',
      wins: ['Faster certificate processing', 'Less manual data entry', 'Better heat traceability', 'Faster material release'],
      link: ['Explore steel and metals', '/industries/metal-service-centers/'] },
    { name: 'Manufacturing', icon: <><circle cx="12" cy="12" r="3.2" {...S} /><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.8 1.8M16.7 16.7l1.8 1.8M5.5 18.5l1.8-1.8M16.7 7.3l1.8-1.8" {...S} /></>, photo: '/home/img/mtr/ind-manufacturing.webp', title: 'Incoming material verification',
      text: 'Extract and validate supplier certificates before material enters your quality workflow.',
      wins: ['Faster receiving inspection', 'Less transcription', 'Consistent validation', 'Audit-ready records'],
      link: ['Explore manufacturing', '/industries/steel-metal-manufacturing/'] },
    { name: 'Automotive', icon: <><path d="M3.5 15.5v-3.2l2-4.8h13l2 4.8v3.2z M3.5 12.3h17" {...S} /><circle cx="7.5" cy="17" r="1.8" {...S} /><circle cx="16.5" cy="17" r="1.8" {...S} /></>, photo: '/home/img/mtr/ind-automotive.webp', title: 'Supplier material certification',
      text: 'Standardise how material certificates are processed across your supplier quality workflows.',
      wins: ['Supplier quality control', 'Faster verification', 'Better traceability', 'Less manual work'] },
    { name: 'Aerospace', icon: <path d="M10.5 21l1.5-1 1.5 1v-2.5l-1-1V13l8 3v-2l-8-5V4.5a1.5 1.5 0 00-3 0V9l-8 5v2l8-3v4.5l-1 1z" {...S} />, photo: '/home/img/mtr/ind-aerospace.webp', title: 'Certificates for high-compliance work',
      text: 'Structure and validate critical material data, with clear handling for every exception.',
      wins: ['Compliance support', 'Full traceability', 'Exception review', 'Audit readiness'] },
    { name: 'Oil and gas', icon: <path d="M12 3s-6 6.6-6 11a6 6 0 0012 0c0-4.4-6-11-6-11z M9 14.5a3 3 0 003 3" {...S} />, photo: '/home/img/mtr/ind-oil-gas.webp', title: 'Material documentation at project scale',
      text: 'Process certificates across complex projects and large supplier networks.',
      wins: ['Faster document review', 'Material traceability', 'Specification checks', 'Central records'] },
    { name: 'Construction', icon: <path d="M4 21V9l6-4v16M10 21h10V11l-5-3M4 21h17M14 13h2M14 16.5h2M6.5 12h1M6.5 15.5h1" {...S} />, photo: '/home/img/mtr/ind-construction.webp', title: 'Simpler material certificate checks',
      text: 'Turn supplier certificates into structured, searchable records for every project.',
      wins: ['Faster verification', 'Consistent documents', 'Less manual entry', 'Better project records'],
      link: ['Explore construction', '/industries/construction/'] },
  ],
};

export const integrations = {
  heading: ['Fits into the systems you already use.', 'Validated MTR data flows into your ERP, QMS, MES and the work that follows.'],
  logos: [
    ['SAP', '/home/img/systems/sap.svg'],
    ['Oracle', '/home/img/systems/oracle.svg'],
    ['Microsoft Dynamics 365', '/home/img/systems/dynamics365.svg'],
    ['Infor', '/home/img/systems/infor.png'],
    ['NetSuite', '/home/img/systems/netsuite.png'],
    ['MasterControl', '/home/img/systems/mastercontrol.svg'],
    ['Invera', '/home/img/systems/invex.png'],
  ],
  more: ['Epicor', 'Acumatica', 'Aptean', 'Plex', 'Your custom ERP'],
};

export const resources = {
  heading: ['Real documents, real results.', 'Guides and stories from teams automating their MTRs.'],
  items: [
    { kind: 'Buyer’s guide', title: 'MTR and COA automation buyer’s guide', text: 'What to look for, what to ask vendors and how to compare them.', href: '/home/downloads/star-mtr-coa-buyers-guide.pdf', cta: 'Download PDF', c: '#493ee5', cover: '/home/img/cert/cover-star-mtr-coa-buyers-guide.webp' },
    { kind: 'Assessment', title: 'MTR readiness assessment', text: 'Score how ready your certificate process is for automation.', href: '/home/downloads/star-mtr-coa-readiness-assessment.pdf', cta: 'Download PDF', c: '#0092b8', cover: '/home/img/cert/cover-star-mtr-coa-readiness-assessment.webp' },
    { kind: 'Customer story', title: 'Flack Global Metals automates MTC processing', text: 'How a metals supplier took certificate entry off its team’s desk.', href: '/our-story/flack-global-metals-boosts-efficiency-with-automated-mtc-processing/', cta: 'Read the story', c: '#0e7a55', photo: '/home/img/mtr/story-flack.webp' },
    { kind: 'Case study', title: 'Basic Metals', text: 'Certificate processing at a growing metals distributor.', href: '/our-casestudies/basic-metals-case-study/', cta: 'Read the case study', c: '#d97706', photo: '/home/img/cert/mtr-shop.webp' },
  ],
};

// A few of Star's published MTR FAQs (faqData.js); the rest are in the
// Resources FAQ.
export const faq = {
  heading: 'Questions about MTR automation',
  links: [
    ['All MTR FAQs', '/resources/?faq=mtr#faqs'],
  ],
  items: ['faq-44', 'faq-39', 'faq-38', 'faq-36', 'faq-42'].map((id) => FAQS.find((f) => f.id === id)).filter(Boolean),
};

export const cta = {
  doctype: 'Mill test report (MTR)',
  heading: 'What would Star extract from your MTRs?',
  text: 'Send one mill test report. We’ll walk you through the extracted data, the checks against your specs and the action the agent would take.',
};
