// Content for /rfq-to-quote, from the Website 2026 deck (Oct 30), slides 38
// to 41. The industry use cases ("by process / by shop type", after
// paperlessparts.com) are waiting for the Star team's notes.

export const hero = {
  kicker: 'RFQ to quote automation',
  title: ['Turn complex RFQs into production-ready quotes', 'with AI agents.'],
  text: "Star's AI agents read the email, engineering drawings, technical specifications, BOMs, spreadsheets and supporting documents together, identifying what needs to be made, how it needs to be made, what requirements apply, what information is missing and what could put your margin at risk. Then Star helps your team build the quote.",
  flow: ['RFQ', 'Requirements', 'BOM', 'Process', 'Cost', 'Risk', 'Quote'],
};

// Slide 40.
export const investigation = {
  heading: ['Live AI investigation: a real complex RFQ.', "22 drawings, a BOM, a 187-page specification and email instructions, investigated by Star's AI agents."],
  inputs: [
    ['22', 'Drawings', 'PDF / DWG', 'doc', '#493ee5'],
    ['1', 'BOM', 'XLSX', 'list', '#0e7a55'],
    ['187-page', 'Specification', 'PDF', 'book', '#c0264a'],
    ['RFQ', 'Email and instructions', '', 'mail', '#2160D9'],
  ],
  intake: ['RFQ intake agent', '26 files · 43 line items organized', 'Customer · Due date · Revisions · Missing items'],
  agents: [
    ['Drawing agent', ['43 parts found', '2 revisions detected', 'Key features and tolerances extracted'], 'doc', '#2160D9'],
    ['Specification agent', ['14 applicable clauses', 'NDT, coating and inspection requirements mapped to parts'], 'book', '#635bff'],
    ['ERP agent', ['Customer found', 'Labor rates loaded', 'Material costs loaded', 'Work centers matched'], 'layers', '#0e7a55'],
    ['Historical quote agent', ['Similar job found', 'Quoted 6 months ago', 'Material: A572-50', 'Result: won'], 'pulse', '#d97706'],
  ],
  risks: [
    ['Revision conflict', 'Drawing 1047 Rev C, specification references Rev B', 'Engineering review', 'bad'],
    ['Missing NDT cost', 'Specification requires NDT, no cost included', 'Costing review', 'warn'],
    ['Expired supplier price', 'Material vendor quote has expired', 'Supplier agent', 'warn'],
  ],
  model: [
    ['Cost model', 'Material + labor + outside processing + inspection + overhead'],
    ['Price model', 'Applies customer terms and margin rules'],
    ['Quote ready', 'Conditional quote prepared, 3 items require resolution'],
  ],
};

// Slide 41.
export const radar = {
  heading: ['Quote risk radar.', 'AI checks every requirement, finds the risks, and tells you exactly what needs attention before the quote goes out.'],
  score: 71,
  items: [
    ['Material', 'Low risk', ['ASTM A572 Grade 50', 'Current price found', 'Lead time: 2 weeks'], 'ok'],
    ['Drawing', 'Verified', ['Drawing 1047 Rev C', 'Key features extracted', 'Manufacturing process identified'], 'ok'],
    ['Specification', 'Conflict', ['Rev B referenced', 'Drawing shows Rev C', 'Requires customer clarification'], 'bad'],
    ['Inspection', 'High risk', ['NDT required per specification', 'No cost included', 'Requires supplier quote'], 'bad'],
    ['Outside process', 'Review', ['Galvanizing required', 'Supplier quote expired', 'New quote requested'], 'warn'],
    ['Margin', 'On target', ['Estimated margin: 24.7%', 'Target margin: 20%', 'Within acceptable range'], 'ok'],
  ],
  verdict: ['Human review required', '3 items need resolution before the final quote can be sent.'],
};

// Slide 39. Figures as supplied by Star Software, with the sources they cite.
export const roi = {
  heading: ['RFQ automation ROI.', 'More capacity, faster response, and stronger margins.'],
  stats: [
    ['60%', 'Estimator capacity', 'Less manual work on RFQ analysis and data extraction', 'user'],
    ['2–3×', 'More RFQs quoted', 'Quote more opportunities with the same team', 'doc'],
    ['70–90%', 'Faster response', 'Reduce quote cycle time from days to hours', 'clock'],
    ['+2–5%', 'Margin protection', 'Catch missing costs and requirements before you quote', 'pulse'],
  ],
  benchmarks: [
    ['40%', 'of B2B buyers cite slow response time as their biggest frustration.'],
    ['19%', 'cite pricing as the biggest frustration.'],
  ],
  benchmarkSource: 'Source: McKinsey & Company B2B Pulse Survey, 2022',
  quote: 'Fast, accurate quoting directly increases your win rate.',
  example: [
    ['Number of estimators', '3'],
    ['RFQ hours per estimator per week', '20'],
    ['Total RFQ hours per week', '60'],
    ['Manual effort reduction with Star', '60%'],
    ['Hours saved per week', '36'],
    ['Hourly cost (based on $75,940/year)', '$36.51'],
  ],
  total: ['Annual labor capacity released', '$68,346'],
  exampleSource: 'Source: U.S. Bureau of Labor Statistics, May 2025. Median annual wage for cost estimators (manufacturing): $75,940. Illustrative example, labor costs only. Actual results may vary.',
};

export const cta = {
  doctype: 'RFQ or drawing',
  heading: 'What would Star find in your next RFQ?',
  text: 'Send one RFQ package: the email, drawings and specification. We’ll walk you through the parts, requirements and risks Star finds, and the quote it would prepare.',
};
