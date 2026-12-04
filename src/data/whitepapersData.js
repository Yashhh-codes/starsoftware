// The Star team's whitepapers (sent by Aurindam, Dec 2 2026), shown in the
// Resources hub's whitepaper section. Titles, summaries and highlights are
// taken from each PDF's own cover, summary and contents. `file` is the PDF's
// public URL; the same files are offered on the homepage
// (public/home/downloads/).
export const WHITEPAPERS = [
  {
    id: 'enterprise-guide-idp',
    category: 'Document Automation',
    title: 'The Enterprise Guide to Intelligent Document Processing',
    summary:
      'From documents to trusted, validated, decision-ready data: why getting validated data into the system where decisions happen matters more than extraction alone.',
    highlights: [
      'Why document automation projects stall',
      'The IDP pipeline, from ingestion and OCR to ERP, QMS and LIMS integration',
      'Build vs. buy, an implementation roadmap and a buyer’s checklist',
    ],
    tone: 'indigo',
    file: '/home/downloads/star-enterprise-guide-idp.pdf',
  },
  {
    id: 'mtr-coa-buyers-guide',
    category: 'MTR & COA Automation',
    title: 'MTR & COA Automation: A Buyer’s Guide for Steel & Metals Companies',
    summary:
      'How to automate certificate extraction, validation, traceability and ERP workflows without compromising quality.',
    highlights: [
      'Standards complexity: ASTM, ASME, EN and customer rules',
      'Certificate validation, traceability and exception management',
      'A 20-point vendor evaluation checklist and a pilot checklist',
    ],
    tone: 'teal',
    file: '/home/downloads/star-mtr-coa-buyers-guide.pdf',
  },
  {
    id: 'mtr-coa-readiness-assessment',
    category: 'MTR & COA Automation',
    title: 'MTR/COA Automation Readiness Assessment',
    summary:
      'A 5-minute diagnostic for steel and metals quality, operations and digital transformation teams.',
    highlights: [
      'Twelve questions, from document volume to audit readiness',
      'See where your process sits between manual handling and a connected workflow',
      'A simple score from Early to Ready',
    ],
    tone: 'amber',
    file: '/home/downloads/star-mtr-coa-readiness-assessment.pdf',
  },
];
